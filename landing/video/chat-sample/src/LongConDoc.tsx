import React from "react";
import { nhac } from "./illus";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, AMBER, EMERALD, ROSE, Phase, Pop, Acc, Tag, Note, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Cay, Doi } from "./hinh";
import { Chu, DAT0, Dau0, Dong, GiayMau, May0, Ng, TO, ToTien, XucXac } from "./canh";
import { Bong, Cua, Dat, Dau, Di, Num, Quan, Roi, Ten, Thung, ThungRac } from "./vat";
import TJ from "../../videos/mua-vu-tet-seasonality/timings.json";
import BJ from "../../videos/mua-vu-tet-seasonality/beats.json";
import { Khi, Moc, pha, ti } from "./mem";

/* BẢN DÀI "Con dốc mùa vụ" (slug mua-vu-tet-seasonality). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ (triệu): cả năm 1.200, tháng trung bình 100; cột và đường vẽ đúng tỷ lệ. Ngày Tết là ngày thật. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "mua-vu-tet-seasonality");
([["hai trăm sáu mươi triệu", "260 triệu"], ["một trăm triệu", "100 triệu"], ["sáu mươi sáu triệu", "66 triệu"], ["hai trăm tám mươi sáu triệu", "286 triệu"], ["hai mươi chín tháng một", "29 tháng 1"], ["mười bảy tháng hai", "17 tháng 2"], ["không phẩy sáu", "0,6"], ["hai phẩy sáu", "2,6"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const NAM = [130, 260, 60, 70, 70, 65, 65, 85, 95, 80, 100, 120];
if (NAM.reduce((a, b) => a + b, 0) !== 1200) throw new Error("tổng năm phải là 1.200");
const vn = (x: number) => x.toFixed(x % 1 && Math.round(x * 100) % 10 ? 2 : 1).replace(".", ",");
const XAM = "#A8A29E";

/* ---------- đồ dùng riêng của bài ---------- */
const DO = "#DC2626", ROM = "#F2C5A0";
/** cộng dồn quãng đường từ vận tốc theo khung, nhận cả nửa khung */
const tich = (v: (i: number) => number, f: number) => { const n = Math.floor(Math.max(0, f)); let t = 0; for (let i = 0; i < n; i++) t += v(i); return t + (Math.max(0, f) - n) * v(n); };
/** hộp mứt Tết: hộp đỏ thắt nơ vàng */
const Hop: React.FC<{ w?: number; h?: number }> = ({ w: W = 130, h: H = 40 }) => <svg width={W} height={H} style={{ display: "block" }}><rect x={1.5} y={1.5} width={W - 3} height={H - 3} rx={7} fill={DO} /><path d={`M1.5 ${H * 0.68} H${W - 1.5} V${H - 8} a7 7 0 0 1 -7 7 H8.5 a7 7 0 0 1 -7 -7Z`} fill="#1C1008" opacity={0.2} /><rect x={W / 2 - 10} y={1.5} width={20} height={H - 3} fill="#FBBF24" /><rect x={W / 2 + 3} y={1.5} width={7} height={H - 3} fill="#1C1008" opacity={0.13} /><path d={`M10 ${H * 0.2} H${W * 0.36}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.45} /></svg>;
const MUT = ["#F0566B", "#F9B32F", "#6FBF4B"];
const Hu: React.FC<{ w?: number; c?: string }> = ({ w: W = 84, c = MUT[0] }) => <svg width={W} height={W * 1.381} viewBox="0 0 84 116" style={{ display: "block", overflow: "visible" }}><rect x={6} y={22} width={72} height={92} rx={15} fill="#E8F4FB" /><path d="M6 42 H78 V99 a15 15 0 0 1 -15 15 H21 a15 15 0 0 1 -15 -15Z" fill={c} /><path d="M62 24 a15 15 0 0 1 16 14 V99 a15 15 0 0 1 -15 15 H58 Q70 70 62 24Z" fill="#1C1008" opacity={0.15} /><path d="M15 38 V96" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.55} /><rect x={12} y={3} width={60} height={22} rx={6} fill="#C0392B" /><path d="M20 9 H58" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" opacity={0.5} /><path d="M12 18 H72" stroke="#1C1008" strokeWidth={3} opacity={0.22} /><rect x={15} y={54} width={54} height={34} rx={6} fill="#FFFBF2" /><text x={42} y={79} textAnchor="middle" style={{ font: `800 25px ${DISPLAY}` }} fill="#92400E">mứt</text></svg>;
/** chậu mai: hoa rụng dần từ khung `rung` */
const HOA: [number, number, number][] = [[60, 96, 1], [92, 58, 1.1], [130, 34, 1.15], [172, 62, 1], [206, 100, 1.1], [228, 150, 0.95], [34, 142, 0.95], [78, 134, 1.1], [116, 88, 1.2], [152, 104, 1.15], [186, 138, 1], [104, 168, 0.9], [160, 160, 1], [60, 180, 0.9], [206, 190, 0.9], [134, 130, 1], [30, 106, 0.8], [148, 22, 0.8], [232, 118, 0.8], [96, 28, 0.8]];
const Mai: React.FC<{ h?: number; rung?: number; c?: string }> = ({ h: H = 420, rung, c = "#FBBF24" }) => { const f = useCurrentFrame(); return <svg width={H * 0.62} height={H} viewBox="0 0 260 420" style={{ display: "block", overflow: "visible" }}><path d="M130 340 Q120 280 134 230 Q146 180 130 40 M132 240 Q80 210 62 100 M136 220 Q190 200 206 104 M128 268 Q60 250 34 146 M138 250 Q210 236 230 154 M134 170 Q104 120 94 62 M138 160 Q164 120 172 66" fill="none" stroke="#7C4A24" strokeWidth={11} strokeLinecap="round" /><path d="M136 340 Q126 280 140 230" fill="none" stroke="#1C1008" strokeWidth={5} opacity={0.2} strokeLinecap="round" />{HOA.map(([x, y, r], i) => { const a = rung === undefined ? 0 : muot(f, rung + ((i * 7) % 20) * 1.6, rung + ((i * 7) % 20) * 1.6 + 20, 0, 1), Y = y + (404 - y) * a * a; return <g key={i} transform={`translate(${x + Math.sin(a * 7 + i) * 16 * a} ${Y}) rotate(${a * 200}) scale(${r * (1 - 0.35 * a)})`}>{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={Math.cos((g * Math.PI) / 180) * 10} cy={Math.sin((g * Math.PI) / 180) * 10} r={9} fill={c} />)}<circle r={6} fill="#D97706" /></g>; })}<path d="M62 318 H198 L182 408 Q180 418 168 418 H92 Q80 418 78 408Z" fill="#B91C1C" /><path d="M160 318 H198 L182 408 Q180 418 168 418 H146Z" fill="#1C1008" opacity={0.17} /><rect x={52} y={302} width={156} height={28} rx={9} fill="#DC2626" /><path d="M64 311 H150" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} /><circle cx={130} cy={370} r={20} fill="#FBBF24" /></svg>; };
/** kệ gỗ ba tầng, đứng trên đất */
const Ke: React.FC<{ w: number; h: number; tang?: number }> = ({ w: W, h: H, tang = 3 }) => <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><rect x={14} y={8} width={W - 28} height={H - 30} fill="#F3E3CB" /><rect x={14} y={8} width={W - 28} height={H - 30} fill="#1C1008" opacity={0.05} />{Array.from({ length: tang }, (_, i) => { const y = ((i + 1) * (H - 26)) / tang; return <g key={i}><rect x={10} y={y} width={W - 20} height={24} fill="#C68A4E" /><rect x={10} y={y + 15} width={W - 20} height={9} fill="#1C1008" opacity={0.2} /><rect x={24} y={y + 24} width={W - 48} height={i === tang - 1 ? 0 : 12} fill="#1C1008" opacity={0.07} /></g>; })}{[0, W - 24].map((x) => <g key={x}><rect x={x} width={24} height={H} rx={6} fill="#A66A33" /><rect x={x + 15} width={9} height={H} rx={4} fill="#1C1008" opacity={0.17} /></g>)}</svg>;
/** cái bánh chưng biết chạy; pha = góc sải chân */
const BanhChung: React.FC<{ size?: number; pha?: number; chay?: number }> = ({ size = 190, pha: g = 0, chay = 0 }) => { const chan = (x: number, a: number) => { const k = Math.sin(a) * 30 * chay, n = Math.max(0, Math.cos(a)) * 20 * chay; return <><path d={`M${x} 168 L${x + k * 0.5 + 6 * chay} ${194 - n * 0.5} L${x + k} ${222 - n}`} fill="none" stroke="#2F6B34" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${x + k - 9} ${227 - n} h26`} stroke={DO} strokeWidth={14} strokeLinecap="round" /></>; }; return <svg width={size} height={size * 1.17} viewBox="0 0 200 234" style={{ display: "block", overflow: "visible" }}>{chan(70, g + Math.PI)}{chan(128, g)}<g transform={`translate(0 ${-Math.abs(Math.sin(g)) * 7 * chay}) rotate(${6 * chay} 100 100)`}><rect x={18} y={16} width={164} height={160} rx={20} fill="#4C9A4F" /><path d="M150 16 H162 a20 20 0 0 1 20 20 V156 a20 20 0 0 1 -20 20 H140 Q166 96 150 16Z" fill="#1C1008" opacity={0.17} /><path d="M18 58 L62 16 M18 112 L118 16 M40 176 L182 40 M100 176 L182 98" stroke="#3B7F40" strokeWidth={6} opacity={0.55} /><path d="M66 16 V176 M134 16 V176 M18 62 H182 M18 134 H182" stroke="#FDE68A" strokeWidth={9} /><path d="M34 32 Q38 26 52 26" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.5} /><rect x={48} y={74} width={104} height={50} rx={25} fill="#FFFBF2" /><circle cx={78} cy={95} r={8} fill="#292524" /><circle cx={122} cy={95} r={8} fill="#292524" /><circle cx={81} cy={92} r={2.6} fill="#fff" /><circle cx={125} cy={92} r={2.6} fill="#fff" /><path d="M91 106 Q100 116 109 106" fill="none" stroke="#9A3412" strokeWidth={5} strokeLinecap="round" /></g></svg>; };
/** biển báo dốc hình tam giác, có người đạp xe trên dốc */
const BienDoc: React.FC<{ len: boolean; w?: number; cot?: number }> = ({ len, w: W = 340, cot = 260 }) => <svg width={W} height={W * 0.9 + cot} viewBox={`0 0 340 ${306 + (cot * 340) / W}`} style={{ display: "block", overflow: "visible" }}><rect x={158} y={280} width={24} height={26 + (cot * 340) / W} fill="#8A817A" /><rect x={172} y={280} width={10} height={26 + (cot * 340) / W} fill="#1C1008" opacity={0.2} /><path d="M170 24 L318 284 H22Z" fill={DO} stroke={DO} strokeWidth={36} strokeLinejoin="round" /><path d="M170 58 L286 262 H54Z" fill="#FEF3C7" stroke="#FEF3C7" strokeWidth={18} strokeLinejoin="round" /><g transform={len ? undefined : "translate(340 0) scale(-1 1)"}><path d="M66 262 H274 V214Z" fill="#292524" /></g><g transform={len ? "translate(172 236) rotate(-13) scale(.5)" : "translate(168 237) rotate(13) scale(.5)"}><circle cx={-62} cy={-38} r={33} fill="none" stroke="#292524" strokeWidth={11} /><circle cx={62} cy={-38} r={33} fill="none" stroke="#292524" strokeWidth={11} /><path d="M-62 -38 L-4 -40 L42 -96 L-20 -96 L-62 -38 M42 -100 L62 -38" fill="none" stroke="#292524" strokeWidth={10} strokeLinejoin="round" /><path d="M-24 -112 L26 -164 L58 -116 M-24 -112 L20 -86 L0 -44" fill="none" stroke="#292524" strokeWidth={21} strokeLinecap="round" strokeLinejoin="round" /><circle cx={44} cy={-196} r={24} fill="#292524" /></g></svg>;

/* ---- người đạp xe: gốc toạ độ là điểm bánh chạm đường, giữa hai bánh; cao chừng 255 ---- */
const goi = (h: number[], p: number[], l: number, dau = 1) => { const dx = p[0] - h[0], dy = p[1] - h[1], n = Math.hypot(dx, dy) || 1, d = Math.min(n, 2 * l - 0.1), k = Math.sqrt(l * l - (d * d) / 4) * dau; return [(h[0] + p[0]) / 2 + (dy / n) * k, (h[1] + p[1]) / 2 - (dx / n) * k]; };
/** lan = góc bánh (rad) · dap = góc bàn đạp · buong 0..1 thả hai tay · met 0..1 đuối sức */
const Xe: React.FC<{ lan: number; dap: number; buong?: number; met?: number }> = ({ lan, dap, buong = 0, met = 0 }) => {
  const bb = [-4, -46], ha = Math.sin(dap * 2) * 2.5 * met, hip = [-26 + 4 * met, -122 + ha], vai = [18 + 8 * met, -180 + 10 * met + ha], dau = [vai[0] + 17 + 3 * met, vai[1] - 42 + 7 * met], ban = (a: number) => [bb[0] + 18 * Math.cos(a), bb[1] + 18 * Math.sin(a)], P = [ban(dap), ban(dap + Math.PI)];
  const Banh = ({ x }: { x: number }) => <g transform={`translate(${x} -42)`}><circle r={38} fill="none" stroke="#334155" strokeWidth={8.5} /><circle r={31.5} fill="none" stroke="#CBD5E1" strokeWidth={3.5} /><g transform={`rotate(${(lan * 180) / Math.PI})`}>{[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d="M-31 0 H31" transform={`rotate(${a})`} stroke="#A8A29E" strokeWidth={2} />)}<rect x={-4} y={-28} width={8} height={9} rx={3} fill={AMBER} /></g><circle r={6} fill="#292524" /></g>;
  const Chan = ({ i, c }: { i: number; c: string }) => { const k = goi(hip, P[i], 50), t = [k[0] + (P[i][0] - k[0]) * 0.62, k[1] + (P[i][1] - k[1]) * 0.62]; return <><path d={`M${k} L${P[i]}`} fill="none" stroke={i ? "#D9A480" : ROM} strokeWidth={13} strokeLinecap="round" /><path d={`M${hip} L${k} L${t}`} fill="none" stroke={c} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${P[i][0] - 9} ${P[i][1] + 5} h20 q8 0 8 6 h-30 q-3 -5 2 -6Z`} fill="#fff" stroke="#44403C" strokeWidth={3} strokeLinejoin="round" /></>; };
  const Tay = ({ v, to, c, da }: { v: number[]; to: number[]; c: string; da: string }) => { const e = goi(v, to, 34, -1), t = [v[0] + (e[0] - v[0]) * 0.72, v[1] + (e[1] - v[1]) * 0.72]; return <><path d={`M${v} L${e} L${to}`} fill="none" stroke={da} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /><circle cx={to[0]} cy={to[1]} r={7.5} fill={da} /><path d={`M${v} L${t}`} stroke={c} strokeWidth={18} strokeLinecap="round" /></>; };
  const tr = (a: number[], b: number[]) => [a[0] + (b[0] - a[0]) * buong, a[1] + (b[1] - a[1]) * buong], lc = Math.sin(lan * 0.9) * 5 * buong;
  return <g><Tay v={[vai[0] - 2, vai[1] + 4]} to={tr([64, -127], [-34 + lc, -236])} c="#BE123C" da="#D9A480" /><Banh x={-66} /><Banh x={70} /><Chan i={1} c="#1E3A5F" />
    <path d={`M-66 -42 L${bb} L48 -104 L-22 -104 L-66 -42 M${bb} L-28 -114 M46 -118 L70 -42`} fill="none" stroke={C.acc} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" /><path d="M-20 -106 H46" stroke="#fff" strokeWidth={2.6} opacity={0.45} /><path d="M-44 -117 Q-26 -122 -8 -115" stroke="#292524" strokeWidth={11} strokeLinecap="round" fill="none" /><path d="M45 -118 L48 -129 L66 -127" stroke="#292524" strokeWidth={7.5} strokeLinecap="round" fill="none" strokeLinejoin="round" /><circle cx={bb[0]} cy={bb[1]} r={12} fill="#CBD5E1" stroke="#57534E" strokeWidth={4} /><path d={`M${P[0]} L${P[1]}`} stroke="#57534E" strokeWidth={5} /><Chan i={0} c="#2F6299" />
    <path d={`M${hip[0]} ${hip[1]} L${vai}`} stroke={ROSE} strokeWidth={40} strokeLinecap="round" /><path d={`M${hip[0] - 13} ${hip[1] + 4} L${vai[0] - 13} ${vai[1] + 6}`} stroke="#1C1008" strokeWidth={13} strokeLinecap="round" opacity={0.13} />
    <path d={`M${vai[0] + 5} ${vai[1] - 10} L${dau[0] - 4} ${dau[1] + 14}`} stroke="#D9A480" strokeWidth={15} strokeLinecap="round" />
    <g transform={`translate(${dau[0]} ${dau[1]}) rotate(${6 * met})`}><circle cx={-24} cy={13} r={13} fill="#6B3F28" /><circle r={25} fill={ROM} /><path d="M-25 2 Q-22 22 -8 24 Q-16 12 -12 -4Z" fill="#6B3F28" /><circle cx={-5} cy={5} r={5.5} fill="#E3AE86" /><path d="M-28 -3 Q-29 -32 0 -32 Q29 -32 30 -5 Q0 -12 -28 -3Z" fill={AMBER} /><path d="M12 -30 Q29 -26 30 -5 Q22 -8 14 -8 Q20 -20 12 -30Z" fill="#1C1008" opacity={0.13} /><path d="M-12 -28 Q-18 -18 -16 -8 M3 -31 Q2 -20 4 -10" stroke="#B45309" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M9 -8 L31 -4" stroke="#B45309" strokeWidth={5} strokeLinecap="round" /><circle cx={13} cy={2} r={3.4} fill="#292524" opacity={1 - met} /><path d="M9 3 q4 -4 8 0" stroke="#292524" strokeWidth={3} fill="none" strokeLinecap="round" opacity={met} /><path d="M6 11 q7 9 14 0" fill="none" stroke="#9A3412" strokeWidth={3.4} strokeLinecap="round" opacity={1 - met} /><ellipse cx={13} cy={14} rx={5} ry={4} fill="#9A3412" opacity={met} /><circle cx={3} cy={11} r={5} fill="#F43F5E" opacity={0.2 + 0.3 * met} /></g>
    {met > 0 && [0, 1, 2].map((i) => { const u = ((lan * 0.5 + dap * 0.12 + i / 3) % 1 + 1) % 1; return <path key={i} transform={`translate(${dau[0] - 30 - u * 40} ${dau[1] - 22 - Math.sin(u * 3.1) * 24 + u * 22})`} d="M0 -9 q-7 9 0 12 q7 -3 0 -12Z" fill="#38BDF8" opacity={met * Math.min(1, u * 5, (1 - u) * 5)} />; })}
    <Tay v={vai} to={tr([65, -128], [86, -232 + lc])} c="#E11D48" da={ROM} /></g>;
};
/* ---- khung đường dốc: người đạp đứng giữa hình, đường nghiêng quanh chỗ bánh chạm và lùi theo quãng đường ---- */
const PX = 860, PY = 676, TL = 1.62;
type CayDuong = "mai" | "cay" | "cao" | "bui";
const Duong: React.FC<{ goc: number; di: number; dap: number; buong?: number; met?: number; gio?: number; cay: (i: number) => CayDuong; day?: number; dayC?: string; children?: React.ReactNode }> = ({ goc, di, dap, buong, met, gio = 0, cay, day = 0, dayC = "#fff", children }) => {
  const f = useCurrentFrame(), A = [];
  for (let i = Math.floor((di - 1500) / 330); i * 330 < di + 1700; i++) A.push(i);
  return <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 100, overflow: "hidden", borderRadius: 30, background: "linear-gradient(#CFE8FA,#F3F9FD 70%)" }}><div style={{ position: "absolute", left: -100, top: -100, width: 1920, height: 1080 }}>
    <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><circle cx={1640} cy={330} r={74} fill="#FCD34D" opacity={0.9} /></svg>
    {[[260, 250, 230], [1180, 300, 170], [1900, 236, 200]].map(([x, y, W], i) => <div key={i} style={{ position: "absolute", left: 0, top: y, transform: `translateX(${((x - di * 0.03 + 4400) % 2200) - 260}px)` }}><svg width={W} height={W * 0.5} viewBox="0 0 200 100"><path d="M30 92 Q2 90 6 64 Q10 44 34 46 Q38 16 72 16 Q98 14 108 36 Q124 22 144 32 Q160 40 160 54 Q194 52 194 74 Q192 92 168 92Z" fill="#fff" opacity={0.85} /></svg></div>)}
    <Doi top={470} di={di} /><div style={{ position: "absolute", left: 0, top: 698, width: 1920, height: 160, background: "#D0E8D7" }} />
    <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {gio > 0 && Array.from({ length: 7 }, (_, i) => { const L = 150 + (i % 3) * 60, x = 1900 - ((f * 46 + i * 317) % 2100), y = 300 + ((i * 137) % 330); return <rect key={i} x={x} y={y} width={L} height={7} rx={4} fill="#fff" opacity={0.85 * gio} />; })}
    <g transform={`translate(${PX} ${PY}) rotate(${goc})`}>
      {A.map((i) => { const k = cay(i), x = i * 330 - di + (i % 3) * 34, H = { mai: 300, cay: 280, cao: 290, bui: 130 }[k]; return <g key={i} transform={`translate(${x} 10) rotate(${-goc}) translate(${-H * 0.36} ${-H})`}>{k === "mai" ? <Mai h={H} c={i % 2 ? "#FBBF24" : "#FB7185"} /> : <Cay h={H} loai={k === "cay" ? 0 : k === "cao" ? 1 : 2} gio={Math.sin(f / 24 + i) * 1.4} />}</g>; })}
      <rect x={-1500} y={0} width={3000} height={900} fill="#A5D66F" /><rect x={-1500} y={26} width={3000} height={34} fill="#8CC55A" /><rect x={-1500} y={0} width={3000} height={30} fill="#57504A" /><rect x={-1500} y={0} width={3000} height={7} fill="#8A817A" />
      {Array.from({ length: 24 }, (_, i) => { const x = ((((i * 130 - di) % 3120) + 3120) % 3120) - 1560; return <g key={i}><rect x={x} y={14} width={62} height={6} rx={3} fill="#FAFAF9" opacity={0.8} />{i % 2 ? <path d={`M${x} ${120 + (i % 5) * 46} q3 -16 -6 -28 M${x + 14} ${120 + (i % 5) * 46} v-34 M${x + 28} ${120 + (i % 5) * 46} q-3 -16 6 -28`} fill="none" stroke="#8FC75B" strokeWidth={6} strokeLinecap="round" /> : null}</g>; })}
      {/* mũi tên trên sườn dốc: dốc đẩy tới (day > 0) hoặc kéo lại (day < 0) */}
      {day !== 0 && [0, 1, 2, 3, 4].map((i) => { const u = (((f * 0.018 * Math.sign(day) + i / 5) % 1) + 1) % 1, x = -(day > 0 ? 300 : 430) + u * 800; return <path key={i} d={day > 0 ? `M${x - 22} 62 L${x + 14} 92 L${x - 22} 122` : `M${x + 22} 62 L${x - 14} 92 L${x + 22} 122`} fill="none" stroke={dayC} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" opacity={Math.abs(day) * Math.min(1, u * 6, (1 - u) * 6)} />; })}
      <g transform={`scale(${TL})`}><ellipse cx={0} cy={1} rx={112} ry={5} fill="#1C1008" opacity={0.2} /><Xe lan={di / (38 * TL)} dap={dap} buong={buong} met={met} /></g>
    </g></svg>
    {children}
  </div></div>;
};
/** đồng hồ tốc độ: v 0..1 */
const DongHo: React.FC<{ v: number; chu: string }> = ({ v, chu }) => <svg width={250} height={250} viewBox="0 0 250 250" style={{ display: "block" }}><circle cx={125} cy={125} r={120} fill="#292524" /><circle cx={125} cy={125} r={106} fill="#fff" />{Array.from({ length: 9 }, (_, i) => { const a = ((160 + i * 27.5) * Math.PI) / 180; return <path key={i} d={`M${125 + Math.cos(a) * 82} ${125 + Math.sin(a) * 82} L${125 + Math.cos(a) * 97} ${125 + Math.sin(a) * 97}`} stroke={i > 5 ? DO : "#78716C"} strokeWidth={7} strokeLinecap="round" />; })}<g transform={`rotate(${160 + 220 * v} 125 125)`}><path d="M108 119 L200 125 L108 131Z" fill={DO} /></g><circle cx={125} cy={125} r={14} fill="#292524" /><text x={125} y={203} textAnchor="middle" style={{ font: `800 48px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>{chu}</text></svg>;

/* ---------- 00. Tết bán sạch, tháng sau ôm kho; năm sau nhập ít thì cháy hàng ---------- */
const DOC0 = (x: number, k: number) => { const u = Math.min(1, Math.max(0, (x - 100) / 1720)), m = u * u * (3 - 2 * u); return 770 - k * 235 * (1 - m); };
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 6), t6 = s(b, 7), t7 = s(b, 8), t8 = s(b, 10), t9 = s(b, 11), t10 = s(b, 12);
  const an = s(b, 5), nhin = s(b, 9), uoc = w(b, 9, "ước"), trung = w(b, 9, "trùng"), nhap = w(b, 2, "tháng"), het = w(b, 8, "trống"), doc = w(b, 12, "con") - 4, dk = muot(f, doc, doc + 24, 0, 1), leo = muot(f, t3 + 24, t4 + 12, 0, 1);
  const tien = Math.round(muot(f, w(b, 1, "hai"), w(b, 1, "triệu"), 0, 26)), ban = Math.round(muot(f, w(b, 3, "sáu"), w(b, 3, "sáu") + 22, 0, 6));
  return (
    <>
      <Phase from={0} to={an - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Shop <Acc c={C.bad}>bánh mứt</Acc></>} steps={[[t4, <>Ôm <Acc c={C.bad}>nguyên kho</Acc></>], [t3, <>…bán được có <Acc c={C.bad}>60</Acc></>], [t2, <>Tháng sau <Acc>nhập y vậy</Acc></>], [t1, <>Tháng Tết bán <Acc c="#047857">260 triệu</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 100, top: DAT0 - 512 }}><Quan size={640} c={DO} /></Pop>
        <Pop at={5} kieu="moc" style={{ left: 760, top: DAT0 - 400 }}><Mai h={400} rung={t2} /></Pop>
        <Khi den={w(b, 1, "hai") - 4} d={9}>{([["long", SKY], ["glasses", EMERALD], ["short", AMBER]] as const).map(([l, c], i) => <Ng key={l} at={3 + i * 3} x={1060 + i * 250} size={270} shirt={c} look={l} mood="happy" />)}</Khi>
        {/* Tết: 26 cọc tiền; tháng sau: đúng 26 thùng */}
        {Array.from({ length: 26 }, (_, i) => { const x = 1040 + (i % 3) * 252, y = DAT0 - 44 - Math.floor(i / 3) * 42, at = w(b, 1, "hai") - 8 + i * 1.7, di = muot(f, nhap - 10 + i * 0.4, nhap + 4 + i * 0.4, 0, 1); return di >= 1 || f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, at, 4) * (1 - di), transform: `translate(${x}px, ${y - nay(f, at, 9) * 90 + di * 60}px)` }}><ToTien w={246} /></div>; })}
        {Array.from({ length: 26 }, (_, i) => { const hang = Math.floor(i / 6), cot = i % 6, x = 1010 + cot * 130, y = DAT0 - 98 * (hang + 1), at = nhap + 2 + i * 1.5, bay = i >= 20 ? muot(f, w(b, 3, "bán") + 6 + (25 - i) * 4, w(b, 3, "bán") + 26 + (25 - i) * 4, 0, 1) : 0; return f < at || bay >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, at, 4) * Math.min(1, (1 - bay) * 4), transform: `translate(${x + (1830 - x) * bay * 0.9}px, ${y - nay(f, at, 9) * 110 + bay * bay * 180 - Math.sin(bay * Math.PI) * 30}px)` }}><Thung size={126} /></div>; })}
        {tien > 0 && <div style={{ position: "absolute", left: 1000, top: 232, width: 820, textAlign: "center", zIndex: 4, ...TO(110, C.ink), fontVariantNumeric: "tabular-nums", opacity: ti(f, w(b, 1, "hai")) * muot(f, t2 - 8, t2, 1, 0), color: "#047857" }}>{tien * 10} triệu</div>}
        <Khi tu={w(b, 3, "sáu")} den={t4}><div style={{ position: "absolute", left: 760, top: 270, width: 300, textAlign: "center", ...TO(120, C.bad), fontVariantNumeric: "tabular-nums" }}>{ban * 10}</div></Khi>
        {/* chủ shop leo lên đống hàng ế */}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: leo > 0.3 ? 2 : 4, transform: `translate(${leo * 890}px, ${-leo * 206 - Math.sin(leo * Math.PI) * 40}px)` }}><Ng at={3} x={390} size={350} shirt={ROSE} look="bun" mood="neutral" moc={[[t1 + 10, "happy"], [w(b, 3, "có"), "worried"]]} raise={nhac(f, t1 + 10, t2)} /></div>
        <Dau at={w(b, 4, "nguyên")} x={1130} y={620} size={96} goc={-6}>Ế 200 TRIỆU</Dau>
        <Note top={862}>tình huống & số minh hoạ · mỗi thùng, mỗi cọc tiền là 10 triệu</Note>
      </Phase>
      {/* cả nhà ngồi ăn mứt, lịch lật tới tháng 4 mà hũ còn chất đống */}
      <Phase from={an} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={an} size={88} base={<>Cả nhà <Acc c={C.bad}>ăn mứt</Acc></>} />
        <Pop at={an - 2} kieu="treo" style={{ left: 130, top: 236 }}><div style={{ position: "relative", width: 270, height: 290 }}>{[4, 3, 2].map((m, lop) => { const at = an + 10 + (2 - lop) * 13, g = lop ? muot(f, at, at + 10, 0, 1) : 0; return <div key={m} style={{ position: "absolute", inset: 0, background: "#fff", borderRadius: 24, border: "4px solid #E2DDD7", boxSizing: "border-box", overflow: "hidden", transform: `scaleY(${1 - g})`, transformOrigin: "50% 0" }}><div style={{ height: 96, background: DO, textAlign: "center", ...TO(56, "#fff"), lineHeight: "90px" }}>Tháng</div><div style={{ textAlign: "center", ...TO(150), lineHeight: "184px" }}>{m}</div></div>; })}{[0.24, 0.76].map((q) => <div key={q} style={{ position: "absolute", left: 270 * q - 9, top: -20, width: 18, height: 46, borderRadius: 9, background: "#A8A29E" }} />)}</div></Pop>
        {([["short", SKY, 480, 380], ["bun", ROSE, 790, 380], ["curly", EMERALD, 1140, 290], ["glasses", AMBER, 1400, 370]] as const).map(([l, c, x, z], i) => <Ng key={l} at={an - 4 + i} x={x} y={690 - z} size={z} shirt={c} look={l} mood="neutral" moc={[[an + 20 + i * 3, "blank"], [an + 36 + i * 2, "sick"]]} />)}
        <Pop at={an - 4} kieu="moc" style={{ left: 420, top: 660 }}><svg width={1400} height={176} style={{ display: "block" }}><path d="M90 30 V176 M1310 30 V176" stroke="#8A5527" strokeWidth={34} /><rect width={1400} height={44} rx={16} fill="#C68A4E" /><rect y={28} width={1400} height={16} rx={8} fill="#1C1008" opacity={0.2} /><path d="M24 11 H1370" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /></svg></Pop>
        {[600, 906, 1218, 1518].map((x, i) => <Pop key={x} at={an - 2 + i} kieu="moc" style={{ left: x - 5, top: 586, zIndex: 3 }}><svg width={150} height={80} viewBox="0 0 150 80" style={{ display: "block", overflow: "visible" }}><path d="M18 32 Q26 -6 52 4 Q70 -20 92 2 Q124 -6 132 32Z" fill={MUT[i % 3]} /><path d="M44 12 Q50 4 60 8 M84 10 Q94 2 104 12" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.6} /><path d="M6 28 H144 Q140 70 104 76 H46 Q10 70 6 28Z" fill="#fff" stroke="#CBD5E1" strokeWidth={4} /><path d="M20 48 Q75 60 130 48" stroke="#60A5FA" strokeWidth={6} fill="none" /></svg></Pop>)}
        {Array.from({ length: 9 }, (_, i) => <Roi key={i} at={an + i * 1.5} x={560 + i * 126} y={DAT0 - 116} cao={20}><Hu w={84} c={MUT[(i * 2) % 3]} /></Roi>)}
      </Phase>
      <Phase from={t5} to={nhin - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Sợ rồi!</>} steps={[[w(b, 8, "kệ"), <>…kệ đã <Acc c={C.bad}>trống trơn</Acc></>], [t7, <>Chưa tới <Acc>giao thừa</Acc>…</>], [t6, <>Tết năm sau, <Acc c="#B45309">nhập dè dặt</Acc></>]]} />
        <Ng at={t5} x={120} size={430} shirt={ROSE} look="bun" mood="worried" moc={[[t6 + 12, "neutral"], [het, "sick"]]} />
        <Pop at={t5} kieu="moc" style={{ left: 620, top: DAT0 - 590 }}><Ke w={760} h={590} /></Pop>
        {Array.from({ length: 9 }, (_, i) => { const r = Math.floor(i / 3), c = i % 3, x = 700 + c * 220, y = DAT0 - 590 + 188 * (r + 1) - 154, at = t6 + 6 + i * 4, bo = t7 + 2 + ((i * 4) % 9) * 3.6, u = muot(f, bo, bo + 18, 0, 1); return f < at || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, at, 4) * Math.min(1, (1 - u) * 5), transform: `translate(${x + (1540 - x) * u}px, ${y - nay(f, at, 9) * 46 + (640 - y) * u - Math.sin(u * Math.PI) * 50}px) scale(${1 - 0.3 * u})` }}><Hu w={112} c={MUT[(i + r) % 3]} /></div>; })}
        <Pop at={t7 - 4} kieu="treo" style={{ left: 1490, top: 236 }}><svg width={270} height={250} viewBox="0 0 270 250" style={{ display: "block", overflow: "visible" }}><rect width={270} height={246} rx={18} fill="#fff" stroke="#D6D3D1" strokeWidth={4} /><path d="M0 18 a18 18 0 0 1 18 -18 H252 a18 18 0 0 1 18 18 V62 H0Z" fill={DO} /><circle cx={70} cy={30} r={9} fill="#7F1D1D" /><circle cx={200} cy={30} r={9} fill="#7F1D1D" /><text x={135} y={168} textAnchor="middle" style={{ font: `800 120px ${DISPLAY}`, letterSpacing: "-.04em" }} fill={DO}>28</text><text x={135} y={224} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}` }} fill={C.ink}>Tết</text></svg></Pop>
        {([["long", SKY, 1385, 280, 0], ["glasses", EMERALD, 1535, 290, 5]] as const).map(([l, c, x, z, d]) => <Ng key={l} at={t7 + d} x={x} size={z} shirt={c} look={l} mood="happy" moc={[[het, "blank"]]} z={4} />)}
        <Pop at={het} kieu="treo" style={{ left: 740, top: 452, zIndex: 5 }}><svg width={520} height={210} style={{ display: "block", overflow: "visible" }}><path d="M90 60 L260 -36 L430 60" fill="none" stroke="#8A817A" strokeWidth={8} /><rect y={56} width={520} height={150} rx={24} fill={DO} /><rect y={182} width={520} height={24} rx={12} fill="#1C1008" opacity={0.15} /><text x={260} y={160} textAnchor="middle" style={{ font: `800 92px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">HẾT HÀNG</text></svg></Pop>
        <Note top={862} />
      </Phase>
      {/* nhìn kệ trống, mơ được làm lại từ đầu */}
      <Phase from={nhin} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={nhin} size={88} base={<>Kệ <Acc c={C.bad}>trống trơn</Acc></>} />
        <Pop at={nhin - 4} kieu="moc" style={{ left: 100, top: DAT0 - 590 }}><Ke w={640} h={590} /></Pop>
        <Pop at={nhin - 2} kieu="treo" style={{ left: 180, top: 470 }}><svg width={480} height={194} viewBox="0 0 520 210" style={{ display: "block", overflow: "visible" }}><path d="M90 60 L260 -36 L430 60" fill="none" stroke="#8A817A" strokeWidth={8} /><rect y={56} width={520} height={150} rx={24} fill={DO} /><rect y={182} width={520} height={24} rx={12} fill="#1C1008" opacity={0.15} /><text x={260} y={160} textAnchor="middle" style={{ font: `800 92px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">HẾT HÀNG</text></svg></Pop>
        <Ng at={nhin - 4} x={780} size={420} shirt={ROSE} look="bun" mood="sick" moc={[[uoc, "blank"], [trung + 6, "happy"]]} />
        <Bong at={uoc - 2} x={850} y={236} size={58} duoi="duoi">Ước gì trùng sinh…</Bong>
        <Khi tu={trung - 6}>{[[1130, 640, 13], [1182, 612, 19], [1246, 590, 26]].map(([x, y, r], i) => <Pop key={x} at={trung - 6 + i * 2} kieu="xoay" style={{ left: x - r, top: y - r }}><svg width={r * 2} height={r * 2} style={{ display: "block", overflow: "visible" }}><circle cx={r} cy={r} r={r - 2} fill="#fff" stroke={C.ink} strokeWidth={5} /></svg></Pop>)}
          <Pop at={trung - 1} kieu="xoay" style={{ left: 1282, top: 366 }}><svg width={550} height={452} viewBox="0 0 550 452" style={{ display: "block", overflow: "visible" }}><path d="M80 420 Q6 408 22 326 Q-18 250 42 200 Q26 110 122 92 Q170 14 270 40 Q360 -10 424 60 Q524 70 520 172 Q566 240 524 312 Q536 404 446 418 Q360 446 280 426 Q180 446 80 420Z" fill="#FFF7E6" stroke={C.ink} strokeWidth={5} />
            <g transform={`translate(0 ${-Math.abs(Math.sin(f / 5)) * 9})`}><path d="M286 296 L352 232" stroke={ROM} strokeWidth={30} strokeLinecap="round" /><path d="M286 296 L320 264" stroke={ROSE} strokeWidth={42} strokeLinecap="round" /><path d="M356 262 V170" stroke="#A66A33" strokeWidth={13} strokeLinecap="round" /><circle cx={354} cy={230} r={19} fill={ROM} /><rect x={270} y={70} width={226} height={106} rx={18} fill={C.acc} /><path d="M270 154 H496 V158 a18 18 0 0 1 -18 18 H288 a18 18 0 0 1 -18 -18Z" fill="#1C1008" opacity={0.17} /><text x={383} y={140} textAnchor="middle" style={{ font: `800 48px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">nhập đủ!</text>
              <path d="M150 278 Q120 392 164 398 H272 Q316 392 290 278Z" fill={ROSE} /><path d="M250 280 H290 Q316 392 272 398 H244 Q276 340 250 280Z" fill="#1C1008" opacity={0.12} /><path d="M156 296 L112 340" stroke={ROSE} strokeWidth={40} strokeLinecap="round" /><circle cx={104} cy={350} r={19} fill={ROM} /><path d="M182 388 H126 M254 388 H312" stroke={ROSE} strokeWidth={44} strokeLinecap="round" /><ellipse cx={112} cy={384} rx={20} ry={25} fill={ROM} /><ellipse cx={326} cy={384} rx={20} ry={25} fill={ROM} /><path d="M172 278 Q220 330 268 278 L262 324 Q220 346 178 324Z" fill="#fff" />
              <circle cx={220} cy={112} r={25} fill="#6B3F2A" /><circle cx={220} cy={208} r={90} fill={ROM} /><circle cx={132} cy={216} r={16} fill={ROM} /><circle cx={308} cy={216} r={16} fill={ROM} /><path d="M130 200 Q132 116 220 116 Q308 116 310 200 Q288 156 220 154 Q152 156 130 200Z" fill="#6B3F2A" /><circle cx={184} cy={212} r={13} fill="#292524" /><circle cx={256} cy={212} r={13} fill="#292524" /><circle cx={189} cy={207} r={4.5} fill="#fff" /><circle cx={261} cy={207} r={4.5} fill="#fff" /><path d="M164 184 L198 194 M276 184 L242 194" stroke="#6B3F2A" strokeWidth={8} strokeLinecap="round" /><circle cx={160} cy={242} r={14} fill="#F0745F" opacity={0.35} /><circle cx={280} cy={242} r={14} fill="#F0745F" opacity={0.35} /><ellipse cx={220} cy={256} rx={35} ry={22} fill="#38BDF8" /><circle cx={220} cy={258} r={14} fill="#FBBF24" /></g></svg></Pop></Khi>
      </Phase>
      {/* đất phẳng dưới chân hoá ra là con dốc */}
      <Phase from={t8}>
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 100, overflow: "hidden", borderRadius: 30, background: "linear-gradient(#CFE8FA,#F6FAFD)" }}><div style={{ position: "absolute", left: -100, top: -100, width: 1920, height: 1000 }}>
          <Doi top={560} />
          <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M100 ${DOC0(100, dk)} ${Array.from({ length: 44 }, (_, i) => `L${100 + i * 40} ${DOC0(100 + i * 40, dk).toFixed(1)}`).join(" ")} V850 H100Z`} fill="#A5D66F" /><path d={`M100 ${DOC0(100, dk)} ${Array.from({ length: 44 }, (_, i) => `L${100 + i * 40} ${DOC0(100 + i * 40, dk).toFixed(1)}`).join(" ")}`} fill="none" stroke="#57504A" strokeWidth={24} /></svg>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${DOC0(330, dk) - 770}px)` }}>{Array.from({ length: 11 }, (_, i) => { const r = i < 4 ? 0 : i < 8 ? 1 : 2, c = i < 8 ? i % 4 : i - 8; return <Roi key={i} at={t8 + i * 1.5} x={136 + c * 116 + (r === 2 ? 56 : 0)} y={760 - 88 * (r + 1)} cao={150}><Thung size={112} /></Roi>; })}</div>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${DOC0(1580, dk) - 770}px)` }}><Pop at={w(b, 10, "cháy") - 10} kieu="moc" style={{ left: 1390, top: 760 - 400 }}><Ke w={390} h={400} /></Pop><Pop at={w(b, 10, "cháy") + 2} kieu="xoay" style={{ left: 1420, top: 478, width: 330, ...TO(76, "#fff"), textAlign: "center" }}><div style={{ background: DO, borderRadius: 18, padding: "2px 0 14px" }}>hết sạch</div></Pop></div>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${dk * 40}px, ${DOC0(960, dk) - 770}px) rotate(${dk * 9}deg)`, transformOrigin: "960px 760px" }}><Ng at={t8 + 2} x={750} y={762 - 420} size={420} shirt={ROSE} look="bun" mood="worried" moc={[[t9, "blank"], [doc + 8, "worried"]]} /></div>
          <Khi den={doc}><Chu at={w(b, 10, "ôm")} x={390} y={380} w={600} size={76} c="#92400E">ôm hàng</Chu></Khi>
          {[0, 1].map((i) => <Khi key={i} tu={t9 + 3 + i * 5} den={doc + 6}><div style={{ position: "absolute", left: i ? 1190 : 670, top: 300 + Math.sin(f / 7 + i * 2) * 8, ...TO(150, C.acc) }}>?</div></Khi>)}
          <Pop at={doc + 16} kieu="moc" style={{ left: 1130, top: DOC0(1210, 1) - 380 }}><BienDoc len={false} w={220} cot={180} /></Pop>
        </div></div>
        <Dau0 at={t8} size={88} base={<>Vừa <Acc c="#B45309">ôm hàng</Acc>, vừa <Acc c={C.bad}>cháy hàng</Acc></>} steps={[[t10, <>Tại <Acc c="#3F6212">con dốc</Acc>!</>], [t9, <>Lỗi tại ai?</>]]} />
      </Phase>
    </>
  );
};

/* ---------- 01. Đạp xe: dốc đẩy, dốc kéo, trừ dốc ra mới thấy chân ---------- */
/** con nít chạy bộ, tay cầm chong chóng; gốc toạ độ ở mặt đường; lua 0..1 = ngoái lại thè lưỡi */
const Nit: React.FC<{ g: number; lua: number }> = ({ g, lua }) => { const ban = (a: number) => [Math.cos(a) * 30 - 2, -12 - Math.max(0, Math.sin(a)) * 26], nh = -Math.abs(Math.sin(g)) * 7; const Chan = ({ a, c }: { a: number; c: string }) => { const p = ban(a), h = [0, -66 + nh], k = goi(h, p, 34); return <><path d={`M${h} L${k} L${p}`} fill="none" stroke={c} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${h} L${k}`} stroke="#1D4ED8" strokeWidth={20} strokeLinecap="round" /><path d={`M${p[0] - 8} ${p[1] + 5} h20 q8 0 7 7 h-28Z`} fill={DO} /></>; };
  const v = Math.sin(g) * 22; return <g><ellipse cx={0} cy={2} rx={36} ry={5} fill="#1C1008" opacity={0.2} /><g transform={`translate(0 ${nh})`}><path d={`M-2 -104 L${-20 + v * 0.6} -84 L${-6 + v * 1.2} -66`} fill="none" stroke="#D9A480" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g><Chan a={g + Math.PI} c="#D9A480" /><Chan a={g} c={ROM} />
    <g transform={`translate(0 ${nh})`}><path d="M0 -70 L6 -104" stroke={AMBER} strokeWidth={34} strokeLinecap="round" /><path d="M-10 -68 L-6 -104" stroke="#1C1008" strokeWidth={9} strokeLinecap="round" opacity={0.13} />
      <path d="M58 -104 L70 -158" stroke="#A66A33" strokeWidth={5} strokeLinecap="round" /><g transform={`translate(70 -160) rotate(${g * 70})`}>{[0, 90, 180, 270].map((a, i) => <path key={a} d="M0 0 Q6 -28 30 -26 Q24 -4 0 0Z" fill={[DO, "#38BDF8", EMERALD, "#FBBF24"][i]} transform={`rotate(${a})`} />)}<circle r={4.5} fill="#292524" /></g>
      <path d="M10 -104 L34 -92 L58 -108" fill="none" stroke={ROM} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /><path d="M10 -104 L26 -96" stroke={AMBER} strokeWidth={17} strokeLinecap="round" />
      <g transform="translate(10 -146)"><circle r={31} fill={ROM} /><path d="M-31 2 Q-34 -34 0 -35 Q30 -35 32 -8 Q12 -18 -8 -14 Q-20 -10 -22 8Z" fill="#2B2523" /><circle cx={-31} cy={5} r={7} fill={ROM} />
        <g opacity={1 - lua}><circle cx={9} cy={0} r={4.2} fill="#292524" /><circle cx={24} cy={0} r={4} fill="#292524" /><path d="M8 13 q8 8 15 0" fill="none" stroke="#9A3412" strokeWidth={4} strokeLinecap="round" /></g><g opacity={lua}><path d="M-10 -1 q5 -6 10 0 M8 -1 q5 -6 10 0" fill="none" stroke="#292524" strokeWidth={4} strokeLinecap="round" /><path d="M-8 11 Q4 15 16 11 Q14 21 4 21 Q-6 21 -8 11Z" fill="#7F1D1D" /><path d="M-1 15 h12 v9 a6 6 0 0 1 -12 0Z" fill="#FB7185" /></g><circle cx={-6} cy={11} r={5} fill="#F43F5E" opacity={0.3} /></g></g></g>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 6), t6 = s(b, 7), t7 = s(b, 8), t8 = s(b, 9), nit = s(b, 5), tru = w(b, 8, "trừ") - 6, G = 12.5;
  const goc = muot(f, t1 - 4, t1 + 22, 0, G) + muot(f, t3 - 8, t3 + 20, 0, -2 * G) + muot(f, t5 - 8, t5 + 20, 0, 2 * G) + muot(f, t6 - 8, t6 + 20, 0, -2 * G) + muot(f, tru, tru + 26, 0, G) + muot(f, t8, t8 + 22, 0, -G);
  const v = (i: number) => 9 + muot(i, t1, t1 + 26, 0, 15) + muot(i, t3 - 8, t3 + 20, 0, -21.4) + muot(i, t5 - 8, t5 + 20, 0, 21.4) + muot(i, t6 - 8, t6 + 20, 0, -21.4) + muot(i, tru, tru + 26, 0, 6.4) + muot(i, t8, t8 + 20, 0, -5.4);
  const sai = (i: number) => 0.19 * (1 - muot(i, t2 - 6, t2 + 8, 0, 1) + muot(i, t3 - 4, t3 + 8, 0, 1)) + 0.05 * (muot(i, t3, t3 + 20, 0, 1) - muot(i, t5, t5 + 14, 0, 1)) - 0.19 * (muot(i, t5, t5 + 14, 0, 1) - muot(i, t6 - 4, t6 + 8, 0, 1)) + 0.05 * (muot(i, t6, t6 + 14, 0, 1) - muot(i, tru, tru + 14, 0, 1));
  const di = tich(v, f), dap = 0.5 + tich(sai, f), D3 = tich(v, t3), D5 = tich(v, t5), D6 = tich(v, t6), nhanh = muot(f, t1, t1 + 26, 0, 1) - muot(f, t3 - 8, t3 + 14, 0, 1) + muot(f, t5 - 8, t5 + 20, 0, 1) - muot(f, t6 - 8, t6 + 14, 0, 1), met = muot(f, t4 - 4, t4 + 10, 0, 1) - muot(f, t5 - 8, t5 + 8, 0, 1) + muot(f, t6 + 6, t6 + 20, 0, 0.75) - muot(f, tru, tru + 14, 0, 0.75);
  const cay = (i: number): CayDuong => { const x = i * 330; return x > D3 + 300 && x < D5 + 500 ? (i % 2 ? "cao" : "cay") : x > D6 + 300 ? (["cay", "bui", "cao"] as const)[((i % 3) + 3) % 3] : x > 900 ? "mai" : i % 2 ? "cay" : "bui"; };
  const day = muot(f, t5 + 8, t5 + 20, 0, 1) - muot(f, t6 - 14, t6 - 4, 0, 1) - muot(f, t6 + 10, t6 + 22, 0, 1) + muot(f, tru - 8, tru, 0, 1), dat = (x: number) => PY - Math.tan((G * Math.PI) / 180) * (x - PX), X0 = 330, X1 = 1650, Y0 = dat(X0) + 4, do1 = muot(f, t8 + 20, t8 + 36, 0, 1);
  return (
    <>
      <Pop at={0} kieu="cuon" style={{ left: 0, top: 0, width: 1920, height: 850 }}><Duong goc={goc} di={di} dap={dap} buong={muot(f, t2 - 6, t2 + 6, 0, 1) - muot(f, t3 - 10, t3 + 2, 0, 1)} met={met} gio={nhanh} cay={cay} day={day} dayC={day > 0 ? "#047857" : "#B91C1C"}>
        <Khi tu={t1 + 12} den={t3 - 6}><Chu at={t1 + 12} x={390} y={690} w={560} size={92} c="#3F6212">tháng Tết</Chu></Khi>
        <Khi tu={t3 + 14} den={t5 - 6}><Chu at={t3 + 14} x={1470} y={690} w={560} size={92} c="#3F6212">tháng 3</Chu></Khi>
        <Khi tu={t5 + 16} den={t6 - 6}><Chu at={t5 + 16} x={320} y={722} w={560} size={84} c="#065F46">dốc đẩy</Chu></Khi>
        <Khi tu={t6 + 16} den={tru}><Chu at={t6 + 16} x={1470} y={700} w={560} size={84} c="#991B1B">dốc kéo lại</Chu></Khi>
        <Khi tu={tru + 20} den={t8}><Chu at={tru + 20} x={960} y={738} w={900} size={76} c="#3F6212">chân thật của mình</Chu></Khi>
        {/* con nít chạy bộ vượt qua xe đạp, chạy cùng mặt dốc */}
        {f >= nit - 8 && f <= t5 + 16 && <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g transform={`translate(${PX} ${PY}) rotate(${goc}) translate(${-1000 + (f - nit + 8) * 31} 20) scale(1.5)`}><Nit g={f / 2.3} lua={ti(f, nit + 22, 6)} /></g></svg>}
        {/* đo con dốc: thước đứng và góc nghiêng */}
        <Khi tu={t8 + 14}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${X0} ${Y0} H${X0 + (X1 - X0) * do1}`} stroke="#fff" strokeWidth={9} strokeDasharray="26 16" strokeLinecap="round" /><path d={`M${X0 + 420} ${Y0} A420 420 0 0 0 ${X0 + 420 * Math.cos((G * Math.PI) / 180 * do1)} ${Y0 - 420 * Math.sin((G * Math.PI) / 180 * do1)}`} fill="none" stroke={DO} strokeWidth={13} strokeLinecap="round" /><g transform={`translate(${X1 - 40} 0)`} style={{ clipPath: `inset(${(1 - do1) * 100}% 0 0 0)` }}><rect y={dat(X1) + 34} width={86} height={Y0 - dat(X1) - 34} rx={8} fill="#FBBF24" /><rect x={64} y={dat(X1) + 34} width={22} height={Y0 - dat(X1) - 34} rx={8} fill="#1C1008" opacity={0.13} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${Y0 - 14 - i * 28} h${i % 2 ? 24 : 42}`} stroke="#7C2D12" strokeWidth={6} />)}</g></svg><Chu at={t8 + 26} x={1300} y={676} w={500} size={84} c="#3F6212">độ dốc</Chu></Khi>
      </Duong></Pop>
      <Pop at={t1} kieu="xoay" style={{ left: 130, top: 226 }}><DongHo v={0.36 + 0.5 * nhanh - 0.26 * (goc < 0 ? -goc / G : 0) + Math.sin(f / 3) * 0.012 * nhanh} chu={nhanh > 0.5 ? "nhanh" : goc < -G * 0.5 ? "chậm" : "vừa"} /></Pop>
      <Dau0 at={0} size={84} top={122} base={<>Bán hàng giống như <Acc>đạp xe</Acc></>} steps={[[t8, <>Con dốc thì <Acc>đo được</Acc></>], [w(b, 8, "phải"), <>…phải <Acc>trừ con dốc ra</Acc></>], [t7, <>Muốn biết chân khoẻ hay yếu…</>], [t6, <>Chậm, đâu phải <Acc c={C.bad}>chân yếu</Acc></>], [t5, <>Nhanh, đâu phải <Acc c="#047857">chân khoẻ</Acc></>], [t4, <>Đạp muốn xỉu, <Acc c={C.bad}>xe vẫn bò</Acc></>], [t3, <>Tháng 3 là <Acc c={C.bad}>lên dốc</Acc></>], [t2, <>Thả tay, <Acc c="#047857">xe cũng chạy</Acc></>], [t1, <>Tháng Tết là <Acc c="#047857">xuống dốc</Acc></>]]} />
    </>
  );
};

/* ---------- 02. Rót đều 12 hũ, rồi lấy cây thước 100 đo từng tháng ---------- */
const HuTien: React.FC<{ w: number; h: number; day: number; id: string; n?: number }> = ({ w: W, h: H, day, id, n = 5 }) => { const o = (W - 24) / n, D = (H - 44) * Math.max(0, day); return <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><defs><clipPath id={id}><rect x={8} y={H - 6 - D} width={W - 16} height={D + 1} rx={12} /></clipPath></defs><rect x={4} y={18} width={W - 8} height={H - 20} rx={W * 0.13} fill="#EAF6FC" /><g clipPath={`url(#${id})`}><rect x={8} width={W - 16} height={H - 6} rx={W * 0.1} fill="#F59E0B" />{Array.from({ length: n * Math.ceil(H / (o * 0.62)) }, (_, j) => <g key={j} transform={`translate(${12 + o * ((j % n) + (Math.floor(j / n) % 2 ? 0.75 : 0.35))} ${H - 18 - Math.floor(j / n) * o * 0.62})`}><ellipse rx={o * 0.5} ry={o * 0.25} fill="#FBBF24" /><ellipse rx={o * 0.32} ry={o * 0.14} fill="none" stroke="#D97706" strokeWidth={3} opacity={0.6} /></g>)}</g><rect x={4} y={18} width={W - 8} height={H - 20} rx={W * 0.13} fill="none" stroke="#9CC7DD" strokeWidth={W > 300 ? 8 : 5} /><path d={`M${W * 0.12} ${H * 0.24} V${H * 0.76}`} stroke="#fff" strokeWidth={W * 0.045} strokeLinecap="round" opacity={0.7} /><rect x={W * 0.1} y={0} width={W * 0.8} height={Math.max(20, H * 0.06)} rx={9} fill={DO} /></svg>; };
/** cây mia đo cao đúng 100 triệu */
const Mia: React.FC<{ h?: number; w?: number }> = ({ h: H = 200, w: W = 66 }) => <svg width={W} height={H} viewBox="0 0 66 200" preserveAspectRatio="none" style={{ display: "block" }}><rect x={1} y={1} width={64} height={198} rx={7} fill="#FDE68A" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M1 ${i * 40 + 4} H34 V${i * 40 + 20} H1Z`} fill="#1E3A8A" />)}<rect x={50} y={1} width={15} height={198} rx={6} fill="#1C1008" opacity={0.12} /><rect x={1} y={1} width={64} height={198} rx={7} fill="none" stroke="#1E3A8A" strokeWidth={4} /></svg>;
const VIEN = Array.from({ length: 12 }, (_, i) => `${(Math.cos(i * 0.5236) * 6).toFixed(1)}px ${(Math.sin(i * 0.5236) * 6).toFixed(1)}px 0 #FAFAF9`).join(", ");
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t8 = s(b, 8), t9 = s(b, 9), chia = w(b, 0, "chia"), ra3 = w(b, 3, "ra"), ra4 = w(b, 4, "ra"), K = 1.85, NEN = 782;
  const rot = muot(f, chia, chia + 56, 0, 1), day = muot(f, 6, w(b, 0, "tỷ") + 8, 0, 0.9) - 0.84 * rot;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Cả năm ngoái: <Acc c="#B45309">1,2 tỷ</Acc></>} steps={[[t1, <>Tháng trung bình: <Acc c="#047857">100 triệu</Acc></>], [chia, <>1,2 tỷ <Acc>chia 12 tháng</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 120, top: DAT0 - 590 }}><HuTien w={470} h={590} day={day} id="cdto" /></Pop>
        <Khi den={t1 + 4}><Chu at={w(b, 0, "một")} x={355} y={520} w={400} size={120}><span style={{ background: "rgba(255,255,255,.93)", borderRadius: 26, padding: "4px 26px", whiteSpace: "nowrap" }}>1,2 tỷ</span></Chu></Khi>
        <Pop at={4} kieu="moc" style={{ left: 680, top: 508 }}><svg width={1130} height={30}><rect width={1130} height={26} rx={8} fill="#C68A4E" /><rect y={16} width={1130} height={10} rx={5} fill="#1C1008" opacity={0.2} /></svg></Pop>
        {NAM.map((_, i) => { const x = 700 + (i % 6) * 186, y = i < 6 ? 278 : DAT0 - 230, at = chia + i * 4; return <React.Fragment key={i}><Pop at={4 + i * 2} kieu="moc" style={{ left: x, top: y }}><HuTien w={160} h={230} n={3} day={muot(f, at + 14, at + 28, 0, 0.72)} id={`cdn${i}`} /></Pop><div style={{ position: "absolute", left: x + 14, top: y + 92, width: 132, height: 78, borderRadius: 14, background: "rgba(255,255,255,.95)", display: "grid", placeItems: "center", opacity: ti(f, 14 + i * 2), ...TO(58) }}><span style={{ gridArea: "1/1", opacity: muot(f, t1 + i, t1 + i + 9, 1, 0) }}>T{i + 1}</span><span style={{ gridArea: "1/1", color: "#047857", opacity: ti(f, t1 + i) }}>100</span></div>
          {f >= at && f < at + 18 && [0, 1].map((j) => { const u = muot(f, at + j * 3, at + 14 + j * 3, 0, 1); return <div key={j} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: Math.min(1, u * 6, (1 - u) * 6), transform: `translate(${330 + (x + 40 - 330) * u}px, ${270 + (y + 10 - 270) * u - Math.sin(u * Math.PI) * 40}px)` }}><Dong w={90} /></div>; })}</React.Fragment>; })}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Lấy từng tháng, <Acc>chia cho 100</Acc></>} steps={[[t4, <>Tháng 3: 60 ÷ 100 = <Acc c={C.bad}>0,6</Acc></>], [t3, <>Tháng Tết: 260 ÷ 100 = <Acc c="#047857">2,6</Acc></>]]} />
        <Ng at={t2} x={100} size={370} shirt={ROSE} look="bun" mood="neutral" moc={[[ra3, "happy"], [t4 + 6, "neutral"]]} />
        <Pop at={t2 + 4} kieu="moc" style={{ left: 500, top: DAT0 - 200 }}><Mia /></Pop><Chu at={w(b, 2, "một")} x={533} y={DAT0 - 290} w={300} size={72} c="#1E3A8A">100</Chu>
        {Array.from({ length: 32 }, (_, i) => { const tet = i < 26, j = tet ? i : i - 26, at = t2 + 6 + (tet ? i * 1.1 : 14 + j * 2); return <Roi key={i} at={at} x={(tet ? 740 : 1370) + (j % 2) * 136} y={DAT0 - 40 * (Math.floor(j / 2) + 1)} cao={90} d={9}><Hop w={134} /></Roi>; })}
        <Chu at={t2 + 22} x={876} y={228} w={460} size={64}>tháng Tết</Chu><Chu at={t2 + 26} x={1506} y={DAT0 - 290} w={400} size={64}>tháng 3</Chu>
        {[0, 1].map((i) => <Di key={i} a={t3 + 8 + i * 12} b={t3 + 26 + i * 12} x0={500} y0={DAT0 - 200} x1={1026} y1={DAT0 - 200 * (i + 1)} cong={i ? 40 : 190} an><Mia /></Di>)}
        <Khi tu={ra3 - 8}><div style={{ position: "absolute", left: 1026, top: DAT0 - 600, width: 66, height: 200, boxSizing: "border-box", border: "5px dashed #94A3B8", borderRadius: 10 }} /><div style={{ position: "absolute", left: 1026, top: DAT0 - 600, clipPath: `inset(${100 - 60 * muot(f, ra3 - 6, ra3 + 8, 0, 1)}% 0 0 0)` }}><Mia /></div></Khi>
        <Chu at={ra3 + 4} x={1230} y={400} w={280} size={150} c="#047857">2,6</Chu>
        <Khi tu={t4 + 8}><div style={{ position: "absolute", left: 1656, top: DAT0 - 200, width: 66, height: 200, boxSizing: "border-box", border: "5px dashed #94A3B8", borderRadius: 10 }} /><div style={{ position: "absolute", left: 1656, top: DAT0 - 200, clipPath: `inset(${100 - 60 * muot(f, t4 + 14, ra4, 0, 1)}% 0 0 0)` }}><Mia /></div></Khi>
        <Chu at={ra4 + 2} x={1560} y={370} w={400} size={150} c={C.bad}>0,6</Chu>
        <Note top={862}>số minh hoạ · mỗi hộp mứt là 10 triệu, cây thước cao đúng 100 triệu</Note>
      </Phase>
      <Phase from={t5}>
        <Dau0 at={t5} size={84} base={<>Mỗi tháng <Acc>đo một lần</Acc></>} steps={[[t9, <>Dưới 1: <Acc c={C.bad}>tháng lên dốc</Acc></>], [t8, <>Trên 1: <Acc c="#047857">tháng xuống dốc</Acc></>], [t6, <>Gọi là <Acc>hệ số mùa</Acc></>]]} />
        <Khi tu={t8 - 1} den={t9 + 4}><Pop at={t8} kieu="moc" style={{ left: 890, top: 226 }}><BienDoc len={false} w={310} cot={274} /></Pop></Khi><Khi tu={t9 - 2}><div style={{ position: "absolute", left: 890, top: 226 }}><BienDoc len w={310} cot={274} /></div></Khi>
        {NAM.map((v, i) => { const x = 130 + i * 136, H = v * K, c = f < t9 ? pha(f, t8, "#8B5CF6", v > 100 ? EMERALD : "#D6D3D1") : pha(f, t9, v > 100 ? EMERALD : "#D6D3D1", v < 100 ? "#F87171" : "#D6D3D1"), g = Math.max(0, swing(f, t5 + i * 1.2, 11, 120)); return <React.Fragment key={i}><div style={{ position: "absolute", left: x, top: NEN - H, width: 112, height: H, transform: `scaleY(${g})`, transformOrigin: "50% 100%", borderRadius: "12px 12px 0 0", background: `linear-gradient(90deg, transparent 46px, rgba(255,255,255,.4) 46px 66px, transparent 66px), repeating-linear-gradient(0deg, rgba(28,16,8,.13) 0 3px, transparent 3px ${10 * K}px), ${c}` }} /><div style={{ position: "absolute", left: x - 12, top: NEN + 8, width: 136, textAlign: "center", ...TO(44, "#78716C"), opacity: ti(f, t5 + i) }}>T{i + 1}</div></React.Fragment>; })}
        <div style={{ position: "absolute", left: 100, top: NEN, width: 1690, height: 6, borderRadius: 3, background: "#A8A29E" }} />
        <div style={{ position: "absolute", left: 100, top: NEN - 100 * K - 3, width: 1660 * muot(f, t5 + 4, t5 + 24, 0, 1), borderTop: "7px dashed #1E3A8A" }} /><Chu at={t5 + 20} x={1795} y={NEN - 100 * K - 42} w={90} size={72} c="#1E3A8A">1</Chu>
        {NAM.map((v, i) => { const at = t6 + 6 + i * 5; return <Pop key={i} at={at} kieu="moc" style={{ left: 130 + i * 136 - 24, top: NEN - v * K - 68, width: 160, textAlign: "center", ...TO(56, f < t8 ? C.ink : f < t9 ? pha(f, t8, C.ink, v > 100 ? "#047857" : "#A8A29E") : pha(f, t9, v > 100 ? "#047857" : "#A8A29E", v < 100 ? C.bad : "#A8A29E")), textShadow: VIEN }}>{vn(v / 100)}</Pop>; })}
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Chìa khoá mở hai cửa: soi chân mình, rồi xếp kho ---------- */
/** xe nâng, quay mặt sang trái; cao = độ cao càng nâng (px màn hình) */
const XeNang: React.FC<{ lan: number; cao: number }> = ({ lan, cao }) => { const banh = (x: number, r: number) => <g transform={`translate(${x} ${300 - r})`}><circle r={r} fill="#292524" /><circle r={r * 0.55} fill="#D6D3D1" /><g transform={`rotate(${(lan / r) * 57.3})`}><path d={`M${-r * 0.5} 0 H${r * 0.5} M0 ${-r * 0.5} V${r * 0.5}`} stroke="#57504A" strokeWidth={6} /></g></g>; return <svg width={380} height={300} viewBox="0 0 380 300" style={{ display: "block", overflow: "visible" }}><rect x={92} y={-250} width={13} height={530} rx={4} fill="#57504A" /><rect x={114} y={-250} width={13} height={530} rx={4} fill="#78716C" /><g transform={`translate(0 ${-cao})`}><path d="M-60 278 H104 V214" fill="none" stroke="#292524" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></g><path d="M140 170 H236 L260 130 H330 Q352 130 352 156 V262 H140Z" fill={AMBER} /><path d="M140 226 H352 V262 H140Z" fill="#1C1008" opacity={0.17} /><path d="M160 184 H228" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /><path d="M152 170 L172 12 H310 L322 130" fill="none" stroke="#44403C" strokeWidth={12} strokeLinejoin="round" /><path d="M156 12 H326" stroke="#44403C" strokeWidth={16} strokeLinecap="round" />{banh(180, 40)}{banh(312, 34)}</svg>; };
/** đống thùng 4 cột, mỗi thùng 11 triệu; n0 thùng đầu có sẵn từ `at`, phần còn lại chất thêm từ `them` */
const Dong4: React.FC<{ n: number; x: number; at: number; n0?: number; them?: number; nhip?: number }> = ({ n, x, at, n0 = n, them = 0, nhip = 2 }) => <>{Array.from({ length: n }, (_, i) => <Roi key={i} at={i < n0 ? at + i * nhip : them + (i - n0) * nhip} x={x + (i % 4) * 96} y={DAT0 - 74 * (Math.floor(i / 4) + 1)} cao={70} d={9}><Thung size={93} /></Roi>)}</>;
const Bang0: React.FC<{ at: number; x: number; y: number; w?: number; c?: string; children: React.ReactNode }> = ({ at, x, y, w: W = 250, c = C.ink, children }) => <Pop at={at} kieu="xoay" style={{ left: x - W / 2, top: y, width: W, zIndex: 4 }}><div style={{ background: "#fff", borderRadius: 20, textAlign: "center", padding: "2px 0 8px", boxShadow: "0 10px 24px -10px rgba(28,16,8,.45)", ...TO(92, c) }}>{children}</div></Pop>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 5), t5 = s(b, 6), t6 = s(b, 7), t7 = s(b, 8), t8 = s(b, 9), t9 = s(b, 10), t10 = s(b, 11), t11 = s(b, 12), t12 = s(b, 13), t13 = s(b, 14), ra = w(b, 5, "ra"), nhan = w(b, 10, "nhân");
  const tn = s(b, 4), chia = muot(f, 24, 40, 0, 1), k1 = muot(f, t1 - 2, t1 + 14, 0, 1), mo1 = muot(f, t1 + 14, t1 + 30, 0, 0.85);
  const kinh = muot(f, t4 - 2, t4 + 26, 0, 1), KX = 960, KY = 540, R = 262, LX = KX + (1 - kinh) * 900, BA = 726;
  const keo = muot(f, t7, t7 + 26, 0, 1), nang = muot(f, nhan + 4, t10 + 6, 0, 1), xn = 1900 - muot(f, t8 - 2, t8 + 26, 0, 780) + muot(f, t11 - 28, t11 + 6, 0, 1100), hang = Math.min(26, 10 + Math.max(0, (f - nhan) / 2.6)), caoN = Math.ceil(hang / 4) * 74 * 0.92;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Có hệ số, làm được <Acc>hai chuyện</Acc></>} steps={[[t1, <>Một, coi <Acc>chân mình khoẻ không</Acc></>]]} />
        <Ng at={0} x={140} size={430} shirt={ROSE} look="bun" mood="happy" />
        {[[830, SKY, "xem chân"], [1370, AMBER, "nhập hàng"]].map(([x, c, t], i) => <React.Fragment key={i}><Pop at={4 + i * 6} kieu="moc" style={{ left: x as number, top: DAT0 - 512 }}><Cua size={320} c={c as string} mo={i ? 0 : mo1} trong={i ? null : <svg width={300} height={300} viewBox="-125 -260 250 270" style={{ marginTop: 150 }}><Xe lan={f / 9} dap={f / 9} /></svg>} /></Pop><Chu at={w(b, 0, "hai") + i * 6} x={(x as number) + 160} y={236} w={500} size={64} c={i ? "#B45309" : "#0369A1"}>{t}</Chu></React.Fragment>)}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, 4) * muot(f, t1 + 18, t1 + 30, 1, 0), transform: `translate(${470 + 500 * k1}px, ${520 + 0 * chia + Math.sin(f / 9) * 6 * (1 - k1) - 40 * k1}px) rotate(${k1 * 0 + muot(f, t1 + 8, t1 + 16, 0, 0)}deg) scale(${1 - 0.35 * k1})` }}><Icon name="key" size={270} /><div style={{ position: "absolute", left: 0, top: 210, width: 270, textAlign: "center", ...TO(56, "#B45309"), opacity: 1 - k1 }}>hệ số</div></div>
      </Phase>
      {/* kính lúp phóng đúng 1/0,6 lần: 66 nhìn thành 110 */}
      <Phase from={t2} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Tháng 3 năm nay: <Acc>66 triệu</Acc></>} steps={[[ra, <>66 ÷ 0,6 = <Acc c="#047857">110</Acc></>], [t4, <>Chia cho <Acc>hệ số 0,6</Acc></>], [t3, <>66 triệu, <Acc c={C.bad}>nghe thảm</Acc></>]]} />
        <Ng at={t2} x={130} size={440} shirt={ROSE} look="bun" mood="neutral" moc={[[t3, "sick"], [tn, "blank"], [ra + 4, "happy"]]} />
        <Khi tu={t3 - 2} den={ra + 8}><svg width={440} height={280} style={{ position: "absolute", left: 130, top: 210 }}>{Array.from({ length: 12 }, (_, i) => { const y = 130 + ((f * 9 + i * 53) % 140); return <path key={i} d={`M${40 + i * 32} ${y} l-7 24`} stroke="#60A5FA" strokeWidth={6} strokeLinecap="round" opacity={0.8 * Math.min(1, (270 - y) / 50)} />; })}</svg><div style={{ position: "absolute", left: 150, top: 214 }}><May0 w={380} o={1} /></div></Khi>
        <Pop at={t2 + 2} kieu="moc" style={{ left: 690, top: BA }}><svg width={540} height={DAT0 - BA}><rect width={540} height={30} rx={9} fill="#C68A4E" /><rect y={19} width={540} height={11} rx={5} fill="#1C1008" opacity={0.2} /><path d="M50 30 H84 V110 H50Z M456 30 H490 V110 H456Z" fill="#A66A33" /></svg></Pop>
        {Array.from({ length: 6 }, (_, i) => <Roi key={i} at={t2 + 8 + i * 4} x={KX - 100 + (i % 2) * 100} y={BA - 52 * (Math.floor(i / 2) + 1)} cao={120} d={10}><Hop w={98} h={51} /></Roi>)}
        <Khi tu={w(b, 2, "bán")} den={t4 + 16}><Chu at={w(b, 2, "bán")} x={KX} y={BA - 330} w={400} size={150}>66</Chu></Khi>
        {/* tin nhắn cắt thưởng soạn sẵn, chỉ chờ bấm gửi */}
        <Khi tu={tn - 4} den={t4 + 3} d={9}><div style={{ position: "absolute", left: 1330, top: 226 }}><Pop at={tn - 4} kieu="moc" style={{ left: 0, top: 0 }}><div style={{ position: "relative", width: 430, height: 610, borderRadius: 52, background: "#292524" }}><div style={{ position: "absolute", inset: 15, borderRadius: 38, background: "#F5F3F0", overflow: "hidden" }}><div style={{ height: 116, background: "#fff", borderBottom: `3px solid ${C.line}`, textAlign: "center", ...TO(48), lineHeight: "150px" }}>Nhóm shop</div>
          <div style={{ position: "absolute", left: 24, top: 146, width: 352, height: 226, boxSizing: "border-box", borderRadius: 30, background: "#fff", border: `4px dashed ${C.bad}`, padding: "22px 0 0 26px", ...TO(54), whiteSpace: "pre" }}>{"Tháng này\ncắt thưởng\ncả nhóm.".slice(0, Math.round(muot(f, tn, w(b, 4, "soạn") + 10, 0, 28)))}</div>
          <div style={{ position: "absolute", left: 60, top: 412, width: 280, transform: `scale(${1 + 0.04 * Math.sin(f / 3.4) * ti(f, w(b, 4, "xong"))})`, background: pha(f, w(b, 4, "xong") - 4, "#C7C2BC", C.bad), borderRadius: 34, textAlign: "center", padding: "12px 0 20px", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)", ...TO(66, "#fff") }}>Gửi</div></div><div style={{ position: "absolute", left: 165, top: 28, width: 100, height: 15, borderRadius: 8, background: "#292524" }} /></div></Pop></div></Khi>
        {f >= t4 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t4 + 2) }}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <defs><clipPath id="cdkinh"><circle cx={LX} cy={KY} r={R} /></clipPath></defs>
          <path d={`M${LX + 200} ${KY + 200} L${LX + 226} ${KY + 226}`} stroke="#94A3B8" strokeWidth={34} /><path d={`M${LX + 232} ${KY + 232} L${LX + 268} ${KY + 268}`} stroke="#7C2D12" strokeWidth={54} strokeLinecap="round" />
          <circle cx={LX} cy={KY} r={R} fill="#EFF8FE" /><g clipPath="url(#cdkinh)"><rect x={KX - 450} y={BA} width={900} height={50} fill="#C68A4E" /><rect x={KX - 450} y={BA + 32} width={900} height={18} fill="#1C1008" opacity={0.2} /><rect x={KX - 450} y={BA + 50} width={900} height={200} fill="#EFF8FE" /><g transform={`translate(${KX} ${BA}) scale(1.6667) translate(${-KX} ${-BA})`}>{Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${KX - 100 + (i % 2) * 100} ${BA - 52 * (Math.floor(i / 2) + 1)})`}><Hop w={98} h={51} /></g>)}</g></g>
          <circle cx={LX} cy={KY} r={R} fill="none" stroke="#64748B" strokeWidth={26} /><path d={`M${LX - 190} ${KY - 130} A230 230 0 0 1 ${LX - 60} ${KY - 222}`} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.8} /></svg></div>}
        <Chu at={ra + 2} x={KX} y={302} w={400} size={140} c="#047857">110</Chu>
        <Khi tu={t4}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${LX - KX}px)` }}><Chu at={t4 - 12} x={1540} y={350} w={560} size={150} c={C.acc}>÷ 0,6</Chu><Chu at={t4 - 12} x={1540} y={520} w={560} size={60}>hệ số tháng 3</Chu></div></Khi>
        <Note top={862}>số minh hoạ · kính phóng đúng 1 ÷ 0,6 lần</Note>
      </Phase>
      <Phase from={t5} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Năm ngoái, nền là <Acc>100</Acc></>} steps={[[t6, <>Năm nay 110: <Acc c="#047857">khoẻ lên!</Acc></>]]} />
        {([[100, "năm ngoái", "#A8A29E", t5, 120], [110, "năm nay", C.acc, t6, 450]] as [number, string, string, number, number][]).map(([v, t, c, at, x], i) => <React.Fragment key={t}><Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - v * 3 }}><div style={{ width: 300, height: v * 3, background: c, borderRadius: "20px 20px 0 0", boxShadow: "inset -40px 0 0 rgba(28,16,8,.12), inset 0 12px 0 rgba(255,255,255,.25)" }} /></Pop><Chu at={at + 6} x={x + 145} y={DAT0 - 250} w={300} size={130} c="#fff">{v}</Chu><Chu at={at + 8} x={x + 145} y={DAT0 - 90} w={300} size={50} c="#fff">{t}</Chu><Ng at={at + 5} x={x + 15} y={DAT0 - v * 3 - 262} size={264} shirt={i ? ROSE : "#A3A3A3"} look="bun" mood={i ? "happy" : "neutral"} raise={!!i} /></React.Fragment>)}
        {([["short", SKY], ["long", EMERALD], ["glasses", AMBER]] as const).map(([l, c], i) => <Ng key={l} at={t5 + 3 + i * 3} x={810 + i * 205} size={300} shirt={c} look={l} mood="worried" moc={[[t6 + 14 + i * 3, "happy"]]} raise={i === 1 ? nhac(f, t7 + 14) : 0} />)}
        <Pop at={t5 + 6} kieu="moc" style={{ left: 1520, top: DAT0 - 312 }}><ThungRac size={270} mo={muot(f, t7 - 6, t7 + 6, 0, 1) - muot(f, t7 + 26, t7 + 34, 0, 1)} /></Pop>
        {f >= t5 + 8 && keo < 1 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, t5 + 8) * Math.min(1, (1 - keo) * 6), transform: `translate(${880 + 540 * keo}px, ${250 + Math.sin(f / 8) * 8 * (1 - keo) + 300 * keo * keo - Math.sin(keo * Math.PI) * 30}px) rotate(${keo * 24}deg) scale(${1 - 0.55 * keo})` }}><svg width={480} height={180} viewBox="0 0 480 180" style={{ display: "block", overflow: "visible" }}><path d="M36 0 H444 a36 36 0 0 1 36 36 V104 a36 36 0 0 1 -36 36 H120 L70 180 L74 140 H36 a36 36 0 0 1 -36 -36 V36 a36 36 0 0 1 36 -36Z" fill={C.bad} /><path d="M0 100 V104 a36 36 0 0 0 36 36 H444 a36 36 0 0 0 36 -36 V100 a36 24 0 0 1 -36 24 H36 a36 24 0 0 1 -36 -24Z" fill="#1C1008" opacity={0.16} /><text x={240} y={90} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">cắt thưởng…</text></svg></div>}
        <Note top={862}>nền = doanh thu ÷ hệ số · số minh hoạ, cột vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* kho hàng: 10 thùng nền thành 26 thùng Tết, 6 thùng sau Tết */}
      <Phase from={t8}>
        <Pop at={t8} kieu="moc" style={{ left: 100, top: 214 }}><svg width={1720} height={DAT0 - 214}><rect width={1720} height={DAT0 - 214} rx={20} fill="#F4EBDD" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={20 + i * 334} width={12} height={DAT0 - 214} fill="#1C1008" opacity={0.05} />)}<rect width={1720} height={22} rx={11} fill="#C9B79C" /></svg></Pop>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Hai, <Acc>nhập hàng</Acc></>} steps={[[t13, <>Đừng nhập <Acc c={C.bad}>theo tháng vừa rồi</Acc></>], [t12, <>Nhập <Acc c="#047857">theo con dốc</Acc></>], [t11, <>Qua Tết: 110 × 0,6 = <Acc>66</Acc></>], [t10, <>Tháng Tết tới: <Acc>286 triệu</Acc></>], [t9, <>Lấy nền 110, <Acc>nhân 2,6</Acc></>]]} />
        <Dong4 n={10} x={140} at={t8 + 2} nhip={1.6} /><Chu at={t9} x={330} y={DAT0 - 74 * 3 - 90} w={360} size={64}>nền</Chu><Bang0 at={w(b, 10, "một")} x={330} y={DAT0 - 130}>110</Bang0>
        <Dong4 n={26} n0={10} x={690} at={nhan - 14} them={nhan + 4} nhip={2.6} /><Bang0 at={t10 + 8} x={880} y={DAT0 - 250} c={C.acc}>286</Bang0>
        <Ten at={nhan - 6} d="M400 500 Q470 380 630 420" c={C.acc} net={12} /><Chu at={nhan + 2} x={440} y={290} w={360} size={96} c={C.acc}>× 2,6</Chu><Chu at={w(b, 11, "tháng") + 4} x={880} y={236} w={420} size={60}>tháng Tết</Chu>
        <div style={{ position: "absolute", left: 0, top: DAT0 - 300, zIndex: 3, transform: `translateX(${xn}px)` }}><div style={{ position: "absolute", left: 170, top: 28 }}><Person size={150} shirt={ROSE} look="bun" mood="happy" /></div><XeNang lan={xn} cao={nang * caoN * 0.86} /></div>
        <Dong4 n={6} x={1350} at={w(b, 12, "còn")} nhip={3} /><Bang0 at={w(b, 12, "còn") + 14} x={1540} y={DAT0 - 126} w={180} c={C.acc}>66</Bang0>
        <Khi tu={t11 + 4} den={t13}><Chu at={w(b, 12, "nhân")} x={1540} y={450} w={420} size={96} c={C.acc}>× 0,6</Chu><Chu at={t11 + 4} x={1540} y={350} w={420} size={60}>qua Tết</Chu></Khi>
        {[880, 1540].map((x, i) => <Khi key={x} tu={t12 + i * 5} den={t13 + 2}><Pop at={t12 + i * 5} kieu="moc" style={{ left: x - 55, top: i ? 575 : 470 }}><svg width={110} height={110}><circle cx={55} cy={55} r={54} fill={EMERALD} /><path d="M30 57 L48 76 L81 38" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop></Khi>)}
        <Khi tu={t13 + 2}><div style={{ position: "absolute", left: 1342, top: DAT0 - 74 * 6.5, width: 396, height: 74 * 4.9, boxSizing: "border-box", border: `8px dashed ${C.bad}`, borderRadius: 20, background: "rgba(254,226,226,.75)", display: "grid", placeItems: "center", textAlign: "center", ...TO(88, C.bad), lineHeight: 1.05 }}><span>ôm dư<br />220</span></div></Khi>
        <Note top={862}>số minh hoạ · mỗi thùng 11 triệu</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Ba cục đá trên đường: Tết biết chạy, ghế một chân, ảnh chụp năm ngoái ---------- */
const Da: React.FC<{ w: number; n: number }> = ({ w: W, n }) => <svg width={W} height={W * 0.86} viewBox="0 0 300 258" style={{ display: "block", overflow: "visible" }}><ellipse cx={150} cy={254} rx={156} ry={8} fill="#1C1008" opacity={0.14} /><path d="M10 256 L26 150 L86 52 L170 14 L244 66 L288 168 L292 256Z" fill="#A8A29E" stroke="#A8A29E" strokeWidth={12} strokeLinejoin="round" /><path d="M170 14 L244 66 L288 168 L292 256 H196 L216 130Z" fill="#1C1008" opacity={0.17} /><path d="M26 150 L86 52 L170 14 L120 96Z" fill="#fff" opacity={0.33} /><text x={146} y={208} textAnchor="middle" style={{ font: `800 150px ${DISPLAY}` }} fill="#fff">{n}</text></svg>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 9), t9 = s(b, 10), t10 = s(b, 11), tr = s(b, 8), luong = w(b, 8, "lương"), O = 24.5, L0 = 330, XN = (d: number) => L0 + (d - 0.5) * O;
  const di0 = muot(f, 0, 26, 0, 170), va = f > 24 ? Math.sin((f - 24) / 2.4) * 7 * Math.max(0, 1 - (f - 24) / 26) : 0;
  const r1 = muot(f, t1, w(b, 2, "hai") + 26, 0, 1), x1 = 140 + (XN(29) - 140) * r1, ha = 170 * (1 - muot(f, t3 - 10, t3 + 10, 0, 1)), roi3 = w(b, 3, "rơi") + 14, r2 = muot(f, t3, roi3, 0, 1), x2 = XN(29) + (XN(48) - XN(29)) * r2, y2 = 744 - 314 * (1 - muot(f, t3, t3 + 16, 0, 1)) + ha;
  const gan = w(b, 4, "gắn"), g4 = muot(f, gan - 4, gan + 18, 0, 1), trat = w(b, 4, "trật"), gop = w(b, 5, "gộp"), kg = muot(f, gop, gop + 34, 0, 1);
  const ba = muot(f, t8 + 4, t8 + 26, 0, 1), lac = Math.sin(f / 5.5) * 5.5 * ti(f, t6 + 8, 14) * (1 - ba) * (1 + 0.5 * ti(f, t7)), CX = 600, deu = w(b, 9, "chia"), moQ = w(b, 11, "mở"), doi = w(b, 11, "đổi"), chinh = w(b, 11, "thì");
  const lan = (y: number, at: number, nam: string) => <Pop at={at} kieu="moc" style={{ left: 0, top: y }}><div style={{ position: "relative", width: 1920, height: 60 }}><div style={{ position: "absolute", left: 100, top: -10, ...TO(72) }}>{nam}</div>{([["tháng 1", L0, 31, "#A78BFA"], ["tháng 2", L0 + 31 * O, 28, "#38BDF8"]] as [string, number, number, string][]).map(([t, x, n, c]) => <div key={t} style={{ position: "absolute", left: x, top: 0, width: n * O, height: 60, borderRadius: x === L0 ? "14px 0 0 14px" : "0 14px 14px 0", background: `repeating-linear-gradient(90deg, rgba(255,255,255,.28) 0 2px, transparent 2px ${O}px), linear-gradient(transparent 72%, rgba(28,16,8,.16) 72%), ${pha(f, gop + 10, c, AMBER, 16)}`, textAlign: "center", ...TO(46, pha(f, gop + 10, "#ffffff", "#5B2A05", 16)), lineHeight: "54px" }}>{t}</div>)}</div></Pop>;
  const the = (d: number, y: number, at: number, t: string) => <Pop at={at} kieu="xoay" style={{ left: XN(d) - 300, top: y, width: 190 }}><div style={{ background: DO, borderRadius: 18, textAlign: "center", padding: "4px 0 10px", ...TO(74, "#fff") }}>{t}</div></Pop>;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <div style={{ position: "absolute", left: 60, top: DAT0 - 6, width: 1800, height: 26, borderRadius: 13, background: "#57504A" }} />
        <Dau0 at={0} size={92} base={<><Acc c={C.bad}>Ba chỗ</Acc> dễ vấp</>} />
        {[1, 2, 3].map((n) => <Pop key={n} at={n * 4 - 4} kieu="moc" style={{ left: 710 + (n - 1) * 372, top: DAT0 - 320 - (n - 1) * 24 }}><Da w={372 + (n - 1) * 28 - 20} n={n} /></Pop>)}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ti(f, 0, 5) }}><g transform={`translate(${330 + di0} ${DAT0 - 6}) rotate(${va} 120 0) scale(1.7)`}><Xe lan={di0 / 65} dap={di0 / 90} met={ti(f, 24)} /></g></svg>
      </Phase>
      {/* cái bánh chưng chạy trên lịch hai tháng */}
      <Phase from={t1} to={t6 - 2}>
        <Dau0 at={t1} size={84} base={<>Một, <Acc c={C.bad}>Tết biết chạy</Acc></>} steps={[[w(b, 5, "thành"), <>Gộp thành <Acc c="#B45309">một cụm</Acc></>], [t5, <>Nên <Acc c="#B45309">gộp tháng 1 với tháng 2</Acc></>], [gan, <>…gắn qua năm kia là <Acc c={C.bad}>trật</Acc></>], [t4, <>Hệ số tháng 2 năm này…</>]]} />
        {lan(744, t3 - 2, "2026")}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translateY(${ha}px)` }}>{lan(430, t1, "2025")}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t1), transform: `translate(${x1 - 85}px, ${430 - 196}px)` }}><BanhChung size={170} pha={x1 / 30} chay={muot(f, t1, t1 + 6, 0, 1) * muot(r1, 0.94, 1, 1, 0)} /></div>
        {the(29, 326, w(b, 2, "hai") + 26, "29/1")}</div>
        {f >= t3 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t3), transform: `translate(${x2 - 85}px, ${y2 - 196}px)` }}><BanhChung size={170} pha={x2 / 24} chay={muot(r2, 0.94, 1, 1, 0)} /></div>}
        {the(48, 640, roi3, "17/2")}
        {/* hệ số tháng 2 của 2026 đem gắn lên 2025 */}
        <Khi tu={t4 + 2} den={t5}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${1600 - 40 * g4}px, ${600 - 312 * g4}px) rotate(${Math.sin(g4 * Math.PI) * -8}deg)` }}><svg width={210} height={132} viewBox="0 0 210 132" style={{ display: "block", overflow: "visible" }}><path d="M4 66 L40 12 Q44 6 52 6 H194 Q204 6 204 16 V116 Q204 126 194 126 H52 Q44 126 40 120Z" fill={C.acc} /><path d="M6 72 H204 V116 Q204 126 194 126 H52 Q44 126 40 120Z" fill="#1C1008" opacity={0.14} /><circle cx={38} cy={66} r={10} fill="#fff" /><text x={126} y={92} textAnchor="middle" style={{ font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">2,6</text></svg></div>
          <Dau at={trat} x={1166} y={296} size={78} goc={-6}>TRẬT</Dau></Khi>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: ti(f, gop) }}><rect x={300} y={222} width={1504} height={606} rx={40} fill="none" stroke="#B45309" strokeWidth={13} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kg} /></svg>
        <Pop at={w(b, 5, "thành")} kieu="xoay" style={{ left: 440, top: 538, width: 690, zIndex: 5 }}><div style={{ background: AMBER, borderRadius: 26, textAlign: "center", padding: "8px 0 18px", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.13)", ...TO(100, "#3B1D04") }}>mùa Tết</div></Pop>
        <Note top={862}>ngày Tết là ngày thật · hệ số minh hoạ</Note>
      </Phase>
      {/* ghế một chân chông chênh, ba chân mới vững */}
      <Phase from={t6} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Hai, một năm <Acc c={C.bad}>chưa đủ</Acc></>} steps={[[deu, <>…rồi <Acc c="#047857">chia đều</Acc></>], [t8, <>Lấy <Acc c="#047857">hai ba năm</Acc></>], [t7, <>Lỡ năm đó <Acc c={C.bad}>hên</Acc> thì sao?</>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${lac}deg)`, transformOrigin: `${CX}px ${DAT0}px` }}>
          {([["năm 1", "1,8", -1, SKY], ["năm 2", "2,1", 0, AMBER], ["năm 3", "1,95", 1, EMERALD]] as [string, string, number, string][]).map(([n, v, d, c], i) => { const at = i ? t8 + 8 + (i - 1) * 8 : t6, dich = i ? d * 245 + d * 260 * (1 - muot(f, at, at + 18, 0, 1)) : -245 * muot(f, t8 - 2, t8 + 14, 0, 1); return <div key={n} style={{ position: "absolute", left: 0, top: 0, opacity: i ? ti(f, at) : 1, transform: `translateX(${dich}px)` }}><Pop at={i === 2 ? at - 30 : at} kieu="moc" style={{ left: CX - 90, top: 590 }}><div style={{ width: 180, height: DAT0 - 590, background: c, borderRadius: "0 0 16px 16px", boxShadow: "inset -26px 0 0 rgba(28,16,8,.13)", textAlign: "center", paddingTop: 40, boxSizing: "border-box", ...TO(50, i === 1 ? "#3B1D04" : "#fff") }}>{n}<div style={{ fontSize: 88, lineHeight: 1.05 }}>{v}</div></div></Pop></div>; })}
          <Pop at={t6} kieu="moc" style={{ left: CX - 370, top: 540 }}><svg width={740} height={56}><rect width={740} height={54} rx={20} fill="#C68A4E" /><rect y={36} width={740} height={18} rx={9} fill="#1C1008" opacity={0.2} /><path d="M28 14 H420" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.35} /></svg></Pop>
          <Ng at={t6 + 3} x={CX - 165} y={540 - 316} size={318} shirt={ROSE} look="bun" mood="worried" moc={[[tr + 4, "happy"], [luong - 8, "worried"], [t8 + 24, "happy"]]} />
        </div>
        {/* tờ vé số trúng một lần, ví thì vẫn rỗng */}
        <Khi tu={tr - 2} den={t8 + 4}><div style={{ position: "absolute", inset: 0, clipPath: "inset(215px 0 0 0)" }}><GiayMau tu={tr + 4} tat={tr + 26} n={34} /></div>
          <Pop at={tr - 2} kieu="xoay" style={{ left: 1180, top: 246 }}><div style={{ transform: "rotate(-4deg)" }}><svg width={600} height={250} viewBox="0 0 600 250" style={{ display: "block", overflow: "visible" }}><path d={`M0 0 H600 ${Array.from({ length: 6 }, (_, i) => `V${i * 41.6 + 10} a11 11 0 0 0 0 22`).join(" ")} V250 H0 ${Array.from({ length: 6 }, (_, i) => `V${250 - i * 41.6 - 10} a11 11 0 0 0 0 -22`).join(" ")}Z`} fill="#FDE68A" /><rect x={34} y={20} width={532} height={74} rx={14} fill={DO} /><text x={300} y={74} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}`, letterSpacing: ".04em" }} fill="#fff">VÉ SỐ</text>{["1", "2", "3", "4", "5", "6"].map((x, i) => <g key={x}><circle cx={82 + i * 87} cy={164} r={37} fill="#fff" stroke="#D97706" strokeWidth={5} /><text x={82 + i * 87} y={183} textAnchor="middle" style={{ font: `800 52px ${DISPLAY}` }} fill={C.ink}>{x}</text></g>)}</svg></div></Pop>
          <Dau at={w(b, 8, "số") + 4} x={1500} y={424} size={78} c={C.ok} goc={-9}>TRÚNG!</Dau>
          <Pop at={w(b, 8, "đâu") - 4} kieu="moc" style={{ left: 1290, top: DAT0 - 230 }}><svg width={400} height={230} viewBox="0 0 400 230" style={{ display: "block", overflow: "visible" }}><path d={`M24 60 L${36 - 10} ${60 - 70 * ti(f, w(b, 8, "đâu") + 4, 12)} H${374} L376 60Z`} fill="#7C2D12" /><rect x={10} y={46} width={380} height={184} rx={30} fill="#B45309" /><path d="M10 170 H390 V200 a30 30 0 0 1 -30 30 H40 a30 30 0 0 1 -30 -30Z" fill="#1C1008" opacity={0.16} /><path d="M36 62 H364" stroke="#FDE68A" strokeWidth={5} strokeDasharray="18 12" opacity={0.8} /><rect x={290} y={108} width={110} height={60} rx={24} fill="#92400E" /><circle cx={322} cy={138} r={13} fill="#FBBF24" /><text x={150} y={158} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}` }} fill="#FFF7ED">lương</text></svg></Pop>
          {f >= luong - 14 && (() => { const u = (f - luong + 14) / 34, x = 1450 - u * 210, y = 612 - Math.sin(u * 5) * 26 - u * 20, c = Math.abs(Math.sin(f / 1.9)); return <svg width={150} height={110} viewBox="-75 -55 150 110" style={{ position: "absolute", left: 0, top: 0, zIndex: 6, overflow: "visible", opacity: ti(f, luong - 14, 5), transform: `translate(${x - 75}px, ${y - 55}px)` }}>{[-1, 1].map((k) => <g key={k} transform={`scale(${k * (0.45 + 0.55 * c)} 1)`}><path d="M4 -4 Q28 -52 64 -40 Q72 -8 6 8Z" fill="#A8A29E" /><path d="M4 4 Q40 6 46 32 Q22 40 4 14Z" fill="#8A817A" /><circle cx={42} cy={-24} r={8} fill="#57504A" /></g>)}<rect x={-7} y={-16} width={14} height={42} rx={7} fill="#57504A" /><path d="M-3 -14 Q-10 -30 -18 -32 M3 -14 Q10 -30 18 -32" stroke="#57504A" strokeWidth={4} fill="none" strokeLinecap="round" /></svg>; })()}
        </Khi>
        <Khi tu={t6 + 4} den={tr + 2}>{(() => { const u = muot(f, t6 + 4, t7 + 12, 0, 1); return <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${1860 - 460 * u}px, ${DAT0 - 268 - Math.abs(Math.sin(u * Math.PI * 2)) * 60 * (1 - u)}px) rotate(${(1 - u) * 360}deg)`, transformOrigin: "134px 134px" }}><XucXac size={268} n={6} /></div>; })()}<Chu at={w(b, 7, "hên")} x={1534} y={400} w={500} size={130} c={C.bad}>hên?</Chu></Khi>
        <Pop at={deu} kieu="moc" style={{ left: 1190, top: 330 }}><div style={{ width: 600, height: DAT0 - 330, boxSizing: "border-box", borderRadius: "300px 300px 0 0", background: "#047857", boxShadow: "inset -46px 0 0 rgba(28,16,8,.14), inset 0 14px 0 rgba(255,255,255,.25)", textAlign: "center", paddingTop: 96, ...TO(76, "#D1FAE5") }}>chia đều<div style={{ fontSize: 220, lineHeight: 1.05, color: "#fff" }}>1,95</div></div></Pop>
        <Note top={862}>hệ số cụm Tết · số minh hoạ</Note>
      </Phase>
      {/* ảnh chụp năm ngoái không có quán mới */}
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Ba, nó <Acc c={C.bad}>không biết chuyện mới</Acc></>} steps={[[chinh, <>…thì bạn <Acc c="#047857">phải tự chỉnh</Acc></>], [t10, <>Quán mới, <Acc>giá mới</Acc></>]]} />
        <Khi den={chinh + 4}><Pop at={t9} kieu="treo" style={{ left: 110, top: 236 }}><div style={{ position: "relative", width: 560, height: 430, boxSizing: "border-box", border: "26px solid #A66A33", borderRadius: 16, background: "#F3E6CF", overflow: "hidden" }}><div style={{ position: "absolute", left: 104, top: 24, filter: "sepia(.65)" }}><Quan size={300} c={DO} /></div><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 104, background: "#E8D5B5", textAlign: "center", ...TO(54, "#7C4A1E"), lineHeight: "96px" }}>hệ số năm ngoái</div></div></Pop></Khi>
        <Pop at={t9 + 4} kieu="moc" style={{ left: 760, top: DAT0 - 400 }}><Quan size={500} c={DO} /></Pop>
        <Pop at={moQ + 6} kieu="moc" style={{ left: 1300, top: DAT0 - 400 }}><Quan size={500} c={SKY} moi /></Pop>
        <Pop at={doi} kieu="moc" style={{ left: 840, top: 306, zIndex: 4 }}><svg width={340} height={180} viewBox="0 0 340 180" style={{ display: "block", overflow: "visible" }}><path d="M70 120 V178 M270 120 V178" stroke="#8A817A" strokeWidth={13} /><rect y={6} width={340} height={136} rx={22} fill={AMBER} /><rect y={122} width={340} height={20} rx={10} fill="#1C1008" opacity={0.14} /><text x={170} y={96} textAnchor="middle" style={{ font: `800 78px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#3B1D04">giá mới</text></svg></Pop>
        <Ng at={chinh - 2} x={96} size={350} shirt={ROSE} look="bun" mood="neutral" moc={[[w(b, 11, "chỉnh"), "happy"]]} z={3} />
        <Pop at={chinh} kieu="moc" style={{ left: 440, top: DAT0 - 300, zIndex: 4 }}><div style={{ width: 290, height: 300, background: "#475569", borderRadius: "28px 28px 0 0", boxShadow: "inset -34px 0 0 rgba(28,16,8,.16), inset 0 10px 0 rgba(255,255,255,.25)", display: "grid", placeItems: "center" }}><Num size={236} goc={-60 + muot(f, w(b, 11, "tự"), w(b, 11, "tự") + 26, 0, 130)} c={C.acc} /></div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const N3: [string, number[], string][] = [["2024", [104, 208, 56, 62, 63, 58, 59, 76, 84, 73, 90, 108], "#C4B5FD"], ["2025", [272, 140, 58, 66, 65, 62, 61, 80, 90, 76, 95, 113], SKY], ["2026", NAM, C.acc]];
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5), X = (i: number) => 30 + i * 108, Y = (v: number) => 440 - v * 1.55;
  const cum = N3.map(([y, v]) => { const m = v.reduce((a, c) => a + c, 0) / 12; return [y, (v[0] + v[1]) / 2 / m, v[2] / m, v[10] / m] as [string, number, number, number]; });
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 260, top: 95, width: 1400 }}><AppWindow title="Chat"><div style={{ height: 690, padding: 34, boxSizing: "border-box" }}><Pop at={w(b, 0, "doanh")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu từng tháng, 3 năm gần đây, mỗi năm một đường</UserBubble></Pop><Pop at={w(b, 0, "mỗi")} style={{ position: "relative", marginTop: 22 }}><div style={{ display: "flex", gap: 50, font: `700 38px ${FONT}` }}>{N3.map(([n, , c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 44, height: 12, borderRadius: 6, background: c }} />{n}</span>)}</div>
          <svg width={1330} height={500}>{N3.map(([n, v, c], k) => <path key={n} d={v.map((y, i) => `${i ? "L" : "M"}${X(i)} ${Y(y)}`).join(" ")} fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={lerp(f, w(b, 0, "mỗi") + k * 8, w(b, 0, "mỗi") + 40 + k * 8, 1, 0)} />)}<path d="M0 442 H1260" stroke={XAM} strokeWidth={4} />{NAM.map((_, i) => <text key={i} x={X(i)} y={488} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={32} fill={C.ink3}>T{i + 1}</text>)}<Moc tu={s(b, 1)}><rect x={2} y={20} width={164} height={424} rx={20} fill="none" stroke={C.bad} strokeWidth={6} /></Moc></svg></Pop><Pop at={s(b, 1) + 6} style={{ left: 240, top: 250 }}><Tag size={40} color={C.bad} bg="#FEF2F2">năm nào cũng có</Tag></Pop></div></AppWindow></Pop><Note left={260} top={855}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        <Pop at={t2} style={{ left: 260, top: 95, width: 1400 }}><AppWindow title="Chat"><div style={{ height: 690, padding: 34, boxSizing: "border-box" }}><Pop at={w(b, 2, "mỗi")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Mỗi tháng gấp mấy lần tháng trung bình của năm đó?</UserBubble></Pop><Pop at={s(b, 3)} style={{ position: "relative", display: "flex", justifyContent: "flex-end", marginTop: 20 }}><UserBubble>Gộp tháng 1 với tháng 2 thành mùa Tết</UserBubble></Pop>
          <Pop at={w(b, 3, "gộp")} style={{ position: "relative", marginTop: 30, border: `1px solid ${C.line}`, borderRadius: 20, overflow: "hidden" }}>{[["năm", "mùa Tết (T1+T2)", "tháng 3", "tháng 11"], ...cum.map(([y, a, c, d]) => [y, vn(+a.toFixed(2)), vn(+c.toFixed(2)), vn(+d.toFixed(2))])].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 96 : 66, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, background: i ? undefined : "#F5F5F4", font: `${i ? 700 : 600} ${i ? 46 : 34}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: [260, 430, 320, 300][k], paddingLeft: 36, boxSizing: "border-box", color: i && k === 1 ? C.acc : undefined }}>{v}</span>)}</div>)}</Pop></div></AppWindow></Pop><Note left={260} top={855}>lần so với tháng trung bình · màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Pop at={t5} style={{ left: 0, right: 0, top: 340, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em" }}>Nhập bao nhiêu, <Acc>bạn quyết</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05. Nhìn con dốc trước, chấm cái chân sau ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), cham = w(b, 2, "rồi"), G = 12.5, nh = muot(f, t1 - 8, t1 + 20, 1, 0);
  const goc = G - muot(f, t1 - 8, t1 + 20, 0, 2 * G), v = (i: number) => 24 - muot(i, t1 - 8, t1 + 20, 0, 21.2) - muot(i, t2, t2 + 16, 0, 2.8), di = tich(v, f), dap = 0.5 + tich((i) => 0.03 + muot(i, t1, t1 + 16, 0, 0.2) - muot(i, t2, t2 + 16, 0, 0.23), f), D1 = tich(v, t1), met = muot(f, t1 + 12, t1 + 26, 0, 1) - muot(f, t2, t2 + 14, 0, 1), k = muot(f, t2 + 6, t2 + 30, 0, 1), kc = muot(f, cham + 2, cham + 20, 0, 1), dat = (x: number) => PY - Math.tan((G * Math.PI) / 180) * (x - PX);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Duong goc={goc} di={di + 400} dap={dap} met={met} gio={nh} cay={(i) => (i * 330 < D1 + 700 ? "mai" : i % 2 ? "cao" : "cay")} day={nh > 0.9 ? 0 : 0}>
          <Khi tu={w(b, 0, "coi")} den={t1 - 6}><Chu at={w(b, 0, "coi")} x={390} y={690} w={560} size={92} c="#3F6212">xuống dốc</Chu></Khi>
          <Khi tu={t1 + 24} den={t2 + 2}><Chu at={w(b, 1, "đang")} x={1470} y={690} w={560} size={92} c="#3F6212">lên dốc</Chu></Khi>
          <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M130 ${dat(130) + 16} L1800 ${dat(1800) + 16}`} stroke="#FBBF24" strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - k} opacity={ti(f, t2 + 6)} /></svg>
          <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><ellipse cx={842} cy={546} rx={92} ry={116} fill="none" stroke="#BE123C" strokeWidth={15} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - kc} opacity={ti(f, cham + 2)} /></svg>
          {([[t2 + 14, 1420, 660, "con dốc", "#B45309"], [cham + 10, 420, 296, "cái chân", "#BE123C"]] as [number, number, number, string, string][]).map(([at, x, y, t, c], i) => <Pop key={t} at={at} kieu="xoay" style={{ left: x - 250, top: y, width: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, ...TO(84, i ? "#BE123C" : "#3F6212") }}><span style={{ width: 104, height: 104, borderRadius: 52, background: c, color: "#fff", textAlign: "center", lineHeight: "100px", fontSize: 72 }}>{i + 1}</span>{t}</Pop>)}
        </Duong>
        <Dau0 at={0} size={84} top={122} base={<>Nhanh? Coi chừng <Acc c="#047857">xuống dốc</Acc></>} steps={[[cham, <>…rồi hãy <Acc>chấm cái chân</Acc></>], [t2, <>Nhìn <Acc c="#B45309">con dốc</Acc> trước</>], [t1, <>Chậm? Có khi <Acc c={C.bad}>đang lên dốc</Acc></>]]} />
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đạp xe" },
  "02": { S: B02, tag: "Đo con dốc" },
  "03": { S: B03, tag: "Dùng hệ số" },
  "04": { S: B04, tag: "Ba chỗ vấp" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CONDOC = LV.total;
export const LongConDoc = LV.Video;
