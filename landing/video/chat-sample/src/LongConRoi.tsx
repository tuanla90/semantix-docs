import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Note, muot, nay, swing,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person, Car } from "./illus";
import { Cay } from "./hinh";
import { nhac } from "./illus";
import { Bong, Dat, Dau, Den, Di, Lup, Quan, Roi, ThungRac, Xu } from "./vat";
import { Khi, ti, pha } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng, GiayMau, Khien, May0, Qua } from "./canh";
import TJ from "../../videos/tuong-quan-nhan-qua/timings.json";
import BJ from "../../videos/tuong-quan-nhan-qua/beats.json";

/* BẢN DÀI "Hai con rối" (slug tuong-quan-nhan-qua). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ, tháp ly vẽ đúng tỷ lệ. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "tuong-quan-nhan-qua");
([["Hai phẩy một,", "2,1,"], ["hai phẩy một ly", "2,1 ly"], ["sáu phẩy một ly", "6,1 ly"], ["một phẩy chín", "1,9"], ["một nghìn khách", "1.000 khách"], ["hai trăm khách", "200 khách"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
/** ngẫu nhiên có hạt giống cố định, để khung nào cũng ra cùng một bộ số. Hạt 5: cặp khớp nhất r = 0,76, sát trung vị 0,75 của 2.000 lần thử */
const rng = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const R1 = rng(5), CAP = Array.from({ length: 24 }, () => [0, 1].map(() => Array.from({ length: 7 }, () => R1())));
const tq = ([a, b]: number[][]) => { const m = (v: number[]) => v.reduce((x, y) => x + y, 0) / v.length, ma = m(a), mb = m(b), c = (u: number[], mu: number, v: number[], mv: number) => u.reduce((x, y, i) => x + (y - mu) * (v[i] - mv), 0); return c(a, ma, b, mb) / Math.sqrt(c(a, ma, a, ma) * c(b, mb, b, mb)); };
const KHOP = CAP.map(tq).reduce((best, v, i, all) => (v > all[best] ? i : best), 0);
const XAM = "#A8A29E", DO = "#B91C1C", XANH = "#047857", NAU = "#B45309";
/** hình người nhỏ, gốc toạ độ ở giữa hai chân, cao 46 */
const NGUOI = "M0 -46 a10.5 10.5 0 1 1 -0.01 0Z M-18 0 Q-18 -22 0 -22 Q18 -22 18 0Z";
const LO5 = ["short", "bob", "glasses", "bun", "curly"] as const;

/* ---------- đồ dùng riêng của bài ---------- */
/** ly trà sữa */
const Ly: React.FC<{ size?: number; c?: string }> = ({ size = 100, c = "#D9A066" }) => <svg width={size * 0.72} height={size} viewBox="0 0 72 100"><path d="M45 2 L37 30" stroke={C.acc} strokeWidth={8} strokeLinecap="round" /><path d="M43.6 3 L38 22" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.6} /><path d="M10 30 H62 L56 92 Q55 97 50 98 Q36 100 22 98 Q17 97 16 92Z" fill={c} /><path d="M10 30 H62 L60.6 44 Q48 51 36 45 T11.4 44Z" fill="#FFF3DC" /><path d="M50 30 H62 L56 92 Q55 97 50 98 L44 98.6 Q54 66 50 30Z" fill="#3B1D08" opacity={0.17} />{[[23, 90], [33, 92], [43, 91], [51, 87], [27, 82], [38, 83], [48, 79], [21.5, 75]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={4.8} fill="#3B2314" /><circle cx={x - 1.5} cy={y - 1.6} r={1.3} fill="#fff" opacity={0.65} /></g>)}<path d="M18 38 L22 80" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} /><path d="M12 23 Q14 13 25 13 H47 Q58 13 60 23Z" fill="#E2E8F0" opacity={0.85} /><rect x={5} y={22} width={62} height={10} rx={5} fill="#F8FAFC" /><path d="M5 28 H67 a5 5 0 0 1 -5 4 H10 a5 5 0 0 1 -5 -4Z" fill="#94A3B8" opacity={0.55} /></svg>;
const DienThoai: React.FC<{ size?: number; off?: boolean }> = ({ size = 160, off }) => <svg width={size * 0.56} height={size} viewBox="0 0 90 160"><rect x={2} y={2} width={86} height={156} rx={17} fill="#94A3B8" /><rect x={5} y={4} width={80} height={152} rx={15} fill="#1E1B2E" /><rect x={10} y={10} width={70} height={140} rx={10} fill={off ? "#CBD5E1" : C.accSoft} />{!off && <><rect x={24} y={34} width={42} height={42} rx={12} fill={C.acc} /><path d="M24 60 Q46 62 66 42 V64 a12 12 0 0 1 -12 12 H36 a12 12 0 0 1 -12 -12Z" fill="#1C1008" opacity={0.16} /><path d="M35 46 h20 M38 50 h14 l-1.8 17 h-10.4Z" fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" /><rect x={20} y={90} width={50} height={9} rx={4.5} fill={C.acc} opacity={0.5} /><rect x={20} y={106} width={34} height={9} rx={4.5} fill={C.acc} opacity={0.3} /><rect x={20} y={126} width={50} height={14} rx={7} fill="#10B981" /></>}<path d="M10 20 a10 10 0 0 1 10 -10 H46 L18 150 a10 10 0 0 1 -8 -10Z" fill="#fff" opacity={0.28} /><rect x={33} y={13} width={24} height={6} rx={3} fill="#1E1B2E" /></svg>;
const Kem: React.FC = () => <svg width={170} height={250} viewBox="0 0 170 250"><path d="M36 104 H134 L91 240 Q85 250 79 240Z" fill="#E0A458" /><path d="M58 104 L104 196 M88 104 L116 162 M112 104 L68 200 M82 104 L55 164" stroke="#A86A2B" strokeWidth={4} strokeLinecap="round" opacity={0.7} /><path d="M106 104 H134 L91 240 Q88 245 85 245 Q108 170 106 104Z" fill="#451A03" opacity={0.2} /><path d="M29 66 a56 56 0 0 1 112 0 Q148 96 130 102 Q118 118 104 104 Q90 122 74 104 Q58 118 44 102 Q22 98 29 66Z" fill="#F9A8D4" /><path d="M104 14 a56 56 0 0 1 37 52 Q148 96 130 102 Q118 118 104 104 L98 108 Q132 70 104 14Z" fill="#831843" opacity={0.17} /><path d="M46 58 Q48 34 68 24" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />{[[70, 62, 30], [100, 46, -30], [112, 78, 50], [60, 84, -20], [88, 82, 10]].map(([x, y, a], i) => <rect key={i} x={x - 7} y={y - 2.5} width={14} height={5} rx={2.5} fill={["#38BDF8", "#FBBF24", "#10B981", "#7C3AED", "#EF4444"][i]} transform={`rotate(${a} ${x} ${y})`} />)}<path d="M86 6 Q92 -8 106 -8" fill="none" stroke="#4D7C0F" strokeWidth={4} strokeLinecap="round" /><circle cx={84} cy={13} r={13} fill="#DC2626" /><circle cx={79.6} cy={8.6} r={3.8} fill="#fff" opacity={0.75} /></svg>;
const Troi: React.FC = () => { const f = useCurrentFrame(); return <svg width={260} height={260} viewBox="-130 -130 260 260"><g transform={`rotate(${f * 0.6})`}>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-7} y={-124} width={14} height={34} rx={7} fill={AMBER} transform={`rotate(${i * 30})`} />)}</g><circle r={76} fill="#FBBF24" /><path d="M20 -73 A76 76 0 1 1 -73 21 A84 84 0 0 0 20 -73Z" fill="#B45309" opacity={0.16} /><path d="M-54 -26 A60 60 0 0 1 -22 -56" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><circle cx={-42} cy={14} r={10} fill="#F97316" opacity={0.4} /><circle cx={42} cy={14} r={10} fill="#F97316" opacity={0.4} /><circle cx={-24} cy={-8} r={8} fill="#92400E" /><circle cx={24} cy={-8} r={8} fill="#92400E" /><path d="M-24 18 Q0 42 24 18" fill="none" stroke="#92400E" strokeWidth={7} strokeLinecap="round" /></svg>; };
const BanTay: React.FC = () => <svg width={760} height={220} viewBox="0 0 760 220"><rect x={40} y={170} width={680} height={28} rx={14} fill="#A8703C" /><path d="M56 177 H700" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /><path d="M40 184 a14 14 0 0 0 14 14 H706 a14 14 0 0 0 14 -14Z" fill="#1C1008" opacity={0.18} /><path d="M330 30 H430 V62 Q470 76 470 122 V150 H292 V122 Q292 76 330 62Z" fill="#F2C5A0" /><path d="M404 30 H430 V62 Q470 76 470 122 V150 H440 Q440 90 404 66Z" fill="#B4713C" opacity={0.25} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={291 + i * 45} y={118} width={44} height={90} rx={22} fill="#F2C5A0" /><path d={`M${291 + i * 45} 186 a22 22 0 0 0 44 0 v-8 a22 20 0 0 1 -44 0Z`} fill="#B4713C" opacity={0.28} /><path d={`M${302 + i * 45} 134 V168`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /></g>)}<path d="M316 0 H444 V40 H316Z" fill="#312E45" /><path d="M416 0 H444 V40 H416Z" fill="#000" opacity={0.25} /><rect x={312} y={32} width={136} height={15} rx={7} fill="#fff" /></svg>;

/** khối lớn dựng lên từ đáy, không nảy quá đà nên không chạm tiêu đề */
const Len: React.FC<{ at: number; style: React.CSSProperties; children?: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = muot(f, at, at + 14, 0, 1); return f < at ? null : <div style={{ position: "absolute", ...style, opacity: muot(f, at - 1, at + 15, 0, 1), transform: `scale(${0.92 + 0.08 * k})`, transformOrigin: "50% 100%" }}>{children}</div>; };
/** ly không ống hút để xếp tháp: cao đúng size, rộng 1,08 size, chồng khít nhau */
const LyT: React.FC<{ size: number; c?: string }> = ({ size, c = "#D9A066" }) => <svg width={size * 1.08} height={size} viewBox="0 0 108 100" style={{ display: "block" }}><path d="M10 14 H98 L88 94 Q87 99 81 99 H27 Q21 99 20 94Z" fill={c} /><path d="M10 14 H98 L95 36 Q74 46 54 37 T13 36Z" fill="#FFF3DC" /><path d="M78 14 H98 L88 94 Q87 99 81 99 H68 Q80 60 78 14Z" fill="#3B1D08" opacity={0.17} />{[[31, 90], [43, 91], [56, 91], [68, 90], [78, 87], [36, 80], [49, 81], [62, 80], [73, 78]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={6} fill="#3B2314" /><circle cx={x - 2} cy={y - 2} r={1.7} fill="#fff" opacity={0.65} /></g>)}<path d="M22 24 L28 74" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} /><rect x={2} y={0} width={104} height={17} rx={7} fill={C.acc} /><path d="M2 9 H106 a8 8 0 0 1 -8 8 H10 a8 8 0 0 1 -8 -8Z" fill="#1C1008" opacity={0.2} /></svg>;
/** tháp ly trà sữa đứng ở (x, day), mỗi ly cao u; n lẻ thì ly trên cùng chỉ còn phần đáy, nên chiều cao đúng tỷ lệ */
const Thap: React.FC<{ x: number; day?: number; n: number; u: number; at: number; nhip?: number; mo?: number; c?: string; tu?: number }> = ({ x, day = DAT0, n, u, at, nhip = 4, mo = 1, c, tu = 0 }) => <>{Array.from({ length: Math.ceil(n - 0.001) }, (_, i) => { const p = Math.min(1, n - i); return i < tu ? null : <Roi key={i} at={at + (i - tu) * nhip} x={x - u * 0.54} y={day - (i + 1) * u} cao={Math.min(90, u * 0.7)} d={8}><div style={{ opacity: mo, clipPath: p < 0.99 ? `inset(${(1 - p) * 100}% 0 0 0)` : undefined }}><LyT size={u} c={c} /></div></Roi>; })}</>;
/** quán trà sữa có biển tên */
const QuanTS: React.FC<{ size?: number }> = ({ size = 460 }) => <div style={{ position: "relative", width: size, height: size * 0.8 }}><Quan size={size} c={C.acc} /><div style={{ position: "absolute", left: 0, width: size, top: size * 0.081, textAlign: "center", ...TO(size * 0.105, "#fff"), lineHeight: `${size * 0.112}px`, letterSpacing: ".02em" }}>TRÀ SỮA</div></div>;
/** con rối gỗ: hai tay giơ theo a (0..1); dây lên tới y = 0 */
const RoiGo: React.FC<{ c: string; a: number; day?: boolean; toi?: string }> = ({ c, a, day = true }) => { const g = 38 - a * 100, r = (g * Math.PI) / 180, hx = 180 + Math.cos(r) * 92, hy = 352 + Math.sin(r) * 92, lx = 100 - Math.cos(r) * 92, G = "#DDAE78", N = "#8A5527"; return <svg width={280} height={600} viewBox="0 0 280 600" style={{ display: "block", overflow: "visible" }}>
  {day && <path d={`M${hx} ${hy} L${hx * 0.5 + 70} 0 M${lx} ${hy} L${lx * 0.5 + 70} 0 M140 214 V0`} stroke="#78716C" strokeWidth={4} />}
  <path d="M118 480 L110 570 M162 480 L170 570" stroke={G} strokeWidth={28} strokeLinecap="round" /><path d="M124 490 L117 566 M168 490 L177 566" stroke="#1C1008" strokeWidth={8} opacity={0.14} strokeLinecap="round" /><path d="M70 592 Q70 566 104 566 Q128 566 128 592Z M152 592 Q152 566 176 566 Q210 566 210 592Z" fill={N} />
  <path d={`M180 352 L${hx} ${hy} M100 352 L${lx} ${hy}`} stroke={c} strokeWidth={30} strokeLinecap="round" /><path d={`M${180 + Math.cos(r) * 52} ${352 + Math.sin(r) * 52} L${hx} ${hy} M${100 - Math.cos(r) * 52} ${352 + Math.sin(r) * 52} L${lx} ${hy}`} stroke={G} strokeWidth={24} strokeLinecap="round" /><circle cx={hx} cy={hy} r={20} fill={G} /><circle cx={lx} cy={hy} r={20} fill={G} /><circle cx={hx} cy={hy} r={6} fill={N} /><circle cx={lx} cy={hy} r={6} fill={N} />
  <path d="M94 334 Q140 316 186 334 L202 486 H78Z" fill={c} /><path d="M152 324 Q172 328 186 334 L202 486 H158Z" fill="#1C1008" opacity={0.15} /><path d="M104 350 L96 460" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35} /><circle cx={140} cy={384} r={8} fill="#fff" /><circle cx={140} cy={426} r={8} fill="#fff" />
  <rect x={126} y={298} width={28} height={30} fill={N} /><circle cx={140} cy={262} r={56} fill={G} /><path d="M158 209 A56 56 0 0 1 150 317 Q182 262 158 209Z" fill="#1C1008" opacity={0.12} /><path d="M84 256 Q86 200 140 200 Q194 200 196 256 Q168 230 140 232 Q112 230 84 256Z" fill={c} /><path d="M100 224 Q112 210 134 208" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.45} /><circle cx={121} cy={262} r={7.5} fill="#292524" /><circle cx={159} cy={262} r={7.5} fill="#292524" /><circle cx={123.5} cy={259} r={2.6} fill="#fff" /><circle cx={161.5} cy={259} r={2.6} fill="#fff" /><circle cx={106} cy={281} r={10} fill="#F87171" opacity={0.55} /><circle cx={174} cy={281} r={10} fill="#F87171" opacity={0.55} /><path d="M120 286 Q140 304 160 286" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" /></svg>; };
/** màn nhung xếp nếp */
const Man: React.FC<{ w: number; h: number; lat?: boolean }> = ({ w: W, h: H, lat }) => { const n = Math.max(2, Math.round(W / 46)), o = W / n; return <svg width={W} height={H} style={{ display: "block", overflow: "visible", transform: lat ? "scaleX(-1)" : undefined }}>{Array.from({ length: n }, (_, i) => <g key={i}><path d={`M${i * o} 0 H${(i + 1) * o} V${H - 8} q${-o / 2} 18 ${-o} 0Z`} fill={i % 2 ? "#C02626" : "#DC2626"} /><path d={`M${(i + 0.72) * o} 0 H${(i + 1) * o} V${H - 4} L${(i + 0.72) * o} ${H + 2}Z`} fill="#1C1008" opacity={0.15} /></g>)}</svg>; };
/** sân khấu con rối 1160x610: mo = màn trên đã kéo lên bao nhiêu, lộ bàn tay cầm thanh gỗ */
const SanKhau: React.FC<{ mo: number; a: number; dt: number }> = ({ mo, a, dt }) => <div style={{ position: "relative", width: 1160, height: 610, borderRadius: 26, overflow: "hidden", background: "linear-gradient(#5B3A86,#8E5BB5 78%)", boxShadow: "0 0 0 16px #8A5527" }}>
  <svg width={1160} height={610} style={{ position: "absolute", left: 0, top: 0 }}><ellipse cx={580} cy={520} rx={470} ry={70} fill="#FDE68A" opacity={0.22} /><rect y={530} width={1160} height={80} fill="#C98B4E" /><path d="M0 560 H1160 M0 586 H1160" stroke="#8A5527" strokeWidth={4} opacity={0.5} /></svg>
  <div style={{ position: "absolute", left: 180, top: -26 + dt, opacity: Math.min(1, mo * 4) }}><div style={{ transform: "scale(1.05)", transformOrigin: "50% 0" }}><BanTay /></div></div>
  {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 236 + i * 428, top: 6 + dt * 0.4 }}><div style={{ transform: "scale(.94)", transformOrigin: "50% 100%" }}><RoiGo c={i ? SKY : C.acc} a={a} /></div></div>)}
  <div style={{ position: "absolute", left: 0, top: 0 }}><Man w={150} h={556} /></div><div style={{ position: "absolute", right: 0, top: 0 }}><Man w={150} h={556} lat /></div>
  <div style={{ position: "absolute", left: 0, top: -190 * mo }}><Man w={1160} h={226} /><svg width={1160} height={30} style={{ position: "absolute", left: 0, top: 206 }}><rect width={1160} height={18} fill="#FBBF24" /><rect y={12} width={1160} height={6} fill="#1C1008" opacity={0.16} /></svg></div>
</div>;
/** máy đánh bạc 830x606: khung kính chạy các cặp số, cần gạt bên phải */
const veCap = (i: number, W: number, H: number) => [0, 1].map((q) => "M" + CAP[i][q].map((v, k) => `${W * 0.07 + (k * W * 0.86) / 6} ${(H * 0.88 - v * H * 0.76).toFixed(1)}`).join(" L"));
const DAY = [...Array.from({ length: 24 }, (_, i) => i).filter((i) => i !== KHOP), KHOP];
const MayQuay: React.FC<{ p: number; can: number; trung: number }> = ({ p, can, trung }) => { const f = useCurrentFrame(), V = DAY.slice(13); return <svg width={900} height={606} viewBox="0 0 900 606" style={{ display: "block", overflow: "visible" }}>
  <defs><clipPath id="kinhq"><rect x={90} y={150} width={600} height={250} rx={18} /></clipPath></defs>
  <g transform={`translate(790 330) rotate(${can * 118})`}><rect x={-13} y={-220} width={26} height={226} rx={13} fill="#94A3B8" /><rect x={3} y={-220} width={9} height={220} rx={4} fill="#1C1008" opacity={0.18} /><circle cy={-226} r={42} fill="#EF4444" /><path d="M-22 -244 Q-14 -260 4 -258" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} /></g><rect x={744} y={292} width={76} height={84} rx={18} fill="#64748B" />
  <path d="M60 80 Q60 0 140 0 H640 Q720 0 720 80 V96 H60Z" fill={AMBER} /><path d="M600 0 H640 Q720 0 720 80 V96 H640Z" fill="#1C1008" opacity={0.12} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={98 + i * 53} cy={82} r={9} fill={trung > 0 && (i + Math.floor(f / 5)) % 2 ? "#fff" : "#FEF3C7"} opacity={trung > 0 ? 1 : 0.65} />)}
  <rect x={20} y={92} width={740} height={514} rx={40} fill={C.acc} /><path d="M640 92 H720 Q760 92 760 132 V566 Q760 606 720 606 H640Z" fill="#1C1008" opacity={0.16} /><rect x={70} y={130} width={640} height={290} rx={30} fill="#4C1D95" /><rect x={90} y={150} width={600} height={250} rx={18} fill="#F8FAFC" />
  <g clipPath="url(#kinhq)">{V.map((d, i) => { const y = 150 + (i - p * (V.length - 1)) * 250; if (y < -110 || y > 420) return null; const [a, b2] = veCap(d, 600, 250); return <g key={i} transform={`translate(90 ${y})`}><path d="M0 0 H600" stroke="#CBD5E1" strokeWidth={5} /><path d={a} fill="none" stroke={C.acc} strokeWidth={15} strokeLinejoin="round" strokeLinecap="round" /><path d={b2} fill="none" stroke={SKY} strokeWidth={15} strokeLinejoin="round" strokeLinecap="round" /></g>; })}<path d="M90 150 H690 V186 H90Z M90 364 H690 V400 H90Z" fill="#1C1008" opacity={0.1} /></g>
  {trung > 0 && <rect x={90} y={150} width={600} height={250} rx={18} fill="none" stroke={C.bad} strokeWidth={14} opacity={trung} />}
  <rect x={150} y={470} width={480} height={96} rx={26} fill="#2E1065" /><path d="M170 470 H610 L590 510 H190Z" fill="#000" opacity={0.3} />
</svg>; };
/** tàu kéo: đầu máy bên phải đi trước, toa bên trái theo sau (1180x330); lan = quãng đường */
const Tau: React.FC<{ lan: number }> = ({ lan }) => { const f = useCurrentFrame(), banh = (x: number, r: number) => <g key={x} transform={`translate(${x} ${330 - r})`}><circle r={r} fill="#292524" /><circle r={r * 0.7} fill="#CBD5E1" /><g transform={`rotate(${(lan / r) * 57.3})`}>{[0, 60, 120].map((a) => <path key={a} d={`M${-r * 0.7} 0 H${r * 0.7}`} transform={`rotate(${a})`} stroke="#64748B" strokeWidth={r * 0.16} />)}</g><circle r={r * 0.2} fill="#292524" /></g>; return <svg width={1180} height={330} viewBox="0 0 1180 330" style={{ display: "block", overflow: "visible" }}>
  <path d="M430 262 H600" stroke="#57504A" strokeWidth={18} strokeLinecap="round" /><rect x={20} y={150} width={420} height={130} rx={20} fill={SKY} /><rect x={20} y={246} width={420} height={34} rx={14} fill="#1C1008" opacity={0.17} /><rect x={8} y={138} width={444} height={26} rx={10} fill="#0369A1" />{banh(110, 48)}{banh(350, 48)}
  <rect x={590} y={150} width={330} height={130} rx={20} fill="#EF4444" /><path d="M900 118 H1080 Q1126 118 1126 164 V280 H900Z" fill="#EF4444" /><path d="M590 246 H1126 V280 H590Z" fill="#1C1008" opacity={0.17} /><rect x={578} y={138} width={350} height={26} rx={10} fill="#991B1B" /><path d="M1010 118 V46 H1076 V118Z" fill="#57504A" /><path d="M996 28 H1090 L1078 58 H1008Z" fill="#292524" /><circle cx={1122} cy={182} r={26} fill="#FDE68A" /><circle cx={1122} cy={182} r={15} fill="#fff" /><path d="M1126 250 L1180 316 H1100Z" fill="#57504A" />{banh(680, 54)}{banh(840, 54)}{banh(1040, 54)}
  {[0, 1, 2, 3].map((i) => { const p = ((f + i * 11) % 44) / 44; return <circle key={i} cx={1042 - p * 150} cy={16 - p * 74} r={16 + p * 34} fill="#D6D3D1" opacity={0.75 * (1 - p)} />; })}
  <text x={230} y={206} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">theo sau</text><text x={760} y={206} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">đi trước</text>
</svg>; };
/** biển nhỏ dưới chân vật */
const De: React.FC<{ at: number; x: number; w: number; h?: number; c?: string; children: React.ReactNode }> = ({ at, x, w: W, h: H = 66, c = "#57504A", children }) => <Pop at={at} kieu="moc" style={{ left: x - W / 2, top: DAT0 - H, width: W, height: H, borderRadius: "16px 16px 0 0", background: c, boxShadow: "inset 0 10px 0 rgba(255,255,255,.14)", textAlign: "center", ...TO(44, "#fff"), lineHeight: `${H + 4}px` }}>{children}</Pop>;

/** ô biểu tượng của app trà sữa */
const OApp: React.FC<{ size?: number }> = ({ size = 150 }) => <svg width={size} height={size} viewBox="0 0 42 42" style={{ display: "block", overflow: "visible" }}><rect width={42} height={42} rx={12} fill={C.acc} /><path d="M0 26 Q22 28 42 8 V30 a12 12 0 0 1 -12 12 H12 a12 12 0 0 1 -12 -12Z" fill="#1C1008" opacity={0.16} /><path d="M11 12 h20 M14 16 h14 l-1.8 17 h-10.4Z" fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" /></svg>;
const RM0 = rng(9), MUA = Array.from({ length: 54 }, () => [RM0(), RM0()]);
/** vừa rửa xe bóng loáng thì mưa: mua = khung mây kéo tới, to = khung mưa nặng hạt thêm */
const RuaXe: React.FC<{ at: number; mua: number; to?: number }> = ({ at, mua, to = 1e9 }) => { const f = useCurrentFrame(), k = muot(f, mua - 14, mua + 12, 0, 1), r = ti(f, mua, 14), r2 = ti(f, to, 12); return <>
  <Pop at={at} kieu="moc" style={{ left: 990, top: DAT0 - 394 }}><Car w={740} color={SKY} /></Pop>
  <Khi den={mua + 6}>{[[1120, 560], [1300, 430], [1480, 452], [1620, 590]].map(([x, y], i) => { const q = 0.6 + 0.4 * Math.sin(f / 7 + i * 1.7); return <svg key={i} width={90} height={90} viewBox="-45 -45 90 90" style={{ position: "absolute", left: x, top: y, zIndex: 3, opacity: ti(f, at + 10 + i * 3), transform: `scale(${q})` }}><path d="M0 -42 Q5 -5 42 0 Q5 5 0 42 Q-5 5 -42 0 Q-5 -5 0 -42Z" fill="#fff" stroke="#FBBF24" strokeWidth={4} /></svg>; })}</Khi>
  <Pop at={at + 4} kieu="moc" style={{ left: 770, top: DAT0 - 150, zIndex: 3 }}><svg width={170} height={150} viewBox="0 0 170 150" style={{ display: "block", overflow: "visible" }}><path d="M22 40 Q85 -46 148 40" fill="none" stroke="#94A3B8" strokeWidth={8} /><path d="M12 40 H158 L142 142 Q141 150 132 150 H38 Q29 150 28 142Z" fill="#EF4444" /><path d="M126 40 H158 L142 142 Q141 150 132 150 H112Z" fill="#1C1008" opacity={0.16} /><ellipse cx={85} cy={40} rx={73} ry={15} fill="#B91C1C" />{[[44, 34, 17], [78, 26, 22], [114, 33, 18], [96, 40, 14], [62, 41, 13]].map(([x, y, q], i) => <g key={i}><circle cx={x} cy={y} r={q} fill="#E0F2FE" /><circle cx={x - q * 0.3} cy={y - q * 0.35} r={q * 0.28} fill="#fff" /></g>)}</svg></Pop>
  {f >= mua - 14 && <><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}>{Array.from({ length: 54 }, (_, i) => { const y = (((MUA[i][1] * 520 + (f - mua) * 17) % 520) + 520) % 520, x = 880 + ((i * 0.618) % 1) * 860 + MUA[i][0] * 16; return <path key={i} d={`M${x} ${330 + y * 0.96} l-9 ${34 + 14 * r2}`} stroke="#38BDF8" strokeWidth={7} strokeLinecap="round" opacity={(i % 2 ? r2 : r) * Math.min(1, (500 - y) / 60, y / 40)} />; })}</svg>
  {[[840, 214, 470], [1190, 190, 560], [1480, 222, 400]].map(([x, y, W], i) => <div key={i} style={{ position: "absolute", left: x, top: y, zIndex: 4, opacity: k, transform: `translateX(${(1 - k) * 560}px)`, filter: `brightness(${1 - 0.28 * r2})` }}><May0 w={W * 0.8} o={1} /></div>)}</>}
</>; };

/* ---------- 00. Quán trà sữa: tháp 6 ly và 2 ly · mơ gấp ba · 1.000 phần quà · vẫn 2 ly ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), n6 = s(b, 6), n7 = s(b, 7), t6 = s(b, 8), t7 = s(b, 9), t8 = s(b, 10), t9 = s(b, 11), lay = w(b, 6, "lấy"), xoa = w(b, 6, "xoá"), sau = w(b, 1, "sáu"), hai = w(b, 2, "hai"), dt = w(b, 0, "app"), cai = w(b, 4, "cài"), ba = w(b, 4, "gấp"), van = w(b, 8, "hai"), caiQ = w(b, 5, "cài");
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Quán trà sữa <Acc>có cái app</Acc></>} steps={[[t3, <>Có app mua <Acc c={XANH}>gấp ba!</Acc></>], [t2, <>Khách <Acc c={DO}>không app</Acc></>], [t1, <>Khách <Acc>có app</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 100, top: DAT0 - 384 }}><QuanTS size={480} /></Pop>
        <Pop at={dt - 4} kieu="moc" style={{ left: 490, top: DAT0 - 290, zIndex: 3 }}><DienThoai size={290} /></Pop>
        <Khi den={t1 + 2}>{[0, 1, 2].map((i) => <Pop key={i} at={6 + i * 5} kieu="moc" style={{ left: 760 + i * 330, top: DAT0 - [420, 500, 380][i] }}><Ly size={[420, 500, 380][i]} c={["#D9A066", "#C58BB8", "#A3B86C"][i]} /></Pop>)}</Khi>
        <Ng at={t1} x={712} size={280} shirt={SKY} look="long" mood="happy" /><Pop at={t1 + 5} kieu="moc" style={{ left: 930, top: DAT0 - 176, zIndex: 3 }}><DienThoai size={150} /></Pop>
        <Thap x={1106} n={6} u={84} at={sau - 14} nhip={4} />
        <Chu at={sau + 6} x={1106} y={236} w={300} size={76}>6{"\u2009 "}ly</Chu>
        <Ng at={t2} x={1256} size={280} shirt={SLATE} look="short" mood="neutral" />
        <Thap x={1640} n={2} u={84} at={hai - 6} nhip={5} />
        <Chu at={hai + 4} x={1640} y={DAT0 - 168 - 92} w={300} size={76}>2{"\u2009 "}ly</Chu>
        <Pop at={t3 - 2} kieu="xoay" style={{ left: 1300, top: 226, width: 500, textAlign: "center", ...TO(230, XANH) }}>×3</Pop>
        <Note top={862}>ly mỗi tháng · tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Dụ mọi người <Acc>cài app</Acc>…</>} steps={[[ba, <>…là bán <Acc c={XANH}>gấp ba</Acc> chứ gì?</>]]} />
        <Ng at={t4} x={104} size={430} shirt={ROSE} look="bun" mood="neutral" moc={[[ba - 4, "happy"]]} raise />
        {[SKY, SLATE, EMERALD, AMBER].map((c, i) => <React.Fragment key={i}><Ng at={t4 + 2 + i * 3} x={600 + i * 308} size={220} shirt={c} look={LO5[(i + 1) % 5]} mood="neutral" moc={[[cai + i * 4, "happy"]]} /><Pop at={cai + i * 4} kieu="moc" style={{ left: 748 + i * 308, top: DAT0 - 128, zIndex: 3 }}><DienThoai size={124} /></Pop><Thap x={858 + i * 308} n={2} u={78} at={t4 + 6 + i * 3} /><Thap x={858 + i * 308} n={6} u={78} at={ba - 2 + i * 3} nhip={2.5} mo={0.42} tu={2} /></React.Fragment>)}
        <Note top={862}>tình huống minh hoạ · ly mờ là phần quán mong</Note>
      </Phase>
      <Phase from={t5} to={n6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Tặng quà cho <Acc>1.000 khách</Acc></>} steps={[[caiQ - 4, <>1.000 khách <Acc>đã cài app</Acc></>]]} />
        <Ng at={t5} x={100} size={390} shirt={ROSE} look="bun" mood="happy" />
        {Array.from({ length: 10 }, (_, i) => { const h = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, c = [i, i - 4, i - 7, i - 9][h]; return <Pop key={i} at={t5 + i} kieu="moc" style={{ left: 440 + c * 92 + h * 46, top: DAT0 - 92 - h * 88 }}><Qua size={94} /></Pop>; })}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}>{Array.from({ length: 100 }, (_, i) => { const c = i % 17, r = Math.floor(i / 17), k = ti(f, t5 + 4 + c * 0.8 + r, 6), tim = ti(f, caiQ - 16 + c * 1.6 + r, 9); return <g key={i} opacity={k} transform={`translate(${880 + c * 57.5} ${DAT0 - 6 - r * 84}) scale(1.4)`}><path d={NGUOI} fill={XAM} /><path d={NGUOI} fill={C.acc} opacity={tim} /></g>; })}</svg>
        {Array.from({ length: 12 }, (_, i) => { const a = w(b, 5, "quà") + i * 3.4, k = muot(f, a, a + 22, 0, 1), x1 = 880 + ((i * 5) % 17) * 57 - 34, y1 = DAT0 - 90 - ((i * 3) % 6) * 84; return f < a || k >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, a, 4) * muot(f, a + 16, a + 22, 1, 0), transform: `translate(${560 + (x1 - 560) * k}px, ${560 + (y1 - 560) * k - Math.sin(k * Math.PI) * 130}px) rotate(${k * 40}deg)` }}><Qua size={72} /></div>; })}
        <Note top={862}>tình huống minh hoạ · mỗi hình là 10 khách</Note>
      </Phase>
      {/* cài, lấy quà, xoá app ngay tại quầy */}
      <Phase from={n6} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={n6} size={84} base={<>Khách cài, <Acc>lấy quà</Acc>…</>} steps={[[n7, <>Đứng <Acc c={DO}>ngay quầy</Acc> xoá luôn</>], [xoa - 5, <>…rồi <Acc c={DO}>xoá app</Acc></>]]} />
        <Ng at={n6} x={120} y={DAT0 - 560} size={440} shirt={ROSE} look="bun" mood="happy" moc={[[xoa + 14, "blank"], [n7 + 26, "worried"]]} />
        <Pop at={n6} kieu="moc" style={{ left: 100, top: DAT0 - 190, width: 560, height: 190, zIndex: 2 }}><svg width={560} height={190} style={{ display: "block", overflow: "visible" }}><rect x={14} y={20} width={532} height={170} fill={C.acc} /><rect x={446} y={20} width={100} height={170} fill="#1C1008" opacity={0.14} /><rect width={560} height={34} rx={12} fill="#B9793F" /><rect y={22} width={560} height={12} rx={6} fill="#1C1008" opacity={0.18} /><text x={270} y={134} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: ".02em" }} fill="#fff">QUẦY</text></svg></Pop>
        <Ng at={n6 + 3} x={690} size={450} shirt={SKY} look="long" mood="happy" />
        <Di a={lay - 6} b={lay + 14} x0={500} y0={DAT0 - 190 - 128} x1={820} y1={DAT0 - 150} cong={130} z={4}><Pop at={n6 + 2} kieu="moc" style={{ left: 0, top: 0 }}><Qua size={150} /></Pop></Di>
        <Pop at={n6 + 6} kieu="moc" style={{ left: 1200, top: DAT0 - 570 }}><DienThoai size={570} off /></Pop>
        <Khi tu={w(b, 6, "cài")} style={{ zIndex: 5 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${1284 + 350 * muot(f, xoa, xoa + 20, 0, 1)}px, ${410 + 170 * muot(f, xoa, xoa + 20, 0, 1) - 190 * Math.sin(muot(f, xoa, xoa + 20, 0, 1) * Math.PI)}px) rotate(${(f < xoa ? Math.sin(f * 1.1) * 4 * ti(f, xoa - 16) : muot(f, xoa, xoa + 20, 0, 50))}deg) scale(${1 - 0.42 * muot(f, xoa, xoa + 20, 0, 1)})`, opacity: muot(f, xoa + 15, xoa + 21, 1, 0) }}><OApp size={150} /></div></Khi>
        <Pop at={n6 + 9} kieu="moc" style={{ left: 1570, top: DAT0 - 288 }}><ThungRac size={250} mo={muot(f, xoa - 6, xoa + 8, 0, 1) - muot(f, xoa + 22, xoa + 32, 0, 1)} /></Pop>
        <Bong at={n7 + 16} x={560} y={262} size={48} duoi="phai">Xong. Em về nha!</Bong>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Tháng sau…</>} steps={[[van - 12, <>…vẫn mua <Acc c={DO}>hai ly</Acc></>]]} />
        <Ng at={t6} x={110} size={390} shirt={ROSE} look="bun" mood="happy" moc={[[van, "worried"]]} />
        {[0, 1, 2].map((i) => <React.Fragment key={i}><Ng at={t6 + 2 + i * 3} x={590 + i * 420} size={250} shirt={[SLATE, AMBER, EMERALD][i]} look={LO5[(i + 2) % 5]} mood="neutral" /><Pop at={t6 + 5 + i * 3} kieu="moc" style={{ left: 762 + i * 420, top: DAT0 - 140, zIndex: 3 }}><DienThoai size={136} /></Pop><Thap x={900 + i * 420} n={6} u={80} at={t6 + 6 + i * 3} nhip={1.5} mo={0.2} tu={2} /><Thap x={900 + i * 420} n={2} u={80} at={van - 6 + i * 4} /><Chu at={van + 6 + i * 4} x={900 + i * 420} y={256} w={300} size={76} c={DO}>2{"\u2009 "}ly</Chu></React.Fragment>)}
        <Note top={862}>số minh hoạ · ly mờ là phần quán mong</Note>
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Ủa?</>} steps={[[t9 - 2, <>Vậy <Acc c={DO}>sai ở đâu?</Acc></>], [t8, <>Con số <Acc c={XANH}>đâu có sai</Acc></>]]} />
        <Ng at={t7 - 2} x={110} size={480} shirt={ROSE} look="bun" mood="worried" />
        {([[760, 6, false], [1130, 2, true]] as [number, number, boolean][]).map(([x, n, off], i) => <React.Fragment key={i}><Pop at={t7 + 2 + i * 3} kieu="moc" style={{ left: x, top: DAT0 - 230 }}><DienThoai size={230} off={off} /></Pop><Thap x={x + 200} n={n} u={82} at={t7 + 3 + i * 3} nhip={2} /><Chu at={t7 + 10} x={x + 200} y={DAT0 - n * 82 - 88} w={260} size={72}>{n}{"\u2009 "}ly</Chu></React.Fragment>)}
        <Dau at={t8 + 8} x={1036} y={392} size={70} c={C.ok} goc={-8}>SỐ ĐÚNG</Dau>
        <Pop at={t9 - 2} kieu="xoay" style={{ left: 1450, top: 345, zIndex: 5 }}><div style={{ position: "relative", transform: `translate(${Math.sin(f / 9) * 14}px, ${Math.cos(f / 9) * 10}px)` }}><Lup size={430} /><div style={{ position: "absolute", left: 0, top: 36, width: 352, textAlign: "center", ...TO(230, C.bad) }}>?</div></div></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Sân khấu rối · hai xe song song và công tắc đèn · mũi tên tự vẽ thêm ---------- */
const DUONG = [[60, 330], [190, 270], [320, 292], [450, 190], [580, 214], [710, 110], [840, 66]], diem = (dy: number) => DUONG.map(([x, y]) => `${x} ${y + dy}`).join(" L");
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), keo = w(b, 3, "giật"), bam = w(b, 5, "làm") + 4;
  const a = (1 - Math.cos(Math.max(0, f - 6) / 13)) / 2, dt = -Math.sin(Math.max(0, f - 6) / 13) * 10 * muot(f, t2, t2 + 20, 0, 1), sang = ti(f, bam, 8), xe = Math.sin(f / 16) * 70;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={80} base={<>Hai con rối <Acc>cùng giơ tay</Acc></>} steps={[[keo - 3, <>Có một bàn tay <Acc c={DO}>giật dây cả hai</Acc></>], [t2, <>Kéo màn lên…</>], [t1, <>Con này <Acc>ra lệnh</Acc> cho con kia?</>]]} />
        <Len at={0} style={{ left: 380, top: 226 }}><SanKhau mo={muot(f, t2, t2 + 24, 0, 1)} a={a} dt={dt} /></Len>
        <Khi den={t2 + 2}><Bong at={w(b, 1, "ra") - 4} x={806} y={444} size={46}>Giơ tay lên!</Bong></Khi>
        <Ng at={4} x={92} size={250} shirt={EMERALD} look="curly" mood="neutral" moc={[[t1 + 10, "happy"], [t3 + 6, "blank"]]} /><Ng at={8} x={1578} size={250} shirt={AMBER} look="bob" mood="neutral" moc={[[t1 + 20, "happy"], [t3 + 10, "blank"]]} />
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Đi cùng nhau: <Acc>tương quan</Acc></>} steps={[[t5, <>Cái này làm ra cái kia: <Acc c={NAU}>nhân quả</Acc></>]]} />
        <Len at={t4} style={{ left: 100, top: 250, width: 860, height: 586, borderRadius: 34, overflow: "hidden", background: "#BFE3F5" }}><div style={{ position: "absolute", left: 0, top: 0, width: 860, height: 180, background: "#86C06C" }} /><div style={{ position: "absolute", left: 0, top: 130, width: 860, height: 456, background: "#57504A" }} />{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: ((i * 180 - (f - t4) * 9) % 1080 + 1080) % 1080 - 180, top: 346, width: 110, height: 14, borderRadius: 7, background: "#fff", opacity: 0.85 }} />)}<div style={{ position: "absolute", left: 0, top: 130, width: 860, height: 12, background: "#fff", opacity: 0.6 }} />{[C.acc, SKY].map((c, i) => <div key={i} style={{ position: "absolute", left: 170, top: 152 + i * 212, transform: `translateX(${xe}px)` }}><Car w={470} color={c} lan={(f - t4) * 9 + xe} /></div>)}</Len>
        <Chu at={w(b, 4, "tương") - 4} x={530} y={262} w={800} size={84} c={"#fff"}>tương quan</Chu>
        {/* công tắc bật bóng đèn */}
        <Pop at={t4 + 6} kieu="moc" style={{ left: 1050, top: 420 }}><svg width={250} height={416} viewBox="0 0 250 416" style={{ display: "block", overflow: "visible" }}><path d="M125 330 V404 H610 V272" fill="none" stroke="#57504A" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" /><path d="M125 330 V404 H610 V272" fill="none" stroke={AMBER} strokeWidth={14} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, bam - 2, bam + 6, 0, 1)} opacity={f >= bam - 2 ? 1 : 0} /><rect width={250} height={340} rx={36} fill="#E7E5E4" /><rect y={300} width={250} height={40} rx={20} fill="#1C1008" opacity={0.12} /><rect x={62} y={50} width={126} height={236} rx={24} fill="#A8A29E" /><rect x={72} y={60 + 104 * (1 - sang)} width={106} height={112} rx={18} fill={pha(f, bam, "#F5F5F4", "#10B981")} /><rect x={84} y={72 + 104 * (1 - sang)} width={82} height={12} rx={6} fill="#fff" opacity={0.6} /></svg></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t5), transform: `translate(${1160 + 90 * (1 - muot(f, bam - 16, bam, 0, 1))}px, ${560 - 74 * sang + 90 * (1 - muot(f, bam - 16, bam, 0, 1))}px)` }}><Icon name="hand" size={210} style={{ transform: "rotate(-18deg)", display: "block" }} /></div>
        <Pop at={t4 + 10} kieu="moc" style={{ left: 1480, top: 352 }}><div style={{ position: "relative" }}><svg width={360} height={360} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><circle cx={180} cy={150} r={230} fill="#FDE68A" opacity={0.4 * sang} /></svg><Den size={360} on={sang} /></div></Pop>
        <Chu at={w(b, 5, "nhân") - 4} x={1400} y={236} w={760} size={84} c={NAU}>nhân quả</Chu>
      </Phase>
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Biểu đồ chỉ thấy <Acc>đi cùng nhau</Acc></>} steps={[[t7, <>Mũi tên là <Acc c={DO}>đầu mình tự thêm</Acc></>]]} />
        <Len at={t6} style={{ left: 760, top: 236 }}><svg width={1040} height={600} viewBox="0 0 1040 600" style={{ display: "block", overflow: "visible" }}><path d="M470 520 H570 L594 588 H446Z" fill="#94A3B8" /><rect x={380} y={576} width={280} height={24} rx={12} fill="#64748B" /><rect width={1040} height={526} rx={36} fill="#1E293B" /><rect x={24} y={24} width={992} height={478} rx={18} fill="#F8FAFC" /><path d="M70 60 V452 H970" fill="none" stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /><g transform="translate(60 10)">{[[0, C.acc], [96, SKY]].map(([dy, c], i) => <path key={i} d={`M${diem(dy as number)}`} fill="none" stroke={c as string} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, t6 + 2 + i * 3, t6 + 34 + i * 3, 1, 0)} />)}</g></svg></Len>
        <Ng at={t6 + 2} x={110} size={430} shirt={EMERALD} look="curly" mood="neutral" moc={[[t7 + 8, "happy"]]} />
        <Pop at={t7 + 2} kieu="xoay" style={{ left: 222, top: 244 }}><div style={{ transform: `rotate(${Math.sin(f / 8) * 5}deg)` }}><Icon name="brain" size={210} /></div></Pop>
        {/* bút tự vẽ thêm mũi tên từ đường này sang đường kia */}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, overflow: "visible" }}>{(() => { const A = w(b, 7, "đầu"), k = muot(f, A, A + 22, 0, 1), P = (u: number) => [1140 + 340 * u, 420 + 130 * u - Math.sin(u * Math.PI) * 150], pts = Array.from({ length: 21 }, (_, i) => P((i / 20) * k)), [ex, ey] = P(k); return f < A - 6 ? null : <g opacity={ti(f, A - 6)}><path d={"M" + pts.map((p) => p.join(" ")).join(" L")} fill="none" stroke={C.bad} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /><path d="M-52 -34 L6 6 L10 -66" transform={`translate(${ex} ${ey})`} fill="none" stroke={C.bad} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" opacity={ti(f, A + 18)} /><g transform={`translate(${ex + 6} ${ey - 4}) rotate(38)`} opacity={muot(f, A + 26, A + 36, 1, 0)}><path d="M-15 -34 L0 0 L15 -34Z" fill="#7F1D1D" /><rect x={-20} y={-190} width={40} height={158} rx={6} fill="#EF4444" /><rect x={6} y={-190} width={14} height={158} fill="#1C1008" opacity={0.16} /></g></g>; })()}</svg>
        <Note top={862}>hình minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Ngã ba đường · máy đánh bạc 24 cặp số · tàu đổi đầu · mặt trời giật dây ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), r3 = s(b, 3), r4 = s(b, 4), t3 = s(b, 5), t4 = s(b, 6), t5 = s(b, 7), t6 = s(b, 8), t8 = s(b, 10), t9 = s(b, 11), hit = w(b, 2, "thể") + 4, kem = w(b, 9, "kem"), duoi = w(b, 9, "đuối"), doi = muot(f, t5, t5 + 26, 0, 1);
  const troi = nay(f, t9 - 4, 14), rung = Math.sin((f - t9) / 9) * 12 * ti(f, t9 + 14, 14), kx = 420, px = 1330;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Thử nghĩ <Acc>ba đường khác</Acc> đã</>} />
        <Ng at={0} x={150} size={500} shirt={EMERALD} look="curly" mood="neutral" />
        <Pop at={2} kieu="moc" style={{ left: 1500, top: DAT0 - 460 }}><Cay h={460} gio={Math.sin(f / 20)} /></Pop><Pop at={6} kieu="moc" style={{ left: 680, top: DAT0 - 130 }}><Cay h={130} loai={2} /></Pop>
        <Pop at={4} kieu="moc" style={{ left: 1100, top: 232, width: 34, height: DAT0 - 232, borderRadius: 8, background: "linear-gradient(90deg,#D9A066,#A8703A)" }}><span /></Pop>
        {[[ROSE, 0], [SKY, 1], [AMBER, 0]].map(([c, tr], i) => <Pop key={i} at={w(b, 0, "ba") + i * 8} kieu="xoay" style={{ left: tr ? 800 : 1030, top: 262 + i * 142 }}><svg width={420} height={122} viewBox="0 0 420 122" style={{ display: "block", overflow: "visible" }}><path d={tr ? "M62 4 H414 V118 H62 L4 61Z" : "M6 4 H358 L416 61 L358 118 H6Z"} fill={c as string} /><path d={tr ? "M22 80 H414 V118 H62Z" : "M6 80 H397 L358 118 H6Z"} fill="#1C1008" opacity={0.13} /><text x={210} y={94} textAnchor="middle" style={{ font: `800 92px ${DISPLAY}` }} fill="#fff">{i + 1}</text></svg></Pop>)}
      </Phase>
      <Phase from={t1} to={r3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Đường một: <Acc>hên</Acc></>} steps={[[hit, <>Dò nhiều, <Acc c={DO}>thể nào cũng trúng</Acc></>], [t2, <>Dò <Acc>thật nhiều cặp số</Acc></>]]} />
        <Len at={t1} style={{ left: 100, top: 230 }}><MayQuay p={muot(f, t2, hit, 0, 1)} can={muot(f, t2 - 10, t2 + 2, 0, 1) - muot(f, t2 + 8, t2 + 26, 0, 1)} trung={ti(f, hit)} /></Len>
        {DAY.map((d, i) => { const at = t2 + 4 + i * ((hit - t2 - 8) / 23), [l1, l2] = veCap(d, 176, 86), hot = i === 23; return <Pop key={d} at={at} kieu="moc" style={{ left: 1040 + (i % 4) * 196, top: 240 + Math.floor(i / 4) * 100 }}><div style={{ opacity: hot ? 1 : 1 - 0.62 * ti(f, hit + 2, 12) }}><svg width={182} height={90} viewBox="0 0 182 90" style={{ display: "block", overflow: "visible" }}><rect width={182} height={90} rx={14} fill="#E9E3F7" /><rect width={182} height={90} rx={14} fill={C.bad} opacity={hot ? 0.16 * ti(f, hit) : 0} /><rect x={0} y={0} width={182} height={90} rx={14} fill="none" stroke={C.bad} strokeWidth={9} opacity={hot ? ti(f, hit) : 0} /><path d={l1} fill="none" stroke={C.acc} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" /><path d={l2} fill="none" stroke={SKY} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" /></svg></div></Pop>; })}
        <Khi tu={hit + 2}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Roi key={i} at={hit + 2 + i * 3} x={278 + i * 58} y={700 - (i % 2) * 18} cao={70} d={8}><Xu size={76} /></Roi>)}</Khi>
        <Note top={862}>24 cặp số bốc ngẫu nhiên · khoanh đỏ cặp khớp nhau nhất</Note>
      </Phase>
      {/* hên kiểu rửa xe là trời mưa */}
      <Phase from={r3} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={r3} size={84} base={<>Tôi rửa xe là <Acc>trời mưa</Acc></>} steps={[[r4, <>Đâu phải tôi <Acc c={DO}>điều khiển thời tiết</Acc></>]]} />
        <RuaXe at={r3} mua={w(b, 3, "trời")} to={w(b, 4, "điều")} />
        <Ng at={r3} x={210} size={520} shirt={EMERALD} look="curly" mood="happy" moc={[[w(b, 3, "mưa") + 4, "blank"], [w(b, 4, "điều") + 14, "worried"]]} raise={nhac(f, r4)} z={2} />
        <Bong at={r4 + 6} x={560} y={262} size={52}>Tạnh!</Bong>
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Dau0 at={t3} size={84} base={<>Đường hai: <Acc>ngược chiều</Acc></>} steps={[[t5, <><Acc c={XANH}>Ghiền rồi</Acc> mới chịu cài app</>], [t4, <>Cài app rồi mới ghiền?</>]]} />
        <div style={{ position: "absolute", left: 100, top: DAT0 - 16, width: 1720, height: 24, overflow: "hidden" }}><div style={{ height: 9, background: "#94A3B8", borderRadius: 4 }} />{Array.from({ length: 22 }, (_, i) => <div key={i} style={{ position: "absolute", left: (((i * 90 - (f - t3) * 5) % 1980) + 1980) % 1980 - 90, top: 9, width: 46, height: 15, borderRadius: 3, background: "#8A5A34" }} />)}</div>
        <div style={{ position: "absolute", left: 100, top: 500, width: 1720, height: 330, overflow: "hidden" }}>{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 90, opacity: 0.55 * ti(f, t3), transform: `translateX(${(((i * 700 - (f - t3) * 2) % 2100) + 2100) % 2100 - 260}px)` }}><Cay h={230} loai={i % 2} /></div>)}</div>
        <Pop at={t3} kieu="moc" style={{ left: 370, top: DAT0 - 16 - 330 + Math.abs(Math.sin(f / 5)) * 3 }}><Tau lan={(f - t3) * 5} /></Pop>
        {/* hai món hàng đổi chỗ: ghiền lên đầu máy, app xuống toa sau */}
        <Pop at={t3 + 2} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: 644, zIndex: 3 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${1010 - 520 * doi}px, ${648 - 270 - Math.sin(doi * Math.PI) * 60}px)` }}><DienThoai size={270} /></div></Pop>
        <Pop at={t3 + 5} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: 644, zIndex: 2 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${430 + 540 * doi}px, ${648 - 290 + Math.sin(doi * Math.PI) * 20}px)` }}><Person size={290} shirt={AMBER} look="curly" mood="happy" /><div style={{ position: "absolute", left: 226, top: 130 }}><Ly size={160} /></div><div style={{ position: "absolute", left: -52, top: 130 }}><Ly size={160} c="#C58BB8" /></div></div></Pop>
        <Chu at={t3 + 6} x={600} y={262} w={520} size={64} c={NAU}><span style={{ opacity: 1 - ti(f, t5, 7) }}>ghiền</span></Chu><Chu at={t3 + 6} x={1090} y={262} w={420} size={64} c={C.acc}><span style={{ opacity: 1 - ti(f, t5, 7) }}>cài app</span></Chu>
        <Chu at={t5 + 24} x={1120} y={262} w={420} size={64} c={NAU}>ghiền</Chu><Chu at={t5 + 24} x={570} y={262} w={520} size={64} c={C.acc}>cài app</Chu>
        <Khi den={t5 + 2}><Dau at={t4 + 8} x={1300} y={300} size={92} goc={-10}>ĐÂU PHẢI</Dau></Khi>
      </Phase>
      <Phase from={t6}>
        <Dau0 at={t6} size={84} base={<>Đường ba: <Acc>có kẻ thứ ba</Acc></>} steps={[[t9, <>Trời nóng <Acc c={NAU}>giật dây cả hai</Acc></>], [t8, <>Kem đâu có <Acc c={DO}>dìm ai</Acc></>], [duoi - 6, <>…người đuối nước <Acc c={DO}>cũng tăng</Acc></>], [s(b, 9), <>Hè tới, <Acc>kem bán chạy</Acc></>]]} />
        <Len at={t6} style={{ left: 100, top: 226, width: 1720, height: 616, borderRadius: 38, overflow: "hidden", background: "linear-gradient(#7DD3FC,#E0F2FE 70%)" }}>
          <svg width={1720} height={616} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M760 420 ${Array.from({ length: 25 }, (_, i) => `L${760 + i * 41} ${420 + Math.sin(i / 1.5 + f / 12) * 8}`).join(" ")} V616 H700Z`} fill="#0EA5E9" /><path d={`M800 500 ${Array.from({ length: 24 }, (_, i) => `L${800 + i * 41} ${500 + Math.sin(i / 1.3 + f / 10) * 9}`).join(" ")} V616 H760Z`} fill="#0369A1" opacity={0.55} /><path d="M0 440 Q360 400 700 436 Q860 470 900 616 H0Z" fill="#FCD9A0" /><path d="M700 436 Q860 470 900 616 H860 Q820 480 660 432Z" fill="#fff" opacity={0.7} /><path d="M0 560 Q400 520 850 590 V616 H0Z" fill="#1C1008" opacity={0.07} /></svg>
        </Len>
        {/* que kem cắm trên cát, phao trên biển */}
        {[[0, 1.02, -9], [170, 1.22, 0], [345, 1.02, 9]].map(([x, k, g], i) => <Pop key={i} at={kem + i * 7} kieu="moc" style={{ left: kx - 250 + x, top: 756 - 250 * k, width: 170 * k, height: 250 * k, transform: `translateY(${i === 1 ? rung : 0}px)`, zIndex: i === 1 ? 2 : 1 }}><div style={{ transform: `rotate(${g}deg) scale(${k})`, transformOrigin: "0 0" }}><Kem /></div></Pop>)}
        <Ng at={t6 + 3} x={690} y={760 - 290} size={270} shirt={ROSE} look="long" mood="happy" moc={[[duoi, "worried"]]} />
        {[[px, 1.5, 0], [px + 250, 1.05, 8], [px - 190, 1, 4]].map(([x, z, d], i) => <Pop key={i} at={duoi - 4 + i * 7} kieu="xoay" style={{ left: x - 75 * z, top: 640 - 75 * z + (i ? 60 : 0), transform: `translateY(${(i ? 0 : rung) + Math.sin(f / 10 + d) * 7}px)` }}><svg width={150 * z} height={150 * z} viewBox="0 0 150 150" style={{ display: "block", overflow: "visible" }}><ellipse cx={75} cy={132} rx={80} ry={16} fill="#075985" opacity={0.45} /><circle cx={75} cy={75} r={50} fill="none" stroke="#F8FAFC" strokeWidth={34} /><circle cx={75} cy={75} r={50} fill="none" stroke="#EF4444" strokeWidth={34} strokeDasharray="39.27 39.27" /><path d="M75 142 A67 67 0 0 0 142 75 H126 A51 51 0 0 1 75 126Z" fill="#1C1008" opacity={0.13} /><path d="M20 58 A60 60 0 0 1 56 20" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.75} /></svg></Pop>)}
        <Chu at={kem + 6} x={410} y={772} w={520} size={52} c="#9D174D">kem bán chạy</Chu><Chu at={duoi + 4} x={1360} y={772} w={560} size={52} c="#fff">đuối nước tăng</Chu>
        <Khi tu={t8} den={t9 + 4}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}><path d="M560 400 Q860 262 1180 430" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, t8, t8 + 14, 1, 0)} /><path d="M1124 366 L1188 436 L1096 444" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" opacity={ti(f, t8 + 12)} /></svg><Dau at={w(b, 10, "có")} x={740} y={276} size={84} goc={-7}>KHÔNG</Dau></Khi>
        {f >= t9 - 4 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t9 - 4, 6) }}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, clipPath: "inset(226px 100px 0 100px)" }}><g transform={`translate(0 ${-troi * 330 + rung})`}><path d={`M500 404 L446 470 M1340 404 L${px} ${560}`} stroke="#57504A" strokeWidth={6} opacity={ti(f, t9 + 8)} /><rect x={470} y={392} width={900} height={28} rx={14} fill="#A8703C" /><rect x={470} y={408} width={900} height={12} rx={6} fill="#1C1008" opacity={0.18} /></g></svg><div style={{ position: "absolute", left: 100, top: 226, width: 1720, height: 616, overflow: "hidden", borderRadius: 38 }}><div style={{ position: "absolute", left: 714, top: 4 - troi * 330 + rung }}><div style={{ transform: "scale(.82)", transformOrigin: "50% 0" }}><Troi /></div></div></div></div>}
        <Note top={862}>hình minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Chọc thử con rối · đồng xu chia 200 khách · hai tháp ly bằng nhau ---------- */
const G2 = [1,12];
const R3 = rng(3), cua = Array.from({ length: 200 }, (_, i) => [R3(), i % 2]).sort((x, y) => x[0] - y[0]).map((v) => v[1]);
const CHO = (() => { const n = [0, 0]; return cua.map((g) => n[g]++); })(), laGhien = (i: number) => i % 20 === G2[0] || i % 20 === G2[1];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13), coi = w(b, 1, "coi"), choc = w(b, 1, "vô") - 2, sp = w(b, 3, "chia"), k = muot(f, sp - 6, sp + 32, 0, 1);
  const lac = f < choc ? 0 : Math.sin((f - choc) / 6.5) * 13 * Math.exp(-(f - choc) / 60) * Math.min(1, (f - choc) / 6), vao = muot(f, t1 + 4, choc, 0, 1) - muot(f, choc + 8, choc + 24, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Làm sao <Acc>biết chắc?</Acc></>} steps={[[coi, <>…cái kia <Acc c={DO}>có nhúc nhích không?</Acc></>], [t1, <><Acc>Đụng thử</Acc> một cái</>]]} />
        <Len at={0} style={{ left: 660, top: 222 }}><svg width={1160} height={614} viewBox="0 0 1160 614" style={{ display: "block", overflow: "visible" }}><path d="M30 20 V614 M1130 20 V614" stroke="#A9713B" strokeWidth={32} /><rect width={1160} height={44} rx={14} fill="#C98B4E" /><rect y={28} width={1160} height={16} rx={8} fill="#1C1008" opacity={0.18} /></svg></Len>
        {[0, 1].map((i) => <Pop key={i} at={2 + i * 4} kieu="moc" style={{ left: 800 + i * 520, top: 262, width: 270, height: 570 }}><div style={{ transform: `rotate(${i ? 0 : -lac}deg)`, transformOrigin: "135px 0" }}><div style={{ transform: "scale(.94)", transformOrigin: "0 0" }}><RoiGo c={i ? SKY : C.acc} a={0.12} /></div></div></Pop>)}
        <Ng at={0} x={150} size={470} shirt={EMERALD} look="curly" mood="neutral" moc={[[choc, "happy"], [coi + 10, "neutral"]]} chi={vao} z={3} />
        <Pop at={coi} kieu="xoay" style={{ left: 1340, top: 400, zIndex: 4 }}><div style={{ transform: `translate(${Math.sin(f / 12) * 10}px, ${Math.cos(f / 12) * 8}px)` }}><Lup size={400} /></div></Pop>
      </Phase>
      <Phase from={t2} to={t9 - 2}>
        <Dau0 at={t2} size={80} base={<>200 khách <Acc>chưa có app</Acc></>} steps={[[t8, <>Trời nóng <Acc c={NAU}>cũng nóng đều</Acc></>], [t7, <>Người ghiền <Acc c={NAU}>chia đều</Acc></>], [t6, <>Hai bên <Acc>giống nhau từ đầu</Acc></>], [t3, <>Tung đồng xu, <Acc>chia hai bên</Acc></>]]} />
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 100 + i * 1040, top: 300, width: 680, height: 546, borderRadius: 34, opacity: ti(f, sp + 8, 20), background: pha(f, i ? t5 : t4, "#F1EFEC", i ? "#E2E8F0" : "#E9DDFB") }} />)}
        {[0, 1].map((i) => <Pop key={i} at={i ? t5 : t4} kieu="treo" style={{ left: 200 + i * 1040, top: 224, width: 480, height: 86, borderRadius: 22, background: i ? SLATE : C.acc, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(52, "#fff"), lineHeight: "78px", zIndex: 3 }}>{i ? "để yên" : "mời cài app"}</Pop>)}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 2 }}>{cua.map((g, i) => { const j = CHO[i], x0 = 420 + (i % 20) * 57, y0 = 374 + Math.floor(i / 20) * 51, x1 = 164 + g * 1040 + (j % 10) * 61, y1 = 374 + Math.floor(j / 10) * 51, h = ti(f, t2 + 2 + (i % 20) * 0.6 + Math.floor(i / 20) * 1.4, 6), gh = laGhien(i) ? ti(f, t7) : 0, m = ti(f, (g ? t5 : t4) + (j % 10)), nhay = gh * Math.abs(Math.sin((f - t7) / 5)) * 9 * muot(f, t7 + 26, t7 + 40, 1, 0); return <g key={i} opacity={h} transform={`translate(${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k - nhay})`}><path d={NGUOI} fill={XAM} /><path d={NGUOI} fill={g ? SLATE : C.acc} opacity={m} /><path d={NGUOI} fill={AMBER} opacity={gh} /></g>; })}</svg>
        {/* giữa sân: đồng xu, rồi dấu bằng, rồi mặt trời */}
        <Khi tu={t3} den={t6 + 2}><div style={{ position: "absolute", left: 860, top: 470 - 150 * Math.sin(muot(f, t3, sp + 26, 0, 1) * Math.PI), zIndex: 4, filter: "none" }}><Xu size={200} flip={muot(f, t3, sp + 26, 2, 0)} /></div></Khi>
        <Khi tu={t6} den={t8 + 2}><Pop at={t6} kieu="moc" style={{ left: 870, top: 480 }}><svg width={180} height={150}><rect width={180} height={50} rx={18} fill={C.acc} /><rect y={92} width={180} height={50} rx={18} fill={C.acc} /></svg></Pop></Khi>
        <Pop at={t8} kieu="xoay" style={{ left: 830, top: 420, zIndex: 4 }}><Troi /></Pop>
        <Khi tu={t8 + 4} d={14} style={{ zIndex: 1 }}><div style={{ position: "absolute", left: 100, top: 300, width: 680, height: 546, borderRadius: 34, background: "#FDBA74", opacity: 0.45 }} /><div style={{ position: "absolute", left: 1140, top: 300, width: 680, height: 546, borderRadius: 34, background: "#FDBA74", opacity: 0.45 }} /></Khi>
        <Note top={862}>số minh hoạ · mỗi hình là một khách, vàng là người ghiền trà sữa</Note>
      </Phase>
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={78} base={<>Đợi <Acc>một tháng</Acc></>} steps={[[t13, <>Biết sớm, đỡ <Acc c={XANH}>1.000 phần quà</Acc></>], [t12, <>App <Acc c={DO}>gần như không làm ai mua thêm</Acc></>], [t11, <>Hai bên <Acc>gần bằng nhau</Acc></>]]} />
        {([[300, "mời cài", C.acc, 2.1, "2,1\u2009 ly", t10], [730, "để yên", SLATE, 2, "2\u2009 ly", t11]] as [number, string, string, number, string, number][]).map(([x, t, c, n, l, at], i) => <React.Fragment key={i}><De at={t9 + 2 + i * 4} x={x} w={330} c={c}>{t}</De><Thap x={x} day={DAT0 - 66} n={n} u={214} at={at - 4} nhip={8} /><Chu at={at + 14} x={x} y={DAT0 - 66 - n * 214 - 108} w={400} size={84}>{l}</Chu></React.Fragment>)}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M150 ${DAT0 - 66 - 428} H${150 + 740 * ti(f, t12, 18)}`} stroke={C.bad} strokeWidth={9} strokeDasharray="26 16" opacity={ti(f, t12, 5)} /></svg>
        <Khi den={t13}><Pop at={t9} kieu="treo" style={{ left: 1010, top: DAT0 - 480, width: 400, height: 480 }}><div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#fff", boxShadow: "0 18px 40px -18px rgba(0,0,0,.4)" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 116, borderRadius: "30px 30px 0 0", background: "#EF4444", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.14)", textAlign: "center", ...TO(64, "#fff"), lineHeight: "104px" }}>ngày</div><div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", ...TO(270), lineHeight: "330px", fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, t9 + 4, t10 - 2, 1, 30))}</div></Pop></Khi>
        <Khi tu={t13}>{Array.from({ length: 10 }, (_, i) => { const h = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, c = [i, i - 4, i - 7, i - 9][h]; return <Pop key={i} at={t13 + i * 2} kieu="moc" style={{ left: 960 + c * 122 + h * 61, top: DAT0 - 122 - h * 117 }}><Qua size={124} /></Pop>; })}</Khi>
        <Ng at={t9 + 4} x={1444} size={376} shirt={ROSE} look="bun" mood="neutral" moc={[[t12 + 6, "worried"], [t13 + 8, "happy"]]} />
        <Note top={862}>ly mỗi tháng · số minh hoạ, chiều cao tháp đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Tách hai chuồng · tháp ly ngang nhau · trong hai chiếc điện thoại · bục và khiên · đèn soi khách ruột ---------- */
const DAN = [1, 0, 0, 1, 1, 0, 1, 0];
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), voi = w(b, 6, "với"), ruot = w(b, 8, "đa"), k = muot(f, t1 + 2, t1 + 34, 0, 1), U = 60, bien = muot(f, t7 + 2, t7 + 22, 0, 1);
  const den = -2 + muot(f, t11 + 4, t12 - 4, 0, 1) * 12 - muot(f, t12, t12 + 26, 0, 1) * 26, dem = [0, 0], soi = ti(f, t12 + 16, 14);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Không chia bằng đồng xu <Acc c={DO}>được thì sao?</Acc></>} steps={[[t1, <>So trong <Acc>cùng một nhóm</Acc></>]]} />
        {[0, 1].map((i) => <Pop key={i} at={t1 + 14 + i * 4} kieu="moc" style={{ left: 110 + i * 870, top: DAT0 - 130, zIndex: 3 }}><svg width={830} height={130} viewBox="0 0 830 130" style={{ display: "block" }}>{Array.from({ length: 11 }, (_, j) => <path key={j} d={`M${10 + j * 77} 130 V24 L${30 + j * 77} 4 L${50 + j * 77} 24 V130Z`} fill={i ? "#94A3B8" : "#FBBF24"} />)}<rect y={40} width={830} height={20} rx={6} fill={i ? "#64748B" : "#D97706"} /><rect y={92} width={830} height={20} rx={6} fill={i ? "#64748B" : "#D97706"} /></svg></Pop>)}
        {DAN.map((g, i) => { const j = dem[g]++, x0 = 130 + i * 208, x1 = 130 + g * 870 + j * 192; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: g ? 1 : 2, transform: `translate(${x0 + (x1 - x0) * k}px, ${-Math.abs(Math.sin((f + i * 4) / 4)) * 16 * Math.sin(k * Math.PI)}px)` }}><Ng at={i * 2} x={0} size={230} y={DAT0 - 230 - 40 * k} shirt={g ? SLATE : AMBER} look={LO5[(i * 3) % 5]} mood="neutral" moc={[[t1 + 30, "happy"]]} /></div>; })}
        <Khi den={t1 + 3}><Pop at={2} kieu="treo" style={{ left: 840, top: 270 }}><Xu size={240} /></Pop><Dau at={w(b, 0, "được") - 2} x={730} y={330} size={84} goc={-8}>KHÔNG ĐƯỢC</Dau></Khi>
        <Chu at={t1 + 20} x={525} y={300} w={800} size={88} c={NAU}>khách ruột</Chu><Chu at={t1 + 26} x={1395} y={300} w={800} size={88} c="#475569">vãng lai</Chu>
      </Phase>
      <Phase from={t2} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={80} base={<>Khách ruột so với <Acc c={NAU}>khách ruột</Acc></>} steps={[[t7, <>Cái gấp ba <Acc c={DO}>biến mất tiêu</Acc></>], [t5, <>Vãng lai so với <Acc>vãng lai</Acc></>]]} />
        {([[250, 6.1, "6,1", 0, AMBER, t2, t3, "curly", 0], [610, 6, "6", 1, AMBER, t2 + 4, t4, "bun", 0], [1310, 2.1, "2,1", 0, SLATE, t2 + 10, t6, "short", 1], [1660, 1.9, "1,9", 1, SLATE, t2 + 14, voi, "bob", 1]] as [number, number, string, number, string, number, number, "curly", number][]).map(([x, n, l, off, c, a0, a1, lk, nh], i) => { const len = muot(f, a1 - 4, a1 + 18, 0, 1), cao = n * U * len; return <React.Fragment key={i}>
          <De at={a0} x={x} w={300} c={off ? "#78716C" : C.acc}>{off ? "không app" : "có app"}</De>
          <div style={{ position: "absolute", left: x - 90, top: DAT0 - 66 - n * U, width: 180, height: n * U, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: n * U - cao, height: n * U, width: 180 }}>{Array.from({ length: Math.ceil(n) }, (_, j) => { const p = Math.min(1, n - j); return [0, 1].map((q) => <div key={`${j}${q}`} style={{ position: "absolute", left: 45 - U * 0.54 + q * 90, top: n * U - (j + 1) * U, clipPath: p < 0.99 ? `inset(${(1 - p) * 100}% 0 0 0)` : undefined }}><LyT size={U} c={nh ? "#D9A066" : "#C58B4B"} /></div>); })}</div></div>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-cao}px)` }}><Ng at={a0 + 2} x={x - 92} y={DAT0 - 66 - 184} size={184} shirt={c} look={lk} mood="neutral" moc={[[a1 + 12, "happy"]]} />{!off && <Pop at={a0 + 5} kieu="moc" style={{ left: x + 34, top: DAT0 - 66 - 92, zIndex: 3 }}><DienThoai size={90} /></Pop>}</div>
          <Chu at={a1 + 8} x={x + (i % 2 ? 1 : -1) * (nh ? 0 : 150)} y={nh ? DAT0 - 66 - n * U - 290 : 470} w={280} size={nh ? 90 : 84}>{l}</Chu>
        </React.Fragment>; })}
        <Pop at={t2 + 8} kieu="xoay" style={{ left: 790, top: 330, width: 360, textAlign: "center", ...TO(220, C.bad), zIndex: 4 }}><div style={{ opacity: 1 - bien, transform: `scale(${1 + bien * 0.5}) rotate(${bien * 16}deg)`, filter: bien > 0 ? `blur(${bien * 16}px)` : undefined }}>×3</div></Pop>
        {bien > 0 && <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4 }}>{Array.from({ length: 9 }, (_, i) => { const g = i * 0.698, r = 40 + 170 * bien; return <circle key={i} cx={970 + Math.cos(g) * r * 1.15} cy={470 + Math.sin(g) * r * 0.8} r={56 * Math.sin(Math.min(1, bien * 1.05) * Math.PI) + 0.1} fill="#D6D3D1" opacity={0.8 * (1 - bien)} />; })}</svg>}
        <Note top={862}>ly mỗi tháng · số minh hoạ, chiều cao tháp đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t8} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={80} base={<>Nhìn vào trong <Acc>người có app</Acc></>} steps={[[ruot, <>Đa số là <Acc c={NAU}>khách ruột sẵn rồi</Acc></>]]} />
        {([["có app", 39, C.acc], ["không app", 1, "#78716C"]] as [string, number, string][]).map(([n, r, c], i) => <React.Fragment key={n}><Len at={t8 + i * 4} style={{ left: 130 + i * 560, top: 232 }}><svg width={500} height={604} viewBox="0 0 500 604" style={{ display: "block", overflow: "visible" }}><rect width={500} height={620} rx={56} fill="#1E1B2E" clipPath="inset(0 0 16px 0)" /><rect x={20} y={20} width={460} height={584} rx={40} fill={i ? "#E7E5E4" : C.accSoft} /><rect x={180} y={32} width={140} height={18} rx={9} fill="#1E1B2E" /><path d="M20 60 a40 40 0 0 1 40 -40 H440 a40 40 0 0 1 40 40 V142 H20Z" fill={c} /><rect x={180} y={32} width={140} height={16} rx={8} fill="#1E1B2E" /><text x={250} y={118} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">{n}</text>{Array.from({ length: 40 }, (_, j) => { const vang = i ? j === 17 : j !== 22; return <g key={j} transform={`translate(${66 + (j % 8) * 52.6} ${226 + Math.floor(j / 8) * 84}) scale(1.3)`} opacity={ti(f, t8 + 6 + (j % 8) + Math.floor(j / 8) * 2, 6)}><path d={NGUOI} fill={XAM} />{vang && <path d={NGUOI} fill={AMBER} opacity={ti(f, ruot + (j % 8) * 1.2 + Math.floor(j / 8) * 2)} />}</g>; })}</svg></Len></React.Fragment>)}
        <Ng at={t8 + 6} x={1290} size={490} shirt={EMERALD} look="curly" mood="neutral" moc={[[ruot + 8, "happy"]]} />
        <Note top={862}>số minh hoạ · vàng là khách ruột: 39 trên 40 bên có app, 1 trên 40 bên không app</Note>
      </Phase>
      <Phase from={t9} to={t11 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={80} base={<>Không chắc bằng <Acc c={NAU}>tung đồng xu</Acc></>} steps={[[t10, <>Nhưng <Acc c={XANH}>đỡ bị lừa</Acc></>]]} />
        {([[130, 400, 330, AMBER, "1"], [540, 400, 200, "#94A3B8", "2"]] as [number, number, number, string, string][]).map(([x, W, H, c, n], i) => <Pop key={n} at={t9 + i * 4} kieu="moc" style={{ left: x, top: DAT0 - H, width: W, height: H, background: c, borderRadius: "22px 22px 0 0", boxShadow: "inset 0 16px 0 rgba(255,255,255,.3), inset -46px 0 0 rgba(28,16,8,.1)", textAlign: "center", ...TO(150, "#fff"), lineHeight: `${H + 12}px` }}>{n}</Pop>)}
        <Pop at={w(b, 9, "tung") - 8} kieu="moc" style={{ left: 225, top: DAT0 - 330 - 208 }}><Xu size={210} flip={muot(f, w(b, 9, "tung") - 8, w(b, 9, "tung") + 24, 1, 0)} /></Pop>
        <Pop at={t9 + 8} kieu="moc" style={{ left: 560, top: DAT0 - 200 - 150 }}><svg width={360} height={150} viewBox="0 0 360 150" style={{ display: "block", overflow: "visible" }}>{[0, 1].map((g) => <g key={g}>{[0, 1, 2].map((i) => <path key={i} d={NGUOI} transform={`translate(${38 + g * 196 + i * 46} 124) scale(1.7)`} fill={g ? SLATE : AMBER} />)}<rect x={g * 190} y={100} width={172} height={50} rx={10} fill={g ? "#475569" : "#D97706"} /></g>)}</svg></Pop>
        <Ng at={t9 + 4} x={1040} size={420} shirt={EMERALD} look="curly" mood="neutral" moc={[[t10 + 10, "happy"]]} />
        <Pop at={t10 - 6} kieu="moc" style={{ left: 1300, top: DAT0 - 350, zIndex: 3 }}><Khien size={260} /></Pop>
        {(() => { const a = t10 + 2, v = a + 12, k1 = Math.min(1, Math.max(0, (f - a) / 12)), r = Math.max(0, f - v); return f < a ? null : <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, a, 5) * muot(f, v + 34, v + 46, 1, 0.0), transform: `translate(${1690 - 170 * k1 + Math.min(r * 9, 110)}px, ${380 + 130 * k1 + (r ? -r * 13 + 0.85 * r * r : 0)}px) rotate(${r * 7}deg)`, clipPath: "none" }}><Icon name="mask" size={220} color="#DC2626" /></div>; })()}
      </Phase>
      <Phase from={t11}>
        <Dau0 at={t11} size={84} base={<>Số <Acc c={NAU}>gấp ba</Acc> vẫn xài được</>} steps={[[t12, <>Nó chỉ <Acc c={NAU}>khách ruột ở đâu</Acc></>]]} />
        <Len at={t11} style={{ left: 100, top: 228, width: 1720, height: 614, borderRadius: 38, overflow: "hidden", background: "linear-gradient(#1E1B4B,#312E81)" }}>
          <svg width={1720} height={614} style={{ position: "absolute", left: 0, top: 0 }}><rect y={548} width={1720} height={66} fill="#17143A" />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 263) % 1720} cy={24 + ((i * 71) % 120)} r={3 + (i % 3)} fill="#fff" opacity={0.35} />)}
            <g transform={`translate(560 400) rotate(${den})`}><path d="M14 -58 L1300 -290 V290 L14 58Z" fill="#FDE68A" opacity={0.3 * ti(f, t11 + 6)} /></g>
            {Array.from({ length: 27 }, (_, i) => { const c = i % 9, r = Math.floor(i / 9), v = c >= 4 && c <= 7 && r < 2; return <g key={i} transform={`translate(${800 + c * 100} ${(r === 0 ? 270 : r === 1 ? 404 : 538)}) scale(2.2)`} opacity={ti(f, t11 + 4 + c)}><path d={NGUOI} fill="#5B57A6" />{v && <path d={NGUOI} fill="#FBBF24" opacity={soi} />}</g>; })}</svg></Len>
        <Ng at={t11 + 2} x={150} y={776 - 370} size={370} shirt={ROSE} look="bun" mood="neutral" moc={[[t12 + 18, "happy"]]} />
        <Pop at={t11 + 5} kieu="xoay" style={{ left: 660, top: 628, width: 1, height: 1, zIndex: 3 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${den}deg)` }}><svg width={300} height={130} viewBox="-240 -65 300 130" style={{ position: "absolute", left: -240, top: -65, overflow: "visible" }}><rect x={-230} y={-38} width={190} height={76} rx={18} fill="#EF4444" /><rect x={-230} y={10} width={190} height={28} rx={14} fill="#1C1008" opacity={0.18} /><path d="M-50 -38 L0 -60 V60 L-50 38Z" fill="#94A3B8" /><rect x={-4} y={-62} width={20} height={124} rx={9} fill="#FDE68A" /><text x={-138} y={22} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}` }} fill="#fff">×3</text></svg></div></Pop>
        <Note top={862}>hình minh hoạ · vàng là khách ruột</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const t2 = s(b, 2), t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 270, textAlign: "center", font: `800 96px/1.25 ${DISPLAY}`, letterSpacing: "-.04em" }}>Không công cụ nào<br /><Acc>chứng minh nhân quả</Acc> giùm bạn</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 570, textAlign: "center" }}><Tag size={48} color={C.ink2} bg="#F5F5F4">Semanio cũng vậy</Tag></Pop></Phase>
      <Phase from={t2} to={t6 - 2}>
        <Pop at={t2} style={{ left: 330, top: 95, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 36, height: 690, boxSizing: "border-box" }}>
          <Pop at={w(b, 3, "so")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>So số ly có app và không app, tách khách ruột, khách vãng lai</UserBubble></Pop>
          <Pop at={w(b, 3, "tách")} style={{ position: "relative", border: `1px solid ${C.line}`, borderRadius: 20, overflow: "hidden", marginTop: 26 }}>{[["nhóm", "có app", "không app"], ["Tất cả", "6,0", "2,0"], ["Khách ruột", "6,1", "6,0"], ["Khách vãng lai", "2,1", "1,9"]].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 74 : 54, alignItems: "center", background: i ? undefined : "#F5F5F4", borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} ${i ? 42 : 32}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: k ? 380 : 428, paddingLeft: 36, boxSizing: "border-box" }}>{v}</span>)}</div>)}</Pop>
          <Pop at={s(b, 4)} style={{ position: "relative", display: "flex", justifyContent: "flex-end", marginTop: 26 }}><UserBubble>/validate-analysis</UserBubble></Pop>
          <Pop at={s(b, 5)} style={{ position: "relative", marginTop: 22, display: "flex", alignItems: "center", gap: 22, background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: 18, padding: "20px 28px", font: `600 36px/1.35 ${FONT}` }}><svg width={54} height={50} viewBox="0 0 54 50" style={{ flexShrink: 0 }}><path d="M27 3 L52 47 H2Z" fill={AMBER} /><path d="M27 18 V32 M27 39 V41" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></svg><span>Số gộp chênh 3 lần, trong từng nhóm gần như không chênh.</span></Pop>
        </div></AppWindow></Pop><Note left={330} top={855}>ly mỗi tháng · màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t6}><Pop at={t6} style={{ left: 810, top: 170 }}><Xu size={300} /></Pop><Pop at={w(b, 6, "việc")} style={{ left: 0, right: 0, top: 520, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.05em" }}>Chia khách là <Acc>việc của bạn</Acc></Pop><Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 680, textAlign: "center" }}><Tag size={48} color={C.ok} bg="#ECFDF5">rẻ thôi</Tag></Pop></Phase>
    </>
  );
};

/* ---------- 05. Hai đường cùng lên, có bàn tay giật dây ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), m2 = s(b, 2), t2 = s(b, 3), khoan = w(b, 0, "khoan"), xuong = nay(f, t1 + 2, 15), g = Math.sin(Math.max(0, f - t1 - 20) / 10) * 12 * ti(f, t1 + 20, 12), ve = (i: number) => muot(f, 6 + i * 4, 62 + i * 4, 1, 0);
  return (
    <>
      <Phase from={0} to={m2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Hai đường <Acc>đi lên cùng nhau</Acc></>} steps={[[t1, <>Ai đang <Acc c={DO}>giật dây?</Acc></>], [khoan, <>…<Acc c={DO}>khoan vỗ tay</Acc></>]]} />
        <Ng at={0} x={110} size={470} shirt={EMERALD} look="curly" mood="happy" moc={[[khoan + 2, "neutral"], [t1 + 14, "blank"]]} />
        <Khi den={khoan + 4}><Pop at={14} kieu="xoay" style={{ left: 470, top: 300, zIndex: 3 }}><div style={{ transform: `rotate(${Math.sin(f / 2.4) * 7}deg)` }}><Icon name="clap" size={200} /></div></Pop></Khi>
        <Pop at={2} kieu="moc" style={{ left: 700, top: 410 }}><svg width={1100} height={426} viewBox="0 0 1100 426" style={{ display: "block", overflow: "visible" }}><path d="M160 400 L130 426 M940 400 L970 426" stroke="#8A5A34" strokeWidth={22} strokeLinecap="round" /><rect width={1100} height={404} rx={30} fill="#8A5A34" /><rect x={20} y={20} width={1060} height={364} rx={16} fill="#F8FAFC" /><path d="M64 50 V340 H1040" fill="none" stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 2 }}>{[["M800 640 L950 590 L1100 604 L1250 520 L1400 536 L1550 468 L1700 446", C.acc], ["M800 726 L950 684 L1100 694 L1250 620 L1400 634 L1550 566 L1700 546", SKY]].map(([d, c], i) => <path key={i} d={d} transform={`translate(0 ${g})`} fill="none" stroke={c} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={ve(i)} opacity={ti(f, 6 + i * 4, 4)} />)}</svg>
        {f >= t1 + 2 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translateY(${-xuong * 480 + g}px)` }}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M1080 390 L1250 520 M1720 390 L1550 566" stroke="#57504A" strokeWidth={6} /><circle cx={1250} cy={520} r={15} fill={C.acc} stroke="#fff" strokeWidth={6} /><circle cx={1550} cy={566} r={15} fill={SKY} stroke="#fff" strokeWidth={6} /><rect x={1336} y={-500} width={128} height={712} fill="#312E45" /><rect x={1436} y={-500} width={28} height={712} fill="#000" opacity={0.25} /></svg><div style={{ position: "absolute", left: 1020, top: 206 }}><BanTay /></div></div>}
      </Phase>
      <Phase from={m2} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={m2} size={84} base={<>Còn trời mưa?</>} steps={[[w(b, 2, "cứ"), <>…cứ <Acc c={DO}>đổ cho tôi</Acc></>]]} />
        <RuaXe at={m2} mua={m2 + 4} to={m2 + 4} />
        <Ng at={m2} x={210} size={520} shirt={EMERALD} look="curly" mood="blank" moc={[[w(b, 2, "cứ"), "happy"]]} raise={nhac(f, w(b, 2, "cứ") - 2)} z={2} />
      </Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Hai con rối" },
  "02": { S: B02, tag: "Ba đường khác" },
  "03": { S: B03, tag: "Tung đồng xu" },
  "04": { S: B04, tag: "So cùng nhóm" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CONROI = LV.total;
export const LongConRoi = LV.Video;
