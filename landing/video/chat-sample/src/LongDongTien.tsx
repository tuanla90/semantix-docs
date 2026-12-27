import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, Note,
  muot, swing, nay,
} from "./longkit";
import { Icon, Person, nhac } from "./illus";
import { Cay, XeTai } from "./hinh";
import { Bong, Dat, Dau, Lup, Quan, Roi, Thung } from "./vat";
import { Khi, ti } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng, Dong, ToTien, May0 } from "./canh";
import TJ from "../../videos/dong-tien-vs-loi-nhuan/timings.json";
import BJ from "../../videos/dong-tien-vs-loi-nhuan/beats.json";

/* BẢN DÀI "Dòng tiền vs lợi nhuận" (slug dong-tien-vs-loi-nhuan). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 180 + 200 − 120 − 180 = 80 triệu; lương 130 → thiếu 50.
   Ẩn dụ xuyên bài: tiền mặt là nước trong bể, chảy vào chảy ra qua ống. Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "dong-tien-vs-loi-nhuan");
const J: [string, string][] = [
  ["ba trăm tám mươi", "380"], ["một trăm tám mươi triệu", "180 triệu"], ["một trăm hai mươi triệu", "120 triệu"],
  ["một trăm ba mươi", "130"], ["một trăm lẻ năm", "105"], ["hai trăm triệu", "200 triệu"], ["tám mươi triệu", "80 triệu"],
  ["bốn mươi lăm", "45"], ["sáu mươi", "60"], ["hai mươi", "20"], ["ba mươi", "30"],
];
J.forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const PROFIT = EMERALD, CASH = C.bad, LUC = "#047857", CAM = "#B45309", NUOC = "#34D399";
const kep = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);

/* ---------- đồ dùng riêng của bài ---------- */
const Dc: React.FC<{ x?: number; y?: number; r?: number; o?: number; z?: number; goc?: string; children: React.ReactNode }> = ({ x = 0, y = 0, r = 0, o = 1, z, goc, children }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px) rotate(${r}deg)`, transformOrigin: goc }}>{children}</div>;
const Ve: React.FC<{ z?: number; o?: number; children: React.ReactNode }> = ({ z, o = 1, children }) => <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: z, opacity: o }}>{children}</svg>;
/** két sắt; mo 0..1 = cánh cửa (bản lề bên phải) mở ra; trong = đồ trong két, ô 400x480 */
const Ket: React.FC<{ w?: number; mo?: number; children?: React.ReactNode }> = ({ w: W = 500, mo = 1, children }) => {
  const g = (mo * 116 * Math.PI) / 180, c = Math.cos(g), X = 458, xf = X - 416 * c, o = 34 * Math.sin(g), giua = (X + xf) / 2, ra = c < 0;
  return <div style={{ position: "relative", width: W, height: W * 1.2 }}><div style={{ position: "absolute", left: 0, top: 0, width: 500, height: 600, transform: `scale(${W / 500})`, transformOrigin: "0 0" }}>
    <svg width={500} height={600} style={{ position: "absolute", overflow: "visible" }}><ellipse cx={250} cy={596} rx={250} ry={9} fill="#1C1008" opacity={0.14} /><rect x={44} y={566} width={76} height={32} rx={8} fill="#1E293B" /><rect x={380} y={566} width={76} height={32} rx={8} fill="#1E293B" /><rect width={500} height={576} rx={38} fill="#64748B" /><path d="M430 0 H462 a38 38 0 0 1 38 38 V538 a38 38 0 0 1 -38 38 H38 a38 38 0 0 1 -38 -38 V520 H430Z" fill="#1C1008" opacity={0.16} /><path d="M26 60 Q28 24 62 22 H330" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.35} /><rect x={40} y={44} width={420} height={490} rx={12} fill="#1E293B" /><path d="M40 56 a12 12 0 0 1 12 -12 H448 a12 12 0 0 1 12 12 V96 H40Z" fill="#0B1220" opacity={0.6} /><path d="M50 526 H450" stroke="#334155" strokeWidth={14} /></svg>
    <div style={{ position: "absolute", left: 50, top: 50, width: 400, height: 480, overflow: "hidden" }}>{children}</div>
    <svg width={500} height={600} style={{ position: "absolute", overflow: "visible" }}><path d={`M${X} 42 L${xf} ${42 - o} V${536 + o} L${X} 536Z`} fill={ra ? "#7B8BA1" : "#556579"} />{ra ? <path d={`M${X + (xf - X) * 0.14} ${76 - o * 0.1} L${X + (xf - X) * 0.84} ${76 - o * 0.7} V${502 + o * 0.7} L${X + (xf - X) * 0.14} ${502 + o * 0.1}Z`} fill="#1C1008" opacity={0.15} /> : <path d={`M${X + (xf - X) * 0.08} 74 L${X + (xf - X) * 0.92} ${74 - o * 0.8} V${84 - o * 0.8} L${X + (xf - X) * 0.08} 84Z`} fill="#fff" opacity={0.3} />}
      <g transform={`translate(${giua} 288) scale(${Math.max(0.05, Math.abs(c))} 1)`} opacity={ra ? 0 : 1}><circle r={84} fill="#CBD5E1" /><circle r={56} fill="#94A3B8" />{[0, 60, 120].map((a) => <path key={a} d="M-106 0 H106" transform={`rotate(${a + mo * 160})`} stroke="#E2E8F0" strokeWidth={17} strokeLinecap="round" />)}<circle r={24} fill="#475569" /></g>
      {ra && [130, 288, 446].map((y) => <rect key={y} x={xf - 4} y={y - 18} width={24} height={36} rx={6} fill="#CBD5E1" />)}
    </svg>
  </div></div>;
};
/** n cọc tiền (mỗi cọc 10 triệu) xếp trong két */
const Coc: React.FC<{ n?: number; w?: number }> = ({ n = 8, w: W = 186 }) => <>{Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: 10 + (i % 2) * (W + 8), top: 480 - 6 - (Math.floor(i / 2) + 1) * W * 0.166 }}><ToTien w={W} /></div>)}</>;
/** bìa kẹp hồ sơ: báo cáo lãi */
const Kep: React.FC<{ w?: number; len?: number; so: React.ReactNode; ten?: string }> = ({ w: W = 540, len = 1, so, ten = "báo cáo tháng" }) => <div style={{ position: "relative", width: W, height: W * 1.1 }}><svg width={W} height={W * 1.1} viewBox="0 0 540 594" style={{ position: "absolute", overflow: "visible" }}>
  <rect width={540} height={594} rx={34} fill="#9A6232" /><path d="M500 0 H506 a34 34 0 0 1 34 34 V560 a34 34 0 0 1 -34 34 H34 a34 34 0 0 1 -34 -34 V552 H500Z" fill="#1C1008" opacity={0.2} /><rect x={32} y={48} width={476} height={510} rx={12} fill="#FFFDF8" /><rect x={170} y={-16} width={200} height={70} rx={18} fill="#94A3B8" /><rect x={184} y={-6} width={172} height={16} rx={8} fill="#fff" opacity={0.5} /><circle cx={270} cy={30} r={11} fill="#475569" />
  {[70, 104, 136, 176, 222].map((h, i) => { const k = kep(len * 5 - i); return <g key={i}><rect x={78 + i * 80} y={386 - h * k} width={58} height={h * k} rx={8} fill={EMERALD} /><rect x={116 + i * 80} y={386 - h * k} width={20} height={h * k} rx={6} fill="#1C1008" opacity={0.13} /></g>; })}<path d="M62 390 H478" stroke="#C7C2BC" strokeWidth={7} strokeLinecap="round" />
</svg><div style={{ position: "absolute", left: 0, right: 0, top: W * 0.135, textAlign: "center", ...TO(W * 0.082, C.ink2) }}>{ten}</div><div style={{ position: "absolute", left: 0, right: 0, top: W * 0.765, textAlign: "center", ...TO(W * 0.152, LUC), fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{so}</div></div>;
/** quyển sổ mở */
const So: React.FC<{ w?: number; h?: number; children?: React.ReactNode }> = ({ w: W = 520, h: H = 340, children }) => <div style={{ position: "relative", width: W, height: H }}><svg width={W} height={H} style={{ position: "absolute", overflow: "visible" }}><path d={`M0 18 Q${W / 4} -10 ${W / 2} 20 Q${W * 0.75} -10 ${W} 18 V${H} Q${W * 0.75} ${H - 24} ${W / 2} ${H} Q${W / 4} ${H - 24} 0 ${H}Z`} fill="#5B21B6" /><path d={`M14 16 Q${W / 4} -8 ${W / 2} 22 V${H - 12} Q${W / 4} ${H - 36} 14 ${H - 14}Z`} fill="#FFFDF8" /><path d={`M${W - 14} 16 Q${W * 0.75} -8 ${W / 2} 22 V${H - 12} Q${W * 0.75} ${H - 36} ${W - 14} ${H - 14}Z`} fill="#F5F1EA" /><path d={`M${W / 2} 22 V${H - 12}`} stroke="#1C1008" strokeWidth={10} opacity={0.12} /></svg><div style={{ position: "absolute", left: 30, right: 30, top: 34, bottom: 34 }}>{children}</div></div>;
/** một dòng trong sổ, chữ được viết ra, dấu tích vẽ sau */
const DongSo: React.FC<{ at: number; c?: string; size?: number; children: React.ReactNode }> = ({ at, c = LUC, size = 54, children }) => { const f = useCurrentFrame(), k = muot(f, at, at + 14, 0, 100); return <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "4px solid #E3DCD0", padding: "6px 6px 8px" }}><span style={{ ...TO(size, c), whiteSpace: "nowrap", clipPath: `inset(-10px ${100 - k}% -10px 0)` }}>{children}</span><svg width={size} height={size} viewBox="0 0 60 60" style={{ flex: "none" }}><path d="M10 32 L25 47 L51 14" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, at + 13, at + 22, 0, 1)} opacity={f >= at + 13 ? 1 : 0} fill="none" stroke={c} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg></div>; };
/** bút chì viết sổ */
const But: React.FC = () => <svg width={150} height={150} viewBox="0 0 150 150" style={{ overflow: "visible", display: "block" }}><path d="M0 150 L14 108 L42 136Z" fill="#F3CFB3" /><path d="M0 150 L6 132 L18 144Z" fill="#292524" /><path d="M14 108 L112 10 L140 38 L42 136Z" fill={AMBER} /><path d="M28 122 L126 24 L140 38 L42 136Z" fill="#1C1008" opacity={0.18} /><path d="M112 10 L122 0 Q130 -6 138 2 L148 12 Q156 20 150 28 L140 38Z" fill="#F472B6" /></svg>;
/** bàn gỗ */
const BanGo: React.FC<{ w: number; h?: number }> = ({ w: W, h: H = 96 }) => <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><rect x={34} y={20} width={30} height={H - 20} fill="#8A5527" /><rect x={W - 64} y={20} width={30} height={H - 20} fill="#8A5527" /><rect width={W} height={34} rx={12} fill="#B7793C" /><rect y={22} width={W} height={12} rx={6} fill="#1C1008" opacity={0.2} /></svg>;
/** mặt nước gợn từ x0 tới x1 */
const song = (x0: number, x1: number, y: number, f: number, a = 6) => Array.from({ length: 25 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 24; return `${i ? "L" : "M"}${x.toFixed(1)} ${(y + Math.sin(x / 52 + f / 8) * a).toFixed(1)}`; }).join(" ");
/** bể kính: muc = chiều cao mực nước (px), nước là tiền mặt */
const Be: React.FC<{ x: number; w: number; cao: number; muc: number; day?: number; c?: string; xu?: number; vach?: [number, string][] }> = ({ x, w: W, cao, muc, day = DAT0, c = NUOC, xu = 3, vach = [] }) => { const f = useCurrentFrame(), y = day - 14 - muc, a = Math.min(6, muc / 5); return <Ve>
  <rect x={x} y={day - cao} width={W} height={cao} rx={24} fill="#EAF6FC" />
  {muc > 1 && <><path d={`${song(x + 10, x + W - 10, y, f, a)} V${day - 26} a14 14 0 0 1 -14 14 H${x + 24} a14 14 0 0 1 -14 -14Z`} fill={c} /><path d={song(x + 10, x + W - 10, y + 3, f, a)} stroke="#fff" strokeWidth={7} fill="none" opacity={0.55} />{Array.from({ length: xu }, (_, i) => { const cx = x + (W * (i + 0.6)) / (xu + 0.3), cy = y + Math.sin(cx / 52 + f / 8) * a; return <g key={i} transform={`rotate(${Math.sin(f / 9 + i * 2) * 9} ${cx} ${cy})`} opacity={kep(muc / 30)}><ellipse cx={cx} cy={cy + 6} rx={34} ry={13} fill="#D97706" /><ellipse cx={cx} cy={cy} rx={34} ry={12} fill="#FBBF24" /></g>; })}</>}
  {vach.map(([h, t]) => <g key={t}><path d={`M${x + W - 60} ${day - 14 - h} h50`} stroke="#5B8FA8" strokeWidth={7} strokeLinecap="round" /><text x={x + W - 74} y={day - h} textAnchor="end" style={{ font: `800 40px ${DISPLAY}` }} fill="#40708A">{t}</text></g>)}
  <path d={`M${x} ${day - cao} V${day - 24} a24 24 0 0 0 24 24 H${x + W - 24} a24 24 0 0 0 24 -24 V${day - cao}`} fill="none" stroke="#8FBDD3" strokeWidth={12} strokeLinecap="round" /><path d={`M${x + 32} ${day - cao + 34} V${day - 60}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
</Ve>; };
/** ống nước trong: k = nước đã chạy tới đâu, o = còn chảy */
const Ong: React.FC<{ d: string; k: number; o?: number; w?: number; toc?: number; c?: string }> = ({ d, k, o = 1, w: W = 54, toc = 9, c = NUOC }) => { const f = useCurrentFrame(), L = { fill: "none", strokeLinejoin: "round" as const }; return <g><path d={d} {...L} stroke="#8FBDD3" strokeWidth={W} /><path d={d} {...L} stroke="#EAF6FC" strokeWidth={W - 16} />{k > 0.001 && o > 0 && <g opacity={o}><path d={d} {...L} stroke={c} strokeWidth={W - 16} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} /><path d={d} {...L} stroke="#fff" strokeWidth={8} strokeDasharray="30 46" strokeDashoffset={-f * toc} strokeLinecap="round" opacity={k > 0.98 ? 0.6 : 0} /></g>}</g>; };
/** tay vặn van */
const Van: React.FC<{ x: number; y: number; goc: number; r?: number; c?: string }> = ({ x, y, goc, r = 48, c = C.bad }) => <g transform={`translate(${x} ${y})`}><rect x={-9} y={0} width={18} height={r + 24} fill="#64748B" /><g transform={`rotate(${goc})`}><circle r={r - 8} fill="none" stroke={c} strokeWidth={16} /><path d={`M${-r + 8} 0 H${r - 8} M0 ${-r + 8} V${r - 8}`} stroke={c} strokeWidth={12} /><circle r={13} fill="#57504A" /></g></g>;
/** con rùa chở tiền */
const Rua: React.FC<{ w?: number; buoc?: number }> = ({ w: W = 240, buoc = 0 }) => { const c = [0, 1, 2, 3].map((i) => Math.sin(buoc / 13 + i * 1.7) * 12); return <div style={{ position: "relative", width: W, height: W * 0.86 }}><div style={{ position: "absolute", left: W * 0.17, top: W * 0.125 }}><ToTien w={W * 0.5} /></div><svg width={W} height={W * 0.86} viewBox="0 0 240 206" style={{ position: "absolute", overflow: "visible" }}><ellipse cx={112} cy={202} rx={104} ry={7} fill="#1C1008" opacity={0.14} />{[44, 78, 128, 160].map((x, i) => <path key={x} d={`M${x} 150 L${x + c[i]} 192`} stroke={i % 2 ? "#4D7C3A" : "#65A34A"} strokeWidth={26} strokeLinecap="round" />)}<path d="M168 150 Q196 150 196 118 Q196 92 218 92 Q240 94 238 116 Q236 134 218 134 Q214 168 176 172Z" fill="#7CB95C" /><circle cx={223} cy={108} r={5.5} fill="#292524" /><path d="M222 122 Q230 126 236 120" stroke="#3F6212" strokeWidth={4} strokeLinecap="round" fill="none" /><path d="M10 160 Q12 48 102 46 Q190 48 194 160Z" fill="#B7793C" /><path d="M140 54 Q190 74 194 160 H150 Q168 100 140 54Z" fill="#1C1008" opacity={0.17} /><path d="M70 62 L56 100 L78 134 H124 L146 100 L132 62 M56 100 L18 118 M146 100 L186 118 M78 134 L68 158 M124 134 L134 158" stroke="#7C4A1E" strokeWidth={6} fill="none" strokeLinejoin="round" opacity={0.55} /><rect x={2} y={150} width={200} height={22} rx={11} fill="#8A5527" /></svg></div>; };
/** đồng vốn biết đi */
const XuDi: React.FC<{ size?: number; buoc?: number; met?: number; quay?: number }> = ({ size = 200, buoc = 0, met = 0, quay = 0 }) => { const a = Math.sin(buoc / 22) * 26, n = -Math.abs(Math.cos(buoc / 22)) * 8; return <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible", transform: quay ? `scaleX(${quay})` : undefined }}><ellipse cx={100} cy={196} rx={62} ry={6} fill="#1C1008" opacity={0.15} />{[a, -a].map((d, i) => <path key={i} d={`M${86 + i * 28} 148 L${86 + i * 28 + d * 0.5} 170 L${86 + i * 28 + d} 190 h14`} stroke="#92400E" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}<g transform={`translate(0 ${n})`}><path d={`M30 96 Q6 ${110 + a * 0.6} 14 ${132 + a * 0.4} M170 96 Q194 ${110 - a * 0.6} 186 ${132 - a * 0.4}`} stroke="#92400E" strokeWidth={11} strokeLinecap="round" fill="none" /><circle cx={104} cy={88} r={74} fill="#B45309" /><circle cx={98} cy={84} r={74} fill="#FBBF24" /><path d="M98 10 A74 74 0 0 1 98 158 A88 88 0 0 0 98 10Z" fill="#1C1008" opacity={0.12} /><circle cx={98} cy={84} r={57} fill="none" stroke="#D97706" strokeWidth={6} opacity={0.6} /><path d="M50 50 Q64 28 90 24" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} /><circle cx={82} cy={78} r={8} fill="#451A03" /><circle cx={118} cy={78} r={8} fill="#451A03" /><g opacity={met}><rect x={70} y={66} width={24} height={11} fill="#FBBF24" /><rect x={106} y={66} width={24} height={11} fill="#FBBF24" /><path d="M72 77 H93 M107 77 H128" stroke="#451A03" strokeWidth={5} strokeLinecap="round" /><path d="M150 40 q14 20 0 28 q-14 -8 0 -28Z" fill="#38BDF8" /></g><path d={`M80 ${106 + met * 6} Q100 ${122 - met * 24} 120 ${106 + met * 6}`} stroke="#451A03" strokeWidth={7} strokeLinecap="round" fill="none" /></g></svg>; };
/** cây nến: h = chiều cao còn lại, lua = lửa còn cháy 0..1 */
const Nen: React.FC<{ x: number; h: number; lua: number; c?: string; day?: number }> = ({ x, h: H, lua, c = "#FDE68A", day = DAT0 }) => { const f = useCurrentFrame(), y = day - 62 - H, r = Math.sin(f / 3.1) * 4 + Math.sin(f / 5.3) * 3; return <g><ellipse cx={x} cy={day - 4} rx={170} ry={10} fill="#1C1008" opacity={0.13} /><path d={`M${x - 160} ${day - 62} H${x + 160} Q${x + 140} ${day - 4} ${x + 80} ${day - 4} H${x - 80} Q${x - 140} ${day - 4} ${x - 160} ${day - 62}Z`} fill="#CA9A5B" /><path d={`M${x + 60} ${day - 62} H${x + 160} Q${x + 140} ${day - 4} ${x + 80} ${day - 4} H${x + 30}Z`} fill="#1C1008" opacity={0.16} />
  <rect x={x - 70} y={y} width={140} height={H + 14} rx={16} fill={c} /><rect x={x + 26} y={y} width={44} height={H + 14} rx={14} fill="#1C1008" opacity={0.1} /><path d={`M${x - 70} ${y + 20} Q${x - 60} ${y + 70} ${x - 44} ${y + 66} Q${x - 34} ${y + 40} ${x - 14} ${y + 34} H${x + 70} V${y + 14} Q${x + 70} ${y} ${x + 54} ${y} H${x - 54} Q${x - 70} ${y} ${x - 70} ${y + 20}Z`} fill="#fff" opacity={0.45} /><path d={`M${x} ${y + 4} V${y - 26}`} stroke="#44403C" strokeWidth={8} strokeLinecap="round" />
  <g opacity={lua}><circle cx={x} cy={y - 66} r={92} fill="#FDE68A" opacity={0.3} /><path d={`M${x} ${y - 10} Q${x - 44} ${y - 30} ${x - 28} ${y - 70} Q${x - 14} ${y - 92} ${x + r} ${y - 132} Q${x + 18} ${y - 96} ${x + 32} ${y - 68} Q${x + 42} ${y - 28} ${x} ${y - 10}Z`} fill="#F97316" /><path d={`M${x} ${y - 14} Q${x - 22} ${y - 30} ${x - 12} ${y - 52} Q${x} ${y - 66} ${x + r * 0.6} ${y - 86} Q${x + 14} ${y - 58} ${x + 18} ${y - 44} Q${x + 20} ${y - 22} ${x} ${y - 14}Z`} fill="#FDE047" /></g></g>; };

/* ---- Hai đường: lãi luỹ kế đi lên, số dư tiền đi xuống ---- */
const PR = [12, 26, 45, 60, 82, 104, 121, 140, 158, 172, 188, 200];
const CS = [180, 196, 188, 205, 176, 182, 150, 158, 128, 112, 96, 80];
const TwoLines: React.FC<{ k: number; W?: number; H?: number; wage?: boolean; end?: boolean }> = ({ k, W = 1100, H = 400, wage, end }) => {
  const x = (i: number) => (i / 11) * W, y = (v: number) => H - (v / 230) * H;
  const path = (d: number[]) => d.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const id = React.useId().replace(/:/g, "");
  return (
    <svg width={W + 270} height={H + 46} viewBox={`-10 -10 ${W + 280} ${H + 56}`} style={{ overflow: "visible", display: "block" }}>
      <clipPath id={id}><rect x={-10} y={-20} width={(W + 20) * k} height={H + 40} /></clipPath>
      {[0, 100, 200].map((v) => <line key={v} x1={0} x2={W} y1={y(v)} y2={y(v)} stroke={C.line} strokeWidth={2} />)}
      <text x={0} y={H + 36} style={{ font: `500 22px ${FONT}` }} fill={C.ink3}>đầu tháng</text>
      <text x={W} y={H + 36} textAnchor="end" style={{ font: `500 22px ${FONT}` }} fill={C.ink3}>cuối tháng</text>
      {wage && <g><line x1={0} x2={W} y1={y(130)} y2={y(130)} stroke={AMBER} strokeWidth={3} strokeDasharray="10 8" /><text x={0} y={y(130) - 12} style={{ font: `700 22px ${FONT}` }} fill="#B45309">lương tháng · 130tr</text></g>}
      <g clipPath={`url(#${id})`} fill="none" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
        <path d={path(PR)} stroke={PROFIT} /><path d={path(CS)} stroke={CASH} />
      </g>
      {(end ?? k > 0.98) && <g>
        <circle cx={W} cy={y(200)} r={10} fill={PROFIT} /><circle cx={W} cy={y(80)} r={10} fill={CASH} />
        <text x={W + 24} y={y(200) + 4} style={{ font: `800 28px ${FONT}` }} fill="#047857">Lãi sổ sách</text><text x={W + 24} y={y(200) + 36} style={{ font: `600 24px ${FONT}` }} fill="#047857">200tr</text>
        <text x={W + 24} y={y(80) + 4} style={{ font: `800 28px ${FONT}` }} fill={CASH}>Tiền trong két</text><text x={W + 24} y={y(80) + 36} style={{ font: `600 24px ${FONT}` }} fill={CASH}>80tr</text>
      </g>}
    </svg>
  );
};

/* ---------- 00. Báo cáo lãi 200, két còn 80, lương 130 ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), lai = w(b, 0, "lãi");
  const gat = [0, 13, 26].reduce((a, d) => a + Math.max(0, Math.sin(((f - t1 - 6 - d) / 13) * Math.PI)) * (f > t1 + 6 + d && f < t1 + 19 + d ? 1 : 0), 0), du = Math.round(muot(f, t3 + 4, t3 + 30, 0, 80));
  const mo = muot(f, t5 + 2, t5 + 26, 0, 1), ngai = f - w(b, 5, "sao");
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Báo cáo <Acc>cuối tháng</Acc></>} steps={[[t1, <>Lãi đẹp, <Acc c={LUC}>tháng tốt</Acc></>]]} />
        <Ng at={0} x={120} size={460} shirt={EMERALD} look="glasses" mood="neutral" moc={[[lai, "happy"]]} />
        <Pop at={2} kieu="xoay" style={{ left: 655, top: 270 }}><Kep w={514} len={muot(f, 8, lai + 8, 0, 1)} so={<>+{Math.round(muot(f, lai, lai + 26, 0, 200))} triệu</>} /></Pop>
        <Dc y={gat * 13}><Ng at={6} x={1290} size={460} shirt={SKY} look="bob" mood="neutral" moc={[[t1, "happy"]]} /></Dc>
        <Bong at={w(b, 1, "tháng")} x={1400} y={250} size={60}>Tháng tốt!</Bong>
        <Note top={862} />
      </Phase>
      {/* mùng 5: 13 cọc tiền lương mà chỉ có 8 */}
      <Phase from={t2} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Mùng 5, <Acc>ngày trả lương</Acc></>} steps={[[t4 + 34, <>Thiếu mất <Acc c={C.bad}>50 triệu</Acc></>], [t4, <>Bảng lương cần <Acc c={CAM}>130 triệu</Acc></>], [t3, <>Tài khoản còn <Acc c={C.bad}>80 triệu</Acc></>]]} />
        <Pop at={t2} kieu="treo" style={{ left: 176, top: 226 }}><div style={{ position: "relative", width: 250, height: 250, borderRadius: 26, background: "#fff", boxShadow: "0 16px 34px -16px rgba(0,0,0,.35), inset 0 -12px 0 #F0ECE6" }}><div style={{ height: 74, borderRadius: "26px 26px 0 0", background: C.bad, textAlign: "center", ...TO(44, "#fff"), lineHeight: "72px" }}>trả lương</div><div style={{ textAlign: "center", ...TO(150), lineHeight: "164px" }}>5</div>{[62, 176].map((x) => <div key={x} style={{ position: "absolute", left: x, top: -18, width: 14, height: 42, borderRadius: 7, background: "#A8A29E" }} />)}</div></Pop>
        <Ng at={t2 + 4} x={130} size={340} shirt={SKY} look="bob" mood="neutral" moc={[[t3 + 10, "worried"]]} />
        <Pop at={t2 + 6} kieu="moc" style={{ left: 520, top: 236 }}><div style={{ position: "relative", width: 410, height: 598, borderRadius: 56, background: "#292524", boxShadow: "inset -12px 0 0 rgba(255,255,255,.08)" }}><div style={{ position: "absolute", left: 18, right: 18, top: 18, bottom: 18, borderRadius: 40, background: "#EAF7F3", overflow: "hidden" }}><div style={{ background: "#0F766E", height: 268, padding: "46px 30px", boxSizing: "border-box", boxShadow: "inset 0 -16px 0 rgba(28,16,8,.14)" }}><div style={{ ...TO(46, "#CFF5EC") }}>tài khoản</div><div style={{ ...TO(94, "#fff"), marginTop: 16, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{f < t3 + 4 ? <span style={{ letterSpacing: ".1em", opacity: muot(f, t3 - 2, t3 + 4, 1, 0) }}>•••</span> : <>{du}<span style={{ fontSize: 50 }}> triệu</span></>}</div></div>{[0, 1, 2].map((i) => <div key={i} style={{ display: "flex", gap: 20, alignItems: "center", margin: "26px 28px 0" }}><div style={{ width: 62, height: 62, borderRadius: 20, background: [AMBER, SKY, ROSE][i], opacity: 0.8 }} /><div style={{ height: 18, borderRadius: 9, width: 190 - i * 34, background: "#BFDDD5" }} /></div>)}</div></div></Pop>
        {Array.from({ length: 13 }, (_, i) => <Ve key={i} o={ti(f, t4 + i * 1.6)}><path d={`M1006 ${DAT0 - 43 * (i + 1) + 2} h250 v39 h-250Z`} fill={i < 8 ? "none" : "#FEE2E2"} stroke={i < 8 ? "none" : C.bad} strokeWidth={4} strokeDasharray="14 10" opacity={i < 8 ? 0 : 0.9} /></Ve>)}
        {Array.from({ length: 8 }, (_, i) => <Roi key={i} at={t3 + 3 + i * 3} x={1000} y={DAT0 - 43 * (i + 1)} cao={130}><ToTien w={262} /></Roi>)}
        <Chu at={t3 + 20} x={1290} y={DAT0 - 300} w={330} size={62} trai c={LUC}>có 80</Chu>
        <Chu at={t4 + 16} x={1290} y={DAT0 - 43 * 13 - 12} w={330} size={62} trai c={CAM}>cần 130</Chu>
        <Ve o={ti(f, t4 + 32)}><path d={`M1290 ${DAT0 - 43 * 11.2} v${43 * 2.6}`} stroke={C.bad} strokeWidth={12} strokeLinecap="round" /></Ve><Chu at={t4 + 34} x={1318} y={DAT0 - 43 * 11.1} w={330} size={62} trai c={C.bad}>thiếu 50</Chu>
        {([[1430, 280, AMBER, "short"], [1560, 300, ROSE, "bun"]] as const).map(([x, z, c, l], i) => <Ng key={c} at={t2 + 8 + i * 5} x={x + 20} size={z} shirt={c} look={l} mood="neutral" moc={[[t4 + 40, "blank"]]} />)}
        <Khi den={t4 + 2}><Bong at={t2 + 16} x={1310} y={392} size={54} duoi="phai">Hôm nay có lương!</Bong></Khi>
        <Note top={862}>tình huống & số minh hoạ · mỗi cọc 10 triệu</Note>
      </Phase>
      {/* mở két ra: mấy cọc dưới đáy và một con ngài */}
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Lãi <Acc c={LUC}>200 triệu</Acc>…</>} steps={[[w(b, 5, "sao"), <>…sao trong két <Acc c={C.bad}>không có tiền?</Acc></>]]} />
        <Ng at={t5} x={170} size={470} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 5, "sao"), "worried"]]} />
        <Pop at={t5 + 2} kieu="xoay" style={{ left: 740, top: 236 }}><Ket w={502} mo={mo}><Coc /><svg width={400} height={480} style={{ position: "absolute", left: 0, top: 0 }}><path d="M0 0 L130 0 M0 0 L110 60 M0 0 L56 116 M0 0 V130 M84 0 Q70 30 60 32 Q50 48 28 58 Q18 76 0 84 M124 0 Q104 44 92 50 Q74 72 44 90 Q24 112 0 122" stroke="#94A3B8" strokeWidth={3} fill="none" opacity={0.7} /></svg></Ket></Pop>
        {ngai > -4 && <Dc x={960 + ngai * 6.4 + Math.sin(ngai / 5) * 26} y={520 - ngai * 2.6 + Math.sin(ngai / 7) * 40} r={Math.sin(ngai / 6) * 18} o={ti(f, w(b, 5, "sao") - 4)} z={5}><svg width={120} height={90} viewBox="0 0 120 90" style={{ overflow: "visible" }}><path d="M58 46 Q20 -6 6 22 Q2 50 56 54Z" fill="#D9C8A8" transform={`rotate(${Math.sin(f * 1.1) * 26} 58 50)`} /><path d="M62 46 Q100 -6 114 22 Q118 50 64 54Z" fill="#CBB68F" transform={`rotate(${-Math.sin(f * 1.1) * 26} 62 50)`} /><ellipse cx={60} cy={54} rx={7} ry={20} fill="#7C6A4C" /><path d="M58 36 L48 22 M62 36 L72 22" stroke="#7C6A4C" strokeWidth={3} strokeLinecap="round" /></svg></Dc>}
        <Pop at={t5 + 6} kieu="xoay" style={{ left: 1480, top: 480 }}><div style={{ transform: "rotate(4deg)" }}><Kep w={320} so={<>+200 triệu</>} /></div></Pop>
        <Note top={862} />
      </Phase>
      {/* hai con số cùng đúng */}
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Kế toán <Acc c={LUC}>không tính nhầm</Acc></>} steps={[[t8, <>Đó là <Acc>hai con số khác nhau</Acc></>], [w(b, 7, "cùng"), <>Đúng cả hai, <Acc>cùng một lúc</Acc></>]]} />
        <Ng at={t6} x={740} size={440} shirt={EMERALD} look="glasses" mood="neutral" moc={[[w(b, 7, "cùng"), "happy"]]} />
        <Pop at={t6 + 4} kieu="xoay" style={{ left: 160, top: 270 }}><Kep w={514} so={<>+200 triệu</>} /></Pop>
        <Pop at={t6 + 8} kieu="xoay" style={{ left: 1190, top: 268 }}><Ket w={472}><div style={{ position: "absolute", left: 0, right: 0, top: 56, textAlign: "center", ...TO(88, "#fff") }}>80 triệu</div><Coc /></Ket></Pop>
        <Khi den={w(b, 8, "lợi")}><Dau at={w(b, 7, "đúng")} x={246} y={440} size={112} c={C.ok}>ĐÚNG</Dau></Khi><Khi den={w(b, 8, "dòng")}><Dau at={w(b, 7, "cũng") + 6} x={1244} y={500} size={112} c={C.ok} goc={9}>ĐÚNG</Dau></Khi>
        {([["lợi nhuận", LUC, 172, w(b, 8, "lợi")], ["dòng tiền", "#1D4ED8", 1180, w(b, 8, "dòng")]] as const).map(([t, c, x, at]) => <Pop key={t} at={at} kieu="xoay" style={{ left: x, top: 474, zIndex: 7 }}><div style={{ width: 490, height: 134, borderRadius: 28, background: c, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.18), inset 0 9px 0 rgba(255,255,255,.22)", textAlign: "center", ...TO(84, "#fff"), lineHeight: "120px" }}>{t}</div></Pop>)}
        <Note top={862} />
      </Phase>
    </>
  );
};

/* ---------- 01. Ghi sổ một ngày, tiền đổi tay một ngày khác ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), tien = w(b, 0, "tiền"), ghi = w(b, 2, "ghi"), di0 = w(b, 2, "khách"), di = muot(f, di0, t3 - 16, 0, 1);
  const viet = (at: number) => muot(f, at, at + 14, 0, 1), ra = w(b, 4, "tiền"), ban = w(b, 4, "bán"), vao = w(b, 6, "vào"), khong = w(b, 6, "không"), chay = muot(f, vao - 6, vao + 6, 0, 1) * muot(f, khong - 4, khong + 6, 1, 0);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>“Lợi nhuận là <Acc c={CAM}>ý kiến</Acc>…</>} steps={[[tien, <>…tiền mặt là <Acc c={LUC}>sự thật</Acc>”</>]]} />
        <Ng at={0} x={110} size={440} shirt={EMERALD} look="glasses" mood="neutral" moc={[[w(b, 0, "lợi"), "happy"]]} /><Ng at={3} x={590} size={440} shirt={ROSE} look="bun" mood="neutral" moc={[[w(b, 0, "ý"), "blank"]]} />
        <Bong at={w(b, 0, "lợi")} x={260} y={256} size={62} c={EMERALD}>Lãi 200!</Bong><Bong at={w(b, 0, "ý")} x={650} y={256} size={62} c={ROSE}>Tôi tính 170</Bong>
        {Array.from({ length: 16 }, (_, i) => <Roi key={i} at={tien - 8 + i * 1.3} x={1160 + (i % 2) * 324 + (Math.floor(i / 2) % 2) * 8} y={DAT0 - 52 * (Math.floor(i / 2) + 1) - 1} cao={150}><ToTien w={312} /></Roi>)}
        <Chu at={w(b, 0, "sự")} x={1484} y={262} w={640} size={76} c={LUC}>đếm là ra</Chu>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* sổ ghi ngay, rùa chở tiền đi 45 ngày */}
      <Phase from={t1} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Sổ ghi lúc <Acc c={LUC}>phát sinh</Acc>…</>} steps={[[di0, <>…tiền về sau <Acc c={C.bad}>45 ngày</Acc></>], [t2, <>Hôm nay bán, sổ ghi <Acc c={LUC}>hôm nay</Acc></>], [w(b, 1, "không"), <>…không phải lúc <Acc c={C.bad}>tiền đổi tay</Acc></>]]} />
        <Pop at={t1 + 4} kieu="moc" style={{ left: 104, top: DAT0 - 96 }}><BanGo w={520} /></Pop>
        <Pop at={t1} kieu="xoay" style={{ left: 114, top: 340 }}><So w={500} h={396}><div style={{ textAlign: "center", ...TO(48, C.ink2) }}>hôm nay</div><div style={{ height: 34 }} /><DongSo at={ghi} size={62}>+ doanh thu</DongSo></So></Pop>
        <Dc x={440 - 280 * muot(f, ghi - 14, ghi, 0, 1) + 330 * viet(ghi)} y={540 - 175 * muot(f, ghi - 14, ghi, 0, 1) - Math.abs(Math.sin(f / 2.2)) * 9 * (viet(ghi) > 0.02 && viet(ghi) < 0.98 ? 1 : 0)} o={ti(f, t1 + 6) * muot(f, ghi + 26, ghi + 36, 1, 0)} z={4}><But /></Dc>
        <Ng at={t1 + 8} x={610} size={350} shirt={AMBER} look="short" mood="neutral" moc={[[di0, "happy"]]} />
        <Bong at={di0} x={660} y={330} size={54} c={CAM}>45 ngày nữa nhé!</Bong>
        <Pop at={w(b, 1, "tiền") - 10} kieu="moc" style={{ left: 1440, top: DAT0 - 456 }}><Ket w={380} mo={0} /></Pop>
        <Dc x={870 + 260 * di} y={DAT0 - 256} o={ti(f, w(b, 1, "tiền"))} z={4}><Rua w={298} buoc={260 * di * 2.2} /></Dc>
        <Dc x={850 + 260 * di} y={DAT0 - 318} o={ti(f, di0 + 4)} z={4}><div style={{ width: 298, textAlign: "center", ...TO(70, C.bad), fontVariantNumeric: "tabular-nums" }}>ngày {Math.round(45 * di)}</div></Dc>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
      {/* nhập hàng: tiền đi ngay, sổ chờ bán được mới ghi chi phí */}
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Nhập hàng thì <Acc>ngược lại</Acc></>} steps={[[w(b, 4, "nhưng"), <>…chi phí chờ <Acc c={CAM}>bán được</Acc> mới ghi</>], [ra, <>Tiền <Acc c={C.bad}>rời két ngay</Acc></>]]} />
        <Pop at={t3} kieu="xoay" style={{ left: 104, top: DAT0 - 440 }}><Ket w={366} mo={muot(f, t3 + 6, t3 + 26, 0, 1)} /></Pop>
        {[0, 1, 2, 3, 4, 5].map((i) => { const u = muot(f, ra + i * 3, ra + i * 3 + 20, 0, 1), x0 = 150 + (i % 2) * 138, y0 = DAT0 - 86 - Math.floor(i / 2) * 26, x1 = 566 + (i % 2) * 168, y1 = DAT0 - 34 - Math.floor(i / 2) * 27; return <Dc key={i} x={x0 + (x1 - x0) * u} y={y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 70} o={ti(f, t3 + 10)} z={5}><ToTien w={132 + 30 * u} /></Dc>; })}
        <Ng at={t3 + 4} x={556} size={360} shirt={SLATE} look="short" beard mood="neutral" moc={[[ra + 20, "happy"]]} />
        {[0, 1, 2, 3, 4].map((i) => { const u = i === 4 ? muot(f, ban, ban + 22, 0, 1) : 0; return <Roi key={i} at={t3 + 14 + i * 5} x={950 + (i % 2) * 158 + (i === 4 ? 78 : 0)} y={DAT0 - 122 * (Math.floor(i / 2) + 1)} cao={120}><div style={{ transform: `translateY(${-u * 40}px)` }}><Thung size={152} c={i === 4 && u > 0 ? `color-mix(in srgb, #34D399 ${u * 100}%, #D9A066)` : undefined} nhan={i === 4 ? "bán" : undefined} /></div></Roi>; })}
        <Pop at={t3 + 10} kieu="moc" style={{ left: 1310, top: DAT0 - 96 }}><BanGo w={510} /></Pop>
        <Pop at={t3 + 6} kieu="xoay" style={{ left: 1320, top: 340 }}><So w={490} h={396}><div style={{ textAlign: "center", ...TO(48, C.ink2) }}>sổ chi phí</div><div style={{ height: 34 }} /><DongSo at={ban + 10} size={62} c={CAM}>− chi phí</DongSo></So></Pop>
        <Dc x={1650 - 290 * muot(f, ban - 4, ban + 10, 0, 1) + 300 * viet(ban + 10)} y={540 - 175 * muot(f, ban - 4, ban + 10, 0, 1) - Math.abs(Math.sin(f / 2.2)) * 9 * (viet(ban + 10) > 0.02 && viet(ban + 10) < 0.98 ? 1 : 0)} o={ti(f, t3 + 14)} z={4}><But /></Dc>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
      {/* vòi nước: hoặc chảy, hoặc không */}
      <Phase from={t5}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Dòng tiền: <Acc>không có quy ước</Acc></>} steps={[[khong, <>…hoặc <Acc c={C.bad}>không vào</Acc></>], [t6, <>Hoặc <Acc c={LUC}>tiền vào</Acc>…</>]]} />
        <Be x={560} w={760} cao={330} muc={70 + 150 * muot(f, vao, khong + 6, 0, 1)} xu={5} />
        <Ve o={chay} z={2}><path d={`M912 480 H988 V${DAT0 - 90 - 150 * muot(f, vao, khong + 6, 0, 1)} H912Z`} fill={NUOC} /><path d={`M936 484 V${DAT0 - 110 - 150 * muot(f, vao, khong + 6, 0, 1)} M964 484 V${DAT0 - 110 - 150 * muot(f, vao, khong + 6, 0, 1)}`} stroke="#fff" strokeWidth={8} strokeDasharray="44 40" strokeDashoffset={-f * 17} opacity={0.6} strokeLinecap="round" /></Ve>
        {[0, 1, 2, 3, 4].map((i) => { const at = vao + i * 5, u = kep((f - at) / 13); return f < at || at > khong - 6 ? null : <Dc key={i} x={918 + (i % 3) * 8} y={480 + 140 * u * u} o={muot(f, at + 9, at + 13, 1, 0)} z={3}><Dong w={64} /></Dc>; })}
        <Pop at={t5} kieu="xoay" style={{ left: 0, top: 0, zIndex: 3 }}><Ve><g transform="translate(0 50)"><path d="M100 330 H890 a60 60 0 0 1 60 60 V430" stroke="#94A3B8" strokeWidth={78} fill="none" /><path d="M100 306 H890 a84 84 0 0 1 60 26" stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} /><path d="M100 356 H880 a34 34 0 0 1 36 36" stroke="#1C1008" strokeWidth={14} fill="none" opacity={0.13} /><rect x={896} y={410} width={108} height={34} rx={10} fill="#64748B" /><rect x={300} y={282} width={40} height={96} rx={10} fill="#64748B" /><rect x={630} y={280} width={120} height={100} rx={18} fill="#7B8BA1" /><Van x={690} y={250} r={56} goc={150 * muot(f, vao - 8, vao + 8, 0, 1) - 150 * muot(f, khong - 6, khong + 8, 0, 1)} /></g></Ve></Pop>
        {(() => { const p = ((f - t5) % 32) / 32; return <Ve z={2} o={1 - chay}><path d={`M950 ${496 + 220 * p * p} q15 24 0 34 q-15 -10 0 -34Z`} fill={NUOC} opacity={f < t5 + 6 ? 0 : kep(p * 8) * kep((1 - p) * 8)} /></Ve>; })()}
        <Ng at={t5} x={1390} size={420} shirt={SKY} look="bob" mood="neutral" moc={[[vao, "happy"], [khong + 4, "worried"]]} />
        <Ng at={t5 + 3} x={130} size={380} shirt={EMERALD} look="glasses" mood="neutral" />
      </Phase>
    </>
  );
};

/* ---------- 02. Lần theo dòng tiền: 180 + 200 − 120 − 180 = 80 ---------- */
const TL = 1.27;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9);
  const cong = w(b, 3, "200"), nhap = w(b, 4, "120") - 8, no = w(b, 6, "cho") - 2, kho = w(b, 10, "kho"), ngoai = w(b, 10, "ngoài");
  const vao0 = muot(f, t2 + 4, t2 + 34, 0, 180), cong0 = muot(f, cong, cong + 34, 0, 200), ra1 = muot(f, nhap + 4, nhap + 58, 0, 120), ra2 = muot(f, no + 4, no + 56, 0, 180), v = vao0 + cong0 - ra1 - ra2;
  const chay = (a: number, z: number) => ti(f, a) * muot(f, z, z + 12, 1, 0), xe = muot(f, ngoai - 4, ngoai + 70, 0, 170), lup = muot(f, t1 - 10, t2 - 6, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>200 triệu tiền lãi <Acc c={C.bad}>đi đâu?</Acc></>} steps={[[t1, <>Lần theo <Acc>từng bước</Acc></>]]} />
        <Pop at={0} kieu="xoay" style={{ left: 110, top: DAT0 - 500 }}><Ket w={416}><Coc /></Ket></Pop>
        <Ng at={2} x={640} size={440} shirt={SKY} look="bob" mood="worried" moc={[[t1, "neutral"]]} />
        {[0, 1, 2, 3, 4].map((i) => <Roi key={i} at={w(b, 0, "tiền") + i * 5} x={1110 + i * 146} y={DAT0 - 54 - (i % 2) * 8} cao={90}><Dong w={118} /></Roi>)}
        <Dc x={1080 + 540 * lup} y={600 - Math.sin(lup * Math.PI) * 14} o={ti(f, t1 - 14)} z={5}><div style={{ transform: "scaleY(-1)" }}><Lup size={270} /></div></Dc>
        <Chu at={w(b, 0, "đi")} x={1440} y={236} w={400} size={360} c={C.bad}><div style={{ transform: `rotate(${Math.sin(f / 10) * 5}deg)`, transformOrigin: "50% 100%" }}>?</div></Chu>
        <Note top={862} />
      </Phase>
      {/* cái bể: hai ống vào ra */}
      <Phase from={t2} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={80} base={<>Đầu tháng: <Acc c={LUC}>180 triệu</Acc></>} steps={[[t8, <>Còn lại <Acc c={C.bad}>đúng 80 triệu</Acc></>], [t7, <>Sổ ghi rồi, <Acc c={C.bad}>tiền chưa về</Acc></>], [t6, <>Bán sỉ, <Acc c="#BE123C">cho đại lý nợ 180</Acc></>], [t5, <>Trên sổ: <Acc c={CAM}>tài sản</Acc>, chưa phải chi phí</>], [t4, <>Nhập hàng: <Acc c={CAM}>120 triệu nằm kho</Acc></>], [t3, <>Cộng lãi, đáng ra <Acc c={LUC}>có 380</Acc></>]]} />
        <Ve z={2} o={ti(f, t2)}><path d="M100 270 H860 a30 30 0 0 1 30 30 V332" stroke="none" fill="none" /><Ong d="M100 264 H840 Q880 264 880 304 V330" k={muot(f, t2 + 2, t2 + 12, 0, 1)} o={kep(chay(t2 + 2, t2 + 32) + chay(cong - 4, cong + 32))} w={58} toc={14} /></Ve>
        <Ve o={kep(chay(t2 + 6, t2 + 32) + chay(cong, cong + 32))} z={1}><path d={`M860 330 H900 V${DAT0 - 30 - v * TL} H860Z`} fill={NUOC} /></Ve>
        <Khi den={t6 - 4}><Ng at={t2 + 2} x={150} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[cong, "happy"], [t4 + 10, "neutral"]]} /></Khi>
        <Khi den={t4 + 20}><Chu at={cong - 4} x={400} y={306} w={560} size={72} c={LUC}>+200 tiền lãi</Chu></Khi>
        <Pop at={t2 + 2} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Be x={700} w={500} cao={516} muc={v * TL} xu={4} vach={[[100 * TL, "100"], [200 * TL, "200"], [300 * TL, "300"]]} /></Pop>
        <div style={{ position: "absolute", left: 700, top: DAT0 - 106, width: 500, textAlign: "center", zIndex: 3, opacity: ti(f, t2 + 8), ...TO(82, "#064E3B"), fontVariantNumeric: "tabular-nums" }}>{Math.round(v)} triệu</div>
        {/* kho hàng bên phải */}
        <Pop at={t2 + 6} kieu="moc" style={{ left: 1290, top: 482 }}><svg width={530} height={354} style={{ display: "block", overflow: "visible" }}><rect x={8} y={20} width={514} height={334} fill="#E7DCCB" /><path d="M462 20 H522 V354 H462Z" fill="#1C1008" opacity={0.09} /><rect x={-14} y={0} width={558} height={34} rx={10} fill="#9A6232" /><rect x={-14} y={20} width={558} height={14} rx={7} fill="#1C1008" opacity={0.2} /></svg></Pop>
        <Ve z={2} o={ti(f, t4)}><Ong d="M1194 776 H1300" k={muot(f, nhap, nhap + 8, 0, 1)} o={chay(nhap, nhap + 58)} /><Van x={1247} y={694} r={42} goc={200 * muot(f, nhap - 6, nhap + 10, 0, 1) - 200 * muot(f, nhap + 56, nhap + 70, 0, 1)} /></Ve>
        {Array.from({ length: 12 }, (_, i) => <Roi key={i} at={nhap + 8 + i * 4.4} x={1316 + (i % 4) * 121} y={DAT0 - 94 * (Math.floor(i / 4) + 1)} cao={34}><Thung size={117} /></Roi>)}
        <Khi tu={t5} den={t6 + 14} style={{ zIndex: 6 }}><Dau at={w(b, 5, "tài")} x={1352} y={612} size={86} c={CAM} goc={-7}>TÀI SẢN</Dau></Khi>
        {/* quyển sổ trên nóc kho */}
        <Pop at={cong - 2} kieu="xoay" style={{ left: 1306, top: 226 }}><So w={500} h={254}><DongSo at={cong + 10} size={56}>lãi 200 triệu</DongSo><div style={{ height: 14 }} /><DongSo at={w(b, 7, "ghi")} size={56}>doanh thu</DongSo></So></Pop>
        {/* đại lý giữ 180 */}
        <Khi tu={t6 - 2}><Ng at={t6} x={150} y={330} size={440} shirt="#BE123C" look="short" beard mood="neutral" moc={[[no + 30, "happy"]]} /><Be x={110} w={500} cao={258} muc={ra2 * TL} c="#FDA4AF" xu={4} /></Khi>
        <Ve z={2} o={ti(f, t6)}><Ong d="M706 776 H604" k={muot(f, no, no + 8, 0, 1)} o={chay(no, no + 56)} /><Van x={655} y={694} r={42} goc={200 * muot(f, no - 6, no + 10, 0, 1) - 200 * muot(f, no + 54, no + 68, 0, 1)} /></Ve>
        <Chu at={no + 40} x={360} y={700} w={500} size={70} c="#881337">nợ 180 triệu</Chu>
        <Note top={862}>số minh hoạ · mực nước vẽ đúng tỷ lệ, mỗi thùng 10 triệu</Note>
      </Phase>
      {/* tiền nằm trong kho và ngoài đường */}
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={88} base={<><Acc c={LUC}>Không ai</Acc> lấy mất</>} steps={[[ngoai - 4, <>…và nằm <Acc c="#BE123C">ngoài đường</Acc></>], [s(b, 10), <>Tiền nằm <Acc c={CAM}>trong kho</Acc>…</>]]} />
        <Pop at={t9} kieu="xoay" style={{ left: 104, top: 236 }}><svg width={720} height={600} style={{ display: "block", overflow: "visible" }}><rect x={30} y={170} width={660} height={430} fill="#EADFCC" /><path d="M600 170 H690 V600 H600Z" fill="#1C1008" opacity={0.09} /><path d="M-6 186 L360 0 L726 186Z" fill="#9A6232" /><path d="M360 0 L726 186 H560Z" fill="#1C1008" opacity={0.17} /><rect x={90} y={226} width={540} height={374} fill="#3B322C" /></svg></Pop>
        {[0, 1, 2, 3, 4, 5].map((i) => <Dc key={i} x={214 + (i % 3) * 172} y={DAT0 - 134 * (Math.floor(i / 3) + 1)} o={ti(f, t9 + 6)}><div style={{ position: "absolute", left: 18, top: 2 }}><ToTien w={128} /></div><Thung size={164} /></Dc>)}
        <div style={{ position: "absolute", left: 194, top: 462, width: 540, height: 374, overflow: "hidden", opacity: ti(f, t9) }}><div style={{ height: 374, transform: `translateY(${-374 * muot(f, kho - 16, kho + 10, 0, 1)}px)`, background: "repeating-linear-gradient(#A8B3C2 0 34px,#8C99AB 34px 42px)" }} /></div>
        <Chu at={kho + 6} x={464} y={330} w={600} size={84} c={CAM}><span style={{ background: "#FFFDF8", borderRadius: 18, padding: "0 28px" }}>120 triệu</span></Chu>
        <Ng at={t9 + 2} x={820} size={340} shirt={SKY} look="bob" mood="neutral" />
        {([[1210, 120, 2], [1660, 400, 1]] as const).map(([x, h, l], i) => <Dc key={x} x={x} y={DAT0 - h} o={ti(f, t9 + 4)}><Cay h={h} loai={l} gio={Math.sin(f / 22 + i) * 1.6} /></Dc>)}
        <Dc x={1190 + xe} y={DAT0 - 246} o={ti(f, ngoai - 8)} z={3}><div style={{ position: "relative" }}><div style={{ position: "absolute", left: 24, top: -34 }}><ToTien w={210} /></div><div style={{ position: "absolute", left: 32, top: -68 }}><ToTien w={196} /></div><XeTai size={450} lan={xe} c={ROSE} /></div></Dc>
        <Chu at={ngoai + 8} x={1410} y={340} w={640} size={84} c="#BE123C"><span style={{ background: "rgba(255,253,248,.94)", borderRadius: 18, padding: "0 28px" }}>180 triệu</span></Chu>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Cạn tiền chết trong một ngày · ba con số ---------- */
const SoTT: React.FC<{ n: number; c?: string }> = ({ n, c = C.acc }) => <span style={{ display: "inline-grid", placeItems: "center", width: 92, height: 92, borderRadius: 28, background: c, color: "#fff", boxShadow: "inset 0 -11px 0 rgba(28,16,8,.17)", marginRight: 8, fontSize: 64, letterSpacing: 0, lineHeight: "84px", verticalAlign: 6 }}>{n}</span>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9);
  const dong = muot(f, w(b, 0, "đóng") - 6, w(b, 0, "đóng") + 22, 0, 1), chup = w(b, 2, "chết"), lap = muot(f, chup - 14, chup + 4, 0, 1), tat = muot(f, chup + 2, chup + 7, 1, 0), day = w(b, 5, "dày"), mong = w(b, 5, "mỏng");
  const muc = 90 + 70 * muot(f, w(b, 4, "vào"), w(b, 4, "ra"), 0, 1) - 70 * muot(f, w(b, 4, "ra") + 4, t5 - 2, 0, 1) + 90 * muot(f, day - 6, mong - 4, 0, 1) - 130 * muot(f, mong, t6 - 6, 0, 1), voi = kep(muot(f, w(b, 4, "vào") - 6, w(b, 4, "vào"), 0, 1) * muot(f, w(b, 4, "ra"), w(b, 4, "ra") + 8, 1, 0) + muot(f, day - 8, day - 2, 0, 1) * muot(f, mong - 8, mong, 1, 0)), xa = kep(muot(f, w(b, 4, "ra"), w(b, 4, "ra") + 8, 0, 1) * muot(f, t5 - 6, t5, 1, 0) + muot(f, mong - 4, mong + 4, 0, 1));
  const phinh = muot(f, w(b, 7, "phình") - 14, w(b, 7, "doanh") + 24, 0, 1), R = 96 + 146 * phinh, nghia = w(b, 7, "nghĩa"), bom = Math.max(0, Math.sin((f - t7) / 4.2)) * ti(f, t7 - 6) * muot(f, t8 - 24, t8 - 8, 1, 0), lanh = muot(f, w(b, 9, "đông") - 10, w(b, 9, "đông") + 26, 0, 1);
  return (
    <>
      {/* cửa cuốn kéo xuống, bìa kẹp vẫn khoe lãi */}
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Cửa hàng <Acc c={C.bad}>đóng cửa</Acc>…</>} steps={[[w(b, 0, "sổ"), <>…lúc sổ sách <Acc c={LUC}>vẫn báo lãi</Acc></>]]} />
        <Pop at={0} kieu="xoay" style={{ left: 640, top: 236 }}><svg width={840} height={600} style={{ display: "block", overflow: "visible" }}><rect x={30} y={90} width={780} height={510} fill="#F6EAD7" /><path d="M744 90 H810 V600 H744Z" fill="#1C1008" opacity={0.1} /><rect x={110} y={190} width={620} height={410} fill="#4A3B30" /><rect x={110} y={330} width={620} height={16} fill="#8A5527" /><rect x={110} y={470} width={620} height={16} fill="#8A5527" />{Array.from({ length: 10 }, (_, i) => { const x = 134 + (i % 5) * 118, y = i < 5 ? 330 : 470, c = [ROSE, SKY, AMBER, EMERALD, C.acc][(i * 3) % 5]; return <g key={i}><rect x={x} y={y - 86} width={82} height={86} rx={12} fill={c} /><rect x={x + 58} y={y - 86} width={24} height={86} rx={10} fill="#1C1008" opacity={0.15} /><rect x={x + 14} y={y - 58} width={42} height={32} rx={7} fill="#fff" opacity={0.85} /></g>; })}
          <clipPath id="cuaCuon"><rect x={110} y={190} width={620} height={410} /></clipPath><g clipPath="url(#cuaCuon)"><g transform={`translate(0 ${-414 * (1 - dong)})`}>{Array.from({ length: 11 }, (_, i) => <g key={i}><rect x={110} y={190 + i * 38} width={620} height={38} fill="#A8B3C2" /><rect x={110} y={220 + i * 38} width={620} height={8} fill="#1C1008" opacity={0.18} /></g>)}<rect x={110} y={582} width={620} height={18} fill="#64748B" /></g></g>
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 105} 60 H${(i + 1) * 105} V170 a52.5 44 0 0 1 -105 0Z`} fill={i % 2 ? "#fff" : C.acc} />)}<path d="M0 60 H840 V96 H0Z" fill="#1C1008" opacity={0.1} /><rect x={0} y={0} width={840} height={68} rx={16} fill="#5B21B6" /></svg></Pop>
        <Pop at={w(b, 0, "đóng") + 16} kieu="xoay" style={{ left: 850, top: 548, zIndex: 3 }}><div style={{ transform: "rotate(-4deg)", background: "#fff", border: `9px solid ${C.bad}`, borderRadius: 24, width: 420, textAlign: "center", padding: "10px 0 16px", ...TO(84, C.bad) }}>đóng cửa</div></Pop>
        <Pop at={w(b, 0, "sổ") - 2} kieu="xoay" style={{ left: 112, top: 298 }}><Kep w={490} ten="sổ sách" len={muot(f, w(b, 0, "sổ"), w(b, 0, "lãi"), 0, 1)} so={<>vẫn lãi</>} /></Pop>
        <Khi den={w(b, 0, "sổ") + 2}><Ng at={0} x={180} size={400} shirt={AMBER} look="short" mood="neutral" moc={[[w(b, 0, "đóng"), "worried"]]} /></Khi>
        <Ng at={3} x={1490} size={330} shirt={ROSE} look="bun" mood="neutral" moc={[[w(b, 0, "đóng") + 8, "worried"]]} />
      </Phase>
      {/* hai cây nến */}
      <Phase from={t1} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Lỗ: <Acc c={CAM}>chết từ từ</Acc></>} steps={[[t2, <>Cạn tiền: <Acc c={C.bad}>chết trong một ngày</Acc></>]]} />
        <Ve><Nen x={420} h={muot(f, t1, t3, 350, 210)} lua={ti(f, t1)} /><Nen x={1500} h={350} lua={ti(f, t1) * tat} c="#FECACA" /></Ve>
        <Chu at={t1} x={420} y={DAT0 - 140} w={300} size={64} c="#fff"><span style={{ background: CAM, borderRadius: 18, padding: "2px 26px 8px" }}>lỗ</span></Chu>
        <Chu at={t2} x={1500} y={DAT0 - 140} w={420} size={64} c="#fff"><span style={{ background: C.bad, borderRadius: 18, padding: "2px 26px 8px" }}>cạn tiền</span></Chu>
        <Ng at={t1 + 2} x={740} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[chup, "worried"]]} />
        {/* tờ hoá đơn đến hạn chụp lên ngọn lửa */}
        <Dc x={1330 + 470 * (1 - lap)} y={318 - Math.sin(lap * Math.PI) * 60} r={(1 - lap) * 22} o={ti(f, chup - 14, 5)} z={4}><svg width={340} height={230} viewBox="0 0 340 230" style={{ display: "block", overflow: "visible" }}><path d="M40 20 Q170 -26 300 20 L340 206 L312 226 L284 206 L256 226 L228 206 L200 226 L172 206 L144 226 L116 206 L88 226 L60 206 L28 226 L0 206Z" fill="#FFFDF8" /><path d="M250 6 Q280 10 300 20 L340 206 L312 226 L284 206Z" fill="#1C1008" opacity={0.1} /><path d="M40 20 Q170 -26 300 20 L309 62 Q170 20 31 62Z" fill={C.bad} /><text x={170} y={122} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#292524">đến hạn</text><path d="M66 158 H274 M96 184 H244" stroke="#D6D0C8" strokeWidth={10} strokeLinecap="round" /></svg></Dc>
        {[0, 1, 2].map((i) => { const r = f - chup - 6 - i * 9, p = ((r % 60) + 60) % 60 / 60; return r < 0 ? null : <Ve key={i} z={3}><circle cx={1500 + (i - 1) * 60 + Math.sin(p * 6 + i) * 16} cy={320 - p * 84} r={16 + 26 * p} fill="#A8A29E" opacity={0.42 * Math.sin(p * Math.PI)} /></Ve>; })}
        <Khi tu={chup + 8}><Ve z={1}><path d="M1250 420 q-36 -20 -70 0 M1240 480 h-60" stroke="none" fill="none" /></Ve></Khi>
      </Phase>
      {/* kính viễn vọng */}
      <Phase from={t3} to={t4 - 2}>
        <Dau0 at={t3} size={88} base={<>Muốn thấy trước: <Acc>ba con số</Acc></>} />
        <Ve><path d={`M700 ${DAT0} Q860 560 1010 640 Q1110 480 1260 560 Q1400 380 1560 470 Q1700 520 1820 460 V${DAT0}Z`} fill="#A7D9B8" /><path d={`M640 ${DAT0} Q860 690 1080 740 Q1300 640 1500 700 Q1680 640 1820 690 V${DAT0}Z`} fill="#7CC296" /></Ve>
        <Dat y={DAT0} />
        {([[1010, 632, SKY], [1266, 550, ROSE], [1560, 462, AMBER]] as const).map(([x, y, c], i) => <Pop key={i} at={t3 + 8 + i * 9} kieu="moc" style={{ left: x - 10, top: y - 220 }}><svg width={210} height={230} style={{ display: "block", overflow: "visible" }}><rect x={0} y={0} width={16} height={230} rx={7} fill="#57504A" /><path d={`M16 6 Q70 ${-8 + Math.sin(f / 7 + i) * 8} 116 8 T206 8 V130 Q160 ${144 + Math.sin(f / 7 + i) * 8} 116 130 T16 130Z`} fill={c} /><text x={110} y={106} textAnchor="middle" style={{ font: `800 104px ${DISPLAY}` }} fill="#fff">{i + 1}</text></svg></Pop>)}
        <Ng at={t3} x={110} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 3, "ba"), "happy"]]} />
        <Pop at={t3 + 2} kieu="xoay" style={{ left: 500, top: 480 }}><svg width={420} height={356} viewBox="0 0 420 356" style={{ display: "block", overflow: "visible" }}><path d="M190 170 L90 352 M190 170 L290 352 M190 170 V340" stroke="#8A5527" strokeWidth={20} strokeLinecap="round" /><g transform={`rotate(${-20 + Math.sin(f / 16) * 2} 190 160)`}><rect x={20} y={134} width={90} height={56} rx={12} fill="#57504A" /><rect x={96} y={122} width={150} height={80} rx={12} fill={C.acc} /><rect x={236} y={106} width={150} height={112} rx={16} fill="#5B21B6" /><rect x={376} y={96} width={26} height={132} rx={10} fill="#FBBF24" /><path d="M108 140 H240 M250 128 H370" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.4} /></g><circle cx={190} cy={172} r={18} fill="#292524" /></svg></Pop>
      </Phase>
      {/* 1: bồn nước, vòi vào và lỗ xả ra */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} top={104} base={<><SoTT n={1} /> Tiền <Acc c={LUC}>vào</Acc>, tiền <Acc c={C.bad}>ra</Acc> thật</>} steps={[[mong - 3, <>…hay <Acc c={C.bad}>mỏng đi?</Acc></>], [t5, <>Két tháng này <Acc c={LUC}>dày lên</Acc>…</>]]} />
        <Ng at={t4} x={800} y={204} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[day, "happy"], [mong + 4, "worried"]]} />
        <Pop at={t4} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Ve>
          <path d={`M640 ${DAT0} L600 760 M1290 ${DAT0} L1330 760`} stroke="#D97706" strokeWidth={34} strokeLinecap="round" /><path d="M500 500 H1430 Q1420 790 1240 790 H690 Q510 790 500 500Z" fill="#EAF6FC" /><clipPath id="bonNuoc"><path d="M500 500 H1430 Q1420 790 1240 790 H690 Q510 790 500 500Z" /></clipPath>
          <g clipPath="url(#bonNuoc)"><path d={`${song(490, 1440, 786 - muc * 1.35, f, 6)} V800 H490Z`} fill={NUOC} /><path d={song(490, 1440, 790 - muc * 1.35, f, 6)} stroke="#fff" strokeWidth={7} fill="none" opacity={0.6} /></g>
          <path d="M500 500 Q510 790 690 790 H1240 Q1420 790 1430 500" stroke="#CBD5E1" strokeWidth={34} fill="none" strokeLinecap="round" /><rect x={456} y={478} width={1018} height={42} rx={21} fill="#E2E8F0" /><rect x={476} y={484} width={960} height={10} rx={5} fill="#fff" opacity={0.9} />
        </Ve></Pop>
        <Ve z={2} o={voi}><path d={`M600 400 h58 V${786 - muc * 1.35} h-58Z`} fill={NUOC} /><path d={`M629 410 V${770 - muc * 1.35}`} stroke="#fff" strokeWidth={9} strokeDasharray="40 36" strokeDashoffset={-f * 16} opacity={0.6} strokeLinecap="round" /></Ve>
        <Pop at={t4 + 2} kieu="xoay" style={{ left: 0, top: 0, zIndex: 3 }}><Ve><path d="M100 330 H582 a46 46 0 0 1 46 46 V396" stroke="#94A3B8" strokeWidth={66} fill="none" /><path d="M100 310 H584 a66 66 0 0 1 44 18" stroke="#fff" strokeWidth={9} fill="none" opacity={0.5} /><rect x={584} y={386} width={90} height={28} rx={9} fill="#64748B" /><Van x={420} y={262} r={48} goc={150 * voi} c={EMERALD} /></Ve></Pop>
        <Pop at={t4 + 4} kieu="xoay" style={{ left: 0, top: 0, zIndex: 2 }}><Ve><Ong d="M1330 740 H1540 Q1580 740 1580 770 V782" k={xa > 0 ? 1 : 0} o={xa} w={58} /><Van x={1490} y={662} r={44} goc={150 * xa} /></Ve></Pop>
        <Ve z={1} o={xa}><path d={`M1561 780 h38 V${DAT0 - 6} h-38Z`} fill={NUOC} /><ellipse cx={1600} cy={DAT0 - 6} rx={150} ry={11} fill={NUOC} /></Ve>
        <Chu at={w(b, 4, "vào")} x={240} y={384} w={300} size={76} c={LUC}>vào</Chu><Chu at={w(b, 4, "ra")} x={1670} y={650} w={240} size={76} c={C.bad}>ra</Chu>
      </Phase>
      {/* 2: bơm bong bóng nợ */}
      <Phase from={t6} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} top={104} base={<><SoTT n={2} c={ROSE} /> <Acc c="#BE123C">Công nợ</Acc> phải thu</>} steps={[[nghia, <>Bạn đang <Acc c={C.bad}>bỏ vốn cho khách</Acc></>], [w(b, 7, "doanh") - 6, <>…mà doanh thu <Acc>đứng yên</Acc></>], [t7, <>Nợ <Acc c={C.bad}>phình ra</Acc>…</>]]} />
        <Ng at={t6} x={110} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[nghia, "worried"]]} />
        <Pop at={t6 + 4} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Ve><path d={`M610 ${DAT0 - 30} H760 Q850 ${DAT0 - 30} 930 ${DAT0 - 60}`} stroke="#57504A" strokeWidth={24} fill="none" strokeLinecap="round" /><rect x={552} y={DAT0 - 230} width={84} height={214} rx={14} fill={AMBER} /><rect x={606} y={DAT0 - 230} width={30} height={214} rx={10} fill="#1C1008" opacity={0.16} /><path d={`M594 ${DAT0 - 226} V${DAT0 - 330 + bom * 74}`} stroke="#94A3B8" strokeWidth={18} /><rect x={524} y={DAT0 - 354 + bom * 74} width={140} height={32} rx={14} fill="#57504A" /><rect x={516} y={DAT0 - 22} width={156} height={22} rx={8} fill="#57504A" /></Ve></Pop>
        {[0, 1, 2, 3, 4].map((i) => { const p = ((f - nghia + i * 9) % 45) / 45; return f < nghia ? null : <Dc key={i} x={640 + 260 * p} y={DAT0 - 62 - 26 * p * p} o={kep(p * 6) * kep((1 - p) * 6) * ti(f, nghia)} z={3}><Dong w={72} /></Dc>; })}
        <Ve z={2} o={ti(f, t6 + 4)}><g transform={`rotate(${Math.sin(f / 15) * 1.6} 930 ${DAT0 - 60})`}><path d={`M914 ${DAT0 - 44} L930 ${DAT0 - 78} L946 ${DAT0 - 44}Z`} fill="#9F1239" /><path d={`M930 ${DAT0 - 66} C${930 - R * 0.62} ${DAT0 - 66 - R * 0.5} ${930 - R} ${DAT0 - 66 - R * 0.9} ${930 - R} ${DAT0 - 66 - R * 1.3} A${R} ${R * 0.98} 0 0 1 ${930 + R} ${DAT0 - 66 - R * 1.3} C${930 + R} ${DAT0 - 66 - R * 0.9} ${930 + R * 0.62} ${DAT0 - 66 - R * 0.5} 930 ${DAT0 - 66}Z`} fill={ROSE} /><path d={`M930 ${DAT0 - 66} C${930 + R * 0.62} ${DAT0 - 66 - R * 0.5} ${930 + R} ${DAT0 - 66 - R * 0.9} ${930 + R} ${DAT0 - 66 - R * 1.3} A${R} ${R} 0 0 0 ${930 + R * 0.4} ${DAT0 - 66 - R * 2.2} C${930 + R * 0.86} ${DAT0 - 66 - R * 1.3} ${930 + R * 0.5} ${DAT0 - 66 - R * 0.5} 930 ${DAT0 - 66}Z`} fill="#1C1008" opacity={0.14} /><path d={`M${930 - R * 0.7} ${DAT0 - 66 - R * 1.4} Q${930 - R * 0.66} ${DAT0 - 66 - R * 1.95} ${930 - R * 0.2} ${DAT0 - 66 - R * 2.08}`} stroke="#fff" strokeWidth={R * 0.08} strokeLinecap="round" fill="none" opacity={0.6} /><text x={930} y={DAT0 - 66 - R * 1.1} textAnchor="middle" style={{ font: `800 ${R * 0.4}px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">khách nợ</text></g></Ve>
        <Pop at={w(b, 7, "doanh") - 6} kieu="moc" style={{ left: 1230, top: DAT0 - 150 }}><svg width={270} height={150} style={{ display: "block", overflow: "visible" }}><rect width={270} height={150} rx={18} fill={SKY} /><path d="M210 0 H252 a18 18 0 0 1 18 18 V132 a18 18 0 0 1 -18 18 H210Z" fill="#1C1008" opacity={0.15} /><path d="M20 20 H180" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /><text x={135} y={94} textAnchor="middle" style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">doanh thu</text></svg></Pop>
        <Ve o={ti(f, w(b, 7, "đứng"))}><path d={`M1220 ${DAT0 - 180} H1510`} stroke="#0369A1" strokeWidth={9} strokeDasharray="22 16" strokeLinecap="round" /></Ve>
        <Ng at={t6 + 8} x={1500} size={310} shirt="#7C3AED" look="curly" mood="neutral" moc={[[nghia, "happy"]]} raise={nhac(f, nghia + 6)} />
        <Note top={862}>minh hoạ</Note>
      </Phase>
      {/* 3: hàng đông lạnh trong tủ kính */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} top={104} base={<><SoTT n={3} c={AMBER} /> <Acc c={CAM}>Tiền kẹt</Acc> trong kho</>} steps={[[w(b, 9, "tiền") - 4, <>…là tiền đang <Acc c="#0369A1">đông lạnh</Acc></>], [t9, <>Hàng vào <Acc c={CAM}>nhanh hơn</Acc> bán ra</>]]} />
        <Pop at={t8} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Ve><rect x={420} y={404} width={1000} height={402} rx={22} fill="#DCEEF8" /><rect x={450} y={806} width={90} height={30} fill="#475569" /><rect x={1300} y={806} width={90} height={30} fill="#475569" /></Ve></Pop>
        {Array.from({ length: 18 }, (_, i) => { const r = Math.floor(i / 6), at = i < 6 ? t8 + 3 + i * 2 : t9 + (i - 6) * 5.4, u = kep((f - at) / 22), xe = 440 + (i % 6) * 160, ye = 792 - 122 * (r + 1), x0 = i < 6 ? xe : 60, y0 = i < 6 ? ye - 60 : 560; return f < at ? null : <Dc key={i} x={x0 + (xe - x0) * kep(u / 0.6)} y={i < 6 ? y0 + (ye - y0) * u : u < 0.6 ? 330 - 80 * Math.sin((u / 0.6) * (Math.PI / 2)) : 250 + (ye - 250) * ((u - 0.6) / 0.4) ** 2} r={i < 6 ? 0 : kep(1 - u / 0.6) * -24} o={ti(f, at, 4)} z={1}><Thung size={152} nhan={<span style={{ fontSize: 46 }}>đ</span>} /></Dc>; })}
        <Ve z={2} o={ti(f, t8)}><g opacity={lanh}><rect x={436} y={404} width={968} height={388} fill="#BAE6FD" opacity={0.62} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${452 + i * 60} 416 h44 l-22 ${50 + ((i * 37) % 60)}Z`} fill="#fff" opacity={0.92} />)}{Array.from({ length: 22 }, (_, i) => { const x = 470 + ((i * 197) % 900), y = 460 + ((i * 131) % 310), r = 13 + (i % 3) * 6; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 23 + f * 0.4})`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.9}>{[0, 60, 120].map((a) => <path key={a} d={`M${-r} 0 H${r}`} transform={`rotate(${a})`} />)}</g>; })}</g><path d="M420 404 V806 H1420 V404" fill="none" stroke="#7B8BA1" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /><rect x={408} y={770} width={1024} height={48} rx={14} fill="#64748B" /><path d="M470 430 L624 430 L520 700 H470Z" fill="#fff" opacity={0.18} /></Ve>
        <Dc x={Math.sin(f * 1.5) * 2.4 * lanh}><Ng at={t8 + 3} x={1470} size={340} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 9, "nhanh"), "worried"]]} /></Dc>
      </Phase>
    </>
  );
};

/* ---------- 04. Chu kỳ tiền mặt ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8);
  const DG = 772, vong = muot(f, w(b, 1, "chi"), w(b, 1, "mất") - 2, 0, 1), goc = Math.PI * (1 + 2 * vong), ox = 960 + 590 * Math.cos(goc), oy = 556 + 200 * Math.sin(goc), di = 2 * Math.PI * 420 * vong;
  const kho = w(b, 2, "để"), nk = w(b, 2, "cho"), ve = w(b, 3, "về"), ng = muot(f, kho - 4, nk - 4, 0, 60) + muot(f, nk, s(b, 3) + 6, 0, 40) + muot(f, s(b, 3) + 6, ve, 0, 5), PX = 12.6, cx = 230 + ng * PX;
  const hang = w(b, 5, "hàng"), tra = w(b, 5, "khách"), b30 = w(b, 5, "30"), ncc = w(b, 5, "nhà"), thu = w(b, 8, "thu"), om = w(b, 8, "ôm"), cuu = w(b, 8, "cứu"), co = w(b, 8, "cố");
  const noi = 118 * (1 - 0.42 * muot(f, thu + 6, thu + 30, 0, 1) - 0.58 * muot(f, om + 4, cuu + 8, 0, 1)) + Math.sin(f / 13) * 7;
  return (
    <>
      {/* đồng vốn chạy một vòng */}
      <Phase from={0} to={t2 - 2}>
        <Dau0 at={0} size={84} base={<>Gói lại <Acc>một con số</Acc></>} steps={[[w(b, 1, "mất"), <>Hết một vòng: <Acc>bao nhiêu ngày?</Acc></>], [w(b, 0, "chu"), <>Chu kỳ <Acc>tiền mặt</Acc></>]]} />
        <Pop at={0} kieu="xoay" style={{ left: 0, top: 0 }}><Ve><ellipse cx={960} cy={588} rx={560} ry={160} fill="#E3F3E8" /><ellipse cx={960} cy={600} rx={590} ry={190} fill="none" stroke="#1C1008" strokeWidth={112} opacity={0.13} /><ellipse cx={960} cy={588} rx={590} ry={190} fill="none" stroke="#57504A" strokeWidth={112} /><ellipse cx={960} cy={588} rx={590} ry={190} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="46 36" opacity={0.75} /></Ve></Pop>
        <Pop at={4} kieu="moc" style={{ left: 104, top: 226, zIndex: 1 }}><Ket w={200}><Coc n={6} /></Ket></Pop>
        {[0, 1, 2, 3, 4].map((i) => <Roi key={i} at={w(b, 1, "nhập") - 4 + i * 4} x={1462 + (i < 3 ? i * 118 : 60 + (i - 3) * 118)} y={i < 3 ? 340 : 246} cao={50} z={1}><Thung size={114} /></Roi>)}
        <Ng at={w(b, 1, "bán")} x={1010} y={470} size={230} shirt={EMERALD} look="long" mood="happy" z={1} />
        <Pop at={6} kieu="xoay" style={{ left: 690, top: 424, zIndex: 1 }}><div style={{ width: 270, height: 250, borderRadius: 26, background: "#fff", boxShadow: "0 14px 30px -14px rgba(0,0,0,.4)" }}><div style={{ height: 72, borderRadius: "26px 26px 0 0", background: C.acc, textAlign: "center", ...TO(46, "#fff"), lineHeight: "66px" }}>ngày</div><div style={{ textAlign: "center", ...TO(150, C.acc), lineHeight: "168px" }}><div style={{ transform: `rotate(${Math.sin(f / 9) * 5}deg)` }}>?</div></div></div></Pop>
        <Dc x={ox - 105} y={oy - 158} o={ti(f, 6)} z={oy > 556 ? 4 : 2}><XuDi size={210} buoc={di} /></Dc>
      </Phase>
      {/* đồng vốn đi bộ 105 ngày; đường vẽ đúng tỷ lệ ngày */}
      <Phase from={t2} to={t4 - 2}>
        <Dau0 at={t2} size={84} base={<>Nhà phân phối</>} steps={[[t3, <>Một đồng vốn đi <Acc c={C.bad}>105 ngày</Acc></>], [nk, <>…thêm <Acc c="#BE123C">45 ngày</Acc> cho nợ</>], [kho, <><Acc c={CAM}>60 ngày</Acc> nằm kho</>]]} />
        <Pop at={t2} kieu="moc" style={{ left: 280, top: DG - 470 }}><svg width={660} height={470} style={{ display: "block", overflow: "visible" }}><rect x={10} y={30} width={640} height={440} fill="#EADFCC" /><path d="M570 30 H650 V470 H570Z" fill="#1C1008" opacity={0.08} /><rect x={-14} y={0} width={688} height={44} rx={12} fill="#9A6232" /><rect x={-14} y={28} width={688} height={16} rx={8} fill="#1C1008" opacity={0.2} /><rect x={40} y={200} width={580} height={14} fill="#8A5527" /></svg></Pop>
        {Array.from({ length: 12 }, (_, i) => <Dc key={i} x={332 + (i % 4) * 140} y={(i < 4 ? DG - 270 : DG - 104 * (Math.floor(i / 4) - 0) + 0) - (i < 4 ? 106 : 0)} o={ti(f, t2 + 4 + i)}><Thung size={130} /></Dc>)}
        <Pop at={nk - 6} kieu="moc" style={{ left: 1010, top: DG - 392 }}><Quan c={ROSE} size={490} /></Pop>
        <Ng at={nk} x={1230} y={DG - 250} size={250} shirt="#BE123C" look="short" beard mood="happy" />
        <Pop at={t2 + 4} kieu="xoay" style={{ left: 1530, top: DG - 350 }}><Ket w={290} mo={0} /></Pop>
        <Ve z={2}><rect x={100} y={DG} width={1720} height={66} rx={14} fill="#D6D0C8" /><rect x={230} y={DG} width={60 * PX * kep(ng / 60)} height={66} fill={AMBER} /><rect x={230 + 60 * PX} y={DG} width={45 * PX * kep((ng - 60) / 45)} height={66} fill={ROSE} /><path d={`M100 ${DG + 56} H1820`} stroke="#1C1008" strokeWidth={18} opacity={0.12} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${230 + i * 15 * PX} ${DG} v10`} stroke="#fff" strokeWidth={6} />)}</Ve>
        <Chu at={kho + 24} x={230 + 30 * PX} y={DG + 2} w={600} size={48} c="#451A03">nằm kho 60 ngày</Chu><Chu at={nk + 24} x={230 + 82.5 * PX} y={DG + 2} w={600} size={48} c="#fff">nợ 45 ngày</Chu>
        <Dc x={cx - 105} y={DG - 204} o={ti(f, t2)} z={3}><XuDi size={210} buoc={ng * PX * 1.5} met={muot(f, nk, t3 + 20, 0, 1)} /></Dc>
        <Dc x={cx - 150} y={DG - 296} o={ti(f, kho)} z={3}><div style={{ width: 300, textAlign: "center", ...TO(68, C.bad), fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}><span style={{ background: "rgba(255,253,248,.95)", borderRadius: 18, padding: "0 20px 6px" }}>ngày {Math.round(ng)}</span></div></Dc>
        <Note top={862}>ví dụ minh hoạ · quãng đường vẽ đúng tỷ lệ số ngày</Note>
      </Phase>
      {/* shop bán lẻ: tờ lịch 30 ngày */}
      <Phase from={t4} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Shop bán lẻ <Acc c={LUC}>thì khác</Acc></>} steps={[[t6, <>Cầm tiền trước, <Acc c={LUC}>trả tiền sau</Acc></>], [w(b, 5, "mà"), <>Ngày 30 mới <Acc>trả nhà cung cấp</Acc></>], [tra, <>…khách <Acc c={LUC}>trả ngay</Acc></>], [t5, <>Hàng nằm kho <Acc c={CAM}>20 ngày</Acc></>]]} />
        <Ng at={t4} x={110} size={385} shirt={EMERALD} look="long" mood="neutral" moc={[[tra, "happy"]]} raise={nhac(f, t6 + 6)} />
        <Pop at={t4 + 2} kieu="treo" style={{ left: 550, top: 236 }}><div style={{ position: "relative", width: 820, height: 596, background: "#fff", borderRadius: 30, boxShadow: "0 18px 40px -18px rgba(0,0,0,.35)" }}><div style={{ height: 66, borderRadius: "30px 30px 0 0", background: C.acc, boxShadow: "inset 0 -10px 0 rgba(28,16,8,.14)" }} />{[180, 624].map((x) => <div key={x} style={{ position: "absolute", left: x, top: -20, width: 18, height: 52, borderRadius: 9, background: "#A8A29E" }} />)}
          {Array.from({ length: 30 }, (_, i) => { const k = i < 20 ? ti(f, hang + 4 + i * 1.7, 6) : ti(f, w(b, 5, "mà") + 2 + (i - 20) * 3, 6); return <div key={i} style={{ position: "absolute", left: 26 + (i % 6) * 129, top: 84 + Math.floor(i / 6) * 100, width: 121, height: 92, borderRadius: 18, background: `color-mix(in srgb, ${i < 20 ? AMBER : EMERALD} ${k * 100}%, #F1EFEC)`, boxShadow: k > 0 ? "inset 0 -9px 0 rgba(28,16,8,.1)" : undefined, display: "grid", placeItems: "center", ...TO(48, k > 0.5 ? (i < 20 ? "#451A03" : "#fff") : "#78716C") }}>{i + 1}</div>; })}</div></Pop>
        <Dc x={690} y={592 - nay(f, tra, 11) * 60} o={ti(f, tra, 5)} z={3}><Icon name="money" size={150} /></Dc>
        <Pop at={ncc - 6} kieu="xoay" style={{ left: 1196, top: 706, zIndex: 4 }}><div style={{ width: 170, height: 122, boxSizing: "border-box", borderRadius: 22, border: `11px solid ${C.bad}`, background: "#fff", display: "grid", placeItems: "center", ...TO(66, C.bad) }}>trả</div></Pop>
        <Ng at={t4 + 6} x={1390} size={390} shirt={SLATE} look="short" beard mood="neutral" />
        {[0, 1].map((i) => <Khi key={i} den={hang + 30}><Roi at={t4 + 12 + i * 4} x={1698} y={DAT0 - 100 * (i + 1)} cao={100} z={3}><Thung size={124} /></Roi></Khi>)}
        <Bong at={b30} x={1416} y={318} size={48} c={SLATE}>30 ngày sau nhé</Bong>
        <Pop at={t6} kieu="xoay" style={{ left: 582, top: 620, zIndex: 5 }}><div style={{ background: "#fff", border: `8px solid ${EMERALD}`, borderRadius: 26, padding: "8px 30px 16px", ...TO(62, LUC), whiteSpace: "nowrap" }}>10 ngày cầm tiền</div></Pop>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
      {/* hai cuộc sống */}
      <Phase from={t7} to={t8 - 2}>
        <Dau0 at={t7} size={84} base={<>Cùng mức lãi, <Acc>hai cuộc sống</Acc></>} />
        <Pop at={t7} kieu="xoay" style={{ left: 104, top: 236 }}><div style={{ position: "relative", width: 836, height: 600, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#475569,#7B8BA1)" }}><svg width={836} height={600} style={{ position: "absolute" }}>{Array.from({ length: 40 }, (_, i) => { const y = ((i * 83 + f * 15) % 640) - 40, x = (i * 137) % 860; return <path key={i} d={`M${x} ${y} l-7 36`} stroke="#CBE3F5" strokeWidth={5} strokeLinecap="round" opacity={0.55} />; })}</svg><div style={{ position: "absolute", left: 40, top: 16 }}><May0 w={300} /></div><div style={{ position: "absolute", left: 480, top: 34 }}><May0 w={260} /></div><div style={{ position: "absolute", left: 60, top: 164 }}><Person size={440} shirt={SKY} look="bob" mood="worried" /></div>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 500 + (i % 2) * 150 + (i === 4 ? 74 : 0), top: 482 - Math.floor(i / 2) * 116 }}><Thung size={146} /></div>)}</div></Pop>
        <Pop at={t7 + 8} kieu="xoay" style={{ left: 980, top: 236 }}><div style={{ position: "relative", width: 836, height: 600, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#BAE6FD,#FEF9C3)" }}><svg width={836} height={600} style={{ position: "absolute" }}><circle cx={700} cy={120} r={70} fill="#FBBF24" /><g transform={`rotate(${f * 0.5} 700 120)`} stroke="#FBBF24" strokeWidth={13} strokeLinecap="round">{Array.from({ length: 10 }, (_, i) => <path key={i} d="M700 24 V-6" transform={`rotate(${i * 36} 700 120)`} />)}</g><path d="M0 470 Q220 380 460 450 T836 420 V600 H0Z" fill="#A7D9B8" /></svg><div style={{ position: "absolute", left: 60, top: 164 }}><Person size={440} shirt={EMERALD} look="long" mood="happy" /></div><div style={{ position: "absolute", left: 530, top: 380 }}><Icon name="cup" size={220} color={AMBER} /></div></div></Pop>
        <Pop at={w(b, 7, "mức") - 4} kieu="xoay" style={{ left: 660, top: 700, zIndex: 4 }}><div style={{ width: 600, height: 120, borderRadius: 30, background: "#fff", border: `9px solid ${EMERALD}`, boxSizing: "border-box", textAlign: "center", ...TO(68, LUC), lineHeight: "94px" }}>lãi bằng nhau</div></Pop>
      </Phase>
      {/* hai phao to và một con vịt nhỏ */}
      <Phase from={t8}>
        <div style={{ position: "absolute", left: 100, top: 220, width: 1720, height: DAT0 - 220, borderRadius: 34, background: "linear-gradient(#E0F2FE,#F0F9FF)", opacity: ti(f, t8) }} />
        <Dau0 at={t8} size={84} base={<>Đang <Acc c={C.bad}>đuối tiền</Acc></>} steps={[[co - 4, <>…hơn cố lãi thêm <Acc>vài phần trăm</Acc></>], [cuu, <>…là phao <Acc c={LUC}>cứu nhanh hơn</Acc></>], [om, <><Acc c={CAM}>Ôm kho ít đi</Acc></>], [thu, <><Acc c="#BE123C">Thu nợ sớm hơn</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 220, width: 1720, height: DAT0 - 220, borderRadius: 34, overflow: "hidden", opacity: ti(f, t8) }}><div style={{ position: "absolute", left: -100, top: -220 }}>
          <Dc x={120 + ((f * 0.6) % 400)} y={250}><May0 w={260} o={0.6} /></Dc><Dc x={1420 - f * 0.3 % 300} y={290}><May0 w={300} o={0.6} /></Dc>
          <Dc x={730} y={236 + noi}><Ng at={t8} x={0} y={0} size={460} shirt={SKY} look="bob" mood="worried" moc={[[cuu, "happy"]]} /></Dc>
          <Ve><path d={`${song(80, 1840, 588, f * 0.8, 13)} V850 H80Z`} fill="#38BDF8" /><path d={song(80, 1840, 594, f * 0.8, 13)} stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} /></Ve>
          {([["thu nợ", ROSE, 330, thu, -520], ["bớt kho", AMBER, 1200, om, 640]] as const).map(([t, c, x, at, xa0]) => { const u = muot(f, at - 8, at + 16, 0, 1); return f < at - 8 ? null : <Dc key={t} x={x + xa0 * (1 - u)} y={452 - Math.sin(u * Math.PI) * 110 + Math.sin(f / 12 + x) * 8} r={(1 - u) * (xa0 > 0 ? 40 : -40) + Math.sin(f / 15 + x) * 3}><svg width={390} height={260} viewBox="0 0 390 260" style={{ display: "block", overflow: "visible" }}><path d="M195 10 C300 10 385 60 385 130 C385 200 300 250 195 250 C90 250 5 200 5 130 C5 60 90 10 195 10Z M195 88 C140 88 104 106 104 126 C104 146 140 160 195 160 C250 160 286 146 286 126 C286 106 250 88 195 88Z" fillRule="evenodd" fill="#fff" /><path d="M36 66 Q70 32 122 18 L148 92 Q124 98 112 110Z M354 66 Q320 32 268 18 L242 92 Q266 98 278 110Z" fill={c} /><path d="M8 146 Q30 250 195 250 Q360 250 382 146 Q360 214 195 214 Q30 214 8 146Z" fill="#1C1008" opacity={0.13} /><text x={195} y={222} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#292524">{t}</text></svg></Dc>; })}
          <Ve><path d={`${song(80, 1840, 706, f * 1.1, 11)} V850 H80Z`} fill="#0EA5E9" /><path d={song(80, 1840, 711, f * 1.1, 11)} stroke="#fff" strokeWidth={7} fill="none" opacity={0.45} /></Ve>
          {f > co - 10 && <Dc x={1660 - 40 * muot(f, co - 10, co + 24, -6, 1)} y={594 + Math.sin(f / 10) * 7} r={Math.sin(f / 11) * 5} o={ti(f, co - 10)}><svg width={130} height={116} viewBox="0 0 130 116" style={{ overflow: "visible" }}><path d="M14 66 Q10 104 62 104 Q118 104 122 54 Q104 66 86 60 Q92 8 56 10 Q28 12 32 44 Q24 50 14 66Z" fill="#FBBF24" /><path d="M122 54 Q118 104 62 104 Q30 104 18 86 Q90 96 122 54Z" fill="#1C1008" opacity={0.13} /><path d="M32 38 L8 44 L32 52Z" fill="#F97316" /><circle cx={50} cy={32} r={6} fill="#292524" /></svg></Dc>}
          <Khi tu={co}><div style={{ position: "absolute", left: 1500, top: 724, width: 320, textAlign: "center", ...TO(56, "#fff") }}>+ vài % lãi</div></Khi>
        </div></div>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Mid at={0} top={190} size={48}>Ba con số, <Acc>ba nơi</Acc></Mid>
        {([["File công nợ", w(b, 0, "file"), "sheet", ROSE], ["Phần mềm kho", w(b, 0, "kho"), "box", AMBER], ["Sổ quỹ", w(b, 0, "sổ"), "receipt", EMERALD]] as [string, number, "sheet" | "box" | "receipt", string][]).map(([t, at, ic, c], i) => (
          <Pop key={t} at={at} style={{ left: 280 + i * 480, top: 350 + (i % 2) * 60, width: 400 }}><Card style={{ padding: 40, textAlign: "center" }}><Icon name={ic} size={130} color={c} /><div style={{ font: `700 36px ${FONT}`, marginTop: 18 }}>{t}</div></Card></Pop>
        ))}
      </Phase>
      <Phase from={s(b, 1)} to={w(b, 1, "đặt") - 14}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 250, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 510, display: "flex", justifyContent: "center", gap: 24 }}>
          {([["Google Sheets", w(b, 1, "google"), "sheet"], ["Cơ sở dữ liệu", w(b, 1, "cơ"), "db"]] as [string, number, "sheet" | "db"][]).map(([t, at, ic]) => <Pop key={t} at={at} style={{ position: "relative" }}><Card style={{ padding: "26px 40px", display: "flex", alignItems: "center", gap: 20, font: `700 36px ${FONT}` }}><Icon name={ic} size={76} color={ic === "sheet" ? EMERALD : SKY} />{t}</Card></Pop>)}
        </div>
      </Phase>
      <Phase from={w(b, 1, "đặt") - 12} to={s(b, 3) - 2}>
        <Pop at={w(b, 1, "đặt") - 12} style={{ left: 200, top: 160, width: 1520 }}>
          <AppWindow title="Lãi luỹ kế và số dư tiền · tháng này" style={{ position: "relative" }}>
            <div style={{ padding: "40px 50px 30px" }}><TwoLines k={lerp(f, w(b, 1, "đặt"), s(b, 2), 0, 1)} W={1120} H={420} /></div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 760, top: 770 }}><Tag color="#fff" bg={C.bad} size={32}>lãi đi lên, tiền đi xuống</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 4) - 2}>
        <Pop at={s(b, 3)} style={{ left: 360, top: 170, width: 1200 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 34 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Công nợ quá hạn trên 30 ngày đang là bao nhiêu?</UserBubble></div>
              <Pop at={s(b, 3, 2)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "26px 32px" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}><span style={{ font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }}>65 triệu</span><span style={{ font: `500 28px ${FONT}`, color: C.ink2 }}>quá hạn trên 30 ngày · 3 khách</span></div>
                {[["Đại lý A", 38], ["Đại lý B", 17], ["Đại lý C", 10]].map(([n, v], i) => (
                  <div key={n} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20, font: `600 28px ${FONT}` }}><span style={{ width: 150 }}>{n}</span><div style={{ height: 28, borderRadius: 8, background: ROSE, width: (v as number) * 18 * lerp(f, s(b, 3, 2.2) + i * 5, s(b, 3, 2.2) + i * 5 + 16, 0, 1) }} />{v} tr</div>
                ))}
              </Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 200, top: 200, width: 740 }}>
          <AppWindow title="Alerts · New Alert" style={{ position: "relative" }}>
            <div style={{ padding: 34, font: `600 30px ${FONT}` }}>
              {([["Metric", "Số dư tiền mặt", w(b, 4, "số")], ["Condition", "is less than", w(b, 4, "xuống")], ["Threshold", "130.000.000", w(b, 4, "mức")], ["Channel", "Telegram", w(b, 4, "nhắn")]] as [string, string, number][]).map(([k, v, at]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${C.line}`, height: 84 }}><span style={{ color: C.ink3 }}>{k}</span><Pop at={at} style={{ position: "relative" }}>{v}</Pop></div>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 4, "trước")} style={{ left: 1040, top: 230, width: 680 }}>
          <Card style={{ padding: 34, borderLeft: `8px solid ${AMBER}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", font: `600 26px ${FONT}`, color: C.ink3 }}><span>Cảnh báo</span><span>ngày 27</span></div>
            <div style={{ font: `700 36px/1.35 ${FONT}`, marginTop: 14 }}>Số dư tiền mặt còn 128 triệu, thấp hơn mức lương tháng 130 triệu.</div>
          </Card>
        </Pop>
        <Pop at={w(b, 4, "trước") + 12} style={{ left: 1040, top: 540, display: "flex", alignItems: "center", gap: 26 }}>
          <Person size={180} mood="neutral" shirt={SKY} /><Tag color={C.ok} bg="#ECFDF5" size={34}>còn 8 ngày để xoay</Tag>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Kho báu và bình dưỡng khí · bản đồ tiền đang ở đâu ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), mo = muot(f, t1, t1 + 20, 0, 1), kim = 60 - 118 * muot(f, t2 + 4, t2 + 60, 0, 1) + Math.sin(f / 3) * 1.6, trai = muot(f, t4, t4 + 22, 0.05, 1);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <div style={{ position: "absolute", left: 100, top: 104, width: 1720, height: DAT0 - 104, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#0EA5E9,#075985 70%,#0C4A6E)", opacity: ti(f, 0) }}><svg width={1720} height={732}>{[180, 620, 1100, 1500].map((x, i) => <path key={x} d={`M${x} 0 L${x - 150 + Math.sin(f / 40 + i) * 20} 732 H${x + 40 + Math.sin(f / 40 + i) * 20} L${x + 70} 0Z`} fill="#fff" opacity={0.07} />)}<path d="M0 690 Q300 610 640 660 T1240 640 T1720 670 V732 H0Z" fill="#D9B98A" /><path d="M0 712 Q400 670 860 700 T1720 696 V732 H0Z" fill="#1C1008" opacity={0.1} />{[90, 1010, 1660].map((x, i) => <path key={x} d={`M${x} 690 Q${x - 30 + Math.sin(f / 16 + i) * 12} 600 ${x + Math.sin(f / 16 + i) * 18} 540 M${x + 26} 690 Q${x + 54 + Math.sin(f / 16 + i) * 12} 620 ${x + 34 + Math.sin(f / 16 + i) * 18} 580`} stroke="#34D399" strokeWidth={17} strokeLinecap="round" fill="none" />)}</svg></div>
        <Dau0 at={0} size={84} top={122} base={<span style={{ color: "#fff" }}>Nhớ thế này</span>} steps={[[t2, <><span style={{ color: "#fff" }}>Có sống qua</span> <Acc c="#A7F3D0">tháng sau không?</Acc></>], [t1, <><span style={{ color: "#fff" }}>Có đáng</span> <Acc c="#FDE68A">tồn tại không?</Acc></>]]} />
        {/* thợ lặn */}
        <Ng at={0} x={240} y={DAT0 - 510} size={470} shirt="#F97316" look="bob" mood="neutral" moc={[[t1 + 4, "happy"], [t2 + 20, "worried"]]} />
        <Ve z={2} o={ti(f, 2)}><circle cx={475} cy={480} r={150} fill="#BAE6FD" opacity={0.16} /><circle cx={475} cy={480} r={150} fill="none" stroke="#FBBF24" strokeWidth={24} /><path d="M372 412 Q398 360 452 350" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.75} />{[0, 1, 2, 3].map((i) => { const a = Math.PI * (0.25 + i * 0.5); return <circle key={i} cx={475 + Math.cos(a) * 150} cy={480 + Math.sin(a) * 150} r={12} fill="#B45309" />; })}<path d="M616 540 Q720 620 790 520 T900 380" stroke="#57504A" strokeWidth={24} fill="none" strokeLinecap="round" />{Array.from({ length: 6 }, (_, i) => { const p = ((f + i * 14) % 84) / 84; return <circle key={i} cx={590 + Math.sin(p * 9 + i) * 18 + i * 5} cy={380 - p * 150} r={7 + (i % 3) * 5} fill="none" stroke="#fff" strokeWidth={4} opacity={0.75 * Math.sin(p * Math.PI)} />; })}</Ve>
        {/* bình dưỡng khí */}
        <Pop at={2} kieu="moc" style={{ left: 800, top: 312, zIndex: 3 }}><svg width={260} height={500} style={{ display: "block", overflow: "visible" }}><rect x={94} y={0} width={72} height={60} rx={12} fill="#94A3B8" /><rect x={20} y={46} width={220} height={452} rx={86} fill={EMERALD} /><path d="M170 46 H176 a64 86 0 0 1 64 86 V412 a64 86 0 0 1 -64 86 H150 Q196 300 170 46Z" fill="#1C1008" opacity={0.17} /><path d="M52 140 V380" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.45} /><circle cx={130} cy={196} r={92} fill="#fff" /><circle cx={130} cy={196} r={92} fill="none" stroke="#57504A" strokeWidth={12} /><path d="M66 232 A74 74 0 0 1 74 148" stroke={C.bad} strokeWidth={18} fill="none" /><path d="M186 148 A74 74 0 0 1 194 232" stroke={EMERALD} strokeWidth={18} fill="none" /><g transform={`rotate(${kim} 130 196)`}><path d="M130 206 V134" stroke="#292524" strokeWidth={10} strokeLinecap="round" /></g><circle cx={130} cy={196} r={12} fill="#292524" /></svg></Pop>
        <Chu at={t2} x={930} y={672} w={420} size={60} c="#064E3B"><span style={{ background: "#fff", borderRadius: 18, padding: "4px 24px 10px", whiteSpace: "nowrap" }}>dòng tiền</span></Chu>
        {/* rương kho báu */}
        <Pop at={4} kieu="moc" style={{ left: 1200, top: 424, zIndex: 2 }}><svg width={520} height={390} viewBox="0 0 520 390" style={{ display: "block", overflow: "visible" }}><g opacity={mo}><path d="M70 170 L10 -60 M170 130 L140 -100 M350 130 L380 -100 M450 170 L510 -60" stroke="#FDE68A" strokeWidth={18} strokeLinecap="round" opacity={0.5 + 0.3 * Math.sin(f / 7)} /></g><g transform={`rotate(${-34 * mo} 30 170)`}><path d="M20 176 Q20 60 130 60 H390 Q500 60 500 176Z" fill="#9A6232" /><path d="M380 60 H390 Q500 60 500 176 H420 Q420 90 380 60Z" fill="#1C1008" opacity={0.2} /><path d="M110 62 V176 M410 62 V176" stroke="#FBBF24" strokeWidth={28} /></g><g opacity={mo}>{Array.from({ length: 13 }, (_, i) => <g key={i}><ellipse cx={74 + (i % 7) * 62 + (i > 6 ? 32 : 0)} cy={(i > 6 ? 140 : 172) + 5} rx={42} ry={18} fill="#D97706" /><ellipse cx={74 + (i % 7) * 62 + (i > 6 ? 32 : 0)} cy={i > 6 ? 140 : 172} rx={42} ry={16} fill="#FBBF24" /></g>)}</g><rect x={20} y={172} width={480} height={216} rx={16} fill="#B7793C" /><path d="M420 172 H484 a16 16 0 0 1 16 16 V372 a16 16 0 0 1 -16 16 H420Z" fill="#1C1008" opacity={0.17} /><path d="M110 172 V388 M410 172 V388" stroke="#FBBF24" strokeWidth={28} /><path d="M20 190 H500" stroke="#7C4A1E" strokeWidth={14} /></svg></Pop>
        <Chu at={t1} x={1460} y={660} w={420} size={60} c="#92400E"><span style={{ background: "#fff", borderRadius: 18, padding: "4px 24px 10px", whiteSpace: "nowrap" }}>lợi nhuận</span></Chu>
      </Phase>
      {/* bản đồ */}
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Đừng chỉ hỏi “lãi bao nhiêu”</>} steps={[[t4, <>Tiền của mình <Acc>đang ở đâu?</Acc></>]]} />
        <Ng at={t3} x={110} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[t4 + 6, "happy"]]} raise={nhac(f, t4 + 6)} />
        <Khi den={t4 - 10}><Bong at={t3 + 6} x={420} y={266} size={72}>Lãi bao nhiêu?</Bong><Pop at={t3 + 2} kieu="xoay" style={{ left: 1180, top: 270 }}><Kep w={514} so={<>+200 triệu</>} /></Pop></Khi>
        <Dc x={610} y={236 + muot(f, t4 - 6, t4 + 6, 36, 0)} o={ti(f, t4 - 6)}><div style={{ position: "relative", width: 1210, height: 598 }}><div style={{ position: "absolute", left: 30, top: 24, width: 1150, height: 550, clipPath: `inset(0 ${100 - trai * 100}% 0 0)`, background: "#F5E6C4", boxShadow: "inset 0 0 70px rgba(146,64,14,.28)" }}><svg width={1150} height={550}><path d="M0 440 Q260 380 520 450 T1150 420 V550 H0Z" fill="#D9C48F" opacity={0.6} /><path d="M110 506 Q340 550 570 504 T1040 506" stroke={C.bad} strokeWidth={11} strokeDasharray="28 22" strokeLinecap="round" fill="none" /></svg></div>
          {([[0], [trai]] as const).map(([k], i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${i ? 30 + 1120 * k : 0}px)`, width: 60, height: 598, borderRadius: 30, background: "linear-gradient(90deg,#C9A66B,#EBD3A2 40%,#B08947)" }} />)}</div></Dc>
        <Pop at={s(b, 4, 0.75)} kieu="xoay" style={{ left: 740, top: 336 }}><Ket w={236}><Coc n={6} /></Ket></Pop>
        {[0, 1, 2, 3, 4].map((i) => <Roi key={i} at={s(b, 4, 1.1) + i * 2} x={1096 + (i % 3) * 104 + (i > 2 ? 52 : 0)} y={i > 2 ? 436 : 520} cao={60}><Thung size={104} /></Roi>)}
        <Pop at={s(b, 4, 1.5)} kieu="xoay" style={{ left: 1456, top: 432 }}><XeTai size={320} lan={f * 0} c={ROSE} /></Pop>
        {([["trong két", 868, LUC, 0.75], ["trong kho", 1240, CAM, 1.1], ["ngoài đường", 1594, "#BE123C", 1.5]] as const).map(([t, x, c, d]) => <Chu key={t} at={s(b, 4, d) + 5} x={x} y={654} w={420} size={52} c={c}><span style={{ whiteSpace: "nowrap" }}>{t}</span></Chu>)}
      </Phase>
      <Phase from={t5}><OutroCard at={t5} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Ghi sổ · Tiền thật" },
  "02": { S: B02, tag: "Tiền đi đâu" },
  "03": { S: B03, tag: "Ba con số" },
  "04": { S: B04, tag: "Chu kỳ tiền mặt" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DONGTIEN = LV.total;
export const LongDongTien = LV.Video;
