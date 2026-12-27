import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Swap, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
  muot, swing, nay,
} from "./longkit";
import { Icon, Person, Car } from "./illus";
import { Cay, Doi, AoKhoac, QuanVat } from "./hinh";
import { Bang, Bong, Coi, Cot, Dat, Dau, Quan, Roi, Ten, Thung, ThungRac } from "./vat";
import { Khi, ti } from "./mem";
import TJ from "../../videos/goodhart-guardrail-metrics/timings.json";
import BJ from "../../videos/goodhart-guardrail-metrics/beats.json";

/* BẢN DÀI "Định luật Goodhart" (slug goodhart-guardrail-metrics). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 1 tỷ×25%=250tr · 1,3 tỷ×17%=221tr · 1,24 tỷ×23%≈285tr.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "goodhart-guardrail-metrics");
const J: [string, string][] = [
  ["hai mươi lăm phần trăm", "25%"], ["hai mươi hai phần trăm", "22%"], ["hai mươi bốn phần trăm", "24%"], ["ba mươi phần trăm", "30%"],
  ["hai trăm tám mươi lăm triệu", "285 triệu"], ["hai trăm năm mươi triệu", "250 triệu"], ["hai trăm hai mươi mốt", "221"],
  ["một tỷ ba", "1,3 tỷ"], ["hai mươi ba", "23"], ["mười bảy", "17"], ["ba mươi", "30"],
];
J.forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/* ---------- đồ dùng riêng của bài ---------- */
const comma = (v: number, d = 2) => v.toFixed(d).replace(".", ",");
const DAT0 = 836;
const TO = (size: number, c: string = C.ink): React.CSSProperties => ({ font: `800 ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.035em", color: c });
type Mat0 = NonNullable<React.ComponentProps<typeof Person>["mood"]>;
/** chữ trong cảnh: x là tâm (hoặc mép trái nếu trai) */
export const Chu: React.FC<{ at: number; x: number; y: number; w?: number; size?: number; c?: string; trai?: boolean; children: React.ReactNode }> = ({ at, x, y, w: W = 700, size = 48, c = C.ink, trai, children }) => <Pop at={at} style={{ left: trai ? x : x - W / 2, top: y, width: W, textAlign: trai ? "left" : "center", ...TO(size, c), zIndex: 4 }}>{children}</Pop>;
/** tiêu đề đầu cảnh, đổi chữ theo mốc (steps xếp từ muộn tới sớm) */
export const Dau0: React.FC<{ at: number; size?: number; top?: number; phai?: number; base: React.ReactNode; steps?: [number, React.ReactNode][] }> = ({ at, size = 80, top = 112, phai = 60, base, steps = [] }) => <div style={{ position: "absolute", left: 60, right: phai, top, textAlign: "center", zIndex: 6, ...TO(size) }}><Swap at={at} base={base} steps={steps} /></div>;
/** người đổi nét mặt mềm, mọc lên ở mốc `at` */
export const Ng: React.FC<React.ComponentProps<typeof Person> & { at: number; x: number; y?: number; moc?: [number, Mat0][]; z?: number }> = ({ at, x, y, moc = [], mood = "neutral", size = 300, z, ...p }) => {
  const f = useCurrentFrame(), i = moc.filter(([a]) => f >= a).length, cu = i > 1 ? moc[i - 2][1] : mood, moi = i ? moc[i - 1][1] : mood, k = i ? ti(f, moc[i - 1][0]) : 1;
  return <Pop at={at} kieu="moc" style={{ left: x, top: y ?? DAT0 - size, width: size, height: size, zIndex: z }}>{k < 1 && <Person {...p} size={size} mood={cu} style={{ position: "absolute", left: 0, top: 0 }} />}<Person {...p} size={size} mood={moi} style={{ position: "absolute", left: 0, top: 0, opacity: k }} /></Pop>;
};
const GM = [ROSE, SKY, AMBER, EMERALD, C.acc];
/** giấy màu rơi; tat = khung bắt đầu thưa dần */
export const GiayMau: React.FC<{ tu: number; tat: number; n?: number }> = ({ tu, tat, n = 46 }) => { const f = useCurrentFrame(); return f < tu ? null : <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: muot(f, tat, tat + 24, 1, 0) * ti(f, tu) }}>{Array.from({ length: n }, (_, i) => { const y = (((i * 173) % 760) + (f - tu) * (4 + (i % 4))) % 800, x = 120 + ((i * 367) % 1680); return <rect key={i} x={x + Math.sin((f + i * 9) / 9) * 14} y={y + 60} width={18} height={11} rx={3} fill={GM[i % 5]} opacity={Math.min(1, y / 60, (800 - y) / 60)} transform={`rotate(${(f * 7 + i * 40) % 360} ${x + 9} ${y + 65})`} />; })}</svg>; };
/** lan can đường: thanh tôn uốn sóng trên cột thép, mọc cột rồi lắp thanh theo k 0..1 */
const Rail: React.FC<{ w: number; k?: number; h?: number }> = ({ w: W, k = 1, h = 120 }) => {
  const n = Math.max(2, Math.round(W / 170)), o = (W - 40) / (n - 1);
  return <svg width={W} height={h} viewBox={`0 0 ${W} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {Array.from({ length: n }, (_, i) => { const p = Math.min(1, Math.max(0, k * (n + 1) - i)), H = (h - 6) * p; return <g key={i}><rect x={i * o + 8} y={h - H} width={24} height={H} rx={3} fill="#8A817A" /><rect x={i * o + 24} y={h - H} width={8} height={H} rx={2} fill="#1C1008" opacity={0.22} /></g>; })}
    <g style={{ clipPath: `inset(-4px ${100 - k * 100}% -4px 0)` }}>
      <rect y={h * 0.14} width={W} height={h * 0.42} rx={9} fill="#CBD5E1" /><rect y={h * 0.31} width={W} height={h * 0.08} fill="#7C8CA0" /><rect y={h * 0.14} width={W} height={h * 0.07} rx={4} fill="#fff" opacity={0.75} /><rect y={h * 0.48} width={W} height={h * 0.08} rx={4} fill="#1C1008" opacity={0.18} />
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={i * o + 20} cy={h * 0.25} r={5} fill="#64748B" />)}
      {Array.from({ length: n - 1 }, (_, i) => <rect key={i} x={i * o + o / 2} y={h * 0.21} width={40} height={h * 0.1} rx={4} fill={ROSE} />)}
    </g>
  </svg>;
};
const Dong: React.FC<{ w?: number }> = ({ w: W = 130 }) => <svg width={W} height={W * 0.42} viewBox="0 0 130 54" style={{ display: "block", overflow: "visible" }}><path d="M3 20 V34 A62 18 0 0 0 127 34 V20Z" fill="#D97706" /><path d="M96 34 V49 M108 30 V45 M22 30 V45 M34 34 V49 M65 37 V52" stroke="#92400E" strokeWidth={3} opacity={0.4} /><ellipse cx={65} cy={20} rx={62} ry={18} fill="#FBBF24" /><ellipse cx={65} cy={20} rx={46} ry={12} fill="none" stroke="#D97706" strokeWidth={3} opacity={0.6} /><path d="M22 14 Q40 6 62 5" stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.6} /></svg>;
const Tui: React.FC<{ size?: number; chu?: string }> = ({ size = 130, chu = "lãi" }) => <svg width={size} height={size} viewBox="0 0 130 130" style={{ display: "block", overflow: "visible" }}><path d="M46 30 Q65 38 84 30 L92 8 Q65 18 38 8Z" fill="#CA9A5B" /><path d="M46 30 Q65 38 84 30 Q124 62 118 108 Q116 126 98 126 H32 Q14 126 12 108 Q6 62 46 30Z" fill="#DDB27A" /><path d="M84 30 Q124 62 118 108 Q116 126 98 126 H74 Q104 84 84 30Z" fill="#1C1008" opacity={0.15} /><path d="M44 31 Q65 41 86 31" stroke="#92400E" strokeWidth={7} strokeLinecap="round" fill="none" /><path d="M27 72 Q24 92 28 108" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.4} /><text x={65} y={96} textAnchor="middle" style={{ font: `800 40px ${DISPLAY}` }} fill="#7C2D12">{chu}</text></svg>;
/** nhãn giảm giá treo dây */
const Mac: React.FC<{ size?: number; chu: string; c?: string }> = ({ size = 150, chu, c = C.bad }) => <svg width={size} height={size * 0.62} viewBox="0 0 150 93" style={{ display: "block", overflow: "visible" }}><path d="M4 46 L34 8 Q38 4 44 4 H138 Q146 4 146 12 V81 Q146 89 138 89 H44 Q38 89 34 85Z" fill={c} /><path d="M6 50 H146 V81 Q146 89 138 89 H44 Q38 89 34 85Z" fill="#1C1008" opacity={0.14} /><circle cx={34} cy={46} r={9} fill="#fff" /><text x={96} y={61} textAnchor="middle" style={{ font: `800 ${chu.length > 4 ? 30 : 40}px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{chu}</text></svg>;
const Qua: React.FC<{ size?: number }> = ({ size = 130 }) => <svg width={size} height={size} viewBox="0 0 130 130" style={{ display: "block", overflow: "visible" }}><rect x={14} y={54} width={102} height={72} rx={8} fill="#EC4899" /><path d="M80 54 H108 Q116 54 116 62 V118 Q116 126 108 126 H80Z" fill="#1C1008" opacity={0.16} /><rect x={6} y={36} width={118} height={26} rx={7} fill="#F472B6" /><rect x={54} y={36} width={22} height={90} fill="#FDE68A" /><path d="M65 36 Q30 34 34 14 Q48 0 65 36 Q82 0 96 14 Q100 34 65 36Z" fill="#FBBF24" /><path d="M65 36 Q46 28 42 16 M65 36 Q84 28 88 16" stroke="#B45309" strokeWidth={4} fill="none" opacity={0.5} /></svg>;
const Khien: React.FC<{ size?: number }> = ({ size = 200 }) => <svg width={size} height={size * 1.16} viewBox="0 0 200 232" style={{ display: "block", overflow: "visible" }}><path d="M100 6 Q140 34 190 34 Q196 160 100 226 Q4 160 10 34 Q60 34 100 6Z" fill="#B45309" /><path d="M100 24 Q136 48 176 50 Q178 150 100 206 Q22 150 24 50 Q64 48 100 24Z" fill={AMBER} /><path d="M100 24 Q136 48 176 50 Q178 150 100 206Z" fill="#1C1008" opacity={0.14} /><path d="M62 116 L92 146 L144 86" stroke="#fff" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>;
const Mien: React.FC<{ w: number }> = ({ w: W }) => <svg width={W} height={W * 0.62} viewBox="0 0 160 100" style={{ display: "block", overflow: "visible" }}><path d="M14 92 L4 26 L46 56 L80 6 L114 56 L156 26 L146 92Z" fill="#FBBF24" /><path d="M80 6 L114 56 L156 26 L146 92 H100Z" fill="#D97706" opacity={0.4} /><rect x={14} y={80} width={132} height={16} rx={5} fill="#D97706" />{[[4, 24, ROSE], [80, 6, SKY], [156, 24, EMERALD]].map(([x, y, c]) => <circle key={x} cx={x as number} cy={y as number} r={9} fill={c as string} />)}</svg>;

/* ---------- 00. Về đích +30%, tiệc xong thì lãi giảm ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), dich = w(b, 1, "đích") + 6, giam = w(b, 4, "lãi"), ep = w(b, 6, "ép"), nem = w(b, 6, "bằng");
  const di = muot(f, 24, dich, 0, 1), di0 = di * 460, nhip = f < dich ? f : dich, dut = ti(f, dich, 8);
  const bay = muot(f, ep, nem + 34, 0, 1), BY = 128 + 168 * (1 - bay) + Math.sin(f / 17) * 5 * bay;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <div style={{ position: "absolute", left: 60, right: 60, top: DAT0 - 34, height: 34, borderRadius: 10, background: "#E2785A" }}>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 9 + i * 12, height: 3, background: "#fff", opacity: 0.6 }} />)}</div>
        {/* cổng đích */}
        <Pop at={w(b, 0, "chỉ")} kieu="roi" style={{ left: 1220, top: 236 }}><svg width={600} height={568} style={{ display: "block", overflow: "visible" }}><rect x={6} y={60} width={26} height={508} rx={6} fill="#57504A" /><rect x={568} y={60} width={26} height={508} rx={6} fill="#57504A" /><rect x={22} y={60} width={10} height={508} fill="#1C1008" opacity={0.25} /><rect x={584} y={60} width={10} height={508} fill="#1C1008" opacity={0.25} /><rect x={0} y={0} width={600} height={176} rx={22} fill={C.acc} /><rect x={0} y={132} width={600} height={44} rx={22} fill="#1C1008" opacity={0.16} />{Array.from({ length: 20 }, (_, i) => <rect key={i} x={12 + (i % 20) * 29} y={i % 2 ? 176 : 191} width={29} height={15} fill="#292524" />)}</svg><div style={{ position: "absolute", left: 0, top: 16, width: 600, textAlign: "center", ...TO(118, "#fff") }}>+30%</div></Pop>
        {/* dải băng đích đứt đôi */}
        <Pop at={w(b, 0, "chỉ") + 6} style={{ left: 0, top: 0 }} kieu="quet"><svg width={1920} height={850} style={{ overflow: "visible" }}><path d={`M1240 640 Q${1240 + 130 * dut} ${640 + 180 * dut} ${1510 - 250 * dut} ${640 + 150 * dut}`} stroke={ROSE} strokeWidth={16} fill="none" strokeLinecap="round" /><path d={`M1802 640 Q${1802 - 80 * dut} ${640 + 180 * dut} ${1510 + 250 * dut} ${640 + 150 * dut}`} stroke={ROSE} strokeWidth={16} fill="none" strokeLinecap="round" /></svg></Pop>
        {([[SLATE, "short"], [ROSE, "bun"], [EMERALD, "long"], [SKY, "glasses"]] as const).map(([c, l], i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${di0}px, ${-Math.abs(Math.sin((nhip + i * 5) / 4.4)) * 16 * Math.min(1, (dich + 10 - f) / 10 > 0 ? 1 : 0) * muot(f, 20, 30, 0, 1) * muot(f, dich - 8, dich, 1, 0)}px)` }}><Ng at={4 + i * 4} x={90 + i * 196} y={DAT0 - 300} size={280} shirt={c} look={l} mood="neutral" moc={[[dich, "happy"]]} raise={f > t2 && i % 2 === 1} /></div>)}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${di0}px)`, opacity: ti(f, w(b, 0, "ba") - 4) }}><div style={{ position: "absolute", left: 210, top: 330, width: 520, textAlign: "center", ...TO(170, C.ok), fontVariantNumeric: "tabular-nums" }}>+{Math.round(30 * di)}%</div></div>
        <Dau0 at={0} size={88} base={<>Chỉ tiêu: <Acc>doanh số +30%</Acc></>} steps={[[t2 - 4, <>Về đích, <Acc c="#047857">mở tiệc!</Acc></>]]} />
        <Ng at={t2} x={1420} y={DAT0 - 340} size={320} shirt="#44403C" tie mood="happy" raise />
        <GiayMau tu={t2 - 6} tat={t3 + 20} />
        <Note top={862} />
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Một tuần sau…</>} steps={[[giam - 4, <>…mà <Acc c={C.bad}>lãi giảm</Acc></>], [s(b, 4), <>Bán <Acc c="#047857">nhiều hơn hẳn</Acc></>]]} />
        <Ng at={t3} x={770} size={400} shirt={C.acc} look="bun" mood="blank" moc={[[giam, "worried"]]} />
        <Pop at={s(b, 3, 0.7)} kieu="xoay" style={{ left: 850, top: DAT0 - 128, zIndex: 3 }}><svg width={240} height={132} viewBox="0 0 240 132"><path d="M4 12 Q62 -6 120 14 Q178 -6 236 12 V124 Q178 106 120 126 Q62 106 4 124Z" fill="#1D4ED8" /><path d="M14 10 Q66 -4 118 16 V116 Q66 98 14 114Z" fill="#fff" /><path d="M226 10 Q174 -4 122 16 V116 Q174 98 226 114Z" fill="#F1F0EE" />{[34, 54, 74].map((y) => <path key={y} d={`M28 ${y} Q66 ${y - 10} 104 ${y + 6} M136 ${y + 6} Q174 ${y - 10} 212 ${y}`} stroke="#C7C2BC" strokeWidth={6} fill="none" strokeLinecap="round" />)}</svg></Pop>
        {/* 10 thùng thành 13 */}
        {Array.from({ length: 13 }, (_, i) => { const hang = Math.floor(i / 4), at = i < 10 ? t3 + 4 + i * 1.6 : w(b, 4, "nhiều") + (i - 10) * 6; return <Roi key={i} at={at} x={104 + (i % 4) * 158 + (hang % 2) * 12} y={DAT0 - 122 * (hang + 1)} cao={420}><Thung size={152} c={i < 10 ? "#D9A066" : "#34D399"} /></Roi>; })}
        <Chu at={w(b, 4, "nhiều") + 14} x={620} y={330} w={300} size={84} c="#047857">+30%</Chu>
        {/* 25 xu còn 22 */}
        {Array.from({ length: 25 }, (_, i) => { const cot = i % 5, hang = Math.floor(i / 5), mat = hang === 4 && cot > 1, at = giam + (cot - 2) * 5, r = mat ? Math.max(0, f - at) : 0; return <Roi key={i} at={t3 + 10 + i * 0.9} x={1206 + cot * 126} y={DAT0 - 56 - hang * 60} cao={460} z={mat ? 4 : undefined}><div style={{ transform: `translate(${r * 7}px, ${-r * 9 + 0.7 * r * r}px) rotate(${r * 6}deg)`, opacity: mat ? muot(f, at + 14, at + 26, 1, 0) : 1 }}><Dong w={122} /></div></Roi>; })}
        <Chu at={giam + 8} x={1520} y={352} w={560} size={84} c={C.bad}>lãi giảm</Chu>
        <Note top={862}>số minh hoạ · mỗi thùng 100 triệu tiền hàng, mỗi đồng xu 10 triệu tiền lãi</Note>
      </Phase>
      <Phase from={t5}>
        <Dat y={DAT0} />
        {[[0, 640, 0], [60, 560, 1]].map(([x, , i]) => <React.Fragment key={i}><Pop at={t5 + i * 4} kieu="moc" style={{ left: 120 + x + i * 380, top: 330 }}><div style={{ width: 360, height: DAT0 - 330, boxSizing: "border-box", background: "#FFFDF6", border: "5px solid #D9C8A8", borderRadius: 18, padding: 34 }}>{Array.from({ length: 7 }, (_, j) => <div key={j} style={{ height: 13, borderRadius: 7, background: "#E9DFCB", width: `${[90, 70, 100, 58, 84, 96, 46][(j + i * 3) % 7]}%`, marginBottom: 40 }} />)}</div></Pop></React.Fragment>)}
        <Dau at={w(b, 5, "nhầm")} x={128} y={500} size={62} c={C.ok} goc={-8}>TÍNH ĐÚNG</Dau><Dau at={w(b, 5, "phá")} x={566} y={560} size={62} c={C.ok} goc={7}>ĐÚNG LUẬT</Dau>
        {/* khinh khí cầu doanh số: muốn bay cao hơn thì ném tiền lãi xuống */}
        <Pop at={t5 + 4} kieu="moc" style={{ left: 1120, top: 0, width: 620, height: DAT0 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${BY}px)` }}>
          <svg width={620} height={560} viewBox="0 0 620 560" style={{ overflow: "visible", display: "block" }}><path d="M232 352 L254 440 M388 352 L366 440 M290 380 V440 M330 380 V440" stroke="#78716C" strokeWidth={5} /><path d="M310 0 C470 0 540 110 540 200 C540 290 440 350 398 384 H222 C180 350 80 290 80 200 C80 110 150 0 310 0Z" fill={EMERALD} /><path d="M310 0 C400 40 420 130 420 200 C420 290 380 350 356 384 H264 C240 350 200 290 200 200 C200 130 220 40 310 0Z" fill="#A7F3D0" opacity={0.55} /><path d="M310 0 C470 0 540 110 540 200 C540 290 440 350 398 384 H330 C470 300 480 110 310 0Z" fill="#1C1008" opacity={0.13} /><path d="M128 120 Q160 54 230 30" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.45} /><rect x={218} y={376} width={184} height={20} rx={10} fill="#065F46" /><text x={310} y={222} textAnchor="middle" style={{ font: `800 82px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#064E3B">Doanh số</text></svg>
          <div style={{ position: "absolute", left: 232, top: 382, zIndex: 0 }}><Person size={90} shirt={SKY} look="glasses" mood="neutral" /></div><div style={{ position: "absolute", left: 304, top: 380 }}><Person size={90} shirt={ROSE} look="bun" mood="neutral" /></div>
          <svg width={180} height={104} viewBox="0 0 180 104" style={{ position: "absolute", left: 220, top: 438, overflow: "visible" }}><path d="M4 4 H176 L162 94 Q161 102 152 102 H28 Q19 102 18 94Z" fill="#B7793C" /><path d="M14 34 H168 M18 64 H164 M52 8 L58 100 M90 8 V100 M128 8 L122 100" stroke="#7C4A1E" strokeWidth={5} opacity={0.45} /><rect x={0} y={0} width={180} height={18} rx={9} fill="#8A5527" /></svg>
        </div></Pop>
        {[0, 1, 2, 3].map((i) => { const at = ep + 10 + i * 13, T = 26, u = Math.min(1, Math.max(0, (f - at) / T)), Y0 = 440 + BY, dx = [-250, 170, -120, 60][i], YD = DAT0 - 126; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, at, 4), transform: `translate(${1364 + dx * u}px, ${Y0 + (YD - Y0) * u * u + (u >= 1 ? -nay(f, at + T, 9) * 0 : 0)}px) rotate(${(i % 2 ? 1 : -1) * 16 * Math.sin(u * 3.1)}deg)` }}><Tui size={126} /></div>; })}
        <Dau0 at={t5} size={76} phai={680} base={<>Không ai sai, chẳng ai phá luật</>} steps={[[nem, <>Ép lên <Acc c={C.bad}>bằng mọi giá</Acc></>], [s(b, 6), <>Họ làm đúng luật <Acc>sếp đặt ra</Acc></>]]} />
      </Phase>
    </>
  );
};

/* ---------- 01. Goodhart: hơ nóng nhiệt kế · hai thùng một sợi dây ---------- */
const NhietKe: React.FC<{ v: number; co: number }> = ({ v, co }) => { const H = 440, y = 40 + H * (1 - v); return <svg width={490} height={604} viewBox="0 0 560 690" style={{ overflow: "visible", display: "block" }}>
  <rect x={176} y={0} width={148} height={560} rx={74} fill="#fff" stroke="#D6D0C8" strokeWidth={8} /><circle cx={250} cy={590} r={92} fill="#fff" stroke="#D6D0C8" strokeWidth={8} /><rect x={181} y={440} width={138} height={90} fill="#fff" />
  <rect x={222} y={36} width={56} height={520} rx={28} fill="#EFECE8" /><rect x={222} y={y} width={56} height={590 - y} rx={28} fill="#EF4444" /><circle cx={250} cy={590} r={70} fill="#EF4444" /><path d="M204 574 Q210 546 234 540" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.6} /><path d="M196 74 V420" stroke="#1C1008" strokeWidth={0} />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M292 ${56 + i * 68} h22`} stroke="#A8A29E" strokeWidth={6} strokeLinecap="round" />)}
  <g opacity={co}><path d="M170 124 H430" stroke={C.acc} strokeWidth={10} strokeLinecap="round" strokeDasharray="24 16" /><path d="M430 60 V190" stroke="#57504A" strokeWidth={10} strokeLinecap="round" /><path d="M432 62 H560 L532 96 L560 130 H432Z" fill={C.acc} /></g>
</svg>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t2 = s(b, 2), t6 = s(b, 6), mt = w(b, 1, "mục"), no = w(b, 1, "nó"), t7 = s(b, 7);
  const nong = muot(f, mt + 14, no + 4, 0, 1), run = Math.sin(f * 1.5) * 2.4;
  const keo = 0.34 * (muot(f, s(b, 3), s(b, 3, 0.5), 0, 1) - muot(f, s(b, 3, 1.3), s(b, 3, 2), 0, 1)), roi = [w(b, 4, "xả"), w(b, 4, "kẹp"), w(b, 4, "gánh")];
  const go = muot(f, s(b, 5), s(b, 5, 3.4), 0, 1), d = keo + roi.reduce((a, t) => a + 0.13 * swing(f, t + 14, 10, 90), 0) + go * 0.61, YL = 420 - d * 130, YR = 420 + d * 130, X1 = 640, X2 = 1290, lac = Math.sin(f / 16) * 0.9;
  const thung = (x: number, y: number, c: string, t: string, v: React.ReactNode) => <g transform={`rotate(${lac} ${x} 240)`}><path d={`M${x} 240 V${y - 70} M${x - 150} ${y + 4} L${x} ${y - 70} L${x + 150} ${y + 4}`} fill="none" stroke="#A3917B" strokeWidth={9} strokeLinejoin="round" /><rect x={x - 190} y={y} width={380} height={190} rx={22} fill={c} /><path d={`M${x + 90} ${y} H${x + 168} a22 22 0 0 1 22 22 V${y + 168} a22 22 0 0 1 -22 22 H${x + 90}Z`} fill="#1C1008" opacity={0.13} /><path d={`M${x - 166} ${y + 22} H${x + 60}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /><text x={x} y={y + 74} textAnchor="middle" style={{ font: `700 46px ${DISPLAY}` }} fill="#fff">{t}</text><text x={x} y={y + 156} textAnchor="middle" style={{ font: `800 86px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{v}</text></g>;
  const rr = (x: number) => <g><path d={`M${x} 176 V226`} stroke="#57504A" strokeWidth={14} /><circle cx={x} cy={236} r={44} fill="#57504A" /><circle cx={x} cy={236} r={31} fill="#D6D0C8" /><g transform={`rotate(${d * 180} ${x} 236)`}>{[0, 60, 120].map((a) => <path key={a} d="M-31 0 H31" transform={`translate(${x} 236) rotate(${a})`} stroke="#8A817A" strokeWidth={7} />)}</g><circle cx={x} cy={236} r={9} fill="#292524" /></g>;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Định luật <Acc>Goodhart</Acc></>} steps={[[no, <>…thì <Acc c={C.bad}>hết đo được gì</Acc></>], [w(b, 1, "thước"), <>Thước đo thành <Acc>mục tiêu</Acc></>]]} />
        {/* cửa sổ tuyết: căn phòng lạnh thật */}
        <Pop at={4} kieu="xoay" style={{ left: 110, top: 270 }}><div style={{ position: "relative", width: 560, height: 420, borderRadius: 20, overflow: "hidden", background: "linear-gradient(#93C5FD,#DBEAFE)" }}><svg width={560} height={420}><path d="M0 340 Q140 270 290 330 T560 300 V420 H0Z" fill="#fff" />{Array.from({ length: 34 }, (_, i) => { const y = ((i * 97) % 420 + f * (1.6 + (i % 3) * 0.7)) % 440; return <circle key={i} cx={(i * 131) % 560 + Math.sin(f / 18 + i) * 12} cy={y - 10} r={4 + (i % 3) * 2} fill="#fff" />; })}</svg><svg width={560} height={420} style={{ position: "absolute", left: 0, top: 0 }}><path d="M280 0 V420 M0 210 H560" stroke="#B98350" strokeWidth={18} /><rect x={11} y={11} width={538} height={398} rx={12} fill="none" stroke="#B98350" strokeWidth={22} /></svg></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${run}px)` }}><Ng at={6} x={210} size={400} shirt={SKY} look="bob" mood="worried" /></div>
        <svg width={420} height={150} viewBox="0 0 420 150" style={{ position: "absolute", left: 200, top: 700, transform: `translateX(${run}px)`, opacity: ti(f, 12) }}><path d="M60 20 Q210 90 360 20 L372 66 Q210 140 48 66Z" fill={ROSE} /><path d="M300 74 L352 64 L366 132 H316Z" fill="#E11D48" /><path d="M96 40 L90 90 M150 58 L146 106 M210 64 V112 M270 58 L274 106 M322 40 L330 88" stroke="#fff" strokeWidth={10} opacity={0.35} /></svg>
        <Pop at={8} kieu="moc" style={{ left: 774, top: 238 }}><NhietKe v={0.12 + 0.69 * nong} co={ti(f, mt)} /></Pop>
        {/* hơ cốc nước nóng vào bầu nhiệt kế */}
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, mt + 6), transform: `translateX(${muot(f, mt + 6, mt + 22, 260, 0)}px)` }}><div style={{ position: "absolute", left: 1090, top: 580, transform: "scaleX(-1)" }}><Icon name="cup" size={250} color={AMBER} /></div><div style={{ position: "absolute", left: 1370, top: DAT0 - 420 }}><Person size={420} shirt="#44403C" tie mood="happy" /></div></div>
        <Chu at={no + 4} x={1500} y={286} w={620} size={76} c="#047857">số thì đẹp</Chu><Chu at={w(b, 1, "tốt")} x={390} y={300} w={560} size={62} c="#1D4ED8"><span style={{ background: "rgba(255,255,255,.92)", borderRadius: 18, padding: "4px 26px" }}>phòng vẫn lạnh</span></Chu>
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        <Dat y={DAT0} />
        <Pop at={t2} kieu="xoay" style={{ left: 0, top: 0 }}><svg width={1920} height={850} style={{ display: "block", overflow: "visible" }}><rect x={420} y={118} width={1090} height={58} rx={16} fill="#B7793C" /><rect x={420} y={156} width={1090} height={20} rx={10} fill="#1C1008" opacity={0.2} /><path d={`M${X1} 194 H${X2}`} stroke="#A3917B" strokeWidth={9} />{thung(X1, YL, EMERALD, "Doanh số", <>{`${comma(1 + 0.3 * go, go > 0.01 && go < 0.99 ? 2 : go >= 0.99 ? 1 : 0)} tỷ`}</>)}{thung(X2, YR, "#E11D48", "Biên lãi", `${Math.round(25 - 8 * go)}%`)}{rr(X1)}{rr(X2)}</svg></Pop>
        {/* kéo thử một đầu: đầu kia nhúc nhích */}
        <Ng at={t2 + 6} x={110} size={330} shirt="#44403C" tie mood="neutral" moc={[[s(b, 3, 1), "happy"]]} />
        <Khi tu={s(b, 3) - 6} den={roi[0] - 4}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${X2 + 80} ${YR + 186} Q${X2 + 110} ${(YR + 186 + 700) / 2} ${X2 + 230} 706`} stroke="#A3917B" strokeWidth={9} fill="none" /></svg></Khi>
        <Ng at={s(b, 3) - 6} x={1500} size={320} shirt={SKY} look="glasses" mood="neutral" />
        {[<Mac key="m" size={124} chu="−%" />, <Qua key="q" size={112} />, <Icon key="x" name="box" size={124} />].map((v, i) => { const u = Math.min(1, Math.max(0, (f - roi[i]) / 15)), xe = X2 - 122 + i * 122 - 60, h = [80, 112, 118][i]; return f < roi[i] ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, roi[i], 4), transform: `translate(${1600 + (xe - 1600) * u}px, ${600 + (YR - h - 600) * u - Math.sin(u * Math.PI) * 260}px) rotate(${(1 - u) * 90}deg)` }}>{v}</div>; })}
        {(["giảm giá", "quà", "phí ship"] as const).map((t, i) => <Chu key={t} at={roi[i] + 4} x={1520} y={216 + i * 66} w={400} size={52} trai c={C.bad}>{t}</Chu>)}
        <Note at={s(b, 5)} top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Tiền lãi về túi</>} steps={[[t7, <>Bán cực hơn, <Acc c={C.bad}>về ít tiền hơn</Acc></>]]} />
        {([[250, 480, t6 + 6, "1 tỷ × 25%", EMERALD], [221, 1040, w(b, 6, "221") - 10, "1,3 tỷ × 17%", C.bad]] as [number, number, number, string, string][]).map(([v, x, at, pt, c], i) => { const day = muot(f, at + 4, at + 34, 0, 1), H = v * 1.72; return <React.Fragment key={i}>
          <Pop at={at} kieu="moc" style={{ left: x, top: 330 }}><svg width={400} height={506} viewBox="0 0 400 506" style={{ display: "block", overflow: "visible" }}><defs><clipPath id={`gh${i}`}><rect x={26} y={496 - H * day} width={348} height={H * day + 2} rx={16} /></clipPath></defs><rect x={14} y={30} width={372} height={474} rx={46} fill="#EAF6FC" /><g clipPath={`url(#gh${i})`}><rect x={26} y={0} width={348} height={498} rx={36} fill="#F59E0B" />{Array.from({ length: 60 }, (_, j) => <g key={j}><ellipse cx={58 + (j % 6) * 58 + (Math.floor(j / 6) % 2) * 20} cy={480 - Math.floor(j / 6) * 46} rx={31} ry={16} fill="#FBBF24" /><ellipse cx={58 + (j % 6) * 58 + (Math.floor(j / 6) % 2) * 20} cy={480 - Math.floor(j / 6) * 46} rx={20} ry={9} fill="none" stroke="#D97706" strokeWidth={3} opacity={0.6} /></g>)}</g><rect x={14} y={30} width={372} height={474} rx={46} fill="none" stroke="#9CC7DD" strokeWidth={8} /><path d="M44 90 V400" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.7} /><rect x={34} y={2} width={332} height={40} rx={14} fill="#9CC7DD" /></svg></Pop>
          <Chu at={at + 14} x={x + 200} y={232} w={600} size={80} c={i ? C.bad : C.ink}>{v} triệu</Chu><Chu at={at + 6} x={x + 200} y={712} w={380} size={50}><span style={{ background: "rgba(255,255,255,.93)", borderRadius: 16, padding: "6px 22px", color: c === EMERALD ? "#047857" : c }}>{pt}</span></Chu>
        </React.Fragment>; })}
        <Ng at={t6 + 4} x={110} size={360} shirt={SKY} look="glasses" mood="happy" />
        <Ng at={w(b, 6, "221") - 6} x={1450} size={360} shirt={SKY} look="glasses" mood="neutral" moc={[[t7, "sick"]]} />
        {[0, 1, 2].map((i) => <Roi key={i} at={t7 + 4 + i * 5} x={1524 + (i % 2) * 14} y={DAT0 - 360 - 92 * (i + 1) + 36} cao={330}><Thung size={118} /></Roi>)}
        <Note top={862}>số minh hoạ · mực tiền vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Ba khuôn mặt của một cái bẫy ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), hoan = w(b, 1, "kể") - 4, cho = w(b, 2, "họ"), xl = w(b, 2, "đã"), toi = w(b, 6, "bị");
  const di = (f - t1) * 7, giay = Math.round(muot(f, t2 + 10, xl, 120, 3)), tai = Math.round(muot(f, t3 + 8, t4 - 4, 0, 50));
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dau0 at={0} size={92} base={<>Một cái bẫy, <Acc c={C.bad}>nhiều khuôn mặt</Acc></>} />
        {[SKY, C.acc, ROSE].map((c, i) => <Pop key={c} at={2 + i * 7} kieu="treo" style={{ left: 180 + i * 540, top: 260 }}><div style={{ width: 480, transform: `rotate(${Math.sin(f / 13 + i * 1.4) * 4}deg)`, transformOrigin: "50% 0" }}><svg width={480} height={90} style={{ display: "block", overflow: "visible" }}><path d="M240 -44 V0 M240 0 V20 M240 20 L96 92 M240 20 L384 92" stroke="#A3917B" strokeWidth={7} fill="none" /></svg><Icon name="mask" size={480} color={c} style={{ display: "block", marginTop: -34 }} /></div></Pop>)}
      </Phase>
      {/* đơn chạy ra ào ào, đơn hoàn chạy về ở băng dưới */}
      <Phase from={t1} to={t2 - 2}>
        <Dau0 at={t1} size={84} base={<>Thưởng theo <Acc>số đơn</Acc></>} steps={[[hoan, <>…đơn <Acc c={C.bad}>chắc chắn hoàn</Acc> cũng chốt</>]]} />
        <Dat y={DAT0} x={100} w={520} />
        <Ng at={t1} x={110} size={440} shirt={AMBER} look="short" mood="happy" raise />
        <Pop at={t1 + 4} kieu="treo" style={{ left: 130, top: 232, width: 400, textAlign: "center" }}><div style={{ background: "#292524", borderRadius: 22, padding: "10px 0 14px", ...TO(96, "#FDE68A"), fontVariantNumeric: "tabular-nums" }}>{Math.max(0, Math.floor((f - t1 - 8) / 9))}<span style={{ fontSize: 48, letterSpacing: "-.02em", color: "#fff" }}> đơn</span></div></Pop>
        <div style={{ position: "absolute", left: 640, top: 230, width: 1180, height: 300, overflow: "hidden", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)", maskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)", opacity: ti(f, t1 + 4) }}>{Array.from({ length: 7 }, (_, i) => { const x = ((i * 250 + di) % 1750) - 260; return <div key={i} style={{ position: "absolute", left: 0, top: 58, transform: `translateX(${x}px)` }}><Thung size={196} nhan="chốt" /></div>; })}</div>
        <Pop at={t1 + 4} kieu="quet" style={{ left: 640, top: 444 }}><Bang w={1180} di={di} /></Pop>
        <Khi tu={hoan}><div style={{ position: "absolute", left: 640, top: 540, width: 1180, height: 240, overflow: "hidden", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)", maskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)" }}>{Array.from({ length: 5 }, (_, i) => { const x = 1240 - ((f - hoan) * 11 - i * 290); return f - hoan < 0 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 62, transform: `translateX(${Math.max(x, 34 + i * 228)}px)` }}><Thung size={196} c="#E8837A" nhan={<span style={{ color: C.bad }}>HOÀN</span>} /></div>; })}</div><div style={{ position: "absolute", left: 640, top: 750 }}><Bang w={1180} di={-Math.min(f - hoan, 116) * 11} /></div></Khi>
      </Phase>
      {/* trả lời cho có rồi bấm đã xử lý */}
      <Phase from={t2} to={t3 - 2}>
        <Dau0 at={t2} size={84} base={<>Bắt trả lời <Acc>trong 2 phút</Acc></>} steps={[[cho, <>…thì trả lời <Acc c={C.bad}>cho có</Acc></>]]} />
        <Dat y={DAT0} />
        <Pop at={t2 + 4} kieu="roi" style={{ left: 120, top: 250 }}><div style={{ position: "relative" }}><Icon name="stopwatch" size={400} color={AMBER} /></div></Pop>
        <Chu at={t2 + 8} x={320} y={672} w={460} size={120}><span style={{ fontVariantNumeric: "tabular-nums", color: giay < 30 ? C.bad : C.ink }}>{Math.floor(giay / 60)}:{String(giay % 60).padStart(2, "0")}</span></Chu>
        <Ng at={t2 + 4} x={640} size={440} shirt={EMERALD} look="long" mood="neutral" moc={[[cho, "blank"]]} />
        <Pop at={t2 + 8} kieu="moc" style={{ left: 610, top: 738, zIndex: 3 }}><svg width={520} height={98} style={{ display: "block", overflow: "visible" }}><rect x={180} y={-92} width={170} height={98} rx={12} fill="#44403C" /><circle cx={265} cy={-44} r={13} fill="#A8A29E" /><rect width={520} height={98} rx={14} fill="#B7793C" /><rect y={74} width={520} height={24} rx={12} fill="#1C1008" opacity={0.18} /></svg></Pop>
        <Ng at={t2 + 16} x={1400} size={400} shirt={ROSE} look="bob" mood="neutral" moc={[[w(b, 2, "cho") + 6, "worried"]]} />
        <Bong at={t2 + 22} x={1210} y={262} size={52} duoi="phai">Áo giao sai size rồi!</Bong>
        <Bong at={cho} x={960} y={428} size={46} c={EMERALD}>Dạ shop ghi nhận ạ</Bong>
        <Dau at={xl} x={1240} y={690} size={84} c={C.ok} goc={-6}>ĐÃ XỬ LÝ</Dau>
      </Phase>
      {/* lượt tải rác */}
      <Phase from={t3} to={t5 - 2}>
        <Dau0 at={t3} size={84} base={<>Đòi <Acc>lượt tải app</Acc></>} steps={[[t4, <>Tải xong là <Acc c={C.bad}>xoá</Acc></>]]} />
        <div style={{ position: "absolute", left: 116, top: 222, ...TO(150, C.acc), fontVariantNumeric: "tabular-nums", opacity: ti(f, t3 + 4) }}>{tai ? `${tai}.000` : 0}<span style={{ fontSize: 64, letterSpacing: "-.02em", color: C.ink }}> lượt tải</span></div>
        <Pop at={t3 + 6} kieu="moc" style={{ left: 1420, top: 420 }}><ThungRac size={360} mo={muot(f, t4 - 10, t4 + 2, 0, 1)} /></Pop>
        {Array.from({ length: 27 }, (_, i) => { const x = 116 + (i % 9) * 142, y = 420 + Math.floor(i / 9) * 142, at = t3 + 8 + i * 2, giu = i === 13, bo = t4 + 2 + ((i * 7) % 27) * 0.8, u = giu ? 0 : muot(f, bo, bo + 15, 0, 1), c = GM[(i * 3) % 5]; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${x + (1545 - x) * u}px, ${y - nay(f, at, 9) * 300 + (500 - y) * u - Math.sin(u * Math.PI) * 170}px) rotate(${u * 220}deg) scale(${1 - 0.55 * u})`, opacity: ti(f, at, 4) * (u > 0.8 ? (1 - u) * 5 : 1) }}><div style={{ position: "relative", width: 120, height: 120, borderRadius: 30, background: giu ? EMERALD : c, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.14)" }}><svg width={120} height={120} viewBox="0 0 120 120"><path d="M60 28 V70 M42 54 L60 72 L78 54 M36 88 H84" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></div></div>; })}
        <Chu at={t4 + 24} x={752} y={720} w={760} size={64} c="#047857">còn đúng người này</Chu>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* ngai vàng và bóng tối */}
      <Phase from={t5}>
        <div style={{ position: "absolute", left: 960, top: 100, width: 860, height: DAT0 - 100, borderRadius: "0 36px 0 0", background: "#1C1917", opacity: muot(f, toi - 6, toi + 16, 0.08, 0.94) }} />
        <svg width={860} height={740} style={{ position: "absolute", left: 100, top: 98, opacity: ti(f, t5) }}><path d="M0 0 H860 V738 H0Z" fill="#FFF7E0" /><path d="M430 -10 L190 738 H670Z" fill="#FDE68A" opacity={0.6} /></svg>
        <Pop at={t5} kieu="moc" style={{ left: 260, top: 650 }}><svg width={540} height={186}><path d="M0 124 H540 V186 H0Z" fill="#9F1239" /><path d="M60 62 H480 V124 H60Z" fill="#BE123C" /><path d="M120 0 H420 V62 H120Z" fill="#E11D48" /><path d="M420 0 V62 H480 V124 H540 V186 H440 V124 H400 V62 H360 V0Z" fill="#1C1008" opacity={0.15} /></svg></Pop>
        <Pop at={t5 + 4} kieu="roi" style={{ left: 310, top: 396 }}><div style={{ width: 440, height: 254, boxSizing: "border-box", borderRadius: 30, background: EMERALD, boxShadow: "inset 0 -34px 0 rgba(28,16,8,.13)", textAlign: "center", paddingTop: 34, ...TO(66, "#fff") }}>Con số<br />được thưởng</div></Pop>
        <Roi at={w(b, 6, "vua") - 8} x={420} y={258} cao={300} z={4}><Mien w={220} /></Roi>
        <Pop at={t5 + 8} kieu="roi" style={{ left: 1200, top: 500 }}><div style={{ transform: `translateY(${muot(f, toi, toi + 24, 0, 52)}px) rotate(${muot(f, toi, toi + 24, 0, 7)}deg)`, width: 380, height: 250, boxSizing: "border-box", borderRadius: 30, background: "#78716C", boxShadow: "inset 0 -34px 0 rgba(28,16,8,.2)", textAlign: "center", paddingTop: 34, ...TO(62, "#E7E5E4") }}>Con số<br />bị quên</div></Pop>
        <Dat y={DAT0} />
        <Chu at={toi + 8} x={1390} y={190} w={800} size={86} c="#FCA5A5">hi sinh<br />trong bóng tối</Chu>
        <Chu at={w(b, 6, "được")} x={530} y={130} w={800} size={86} c="#92400E">được làm vua</Chu>
      </Phase>
    </>
  );
};

/* ---------- 03. Lan can ---------- */
const CAP: [string, React.ReactNode, "money" | "box" | "stopwatch" | "phoneLive", string, number, string][] = [["Doanh số", "biên lãi", "money", SKY, 7, "biên"], ["Số đơn", "tỷ lệ hoàn", "box", AMBER, 8, "tỷ"], ["Tốc độ trả lời", "mức hài lòng", "stopwatch", EMERALD, 9, "mức"], ["Lượt tải", "còn dùng sau 7 ngày", "phoneLive", "#8B5CF6", 10, "người"]];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), k0 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t11 = s(b, 11), canh = w(b, 3, "con");
  const vut = muot(f, 8, k0, 0, 1) - swing(f, k0 + 2, 11, 90), nghieng = Math.sin(f / 6.5) * 9 * ti(f, t2 + 6, 20) * muot(f, canh + 6, canh + 26, 1, 0);
  const xe = muot(f, t4 - 6, t5 + 6, -520, 1250), k = muot(f, t5 + 4, t7 - 6, 0.05, 0.93), kd = k + 0.07, PX = 1500, yOf = (x: number) => 27.6 - 4.9 * Math.sin(x * 2.9 + 0.2) ** 2 + 0.4 * Math.sin(x * 9), Y = (v: number) => 790 - (v - 14) * 34;
  const lay = w(b, 11, "gian"), hs = w(b, 11, "hi"), t12 = s(b, 12), rut = muot(f, lay, lay + 14, 0, 1), bo = muot(f, lay + 14, lay + 40, 0, 1), rung = Math.sin(f / 4) * 1.6 * ti(f, lay + 6, 14) * muot(f, t12, t12 + 20, 1, 0.2);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Bỏ hết chỉ tiêu à?</>} steps={[[canh, <>…cần <Acc c="#B45309">một con số canh</Acc> đi kèm</>], [t3, <>Mỗi con số muốn đẩy lên…</>], [t2, <>Đừng để nó <Acc c={C.bad}>đứng một mình</Acc></>]]} />
        <Khi den={t2 + 4} d={10}><Pop at={2} kieu="moc" style={{ left: 790, top: DAT0 - 380 }}><ThungRac size={330} mo={1} /></Pop><Ng at={0} x={230} size={420} shirt="#44403C" tie mood="worried" moc={[[k0 + 6, "happy"]]} /></Khi>
        <Khi tu={t2 - 2} d={10}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><g transform={`rotate(${nghieng * 0.55} 955 836)`}><path d="M943 836 V560 H967 V836Z" fill="#A3917B" /><path d="M957 836 V560 H967 V836Z" fill="#1C1008" opacity={0.18} /></g><path d="M850 836 Q860 806 955 804 Q1050 806 1060 836Z" fill="#8A7661" /></svg></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transformOrigin: "955px 836px", transform: `rotate(${nghieng * 0.55}deg)` }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${785}px, ${236 + 150 * Math.max(-0.12, vut)}px) rotate(${Math.max(0, vut) * 24}deg)`, opacity: ti(f, 2) }}><Icon name="target" size={340} /></div></div>
        <Khi den={t3} d={10}><Dau at={k0} x={1180} y={420} size={140} goc={-8}>KHÔNG</Dau></Khi>
        <Ng at={canh} x={1200} size={440} shirt={SLATE} look="short" beard mood="neutral" z={4} />
        <Pop at={canh + 6} kieu="xoay" style={{ left: 1140, top: 560, zIndex: 5 }}><Khien size={230} /></Pop>
        <Chu at={w(b, 3, "muốn")} x={500} y={470} w={560} size={72} c="#047857">số muốn<br />đẩy lên</Chu><Chu at={w(b, 3, "canh")} x={1720} y={300} w={260} size={72} c="#B45309">số<br />canh</Chu>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 100, overflow: "hidden", borderRadius: 30, background: "linear-gradient(#DCEEFB,#F3F9FD)" }}>
          <div style={{ position: "absolute", left: -100, top: -100 }}><Doi top={400} />
            {([[180, 330, 0], [560, 260, 1], [1020, 300, 0], [1430, 340, 1], [1700, 220, 2]] as const).map(([x, h, l], i) => <div key={i} style={{ position: "absolute", left: x, top: 640 - h }}><Cay h={h} loai={l} gio={Math.sin(f / 24 + i) * 1.4} /></div>)}
            <div style={{ position: "absolute", left: 0, top: 628, width: 1920, height: 230, background: "#57504A" }}><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 12, background: "#8A817A" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 96, height: 9, background: "repeating-linear-gradient(90deg,#FAFAF9 0 80px,transparent 80px 150px)" }} /></div>
            <div style={{ position: "absolute", left: 0, top: 508, transform: `translateX(${xe}px)` }}><Car w={480} color={C.acc} lan={xe} /></div>
            <div style={{ position: "absolute", left: 90, top: 690 }}><Rail w={1760} h={150} k={muot(f, w(b, 4, "tức") - 6, w(b, 4, "tức") + 26, 0, 1)} /></div>
          </div>
        </div>
        <Dau0 at={t4} top={150} size={120} base={<><Acc>Guardrail</Acc></>} steps={[[w(b, 4, "tức"), <><Acc>Guardrail</Acc> = <Acc c="#B45309">lan can</Acc></>]]} />
      </Phase>
      {/* biên lãi chạy như con đường trên bờ vực 22% */}
      <Phase from={t5} to={t7 - 2}>
        <Dau0 at={t5} size={80} base={<>Không phải thứ để <Acc>phấn đấu</Acc></>} steps={[[t6, <>Chỉ cần <Acc c={C.bad}>không vượt vạch này</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={210} y={Y(22)} width={PX} height={DAT0 - Y(22)} fill="#FECACA" opacity={0.75 * ti(f, t6 + 4, 14)} /><path d={`M210 230 V${DAT0} H${210 + PX}`} stroke="#A8A29E" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {[16, 20, 24, 28].map((v) => <g key={v}><path d={`M210 ${Y(v)} H${210 + PX}`} stroke="#D6D0C8" strokeWidth={3} strokeDasharray="4 12" /><text x={190} y={Y(v) + 14} textAnchor="end" style={{ font: `700 40px ${DISPLAY}` }} fill="#8A817A">{v}%</text></g>)}
          <polyline points={Array.from({ length: 161 }, (_, i) => i / 160).filter((x) => x <= Math.min(1, kd)).concat([Math.min(1, kd)]).map((x) => `${210 + x * PX},${Y(yOf(x * 2))}`).join(" ")} fill="none" stroke={EMERALD} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        {(() => { const x = k, dy = (Y(yOf((x + 0.035) * 2)) - Y(yOf((x - 0.035) * 2))) / (0.07 * PX), g = (Math.atan(dy) * 180) / Math.PI; return <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${210 + x * PX - 110}px, ${Y(yOf(x * 2)) - 112}px) rotate(${g}deg)`, transformOrigin: "110px 112px" }}><Car w={220} color={C.acc} lan={x * PX} /></div>; })()}
        <div style={{ position: "absolute", left: 210, top: Y(22) - 14 }}><Rail w={PX} h={96} k={muot(f, t6, t6 + 30, 0, 1)} /></div>
        <Chu trai at={t6 + 12} x={1722} y={Y(22) - 40} w={200} size={64} c={C.bad}>22%</Chu><Chu trai at={t5 + 6} x={236} y={222} w={600} size={48} c="#047857">biên lãi theo ngày</Chu>
        <Chu at={w(b, 6, "vượt")} x={960} y={712} w={900} size={64} c={C.bad}>vùng cấm</Chu>
        <Note top={862}>số minh hoạ · trục dọc bắt đầu từ 14%</Note>
      </Phase>
      {/* bốn xe, mỗi xe một đoạn lan can */}
      <Phase from={t7} to={t11 - 2}>
        <Dau0 at={t7} size={80} base={<>Đẩy số nào, <Acc c="#B45309">canh bằng số gì?</Acc></>} />
        <div style={{ position: "absolute", left: 60, top: 640, width: 1800, height: DAT0 - 640, background: "#57504A", borderRadius: 16, boxShadow: "inset 0 12px 0 #8A817A" }} />
        {CAP.map(([ten, gac, ic, c, i, tu], n) => { const X = 1412 - n * 434, at = s(b, i) - 6, x = muot(f, at, at + 24, -480, X), ra = w(b, i, tu); return <React.Fragment key={ten}>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${x}px)`, opacity: f < at ? 0 : 1 }}><div style={{ position: "absolute", left: -20, top: 226, width: 440, textAlign: "center", ...TO(56) }}>{ten}</div><div style={{ position: "absolute", left: 105, top: 310 }}><Icon name={ic} size={190} /></div><div style={{ position: "absolute", left: 0, top: 480 }}><Car w={400} color={c} lan={x} /></div></div>
          <div style={{ position: "absolute", left: X - 6, top: 690 }}><Rail w={412} h={140} k={muot(f, ra - 6, ra + 12, 0, 1)} /></div>
          <Pop at={ra + 4} kieu="xoay" style={{ left: X - 2, top: 706, width: 404, zIndex: 3, display: "grid", placeItems: "center" }}><div style={{ background: AMBER, borderRadius: 16, padding: "8px 18px", ...TO(n === 3 ? 38 : 50, "#3B1D04"), whiteSpace: "nowrap", boxShadow: "inset 0 -8px 0 rgba(28,16,8,.12)" }}>{gac}</div></Pop>
        </React.Fragment>; })}
      </Phase>
      {/* rút gỗ ở chân tháp để tháp cao thêm */}
      <Phase from={t11}>
        <Dat y={DAT0} />
        <Dau0 at={t11} size={84} base={<>Chưa biết chọn lan can nào?</>} steps={[[t12, <>Cái đó <Acc c="#B45309">chính là lan can</Acc></>], [hs, <>…họ sẽ <Acc c={C.bad}>hi sinh cái gì?</Acc></>], [w(b, 11, "nếu"), <>Nếu ai đó muốn <Acc c={C.bad}>gian con số này</Acc>…</>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${rung}deg)`, transformOrigin: "960px 836px" }}>
          {Array.from({ length: 7 }, (_, r) => Array.from({ length: 3 }, (_, c) => { const mat = r === 1 && c === 0, x = 720 + c * 162, y = DAT0 - 70 * (r + 1), at = t11 + 4 + r * 3 + c; if (mat) return null; return f < at ? null : <div key={`${r}${c}`} style={{ position: "absolute", left: x, top: y, width: 158, height: 66, borderRadius: 10, background: ["#E0B178", "#D49E60", "#E7BD8A"][(r * 2 + c) % 3], boxShadow: "inset 0 -14px 0 rgba(28,16,8,.12), inset 0 6px 0 rgba(255,255,255,.3)", transform: `translateY(${-nay(f, at, 9) * 300}px)`, opacity: ti(f, at, 4) }} />; }))}
          <Pop at={t11 + 26} kieu="moc" style={{ left: 958, top: DAT0 - 70 * 7 - 112, zIndex: 3 }}><svg width={90} height={116}><path d="M12 0 V116" stroke="#57504A" strokeWidth={11} strokeLinecap="round" /><path d="M16 4 H88 L70 32 L88 60 H16Z" fill={C.acc} /></svg></Pop>
        </div>
        {/* thanh bị rút: trượt ra, bay lên đỉnh */}
        {f >= t11 + 8 && (() => { const x0 = 720, y0 = DAT0 - 140, xa = x0 - 210 * rut, u = bo, x = xa + (882 - 162 - 0 - xa) * u, y = y0 + (DAT0 - 70 * 8 - y0) * u - Math.sin(u * Math.PI) * 60; return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t11 + 8, 4), transform: `translate(${x}px, ${y - nay(f, t11 + 8, 9) * 300}px)` }}><div style={{ width: 158, height: 66, borderRadius: 10, background: "#F87171", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.12), inset 0 6px 0 rgba(255,255,255,.3)" }} /></div>; })()}
        <div style={{ position: "absolute", left: 712, top: DAT0 - 145, width: 172, height: 74, borderRadius: 14, border: `7px dashed ${C.bad}`, boxSizing: "border-box", opacity: ti(f, hs) * (0.7 + 0.3 * Math.sin(f / 5)), display: "grid", placeItems: "center", ...TO(56, C.bad) }}>?</div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${-26 * rut + 26 * bo}px)` }}><Ng at={w(b, 11, "nếu")} x={170} size={440} shirt="#334155" look="short" mood="blank" /><Pop at={w(b, 11, "gian") - 8} kieu="xoay" style={{ left: 298, top: DAT0 - 440 + 142 }}><svg width={186} height={62} viewBox="0 0 186 62"><path d="M2 14 Q93 -10 184 14 L176 52 Q140 66 108 40 Q93 32 78 40 Q46 66 10 52Z" fill="#1C1917" /><ellipse cx={54} cy={28} rx={17} ry={11} fill="#fff" /><ellipse cx={132} cy={28} rx={17} ry={11} fill="#fff" /><circle cx={60} cy={28} r={7} fill="#1C1917" /><circle cx={138} cy={28} r={7} fill="#1C1917" /></svg></Pop></div>
        <Ten at={lay + 38} d="M1330 700 V250" c={C.acc} net={16} /><Chu trai at={lay + 40} x={1380} y={260} w={460} size={72} c={C.acc}>con số<br />cao thêm</Chu>
        <Chu trai at={hs + 8} x={1380} y={600} w={460} size={72} c={C.bad}>chân thì<br />rỗng</Chu>
        <div style={{ position: "absolute", left: 560, top: DAT0 - 118, zIndex: 5 }}><Rail w={640} h={118} k={muot(f, t12, t12 + 20, 0, 1)} /></div>
      </Phase>
    </>
  );
};

/* ---------- 04. Shop đổi luật ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), them = w(b, 1, "thêm"), bien = w(b, 1, "biên"), len = muot(f, t4 + 4, w(b, 4, "24") + 14, 0, 24), M = 17, lai = w(b, 6, "lãi", );
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Pop at={0} kieu="moc" style={{ left: 110, top: DAT0 - 640 }}><Quan size={800} c={C.acc} /></Pop>
        <Dau0 at={0} size={84} base={<>Vẫn shop đó, <Acc>luật mới</Acc></>} steps={[[t2, <>Hết <Acc c={C.bad}>xả mã bừa</Acc></>]]} />
        <Pop at={w(b, 1, "chỉ")} kieu="treo" style={{ left: 1010, top: 226, width: 780 }}><div style={{ background: C.acc, borderRadius: 28, padding: "30px 0 38px", textAlign: "center", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16)", ...TO(60, "#fff") }}>Doanh số<div style={{ fontSize: 130, lineHeight: 1 }}>+30%</div></div></Pop>
        <Pop at={them} kieu="treo" style={{ left: 1010, top: 476, width: 780 }}><svg width={780} height={44} style={{ display: "block" }}><path d="M130 0 V44 M650 0 V44" stroke="#8A817A" strokeWidth={12} /></svg><div style={{ background: AMBER, borderRadius: 28, padding: "22px 0 30px", textAlign: "center", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.13)", ...TO(58, "#3B1D04") }}>Biên lãi không dưới <span style={{ fontSize: 92 }}>22%</span></div></Pop>
        <div style={{ position: "absolute", left: 100, top: DAT0 - 130, zIndex: 4 }}><Rail w={880} h={130} k={muot(f, bien, bien + 30, 0, 1)} /></div>
        {/* mã giảm giá bay tới, đập vào lan can rồi rơi */}
        {[0, 1, 2].map((i) => { const at = t2 + 2 + i * 9, u = Math.min(1, Math.max(0, (f - at) / 16)), v = Math.min(1, Math.max(0, (f - at - 16) / 14)), x = 1900 + (990 - 1900) * u + (90 + i * 190) * v, y = 560 + 130 * u * u - Math.sin(v * Math.PI) * 90 + 46 * v; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, at, 4), transform: `translate(${x}px, ${y}px) rotate(${-200 * u + (190 + i * 12) * v}deg)` }}><Mac size={170} chu={["−50%", "−30%", "−70%"][i]} /></div>; })}
        <Note top={862} />
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Dau0 at={t3} size={92} base={<>Đội sale phải <Acc>nghĩ khác</Acc></>} />
        <Pop at={t3 + 2} kieu="moc" style={{ left: 100, top: 690 }}><svg width={1720} height={146}><rect width={1720} height={48} rx={14} fill="#C98B4B" /><rect y={34} width={1720} height={112} rx={8} fill="#B7793C" /><rect y={34} width={1720} height={14} fill="#1C1008" opacity={0.2} />{[560, 1140].map((x) => <rect key={x} x={x} y={52} width={6} height={94} fill="#1C1008" opacity={0.18} />)}</svg></Pop>
        <Pop at={w(b, 3, "bán")} kieu="roi" style={{ left: 130, top: 270 }}><div style={{ position: "relative", width: 520, height: 420 }}><div style={{ position: "absolute", left: 0, top: 20 }}><AoKhoac size={330} /></div><div style={{ position: "absolute", left: 270, top: 190 }}><QuanVat w={250} c="#475569" /></div></div></Pop>
        <Pop at={w(b, 3, "combo") + 6} kieu="xoay" style={{ left: 330, top: 520, zIndex: 3 }}><Mac size={210} chu="combo" c={C.acc} /></Pop>
        <Pop at={w(b, 3, "mời")} kieu="roi" style={{ left: 790, top: 312 }}><svg width={300} height={378} viewBox="0 0 300 378" style={{ display: "block", overflow: "visible" }}><path d="M84 150 Q80 14 150 14 Q220 14 216 150" fill="none" stroke="#5B21B6" strokeWidth={18} strokeLinecap="round" /><path d="M28 140 H272 L294 350 Q296 376 270 376 H30 Q4 376 6 350Z" fill="#8B5CF6" /><path d="M210 140 H272 L294 350 Q296 376 270 376 H196 Q240 260 210 140Z" fill="#1C1008" opacity={0.15} /><path d="M28 140 H272 L280 220 Q150 276 20 220Z" fill="#6D28D9" /><rect x={126} y={222} width={48} height={48} rx={12} fill="#FBBF24" /><rect x={138} y={236} width={24} height={20} rx={5} fill="#B45309" /><path d="M36 286 L28 340" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /></svg></Pop><Roi at={w(b, 3, "phụ")} x={1070} y={536} cao={300}><svg width={180} height={160} viewBox="0 0 180 160"><path d="M8 100 Q90 60 172 100 Q176 130 90 136 Q4 130 8 100Z" fill="#7C2D12" /><path d="M42 92 Q44 26 90 24 Q136 26 138 92 Q90 74 42 92Z" fill="#9A3412" /><path d="M42 92 Q90 74 138 92 V76 Q90 58 43 76Z" fill="#FBBF24" /><path d="M100 26 Q136 32 138 92 Q122 84 106 82 Q116 50 100 26Z" fill="#1C1008" opacity={0.18} /></svg></Roi>
        <Pop at={w(b, 3, "giữ")} kieu="roi" style={{ left: 1330, top: 316 }}><div style={{ position: "relative", width: 440, height: 380 }}><div style={{ position: "absolute", left: 0, top: 0 }}><AoKhoac size={370} c="#E11D48" /></div><div style={{ position: "absolute", left: 220, top: 150 }}><Icon name="lock" size={230} /></div></div></Pop>
        {([["combo biên cao", "bán", 390], ["thêm phụ kiện", "mời", 960], ["giữ giá mã hot", "giữ", 1530]] as [string, string, number][]).map(([t, k0, x]) => <Chu key={t} at={w(b, 3, k0) + 6} x={x} y={750} w={560} size={60} c="#fff">{t}</Chu>)}
      </Phase>
      {/* thước leo: đích 30, tới 24 */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Cuối tháng</>} steps={[[t5, <>…<Acc c={C.bad}>không chạm chỉ tiêu</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ti(f, t4) }}><path d={`M560 ${DAT0 - 32 * M} V${DAT0}`} stroke="#A8A29E" strokeWidth={8} strokeLinecap="round" />{Array.from({ length: 7 }, (_, i) => <g key={i}><path d={`M560 ${DAT0 - i * 5 * M} h${i % 2 ? 22 : 40}`} stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" />{i % 2 === 0 && <text x={534} y={DAT0 - i * 5 * M + (i ? 18 : -12)} textAnchor="end" style={{ font: `700 50px ${DISPLAY}` }} fill="#78716C">{i * 5}%</text>}</g>)}<path d={`M600 ${DAT0 - 30 * M} H1380`} stroke={C.acc} strokeWidth={9} strokeDasharray="26 18" strokeLinecap="round" /><path d={`M1380 ${DAT0 - 30 * M - 62} V${DAT0}`} stroke="#57504A" strokeWidth={13} strokeLinecap="round" /><path d={`M1386 ${DAT0 - 30 * M - 60} H1560 L1520 ${DAT0 - 30 * M - 10} L1560 ${DAT0 - 30 * M + 40} H1386Z`} fill={C.acc} /></svg>
        <div style={{ position: "absolute", left: 1400, top: DAT0 - 30 * M - 48, ...TO(60, "#fff"), opacity: ti(f, t4 + 4) }}>30%</div>
        <div style={{ position: "absolute", left: 760, top: DAT0 - 24 * M, width: 420, height: 24 * M, background: EMERALD, borderRadius: "18px 18px 0 0", boxShadow: "inset -50px 0 0 rgba(28,16,8,.1)", clipPath: `inset(${(24 - len) * M}px 0 0 0 round 18px 18px 0 0)` }} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-len * M}px)` }}><Ng at={t4 + 2} x={860} y={DAT0 - 216} size={216} shirt={AMBER} look="short" mood="happy" raise /></div>
        <div style={{ position: "absolute", left: 760, top: 0, width: 420, textAlign: "center", ...TO(130, "#fff"), transform: `translateY(${DAT0 - len * M + 60}px)`, opacity: muot(len, 11, 15, 0, 1), fontVariantNumeric: "tabular-nums" }}>+{Math.round(len)}%</div>
        <Ng at={t5 - 4} x={130} size={300} shirt="#44403C" tie mood="worried" />
        <Dau at={w(b, 5, "chạm")} x={1230} y={560} size={70} goc={-7}>CHƯA TỚI ĐÍCH</Dau>
        <Note top={862}>số minh hoạ · thước vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* biên đứng trên lan can, tiền lãi cao nhất */}
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Biên giữ <Acc c="#047857">trên lan can</Acc></>} steps={[[lai, <>…và tiền lãi <Acc c="#047857">cao nhất</Acc></>]]} />
        <Cot at={t6 + 2} x={250} day={DAT0} w={260} h={23 * 20} c={EMERALD} so="23%" size={92} />
        <div style={{ position: "absolute", left: 130, top: DAT0 - 22 * 20 - 12, zIndex: 3 }}><Rail w={500} h={92} k={muot(f, w(b, 6, "giữ") - 4, w(b, 6, "giữ") + 16, 0, 1)} /></div><Chu trai at={w(b, 6, "giữ") + 8} x={640} y={DAT0 - 22 * 20 - 20} w={200} size={58} c="#B45309">22%</Chu><Chu at={t6 + 10} x={380} y={740} w={260} size={50} c="#fff">biên lãi</Chu>
        {([[250, "bình thường", "#B8AFA6"], [221, "ép một số", C.bad], [285, "có lan can", EMERALD]] as [number, string, string][]).map(([v, t, c], i) => { const at = lai + [0, 6, 20][i]; return <React.Fragment key={t}><Cot at={at} x={880 + i * 320} day={DAT0} w={270} h={v * 1.72} c={c} so={<>{v}<span style={{ fontSize: 44, letterSpacing: "-.02em" }}> triệu</span></>} size={82} /><Chu at={at + 8} x={1015 + i * 320} y={746} w={270} size={43} c="#fff">{t}</Chu></React.Fragment>; })}
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ, hai nhóm dùng hai thước khác nhau</Note>
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={96} base={<>Con số <Acc c="#B45309">kém đẹp hơn</Acc>…</>} steps={[[w(b, 7, "lại"), <>…lại là con số <Acc c="#047857">khoẻ hơn</Acc></>]]} />
        <Ng at={t7} x={230} size={520} shirt={SKY} look="glasses" mood="sick" /><Ng at={t7 + 6} x={1160} size={520} shirt={SKY} look="glasses" mood="neutral" moc={[[w(b, 7, "lại") + 4, "happy"]]} raise={f > w(b, 7, "khoẻ")} />
        <Pop at={t7 + 6} kieu="xoay" style={{ left: 300, top: 640, width: 380, zIndex: 3 }}><div style={{ background: "#fff", border: "8px solid #FBBF24", borderRadius: 26, textAlign: "center", ...TO(130, "#B45309") }}>+30%</div></Pop>
        <Pop at={t7 + 12} kieu="xoay" style={{ left: 1230, top: 640, width: 380, zIndex: 3 }}><div style={{ background: "#fff", border: `8px solid ${EMERALD}`, borderRadius: 26, textAlign: "center", ...TO(130, "#047857") }}>+24%</div></Pop>
        <Pop at={w(b, 7, "khoẻ")} kieu="xoay" style={{ left: 880, top: 380 }}><div style={{ transform: `scale(${1 + 0.06 * Math.max(0, Math.sin(f / 4.5))})` }}><Icon name="heart" size={250} /></div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={100} /></Pop>
        {([["Doanh số", "SUM(revenue)", "currency", "doanh số"], ["Biên lãi", "lãi gộp / doanh số", "percent", "biên"]] as string[][]).map(([l, fm, ft, k], i) => (
          <Pop key={l} at={i ? w(b, 0, "biên") : w(b, 0, "doanh")} style={{ left: 300 + i * 680, top: 360, width: 640 }}>
            <AppWindow title="Metrics" style={{ position: "relative" }}>
              <div style={{ padding: "26px 34px", font: `600 30px ${FONT}` }}>{[["Label", l], ["Công thức", fm], ["Format", ft], ["Synonyms", k === "biên" ? "tỷ suất lãi" : "doanh thu, tiền bán"]].map(([a, v]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", borderBottom: `1px solid ${C.line}` }}><span style={{ color: C.ink3 }}>{a}</span><span>{v}</span></div>)}</div>
            </AppWindow>
          </Pop>
        ))}
        <Pop at={w(b, 0, "cả")} style={{ left: 0, right: 0, top: 790, textAlign: "center" }}><Tag size={32}>định nghĩa một lần, dùng chung cả công ty</Tag></Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 330, top: 130, width: 1260 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 34 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh số tháng này theo từng nhân viên, kèm biên lãi</UserBubble></div>
              <Pop at={s(b, 1, 2)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 34px 22px" }}>
                <Row h c={["Nhân viên", "Doanh số", "Biên lãi"]} />
                <Row c={["Minh", "510 triệu", "16%"]} hot={s(b, 2)} /><Row c={["Lan", "420 triệu", "25%"]} /><Row c={["Hà", "310 triệu", "32%"]} />
                <Row c={["Tổng", "1,24 tỷ", "23%"]} h />
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 2, "bán")} style={{ left: 0, right: 0, top: 826, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={34}>Minh: bán nhiều nhất, mà mỏng nhất</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 200, top: 190, width: 760 }}>
          <AppWindow title="Alerts · New Alert" style={{ position: "relative" }}>
            <div style={{ padding: "20px 34px 30px", font: `600 30px ${FONT}` }}>
              {([["Metric", "Biên lãi", w(b, 3, "biên")], ["Condition", "is less than", w(b, 3, "dưới")], ["Threshold", "22%", w(b, 3, "22")], ["Channel", "Telegram", w(b, 3, "nhắn")]] as [string, string, number][]).map(([k, v, at]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${C.line}`, height: 84 }}><span style={{ color: C.ink3 }}>{k}</span><Pop at={at} style={{ position: "relative" }}>{v}</Pop></div>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "nhắn")} style={{ left: 1040, top: 210, width: 680 }}>
          <Card style={{ padding: 34, borderLeft: `8px solid ${AMBER}` }}><div style={{ display: "flex", justifyContent: "space-between", font: `600 26px ${FONT}`, color: C.ink3 }}><span>Cảnh báo</span><span>ngày 12</span></div><div style={{ font: `700 38px/1.35 ${FONT}`, marginTop: 14 }}>Biên lãi đang ở 21,4%, dưới lan can 22%.</div></Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 1040, top: 500, width: 680 }}><Card style={{ padding: "22px 34px", display: "flex", alignItems: "center", gap: 26 }}><Person size={110} shirt={SKY} mood="happy" /><div style={{ font: `700 36px ${FONT}` }}>Bạn chọn lan can</div></Card></Pop>
        <Pop at={s(b, 5)} style={{ left: 1040, top: 670, width: 680 }}><Card style={{ padding: "22px 34px", display: "flex", alignItems: "center", gap: 26 }}><span style={{ width: 110, textAlign: "center" }}><Icon name="monitor" size={90} color={C.acc} /></span><div style={{ font: `700 36px ${FONT}` }}>Máy canh mỗi ngày</div></Card></Pop>
      </Phase>
    </>
  );
};
const Row: React.FC<{ c: string[]; h?: boolean; hot?: number }> = ({ c, h, hot }) => {
  const f = useCurrentFrame();
  const on = hot !== undefined && f >= hot;
  return <div style={{ display: "flex", padding: "18px 14px", borderBottom: `1px solid ${C.line}`, font: `${h ? 700 : 600} 32px ${FONT}`, color: h ? C.ink2 : C.ink, background: on ? "#FEF2F2" : "transparent" }}>{c.map((t, i) => <span key={i} style={{ flex: 1, textAlign: i ? "right" : "left", color: on && i === 2 ? C.bad : undefined }}>{t}</span>)}</div>;
};

/* ---------- 05. Đạp ga mà tháo phanh ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t0 = w(b, 0, "giống"), t1 = w(b, 1, "khúc"), t2 = s(b, 2), rail = w(b, 2, "đặt"), go = w(b, 2, "rồi"), EDGE = 1240, V = Math.max(12, (EDGE + 260) / (t1 - t0));
  const x = EDGE - 300 + (f - t1) * V, fall = Math.max(0, f - t1), x2 = muot(f, go, go + 42, -520, 700);
  const Nui = <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 90, overflow: "hidden", borderRadius: 30, background: "linear-gradient(#CFE7F8,#F1F8FD)" }}><div style={{ position: "absolute", left: -100, top: -100 }}>
    <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><circle cx={1700} cy={270} r={74} fill="#FCD34D" /><path d="M900 860 L1260 380 L1420 560 L1580 420 L1960 860Z" fill="#B7CBD9" /><path d="M1260 380 L1330 460 L1290 476 L1250 456 L1206 452Z M1580 420 L1650 500 L1600 508 L1540 484Z" fill="#fff" /><path d="M1000 860 L1500 620 L1960 860Z" fill="#9DB8A6" /></svg>
    {([[150, 300, 0], [430, 230, 1], [700, 280, 0], [980, 210, 2]] as const).map(([cx, h, l], i) => <div key={i} style={{ position: "absolute", left: cx, top: 610 - h }}><Cay h={h} loai={l} gio={Math.sin(f / 22 + i) * 1.6} /></div>)}
    <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M0 600 H${EDGE} L${EDGE + 34} 680 L${EDGE - 14} 770 L${EDGE + 20} 860 H0Z`} fill="#B08A63" /><path d={`M${EDGE - 90} 640 L${EDGE} 600 L${EDGE + 34} 680 L${EDGE - 14} 770 L${EDGE + 20} 860 H${EDGE - 110} L${EDGE - 60} 750Z`} fill="#1C1008" opacity={0.18} /><path d={`M0 596 H${EDGE} V646 H0Z`} fill="#57504A" /><path d={`M0 620 H${EDGE - 20}`} stroke="#FAFAF9" strokeWidth={7} strokeDasharray="60 44" />{[[200, 740], [520, 700], [820, 780], [1010, 716]].map(([a, c]) => <ellipse key={a} cx={a} cy={c} rx={46} ry={17} fill="#1C1008" opacity={0.1} />)}</svg>
  </div></div>;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        {Nui}
        <Dau0 at={0} top={140} size={92} base={<>Chỉ tiêu <Acc c={C.bad}>không lan can</Acc></>} steps={[[t0, <>…như đạp ga mà <Acc c={C.bad}>tháo phanh</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 90, overflow: "hidden", borderRadius: 30 }}><div style={{ position: "absolute", left: -100, top: -100, transform: `translate(${x}px, ${388 + 0.36 * fall * fall}px) rotate(${Math.min(76, fall * 2.1)}deg)`, transformOrigin: "300px 170px" }}><Car w={430} color={C.acc} lan={x + 600} /></div></div>
      </Phase>
      <Phase from={t2} to={s(b, 3) - 2}>
        {Nui}
        <Dau0 at={w(b, 2, "treo")} top={140} size={96} base={<>Sắp treo một con số mới?</>} steps={[[go, <>…rồi hãy <Acc c="#047857">đạp ga</Acc></>], [rail, <>Đặt <Acc c="#B45309">lan can</Acc> trước…</>]]} />
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: 700, overflow: "hidden", borderRadius: 30 }}><div style={{ position: "absolute", left: -100, top: -100, transform: `translate(${x2}px, 388px)` }}><Car w={430} color={C.acc} lan={x2} /></div></div>
        <div style={{ position: "absolute", left: EDGE - 640, top: 536 }}><Rail w={636} h={106} k={muot(f, rail, rail + 26, 0, 1)} /></div>
        <Pop at={rail + 20} kieu="moc" style={{ left: EDGE - 66, top: 330 }}><svg width={130} height={270}><rect x={57} y={90} width={16} height={180} fill="#8A817A" /><path d="M65 4 L126 108 H4Z" fill={AMBER} stroke={AMBER} strokeWidth={8} strokeLinejoin="round" /><path d="M65 38 V72" stroke="#3B1D04" strokeWidth={13} strokeLinecap="round" /><circle cx={65} cy={92} r={8} fill="#3B1D04" /></svg></Pop>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Định luật Goodhart" },
  "02": { S: B02, tag: "Ba khuôn mặt" },
  "03": { S: B03, tag: "Lan can" },
  "04": { S: B04, tag: "Đổi luật chơi" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_GOODHART = LV.total;
export const LongGoodhart = LV.Video;
