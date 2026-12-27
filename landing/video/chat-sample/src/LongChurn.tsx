import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Big, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, muot, swing,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Doi } from "./hinh";
import { Bong, Cua, Dam, Dat, Dau, Lup, Num, Quan, Roi, Ten, ThungRac } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, Ro, ToTien, Vo } from "./canh";
import { Khi, ti } from "./mem";
import TJ from "../../videos/churn-prediction/timings.json";
import BJ from "../../videos/churn-prediction/beats.json";

/* BẢN DÀI "Churn prediction" (slug churn-prediction). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Chị Hà và mọi con số là minh hoạ. Hình xuyên suốt: nhịp mua vẽ như điện tâm đồ.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "churn-prediction");
([["một trăm hai mươi", "120"], ["sáu mươi hai", "62"], ["sáu mươi", "60"], ["bốn mươi bảy", "47"], ["ba mươi tám", "38"], ["hai mươi", "20"], ["ba mươi", "30"], ["một phẩy ba", "1,3"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/* ---------- đồ dùng riêng của bài ---------- */
const kep = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** vật cao sát tiêu đề: hiện dần và trồi lên êm, không nảy quá đích */
const Len: React.FC<{ at: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(); return f < at - 1 ? null : <div style={{ position: "absolute", ...style, opacity: ti(f, at - 1, 14), transform: `translateY(${muot(f, at - 1, at + 18, 44, 0)}px)` }}>{children}</div>; };
/** chuông: keu 0..1 là độ mạnh tiếng kêu, lắc quanh móc treo */
const Bell: React.FC<{ size?: number; keu?: number; c?: string }> = ({ size = 300, keu = 0, c = AMBER }) => {
  const f = useCurrentFrame(), a = Math.sin(f * 0.62) * 13 * keu;
  return <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible", display: "block" }}>
    <g fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" opacity={keu * (0.6 + 0.35 * Math.sin(f / 3))}>{[0, 1].map((i) => <path key={i} d={`M${26 - i * 22} ${54 - i * 8} Q${10 - i * 24} 88 ${26 - i * 22} ${120 + i * 8} M${174 + i * 22} ${54 - i * 8} Q${190 + i * 24} 88 ${174 + i * 22} ${120 + i * 8}`} />)}</g>
    <g transform={`rotate(${a} 100 14)`}><circle cx={100} cy={24} r={11} fill="none" stroke="#92400E" strokeWidth={8} /><circle cx={100 - a * 0.9} cy={166} r={16} fill="#92400E" /><path d="M100 34 C62 34 52 66 50 100 C49 124 42 134 32 148 H168 C158 134 151 124 150 100 C148 66 138 34 100 34 Z" fill={c} /><path d="M100 34 C138 34 148 66 150 100 C151 124 158 134 168 148 H128 C132 100 128 60 100 34Z" fill="#1C1008" opacity={0.15} /><path d="M72 60 Q62 84 62 112" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.55} /><rect x={26} y={146} width={148} height={14} rx={7} fill="#B45309" /></g>
  </svg>;
};
const Meo: React.FC<{ size?: number; buon?: number }> = ({ size = 190, buon = 0 }) => { const f = useCurrentFrame(); return <svg width={size} height={size} viewBox="0 0 120 120" style={{ display: "block", overflow: "visible" }}>
  <path d={`M92 104 Q${122 + Math.sin(f / 9) * 5} 96 ${112 + Math.sin(f / 9) * 9} 66`} stroke="#F59E0B" strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M24 30 L34 2 L56 20 Z M96 30 L86 2 L64 20 Z" fill="#F59E0B" /><path d="M31 22 L36 10 L47 19 Z M89 22 L84 10 L73 19 Z" fill="#FBCFE8" />
  <path d="M26 120 Q24 74 60 74 Q96 74 94 120Z" fill="#F59E0B" /><path d="M72 76 Q96 82 94 120 H76 Q86 96 72 76Z" fill="#1C1008" opacity={0.13} /><circle cx={60} cy={46} r={37} fill="#FBBF24" /><path d="M60 10 v14 M46 13 l4 12 M74 13 l-4 12" stroke="#D97706" strokeWidth={5} strokeLinecap="round" /><path d="M46 120 V104 M74 120 V104" stroke="#B45309" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
  <ellipse cx={46} cy={44} rx={5.4} ry={7} fill="#1C1917" /><ellipse cx={74} cy={44} rx={5.4} ry={7} fill="#1C1917" /><circle cx={48} cy={41.5} r={2} fill="#fff" /><circle cx={76} cy={41.5} r={2} fill="#fff" /><path d="M56 55 h8 l-4 5 Z" fill="#F472B6" /><path d={`M60 60 q-5 ${7 - 9 * buon} -11 ${3 + 3 * buon} M60 60 q5 ${7 - 9 * buon} 11 ${3 + 3 * buon}`} fill="none" stroke="#92400E" strokeWidth={2.8} strokeLinecap="round" /><path d="M28 54 h-16 M29 60 l-15 5 M92 54 h16 M91 60 l15 5" stroke="#92400E" strokeWidth={2.4} strokeLinecap="round" />
</svg>; };
/** bao thức ăn mèo */
const Bao: React.FC<{ size?: number }> = ({ size = 180 }) => <svg width={size} height={size * 1.25} viewBox="0 0 140 175" style={{ display: "block", overflow: "visible" }}><path d="M16 22 H124 L132 164 Q132 174 122 174 H18 Q8 174 8 164Z" fill="#0EA5E9" /><path d="M96 22 H124 L132 164 Q132 174 122 174 H92 Q110 96 96 22Z" fill="#1C1008" opacity={0.16} /><path d="M12 4 H128 V24 H12Z" fill="#0369A1" /><path d="M24 36 L20 150" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.45} /><circle cx={70} cy={92} r={40} fill="#fff" /><path d="M48 76 L52 56 L66 68 H74 L88 56 L92 76 Q96 112 70 112 Q44 112 48 76Z" fill="#F59E0B" /><circle cx={61} cy={86} r={4} fill="#1C1917" /><circle cx={79} cy={86} r={4} fill="#1C1917" /><path d="M66 95 h8 l-4 5Z" fill="#7C2D12" /></svg>;
const Thu: React.FC<{ w?: number; do0?: number; c?: string }> = ({ w: W = 180, do0 = 0, c = "#A78BFA" }) => <svg width={W} height={W * 0.68} viewBox="0 0 180 122" style={{ display: "block", overflow: "visible" }}><rect x={4} y={8} width={172} height={110} rx={12} fill={c} /><path d="M6 112 L70 56 M174 112 L110 56" stroke="#1C1008" strokeWidth={5} opacity={0.15} /><path d="M8 14 L90 78 L172 14 Q170 8 164 8 H16 Q10 8 8 14Z" fill="#fff" opacity={0.45} /><path d="M8 16 L90 80 L172 16" stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} strokeLinejoin="round" />{do0 > 0 && <g opacity={do0}><circle cx={168} cy={12} r={20} fill={C.bad} /><circle cx={168} cy={12} r={7} fill="#fff" /></g>}</svg>;
const Phieu: React.FC<{ w?: number; chu?: string }> = ({ w: W = 300, chu = "−20%" }) => <svg width={W} height={W * 0.5} viewBox="0 0 420 210" style={{ display: "block", overflow: "visible" }}><path d="M22 10 H398 Q410 10 410 22 V78 A27 27 0 0 0 410 132 V188 Q410 200 398 200 H22 Q10 200 10 188 V132 A27 27 0 0 0 10 78 V22 Q10 10 22 10Z" fill={ROSE} /><path d="M10 160 H410 V188 Q410 200 398 200 H22 Q10 200 10 188Z" fill="#1C1008" opacity={0.14} /><path d="M118 24 V186" stroke="#fff" strokeWidth={6} strokeDasharray="14 12" opacity={0.8} /><path d="M46 84 L84 126 M50 126 L80 84" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} /><text x={254} y={134} textAnchor="middle" style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">{chu}</text></svg>;
const Tuixach: React.FC = () => <svg width={140} height={150} viewBox="0 0 140 150" style={{ display: "block", overflow: "visible" }}><path d="M44 52 Q44 8 70 8 Q96 8 96 52" fill="none" stroke="#0369A1" strokeWidth={11} strokeLinecap="round" /><path d="M16 46 H124 L134 134 Q134 146 122 146 H18 Q6 146 6 134Z" fill={SKY} /><path d="M98 46 H124 L134 134 Q134 146 122 146 H94 Q110 96 98 46Z" fill="#1C1008" opacity={0.15} /><path d="M28 60 L22 124" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /></svg>;
const DongHo: React.FC<{ size?: number; f: number }> = ({ size = 200, f }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><circle cx={100} cy={100} r={96} fill={C.acc} /><path d="M100 4 A96 96 0 0 1 100 196 A120 120 0 0 0 100 4Z" fill="#1C1008" opacity={0.16} /><circle cx={100} cy={100} r={78} fill="#fff" />{[0, 90, 180, 270].map((a) => <path key={a} d="M100 32 V46" stroke="#57504A" strokeWidth={9} strokeLinecap="round" transform={`rotate(${a} 100 100)`} />)}<path d="M100 100 V62" stroke="#292524" strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 0.7} 100 100)`} /><path d="M100 100 V42" stroke={C.bad} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 8.4} 100 100)`} /><circle cx={100} cy={100} r={10} fill="#292524" /></svg>;
/** ống nghe điện thoại bàn */
const Nghe: React.FC<{ size?: number; c?: string }> = ({ size = 200, c = EMERALD }) => <svg width={size} height={size * 0.5} viewBox="0 0 200 100" style={{ display: "block", overflow: "visible" }}><path d="M10 54 Q8 12 100 12 Q192 12 190 54 L186 84 Q184 94 172 94 H146 Q134 94 134 82 V62 Q100 52 66 62 V82 Q66 94 54 94 H28 Q16 94 14 84Z" fill={c} /><path d="M134 62 V82 Q134 94 146 94 H172 Q184 94 186 84 L190 54 Q160 50 134 62Z M66 62 V82 Q66 94 54 94 H28 Q16 94 14 84 L12 70 Q40 60 66 62Z" fill="#1C1008" opacity={0.18} /><path d="M28 40 Q50 24 104 23" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.5} /></svg>;
const Sofa: React.FC<{ w?: number; c?: string }> = ({ w: W = 420, c = "#0EA5E9" }) => <svg width={W} height={W * 0.56} viewBox="0 0 420 236" style={{ display: "block", overflow: "visible" }}><path d="M66 200 V234 M354 200 V234" stroke="#78350F" strokeWidth={18} strokeLinecap="round" /><rect x={48} y={6} width={324} height={150} rx={40} fill={c} /><rect x={48} y={6} width={324} height={150} rx={40} fill="#1C1008" opacity={0.12} /><rect x={76} y={112} width={134} height={70} rx={20} fill={c} /><rect x={210} y={112} width={134} height={70} rx={20} fill={c} /><path d="M92 122 H190 M226 122 H324" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.4} /><rect x={62} y={168} width={296} height={46} rx={14} fill={c} /><rect x={62} y={190} width={296} height={24} rx={12} fill="#1C1008" opacity={0.18} /><rect x={6} y={78} width={78} height={136} rx={34} fill={c} /><rect x={336} y={78} width={78} height={136} rx={34} fill={c} /><path d="M390 86 Q414 96 414 130 V180 Q414 214 380 214 H372 Q398 160 390 86Z" fill="#1C1008" opacity={0.16} /><path d="M24 104 V160" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /></svg>;
const Tim: React.FC<{ size?: number; dap?: number }> = ({ size = 160, dap = 0 }) => <svg width={size} height={size * 0.92} viewBox="0 0 100 92" style={{ display: "block", overflow: "visible" }}><g transform={`translate(50 48) scale(${1 + 0.16 * dap}) translate(-50 -48)`}><path d="M50 88 Q4 56 6 28 Q10 4 32 6 Q44 8 50 20 Q56 8 68 6 Q90 4 94 28 Q96 56 50 88Z" fill={ROSE} /><path d="M50 88 Q96 56 94 28 Q90 4 68 6 Q90 40 50 88Z" fill="#1C1008" opacity={0.13} /><path d="M18 34 Q18 18 32 16" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.65} /></g></svg>;
/** nhịp đập: bật lên ở mỗi mốc rồi lắng */
const dap = (f: number, moc: number[]) => moc.reduce((a, t) => a + (f < t ? 0 : Math.exp(-(f - t) / 5) * Math.min(1, (f - t) / 2)), 0);
const Laptop: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "relative", width: 900, height: 566 }}><div style={{ position: "absolute", left: 60, top: 0, width: 780, height: 508, borderRadius: 28, background: "#292524" }} /><div style={{ position: "absolute", left: 82, top: 22, width: 736, height: 464, borderRadius: 12, background: "#FBFAF8", overflow: "hidden" }}>{children}</div><svg width={900} height={60} style={{ position: "absolute", left: 0, top: 506 }}><path d="M0 0 H900 V22 Q900 58 860 58 H40 Q0 58 0 22Z" fill="#94A3B8" /><path d="M0 26 H900 Q896 58 860 58 H40 Q4 58 0 26Z" fill="#1C1008" opacity={0.18} /><rect x={370} width={160} height={16} rx={8} fill="#64748B" /></svg></div>;

/* ---------- 00. Tàu đã chạy, cần cái chuông ở cửa ---------- */
const TauNho: React.FC<{ w: number; di: number }> = ({ w: W, di }) => <svg width={W} height={W * 0.24} viewBox="0 0 500 120" style={{ display: "block", overflow: "visible" }}>{[0, 1, 2].map((i) => { const x = i * 150; return <g key={i}><rect x={x} y={22} width={140} height={72} rx={12} fill={[C.acc, SKY, C.acc][i]} /><path d={`M${x} 70 H${x + 140} V82 Q${x + 140} 94 ${x + 128} 94 H${x + 12} Q${x} 94 ${x} 82Z`} fill="#1C1008" opacity={0.17} />{[14, 56, 98].map((q) => <rect key={q} x={x + q} y={34} width={30} height={26} rx={5} fill="#E0F2FE" />)}{[34, 106].map((q) => <g key={q} transform={`rotate(${di * 3} ${x + q} 98)`}><circle cx={x + q} cy={98} r={14} fill="#292524" /><path d={`M${x + q - 10} 98 h20`} stroke="#A8A29E" strokeWidth={5} /></g>)}</g>; })}<path d="M440 94 V36 Q440 22 454 22 H470 Q500 40 500 94Z" fill="#DC2626" /></svg>;
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), keu = w(b, 5, "kêu"), dom = w(b, 5, "dợm"), ch = w(b, 6, "churn"), khong = w(b, 4, "không");
  const di = (f - t3) * 5.2, bo = muot(f, khong, khong + 22, 0, 1), vo = muot(f, khong - 4, khong + 8, 0, 1), rung = f < keu ? 0 : 0.35 + 0.65 * muot(f, keu, keu + 60, 1, 0);
  const buoc = muot(f, dom - 14, dom + 16, 0, 1), R = swing(f, t5, 9, 90);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 90, borderRadius: 30, overflow: "hidden", background: "linear-gradient(#DBEAFE,#F8FAFC 70%)" }}><div style={{ position: "absolute", left: -100, top: -100 }}>
          <Doi top={360} /><div style={{ position: "absolute", left: 0, top: 588, width: 1920, height: 60, background: "#C7B9A5" }} /><svg width={1920} height={60} style={{ position: "absolute", left: 0, top: 590 }}>{Array.from({ length: 40 }, (_, i) => <rect key={i} x={i * 48} y={12} width={26} height={24} rx={3} fill="#7C5230" />)}<path d="M0 14 H1920 M0 32 H1920" stroke="#64748B" strokeWidth={7} /></svg>
          {/* tàu chở khách đi từ lâu: chỉ còn chạy khuất dần ở xa */}
          <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t3 - 6), transform: `translate(${1170 + di}px, 494px)` }}>{[0, 1, 2, 3].map((i) => { const q = ((f - t3) * 0.9 + i * 14) % 56; return <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 46, height: 46, borderRadius: 30, background: "#fff", opacity: 0.85 * (1 - q / 56) * Math.min(1, q / 8), transform: `translate(${400 - q * 4.6}px, ${-20 - q * 1.5}px) scale(${0.5 + q / 40})` }} />; })}<TauNho w={440} di={di} /></div>
          <div style={{ position: "absolute", left: 0, top: 690, width: 1920, height: 170, background: "#D6D0C8" }}><div style={{ height: 16, background: "#FBBF24" }} /><div style={{ height: 12, background: "#1C1008", opacity: 0.13 }} /></div></div></div>
        <Dau0 at={0} size={88} base={<>Báo cáo cuối tháng</>} steps={[[t3, <>Họ <Acc c={C.bad}>đi từ lâu rồi</Acc></>], [t2, <><Acc c={C.bad}>Gần như không</Acc></>], [t1, <>Đọc xong, <Acc>làm được gì?</Acc></>]]} />
        <Ng at={0} x={150} size={430} shirt={EMERALD} look="bob" mood="neutral" moc={[[w(b, 0, "không"), "worried"], [t2, "blank"]]} />
        <Pop at={3} kieu="cuon" style={{ left: 640, top: 236 }}><div style={{ position: "relative", width: 480, height: 590, boxSizing: "border-box", background: "#FFFDF6", border: "5px solid #D9C8A8", borderRadius: 20, textAlign: "center", paddingTop: 40, boxShadow: "0 18px 34px -16px rgba(28,16,8,.45)" }}><div style={{ width: 190, height: 14, borderRadius: 7, background: "#D9C8A8", margin: "0 auto 22px" }} /><div style={{ ...TO(210), lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, 8, w(b, 0, "120") + 16, 0, 120))}</div><div style={{ ...TO(66), opacity: ti(f, w(b, 0, "khách") - 6) }}>khách</div><div style={{ margin: "26px 34px 0", padding: "14px 0 18px", borderRadius: 18, background: "#FEE2E2", ...TO(54, C.bad), opacity: ti(f, w(b, 0, "sáu")) }}>6 tháng<br />không mua</div></div></Pop>
        <svg width={420} height={330} style={{ position: "absolute", left: 1290, top: 520, opacity: ti(f, 4) }}><path d="M50 210 V316 M370 210 V316" stroke="#57504A" strokeWidth={20} strokeLinecap="round" /><rect x={10} y={180} width={400} height={36} rx={12} fill="#B7793C" /><rect x={10} y={202} width={400} height={14} rx={7} fill="#1C1008" opacity={0.18} /><rect x={24} y={110} width={372} height={30} rx={12} fill="#C98B4B" /><path d="M60 130 V190 M360 130 V190" stroke="#57504A" strokeWidth={14} /></svg>
        <Note top={862} />
      </Phase>
      {/* cái chuông treo cửa */}
      <Phase from={t4}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Không cần <Acc c={C.bad}>danh sách đã đi</Acc></>} steps={[[w(b, 7, "bắt"), <>Bắt đầu bằng <Acc>một luật đơn giản</Acc></>], [ch, <><Acc>churn prediction</Acc></>], [t5, <>Cần <Acc c="#B45309">cái chuông</Acc> báo trước</>]]} />
        <Ng at={t4} x={110} size={410} shirt={EMERALD} look="bob" mood="neutral" moc={[[keu, "worried"], [t7, "happy"]]} />
        <Khi den={t5 + 8}><Pop at={t4} kieu="moc" style={{ left: 640, top: DAT0 - 322 }}><ThungRac size={280} mo={1} /></Pop>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${400 + 270 * bo}px, ${500 + 90 * bo * bo - Math.sin(bo * Math.PI) * 190}px) rotate(${-200 * bo}deg) scale(${1 - 0.25 * bo})`, opacity: ti(f, t4) * (1 - ti(f, khong + 20, 5)), width: 240, height: 300 }}><div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - vo, transform: `scale(${1 - 0.5 * vo})`, width: 240, height: 300, boxSizing: "border-box", background: "#FFFDF6", border: "5px solid #D9C8A8", borderRadius: 16, textAlign: "center", ...TO(96), paddingTop: 48 }}>120<div style={{ fontSize: 44, color: C.bad }}>đã đi</div></div><div style={{ position: "absolute", left: 40, top: 70, opacity: vo }}><Vo size={170} /></div></div></Khi>
        <Len at={t4 + 4} style={{ left: 1420, top: DAT0 - 592 }}><Cua size={370} c={C.acc} mo={0.18 + 0.42 * buoc} trong={<div style={{ width: 400, height: 600, background: "linear-gradient(#BFDBFE,#E0F2FE 60%,#86EFAC 60%)" }} />} /></Len>
        <div style={{ position: "absolute", left: 600, top: 226, opacity: ti(f, t5) }}><svg width={520} height={420} style={{ overflow: "visible" }}><rect width={520} height={30} rx={12} fill="#B7793C" /><rect y={18} width={520} height={12} rx={6} fill="#1C1008" opacity={0.2} /><path d="M260 28 V66" stroke="#57504A" strokeWidth={12} strokeLinecap="round" /></svg></div>
        {f >= t5 && <div style={{ position: "absolute", left: 670, top: 256, transformOrigin: "50% 8%", transform: `rotate(${(1 - R) * 46}deg)`, opacity: ti(f, t5, 6) }}><Bell size={380} keu={rung * ti(f, keu, 5)} /></div>}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${120 * buoc}px, ${-Math.abs(Math.sin(buoc * Math.PI * 2)) * 14}px)` }}><Ng at={t5 + 6} x={1090} size={360} shirt={SKY} look="curly" mood="neutral" moc={[[dom, "blank"]]} /></div>
        <Pop at={w(b, 7, "một")} kieu="treo" style={{ left: 690, top: 640, width: 340 }}><svg width={340} height={30} style={{ display: "block" }}><path d="M170 -30 V30" stroke="#57504A" strokeWidth={9} /></svg><div style={{ background: C.acc, borderRadius: 24, textAlign: "center", padding: "20px 0 28px", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.15)", ...TO(84, "#fff") }}>1 luật</div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Khách thưa dần: nhịp mua như nhịp tim ---------- */
const BUY = [0, 30, 60, 90, 128, 175], CAOD = [150, 150, 150, 150, 118, 84];
/** máy đo nhịp: mỗi lần mua là một nhịp, 1 ngày = PX điểm */
const PX = 5.75, MW = 1180;
const MayNhip: React.FC<{ upto: number; so?: number[] }> = ({ upto, so = [] }) => {
  const f = useCurrentFrame(), y0 = 250, X = (d: number) => 60 + d * PX, H = 440;
  let d = `M0 ${y0}`;
  BUY.forEach((q, i) => { const x = X(q), a = CAOD[i]; d += ` L${x - 22} ${y0} L${x - 11} ${y0 + 24} L${x} ${y0 - a} L${x + 13} ${y0 + 38 * (a / 150)} L${x + 24} ${y0}`; });
  d += ` L${MW} ${y0}`;
  return <svg width={MW} height={560} style={{ display: "block", overflow: "visible" }}><path d="M250 460 L220 556 M930 460 L960 556" stroke="#57504A" strokeWidth={22} strokeLinecap="round" /><rect x={-20} y={-20} width={MW + 40} height={H + 60} rx={36} fill="#44403C" /><rect x={-20} y={H} width={MW + 40} height={40} rx={20} fill="#1C1008" opacity={0.2} /><path d={`M20 -8 H${MW * 0.7}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.25} /><rect width={MW} height={H} rx={20} fill="#0F1F1C" /><defs><clipPath id="nhip"><rect x={0} y={0} width={Math.min(MW, X(upto) + 30)} height={H} /></clipPath><clipPath id="nhip0"><rect width={MW} height={H} rx={20} /></clipPath></defs>
    <g clipPath="url(#nhip0)">{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${i * 62} 0 V${H}`} stroke="#34D399" strokeWidth={2} opacity={0.12} />)}{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${i * 66 + 20} H${MW}`} stroke="#34D399" strokeWidth={2} opacity={0.12} />)}
      <g clipPath="url(#nhip)"><path d={d} fill="none" stroke="#34D399" strokeWidth={24} strokeLinejoin="round" opacity={0.18} /><path d={d} fill="none" stroke="#34D399" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" /></g></g><circle cx={Math.min(MW - 14, X(upto) + 30)} cy={y0} r={15} fill="#A7F3D0" /><circle cx={Math.min(MW - 14, X(upto) + 30)} cy={y0} r={28 + 4 * Math.sin(f / 4)} fill="#A7F3D0" opacity={0.25} />
    {BUY.slice(1).map((q, i) => so[i] === undefined ? null : <g key={q} opacity={ti(f, so[i])}><path d={`M${X(BUY[i]) + 16} 326 H${X(q) - 16}`} stroke={i < 3 ? "#A7F3D0" : i === 3 ? "#FDE047" : "#FB7185"} strokeWidth={7} strokeLinecap="round" /><path d={`M${X(BUY[i]) + 12} 312 v28 M${X(q) - 12} 312 v28`} stroke={i < 3 ? "#A7F3D0" : i === 3 ? "#FDE047" : "#FB7185"} strokeWidth={7} strokeLinecap="round" /><text x={(X(q) + X(BUY[i])) / 2} y={408} textAnchor="middle" style={{ font: `800 ${i < 3 ? 62 : 84}px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={i < 3 ? "#A7F3D0" : i === 3 ? "#FDE047" : "#FB7185"}>{q - BUY[i]}</text></g>)}
  </svg>;
};
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), deu = w(b, 2, "đều"), n38 = w(b, 3, "38"), n47 = w(b, 4, "47"), mo = w(b, 6, "không");
  const up = f < t3 ? muot(f, deu - 26, t3 - 8, -4, 92) : f < t4 ? muot(f, t3, n38 + 4, 92, 130) : muot(f, t4, n47 + 4, 130, 177), so = [deu + 10, deu + 24, deu + 38, n38 + 6, n47 + 6];
  const bap = dap(f, [0, 1, 2, 3].map((i) => deu - 20 + i * 24).concat([n38 + 2, n47 + 2])), nho = 1 - 0.36 * muot(f, t5 + 8, t5 + 26, 0, 1);
  const lien = muot(f, t8 + 4, t8 + 26, 0, 1), W4 = 390, XK = (i: number) => 180 + i * W4 + (i - 1.5) * 26 * (1 - lien), trot = muot(f, w(b, 8, "một") - 6, w(b, 8, "dốc") + 26, 0, 1), xx = 230 + 1290 * trot, DD = (x: number) => 430 + ((x - 180) / (W4 * 4)) * 300;
  return (
    <>
      {/* không ai biến mất trong một khung: mỗi lần quay lại xa hơn, mờ hơn */}
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Hiếm ai đi <Acc c={C.bad}>cái rụp</Acc></>} steps={[[t1, <>Họ <Acc c="#B45309">thưa dần</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 100, top: DAT0 - 464 }}><Quan size={600} c={C.acc} /></Pop>
        {[[615, 1], [860, 0.8], [1155, 0.55], [1510, 0.3]].map(([x, o], i) => <div key={x} style={{ position: "absolute", left: 0, top: 0, opacity: o }}><Ng at={i ? t1 - 10 + i * 9 : 2} x={x} size={300} shirt={ROSE} look="long" mood={i > 1 ? "blank" : "happy"} /></div>)}
        <Ten at={t1 + 8} d="M790 480 Q1200 350 1640 490" c="#B45309" net={14} />
      </Phase>
      {/* máy đo nhịp mua của chị Hà */}
      <Phase from={t2} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Chị Hà: đều <Acc>30 ngày</Acc> một lần</>} steps={[[mo - 8, <>Tin nhắn <Acc c={C.bad}>không mở nữa</Acc></>], [t5, <>Đơn <Acc c="#B45309">nhỏ lại</Acc></>], [n47 - 4, <>Lần sau, <Acc c={C.bad}>47 ngày</Acc></>], [t3, <>Rồi có lần <Acc c="#B45309">38 ngày</Acc></>]]} />
        <Ng at={w(b, 2, "chị") - 10} x={60} size={470} shirt={ROSE} look="long" mood="happy" moc={[[t3, "neutral"], [mo, "blank"]]} />
        <Roi at={w(b, 2, "mua")} x={478} y={DAT0 - 162} cao={150}><div style={{ transform: `scale(${nho})`, transformOrigin: "50% 100%" }}><Bao size={130} /></div></Roi>
        <Pop at={w(b, 2, "mèo") - 6} kieu="moc" style={{ left: 330, top: DAT0 - 172, zIndex: 3 }}><Meo size={172} buon={ti(f, t5 + 8, 14)} /></Pop>
        <Len at={t2} style={{ left: 636, top: 262 }}><MayNhip upto={up} so={so} /></Len>
        <Pop at={deu - 30} kieu="xoay" style={{ left: 1690, top: 284 }}><Tim size={96} dap={bap} /></Pop>
        {[0, 1, 2].map((i) => <Roi key={i} at={t6 + i * 7} x={920 + i * 236} y={DAT0 - 138 + 6} cao={90} d={9} z={4}><Thu w={196} do0={ti(f, mo + i * 4)} /></Roi>)}
        <Note top={862}>số trên máy là số ngày giữa hai lần mua · số minh hoạ</Note>
      </Phase>
      {/* bốn khúc gỗ rời ghép lại thành con dốc */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Từng chuyện một: <Acc c="#475569">chẳng có gì</Acc></>} steps={[[t8, <>Gộp lại: <Acc c={C.bad}>một con dốc</Acc></>]]} />
        {([["trễ", "8 ngày", "#FBBF24"], ["trễ", "17 ngày", "#F59E0B"], ["đơn", "nhỏ lại", "#F97316"], ["bỏ tin nhắn", "", "#EF4444"]] as const).map(([a, z, c], i) => { const h0 = DAT0 - DD(180 + i * W4), h1 = DAT0 - DD(180 + (i + 1) * W4); return <Pop key={i} at={t7 + i * 7} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${XK(i)}px)` }}><svg width={W4} height={DAT0} style={{ overflow: "visible" }}><path d={`M0 ${DAT0 - h0} L${W4} ${DAT0 - h1} V${DAT0} H0Z`} fill={c} /><path d={`M0 ${DAT0 - h0} L${W4} ${DAT0 - h1} v20 L0 ${DAT0 - h0 + 20}Z`} fill="#fff" opacity={0.35} /><path d={`M${W4 - 44} ${DAT0 - h1 - 10} L${W4} ${DAT0 - h1} V${DAT0} H${W4 - 44}Z`} fill="#1C1008" opacity={0.1} /></svg><div style={{ position: "absolute", left: 0, width: W4, top: DAT0 - (i === 3 ? 92 : i === 2 ? 168 : 206), textAlign: "center", ...TO(i === 3 ? 50 : 64, i > 1 ? "#fff" : "#451A03") }}>{a}{z && <><br />{z}</>}</div></div></Pop>; })}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t7 + 6), transform: `translate(${xx}px, ${DD(xx) - 8}px) rotate(10.9deg) scale(1.15)` }}><div style={{ position: "absolute", left: -40, top: -232 }}><Person size={170} shirt={ROSE} look="long" mood={f > t8 + 14 ? "worried" : "neutral"} /></div><svg width={240} height={150} viewBox="0 0 240 150" style={{ position: "absolute", left: -90, top: -146, overflow: "visible" }}><path d="M0 6 H28 L52 96 H196" stroke="#57504A" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M34 30 H222 L200 88 H50Z" fill={C.acc} /><path d="M40 60 H211 L200 88 H50Z" fill="#1C1008" opacity={0.15} /><path d="M84 32 L90 86 M130 32 V86 M176 32 L168 86" stroke="#fff" strokeWidth={6} opacity={0.35} />{[74, 178].map((x) => <g key={x} transform={`rotate(${xx * 2.6} ${x} 126)`}><circle cx={x} cy={126} r={20} fill="#292524" /><circle cx={x} cy={126} r={8} fill="#D6D3D1" /><path d={`M${x - 14} 126 h28`} stroke="#78716C" strokeWidth={4} /></g>)}</svg></div>
      </Phase>
    </>
  );
};

/* ---------- 02. Đặt chuông theo nhịp, ba đèn xanh vàng đỏ ---------- */
const DUONG = 742;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12);
  const xd = w(b, 2, "xanh"), vg = w(b, 3, "vàng"), dd = w(b, 4, "đỏ"), X = (r: number) => 480 + r * 470, ngay = muot(f, t6, w(b, 6, "62") + 22, 0, 62), nx = X(ngay / 30);
  const tr = 860 + muot(f, 14, 34, 0, 210) - muot(f, 34, t1 - 2, 0, 330) + muot(f, t1, w(b, 1, "nhịp") + 14, 0, 670), tm = [t1 + 6, t1 + 30, t1 + 54, t1 + 78];
  const c1 = w(b, 10, "ngày"), c2 = w(b, 10, "nhịp"), c3 = w(b, 10, "chia"), vN = muot(f, t12, t12 + 26, 0, 1) - muot(f, t12 + 30, t12 + 52, 0, 0.55);
  const n13 = 1.3 + 0.2 * vN, n2 = 2 - 0.2 * vN, so1 = (v: number) => { const q = Math.round(v * 10); return q % 10 ? `${Math.floor(q / 10)},${q % 10}` : `${q / 10}`; };
  const qua = muot(f, t2 + 14, xd, 0, 180) + muot(f, s(b, 3) + 4, vg, 0, 470) + muot(f, s(b, 4) + 2, dd, 0, 370);
  const Den0: React.FC<{ x: number; c: string; on: number }> = ({ x, c, on }) => <g transform={`translate(${x} 330)`}><circle r={118} fill={c} opacity={0.2 * on} /><rect x={-84} y={-88} width={168} height={176} rx={38} fill="#292524" /><rect x={52} y={-88} width={32} height={176} rx={16} fill="#fff" opacity={0.06} /><circle r={64} fill={`color-mix(in srgb, ${c} ${Math.round(18 + 82 * on)}%, #3B3633)`} /><path d="M-40 -14 Q-32 -40 -6 -44" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.25 + 0.45 * on} /></g>;
  const KHACH: [string, string, string, number, number, string][] = [["Chị Hà", ROSE, "long", 62, 30, "2,1"], ["Anh Bình", SKY, "short", 26, 28, "0,9"], ["Chị Oanh", AMBER, "bun", 33, 21, "1,6"], ["Anh Lộc", "#0F766E", "glasses", 95, 90, "1,1"]];
  return (
    <>
      {/* chuông chạy trên thanh ray tìm chỗ, dừng trên trái tim đang đập của khách */}
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Đặt <Acc c="#B45309">cái chuông</Acc> ở đâu?</>} steps={[[t1, <>Theo <Acc>nhịp mua của chính họ</Acc></>]]} />
        <Pop at={0} kieu="quet" style={{ left: 420, top: 226 }}><svg width={1400} height={34}><rect width={1400} height={30} rx={12} fill="#57504A" /><rect width={1400} height={9} rx={4.5} fill="#fff" opacity={0.2} /></svg></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 0), transform: `translateX(${tr - 130}px)` }}><svg width={260} height={90} style={{ position: "absolute", left: 0, top: 220, overflow: "visible" }}><rect x={82} y={2} width={96} height={42} rx={14} fill="#F59E0B" /><path d="M130 40 V84" stroke="#57504A" strokeWidth={10} /></svg><div style={{ position: "absolute", left: 0, top: 284, transformOrigin: "50% 0", transform: `rotate(${Math.sin(f / 8) * 5 * muot(f, t1 + 34, t1 + 54, 1, 0)}deg)` }}><Bell size={260} /></div></div>
        <Ng at={0} x={110} size={430} shirt={EMERALD} look="bob" mood="neutral" moc={[[t1 + 16, "happy"]]} />
        {[720, 1010].map((x, i) => <Khi key={x} den={t1 + 10}><Chu at={8 + i * 8} x={x} y={600} w={160} size={170} c="#C7C2BC">?</Chu></Khi>)}
        <Ng at={t1 - 4} x={1240} size={320} shirt={ROSE} look="long" mood="happy" />
        <Pop at={t1 + 2} kieu="xoay" style={{ left: 1530, top: 590 }}><Tim size={210} dap={dap(f, tm)} /></Pop>
      </Phase>
      {/* con đường tính từ lần mua gần nhất, ba đèn canh ba đoạn */}
      <Phase from={t2} to={t9 - 2}>
        <Dau0 at={t2} size={84} base={<>Trễ chút: <Acc c="#047857">đèn xanh</Acc></>} steps={[[t7, <>62 ngày: <Acc c={C.bad}>hơn gấp đôi!</Acc></>], [t5, <>Chị Hà: nhịp <Acc>30 ngày</Acc></>], [s(b, 4), <>Quá 2 lần: <Acc c={C.bad}>đèn đỏ</Acc></>], [s(b, 3), <>1,3 tới 2 lần: <Acc c="#A16207">đèn vàng</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2) }}><rect x={440} y={322} width={1380} height={18} rx={9} fill="#57504A" /><rect x={452} y={322} width={20} height={DUONG - 322} fill="#57504A" /><rect x={1800} y={322} width={20} height={DUONG - 322} fill="#57504A" />
          <Den0 x={X(0.65)} c={EMERALD} on={ti(f, xd - 4) * (1 - 0.75 * ti(f, t6 + 40, 14))} /><Den0 x={X(1.65)} c="#FACC15" on={ti(f, vg - 4) * (1 - 0.75 * ti(f, t5, 14)) } /><Den0 x={X(2.43)} c="#EF4444" on={ti(f, dd - 4) * (1 - 0.75 * ti(f, t5, 14) * (1 - ti(f, t7)))} />
          <rect x={100} y={DUONG} width={1720} height={DAT0 - DUONG} rx={18} fill="#A8A29E" />{([[0, 1.3, "#10B981", xd], [1.3, 2, "#EAB308", vg], [2, 2.851, C.bad, dd]] as [number, number, string, number][]).map(([a, z, c, at]) => <rect key={a} x={X(a)} y={DUONG} width={X(z) - X(a)} height={DAT0 - DUONG} fill={c} opacity={ti(f, at - 8, 12)} />)}<rect x={100} y={DUONG} width={1720} height={12} rx={6} fill="#fff" opacity={0.35} />{[1.3, 2].map((r, i) => <path key={r} d={`M${X(r)} ${DUONG - 40} V${DAT0}`} stroke="#292524" strokeWidth={9} strokeLinecap="round" opacity={ti(f, i ? w(b, 3, "hai") : w(b, 2, "1,3"))} />)}</svg>
        <Pop at={t2} kieu="moc" style={{ left: 96, top: DUONG - 282 }}><Quan size={370} c={C.acc} /></Pop>
        {([[0.65, "dưới 1,3 lần", w(b, 2, "1,3") - 4], [1.65, "1,3 – 2 lần", w(b, 3, "hai") - 6], [2.43, "quá 2 lần", w(b, 4, "hai") - 4]] as [number, string, number][]).map(([r, t, at]) => <Chu key={t} at={at} x={X(r)} y={DUONG + 20} w={340} size={52} c="#fff">{t}</Chu>)}
        {/* một người khách bất kỳ đi qua lần lượt ba đoạn, tới đâu đèn đó sáng */}
        <Khi den={t5 - 4}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${qua}px, ${-Math.abs(Math.sin(qua / 40)) * 10}px)` }}><Ng at={t2 + 4} x={470} y={DUONG - 280} size={280} shirt={SKY} look="curly" mood="happy" moc={[[vg - 6, "neutral"], [dd - 4, "blank"]]} /></div></Khi>
        {/* mốc nhịp quen */}
        <Pop at={w(b, 5, "nhịp")} kieu="moc" style={{ left: X(1) - 8, top: DUONG - 200 }}><svg width={260} height={200} style={{ overflow: "visible" }}><path d="M8 0 V200" stroke="#57504A" strokeWidth={13} strokeLinecap="round" /><path d="M12 4 H-222 L-198 42 L-222 80 H12Z" fill={C.acc} /><text x={-98} y={60} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">30 ngày</text></svg></Pop>
        {/* chuông treo ngay vạch gấp đôi */}
        <Pop at={w(b, 4, "hai")} kieu="treo" style={{ left: X(2) - 62, top: 338 }}><svg width={124} height={34} style={{ display: "block" }}><path d="M62 0 V34" stroke="#57504A" strokeWidth={8} /></svg><Bell size={124} keu={ti(f, t7) * (0.55 + 0.45 * muot(f, t8, t8 + 30, 1, 0.4))} c={AMBER} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${nx - 480}px, ${-Math.abs(Math.sin(ngay / 2.4)) * 12 * (ngay > 0 && ngay < 62 ? 1 : 0)}px)` }}><Ng at={t5} x={480 - 34} y={DUONG - 260} size={260} shirt={ROSE} look="long" mood="neutral" moc={[[t7, "blank"]]} /></div>
        <Khi tu={t6}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${nx - 480}px, 0)` }}><div style={{ position: "absolute", left: 480 + 214, top: DUONG - 176, width: 130, textAlign: "center", ...TO(92, ngay > 60 ? C.bad : C.ink), fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{Math.round(ngay)}<div style={{ fontSize: 46 }}>ngày</div></div></div></Khi>
        <Note top={862}>đường tính theo số lần nhịp quen · số minh hoạ</Note>
      </Phase>
      {/* bảng phấn: hai cột, một phép chia */}
      <Phase from={t9} to={t11 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={88} base={<>Không cần <Acc c={C.bad}>máy học</Acc></>} steps={[[c3, <>Chia cho nhau <Acc c="#047857">là ra</Acc></>], [t10, <>Chỉ cần <Acc>hai cột</Acc></>]]} />
        <Len at={t9} style={{ left: 600, top: 228 }}><svg width={1220} height={608} style={{ display: "block" }}><path d="M220 570 L170 608 M1000 570 L1050 608" stroke="#8A5527" strokeWidth={24} strokeLinecap="round" /><rect width={1220} height={584} rx={26} fill="#B7793C" /><rect x={24} y={24} width={1172} height={536} rx={12} fill="#1F4D3E" /><path d="M24 36 a12 12 0 0 1 12 -12 H700 L200 560 H36 a12 12 0 0 1 -12 -12Z" fill="#fff" opacity={0.05} /></svg></Len>
        <Ng at={t9} x={110} size={440} shirt={EMERALD} look="bob" mood="neutral" moc={[[t10, "happy"]]} />
        <Khi den={t10 + 14} d={12}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translateX(${muot(f, t10 - 6, t10 + 14, 0, 700)}px)` }}><Ro at={t9} x={980} y={300} size={460} mood="ok" moc={[[w(b, 9, "máy") + 8, "sad"]]} /><Dau at={w(b, 9, "máy")} x={930} y={500} size={96} goc={-8}>KHÔNG CẦN</Dau></div></Khi>
        {([["im", c1, 1030], ["nhịp", c2, 1300], ["chia ra", c3, 1610]] as [string, number, number][]).map(([t, at, x]) => <Chu key={t} at={at} x={x} y={266} w={300} size={56} c="#FDE68A">{t}</Chu>)}
        {KHACH.map(([ten, c, l, im, nh, ra], i) => { const y = 352 + i * 106, v = im / nh, mau = v > 2 ? "#EF4444" : v > 1.3 ? "#EAB308" : "#10B981", at = c1 + 2 + i * 4; return <React.Fragment key={ten}><Pop at={at} kieu="moc" style={{ left: 650, top: y }}><Person size={98} shirt={c} look={l as "long"} mood="neutral" /></Pop><Chu trai at={at} x={760} y={y + 28} w={240} size={46} c="#fff">{ten}</Chu><Chu at={at + 2} x={1030} y={y + 14} w={160} size={68} c="#fff">{im}</Chu><Chu at={c2 + 2 + i * 4} x={1300} y={y + 14} w={160} size={68} c="#fff">{nh}</Chu><Chu at={c3 + i * 3} x={1165} y={y + 14} w={90} size={64} c="#A7F3D0">÷</Chu><Chu at={c3 + i * 3} x={1430} y={y + 14} w={90} size={64} c="#A7F3D0">=</Chu><Pop at={c3 + 8 + i * 5} kieu="xoay" style={{ left: 1515, top: y + 8, width: 190 }}><div style={{ background: mau, borderRadius: 24, textAlign: "center", padding: "4px 0 8px", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)", ...TO(66, "#fff") }}>{ra}</div></Pop></React.Fragment>; })}
        <Note top={862}>im = số ngày từ lần mua gần nhất · nhịp = số ngày quen thuộc giữa hai lần mua · số minh hoạ</Note>
      </Phase>
      {/* bàn chỉnh: vặn núm thì vạch ranh giới trên dải màu dời theo */}
      <Phase from={t11}>
        <Dat y={DAT0} />
        <Dau0 at={t11} size={88} base={<>1,3 và 2: <Acc>chỉ để bắt đầu</Acc></>} steps={[[w(b, 12, "chỉnh"), <>…rồi chỉnh <Acc c="#047857">theo shop mình</Acc></>]]} />
        <Len at={t11} style={{ left: 640, top: 236 }}><svg width={1180} height={600} style={{ display: "block" }}><rect width={1180} height={600} rx={44} fill="#44403C" /><rect y={556} width={1180} height={44} rx={22} fill="#1C1008" opacity={0.25} /><path d="M40 16 H820" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.25} />{[[30, 30], [1150, 30], [30, 540], [1150, 540]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={9} fill="#A8A29E" />)}{(() => { const a = 60 + (1060 * n13) / 2.6, z = 60 + (1060 * n2) / 2.6; return <><rect x={60} y={64} width={a - 60} height={104} fill="#10B981" /><rect x={a} y={64} width={z - a} height={104} fill="#EAB308" /><rect x={z} y={64} width={1120 - z} height={104} fill="#EF4444" /><rect x={60} y={64} width={1060} height={22} fill="#fff" opacity={0.25} />{[a, z].map((x, i) => <path key={i} d={`M${x} 50 V182`} stroke="#fff" strokeWidth={14} strokeLinecap="round" />)}</>; })()}</svg></Len>
        {([["1,3", 690, 1, "#EAB308", w(b, 11, "1,3")], ["2", 1240, -1, "#EF4444", w(b, 11, "và") + 6]] as [string, number, number, string, number][]).map(([t, x, d, c, at]) => <React.Fragment key={t}><Pop at={t11 + 5} kieu="xoay" style={{ left: x, top: 450 }}><Num size={310} goc={d * vN * 62 - 10 * d} c={c} /></Pop><Chu trai at={at} x={x + 318} y={540} w={220} size={130} c="#fff"><span style={{ fontVariantNumeric: "tabular-nums" }}>{so1(d > 0 ? n13 : n2)}</span></Chu></React.Fragment>)}
        <Note top={862}>số sau khi chỉnh là số minh hoạ</Note>
        <Ng at={t11} x={120} size={450} shirt={EMERALD} look="bob" mood="neutral" moc={[[t12, "happy"]]} />
      </Phase>
    </>
  );
};

/* ---------- 03. Áo đi mượn, hai tiệm cùng 60 ngày, ngồi chốt một câu ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), hanDi = w(b, 2, "đi"), hoan = w(b, 3, "hoàn"), chot = w(b, 4, "chốt"), voi = w(b, 4, "với"), roi = w(b, 4, "rời");
  const tat = ti(f, hanDi - 4, 16), lac = Math.sin(f / 9) * 2.4;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Đừng mượn <Acc c={C.bad}>ngưỡng của người khác</Acc></>} />
        {/* mặc áo đi mượn: rộng thùng thình */}
        <Ng at={0} x={420} y={226} size={400} shirt={EMERALD} look="bob" mood="worried" />
        <Pop at={0} kieu="xoay" style={{ left: 320, top: 430 }}><div style={{ transform: `rotate(${lac}deg)`, transformOrigin: "50% 0" }}><svg width={600} height={406} viewBox="0 0 600 406" style={{ overflow: "visible" }}><path d="M210 10 Q300 60 390 10 L520 60 Q596 110 600 330 L596 392 Q560 408 512 392 L490 210 L492 406 H108 L110 210 L88 392 Q40 408 4 392 L0 330 Q4 110 80 60Z" fill="#B45309" /><path d="M390 10 L520 60 Q596 110 600 330 L596 392 Q560 408 512 392 L490 210 L492 406 H400 Q440 200 390 10Z" fill="#1C1008" opacity={0.16} /><path d="M210 10 L300 150 L390 10 L420 22 L306 210 H294 L180 22Z" fill="#92400E" /><path d="M300 200 V406" stroke="#1C1008" strokeWidth={7} opacity={0.35} />{[250, 320, 390].map((y) => <circle key={y} cx={322} cy={y - 10} r={10} fill="#FBBF24" />)}<path d="M60 110 Q26 180 28 320" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.3} /><rect x={148} y={270} width={104} height={76} rx={10} fill="#92400E" /></svg></div></Pop>
        <Ng at={3} x={1200} size={520} shirt="#78716C" look="short" beard mood="happy" />
        <Pop at={14} kieu="treo" style={{ left: 700, top: 440 }}><svg width={480} height={240} style={{ overflow: "visible", transformOrigin: "0 0", transform: `rotate(${Math.sin(f / 11) * 1.6}deg)` }}><path d="M6 14 Q120 -30 214 70" stroke="#57504A" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M200 90 L248 44 H452 Q470 44 470 62 V138 Q470 156 452 156 H248Z" fill={C.bad} /><path d="M200 90 L248 156 H452 Q470 156 470 138 V122 H224Z" fill="#1C1008" opacity={0.14} /><circle cx={232} cy={88} r={11} fill="#fff" /><text x={356} y={122} textAnchor="middle" style={{ font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">mượn</text></svg></Pop>
      </Phase>
      {/* cùng 60 ngày: một bên mất khách, một bên chuyện thường */}
      <Phase from={t1} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Cùng im <Acc>60 ngày</Acc></>} steps={[[hoan, <>60 ngày: <Acc c="#047857">chuyện thường</Acc></>], [t3, <>Nội thất: <Acc>vài năm một lần</Acc></>], [hanDi, <>…chắc <Acc c={C.bad}>đi hẳn rồi</Acc></>], [t2, <>Cà phê: <Acc c="#B45309">sáng nào cũng ghé</Acc></>]]} />
        <Pop at={t1} kieu="moc" style={{ left: 110, top: DAT0 - 464 }}><div style={{ filter: `brightness(${1 - 0.28 * tat}) saturate(${1 - 0.5 * tat})` }}><Quan size={600} c={AMBER} /></div></Pop>
        <Pop at={t1 + 4} kieu="moc" style={{ left: 1210, top: DAT0 - 464 }}><Quan size={600} c={SKY} /></Pop>
        <Pop at={t2} kieu="roi" style={{ left: 330, top: 246 }}><Icon name="cup" size={170} color="#92400E" /></Pop>
        <Pop at={t3} kieu="roi" style={{ left: 1590, top: DAT0 - 134, zIndex: 3 }}><Sofa w={240} c="#8B5CF6" /></Pop>
        <Pop at={t1 + 2} kieu="treo" style={{ left: 770, top: 246, width: 380 }}><div style={{ position: "relative", background: "#fff", borderRadius: 30, boxShadow: "0 18px 40px -18px rgba(0,0,0,.4)", textAlign: "center", overflow: "hidden" }}><div style={{ height: 74, background: C.acc, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.15)" }} /><div style={{ ...TO(170), lineHeight: 1.02, fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, t1 + 2, w(b, 1, "ngày") + 4, 1, 60))}</div><div style={{ ...TO(56, C.ink2), paddingBottom: 26 }}>ngày im</div></div>{[80, 280].map((x) => <div key={x} style={{ position: "absolute", left: x, top: -20, width: 20, height: 54, borderRadius: 10, background: "#A8A29E" }} />)}</Pop>
        <Khi tu={t2} den={hanDi + 4} d={10}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, hanDi - 18, hanDi + 8, 0, -260)}px)` }}><Ng at={t2 + 4} x={420} size={270} shirt="#0F766E" look="glasses" mood="happy" moc={[[hanDi - 24, "blank"]]} /></div></Khi>
        <Dau at={hanDi + 9} x={180} y={600} size={76} goc={-7}>ĐI HẲN RỒI</Dau>
        <Ng at={t3 + 6} x={1000} size={250} shirt={ROSE} look="bun" mood="neutral" moc={[[hoan, "happy"]]} z={3} />
        <Dau at={hoan} x={1236} y={596} size={66} c={C.ok} goc={6}>BÌNH THƯỜNG</Dau>
      </Phase>
      {/* cả nhóm ngồi lại chốt định nghĩa */}
      <Phase from={t4}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Trước khi đo…</>} steps={[[voi, <>Với shop mình, <Acc c={C.bad}>thế nào là “rời”?</Acc></>], [w(b, 4, "ngồi"), <>…ngồi <Acc>chốt một câu</Acc></>]]} />
        <Pop at={t4 + 4} kieu="treo" style={{ left: 660, top: 236 }}><svg width={600} height={284} style={{ display: "block" }}><rect width={600} height={284} rx={22} fill="#B7793C" /><rect x={18} y={18} width={564} height={248} rx={10} fill="#FFFDF6" /></svg></Pop>
        <Pop at={t4 + 10} kieu="moc" style={{ left: 712, top: 260, width: 200 }}><Cua size={144} c={SKY} mo={0.1 + 0.1 * Math.sin(f / 16) + 0.65 * muot(f, voi, roi, 0, 1)} /></Pop>
        <Chu trai at={w(b, 4, "thế")} x={884} y={318} w={360} size={92} c={C.bad}>“rời” <span style={{ color: C.ink }}>= ?</span></Chu>
        <Ng at={t4} x={200} y={DAT0 - 470} size={390} shirt={EMERALD} look="bob" mood="neutral" moc={[[voi, "happy"]]} /><Ng at={t4 + 5} x={1330} y={DAT0 - 470} size={390} shirt="#44403C" tie mood="neutral" /><Ng at={t4 + 10} x={790} y={DAT0 - 350} size={270} shirt={AMBER} look="glasses" mood="neutral" />
        <Pop at={t4 + 2} kieu="moc" style={{ left: 130, top: 716, zIndex: 3 }}><svg width={1660} height={120}><path d="M150 40 L110 120 M1510 40 L1550 120" stroke="#7C4A1E" strokeWidth={30} /><rect width={1660} height={50} rx={18} fill="#C98B4B" /><rect y={32} width={1660} height={18} rx={9} fill="#1C1008" opacity={0.2} /><path d="M30 12 H900" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.35} /></svg></Pop>
        {[330, 1500].map((x, i) => <Pop key={x} at={t4 + 12 + i * 5} kieu="roi" style={{ left: x + (i ? -190 : 250), top: 614, zIndex: 4 }}><Icon name="cup" size={116} color={i ? AMBER : C.acc} /></Pop>)}
        {/* tờ giấy và cây bút ký */}
        <Pop at={w(b, 4, "ngồi")} kieu="xoay" style={{ left: 830, top: 676, zIndex: 4 }}><svg width={270} height={66} viewBox="0 0 270 66" style={{ overflow: "visible" }}><path d="M34 6 H236 L268 60 H2Z" fill="#fff" stroke="#D6D3D1" strokeWidth={3} /><path d="M54 22 H200 M46 38 H170" stroke="#D6D0C8" strokeWidth={6} strokeLinecap="round" /><path d="M150 48 q12 -16 22 0 t22 -2 t24 0" stroke={C.acc} strokeWidth={6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, chot, chot + 26, 1, 0)} opacity={f >= chot ? 1 : 0} /><g transform={`translate(${150 + 66 * muot(f, chot, chot + 26, 0, 1)} ${44 + Math.sin(f / 2.2) * 4 * (f > chot && f < chot + 26 ? 1 : 0)}) rotate(28)`}><path d="M0 0 L-7 -16 V-96 H7 V-16Z" fill="#292524" /><rect x={-7} y={-96} width={14} height={20} rx={5} fill={AMBER} /></g></svg></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Danh sách đỏ: mỗi người một cách, phiếu giảm giá, hai luống cây ---------- */
const Cay0: React.FC<{ x: number; y: number; at: number; no: number; tuoi: number }> = ({ x, y, at, no, tuoi }) => { const f = useCurrentFrame(), k = swing(f, at, 11, 140); return f < at ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M0 0 V-34" stroke="#15803D" strokeWidth={6} strokeLinecap="round" /><path d="M0 -14 Q-20 -18 -22 -34 Q-4 -34 0 -14Z M0 -20 Q20 -22 22 -40 Q4 -40 0 -20Z" fill={`color-mix(in srgb, #22C55E ${Math.round(50 + 50 * tuoi)}%, #A3B18A)`} />{no > 0 && <g transform={`translate(0 -46) scale(${no})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-11} rx={8} ry={11} fill="#F43F5E" transform={`rotate(${a})`} />)}<circle r={7} fill="#FDE047" /></g>}</g>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), dung = w(b, 0, "đừng"), goi = w(b, 1, "gọi"), tin = w(b, 2, "tin"), bien = w(b, 3, "biến"), mat = w(b, 5, "mất"), day = w(b, 5, "dạy"), chua = w(b, 6, "chừa"), ko = w(b, 6, "không"), no = w(b, 7, "bên"), quay = w(b, 7, "quay");
  const chay = muot(f, bien - 8, w(b, 3, "đi") + 4, 0, 620), reo = Math.sin(f * 1.1) * 7 * ti(f, goi, 6) * muot(f, goi + 34, goi + 52, 1, 0);
  const tay = muot(f, dung - 26, dung - 6, 0, 1) - muot(f, dung + 4, dung + 18, 0, 0.7), tuoi = muot(f, t6 + 30, chua - 6, 0, 1), nghieng = muot(f, t6 + 22, t6 + 34, 0, 1) * muot(f, chua - 12, chua, 1, 0), bx = 220 + muot(f, t6 + 26, chua - 8, 0, 760);
  return (
    <>
      {/* nút gửi hết: tay sắp bấm thì bị chặn */}
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Có <Acc c={C.bad}>danh sách đỏ</Acc> rồi…</>} steps={[[dung, <>…đừng <Acc c={C.bad}>nhắn hết một lượt</Acc></>]]} />
        <Ng at={0} x={110} size={420} shirt={EMERALD} look="bob" mood="happy" moc={[[dung, "worried"]]} />
        <Pop at={2} kieu="moc" style={{ left: 590, top: 420 }}><svg width={480} height={416} viewBox="0 0 480 416" style={{ overflow: "visible" }}><path d="M40 190 H440 L480 416 H0Z" fill="#57504A" /><path d="M380 190 H440 L480 416 H400Z" fill="#1C1008" opacity={0.18} /><ellipse cx={240} cy={190} rx={200} ry={44} fill="#78716C" /><ellipse cx={240} cy={176} rx={156} ry={36} fill="#7F1D1D" /><g transform={`translate(0 ${14 * Math.max(0, tay - 0.6)})`}><path d="M96 90 V160 A144 34 0 0 0 384 160 V90Z" fill="#B91C1C" /><ellipse cx={240} cy={90} rx={144} ry={36} fill="#EF4444" /><path d="M130 84 Q160 62 236 60" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.5} /></g></svg><div style={{ position: "absolute", left: 0, width: 480, top: 262, textAlign: "center", ...TO(76, "#fff") }}>GỬI HẾT</div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, 6), transform: `translate(720px, ${232 + 100 * tay}px) rotate(180deg)` }}><Icon name="hand" size={190} /></div>
        <div style={{ position: "absolute", left: 1170, top: 320 }}><Dam n={30} cot={6} o={104} at={6} nhip={0.7} mau={() => C.bad} /></div>
        <Dau at={dung + 2} x={1210} y={470} size={130} goc={-8}>KHOAN!</Dau>
      </Phase>
      {/* ba kiểu khách, ba cách giữ */}
      <Phase from={t1} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Mua đều, chi nhiều: <Acc c="#047857">gọi hỏi thăm</Acc></>} steps={[[t3, <>Chỉ săn mã: <Acc c="#57534E">để họ đi</Acc></>], [t2, <>Khách nhỏ: <Acc c="#0369A1">tin tự động</Acc></>]]} />
        {Array.from({ length: 11 }, (_, i) => <Roi key={i} at={t1 + 4 + i * 1.6} x={100} y={DAT0 - 44 - i * 21} cao={160} d={9}><ToTien w={250} /></Roi>)}
        <Ng at={t1} x={300} size={430} shirt={EMERALD} look="curly" mood="neutral" moc={[[goi + 8, "happy"]]} z={2} />
        <Pop at={goi - 4} kieu="xoay" style={{ left: 196, top: 300, zIndex: 3 }}><div style={{ transform: `rotate(${-14 + reo}deg)` }}><Nghe size={250} c="#059669" /></div></Pop>
        <svg width={200} height={120} style={{ position: "absolute", left: 440, top: 236, opacity: ti(f, goi) * muot(f, goi + 40, goi + 56, 1, 0.35), overflow: "visible" }}>{[0, 1, 2].map((i) => <path key={i} d={`M${20 + i * 30} ${110 - i * 10} Q${50 + i * 34} ${74 - i * 14} ${34 + i * 26} ${34 - i * 14}`} stroke="#059669" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.4 + 0.5 * Math.sin(f / 4 - i)} />)}</svg>
        <Ng at={t1 + 6} x={840} size={330} shirt={SKY} look="bob" mood="neutral" moc={[[tin + 16, "happy"]]} z={2} />
        <Pop at={t2 + 6} kieu="roi" style={{ left: 1120, top: DAT0 - 142 }}><Tuixach /></Pop>
        {f >= tin - 6 && (() => { const u = kep((f - tin + 6) / 26), e = u * u * (3 - 2 * u); return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, tin - 6, 5), transform: `translate(${1290 - 380 * e}px, ${330 - Math.sin(e * Math.PI) * 60}px) rotate(${(1 - e) * 24}deg)` }}><Thu w={210} c={SKY} do0={ti(f, tin + 22)} /></div>; })()}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${chay}px)`, zIndex: 2 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-Math.abs(Math.sin(chay / 38)) * 16}px)` }}><Ng at={t1 + 12} x={1390} size={380} shirt="#F97316" look="short" mood="happy" /><Pop at={w(b, 3, "săn")} kieu="xoay" style={{ left: 1500, top: DAT0 - 130, zIndex: 3 }}><Phieu w={230} chu="−50%" /></Pop></div></div>
        <Note top={862}>hình minh hoạ</Note>
      </Phase>
      {/* gửi phiếu cho người vốn chẳng định đi */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Cẩn thận với <Acc c={C.bad}>voucher</Acc></>} steps={[[day, <>…dạy họ <Acc c={C.bad}>ngồi chờ giảm giá</Acc></>], [mat - 10, <>Bạn vừa <Acc c={C.bad}>mất tiền</Acc>…</>], [t5, <>Họ vốn <Acc>chẳng định đi</Acc></>]]} />
        <Ng at={t4} x={110} size={410} shirt={EMERALD} look="bob" mood="neutral" moc={[[mat, "worried"]]} />
        {Array.from({ length: 12 }, (_, i) => { const di = i >= 4, at = mat - 4 + (11 - i) * 3.4, u = di ? kep((f - at) / 22) : 0; return <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: di && u > 0.7 ? (1 - u) / 0.3 : 1, zIndex: u > 0 ? 4 : 1, transform: `translate(${530 + u * 120}px, ${DAT0 - 44 - i * 21 - Math.sin(u * 1.9) * 130}px) rotate(${u * 34}deg)` }}><Roi at={t4 + 3 + i * 1.4} x={0} y={0} cao={120} d={9}><ToTien w={250} /></Roi></div>; })}
        <Pop at={t4 + 2} kieu="moc" style={{ left: 1170, top: DAT0 - 342 }}><Sofa w={610} c="#8B5CF6" /></Pop>
        <Ng at={t4 + 5} x={1310} y={DAT0 - 470} size={340} shirt={SKY} look="curly" mood="happy" moc={[[day, "blank"]]} />
        <svg width={610} height={200} viewBox="0 0 610 200" style={{ position: "absolute", left: 1170, top: DAT0 - 180, zIndex: 2, opacity: ti(f, t4 + 8), overflow: "visible" }}><rect x={90} y={2} width={430} height={90} rx={26} fill="#8B5CF6" /><rect x={90} y={60} width={430} height={54} rx={20} fill="#1C1008" opacity={0.14} /><path d="M116 18 H290 M322 18 H490" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /></svg>
        {(() => { const u = muot(f, t5 + 2, t5 + 28, 0, 1); return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, t4 + 6) * muot(f, day - 4, day + 6, 1, 0), transform: `translate(${800 + 545 * u}px, ${330 + 290 * u - Math.sin(u * Math.PI) * 60}px) rotate(${Math.sin(f / 10) * 4 - 6 + 6 * u}deg) scale(${1.15 - 0.4 * u})` }}><Phieu w={330} /></div>; })()}
        {/* đồng hồ và ba tấm phiếu trong mơ */}
        <Pop at={day} kieu="xoay" style={{ left: 1610, top: 226 }}><DongHo size={210} f={f} /></Pop>
        <Pop at={w(b, 5, "chờ")} kieu="xoay" style={{ left: 900, top: 290 }}><svg width={420} height={250} viewBox="0 0 420 250" style={{ overflow: "visible" }}><path d="M60 196 Q4 190 14 128 Q22 78 80 82 Q92 12 190 16 Q268 16 290 62 Q356 40 392 92 Q424 160 360 188 Q200 214 60 196Z" fill="#fff" stroke="#C4B5FD" strokeWidth={8} /><circle cx={404} cy={214} r={17} fill="#fff" stroke="#C4B5FD" strokeWidth={7} /><circle cx={440} cy={232} r={10} fill="#fff" stroke="#C4B5FD" strokeWidth={6} /></svg><div style={{ position: "absolute", left: 82, top: 56 }}><Phieu w={240} /></div></Pop>
      </Phase>
      {/* hai luống cây: một luống tưới, một luống chừa lại */}
      <Phase from={t6}>
        <Dau0 at={t6} size={84} base={<>Giữ khách <Acc>có ăn thua không?</Acc></>} steps={[[no, <>Bên nào <Acc c="#BE123C">quay lại</Acc> nhiều hơn?</>], [chua, <>Chừa một nhóm nhỏ, <Acc c="#475569">không nhắn</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t6), overflow: "visible" }}>
          <rect x={100} y={500} width={1080} height={336} rx={26} fill="#8A5A34" /><rect x={100} y={808} width={1080} height={28} rx={14} fill="#1C1008" opacity={0.2} /><rect x={118} y={516} width={1044} height={290} rx={16} fill={`color-mix(in srgb, #5B3716 ${Math.round(tuoi * 100)}%, #7A5230)`} />
          {Array.from({ length: 80 }, (_, i) => { const hit = [3, 7, 12, 17, 21, 24, 30, 33, 38, 42, 47, 49, 55, 58, 62, 68, 73, 78].indexOf(i); return <Cay0 key={i} x={160 + (i % 16) * 64} y={576 + Math.floor(i / 16) * 56} at={t6 + 2 + (i % 16) * 0.8 + Math.floor(i / 16)} tuoi={tuoi} no={hit < 0 ? 0 : Math.max(0, swing(f, t7 + 6 + hit * 2, 10, 120))} />; })}
        </svg>
        <Khi tu={chua - 4}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={1290} y={500} width={530} height={336} rx={26} fill="#8A5A34" /><rect x={1290} y={808} width={530} height={28} rx={14} fill="#1C1008" opacity={0.2} /><rect x={1308} y={516} width={494} height={290} rx={16} fill="#7A5230" />{Array.from({ length: 20 }, (_, i) => { const hit = [6, 13].indexOf(i); return <Cay0 key={i} x={1370 + (i % 5) * 92} y={584 + Math.floor(i / 5) * 68} at={chua + i} tuoi={0} no={hit < 0 ? 0 : Math.max(0, swing(f, t7 + 14 + hit * 12, 10, 120))} />; })}</svg></Khi>
        {/* bình tưới = tin nhắn */}
        <Khi tu={t6 + 6} den={chua + 6}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${bx}px, 250px) rotate(${26 * nghieng}deg)`, transformOrigin: "120px 100px" }}><svg width={300} height={210} viewBox="0 0 300 210" style={{ overflow: "visible" }}><path d="M40 70 Q-24 80 -8 140 Q4 176 48 170" stroke="#0369A1" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M36 50 H176 L186 184 Q186 196 174 196 H38 Q26 196 26 184Z" fill={SKY} /><path d="M140 50 H176 L186 184 Q186 196 174 196 H136 Q152 120 140 50Z" fill="#1C1008" opacity={0.15} /><path d="M180 150 L262 66 L280 82 L186 178Z" fill="#0284C7" /><path d="M244 44 L300 98 L288 110 L234 58Z" fill="#0369A1" /><path d="M50 66 L44 170" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} /></svg><div style={{ position: "absolute", left: 60, top: 86 }}><Thu w={92} c="#fff" /></div></div>
          <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: nghieng }}>{Array.from({ length: 14 }, (_, i) => { const q = ((f * 9 + i * 37) % 190); return <ellipse key={i} cx={bx + 270 + ((i * 29) % 70) + q * 0.16} cy={400 + q} rx={5} ry={13} fill="#38BDF8" opacity={Math.min(1, q / 20, (190 - q) / 30)} />; })}</svg></Khi>
        <Khi den={no}><Chu at={chua - 2} x={640} y={404} w={300} size={64} c="#0369A1">có nhắn</Chu><Chu at={ko} x={1555} y={404} w={520} size={64} c="#475569">không nhắn</Chu></Khi>
        <Chu at={no + 4} x={640} y={300} w={760} size={170} c="#BE123C">22,5%</Chu><Chu at={no + 12} x={1555} y={300} w={500} size={170} c="#475569">10%</Chu>
        <Note top={862}>80 cây được nhắn, 20 cây chừa lại, nở hoa là quay lại · số minh hoạ, nhóm càng đông so càng chắc</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const cmd = "/churn-risk khách hàng, ngày mua", n = Math.floor(lerp(f, w(b, 1, "churn"), w(b, 1, "churn") + 50, 0, cmd.length));
  const sorted = f >= w(b, 3, "xếp") + 10;
  const R: [string, string, string, string][] = [["Chị Hà", "30 ngày", "62 ngày", "1,2 triệu"], ["Anh Quân", "14 ngày", "41 ngày", "4,8 triệu"], ["Chị Liên", "21 ngày", "55 ngày", "2,6 triệu"], ["Anh Đạt", "45 ngày", "97 ngày", "0,9 triệu"]];
  const order = sorted ? [2, 0, 1, 3] : [0, 1, 2, 3];
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}><Pop at={2} style={{ left: 0, right: 0, top: 360, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={120} /></Pop></Phase>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Pop at={s(b, 1)} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 670, boxSizing: "border-box" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble><span style={{ fontWeight: 700 }}>{cmd.slice(0, n)}</span>{n < cmd.length && <span style={{ color: C.acc }}>|</span>}</UserBubble></div>
          <Pop at={s(b, 2)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "8px 34px 14px" }}>
            <div style={{ display: "flex", height: 62, alignItems: "center", font: `600 27px ${FONT}`, color: C.ink3 }}>{["Khách", "Nhịp quen", "Đang im", "Đang treo"].map((h, j) => <span key={h} style={{ flex: 1, textAlign: j ? "right" : "left" }}>{h}</span>)}</div>
            <div style={{ position: "relative", height: 4 * 76 }}>{R.map((r, i) => <div key={r[0]} style={{ position: "absolute", left: 0, right: 0, top: order[i] * 76, height: 76, display: "flex", alignItems: "center", borderTop: `1px solid ${C.line}`, font: `700 33px ${FONT}`, opacity: lerp(f, s(b, 2) + 10 + i * 6, s(b, 2) + 18 + i * 6, 0, 1) }}>{r.map((x, j) => <span key={j} style={{ flex: 1, textAlign: j ? "right" : "left", color: j === 2 ? C.bad : j === 3 && f >= w(b, 2, "kèm") ? C.accInk : j === 1 ? C.ink3 : C.ink }}>{x}</span>)}</div>)}</div>
          </Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 24, display: "flex", justifyContent: "flex-end" }}><UserBubble>Xếp theo giá trị, lấy 20 người đầu</UserBubble></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={840}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)}>
        <Big at={s(b, 4)} top={210} size={84}>Máy lập danh sách</Big>
        <Pop at={s(b, 5)} style={{ left: 330, top: 370 }}><Person size={360} shirt={EMERALD} look="bob" mood="happy" /></Pop>
        <Pop at={s(b, 5) + 6} style={{ left: 750, top: 450 }}><div style={{ background: C.accSoft, color: C.accInk, borderRadius: 30, padding: "28px 40px", whiteSpace: "nowrap", font: `700 46px ${FONT}` }}>“Mèo nhà chị dạo này ăn khoẻ không?”</div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Dấu chân thưa dần, tối nay mở bảng đơn ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), dau = w(b, 1, "dấu"), tre = w(b, 2, "trễ");
  const CH = [30, 30, 38, 47].reduce<number[]>((a, d) => [...a, a[a.length - 1] + d], [0]).map((d) => 650 + d * 6.1), lx = muot(f, dau - 8, w(b, 1, "hàng") + 14, 620, 1330);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dau0 at={0} size={88} base={<>Khách không đi <Acc c={C.bad}>trong một ngày</Acc></>} steps={[[dau - 4, <>…và <Acc>để lại dấu</Acc></>], [t1, <>Họ <Acc c="#B45309">thưa dần</Acc>…</>]]} />
        <div style={{ position: "absolute", left: 100, top: 690, width: 1720, height: 146, borderRadius: 24, background: "#EBD3A3", boxShadow: "inset 0 14px 0 #F5E3BE", opacity: ti(f, 0) }} />
        <Pop at={0} kieu="moc" style={{ left: 104, top: 700 - 412 }}><Quan size={540} c={C.acc} /></Pop>
        {/* mỗi cặp dấu chân là một lần mua, khoảng cách đúng tỷ lệ số ngày */}
        {CH.map((x, i) => <Pop key={i} at={i < 2 ? 4 + i * 8 : t1 - 6 + (i - 2) * 14} kieu="xoay" style={{ left: x - 46, top: 728, zIndex: 2 }}><svg width={104} height={90} viewBox="0 0 104 90" style={{ overflow: "visible" }}>{[[4, 0], [38, 40]].map(([a, c]) => <g key={a} transform={`translate(${a} ${c}) rotate(6)`} fill="#8A6A3B"><ellipse cx={38} cy={20} rx={26} ry={14} /><ellipse cx={4} cy={18} rx={11} ry={10} /></g>)}</svg></Pop>)}
        {CH.slice(1).map((x, i) => { const at = w(b, 1, "ngày") - 6 + i * 7, d = [30, 30, 38, 47][i]; return <Chu key={i} at={at} x={(x + CH[i]) / 2 + 6} y={562} w={200} size={76} c={["#57534E", "#57534E", "#B45309", C.bad][i]}>{d}</Chu>; })}
        <Ng at={3} x={1505} y={700 - 330} size={330} shirt={ROSE} look="long" mood="neutral" moc={[[t1, "blank"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, dau - 8), transform: `translate(${lx - 85}px, ${652 + Math.sin(f / 9) * 6}px)` }}><Lup size={210} /></div>
        <Note top={862}>số ngày giữa hai lần mua · số minh hoạ</Note>
      </Phase>
      {/* buổi tối bên bảng đơn */}
      <Phase from={t2} to={t4 - 2}>
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 100, borderRadius: 30, background: "linear-gradient(#312E81,#4C1D95)", overflow: "hidden" }}><svg width={1720} height={736}><circle cx={210} cy={250} r={66} fill="#FEF3C7" /><circle cx={238} cy={232} r={56} fill="#363089" />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 263) % 1700} cy={40 + ((i * 97) % 420)} r={3 + (i % 3)} fill="#fff" opacity={0.35 + 0.3 * Math.sin(f / 14 + i)} />)}</svg></div>
        <Dau0 at={t2} size={84} top={122} base={<><span style={{ color: "#fff" }}>Tối nay, mở bảng đơn</span></>} steps={[[t3, <><span style={{ color: "#fff" }}>Gọi cho</span> <span style={{ color: "#6EE7B7" }}>người đầu tiên</span></>], [w(b, 2, "ai"), <><span style={{ color: "#fff" }}>Ai đang</span> <span style={{ color: "#FCA5A5" }}>trễ gấp đôi nhịp?</span></>]]} />
        <div style={{ position: "absolute", left: 100, top: 800, width: 1720, height: 38, background: "#B7793C", borderRadius: "0 0 28px 28px", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.2)", opacity: ti(f, t2) }} />
        <Ng at={t2} x={170} y={800 - 440} size={440} shirt={EMERALD} look="bob" mood="neutral" moc={[[t3, "happy"]]} />
        <Len at={t2 + 3} style={{ left: 760, top: 236 }}><Laptop>
          {([["Chị Hà", 62, 30, ROSE, "long"], ["Chị Oanh", 33, 21, AMBER, "bun"], ["Anh Lộc", 95, 90, "#0F766E", "glasses"], ["Anh Bình", 26, 28, SKY, "short"]] as [string, number, number, string, string][]).map(([ten, im, nh, c, l], i) => { const v = im / nh, mau = v > 2 ? "#EF4444" : v > 1.3 ? "#EAB308" : "#10B981"; return <div key={ten} style={{ position: "absolute", left: 0, top: i * 116, width: 736, height: 116, background: i ? (i % 2 ? "#F5F3F0" : "#FBFAF8") : `color-mix(in srgb, #FECACA ${Math.round(ti(f, tre) * 100)}%, #FBFAF8)` }}><div style={{ position: "absolute", left: 18, top: 14 }}><Person size={102} shirt={c} look={l as "long"} mood="neutral" /></div><div style={{ position: "absolute", left: 138, top: 28, ...TO(50) }}>{ten}</div><div style={{ position: "absolute", left: 366, width: 230, textAlign: "right", top: 28, ...TO(50, C.ink2) }}>{im} / {nh}</div><div style={{ position: "absolute", left: 638, top: 32, width: 54, height: 54, borderRadius: 27, background: mau, opacity: ti(f, w(b, 2, "ai") + i * 4), boxShadow: `0 0 0 ${i ? 0 : 10 + 4 * Math.sin(f / 4)}px rgba(239,68,68,${0.25 * ti(f, tre)})` }} /></div>; })}
        </Laptop></Len>
        <Pop at={t3} kieu="xoay" style={{ left: 480, top: 470, zIndex: 4 }}><div style={{ transform: `rotate(${-62 + Math.sin(f) * 5 * muot(f, t3 + 16, t3 + 34, 1, 0)}deg)` }}><Nghe size={220} c="#34D399" /></div></Pop>
        <Bong at={w(b, 3, "người")} x={330} y={232} size={56} c={EMERALD} duoi="trai">Chị Hà ơi!</Bong>
        <Note at={t2} top={862}>số ngày im / nhịp quen · số minh hoạ</Note>
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Họ thưa dần" },
  "02": { S: B02, tag: "Luật nhịp mua" },
  "03": { S: B03, tag: "Thế nào là rời" },
  "04": { S: B04, tag: "Giữ ai, giữ thế nào" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CHURN = LV.total;
export const LongChurn = LV.Video;
