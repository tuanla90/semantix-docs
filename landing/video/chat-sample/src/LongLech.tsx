import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing, nay,
} from "./longkit";
import { Person, Car, nhac } from "./illus";
import { DAT0, TO, Chu, Dau0, Ng, ToTien, May0 } from "./canh";
import { Bong, Coi, Dat, Dau, Roi, Thung, ThungRac } from "./vat";
import { Cay, XeTai } from "./hinh";
import { Khi, Moc, pha, ti } from "./mem";
import TJ from "../../videos/do-lech-chuan/timings.json";
import BJ from "../../videos/do-lech-chuan/beats.json";

/* BẢN DÀI "Độ lệch chuẩn: quán ngủ ngon, quán mất ngủ" (slug do-lech-chuan). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Quán A lệch chuẩn 0,2; quán B 2,55 (đã tính từ dãy DA, DB). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "do-lech-chuan");
([["bốn triệu tám", "4,8 triệu"], ["năm triệu mốt", "5,1 triệu"], ["bốn triệu chín", "4,9 triệu"], ["Ngày triệu rưỡi", "Ngày 1,5 triệu"], ["mai triệu rưỡi", "mai 1,5 triệu"], ["hai triệu rưỡi", "2,5 triệu"], ["hai trăm nghìn", "200 nghìn"], ["năm triệu", "5 triệu"], ["Cùng năm triệu", "Cùng 5 triệu"], ["chín triệu", "9 triệu"], ["sáu triệu", "6 triệu"], ["hai triệu", "2 triệu"], ["ba mươi phút", "30 phút"], ["mười lăm phút", "15 phút"], ["mười bảy phút", "17 phút"], ["Chín mươi chín", "99"], ["Một trăm", "100"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DA = [4.8, 5.1, 4.9, 5.2, 5.0, 5.3, 4.7], DB = [9, 1.5, 6, 2, 7.5, 4, 5], DAY = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const vn = (n: number) => n.toFixed(1).replace(".", ",");

/** quán cà phê mang đi */
const Quan: React.FC<{ c: string; n: string; size?: number; night?: boolean; sleep?: boolean }> = ({ c, n, size = 420, night, sleep }) => {
  const f = useCurrentFrame();
  return <svg width={size} height={size * 0.95} viewBox="0 0 420 400" style={{ display: "block", overflow: "visible" }}>
    <rect x={40} y={130} width={340} height={250} fill="#FBF3E6" /><rect x={40} y={352} width={340} height={28} fill="#D9BE9A" /><path d="M40 160 H380 V188 H40Z" fill="#1C1008" opacity={0.1} />
    <rect x={34} y={88} width={352} height={22} rx={6} fill={c} /><path d="M28 104 H392 L406 156 H14 Z" fill={c} />{[1, 3, 5].map((i) => <path key={i} d={`M${28 + i * 52} 104 h52 L${70 + i * 56} 156 h-56Z`} fill="#fff" />)}<path d="M44 95 H376" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${14 + i * 56} 156 a28 26 0 0 0 56 0 Z`} fill={i % 2 ? "#fff" : c} />)}<path d="M28 104 H392 L394 116 H25Z" fill="#1C1008" opacity={0.13} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${14 + i * 56} 156 a28 26 0 0 0 56 0 a28 20 0 0 1 -56 0Z`} fill="#1C1008" opacity={0.13} />)}
    <rect x={130} y={48} width={160} height={58} rx={14} fill="#334155" /><path d="M146 57 H262" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.25} /><text x={210} y={89} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }} fill="#fff">Quán {n}</text>
    <rect x={60} y={196} width={210} height={112} rx={8} fill="#B98350" /><rect x={70} y={206} width={190} height={96} rx={3} fill={night && !sleep ? "#FDE68A" : night ? "#312E81" : "#BAE6FD"} /><path d="M80 296 L128 210 H156 L108 296Z" fill="#fff" opacity={night ? 0.12 : 0.42} /><rect x={52} y={302} width={226} height={17} rx={6} fill="#8A5A34" /><path d="M60 306 H266" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.35} /><rect x={292} y={200} width={72} height={180} rx={6} fill="#8A5A34" /><rect x={302} y={211} width={52} height={78} rx={4} fill={night && !sleep ? "#FDE68A" : night ? "#312E81" : "#BDE7FB"} /><path d="M306 284 L334 214 H348 L318 286Z" fill="#fff" opacity={night ? 0.12 : 0.42} /><rect x={302} y={304} width={52} height={62} rx={4} fill="#1C1008" opacity={0.16} /><circle cx={350} cy={298} r={5.5} fill="#FBBF24" />
    {!night && <g><path d="M98 252 H130 L126 296 H102 Z" fill="#fff" /><rect x={94} y={244} width={40} height={10} rx={4} fill="#78350F" /><path d="M108 236 q-6 -10 0 -18 M120 236 q-6 -10 0 -18" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
    {sleep && [0, 1, 2].map((i) => <text key={i} x={262 + i * 24} y={196 - i * 34 - (f % 40) * 0.3} style={{ font: `800 ${30 + i * 9}px ${DISPLAY}` }} fill="#C4B5FD" opacity={0.5 + i * 0.2}>z</text>)}
    <rect x={6} y={378} width={408} height={11} rx={5.5} fill="#94A3B8" />
  </svg>;
};
/** chấm từng ngày quanh đường trung bình */
const Dots: React.FC<{ d: number[]; c: string; x: number; W: number; top: number; H: number; at: (i: number) => number; mean?: number; gap?: number; lab?: boolean }> = ({ d, c, x, W, top, H, at, mean = 0, gap, lab = true }) => {
  const f = useCurrentFrame(), X = (i: number) => x + 50 + i * ((W - 100) / 6), Y = (v: number) => top + H - v * H / 10;
  return <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
    <line x1={x} x2={x + W} y1={Y(0)} y2={Y(0)} stroke="#D6D3D1" strokeWidth={4} />
    <Moc tu={mean}><line x1={x} x2={x + W * lerp(f, mean, mean + 16, 0, 1)} y1={Y(5)} y2={Y(5)} stroke={C.ink3} strokeWidth={4} strokeDasharray="12 10" /></Moc>
    {gap !== undefined && f >= gap && d.map((v, i) => <line key={i} x1={X(i)} x2={X(i)} y1={Y(5)} y2={Y(5) + (Y(v) - Y(5)) * lerp(f, gap + i * 3, gap + 14 + i * 3, 0, 1)} stroke={c} strokeWidth={14} opacity={0.35} />)}
    {d.map((v, i) => { const a = at(i), k = lerp(f, a, a + 7, 0, 1); return <g key={i} opacity={k}>{i > 0 && <line x1={X(i - 1)} y1={Y(d[i - 1])} x2={X(i - 1) + (X(i) - X(i - 1)) * k} y2={Y(d[i - 1]) + (Y(v) - Y(d[i - 1])) * k} stroke={c} strokeWidth={5} opacity={0.5} />}<circle cx={X(i)} cy={Y(v)} r={17} fill={c} stroke="#fff" strokeWidth={5} />{lab && <text x={X(i)} y={Y(v) + (v >= 5 ? -32 : 54)} textAnchor="middle" style={{ font: `800 32px ${DISPLAY}` }} fill={C.ink}>{vn(v)}</text>}<text x={X(i)} y={Y(0) + 40} textAnchor="middle" style={{ font: `600 26px ${FONT}` }} fill={C.ink3}>{DAY[i]}</text></g>; })}
  </svg>;
};

const Milk: React.FC<{ k: number; size?: number }> = ({ k, size = 150 }) => <svg width={size} height={size * 1.4} viewBox="0 0 100 140"><ellipse cx={50} cy={134} rx={38} ry={4} fill="#1C1008" opacity={0.13} /><rect x={30} y={4} width={40} height={12} rx={4} fill="#0369A1" /><path d="M32 16 H68 L82 42 H18Z" fill="#E0F2FE" /><path d="M56 16 H68 L82 42 H62Z" fill="#0C4A6E" opacity={0.14} /><path d="M18 42 H82 V126 a7 7 0 0 1 -7 7 H25 a7 7 0 0 1 -7 -7Z" fill="#F0F9FF" /><path d={`M18 ${132 - 88 * k} H82 V126 a7 7 0 0 1 -7 7 H25 a7 7 0 0 1 -7 -7Z`} fill="#38BDF8" /><path d={`M18 ${132 - 88 * k} H82`} stroke="#7DD3FC" strokeWidth={5} /><path d="M66 42 H82 V126 a7 7 0 0 1 -7 7 H66Z" fill="#0C4A6E" opacity={0.16} /><path d="M26 50 V122" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.65} /><rect x={25} y={72} width={50} height={32} rx={6} fill="#fff" /><text x={50} y={96} textAnchor="middle" style={{ font: `800 21px ${DISPLAY}` }} fill="#075985">SỮA</text></svg>;

/* ---------- đồ dùng riêng của bài: đường êm đường xóc, quả lắc, thước dây, xe giao hàng ---------- */
const The: React.FC<{ children: React.ReactNode; size?: number; c?: string; bg?: string; w?: number }> = ({ children, size = 48, c = C.ink, bg = "#fff", w: W }) => <div style={{ display: "inline-block", width: W, boxSizing: "border-box", textAlign: "center", background: bg, borderRadius: 14, padding: "4px 22px 8px", boxShadow: "0 6px 14px -6px rgba(28,16,8,.45)", whiteSpace: "nowrap", ...TO(size, c) }}>{children}</div>;
/** mặt đường uốn qua các điểm cách đều nhau `o`, bắt đầu ở x0; cao[] tính bằng px */
const deo = (cao: number[], x0: number, o: number) => (x: number) => { const u = Math.max(0, Math.min(cao.length - 1, (x - x0) / o)), i = Math.min(cao.length - 2, Math.floor(u)), k = u - i, e = k * k * (3 - 2 * k); return cao[i] + (cao[i + 1] - cao[i]) * e; };
const Duong: React.FC<{ h: (x: number) => number; x0: number; x1: number; c: string; id: string }> = ({ h, x0, x1, c, id }) => {
  const n = Math.round((x1 - x0) / 12), P = Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${x} ${DAT0 - h(x)}`; }), top = `M${P.join(" L")}`;
  return <svg width={1920} height={DAT0 + 4} style={{ position: "absolute", left: 0, top: 0 }}><defs><clipPath id={`duong${id}`}><path d={`${top} L${x1} ${DAT0} L${x0} ${DAT0}Z`} /></clipPath></defs><path d={`${top} L${x1} ${DAT0} L${x0} ${DAT0}Z`} fill={c} /><g clipPath={`url(#duong${id})`}><path d={top} stroke="#1C1008" strokeWidth={96} opacity={0.12} fill="none" /><path d={top} stroke="#44403C" strokeWidth={44} fill="none" /><path d={top} stroke="#FDE68A" strokeWidth={5} strokeDasharray="34 26" fill="none" transform="translate(0 12)" /></g></svg>;
};
/** xe chạy trên mặt đường h, nghiêng theo dốc */
const XeDuong: React.FC<{ x: number; h: (x: number) => number; w?: number; c: string; hop?: number }> = ({ x, h, w: W = 210, c, hop = 0 }) => { const H = (W * 190) / 360, a = (Math.atan2(h(x - 46) - h(x + 46), 92) * 180) / Math.PI; return <div style={{ position: "absolute", left: x - W / 2, top: DAT0 - h(x) - H * 0.93 - hop, transform: `rotate(${a * 0.85}deg)`, transformOrigin: "50% 93%", zIndex: 3 }}><Car w={W} color={c} lan={x} /></div>; };
/** quán cà phê cỡ lớn, đứng trên mặt đất */
const QuanO: React.FC<React.ComponentProps<typeof Quan> & { x: number; at: number }> = ({ x, at, size = 480, ...p }) => <Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - (389 / 420) * size }}><Quan size={size} {...p} /></Pop>;
/** bảng chữ A dựng trước quán */
const BangA: React.FC<{ ten: string; c: string; children?: React.ReactNode }> = ({ ten, c, children }) => <div style={{ position: "relative", width: 330, height: 440 }}><svg width={330} height={440} style={{ position: "absolute", overflow: "visible" }}><path d="M40 20 L14 440 M290 20 L316 440" stroke="#8A5A34" strokeWidth={20} strokeLinecap="round" /><rect x={20} y={6} width={290} height={366} rx={18} fill="#8A5A34" /><rect x={36} y={22} width={258} height={334} rx={8} fill="#1F3B34" /><path d="M36 260 L200 22 H262 L36 350Z" fill="#fff" opacity={0.05} /></svg><div style={{ position: "absolute", left: 36, top: 34, width: 258, textAlign: "center" }}><div style={TO(52, c)}>{ten}</div><div style={{ marginTop: 14, ...TO(78, "#FDE68A"), lineHeight: "84px" }}>{children}</div></div></div>;
/** thước dây: đoạn thước vàng có vạch, đặt đứng hoặc nằm */
const Thuoc: React.FC<{ l: number; day?: number; dung?: boolean; c?: string }> = ({ l, day = 46, dung, c = "#FACC15" }) => { const L = Math.max(0, l), W = dung ? day : L, H = dung ? L : day; return <svg width={Math.max(1, W)} height={Math.max(1, H)} style={{ display: "block" }}><rect width={W} height={H} rx={5} fill={c} />{dung ? <rect x={W * 0.78} width={W * 0.22} height={H} fill="#1C1008" opacity={0.13} /> : <rect y={H * 0.8} width={W} height={H * 0.2} fill="#1C1008" opacity={0.13} />}{Array.from({ length: Math.floor(L / 20) }, (_, i) => { const d = (i + 1) * 20, q = i % 5 === 4 ? 0.5 : 0.26; return <rect key={i} x={dung ? 0 : d} y={dung ? H - d : 0} width={dung ? W * q : 3.5} height={dung ? 3.5 : H * q} fill="#713F12" />; })}</svg>; };
/** hộp thước dây tròn */
const HopThuoc: React.FC<{ size?: number; c?: string; quay?: number; chu?: string }> = ({ size = 360, c = "#FACC15", quay = 0, chu }) => <svg width={size} height={size} viewBox="0 0 360 360" style={{ display: "block", overflow: "visible" }}><path d="M20 180 A160 160 0 0 1 340 180 V330 Q340 352 318 352 H42 Q20 352 20 330Z" fill={c} /><path d="M262 44 A160 160 0 0 1 340 180 V330 Q340 352 318 352 H262Z" fill="#1C1008" opacity={0.14} /><path d="M52 150 Q72 72 140 48" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.6} /><circle cx={180} cy={186} r={104} fill="#292524" /><circle cx={180} cy={186} r={82} fill="#F5F5F4" />{chu ? <text x={180} y={222} textAnchor="middle" style={{ font: `800 110px ${DISPLAY}` }} fill={C.ink}>{chu}</text> : <g transform={`rotate(${quay} 180 186)`}>{[0, 90, 180, 270].map((a) => <rect key={a} x={172} y={118} width={16} height={46} rx={8} fill="#A8A29E" transform={`rotate(${a} 180 186)`} />)}<circle cx={180} cy={186} r={20} fill="#57534E" /></g>}<rect x={0} y={296} width={44} height={56} rx={8} fill="#292524" /></svg>;
/** xe máy giao hàng, đầu xe bên phải, có người lái */
const XeMay: React.FC<{ w?: number; lan?: number; c?: string; ao?: string; mood?: "happy" | "worried" | "neutral" }> = ({ w: W = 260, lan = 0, c = C.bad, ao = SKY, mood = "neutral" }) => { const d = (lan / ((W / 260) * 30)) * 57.3; return <div style={{ position: "relative", width: W, height: W * 0.86 }}><div style={{ position: "absolute", left: W * 0.31, top: 0 }}><Person size={W * 0.5} shirt={ao} look="short" mood={mood} /></div><svg width={W} height={W * 0.86} viewBox="0 0 260 224" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><ellipse cx={132} cy={220} rx={118} ry={6} fill="#1C1008" opacity={0.15} /><rect x={2} y={54} width={88} height={82} rx={10} fill="#D9A066" /><rect x={66} y={54} width={24} height={82} rx={10} fill="#1C1008" opacity={0.14} /><rect x={36} y={54} width={18} height={82} fill="#F3D9B1" opacity={0.8} /><path d="M20 190 Q14 142 60 138 H140 Q152 138 158 156 L166 172 H186 L176 98 Q174 88 186 88 H200 L222 172 Q212 160 196 176 L186 196 H70 Q60 150 30 192Z" fill={c} /><path d="M20 190 Q18 172 26 160 H190 L196 176 L186 196 H70 Q60 150 30 192Z" fill="#1C1008" opacity={0.15} /><path d="M176 92 L160 80" stroke="#44403C" strokeWidth={10} strokeLinecap="round" /><circle cx={204} cy={104} r={11} fill="#FEF3C7" />{[50, 214].map((x) => <g key={x} transform={`translate(${x} 190)`}><circle r={30} fill="#26211F" /><circle r={15} fill="#CBD5E1" /><path d="M-13 0 H13 M0 -13 V13" stroke="#64748B" strokeWidth={5} transform={`rotate(${d})`} /></g>)}</svg></div>; };

/* ---------- 00. Hai quán y như nhau trên bảng, đêm xuống thì khác ---------- */
const PhongNgu: React.FC = () => { const f = useCurrentFrame(); return <><div style={{ position: "absolute", inset: 0, background: "linear-gradient(#2B3270,#3B4286)" }} /><svg width={840} height={604} style={{ position: "absolute" }}><rect y={520} width={840} height={84} fill="#20265A" /><rect x={536} y={56} width={244} height={214} rx={14} fill="#111A44" /><path d="M690 96 A46 46 0 1 0 738 164 A38 38 0 1 1 690 96Z" fill="#FDE68A" />{[[570, 96], [612, 210], [752, 226], [586, 160]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 10 + i * 2)} />)}<path d="M658 56 V270 M536 163 H780" stroke="#8A5A34" strokeWidth={12} /><rect x={536} y={56} width={244} height={214} rx={14} fill="none" stroke="#8A5A34" strokeWidth={16} />
  <rect x={40} y={250} width={44} height={300} rx={14} fill="#8A5A34" /><rect x={756} y={360} width={40} height={190} rx={14} fill="#8A5A34" /><rect x={60} y={446} width={716} height={76} rx={12} fill="#A8703A" /><rect x={80} y={404} width={690} height={56} rx={26} fill="#E8ECF8" /><path d="M92 410 Q84 330 150 322 Q250 306 286 340 Q310 380 292 412Z" fill="#fff" /><path d="M250 330 Q306 360 292 412 H232Z" fill="#1C1008" opacity={0.07} /></svg>
  <div style={{ position: "absolute", left: 82, top: 176, transform: "rotate(-84deg)" }}><Person size={330} shirt={EMERALD} look="curly" mood="happy" /></div>
  <svg width={840} height={604} style={{ position: "absolute" }}><g transform={`translate(0 ${Math.sin(f / 18) * 3})`}><path d={`M300 470 Q270 300 330 206 Q420 150 520 214 Q640 290 772 330 V470Z`} fill={EMERALD} /><path d="M330 206 Q300 254 292 330 L336 340 Q344 262 378 184 Q352 192 330 206Z" fill="#A7F3D0" /><path d="M560 240 Q640 290 772 330 V470 H500 Q620 380 560 240Z" fill="#1C1008" opacity={0.14} /></g><path d="M292 440 H776 V492 H292Z" fill="#0E9F6E" />{[0, 1, 2].map((i) => { const u = ((f + i * 22) % 66) / 66; return <text key={i} x={262 + u * 120} y={196 - u * 120} style={{ font: `800 ${46 + u * 46}px ${DISPLAY}` }} fill="#C4B5FD" opacity={Math.min(1, u * 5, (1 - u) * 3)}>z</text>; })}</svg></>; };
const PhongThuc: React.FC<{ den: number }> = ({ den }) => { const f = useCurrentFrame(); return <><div style={{ position: "absolute", inset: 0, background: "#F7DDAE" }} /><svg width={840} height={604} style={{ position: "absolute" }}><path d="M650 250 L500 604 H840 V330Z" fill="#FFF3CF" opacity={0.8} /><g transform="translate(150 150)"><circle r={92} fill="#8A5A34" /><circle r={76} fill="#fff" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-3} y={-70} width={6} height={i % 3 ? 10 : 18} fill="#57504A" transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-42" stroke={C.ink} strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 1.1 + 20})`} /><path d="M0 0 V-60" stroke={C.bad} strokeWidth={7} strokeLinecap="round" transform={`rotate(${f * 13})`} /><circle r={8} fill={C.ink} /></g></svg></>; };
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), nam = w(b, 1, "5"), k = muot(f, t2 + 4, t2 + 34, 0, 1), den = muot(f, t4 - 2, t4 + 14, 0, 1);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} /><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 0) }}><circle cx={960} cy={330} r={74} fill="#FDE68A" opacity={1 - ti(f, t1 - 6)} /></svg>
        <div style={{ position: "absolute", left: 636, top: DAT0 - 330, opacity: 1 - ti(f, t1 - 6) }}><Cay h={330} gio={Math.sin(f / 20) * 1.4} /></div><div style={{ position: "absolute", left: 1040, top: DAT0 - 300, opacity: 1 - ti(f, t1 - 6) }}><Cay h={300} loai={1} gio={Math.sin(f / 23) * 1.4} /></div>
        <QuanO x={86} at={0} c={EMERALD} n="A" size={524} /><QuanO x={1310} at={5} c={ROSE} n="B" size={524} />
        {([["quán A", "#6EE7B7", 618, 1], ["quán B", "#FDA4AF", 972, -1]] as const).map(([t, c, x, d], i) => <div key={t} style={{ position: "absolute", left: 0, top: 0, zIndex: 2 + i, transform: `translateX(${d * 177 * k}px)`, opacity: i ? 1 - 0.45 * k * (1 - muot(f, t2 + 34, t2 + 44, 0, 1)) : 1 }}><Pop at={t1 + i * 6} kieu="moc" style={{ left: x, top: DAT0 - 440 }}><BangA ten={t} c={c}><div style={{ opacity: ti(f, nam - 6) }}>5 triệu</div><div style={{ ...TO(48, "#fff"), opacity: ti(f, w(b, 1, "trung")) }}>mỗi ngày</div></BangA></Pop></div>)}
        <Dau0 at={0} size={88} base={<>Hai quán, <Acc>cùng một phố</Acc></>} steps={[[t2, <>Trên giấy: <Acc>y như nhau</Acc></>], [t1, <>Đều <Acc>5 triệu mỗi ngày</Acc></>]]} />
        <Note top={862} />
      </Phase>
      <Phase from={t3}>
        <Dau0 at={t3} size={88} base={<>Chủ quán A <Acc c="#047857">ngủ ngon</Acc></>} steps={[[s(b, 6), <>Sao <Acc>người ngủ, người không?</Acc></>], [t5, <>Cùng <Acc>5 triệu</Acc> mà?</>], [t4, <>Chủ quán B <Acc c={C.bad}>thức tính tiền</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 232, clipPath: `inset(0 ${100 - muot(f, t3 - 1, t3 + 19, 4, 100)}% 0 0 round 34px)` }}><div style={{ position: "relative", width: 840, height: 604, borderRadius: 34, overflow: "hidden" }}><PhongNgu /></div></div>
        <div style={{ position: "absolute", left: 980, top: 232, clipPath: `inset(0 0 0 ${100 - muot(f, t3 + 3, t3 + 25, 0, 100)}% round 34px)` }}><div style={{ position: "relative", width: 840, height: 604, borderRadius: 34, overflow: "hidden" }}><PhongThuc den={den} />
          <Ng at={t3} x={268} y={176} size={340} shirt={ROSE} look="bun" mood="blank" moc={[[t4 + 6, "worried"]]} />
          <svg width={840} height={604} style={{ position: "absolute", left: 0, top: 0 }}><rect y={476} width={840} height={128} fill="#B7793C" /><rect y={476} width={840} height={26} fill="#fff" opacity={0.2} /><rect y={560} width={840} height={44} fill="#1C1008" opacity={0.13} /><path d="M700 480 V300 L640 236" stroke="#44403C" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M600 262 L640 196 L716 250 Q690 306 640 300 Q610 292 600 262Z" fill={AMBER} /><rect x={650} y={466} width={100} height={20} rx={8} fill="#44403C" />
            <g transform="translate(478 372)"><rect width={124} height={112} rx={14} fill="#334155" /><rect x={12} y={12} width={100} height={34} rx={6} fill="#A7F3D0" /><text x={104} y={40} textAnchor="end" style={{ font: `800 30px ${DISPLAY}` }} fill="#064E3B">{(1000 + ((Math.floor(f / 5) * 377) % 8999)).toLocaleString("vi-VN")}</text>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={14 + (i % 4) * 25} y={56 + Math.floor(i / 4) * 25} width={20} height={19} rx={4} fill={Math.floor(f / 5) % 8 === i ? "#FBBF24" : "#94A3B8"} />)}</g>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${46 + (i % 2) * 12} ${452 - i * 24}) rotate(${(i % 3) * 3 - 3})`}><rect width={190} height={28} rx={4} fill={i % 2 ? "#fff" : "#F3EEE4"} /><path d="M14 14 H120 M140 14 H174" stroke="#C7BDAE" strokeWidth={6} /></g>)}</svg>
          <div style={{ position: "absolute", inset: 0, background: "#151A3F", opacity: 0.82 * (1 - den) }} /></div></div>
        {[130, 1256].map((x, i) => <Roi key={x} at={t5 + i * 5} x={x} y={262} cao={30} z={4}><The size={68} c="#B45309" w={300}>5 triệu</The></Roi>)}
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Đường êm, đường xóc · xe lu san phẳng · hai quả lắc ---------- */
const XeLu: React.FC<{ x: number; y: number; lan: number }> = ({ x, y, lan }) => <div style={{ position: "absolute", left: x - 400, top: y - 262, zIndex: 3 }}><div style={{ position: "absolute", left: 92, top: 24 }}><Person size={136} shirt="#F97316" look="short" mood="happy" /></div><svg width={420} height={264} style={{ display: "block", overflow: "visible" }}><path d="M64 18 H262 V34 H64Z" fill="#B45309" /><path d="M80 30 V150 M246 30 V150" stroke="#57504A" strokeWidth={12} /><path d="M30 150 H270 L316 118 H350 V150 L330 196 H40 Q26 196 26 176Z" fill={AMBER} /><path d="M26 172 H340 L330 196 H40 Q26 196 26 176Z" fill="#1C1008" opacity={0.18} /><path d="M44 162 H230" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /><g transform="translate(92 196)"><circle r={64} fill="#292524" /><circle r={34} fill="#D6D3D1" />{[0, 60, 120].map((a) => <path key={a} d="M-28 0 H28" stroke="#78716C" strokeWidth={8} transform={`rotate(${a + (lan / 64) * 57.3})`} />)}</g><g transform="translate(330 186)"><circle r={76} fill="#64748B" /><circle r={58} fill="#94A3B8" /><circle r={14} fill="#334155" />{[0, 90, 180, 270].map((a) => <circle key={a} cx={38} r={8} fill="#64748B" transform={`rotate(${a + (lan / 76) * 57.3})`} />)}</g><path d="M330 186 L278 142" stroke="#57504A" strokeWidth={16} strokeLinecap="round" /></svg></div>;
const Lac7: React.FC<{ x: number; goc: number; c: string; chu: string; tam: number }> = ({ x, goc, c, chu, tam }) => { const L = 400; return <g><path d={`M${x} 262 V${262 + L + 100}`} stroke="#A8A29E" strokeWidth={6} strokeDasharray="16 14" opacity={tam} /><g transform={`rotate(${goc} ${x} 262)`}><path d={`M${x} 262 V${262 + L}`} stroke="#57504A" strokeWidth={9} /><circle cx={x} cy={262 + L} r={78} fill={c} /><path d={`M${x + 30} ${262 + L - 72} A78 78 0 0 1 ${x + 14} ${262 + L + 76} A98 98 0 0 0 ${x + 30} ${262 + L - 72}Z`} fill="#1C1008" opacity={0.18} /><path d={`M${x - 52} ${262 + L - 14} A54 54 0 0 1 ${x - 12} ${262 + L - 54}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.55} /><text x={x} y={262 + L + 32} textAnchor="middle" style={{ font: `800 88px ${DISPLAY}` }} fill="#fff">{chu}</text></g><circle cx={x} cy={262} r={15} fill="#292524" /></g>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), K = 50, O = 252;
  const aA = [w(b, 1, "4,8"), w(b, 1, "5,1"), w(b, 1, "4,9"), t2, t2 + 9, t2 + 18, t2 + 27], aB = [w(b, 3, "9"), w(b, 3, "mai")+8, w(b, 3, "6"), w(b, 3, "2"), w(b, 3, "2") + 13, w(b, 3, "2") + 20, w(b, 3, "2") + 27];
  const doan = (d: number[], a: number[]) => deo(d.map((v, i) => 10 + (v * K - 10) * muot(f, a[i] - 9, a[i] + 5, 0, 1)), 204, O);
  const xeX = (a: number[]) => { const q = [204 - 330, ...a.map((_, i) => 204 + i * O)], m = [a[0] - 16, ...a]; let x = q[0]; for (let i = 1; i < m.length; i++) x += (q[i] - q[i - 1]) * muot(f, m[i - 1] + (i > 1 ? 3 : 0), m[i], 0, 1); return x; };
  const lat = muot(f, 10, 30, 0, 1), rx = muot(f, t5 - 6, t6 - 6, -20, 2200), KL = 44, lu = (goc: (x: number) => number) => (x: number) => { const k = muot(rx, x - 90, x + 40, 0, 1); return goc(x) + (5 * KL - goc(x)) * k; };
  const hA = deo(DA.map((v) => v * KL), 150, 111), hB = deo(DB.map((v) => v * KL), 1106, 111), hG = () => 5 * KL;
  const van = Math.min(1, Math.max(0, (f - t7) / 26)), osc = Math.sin((f - t7) / 8.5) * van;
  const cot = (d: number[], a: number[], c: string) => d.map((v, i) => <Khi key={i} tu={a[i] - 4}><div style={{ position: "absolute", left: 204 + i * O - 100, top: DAT0 - Math.max(74, v * K - 58), width: 200, textAlign: "center", ...TO(v < 2.5 ? 50 : 66, "#fff") }}>{vn(v)}</div></Khi>);
  return (
    <>
      {/* mở sổ */}
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Mở sổ <Acc>từng ngày</Acc></>} />
        <Ng at={0} x={96} size={350} shirt={EMERALD} look="curly" mood="neutral" /><Ng at={4} x={1474} size={350} shirt={ROSE} look="bun" mood="neutral" />
        <Pop at={2} kieu="moc" style={{ left: 480, top: 260 }}><svg width={960} height={576} style={{ display: "block", overflow: "visible" }}><rect x={0} y={22} width={960} height={554} rx={16} fill="#92400E" /><path d="M20 20 Q250 -6 480 26 V548 Q250 516 20 544Z" fill="#FFFBEB" /><path d="M940 20 Q710 -6 480 26 V548 Q710 516 940 544Z" fill="#FFF7DC" /><path d="M430 20 L480 26 V548 L430 540Z M530 20 L480 26 V548 L530 540Z" fill="#1C1008" opacity={0.08} /><text x={240} y={92} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#047857">quán A</text><text x={720} y={92} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#BE123C">quán B</text>{DAY.map((d, i) => <g key={d} opacity={ti(f, 26 + i * 3)}>{[60, 540].map((x) => <React.Fragment key={x}><text x={x} y={166 + i * 57} style={{ font: `800 44px ${DISPLAY}` }} fill="#8A7A5C">{d}</text><path d={`M${x + 90} ${152 + i * 57} H${x + 340}`} stroke="#E3D3A6" strokeWidth={18} strokeLinecap="round" /></React.Fragment>)}</g>)}
          {lat > 0 && lat < 1 && <path d={`M480 26 Q${480 + 230 * Math.cos(lat * Math.PI)} ${-6 - 24 * Math.sin(lat * Math.PI)} ${480 + 460 * Math.cos(lat * Math.PI)} ${20 - 30 * Math.sin(lat * Math.PI)} V${544 - 30 * Math.sin(lat * Math.PI)} Q${480 + 230 * Math.cos(lat * Math.PI)} ${516 - 40 * Math.sin(lat * Math.PI)} 480 548Z`} fill="#F6EBC8" stroke="#E6D7AC" strokeWidth={4} />}</svg></Pop>
      </Phase>
      {/* đường êm */}
      <Phase from={t1} to={t3 - 2}>
        <Dau0 at={t1} size={88} base={<>Quán A: <Acc c="#047857">từng ngày</Acc></>} steps={[[t2, <>Loanh quanh <Acc c="#047857">5 triệu</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t1) }}><circle cx={1610} cy={350} r={106} fill="#FDE68A" opacity={0.5} /><circle cx={1610} cy={350} r={76} fill="#FBBF24" /></svg><div style={{ position: "absolute", left: 1180 + Math.sin(f / 40) * 14, top: 250, opacity: ti(f, t1) * 0.75 }}><May0 w={250} /></div>
        <Duong h={doan(DA, aA)} x0={78} x1={1842} c={EMERALD} id="a" />{cot(DA, aA, EMERALD)}
        <XeDuong x={xeX(aA)} h={doan(DA, aA)} w={300} c={AMBER} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2) }}><path d={`M78 ${DAT0 - 5 * K} H${78 + 1764 * muot(f, t2, t2 + 26, 0, 1)}`} stroke={C.ink} strokeWidth={6} strokeDasharray="22 16" opacity={0.65} /></svg>
        <Note top={862}>triệu đồng, bảy ngày trong tuần · số minh hoạ, độ cao vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* đường xóc */}
      <Phase from={t3} to={t4 - 2}>
        <Dau0 at={t3} size={88} base={<>Quán B: <Acc c={C.bad}>lên xuống ầm ầm</Acc></>} />
        {[[1480, 236, 330, 0.95], [1130, 300, 230, 0.7]].map(([x, y, W, o], i) => <div key={i} style={{ position: "absolute", left: x + Math.sin(f / 40 + i) * 14, top: y, opacity: ti(f, t3) }}><May0 w={W} o={o} /></div>)}
        <Duong h={doan(DB, aB)} x0={78} x1={1842} c="#E11D48" id="b" />{cot(DB, aB, ROSE)}
        <XeDuong x={xeX(aB)} h={doan(DB, aB)} w={210} c={AMBER} />
        <Note top={862}>triệu đồng, bảy ngày trong tuần · số minh hoạ, độ cao vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* chia bảy rồi xe lu san phẳng */}
      <Phase from={t4} to={t6 - 2}>
        <Dau0 at={t4} size={88} base={<>Cộng lại, <Acc>chia bảy</Acc></>} steps={[[t5, <>Trung bình <Acc>san phẳng hết</Acc></>], [w(b, 4, "cả") - 2, <>Cả hai ra <Acc>5 triệu</Acc></>]]} />
        <Pop at={t4} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Duong h={lu(hA)} x0={100} x1={868} c={EMERALD} id="c" /><Duong h={hG} x0={868} x1={1052} c="#44403C" id="g" /><Duong h={lu(hB)} x0={1052} x1={1820} c="#E11D48" id="d" /></Pop>
        <Chu at={t4 + 4} x={484} y={DAT0 - 64} w={600} size={52} c="#fff">quán A</Chu><Chu at={t4 + 6} x={1436} y={DAT0 - 64} w={600} size={52} c="#fff">quán B</Chu>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 4, "cả")) }}><path d={`M960 ${DAT0 - 5 * KL} H${960 - 860 * muot(f, w(b, 4, "cả"), w(b, 4, "cả") + 18, 0, 1)} M960 ${DAT0 - 5 * KL} H${960 + 860 * muot(f, w(b, 4, "cả"), w(b, 4, "cả") + 18, 0, 1)}`} stroke={C.ink} strokeWidth={7} strokeDasharray="22 16" /></svg>
        <Pop at={w(b, 4, "5") - 4} kieu="moc" style={{ left: 868, top: 360, width: 184 }}><svg width={184} height={256} style={{ display: "block", overflow: "visible" }}><rect x={82} y={110} width={20} height={146} fill="#8A5A34" /><rect x={-34} y={0} width={252} height={118} rx={18} fill={AMBER} /><rect x={-34} y={94} width={252} height={24} rx={12} fill="#1C1008" opacity={0.15} /><text x={92} y={78} textAnchor="middle" style={{ font: `800 66px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#451A03">5 triệu</text></svg></Pop>
        <XeLu x={rx} y={DAT0 - 5 * KL} lan={rx} />
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* hai quả lắc cùng tâm, độ văng khác hẳn */}
      <Phase from={t6}>
        <Dau0 at={t6} size={88} base={<>Nó chỉ nói <Acc>cái tâm</Acc></>} steps={[[w(b, 7, "mọi"), <>…không nói <Acc c={C.bad}>văng xa cỡ nào</Acc></>]]} />
        <Pop at={t6} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><svg width={1920} height={DAT0} style={{ display: "block" }}><path d="M130 244 L90 836 M1790 244 L1830 836 M960 250 V836" stroke="#A8703A" strokeWidth={30} strokeLinecap="round" /><rect x={96} y={226} width={1728} height={42} rx={14} fill="#B7793C" /><rect x={96} y={254} width={1728} height={14} rx={7} fill="#1C1008" opacity={0.2} /><path d="M86 830 H1834" stroke="#A8A29E" strokeWidth={8} />
          <path d={`M${1400 - 340} 800 Q1400 868 ${1400 + 340} 800`} stroke="none" fill="none" />
          <path d={`M${1400 - 400 * Math.sin(0.512)} ${262 + 400 * Math.cos(0.512)} A400 400 0 0 0 ${1400 + 400 * Math.sin(0.512)} ${262 + 400 * Math.cos(0.512)}`} stroke={ROSE} strokeWidth={150} strokeLinecap="round" fill="none" opacity={0.16 * van} />
          <Lac7 x={530} goc={-2.3 * osc} c={EMERALD} chu="A" tam={1} /><Lac7 x={1400} goc={-29.3 * osc} c="#E11D48" chu="B" tam={1} /></svg></Pop>
        {[530, 1400].map((x, i) => <Pop key={x} at={w(b, 6, "tâm") + i * 5} kieu="moc" style={{ left: x - 200, top: DAT0 - 72, width: 400, textAlign: "center", zIndex: 3 }}><The size={52} c="#fff" bg={C.ink}>5 triệu</The></Pop>)}
        <Note top={862}>số minh hoạ · biên độ lắc vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Đo từng khoảng cách, gom lại thành một con số ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const K = 58, Y5 = DAT0 - 5 * K, gom = w(b, 4, "gom"), ra = muot(f, t5 - 2, t5 + 24, 0, 1), bp = muot(f, w(b, 6, "bình"), w(b, 6, "bình") + 22, 0, 1), can = muot(f, w(b, 6, "lấy"), w(b, 6, "lấy") + 20, 0, 1), vuong = bp * (1 - can), KK = 74, Z = 540 + 150 * bp;
  const lA = 500 * 0.2, lB = 500 * 2.55, kA = muot(f, t8 + 4, t8 + 18, 0, 1), kB = muot(f, t9 + 2, t9 + 34, 0, 1);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Muốn biết thì <Acc>đo</Acc></>} steps={[[t3, <>Ngày 1,5 triệu: <Acc>cách 3,5</Acc></>], [t2, <>Ngày 9 triệu: <Acc>cách 4</Acc></>], [t1, <>Mỗi ngày <Acc>cách 5 triệu</Acc> bao xa?</>]]} />
        {DB.map((v, i) => { const x = 120 + i * 184, H = v * K, a = t1 + 8 + i * 5, k = muot(f, a, a + 18, 0, 1), L = Math.abs(v - 5) * K, hot = i === 0 ? ti(f, t2) * (1 - ti(f, t3)) : i === 1 ? ti(f, t3) : 0; return <React.Fragment key={i}>
          <Pop at={2 + i * 2} kieu="moc" style={{ left: x, top: DAT0 - H }}><div style={{ position: "relative", width: 140, height: H, borderRadius: "14px 14px 0 0", background: "#FB7185", boxShadow: "inset -30px 0 0 rgba(28,16,8,.13), inset 0 12px 0 rgba(255,255,255,.35)" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 8, textAlign: "center", ...TO(56, "#fff") }}>{vn(v).replace(",0", "")}</div></div></Pop>
          {L > 0 && <div style={{ position: "absolute", left: x + 44, top: v > 5 ? Y5 - L * k : Y5, opacity: ti(f, a, 4), filter: undefined, zIndex: 2 }}><div style={{ position: "absolute", left: -8, top: -8, width: 68, height: L * k + 16, borderRadius: 12, background: C.acc, opacity: hot }} /><div style={{ position: "relative" }}><Thuoc l={L * k} dung day={52} /></div></div>}</React.Fragment>; })}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 1 }}><path d={`M100 ${Y5} H${100 + 1330 * muot(f, t1 - 24, t1 - 2, 0, 1)}`} stroke={C.ink} strokeWidth={8} /><g opacity={ti(f, t1 - 6)}><rect x={1424} y={Y5} width={16} height={DAT0 - Y5} fill="#8A5A34" /></g></svg>
        <Pop at={t1 - 6} kieu="moc" style={{ left: 1376, top: Y5 - 84, zIndex: 3 }}><The size={56} c="#fff" bg={C.ink}>5 triệu</The></Pop>
        <Chu at={w(b, 2, "cách")} x={284} y={300} w={300} size={72} trai c={C.acc}>cách 4</Chu><Chu at={w(b, 3, "cách")} x={286} y={386} w={340} size={72} trai c={C.acc}>cách 3,5</Chu>
        <Ng at={3} x={1500} size={320} shirt={SKY} look="bob" mood="neutral" moc={[[t2, "happy"]]} />
        <Note top={862}>quán B, bảy ngày, triệu đồng · số minh hoạ, đúng tỷ lệ</Note>
      </Phase>
      {/* gom vào hộp thước, kéo ra một con số */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Gom mấy khoảng cách lại</>} steps={[[t5, <>Đó là <Acc>độ lệch chuẩn</Acc></>], [w(b, 4, "thành"), <>…thành <Acc>một con số</Acc></>]]} />
        {DB.map((v, i) => { const L = Math.max(8, Math.abs(v - 5) * 112), a = gom + 4 + i * ((t5 - 26 - gom) / 6), k = muot(f, a, a + 24, 0, 1), x = 130 + i * 134, y = DAT0 - L; return v === 5 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 1, transformOrigin: "50% 0", transform: `translate(${x + (1290 - x) * k}px, ${y + (560 - y) * k - Math.sin(k * Math.PI) * (110 - L * 0.24)}px) rotate(${k * 84}deg) scale(${1 - 0.7 * k})`, opacity: ti(f, t4 + i * 2) * (1 - muot(k, 0.86, 1, 0, 1)) }}><Thuoc l={L} dung day={70} /></div>; })}
        <Pop at={t4} kieu="moc" style={{ left: 1120, top: DAT0 - 384, zIndex: 2 }}><HopThuoc size={392} quay={f < t5 ? muot(f, gom, t5 - 10, 0, 720) : 720 - ra * 540} /></Pop>
        <div style={{ position: "absolute", left: 1126 - 1000 * ra, top: DAT0 - 154, zIndex: 1, opacity: ti(f, t5 - 2, 4) }}><Thuoc l={1010 * ra} day={146} /></div>
        <div style={{ position: "absolute", left: 126, top: DAT0 - 154, width: 1000, height: 146, overflow: "hidden", zIndex: 1 }}><div style={{ position: "absolute", left: 1000 * (1 - ra), top: 38, width: 1000, textAlign: "center", ...TO(84, "#451A03") }}>độ lệch chuẩn</div></div>
        <Ng at={t4 + 4} x={1524} size={290} shirt={SKY} look="bob" mood="neutral" moc={[[t5, "happy"]]} />
      </Phase>
      {/* bình phương rồi lấy căn */}
      <Phase from={t6} to={t7 - 2}>
        <Dau0 at={t6} size={88} base={<>Công thức: <Acc>bình phương</Acc></>} steps={[[w(b, 6, "để"), <>Cao <Acc>không bù trừ</Acc> cho thấp</>], [w(b, 6, "lấy") - 3, <>…rồi <Acc>lấy căn</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t6) }}><path d={`M150 ${Z} V${DAT0} M1290 ${Z} V${DAT0}`} stroke="#8A5A34" strokeWidth={18} /><path d={`M100 ${Z} H1340`} stroke={C.ink} strokeWidth={10} strokeLinecap="round" /></svg>
        <Pop at={t6} kieu="moc" style={{ left: 1040, top: Z + 16 }}><The size={48} c="#fff" bg={C.ink}>5 triệu</The></Pop>
        {([[4, 220, 1, "+4", "4 × 4"], [3.5, 720, 1 - 2 * bp, "−3,5", "3,5 × 3,5"]] as [number, number, number, string, string][]).map(([v, x, h, t, t2x], i) => { const H = v * KK, W = 86 + (H - 86) * vuong, yy = h >= 0 && i === 0 ? Z - H - 4 : Z + 4 - bp * (H + 8); return <React.Fragment key={t}><Pop at={t6 + i * 5} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: 850 }}><div style={{ position: "absolute", left: x, top: yy, width: W, height: H, borderRadius: 14, background: i ? "#FB7185" : "#F59E0B", boxShadow: "inset -18px 0 0 rgba(28,16,8,.12), inset 0 10px 0 rgba(255,255,255,.35)", overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, opacity: vuong, backgroundImage: `linear-gradient(rgba(255,255,255,.28) 4px, transparent 4px), linear-gradient(90deg, rgba(255,255,255,.28) 4px, transparent 4px)`, backgroundSize: `${KK}px ${KK}px` }} /><div style={{ position: "absolute", left: 0, right: 0, top: H / 2 - 34, textAlign: "center", whiteSpace: "nowrap", opacity: vuong > 0.7 ? 1 : muot(vuong, 0.45, 0.7, 0, 1), ...TO(56, "#fff") }}>{t2x}</div></div></Pop>
          <div style={{ position: "absolute", left: x + W + 22, top: yy + H / 2 - 48, opacity: ti(f, t6 + 6 + i * 5) * (1 - muot(f, w(b, 6, "bình") - 2, w(b, 6, "bình") + 6, 0, 1)) , ...TO(92, i ? "#BE123C" : "#B45309") }}>{t}</div>
          <div style={{ position: "absolute", left: x + W + 22, top: yy + H / 2 - 48, opacity: muot(can, 0.6, 1, 0, 1), ...TO(92, i ? "#BE123C" : "#B45309") }}>{t.replace("−", "+")}</div></React.Fragment>; })}
        <Ng at={t6 + 3} x={1420} size={400} shirt={SKY} look="bob" mood="blank" moc={[[w(b, 6, "để"), "happy"]]} /><div style={{ position: "absolute", left: 100, top: DAT0, width: 1720, height: 6, borderRadius: 4, background: "#A8A29E", opacity: ti(f, t6) }} />
        <Note top={862}>quán B, triệu đồng · số minh hoạ</Note>
      </Phase>
      {/* máy tính làm hết */}
      <Phase from={t7} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<><Acc>Máy tính</Acc> làm hết</>} steps={[[w(b, 7, "bạn"), <>Bạn chỉ cần <Acc>đọc</Acc></>]]} />
        <Pop at={t7} kieu="moc" style={{ left: 260, top: 236 }}><svg width={760} height={600} style={{ display: "block", overflow: "visible" }}><rect width={760} height={600} rx={48} fill="#475569" /><path d="M640 0 H712 a48 48 0 0 1 48 48 V552 a48 48 0 0 1 -48 48 H640Z" fill="#1C1008" opacity={0.18} /><path d="M40 26 H520" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.3} /><rect x={48} y={54} width={664} height={168} rx={22} fill="#CDEFD9" /><rect x={48} y={54} width={664} height={24} rx={12} fill="#1C1008" opacity={0.1} /><text x={680} y={172} textAnchor="end" style={{ font: `800 88px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#064E3B">độ lệch chuẩn</text>{Array.from({ length: 12 }, (_, i) => { const on = Math.floor((f - t7) / 4), nh = (on * 5) % 12 === i && f < s(b, 7, 1.6); return <g key={i} transform={`translate(${48 + (i % 4) * 170} ${256 + Math.floor(i / 3.999) * 106 + (nh ? 8 : 0)})`}><rect y={nh ? -2 : 10} width={154} height={88} rx={18} fill="#1E293B" /><rect width={154} height={88} rx={18} fill={i === 11 ? AMBER : nh ? "#FDE68A" : "#E2E8F0"} /><text x={77} y={62} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}` }} fill={i === 11 ? "#fff" : "#334155"}>{["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "="][i]}</text></g>; })}</svg></Pop>
        <Ng at={t7 + 3} x={1180} size={460} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 7, "bạn"), "happy"]]} />
      </Phase>
      {/* hai thước kéo ra */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Quán A: <Acc c="#047857">200 nghìn</Acc></>} steps={[[t10, <>Gấp <Acc c={C.bad}>hơn mười lần</Acc></>], [t9, <>Quán B: <Acc c={C.bad}>hơn 2,5 triệu</Acc></>]]} />
        <Pop at={t8} kieu="moc" style={{ left: 100, top: 508 }}><svg width={1720} height={328} style={{ display: "block" }}>{[60, 860, 1640].map((x) => <path key={x} d={`M${x} 26 V66 Q${x} 78 ${x + 12} 78 L${x + 52} 26Z`} fill="#8A5A34" />)}<rect width={1720} height={28} rx={8} fill="#B7793C" /><rect y={18} width={1720} height={10} rx={5} fill="#1C1008" opacity={0.2} /></svg></Pop>
        <Pop at={t8} kieu="moc" style={{ left: 120, top: 508 - 238 }}><HopThuoc size={242} c="#34D399" chu="A" /></Pop><div style={{ transform: "none" }}><div style={{ position: "absolute", left: 356, top: 508 - 84, zIndex: 1, opacity: ti(f, t8 + 4, 3) }}><Thuoc l={lA * kA} day={76} c="#6EE7B7" /></div></div>
        <Chu at={t8 + 16} x={490} y={404} w={420} size={76} trai c="#047857">0,2 triệu</Chu>
        <Pop at={t8 + 4} kieu="moc" style={{ left: 120, top: DAT0 - 238, zIndex: 2 }}><HopThuoc size={242} c="#FB7185" chu="B" /></Pop><div style={{ position: "absolute", left: 356, top: DAT0 - 84, zIndex: 1, opacity: ti(f, t9, 3) }}><Thuoc l={lB * kB} day={76} c="#FDA4AF" /></div>
        <Chu at={t9 + 26} x={1580} y={DAT0 - 250} w={480} size={72} c={C.bad}>hơn 2,5 triệu</Chu>
        {Array.from({ length: 13 }, (_, i) => { const a = t10 - 4 + i * 2; return <Roi key={i} at={a} x={356 + i * 100} y={DAT0 - 84 - 62} cao={i > 8 ? 12 : 60} d={8} z={2}><div style={{ width: i === 12 ? 75 : 96, height: 56, borderRadius: 8, overflow: "hidden" }}><Thuoc l={i === 12 ? 75 : 96} day={56} c={i % 2 ? "#34D399" : "#6EE7B7"} /></div></Roi>; })}
        <Ng at={t8 + 6} x={1300} y={508 - 270} size={270} shirt={SKY} look="bob" mood="neutral" moc={[[t10, "worried"]]} />
        <Note top={862}>độ lệch chuẩn doanh thu ngày · số minh hoạ, thước vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Chừa bao nhiêu: sữa, tiền mặt, ca làm, chờ giao hàng ---------- */
const QuayGo: React.FC<{ x: number; w: number; at: number; h?: number }> = ({ x, w: W, at, h = 120 }) => <Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - h }}><svg width={W} height={h} style={{ display: "block" }}><rect x={14} y={20} width={W - 28} height={h - 20} fill="#B7793C" /><rect x={14} y={24} width={W - 28} height={20} fill="#1C1008" opacity={0.18} /><rect width={W} height={32} rx={10} fill="#D39A5B" /></svg></Pop>;
const DOT = [{ c: EMERALD, ph: [26.5, 27, 30, 33, 33.5], sd: 3 }, { c: ROSE, ph: [12, 15, 30, 45, 48], sd: 15 }];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9);
  const chua = w(b, 1, "chừa"), ngay = w(b, 2, "ngày"), vua = w(b, 2, "vừa"), het = w(b, 4, "hết"), do1 = w(b, 5, "đổ"), tien = w(b, 6, "nhiều"), goi = w(b, 6, "gọi"), ca = w(b, 6, "ca") > goi ? w(b, 6, "ca") : goi + 20;
  const PH = 25.4, X0 = 460;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Con số đó <Acc>để làm gì?</Acc></>} steps={[[t1, <>Biết <Acc>phải chừa bao nhiêu</Acc></>]]} />
        <Ng at={0} x={210} size={480} shirt={EMERALD} look="curly" mood="neutral" moc={[[t1 + 6, "happy"]]} />
        <Pop at={2} kieu="moc" style={{ left: 860, top: 232 }}><svg width={700} height={604} style={{ display: "block", overflow: "visible" }}><rect width={700} height={590} rx={34} fill="#64748B" /><rect x={30} y={590} width={90} height={14} fill="#334155" /><rect x={580} y={590} width={90} height={14} fill="#334155" /><rect x={34} y={34} width={632} height={522} rx={16} fill="#E0F2FE" /><path d="M34 34 H666 V74 H34Z" fill="#1C1008" opacity={0.08} /><rect x={34} y={286} width={632} height={18} fill="#94A3B8" /><rect x={34} y={540} width={632} height={18} fill="#94A3B8" /></svg>{[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 56 + i * 150, top: 342 }}><Milk k={0.92} size={146} /></div>)}</Pop>
        <Pop at={chua - 4} kieu="moc" style={{ left: 916, top: 288 }}><svg width={588} height={226} style={{ display: "block", overflow: "visible" }}><rect x={5} y={5} width={578} height={216} rx={20} fill={C.accSoft} opacity={0.6 + 0.3 * Math.sin(f / 7)} /><rect x={5} y={5} width={578} height={216} rx={20} fill="none" stroke={C.acc} strokeWidth={8} strokeDasharray="24 17" strokeLinecap="round" strokeDashoffset={-f * 0.8} /><text x={294} y={142} textAnchor="middle" style={{ font: `800 90px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.acc}>chừa mấy?</text></svg></Pop>
      </Phase>
      {/* quán A: năm hộp, hết đúng năm hộp */}
      <Phase from={t2} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Quán A nhập cho <Acc>5 triệu</Acc></>} steps={[[ngay - 2, <>Ngày nào cũng <Acc c="#047857">vừa</Acc></>]]} />
        <Ng at={t2} x={96} size={420} shirt={EMERALD} look="curly" mood="neutral" moc={[[vua - 6, "happy"]]} />
        <QuayGo x={530} w={1290} at={t2} />
        {[0, 1, 2, 3, 4].map((i) => { const d = (vua - ngay + 6) / 5, a = ngay - 6 + i * d; return <Roi key={i} at={t2 + 6 + i * 5} x={568 + i * 246} y={DAT0 - 116 - 296} cao={190}><Milk k={muot(f, a, a + d + 2, 0.94, 0.03)} size={220} /></Roi>; })}
        <Dau at={vua + 2} x={1000} y={500} size={120} c={C.ok}>VỪA ĐỦ</Dau>
        <Note top={862}>tình huống minh hoạ · mỗi chai sữa cho 1 triệu tiền hàng</Note>
      </Phase>
      {/* quán B: hôm thiếu bốn hộp, hôm thừa ba hộp rưỡi */}
      <Phase from={t3} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Quán B cũng nhập <Acc>5 triệu</Acc></>} steps={[[t5, <>Ngày 1,5 triệu: <Acc c={C.bad}>đổ bỏ</Acc></>], [t4, <>Ngày 9 triệu: <Acc c={C.bad}>hết giữa buổi</Acc></>]]} />
        <Ng at={t3} x={96} size={400} shirt={ROSE} look="bun" mood="neutral" moc={[[het - 4, "worried"]]} />
        <QuayGo x={520} w={980} at={t3} />
        {[0, 1, 2, 3].map((i) => <Khi key={i} tu={het - 4 + i * 3} den={t5 - 2}><svg width={150} height={210} viewBox="0 0 100 140" style={{ position: "absolute", left: 650 + i * 188, top: 292 }}><path d="M32 6 H68 V16 L82 42 V126 a7 7 0 0 1 -7 7 H25 a7 7 0 0 1 -7 -7 V42 L32 16Z" fill="#FEE2E2" stroke={C.bad} strokeWidth={4} strokeDasharray="10 7" strokeLinecap="round" /><text x={50} y={104} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}` }} fill={C.bad}>?</text></svg></Khi>)}
        {[0, 1, 2, 3, 4].map((i) => { const x = 556 + i * 188, y = DAT0 - 116 - 214, d = (het + 8 - t4) / 5, a = t4 + 4 + i * d, m1 = muot(f, a, a + d + 2, 0.94, 0.03), day = muot(f, t5 - 10, t5 + 2, 0, 1), con = [0.03, 0.47, 0.94, 0.94, 0.94][i], m2 = muot(f, t5 + 6 + i * 6, t5 + 16 + i * 6, 0.94, con), q = do1 - 2 + (4 - i) * 5, k = i ? muot(f, q, q + 18, 0, 1) : 0; return <Roi key={i} at={t3 + 5 + i * 4} x={0} y={0} cao={150} z={k > 0 && k < 1 ? 4 : 2}><div style={{ transform: `translate(${x + (1590 - x) * k}px, ${y + (590 - y) * k - Math.sin(k * Math.PI) * 170}px) rotate(${k * 118}deg) scale(${1 - 0.45 * k})`, transformOrigin: "50% 50%", width: 158, opacity: 1 - muot(k, 0.88, 1, 0, 1) }}><Milk k={f < t5 - 10 ? m1 : f < t5 + 6 ? 0.03 + 0.91 * day : m2} size={158} /></div></Roi>; })}
        <Khi den={t5 - 4}><Ng at={t4 - 2} x={1520} size={300} shirt={SKY} look="bob" mood="neutral" moc={[[het, "worried"]]} /><Bong at={het} x={1490} y={410} size={52} duoi="phai">Hết sữa!</Bong></Khi>
        <Pop at={t5 - 2} kieu="moc" style={{ left: 1530, top: DAT0 - 330 }}><ThungRac size={286} mo={muot(f, do1 - 12, do1, 0, 1)} /></Pop>
        <Note top={862}>tình huống minh hoạ · mỗi chai sữa cho 1 triệu tiền hàng</Note>
      </Phase>
      {/* két tiền dày hơn, người làm theo ca */}
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Nên để dành <Acc>nhiều tiền mặt</Acc></>} steps={[[w(b, 6, "thay") - 2, <>…thay vì <Acc c={C.bad}>thuê cố định</Acc></>], [goi - 2, <>…và gọi người <Acc>theo ca</Acc></>]]} />
        <Pop at={t6} kieu="moc" style={{ left: 100, top: DAT0 - 560 }}><svg width={500} height={560} style={{ display: "block", overflow: "visible" }}><rect x={40} y={534} width={80} height={26} fill="#1E293B" /><rect x={380} y={534} width={80} height={26} fill="#1E293B" /><rect width={500} height={540} rx={34} fill="#475569" /><rect x={42} y={42} width={416} height={456} rx={14} fill="#1E293B" /><path d="M430 0 H466 a34 34 0 0 1 34 34 V506 a34 34 0 0 1 -34 34 H458 V42 H430Z" fill="#1C1008" opacity={0.2} /><path d="M34 18 H330" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.3} /></svg></Pop>
        {Array.from({ length: 7 }, (_, i) => <Roi key={i} at={i < 2 ? t6 + 6 + i * 4 : tien - 4 + (i - 2) * 6} x={176} y={DAT0 - 62 - 60 * (i + 1) + 4} cao={i < 2 ? 160 : 60 + (6 - i) * 40} z={2}><ToTien w={348} /></Roi>)}
        <Ng at={t6 + 2} x={612} size={350} shirt={ROSE} look="bun" mood="neutral" moc={[[tien + 26, "happy"]]} />
        <Pop at={t6 + 4} kieu="xoay" style={{ left: 1266, top: 226 }}><svg width={232} height={232} viewBox="-116 -116 232 232" style={{ display: "block" }}><circle r={112} fill={C.acc} /><circle r={92} fill="#fff" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-4} y={-84} width={8} height={i % 3 ? 12 : 22} rx={3} fill="#57504A" transform={`rotate(${i * 30})`} />)}<path d="M0 6 V-50" stroke={C.ink} strokeWidth={12} strokeLinecap="round" transform={`rotate(${210 + muot(f, goi, t7 - 8, 0, 300)})`} /><path d="M0 8 V-72" stroke={C.bad} strokeWidth={8} strokeLinecap="round" transform={`rotate(${muot(f, goi, t7 - 8, 0, 3600)})`} /><circle r={11} fill={C.ink} /></svg></Pop>
        {(["ca sáng", "ca trưa", "ca tối"] as const).map((t, i) => { const a = goi + 4 + i * 16; return <React.Fragment key={t}><Ng at={t6 + 6 + i * 3} x={984 + i * 284} size={272} shirt={[AMBER, EMERALD, SKY][i]} look={(["short", "long", "curly"] as const)[i]} mood="blank" moc={[[a, "happy"]]} /><div style={{ position: "absolute", left: 984 + i * 284, top: DAT0 - 68, width: 272, textAlign: "center", zIndex: 3 }}><div style={{ opacity: ti(f, t6 + 12 + i * 3) * (1 - ti(f, a - 4, 6)) }}><The size={48} c="#78716C" bg="#E7E5E4">cố định</The></div><div style={{ position: "absolute", left: 0, right: 0, top: 0 }}><Pop at={a} kieu="xoay" style={{ left: 0, right: 0, top: 0, textAlign: "center" }}><The size={48} c="#fff" bg={C.acc}>{t}</The></Pop></div></div></React.Fragment>; })}
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* giao hàng: cùng trung bình 30 phút */}
      <Phase from={t7}>
        <Dau0 at={t7} size={88} base={<><Acc>Giao hàng</Acc> cũng vậy</>} steps={[[t9, <>Lệch 15 phút: <Acc c={C.bad}>đứng ngóng</Acc></>], [t8, <>Lệch 3 phút: <Acc c="#047857">yên tâm</Acc></>]]} />
        {DOT.map(({ c, ph, sd }, j) => { const y = j ? DAT0 : 524, a = j ? t9 : t8, lech = w(b, j ? 9 : 8, "lệch"), ba = w(b, j ? 9 : 8, "30"), xe = muot(f, a - (j ? 0 : 30), lech + 10, X0 - 30, 1690), k = muot(f, lech, lech + 14, 0, 1); return <React.Fragment key={j}>
          <Pop at={t7 + j * 5} kieu="moc" style={{ left: 100, top: y - 26 }}><svg width={1720} height={30} style={{ display: "block", overflow: "visible" }}><rect width={1720} height={26} rx={9} fill="#44403C" /><path d="M330 13 H1700" stroke="#FDE68A" strokeWidth={5} strokeDasharray="34 26" /></svg></Pop>
          <div style={{ position: "absolute", left: X0 + (30 - sd * k) * PH, top: y - 214, width: 2 * sd * k * PH, height: 188, borderRadius: 18, background: c, opacity: 0.24 * ti(f, lech) }} />
          <Khi tu={ba - 4}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${X0 + 30 * PH} ${y - 26} V${y - 252}`} stroke={C.ink} strokeWidth={10} strokeLinecap="round" /></svg></Khi>
          <Pop at={ba - 4} kieu="moc" style={{ left: X0 + 30 * PH - 5, top: y - 296, zIndex: 3 }}><div style={{ background: C.ink, borderRadius: "0 16px 16px 0", padding: "2px 24px 8px", whiteSpace: "nowrap", ...TO(56, "#fff") }}>30 phút</div></Pop>
          {ph.map((m, i) => <Roi key={i} at={lech + 4 + i * 4} x={X0 + m * PH - 38} y={y - 26 - 62 - (j === 0 && i % 2 ? 60 : 0)} cao={90} d={9}><Thung size={76} c={j ? "#FB7185" : "#34D399"} /></Roi>)}
          <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: (j ? ti(f, t9) : ti(f, t8 - 30)) * (1 - muot(xe, 1540, 1680, 0, 1)) }}><div style={{ position: "absolute", left: 0, top: y - 26 - 168, transform: `translateX(${xe - 60}px)` }}><XeMay w={196} lan={xe} c={c} ao={j ? AMBER : SKY} mood={j ? "worried" : "happy"} /></div></div>
          <Ng at={t7 + 2 + j * 5} x={112} y={y - 26 - 246} size={250} shirt={j ? C.acc : SKY} look={j ? "long" : "bob"} mood="neutral" moc={[[lech + 6, j ? "worried" : "happy"]]} />
          <Chu at={lech} x={X0 + (30 + sd) * PH + (j ? -790 : 60)} y={j ? y - 296 : y - 150} w={460} size={72} trai c={j ? C.bad : "#047857"}>lệch {sd} phút</Chu></React.Fragment>; })}
        <Note top={862}>mỗi thùng một chuyến, đặt đúng phút tới nơi · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Một đơn lạc đường kéo cả con số · tàu lượn mùa lễ hội ---------- */
const MUA = [30, 32, 28, 34, 95, 100, 36, 30, 33, 29, 92, 98];
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const keo = muot(f, 26, t1 + 4, 0, 330), M = 8.1, X = (m: number) => 180 + m * M, lac = muot(f, t3 + 2, w(b, 3, "vì") + 14, 0, 1), xl = X(5) + (X(180) - X(5)) * lac, phut = 5 + 175 * lac;
  const nhay = w(b, 4, "nhảy"), kim = 1 + 16 * Math.min(1.12, swing(f, nhay, 9, 60)), so = Math.round(muot(f, nhay, nhay + 26, 1, 17)), roi = ti(f, t5, 10) * (1 - ti(f, t6 - 4, 10));
  const h = deo(MUA.map((v) => 40 + v * 3.7), 170, 144), cx = muot(f, t9 - 4, 846, 240, 1700), hx = Math.max((h(cx - 68) + h(cx + 68)) / 2, h(cx) - 10), gx = (v: number) => (-180 + v * 9) * (Math.PI / 180);
  const diem = (i: number): [number, number] => i === 62 ? [62, 180] : [i, 5 + ((i * 7) % 5 - 2) * 0.6];
  return (
    <>
      {/* con số bị kéo */}
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Con số này <Acc c={C.bad}>cũng bị kéo</Acc></>} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${keo}px)` }}><Pop at={0} kieu="moc" style={{ left: 110, top: 300 }}><svg width={720} height={536} style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${muot(f, 24, 44, 0, 5) + Math.sin(f / 5) * 0.7 * muot(f, 24, 44, 0, 1)} 360 440)`}><rect x={40} y={20} width={600} height={400} rx={34} fill={C.acc} /><path d="M540 20 H606 a34 34 0 0 1 34 34 V386 a34 34 0 0 1 -34 34 H540Z" fill="#1C1008" opacity={0.17} /><path d="M76 48 H440" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.35} /><text x={330} y={196} textAnchor="middle" style={{ font: `800 112px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">độ lệch</text><text x={330} y={322} textAnchor="middle" style={{ font: `800 112px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">chuẩn</text></g><rect x={10} y={430} width={680} height={34} rx={12} fill="#57504A" />{[110, 590].map((x) => <g key={x} transform={`translate(${x} 488)`}><circle r={48} fill="#292524" /><circle r={24} fill="#D6D3D1" /><path d="M-20 0 H20 M0 -20 V20" stroke="#78716C" strokeWidth={6} transform={`rotate(${(keo / 48) * 57.3})`} /></g>)}</svg></Pop>
          <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 12) }}><path d={`M800 748 Q880 ${748 + 40 * (1 - muot(f, 18, 30, 0, 1))} 960 752`} stroke="#A3917B" strokeWidth={11} fill="none" /></svg>
          <Pop at={6} kieu="moc" style={{ left: 940, top: DAT0 - 286 }}><XeTai size={550} lan={keo} c={C.bad} /></Pop></div>
      </Phase>
      {/* trăm đơn, một đơn lạc */}
      <Phase from={t1} to={t4 - 2}>
        <Dau0 at={t1} size={88} base={<><Acc>100</Acc> đơn giao</>} steps={[[w(b, 3, "vì") - 2, <>Một đơn 3 tiếng: <Acc c={C.bad}>lạc đường</Acc></>], [t3, <>Một đơn <Acc c={C.bad}>ba tiếng</Acc></>], [t2, <>99 đơn <Acc c="#0369A1">khoảng 5 phút</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: DAT0 - 74, width: 1720, height: 74, borderRadius: 14, background: "#44403C", opacity: ti(f, t1) }}><div style={{ position: "absolute", left: 20, right: 20, top: 8, height: 5, backgroundImage: "repeating-linear-gradient(90deg,#FDE68A 0 40px,transparent 40px 70px)" }} />{([[5, "5 phút"], [60, "1 giờ"], [120, "2 giờ"], [180, "3 giờ"]] as const).map(([m, t]) => <div key={t} style={{ position: "absolute", left: X(m) - 100 - 100, width: 200, top: 16, textAlign: "center", ...TO(44, "#fff") }}>{t}</div>)}</div>
        {Array.from({ length: 99 }, (_, i) => { const c = i % 9, r = Math.floor(i / 9), a = t1 + 2 + i * 0.32; return f < a ? null : <div key={i} style={{ position: "absolute", left: 108 + c * 44, top: DAT0 - 74 - (r + 1) * 36, opacity: ti(f, a, 4), transform: `translateY(${-nay(f, a, 9) * 60}px)` }}><svg width={42} height={35}><rect width={42} height={34} rx={5} fill={pha(f, t2, "#D9A066", SKY)} /><rect x={30} width={12} height={34} rx={5} fill="#1C1008" opacity={0.16} /><rect x={17} width={8} height={34} fill="#fff" opacity={0.4} /></svg></div>; })}
        <Khi den={t3 - 2}><Pop at={t1 + 6} kieu="moc" style={{ left: 1090, top: DAT0 - 74 - 484 }}><Quan c={SKY} n="phở" size={522} /></Pop></Khi>
        <Chu at={t2} x={528} y={440} w={460} size={96} trai c="#0369A1">99 đơn</Chu>
        <Khi tu={t3 - 2}>{[[800, 250, 0], [1040, 300, 1], [1220, 200, 2], [1430, 330, 0]].map(([x, hh, l], i) => <Pop key={x} at={t3 + i * 4} kieu="moc" style={{ left: x, top: DAT0 - 74 - hh }}><Cay h={hh} loai={l} gio={Math.sin(f / 20 + i) * 1.3} /></Pop>)}
          <Pop at={t3 + 12} kieu="moc" style={{ left: 1716, top: DAT0 - 74 - 330 }}><svg width={110} height={330} style={{ display: "block", overflow: "visible" }}><rect x={44} y={20} width={20} height={310} fill="#8A5A34" /><path d="M-70 14 H70 L104 48 L70 82 H-70Z" fill={AMBER} /><text x={10} y={68} textAnchor="middle" style={{ font: `800 56px ${DISPLAY}` }} fill="#451A03">???</text></svg></Pop>
          <div style={{ position: "absolute", left: 0, top: DAT0 - 74 - 224, zIndex: 3, transform: `translateX(${xl - 150}px)` }}><XeMay w={260} lan={xl} c={C.bad} ao="#44403C" mood={lac > 0.5 ? "worried" : "neutral"} /></div>
          <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translateX(${Math.min(1420, xl - 200)}px)`, width: 360, textAlign: "center" }}><div style={{ position: "absolute", left: 0, top: 282, width: 360, ...TO(100, C.bad), fontVariantNumeric: "tabular-nums" }}>{Math.floor(Math.round(phut) / 60)}:{String(Math.round(phut) % 60).padStart(2, "0")}</div></div></Khi>
        <Note top={862}>mỗi hộp một đơn · số minh hoạ</Note>
      </Phase>
      {/* kim đồng hồ nhảy */}
      <Phase from={t4} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Độ lệch chuẩn: <Acc>1 phút</Acc></>} steps={[[t6, <>Thật ra <Acc>chỉ có một đơn</Acc></>], [t5, <>Tưởng cả shop <Acc c={C.bad}>loạn hết</Acc></>], [nhay - 2, <>…nhảy vọt lên <Acc c={C.bad}>17 phút</Acc></>]]} />
        <Pop at={t4} kieu="moc" style={{ left: 100, top: 262 }}><svg width={760} height={574} style={{ display: "block", overflow: "visible" }}><path d="M20 574 V390 A360 360 0 0 1 740 390 V574Z" fill="#334155" /><path d="M620 120 A360 360 0 0 1 740 390 V574 H620Z" fill="#1C1008" opacity={0.18} /><path d="M56 390 A324 324 0 0 1 704 390Z" fill="#fff" /><path d="M100 390 A280 280 0 0 1 238 149" stroke="#34D399" strokeWidth={42} fill="none" /><path d="M238 149 A280 280 0 0 1 522 149" stroke="#FBBF24" strokeWidth={42} fill="none" /><path d="M522 149 A280 280 0 0 1 660 390" stroke="#F43F5E" strokeWidth={42} fill="none" />{[0, 5, 10, 15, 20].map((v) => <text key={v} x={380 + Math.cos(gx(v)) * 218} y={388 + Math.sin(gx(v)) * 212 + (v % 20 ? 16 : -8)} textAnchor="middle" style={{ font: `800 48px ${DISPLAY}` }} fill={C.ink}>{v}</text>)}<g transform={`rotate(${kim * 9 - 90} 380 390)`}><path d="M364 390 L380 134 L396 390Z" fill={C.ink} /></g><circle cx={380} cy={390} r={34} fill={C.ink} /><circle cx={380} cy={390} r={13} fill="#94A3B8" /><rect x={150} y={438} width={460} height={118} rx={20} fill="#0F172A" /></svg><div style={{ position: "absolute", left: 150, top: 438, width: 460, height: 118, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, ...TO(92, pha(f, nhay, "#6EE7B7", "#FB7185")), fontVariantNumeric: "tabular-nums" }}>{so}<span style={{ fontSize: 60 }}>phút</span></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${Math.sin(f * 1.3) * 7 * roi}px)` }}><QuanO x={950} at={t4 + 4} c={SKY} n="phở" size={500} /><Khi tu={t5} den={t6 + 4}><Pop at={t5} kieu="moc" style={{ left: 1120, top: 240 }}><Coi size={170} sang f={f} /></Pop></Khi></div>
        <Khi den={t6 + 2}><Ng at={t4 + 8} x={1480} size={320} shirt="#44403C" tie mood="neutral" moc={[[t5, "worried"]]} /></Khi>
        <Khi tu={t6}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d="M1610 226 H1670 L1816 836 H1450Z" fill="#FDE68A" opacity={0.6} /></svg><Pop at={t6} kieu="moc" style={{ left: 1476, top: DAT0 - 266 }}><XeMay w={310} c={C.bad} ao="#44403C" mood="worried" /></Pop><Pop at={w(b, 6, "một")} kieu="moc" style={{ left: 1480, top: 430, width: 320, textAlign: "center" }}><The size={72} c={C.bad}>1 đơn</The></Pop></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* vẽ ra nhìn */}
      <Phase from={t7} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Trước khi tin nó…</>} steps={[[w(b, 7, "vẽ") - 2, <>…<Acc>vẽ từng đơn</Acc> ra nhìn</>]]} />
        <Pop at={t7} kieu="moc" style={{ left: 590, top: 236 }}><svg width={1230} height={600} style={{ display: "block", overflow: "visible" }}><path d="M180 480 L130 600 M1050 480 L1100 600" stroke="#8A5A34" strokeWidth={24} strokeLinecap="round" /><rect width={1230} height={520} rx={24} fill="#B98350" /><rect x={22} y={22} width={1186} height={476} rx={12} fill="#fff" /><path d="M200 56 V430 H1180" stroke="#57504A" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={180} y={94} textAnchor="end" style={{ font: `800 46px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink2}>3 giờ</text><text x={180} y={430} textAnchor="end" style={{ font: `800 46px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink2}>5 phút</text><text x={690} y={484} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink2}>từng đơn một</text>
          {Array.from({ length: 100 }, (_, i) => { const [a, m] = diem(i), at = w(b, 7, "vẽ") + 2 + i * 0.55, x = 226 + a * 9.5, y = 424 - m * 1.93; return <circle key={i} cx={x} cy={y - nay(f, at, 7) * 30} r={i === 62 ? 17 : 8.5} fill={i === 62 ? C.bad : SKY} opacity={ti(f, at, 4)} />; })}
          <circle cx={226 + 62 * 9.5} cy={77} r={42} fill="none" stroke={C.bad} strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, w(b, 7, "nhìn") - 4, w(b, 7, "nhìn") + 14, 1, 0)} strokeLinecap="round" opacity={ti(f, w(b, 7, "nhìn") - 4, 3)} transform={`rotate(-90 ${226 + 62 * 9.5} 77)`} /></svg></Pop>
        <Chu at={w(b, 7, "nhìn") + 8} x={1625} y={284} w={320} size={72} c={C.bad}>đây rồi!</Chu>
        <Ng at={t7} x={96} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 7, "nhìn"), "happy"]]} chi={nhac(f, w(b, 7, "vẽ") - 4, t8 - 16)} z={2} />
        <Note top={862}>100 đơn giao · số minh hoạ</Note>
      </Phase>
      {/* tàu lượn: lên xuống nhưng biết trước */}
      <Phase from={t8}>
        <Dau0 at={t8} size={88} base={<>Lệch nhiều <Acc>chưa chắc xấu</Acc></>} steps={[[t10, <>Quan trọng là <Acc>biết trước</Acc></>], [w(b, 9, "lên") - 2, <>Lên xuống là <Acc>chuyện thường</Acc></>], [t9, <>Quán bán <Acc>mùa lễ hội</Acc></>]]} />
        <Dat y={DAT0} />
        <Pop at={t8} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><svg width={1920} height={DAT0} style={{ display: "block", overflow: "visible" }}>{MUA.map((v, i) => { const x = 170 + i * 144, y = DAT0 - h(x); return <g key={i}><path d={`M${x} ${y} V${DAT0}`} stroke="#C4B5FD" strokeWidth={14} />{i < 11 && <path d={`M${x} ${DAT0 - 10} L${x + 144} ${DAT0 - Math.min(h(x + 144), 150) + 14}`} stroke="#DDD6FE" strokeWidth={8} />}</g>; })}{[0, 16].map((d) => <path key={d} d={`M${Array.from({ length: 133 }, (_, i) => { const x = 130 + i * 12.65; return `${x} ${DAT0 - h(x) + d}`; }).join(" L")}`} stroke={d ? "#5B21B6" : C.acc} strokeWidth={d ? 8 : 14} fill="none" strokeLinejoin="round" />)}{MUA.map((v, i) => <g key={i} transform={`translate(${170 + i * 144} ${DAT0 - 48})`}><circle r={38} fill={v > 60 ? AMBER : "#fff"} stroke={v > 60 ? "#B45309" : "#C4B5FD"} strokeWidth={6} /><text y={16} textAnchor="middle" style={{ font: `800 44px ${DISPLAY}`, letterSpacing: "-.04em" }} fill={v > 60 ? "#fff" : C.ink}>{i + 1}</text></g>)}</svg></Pop>
        {[4.5, 10.5].map((i, j) => <Pop key={i} at={w(b, 9, "lễ") - 6 + j * 6} kieu="treo" style={{ left: 170 + i * 144 - 95, top: 520, width: 190 }}><div style={{ background: C.bad, borderRadius: 18, padding: "8px 0 14px", textAlign: "center", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.15)", ...TO(58, "#FEF3C7") }}>mùa<br />lễ hội</div></Pop>)}
        <div style={{ position: "absolute", left: cx - 120, top: DAT0 - hx - 178, zIndex: 3, opacity: ti(f, t8 + 6), transform: `rotate(${(Math.atan2(h(cx - 68) - h(cx + 68), 136) * 180) / Math.PI}deg)`, transformOrigin: "50% 96%" }}><div style={{ position: "absolute", left: 6, top: 0 }}><Person size={126} shirt={ROSE} look="bun" mood="happy" /></div><div style={{ position: "absolute", left: 112, top: 0 }}><Person size={126} shirt={SKY} look="bob" mood="happy" /></div><svg width={240} height={176} style={{ position: "relative", display: "block", overflow: "visible" }}><path d="M0 96 H214 Q246 100 240 132 L232 156 H14 Q0 156 0 140Z" fill={AMBER} /><path d="M0 130 H240 L232 156 H14 Q0 156 0 140Z" fill="#1C1008" opacity={0.17} /><path d="M16 108 H180" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.45} />{[52, 188].map((x) => <circle key={x} cx={x} cy={158} r={16} fill="#292524" />)}</svg></div>
        <Note top={862}>doanh thu 12 tháng · hình minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const t3 = s(b, 3), t5 = s(b, 5);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 330, top: 130, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 40, height: 600, boxSizing: "border-box" }}>
          <Pop at={w(b, 0, "doanh")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu trung bình mỗi ngày của từng quán, kèm độ lệch chuẩn</UserBubble></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative", marginTop: 34, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, padding: "10px 40px" }}>{[["quán", "trung bình", "độ lệch chuẩn"], ["Quán A", "5,0 triệu", "0,2 triệu"], ["Quán B", "5,0 triệu", "2,55 triệu"]].map((r, i) => <div key={i} style={{ display: "flex", alignItems: "center", height: 104, borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} 38px ${FONT}`, color: i ? C.ink : C.ink3 }}><span style={{ width: 300 }}>{r[0]}</span><span style={{ width: 340 }}>{r[1]}</span><span style={{ width: 270, color: i === 2 ? C.bad : undefined }}>{r[2]}</span>{i > 0 && <Pop at={s(b, 2) + i * 8} style={{ position: "relative" }}><Tag color={i === 1 ? C.ok : C.bad} bg={i === 1 ? "#ECFDF5" : "#FEF2F2"} size={34}>{i === 1 ? "êm" : "xóc"}</Tag></Pop>}</div>)}</Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={810}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 660, boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vẽ doanh thu từng ngày của quán B</UserBubble></div></div></AppWindow></Pop>
        <Phase from={t3 + 10}><Dots d={DB} c={C.acc} x={420} W={1080} top={320} H={400} at={(i) => t3 + 12 + i * 3} mean={w(b, 4, "đường")} /></Phase>
        <Pop at={w(b, 4, "đường")} style={{ left: 1370, top: 548 }}><Tag color={C.ink2} bg={C.bg2} size={28}>trung bình 5</Tag></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Pop at={t5} style={{ left: 420, top: 260 }}><Person size={420} shirt={ROSE} look="curly" mood="happy" /></Pop><Pop at={t5 + 6} style={{ left: 930, top: 270, width: 780, background: C.accSoft, color: C.accInk, borderRadius: 26, padding: "30px 40px", boxSizing: "border-box", font: `700 46px/1.35 ${FONT}` }}>“Hôm đó cúp điện mà anh.”</Pop><Pop at={s(b, 6)} style={{ left: 930, top: 460, width: 800, font: `800 64px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Con số chỉ đường,<br /><Acc>hỏi thăm là việc của mình</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05. Hỏi thêm đúng một câu ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), hoi = w(b, 0, "nó"), k = muot(f, hoi + 4, hoi + 30, 0, 1), goc = Math.sin((f - hoi) / 8.5) * 24 * k, mat = w(b, 1, "mất");
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Ai đưa bạn <Acc>số trung bình</Acc></>} steps={[[hoi, <>Nó <Acc>xê dịch cỡ nào?</Acc></>], [w(b, 0, "hỏi"), <>…hỏi thêm <Acc>đúng một câu</Acc></>]]} />
        <Ng at={0} x={1440} size={380} shirt="#44403C" tie mood="happy" moc={[[hoi + 8, "blank"]]} />
        <Pop at={3} kieu="moc" style={{ left: 640, top: 0, width: 760, height: DAT0 }}><svg width={760} height={DAT0} style={{ display: "block", overflow: "visible" }}><path d="M60 250 L30 836 M700 250 L730 836" stroke="#A8703A" strokeWidth={26} strokeLinecap="round" /><rect x={30} y={232} width={700} height={38} rx={14} fill="#B7793C" /><rect x={30} y={256} width={700} height={14} rx={7} fill="#1C1008" opacity={0.2} /><path d="M380 270 V800" stroke="#A8A29E" strokeWidth={6} strokeDasharray="16 14" opacity={k} />
          <g transform={`rotate(${goc} 380 262)`}><path d="M380 262 L300 440 M380 262 L460 440" stroke="#57504A" strokeWidth={9} /><rect x={196} y={436} width={368} height={260} rx={28} fill={C.acc} /><path d="M480 436 H536 a28 28 0 0 1 28 28 V668 a28 28 0 0 1 -28 28 H480Z" fill="#1C1008" opacity={0.17} /><path d="M226 460 H430" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.4} /><text x={380} y={540} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#DDD6FE">trung bình</text><text x={380} y={646} textAnchor="middle" style={{ font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">5 triệu</text></g><circle cx={380} cy={262} r={15} fill="#292524" /></svg></Pop>
        <Ng at={2} x={100} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[hoi, "happy"]]} raise={nhac(f, w(b, 0, "hỏi"), hoi - 4)} />
        <Bong at={hoi} x={124} y={300} size={54}>Nó xê dịch<br />cỡ nào?</Bong>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t1} to={t2 - 2}>
        <Dau0 at={t1} size={88} base={<>Một câu, <Acc>phân biệt được ngay</Acc></>} />
        <div style={{ position: "absolute", left: 100, top: 232, clipPath: `inset(0 ${50 - muot(f, t1 - 1, t1 + 23, 3, 50)}% round 34px)` }}><div style={{ position: "relative", width: 1720, height: 604, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#1E2455,#3A418A)" }}><svg width={1720} height={604} style={{ position: "absolute" }}>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 263) % 1700 + 10} cy={(i * 97) % 330 + 16} r={3 + (i % 3)} fill="#fff" opacity={0.45 + 0.45 * Math.sin(f / 12 + i * 2)} />)}<path d="M890 60 A56 56 0 1 0 946 144 A46 46 0 1 1 890 60Z" fill="#FDE68A" /><rect y={540} width={1720} height={64} fill="#141A40" /><path d="M0 572 H1720" stroke="#FDE68A" strokeWidth={6} strokeDasharray="50 36" opacity={0.7} /></svg>
          <div style={{ position: "absolute", left: 120, top: 70 }}><Quan c={EMERALD} n="A" size={510} night sleep /></div><div style={{ position: "absolute", left: 1090, top: 70 }}><Quan c={ROSE} n="B" size={510} night /></div>
          <Ng at={mat - 6} x={1200} y={300} size={128} shirt={ROSE} look="bun" mood="worried" /></div></div>
        <Pop at={w(b, 1, "ngủ")} kieu="moc" style={{ left: 752, top: 470, width: 330 }}><The size={66} c="#047857" w={320}>ngủ ngon</The></Pop>
        <Pop at={mat} kieu="moc" style={{ left: 852, top: 620, width: 330 }}><The size={66} c={C.bad} w={320}>mất ngủ</The></Pop>
      </Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Từng ngày" },
  "02": { S: B02, tag: "Đo độ văng" },
  "03": { S: B03, tag: "Để làm gì" },
  "04": { S: B04, tag: "Coi chừng" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_LECH = LV.total;
export const LongLech = LV.Video;
