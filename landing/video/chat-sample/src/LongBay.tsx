import React from "react";
import { nhac } from "./illus";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing, nay,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Cay } from "./hinh";
import { Bong, Dam, Dat, Dau, Dem, Lup, Quan, Roi, Ten } from "./vat";
import { Khi, ti } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng, GiayMau, Dong, Tui } from "./canh";
import TJ from "../../videos/sai-lam-khi-phan-tich-du-lieu/timings.json";
import BJ from "../../videos/sai-lam-khi-phan-tich-du-lieu/beats.json";

/* BẢN DÀI "Năm cái bẫy đọc số" (slug sai-lam-khi-phan-tich-du-lieu). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ đã kiểm: 83,1tr/100 đơn = 831k; Simpson 50%→92% tỷ trọng Shopee.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "sai-lam-khi-phan-tich-du-lieu");
([["Chín mươi bảy", "97"], ["chín mươi hai phần trăm", "92%"], ["hai mươi mốt phần trăm", "21%"], ["hai mươi bốn", "24%"], ["hai mươi hai", "22%"], ["mười tám triệu", "18 triệu"], ["mười tám", "18%"], ["mười hai", "12%"], ["mười", "10%"], ["ba trăm nghìn", "300 nghìn"], ["Ba trăm nghìn", "300 nghìn"], ["tám trăm ba mươi nghìn", "830 nghìn"], ["Năm triệu", "5 triệu"], ["Bốn mươi", "40"], ["Bốn nghìn", "4.000"], ["Một trăm", "100"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/* ---------- đồ dùng riêng của bài ---------- */
const TOI = "#1C1008";
/** bẫy kẹp nhìn ngang: k 0 mở → 1 sập; so = biển số trước đế */
const Bay: React.FC<{ size?: number; k?: number; so?: React.ReactNode }> = ({ size = 300, k = 0, so }) => {
  const P = (t: number) => { const u = 1 - t, q = (a: number, b: number, c: number, d: number) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; return [q(150, 74, 62, 138), q(158, 158, 66, 22)]; };
  const Ham = <g><path d="M150 158 C74 158 62 66 138 22" fill="none" stroke="#57504A" strokeWidth={17} strokeLinecap="round" /><path d="M146 152 C82 150 68 68 134 28" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.28} />{[0.34, 0.5, 0.66, 0.82, 0.97].map((t) => { const [x, y] = P(t), [x2, y2] = P(t + 0.03), L = Math.hypot(x2 - x, y2 - y), tx = (x2 - x) / L, ty = (y2 - y) / L; return <path key={t} d={`M${x - tx * 11} ${y - ty * 11} L${x + tx * 11} ${y + ty * 11} L${x - ty * 27} ${y + tx * 27}Z`} fill="#8A817A" />; })}</g>;
  const g = 44 * (1 - k);
  return <div style={{ position: "relative", width: size, height: size * 0.62 }}><svg width={size} height={size * 0.62} viewBox="0 0 300 186" style={{ display: "block", overflow: "visible" }}>
    <ellipse cx={150} cy={184} rx={140} ry={6} fill={TOI} opacity={0.14} />
    <g transform={`rotate(${-g} 150 158)`}>{Ham}</g><g transform={`translate(300 0) scale(-1 1) rotate(${-g} 150 158)`}>{Ham}</g>
    <path d="M22 158 H278 L288 184 H12Z" fill="#6B625B" /><path d="M22 158 H278 L281 166 H19Z" fill="#fff" opacity={0.3} /><path d="M200 158 H278 L288 184 H216Z" fill={TOI} opacity={0.18} />
    {so !== undefined && <><rect x={112} y={136} width={76} height={50} rx={13} fill={C.bad} /><path d="M112 168 H188 V173 a13 13 0 0 1 -13 13 H125 a13 13 0 0 1 -13 -13Z" fill={TOI} opacity={0.18} /><text x={150} y={175} textAnchor="middle" style={{ font: `800 38px ${DISPLAY}` }} fill="#fff">{so}</text></>}
  </svg></div>;
};
/** độ sập: mở → sập nhanh, dội nhẹ */
const sap = (f: number, at: number) => muot(f, at - 5, at + 3, 0, 1) - 0.1 * Math.sin(Math.min(1, Math.max(0, (f - at - 3) / 9)) * Math.PI);
/** túi hàng */
const TuiHang: React.FC<{ c: string; size?: number }> = ({ c, size: z = 40 }) => <svg width={z} height={z} viewBox="0 0 40 40" style={{ display: "block", overflow: "visible" }}><path d="M13 16 V11 A7 7 0 0 1 27 11 V16" fill="none" stroke={c} strokeWidth={3} /><path d="M13 16 V11 A7 7 0 0 1 27 11 V16" fill="none" stroke={TOI} strokeWidth={3} opacity={0.25} /><path d="M6 13 H34 L36.4 35.4 Q36.6 38 34 38 H6 Q3.4 38 3.6 35.4Z" fill={c} /><path d="M27 13 H34 L36.4 35.4 Q36.6 38 34 38 H27 Q31 26 27 13Z M6 13 H34 L34.4 17 H5.6Z" fill={TOI} opacity={0.14} /><path d="M9 20 L8 33" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.6} /></svg>;
/** chồng xu / xấp tiền giấy: cao đúng h, vân đếm từ đáy lên */
const ChongXu: React.FC<{ w: number; h: number }> = ({ w: W, h: H }) => { const e = W * 0.15; return <svg width={W} height={600} viewBox={`0 0 ${W} 600`} style={{ position: "absolute", left: 0, bottom: 0, overflow: "visible" }}><path d={`M0 ${600 - H} V${600 - e} Q0 600 ${W / 2} 600 Q${W} 600 ${W} ${600 - e} V${600 - H}Z`} fill="#F59E0B" />{Array.from({ length: Math.max(0, Math.floor((H - e) / 26)) }, (_, i) => <path key={i} d={`M0 ${600 - e - i * 26} Q0 ${600 - i * 26} ${W / 2} ${600 - i * 26} Q${W} ${600 - i * 26} ${W} ${600 - e - i * 26}`} fill="none" stroke="#B45309" strokeWidth={3} opacity={0.55} />)}<path d={`M${W * 0.72} ${600 - H} V${600 - e * 0.4} Q${W} ${600 - e * 0.6} ${W} ${600 - e} V${600 - H}Z`} fill={TOI} opacity={0.13} /><ellipse cx={W / 2} cy={600 - H} rx={W / 2} ry={e} fill="#FBBF24" /><ellipse cx={W / 2} cy={600 - H} rx={W * 0.36} ry={e * 0.66} fill="none" stroke="#D97706" strokeWidth={3} /></svg>; };
const XapTien: React.FC<{ w: number; h: number }> = ({ w: W, h: H }) => <svg width={W} height={600} viewBox={`0 0 ${W} 600`} style={{ position: "absolute", left: 0, bottom: 0, overflow: "visible" }}><path d={`M12 ${600 - H - 20} H${W - 12} L${W} ${600 - H} H0Z`} fill="#6EE7B7" /><rect x={0} y={600 - H} width={W} height={H} fill="#10B981" />{Array.from({ length: Math.floor(H / 14) }, (_, i) => <path key={i} d={`M0 ${590 - i * 14} H${W}`} stroke="#fff" strokeWidth={2.5} opacity={0.28} />)}<path d={`M${W * 0.36} ${600 - H - 20} H${W * 0.64} L${W * 0.66} ${600 - H} V600 H${W * 0.34} V${600 - H}Z`} fill="#FDE68A" /><rect x={W * 0.78} y={600 - H} width={W * 0.22} height={H} fill={TOI} opacity={0.13} /></svg>;
/** hoa mai */
const Mai: React.FC<{ size?: number; goc?: number }> = ({ size = 60, goc = 0 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible", transform: `rotate(${goc}deg)` }}>{[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a} 50 50)`}><ellipse cx={50} cy={24} rx={18} ry={24} fill="#FACC15" /><path d="M50 40 V16" stroke="#D97706" strokeWidth={3} opacity={0.4} /></g>)}<circle cx={50} cy={50} r={11} fill="#EA580C" /></svg>;
/** ông Tết: áo dài đỏ, khăn đóng; hai tay cầm hai dây, vai phải/trái nhấc theo ta, tb */
const OngTet: React.FC<{ size?: number; ta?: number; tb?: number }> = ({ size = 420, ta = 0, tb = 0 }) => <div style={{ position: "relative", width: size, height: size }}>
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{([[-1, ta], [1, tb]] as const).map(([g, t]) => <g key={g} transform={g > 0 ? "translate(100 0) scale(-1 1)" : undefined}><path d={`M20 84 Q2 80 ${-6} ${62 - 14 * t}`} fill="none" stroke="#B91C1C" strokeWidth={13} strokeLinecap="round" /><path d={`M${-6} ${62 - 14 * t} L${-8} ${56 - 15 * t}`} stroke="#FACC15" strokeWidth={13} /><circle cx={-9} cy={49 - 15 * t} r={6.4} fill="#F2C6A4" /></g>)}</svg>
  <Person size={size} shirt="#DC2626" look="short" mood="happy" style={{ position: "absolute", left: 0, top: 0 }} />
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M31.5 27 Q29 9 50 8 Q71 9 68.5 27 Q50 16 31.5 27Z" fill="#991B1B" /><path d="M31 24 Q50 11 69 24 M32 18.5 Q50 6.5 68 18.5" fill="none" stroke="#FACC15" strokeWidth={2} /><rect x={27} y={76} width={46} height={21} rx={6} fill="#FACC15" /><text x={50} y={92.6} textAnchor="middle" style={{ font: `800 18px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#991B1B">Tết</text></svg>
</div>;
/** cánh diều, tâm ở (0,0) */
const Dieu: React.FC<{ c: string; ten: string; lac: number; children?: React.ReactNode }> = ({ c, ten, lac, children }) => <div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${lac}deg)` }}><svg width={420} height={300} viewBox="0 0 420 300" style={{ position: "absolute", left: -210, top: -130, overflow: "visible" }}><path d="M150 214 Q120 270 160 320 Q190 356 156 396" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" /><path d="M270 214 Q300 270 260 320 Q230 356 264 396" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" /><path d="M210 0 Q250 54 420 72 Q330 150 262 232 Q210 262 158 232 Q90 150 0 72 Q170 54 210 0Z" fill={c} /><path d="M210 0 Q250 54 420 72 Q330 150 262 232 Q236 248 210 248Z" fill={TOI} opacity={0.14} /><path d="M40 78 Q160 74 204 24" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.45} /></svg><div style={{ position: "absolute", left: -200, top: -56, width: 400, textAlign: "center", ...TO(54, "#fff") }}>{ten}</div>{children}</div>;
/** cúp vàng khắc số */
const Cup: React.FC<{ so: React.ReactNode; size?: number }> = ({ so, size = 460 }) => <div style={{ position: "relative", width: size, height: size * 0.86 }}><svg width={size} height={size * 0.86} viewBox="0 0 460 396" style={{ display: "block", overflow: "visible" }}><path d="M84 62 Q-14 60 14 150 Q36 214 118 214 M376 62 Q474 60 446 150 Q424 214 342 214" fill="none" stroke="#D97706" strokeWidth={26} strokeLinecap="round" /><path d="M70 14 H390 Q396 254 262 286 V330 H198 V286 Q64 254 70 14Z" fill="#FBBF24" /><path d="M306 14 H390 Q396 254 262 286 V330 H232 V284 Q318 240 306 14Z" fill="#B45309" opacity={0.24} /><ellipse cx={230} cy={16} rx={160} ry={16} fill="#FDE68A" /><path d="M102 56 Q104 170 148 226" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.55} /><path d="M160 326 H300 L322 392 H138Z" fill="#D97706" /><path d="M160 326 H300 L305 342 H155Z" fill="#fff" opacity={0.3} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: size * 0.12, textAlign: "center" }}>{so}</div></div>;
/** mặt cười nhỏ */
const Mat: React.FC<{ vui: boolean; size?: number }> = ({ vui, size = 58 }) => <svg width={size} height={size} viewBox="0 0 60 60" style={{ display: "block" }}><circle cx={30} cy={30} r={28} fill={vui ? "#34D399" : "#CFC8C1"} /><path d="M46 8 A28 28 0 0 1 30 58 A34 34 0 0 0 46 8Z" fill={TOI} opacity={0.12} /><circle cx={21} cy={25} r={4} fill="#1C1917" /><circle cx={39} cy={25} r={4} fill="#1C1917" /><path d={vui ? "M17 35 Q30 50 43 35" : "M19 42 H41"} stroke="#1C1917" strokeWidth={4.6} fill="none" strokeLinecap="round" /></svg>;
/** vật lớn mọc lên từ chân, chậm và đằm */
const Len: React.FC<{ at: number; d?: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, d = 18, style, children }) => { const f = useCurrentFrame(), k = muot(f, at, at + d, 0, 1); return f < at ? null : <div style={{ position: "absolute", ...style, transform: `scaleY(${k + 0.025 * Math.sin(k * Math.PI)})`, transformOrigin: "50% 100%", opacity: ti(f, at, 8) }}>{children}</div>; };
const TICK = (c: string) => <svg width={62} height={50} viewBox="0 0 62 50" style={{ display: "block" }}><path d="M7 26 L24 42 L55 8" stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>;
const BA = (t: string) => <Acc c={C.bad}>{t}</Acc>;

/* ---------- 00. Báo cáo đúng, quyết định dính bẫy · nhân chứng · năm cái bẫy trước cửa shop ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t2 = s(b, 2), t4 = s(b, 4), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), sai = w(b, 2, "sai") - 2, dinh = w(b, 7, "dính") + 4;
  const u = muot(f, t2, sai, 0, 1), noi = f > s(b, 5) && f < t6 ? Math.abs(Math.sin((f - s(b, 5)) / 4)) * ti(f, s(b, 5), 8) * muot(f, t6 - 10, t6, 1, 0) : 0;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Báo cáo: <Acc c="#047857">số đúng hết</Acc></>} steps={[[s(b, 3), <>Sao kỳ vậy?</>], [t2, <>…mà quyết định vẫn {BA("sai")}</>]]} />
        <Pop at={0} kieu="moc" style={{ left: 120, top: 234 }}><svg width={640} height={602} style={{ display: "block", overflow: "visible" }}><path d="M150 500 L96 602 M490 500 L544 602" stroke="#A8703A" strokeWidth={22} strokeLinecap="round" /><rect x={0} y={0} width={640} height={520} rx={26} fill="#B7793C" /><rect x={0} y={490} width={640} height={30} rx={15} fill={TOI} opacity={0.2} /><rect x={24} y={24} width={592} height={464} rx={12} fill="#FFFEFA" /><rect x={230} y={-22} width={180} height={54} rx={16} fill="#8A817A" /><rect x={246} y={-14} width={148} height={8} rx={4} fill="#fff" opacity={0.4} /></svg></Pop>
        {(["money", "box", "phoneLive", "receipt"] as const).map((ic, i) => <Pop key={ic} at={3 + i * 3} kieu="quet" style={{ left: 166, top: 272 + i * 97, width: 560 }}><div style={{ display: "flex", alignItems: "center", gap: 26, ...TO(50) }}><Icon name={ic} size={84} /><span>{["Doanh thu", "Số đơn", "Quảng cáo", "Tỷ lệ chốt"][i]}</span></div></Pop>)}
        {[0, 1, 2, 3].map((i) => <Pop key={i} at={14 + i * 6} kieu="xoay" style={{ left: 640, top: 290 + i * 97 }}>{TICK(EMERALD)}</Pop>)}
        <Dau at={w(b, 1, "một")} x={262} y={654} size={64} c={C.ok} goc={-7}>ĐÚNG HẾT</Dau>
        <Ng at={2} x={800} size={420} shirt={SKY} look="bob" mood="happy" moc={[[sai + 3, "worried"], [s(b, 3), "blank"]]} />
        {/* tờ quyết định bay vào miệng bẫy */}
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2, 6), transform: `translate(${1080 + 336 * u}px, ${500 - 96 * u - Math.sin(u * Math.PI) * 90}px) rotate(${-16 + 20 * u}deg)` }}><div style={{ width: 270, height: 250, boxSizing: "border-box", borderRadius: 14, background: "#FFFDF5", border: "4px solid #E4D3AE", textAlign: "center", paddingTop: 26, ...TO(54) }}>Quyết<br />định</div></div>
        <Pop at={4} kieu="moc" style={{ left: 1290, top: DAT0 - 312 }}><Bay size={520} k={sap(f, sai + 2)} /></Pop>
        <Note top={862} />
      </Phase>
      {/* con số đứng lên bục nhân chứng */}
      <Phase from={t4} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Con số như <Acc>nhân chứng</Acc></>} steps={[[t6, <>Suy ra gì, là {BA("do người nghe")}</>], [s(b, 5), <>Nó kể thật <Acc c="#047857">điều nó thấy</Acc></>]]} />
        <Pop at={t4} kieu="moc" style={{ left: 190, top: 268 }}><svg width={400} height={420} viewBox="0 0 400 420" style={{ display: "block", overflow: "visible" }}><path d="M368 190 Q430 170 424 96" fill="none" stroke="#5B21B6" strokeWidth={30} strokeLinecap="round" /><circle cx={424} cy={78} r={27} fill="#A78BFA" /><path d="M412 58 V34 M426 54 V28 M440 60 V38" stroke="#A78BFA" strokeWidth={13} strokeLinecap="round" /><rect x={20} y={10} width={360} height={410} rx={70} fill={C.acc} /><path d="M300 10 H310 a70 70 0 0 1 70 70 V420 H270 Q340 200 300 10Z" fill={TOI} opacity={0.15} /><path d="M58 90 Q60 46 104 42" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.45} />{[140, 246].map((x) => <g key={x}><circle cx={x} cy={96} r={27} fill="#fff" /><circle cx={x + 7} cy={96} r={13} fill="#1C1917" /></g>)}<ellipse cx={193} cy={156} rx={30} ry={5 + 15 * noi} fill="#4C1D95" /><text x={196} y={300} textAnchor="middle" style={{ font: `800 144px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">18%</text></svg></Pop>
        <Pop at={t4} kieu="moc" style={{ left: 120, top: 596 }}><svg width={540} height={240} style={{ display: "block" }}><rect x={24} y={30} width={492} height={210} fill="#A8703A" /><rect x={0} y={0} width={540} height={46} rx={14} fill="#C98B4B" /><rect x={0} y={34} width={540} height={14} fill={TOI} opacity={0.2} />{[52, 214, 376].map((x) => <rect key={x} x={x} y={78} width={132} height={132} rx={10} fill="none" stroke="#7C4A1E" strokeWidth={8} opacity={0.6} />)}</svg></Pop>
        {/* điều nó thấy: 50 khách, 9 người mua */}
        <Pop at={s(b, 5)} kieu="xoay" style={{ left: 700, top: 236 }}><div style={{ position: "relative", width: 480, height: 420, boxSizing: "border-box", background: "#fff", border: `5px solid ${C.acc}`, borderRadius: 40, padding: "30px 0 0 34px" }}><Dam n={50} cot={10} o={41} at={s(b, 5) + 4} nhip={0.4} mau={(i) => (i < 9 ? EMERALD : "#CFC8C1")} /><div style={{ position: "absolute", left: 0, right: 0, top: 266, textAlign: "center", ...TO(52), lineHeight: 1.16 }}>50 khách vào,<br /><Acc c="#047857">9 người mua</Acc></div><svg width={60} height={60} viewBox="0 0 60 60" style={{ position: "absolute", left: -52, top: 110 }}><path d="M58 4 L4 30 L58 52Z" fill="#fff" stroke={C.acc} strokeWidth={5} strokeLinejoin="round" /><rect x={51} y={6} width={9} height={44} fill="#fff" /></svg></div></Pop>
        <Ng at={t6} x={1190} size={340} shirt={EMERALD} look="long" mood="neutral" moc={[[t6 + 14, "happy"]]} /><Ng at={t6 + 5} x={1490} size={340} shirt={AMBER} look="short" beard mood="neutral" moc={[[t6 + 26, "worried"]]} />
        <Bong at={t6 + 14} x={1236} y={300} size={56} c="#047857" duoi="trai">Ổn mà!</Bong><Bong at={t6 + 26} x={1520} y={364} size={56} c={C.bad} duoi="phai">Tệ quá!</Bong>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Dau0 at={t7} size={92} base={<>{BA("Năm cái bẫy")} khi đọc số</>} steps={[[t8, <>Đi qua từng cái, <Acc>trong một cái shop</Acc></>]]} />
        <Dat y={DAT0} />
        <Len at={t8} style={{ left: 556, top: DAT0 - 640 }}><Quan size={800} c={C.acc} /></Len>
        <Khi den={t8 + 10} d={14}>{[1, 2, 3].map((i) => <Ng key={i} at={t7 + 2 + i * 4} x={66 + i * 345} size={390} shirt={[SKY, ROSE, SLATE, AMBER, EMERALD][i]} look={(["bob", "bun", "glasses", "short", "long"] as const)[i]} mood="neutral" moc={[[dinh, "worried"]]} />)}</Khi>
        {[0, 4].map((i) => <Ng key={i} at={t7 + 2 + i * 4} x={66 + i * 345} size={390} shirt={i ? EMERALD : SKY} look={i ? "long" : "bob"} mood="neutral" moc={[[dinh, "worried"], [t8 + 8, "neutral"]]} />)}
        {[0, 1, 2, 3, 4].map((i) => <Pop key={i} at={t7 + 6 + i * 6} kieu="moc" style={{ left: 126 + i * 345, top: DAT0 - 167, zIndex: 3 }}><Bay size={270} so={i + 1} k={sap(f, dinh + i * 2) * muot(f, t8 + 4 + i * 3, t8 + 22 + i * 3, 1, 0)} /></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 01. Hai cánh diều cùng lên, ông Tết cầm cả hai dây ---------- */
const TH = ["T10", "T11", "T12", "T1", "T2"], AD = [30, 34, 32, 78, 36], RV = [42, 45, 44, 92, 46], PX1 = 4.9;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), keo = w(b, 0, "kéo"), do1 = muot(f, t2 + 12, t3 - 4, 0, 1);
  const Troi = <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 94, overflow: "hidden", borderRadius: 30, background: "linear-gradient(#CFE8FA,#F3FAFE)" }}><div style={{ position: "absolute", left: -100, top: -100 }}>{[[180, 330, 230], [1500, 300, 200], [960, 250, 170]].map(([x, y, W], i) => <div key={i} style={{ position: "absolute", left: x + Math.sin(f / 60 + i) * 14, top: y }}><svg width={W} height={W * 0.4} viewBox="0 0 200 80"><path d="M30 74 Q2 72 8 50 Q16 34 38 38 Q46 10 78 12 Q104 14 112 34 Q130 22 148 34 Q160 42 160 52 Q194 50 192 64 Q190 74 168 74Z" fill="#fff" opacity={0.85} /></svg></div>)}</div></div>;
  const DatCo = <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M100 730 Q500 660 960 716 T1820 700 V812 Q1820 842 1790 842 H130 Q100 842 100 812Z`} fill="#8FCB9B" /><path d={`M100 790 Q620 740 1100 786 T1820 770 V812 Q1820 842 1790 842 H130 Q100 842 100 812Z`} fill="#6DB37C" /></svg>;
  const len = muot(f, 6, keo, 0, 1), KY = 540 - 170 * len, dA = Math.sin(f / 15) * 4, dB = Math.sin(f / 15 + 1) * 4;
  const chi = ti(f, w(b, 5, "chi") - 4, 12), mua = ti(f, w(b, 5, "mua") - 8, 12), re = muot(f, t4, t4 + 20, 0, 1);
  const YA = 470 - 100 * swing(f, w(b, 5, "chi") - 6, 12, 80), YB = 470 - 100 * swing(f, w(b, 5, "mua") - 8, 12, 80), XA = 420, XB = 1500, OX = 730, OY = 272, SZ = 460;
  const tay = (g: number, t: number): [number, number] => [g < 0 ? OX - 0.09 * SZ : OX + 1.09 * SZ, OY + (0.49 - 0.15 * t) * SZ];
  const [hax, hay] = tay(-1, chi), [hbx, hby] = tay(1, mua);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        {Troi}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 2) }}><path d={`M620 ${KY + 100} Q720 ${KY + 330} 900 770 M1320 ${KY + 100} Q1200 ${KY + 330} 1010 770`} fill="none" stroke="#8A817A" strokeWidth={5} /></svg>
        <Ten at={keo - 10} d={`M850 ${KY + 10} Q960 ${KY - 50} 1082 ${KY + 2}`} c={C.bad} net={15} /><Chu at={keo + 4} x={966} y={KY + 26} w={300} size={64} c={C.bad}>kéo?</Chu>
        {([[620, C.acc, "Quảng cáo", dA], [1320, "#059669", "Doanh thu", dB]] as [number, string, string, number][]).map(([x, c, t, l]) => <div key={t} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 0, 6), transform: `translate(${x}px, ${KY}px)` }}><Dieu c={c} ten={t} lac={l} /></div>)}
        {DatCo}
        <div style={{ position: "absolute", left: 760, top: 580 }}><Cay h={250} loai={2} gio={dA / 3} /></div><div style={{ position: "absolute", left: 900, top: 560 }}><Cay h={270} loai={2} gio={dB / 3} /></div><div style={{ position: "absolute", left: 1010, top: 596 }}><Cay h={230} loai={2} gio={dA / 3} /></div>
        <Ng at={0} x={150} y={DAT0 - 350} size={350} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 0, "tưởng"), "happy"]]} raise />
        <Dau0 at={0} top={128} size={84} base={<>{BA("Bẫy 1:")} hai số cùng lên</>} steps={[[w(b, 0, "tưởng"), <>…tưởng {BA("số này kéo số kia")}</>]]} />
      </Phase>
      {/* năm tháng: chồng xu quảng cáo, xấp tiền doanh thu */}
      <Phase from={t1} to={t4 - 2}>
        <Dat y={DAT0 - 62} />
        <Dau0 at={t1} size={84} base={<>Đổ nhiều quảng cáo, <Acc c="#047857">doanh thu cao</Acc></>} steps={[[t3, <>Doanh thu {BA("đứng im")}</>], [t2, <>Vậy <Acc>tăng ngân sách</Acc> thôi!</>]]} />
        {TH.map((t, i) => { const at = t1 + i * 2, k = swing(f, at, 14, 90), a = AD[i] + (i === 4 ? 34 * do1 : 0), x = 130 + i * 284; return <React.Fragment key={t}>
          <div style={{ position: "absolute", left: x, top: DAT0 - 62 - 600, width: 108, height: 600, opacity: ti(f, at, 5) }}><ChongXu w={108} h={a * PX1 * k} /></div>
          <div style={{ position: "absolute", left: x + 120, top: DAT0 - 62 - 600, width: 126, height: 600, opacity: ti(f, at + 3, 5) }}><XapTien w={126} h={RV[i] * PX1 * swing(f, at + 3, 14, 90)} /></div>
          <Chu at={at} x={x + 122} y={DAT0 - 54} w={240} size={50} c={i === 3 ? C.bad : C.ink2}>{t}</Chu>
        </React.Fragment>; })}
        <Chu at={t1 + 8} x={400} y={236} w={600} size={52} c="#B45309">xu: quảng cáo</Chu><Chu at={t1 + 14} x={400} y={300} w={600} size={52} c="#047857">tiền giấy: doanh thu</Chu>
        <Ng at={t1 + 8} x={1540} y={DAT0 - 62 - 300} size={300} shirt={SKY} look="bob" mood="happy" moc={[[t3 + 8, "worried"]]} />
        {/* túi tiền dốc xu xuống chồng quảng cáo */}
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2, 7) * muot(f, t3 + 2, t3 + 12, 1, 0), transform: `translate(${1410 - 60 * ti(f, t2, 14)}px, ${256}px) rotate(${-118 * muot(f, t2 + 4, t2 + 14, 0, 1)}deg)`, transformOrigin: "85px 85px" }}><Tui size={170} chu="" /></div>
        {Array.from({ length: 9 }, (_, i) => { const at = t2 + 11 + i * 3, day = DAT0 - 62 - (AD[4] + 34 * do1) * PX1 - 30, u = Math.min(1, Math.max(0, (f - at) / 10)); return f < at || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, at, 3) * muot(u, 0.8, 1, 1, 0), transform: `translate(${1322 - 40 * u + (i % 3) * 14}px, ${370 + (day - 370) * u * u}px) rotate(${(i % 2 ? 1 : -1) * 30 * u}deg)` }}><Dong w={70} /></div>; })}
        <Dau at={w(b, 3, "đứng")} x={1404} y={352} size={64} goc={-6}>ĐỨNG IM</Dau>
        <Note top={862}>số minh hoạ · chiều cao vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* bụi cây rẽ ra: ông Tết */}
      <Phase from={t4}>
        {Troi}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t4) }}><path d={`M${XA} ${YA + 104} Q${XA + 40} ${hay + 190} ${hax} ${hay} M${XB} ${YB + 104} Q${XB - 40} ${hby + 190} ${hbx} ${hby}`} fill="none" stroke="#8A817A" strokeWidth={5} /></svg>
        {([[XA, YA, C.acc, "Quảng cáo", dA], [XB, YB, "#059669", "Doanh thu", dB]] as [number, number, string, string, number][]).map(([x, y, c, t, l]) => <div key={t} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${y}px)` }}><Dieu c={c} ten={t} lac={l} /></div>)}
        <Pop at={t4 + 2} kieu="moc" style={{ left: OX, top: OY }}><OngTet size={SZ} ta={chi} tb={mua} /></Pop>
        {DatCo}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${-210 * re}px)` }}><div style={{ position: "absolute", left: 740, top: 560 }}><Cay h={270} loai={2} /></div><div style={{ position: "absolute", left: 870, top: 590 }}><Cay h={240} loai={2} /></div></div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${200 * re}px)` }}><div style={{ position: "absolute", left: 960, top: 560 }}><Cay h={270} loai={2} /></div></div>
        {[[690, 300, 66], [1180, 320, 58], [640, 420, 44], [1250, 430, 48]].map(([x, y, z], i) => <Pop key={i} at={t4 + 12 + i * 4} kieu="xoay" style={{ left: x, top: y }}><Mai size={z} goc={f * 0.5 + i * 40} /></Pop>)}
        <Chu at={w(b, 5, "chi")} x={325} y={748} w={600} size={58} c="#14532D">mình chi nhiều</Chu><Chu at={w(b, 5, "mua")} x={1590} y={748} w={600} size={58} c="#14532D">khách mua nhiều</Chu>
        <Dau0 at={t4} top={128} size={88} base={<>Vì tháng đó {BA("là Tết")}</>} steps={[[w(b, 6, "có"), <>Có ai <Acc>đứng sau</Acc>, kéo cả hai không?</>], [t6, <>Câu cần hỏi…</>], [t5, <>Tết {BA("kéo cả hai")} cùng lên</>]]} />
      </Phase>
    </>
  );
};

/* ---------- 02. Túi khổng lồ · ngăn kệ trống · người đứng giữa · cọc cờ bị kéo ---------- */
const HANG: [string, "short" | "bob" | "long" | "glasses" | "bun" | "curly"][] = [[ROSE, "bun"], [EMERALD, "long"], [SLATE, "glasses"], [AMBER, "short"], ["#0D9488", "curly"], [SKY, "bob"], ["#8B5CF6", "long"], ["#EA580C", "glasses"], ["#DB2777", "bun"], ["#4D7C0F", "short"]];
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), giua = w(b, 6, "giữa") - 6;
  const xep = muot(f, w(b, 6, "nhỏ") - 6, w(b, 6, "lớn") + 14, 0, 1), cao = muot(f, giua, giua + 16, 0, 1), rung = [0, 1, 2].reduce((a, i) => { const r = f - (t3 + 12 + i * 9); return a + (r > 0 && r < 12 ? Math.sin(r * 1.4) * 7 * (1 - r / 12) : 0); }, 0);
  const X = (v: number) => 170 + v * 1.16, keo = muot(f, t9 + 14, t9 + 56, 0, 1), xc = X(300 + 530 * keo), buoc = f < t9 + 60 ? Math.sin((f - t9) / 3) * 7 * ti(f, t9 + 12) * muot(f, t9 + 48, t9 + 60, 1, 0) : 0;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>{BA("Bẫy 2:")} tin con số trung bình</>} />
        <Ng at={0} x={170} size={470} shirt={SKY} look="bob" mood="happy" raise />
        <Pop at={3} kieu="moc" style={{ left: 940, top: 300 }}><div style={{ position: "relative", width: 600, height: 536 }}><svg width={600} height={536} style={{ position: "absolute", left: 0, top: 0 }}><rect x={286} y={150} width={28} height={370} fill="#A8703A" /><rect x={302} y={150} width={12} height={370} fill={TOI} opacity={0.2} /><rect x={40} y={0} width={520} height={200} rx={30} fill={AMBER} /><rect x={40} y={164} width={520} height={36} rx={18} fill={TOI} opacity={0.13} /></svg><div style={{ position: "absolute", left: 40, width: 520, top: 42, textAlign: "center", ...TO(96, "#3B1D04") }}>trung bình</div></div></Pop>
        <Pop at={6} kieu="moc" style={{ left: 980, top: DAT0 - 322, zIndex: 3 }}><Bay size={520} k={0.12 + 0.06 * Math.sin(f / 5)} so={2} /></Pop>
      </Phase>
      <Phase from={t1} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>100 đơn hàng</>} steps={[[t3, <>3 đơn sỉ, {BA("mỗi đơn 18 triệu")}</>], [t2, <>97 đơn, mỗi đơn <Acc c="#0F766E">300 nghìn</Acc></>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-Math.abs(rung)}px)` }}>{Array.from({ length: 97 }, (_, i) => { const c = i % 14, r = Math.floor(i / 14), at = t1 + i * 0.22; return f < at ? null : <div key={i} style={{ position: "absolute", left: 116 + c * 47, top: DAT0 - 46 - r * 48, transform: `translateY(${-nay(f, at, 9) * 60}px)`, opacity: ti(f, at, 4) }}><TuiHang size={44} c={["#2DD4BF", "#14B8A6", "#5EEAD4"][(i * 5) % 3]} /></div>; })}</div>
        <Chu at={w(b, 2, "97")} x={446} y={330} w={660} size={110} c="#0F766E">97 đơn</Chu>
        {[0, 1, 2].map((i) => <Roi key={i} at={t3 + i * 9} x={800 + i * 338} y={DAT0 - 340 * 0.965} cao={150} d={12}><div style={{ position: "relative" }}><TuiHang size={340} c={AMBER} /><div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", ...TO(68, "#3B1D04") }}>18 triệu</div></div></Roi>)}
        <Chu at={t3 + 14} x={1300} y={330} w={660} size={110} c="#B45309">3 đơn sỉ</Chu>
        <Note top={862}>số minh hoạ · diện tích túi vẽ đúng tỷ lệ tiền</Note>
      </Phase>
      {/* kệ ba ngăn: ngăn trung bình trống trơn */}
      <Phase from={t4} to={t6 - 2}>
        <Dau0 at={t4} size={84} base={<>Trung bình ra {BA("830 nghìn")}</>} steps={[[t5, <>…mà ngăn đó {BA("trống trơn")}</>]]} />
        <Len at={t4} style={{ left: 110, top: 330 }}><svg width={1700} height={506} style={{ display: "block", overflow: "visible" }}><rect x={0} y={0} width={1700} height={506} rx={12} fill="#EFD9B8" />{[0, 566, 1132].map((x) => <rect key={x} x={x + 28} y={26} width={512} height={440} fill="#8A5A34" opacity={0.28} />)}{[0, 558, 1124, 1676].map((x) => <rect key={x} x={x} y={0} width={26} height={506} fill="#B7793C" />)}<rect width={1700} height={26} rx={8} fill="#C98B4B" /><rect y={466} width={1700} height={40} rx={8} fill="#B7793C" /><rect y={490} width={1700} height={16} rx={8} fill={TOI} opacity={0.2} /></svg></Len>
        {Array.from({ length: 97 }, (_, i) => { const at = t4 + 14 + i * 0.12; return f < at ? null : <div key={i} style={{ position: "absolute", left: 144 + (i % 13) * 38.4, top: 796 - 40 - Math.floor(i / 13) * 48, opacity: ti(f, at, 6) }}><TuiHang size={37} c={["#2DD4BF", "#14B8A6", "#5EEAD4"][(i * 5) % 3]} /></div>; })}
        {[0, 1, 2].map((i) => <Pop key={i} at={t4 + 16 + i * 3} kieu="moc" style={{ left: 1266 + i * 150, top: 796 - 215, zIndex: 3 - i }}><TuiHang size={222} c={["#F59E0B", "#FBBF24", "#F59E0B"][i]} /></Pop>)}
        {([[393, "300 nghìn", "#0F766E", t4 + 2], [1525, "18 triệu", "#B45309", t4 + 6]] as [number, string, string, number][]).map(([x, t, c, at]) => <Pop key={t} at={at} kieu="xoay" style={{ left: x - 200, top: 236, width: 400 }}><div style={{ background: c, borderRadius: 22, padding: "10px 0 16px", textAlign: "center", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)", ...TO(64, "#fff") }}>{t}</div></Pop>)}
        <Pop at={w(b, 4, "830") - 10} kieu="xoay" style={{ left: 960 - 230, top: 226, width: 460 }}><div style={{ background: C.bad, borderRadius: 22, padding: "10px 0 18px", textAlign: "center", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)", ...TO(76, "#fff"), fontVariantNumeric: "tabular-nums" }}><Dem at={w(b, 4, "830") - 8} toi={830} dai={18} /> nghìn</div></Pop>
        <svg width={512} height={440} viewBox="0 0 512 440" style={{ position: "absolute", left: 704, top: 356, opacity: ti(f, t5 - 4, 14) }}><g stroke="#fff" strokeWidth={4} fill="none" opacity={0.85}><path d="M0 0 L190 190 M0 0 L70 226 M0 0 L228 66 M58 16 Q56 50 18 56 M120 34 Q104 104 36 116 M182 52 Q160 158 54 176" /><path d="M512 0 L380 150 M512 0 L452 180 M512 0 L330 60 M448 22 Q456 56 490 66 M390 42 Q410 112 470 126" /></g><path d="M250 0 V120" stroke="#fff" strokeWidth={3} opacity={0.8} /></svg>
        <div style={{ position: "absolute", left: 924, top: 0, transform: `translateY(${468 + Math.sin(f / 14) * 12}px)`, opacity: ti(f, t5, 12) }}><svg width={64} height={56} viewBox="0 0 64 56"><path d="M20 24 L4 10 M18 30 L0 30 M20 36 L6 50 M44 24 L60 10 M46 30 L64 30 M44 36 L58 50" stroke="#292524" strokeWidth={4} strokeLinecap="round" /><circle cx={32} cy={30} r={17} fill="#292524" /><circle cx={26} cy={34} r={3.6} fill="#fff" /><circle cx={38} cy={34} r={3.6} fill="#fff" /></svg></div>
        <Ng at={t5 + 4} x={824} y={796 - 250} size={250} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 5, "nào"), "worried"]]} />
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* xếp hàng từ nhỏ tới lớn */}
      <Phase from={t6} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Xếp hàng <Acc>từ nhỏ tới lớn</Acc></>} steps={[[t8, <>Đó mới là <Acc>khách quen</Acc> của shop</>], [giua, <>…rồi nhìn <Acc>người đứng giữa</Acc></>]]} />
        <svg width={600} height={600} style={{ position: "absolute", left: 610, top: 236, opacity: 0.9 * ti(f, giua, 14) }}><path d="M240 0 H380 L560 600 H60Z" fill="#FDE68A" opacity={0.6} /></svg>
        <div style={{ position: "absolute", left: 800, top: DAT0 - 130 * cao, width: 240, height: 130 * cao, overflow: "hidden" }}><div style={{ width: 240, height: 130, borderRadius: "16px 16px 0 0", background: C.acc, boxShadow: "inset -46px 0 0 rgba(28,16,8,.14), inset 0 14px 0 rgba(255,255,255,.25)" }} /></div>
        {HANG.map(([c, l], i) => { const x0 = i < 4 ? i : i + 1.4, x = 110 + (x0 + (i - x0) * xep) * 142 + (i >= 4 ? 18 * (1 - xep) : 0), g = i === 5, k = g ? cao : 0; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: g ? 3 : 1, transform: `translate(${x}px, ${-130 * k}px)`, opacity: 1 }}><Ng at={t6 + i} x={0} size={210} shirt={c} look={l} mood="neutral" moc={g ? [[t8, "happy"]] : []} /><Pop at={t6 + 4 + i} kieu="moc" style={{ left: 72, top: DAT0 - 66 }}><TuiHang size={66} c="#2DD4BF" /></Pop></div>; })}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transform: `translate(${690 + 820 * xep}px, ${-Math.sin(xep * Math.PI) * 50}px)` }}><Ng at={t6 + 3} x={0} size={330} shirt="#7C2D12" look="short" beard mood="neutral" /><Pop at={t6 + 7} kieu="moc" style={{ left: 78, top: DAT0 - 168 }}><TuiHang size={174} c={AMBER} /></Pop></div>
        <Pop at={t7} kieu="xoay" style={{ left: 680, top: 244, width: 480, zIndex: 5 }}><div style={{ background: C.acc, borderRadius: 26, padding: "12px 0 20px", textAlign: "center", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)", ...TO(88, "#fff") }}>300 nghìn</div></Pop>
        <Note top={862}>số minh hoạ · hàng người vẽ tượng trưng</Note>
      </Phase>
      {/* thước tiền: cờ trung bình bị kéo khỏi cờ ở giữa */}
      <Phase from={t9}>
        <Dau0 at={t9} size={84} base={<>Hai con số <Acc>cách xa nhau</Acc>?</>} steps={[[w(b, 9, "mấy") - 4, <>{BA("Đơn khổng lồ")} đang kéo lệch</>]]} />
        <div style={{ position: "absolute", left: 100, top: 734, width: 1720, height: 102, borderRadius: 14, background: "#F6CF7A", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.12)" }} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${X(i * 100)} 736 v${i % 2 ? 18 : 30}`} stroke="#7C4A1E" strokeWidth={5} strokeLinecap="round" />)}{[0, 200, 400, 600, 800, 1000].map((v) => <text key={v} x={X(v)} y={816} textAnchor="middle" style={{ font: `800 44px ${DISPLAY}` }} fill="#7C4A1E">{v}{v === 1000 ? " nghìn" : ""}</text>)}
          <path d={`M${xc} 520 Q${(xc + 1450) / 2} ${560 - 30 * keo} ${1450 + buoc} 560`} stroke="#8A5527" strokeWidth={13} fill="none" strokeLinecap="round" opacity={ti(f, t9 + 8)} />
          <path d={`M${X(300)} 736 V330`} stroke="#57504A" strokeWidth={16} strokeLinecap="round" /><path d={`M${xc} 736 V470`} stroke="#57504A" strokeWidth={16} strokeLinecap="round" />
          <path d={`M${X(300) + 24} 700 H${xc - 24}`} stroke={C.bad} strokeWidth={9} strokeDasharray="4 20" strokeLinecap="round" opacity={ti(f, w(b, 9, "xa")) * (keo > 0.2 ? 1 : 0)} /></svg>
        <Pop at={t9} kieu="xoay" style={{ left: X(300) - 330, top: 236, width: 420 }}><div style={{ background: C.acc, borderRadius: 24, padding: "14px 0 20px", textAlign: "center", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)", ...TO(48, "#fff") }}>người ở giữa<div style={{ fontSize: 76, lineHeight: 1 }}>300 nghìn</div></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${xc - 30}px)`, opacity: ti(f, t9 + 4) }}><div style={{ position: "absolute", left: -140, top: 396, width: 400, background: C.bad, borderRadius: 24, padding: "14px 0 20px", textAlign: "center", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)", ...TO(48, "#fff"), fontVariantNumeric: "tabular-nums" }}>trung bình<div style={{ fontSize: 76, lineHeight: 1 }}>{Math.round((300 + 530 * keo) / 10) * 10} nghìn</div></div></div>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3 - i, transform: `translate(${1410 + i * 92 + buoc + muot(f, t9 + 2 + i * 3, t9 + 16 + i * 3, 380, 0)}px, ${736 - 300}px) rotate(${6 * ti(f, t9 + 12) * muot(f, t9 + 50, t9 + 62, 1, 0)}deg)`, opacity: ti(f, t9 + 2 + i * 3) }}><svg width={240} height={300} viewBox="0 0 240 300" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M84 236 L${84 - buoc * 2} 294 h18 M156 236 L${156 + buoc * 2} 294 h18`} stroke="#7C2D12" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg><TuiHang size={240} c={i % 2 ? "#FBBF24" : "#F59E0B"} />{i === 0 && <svg width={240} height={240} viewBox="0 0 240 240" style={{ position: "absolute", left: 0, top: 0 }}><circle cx={92} cy={132} r={15} fill="#1C1917" /><circle cx={148} cy={132} r={15} fill="#1C1917" /><path d="M66 108 L104 118 M174 108 L136 118" stroke="#1C1917" strokeWidth={9} strokeLinecap="round" /><path d="M94 176 H146" stroke="#1C1917" strokeWidth={10} strokeLinecap="round" /></svg>}</div>)}
        <Note top={862}>số minh hoạ · thước vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Cúp vàng để ngắm · trong shop và ngoài cửa ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), doi = w(b, 4, "gấp"), vo = Math.abs(Math.sin(f / 3.4)) * muot(f, t2 - 6, t2 + 4, 1, 0);
  const dem = muot(f, t1, t1 + 26, 0, 5) + 5 * muot(f, doi, doi + 16, 0, 1), chuong = muot(f, t5 + 8, t5 + 26, 0, 1), mo = muot(f, t9 - 4, t9 + 12, 0, 1), di = muot(f, t11 - 2, t11 + 34, 0, 1), dem2 = ti(f, t9 - 4, 20);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>{BA("Bẫy 3:")} mê số đẹp</>} steps={[[t5, <>Không trả lời được: <Acc>chỉ để ngắm</Acc></>], [t4, <>Gấp đôi thì mình <Acc>làm gì khác?</Acc></>], [t2, <>Tháng này {BA("mấy người mua?")}</>]]} />
        <svg width={760} height={620} style={{ position: "absolute", left: 60, top: 216, opacity: ti(f, 2) }}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M380 280 L340 -60 H420Z" fill="#FDE68A" opacity={0.36} transform={`rotate(${i * 30 + f * 0.25} 380 280)`} />)}</svg>
        <Pop at={0} kieu="moc" style={{ left: 170, top: 640 }}><svg width={540} height={196}><rect x={40} y={34} width={460} height={162} fill="#E7E0D8" /><rect x={0} y={0} width={540} height={42} rx={12} fill="#F4EFE9" /><rect x={400} y={42} width={100} height={154} fill={TOI} opacity={0.08} /><rect x={0} y={32} width={540} height={12} fill={TOI} opacity={0.1} /></svg></Pop>
        <Pop at={2} kieu="moc" style={{ left: 210, top: 246 }}><Cup size={460} so={<><div style={{ ...TO(122, "#7C2D12"), lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{dem >= 9.95 ? "10" : dem.toFixed(1).replace(".", ",").replace(",0", "")}</div><div style={{ ...TO(56, "#7C2D12"), lineHeight: 1.05 }}>triệu</div></>} /></Pop>
        <Chu at={t1 + 4} x={420} y={686} w={440} size={64} c="#57504A">lượt xem</Chu>
        {/* cả phòng vỗ tay */}
        <Khi den={t3 + 2} d={9}>{([[ROSE, "bun"], [EMERALD, "long"], [SLATE, "glasses"], [AMBER, "bob"]] as const).map(([c, l], i) => <React.Fragment key={i}><Ng at={4 + i * 4} x={752 + i * 246} size={330} shirt={c} look={l} mood="neutral" moc={[[t1 + 4, "happy"], [i === 3 ? t2 - 2 : t2 + 14, i === 3 ? "neutral" : "blank"]]} /><Khi tu={t1 + 4 + i * 3} den={t2 + 4}><div style={{ position: "absolute", left: 842 + i * 246, top: 676 - vo * 14, transform: `rotate(${vo * 10}deg)` }}><Icon name="clap" size={150} /></div></Khi></React.Fragment>)}<Bong at={t2} x={1140} y={330} size={56} duoi="phai">Mấy người mua?</Bong></Khi>
        {/* bốn mươi người mua */}
        <Khi tu={t3}><div style={{ position: "absolute", left: 790, top: 660 }}><Dam n={40} cot={10} o={44} at={t3} nhip={0.3} mau={() => C.bad} /></div></Khi>
        <Chu at={t3} x={1010} y={336} w={500} size={230} c={C.bad}>40</Chu><Chu at={t3 + 4} x={1010} y={574} w={500} size={64} c={C.bad}>người mua</Chu>
        <Ng at={t4} x={1360} size={420} shirt={SKY} look="bob" mood="neutral" moc={[[doi + 8, "worried"], [t5, "blank"]]} />
        <Khi den={t5 + 10} d={9}><Dau at={doi + 4} x={560} y={262} size={84} c={C.acc} goc={8}>×2</Dau></Khi>
        {/* lồng kính và dây rào như trong bảo tàng */}
        <svg width={620} height={640} viewBox="0 0 620 640" style={{ position: "absolute", left: 130, top: 0, overflow: "visible", transform: `translateY(${224 + (1 - chuong) * 40}px)`, opacity: chuong, zIndex: 3 }}><path d="M30 418 V190 Q30 0 310 0 Q590 0 590 190 V418Z" fill="#BAE6FD" opacity={0.3} /><path d="M30 418 V190 Q30 0 310 0 Q590 0 590 190 V418Z" fill="none" stroke="#7DB9D6" strokeWidth={8} /><path d="M74 380 V200 Q80 92 170 58" stroke="#fff" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.8} /></svg>
        {[110, 700].map((x, i) => <Pop key={x} at={t5 + 14 + i * 4} kieu="moc" style={{ left: x, top: DAT0 - 124, zIndex: 4 }}><svg width={70} height={124} viewBox="0 46 70 124"><rect x={27} y={64} width={16} height={92} fill="#D97706" /><circle cx={35} cy={63} r={17} fill="#FBBF24" /><path d="M4 170 Q8 148 35 148 Q62 148 66 170Z" fill="#B45309" /></svg></Pop>)}
        <svg width={1000} height={200} style={{ position: "absolute", left: 0, top: DAT0 - 124, zIndex: 4, opacity: ti(f, t5 + 24, 12) }}><path d="M145 34 Q440 128 735 34" stroke="#BE123C" strokeWidth={18} strokeLinecap="round" fill="none" /></svg>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* trong shop sáng đèn, ngoài cửa là người đã đi */}
      <Phase from={t6}>
        <Dau0 at={t6} size={84} base={<>{BA("Bẫy 4:")} chỉ hỏi người ở lại</>} steps={[[t11, <>Họ mới biết <Acc>vì sao khách bỏ mình</Acc></>], [t10, <>4.000 người đã đi, {BA("không ai hỏi")}</>], [t9, <>Ai không hài lòng thì {BA("đã đi mất")}</>], [t8, <>Dĩ nhiên rồi…</>], [t7, <>Khách đang mua: <Acc c="#047857">92% hài lòng</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 216, width: 880, height: DAT0 - 216, borderRadius: "28px 0 0 0", background: "#FFF0D2", opacity: ti(f, t6 - 1, 16) }} />
        <div style={{ position: "absolute", left: 1000, top: 216, width: 820, height: DAT0 - 216, borderRadius: "0 28px 0 0", overflow: "hidden", background: "#334155", opacity: ti(f, t6 + 1, 24) }}><svg width={820} height={620}><circle cx={712} cy={92} r={46} fill="#FDE68A" /><circle cx={692} cy={80} r={42} fill="#334155" />{[[90, 60], [220, 120], [400, 50], [560, 130], [320, 190]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4} fill="#fff" opacity={0.6} />)}<path d="M0 470 L90 470 V400 H190 V440 H300 V360 H400 V470 H520 V410 H640 V450 H820 V620 H0Z" fill="#1E293B" /><rect y={560} width={820} height={60} fill="#475569" /><g transform="translate(88 0)"><path d="M640 250 L560 560 H770Z" fill="#FDE68A" opacity={0.12} /><path d="M700 560 V236 Q700 206 664 210" stroke="#64748B" strokeWidth={13} strokeLinecap="round" fill="none" /><path d="M634 214 H676 L686 240 H624Z" fill="#94A3B8" /><ellipse cx={655} cy={241} rx={26} ry={9} fill="#FDE68A" /></g></svg>
          {/* người bỏ đi bước ra từ cửa */}
          {([["#94A3B8", "curly", 575], ["#7C8CA0", "long", 425], ["#A8B3C2", "short", 270]] as const).map(([c, l, x], i) => { const a = t9 + i * 9, k = muot(f, a, a + 46, 0, 1); return f < a ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${-280 + (x + 260) * k}px, ${-Math.abs(Math.sin(k * 12)) * 9 * (1 - k)}px)` }}><div style={{ position: "absolute", left: 0, top: DAT0 - 216 - 250, width: 250 }}><Person size={250} shirt={c} look={l} mood="worried" style={{ position: "absolute", left: 0, top: 0 }} />{<div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t11 + 26) }}><Person size={250} shirt={c} look={l} mood="neutral" /></div>}</div></div>; })}
          <div style={{ position: "absolute", left: 60, top: 206, opacity: ti(f, t10) * muot(f, t11 + 22, t11 + 34, 1, 0) }}><Dam n={40} cot={20} o={32.4} at={t10} nhip={0.35} mau={() => "#CBD5E1"} /></div>
        </div>
        <Chu at={t10} x={1360} y={234} w={620} size={150} c="#fff"><span style={{ opacity: 1 }}>4.000</span></Chu>
        {/* mặt cười trong khảo sát: 23/25 */}
        {Array.from({ length: 25 }, (_, i) => <Pop key={i} at={t7 + 6 + i * 1.6} kieu="xoay" style={{ left: 134 + (i % 13) * 62 + (i > 12 ? 31 : 0), top: 240 + Math.floor(i / 13) * 66 }}><Mat vui={i !== 7 && i !== 19} size={56} /></Pop>)}
        <Khi den={t7 + 6}><Bong at={t6 + 16} x={170} y={420} size={54} duoi="trai">Hài lòng không ạ?</Bong></Khi><Chu at={w(b, 7, "92%") - 4} x={540} y={388} w={820} size={116} c="#047857">92%</Chu>
        {([[EMERALD, "long", 350], [AMBER, "short", 530], [ROSE, "bun", 700]] as const).map(([c, l, x], i) => <Ng key={i} at={t6 + 3 + i * 3} x={x} size={260} shirt={c} look={l} mood="neutral" moc={[[t7 + 4 + i * 4, "happy"]]} />)}
        {/* tường và cửa */}
        <div style={{ position: "absolute", left: 968, top: 216, width: 34, height: DAT0 - 216, background: "#B7793C", boxShadow: "inset -10px 0 0 rgba(28,16,8,.2)", opacity: ti(f, t6 - 1, 16) }} />
        <Pop at={t6} kieu="moc" style={{ left: 960, top: DAT0 - 330 }}><svg width={220} height={344} viewBox="0 0 220 344" style={{ display: "block", overflow: "visible" }}><rect x={0} y={0} width={50} height={330} fill="#FFE7B0" /><rect x={0} y={0} width={50} height={330} fill="#0284C7" opacity={1 - Math.min(1, mo * 2.5)} /><path d={`M46 4 L${46 + 128 * mo} ${4 + 20 * mo} V${330 + 14 * mo} L46 330Z`} fill={SKY} /><path d={`M46 4 L${46 + 128 * mo} ${4 + 20 * mo} V${330 + 14 * mo} L46 330Z`} fill={TOI} opacity={0.12} /><path d={`M${46 + 18 * mo} 40 L${46 + 108 * mo} ${40 + 16 * mo} V${150 + 6 * mo} L${46 + 18 * mo} 150Z`} fill="#E0F2FE" opacity={0.8} /><circle cx={46 + 112 * mo} cy={190} r={9 * mo} fill="#FBBF24" /></svg></Pop>
        <div style={{ position: "absolute", left: 100, top: DAT0, width: 1720, height: 6, background: "#A8A29E", borderRadius: 4 }} />
        {/* người khảo sát: hỏi trong nhà, rồi bước ra cửa */}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${900 * di}px, ${-Math.abs(Math.sin(di * 14)) * 9 * (1 - di)}px)` }}><Ng at={t6} x={104} size={280} shirt={SKY} look="bob" mood="neutral" moc={[[t7 + 4, "happy"], [t10 + 10, "worried"], [t11, "neutral"]]} /><Pop at={t6 + 6} kieu="xoay" style={{ left: 268, top: DAT0 - 150 }}><svg width={120} height={150}><rect x={4} y={10} width={112} height={138} rx={12} fill="#B7793C" /><rect x={14} y={24} width={92} height={114} rx={6} fill="#fff" /><rect x={38} y={0} width={44} height={24} rx={8} fill="#8A817A" />{[48, 74, 100].map((y) => <g key={y}><circle cx={30} cy={y} r={7} fill={EMERALD} /><path d={`M46 ${y} H94`} stroke="#CFC8C1" strokeWidth={8} strokeLinecap="round" /></g>)}</svg></Pop></div>
        <Bong at={t11 + 26} x={1290} y={420} size={52} duoi="duoi">Để tôi kể…</Bong>
        <Note top={862}>số minh hoạ · 25 mặt cười, 23 hài lòng · mỗi hình nhỏ ngoài cửa là 100 người</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Simpson: bục lên, bục xuống · dòng người dồn về một cửa · tủ mở ra thấy ngược ---------- */
const HV = 15.5;
const Buc: React.FC<{ at: number; a: number; z: number; c: string; ten: string; di: number; giam?: boolean }> = ({ at, a, z, c, ten, giam }) => <>
  {[a, z].map((v, i) => <React.Fragment key={i}><Pop at={at + i * 6} kieu="moc" style={{ left: i * 230, top: DAT0 - v * HV }}><div style={{ width: 226, height: v * HV, background: i ? c : `color-mix(in srgb, ${c} 48%, #D8D2CB)`, borderRadius: "14px 14px 0 0", boxShadow: "inset -40px 0 0 rgba(28,16,8,.1), inset 0 12px 0 rgba(255,255,255,.25)" }} /></Pop><Chu at={at + i * 6 + 5} x={i * 230 + 113} y={DAT0 - Math.min(v * HV - 8, 152)} w={226} size={88} c="#fff">{v}%</Chu></React.Fragment>)}
  <Chu at={at} x={229} y={giam ? 222 : 222} w={500} size={62} c={c}>{ten}</Chu>
</>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), n21 = w(b, 1, "21%") - 6;
  const dat = muot(f, t3, t3 + 24, 0, 1), nhay = (at: number) => muot(f, at, at + 14, 0, 1);
  const Ngu: React.FC<{ at: number; di: number; a: number; z: number; shirt: string; look: "bob" | "glasses" | "bun"; vui: boolean }> = ({ at, di, a, z, shirt, look, vui }) => { const k = nhay(di); return <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${230 * k}px, ${-(z - a) * HV * k - Math.sin(k * Math.PI) * 60}px)` }}><Ng at={at + 4} x={13} y={DAT0 - a * HV - 196} size={200} shirt={shirt} look={look} mood="neutral" moc={[[di + 8, vui ? "happy" : "worried"], [t7, "blank"]]} raise={vui ? nhac(f, di + 8, t7) : 0} /></div>; };
  const D0 = w(b, 8, "dồn") - 4, xong = D0 + 66, qua = (i: number) => muot(f, D0 + (i - 25) * 2, D0 + (i - 25) * 2 + 26, 0, 1), pt = Math.round(50 + 42 * muot(f, D0, xong, 0, 1)), mo = muot(f, w(b, 11, "tách") - 4, w(b, 11, "tách") + 20, 0, 1);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>{BA("Bẫy 5:")} khó thấy nhất</>} />
        <Ng at={0} x={200} size={460} shirt={SKY} look="bob" mood="neutral" />
        <Pop at={2} kieu="moc" style={{ left: 980, top: DAT0 - 322 }}><Bay size={520} k={0.05} so={5} /></Pop>
        <Pop at={0} kieu="moc" style={{ left: 860, top: DAT0 - 250, zIndex: 3 }}><svg width={760} height={250} viewBox="0 0 760 250" style={{ display: "block", overflow: "visible" }}><path d="M14 246 Q150 196 260 120 Q380 60 500 118 Q610 196 746 246Z" fill="#92400E" />{Array.from({ length: 130 }, (_, i) => { const x = 60 + ((i * 137) % 620), h = 176 * Math.sin(((x + 20) / 760) * Math.PI) ** 1.4, y = 216 - ((i * 59) % 130) / 130 * h; return <path key={i} d="M0 0 Q34 -34 84 0 Q34 34 0 0Z" fill={["#B45309", "#D97706", "#92400E", "#65A30D", "#CA8A04"][i % 5]} transform={`translate(${x} ${y}) rotate(${(i * 67) % 180 - 90})`} />; })}</svg></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${620 + 330 * muot(f, 6, 44, 0, 1)}px, 470px)` }}><Lup size={330} /></div>
      </Phase>
      {/* bục tổng đi lên; tách ra hai bục kênh đi xuống */}
      <Phase from={t1} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Tỷ lệ chốt: <Acc c="#047857">18% lên 21%</Acc></>} steps={[[t7, <>Nghe như đùa!</>], [w(b, 6, "mà"), <>…mà tổng <Acc c="#047857">lại tăng</Acc></>], [t6, <>Kênh nào {BA("cũng giảm")}…</>], [t3, <>Tách theo <Acc>kênh</Acc> thử</>], [t2, <><Acc c="#047857">Tin vui!</Acc></>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${730 - 600 * dat}px)` }}><Buc at={t1} a={18} z={21} c="#059669" ten="Cả shop" di={n21} /><Ngu at={t1} di={n21} a={18} z={21} shirt={SKY} look="bob" vui /></div>
        <div style={{ position: "absolute", left: 730, top: 0 }}><Khi tu={t3 + 14}><Buc at={t3 + 14} a={24} z={22} c="#EA580C" ten="Shopee" di={t4} giam /><Ngu at={t3 + 14} di={w(b, 4, "22%") - 8} a={24} z={22} shirt={SLATE} look="glasses" vui={false} /></Khi></div>
        <div style={{ position: "absolute", left: 1330, top: 0 }}><Khi tu={t3 + 20}><Buc at={t3 + 20} a={12} z={10} c="#44403C" ten="TikTok" di={t5} giam /><Ngu at={t3 + 20} di={w(b, 5, "10%") - 8} a={12} z={10} shirt={ROSE} look="bun" vui={false} /></Khi></div>
        <Khi den={t3 + 8} d={10}><Ng at={t1 + 3} x={190} size={400} shirt={SLATE} look="glasses" mood="neutral" moc={[[t2 - 2, "happy"]]} /><Ng at={t1 + 6} x={1330} size={400} shirt={ROSE} look="bun" mood="neutral" moc={[[t2 + 2, "happy"]]} /></Khi>
        <GiayMau tu={t2 - 4} tat={t3 - 10} />
        <Note top={862}>số minh hoạ · bục trái là tháng trước, bục phải là tháng này, cao đúng tỷ lệ</Note>
      </Phase>
      {/* dòng người dồn về cửa chốt cao */}
      <Phase from={t8} to={t10 - 2}>
        <Dau0 at={t8} size={84} base={<>Khách dồn về <Acc c="#EA580C">Shopee</Acc></>} steps={[[w(b, 9, "chứ"), <>…{BA("không phải")} vì bán giỏi hơn</>], [t9, <>Tổng tăng <Acc>vì đổi chỗ</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 596, width: 1720, height: DAT0 - 590, borderRadius: 18, background: "#E4DED7" }} />
        {([[150, "#EA580C", "Shopee", 22, 0], [1190, "#44403C", "TikTok", 10, 4]] as [number, string, string, number, number][]).map(([x, c, t, v, d]) => <React.Fragment key={t}><Len at={t8 + d} style={{ left: x + 14, top: 238 }}><Quan size={452} c={c} /></Len><Pop at={t8 + d + 4} kieu="xoay" style={{ left: x + (t === "TikTok" ? -210 : 490), top: 350, width: 250, zIndex: 3 }}><div style={{ textAlign: "center", ...TO(56, c) }}>{t}</div><div style={{ textAlign: "center", ...TO(48, C.ink2) }}>chốt {v}%</div></Pop></React.Fragment>)}
        {Array.from({ length: 50 }, (_, i) => { const at = t8 + 4 + (i % 25) * 0.6, k = i >= 25 && i < 46 ? qua(i) : 0, R = i >= 46 ? i - 46 : i - 25, l = (q: number): [number, number] => [130 + (q % 12) * 66, 612 + Math.floor(q / 12) * 56], r = (q: number): [number, number] => [1140 + (q % 9) * 66, 612 + Math.floor(q / 9) * 56]; const p0 = i < 25 ? l(i) : r(i >= 46 ? R : R + 4), p1 = i < 46 ? l(i) : p0, x = p0[0] + (p1[0] - p0[0]) * k, y = p0[1] + (p1[1] - p0[1]) * k - Math.abs(Math.sin(k * 16)) * 9; return <svg key={i} width={54} height={56} viewBox="-30 -60 60 62" style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${y - 8}px)`, opacity: ti(f, at, 6), overflow: "visible" }}><g fill={i < 25 ? "#EA580C" : `color-mix(in srgb, #EA580C ${Math.round(k * 100)}%, #57504A)`}><circle cy={-42} r={12.5} /><path d="M-22 0 C-22 -22 -14 -28 0 -28 C14 -28 22 -22 22 0Z" /></g></svg>; })}
        <Chu at={t8 + 8} x={748} y={506} w={320} size={60} c="#EA580C"><span style={{ fontVariantNumeric: "tabular-nums" }}>{pt}% khách</span></Chu><Chu at={t8 + 12} x={1078} y={506} w={320} size={60} c="#44403C"><span style={{ fontVariantNumeric: "tabular-nums" }}>{100 - pt}% khách</span></Chu>
        <Chu at={t9} x={1470} y={716} w={660} size={78} c="#047857">tổng 18% lên 21%</Chu>
        <Note top={862}>số minh hoạ · mỗi hình người là 2% lượng khách</Note>
      </Phase>
      {/* tủ TỔNG: cánh vẽ mũi tên lên, mở ra bên trong đi xuống */}
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={92} base={<>Nghịch lý <Acc>Simpson</Acc></>} steps={[[w(b, 11, "tách") - 2, <>…<Acc>tách ra</Acc> xem lại</>], [t11, <>Thấy số tổng…</>]]} />
        <Ng at={t10 + 2} x={130} size={460} shirt={SKY} look="bob" mood="blank" moc={[[w(b, 11, "tách") + 14, "happy"]]} />
        <Pop at={t10} kieu="xoay" style={{ left: 890, top: 236 }}><div style={{ position: "relative", width: 760, height: 600 }}>
          <svg width={760} height={600} style={{ position: "absolute", left: 0, top: 0 }}><rect width={760} height={576} rx={18} fill="#A8703A" /><rect x={26} y={26} width={708} height={520} rx={6} fill="#5B3A1E" /><rect x={26} y={26} width={708} height={24} fill={TOI} opacity={0.3} /><rect x={26} y={286} width={708} height={20} fill="#A8703A" /><rect x={50} y={560} width={70} height={40} fill="#7C4A1E" /><rect x={640} y={560} width={70} height={40} fill="#7C4A1E" /></svg>
          {([["Shopee", "24% → 22%", "#FDBA74", 56], ["TikTok", "12% → 10%", "#E7E5E4", 326]] as const).map(([t, v, c, y]) => <div key={t} style={{ position: "absolute", left: 60, top: y, width: 640, height: 210, display: "flex", alignItems: "center", gap: 30, opacity: ti(mo * 20, 4, 8) }}><svg width={130} height={170} viewBox="0 0 130 170" style={{ flexShrink: 0 }}><path d="M42 4 H88 V88 H126 L65 166 L4 88 H42Z" fill={ROSE} /><path d="M70 4 H88 V88 H126 L65 166Z" fill={TOI} opacity={0.16} /></svg><div style={TO(66, c)}>{t}<div style={{ ...TO(64, "#fff"), whiteSpace: "nowrap" }}>{v.replace(/ → /, " ").split(" ")[0]} <span style={{ color: "#FDA4AF" }}>xuống</span> {v.split(" → ")[1]}</div></div></div>)}
          {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: i ? 380 : 26, top: 26, width: 354, height: 520, transformOrigin: i ? "100% 50%" : "0 50%", transform: `perspective(3200px) rotateY(${(i ? 1 : -1) * 112 * mo}deg)`, transformStyle: "preserve-3d", zIndex: 3 }}><div style={{ position: "absolute", inset: 0, background: "#B98350", borderRadius: 6, boxShadow: "inset 0 0 0 18px rgba(28,16,8,.1)" }} /><svg width={354} height={520} viewBox={i ? "354 0 354 520" : "0 0 354 520"} style={{ display: "block", backfaceVisibility: "hidden", transform: "translateZ(1px)" }}><rect width={708} height={520} rx={6} fill="#D9A066" /><rect x={i ? 372 : 18} y={18} width={318} height={484} rx={10} fill="none" stroke="#A8703A" strokeWidth={7} /><path d="M354 40 L540 250 H444 V360 H264 V250 H168Z" fill={EMERALD} /><path d="M354 40 L540 250 H444 V360 H354Z" fill={TOI} opacity={0.14} /><text x={354} y={474} textAnchor="middle" style={{ font: `800 96px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#064E3B">tổng 21%</text>{i ? <circle cx={384} cy={270} r={13} fill="#FBBF24" /> : <circle cx={324} cy={270} r={13} fill="#FBBF24" />}</svg></div>)}
        </div></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const t3 = s(b, 3), t4 = s(b, 4);
  const it: [string, string, number][] = [["Đo có nhầm không", "ok", w(b, 2, "đo")], ["Mẫu có quá ít không", "ok", w(b, 2, "mẫu")], ["Mẫu số có đổi không", "Shopee 50% → 92%", s(b, 2, 4.3)], ["Nghịch lý Simpson", "tách kênh: cả hai đều giảm", w(b, 2, "nghịch")]];
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 36, height: 660, boxSizing: "border-box" }}>
          <div style={{ font: `600 34px/1.5 ${FONT}` }}>Tỷ lệ chốt tháng này: <b>21%</b>, tháng trước 18%.</div>
          <Pop at={w(b, 1, "số")} style={{ position: "relative", marginTop: 20, display: "flex", justifyContent: "flex-end" }}><UserBubble>Số này có đúng không?</UserBubble></Pop>
          <Pop at={s(b, 2)} style={{ position: "relative", marginTop: 22, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, padding: "10px 34px" }}>{it.map(([t, d, a], i) => <Pop key={t} at={a} style={{ position: "relative", display: "flex", alignItems: "center", height: 94, borderTop: i ? `1px solid ${C.line}` : undefined, font: `600 34px ${FONT}` }}><span style={{ width: 60, color: i > 1 ? AMBER : EMERALD, font: `800 40px ${FONT}` }}>{i > 1 ? "!" : "✓"}</span><span style={{ flex: 1 }}>{t}</span><span style={{ color: i > 1 ? "#B45309" : C.ink3, font: `700 30px ${FONT}` }}>{d}</span></Pop>)}</Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Pop at={t3} style={{ left: 420, top: 270 }}><Person size={420} shirt={SKY} look="short" mood="happy" /></Pop>
        <Pop at={t3 + 6} style={{ left: 930, top: 250, width: 560 }}><Card style={{ padding: 44, height: 460, boxSizing: "border-box" }}><div style={{ font: `700 38px ${FONT}` }}>Báo cáo gửi sếp</div>{[1, 0.8, 0.92, 0.6].map((q, i) => <div key={i} style={{ height: 22, borderRadius: 11, width: `${q * 100}%`, background: C.bg2, marginTop: 28 }} />)}<div style={{ marginTop: 40 }}><Tag color={C.ok} bg="#ECFDF5" size={36}>đã đọc lại</Tag></div></Card></Pop>
      </Phase>
      <Phase from={t4}>
        <Mid at={t4} top={130} size={50}>Nó chỉ thấy <Acc>cái có trong dữ liệu</Acc></Mid>
        <Pop at={s(b, 5)} style={{ left: 330, top: 270, width: 580 }}><Card style={{ padding: 40, height: 430, boxSizing: "border-box", textAlign: "center" }}><div style={{ display: "grid", placeItems: "center", filter: "grayscale(1)", opacity: 0.6 }}><Person size={260} shirt="#94A3B8" look="bob" mood="sick" /></div><div style={{ font: `700 42px ${FONT}`, marginTop: 24 }}>người đã bỏ đi</div></Card></Pop>
        <Pop at={w(b, 5, "tết")} style={{ left: 1000, top: 270, width: 580 }}><Card style={{ padding: 40, height: 430, boxSizing: "border-box", textAlign: "center" }}><div style={{ height: 260, width: 300, margin: "0 auto", background: "#DC2626", borderRadius: 34, display: "grid", placeItems: "center", font: `800 110px ${DISPLAY}`, color: "#FDE047" }}>Tết</div><div style={{ font: `700 42px ${FONT}`, marginTop: 24 }}>cái đứng sau</div></Card></Pop>
        <Pop at={s(b, 5, 2)} style={{ left: 0, right: 0, top: 750, textAlign: "center" }}><Tag size={42}>phần này là của bạn</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Năm tấm biển gỗ vô hiệu năm cái bẫy · nút CHỐT chờ đủ năm đèn ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t6 = s(b, 6), hoi = w(b, 6, "hỏi") - 4, du = hoi + 24, xanh = ti(f, du, 10);
  const Q: [React.ReactNode, React.ReactNode][] = [
    [<>Ai<br />đứng sau?</>, <div key="a" style={{ position: "relative", width: 190, height: 190 }}><Person size={190} shirt="#DC2626" look="short" mood="happy" /><svg width={190} height={190} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0 }}><path d="M31.5 27 Q29 9 50 8 Q71 9 68.5 27 Q50 16 31.5 27Z" fill="#991B1B" /><path d="M31 24 Q50 11 69 24" fill="none" stroke="#FACC15" strokeWidth={2.4} /></svg></div>],
    [<>Người<br />ở giữa?</>, <div key="b" style={{ position: "relative", width: 250, height: 190 }}><div style={{ position: "absolute", left: 0, top: 84 }}><Person size={106} shirt={SLATE} look="glasses" /></div><div style={{ position: "absolute", left: 146, top: 84 }}><Person size={106} shirt={ROSE} look="bun" /></div><div style={{ position: "absolute", left: 75, top: 146, width: 100, height: 44, background: C.acc, borderRadius: "8px 8px 0 0" }} /><div style={{ position: "absolute", left: 66, top: 28 }}><Person size={118} shirt={SKY} look="bob" mood="happy" /></div></div>],
    [<>Gấp đôi<br />thì làm gì?</>, <Cup key="c" size={220} so={<div style={{ ...TO(76, "#7C2D12"), lineHeight: 1 }}>×2</div>} />],
    [<>Ai không<br />có mặt?</>, <svg key="d" width={150} height={190} viewBox="0 0 150 190"><rect x={22} y={0} width={106} height={96} rx={16} fill="#38BDF8" /><rect x={96} y={0} width={32} height={96} rx={16} fill={TOI} opacity={0.14} /><rect x={10} y={100} width={130} height={30} rx={12} fill="#0284C7" /><path d="M28 130 V190 M122 130 V190" stroke="#7C4A1E" strokeWidth={14} /></svg>],
    [<>Tách ra còn<br />đúng không?</>, <svg key="e" width={230} height={180} viewBox="0 0 230 180"><path d="M88 0 L128 46 H106 V84 H70 V46 H48Z" fill={EMERALD} transform="translate(27 0)" /><path d="M115 90 L56 112 M115 90 L174 112" stroke="#8A817A" strokeWidth={8} strokeLinecap="round" />{[28, 146].map((x) => <path key={x} d={`M${x + 14} 104 h28 v36 h18 L${x + 28} 178 L${x - 4} 140 h18Z`} fill={ROSE} />)}</svg>],
  ];
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Năm cái bẫy, <Acc>năm câu hỏi</Acc></>} />
        <Khi den={s(b, 1) + 2} d={10}><Ng at={0} x={560} size={500} shirt={SKY} look="bob" mood="happy" /><Pop at={3} kieu="moc" style={{ left: 1080, top: DAT0 - 372 }}><Icon name="toolbox" size={380} /></Pop></Khi>
        {Q.map(([t, v], i) => { const at = s(b, 1 + i), x = 116 + i * 340; return <React.Fragment key={i}>
          {f >= at && <div style={{ position: "absolute", left: x, top: 0, width: 330, transform: `translateY(${-nay(f, at, 9) * 60}px)`, opacity: ti(f, at, 5) }}>
            <div style={{ position: "absolute", left: 154, top: 560, width: 22, height: 250, background: "linear-gradient(90deg,#D9A066,#A8703A)" }} />
            <div style={{ position: "absolute", left: 0, width: 330, top: 222, height: 190, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>{v}</div>
            <div style={{ position: "absolute", left: 4, width: 322, top: 410, height: 158, borderRadius: 18, background: "#C98B4B", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16), inset 0 8px 0 rgba(255,255,255,.22)", display: "grid", placeItems: "center", textAlign: "center", ...TO(i === 4 ? 47 : 52, "#fff"), lineHeight: 1.1 }}><div style={{ marginTop: -8 }}>{t}</div></div>
          </div>}
          <Pop at={2 + i * 4} kieu="moc" style={{ left: x + 25, top: DAT0 - 174, zIndex: 3 }}><Bay size={280} so={i + 1} k={0.86 * sap(f, at + 8)} /></Pop>
        </React.Fragment>; })}
      </Phase>
      <Phase from={t6} to={s(b, 7) - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Sắp <Acc>chốt việc gì</Acc> theo số?</>} steps={[[hoi, <>Hỏi đủ <Acc c="#047857">năm câu</Acc> đã</>]]} />
        <Len at={t6} d={20} style={{ left: 760, top: 250 }}><div style={{ position: "relative", width: 1000, height: 586 }}>
          <svg width={1000} height={586} style={{ position: "absolute", left: 0, top: 0 }}><path d="M70 90 H930 L1000 586 H0Z" fill="#7C8CA0" /><path d="M700 90 H930 L1000 586 H760Z" fill={TOI} opacity={0.12} /><rect x={70} y={0} width={860} height={190} rx={30} fill="#475569" /><path d="M96 24 H700" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.3} />
            {[0, 1, 2, 3, 4].map((i) => { const k = ti(f, hoi + i * 4, 9), x = 172 + i * 164; return <g key={i}><circle cx={x} cy={96} r={62} fill="#334155" /><circle cx={x} cy={96} r={50} fill="#64748B" /><circle cx={x} cy={96} r={50} fill="#34D399" opacity={k} /><path d={`M${x - 30} 78 Q${x - 22} 60 ${x - 4} 58`} stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} /><text x={x} y={117} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}` }} fill="#fff">{i + 1}</text></g>; })}
            <ellipse cx={500} cy={440} rx={270} ry={100} fill="#334155" /><path d="M280 380 V424 A220 80 0 0 0 720 424 V380Z" fill="#7F1D1D" /><path d="M280 380 V424 A220 80 0 0 0 720 424 V380Z" fill="#065F46" opacity={xanh} /><ellipse cx={500} cy={376} rx={220} ry={82} fill="#B45353" /><ellipse cx={500} cy={376} rx={220} ry={82} fill="#10B981" opacity={xanh} /><path d="M330 350 Q400 308 500 306" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.45} /><text x={500} y={410} textAnchor="middle" style={{ font: `800 104px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">CHỐT</text></svg>
        </div></Len>
        <Ng at={t6 + 2} x={190} size={500} shirt={SKY} look="bob" mood="neutral" moc={[[du, "happy"]]} raise />
      </Phase>
      <Phase from={s(b, 7)}><OutroCard at={s(b, 7)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Bẫy 1" },
  "02": { S: B02, tag: "Bẫy 2" },
  "03": { S: B03, tag: "Bẫy 3 và 4" },
  "04": { S: B04, tag: "Bẫy 5" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_BAY = LV.total;
export const LongBay = LV.Video;
