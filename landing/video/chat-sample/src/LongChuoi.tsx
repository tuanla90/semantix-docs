import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Strike, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, nay, swing,
} from "./longkit";
import { Icon, namTay, Person } from "./illus";
const GDAN: [number, number] = [40, -70], DAN = namTay(1, GDAN), DX = 1430 + (1 - DAN[0]) * 400, DY = 836 - 400 + DAN[1] * 400;
import { Cay, XeTai } from "./hinh";
import { Bong, Dat, Dau, Quan, Roi, Ten, Thung, ThungRac } from "./vat";
import { comma, DAT0, TO, Chu, Dau0, Ng, May0, ToTien } from "./canh";
import { Khi, Tan, ti } from "./mem";
import TJ from "../../videos/time-series-forecast/timings.json";
import BJ from "../../videos/time-series-forecast/beats.json";

/* BẢN DÀI "Chuỗi thời gian" (slug time-series-forecast). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Chuỗi 24 tháng minh hoạ = TREND + SEASON + NOISE; tháng cuối 5,6 / tháng trước 5,0 / năm ngoái 5,49 tỷ.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "time-series-forecast");
([["mười hai phần trăm", "12%"], ["hai phần trăm", "2%"], ["năm phẩy bốn chín", "5,49"], ["năm phẩy sáu", "5,6"], ["sáu phẩy chín", "6,9"], ["bảy phẩy sáu", "7,6"], ["bảy phẩy ba", "7,3"], ["ba mươi", "30"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const SZ = [-0.5, -0.22, 0, 0.06, -0.06, 0.1, -0.1, 0, 0.05, 0.1, 0.15, 0.7];
const NZ = [0.05, -0.09, 0.12, -0.06, 0.03, -0.11, 0.09, 0.02, -0.1, 0.13, -0.03, -0.0425, 0.08, -0.05, -0.12, 0.1, 0.05, -0.08, 0.11, -0.07, 0.04, -0.1, -0.065, -0.0225];
const TREND = Array.from({ length: 24 }, (_, i) => 4.75 + 0.0075 * i), SEAS = TREND.map((_, i) => SZ[i % 12]);
const Y = TREND.map((t, i) => t + SEAS[i] + NZ[i]);
const path = (v: number[], x: (i: number) => number, y: (v: number) => number) => v.map((q, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(q).toFixed(1)}`).join(" ");
const Draw: React.FC<{ d: string; c: string; at: number; dur?: number; sw?: number; o?: number; dash?: string }> = ({ d, c, at, dur = 40, sw = 7, o = 1 }) => { const f = useCurrentFrame(); return <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={1} strokeDashoffset={lerp(f, at, at + dur, 1, 0)} opacity={f < at ? 0 : o} />; };

/** Cành mai nhỏ báo Tết */
const Mai: React.FC<{ size?: number }> = ({ size = 90 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={50} cy={24} rx={17} ry={23} fill="#FACC15" stroke="#EAB308" strokeWidth={2} transform={`rotate(${a} 50 50)`} />)}<circle cx={50} cy={50} r={11} fill="#F97316" />{[0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1={50} y1={50} x2={50} y2={32} stroke="#EA580C" strokeWidth={2.4} transform={`rotate(${a} 50 50)`} />)}</svg>;

/* ---------- đồ dùng riêng của bài ---------- */
const kep = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const em = (x: number) => { const k = kep(x); return k * k * (3 - 2 * k); };
/** bục Tết: phần cao thêm chỉ nhờ mùa vụ */
const BucTet: React.FC<{ w: number; h: number }> = ({ w: W, h: H }) => <div style={{ position: "relative", width: W, height: H }}><svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><rect width={W} height={H} rx={18} fill="#DC2626" /><rect x={W * 0.86} width={W * 0.14} height={H} rx={18} fill="#1C1008" opacity={0.16} /><rect y={H - 30} width={W} height={30} rx={15} fill="#1C1008" opacity={0.18} /><rect width={W} height={26} rx={13} fill="#FBBF24" /><rect x={18} y={6} width={W * 0.6} height={7} rx={3.5} fill="#fff" opacity={0.5} /><rect x={24} y={46} width={W - 48} height={H - 90} rx={14} fill="none" stroke="#FBBF24" strokeWidth={6} opacity={0.75} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: H * 0.5 - 76, textAlign: "center", ...TO(130, "#FDE68A") }}>Tết</div><div style={{ position: "absolute", left: 40, top: H * 0.5 - 40 }}><Mai size={92} /></div><div style={{ position: "absolute", right: 40, top: H * 0.5 - 40 }}><Mai size={92} /></div></div>;
/** thước đo chiều cao: 1 điểm phần trăm = 25px, vạch 12 và vạch 2 cách nhau đúng bằng cái bục */
const PT = 25, Y0 = 555, CAO = 250, CU = 380;
const Thuoc: React.FC<{ v: number; o?: number }> = ({ v, o = 1 }) => <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}><rect x={530} y={226} width={104} height={DAT0 - 226} rx={12} fill="#E3B277" /><rect x={612} y={226} width={22} height={DAT0 - 226} rx={10} fill="#1C1008" opacity={0.14} /><path d={`M540 236 V${DAT0 - 10}`} stroke="#fff" strokeWidth={7} opacity={0.4} strokeLinecap="round" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M534 ${Y0 - i * PT} h${i % 2 ? 26 : 44}`} stroke="#7C4A1E" strokeWidth={6} strokeLinecap="round" />)}<path d={`M500 ${Y0} H634`} stroke="#57504A" strokeWidth={8} strokeLinecap="round" /><path d={`M520 ${Y0 - v * PT} H1010`} stroke={C.acc} strokeWidth={14} strokeLinecap="round" /><circle cx={582} cy={Y0 - v * PT} r={20} fill={C.acc} /><circle cx={582} cy={Y0 - v * PT} r={7} fill="#fff" /></svg>;

/** vật cao sát tiêu đề: hiện dần và trồi lên êm, không nảy quá đích */
const Len: React.FC<{ at: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(); return f < at - 1 ? null : <div style={{ position: "absolute", ...style, opacity: ti(f, at - 1, 14), transform: `translateY(${muot(f, at - 1, at + 18, 44, 0)}px)` }}>{children}</div>; };
/* ---------- 00. +12%, tàu lượn mỗi năm một đỉnh Tết, cái bục giấu dưới chân ---------- */
const TL = (x: number) => { const u = ((((x - 800) / 440) % 1) + 1) % 1; return u < 0.32 ? 1 - em(u / 0.32) : u < 0.62 ? 0.12 * em((u - 0.32) / 0.3) : 0.12 + 0.88 * em((u - 0.62) / 0.38); };
const TY = (x: number) => 770 - 330 * TL(x);
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), nhap = w(b, 1, "nhập"), thue = w(b, 1, "thuê"), rot = w(b, 5, "rớt"), that = w(b, 6, "lớn"), hay = w(b, 6, "hay"), tet = w(b, 6, "tết");
  const cx = f < t5 ? muot(f, t2 - 4, t3 + 24, 900, 1240) : 1240 + muot(f, t5 + 6, rot + 22, 0, 200), ya = TY(cx - 44), yb = TY(cx + 44), g = (Math.atan((yb - ya) / 88) * 180) / Math.PI, yc = Math.min((ya + yb) / 2, TY(cx));
  const mo = muot(f, tet - 8, tet + 10, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Doanh thu tháng này <Acc c="#047857">+12%</Acc></>} steps={[[nhap, <>Nhập thêm hàng, <Acc>thêm người!</Acc></>], [t1, <>Cả phòng <Acc c="#047857">vui!</Acc></>]]} />
        {([[25, 120, 0, "tháng trước", "5,0 tỷ", 0.3], [28, 410, 6, "tháng này", "5,6 tỷ", 1.4]] as [number, number, number, string, string, number][]).map(([n, x, at, t, v, d], k) => <React.Fragment key={t}>
          {Array.from({ length: n }, (_, i) => <Roi key={i} at={at + i * d} x={x} y={DAT0 - 41 - i * 17} cao={70} d={8}><ToTien w={250} /></Roi>)}
          <Pop at={k ? 14 : 5} kieu="xoay" style={{ left: x - 6, top: 640, width: 262, zIndex: 3 }}><div style={{ background: "#fff", borderRadius: 16, textAlign: "center", padding: "8px 0 10px", boxShadow: "0 8px 18px -8px rgba(28,16,8,.4)", ...TO(42, k ? "#047857" : C.ink) }}>{t}</div></Pop>
          <Chu at={k ? 44 : 6} x={x + 125} y={k ? 250 : 300} w={300} size={70} c={k ? "#047857" : C.ink2}>{v}</Chu>
        </React.Fragment>)}
        <Ng at={2} x={700} size={400} shirt="#44403C" tie mood="neutral" moc={[[w(b, 0, "tăng"), "happy"]]} />
        <Ng at={w(b, 0, "tăng")} x={1010} size={340} shirt={ROSE} look="long" mood="happy" raise />
        {Array.from({ length: 6 }, (_, i) => <Roi key={i} at={nhap + i * 4} x={1350 + (i % 2) * 150 + (i > 3 ? 0 : 0)} y={DAT0 - 117 * (Math.floor(i / 2) + 1)} cao={230} d={10}><Thung size={146} /></Roi>)}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, thue - 4, thue + 16, 300, 0)}px)`, opacity: ti(f, thue - 4) }}><div style={{ position: "absolute", left: 1560, top: DAT0 - 290 }}><Person size={290} shirt={SKY} look="curly" mood="happy" /></div></div>
        <Note top={862}>tình huống & số minh hoạ · mỗi cọc tiền 0,2 tỷ</Note>
      </Phase>
      {/* tàu lượn: đỉnh nào cũng là một cái Tết */}
      <Phase from={t2} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Tháng này là <Acc c="#B45309">giáp Tết</Acc></>} steps={[[t5, <>…ra Tết <Acc c={C.bad}>lại rớt</Acc></>], [t4, <>Năm nào giáp Tết <Acc c="#B45309">chả tăng</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2 - 1, 6) }}>
          {Array.from({ length: 22 }, (_, i) => { const x = 570 + i * 59; return <path key={i} d={`M${x} ${TY(x)} V${DAT0}`} stroke="#B9B1A8" strokeWidth={9} />; })}
          {Array.from({ length: 21 }, (_, i) => { const x = 570 + i * 59; return <path key={i} d={`M${x} ${Math.max(TY(x), TY(x + 59)) + 26} L${x + 59} ${DAT0}`} stroke="#D6D0C8" strokeWidth={5} />; })}
          {[["#6D28D9", 26, 6], [C.acc, 20, 0], ["#C4B5FD", 5, -5]].map(([c, sw, dy]) => <polyline key={c} points={Array.from({ length: 159 }, (_, i) => `${566 + i * 7.9},${TY(566 + i * 7.9) + (dy as number)}`).join(" ")} fill="none" stroke={c as string} strokeWidth={sw as number} strokeLinejoin="round" strokeLinecap="round" />)}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2 - 1, 6), transform: `translate(${cx}px, ${yc - 12}px) rotate(${g}deg) scale(.86)` }}>
          <div style={{ position: "absolute", left: -84, top: -158 }}><Person size={98} shirt={AMBER} look="short" mood={f > t5 + 4 ? "worried" : "happy"} /></div><div style={{ position: "absolute", left: -10, top: -158 }}><Person size={98} shirt={ROSE} look="bob" mood={f > t5 + 4 ? "worried" : "happy"} /></div>
          <svg width={200} height={92} viewBox="0 0 200 92" style={{ position: "absolute", left: -100, top: -88, overflow: "visible" }}><path d="M4 18 Q4 8 16 10 L34 26 H166 Q196 26 196 56 V64 Q196 74 184 74 H18 Q6 74 6 62Z" fill="#0EA5E9" /><path d="M6 54 H196 V64 Q196 74 184 74 H18 Q6 74 6 62Z" fill="#1C1008" opacity={0.2} /><path d="M44 36 H158" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} />{[42, 154].map((x) => <g key={x}><circle cx={x} cy={76} r={15} fill="#292524" /><g transform={`rotate(${cx * 3.8} ${x} 76)`}><circle cx={x} cy={76} r={7} fill="#D6D3D1" /><path d={`M${x - 7} 76 h14`} stroke="#57504A" strokeWidth={3} /></g></g>)}</svg>
        </div>
        {[[1240, t3 + 8], [800, t4 + 4], [1680, t4 + 14]].map(([x, at]) => <React.Fragment key={x}><Pop at={at} kieu="moc" style={{ left: x - 78, top: 560, width: 156, zIndex: 3 }}><div style={{ background: "#DC2626", borderRadius: 20, textAlign: "center", padding: "8px 0 12px", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)", ...TO(64, "#FDE68A") }}>Tết</div></Pop>{x !== 1240 && <Pop at={at} kieu="xoay" style={{ left: x - 55, top: 316, zIndex: 3 }}><Mai size={110} /></Pop>}</React.Fragment>)}
        <Ng at={t2} x={100} size={400} shirt={EMERALD} look="glasses" mood="worried" moc={[[t3 + 6, "neutral"], [t5, "worried"]]} raise />
        <Bong at={t2} x={120} y={330} size={60} duoi="duoi">Khoan đã!</Bong>
        <Note top={862}>đường doanh thu minh hoạ</Note>
      </Phase>
      {/* thước đo chiều cao: cao lên thật hay đang đứng trên bục */}
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>12% đó là…</>} steps={[[hay, <>…hay <Acc c={C.bad}>chỉ là Tết về?</Acc></>], [that, <>…mình <Acc c="#047857">lớn lên thật?</Acc></>]]} />
        <Thuoc v={12} o={ti(f, t6)} />
        <Chu at={t6 + 4} x={300} y={262} w={420} size={150} c={C.acc}>+12%</Chu><Chu at={t6 + 8} x={360} y={Y0 - 34} w={260} size={50} c={C.ink3}>mức cũ</Chu>
        <Ng at={t6} x={740} y={DAT0 - CAO - CU} size={CU} shirt="#44403C" tie mood="happy" moc={[[hay, "worried"]]} z={2} />
        <Pop at={t6} kieu="moc" style={{ left: 700, top: DAT0 - CAO }}><BucTet w={460} h={CAO} /></Pop>
        {/* tấm vải che bục, tuột xuống khi nói tới Tết */}
        <div style={{ position: "absolute", left: 670, top: DAT0 - CAO - 26, width: 520, height: CAO + 26, zIndex: 3, transformOrigin: "50% 100%", transform: `scale(${1 + 0.12 * mo}, ${1 - 0.9 * mo})`, opacity: ti(f, t6) * muot(f, tet + 8, tet + 20, 1, 0) }}><svg width={520} height={276} viewBox="0 0 520 276" style={{ overflow: "visible" }}><path d="M30 14 Q260 -8 490 14 L520 262 Q488 282 456 264 T390 266 T324 264 T258 268 T192 264 T126 268 T60 264 T0 262Z" fill="#8B5CF6" /><path d="M110 22 Q96 150 84 262 M210 14 Q204 150 196 262 M320 14 Q326 150 332 262 M420 20 Q434 150 446 262" stroke="#1C1008" strokeWidth={12} opacity={0.13} fill="none" /><path d="M50 26 Q40 130 28 240" stroke="#fff" strokeWidth={9} opacity={0.35} fill="none" strokeLinecap="round" /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 44, textAlign: "center", ...TO(170, "#fff") }}>?</div></div>
        <Ng at={t6 + 6} x={1330} size={420} shirt={EMERALD} look="glasses" mood="neutral" moc={[[hay, "worried"]]} />
        <Note top={862}>số minh hoạ · thước chia theo điểm phần trăm</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Sợi thừng bện từ ba sợi ---------- */
const LOP: [string, string, number[], number, number, number][] = [["Xu hướng", C.acc, TREND, 4.83, 260, 330], ["Mùa vụ", "#F59E0B", SEAS, 0, 105, 545], ["Nhiễu", "#64748B", NZ, 0, 330, 752]];
const noi = (v: number[], t: number) => { const i = Math.min(22, Math.floor(t)), u = em(t - i); return v[i] + (v[i + 1] - v[i]) * u; };
/** k: 0 còn bện, 1 tách hẳn · xo: đầu dây bên phải tơi ra · mau: ba sợi lộ màu · ve: vẽ tới đâu */
const Thung3: React.FC<{ k?: number; xo?: number; mau?: number; ve?: number }> = ({ k = 0, xo = 0, mau = 1, ve = 1 }) => {
  const X0 = 480, X1 = 1800, n = 150, xs = Array.from({ length: n + 1 }, (_, i) => i / n);
  const pt = xs.map((u) => { const t = u * 23, goc = 640 - (noi(Y, t) - 4.2) * 225, toi = em((u - 0.62) / 0.36) * xo * (1 - k); return LOP.map(([, , v, m, sc, y], j) => { const p = u * 62 + (j * 2 * Math.PI) / 3, tach = y - (noi(v, t) - m) * sc, ben = goc + Math.sin(p) * 13 * (1 - toi) + (j - 1) * 120 * toi; return { y: ben + (tach - ben) * k, z: Math.cos(p) }; }); });
  const o: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) { if (xs[i] > ve) break; [0, 1, 2].map((j) => [j, pt[i][j].z] as const).sort((a, c) => a[1] - c[1]).forEach(([j, z]) => o.push(<path key={`${i}${j}`} d={`M${X0 + xs[i] * (X1 - X0)} ${pt[i][j].y} L${X0 + xs[i + 1] * (X1 - X0)} ${pt[i + 1][j].y}`} stroke={`color-mix(in srgb, #1C1008 ${Math.round((1 - z) * 13 * (1 - k))}%, color-mix(in srgb, ${LOP[j][1]} ${Math.round(mau * 100)}%, #8A7661))`} strokeWidth={19 - 5 * k} strokeLinecap="round" />)); }
  return <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{o}</svg>;
};
const Tuixach: React.FC = () => <svg width={140} height={150} viewBox="0 0 140 150" style={{ display: "block", overflow: "visible" }}><path d="M44 52 Q44 8 70 8 Q96 8 96 52" fill="none" stroke="#0369A1" strokeWidth={11} strokeLinecap="round" /><path d="M16 46 H124 L134 134 Q134 146 122 146 H18 Q6 146 6 134Z" fill={SKY} /><path d="M98 46 H124 L134 134 Q134 146 122 146 H94 Q110 96 98 46Z" fill="#1C1008" opacity={0.15} /><path d="M28 60 L22 124" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /></svg>;
const Chau: React.FC<{ w?: number }> = ({ w: W = 260 }) => <svg width={W} height={W * 0.62} viewBox="0 0 260 161" style={{ display: "block", overflow: "visible" }}><path d="M22 30 H238 L212 150 Q210 160 198 160 H62 Q50 160 48 150Z" fill="#C2643A" /><path d="M186 30 H238 L212 150 Q210 160 198 160 H160Z" fill="#1C1008" opacity={0.16} /><rect x={6} y={2} width={248} height={36} rx={12} fill="#D97B4E" /><rect x={18} y={8} width={150} height={7} rx={3.5} fill="#fff" opacity={0.4} /><path d="M22 38 H238 L236 48 H24Z" fill="#1C1008" opacity={0.18} /></svg>;
/** đu quay: Tết và cuối tuần cứ tới lượt lại lên đỉnh */
const DuQuay: React.FC<{ g: number; R?: number; nho?: boolean }> = ({ g, R = 230, nho }) => { const cx = R + 100, cy = R + 20; return <div style={{ position: "relative", width: 2 * cx, height: cy + R + 110 }}><svg width={2 * cx} height={cy + R + 110} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
  <path d={`M${cx} ${cy} L${cx - R * 0.62} ${cy + R + 88} M${cx} ${cy} L${cx + R * 0.62} ${cy + R + 88}`} stroke="#57504A" strokeWidth={R * 0.09} strokeLinecap="round" /><circle cx={cx} cy={cy} r={R} fill="none" stroke="#C4B5FD" strokeWidth={R * 0.075} /><circle cx={cx} cy={cy} r={R * 0.72} fill="none" stroke="#DDD6FE" strokeWidth={R * 0.03} />
  {Array.from({ length: 8 }, (_, i) => { const a = ((g + i * 45) * Math.PI) / 180; return <path key={i} d={`M${cx} ${cy} L${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R}`} stroke="#A78BFA" strokeWidth={R * 0.03} />; })}<circle cx={cx} cy={cy} r={R * 0.13} fill={C.acc} /><circle cx={cx} cy={cy} r={R * 0.05} fill="#fff" /></svg>
  {Array.from({ length: 8 }, (_, i) => { const a = ((g + i * 45) * Math.PI) / 180, W = R * (i > 1 ? 0.42 : 0.58), c = ["#DC2626", "#0EA5E9", "#CBD5E1", "#D6D3D1", "#CBD5E1", "#D6D3D1", "#CBD5E1", "#D6D3D1"][i]; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: i < 2 ? 2 : 1, transform: `translate(${cx + Math.cos(a) * R - W / 2}px, ${cy + Math.sin(a) * R - 6}px)` }}><svg width={W} height={W * 0.72} viewBox="0 0 130 94" style={{ display: "block", overflow: "visible" }}><path d="M65 0 L16 30 M65 0 L114 30" stroke="#78716C" strokeWidth={6} /><path d="M6 28 H124 L116 82 Q114 92 104 92 H26 Q16 92 14 82Z" fill={c} /><path d="M10 66 H120 L116 82 Q114 92 104 92 H26 Q16 92 14 82Z" fill="#1C1008" opacity={0.15} /><path d="M18 37 H84" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />{i < 2 && !nho && <text x={65} y={71} textAnchor="middle" style={{ font: `800 ${i ? 32 : 42}px ${DISPLAY}`, letterSpacing: "-.02em" }} fill={i ? "#fff" : "#FDE68A"}>{i ? "T7·CN" : "Tết"}</text>}</svg></div>; })}
</div>; };
const MayMua: React.FC<{ w: number }> = ({ w: W }) => { const f = useCurrentFrame(); return <div style={{ position: "relative", width: W }}><svg width={W} height={560} style={{ position: "absolute", left: 0, top: W * 0.4, overflow: "visible" }}>{Array.from({ length: 26 }, (_, i) => { const y = (i * 71 + f * 15) % 390; return <path key={i} d={`M${W * 0.1 + ((i * 137) % 100) * W * 0.0082 - y * 0.12} ${y} l-7 44`} stroke="#38BDF8" strokeWidth={7} strokeLinecap="round" opacity={Math.min(1, y / 40, (390 - y) / 50) * 0.85} />; })}</svg><div style={{ position: "relative" }}><May0 w={W} o={1} /></div></div>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t3 = s(b, 3), t5 = s(b, 5), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), ba = w(b, 0, "ba"), lon = w(b, 2, "lớn"), teo = w(b, 2, "teo"), tet = w(b, 4, "tết"), cuoi = w(b, 4, "cuối"), si = w(b, 6, "khách"), dat = w(b, 6, "đặt"), mua = w(b, 6, "hôm");
  const v = 45 / (cuoi - tet), goc = -90 + (f - tet) * v, k9 = muot(f, t9 + 4, t9 + 38, 0, 1), to = muot(f, lon - 4, lon + 26, 0, 1), be = muot(f, teo - 6, teo + 20, 0, 1);
  const xe = muot(f, si - 4, dat - 4, 1960, 1390) + muot(f, mua - 6, mua + 20, 0, 640), may = muot(f, mua - 12, mua + 12, 1100, 0) + muot(f, t7 + 14, t7 + 52, 0, 900), toi = ti(f, mua - 6, 14) * muot(f, t7 + 14, t7 + 44, 1, 0);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Một đường doanh thu…</>} steps={[[ba, <>…<Acc>ba câu chuyện</Acc> bện lại</>]]} />
        <Thung3 ve={muot(f, -14, 34, 0, 1.02)} mau={ti(f, ba, 14)} xo={muot(f, ba, ba + 26, 0, 1)} />
        <Ng at={0} x={110} size={400} shirt={EMERALD} look="bob" mood="neutral" moc={[[ba, "happy"]]} />
        <Note top={862}>chuỗi 24 tháng minh hoạ</Note>
      </Phase>
      {/* lớp 1: cái cây lớn hay teo */}
      <Phase from={t1} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Lớp 1: <Acc>xu hướng</Acc></>} steps={[[w(b, 2, "mình"), <>Đang <Acc c="#047857">lớn</Acc> hay <Acc c={C.bad}>teo</Acc>?</>]]} />
        <Ng at={t1} x={760} size={400} shirt={EMERALD} look="bob" mood="neutral" />
        {([[430, to, 0], [1490, be, 1]] as const).map(([x, k, i]) => { const h = i ? 330 - 150 * k : 330 + 150 * k; return <React.Fragment key={x}><Pop at={t1 + 3} kieu="moc" style={{ left: x - 330, top: 100, width: 660, height: DAT0 - 220 }}><div style={{ position: "absolute", left: 330 - h * 0.375, top: DAT0 - 226 - h, filter: i ? `sepia(${0.75 * k}) saturate(${1 - 0.35 * k})` : undefined }}><Cay h={h} loai={0} gio={Math.sin(f / 20 + i) * 1.6 + i * k * 7} /></div></Pop><Pop at={t1 + 1} kieu="moc" style={{ left: x - 130, top: DAT0 - 161 }}><Chau /></Pop></React.Fragment>; })}
        {[0, 1, 2, 3, 4].map((i) => { const at = teo - 2 + i * 6, r = Math.max(0, f - at); return f < at ? null : <svg key={i} width={34} height={24} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${1400 + i * 44 + Math.sin(r / 5 + i) * 22}px, ${Math.min(DAT0 - 22, 480 + r * 11)}px) rotate(${r < 32 ? r * 9 : 288}deg)`, opacity: ti(f, at, 4) }}><path d="M2 12 Q16 -4 32 12 Q16 26 2 12Z" fill="#C08A3E" /></svg>; })}
        <Ten at={lon} d={`M690 700 V330`} c="#047857" net={16} /><Ten at={teo} d={`M1740 330 V700`} c={C.bad} net={16} />
      </Phase>
      {/* lớp 2: đu quay */}
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Lớp 2: <Acc c="#B45309">mùa vụ</Acc></>} steps={[[w(b, 4, "tới"), <>Tới hẹn <Acc c="#B45309">lại lên</Acc></>]]} />
        <Len at={t3} style={{ left: 600, top: DAT0 - 565 }}><DuQuay g={goc} R={228} /></Len>
        <svg width={420} height={24} style={{ position: "absolute", left: 718, top: DAT0 - 20, opacity: ti(f, t3 + 2) }}><rect width={420} height={20} rx={8} fill="#57504A" /></svg>
        <Ng at={t3 + 2} x={120} size={420} shirt={EMERALD} look="bob" mood="neutral" moc={[[tet, "happy"]]} />
        <Pop at={tet} kieu="xoay" style={{ left: 1320, top: 330 }}><Mai size={130} /></Pop><Chu trai at={tet} x={1474} y={336} w={400} size={88} c="#DC2626">Tết: tăng</Chu>
        <Pop at={cuoi} kieu="xoay" style={{ left: 1310, top: 540 }}><Tuixach /></Pop><Chu trai at={cuoi} x={1474} y={530} w={400} size={76} c="#0369A1">cuối tuần:<br />đông</Chu>
      </Phase>
      {/* lớp 3: khách sỉ rồi mưa */}
      <Phase from={t5} to={t8 - 2}>
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 100, borderRadius: 30, background: "linear-gradient(#64748B,#CBD5E1)", opacity: 0.5 * toi }} />
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Lớp 3: <Acc c="#475569">nhiễu</Acc></>} steps={[[t7, <>Không nói lên <Acc c="#475569">điều gì</Acc></>], [mua, <>Hôm mưa: <Acc c="#0369A1">vắng</Acc></>], [si, <>Khách sỉ <Acc c="#047857">đặt to</Acc></>]]} />
        <Pop at={t5} kieu="moc" style={{ left: 610, top: DAT0 - 526 }}><Quan size={680} c={AMBER} /></Pop>
        <Ng at={t5 + 2} x={130} size={420} shirt={EMERALD} look="bob" mood="neutral" moc={[[dat, "happy"], [mua, "worried"], [t7 + 8, "blank"]]} />
        <Khi tu={si - 4} den={mua + 22}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${xe}px)` }}><div style={{ position: "absolute", left: 0, top: DAT0 - 234 }}><XeTai size={440} lan={-xe} /></div>{Array.from({ length: 5 }, (_, i) => <Roi key={i} at={dat + i * 3} x={24 + (i % 3) * 92 + (i > 2 ? 46 : 0)} y={DAT0 - 222 - 72 - Math.floor(i / 3) * 72} cao={130} d={8}><Thung size={90} /></Roi>)}</div></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${may}px)`, opacity: ti(f, mua - 10) * muot(f, t7 + 34, t7 + 52, 1, 0), zIndex: 3 }}><div style={{ position: "absolute", left: 690, top: 216 }}><MayMua w={520} /></div></div>
        <Dau at={w(b, 7, "lặp") + 8} x={1310} y={470} size={64} c="#475569" goc={-7}>KHÔNG LẶP LẠI</Dau>
      </Phase>
      {/* tách sợi thừng thành ba dải, dải nào ra dải nấy */}
      <Phase from={t8}>
        <Dau0 at={t8} size={88} base={<>Lên xuống <Acc c={C.bad}>loạn xạ</Acc></>} steps={[[t9, <>Tách ra: <Acc>mỗi lớp một chuyện</Acc></>]]} />
        <Thung3 k={k9} ve={muot(f, t8 - 10, t8 + 16, 0, 1.02)} />
        <Dat y={DAT0} x={100} w={400} />
        <Ng at={t8} x={100} size={390} shirt={EMERALD} look="bob" mood="worried" moc={[[t9 + 16, "happy"]]} />
        {LOP.map(([t, c, , , , y], i) => <Chu key={t} trai at={t9 + 22 + i * 5} x={490} y={y - [84, 68, 104][i] - 20} w={420} size={54} c={["#6D28D9", "#B45309", "#475569"][i]}>{t}</Chu>)}
        <Note top={862}>chuỗi 24 tháng minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. So cùng kỳ cho công bằng, rồi lu phẳng răng cưa ---------- */
const COT = 62;
const CotNguoi: React.FC<{ x: number; at: number; v: number; ten: React.ReactNode; so?: React.ReactNode; atSo?: number; c: string; nguoi: React.ReactNode; tet?: boolean; tut?: number }> = ({ x, at, v, ten, so, atSo = 0, c, nguoi, tet, tut = 0 }) => <div style={{ position: "absolute", left: x, top: 100, width: 380, height: DAT0 - 100, overflow: "hidden" }}><Pop at={at} kieu="moc" style={{ left: 0, top: 0, width: 380, height: DAT0 - 100 }}><div style={{ position: "absolute", inset: 0, transform: `translateY(${tut}px)` }}>
  <div style={{ position: "absolute", left: 55, bottom: v * COT - 4 }}>{nguoi}</div><div style={{ position: "absolute", left: 0, bottom: 0, width: 380, height: v * COT, borderRadius: "20px 20px 0 0", background: c, boxShadow: "inset -44px 0 0 rgba(28,16,8,.1)", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 22, background: "#fff", opacity: 0.28 }} />{tet && <><div style={{ position: "absolute", left: 14, top: 36 }}><Mai size={76} /></div><div style={{ position: "absolute", right: 14, top: 36 }}><Mai size={76} /></div></>}<div style={{ position: "absolute", left: 0, right: 0, bottom: 30, textAlign: "center", ...TO(50, "#fff") }}>{ten}</div></div>
  {so && <Chu at={atSo} x={190} y={DAT0 - 100 - v * COT + 116} w={380} size={104} c="#fff">{so}</Chu>}</div></Pop></div>;
/** lịch tháng thật: n ngày, lech = số ô trống đầu tháng (tuần bắt đầu thứ Hai) */
const LichT: React.FC<{ ten: string; n: number; lech: number; tet: number; to: number; c: string; gach: number }> = ({ ten, n, lech, tet, to, c, gach }) => <div style={{ position: "relative", width: 790, background: "#fff", borderRadius: 30, boxShadow: "0 18px 40px -18px rgba(0,0,0,.35)" }}><div style={{ height: 104, borderRadius: "30px 30px 0 0", background: c, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.14)", textAlign: "center", ...TO(62, "#fff"), lineHeight: "98px" }}><span style={{ position: "relative" }}>{ten}<span style={{ position: "absolute", left: -14, top: 34, height: 10, borderRadius: 5, width: `calc(${gach * 100}% + ${28 * gach}px)`, background: "#FEF08A", opacity: gach ? 1 : 0 }} /></span></div>{[0.2, 0.8].map((k) => <div key={k} style={{ position: "absolute", left: 790 * k - 9, top: -22, width: 18, height: 54, borderRadius: 9, background: "#A8A29E" }} />)}<div style={{ position: "relative", height: 88 * 5 + 36 }}>{Array.from({ length: n }, (_, i) => { const d = i + 1, q = d < tet && d >= tet - 14 ? kep(to * 14 - (tet - 1 - d)) : 0, o = i + lech; return <div key={i} style={{ position: "absolute", left: 32 + (o % 7) * 104, top: 20 + Math.floor(o / 7) * 88, width: 96, height: 80, borderRadius: 14, background: `color-mix(in srgb, ${C.acc} ${Math.round(q * 100)}%, #F1EFEC)`, display: "grid", placeItems: "center", ...TO(42, q > 0.5 ? "#fff" : "#78716C") }}>{d}</div>; })}</div></div>;
const XeLu: React.FC<{ lan: number }> = ({ lan }) => { const f = useCurrentFrame(), r = Math.sin(f * 1.4) * 1.2; return <svg width={470} height={300} viewBox="0 0 470 300" style={{ display: "block", overflow: "visible" }}><g transform={`translate(0 ${r})`}><path d="M96 34 H276 V50 H96Z" fill="#B45309" /><path d="M112 50 V140 M262 50 V140" stroke="#57504A" strokeWidth={12} /><path d="M20 132 H330 Q352 132 356 154 L362 214 H20 Q8 214 8 202 V144 Q8 132 20 132Z" fill="#F59E0B" /><path d="M8 186 H359 L362 214 H20 Q8 214 8 202Z" fill="#1C1008" opacity={0.17} /><path d="M24 144 H300" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.45} /><path d="M340 170 H430 V214" stroke="#57504A" strokeWidth={18} fill="none" strokeLinejoin="round" /><rect x={30} y={90} width={18} height={44} rx={6} fill="#57504A" /></g>{([[86, 72, "#44403C", "#A8A29E"], [386, 84, "#94A3B8", "#E2E8F0"]] as const).map(([x, R, c, c2], i) => <g key={x}><circle cx={x} cy={300 - R} r={R} fill={c} /><circle cx={x} cy={300 - R} r={R * 0.62} fill={c2} /><g transform={`rotate(${((lan / R) * 180) / Math.PI} ${x} ${300 - R})`}>{[0, 60, 120].map((a) => <path key={a} d={`M${-R * 0.6} 0 H${R * 0.6}`} transform={`translate(${x} ${300 - R}) rotate(${a})`} stroke={i ? "#94A3B8" : "#57504A"} strokeWidth={9} />)}</g><circle cx={x} cy={300 - R} r={R * 0.2} fill="#57504A" /></g>)}</svg>; };
const Y35 = Array.from({ length: 35 }, (_, j) => { const i = j - 11; return i >= 0 ? Y[i] : 4.75 + 0.0075 * i + SZ[i + 12] + NZ[(i + 24) % 24]; }), MA = Y.map((_, i) => Y35.slice(i, i + 12).reduce((a, c) => a + c, 0) / 12);
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), voi = w(b, 5, "với"), n1 = w(b, 7, "năm"), n2 = w(b, 7, "hai") - 20, duong = w(b, 8, "đừng"), xu = w(b, 10, "xu");
  const X = (i: number) => 100 + i * (1720 / 23), YY = (v: number) => 770 - (v - 4.1) * 262, lx = muot(f, t9 + 16, t10 + 52, 500, 1760), ip = (lx - 100) / (1720 / 23), ym = (v: number[], t: number) => { const i = kep(Math.floor(t), 0, 22), u = kep(t - i); return v[i] + (v[i + 1] - v[i]) * u; }, yl = YY(ym(MA, kep(ip - 2.4, 0, 23)));
  const tren = [...Array.from({ length: 24 }, (_, i) => i).filter((i) => i > ip).map((i) => `${X(i)},${YY(Y[i])}`)], dauR = `${lx},${YY(ym(MA, ip))}`, phang = [...Array.from({ length: 24 }, (_, i) => i).filter((i) => i < ip).map((i) => `${X(i)},${YY(MA[i])}`), dauR];
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Đừng so với <Acc c={C.bad}>tháng trước</Acc></>} steps={[[w(b, 4, "2%"), <>Chỉ tăng <Acc>2%</Acc></>], [t1, <>So với <Acc c="#047857">tháng này năm ngoái</Acc></>]]} />
        <CotNguoi x={130} at={0} v={5} ten="tháng trước" c="#8A817A" nguoi={<Person size={270} shirt={SLATE} look="short" mood="worried" />} tut={muot(f, t1 - 4, t1 + 12, 0, 700)} />
        {f >= t1 + 6 && <CotNguoi x={130} at={t1 + 8} v={5.49} ten="Tết năm ngoái" so="5,49 tỷ" atSo={w(b, 3, "5,49")} c="#E08A1E" tet nguoi={<Person size={270} shirt={AMBER} look="short" mood="happy" />} />}
        <CotNguoi x={590} at={3} v={5.6} ten={<Tan moc={[t1 + 4]}><span>tháng này</span><span>Tết năm nay</span></Tan>} so="5,6 tỷ" atSo={w(b, 2, "5,6")} c="#059669" tet nguoi={<Person size={270} shirt={EMERALD} look="short" mood="happy" />} />
        <Khi den={t1}><Dau at={w(b, 0, "đừng")} x={172} y={580} size={92} goc={-10}>LỆCH</Dau></Khi>
        <Ng at={4} x={1220} size={430} shirt={ROSE} look="glasses" mood="neutral" moc={[[t1, "happy"], [w(b, 4, "2%"), "neutral"]]} />
        <Chu at={w(b, 4, "2%") - 4} x={1435} y={214} w={600} size={210} c={C.acc}>+2%</Chu>
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ từ 0</Note>
      </Phase>
      {/* hai tấm gương: một tấm nhà cười, một tấm soi thật */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Cùng một tháng…</>} steps={[[w(b, 6, "hai"), <>…hai <Acc>câu chuyện khác hẳn</Acc></>]]} />
        <Ng at={t5} x={770} size={380} shirt={EMERALD} look="short" mood="neutral" moc={[[t6, "worried"]]} />
        {([[120, t5, "12%", 1.42, C.bad, "#FDE68A", "#B45309"], [1240, voi, "2%", 0.86, "#6D28D9", "#DDD6FE", C.acc]] as [number, number, string, number, string, string, string][]).map(([x, at, t, sy, c, nen, vien]) => <Len key={t} at={at} style={{ left: x, top: 242 }}><div style={{ position: "relative", width: 560, height: DAT0 - 242, boxSizing: "border-box", border: `24px solid ${vien}`, borderBottomWidth: 30, borderRadius: "250px 250px 24px 24px", background: `linear-gradient(135deg, #F0F9FF, ${nen})`, overflow: "hidden" }}><div style={{ position: "absolute", left: 86, bottom: 96, transformOrigin: "50% 100%", transform: `scale(${sy > 1 ? 1.06 + 0.03 * Math.sin(f / 9) : 0.86}, ${sy + (sy > 1 ? 0.04 * Math.sin(f / 9) : 0)})` }}><Person size={340} shirt={EMERALD} look="short" mood={sy > 1 ? "happy" : "neutral"} /></div><svg width={512} height={560} style={{ position: "absolute", left: 0, top: 0 }}><path d="M70 330 L300 20 M120 380 L390 40" stroke="#fff" strokeWidth={22} opacity={0.4} strokeLinecap="round" /></svg><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 176, background: "#fff", textAlign: "center", ...TO(150, c), lineHeight: "168px" }}>{t}</div></div></Len>)}
      </Phase>
      {/* Tết trượt giữa hai tháng dương */}
      <Phase from={t7} to={t9 - 2}>
        <Dau0 at={t7} size={88} base={<>Tết là <Acc c="#B45309">lịch âm</Acc></>} steps={[[duong, <>Đừng so theo <Acc c={C.bad}>tháng dương</Acc></>], [t8, <>So theo <Acc>số ngày trước Tết</Acc></>]]} />
        {([[130, "Tháng 1 · 2025", 31, 2, 29, SKY, n1], [1000, "Tháng 2 · 2026", 28, 6, 17, EMERALD, n2]] as [number, string, number, number, number, string, number][]).map(([x, t, n, l, d, c, at], i) => { const o = d - 1 + l, px = 32 + (o % 7) * 104 - 10, py = 124 + Math.floor(o / 7) * 88 - 18; return <Pop key={t} at={t7 + i * 5} kieu="treo" style={{ left: x, top: 250 }}><LichT ten={t} n={n} lech={l} tet={d} to={muot(f, w(b, 8, "số"), w(b, 8, "tết") + 4, 0, 1)} c={c} gach={muot(f, w(b, 8, "tháng"), w(b, 8, "tháng") + 12, 0, 1)} /><Roi at={at} x={px} y={py} cao={200} d={11}><div style={{ transform: `rotate(${nay(f, at, 11) * 160}deg)` }}><Mai size={116} /></div></Roi></Pop>; })}
        <Note at={t7} top={862}>mùng 1 Tết: 29/1/2025 và 17/2/2026 · tô tím 14 ngày trước Tết</Note>
      </Phase>
      {/* xe lu: răng cưa phía trước, đường phẳng phía sau */}
      <Phase from={t9}>
        <Dau0 at={t9} size={88} base={<>Cách 2: <Acc>trung bình trượt</Acc></>} steps={[[xu - 4, <><Acc>Xu hướng</Acc> lộ ra</>], [t10, <>Răng cưa <Acc c="#B45309">phẳng bớt</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t9) }}><defs><clipPath id="datlu"><rect x={100} y={100} width={1720} height={DAT0 - 100} rx={24} /></clipPath></defs><g clipPath="url(#datlu)"><polygon points={`100,${DAT0} ${phang.join(" ")} ${tren.join(" ")} 1820,${DAT0}`} fill="#C99A62" /><polyline points={[dauR, ...tren].join(" ")} fill="none" stroke="#8A5527" strokeWidth={18} strokeLinejoin="round" /><polyline points={phang.join(" ")} fill="none" stroke={C.acc} strokeWidth={24} strokeLinejoin="round" />{Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={130 + ((i * 211) % 1660)} cy={690 + ((i * 53) % 130)} rx={13} ry={6} fill="#1C1008" opacity={0.13} />)}</g></svg>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t9), transform: `translate(${lx - 386}px, ${yl - 306}px)` }}><div style={{ position: "absolute", left: 104, top: 26 }}><Person size={130} shirt={ROSE} look="glasses" mood="happy" /></div><XeLu lan={lx} /></div>
        <Note top={862}>trung bình 12 tháng gần nhất · chuỗi số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Dự báo: đan tiếp theo mẫu cũ, quăng lưới, bản tin bão ---------- */
const FC = [0, 1, 2, 3, 4, 5].map((i) => 4.75 + 0.0075 * (24 + i) + SZ[i]);
const Ca: React.FC<{ w?: number }> = ({ w: W = 220 }) => { const f = useCurrentFrame(), q = Math.sin(f / 4) * 8; return <svg width={W} height={W * 0.55} viewBox="0 0 220 121" style={{ display: "block", overflow: "visible" }}><path d={`M58 60 L${10 + q * 0.4} ${18 + q} Q${26} 60 ${10 + q * 0.4} ${102 + q}Z`} fill="#EA580C" /><path d="M48 60 Q100 4 170 24 Q210 38 214 62 Q206 88 168 98 Q100 118 48 60Z" fill="#FB923C" /><path d="M56 68 Q110 100 212 66 Q204 88 168 98 Q100 118 56 68Z" fill="#1C1008" opacity={0.14} /><path d="M100 26 Q124 -4 150 20Z" fill="#EA580C" /><path d="M118 32 Q104 60 118 90 M92 36 Q78 60 90 86" stroke="#fff" strokeWidth={8} opacity={0.6} fill="none" strokeLinecap="round" /><circle cx={178} cy={50} r={11} fill="#fff" /><circle cx={181} cy={51} r={6} fill="#1C1917" /><path d="M196 74 q8 0 13 -5" stroke="#7C2D12" strokeWidth={4} fill="none" strokeLinecap="round" /></svg>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), xuh = w(b, 2, "xu"), lap = w(b, 2, "lặp"), bay7 = w(b, 3, "bảy"), a69 = w(b, 4, "6,9"), a76 = w(b, 4, "7,6"), a73 = w(b, 4, "7,3"), nam = w(b, 7, "năm");
  const px = (v: number) => 770 + (v - 6.5) * 700, ld = Math.min(1, kep((f - bay7) / 15)), xR = px(6.9) + (px(7.6) - px(6.9)) * muot(f, a69, a76 + 4, 0.08, 1), Hs = 560, day = 800;
  const dan = Math.max(0, f - t2) * 4.4, G = (x: number) => { const u = (((x / 330) % 1) + 1) % 1; return u < 0.22 ? 1 - em(u / 0.22) : u < 0.62 ? 0.15 * em((u - 0.22) / 0.4) : 0.15 + 0.85 * em((u - 0.62) / 0.38); };
  const gX = (i: number) => 660 + i * 61, gY = (v: number) => 640 - (v - 4.1) * 205, H12 = Y.slice(11), pts = [H12[12], ...FC], g5 = muot(f, t5 + 10, w(b, 5, "loe") + 14, 0, 6), up: string[] = [], dn: string[] = [], giua: string[] = [];
  for (let i = 0; i <= Math.min(6, Math.ceil(g5)); i++) { const u = Math.min(i, g5), k = Math.floor(u), r = u - k, v = pts[k] + ((pts[k + 1] ?? pts[k]) - pts[k]) * r; giua.push(`${gX(12 + u)} ${gY(v)}`); up.push(`${gX(12 + u)} ${gY(v + 0.1 * u)}`); dn.unshift(`${gX(12 + u)} ${gY(v - 0.1 * u)}`); }
  const bao = muot(f, t6 + 4, nam + 14, 0.16, 1), hep = muot(f, t8 + 2, t8 + 26, 0, 1), rong = (u: number) => 18 + 168 * u * (1 - 0.94 * hep), xB = 1600, dB = 780 * bao;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Giờ mới tới <Acc>dự báo</Acc></>} steps={[[t1, <>Dự báo <Acc c={C.bad}>không phải bói</Acc></>]]} />
        <Pop at={0} kieu="cuon" style={{ left: 100, top: 226 }}><svg width={1720} height={610} viewBox="0 0 1720 560" preserveAspectRatio="none">{[0, 1].map((k) => <g key={k} transform={k ? "translate(1720 0) scale(-1 1)" : undefined}><path d="M0 0 H340 Q330 210 190 330 Q150 440 170 560 H0Z" fill="#6D28D9" /><path d="M80 0 Q90 280 40 560 M180 0 Q180 220 110 380 M270 0 Q256 170 190 280" stroke="#1C1008" strokeWidth={18} opacity={0.16} fill="none" /><path d="M30 0 Q40 260 14 520" stroke="#fff" strokeWidth={10} opacity={0.22} fill="none" /></g>)}</svg></Pop>
        <Ng at={0} x={560} y={DAT0 - 560} size={440} shirt="#7C2D12" look="long" mood="blank" moc={[[t1 + 6, "worried"]]} />
        <Pop at={2} kieu="moc" style={{ left: 400, top: 700 }}><svg width={1120} height={136}><path d="M0 14 Q560 -14 1120 14 V136 H0Z" fill="#9F1239" /><path d="M0 14 Q560 -14 1120 14 V40 Q560 14 0 40Z" fill="#FBBF24" /><path d="M200 34 V136 M430 26 V136 M690 26 V136 M920 34 V136" stroke="#1C1008" strokeWidth={14} opacity={0.14} /></svg></Pop>
        <Pop at={3} kieu="moc" style={{ left: 1030, top: 380 }}><svg width={340} height={340} viewBox="0 0 340 340" style={{ overflow: "visible" }}><path d="M90 290 H250 L280 336 H60Z" fill="#92400E" /><path d="M200 290 H250 L280 336 H210Z" fill="#1C1008" opacity={0.2} /><circle cx={170} cy={156} r={146} fill="#A78BFA" /><path d="M170 10 A146 146 0 0 1 170 302 A190 190 0 0 0 170 10Z" fill="#1C1008" opacity={0.14} />{[0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 20} ${190 - i * 40} q50 ${-40 + Math.sin(f / 9 + i) * 24} 100 0 t90 ${Math.cos(f / 11 + i) * 16}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.4} />)}<path d="M66 110 Q84 54 140 40" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.75} /></svg></Pop>
        <Dau at={w(b, 1, "không")} x={960} y={490} size={116} goc={-9}>KHÔNG</Dau>
      </Phase>
      {/* đan khăn: phần mới nối tiếp đúng mẫu cũ */}
      <Phase from={t2} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Kéo dài <Acc>xu hướng</Acc></>} steps={[[lap, <>…và lặp lại <Acc c="#B45309">nhịp mùa vụ</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2, 6) }}><defs><clipPath id="khan"><path d="M100 420 L1370 332 V662 L100 750Z" /></clipPath><pattern id="mui" width={26} height={24} patternUnits="userSpaceOnUse"><path d="M2 4 L13 18 L24 4" fill="none" stroke="#1C1008" strokeWidth={4} opacity={0.09} strokeLinecap="round" strokeLinejoin="round" /></pattern></defs>
          <g clipPath="url(#khan)"><rect x={90} y={300} width={1330} height={480} fill="#FCE7D2" /><g transform={`translate(${-dan} ${dan * 0.0692})`}><rect x={1370} y={-400} width={2000} height={1700} fill="#DDD6FE" /><path d={`M1370 100 V1000`} stroke={C.acc} strokeWidth={8} strokeDasharray="20 16" /></g><g transform={`translate(${-(dan % 26)} ${(dan % 26) * 0.0692})`}><rect x={60} y={280} width={1420} height={520} fill="url(#mui)" /></g>
            <polyline points={Array.from({ length: 220 }, (_, i) => { const x = 94 + i * 6; return `${x},${690 - (x - 100) * 0.0692 - 190 * G(x + dan - 200)}`; }).join(" ")} fill="none" stroke="#F59E0B" strokeWidth={24} strokeLinejoin="round" /><path d="M100 706 L1400 616" stroke={C.acc} strokeWidth={ti(f, xuh) * 8 + 14} strokeDasharray="44 14" strokeDashoffset={dan} /></g>
          <path d="M100 420 L1370 332 M100 750 L1370 662" stroke="#D9A066" strokeWidth={12} strokeDasharray="14 12" strokeDashoffset={dan} strokeLinecap="round" /></svg>
        <Ng at={t2} x={1430} size={400} shirt={ROSE} look="bun" camTrai={1} camTraiG={GDAN} mood="happy" z={4} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, overflow: "visible", opacity: ti(f, t2, 6) }}><path d={`M1240 790 Q1420 ${836 + Math.sin(f / 5) * 8} 1534 712`} stroke={ROSE} strokeWidth={8} fill="none" /><circle cx={1180} cy={772} r={62} fill={ROSE} /><path d="M1128 750 Q1180 700 1232 746 M1122 778 Q1190 730 1240 786 M1140 814 Q1200 770 1226 814" stroke="#fff" strokeWidth={7} opacity={0.4} fill="none" strokeLinecap="round" /><path d="M1200 713 A62 62 0 0 1 1180 834 Q1236 790 1200 713Z" fill="#1C1008" opacity={0.14} />{[[`M1300 450 L${DX + 16} ${DY + 30}`, DX, DY], [`M1290 748 L${DX + 40} ${DY - 16}`, DX, DY]].map(([d, x, y], i) => <g key={i} transform={`rotate(${(i ? 1 : -1) * Math.sin(f / 3.4 + i) * 3} ${x} ${y})`}><path d={d as string} stroke="#8A5527" strokeWidth={16} strokeLinecap="round" /></g>)}</svg>
        <Chu trai at={t2 + 4} x={130} y={262} w={500} size={56} c="#92400E">đã qua</Chu><Chu trai at={xuh} x={1010} y={248} w={400} size={56} c="#6D28D9">đan tiếp</Chu>
      </Phase>
      {/* xiên một con số hay quăng lưới một khoảng */}
      <Phase from={t3} to={t5 - 2}>
        <Dau0 at={t4} size={84} base={<>Tử tế thì nói <Acc>một khoảng</Acc></>} steps={[[a73, <>…nhiều khả năng <Acc>quanh 7,3</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t3 - 1, 6), overflow: "visible" }}><defs><clipPath id="bien"><rect x={100} y={Hs - 20} width={1720} height={DAT0 - Hs + 20} rx={24} /></clipPath><clipPath id="luoi"><path d={`M${px(6.9)} ${Hs} Q${px(6.9)} ${day - 30} ${(px(6.9) + xR) / 2} ${day - 30} Q${xR} ${day - 30} ${xR} ${Hs}Z`} /></clipPath></defs>
          <g clipPath="url(#bien)"><path d={`M${60 - (f * 1.2) % 120} ${Hs} ${Array.from({ length: 17 }, () => "q30 -13 60 0 t60 0").join(" ")} V900 H0Z`} fill="#7DD3FC" /><rect x={100} y={700} width={1720} height={140} fill="#0369A1" opacity={0.16} /><rect x={100} y={day} width={1720} height={60} fill="#E9C98F" /></g></svg>
        {/* cầu tàu */}
        <Pop at={t3} kieu="moc" style={{ left: 100, top: Hs - 34 }}><svg width={620} height={DAT0 - Hs + 34}>{[50, 300, 550].map((x) => <rect key={x} x={x} y={30} width={26} height={280} fill="#7C4A1E" />)}<rect width={620} height={42} rx={8} fill="#B7793C" /><rect y={28} width={620} height={14} fill="#1C1008" opacity={0.2} />{[120, 250, 380, 510].map((x) => <rect key={x} x={x} width={5} height={42} fill="#1C1008" opacity={0.15} />)}</svg></Pop>
        {/* cái lao cắm đúng một chỗ */}
        {f >= bay7 && <Khi den={a69 + 6} d={14}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${860 + (px(7) - 860) * ld}px, ${500 + (day - 6 - 500) * ld * ld - Math.sin(ld * Math.PI) * 60}px) rotate(${-14 + 14 * ld + (ld >= 1 ? Math.sin((f - bay7 - 15) * 1.1) * 4 * Math.max(0, 1 - (f - bay7 - 15) / 20) : 0) - 60 * (1 - ld)}deg)`, transformOrigin: "0 0" }}><svg width={40} height={390} style={{ position: "absolute", left: -20, top: -380, overflow: "visible" }}><path d="M20 0 V350" stroke="#8A5527" strokeWidth={14} strokeLinecap="round" /><path d="M4 340 L20 388 L36 340Z" fill="#475569" /><g transform={`translate(22 0) scale(${Math.max(0, swing(f, bay7 + 13, 9, 120))} 1)`}><path d="M0 14 H138 L112 52 L138 90 H0Z" fill={C.bad} /><text x={54} y={73} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}` }} fill="#fff">7</text></g></svg></div></Khi>}
        <Ng at={t3} x={110} y={Hs - 34 - 290} size={290} shirt="#44403C" tie mood="happy" moc={[[w(b, 3, "chắc") + 6, "worried"]]} />
        <Ng at={w(b, 3, "ai")} x={420} y={Hs - 34 - 290} size={290} shirt={ROSE} look="glasses" mood="neutral" moc={[[t4, "happy"]]} />
        <Khi den={t4 - 2}><Bong at={w(b, 3, "tháng")} x={120} y={118} size={62} duoi="duoi">Tháng sau 7 tỷ!</Bong><Bong at={w(b, 3, "chắc")} x={660} y={150} size={62} c={C.bad} duoi="trai">Chắc tới đâu?</Bong></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${px(7.3) - 120 + Math.sin(f / 19) * muot(f, a69, a76, 60, 12) + 14}px, ${650 + Math.sin(f / 11) * 12}px)`, opacity: ti(f, t3 + 2) }}><Ca w={240} /></div>
        {/* lưới căng từ 6,9 tới 7,6 */}
        <Khi tu={a69 - 6}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g clipPath="url(#luoi)">{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${px(6.9) - 260 + i * 34} ${Hs - 10} l260 260 M${px(6.9) - 0 + i * 34} ${Hs - 10} l-260 260`} stroke="#fff" strokeWidth={5} opacity={0.75} />)}</g><path d={`M${px(6.9)} ${Hs} Q${px(6.9)} ${day - 30} ${(px(6.9) + xR) / 2} ${day - 30} Q${xR} ${day - 30} ${xR} ${Hs}`} fill={C.acc} fillOpacity={0.12} stroke={C.acc} strokeWidth={11} /><path d={`M${px(6.9)} ${Hs} H${xR}`} stroke={C.acc} strokeWidth={11} />{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={px(6.9) + ((xR - px(6.9)) * i) / 6} cy={Hs + Math.sin(f / 9 + i) * 4} r={17} fill={i % 2 ? "#fff" : ROSE} stroke={ROSE} strokeWidth={5} />)}</svg></Khi>
        {([[6.9, a69, 104, C.ink], [7.6, a76, 104, C.ink]] as [number, number, number, string][]).map(([v, at, z, c]) => <Chu key={v} at={at} x={px(v)} y={400} w={260} size={z} c={c}>{comma(v, 1)}</Chu>)}
        <Chu at={a73} x={px(7.3)} y={336} w={320} size={160} c={C.acc}>7,3</Chu><Ten at={a73 + 4} d={`M${px(7.3)} 546 V640`} c={C.acc} net={13} />
        <Note at={t4} top={862}>số minh hoạ · tỷ đồng</Note>
      </Phase>
      {/* bản tin: từ biểu đồ sang đường đi cơn bão */}
      <Phase from={t5}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Càng xa, <Acc>càng loe ra</Acc></>} steps={[[t8, <>Vẽ hẹp mãi mới <Acc c={C.bad}>đáng ngờ</Acc></>], [t6, <>Giống <Acc>dự báo bão</Acc></>]]} />
        <div style={{ position: "absolute", left: 580, top: 226, transform: `translateY(${muot(f, t5 - 1, t5 + 16, 60, 0)}px)` }}><svg width={1240} height={612} style={{ display: "block" }}><path d="M250 560 L210 612 M990 560 L1030 612" stroke="#57504A" strokeWidth={22} strokeLinecap="round" /><rect width={1240} height={572} rx={32} fill="#292524" /><rect x={22} y={22} width={1196} height={528} rx={16} fill="#FBFAF8" /></svg></div>
        <Khi den={t6 + 6}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t5) }}><path d={`M${gX(12)} 270 V750`} stroke="#A8A29E" strokeWidth={5} strokeDasharray="10 14" /><text x={gX(12) - 20} y={736} textAnchor="end" style={{ font: `800 46px ${DISPLAY}` }} fill={C.ink3}>hôm nay</text>{g5 > 0.02 && <path d={`M${[...up, ...dn].join(" L")}Z`} fill={C.acc} opacity={0.26} />}<path d={`M${H12.map((v, i) => `${gX(i)} ${gY(v)}`).join(" L")}`} fill="none" stroke={C.ink} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" />{g5 > 0.02 && <path d={`M${giua.join(" L")}`} fill="none" stroke={C.acc} strokeWidth={12} strokeDasharray="26 18" strokeLinejoin="round" />}</svg></Khi>
        <Khi tu={t6 - 4}><svg width={1196} height={528} style={{ position: "absolute", left: 602, top: 248 }}><defs><clipPath id="bao"><rect width={1196} height={528} rx={16} /></clipPath></defs><g clipPath="url(#bao)"><rect width={1196} height={528} fill="#BAE6FD" />{[70, 170, 270, 370, 470].map((y, i) => <path key={y} d={`M${-200 + ((f * 0.8 + i * 40) % 120)} ${y} ${Array.from({ length: 13 }, () => "q30 -14 60 0 t60 0").join(" ")}`} fill="none" stroke="#7DD3FC" strokeWidth={7} />)}
          <path d="M0 0 H210 C190 80 260 120 222 200 C190 270 150 290 176 370 C196 440 150 480 160 528 H0Z" fill="#86EFAC" /><path d="M210 0 C190 80 260 120 222 200 C190 270 150 290 176 370 C196 440 150 480 160 528" fill="none" stroke="#22C55E" strokeWidth={12} />
          <path d={`M${xB - 602} ${264 - 18} L${xB - 602 - dB} ${264 - rong(bao)} A${rong(bao) * 0.5} ${rong(bao)} 0 0 0 ${xB - 602 - dB} ${264 + rong(bao)} L${xB - 602} ${264 + 18}Z`} fill="#fff" opacity={0.75} stroke={hep > 0.02 ? C.bad : "#fff"} strokeOpacity={hep} strokeWidth={8} /><path d={`M${xB - 602} 264 H${xB - 602 - dB}`} stroke={C.bad} strokeWidth={9} strokeDasharray="24 18" />
          <g transform={`translate(${xB - 602} 264) rotate(${-f * 5}) scale(1.25)`}>{[0, 120, 240].map((a) => <path key={a} d="M0 -24 C40 -60 84 -34 92 10 C70 -14 40 -14 20 8 Z" fill={C.bad} transform={`rotate(${a})`} />)}<circle r={30} fill={C.bad} /><circle r={11} fill="#fff" /></g></g></svg></Khi>
        <Khi den={t8 + 8}><Chu at={t7} x={1430} y={600} w={380} size={60}>ngày mai:<br /><Acc c="#047857">hẹp</Acc></Chu><Chu at={nam} x={1110} y={256} w={560} size={60}>5 ngày nữa: <Acc>rộng</Acc></Chu></Khi>
        <Dau at={w(b, 8, "đáng")} x={930} y={600} size={84} goc={-5}>ĐÁNG NGỜ</Dau>
        <Ng at={t5} x={110} size={440} shirt={C.acc} look="bob" mood="neutral" moc={[[t6, "happy"], [t8, "worried"]]} />
        <Note top={862}>hình minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Mép trên, mép dưới, cây lâu năm, sạp Tết, con ếch ---------- */
const BanhMi: React.FC<{ w?: number }> = ({ w: W = 150 }) => <svg width={W} height={W * 0.5} viewBox="0 0 150 75" style={{ display: "block", overflow: "visible" }}><path d="M4 48 Q8 8 75 8 Q142 8 146 48 Q146 70 126 70 H24 Q4 70 4 48Z" fill="#E09A3E" /><path d="M8 54 Q75 72 145 52 Q144 70 126 70 H24 Q8 70 8 54Z" fill="#1C1008" opacity={0.17} /><path d="M38 20 Q50 30 46 46 M70 14 Q82 26 78 44 M102 18 Q114 30 110 44" stroke="#FCE3B4" strokeWidth={9} strokeLinecap="round" fill="none" /></svg>;
const Lon: React.FC<{ w?: number }> = ({ w: W = 120 }) => <svg width={W} height={W * 0.95} viewBox="0 0 120 114" style={{ display: "block", overflow: "visible" }}><rect x={4} y={8} width={112} height={104} rx={12} fill="#94A3B8" /><rect x={4} y={28} width={112} height={64} fill="#0EA5E9" /><path d="M92 8 H104 Q116 8 116 20 V100 Q116 112 104 112 H92Z" fill="#1C1008" opacity={0.17} /><rect x={8} y={2} width={104} height={16} rx={8} fill="#CBD5E1" /><path d="M16 36 V86" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.6} /><ellipse cx={58} cy={60} rx={24} ry={14} fill="#fff" /><path d="M40 60 L32 52 V68Z" fill="#fff" /><circle cx={70} cy={57} r={3.4} fill="#0369A1" /></svg>;
const Ech: React.FC<{ w?: number; duoi?: number }> = ({ w: W = 170, duoi = 0 }) => <svg width={W} height={W * 0.8} viewBox="0 0 170 136" style={{ display: "block", overflow: "visible" }}><path d={`M34 100 Q${10 - 30 * duoi} ${110 + 26 * duoi} ${20 - 40 * duoi} ${132 + 22 * duoi} L${58 - 50 * duoi} ${132 + 26 * duoi}`} stroke="#15803D" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d={`M122 104 L${126 + 20 * duoi} ${130 - 10 * duoi} H${144 + 20 * duoi}`} stroke="#15803D" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M16 96 Q18 46 84 40 Q150 36 154 78 Q154 118 92 122 Q18 126 16 96Z" fill="#22C55E" /><path d="M20 102 Q90 116 153 86 Q148 119 92 122 Q26 125 20 102Z" fill="#DCFCE7" opacity={0.75} />{[104, 138].map((x) => <g key={x}><circle cx={x} cy={36} r={19} fill="#22C55E" /><circle cx={x + 2} cy={35} r={13} fill="#fff" /><circle cx={x + 5} cy={35} r={7} fill="#1C1917" /></g>)}<path d="M104 78 Q128 92 148 72" stroke="#14532D" strokeWidth={5} strokeLinecap="round" fill="none" /><path d="M38 70 Q48 56 66 52" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.45} fill="none" /></svg>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), nTren = w(b, 2, "nhập"), nDuoi = w(b, 3, "nhập"), thua = w(b, 3, "thừa"), mat = w(b, 2, "mất"), la = w(b, 6, "nhảy") - 6;
  const TR = 380, DU = 602, bay: [number, number, number][] = [[t6 + 2, 11, 46], [t6 + 14, 11, 46], [la, 26, 400], ...[0, 1, 2, 3, 4].map((i): [number, number, number] => [t7 + 2 + i * 14, 12, 46])];
  let ex = 230, ey = 0, dd = 0; const vet: React.ReactNode[] = [];
  bay.forEach(([a, d, h], i) => { const u = kep((f - a) / d), x0 = 230 + i * 128; if (u > 0) { ex = x0 + 128 * u; ey = 4 * h * u * (1 - u); dd = u < 1 ? Math.min(1, h / 90) * Math.sin(u * Math.PI) : 0; } if (u > 0) vet.push(<polyline key={i} points={Array.from({ length: 21 }, (_, q) => (q / 20) * u).map((q) => `${x0 + 128 * q},${672 - 4 * h * q * (1 - q)}`).join(" ")} fill="none" stroke={h > 90 ? C.bad : "#0369A1"} strokeWidth={9} strokeDasharray="3 18" strokeLinecap="round" />); });
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Có <Acc>cái khoảng</Acc> để làm gì?</>} steps={[[nDuoi, <>Nhập theo <Acc c={C.bad}>mép dưới</Acc></>], [t3, <>Hàng <Acc c="#B45309">mau hỏng</Acc></>], [nTren, <>Nhập theo <Acc c="#047857">mép trên</Acc></>], [t2, <>Hàng <Acc c="#0369A1">để lâu không hỏng</Acc></>], [t1, <>Để <Acc>nhập hàng</Acc> cho khéo</>]]} />
        <div style={{ position: "absolute", left: 100, top: TR, width: 1720, height: DU - TR, background: C.acc, opacity: 0.13 * ti(f, 4, 14), borderRadius: 12 }} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 4, 14) }}><path d={`M100 ${TR} H1820`} stroke="#059669" strokeWidth={9} strokeDasharray="30 18" /><path d={`M100 ${DU} H1820`} stroke={C.bad} strokeWidth={9} strokeDasharray="30 18" /></svg>
        <Chu at={8} x={960} y={TR - 74} w={360} size={58} c="#047857">mép trên</Chu>
        <Chu at={11} x={777} y={DU - 66} w={320} size={50} c={C.bad}>mép dưới</Chu>
        <Ng at={1} x={760} size={400} shirt="#B45309" look="curly" mood="neutral" moc={[[t1, "happy"], [mat, "worried"], [nTren + 6, "happy"], [thua, "worried"], [nDuoi + 6, "happy"]]} />
        <Khi tu={w(b, 2, "hết")} den={t3}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, mat - 2, nTren + 6, 0, 620)}px)` }}><Ng at={w(b, 2, "hết")} x={1400} size={400} shirt="#8B5CF6" look="long" mood="neutral" moc={[[mat - 6, "worried"]]} /></div></Khi>
        {/* đồ hộp: 1 hàng lúc đầu, nhập đầy tới mép trên */}
        {Array.from({ length: 16 }, (_, i) => { const h = Math.floor(i / 4), at = h === 0 ? t2 + i * 2 : nTren - 2 + (i - 4) * 2.2; return <Roi key={i} at={at} x={130 + (i % 4) * 136} y={DAT0 - 114 * (h + 1)} cao={150} d={9}><Lon w={124} /></Roi>; })}
        {/* bánh mì: chỉ xếp tới mép dưới, phần thừa vào thùng */}
        {Array.from({ length: 12 }, (_, i) => { const h = Math.floor(i / 3), at = h === 0 ? t3 + i * 2 : nDuoi + (i - 3) * 2.4; return <Roi key={i} at={at} x={1170 + (i % 3) * 138} y={DAT0 - 66 - 57 * h} cao={130} d={9}><BanhMi w={142} /></Roi>; })}
        <Pop at={t3 + 4} kieu="moc" style={{ left: 1606, top: DAT0 - 236 }}><ThungRac size={210} mo={muot(f, thua - 6, thua + 6, 0, 1) - muot(f, nDuoi, nDuoi + 10, 0, 1)} /></Pop>
        {[0, 1].map((i) => { const at = thua + i * 9, u = kep((f - at) / 17); return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, at, 3) * (u > 0.85 ? (1 - u) / 0.15 : 1), transform: `translate(${1450 + 200 * u}px, ${680 - Math.sin(u * Math.PI) * 190 - 30 * u}px) rotate(${u * 130}deg)` }}><BanhMi w={120} /></div>; })}
        <Note top={862}>hình minh hoạ</Note>
      </Phase>
      {/* người dài hạn đứng cạnh cây, người thời vụ đứng trong sạp */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Dài hạn: nhìn <Acc>xu hướng</Acc></>} steps={[[t5, <>Mùa Tết: nhìn <Acc c="#B45309">mùa vụ</Acc></>]]} />
        <Pop at={t4} kieu="moc" style={{ left: 420, top: 220, width: 460, height: DAT0 - 220 }}><div style={{ position: "absolute", left: 230 - muot(f, t4, t5, 400, 560) * 0.375, bottom: 0 }}><Cay h={muot(f, t4, t5, 400, 560)} loai={0} gio={Math.sin(f / 22) * 1.4} /></div></Pop>
        <Ng at={t4 + 2} x={120} size={420} shirt="#44403C" tie mood="happy" />
        <Len at={t4 + 6} style={{ left: 940, top: DAT0 - 590, isolation: "isolate", zIndex: 0 }}><DuQuay g={f * 1.1} R={236} nho /></Len>
        <Ng at={t5 + 6} x={1390} y={DAT0 - 490} size={350} shirt={ROSE} look="bun" mood="happy" raise z={2} />
        <Len at={t5 + 2} style={{ left: 1290, top: 290, zIndex: 3 }}><svg width={530} height={546} viewBox="0 0 530 546" style={{ overflow: "visible" }}><path d="M34 90 V546 M496 90 V546" stroke="#8A5527" strokeWidth={20} /><path d="M40 0 H490 L530 78 H0Z" fill="#DC2626" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 88.3} 78 h88.3 v26 a44 34 0 0 1 -88.3 0Z`} fill={i % 2 ? "#FDE68A" : "#DC2626"} />)}<path d="M0 78 H530 V90 H0Z" fill="#1C1008" opacity={0.15} /><rect x={6} y={384} width={518} height={162} rx={12} fill="#C98B4B" /><rect x={6} y={384} width={518} height={26} rx={12} fill="#E3B277" /><path d="M6 410 H524 V422 H6Z" fill="#1C1008" opacity={0.17} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 432, textAlign: "center", ...TO(78, "#fff") }}>chợ Tết</div></Len>
      </Phase>
      {/* con ếch: một cú nhảy vọt rồi lại nhảy bình thường */}
      <Phase from={t6}>
        <Dau0 at={t6} size={88} base={<>Một <Acc c={C.bad}>cú nhảy lạ</Acc>…</>} steps={[[w(b, 7, "có"), <>…xem có <Acc>lặp lại không</Acc></>], [t7, <>Chờ đã…</>], [w(b, 6, "đừng"), <>…<Acc>đừng vội</Acc> làm gì</>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t6 - 1, 6) }}><defs><clipPath id="ao"><rect x={100} y={700} width={1720} height={136} rx={24} /></clipPath></defs><g clipPath="url(#ao)"><rect x={100} y={712} width={1720} height={130} fill="#7DD3FC" />{[736, 776, 812].map((y, i) => <path key={y} d={`M${40 + ((f * 0.9 + i * 50) % 120)} ${y} ${Array.from({ length: 14 }, () => "q30 -9 60 0 t60 0").join(" ")}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.45} />)}<path d="M1400 836 Q1400 706 1470 706 H1830 V840Z" fill="#65A30D" /><path d="M1400 836 Q1400 760 1440 740 H1830 V840Z" fill="#92602F" /></g>{Array.from({ length: 9 }, (_, i) => <g key={i}><ellipse cx={230 + i * 128} cy={736} rx={60} ry={17} fill="#15803D" /><ellipse cx={230 + i * 128} cy={731} rx={60} ry={16} fill="#4ADE80" /><path d={`M${230 + i * 128} 731 l44 -12`} stroke="#15803D" strokeWidth={5} /></g>)}{vet}</svg>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t6 - 1, 6), transform: `translate(${ex - 66}px, ${732 - 104 - ey}px) rotate(${-26 * dd}deg)` }}><Ech w={132} duoi={dd} /></div>
        <Ng at={t6} x={1410} y={724 - 400} size={400} shirt={EMERALD} look="glasses" mood="neutral" moc={[[la + 6, "worried"], [w(b, 6, "đừng"), "neutral"]]} />
        <Pop at={w(b, 6, "đừng")} kieu="xoay" style={{ left: 1690, top: 590, zIndex: 3 }}><Icon name="cup" size={140} color={AMBER} /></Pop>
        <Note top={862}>mỗi lá sen là một ngày · hình minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4);
  const day = (k: number) => Array.from({ length: 30 }, (_, i) => 60 + i * 2.6 + (i > 16 ? (i - 16) * 5 : 0) - (i > 27 ? 40 : 0) + Math.sin(i * 1.9 + k * 2) * 9 + k * 5);
  const X = (i: number) => 40 + i * 37, YY = (v: number) => 300 - v * 1.25;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 660, boxSizing: "border-box" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu 30 ngày trước Tết, so với 30 ngày trước Tết năm ngoái</UserBubble></div>
          <Pop at={s(b, 1)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "22px 30px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 34, font: `600 28px ${FONT}` }}><span style={{ color: C.acc }}>━ năm nay</span><span style={{ color: C.ink3 }}>━ năm ngoái</span><Pop at={w(b, 1, "ghi")} style={{ position: "relative", marginLeft: "auto" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>5,6 so với 5,49 tỷ · +2%</Tag></Pop></div>
            <svg width={1140} height={350} style={{ marginTop: 10 }}><line x1={30} x2={1125} y1={306} y2={306} stroke="#E7E5E4" strokeWidth={3} /><Draw d={path(day(0), X, YY)} c="#A8A29E" at={s(b, 1) + 6} dur={26} sw={6} /><Draw d={path(day(1), X, YY)} c={C.acc} at={s(b, 1) + 16} dur={30} sw={7} /><text x={40} y={342} style={{ font: `600 24px ${FONT}` }} fill={C.ink3}>30 ngày trước Tết</text><text x={1113} y={342} textAnchor="end" style={{ font: `600 24px ${FONT}` }} fill={C.ink3}>giao thừa</text></svg>
          </Pop></div></AppWindow></Pop>
        <Note left={330} top={830}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Pop at={t2} style={{ left: 460, top: 190, width: 1000 }}><AppWindow title="Dashboard" style={{ position: "relative" }}><div style={{ padding: 40, display: "flex", gap: 30 }}><Card style={{ flex: 1.3, padding: "34px 40px" }}><div style={{ font: `600 30px ${FONT}`, color: C.ink3 }}>Doanh thu trước Tết</div><div style={{ font: `800 120px ${DISPLAY}`, letterSpacing: "-.04em" }}>5,6 tỷ</div><Pop at={w(b, 2, "mốc")} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>▲ 2% so với cùng kỳ Tết trước</Tag></Pop></Card><Card style={{ flex: 0.7, padding: 30 }}><svg width={230} height={230}>{[0.6, 0.75, 0.68, 1].map((h, i) => <rect key={i} x={i * 58} y={230 - h * 210} width={42} height={h * 210} rx={9} fill={i === 3 ? C.acc : "#E7E5E4"} />)}</svg></Card></div></AppWindow></Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 680, textAlign: "center", font: `700 46px ${FONT}` }}><Strike at={s(b, 3) + 14}>+12%, mừng hụt</Strike></Pop>
      </Phase>
      <Phase from={t4}>
        <Pop at={t4} style={{ left: 330, top: 130, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 470, boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vì sao chỉ tăng 2%?</UserBubble></div><Pop at={s(b, 5)} style={{ position: "relative", marginTop: 22, display: "flex", gap: 26 }}>{([["Theo kênh", [["Sàn", 9], ["Web", 4], ["Cửa hàng", -8]]], ["Theo mặt hàng", [["Hộp quà", 7], ["Mứt", 1], ["Bánh", -4]]]] as [string, [string, number][]][]).map(([t, r], j) => <div key={t} style={{ flex: 1, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "20px 28px" }}><div style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>{t}</div>{r.map(([n, v], i) => <div key={n} style={{ display: "flex", alignItems: "center", height: 66, font: `700 30px ${FONT}` }}><span style={{ width: 170 }}>{n}</span><div style={{ position: "relative", flex: 1, height: 30 }}><div style={{ position: "absolute", height: 30, borderRadius: 7, background: v > 0 ? EMERALD : C.bad, left: v > 0 ? "45%" : `${45 + v * 4.6}%`, width: `${Math.abs(v) * 4.6 * lerp(f, s(b, 5) + 6 + (i + j * 3) * 3, s(b, 5) + 18 + (i + j * 3) * 3, 0, 1)}%` }} /></div><span style={{ width: 80, textAlign: "right", color: v > 0 ? "#047857" : C.bad }}>{v > 0 ? "+" : "−"}{Math.abs(v)}%</span></div>)}</div>)}</Pop></div></AppWindow></Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 710, textAlign: "center", font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }}>Nhập thêm hay không: <Acc>bạn quyết</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Rút cái bục Tết ra, còn lại bao nhiêu ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), tru = w(b, 1, "trừ"), rut = muot(f, tru, tru + 20, 0, 1), roi = f < tru + 8 ? 1 : nay(f, tru + 8, 13);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Số tăng? <Acc c={C.bad}>Đừng mừng vội</Acc></>} steps={[[t2, <>Phần còn lại mới là <Acc c="#047857">tin thật</Acc></>], [t1, <>Trừ <Acc c="#B45309">mùa vụ</Acc> đi, còn lại?</>]]} />
        <Thuoc v={2 + 10 * roi} o={ti(f, 0)} />
        <Khi den={tru + 12}><Chu at={2} x={300} y={250} w={420} size={150} c={C.ink3}>+12%</Chu></Khi>
        <Chu at={tru + 26} x={300} y={350} w={420} size={170} c={C.acc}>+2%</Chu><Chu at={4} x={360} y={Y0 + 6} w={260} size={50} c={C.ink3}>mức cũ</Chu>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transform: `translateY(${-roi * CAO}px)` }}><Ng at={0} x={740} size={CU} shirt="#44403C" tie mood="happy" moc={[[tru + 4, "worried"], [t2, "happy"]]} /></div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${rut * 362}px)` }}><Pop at={0} kieu="moc" style={{ left: 700, top: DAT0 - CAO }}><BucTet w={460} h={CAO} /></Pop></div>
        <Ng at={3} x={1450} size={400} shirt={EMERALD} look="glasses" mood="neutral" moc={[[t2, "happy"]]} />
        <Dau at={t2 + 8} x={1150} y={270} size={84} c={C.ok} goc={-5}>TIN THẬT: 2%</Dau>
        <Note top={862}>số minh hoạ · thước chia theo điểm phần trăm</Note>
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Ba lớp" },
  "02": { S: B02, tag: "Trừ mùa vụ" },
  "03": { S: B03, tag: "Dự báo có khoảng" },
  "04": { S: B04, tag: "Dùng để quyết" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CHUOI = LV.total;
export const LongChuoi = LV.Video;
