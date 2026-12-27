import React from "react";
import { nhac } from "./illus";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Note, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Roi, Bong, Dau, Dat, Quan, Xu, Den, ThungRac } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, GiayMau, Mac, May0, ToTien, Vo } from "./canh";
import TJ from "../../videos/hippo-vs-thu-nghiem/timings.json";
import BJ from "../../videos/hippo-vs-thu-nghiem/beats.json";
import { ti, pha, Khi } from "./mem";

/* BẢN DÀI "HiPPO hay thử xem" (slug hippo-vs-thu-nghiem). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ đã kiểm: 341/11.000 = 3,1%, 418/11.000 = 3,8%.
   Beat 04b: Semanio không chạy A/B test; xem ghi chú nguồn docs trong content.py.
   Ẩn dụ: hà mã đeo cà vạt là ý kiến của sếp; nút bấm to trên bàn họp; cán cân tin và biết; hai con rùa đua; cửa lò xo và cửa sắt. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "hippo-vs-thu-nghiem");
([["ba phẩy một phần trăm", "3,1%"], ["ba phẩy tám", "3,8%"], ["mười một nghìn", "11.000"], ["mười lăm phút", "15 phút"], ["Họp mười lăm phút", "Họp 15 phút"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const CAM = "#F97316", XANH = "#2563EB", DO = C.bad, LUC = "#047857", TOI = "#1C1008";
const SEP = { shirt: "#334155", look: "short" as const, tie: true }, CO = { shirt: CAM, look: "long" as const }, ANH = { shirt: XANH, look: "glasses" as const }, BA = { shirt: EMERALD, look: "curly" as const };
const kep = (v: number) => Math.min(1, Math.max(0, v));
const FULL: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/* ---------- đồ dùng riêng của bài ---------- */
/** hà mã ngồi, đeo cà vạt; noi 0..1 há miệng; mu: đội mũ thuyền trưởng */
const HaMa: React.FC<{ size?: number; noi?: number; vui?: boolean; mu?: boolean }> = ({ size = 600, noi = 0, vui, mu }) => {
  const f = useCurrentFrame(), nhay = f % 96 < 5, tho = Math.sin(f / 20) * 3, m = noi * (12 + Math.abs(Math.sin(f / 3.6)) * 26), D = "#5D5578", G = "#9189AE", S = "#BDB4D3";
  return <svg width={size} height={size} viewBox="0 0 600 600" style={{ display: "block", overflow: "visible" }}>
    <ellipse cx={300} cy={592} rx={270} ry={12} fill={TOI} opacity={0.14} />
    <path d="M300 236 C468 236 562 366 558 482 C556 562 504 590 300 590 C96 590 44 562 42 482 C38 366 132 236 300 236Z" fill={G} />
    <path d="M430 262 C520 310 561 398 558 482 C556 562 504 590 300 590 C250 590 208 588 174 584 C420 580 500 460 430 262Z" fill={TOI} opacity={0.13} />
    <ellipse cx={300} cy={474} rx={156} ry={108} fill={S} /><path d="M300 366 A156 108 0 0 1 300 582 A190 120 0 0 0 300 366Z" fill={TOI} opacity={0.07} />
    {[-1, 1].map((d) => <g key={d} transform={d > 0 ? "translate(600 0) scale(-1 1)" : undefined}><path d="M108 366 C54 420 72 506 158 500" stroke={G} strokeWidth={76} strokeLinecap="round" fill="none" /><path d="M74 420 C70 480 100 508 158 502" stroke={TOI} strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.18} transform="translate(8 26)" /><path d="M158 476 v14 M180 478 v14 M138 474 v14" stroke={D} strokeWidth={6} strokeLinecap="round" opacity={0.5} transform="translate(14 0)" /><ellipse cx={140} cy={566} rx={92} ry={32} fill="#A49CBF" /><path d="M54 576 A92 32 0 0 0 226 576 A110 30 0 0 1 54 576Z" fill={TOI} opacity={0.12} />{[92, 126, 160].map((x) => <ellipse key={x} cx={x} cy={580} rx={14} ry={10} fill="#E9E3F2" />)}</g>)}
    <path d="M268 322 H332 L348 356 L326 498 L300 526 L274 498 L252 356Z" fill={DO} /><path d="M300 322 H332 L348 356 L326 498 L300 526Z" fill={TOI} opacity={0.16} /><path d="M264 316 H336 L322 360 H278Z" fill="#991B1B" />
    <g transform={`translate(0 ${tho})`}>
      {[-1, 1].map((d) => <g key={d} transform={`${d > 0 ? "translate(600 0) scale(-1 1) " : ""}rotate(${Math.sin(f / 9) > 0.9 ? -8 : 0} 190 74)`}><ellipse cx={176} cy={54} rx={36} ry={40} fill={G} /><ellipse cx={178} cy={58} rx={19} ry={23} fill="#F0A9C4" /></g>)}
      <path d="M300 26 C410 26 452 96 446 172 L456 232 H144 L154 172 C148 96 190 26 300 26Z" fill={G} /><path d="M190 70 Q230 42 290 42" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.3} />
      <path d={`M190 244 H410 V${284 + m * 1.5} Q300 ${332 + m * 1.9} 190 ${284 + m * 1.5}Z`} fill={D} />{m > 4 && <><path d={`M214 262 H386 V${280 + m * 1.2} Q300 ${308 + m * 1.6} 214 ${280 + m * 1.2}Z`} fill="#7F1D1D" /><ellipse cx={300} cy={288 + m * 1.1} rx={58} ry={14 + m * 0.2} fill="#F0A9C4" /></>}
      <path d={`M104 ${212} C104 146 176 130 300 130 C424 130 496 146 496 212 C496 276 424 ${300} 300 ${300} C176 ${300} 104 276 104 212Z`} fill={S} transform={`translate(0 ${-m * 0.3})`} /><path d={`M452 154 C482 168 496 186 496 212 C496 276 424 300 300 300 C240 300 190 294 156 280 C330 290 450 250 452 154Z`} fill={TOI} opacity={0.1} transform={`translate(0 ${-m * 0.3})`} /><path d="M136 186 Q152 156 214 150" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.42} />
      <g transform={`translate(0 ${-m * 0.3})`}><ellipse cx={232} cy={182} rx={19} ry={13} fill={D} /><ellipse cx={368} cy={182} rx={19} ry={13} fill={D} /><path d={vui ? "M156 236 Q300 306 444 236" : "M160 252 Q300 280 440 252"} stroke={D} strokeWidth={9} strokeLinecap="round" fill="none" />{[238, 334].map((x) => <rect key={x} x={x} y={vui ? 262 : 262} width={28} height={30} rx={7} fill="#fff" />)}</g>
      {[226, 374].map((x) => <g key={x}><ellipse cx={x} cy={92} rx={33} ry={36} fill="#A49CBF" />{vui ? <path d={`M${x - 19} 100 Q${x} 72 ${x + 19} 100`} stroke="#292524" strokeWidth={9} strokeLinecap="round" fill="none" /> : nhay ? <path d={`M${x - 20} 98 Q${x} 108 ${x + 20} 98`} stroke="#292524" strokeWidth={8} strokeLinecap="round" fill="none" /> : <><ellipse cx={x} cy={96} rx={23} ry={25} fill="#fff" /><circle cx={x} cy={99} r={13} fill="#292524" /><circle cx={x + 5} cy={94} r={4.5} fill="#fff" /><path d={`M${x - 25} 92 A25 27 0 0 1 ${x + 25} 92Z`} fill="#847BA3" /></>}</g>)}
      {mu && <><path d="M170 44 Q160 -26 300 -30 Q440 -26 430 44Z" fill="#fff" /><path d="M360 -24 Q440 -14 430 44 H380Z" fill={TOI} opacity={0.1} /><path d="M176 30 H424 V60 H176Z" fill="#1E3A8A" /><path d="M168 58 Q300 92 432 58 Q424 92 300 96 Q176 92 168 58Z" fill="#172554" /><circle cx={300} cy={16} r={20} fill={AMBER} /></>}
    </g>
  </svg>;
};
/** nút bấm to có thân; an 0..1 đang bị nhấn */
const Nut: React.FC<{ c: string; w?: number; t?: string; an?: number }> = ({ c, w: W = 520, t = "Mua ngay", an = 0 }) => { const H = W * 0.27; return <div style={{ position: "relative", width: W, height: H + W * 0.055 }}><div style={{ position: "absolute", left: 0, right: 0, top: W * 0.055, height: H, borderRadius: H / 2, background: c, filter: "brightness(.66)" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: H, borderRadius: H / 2, background: c, transform: `translateY(${an * W * 0.04}px)`, boxShadow: `inset 0 ${H * 0.07}px 0 rgba(255,255,255,.34), inset 0 ${-H * 0.09}px 0 rgba(28,16,8,.13)`, textAlign: "center", whiteSpace: "nowrap", ...TO(H * 0.52, "#fff"), lineHeight: `${H * 0.96}px` }}>{t}</div></div>; };
/** cái nhấn: xuống rồi nảy lên quanh mốc */
const nhan = (f: number, a: number) => muot(f, a - 5, a, 0, 1) * (1 - muot(f, a + 2, a + 12, 0, 1));
/** bàn họp: mặt bàn ở y */
const BAN = 700;
const BanHop: React.FC<{ z?: number }> = ({ z = 3 }) => <svg width={1920} height={850} style={{ ...FULL, zIndex: z }}><path d="M112 740 H1808 V836 H112Z" fill="#7C4A21" /><path d="M112 740 H1808 V764 H112Z" fill={TOI} opacity={0.25} /><path d="M1490 740 H1808 V836 H1490Z" fill={TOI} opacity={0.12} />{[430, 780, 1140, 1490].map((x) => <path key={x} d={`M${x} 768 V836`} stroke={TOI} strokeWidth={5} opacity={0.2} />)}<rect x={100} y={BAN} width={1720} height={46} rx={18} fill="#C98B4E" /><rect x={112} y={BAN + 5} width={1696} height={10} rx={5} fill="#fff" opacity={0.32} /><rect x={100} y={BAN + 32} width={1720} height={14} rx={7} fill={TOI} opacity={0.16} /></svg>;
/** ghế sếp: lưng ghế da */
const Ghe: React.FC<{ x: number; y: number }> = ({ x, y }) => <svg width={420} height={330} viewBox="0 0 420 330" style={{ position: "absolute", left: x, top: y, overflow: "visible" }}><path d="M30 330 V84 Q30 8 110 8 H310 Q390 8 390 84 V330Z" fill="#6B3A2A" /><path d="M318 8 Q390 12 390 84 V330 H330 Q350 150 318 8Z" fill={TOI} opacity={0.2} /><path d="M58 330 V96 Q58 38 118 38 H302 Q362 38 362 96 V330Z" fill="#854D36" />{[[130, 110], [210, 110], [290, 110], [170, 180], [250, 180]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={9} fill="#4A2519" />)}<path d="M54 90 Q58 34 116 26 H230" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.25} /></svg>;
/** đồng hồ treo tường, quét đúng cung 15 phút theo k */
const DongHo: React.FC<{ size?: number; k: number }> = ({ size = 200, k }) => { const a = k * Math.PI / 2, X = 100 + Math.sin(a) * 70, Y = 100 - Math.cos(a) * 70; return <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><circle cx={100} cy={100} r={96} fill="#57504A" /><path d="M100 4 A96 96 0 0 1 100 196 A112 112 0 0 0 100 4Z" fill={TOI} opacity={0.22} /><circle cx={100} cy={100} r={80} fill="#fff" /><path d={`M100 100 V30 A70 70 0 0 1 ${X} ${Y}Z`} fill={DO} opacity={0.32} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 28 V38" stroke="#A8A29E" strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d="M100 100 L62 78" stroke="#292524" strokeWidth={11} strokeLinecap="round" /><path d={`M100 100 L${100 + Math.sin(a) * 62} ${100 - Math.cos(a) * 62}`} stroke={DO} strokeWidth={8} strokeLinecap="round" /><circle cx={100} cy={100} r={9} fill="#292524" /></svg>; };
/** người nhỏ trong đám đông */
const Nho: React.FC<{ c: string; size?: number }> = ({ c, size = 78 }) => <svg width={size} height={size * 1.28} viewBox="0 0 78 100" style={{ display: "block", overflow: "visible" }}><path d="M3 100 C3 66 20 54 39 54 C58 54 75 66 75 100Z" fill={c} /><path d="M50 55 C66 59 75 72 75 100 H56 Q62 74 50 55Z" fill={TOI} opacity={0.14} /><circle cx={39} cy={30} r={21} fill="#F3CFB3" /><path d="M18 30 C16 4 62 4 60 30 C52 18 34 22 18 30Z" fill="#3B2C28" /></svg>;
/** đám đông xếp từ hàng dưới lên */
const DamLen: React.FC<{ n: number; cot: number; o: number; mau: (i: number) => string; at: number; nhip: number }> = ({ n, cot, o, mau, at, nhip }) => { const f = useCurrentFrame(), H = Math.ceil(n / cot); return <svg width={cot * o} height={H * o} style={{ display: "block", overflow: "visible" }}>{Array.from({ length: n }, (_, i) => { const k = muot(f, at + i * nhip, at + i * nhip + 8, 0, 1); return k <= 0 ? null : <g key={i} transform={`translate(${(i % cot) * o + o / 2} ${(H - Math.floor(i / cot)) * o}) scale(${(o / 60) * k})`} fill={mau(i)}><circle cy={-41} r={11.5} /><path d="M-21 0 C-21 -20 -13 -27 0 -27 C13 -27 21 -20 21 0Z" /></g>; })}</svg>; };
/** kiện hàng đã mua */
const Kien: React.FC<{ c: string; w?: number }> = ({ c, w: W = 88 }) => <svg width={W} height={W * 0.5} viewBox="0 0 88 44" style={{ display: "block", overflow: "visible" }}><rect x={1} y={1} width={86} height={42} rx={7} fill={c} /><path d="M66 1 H80 a7 7 0 0 1 7 7 V36 a7 7 0 0 1 -7 7 H66Z" fill={TOI} opacity={0.15} /><rect x={36} y={1} width={16} height={42} fill="#fff" opacity={0.5} /><path d="M9 8 H30" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} /></svg>;
/** điện thoại đứng, trang bán hàng; nút đổi màu theo c */
const DT: React.FC<{ c: string; an?: number }> = ({ c, an }) => <div style={{ position: "relative", width: 316, height: 590, borderRadius: 46, background: "#292524", boxShadow: "inset -8px 0 0 rgba(255,255,255,.12)" }}><div style={{ position: "absolute", inset: 14, borderRadius: 34, background: "#fff", overflow: "hidden" }}><div style={{ height: 270, background: "#FCE7F3", display: "grid", placeItems: "center" }}><Icon name="serum" size={230} color={ROSE} /></div>{[1, 0.62].map((q) => <div key={q} style={{ height: 24, width: 232 * q, borderRadius: 12, background: "#DAD6D2", margin: "24px 0 0 28px" }} />)}<div style={{ position: "absolute", left: 20, top: 424 }}><Nut c={c} w={248} an={an} /></div></div></div>;

/* ---------- 00. Bàn họp cãi nhau về cái nút, sếp chốt; rồi bốn bục đố vui mà không ai trả lời được ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12);
  const ba = w(b, 6, "bá"), nga = swing(f, w(b, 5, "dựa"), 7, 70), tia = ti(f, ba - 2, 6) * (1 - ti(f, t7 - 2, 10));
  const c1 = w(b, 1, "cam"), c2 = w(b, 2, "xanh"), c3 = w(b, 3, "cam");
  const mau = f < c2 - 6 ? pha(f, c1 - 4, "#A8A29E", CAM) : f < c3 - 6 ? pha(f, c2 - 4, CAM, XANH) : pha(f, c3 - 4, XANH, CAM), thup = muot(f, t7 - 2, t7 + 14, 0, 74);
  return (
    <>
      <Phase from={0} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Họp 15 phút vì <Acc>một cái nút</Acc></>} steps={[[t8, <><Acc c={DO}>Xong.</Acc></>], [t7, <>Cả phòng <Acc c={DO}>im</Acc></>], [t5, <>Nói <Acc>xong…</Acc></>], [t3, <>Rồi <Acc>sếp nói…</Acc></>]]} />
        <Khi den={t3 + 1}><Pop at={0} kieu="treo" style={{ left: 865, top: 214 }}><DongHo size={190} k={muot(f, 6, t1 + 4, 0, 1)} /></Pop></Khi>
        {/* khí thế toả ra sau lưng sếp */}
        {tia > 0 && <svg width={1920} height={850} style={{ ...FULL, opacity: tia }}>{Array.from({ length: 34 }, (_, i) => { const g = (i / 34) * Math.PI * 2, d = 0.026 + 0.018 * ((i * 7) % 3), r1 = 0.6 + 0.05 * Math.sin(f / 2.1 + i * 2.3) + 0.07 * (i % 2), P = (r: number, a: number) => `${(900 + Math.cos(a) * 590 * r).toFixed(1)} ${(462 + Math.sin(a) * 246 * r).toFixed(1)}`; return <path key={i} d={`M${P(r1, g)} L${P(1, g - d)} L${P(1, g + d)}Z`} fill={i % 3 ? C.acc : AMBER} />; })}</svg>}
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${10 * nga}px) rotate(${-9 * nga}deg)`, transformOrigin: "960px 740px" }}>
          <Pop at={0} kieu="moc" style={{ left: 750, top: 420, width: 420, height: 330 }}><Ghe x={0} y={0} /></Pop>
          <Ng at={t3 - 2} x={715} y={226} size={490} {...SEP} moc={[[t5, "happy"]]} />
        </div>
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${thup}px)` }}>
          <Ng at={0} x={110} y={318} size={430} {...CO} raise={nhac(f, t1 - 4, t3)} moc={[[t2, "worried"], [t7, "blank"]]} />
          <Ng at={3} x={1390} y={318} size={430} {...ANH} raise={nhac(f, t2 - 4, t3)} moc={[[t1, "worried"], [t2, "neutral"], [t3, "worried"], [t7, "blank"]]} />
        </div>
        {/* bạn thực tập ló lên sau bàn */}
        <div style={{ position: "absolute", left: 1152, top: 380, width: 300, height: 322, overflow: "hidden" }}><div style={{ transform: `translateY(${52 + 290 * (1 - swing(f, t6 - 2, 13, 110)) + 300 * muot(f, t7, t7 + 10, 0, 1)}px)` }}><Ng at={t6 - 2} x={0} y={0} size={300} {...BA} mood="blank" moc={[[ba - 2, "happy"]]} /></div></div>
        <BanHop />
        <Khi tu={ba - 3} den={t7 + 2}><Bong at={ba - 3} x={1262} y={286} size={56} c={EMERALD}>bá khí…</Bong></Khi>
        <Pop at={2} kieu="moc" style={{ left: 680, top: BAN - 176, zIndex: 4 }}><Nut c={mau} w={560} an={Math.max(nhan(f, c1), nhan(f, c2), nhan(f, c3))} /></Pop>
        <Khi tu={t1} den={t3}><Bong at={t1} x={300} y={216} size={64} c={CAM}>Màu cam!</Bong></Khi>
        <Khi tu={t2} den={t3}><Bong at={t2} x={1210} y={216} size={64} c={XANH} duoi="phai">Màu xanh!</Bong></Khi>
        <Khi tu={w(b, 3, "cứ") - 2} den={t4}><Bong at={w(b, 3, "cứ") - 2} x={1110} y={216} size={70}>Cứ để cam!</Bong></Khi>
        <Khi tu={t4 - 1} den={t5 + 4}><Bong at={t4 - 1} x={1110} y={216} size={60}>10 năm nghề, tôi biết!</Bong></Khi>
        <Dau at={t8} x={1110} y={612} size={88} goc={-9}>CHỐT</Dau>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={88} base={<>Nhưng <Acc>khoan…</Acc></>} steps={[[t12, <>…<Acc c={DO}>kể cả sếp</Acc></>], [t11, <>Không <Acc c={DO}>ai cả</Acc></>], [t10, <>Ai biết màu nào <Acc>bán tốt hơn?</Acc></>]]} />
        {[CO, ANH, BA, SEP].map((p, i) => { const x = 110 + i * 432, a = i === 3 ? t12 : t11 + i * 3, k = muot(f, a, a + 14, 0, 1), lat = k > 0.5, sep = i === 3; return <React.Fragment key={i}>
          <Ng at={t9 + i * 2} x={x + 22} y={212} size={360} {...p} moc={[[t10, sep ? "neutral" : "worried"], [a, sep ? "worried" : "blank"]]} />
          <Pop at={t9 + i * 2} kieu="moc" style={{ left: x, top: 516, width: 404, height: 320, zIndex: 3 }}><svg width={404} height={320} style={FULL}><path d="M14 34 H390 L372 320 H32Z" fill={sep ? "#B45309" : "#5B21B6"} /><path d="M318 34 H390 L372 320 H306Z" fill={TOI} opacity={0.18} /><rect width={404} height={46} rx={14} fill={sep ? "#F59E0B" : C.acc} /><rect x={14} y={7} width={376} height={9} rx={4.5} fill="#fff" opacity={0.35} /></svg>
            <div style={{ position: "absolute", left: 46, top: 78, width: 312, height: 186, borderRadius: 24, background: lat ? DO : "#1E1B2E", boxShadow: "inset 0 0 0 9px rgba(255,255,255,.16)", transform: `scaleY(${Math.abs(Math.cos(k * Math.PI)).toFixed(3)})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, ...TO(92, "#fff") }}>{lat ? "Chịu" : <>{[CAM, XANH].map((c) => <div key={c} style={{ width: 96, height: 58, borderRadius: 29, background: c, boxShadow: "inset 0 6px 0 rgba(255,255,255,.3)" }} />)}<span style={{ fontSize: 84 }}>?</span></>}</div></Pop>
        </React.Fragment>; })}
      </Phase>
    </>
  );
};

/* ---------- 01. Khối chữ HiPPO, ngồi trên cọc tiền, hà mã không ai đẩy nổi; bia phi tiêu bị trùm vải ---------- */
const Mai: React.FC<{ w?: number }> = ({ w: W = 60 }) => <svg width={W} height={W} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>{[0, 72, 144, 216, 288].map((g) => <g key={g} transform={`rotate(${g} 50 50)`}><path d="M50 48 C24 38 28 4 50 4 C72 4 76 38 50 48Z" fill="#FCD34D" /><path d="M50 48 C64 40 74 10 50 4 C72 4 76 38 50 48Z" fill="#D97706" opacity={0.35} /></g>)}<circle cx={50} cy={50} r={10} fill="#B45309" /></svg>;
const LiXi: React.FC<{ w?: number }> = ({ w: W = 220 }) => <svg width={W} height={W * 1.2} viewBox="0 0 220 264" style={{ display: "block", overflow: "visible" }}><rect width={220} height={264} rx={18} fill="#DC2626" /><path d="M176 0 H202 a18 18 0 0 1 18 18 V246 a18 18 0 0 1 -18 18 H176Z" fill={TOI} opacity={0.16} /><path d="M0 18 A18 18 0 0 1 18 0 H202 A18 18 0 0 1 220 18 V40 Q110 124 0 40Z" fill="#B91C1C" /><path d="M0 40 Q110 124 220 40" stroke="#FCD34D" strokeWidth={6} fill="none" /><circle cx={110} cy={80} r={29} fill="#FBBF24" /><circle cx={110} cy={80} r={19} fill="none" stroke="#B45309" strokeWidth={4} opacity={0.6} /><text x={110} y={172} textAnchor="middle" style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#FDE68A">thưởng</text><text x={110} y={232} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#FDE68A">Tết</text></svg>;
const TamBia: React.FC = () => <svg width={620} height={620} viewBox="0 0 620 620" style={{ display: "block", overflow: "visible" }}><path d="M190 440 L120 616 M430 440 L500 616 M310 470 V606" stroke="#8A5527" strokeWidth={30} strokeLinecap="round" /><circle cx={310} cy={270} r={262} fill="#7C2D12" /><circle cx={310} cy={270} r={244} fill="#EF4444" /><circle cx={310} cy={270} r={190} fill="#fff" /><circle cx={310} cy={270} r={138} fill="#EF4444" /><circle cx={310} cy={270} r={86} fill="#fff" /><circle cx={310} cy={270} r={40} fill="#EF4444" /><path d="M310 8 A262 262 0 0 1 310 532 A310 310 0 0 0 310 8Z" fill={TOI} opacity={0.13} /><path d="M92 220 A226 226 0 0 1 220 66" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.4} /></svg>;
const Tieu: React.FC<{ a: number; x: number; y: number; c: string }> = ({ a, x, y, c }) => { const f = useCurrentFrame(); if (f < a) return null; const k = kep((f - a) / 9), cong = Math.sin(k * Math.PI) * 60, r = f > a + 9 ? Math.sin((f - a - 9) * 1.4) * 5 * Math.max(0, 1 - (f - a - 9) / 14) : 0; return <svg width={190} height={60} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 4, opacity: ti(f, a, 3), transform: `translate(${600 + (x - 600) * k - 180}px, ${540 + (y - 540) * k - cong - 30}px) rotate(${-12 + 18 * k + r}deg)`, transformOrigin: "180px 30px" }}><path d="M120 30 H182" stroke="#CBD5E1" strokeWidth={9} strokeLinecap="round" /><rect x={62} y={20} width={72} height={20} rx={10} fill="#334155" /><path d="M70 30 L18 2 L2 6 L26 30 L2 54 L18 58Z" fill={c} /><path d="M70 30 L26 30 L2 54 L18 58Z" fill={TOI} opacity={0.18} /></svg>; };
const Cup: React.FC<{ size?: number }> = ({ size = 300 }) => <svg width={size} height={size * 1.2} viewBox="0 0 200 240" style={{ display: "block", overflow: "visible" }}><path d="M46 36 H16 Q10 104 66 114 M154 36 H184 Q190 104 134 114" stroke="#D97706" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M40 14 H160 Q160 138 100 146 Q40 138 40 14Z" fill="#FBBF24" /><path d="M122 14 H160 Q160 138 100 146 Q134 96 122 14Z" fill={TOI} opacity={0.15} /><rect x={32} y={6} width={136} height={18} rx={9} fill="#FCD34D" /><path d="M56 38 Q58 88 76 112" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.6} /><path d="M88 142 H112 L118 184 H82Z" fill="#D97706" /><rect x={52} y={182} width={96} height={54} rx={9} fill="#57504A" /><rect x={66} y={196} width={68} height={24} rx={5} fill="#FCD34D" /></svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), tet = w(b, 4, "thưởng") - 4;
  const hp = w(b, 0, "hippo"), ngoi = w(b, 3, "ngồi"), day = w(b, 3, "khó") - 4, KH: [string, string][] = [["H", C.acc], ["i", SKY], ["P", ROSE], ["P", AMBER], ["O", EMERALD]];
  const vao = kep((f - t2 + 2) / 30), ex = 1 - (1 - vao) ** 2, lac = Math.sin(vao * Math.PI * 4) * 4 * (1 - vao), ep = (f < ngoi ? 0 : Math.sin(Math.min(1, (f - ngoi) / 7) * Math.PI) * 0.07 * (f < ngoi + 7 ? 1 : 0)) + (f >= t3 && f < t3 + 7 ? Math.sin(((f - t3) / 7) * Math.PI) * 0.04 : 0);
  const gang = f > day + 10 ? Math.sin((f - day) / 2) * 3 * ti(f, day + 10) * (1 - ti(f, t4 - 2)) : 0, ban = w(b, 6, "đoán");
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Có hẳn <Acc>một chữ</Acc> cho chuyện này</>} />
        <Ng at={0} x={430} y={210} size={400} {...BA} mood="neutral" moc={[[hp, "happy"]]} /><Ng at={3} x={1090} y={210} size={400} {...CO} mood="neutral" moc={[[hp + 3, "happy"]]} />
        {KH.map(([ch, c], i) => { const k = muot(f, hp - 10 + i * 2, hp + i * 2, 0, 1), lat = k > 0.5; return <Roi key={i} at={2 + i * 4} x={150 + i * 326} y={DAT0 - 312} cao={260} z={3}><div style={{ width: 312, height: 312, borderRadius: 40, background: c, boxShadow: "inset -26px 0 0 rgba(28,16,8,.15), inset 0 -26px 0 rgba(28,16,8,.13), inset 0 14px 0 rgba(255,255,255,.35)" }}><div style={{ position: "absolute", inset: 44, borderRadius: 26, background: "rgba(255,255,255,.94)", display: "grid", placeItems: "center", transform: `scaleX(${Math.abs(Math.cos(k * Math.PI)).toFixed(3)})`, ...TO(lat ? 200 : 150, lat ? c : "#D6D3D1"), lineHeight: 1 }}>{lat ? ch : "?"}</div></div></Roi>; })}
      </Phase>
      {/* người ngồi trên cọc tiền cao nhất */}
      <Phase from={t1} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Ý kiến của <Acc>người lương cao nhất</Acc></>} />
        {([[120, 2, BA], [540, 3, ANH], [980, 6, SEP]] as [number, number, typeof BA][]).map(([x, n, p], i) => <React.Fragment key={x}><Ng at={t1 + 4 + i * 3} x={x + 10} y={DAT0 - n * 48 - 350} size={350} {...p} mood={i === 2 ? "neutral" : "blank"} moc={i === 2 ? [[w(b, 1, "lương"), "happy"]] : []} />{Array.from({ length: n }, (_, j) => <Roi key={j} at={t1 + i * 3 + j * 2} x={x} y={DAT0 - (j + 1) * 48 - 14} cao={90} z={2 + n - j}><ToTien w={370} /></Roi>)}</React.Fragment>)}
        <Bong at={w(b, 1, "ý")} x={1320} y={226} size={88} c={CAM}>Cứ để cam!</Bong>
        <Note top={862}>HiPPO = Highest Paid Person’s Opinion · hình minh hoạ</Note>
      </Phase>
      {/* hà mã lạch bạch vào, ngồi phịch, hai người đẩy không nhúc nhích */}
      <Phase from={t2} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>HiPPO, đọc lên là <Acc>hà mã</Acc></>} steps={[[ngoi, <>Đã ngồi thì <Acc c={DO}>khó ai đẩy</Acc></>], [t3, <>To, <Acc>nặng</Acc></>]]} />
        <div style={{ position: "absolute", left: 1090, top: DAT0 - 616, zIndex: 5, transform: `translateX(${(1 - ex) * 900 + gang * 0.4}px) rotate(${lac}deg) scale(${1 + ep}, ${1 - ep})`, transformOrigin: "50% 100%" }}><HaMa size={620} vui={f > day + 26} />
          {/* bao lì xì thưởng Tết ôm trước bụng, bông mai cài tai */}
          <div style={{ position: "absolute", left: 195, top: 318, opacity: ti(f, tet, 5), transform: `translateY(${-nay(f, tet, 10) * 90}px) rotate(-4deg)` }}><LiXi w={230} /></div>
          <div style={{ position: "absolute", left: 128, top: 8, opacity: ti(f, t4 + 4, 5), transform: `scale(${swing(f, t4 + 4, 9, 150)})` }}><Mai w={104} /></div></div>
        {/* cánh mai rơi */}
        {f > t4 && [...Array(12)].map((_, i) => { const u = (((f - t4) / 95 + i * 0.37) % 1), x = 130 + ((i * 397) % 1000); return <div key={i} style={{ position: "absolute", left: x + Math.sin(u * 7 + i) * 34, top: 214 + u * 570, opacity: ti(f, t4) * Math.min(1, u * 6, (1 - u) * 6), transform: `rotate(${u * 300 + i * 50}deg)` }}><Mai w={30 + (i % 3) * 9} /></div>; })}
        <Khi tu={t4 + 10}><Bong at={t4 + 10} x={330} y={318} size={62} c={EMERALD} duoi="phai">Dạ, sếp cứ ngồi!</Bong></Khi>
        {f >= ngoi + 3 && [-1, 1].map((d) => [0, 1, 2].map((i) => { const k = muot(f, ngoi + 3, ngoi + 26 + i * 3, 0, 1); return <div key={`${d}${i}`} style={{ position: "absolute", left: 1400 + d * (290 + k * (60 + i * 34)) - 26, top: DAT0 - 40 - k * i * 26, width: 52 + i * 8, height: 40 + i * 6, borderRadius: 40, background: "#D6D3D1", opacity: 0.9 * (1 - k) }} />; }))}
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${gang}px)` }}>
          <Ng at={t2} x={650} size={370} {...BA} mood="neutral" chi={nhac(f, day, t4)} moc={[[t2 + 20, "happy"], [day + 8, "worried"], [t4 + 4, "happy"]]} z={4} />
          <Ng at={t2 + 4} x={190} size={370} {...CO} mood="neutral" chi={nhac(f, day + 5, t4 + 3)} moc={[[t2 + 24, "happy"], [day + 12, "worried"], [t4 + 8, "happy"]]} z={3} />
        </div>
      </Phase>
      {/* sếp phi tiêu, nhiều khi trúng; rồi tấm vải trùm bia */}
      <Phase from={t5} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Không phải <Acc>sếp dở</Acc></>} steps={[[t7, <>Cái dở: <Acc c={DO}>không ai kiểm được</Acc></>], [t6, <>10 năm nghề, <Acc c={LUC}>nhiều khi trúng thật</Acc></>]]} />
        <Ng at={t5} x={110} size={510} {...SEP} raise={nhac(f, t6 - 6, t7 - 6)} moc={[[t6, "happy"], [t7, "neutral"]]} />
        <Pop at={t5 + 2} kieu="moc" style={{ left: 1130, top: DAT0 - 616 }}><TamBia /></Pop>
        {([[-34, 28, CAM], [-66, -118, SKY], [16, -22, EMERALD], [-10, 46, AMBER]] as [number, number, string][]).map(([dx, dy, c], i) => <Tieu key={i} a={t6 + 6 + Math.round(((ban + 14 - t6) / 3) * i)} x={1440 + dx} y={490 + dy} c={c} />)}
        {(() => { const k = muot(f, t7 - 4, t7 + 18, 0, 1), g = swing(f, t7 + 14, 7, 90); return k <= 0 ? null : <div style={{ position: "absolute", left: 1130, top: 208, width: 640, height: 640, zIndex: 5, clipPath: `inset(-20px -40px ${100 - k * 100}% -40px)` }}><svg width={620} height={620} style={FULL}><path d={`M66 30 Q310 -34 554 30 L${604 + (1 - g) * 16} 560 Q560 600 520 566 Q470 612 420 568 Q364 614 310 570 Q256 614 200 568 Q150 612 100 566 Q60 600 ${16 - (1 - g) * 16} 560Z`} fill={C.acc} /><path d="M430 8 Q520 16 554 30 L604 560 Q560 600 520 566 Q500 584 476 590 Q500 300 430 8Z M190 40 Q170 330 150 588 L200 568 Q210 300 190 40Z M330 30 Q326 330 310 570 L366 594 Q372 300 330 30Z" fill={TOI} opacity={0.14} /><path d="M100 60 Q80 260 62 470" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.28} /></svg><div style={{ position: "absolute", left: 0, width: 620, top: 120, textAlign: "center", ...TO(330, "#fff"), lineHeight: 1 }}>?</div></div>; })()}
        <Khi tu={t7}><Ng at={t7 + 6} x={680} size={400} {...ANH} mood="worried" moc={[[t7 + 28, "blank"]]} /></Khi>
      </Phase>
      <Phase from={t8} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Trúng: <Acc c={LUC}>khen sếp giỏi</Acc></>} />
        <Pop at={t8} kieu="moc" style={{ left: 560, top: DAT0 - 150, width: 800, height: 150, zIndex: 2 }}><div style={{ height: 150, borderRadius: "22px 22px 0 0", background: C.acc, boxShadow: "inset 0 14px 0 rgba(255,255,255,.28), inset -26px 0 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(76, "#fff"), lineHeight: "156px" }}>SỐ 1</div></Pop>
        <Ng at={t8} x={600} y={DAT0 - 150 - 440} size={440} {...SEP} mood="happy" /><Pop at={t8 + 6} kieu="moc" style={{ left: 1050, top: DAT0 - 150 - 330 }}><Cup size={275} /></Pop>
        <Ng at={t8 + 2} x={110} size={390} {...CO} mood="happy" raise /><Ng at={t8 + 4} x={1410} size={390} {...ANH} mood="happy" raise />
        <GiayMau tu={t8 + 6} tat={t9 - 10} />
      </Phase>
      <Phase from={t9} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={88} base={<>Trật: <Acc c={DO}>đổ cho…</Acc></>} steps={[[w(b, 9, "đối"), <>Trật: đổ cho <Acc c={DO}>đối thủ</Acc></>], [w(b, 9, "mùa"), <>Trật: đổ cho <Acc c={DO}>mùa vụ</Acc></>]]} />
        <Ng at={t9} x={100} size={450} {...SEP} mood="worried" chi={nhac(f, w(b, 9, "đổ") - 4)} />
        <Pop at={t9 + 4} kieu="cuon" style={{ left: 830, top: 214 }}><May0 w={480} /></Pop>
        <svg width={1920} height={850} style={{ ...FULL, opacity: ti(f, t9 + 8) }}>{Array.from({ length: 24 }, (_, i) => { const q = ((f * 0.045 + i * 0.618) % 1); return <path key={i} d={`M${880 + (((i * 7) % 24) * 15.6)} ${440 + q * 330} l-8 34`} stroke="#38BDF8" strokeWidth={9} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}</svg>
        <Pop at={w(b, 9, "mùa") - 9} kieu="moc" style={{ left: 850, top: DAT0 - 130, width: 420, height: 130, zIndex: 3 }}><div style={{ height: 130, borderRadius: "18px 18px 0 0", background: "#0369A1", boxShadow: "inset 0 10px 0 rgba(255,255,255,.25)", textAlign: "center", ...TO(76, "#fff"), lineHeight: "126px" }}>mùa vụ</div></Pop>
        <Pop at={w(b, 9, "đối") - 4} kieu="moc" style={{ left: 1320, top: DAT0 - 392, width: 490 }}><Quan size={490} c={DO} /><div style={{ position: "absolute", left: 30, top: -76, width: 430, height: 118, borderRadius: 18, background: DO, boxShadow: "inset 0 9px 0 rgba(255,255,255,.28), inset 0 -10px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(74, "#fff"), lineHeight: "110px" }}>đối thủ</div></Pop>
      </Phase>
      {/* cuốn sổ bài học vẫn trắng, giăng mạng nhện */}
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={88} base={<>Chẳng ai <Acc c={DO}>học được gì</Acc></>} />
        <Ng at={t10} x={100} size={380} {...CO} mood="blank" /><Ng at={t10 + 2} x={1440} size={380} {...ANH} mood="blank" />
        <Pop at={t10} kieu="moc" style={{ left: 470, top: 266, width: 980, height: 570 }}><svg width={980} height={570} viewBox="0 0 980 570" style={{ overflow: "visible" }}><path d="M0 40 H980 V570 H0Z" fill="#7C2D12" /><path d="M20 22 Q250 -6 490 40 Q730 -6 960 22 V546 Q730 520 490 556 Q250 520 20 546Z" fill="#FFFDF6" /><path d="M490 40 Q730 -6 960 22 V546 Q730 520 490 556Z" fill={TOI} opacity={0.05} /><path d="M490 40 V556" stroke="#D9CBB2" strokeWidth={7} />{[180, 260, 340, 420].map((y) => <path key={y} d={`M80 ${y} Q250 ${y - 18} 430 ${y + 6} M550 ${y + 6} Q730 ${y - 18} 900 ${y}`} stroke="#E4DAC5" strokeWidth={7} strokeLinecap="round" fill="none" />)}<text x={250} y={124} textAnchor="middle" style={{ font: `800 74px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>Bài học</text>
          <g stroke="#A8A29E" strokeWidth={5} fill="none" opacity={ti(f, t10 + 6, 14)}><path d="M960 22 L640 60 M960 22 L700 250 M960 22 L820 350 M960 22 L950 380" /><path d="M860 34 Q862 80 878 96 Q900 124 955 130 M770 44 Q776 130 812 154 Q850 212 953 236 M690 54 Q700 200 752 206 Q800 306 951 336" /></g></svg>
          {(() => { const y = 250 + Math.sin(f / 11) * 26; return <svg width={120} height={420} style={{ position: "absolute", left: 690, top: 60, overflow: "visible", opacity: ti(f, t10 + 10) }}><path d={`M60 0 V${y}`} stroke="#A8A29E" strokeWidth={4} /><g transform={`translate(60 ${y + 24})`}><path d="M-18 -6 L-48 -26 M-20 4 L-54 4 M-18 12 L-44 34 M18 -6 L48 -26 M20 4 L54 4 M18 12 L44 34" stroke="#292524" strokeWidth={6} strokeLinecap="round" /><circle r={27} fill="#44403C" /><circle cx={-9} cy={4} r={6} fill="#fff" /><circle cx={9} cy={4} r={6} fill="#fff" /></g></svg>; })()}</Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Gỡ nút dây rối; chia khách hai nửa; hai chồng hàng; cán cân tin và biết ---------- */
/** cán cân lớn: nghieng −1 trái nặng … 1 phải nặng */
const Can: React.FC<{ nghieng: number; trai?: React.ReactNode; phai?: React.ReactNode; nt: string; np: string }> = ({ nghieng, trai, phai, nt, np }) => {
  const a = (nghieng * 9 * Math.PI) / 180, L = 470, cx = 960, cy = 346, DAI = 318;
  const dia = (sg: number, ch: React.ReactNode, t: string, c: string) => { const x = cx + sg * Math.cos(a) * L, y = cy + sg * Math.sin(a) * L; return <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${y}px)` }}><svg width={10} height={10} style={FULL}><path d={`M0 0 L-196 ${DAI} M0 0 L196 ${DAI}`} stroke="#A8A29E" strokeWidth={7} /></svg><div style={{ position: "absolute", left: -200, width: 400, top: 0, height: DAI + 6, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>{ch}</div><svg width={10} height={10} style={FULL}><path d={`M-226 ${DAI} H226 Q206 ${DAI + 92} 0 ${DAI + 92} Q-206 ${DAI + 92} -226 ${DAI}Z`} fill={c} /><path d={`M-226 ${DAI} H226 L222 ${DAI + 14} H-222Z`} fill="#fff" opacity={0.35} /><text y={DAI + 68} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">{t}</text></svg></div>; };
  return <><svg width={1920} height={850} style={FULL}><path d={`M${cx - 15} ${cy} h30 l16 460 h-62Z`} fill="#A8A29E" /><path d={`M${cx + 3} ${cy} h12 l16 460 h-22Z`} fill={TOI} opacity={0.18} /><rect x={cx - 180} y={DAT0 - 36} width={360} height={36} rx={14} fill="#57504A" /><path d={`M${cx - Math.cos(a) * L} ${cy - Math.sin(a) * L} L${cx + Math.cos(a) * L} ${cy + Math.sin(a) * L}`} stroke="#57504A" strokeWidth={26} strokeLinecap="round" /><circle cx={cx} cy={cy} r={30} fill={AMBER} /><circle cx={cx - 9} cy={cy - 9} r={8} fill="#fff" opacity={0.6} /></svg>{dia(-1, trai, nt, "#78716C")}{dia(1, phai, np, LUC)}</>;
};
/** quả cân gang có khắc biểu đồ hai cột 3,1 và 3,8 */
const QuaCan: React.FC = () => <svg width={330} height={300} viewBox="0 0 330 300" style={{ display: "block", overflow: "visible" }}><path d="M125 52 V40 a40 32 0 0 1 80 0 V52" stroke="#475569" strokeWidth={20} fill="none" /><path d="M66 52 H264 L318 276 Q320 298 298 298 H32 Q10 298 12 276Z" fill="#334155" /><path d="M214 52 H264 L318 276 Q320 298 298 298 H236Z" fill={TOI} opacity={0.25} /><path d="M80 68 L52 190" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.3} /><rect x={92} y={272 - 31 * 3.4} width={62} height={31 * 3.4} rx={8} fill="#60A5FA" /><rect x={176} y={272 - 38 * 3.4} width={62} height={38 * 3.4} rx={8} fill={CAM} /><path d="M72 274 H258" stroke="#CBD5E1" strokeWidth={7} strokeLinecap="round" /><text x={165} y={112} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">số liệu</text></svg>;
const PHE = [0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1], AO = [SKY, ROSE, AMBER, EMERALD, C.acc, "#64748B", "#EC4899"];
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13), t14 = s(b, 14);
  const roi = 1 - muot(f, t2 + 4, t3 - 6, 0, 1), day = Array.from({ length: 241 }, (_, i) => { const u = i / 240, e = Math.sin(u * Math.PI) ** 1.4 * roi, g = Math.PI * 2; return `${i ? "L" : "M"}${(706 + 508 * u + Math.sin(g * 5 * u + 0.6) * 190 * e).toFixed(1)} ${(742 + e * -250 + Math.cos(g * 7 * u) * 130 * e + Math.sin(f / 14 + u * 8) * 4).toFixed(1)}`; }).join(" ");
  const chia = w(b, 4, "hai") - 4, biet = w(b, 14, "biết"), tin = w(b, 14, "tin"), rot = muot(f, biet - 14, biet, 0, 1), nghieng = -1 + 1.95 * swing(f, biet, 8, 70);
  const dem = Math.round(muot(f, w(b, 7, "11"), w(b, 7, "11") + 24, 0, 110)) * 100;
  const chong = (n: number, a: number, x: number, c: string) => Array.from({ length: n }, (_, i) => { const at = a + i * 0.9, k = muot(f, at, at + 9, 0, 1), le = n > 31 && i >= 31, q = le ? muot(f, t11 + (i - 31) * 1.5, t11 + 12 + (i - 31) * 1.5, 0, 1) : 0; return k <= 0 ? null : <div key={i} style={{ position: "absolute", left: x + (i % 5) * 92, top: DAT0 - 156 - 46 - Math.floor(i / 5) * 47, transform: `translateY(${-60 * (1 - k) - 34 * q}px)`, opacity: k }}><Kien c={le ? `color-mix(in srgb, ${LUC} ${Math.round(q * 100)}%, ${c})` : c} /></div>; });
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Cách gỡ: <Acc>một câu nói</Acc></>} steps={[[t2, <>Hỏi: <Acc c={LUC}>làm sao biết ai đúng?</Acc></>], [t1, <>Đừng hỏi: <Acc c={DO}>ai đúng?</Acc></>]]} />
        <Ng at={0} x={100} size={420} {...CO} mood="worried" chi={1} moc={[[t2 + 20, "happy"]]} />
        <div style={{ position: "absolute", inset: 0, transform: "scaleX(-1)" }}><Ng at={0} x={100} size={420} {...ANH} mood="worried" chi={1} moc={[[t2 + 24, "happy"]]} /></div>
        <svg width={1920} height={850} style={{ ...FULL, zIndex: 3, opacity: ti(f, 2) }}><path d={day} fill="none" stroke="#92400E" strokeWidth={25} strokeLinejoin="round" strokeLinecap="round" /><path d={day} fill="none" stroke="#E0A458" strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" /><path d={day} fill="none" stroke="#92400E" strokeWidth={17} strokeDasharray="4 15" opacity={0.45} /></svg>
        <Pop at={t2 + 34} kieu="xoay" style={{ left: 800, top: 296 }}><Den size={320} /></Pop>
        <Khi den={t2 + 6}><Bong at={4} x={300} y={236} size={62} c={CAM}>Cam!</Bong><Bong at={8} x={1382} y={236} size={62} c={XANH} duoi="phai">Xanh!</Bong></Khi>
      </Phase>
      {/* đồng xu tung, khách tự tách làm hai nửa */}
      <Phase from={t3} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Rồi <Acc>thử!</Acc></>} steps={[[t6, <>Còn lại <Acc>y hệt nhau</Acc></>], [t5, <>Nửa này <Acc c="#C2410C">cam</Acc>, nửa kia <Acc c={XANH}>xanh</Acc></>], [t4, <>Chia hai nửa, <Acc>ngẫu nhiên</Acc></>]]} />
        <Khi den={t5}><Pop at={t3 + 2} kieu="xoay" style={{ left: 880, top: 212 }}><Xu size={160} flip={muot(f, t4, t5 - 8, 0, 2)} /></Pop></Khi>
        {PHE.map((p, i) => { const n = PHE.slice(0, i).filter((q) => q === p).length, a = chia + (i % 10) * 1.6, k = muot(f, a, a + 24, 0, 1), hg = Math.floor(i / 10), x0 = 534 + (i % 10) * 86, y0 = DAT0 - 100 - (3 - hg) * 106, x1 = (p ? 1392 : 104) + (n % 5) * 86, y1 = DAT0 - 100 - (3 - Math.floor(n / 5)) * 128, v = ti(f, t3 - 1 + (i % 10)); return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 2 + hg, opacity: v, transform: `translate(${x0 + (x1 - x0) * k}px, ${y0 + (y1 - y0) * k - Math.abs(Math.sin(k * Math.PI * 4)) * 10}px)` }}><Nho c={AO[(i * 3) % 7]} /></div>; })}
        <Pop at={t5 - 1} kieu="moc" style={{ left: 566, top: DAT0 - 590, zIndex: 7 }}><DT c={pha(f, w(b, 5, "cam") - 4, "#A8A29E", CAM)} an={nhan(f, w(b, 5, "cam"))} /></Pop>
        <Pop at={w(b, 5, "kia") - 8} kieu="moc" style={{ left: 1038, top: DAT0 - 590, zIndex: 7 }}><DT c={pha(f, w(b, 5, "xanh") - 4, "#A8A29E", XANH)} an={nhan(f, w(b, 5, "xanh"))} /></Pop>
        <Chu at={t6} x={960} y={430} w={160} size={170} c={C.acc}>=</Chu>
      </Phase>
      {/* mỗi kiện hàng là 11 người mua: 31 kiện và 38 kiện */}
      <Phase from={t7} to={t12 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Mỗi bên <Acc>11.000 khách</Acc></>} steps={[[t11, <>Phần chênh: <Acc c={LUC}>do cái nút</Acc></>], [t10, <>Chỉ khác nhau <Acc>đúng cái nút</Acc></>], [t8, <>Bên nào <Acc>mua nhiều hơn?</Acc></>]]} />
        {([[XANH, 440, 31, t8, w(b, 8, "3,1"), "3,1%", "341", 0], [CAM, 1020, 38, t9, w(b, 9, "3,8"), "3,8%", "418", 1]] as [string, number, number, number, number, string, string, number][]).map(([c, x, n, a, so, pt, ng, i]) => <React.Fragment key={x}>
          <Pop at={t7 + i * 3} kieu="moc" style={{ left: x - 10, top: DAT0 - 156, zIndex: 3 }}><Nut c={c} w={480} an={Math.max(nhan(f, t10 + 8), nhan(f, t10 + 28), nhan(f, t11 + 26))} /></Pop>
          <Khi den={a + 10}><div style={{ position: "absolute", left: x + 10, top: DAT0 - 156 - 440 }}><DamLen n={110} cot={11} o={40} at={t7 + 6} nhip={0.25} mau={() => (i ? "#FDBA74" : "#93C5FD")} /></div></Khi>
          {chong(n, a + 2, x, c)}
          <Khi den={a + 4}><div style={{ position: "absolute", left: i ? 1530 : 90, width: 320, top: 440, textAlign: i ? "left" : "right", ...TO(100, c), fontVariantNumeric: "tabular-nums", opacity: ti(f, t7 + 6) }}>{dem.toLocaleString("vi-VN")}<div style={{ fontSize: 54, letterSpacing: "-.02em", color: C.ink2 }}>khách</div></div></Khi>
          <Pop at={so - 3} kieu="moc" style={{ left: i ? 1530 : 80, width: 330, top: 420, textAlign: i ? "left" : "right", ...TO(138, i ? "#C2410C" : c) }}>{pt}<div style={{ fontSize: 48, letterSpacing: "-.02em", color: C.ink2, marginTop: 4 }}>{ng} người mua</div></Pop>
        </React.Fragment>)}
        <Note top={862}>số minh hoạ · mỗi hình người 100 khách, mỗi kiện 11 người mua</Note>
      </Phase>
      {/* cán cân: bên tin, bên biết */}
      {/* trước cửa phòng sếp: tờ báo tin dữ khỏi phải nộp */}
      <Phase from={t12} to={t14 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t12} size={88} base={<>Lần này <Acc c={LUC}>sếp đúng</Acc></>} />
        <Pop at={t12} kieu="moc" style={{ left: 1350, top: DAT0 - 610, width: 470, height: 610 }}><svg width={470} height={610} style={FULL}><rect width={470} height={610} rx={18} fill="#7C4A21" /><path d="M430 0 H452 a18 18 0 0 1 18 18 V610 H430Z" fill={TOI} opacity={0.2} /><path d="M18 12 H400" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.3} /><rect x={34} y={116} width={402} height={494} fill="#FDE9B8" /><path d="M34 610 L84 560 H386 L436 610Z" fill="#E8B96B" /></svg><div style={{ position: "absolute", left: 52, top: 18, width: 366, height: 82, borderRadius: 14, background: "#FCD34D", boxShadow: "inset 0 7px 0 rgba(255,255,255,.4), inset 0 -8px 0 rgba(28,16,8,.13)", textAlign: "center", ...TO(58), lineHeight: "76px" }}>Phòng sếp</div><div style={{ position: "absolute", left: 40, top: 214 }}><HaMa size={390} vui /></div></Pop>
        <Pop at={t12 + 3} kieu="moc" style={{ left: 1112, top: DAT0 - 201 }}><ThungRac size={175} mo={muot(f, t13 + 4, t13 + 11, 0, 1) - muot(f, t13 + 26, t13 + 34, 0, 1)} /></Pop>
        {(() => { const k = muot(f, t13 + 3, t13 + 12, 0, 1), r = kep((f - t13 - 12) / 11), y = 230 * r * r; return <div style={{ position: "absolute", left: 1066, top: 366, width: 276, height: 290, opacity: ti(f, t12 + 3) * (1 - muot(f, t13 + 20, t13 + 23, 0, 1)), transform: `translateY(${y + 60 * k}px)` }}><div style={{ position: "absolute", inset: 0, opacity: 1 - ti(f, t13 + 8, 5), transform: `scale(${1 - 0.62 * k}) rotate(${14 * k}deg)` }}><div style={{ width: 276, height: 290, boxSizing: "border-box", borderRadius: 14, background: "#FFFDF6", boxShadow: "0 12px 26px -12px rgba(28,16,8,.5), inset 0 0 0 4px #E4DAC5", textAlign: "center", paddingTop: 44, ...TO(54) }}>Thưa sếp,<br /><span style={{ color: DO }}>sếp sai<br />rồi ạ</span></div></div><div style={{ position: "absolute", left: 78, top: 85, opacity: ti(f, t13 + 6, 5), transform: `rotate(${r * 120}deg)` }}><Vo size={120} /></div></div>; })()}
        <Ng at={t12} x={90} size={370} {...CO} mood="worried" moc={[[w(b, 12, "đúng"), "neutral"], [t13 + 2, "happy"]]} />
        <Ng at={t12 + 2} x={385} size={390} {...ANH} mood="worried" moc={[[w(b, 12, "đúng") + 3, "neutral"], [t13 + 5, "happy"]]} />
        <Ng at={t12 + 1} x={700} size={430} {...BA} mood="worried" cam={1 - muot(f, t13 + 16, t13 + 30, 0, 1)} moc={[[w(b, 12, "đúng") + 6, "neutral"], [t13 + 12, "happy"]]} z={3} />
      </Phase>
      <Phase from={t14}>
        <Dat y={DAT0} />
        <Dau0 at={t14} size={88} base={<>Nhưng <Acc>giờ thì…</Acc></>} steps={[[tin - 4, <>…chứ không phải <Acc c={DO}>tin là đúng</Acc></>], [biet - 6, <>Giờ cả phòng <Acc c={LUC}>biết</Acc> là đúng</>]]} />
        <Pop at={t14} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Can nghieng={nghieng} nt="tin" np="biết" trai={<HaMa size={318} vui={f < biet} />} phai={f < biet - 15 ? null : <div style={{ transform: `translate(${(1 - rot) * 560}px, ${-Math.sin(rot * Math.PI) * 60 - (1 - rot) * 40}px)`, opacity: ti(f, biet - 14, 4) }}><QuaCan /></div>} /></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Kính lúp rõ dần theo số khách; sáu năm lịch; hai tấm bảng khác hẳn; hai con rùa đua ---------- */
const CoLan: React.FC<{ size?: number; goc: number }> = ({ size = 150, goc }) => <svg width={size} height={size} viewBox="0 0 150 150" style={{ display: "block", overflow: "visible", transform: `rotate(${goc}deg)` }}><circle cx={75} cy={75} r={66} fill="#D6B27A" opacity={0.55} />{Array.from({ length: 11 }, (_, i) => <ellipse key={i} cx={75 + Math.cos(i * 1.7) * 12} cy={75 + Math.sin(i * 2.3) * 12} rx={62 - (i % 4) * 9} ry={34 + (i % 3) * 11} fill="none" stroke={i % 2 ? "#8A6330" : "#A9803F"} strokeWidth={5} transform={`rotate(${i * 33} 75 75)`} />)}</svg>;
const Rua: React.FC<{ c: string; di: number; w?: number; vui?: boolean }> = ({ c, di, w: W = 330, vui }) => { const p = di / 26, chan = (x: number, q: number) => <g transform={`rotate(${Math.sin(p + q) * 20} ${x} 150)`}><path d={`M${x - 20} 140 V186 a10 10 0 0 0 10 10 H${x + 18} a10 10 0 0 0 10 -10 V140Z`} fill="#84CC16" /><path d={`M${x + 8} 140 V196 H${x + 18} a10 10 0 0 0 10 -10 V140Z`} fill={TOI} opacity={0.14} /></g>; return <svg width={W} height={W * 0.62} viewBox="0 0 330 204" style={{ display: "block", overflow: "visible" }}><ellipse cx={150} cy={199} rx={130} ry={6} fill={TOI} opacity={0.14} />{chan(90, 2)}{chan(214, 0)}<path d="M28 152 L2 164 L30 168Z" fill="#84CC16" /><g transform={`translate(${Math.sin(p) * 4} 0)`}><path d="M236 150 Q266 146 262 96 Q262 50 298 50 Q330 52 330 88 Q330 120 300 122 Q300 170 246 172Z" fill="#A3E635" /><path d="M300 122 Q300 170 246 172 L244 160 Q284 150 284 118Z" fill={TOI} opacity={0.12} />{vui ? <path d="M298 80 q8 -11 16 0" stroke="#292524" strokeWidth={5} strokeLinecap="round" fill="none" /> : <><circle cx={306} cy={78} r={8} fill="#292524" /><circle cx={309} cy={75} r={2.6} fill="#fff" /></>}<path d="M306 100 Q318 104 326 96" stroke="#3F6212" strokeWidth={5} strokeLinecap="round" fill="none" /></g><path d="M20 160 Q18 24 142 20 Q262 24 262 160Z" fill={c} /><path d="M178 24 Q262 44 262 160 H204 Q226 80 178 24Z" fill={TOI} opacity={0.16} /><path d="M110 40 L172 40 L196 84 L172 128 H110 L86 84Z M86 84 L34 98 M110 128 L96 160 M172 128 L188 160 M196 84 L250 98 M110 40 L96 28 M172 40 L184 28" stroke="#fff" strokeWidth={7} strokeLinejoin="round" fill="#ffffff22" opacity={0.7} /><rect x={8} y={146} width={266} height={26} rx={13} fill="#FDE68A" /><rect x={8} y={160} width={266} height={12} rx={6} fill={TOI} opacity={0.12} />{chan(60, 0)}{chan(184, 2)}</svg>; };
const BangGia: React.FC<{ x: number; at: number; lat: number[]; mat: React.ReactNode[] }> = ({ x, at, lat, mat }) => { const f = useCurrentFrame(), i = lat.filter((a) => f >= a).length, ga = [...lat].map((a) => muot(f, a - 7, a + 7, 0, 1)).reduce((m, k) => m * Math.abs(Math.cos(k * Math.PI)), 1); return <Pop at={at} kieu="moc" style={{ left: x, top: 236, width: 600, height: 600 }}><svg width={600} height={600} style={FULL}><path d="M130 420 L80 596 M470 420 L520 596" stroke="#8A5527" strokeWidth={28} strokeLinecap="round" /></svg><div style={{ position: "absolute", left: 0, top: 0, width: 600, height: 440, transform: `scaleY(${ga.toFixed(3)})`, borderRadius: 34, background: "#C98B4E", boxShadow: "inset 0 12px 0 rgba(255,255,255,.28), inset -18px 0 0 rgba(28,16,8,.15)" }}><div style={{ position: "absolute", inset: 28, borderRadius: 20, background: "#FFFDF6", overflow: "hidden", display: "grid", placeItems: "center" }}>{mat[i]}</div></div></Pop>; };
const Mat: React.FC<{ bg: string; c: string; icon: React.ReactNode; children: React.ReactNode }> = ({ bg, c, icon, children }) => <div style={{ width: 544, height: 384, background: bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>{icon}<div style={{ textAlign: "center", whiteSpace: "nowrap", ...TO(68, c) }}>{children}</div></div>;
/** trang web bán hàng qua từng đợt thay giao diện */
const TrangWeb: React.FC<{ i: number }> = ({ i }) => { const vach = (x: number, y: number, W: number, c: string, h = 22) => <div style={{ position: "absolute", left: x, top: y, width: W, height: h, borderRadius: h / 2, background: c }} />; return <div style={{ position: "absolute", inset: 0, background: ["#fff", "#1E1B2E", "#FFE4E6", "#ECFDF5"][i], overflow: "hidden" }}>
  {i === 0 && <><div style={{ height: 66, background: "#A8A29E" }} />{vach(30, 22, 150, "#fff")}<div style={{ position: "absolute", left: 34, top: 100, width: 250, height: 290, background: "#E7E5E4", display: "grid", placeItems: "center" }}><Icon name="serum" size={220} color="#78716C" /></div>{vach(320, 120, 290, "#DAD6D2")}{vach(320, 162, 220, "#DAD6D2")}{vach(320, 204, 260, "#DAD6D2")}<div style={{ position: "absolute", left: 320, top: 280 }}><Nut c={CAM} w={290} /></div></>}
  {i === 1 && <><div style={{ position: "absolute", left: 228, top: 30, width: 200, height: 200, borderRadius: 100, background: "#4C1D95", display: "grid", placeItems: "center" }}><Icon name="serum" size={170} color="#A78BFA" /></div>{vach(178, 252, 300, "#fff", 26)}{vach(228, 292, 200, "#7C7697")}<div style={{ position: "absolute", left: 168, top: 330 }}><Nut c={XANH} w={320} /></div></>}
  {i === 2 && <>{[0, 1, 2].map((j) => <div key={j} style={{ position: "absolute", left: 26 + j * 208, top: 96, width: 188, height: 220, borderRadius: 26, background: "#fff", display: "grid", placeItems: "center" }}><Icon name="serum" size={160} color={[ROSE, AMBER, SKY][j]} /></div>)}<div style={{ height: 74, background: ROSE }} />{vach(228, 26, 200, "#fff")}<div style={{ position: "absolute", left: 168, top: 336 }}><Nut c={ROSE} w={320} /></div></>}
  {i === 3 && <><div style={{ position: "absolute", left: 0, top: 0, width: 656, height: 250, background: "#6EE7B7", display: "grid", placeItems: "center" }}><Icon name="serum" size={230} color={EMERALD} /></div>{vach(40, 278, 420, "#065F46", 30)}<div style={{ position: "absolute", left: 168, top: 330 }}><Nut c={LUC} w={320} /></div></>}
</div>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), thay = [w(b, 3, "thay"), w(b, 3, "ba"), w(b, 3, "lần") + 5];
  const can = w(b, 1, "cần"), ro = muot(f, can, can + 50, 0, 1), cho = w(b, 2, "chờ"), dung = w(b, 7, "hai") + 4, KH = { shirt: "#0F766E", look: "glasses" as const };
  /* quãng đường (px) của hai con rùa: ngày thứ 2 xanh nhỉnh hơn, tới đích cam thắng */
  const g1 = muot(f, t7 - 6, w(b, 7, "hai") + 6, 0, 1), g2 = muot(f, t8 - 4, t8 + 78, 0, 1), rx = 380 * g1 + 730 * g2, rc = 300 * g1 + 960 * g2, lx = 1900 - ((f - 4) * 15), fl = Math.max(0, f - 4) * 15;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Không phải shop nào <Acc c={DO}>cũng thử được</Acc></>} />
        <Pop at={0} kieu="moc" style={{ left: 110, top: DAT0 - 576 }}><Quan size={720} c={ROSE} /></Pop>
        <Ng at={3} x={900} size={480} {...KH} mood="neutral" moc={[[24, "worried"]]} />
        <div style={{ position: "absolute", left: 0, top: DAT0 - 152 - Math.abs(Math.sin(fl / 130)) * 40, transform: `translateX(${lx}px)`, zIndex: 4 }}><CoLan goc={-fl * 0.86} /></div>
      </Phase>
      {/* càng nhiều khách, kính càng rõ */}
      <Phase from={t1} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Chênh <Acc>nhỏ xíu</Acc> như vậy…</>} steps={[[can, <>…cần <Acc>11.000 khách</Acc> mỗi bên</>]]} />
        <Pop at={t1} kieu="moc" style={{ left: 110, top: 216, width: 860, height: 620 }}>
          <svg width={860} height={620} viewBox="0 0 860 620" style={{ overflow: "visible" }}><path d="M560 470 L790 604" stroke="#7C2D12" strokeWidth={64} strokeLinecap="round" /><path d="M560 456 L790 588" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.3} /><circle cx={340} cy={300} r={296} fill="#64748B" /><circle cx={340} cy={300} r={262} fill="#E0F2FE" /></svg>
          <div style={{ position: "absolute", left: 78, top: 38, width: 524, height: 524, borderRadius: "50%", overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, filter: ro < 0.99 ? `blur(${(28 * (1 - ro)).toFixed(1)}px)` : undefined }}><div style={{ position: "absolute", left: 96, bottom: 84, width: 150, height: 3.1 * 78, background: XANH, borderRadius: "14px 14px 0 0" }} /><div style={{ position: "absolute", left: 276, bottom: 84, width: 150, height: 3.8 * 78, background: CAM, borderRadius: "14px 14px 0 0" }} /><div style={{ position: "absolute", left: 70, right: 70, bottom: 76, height: 9, background: "#57504A", borderRadius: 5 }} /><div style={{ position: "absolute", left: 96, bottom: 260, width: 150, textAlign: "center", ...TO(60, "#fff") }}>3,1%</div><div style={{ position: "absolute", left: 276, bottom: 310, width: 150, textAlign: "center", ...TO(60, "#fff") }}>3,8%</div></div></div>
          <svg width={860} height={620} viewBox="0 0 860 620" style={FULL}><path d="M126 250 A226 226 0 0 1 270 92" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.75} /></svg>
        </Pop>
        <div style={{ position: "absolute", left: 1090, top: DAT0 - 600 }}><DamLen n={110} cot={11} o={60} mau={(i) => AO[(i * 3) % 7]} at={t1 + 4} nhip={(can + 48 - t1) / 110} /></div>
        <Note top={862}>số minh hoạ · mỗi hình 100 khách của một bên · ước tính ở độ tin cậy 95%, độ nhạy 80%</Note>
      </Phase>
      {/* mười khách mỗi ngày: chờ sáu năm, chủ shop mọc râu */}
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Shop mỗi ngày <Acc>10 khách</Acc></>} steps={[[cho, <>…chờ khoảng <Acc c={DO}>6 năm</Acc></>]]} />
        <Pop at={t2} kieu="moc" style={{ left: 90, top: DAT0 - 470 }}><Quan size={588} c={ROSE} /></Pop>
        {Array.from({ length: 10 }, (_, i) => <Pop key={i} at={t2 + 4 + i * 3} kieu="moc" style={{ left: 92 + i * 60, top: DAT0 - 100, zIndex: 3 }}><Nho c={AO[(i * 3) % 7]} size={78} /></Pop>)}
        <Ng at={t2 + 3} x={690} size={420} shirt="#0F766E" look="glasses" mood="neutral" moc={[[cho, "worried"], [cho + 34, "blank"]]} />
        <Khi tu={cho + 26} d={14}><div style={{ position: "absolute", left: 690, top: DAT0 - 420 }}><Person size={420} shirt="#0F766E" look="glasses" beard mood="blank" /></div></Khi>
        <Khi den={t3 + 3}>{Array.from({ length: 6 }, (_, i) => <Roi key={i} at={cho - 4 + i * 5} x={1130 + (i % 3) * 230} y={DAT0 - 262 * (Math.floor(i / 3) + 1)} cao={60} d={9} z={3}><div style={{ width: 216, height: 256, borderRadius: 22, background: "#fff", boxShadow: "0 12px 24px -12px rgba(28,16,8,.5), inset 0 0 0 4px #E7E5E4", overflow: "hidden", textAlign: "center" }}><div style={{ height: 78, background: DO, boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)", ...TO(50, "#fff"), lineHeight: "72px" }}>năm</div><div style={{ ...TO(150, C.ink), lineHeight: "170px" }}>{i + 1}</div></div></Roi>)}</Khi>
        {/* sáu năm sau, trang web đã thay giao diện ba lần */}
        <div style={{ position: "absolute", left: 1110, top: DAT0 - 590, width: 710, height: 590, opacity: ti(f, t3, 6), transform: `scaleY(${Math.min(1, swing(f, t3, 15, 110))})`, transformOrigin: "50% 100%" }}><svg width={710} height={590} style={FULL}><path d="M300 470 H410 L432 572 H278Z" fill="#64748B" /><path d="M300 470 H410 L415 496 H295Z" fill={TOI} opacity={0.25} /><rect x={190} y={562} width={330} height={28} rx={13} fill="#94A3B8" /><rect width={710} height={480} rx={30} fill="#26211F" /></svg><div style={{ position: "absolute", left: 27, top: 26, width: 656, height: 428, borderRadius: 14, overflow: "hidden" }}>{[0, 1, 2, 3].map((i) => { const k = i ? muot(f, thay[i - 1] - 3, thay[i - 1] + 7, 0, 1) : 1; return k <= 0 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 656, height: 428, transform: `translateY(${-428 * (1 - k)}px)` }}><TrangWeb i={i} /></div>; })}</div></div>
        <Note top={862}>22.000 khách chia 10 khách mỗi ngày · số minh hoạ</Note>
      </Phase>
      {/* hai tấm bảng: từ hai màu na ná tới hai lời chào khác hẳn */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Ít khách: <Acc c={DO}>đừng thử màu nút</Acc></>} steps={[[w(b, 5, "ưu") - 10, <>Đổi hẳn <Acc>ưu đãi</Acc></>], [w(b, 5, "lời") - 12, <>Đổi hẳn <Acc>lời chào hàng</Acc></>], [t5, <>Thử cái gì <Acc>khác hẳn</Acc></>]]} />
        <Ng at={t4} x={90} size={410} {...KH} mood="worried" moc={[[t5, "neutral"], [w(b, 5, "lời"), "happy"]]} />
        {[0, 1].map((i) => <BangGia key={i} x={i ? 1210 : 560} at={t4 + 2 + i * 3} lat={[t5 + 10 + i * 4, w(b, 5, "ưu") - 8 + i * 4]} mat={[
          <Nut key="a" c={i ? "#FB923C" : CAM} w={440} />,
          i ? <Mat key="b" bg="#DBEAFE" c="#1D4ED8" icon={<Icon name="clock" size={190} color={XANH} />}>Giao trong ngày</Mat> : <Mat key="b" bg="#FEF3C7" c="#92400E" icon={<Icon name="hand" size={190} color={AMBER} />}>Làm thủ công</Mat>,
          i ? <Mat key="c" bg="#DCFCE7" c={LUC} icon={<Icon name="serum" size={210} color={EMERALD} />}>Dùng thử 7 ngày</Mat> : <Mat key="c" bg="#FFE4E6" c="#BE123C" icon={<Icon name="money" size={200} />}>Giảm 50.000đ</Mat>]} />)}
        <Khi tu={w(b, 4, "đừng") - 1} den={t5 + 6}><Dau at={w(b, 4, "đừng")} x={1010} y={470} size={96}>NA NÁ</Dau></Khi>
        <Note top={862}>lời chào minh hoạ</Note>
      </Phase>
      {/* bậc thấp cần cả đám người mới thấy, bậc cao vài người là thấy */}
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Chênh lớn thì <Acc c={LUC}>cần ít khách hơn</Acc></>} />
        {([[120, 300, 326, 60, 10, "chênh nhỏ", "#57504A"], [1060, 150, 420, 8, 4, "chênh lớn", LUC]] as [number, number, number, number, number, string, string][]).map(([x, h1, h2, n, cot, t, c], i) => <React.Fragment key={x}>
          {[h1, h2].map((h, j) => <Pop key={j} at={t6 + i * 8 + j * 4} kieu="moc" style={{ left: x + j * 160, top: DAT0 - h, width: 150, height: h }}><div style={{ height: h, borderRadius: "16px 16px 0 0", background: j ? CAM : XANH, boxShadow: "inset -20px 0 0 rgba(28,16,8,.14), inset 0 12px 0 rgba(255,255,255,.3)" }} /></Pop>)}
          <Chu at={t6 + i * 8} x={x + 370} y={282} w={740} size={76} c={c}>{t}</Chu>
          <div style={{ position: "absolute", left: x + 340, top: DAT0 - Math.ceil(n / cot) * (i ? 96 : 44) }}><DamLen n={n} cot={cot} o={i ? 96 : 44} mau={(k) => AO[(k * 3) % 7]} at={t6 + 6 + i * 8} nhip={0.4} /></div>
        </React.Fragment>)}
        <Note top={862}>hình minh hoạ, không theo số đo</Note>
      </Phase>
      {/* hai con rùa đua: ngày thứ hai chưa nói lên gì */}
      <Phase from={t7}>
        <Dau0 at={t7} size={84} base={<>Mới 2 ngày, <Acc c={DO}>đừng vội dừng</Acc></>} steps={[[w(b, 8, "chờ") - 4, <>…rồi <Acc c={LUC}>chờ cho đủ</Acc></>], [t8, <>Tính trước <Acc>cần bao nhiêu khách</Acc></>]]} />
        <svg width={1920} height={850} style={FULL}><rect x={100} y={300} width={1720} height={536} rx={34} fill="#CDE9C9" /><rect x={100} y={462} width={1720} height={74} fill="#D9B98C" /><rect x={100} y={752} width={1720} height={84} rx={0} fill="#D9B98C" clipPath="inset(0 0 0 0 round 0 0 34px 34px)" /><path d="M100 536 H1820" stroke={TOI} strokeWidth={7} opacity={0.12} />{[[230, 392], [900, 360], [1130, 640], [420, 640], [1400, 420]].map(([x, y]) => <path key={x} d={`M${x} ${y} q8 -26 16 0 M${x + 14} ${y} q12 -34 20 0`} stroke="#6FB56B" strokeWidth={7} strokeLinecap="round" fill="none" />)}
          <path d="M790 300 V836" stroke={DO} strokeWidth={9} strokeDasharray="22 16" opacity={ti(f, w(b, 7, "hai") - 6)} />
          <g opacity={ti(f, t8 - 4)}>{Array.from({ length: 20 }, (_, i) => <React.Fragment key={i}><rect x={1590} y={300 + i * 26.8} width={27} height={26.8} fill={i % 2 ? "#292524" : "#fff"} /><rect x={1617} y={300 + i * 26.8} width={27} height={26.8} fill={i % 2 ? "#fff" : "#292524"} /></React.Fragment>)}</g></svg>
        <Pop at={w(b, 7, "hai") - 6} kieu="treo" style={{ left: 640, top: 226, width: 300, height: 88, zIndex: 3 }}><div style={{ height: 88, borderRadius: 20, background: DO, textAlign: "center", ...TO(56, "#fff"), lineHeight: "84px" }}>2 ngày</div></Pop>
        <Pop at={t8 - 4} kieu="treo" style={{ left: 1424, top: 226, width: 390, height: 88, zIndex: 3 }}><div style={{ height: 88, borderRadius: 20, background: LUC, textAlign: "center", ...TO(56, "#fff"), lineHeight: "84px" }}>đủ 11.000</div></Pop>
        <div style={{ position: "absolute", left: 130, top: 508 - 198, transform: `translateX(${rx}px)`, opacity: ti(f, t7 - 1), zIndex: 4 }}><Rua c={XANH} di={rx} w={320} /></div>
        <div style={{ position: "absolute", left: 130, top: 806 - 210, transform: `translateX(${rc}px)`, opacity: ti(f, t7 - 1), zIndex: 5 }}><Rua c={CAM} di={rc} w={340} vui={g2 > 0.9} /></div>
        <Khi tu={t7 + 12} den={t8 + 4}><Ng at={t7 + 12} x={1290} size={400} y={436} {...ANH} mood="happy" raise={nhac(f, dung - 2)} /><Bong at={dung} x={900} y={322} size={60} c={XANH} duoi="phai">Dừng! Xanh thắng</Bong></Khi>
        <Note top={862}>minh hoạ: ai dẫn trước lúc đầu chưa chắc dẫn ở cuối</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Cửa lò xo đi hai chiều, cửa sắt một chiều; hà mã cầm lái ---------- */
/** khung cửa rộng 480, cao 600, đặt chân ở mặt đất; bên trong sáng */
const KhungCua: React.FC<{ x: number; c: string; hai?: boolean; at: number }> = ({ x, c, hai, at }) => <Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - 610, width: 520, height: 610 }}><svg width={520} height={610} style={FULL}><rect width={520} height={610} rx={18} fill={c} /><path d="M476 0 H502 a18 18 0 0 1 18 18 V610 H476Z" fill={TOI} opacity={0.18} /><path d="M20 14 H440" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.35} /><rect x={44} y={112} width={432} height={498} fill="#FDE9B8" /><path d="M44 610 L150 540 H370 L476 610Z" fill="#E8B96B" /><path d={hai ? "M186 62 H334 M216 34 L186 62 L216 90 M304 34 L334 62 L304 90" : "M186 62 H334 M304 34 L334 62 L304 90"} stroke="#fff" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></Pop>;
/** người bước vào sau khung cửa: k 0 ở ngoài … 1 ở trong */
const QuaCua: React.FC<{ k: number; x0: number; x1: number; at: number; mood: "happy" | "neutral" | "worried"; p: { shirt: string; look: "glasses" | "bun" }; size?: number }> = ({ k, x0, x1, at, mood, p, size = 400 }) => { const di = kep(k / 0.62), sau = muot(k, 0.62, 1, 0, 1), sc = 1 - 0.2 * sau, x = x0 + (x1 - x0) * di; return <div style={{ position: "absolute", left: 0, top: 0, zIndex: k > 0.82 ? 2 : 6, transform: `translate(${x - size / 2}px, ${DAT0 - size - 26 * sau - Math.abs(Math.sin(k * Math.PI * 5)) * 9}px) scale(${sc})`, transformOrigin: `${size / 2}px ${size}px` }}><Pop at={at} kieu="moc" style={{ left: 0, top: 0 }}><Person size={size} {...p} mood={mood} /></Pop></div>; };
const Canh: React.FC<{ x: number; mo: number }> = ({ x, mo }) => <>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: x + 44 + i * 216, top: DAT0 - 250, width: 216, height: 200, zIndex: 4, transform: `scaleX(${1 - 0.86 * Math.abs(mo)})`, transformOrigin: i ? "100% 50%" : "0 50%" }}><svg width={216} height={200} style={FULL}><path d={i ? "M0 30 Q110 0 216 20 V200 H0Z" : "M0 20 Q106 0 216 30 V200 H0Z"} fill="#0F9D6E" /><path d="M0 174 H216 V200 H0Z" fill={TOI} opacity={0.16} />{[52, 92, 132].map((y) => <g key={y}><rect x={26} y={y} width={164} height={24} rx={8} fill={TOI} opacity={0.2} /><rect x={26} y={y} width={164} height={8} rx={4} fill="#fff" opacity={0.3} /></g>)}</svg></div>)}</>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), xam = w(b, 8, "tên") - 3, gach = muot(f, t9 + 16, t9 + 30, 0, 1);
  const vao = muot(f, t1 - 4, t1 + 40, 0, 1) - muot(f, t3 + 4, t3 + 46, 0, 1), lac = (a: number) => (f < a ? 0 : Math.sin((f - a) / 5) * 0.55 * Math.max(0, 1 - (f - a) / 34)), mo = Math.min(1, muot(f, t1 + 8, t1 + 22, 0, 1) - muot(f, t1 + 40, t1 + 52, 0, 1) + muot(f, t3 + 2, t3 + 10, 0, 1) - muot(f, t3 + 30, t3 + 42, 0, 1) + lac(t1 + 52) * lac(t1 + 52) + lac(t3 + 42) * lac(t3 + 42));
  const VD: [string, number, string][] = [["Tiêu đề", t2, SKY], ["Ảnh bìa", w(b, 2, "ảnh"), AMBER], ["Vị trí nút", w(b, 2, "vị"), ROSE]];
  const qua = muot(f, t9 - 8, t9 + 26, 0, 1), sap = muot(f, t9 + 28, t9 + 36, 0, 1), rung = f > t9 + 36 ? Math.sin((f - t9 - 36) * 1.5) * 5 * Math.max(0, 1 - (f - t9 - 36) / 14) : 0, doiTen = muot(f, t6 + 2, t6 + 16, 0, 1), rem = muot(f, t7, t7 + 20, 0, 1);
  const X2 = 1290, quyet = w(b, 11, "quyết"), lai = Math.sin(f / 16) * 10 + 150 * muot(f, quyet - 20, quyet + 14, 0, 1), song = Math.sin(f / 18) * 2.2;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Đừng đòi <Acc c={DO}>thử mọi thứ</Acc></>} steps={[[t4, <>Cái đó, <Acc c={LUC}>thử!</Acc></>], [t3, <>Sai thì <Acc>quay lại</Acc></>], [t1, <>Có cửa <Acc c={LUC}>đi hai chiều</Acc></>]]} />
        <KhungCua x={990} c="#065F46" hai at={0} />
        <QuaCua k={vao} x0={730} x1={1250} size={470} at={0} mood={f < t1 ? "neutral" : "happy"} p={{ shirt: C.acc, look: "glasses" }} />
        <Khi><Canh x={990} mo={mo} /></Khi>
        <Pop at={t2 - 12} kieu="moc" style={{ left: 330, top: 236, width: 30, height: 600 }}><div style={{ width: 30, height: 600, borderRadius: "14px 14px 0 0", background: "linear-gradient(90deg,#D9A066,#A8703A)" }} /></Pop>
        {VD.map(([t, a, c], i) => <Pop key={t} at={a - 3} kieu="treo" style={{ left: 104, top: 262 + i * 146, width: 480, height: 122, zIndex: 3 }}><svg width={480} height={122} style={FULL}><path d="M14 4 H420 L476 61 L420 118 H14 Q4 118 4 108 V14 Q4 4 14 4Z" fill={c} /><path d="M4 82 H455 L420 118 H14 Q4 118 4 108Z" fill={TOI} opacity={0.14} /><path d="M20 16 H410" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.4} /></svg><div style={{ position: "absolute", left: 0, width: 440, top: 0, textAlign: "center", ...TO(74, "#fff"), lineHeight: "116px" }}>{t}</div></Pop>)}
        <Pop at={w(b, 3, "mất") - 3} kieu="moc" style={{ left: 1545, top: DAT0 - 400, width: 270, textAlign: "center" }}><Icon name="stopwatch" size={270} color={EMERALD} /><div style={{ marginTop: 4, whiteSpace: "nowrap", ...TO(80, LUC) }}>5 phút</div></Pop>
        <Dau at={t4 + 2} x={1530} y={250} size={110} c={LUC} goc={-8}>THỬ</Dau>
      </Phase>
      {/* cửa sắt: qua rồi là sập */}
      <Phase from={t5} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Có cửa chỉ <Acc c={DO}>một chiều</Acc></>} steps={[[t9, <>Quay lại <Acc c={DO}>rất đắt</Acc></>], [t8, <>Xăm <Acc c={DO}>tên người yêu</Acc></>], [t7, <>Đóng <Acc c={DO}>một chi nhánh</Acc></>], [t6, <>Đổi <Acc c={DO}>tên thương hiệu</Acc></>]]} />
        <Khi den={t8 + 3}>
        <Pop at={t5} kieu="moc" style={{ left: 100, top: DAT0 - 520, width: 650, height: 520 }}><Quan size={650} c={AMBER} />
          <div style={{ position: "absolute", left: 88, top: 208, width: 474, height: 288, overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(180deg,#94A3B8 0 26px,#7B8BA1 26px 32px)", transform: `translateY(${-100 * (1 - rem)}%)`, display: "grid", placeItems: "center" }}><div style={{ background: DO, borderRadius: 16, padding: "8px 30px", transform: "rotate(-5deg)", ...TO(66, "#fff") }}>ĐÓNG CỬA</div></div></div>
          <div style={{ position: "absolute", left: 70, top: -18, width: 510, height: 122, borderRadius: 20, background: doiTen > 0.5 ? C.acc : "#92400E", boxShadow: "inset 0 9px 0 rgba(255,255,255,.26), inset 0 -10px 0 rgba(28,16,8,.16)", textAlign: "center", transform: `scaleY(${Math.abs(Math.cos(doiTen * Math.PI)).toFixed(3)})`, ...TO(76, "#fff"), lineHeight: "114px" }}>{doiTen > 0.5 ? "Tên mới" : "Tên cũ"}</div></Pop>
        </Khi>
        {/* xăm tên người yêu lên ngực, rồi… */}
        <Khi tu={t8 - 1}><Pop at={t8 - 1} kieu="moc" style={{ left: 90, top: DAT0 - 600, width: 600, height: 600 }}><Ng at={0} x={0} y={0} size={600} shirt="#F2C6A4" look="short" mood="happy" moc={[[t9 + 14, "worried"]]} /><svg viewBox="0 0 100 100" width={600} height={600} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, overflow: "visible" }}><path d="M37.6 68.4 C41 77.4 59 77.4 62.4 68.4" stroke="#F2C6A4" strokeWidth={3.4} fill="none" /><path d="M36 71.4 Q43 75.6 48 73.2 M64 71.4 Q57 75.6 52 73.2" stroke="#DDA67F" strokeWidth={1.1} strokeLinecap="round" fill="none" /><circle cx={29.5} cy={87} r={1.5} fill="#C98F67" /><circle cx={70.5} cy={87} r={1.5} fill="#C98F67" /><g opacity={ti(f, xam, 5)} transform={`translate(50 87) scale(${1 + 0.5 * (1 - swing(f, xam, 13, 170))}) translate(-50 -87)`}><path d="M50 98.6 C31 89 32.6 76.6 41 76.6 C46 76.6 49 80 50 82 C51 80 54 76.6 59 76.6 C67.4 76.6 69 89 50 98.6Z" fill="#DC2626" /><path d="M50 98.6 C69 89 67.4 76.6 59 76.6 C68 82 58 92 50 98.6Z" fill="#1C1008" opacity={0.18} /><text x={50} y={90.4} textAnchor="middle" style={{ font: `800 9.6px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">Lan</text></g><path d="M36 91 L64 83" stroke="#1E3A8A" strokeWidth={1.5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - gach} opacity={gach > 0 ? 1 : 0} /></svg></Pop></Khi>
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${rung}px)` }}>
          <KhungCua x={X2} c="#7F1D1D" at={t5} />
          <QuaCua k={qua} x0={985} x1={X2 + 260} size={470} at={t5 + 2} mood={f < t9 + 30 ? "neutral" : "worried"} p={{ shirt: "#0F766E", look: "bun" }} />
          <Khi tu={t5}><div style={{ position: "absolute", left: X2 + 44, top: DAT0 - 498, width: 432, height: 498, zIndex: 5, transform: `scaleX(${0.12 + 0.88 * sap})`, transformOrigin: "100% 50%" }}><svg width={432} height={498} style={FULL}><path fillRule="evenodd" d="M0 0 H432 V498 H0Z M92 92 V292 H340 V92Z" fill="#B91C1C" /><path d="M372 0 H432 V498 H372Z M0 440 H432 V498 H0Z" fill={TOI} opacity={0.16} /><path d="M14 10 H360" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /><rect x={80} y={80} width={272} height={224} rx={12} fill="none" stroke="#450A0A" strokeWidth={24} />{[154, 216, 278].map((x) => <path key={x} d={`M${x} 86 V298`} stroke="#94A3B8" strokeWidth={17} />)}{[[36, 36], [396, 36], [36, 462], [396, 462], [36, 250], [396, 250]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={10} fill="#FCA5A5" opacity={0.7} />)}</svg></div></Khi>
          <Pop at={w(b, 9, "đắt") - 3} kieu="treo" style={{ left: X2 + 100, top: DAT0 - 204, zIndex: 7 }}><Mac size={320} chu="rất đắt" c="#B45309" /></Pop>
        </div>
      </Phase>
      {/* thuyền trưởng hà mã: mắt nhìn số, tay cầm lái */}
      <Phase from={t10}>
        <Dau0 at={t10} size={84} base={<>Chỗ đó cần <Acc>10 năm nghề</Acc> của sếp</>} steps={[[quyet - 14, <>…nhưng <Acc>người phải quyết</Acc></>], [t11, <>Vẫn <Acc c={LUC}>nhìn số</Acc>…</>]]} />
        <div style={{ position: "absolute", left: 100, top: 216, width: 1720, height: 628, borderRadius: 34, overflow: "hidden", background: "linear-gradient(180deg,#CFEBFB,#EAF7FD 62%)" }}>
          <svg width={1720} height={628} style={FULL}><circle cx={1510} cy={110} r={66} fill="#FCD34D" />{[[130, 60, 1], [1130, 40, 0.8]].map(([x, y, k], i) => <path key={i} d="M0 60 a34 34 0 0 1 40 -40 a50 50 0 0 1 92 0 a36 36 0 0 1 40 40Z" fill="#fff" transform={`translate(${x + (f - t10) * 0.5} ${y}) scale(${k})`} />)}<path d="M1400 470 L1500 300 L1560 380 L1610 330 L1700 470Z" fill="#94A3B8" /><path d="M1500 300 L1560 380 L1540 470 H1470Z" fill={TOI} opacity={0.12} /><path d={`M-80 ${466} ${Array.from({ length: 26 }, () => "q20 -16 40 0 t41 0").join(" ")} V628 H-80Z`} fill="#7DC4E8" transform={`translate(${-(f * 0.8) % 80} 0)`} /></svg>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1720, height: 628, transform: `translateY(${Math.sin(f / 18 + 1) * 6}px) rotate(${song}deg)`, transformOrigin: "760px 560px" }}>
            <div style={{ position: "absolute", left: 610, top: 58 }}><HaMa size={390} mu vui={f > quyet} /></div>
            <div style={{ position: "absolute", left: 270, top: 232 }}><Person size={220} {...BA} mood="happy" /></div>
            <svg width={1720} height={628} style={FULL}><rect x={1128} y={300} width={26} height={150} fill="#8A5527" /><circle cx={1141} cy={226} r={122} fill="#57504A" /><circle cx={1141} cy={226} r={102} fill="#fff" /><circle cx={1141} cy={226} r={102} fill={EMERALD} opacity={0.24 * ti(f, t11)} />{[[-52, XANH, 62], [6, CAM, 76]].map(([dx, c, h]) => <rect key={dx} x={1141 + (dx as number)} y={262 - (h as number) * (0.4 + 0.6 * ti(f, t11, 16))} width={46} height={(h as number) * (0.4 + 0.6 * ti(f, t11, 16))} rx={7} fill={c as string} />)}<path d="M1070 264 H1212" stroke="#57504A" strokeWidth={7} strokeLinecap="round" /><text x={1141} y={310} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}` }} fill={C.ink}>số</text>
              <path d="M170 436 H1390 Q1360 610 1180 628 H380 Q220 610 170 436Z" fill="#B45309" /><path d="M170 436 H1390 L1382 470 H180Z" fill="#fff" opacity={0.85} /><path d="M1390 436 Q1360 610 1180 628 H980 Q1200 560 1240 436Z" fill={TOI} opacity={0.15} />
              <g transform={`translate(805 402) rotate(${lai})`}><circle r={82} fill="none" stroke="#7C4A21" strokeWidth={24} />{[0, 45, 90, 135].map((a) => <path key={a} d="M0 -122 V122" stroke="#9A5F2D" strokeWidth={15} strokeLinecap="round" transform={`rotate(${a})`} />)}<circle r={27} fill={AMBER} /><circle r={11} cx={-5} cy={-5} fill="#fff" opacity={0.5} /></g></svg>
          </div>
          <svg width={1720} height={628} style={FULL}><path d={`M-80 ${540} ${Array.from({ length: 26 }, () => "q20 -20 40 0 t41 0").join(" ")} V628 H-80Z`} fill="#38A3D8" transform={`translate(${-(f * 1.8) % 80} 0)`} /><path d={`M-80 ${590} ${Array.from({ length: 26 }, () => "q20 -16 40 0 t41 0").join(" ")} V628 H-80Z`} fill="#1F86BD" transform={`translate(${-(f * 2.6) % 80} 0)`} /></svg>
        </div>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={92} /></Pop>
        <Pop at={w(b, 0, "không")} style={{ left: 0, right: 0, top: 340, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={42}>không chia khách giùm bạn</Tag></Pop>
        <Pop at={s(b, 1)} style={{ left: 560, top: 470, width: 800 }}><Card style={{ padding: 36, display: "flex", alignItems: "center", gap: 34 }}><Icon name="monitor" size={130} color={SKY} /><div style={{ font: `700 42px/1.4 ${FONT}` }}>Ai thấy nút nào:<br /><span style={{ color: C.ink3 }}>việc của website, app</span></div></Card></Pop>
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        <Pop at={t2} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 36, height: 660, boxSizing: "border-box" }}>
          <Pop at={w(b, 3, "so")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>So tỷ lệ mua của nhóm nút cam với nhóm nút xanh</UserBubble></Pop>
          <Pop at={w(b, 3, "so") + 26} style={{ position: "relative", marginTop: 22, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, padding: "8px 34px" }}>{[["nhóm", "khách", "mua", "tỷ lệ"], ["nút cam", "11.000", "418", "3,8%"], ["nút xanh", "11.000", "341", "3,1%"]].map((r, i) => <div key={i} style={{ display: "flex", height: 78, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} 34px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((x, j) => <span key={j} style={{ flex: 1, color: i && j === 3 ? [CAM, XANH][i - 1] : undefined }}>{x}</span>)}</div>)}</Pop>
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 22, display: "flex", justifyContent: "flex-end" }}><UserBubble>Kết quả này tin được không?</UserBubble></Pop>
          <Pop at={s(b, 5)} style={{ position: "relative", marginTop: 20, font: `600 34px/1.5 ${FONT}` }}><span style={{ color: EMERALD, fontWeight: 800 }}>✓</span> Cỡ mẫu: 11.000 khách mỗi nhóm, hai nhóm bằng nhau.</Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        {([["Hỏi", "1 phút", C.acc, 90, s(b, 6)], ["Họp", "15 phút", "#D6D3D1", 1100, s(b, 6, 1.1)]] as [string, string, string, number, number][]).map(([t, d, c, W, at], i) => <React.Fragment key={t}><Pop at={at} style={{ left: 230, top: 240 + i * 150, width: 130, textAlign: "right", font: `700 48px ${FONT}` }}>{t}</Pop><div style={{ position: "absolute", left: 400, top: 232 + i * 150, height: 84, borderRadius: 20, background: c, width: W * lerp(f, at, at + 16, 0, 1) }} /><Pop at={at + 6} style={{ left: 400 + W + 26, top: 240 + i * 150, font: `800 52px ${DISPLAY}` }}>{d}</Pop></React.Fragment>)}
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 610, textAlign: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }}>Đổi hay không: <Acc>phòng họp chốt</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Lại bàn họp: một câu, hai nút, khách trả lời ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), hay = w(b, 0, "hay"), tach = muot(f, hay + 14, hay + 34, 0, 1);
  const dv = muot(f, hay - 24, hay - 6, 0, 1), m = ((Math.sin((f - 10) / 9) + 1) / 2) * (1 - dv) + dv;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Tuần này họp, <Acc>lại cãi?</Acc></>} steps={[[t2, <>Khách <Acc c={LUC}>trả lời giùm</Acc></>], [t1, <>Không ai <Acc c={LUC}>thua cả</Acc></>], [hay - 8, <>Thử nói <Acc>một câu</Acc></>]]} />
        <Ng at={0} x={110} y={318} size={430} {...CO} mood="worried" raise={nhac(f, 10, hay - 10)} moc={[[hay + 4, "neutral"], [t1, "happy"]]} />
        <Ng at={2} x={1390} y={318} size={430} {...SEP} mood="worried" raise={nhac(f, 18, hay - 10)} moc={[[hay + 8, "neutral"], [t1 + 3, "happy"]]} />
        <Ng at={4} x={735} y={250} size={450} shirt={C.acc} look="bob" mood="blank" moc={[[hay - 6, "happy"]]} />
        <BanHop />
        <Khi den={hay - 4}><Bong at={6} x={300} y={216} size={64} c={CAM}>Cam!</Bong><Bong at={16} x={1376} y={216} size={64} c={XANH} duoi="phai">Xanh!</Bong></Khi>
        <Bong at={hay - 2} x={1040} y={214} size={70} c={C.acc}>Hay mình thử xem?</Bong>
        {/* một nút giằng co tách thành hai nút */}
        <div style={{ position: "absolute", left: 0, top: BAN - 130, zIndex: 4, transform: `translateX(${730 - 210 * tach}px)`, opacity: ti(f, 1) }}><Nut c={`color-mix(in srgb, ${CAM} ${Math.round(m * 100)}%, ${XANH})`} w={400} /></div>
        <div style={{ position: "absolute", left: 0, top: BAN - 130, zIndex: 4, transform: `translateX(${730 + 210 * tach}px)`, opacity: ti(f, hay + 12, 6) }}><Nut c={XANH} w={400} /></div>
        {[...Array(5)].map((_, i) => <Roi key={i} at={t2 - 2 + i * 3} x={600 + (i % 3) * 94 - (i > 2 ? -47 : 0)} y={BAN - 128 - 48 * (i > 2 ? 2 : 1)} cao={60} z={5}><Kien c="#EA580C" /></Roi>)}
        {[...Array(3)].map((_, i) => <Roi key={i} at={t2 + 2 + i * 3} x={1000 + i * 94} y={BAN - 128 - 48} cao={60} z={5}><Kien c="#1D4ED8" /></Roi>)}
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "HiPPO" },
  "02": { S: B02, tag: "Thử xem" },
  "03": { S: B03, tag: "Đủ khách chưa" },
  "04": { S: B04, tag: "Hai loại cửa" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_HIPPO = LV.total;
export const LongHippo = LV.Video;
