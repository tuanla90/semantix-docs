import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Swap, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap, Note,
} from "./longkit";
import { Icon, Car, Gauge, Person } from "./illus";
import { Cay, Doi } from "./hinh";
import { Cot, Dat, Dau, Den, Giay, Num, Quan, Ten } from "./vat";
import { Khi, pha, Tan, ti } from "./mem";
import TJ from "../../videos/leading-lagging-indicator/timings.json";
import BJ from "../../videos/leading-lagging-indicator/beats.json";
import EST04b from "./est/leading-lagging-indicator-04b.json";

/* BẢN DÀI "Chỉ số báo trước vs chỉ số đã rồi" (slug leading-lagging-indicator), dựng theo voice thật.
   Chuyện chuỗi cà phê là tình huống minh hoạ (gắn nhãn trên màn). Số trong biểu đồ là minh hoạ.
   Sản phẩm ở beat 04b (lời mới, chưa thu voice). Claim: vi/notifications/README.md (Threshold Alert; Telegram, Zalo, Teams),
   vi/notifications/scheduled-reports.md (lịch gửi). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "leading-lagging-indicator", [{ est: EST04b as Est, after: "04" }]);

/* ---------- đồ dùng riêng của bài ---------- */
/** nội dung mờ dần rồi tắt hẳn ở mốc den */
const An: React.FC<{ den: number; dai?: number; children: React.ReactNode }> = ({ den, dai = 12, children }) => { const f = useCurrentFrame(); return f > den ? null : <div style={{ opacity: muot(f, den - dai, den, 1, 0) }}>{children}</div>; };
/** chữ trong cảnh: x là tâm (hoặc mép trái nếu trai) */
const Chu: React.FC<{ at: number; x: number; y: number; w?: number; size?: number; c?: string; dam?: number; trai?: boolean; children: React.ReactNode }> = ({ at, x, y, w: W = 700, size = 48, c = C.ink, dam = 800, trai, children }) => <Pop at={at} style={{ left: trai ? x : x - W / 2, top: y, width: W, textAlign: trai ? "left" : "center", font: `${dam} ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: c, zIndex: 4 }}>{children}</Pop>;
type Mat0 = NonNullable<React.ComponentProps<typeof Person>["mood"]>;
/** người đổi nét mặt mềm: moc = [[khung, nét mặt], …]; mặt mới tan vào mặt cũ */
const Mat: React.FC<React.ComponentProps<typeof Person> & { moc?: [number, Mat0][] }> = ({ moc = [], mood = "neutral", size = 300, ...p }) => { const f = useCurrentFrame(), i = moc.filter(([a]) => f >= a).length, cu = i > 1 ? moc[i - 2][1] : mood, moi = i ? moc[i - 1][1] : mood, k = i ? ti(f, moc[i - 1][0]) : 1; return <div style={{ position: "relative", width: size, height: size }}>{k < 1 && <Person {...p} size={size} mood={cu} style={{ position: "absolute", left: 0, top: 0 }} />}<Person {...p} size={size} mood={moi} style={{ position: "absolute", left: 0, top: 0, opacity: k }} /></div>; };
/** như Nguoi nhưng đổi được nét mặt */
const Ng: React.FC<React.ComponentProps<typeof Mat> & { at: number; x: number; y: number; ten?: React.ReactNode }> = ({ at, x, y, ten, size = 300, ...p }) => <Pop at={at} kieu="moc" style={{ left: x, top: y, width: size, textAlign: "center" }}><Mat size={size} {...p} />{ten && <div style={{ font: `700 40px ${DISPLAY}`, color: C.ink, marginTop: 6, whiteSpace: "nowrap" }}>{ten}</div>}</Pop>;
/** vật lớn (nhà, thùng to) mọc lên chậm và đằm hơn Pop "moc" */
const Moc: React.FC<{ at: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = swing(f, at, 13, 62); return f < at ? null : <div style={{ position: "absolute", ...style, transform: `scaleY(${k})`, transformOrigin: "50% 100%", opacity: ti(f, at, 8) }}>{children}</div>; };

const DAT0 = 836;
/* ---------- buồng lái ---------- */
/** con đường nhìn từ trong xe ra: di = quãng đã chạy (dương: đường ùa tới, âm: đường lùi xa, như trong gương), cong = độ cua ở phía xa */
const DuongXa: React.FC<{ W: number; H: number; di: number; cong?: number; hy?: number }> = ({ W, H, di, cong = 0, hy = 0.42 }) => {
  const tam = (p: number) => W / 2 + cong * W * Math.pow(Math.max(0, 1 - p), 2.4), nua = (p: number) => W * (0.01 + 0.36 * p), Y = (p: number) => H * hy + H * (1 - hy) * p, sau = (i: number, n: number) => 1.9 * Math.pow((((i / n + di) % 1) + 1) % 1, 2.5);
  const P = Array.from({ length: 21 }, (_, i) => Math.pow(i / 20, 2)), trai = P.map((p) => `${(tam(p) - nua(p)).toFixed(1)} ${Y(p).toFixed(1)}`), phai = P.map((p) => `${(tam(p) + nua(p)).toFixed(1)} ${Y(p).toFixed(1)}`).reverse();
  const cay = Array.from({ length: 16 }, (_, i) => ({ p: sau(Math.floor(i / 2) + (i % 2) * 0.5, 8), k: i % 2 ? 1 : -1, i })).sort((a, b) => a.p - b.p);
  return <g><rect width={W} height={H * hy + 2} fill="#CDEBFB" /><path d={`M0 ${H * hy} Q${W * 0.18} ${H * hy - H * 0.16} ${W * 0.36} ${H * hy - H * 0.04} T${W * 0.7} ${H * hy - H * 0.07} T${W} ${H * hy - H * 0.03} V${H * hy + 4} H0Z`} fill="#A9D3BC" /><rect y={H * hy} width={W} height={H * (1 - hy)} fill="#8CCB9C" /><path d={`M${trai.join(" L")} L${phai.join(" L")}Z`} fill="#6B7280" />
    {Array.from({ length: 9 }, (_, i) => { const p = sau(i, 9), q = p * 1.32; return p < 0.002 ? null : <path key={i} d={`M${tam(p) - W * 0.012 * p} ${Y(p)} L${tam(q) - W * 0.012 * q} ${Y(q)} H${tam(q) + W * 0.012 * q} L${tam(p) + W * 0.012 * p} ${Y(p)}Z`} fill="#F8FAFC" />; })}
    {cay.map(({ p, k, i }) => { const h = H * 0.86 * p, x = tam(p) + k * (nua(p) * 1.5 + W * 0.02), y = Y(p); return p < 0.004 ? null : <g key={i} opacity={Math.min(1, p * 14)}><rect x={x - h * 0.045} y={y - h * 0.4} width={h * 0.09} height={h * 0.4} fill="#8A5A34" /><circle cx={x} cy={y - h * 0.62} r={h * 0.29} fill="#2F8F5B" /><circle cx={x - h * 0.05} cy={y - h * 0.68} r={h * 0.22} fill="#45AD72" /></g>; })}</g>;
};
const VoLang: React.FC<{ size: number; goc?: number; tay?: boolean }> = ({ size, goc = 0, tay }) => <svg width={size} height={size} viewBox="0 0 400 400" style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${goc} 200 200)`}><circle cx={200} cy={200} r={172} fill="none" stroke="#26211F" strokeWidth={42} /><path d="M66 116 A160 160 0 0 1 200 40" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.28} /><path d="M46 184 H150 L160 232 L58 250Z M354 184 H250 L240 232 L342 250Z M176 240 H224 L218 362 H182Z" fill="#3F3A37" /><circle cx={200} cy={206} r={66} fill="#44403C" /><circle cx={200} cy={206} r={66} fill="none" stroke="#1C1008" strokeOpacity={0.3} strokeWidth={6} /><circle cx={200} cy={206} r={30} fill={C.acc} />{tay && [0, 1].map((k) => <g key={k} transform={k ? "translate(400 0) scale(-1 1)" : undefined}><path d="M20 290 L-40 440 H70 L74 320Z" fill={SKY} /><path d="M8 250 Q-8 186 26 168 Q58 160 62 198 Q64 250 52 300 L16 300 Q4 280 8 250Z" fill="#F2C6A4" /><path d="M20 186 H60 M16 212 H62 M16 238 H60" stroke="#DDA67F" strokeWidth={5} strokeLinecap="round" /></g>)}</g></svg>;
/** nhìn từ ghế lái: che = tấm che kính trước (1 kín, 0 mở), mờ = kính ướt */
const Buong: React.FC<{ che: number; di: number; cong?: number; mua?: boolean; lai?: number; tren?: React.ReactNode; bien?: React.ReactNode }> = ({ che, di, cong = 0, mua, lai = 0, tren, bien }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: 100, top: 112, width: 1720, height: 726, borderRadius: 40, overflow: "hidden", background: "#3B3532" }}>
    <svg width={1720} height={726} viewBox="0 0 1720 726" style={{ position: "absolute", left: 0, top: 0 }}><defs><clipPath id="kinhTruoc"><path d="M130 34 H1590 Q1622 34 1630 66 L1700 560 H20 L90 66 Q98 34 130 34Z" /></clipPath></defs>
      <g clipPath="url(#kinhTruoc)"><g style={mua ? { filter: "blur(3.5px)" } : undefined}><DuongXa W={1720} H={600} di={di} cong={cong} hy={0.5} />{bien}</g>
        {mua && <><rect width={1720} height={600} fill="#CBD5E1" opacity={0.28} />{Array.from({ length: 34 }, (_, i) => <ellipse key={i} cx={(i * 197) % 1700} cy={((i * 83 + f * (2 + (i % 3))) % 620) - 10} rx={6} ry={10} fill="#fff" opacity={0.7} />)}<path d="M860 600 L560 110" stroke="#26211F" strokeWidth={14} strokeLinecap="round" transform={`rotate(${Math.sin(f / 11) * 30} 860 600)`} /></>}
        <g transform={`translate(0 ${-590 * (1 - che)})`}><rect width={1720} height={590} fill="#8D847C" />{Array.from({ length: 15 }, (_, i) => <rect key={i} y={i * 40} width={1720} height={5} fill="#1C1008" opacity={0.13} />)}<rect y={574} width={1720} height={16} fill="#57504A" /></g></g>
      <path d="M130 34 H1590 Q1622 34 1630 66 L1700 560 H20 L90 66 Q98 34 130 34Z" fill="none" stroke="#26211F" strokeWidth={18} /></svg>
    {tren}
    <svg width={1720} height={726} viewBox="0 0 1720 726" style={{ position: "absolute", left: 0, top: 0 }}><path d="M0 566 Q860 470 1720 566 V726 H0Z" fill="#57504A" /><path d="M0 566 Q860 470 1720 566 V582 Q860 488 0 582Z" fill="#fff" opacity={0.16} /></svg>
    <div style={{ position: "absolute", left: 150, top: 400 }}><VoLang size={470} goc={Math.sin(f / 24) * 7 + lai} tay /></div>
  </div>;
};
/** gương chiếu hậu: soi đoạn đường đã đi, đường lùi xa dần */
const Guong: React.FC<{ w?: number; di: number }> = ({ w: W = 720, di }) => <svg width={W} height={W * 0.42} viewBox="0 0 720 302" style={{ display: "block", overflow: "visible" }}><path d="M344 -34 h32 v50 h-32Z" fill="#26211F" /><defs><clipPath id="guongHau"><rect x={16} y={16} width={688} height={270} rx={90} /></clipPath></defs><rect width={720} height={302} rx={104} fill="#26211F" /><g clipPath="url(#guongHau)"><g transform="translate(16 16)"><DuongXa W={688} H={270} di={-di} hy={0.4} /></g><path d="M80 120 L190 20 M120 140 L250 24" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.45} /></g></svg>;
const BaoCao: React.FC<{ w?: number }> = ({ w: W = 640 }) => <div style={{ width: W, boxSizing: "border-box", background: "#FFFDF6", border: "4px solid #D9C8A8", borderRadius: 14, padding: "22px 34px 26px", boxShadow: "0 20px 40px -18px rgba(0,0,0,.6)", textAlign: "center" }}><div style={{ font: `800 60px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>Doanh thu quý</div><svg width={W - 100} height={190} viewBox="0 0 540 190" style={{ marginTop: 14 }}><path d="M10 186 H530" stroke="#A8A29E" strokeWidth={5} />{[150, 164, 158, 122].map((h, i) => <rect key={i} x={46 + i * 122} y={184 - h} width={84} height={h} rx={6} fill={i === 3 ? C.bad : "#CFC6EA"} />)}</svg></div>;

/* ---------- 00. Lái xe bằng gương chiếu hậu ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), PX = 5.2, day = 770, bo = muot(f, t6 + 4, w(b, 6, "tin") + 34, -300, 500);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Buong che={1} di={f * 0.011} tren={<>
          <div style={{ position: "absolute", left: 850, top: 74 }}><Guong w={730} di={f * 0.011} /></div>
          <Pop at={s(b, 3)} kieu="roi" style={{ left: 170, top: 62 }}><div style={{ transform: "rotate(-2deg)" }}><BaoCao /><div style={{ position: "absolute", left: -30, top: 6, width: 110, height: 34, background: "#FDE68A", opacity: 0.9, transform: "rotate(-38deg)" }} /><div style={{ position: "absolute", right: -30, top: 6, width: 110, height: 34, background: "#FDE68A", opacity: 0.9, transform: "rotate(38deg)" }} /></div></Pop>
        </>} />
        <Khi den={s(b, 3)}><Chu at={4} x={575} y={214} w={680} size={86} c="#fff">Lái xe bằng<br />gương chiếu hậu</Chu></Khi>
        <Chu at={s(b, 1)} x={1290} y={530} w={900} size={62} c="#1C1917"><Tan moc={[s(b, 2)]} style={{ justifyItems: "center" }}><span style={{ background: "#fff", borderRadius: 20, padding: "8px 30px" }}>Vô lý đúng không?</span><span style={{ background: "#fff", borderRadius: 20, padding: "8px 30px" }}>Lái <Acc c={C.bad}>cả công ty</Acc> y hệt vậy</span></Tan></Chu>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Dat y={day + 66} />
        <Pop at={t4} kieu="moc" style={{ left: 110, top: day + 66 - 440 }}><Quan size={550} c="#8A5A34" /><div style={{ position: "absolute", left: 44, width: 462, top: 48, textAlign: "center", font: `800 48px/60px ${DISPLAY}`, color: "#fff" }}>Cà phê</div></Pop>
        <Ng at={t4 + 8} x={620} y={day + 66 - 340} size={340} shirt={AMBER} look="short" beard moc={[[w(b, 4, "tụt"), "worried"]]} />
        <Cot at={w(b, 4, "doanh")} x={1090} day={day} w={250} h={100 * PX} c="#B9A5DE" ten="quý trước" /><Cot at={w(b, 4, "quý")} x={1450} day={day} w={250} h={82 * PX} c={C.bad} ten="quý này" /><Dat y={day} x={1030} w={740} />
        <Pop at={w(b, 4, "mười")} style={{ left: 1375, width: 400, top: day - 82 * PX - 150, textAlign: "center", font: `800 128px/1.1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>−18%</Pop>
        {([["họp", "clock", "Họp gấp"], ["cắt", "scissors", "Cắt khuyến mãi"], ["đổi", "doc", "Đổi menu"]] as const).map(([k, ic, t], i) => <Pop key={k} at={w(b, 5, k)} kieu="treo" style={{ left: 120 + i * 295, top: 96 }}><div style={{ width: 8, height: 36, background: "#A8A29E", margin: "0 auto" }} /><div style={{ width: 276, height: 224, boxSizing: "border-box", background: "#fff", border: "4px solid #D6D3D1", borderRadius: 24, textAlign: "center", paddingTop: 14 }}><Icon name={ic} size={124} /><div style={{ font: `800 38px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{t}</div></div></Pop>)}
        <Note top={862}>tình huống & số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Ng at={t6} x={1370} y={DAT0 - 440} size={440} shirt={AMBER} look="short" beard moc={[[w(b, 6, "tin"), "worried"]]} />
        {/* ốc sên chở lá thư tháng Một */}
        <div style={{ position: "absolute", left: 0, top: DAT0 - 560, transform: `translateX(${bo}px)` }}><svg width={760} height={560} viewBox="0 0 760 560" style={{ overflow: "visible" }}><path d={`M40 540 Q${80 + Math.sin(f / 6) * 14} 470 220 480 H520 Q600 480 610 390 Q622 320 676 330 Q736 344 728 420 Q716 556 560 556 H64 Q36 556 40 540Z`} fill="#D9B38C" /><path d="M40 540 Q34 556 64 556 H560 Q690 552 722 450 Q690 526 560 528 H90 Q56 528 40 540Z" fill="#1C1008" opacity={0.14} /><path d={`M672 336 Q680 280 ${662 + Math.sin(f / 9) * 6} 244 M706 344 Q730 290 ${734 + Math.sin(f / 9) * 6} 256`} stroke="#D9B38C" strokeWidth={14} strokeLinecap="round" /><circle cx={662 + Math.sin(f / 9) * 6} cy={240} r={17} fill="#1C1917" /><circle cx={736 + Math.sin(f / 9) * 6} cy={252} r={17} fill="#1C1917" /><path d="M680 440 q16 12 30 -2" stroke="#8F3F37" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={330} cy={372} r={150} fill="#A8703A" /><circle cx={330} cy={372} r={150} fill="#1C1008" opacity={0.06} /><path d="M330 372 q0 -34 32 -34 q44 0 44 46 q0 60 -72 60 q-84 0 -84 -78 q0 -98 100 -98 q112 0 112 116" stroke="#7A4C22" strokeWidth={18} fill="none" strokeLinecap="round" /></svg>
          <div style={{ position: "absolute", left: 50, top: 6, width: 570, height: 246, background: "#FFFDF6", border: "5px solid #D9C8A8", borderRadius: 14, boxSizing: "border-box", transform: `rotate(${-4 + Math.sin(f / 8) * 1.5}deg)`, transformOrigin: "50% 100%" }}><svg width={560} height={236} style={{ position: "absolute", left: 0, top: 0 }}><path d="M4 4 L280 112 L556 4" stroke="#D9C8A8" strokeWidth={5} fill="none" /></svg><div style={{ position: "absolute", left: 26, bottom: 14, font: `800 92px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>−18%</div><div style={{ position: "absolute", right: 14, bottom: 16, border: `5px solid ${C.acc}`, borderRadius: 14, color: C.acc, font: `800 38px/1.05 ${DISPLAY}`, padding: "6px 12px", transform: "rotate(-8deg)", textAlign: "center" }}>gửi từ<br />3 tháng trước</div></div></div>
        <Title at={w(b, 6, "tin")} top={118} size={92}>Tin của <Acc c={C.bad}>ba tháng trước</Acc></Title>
      </Phase>
    </>
  );
};

/* ---------- 01. Khách thưa dần mười tuần ---------- */
const VISITS = [100, 101, 99, 95, 92, 88, 86, 83, 80, 78, 76, 74];
/** đường nhìn từ trên xuống: thẳng, cua, thẳng */
const CUA = (() => { const P: [number, number][] = []; for (let x = 60; x < 640; x += 10) P.push([x, 690]); for (let i = 0; i <= 80; i++) { const u = i / 80, v = 1 - u; P.push([v * v * v * 640 + 3 * v * v * u * 980 + 3 * v * u * u * 700 + u * u * u * 1040, v * v * v * 690 + 3 * v * v * u * 690 + 3 * v * u * u * 330 + u * u * u * 330]); } for (let x = 1050; x <= 1900; x += 10) P.push([x, 330]); let L = 0; return P.map((p, i) => { if (i) L += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); return { x: p[0], y: p[1], L }; }); })();
const diem = (l: number) => { const i = Math.max(1, Math.min(CUA.length - 1, CUA.findIndex((p) => p.L >= l))), a = CUA[i - 1], c = CUA[i], k = Math.max(0, Math.min(1, (l - a.L) / (c.L - a.L))); return { x: a.x + (c.x - a.x) * k, y: a.y + (c.y - a.y) * k }; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t4 = s(b, 4), t5 = s(b, 5), sap = w(b, 8, "muộn"), tuan = muot(f, 8, s(b, 2) + 20, 0, 11), i0 = Math.min(10, Math.floor(tuan)), so = VISITS[i0] + (VISITS[i0 + 1] - VISITS[i0]) * (tuan - i0), LL = CUA[CUA.length - 1].L, l = muot(f, t4 - 4, w(b, 4, "khúc") + 40, 60, LL - 330), p = diem(l), q = diem(l + 26), p0 = diem(Math.max(0, l - 26)), goc = (Math.atan2(q.y - p0.y, q.x - p0.x) * 180) / Math.PI;
  const dap = muot(f, sap - 5, sap, 0, 1), rung = f > sap ? Math.sin((f - sap) * 1.1) * 7 * Math.max(0, 1 - (f - sap) / 20) : 0;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Title at={0} top={112} size={70}>Quán vắng dần <Acc c={C.bad}>từ giữa tháng Một</Acc></Title>
        <svg width={1560} height={372} style={{ position: "absolute", left: 180, top: 210, overflow: "visible" }}>{Array.from({ length: 100 }, (_, i) => { const thu = (i * 37) % 100, di = Math.max(0, Math.min(1, thu - so + 1)), x = (i % 20) * 78 + 39, y = Math.floor(i / 20) * 74 + 70; return <g key={i} transform={`translate(${x} ${y}) scale(1.22)`}><g fill="#E7E5E4"><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></g><g fill={SKY} opacity={1 - di} transform={`translate(0 ${-26 * di})`}><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></g></g>; })}</svg>
        {/* thước 12 tuần */}
        <svg width={1560} height={120} style={{ position: "absolute", left: 180, top: 596, overflow: "visible" }}><rect y={30} width={1560} height={34} rx={17} fill="#E7E5E4" /><rect x={260} y={30} width={1300 * muot(f, s(b, 2), s(b, 2) + 36, 0, 1)} height={34} rx={17} fill={AMBER} />{[0, 1, 2].map((m) => <text key={m} x={260 + m * 520} y={108} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={38} fill={C.ink2}>tháng {m + 1}</text>)}{[1, 2].map((m) => <path key={m} d={`M${m * 520} 18 V76`} stroke="#A8A29E" strokeWidth={5} />)}<circle cx={65 + tuan * 130} cy={47} r={27} fill={SKY} stroke="#fff" strokeWidth={7} /></svg>
        <Khi den={s(b, 2) + 4}>{([["ghé", "hand", "ghé ít hơn"], ["ngồi", "stopwatch", "ngồi ngắn hơn"], ["đơn", "receipt", "đơn nhỏ lại"]] as const).map(([k, ic, t], i) => <Pop key={k} at={w(b, 1, k)} kieu="roi" style={{ left: 200 + i * 530, top: 722, width: 500, display: "flex", alignItems: "center", gap: 22, justifyContent: "center", font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em" }}><Icon name={ic} size={116} />{t}</Pop>)}</Khi>
        <Chu at={s(b, 2) + 8} x={1090} y={738} w={1200} size={78}>Tín hiệu suốt <Acc c="#B45309">10 tuần</Acc></Chu>
        <Dau at={s(b, 3)} x={620} y={330} size={104} goc={-5}>Không ai đo</Dau>
        <Pop at={s(b, 2)} style={{ left: 180, top: 716, font: `800 116px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: SKY }}>{Math.round(so)}</Pop>
        <Note top={862}>số minh hoạ · 100 người = lượt khách tuần đầu quý</Note>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <div style={{ position: "absolute", left: 100, top: 112, width: 1720, height: 730, borderRadius: 40, background: "#CFE9D5", overflow: "hidden" }}><svg width={1720} height={730} viewBox="100 112 1720 730" style={{ position: "absolute", left: 0, top: 0 }}>{[[260, 480], [420, 560], [330, 780], [620, 800], [560, 380], [700, 250], [1200, 560], [1320, 700], [1560, 600], [1700, 740], [1180, 180], [1420, 210], [980, 760]].map(([x, y], i) => <g key={i}><circle cx={x + 5} cy={y + 7} r={38 + (i % 3) * 8} fill="#7DB98F" /><circle cx={x} cy={y} r={36 + (i % 3) * 8} fill="#5BAE78" /><circle cx={x - 10} cy={y - 10} r={18} fill="#8FD0A3" /></g>)}
          <path d={`M${CUA.map((c) => `${c.x} ${c.y}`).join(" L")}`} stroke="#6B7280" strokeWidth={150} fill="none" /><path d={`M${CUA.map((c) => `${c.x} ${c.y}`).join(" L")}`} stroke="#F8FAFC" strokeWidth={8} strokeDasharray="44 34" fill="none" />
          <g transform={`translate(${p.x} ${p.y}) rotate(${goc})`}><rect x={-88} y={-38} width={176} height={84} rx={26} fill="#1C1008" opacity={0.2} /><rect x={-90} y={-44} width={180} height={88} rx={28} fill={C.bad} /><rect x={-90} y={14} width={180} height={30} rx={15} fill="#1C1008" opacity={0.14} /><path d="M22 -34 Q46 -30 48 0 Q46 30 22 34 L10 28 V-28Z" fill="#DFF3FE" /><path d="M-52 -30 L-40 -26 V26 L-52 30 Q-62 0 -52 -30Z" fill="#DFF3FE" /><rect x={-34} y={-32} width={38} height={64} rx={10} fill="#fff" opacity={0.2} /></g></svg></div>
        <Pop at={w(b, 4, "khúc") - 10} kieu="treo" style={{ left: 560, top: 420, zIndex: 3 }}><div style={{ background: AMBER, borderRadius: 22, padding: "14px 32px", font: `800 60px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", textAlign: "center" }}>khúc cua</div></Pop>
        <Pop at={w(b, 4, "chốt")} kieu="roi" style={{ left: 1590, top: 92, zIndex: 3 }}><svg width={40} height={320} style={{ overflow: "visible" }}><path d="M16 4 V310" stroke="#44403C" strokeWidth={13} strokeLinecap="round" /></svg></Pop>
        <Pop at={w(b, 4, "chốt") + 4} style={{ left: 1230, top: 124, zIndex: 4 }}><div style={{ background: C.bad, color: "#fff", borderRadius: "18px 0 0 18px", padding: "16px 30px", font: `800 56px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>chốt sổ quý</div></Pop>
      </Phase>
      <Phase from={t5}>
        <Dat y={DAT0} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", font: `800 84px/1.15 ${DISPLAY}`, letterSpacing: "-.03em" }}><Swap at={t5} base={<>Cái bẫy nằm ở đây</>} steps={[[s(b, 8), <>Lúc nó rõ, thì <Acc c={C.bad}>đã muộn</Acc></>]]} /></div>
        {([[110, SKY, "bob"], [1590, EMERALD, "curly"], [1390, ROSE, "long"]] as const).map(([x, c, lk], i) => <Ng key={i} at={s(b, 7) + i * 5} x={x} y={DAT0 - (i === 2 ? 340 : 250)} size={i === 2 ? 340 : 250} shirt={c} look={lk} moc={[[sap, "worried"]]} />)}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${rung}px)` }}><Pop at={t5} kieu="moc" style={{ left: 330, top: DAT0 - 532 }}><svg width={1110} height={532} viewBox="0 0 960 460" style={{ overflow: "visible" }}>
          <rect x={0} y={404} width={960} height={56} rx={12} fill="#C08A54" /><rect x={0} y={404} width={960} height={16} rx={8} fill="#fff" opacity={0.25} /><rect x={0} y={440} width={960} height={20} rx={8} fill="#1C1008" opacity={0.14} />
          <g opacity={muot(f, s(b, 6) - 2, s(b, 6) + 8, 0, 1)} transform={`translate(0 ${-nay(f, s(b, 6) - 4, 11) * 300})`}><path d="M60 404 V262 L420 156 Q452 160 456 200 V404Z" fill="#FBBF24" /><path d="M60 404 V340 H456 V404Z" fill="#1C1008" opacity={0.1} /><path d="M60 262 L420 156 Q452 160 456 200 L60 300Z" fill="#FDE68A" />{[[130, 372, 24], [392, 366, 20], [400, 226, 14], [250, 384, 14]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#D97706" opacity={0.55} />)}<text x={258} y={330} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={48} letterSpacing={-1.6} fill="#451A03">Doanh thu quý</text></g>
          <g transform={`rotate(${-158 * dap * dap} 560 396)`}><path d="M560 396 H880 Q916 396 916 372 V352" stroke="#64748B" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M570 390 H880" stroke="#fff" strokeWidth={6} opacity={0.4} strokeLinecap="round" /></g><circle cx={560} cy={390} r={34} fill="#94A3B8" /><circle cx={560} cy={390} r={20} fill="#475569" /><circle cx={560} cy={390} r={34} fill="none" stroke="#475569" strokeWidth={6} strokeDasharray="10 8" />
        </svg></Pop></div>
        {([["rõ", "rõ nhất", 350, 440], ["chắc", "chắc nhất", 640, 322]] as const).map(([k, t, x, y]) => <Khi key={k} den={sap - 8}><Pop at={w(b, 6, k)} style={{ left: x, top: y }}><span style={{ display: "inline-block", background: C.ok, color: "#fff", borderRadius: 18, padding: "10px 26px", font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</span></Pop></Khi>)}
      </Phase>
    </>
  );
};

/* ---------- 02. Bia đá sau xe, bóng bay trước xe ---------- */
const BIA = [["Doanh thu quý", "doanh"], ["Lợi nhuận năm", "lợi"], ["Khách mất trong tháng", "số"]], BB = [["Khách dùng thử", "số", SKY], ["Quay lại 7\u00a0ngày", "tỷ", EMERALD], ["Đơn mua lần hai", "đơn", AMBER]];
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t5 = s(b, 5), t8 = s(b, 8), on = muot(f, s(b, 7), s(b, 7) + 16, 0.35, 1), cua = w(b, 10, "khúc"), mo = s(b, 9), di = (f - t8) * 0.011;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} h={12} c="#A8A29E" />
        <Khi den={s(b, 1) + 4}><Title at={2} top={190} size={104}>Mọi chỉ số chia <Acc>hai loại</Acc></Title></Khi>
        <Pop at={0} style={{ left: 1130, top: DAT0 - 326 }} kieu="roi"><Car w={620} mirror /></Pop>
        <Chu at={s(b, 1)} x={555} y={116} w={900} size={104} c={C.ink2}>Cái đã rồi</Chu>
        <Chu at={s(b, 4)} x={1440} y={150} w={700} size={92} c={C.bad}>= kết quả</Chu>
        {BIA.map(([t, k], i) => <Pop key={k} at={w(b, 2, k)} kieu="roi" style={{ left: 110 + i * 304, top: DAT0 - 560 }}><svg width={286} height={560} viewBox="0 0 204 440" preserveAspectRatio="none"><path d="M6 440 V92 Q6 6 102 6 Q198 6 198 92 V440Z" fill="#A8A29E" /><path d="M160 26 Q198 46 198 92 V440 H168 V92 Q168 52 160 26Z" fill="#1C1008" opacity={0.18} /><path d="M20 98 Q20 24 98 20" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.45} /><path d="M0 412 H204 V440 H0Z" fill="#78716C" /></svg><div style={{ position: "absolute", left: 14, width: 240, top: 130, height: 320, display: "grid", placeItems: "center", textAlign: "center", font: `800 64px/1.12 ${DISPLAY}`, letterSpacing: "-.04em", color: "#292524" }}>{t}</div></Pop>)}
        <Khi tu={w(b, 3, "nhưng")}><div style={{ position: "absolute", left: 1260, top: 256, transform: `rotate(${Math.sin((f - w(b, 3, "nhưng")) / 7) * 40}deg)` }}><VoLang size={300} /></div><Dau at={w(b, 3, "không") + 20} x={1200} y={362} size={74} goc={-8}>hết lái được</Dau></Khi>
      </Phase>
      <Phase from={t5} to={t8 - 2}>
        <Dat y={DAT0} h={12} c="#A8A29E" />
        <Pop at={t5} kieu="moc" style={{ left: 110, top: DAT0 - 316 }}><Car w={600} mirror /></Pop>
        <Chu at={t5} x={440} y={116} w={700} size={104} c={C.ok}>Cái đến trước</Chu>
        <Chu at={w(b, 7, "nhưng")} x={440} y={256} w={680} size={62}>báo sớm vài tuần<br />đến vài tháng</Chu>
        {BB.map(([t, k, c], i) => { const at = w(b, 6, k), bay = swing(f, at, 8, 40), lx = Math.sin(f / 9 + i * 2) * 20 * on, ly = Math.sin(f / 13 + i) * 14 * on, X = 980 + i * 345, Y = 330 + (i % 2) * 110; return f < at ? null : <React.Fragment key={k}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, at) }}><path d={`M${1240 + i * 60} ${DAT0} Q${X - 40} ${Y + 330} ${X + lx} ${Y + ly + 186 + (1 - bay) * 300}`} stroke="#A8A29E" strokeWidth={6} fill="none" /></svg><div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, at), transform: `translate(${X - 156 + lx}px, ${Y - 186 + ly + (1 - bay) * 300}px) rotate(${lx * 0.35}deg)` }}><svg width={312} height={381} viewBox="0 0 208 254" style={{ display: "block" }}><path d="M104 2 C170 2 206 52 206 112 C206 180 150 222 104 236 C58 222 2 180 2 112 C2 52 38 2 104 2Z M92 234 h24 l10 18 h-44Z" fill={c} /><path d="M150 14 C188 32 206 70 206 112 C206 180 150 222 104 236 C176 192 188 96 150 14Z" fill="#1C1008" opacity={0.12} /><path d="M34 92 Q40 44 76 26" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.6} /></svg><div style={{ position: "absolute", left: 14, right: 14, top: 64, height: 210, display: "grid", placeItems: "center", textAlign: "center", font: `800 62px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff" }}>{t}</div></div></React.Fragment>; })}
      </Phase>
      <Phase from={t8}>
        <Buong che={1 - muot(f, mo - 6, mo + 26, 0, 1)} di={di} mua cong={0.3 * muot(f, cua - 30, cua + 34, 0, 1)} lai={26 * muot(f, cua + 10, cua + 50, 0, 1)}
          bien={<g transform={`translate(1210 330) scale(${muot(f, cua - 6, cua + 50, 0.2, 1.05)})`} opacity={ti(f, cua - 6)}><rect x={-9} y={0} width={18} height={190} fill="#57534E" /><path d="M0 -150 L112 -36 L0 78 L-112 -36Z" fill={AMBER} stroke="#fff" strokeWidth={10} strokeLinejoin="round" /><path d="M-36 22 V-24 Q-36 -58 0 -58 H22 M4 -86 L36 -58 L4 -30" stroke="#1C1917" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
          tren={<div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${muot(f, mo - 6, mo + 26, 500, 900)}px, ${muot(f, mo - 6, mo + 26, 80, 64)}px)` }}><Guong w={720} di={di} /></div>} />
        <Khi den={mo}><Chu at={t8 + 6} x={1290} y={600} w={1000} size={64} c="#fff">Gương hậu: nét, <span style={{ color: "#FCA5A5" }}>đường đã qua</span></Chu></Khi>
        <Khi tu={mo + 10}><Chu at={mo + 10} x={1290} y={690} w={1000} size={72} c="#fff">Kính trước: mờ, <span style={{ color: "#86EFAC" }}>thấy khúc cua</span></Chu></Khi>
      </Phase>
    </>
  );
};

/* ---------- 03. Bốn chục đồng hồ, rồi ba trạm chắn ---------- */
const DongHo: React.FC<{ size: number; k: number; c?: string; xam?: number }> = ({ size, k, c = C.acc, xam = 0 }) => <svg width={size} height={size} viewBox="0 0 120 120" style={{ display: "block", overflow: "visible" }}><circle cx={60} cy={60} r={56} fill="#fff" stroke="#57504A" strokeWidth={8} /><path d="M24 84 A42 42 0 1 1 96 84" stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.75 * (1 - xam) + 0.15} /><path d="M60 64 V26" stroke="#292524" strokeWidth={8} strokeLinecap="round" transform={`rotate(${k} 60 64)`} /><circle cx={60} cy={64} r={9} fill="#292524" /></svg>;
const kim = (f: number, i: number) => Math.sin(f / (9 + (i % 5) * 2) + i * 1.7) * 60 + Math.sin(f / 5 + i) * 14;
const TRAM = [460, 990, 1520];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t9 = s(b, 9), t11 = s(b, 11), mo = [s(b, 4, 1.1), s(b, 6, 2.4), s(b, 8, 2.8)], chan = muot(f, t1 + 4, t1 + 40, 0, 1);
  const x = muot(f, t2 + 4, t2 + 50, -420, 88) + muot(f, mo[0] + 10, mo[0] + 50, 0, 530) + muot(f, mo[1] + 10, mo[1] + 50, 0, 530) + muot(f, mo[2] + 10, mo[2] + 52, 0, 320);
  const vong = ((f - t9) % 150) / 150;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <div style={{ position: "absolute", left: 100, top: 112, width: 1720, height: 520, background: "#D6CFC7", borderRadius: 34 }} />
        {Array.from({ length: 40 }, (_, i) => { const at = w(b, 0, "cám") + i * 3.6; return f < at ? null : <div key={i} style={{ position: "absolute", left: 126 + (i % 10) * 168, top: 130 + Math.floor(i / 10) * 122, transform: `scale(${swing(f, at, 12, 170)})`, opacity: ti(f, at, 5) * (1 - 0.55 * chan) }}><DongHo size={116} k={kim(f, i)} c={[C.acc, SKY, EMERALD, AMBER, ROSE][(i * 3) % 5]} xam={chan} /></div>; })}
        <Dat y={DAT0} />
        <Ng at={2} x={775} y={DAT0 - 330} size={330} shirt={SKY} look="glasses" moc={[[w(b, 0, "bốn"), "worried"], [t1 + 10, "blank"]]} />
        <Khi den={t1 + 2}><Chu at={w(b, 0, "bốn")} x={440} y={672} w={640} size={100}>40 ô</Chu><Chu at={w(b, 0, "làm")} x={1470} y={660} w={680} size={62}>“làm việc<br />theo dữ liệu”?</Chu></Khi>
        <Chu at={t1 + 4} x={440} y={672} w={640} size={76} c={C.bad}>40 cái kim</Chu><Chu at={w(b, 1, "không")} x={1470} y={672} w={680} size={76} c={C.bad}>không ai nhìn</Chu>
      </Phase>
      <Phase from={t2} to={t9 - 2}>
        <Dat y={DAT0} h={12} c="#78716C" />
        {([["1", <>Đổi trước<br />doanh thu</>, 3], ["2", <>Có việc để<br />làm ngay</>, 5], ["3", "Đo đều đặn", 7]] as const).map(([n, t, c], i) => { const X = TRAM[i], k = muot(f, mo[i], mo[i] + 16, 0, 1), at = s(b, c); return <React.Fragment key={n}>
          <Pop at={t2 + 6 + i * 5} kieu="moc" style={{ left: X - 252, top: 112 }}><div style={{ position: "relative", width: 504, height: DAT0 - 112 }}><div style={{ position: "absolute", left: 236, top: 380, width: 60, bottom: 0, overflow: "hidden" }}><div style={{ width: 60, height: 344, transform: `translateY(${-330 * k}px)`, background: "repeating-linear-gradient(180deg,#EF4444 0 44px,#fff 44px 88px)", borderRadius: 8, boxShadow: "inset -14px 0 0 rgba(28,16,8,.14)" }} /></div><div style={{ position: "absolute", left: 216, top: 360, width: 100, height: 30, borderRadius: 8, background: "#57504A" }} /><div style={{ position: "absolute", left: 296, top: 360, width: 20, bottom: 0, background: "#78716C" }} />
            <div style={{ position: "absolute", left: 0, top: 0, width: 504, height: 366, boxSizing: "border-box", background: "#fff", border: `8px solid ${pha(f, mo[i], "#A8A29E", EMERALD)}`, borderRadius: 32 }}><div style={{ position: "absolute", left: 18, top: 16, width: 82, height: 82, borderRadius: 41, background: pha(f, mo[i], "#78716C", EMERALD), color: "#fff", display: "grid", placeItems: "center", font: `800 54px/1 ${DISPLAY}` }}>{n}</div></div></div></Pop>
          <Chu at={s(b, c + 1)} x={X + 50} y={i === 2 ? 144 : 128} w={370} size={44}>{t}</Chu>
          <div style={{ position: "absolute", left: X - 252, top: 246, opacity: ti(f, at, 12) }}><svg width={504} height={240} viewBox="0 0 504 240">
            {i === 0 && (() => { const d1 = muot(f, at + 14, at + 56, 0, 1), d2 = muot(f, at + 40, at + 82, 0, 1); return <><path d="M40 70 H150 Q230 70 280 160 T460 206" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d1} stroke={EMERALD} strokeWidth={14} fill="none" strokeLinecap="round" opacity={d1 > 0 ? 1 : 0} /><path d="M40 40 H280 Q360 40 400 110 T466 164" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d2} stroke={C.bad} strokeWidth={14} fill="none" strokeLinecap="round" opacity={d2 > 0 ? 0.9 : 0} /><text x={40} y={130} fontFamily="Inter" fontWeight={800} fontSize={38} fill="#047857" opacity={d1}>chỉ số</text><text x={300} y={34} fontFamily="Inter" fontWeight={800} fontSize={38} fill={C.bad} opacity={d2}>doanh thu</text></>; })()}
            {i === 2 && Array.from({ length: 14 }, (_, d) => { const k2 = muot(f, at + 14 + d * 5, at + 22 + d * 5, 0, 1); return <g key={d} transform={`translate(${52 + (d % 7) * 60} ${54 + Math.floor(d / 7) * 76})`}><rect width={50} height={58} rx={10} fill="#E7E5E4" /><rect width={50} height={58} rx={10} fill={EMERALD} opacity={k2} /><path d="M13 30 L22 40 L38 19" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k2} /></g>; })}</svg>
            {i === 1 && <><div style={{ position: "absolute", left: 60, top: 18 }}><Num size={180} goc={muot(f, at + 30, at + 80, -110, 80)} c={EMERALD} /></div><div style={{ position: "absolute", left: 270, top: 0, transform: `rotate(${muot(f, at + 30, at + 80, -16, 14)}deg)`, transformOrigin: "20% 80%" }}><Icon name="wrench" size={200} /></div></>}</div>
        </React.Fragment>; })}
        <div style={{ position: "absolute", left: 0, top: DAT0 - 179, transform: `translateX(${x}px)`, zIndex: 3 }}><Car w={340} lan={x} color={C.acc} /></div>
      </Phase>
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Moc at={t9} style={{ left: 110, top: DAT0 - 432 }}><Quan size={540} c="#8A5A34" /><div style={{ position: "absolute", left: 44, width: 452, top: 48, textAlign: "center", font: `800 46px/58px ${DISPLAY}`, color: "#fff" }}>Cà phê</div></Moc>
        {/* khách đi ra rồi quay lại */}
        {[0, 1, 2].map((i) => { const u = (((vong + i / 3) % 1) + 1) % 1, ra = u < 0.5, k = ra ? u * 2 : 2 - u * 2, xx = 470 + 330 * Math.sin((k * Math.PI) / 2); return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${xx}px, ${DAT0 - 196 + Math.abs(Math.sin((f + i * 9) / 4)) * -8}px)`, opacity: ti(f, t9 + 10 + i * 8) * Math.min(1, u * 12, (1 - u) * 12) }}><Person size={196} shirt={[SKY, ROSE, EMERALD][i]} look={(["bob", "curly", "long"] as const)[i]} mood={ra ? "neutral" : "happy"} /></div>; })}
        <Ten at={t9 + 16} d="M860 560 Q760 440 560 470" c={EMERALD} net={13} />
        <Pop at={w(b, 9, "mười")} kieu="treo" style={{ left: 200, top: 112 }}><div style={{ background: AMBER, borderRadius: 22, padding: "14px 36px", font: `800 72px/1.1 ${DISPLAY}`, letterSpacing: "-.03em" }}>14 ngày</div></Pop>
        {/* bảng đồng hồ: chỉ giữ một, nhiều nhất là hai */}
        <Pop at={t9 + 4} style={{ left: 960, top: 112 }}><div style={{ width: 860, height: DAT0 - 122, background: "#D6CFC7", borderRadius: 34 }} /></Pop>
        {Array.from({ length: 24 }, (_, i) => { const at = t9 + 8 + i * 1.5, roi = t11 + (i * 7) % 24, k = Math.max(0, f - roi), rx = 985 + (i % 6) * 138, ry = 134 + Math.floor(i / 6) * 176; return <div key={i} style={{ position: "absolute", left: rx, top: ry, opacity: ti(f, at) * (1 - 0.84 * muot(f, w(b, 9, "số"), w(b, 9, "số") + 16, 0, 1)) * muot(f, roi + 8, roi + 26, 1, 0), transform: `translateY(${(k * k) / 2.2}px) rotate(${k * (i % 2 ? 3 : -3)}deg)` }}><DongHo size={120} k={kim(f, i)} c="#A8A29E" xam={1} /></div>; })}
        <Pop at={w(b, 9, "số")} style={{ left: 1000, top: 180, zIndex: 3 }}><DongHo size={400} k={-30 + Math.sin(f / 20) * 10} c={EMERALD} /></Pop>
        <Chu at={w(b, 9, "quay")} x={1200} y={610} w={430} size={58} c="#1C1917">khách<br />quay lại</Chu>
        <Pop at={w(b, 10, "hai")} style={{ left: 1470, top: 260, zIndex: 3 }}><DongHo size={300} k={20 + Math.sin(f / 16) * 14} c={SKY} /></Pop>
        <Chu at={w(b, 10, "nhiều")} x={1620} y={610} w={400} size={58} c="#1C1917">nhiều nhất<br />là hai</Chu>
        <Khi tu={t11}><Chu at={t11 + 4} x={1390} y={766} w={840} size={46} c="#57504A">còn lại: tiếng ồn</Chu></Khi>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Cắm con số vào hành động ---------- */
const TUAN = [34, 31, 29, 28];
/** điện thoại bàn; nhac = ống nghe nhấc lên 0..1 */
const DT: React.FC<{ size: number; nhac?: number; rung?: number }> = ({ size, nhac = 0, rung = 0 }) => <svg width={size} height={size * 0.8} viewBox="0 0 300 240" style={{ display: "block", overflow: "visible" }}><path d="M58 96 H242 L282 214 Q286 234 264 234 H36 Q14 234 18 214Z" fill="#DC2626" /><path d="M200 96 H242 L282 214 Q286 234 264 234 H214Z" fill="#1C1008" opacity={0.16} /><path d="M78 74 h34 v26 h-34Z M188 74 h34 v26 h-34Z" fill="#991B1B" /><circle cx={150} cy={164} r={52} fill="#FEF2F2" />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={150 + Math.cos(i * 0.62 - 2) * 34} cy={164 + Math.sin(i * 0.62 - 2) * 34} r={8} fill="#B91C1C" />)}<circle cx={150} cy={164} r={15} fill="#B91C1C" /><g transform={`translate(${rung * 5} ${-Math.abs(rung) * 9 - 130 * nhac}) rotate(${rung * 5 - 24 * nhac} 150 60)`}><path d="M30 78 Q20 24 74 22 H226 Q280 24 270 78 Q268 92 250 92 H216 Q202 92 200 74 Q198 60 182 60 H118 Q102 60 100 74 Q98 92 84 92 H50 Q32 92 30 78Z" fill="#B91C1C" /><path d="M52 44 Q60 32 80 32 H220" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.4} fill="none" /></g></svg>;
const KHACH = Array.from({ length: 20 }, (_, i) => ({ c: [SKY, ROSE, EMERALD, AMBER, SLATE, "#8B5CF6"][(i * 5) % 6], l: (["short", "bob", "long", "glasses", "bun", "curly"] as const)[(i * 7 + (i >> 2)) % 6] }));
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t4 = s(b, 4), t6 = s(b, 6), cam = muot(f, t1, t1 + 20, 0, 1), sang = muot(f, t1 + 19, t1 + 30, 0, 1);
  const PX = 13.6, day = 790, thi = w(b, 3, "thì"), rg = f >= thi && f < thi + 60 ? Math.sin((f - thi) * 1.15) * Math.min(1, (f - thi) / 6, (thi + 60 - f) / 10) : 0;
  const px = 900 + 330 * cam, py = 690 - 130 * cam - Math.sin(cam * Math.PI) * 90, nhac = muot(f, t6 + 16, t6 + 34, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", font: `800 80px/1.15 ${DISPLAY}`, letterSpacing: "-.03em" }}><Swap at={2} base={<>Báo trước cỡ nào cũng cần…</>} steps={[[w(b, 1, "buộc"), <>Buộc nó <Acc>vào việc</Acc></>], [w(b, 0, "đẹp") - 14, <>Không gắn việc: <Acc c={C.bad}>chỉ đẹp mã</Acc></>]]} /></div>
        <Pop at={2} kieu="moc" style={{ left: 130, top: 250 }}><div style={{ width: 700, height: 586, position: "relative" }}><div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 450, borderRadius: 40, background: "#fff", border: "10px solid #57504A", boxSizing: "border-box" }} /><div style={{ position: "absolute", left: 70, top: 34 }}><Gauge w={560} swing={24} /></div><div style={{ position: "absolute", left: 0, right: 0, top: 366, textAlign: "center", font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em" }}>tỷ lệ khách quay lại</div><div style={{ position: "absolute", left: 300, top: 450, width: 100, height: 100, background: "#78716C" }} /><div style={{ position: "absolute", left: 180, top: 546, width: 340, height: 40, borderRadius: 14, background: "#57504A" }} /></div></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, 10) }}><path d={`M830 480 C940 480 ${860 - 40 * cam} ${860 - 140 * cam} ${px} ${py}`} stroke="#292524" strokeWidth={16} fill="none" strokeLinecap="round" /><g transform={`translate(${px} ${py})`}><path d="M0 -30 H54 Q74 -30 74 0 Q74 30 54 30 H0Z" fill="#292524" /><path d="M74 -16 h36 M74 16 h36" stroke="#94A3B8" strokeWidth={11} strokeLinecap="round" /></g></svg>
        <Moc at={8} style={{ left: 1300, top: 300 }}><div style={{ position: "relative", width: 520, height: 536 }}><div style={{ position: "absolute", inset: 0, background: "#E7E5E4", borderRadius: 40, border: `10px solid ${pha(f, t1 + 19, "#A8A29E", EMERALD)}`, boxSizing: "border-box" }} /><div style={{ position: "absolute", left: 6, top: 214, width: 62, height: 92, borderRadius: 16, background: "#78716C" }} /><div style={{ position: "absolute", left: 190, top: 40 }}><Den size={210} on={sang} /></div><div style={{ position: "absolute", left: 70, right: 10, top: 300, textAlign: "center", font: `800 92px/1.05 ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink }}>việc<br />phải làm</div></div></Moc>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Pop at={w(b, 2, "nếu")} style={{ left: 120, top: 112, font: `800 110px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc }}>NẾU</Pop><Pop at={w(b, 2, "thì")} style={{ left: 1060, top: 112, font: `800 110px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.ok }}>THÌ</Pop>
        <Chu trai at={w(b, 3, "tụt")} x={350} y={114} w={640} size={48}>dưới <span style={{ color: C.bad }}>30%</span><br />hai tuần liền</Chu><Chu trai at={w(b, 3, "gọi")} x={1260} y={114} w={600} size={48}>gọi lại <span style={{ color: C.ok }}>20 khách cũ</span><br />vừa im lặng</Chu>
        <Dat y={day} x={110} w={860} />
        {TUAN.map((v, i) => { const at = t2 + 10 + i * 12, xau = v < 30, X = 140 + i * 205, k = swing(f, at, 12, 90); return <React.Fragment key={i}><div style={{ position: "absolute", left: X, top: day - v * PX, width: 176, height: v * PX, borderRadius: "14px 14px 0 0", background: xau ? pha(f, w(b, 3, "hai") + (i - 2) * 10, "#8FD3F5", C.bad) : "#8FD3F5", transform: `scaleY(${k})`, transformOrigin: "50% 100%", opacity: ti(f, at) }} /><Chu at={at + 8} x={X + 88} y={day - v * PX + 60} w={180} size={62} c="#fff">{v}%</Chu><Chu at={at} x={X + 88} y={day + 8} w={200} size={38} c={C.ink2} dam={700}>tuần {i + 1}</Chu></React.Fragment>; })}
        <Pop at={w(b, 3, "ba")} kieu="quet" style={{ left: 104, top: day - 30 * PX - 6, width: 880, zIndex: 3 }}><div style={{ height: 11, borderRadius: 6, background: "#292524" }} /></Pop><Pop at={w(b, 3, "ba") + 8} style={{ left: 846, top: day - 30 * PX - 70, zIndex: 4, font: `800 50px/1 ${DISPLAY}`, letterSpacing: "-.03em" }}>30%</Pop>
        <Ten at={w(b, 3, "liền")} d="M990 560 Q1070 470 1150 560" c={C.bad} net={14} />
        <div style={{ position: "absolute", left: 1180, top: day - 312, opacity: ti(f, w(b, 2, "thì") + 8, 12) }}><DT size={390} rung={rg} nhac={muot(f, w(b, 3, "gọi") + 16, w(b, 3, "gọi") + 32, 0, 0.42)} /></div>
        <Dat y={day} x={1060} w={760} />
        <svg width={760} height={180} style={{ position: "absolute", left: 1070, top: 250, overflow: "visible" }}>{KHACH.map((q, i) => { const at = w(b, 3, "gọi") + 24 + i * 3, k = swing(f, at, 11, 170); return f < at ? null : <g key={i} transform={`translate(${36 + (i % 10) * 75} ${84 + Math.floor(i / 10) * 86}) scale(${1.45 * k})`} fill={q.c}><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></g>; })}</svg>
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t4}>
        <Dat y={DAT0} />
        <Ng at={t4} x={120} y={DAT0 - 480} size={480} shirt={AMBER} look="short" beard mood="blank" moc={[[t6 + 6, "worried"]]} />
        <Pop at={t4 + 6} kieu="roi" style={{ left: 560, top: DAT0 - 250 }}><DT size={310} nhac={nhac} rung={0} /></Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", font: `800 78px/1.15 ${DISPLAY}`, letterSpacing: "-.03em" }}><Swap at={t4} base={<>Khi nào người ta <Acc>nhấc máy</Acc>?</>} steps={[[t6, <>Khách đang rơi, <Acc c={C.bad}>tuần thứ ba</Acc></>], [s(b, 5), <>Bảng số khô: <Acc c={C.ink3}>chẳng ai nhấc</Acc></>]]} /></div>
        <Khi den={t6 + 6}><Pop at={s(b, 4, 0.8)} style={{ left: 980, top: 240 }}><div style={{ transform: "rotate(1.5deg)" }}><Giay w={800} h={560}><svg width={640} height={470}>{Array.from({ length: 7 }, (_, r) => <g key={r}><rect y={r * 68} width={640} height={r ? 3 : 56} fill="#E7E5E4" />{r > 0 && ["W0", "", "", ""].map((_, q) => <rect key={q} x={14 + q * 162} y={r * 68 + 22} width={[70, 110, 90, 104][(q + r) % 4]} height={20} rx={10} fill="#D6D3D1" />)}</g>)}</svg></Giay></div></Pop></Khi>
        <Khi tu={t6 + 4}>{KHACH.map((q, i) => { const roi = w(b, 6, "hai") + 6 + i * 2.6, k = muot(f, roi, roi + 24, 0, 1); return <div key={i} style={{ position: "absolute", left: 940 + (i % 5) * 176, top: 226 + Math.floor(i / 5) * 154, width: 150, height: 150, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, bottom: 0, width: 150, height: 130, borderRadius: 18, background: "#EFEDEA" }} /><div style={{ transform: `translateY(${10 + 62 * k}px)`, filter: `grayscale(${k})`, opacity: 1 - 0.62 * k }}><Person size={150} shirt={q.c} look={q.l} mood="neutral" /></div></div>; })}</Khi>
        <Dau at={w(b, 6, "vừa")} x={950} y={440} size={96} goc={-6}>20 người vừa mất</Dau>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: ngưỡng cảnh báo + báo cáo hẹn lịch (lời mới, chưa thu voice) ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const vals = [36, 35, 34, 33, 31, 29, 28];
  const W = 640, H = 260;
  const x = (i: number) => (i / (vals.length - 1)) * W;
  const y = (v: number) => H - ((v - 20) / 20) * H;
  const n = lerp(f, s(b, 1), s(b, 1) + 40, 2, vals.length);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Quy tắc nếu… thì… tự chạy</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 160, top: 170, width: 820 }}>
          <AppWindow title="Cảnh báo · Threshold Alert" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ font: `700 30px ${FONT}` }}>Tỷ lệ khách quay lại (14 ngày)</div>
              <svg width={W} height={H + 20} style={{ marginTop: 16, overflow: "visible" }}>
                <line x1={0} y1={y(30)} x2={W} y2={y(30)} stroke={C.bad} strokeWidth={3} strokeDasharray="10 8" />
                <text x={0} y={y(30) + 30} textAnchor="start" style={{ font: `700 22px ${FONT}`, fill: C.bad }}>ngưỡng 30%</text>
                <polyline points={vals.slice(0, Math.ceil(n)).map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={EMERALD} strokeWidth={6} />
              </svg>
              <div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1080, top: 230, width: 640 }}>
          <Card style={{ padding: 28 }}>
            <div style={{ font: `600 22px ${FONT}`, color: C.ink3 }}>🔔 Tin nhắn cảnh báo</div>
            <div style={{ font: `600 30px/1.4 ${FONT}`, marginTop: 10 }}>Tỷ lệ khách quay lại 28% · dưới ngưỡng 30%</div>
          </Card>
        </Pop>
        <Pop at={w(b, 2, "zalo")} style={{ left: 1080, top: 450, display: "flex", gap: 14 }}>
          {[["Zalo", SKY], ["Telegram", SKY], ["Teams", C.acc]].map(([t, c]) => <Tag key={t} color="#fff" bg={c} size={28}>{t}</Tag>)}
        </Pop>
        <Pop at={w(b, 2, "người")} style={{ left: 1080, top: 530, font: `600 30px ${FONT}` }}>→ về đúng người cần làm</Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 510, top: 220, width: 900 }}>
          <AppWindow title="Báo cáo định kỳ" style={{ position: "relative" }}>
            <div style={{ padding: 30, display: "flex", flexDirection: "column", gap: 16 }}>
              {[["Lịch gửi", "Thứ Hai · 8:00"], ["Dashboard", "Chỉ số báo trước · tuần"], ["Người nhận", "Quản lý cửa hàng"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", font: `500 30px ${FONT}`, borderBottom: `1px solid ${C.line}`, paddingBottom: 12 }}><span style={{ color: C.ink3 }}>{k}</span><b>{v}</b></div>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "khúc")} style={{ left: 0, right: 0, top: 620, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>Không ai phải nhớ mở dashboard mới biết khúc cua đang tới</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Phía trước hay phía sau + outro ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), di = f * 9, den = muot(f, w(b, 1, "phía"), w(b, 1, "phía") + 14, 0, 1), vet = muot(f, w(b, 1, "chỉ"), w(b, 1, "chỉ") + 14, 0, 1);
  const roi = muot(f, t2 + 10, t2 + 34, 0, 1), lai = muot(f, t3, t3 + 22, 0, 1), rx = -330 * roi * (1 - lai), goc = roi * (1 - lai) * -60 + Math.sin((f - t3) / 12) * 34 * muot(f, t3 + 22, t3 + 40, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Doi top={470} di={di} />
        {Array.from({ length: 7 }, (_, i) => { const x = ((((i * 330 - di) % 2310) + 2310) % 2310) - 300; return <div key={i} style={{ position: "absolute", left: 0, top: 700 - [330, 400, 180][i % 3], transform: `translateX(${x}px)` }}><Cay h={[330, 400, 180][i % 3]} loai={i % 3} /></div>; })}
        <div style={{ position: "absolute", left: -60, top: 696, width: 2040, height: 150, background: "#6B7280" }} /><div style={{ position: "absolute", left: -60, top: 696, width: 2040, height: 10, background: "#D1D5DB" }} />
        {Array.from({ length: 14 }, (_, i) => { const x = ((((i * 170 - di) % 2380) + 2380) % 2380) - 230; return <div key={i} style={{ position: "absolute", left: 0, top: 796, width: 100, height: 12, borderRadius: 6, background: "#F8FAFC", transform: `translateX(${x}px)` }} />; })}
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><defs><linearGradient id="phaTruoc" x1="0" x2="1"><stop offset="0" stopColor="#FDE047" stopOpacity={0.95} /><stop offset="1" stopColor="#FDE047" stopOpacity={0.1} /></linearGradient></defs><path d="M1200 660 L1900 480 V800 L1200 690Z" fill="url(#phaTruoc)" opacity={den} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={690 - i * 100 - ((di / 6) % 100)} cy={738 - i * 8} r={34 + i * 11} fill="#D6D3D1" opacity={vet * (0.85 - i * 0.12)} />)}</svg>
        <div style={{ position: "absolute", left: 700, top: 786 - 274, transform: `translateY(${Math.sin(di / 60) * 2}px)` }}><Car w={520} lan={di} color={C.acc} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 116, textAlign: "center", font: `800 84px/1.15 ${DISPLAY}`, letterSpacing: "-.03em" }}><Swap at={2} base={<>Trước khi mở <Acc>báo cáo quý</Acc>…</>} steps={[[t1, <>Con số này cho mình thấy gì?</>]]} /></div>
        <Pop at={w(b, 1, "phía")} style={{ left: 1280, top: 300 }}><span style={{ display: "inline-block", background: C.ok, color: "#fff", borderRadius: 22, padding: "14px 34px", font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>phía trước?</span></Pop>
        <Pop at={w(b, 1, "chỉ")} style={{ left: 150, top: 300 }}><span style={{ display: "inline-block", background: "#57534E", color: "#fff", borderRadius: 22, padding: "14px 34px", font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>đoạn vừa qua?</span></Pop>
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        <Dat y={DAT0} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2) }}><path d={`M560 ${DAT0} V580 Q560 540 600 540 H640`} stroke="#78716C" strokeWidth={56} fill="none" /><rect x={400} y={DAT0 - 44} width={320} height={44} rx={14} fill="#57504A" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2), transform: `translate(${330 + rx * 0.45}px, ${250 + Math.pow(roi * (1 - lai), 2) * 120}px)` }}><VoLang size={460} goc={goc} /></div>
        <Khi den={t3 + 4}><Chu at={w(b, 2, "những")} x={1270} y={250} w={1000} size={96}>Con số<br /><span style={{ color: C.bad }}>không lái được</span></Chu><Chu at={w(b, 2, "không")} x={1270} y={520} w={1000} size={70} c={C.ink2}>thì đừng dùng<br />để quản lý</Chu></Khi>
        <Khi tu={t3 + 10}><Chu at={t3 + 10} x={1300} y={200} w={1000} size={64} c={C.ink2}>Mỗi chỉ số phải trả lời:</Chu><Chu at={s(b, 4)} x={1300} y={330} w={1040} size={124} c={C.acc}>hôm nay<br />tôi làm gì<br />khác đi?</Chu></Khi>
      </Phase>
      <Phase from={t5}><OutroCard at={t5} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Tình huống minh hoạ" },
  "02": { S: B02, tag: "Báo trước · đã rồi" },
  "03": { S: B03, tag: "Ba cửa" },
  "04": { S: B04, tag: "Nếu… thì…" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_LEADLAG = LV.total;
export const LongLeadLag = LV.Video;
