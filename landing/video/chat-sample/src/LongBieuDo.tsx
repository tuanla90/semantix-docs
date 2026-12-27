import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bong, Dat, Dau, Quan, Roi, Ten, Thung, ThungRac } from "./vat";
import { ti, Moc, Khi, pha } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng, Tui, Mac, Go, May0 } from "./canh";
import TJ from "../../videos/chon-dung-bieu-do/timings.json";
import BJ from "../../videos/chon-dung-bieu-do/beats.json";
/* BẢN DÀI "Chọn đúng biểu đồ" (slug chon-dung-bieu-do). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Sáu kênh 26/23/18/14/11/8 = 100% (minh hoạ). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "chon-dung-bieu-do");
([["hai mươi sáu phần trăm", "26%"], ["hai mươi ba", "23%"], ["bảy mươi phần trăm", "70%"], ["Chín mươi tám", "98"], ["chín mươi bảy", "97"], ["một trăm", "100"], ["mười hai tháng", "12 tháng"], ["Mười hai tháng", "12 tháng"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/* ---------- đồ dùng riêng của bài ---------- */
const TOI = "#1C1008";
const CH: [string, number, string][] = [["Shopee", 26, "#7C3AED"], ["TikTok", 23, SKY], ["Cửa hàng", 18, EMERALD], ["Website", 14, AMBER], ["Zalo", 11, ROSE], ["Khác", 8, "#94A3B8"]];
const DO = (t: string) => <Acc c={C.bad}>{t}</Acc>, XANH = (t: string) => <Acc c="#047857">{t}</Acc>;
/** vật lớn mọc lên từ chân, chậm và đằm */
const Len: React.FC<{ at: number; d?: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, d = 18, style, children }) => { const f = useCurrentFrame(), k = muot(f, at, at + d, 0, 1); return f < at ? null : <div style={{ position: "absolute", ...style, transform: `scaleY(${k + 0.025 * Math.sin(k * Math.PI)})`, transformOrigin: "50% 100%", opacity: ti(f, at, 8) }}>{children}</div>; };
const Hien: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => k <= 0 ? null : <div style={{ position: "absolute", left: 0, top: 0, opacity: k }}>{children}</div>;
/** một miếng bánh nhìn từ trên: góc đúng theo phần trăm (a → a+v, tính từ 12 giờ) */
const Mieng: React.FC<{ R: number; a: number; v: number; c: string; nen?: boolean }> = ({ R, a, v, c }) => {
  const g = (p: number) => (p / 100) * Math.PI * 2 - Math.PI / 2, P = (r: number, p: number) => `${r * Math.cos(g(p))} ${r * Math.sin(g(p))}`, L = v > 50 ? 1 : 0, quat = (r: number) => `M0 0 L${P(r, a)} A${r} ${r} 0 ${L} 1 ${P(r, a + v)}Z`, n = Math.max(1, Math.round((v / 100) * 26));
  return <g><path d={quat(R)} fill="#E8B878" /><path d={quat(R * 0.93)} fill={c} /><path d={`M${P(R * 0.93, a)} A${R * 0.93} ${R * 0.93} 0 ${L} 1 ${P(R * 0.93, a + v)} L${P(R * 0.8, a + v)} A${R * 0.8} ${R * 0.8} 0 ${L} 0 ${P(R * 0.8, a)}Z`} fill={TOI} opacity={0.1} />
    {Array.from({ length: n }, (_, i) => { const p = a + ((i + 0.5) / n) * v; return <g key={i} transform={`translate(${P(R * 0.86, p)})`}><circle r={R * 0.066} fill="#fff" /><circle r={R * 0.035} cx={-R * 0.012} cy={-R * 0.012} fill={i % 3 ? "#FCE7F3" : "#F43F5E"} /></g>; })}
    <path d={`M${P(R, a)} L0 0 L${P(R, a + v)}`} fill="none" stroke="#FFF8EC" strokeWidth={R * 0.022} strokeLinejoin="round" /></g>;
};
/** bánh kem trên đĩa, tâm (x,y); tach = khoảng tách của từng miếng */
const Banh: React.FC<{ R: number; d: [string, number, string][]; k?: number; tach?: (i: number) => number; mo?: (i: number) => number; dia?: number }> = ({ R, d, k = 1, tach = () => 0, mo = () => 1, dia = 1 }) => { let a = 0; return <svg width={R * 2.4} height={R * 2.4} viewBox={`${-R * 1.2} ${-R * 1.2} ${R * 2.4} ${R * 2.4}`} style={{ position: "absolute", left: -R * 1.2, top: -R * 1.2, overflow: "visible" }}><g opacity={dia}><circle r={R * 1.14} cy={R * 0.03} fill={TOI} opacity={0.14} /><circle r={R * 1.12} fill="#F1EEEA" /><circle r={R * 1.04} fill="#E2DDD7" /></g>{d.map(([t, v0, c], i) => { const v = v0 * k, a0 = a; a += v; const m = ((a0 + v / 2) / 100) * Math.PI * 2 - Math.PI / 2, q = tach(i); return v < 0.05 ? null : <g key={t} opacity={mo(i)} transform={`translate(${Math.cos(m) * q} ${Math.sin(m) * q})`}><Mieng R={R} a={a0} v={v} c={c} /></g>; })}</svg>; };
/** toà nhà theo kênh: cao đúng h, cửa sổ đếm từ đáy lên */
const Toa: React.FC<{ w?: number; h: number; c: string; ten?: string; cua?: number }> = ({ w: W = 220, h: H, c, ten, cua = 56 }) => { const id = `t${c.replace(/\W/g, "")}${W}`; return <div style={{ position: "absolute", left: 0, bottom: 0, width: W, height: Math.max(0, H), borderRadius: "16px 16px 0 0", overflow: "hidden", background: c }}><svg width={W} height={700} style={{ position: "absolute", left: 0, bottom: 0 }}><defs><pattern id={id} x={0} y={700 - 84} width={W} height={cua} patternUnits="userSpaceOnUse">{[0, 1, 2].map((i) => <rect key={i} x={W * (0.13 + i * 0.27)} y={cua * 0.22} width={W * 0.19} height={cua * 0.54} rx={5} fill="#FEF9C3" opacity={0.85} />)}</pattern></defs><rect y={0} width={W} height={ten ? 700 - 84 : 700} fill={`url(#${id})`} /></svg><div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: W * 0.16, background: TOI, opacity: 0.14 }} /><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 12, background: "#fff", opacity: 0.35 }} />{ten && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 78, background: "rgba(28,16,8,.28)", textAlign: "center", ...TO(46, "#fff"), lineHeight: "74px", whiteSpace: "nowrap" }}>{ten}</div>}</div>; };
/** đôi mắt to: nhin −1 trái … 1 phải; xuong = nhìn xuống; vui = híp cười */
const DoiMat: React.FC<{ size?: number; nhin?: number; xuong?: number; vui?: number }> = ({ size = 420, nhin = 0, xuong = 0, vui = 0 }) => <svg width={size} height={size * 0.46} viewBox="0 0 420 193" style={{ display: "block", overflow: "visible" }}>{[105, 315].map((x, i) => <g key={x}><ellipse cx={x} cy={108} rx={92} ry={82} fill="#fff" stroke="#D6D0C8" strokeWidth={7} /><g transform={`translate(${nhin * 40} ${xuong * 26})`}><circle cx={x} cy={108} r={44} fill="#7C4A1E" /><circle cx={x} cy={108} r={26} fill="#1C1917" /><circle cx={x + 14} cy={94} r={10} fill="#fff" /></g><path d={`M${x - 100} ${108 - 100} H${x + 100} V${36 + 10 * vui} Q${x} ${8 - 34 * vui} ${x - 100} ${36 + 10 * vui}Z`} fill="none" /><path d={i ? `M${x - 74} ${14 - 18 * vui} Q${x} ${-26 - 16 * vui} ${x + 78} ${22 - 14 * vui}` : `M${x - 78} ${22 - 14 * vui} Q${x} ${-26 - 16 * vui} ${x + 74} ${14 - 18 * vui}`} stroke="#4A2F27" strokeWidth={19} strokeLinecap="round" fill="none" /></g>)}</svg>;
/** bút chì nằm dọc, ngòi ở trên; dài đúng h kể cả ngòi */
const But: React.FC<{ w: number; h: number; c: string }> = ({ w: W, h: H, c }) => { const n = Math.min(W * 0.8, H * 0.4); return <svg width={W} height={Math.max(1, H)} viewBox={`0 0 ${W} ${Math.max(1, H)}`} style={{ position: "absolute", left: 0, bottom: 0, overflow: "visible" }}><path d={`M0 ${n} L${W / 2} 0 L${W} ${n}Z`} fill="#F6D7A8" /><path d={`M${W * 0.33} ${n * 0.34} L${W / 2} 0 L${W * 0.67} ${n * 0.34}Z`} fill="#292524" /><rect y={n - 1} width={W} height={Math.max(0, H - n + 1)} fill={c} /><rect x={W * 0.34} y={n - 1} width={W * 0.3} height={Math.max(0, H - n + 1)} fill="#fff" opacity={0.25} /><rect x={W * 0.76} y={n - 1} width={W * 0.24} height={Math.max(0, H - n + 1)} fill={TOI} opacity={0.15} /><rect y={Math.max(n, H - 40)} width={W} height={Math.min(26, H)} fill="#CBD5E1" /><rect y={Math.max(n, H - 16)} width={W} height={16} rx={5} fill="#FB7185" /></svg>; };
const M12 = [3.1, 2.9, 3.3, 3.4, 3.7, 3.6, 3.9, 4.2, 4.1, 4.5, 4.8, 5.4];
/** đường núi: đi qua 12 điểm tháng, nội suy thẳng nên đúng số */
const cao12 = (t: number) => { const i = Math.min(10, Math.max(0, Math.floor(t))), u = Math.min(1, Math.max(0, t - i)); return M12[i] + (M12[i + 1] - M12[i]) * u; };
/** đinh ghim nhìn chéo, mũi ở (0,0) */
const Ghim: React.FC<{ c: string; r?: number }> = ({ c, r = 17 }) => <g><ellipse cx={3} cy={3} rx={r * 0.9} ry={r * 0.4} fill={TOI} opacity={0.2} /><circle cy={-r * 0.5} r={r} fill={c} /><circle cx={-r * 0.3} cy={-r * 0.85} r={r * 0.34} fill="#fff" opacity={0.65} /><path d={`M${r * 0.55} ${-r * 1.3} A${r} ${r} 0 0 1 ${-r * 0.2} ${r * 0.48} A${r * 1.2} ${r * 1.2} 0 0 0 ${r * 0.55} ${-r * 1.3}Z`} fill={TOI} opacity={0.18} /></g>;
const PT = Array.from({ length: 34 }, (_, i) => { const x = ((i * 37) % 100) / 100, n = ((i * 61 + 13) % 100) / 100, m = ((i * 53 + 29) % 100) / 100; return [x, 0.14 + x * 0.62 + (n - 0.5) * 0.2, 0.08 + m * 0.84]; });
/** bảng bần ghim đinh: mỗi đinh một sản phẩm */
const BanGhim: React.FC<{ w: number; h: number; k: 1 | 2; at: number; nhip?: number; ghim?: number; c: (i: number) => string; dai?: number }> = ({ w: W, h: H, k, at, ghim = at, nhip = 1, c, dai = 0 }) => { const f = useCurrentFrame(), X = (v: number) => 64 + v * (W - 128), Y = (v: number) => H - 50 - v * (H - 100); return <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect width={W} height={H} rx={20} fill="#A8703A" /><rect x={20} y={20} width={W - 40} height={H - 40} rx={8} fill="#E8C28D" />{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={34 + ((i * 173) % (W - 68))} cy={34 + ((i * 97) % (H - 68))} r={3 + (i % 3)} fill="#B7793C" opacity={0.3} />)}<rect x={20} y={20} width={W - 40} height={14} fill={TOI} opacity={0.14} />
  {dai > 0 && <path d={`M${X(0.05)} ${Y(0.17)} L${X(0.05) + (X(0.95) - X(0.05)) * dai} ${Y(0.17) + (Y(0.73) - Y(0.17)) * dai}`} stroke="#A7F3D0" strokeWidth={H * 0.27} strokeLinecap="round" opacity={0.75} />}
  {PT.map((p, i) => { const a = ghim + i * nhip, q = muot(f, a, a + 7, 0, 1); return f < a ? null : <g key={i} transform={`translate(${X(p[0])} ${Y(p[k]) - 34 * (1 - q)})`} opacity={q}><Ghim c={c(i)} /></g>; })}</svg>; };
/** thước kẻ gỗ; dung = dựng đứng */
const Thuoc: React.FC<{ dai: number; ngang?: boolean; children?: React.ReactNode }> = ({ dai, ngang, children }) => <div style={{ position: "relative", width: ngang ? dai : 84, height: ngang ? 84 : dai, borderRadius: 12, background: "#F6CF7A", boxShadow: "inset 0 -9px 0 rgba(28,16,8,.12)" }}><svg width={ngang ? dai : 84} height={ngang ? 84 : dai} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: Math.floor(dai / 26) }, (_, i) => <path key={i} d={ngang ? `M${16 + i * 26} 0 v${i % 5 ? 11 : 20}` : `M84 ${dai - 16 - i * 26} h${i % 5 ? -11 : -20}`} stroke="#7C4A1E" strokeWidth={3.5} />)}</svg>{children}</div>;
/** đầu tàu và toa tàu; lan = quãng đường đã chạy */
const Banhxe: React.FC<{ x: number; y: number; r: number; lan: number }> = ({ x, y, r, lan }) => <g><circle cx={x} cy={y} r={r} fill="#292524" /><circle cx={x} cy={y} r={r * 0.72} fill="#A8A29E" /><g transform={`rotate(${(lan / r) * 57.3} ${x} ${y})`}>{[0, 45, 90, 135].map((a) => <path key={a} d={`M${x - r * 0.7} ${y} H${x + r * 0.7}`} transform={`rotate(${a} ${x} ${y})`} stroke="#57534E" strokeWidth={r * 0.14} />)}</g><circle cx={x} cy={y} r={r * 0.2} fill="#292524" /></g>;
const DauTau: React.FC<{ lan: number; children?: React.ReactNode }> = ({ lan, children }) => <div style={{ position: "relative", width: 640, height: 430 }}><svg width={640} height={430} viewBox="0 0 640 430" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M520 150 V60 H500 L486 30 H590 L576 60 H556 V150Z" fill="#44403C" /><rect x={20} y={60} width={210} height={290} rx={18} fill="#5B21B6" /><rect x={0} y={34} width={250} height={38} rx={16} fill="#F59E0B" /><rect x={56} y={100} width={130} height={96} rx={12} fill="#DFF3FE" /><path d="M70 186 L116 104 H140 L94 192Z" fill="#fff" opacity={0.7} /><rect x={190} y={140} width={410} height={210} rx={40} fill={C.acc} /><path d="M190 300 H600 V310 a40 40 0 0 1 -40 40 H190Z" fill={TOI} opacity={0.18} /><path d="M214 166 H540" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.4} /><circle cx={606} cy={228} r={27} fill="#FDE68A" /><path d="M580 330 H620 L640 392 H560Z" fill="#F59E0B" /><rect x={14} y={342} width={590} height={24} rx={10} fill="#44403C" /></svg>{children}<svg width={640} height={430} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Banhxe x={110} y={360} r={68} lan={lan} /><Banhxe x={330} y={380} r={48} lan={lan} /><Banhxe x={480} y={380} r={48} lan={lan} /></svg></div>;
const ToaTau: React.FC<{ lan: number; children?: React.ReactNode }> = ({ lan, children }) => <div style={{ position: "relative", width: 600, height: 430 }}>{children}<svg width={600} height={430} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M592 344 H660" stroke="#44403C" strokeWidth={18} /><path d="M10 210 H590 V330 a18 18 0 0 1 -18 18 H28 a18 18 0 0 1 -18 -18Z" fill="#0EA5E9" /><path d="M10 304 H590 V330 a18 18 0 0 1 -18 18 H28 a18 18 0 0 1 -18 -18Z" fill={TOI} opacity={0.18} /><rect x={0} y={200} width={600} height={24} rx={12} fill="#0369A1" /><rect x={14} y={342} width={572} height={24} rx={10} fill="#44403C" /><Banhxe x={130} y={380} r={48} lan={lan} /><Banhxe x={470} y={380} r={48} lan={lan} /></svg></div>;
/** vương miện */
const Mien: React.FC<{ w: number }> = ({ w: W }) => <svg width={W} height={W * 0.62} viewBox="0 0 160 100" style={{ display: "block", overflow: "visible" }}><path d="M14 92 L4 26 L46 56 L80 6 L114 56 L156 26 L146 92Z" fill="#FBBF24" /><path d="M80 6 L114 56 L156 26 L146 92 H100Z" fill="#D97706" opacity={0.4} /><rect x={14} y={80} width={132} height={16} rx={5} fill="#D97706" /></svg>;
/** ba hình nhỏ: nhà cao thấp, đường núi, đinh ghim — khung 340 x 230 */
const Hinh3: React.FC<{ i: number }> = ({ i }) => <svg width={340} height={230} viewBox="0 0 340 230" style={{ display: "block", overflow: "visible" }}>{i === 0 && CH.slice(0, 4).map(([t, v, c], k) => <g key={t}><rect x={14 + k * 82} y={222 - v * 8} width={66} height={v * 8} rx={7} fill={c} />{Array.from({ length: Math.floor((v * 8 - 14) / 32) }, (_, r) => <path key={r} d={`M${26 + k * 82} ${206 - r * 32} h14 m10 0 h14`} stroke="#FEF9C3" strokeWidth={13} opacity={0.85} />)}</g>)}{i === 1 && <><path d={`M6 222 ${M12.map((v, k) => `L${6 + k * 29.8} ${222 - v * 38}`).join(" ")} L334 222Z`} fill="#8FCB9B" /><path d={M12.map((v, k) => `${k ? "L" : "M"}${6 + k * 29.8} ${222 - v * 38}`).join(" ")} fill="none" stroke="#B45309" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></>}{i === 2 && <><rect x={4} y={4} width={332} height={220} rx={12} fill="#E8C28D" />{PT.slice(0, 22).map((p, k) => <g key={k} transform={`translate(${30 + p[0] * 280} ${206 - p[1] * 200})`}><Ghim c={k % 2 ? C.acc : ROSE} r={12} /></g>)}</>}</svg>;

/* ---------- 00. Sáu quán thành một cái bánh · sếp liếc nhầm · tách hai miếng ra đo ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), gui = w(b, 1, "rồi");
  const k = muot(f, t1 + 4, t1 + 34, 0, 1), X = 700 + 110 * muot(f, gui, gui + 24, 0, 1) - 330 * muot(f, t4 - 6, t4 + 18, 0, 1), t = muot(f, t4 + 4, t4 + 24, 0, 1), R = 262, Y = 530;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Sáu <Acc>kênh bán hàng</Acc></>} />
        {CH.map(([n, , c], i) => { const x = 104 + (i % 3) * 580, y = i < 3 ? 226 : 530; return <React.Fragment key={n}><Len at={i * 2} style={{ left: x, top: y }}><Quan size={330} c={c} /></Len><Chu trai at={2 + i * 2} x={x + 336} y={y + 124} w={250} size={52} c={c === "#94A3B8" ? "#64748B" : c}>{n}</Chu></React.Fragment>; })}
        <Dat y={492} />
      </Phase>
      <Phase from={t1}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Vẽ <Acc>cái bánh tròn</Acc> cho đẹp</>} steps={[[t7, <>Vẽ sai kiểu, {DO("đọc ra chuyện khác")}</>], [t6, <>Số thì {XANH("đúng hết")}</>], [t4, <>Nhưng thật ra: <Acc>26% và 23%</Acc></>], [t3, <>{DO("Chia đôi ngân sách")} đi!</>], [t2, <>Sếp liếc qua…</>], [gui, <>…rồi <Acc>gửi sếp</Acc></>]]} />
        <Khi den={t4 + 6} d={12}><Ng at={t1} x={110} size={400} shirt={SKY} look="bob" mood="happy" moc={[[t3 + 6, "worried"]]} /></Khi>
        <Pop at={t1 + 2} kieu="moc" style={{ left: 0, top: DAT0 - 46 }}><div style={{ transform: `translateX(${X - 130}px)` }}><svg width={260} height={46}><path d="M40 0 H220 L260 46 H0Z" fill="#B7793C" /><path d="M160 0 H220 L260 46 H190Z" fill={TOI} opacity={0.15} /></svg></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transform: `translate(${X}px, ${Y + 14 * t}px) scale(${1 - 0.1 * t})`, opacity: ti(f, t1 + 2) }}><Banh R={R} d={CH} k={k} tach={(i) => (i < 2 ? (i ? 96 : 96) * t : 0)} mo={(i) => (i > 1 ? 1 - 0.55 * t : 1)} />
          {[0, 1].map((i) => { const m = ((i ? 26 + 11.5 : 13) / 100) * Math.PI * 2 - Math.PI / 2, r = R * 0.5 + 96 * t; return <div key={i} style={{ position: "absolute", left: Math.cos(m) * r - 120, top: Math.sin(m) * r - 32, width: 240, textAlign: "center", ...TO(50, "#fff"), opacity: ti(f, t2 - 4) }}>{CH[i][0]}</div>; })}</div>
        <Ng at={gui + 4} x={1390} size={430} shirt="#44403C" tie mood="neutral" moc={[[t2 + 8, "happy"], [w(b, 5, "23%"), "worried"], [t7, "blank"]]} />
        <Khi den={t4} d={10}><Bong at={t2 + 4} x={1150} y={236} size={54} duoi="phai">Hai kênh ngang nhau ha!</Bong>
          {[0, 1].map((i) => <Roi key={i} at={w(b, 3, "đôi") + i * 5} x={1120 + i * 158} y={DAT0 - 158} cao={160} z={5}><Tui size={160} chu="½" /></Roi>)}</Khi>
        {([[0, t4, 286, "26%"], [1, t5, 560, "23%"]] as [number, number, number, string][]).map(([i, at, y, v]) => <Pop key={i} at={w(b, 4 + i, v) - 4} kieu="xoay" style={{ left: 930, top: y, width: 420 }}><div style={{ ...TO(190, CH[i][2]), lineHeight: 1, letterSpacing: "-.05em" }}>{v}</div></Pop>)}
        <Dau at={t6 + 4} x={112} y={690} size={68} c={C.ok} goc={-8}>SỐ ĐÚNG</Dau>
        <Khi tu={t7}><Bong at={t7 + 4} x={1330} y={236} size={54} c={C.bad} duoi="phai">Ngang nhau mà?</Bong></Khi>
        <Note top={862} />
      </Phase>
    </>
  );
};

/* ---------- 01. Đôi mắt so góc rồi so chiều cao · cuộc thi hoa hậu biểu đồ · đoàn tàu ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), ba = w(b, 6, "ba"), thay = w(b, 4, "chênh");
  const nhin = Math.sin((f - t1) / 13) * ti(f, 14, 14) * muot(f, t3 - 6, t3 + 8, 1, 0), vui = ti(f, t3 + 4, 12), H = 14.4;
  const dong = 3 - Math.min(3, Math.max(0, (f - ba) / 12)), lan = 2100 * muot(f, t7 - 2, t8 + 30, 0, 1), xt = -2180 + lan * 1.0;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Sao cái bánh làm mình {DO("nhìn nhầm?")}</>} steps={[[thay, <>Chênh một chút, {XANH("thấy liền")}</>], [t3, <>So chiều cao thì {XANH("rất giỏi")}</>], [t2, <>Miếng nào {DO("to hơn?")}</>], [t1, <>Mắt người so góc {DO("rất dở")}</>]]} />
        <Pop at={0} kieu="xoay" style={{ left: 750, top: 262 }}><DoiMat size={420} nhin={nhin} xuong={0.7} vui={vui} /></Pop>
        <Khi den={t3 + 6} d={12}>
          {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 4 + i * 4), transform: `translate(${i ? 1490 : 430}px, 560px) rotate(${i ? 58 : -12}deg)` }}><svg width={10} height={10} style={{ overflow: "visible" }}><circle r={262} cy={8} fill={TOI} opacity={0.12} /><circle r={262} fill="#F1EEEA" /><circle r={242} fill="#E2DDD7" /><g transform={`translate(${i ? -78 : -84} 74)`}><Mieng R={276} a={0} v={CH[i][1]} c={CH[i][2]} /></g></svg></div>)}
          {/* thước đo góc, kim run không biết dừng đâu */}
          <Pop at={t1 + 4} kieu="moc" style={{ left: 710, top: 536 }}><svg width={500} height={300} viewBox="0 0 500 300" style={{ overflow: "visible", display: "block" }}><path d="M10 270 A240 240 0 0 1 490 270 V300 H10Z" fill="#BAE6FD" /><path d="M110 270 A140 140 0 0 1 390 270Z" fill="#FAFAF9" /><path d="M10 270 A240 240 0 0 1 490 270 V300 H10Z" fill="none" stroke="#38BDF8" strokeWidth={8} strokeLinejoin="round" />{Array.from({ length: 19 }, (_, i) => { const a = Math.PI + (i * Math.PI) / 18, r = i % 3 ? 212 : 194; return <path key={i} d={`M${250 + Math.cos(a) * 234} ${270 + Math.sin(a) * 234} L${250 + Math.cos(a) * r} ${270 + Math.sin(a) * r}`} stroke="#0369A1" strokeWidth={5} />; })}<g transform={`rotate(${Math.sin(f / 5) * 26 + Math.sin(f / 11) * 34} 250 270)`}><path d="M250 270 V66" stroke={ROSE} strokeWidth={13} strokeLinecap="round" /></g><circle cx={250} cy={270} r={21} fill="#44403C" /></svg></Pop>
          <Chu at={w(b, 2, "to")} x={430} y={250} w={200} size={110} c={C.bad}>?</Chu><Chu at={w(b, 2, "to") + 4} x={1490} y={250} w={200} size={110} c={C.bad}>?</Chu>
        </Khi>
        {/* xếp hai miếng thành hai toà bánh nhiều tầng */}
        {[0, 1].map((i) => { const v = CH[i][1], at = t3 + 8 + i * 4, x = 420 + i * 740; return f < at ? null : <React.Fragment key={i}>{Array.from({ length: v }, (_, j) => { const a = at + (t4 - t3 > 40 ? 6 : 0) + j * 1.5; return f < a ? null : <div key={j} style={{ position: "absolute", left: x, top: DAT0 - (j + 1) * H, width: 340, height: H, transform: `translateY(${-(1 - muot(f, a, a + 8, 0, 1)) * 34}px)`, opacity: ti(f, a, 5), background: j % 2 ? "#FFF3DC" : CH[i][2], borderRadius: 7, boxShadow: "inset -44px 0 0 rgba(28,16,8,.12)" }} />; })}</React.Fragment>; })}
        <Hien k={ti(f, thay, 10)}><svg width={1920} height={850} style={{ overflow: "visible" }}><path d={`M760 ${DAT0 - 26 * H} H${760 + 780 * muot(f, thay, thay + 16, 0, 1)}`} stroke={C.bad} strokeWidth={8} strokeDasharray="22 14" strokeLinecap="round" /><path d={`M1330 ${DAT0 - 26 * H + 8} V${DAT0 - 23 * H - 6}`} stroke={C.bad} strokeWidth={14} strokeLinecap="round" opacity={ti(f, thay + 12)} /></svg></Hien>
        {[0, 1].map((i) => <Chu key={i} at={t4 + 14 + i * 5} x={590 + i * 740} y={i ? 700 : 700} w={340} size={96} c="#fff"><span style={{ background: CH[i][2], borderRadius: 20, padding: "2px 26px 8px" }}>{CH[i][1]}%</span></Chu>)}
        <Note top={862}>số minh hoạ · chồng bánh cao đúng tỷ lệ, mỗi lớp là 1%</Note>
      </Phase>
      {/* cuộc thi hoa hậu của mấy cái biểu đồ */}
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Đừng hỏi biểu đồ nào {DO("đẹp")}</>} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t5) }}>{[480, 960, 1440].map((x, i) => <path key={x} d={`M${x - 50} 214 H${x + 50} L${x + 230} 836 H${x - 230}Z`} fill={["#DDD6FE", "#FDE68A", "#BAE6FD"][i]} opacity={0.5} />)}</svg>
        {[[250, 150, 2], [730, 230, 1], [1210, 120, 3]].map(([x, h, n], i) => <React.Fragment key={i}><Pop at={t5 + i * 3} kieu="moc" style={{ left: x, top: DAT0 - h }}><div style={{ width: 460, height: h, borderRadius: "16px 16px 0 0", background: i === 1 ? AMBER : "#B8AFA6", boxShadow: "inset 0 12px 0 rgba(255,255,255,.3), inset -60px 0 0 rgba(28,16,8,.1)", textAlign: "center", ...TO(84, "#fff"), lineHeight: `${h}px` }}>{n}</div></Pop></React.Fragment>)}
        <div style={{ position: "absolute", left: 480, top: DAT0 - 150 - 150, opacity: ti(f, t5 + 5) }}><Banh R={132} d={CH} /></div>
        <Pop at={t5 + 7} kieu="moc" style={{ left: 790, top: DAT0 - 230 - 230 }}><Hinh3 i={0} /></Pop><Pop at={t5 + 9} kieu="moc" style={{ left: 1270, top: DAT0 - 120 - 230 }}><Hinh3 i={1} /></Pop>
        <Pop at={w(b, 5, "đẹp") - 4} kieu="xoay" style={{ left: 400, top: 330 }}><Mien w={160} /></Pop>
        <Dau at={w(b, 5, "đẹp") + 4} x={1290} y={300} size={92} goc={8}>THÔI!</Dau>
      </Phase>
      {/* ba giây */}
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Người xem cần đọc ra <Acc>điều gì?</Acc></>} steps={[[ba - 4, <>…trong <Acc>3 giây</Acc></>]]} />
        <Ng at={t6} x={150} size={470} shirt={EMERALD} look="long" mood="neutral" moc={[[ba, "worried"]]} />
        <Pop at={t6 + 6} kieu="moc" style={{ left: 660, top: 430 }}><svg width={520} height={406} style={{ display: "block", overflow: "visible" }}><rect x={236} y={330} width={48} height={60} fill="#94A3B8" /><rect x={140} y={384} width={240} height={22} rx={10} fill="#94A3B8" /><rect width={520} height={340} rx={24} fill="#44403C" /><rect x={20} y={20} width={480} height={300} rx={10} fill="#fff" /><g transform="translate(90 58)"><Hinh3 i={0} /></g></svg></Pop>
        <Pop at={t6 + 10} kieu="moc" style={{ left: 1240, top: 262 }}><svg width={520} height={574} viewBox="0 0 520 574" style={{ display: "block", overflow: "visible" }}><rect x={222} y={0} width={76} height={40} rx={12} fill="#57504A" /><rect x={242} y={34} width={36} height={40} fill="#94A3B8" /><path d="M432 118 L466 84" stroke="#57504A" strokeWidth={38} strokeLinecap="round" /><circle cx={260} cy={318} r={254} fill="#94A3B8" /><path d="M260 64 a254 254 0 0 1 0 508 a290 290 0 0 0 0 -508Z" fill={TOI} opacity={0.14} /><circle cx={260} cy={318} r={212} fill="#fff" />{(() => { const a = (dong / 3) * Math.PI * 2 - 0.0001, x = 260 + 190 * Math.sin(a), y = 318 - 190 * Math.cos(a); return dong > 0.01 ? <path d={`M260 318 V128 A190 190 0 ${a > Math.PI ? 1 : 0} 1 ${x} ${y}Z`} fill="#C4B5FD" /> : null; })()}{Array.from({ length: 12 }, (_, i) => <path key={i} d="M260 122 V146" transform={`rotate(${i * 30} 260 318)`} stroke="#57504A" strokeWidth={i % 3 ? 6 : 12} strokeLinecap="round" />)}<text x={260} y={398} textAnchor="middle" style={{ font: `800 230px ${DISPLAY}`, letterSpacing: "-.04em" }} fill={C.ink}>{Math.ceil(dong)}</text></svg></Pop>
      </Phase>
      {/* đoàn tàu: câu hỏi kéo biểu đồ */}
      <Phase from={t7}>
        <Dau0 at={t7} size={88} base={<><Acc>Câu hỏi</Acc> có trước</>} steps={[[t8, <><Acc c="#0369A1">Biểu đồ</Acc> đi theo sau</>]]} />
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 90, overflow: "hidden", borderRadius: 30, zIndex: -1 }}>
          <svg width={1720} height={746} style={{ position: "absolute", left: 0, top: 0 }}><rect width={1720} height={746} fill="#EAF5FC" /><path d="M0 560 Q300 400 640 520 T1240 470 T1720 520 V746 H0Z" fill="#CFE6D4" /><rect y={690} width={1720} height={56} fill="#C9B79C" /></svg>
          <svg width={1720} height={60} style={{ position: "absolute", left: 0, top: 694 }}>{Array.from({ length: 24 }, (_, i) => <rect key={i} x={i * 74 + 8} y={12} width={44} height={16} rx={4} fill="#7C4A1E" />)}<rect y={0} width={1720} height={13} fill="#64748B" /></svg>
          <div style={{ position: "absolute", left: -100, top: -100, transform: `translateX(${muot(f, t7 - 2, t7 + 34, -760, 1080)}px)` }}><div style={{ position: "absolute", left: 0, top: 366 }}><DauTau lan={muot(f, t7 - 2, t7 + 34, -760, 1080)}><div style={{ position: "absolute", left: 196, top: 196, width: 390, textAlign: "center", ...TO(82, "#fff") }}>câu hỏi</div></DauTau></div></div>
          <div style={{ position: "absolute", left: -100, top: -100, transform: `translateX(${muot(f, t8 - 4, t8 + 30, -700, 424)}px)` }}><div style={{ position: "absolute", left: 0, top: 366 }}><ToaTau lan={muot(f, t8 - 4, t8 + 30, -700, 424)}><div style={{ position: "absolute", left: 20, top: -26 }}><Hinh3 i={0} /></div><div style={{ position: "absolute", left: 466, top: 110 }}><Banh R={104} d={CH} /></div><div style={{ position: "absolute", left: 0, top: 236, width: 600, textAlign: "center", zIndex: 2, ...TO(74, "#fff") }}>biểu đồ</div></ToaTau></div></div>
          {[0, 1, 2, 3].map((i) => { const q = ((f - t7 + i * 14) % 56) / 56, xo = muot(f, t7 - 2, t7 + 34, -760, 1080) + 438; return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${xo - 90 * q}px, ${296 - 0 * q}px) scale(${0.5 + 0.8 * q})`, opacity: 0.75 * Math.sin(q * Math.PI) }}><May0 w={110} /></div>; })}
        </div>
      </Phase>
    </>
  );
};

/* ---------- 02. Dãy nhà cao thấp · bút chì xoay ngang · đường núi 12 tháng · cây cầu vô nghĩa ---------- */
const TEN: [React.ReactNode, number, string][] = [[<>Combo quà Tết<br />cao cấp</>, 96, "#7C3AED"], [<>Áo thun cotton<br />form rộng</>, 82, SKY], [<>Bình giữ nhiệt<br />khắc tên</>, 64, EMERALD], [<>Khăn choàng<br />len dệt tay</>, 51, AMBER], [<>Sổ tay bìa da<br />thủ công</>, 37, ROSE]];
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const mess = [3, 0, 5, 2, 4, 1], srt = muot(f, w(b, 2, "xếp"), w(b, 2, "thấp") + 4, 0, 1), xoay = muot(f, t4 - 4, t4 + 22, 0, 1), dai = 2.75 + 7.85 * muot(f, t4 + 12, t4 + 34, 0, 1);
  const PX = 1500, X = (i: number) => 210 + (i * PX) / 11, HM = 88, Y = (v: number) => DAT0 - 40 - v * HM + 0, ve = muot(f, t7, w(b, 8, "nối") + 4, 0, 11), di = muot(f, t8 - 6, w(b, 8, "hướng"), 0, 11), may = 1 - ti(f, t7 - 4, 26);
  const gay = Math.max(0, f - w(b, 10, "chẳng")), ngo = Math.sin(f / 9) * 6 * (gay ? 0 : 1);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Cái nào <Acc>hơn cái nào?</Acc></>} steps={[[t2, <>Xếp <Acc>từ cao xuống thấp</Acc></>], [t1, <>So hơn kém: <Acc>dùng cột</Acc></>]]} />
        {CH.map(([n, v, c], i) => { const p0 = mess.indexOf(i), x = 138 + (p0 + (i - p0) * srt) * 278, at = p0 * 3, h = v * 20.5 * muot(f, at, at + 22, 0, 1); return <div key={n} style={{ position: "absolute", left: 0, top: 0, zIndex: 10 - i, transform: `translateX(${x}px)`, opacity: ti(f, at) }}><div style={{ position: "absolute", left: 0, top: DAT0 - 600, width: 250, height: 600 }}><Toa w={250} h={h} c={c} ten={n} /></div><div style={{ position: "absolute", left: 0, top: DAT0 - v * 20.5 - 90, width: 250, textAlign: "center", ...TO(78), opacity: ti(f, t1 + p0 * 2) }}>{v}%</div></div>; })}
        <Note top={862}>số minh hoạ · nhà cao đúng tỷ lệ</Note>
      </Phase>
      {/* bút chì dựng đứng: phải nghiêng đầu đọc tên; xoay cả bó nằm ngang */}
      <Phase from={t3} to={t6 - 2}>
        <Dau0 at={t3} size={84} base={<>Tên dài, {DO("mười mấy món?")}</>} steps={[[t5, <>Khỏi phải {DO("nghiêng đầu")}</>], [t4, <><Acc>Xoay ngang</Acc> lại</>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${800 - 330 * xoay}px, ${546 - 12 * xoay}px) rotate(${90 * xoay}deg) scale(${1 - 0.36 * Math.sin(Math.PI * xoay)}) translate(-300px, 0)`, opacity: ti(f, t3, 7) }}>
          {TEN.map(([n, v, c], i) => { const at = t3 + 2 + i * 3, k = muot(f, at, at + 16, 0, 1), L = v * dai * k, W = 82; return <div key={i} style={{ position: "absolute", left: i * 120 + 19, top: 0 }}>
            <div style={{ position: "absolute", left: 0, top: -1200, width: W, height: 1200 }}><But w={W} h={L} c={c} /></div>
            <div style={{ position: "absolute", left: W / 2 - 60, top: -v * dai - 62, width: 120, height: 56, textAlign: "center", transform: `translateY(${-24 * xoay}px) rotate(${-90 * xoay}deg)`, opacity: ti(f, at + 12), ...TO(56) }}>{v}</div>
            <div style={{ position: "absolute", left: W / 2 - 170, top: 156, width: 340, height: 100, marginTop: -30, transform: "rotate(-90deg)", textAlign: "right", ...TO(46, C.ink), lineHeight: 1.08, display: "grid", alignItems: "center", opacity: ti(f, at + 4) }}><div>{n}</div></div>
          </div>; })}
        </div>
        <div style={{ position: "absolute", left: 1400, top: DAT0 - 400, transform: `rotate(${-34 * ti(f, t3 + 10, 16) * (1 - ti(f, t5 - 4, 18))}deg)`, transformOrigin: "50% 100%" }}><Ng at={t3 + 2} x={0} y={0} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[t3 + 16, "worried"], [t5, "happy"]]} /></div>
        <Dat y={DAT0} x={1330} w={490} />
        <Note top={862}>số đơn minh hoạ · bút dài đúng tỷ lệ</Note>
      </Phase>
      {/* đường núi mười hai tháng */}
      <Phase from={t6} to={t9 - 2}>
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 90, overflow: "hidden", borderRadius: 30, background: "linear-gradient(#D6EBFA,#F5FAFD)", opacity: ti(f, t6, 9) }}><svg width={1720} height={746}><circle cx={330} cy={150} r={58} fill="#FCD34D" /><path d="M0 746 L260 420 L470 600 L820 300 L1180 640 L1400 480 L1720 746Z" fill="#C4D9E8" /></svg></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t6, 9) }}><path d={`M100 ${Y(3.2)} ${M12.map((v, i) => `L${X(i)} ${Y(v)}`).join(" ")} L1820 ${Y(5.6)} V812 Q1820 846 1786 846 H134 Q100 846 100 812Z`} fill="#8FCB9B" /><path d={`M100 ${Y(2.1)} ${M12.map((v, i) => `L${X(i)} ${Y(v * 0.62)}`).join(" ")} L1820 ${Y(3.4)} V812 Q1820 846 1786 846 H134 Q100 846 100 812Z`} fill="#6DB37C" />
          {ve > 0.02 && <path d={`M${X(0)} ${Y(M12[0])} ${Array.from({ length: 11 }, (_, i) => i + 1).filter((i) => i < ve).map((i) => `L${X(i)} ${Y(M12[i])}`).join(" ")} L${X(ve)} ${Y(cao12(ve))}`} fill="none" stroke="#B45309" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />}
          {M12.map((v, i) => <g key={i} opacity={ti(ve * 10, i * 10 - 3, 6)}><circle cx={X(i)} cy={Y(v)} r={15} fill="#fff" stroke="#B45309" strokeWidth={8} /></g>)}
          {M12.map((_, i) => <text key={i} x={X(i)} y={824} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#14532D">T{i + 1}</text>)}</svg>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${X(di) - 105}px, ${Y(cao12(di)) - 206 - Math.abs(Math.sin(di * 5)) * 9 * (di > 0 && di < 11 ? 1 : 0)}px)` }}><Ng at={t6 + 2} x={0} y={0} size={210} shirt={ROSE} look="bun" mood="neutral" moc={[[w(b, 8, "thấy"), "happy"]]} /></div>
        {/* mây che đường, tan khi đường hiện ra */}
        {[[330, 330, 520], [760, 250, 560], [1210, 210, 520], [560, 470, 460], [1030, 440, 520], [1420, 390, 380]].map(([x, y, W], i) => may <= 0 ? null : <div key={i} style={{ position: "absolute", left: x + (i % 2 ? 260 : -260) * (1 - may), top: y, opacity: may * ti(f, t6, 9) }}><May0 w={W} o={1} /></div>)}
        <Dau0 at={t6} top={128} size={84} base={<>Đang lên hay <Acc>đang xuống?</Acc></>} steps={[[w(b, 8, "nhìn"), <>Nhìn một cái: {XANH("đang lên")}</>], [t7, <>Xu hướng: <Acc c="#B45309">dùng đường</Acc></>]]} />
        <Note top={862}>doanh thu minh hoạ · độ cao đúng tỷ lệ, tính từ chân núi</Note>
      </Phase>
      {/* dây phơi lịch: thứ có trước có sau */}
      <Phase from={t9} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Đường: cho thứ <Acc>có trước có sau</Acc></>} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t9) }}>{[150, 1770].map((x) => <g key={x}><rect x={x - 13} y={260} width={26} height={576} fill="#A8703A" /><rect x={x + 3} y={260} width={10} height={576} fill={TOI} opacity={0.18} /><rect x={x - 50} y={270} width={100} height={20} rx={8} fill="#A8703A" /></g>)}<path d="M150 280 Q960 410 1770 280" fill="none" stroke="#78716C" strokeWidth={9} /></svg>
        {[0, 1, 2, 3, 4].map((i) => { const x = 210 + i * 306, m = (x + 130 - 150) / 1620, y = 280 + 4 * 65 * m * (1 - m); return <Pop key={i} at={t9 + 2 + i * 5} kieu="treo" style={{ left: x, top: y - 14 }}><div style={{ transform: `rotate(${Math.sin(f / 16 + i) * 2.4}deg)`, transformOrigin: "50% 0", position: "relative", width: 260, height: 300 }}><div style={{ position: "absolute", left: 0, top: 22, width: 260, height: 280, borderRadius: 22, background: "#fff", boxShadow: "0 16px 30px -16px rgba(0,0,0,.35)" }}><div style={{ height: 96, borderRadius: "22px 22px 0 0", background: C.acc, textAlign: "center", ...TO(50, "#fff"), lineHeight: "104px" }}>Tháng</div><div style={{ textAlign: "center", ...TO(150), lineHeight: 1.2 }}>{i + 1}</div></div>{[56, 184].map((k) => <div key={k} style={{ position: "absolute", left: k, top: -4, width: 20, height: 46, borderRadius: 7, background: "#D9A066" }} />)}</div></Pop>; })}
        <Ten at={w(b, 9, "có")} d="M250 770 H1650" c={C.acc} net={20} />
        <Chu at={w(b, 9, "trước")} x={330} y={680} w={300} size={64} c={C.acc}>trước</Chu><Chu at={w(b, 9, "sau")} x={1470} y={680} w={300} size={64} c={C.acc}>sau</Chu>
      </Phase>
      {/* cầu treo nối hai quán: đi qua chẳng được gì */}
      <Phase from={t10}>
        <Dau0 at={t10} size={84} base={<>Nối quán này <Acc>qua quán kia?</Acc></>} steps={[[w(b, 10, "chẳng"), <>Đường này {DO("chẳng có nghĩa gì")}</>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t10) }}><path d="M100 640 H740 L712 720 L730 846 H134 Q100 846 100 812Z" fill="#B08A63" /><path d="M1820 640 H1180 L1208 720 L1190 846 H1786 Q1820 846 1820 812Z" fill="#B08A63" /><path d="M100 628 H746 V654 H100Z M1174 628 H1820 V654 H1174Z" fill="#6DB37C" /><path d="M650 654 H740 L712 720 L730 846 H630 L664 740Z M1180 654 L1208 720 L1190 846 H1240 L1250 730 L1222 654Z" fill={TOI} opacity={0.15} /></svg>
        <Pop at={t10} kieu="moc" style={{ left: 180, top: 270 }}><Quan size={450} c={CH[0][2]} /></Pop><Pop at={t10 + 4} kieu="moc" style={{ left: 1290, top: 270 }}><Quan size={450} c={CH[1][2]} /></Pop>
        <Chu at={t10 + 4} x={400} y={694} w={440} size={66} c="#fff">Shopee</Chu><Chu at={w(b, 10, "tiktok")} x={1520} y={694} w={440} size={66} c="#fff">TikTok</Chu>
        {/* mỗi nửa cầu xoay rơi quanh mép vực */}
        {[0, 1].map((i) => { const k = muot(f, w(b, 10, "bằng"), w(b, 10, "bằng") + 24, 0, 1), r = Math.min(78, gay * gay * 0.34); return <svg key={i} width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transformOrigin: i ? "1180px 640px" : "740px 640px", transform: `rotate(${(i ? -1 : 1) * r}deg)`, opacity: gay ? muot(gay, 40, 60, 1, 0.9) : 1 }}><g transform={i ? "translate(1920 0) scale(-1 1)" : undefined}>{Array.from({ length: 8 }, (_, j) => { const u = (j + 0.5) / 16, y = 640 + 4 * 46 * u * (1 - u) + ngo * u; return <rect key={j} x={740 + j * 27.5 + 2} y={y - 4} width={23} height={26} rx={5} fill="#C98B4B" opacity={ti(k * 40, (i ? 16 - j : j) * 2, 4)} />; })}<path d={`M740 636 Q${740 + 110} ${636 + 46 + ngo * 0.5} 960 ${682 + ngo * 0.5}`} fill="none" stroke={C.bad} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={i ? -(1 - Math.max(0, k * 2 - 1)) * 1 : 1 - Math.min(1, k * 2)} opacity={k > 0.01 && (i === 0 || k > 0.5) ? 1 : 0} /></g></svg>; })}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${850}px, ${464 + ngo * 0.5 + gay * gay * 0.5}px) rotate(${gay * 1.2}deg)`, opacity: gay > 9 ? muot(gay, 9, 19, 1, 0) : 1 }}><Ng at={w(b, 10, "bằng") + 12} x={0} y={0} size={220} shirt={AMBER} look="short" mood="neutral" moc={[[w(b, 10, "bằng") + 24, "worried"]]} /></div>
        <Dau at={w(b, 10, "nghĩa")} x={760} y={420} size={92} goc={-7}>VÔ NGHĨA</Dau>
      </Phase>
    </>
  );
};

/* ---------- 03. Sợi dây giữa giảm giá và đơn hàng · bảng ghim · sổ cái ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), sau = w(b, 1, "sâu"), doc = w(b, 3, "dọc"), gay = w(b, 7, "gây");
  const muc = f < sau ? 0 : f < sau + 14 ? 1 : 2, thung = (at: number, n: number, x: number, at2 = at) => Array.from({ length: n }, (_, i) => { const r = i < 3 ? 0 : i < 5 ? 1 : 2, c = i < 3 ? i : i < 5 ? i - 3 + 0.5 : 1; return <Roi key={i} at={(i < 3 ? at : at2) + i * 3} x={x + c * 170} y={DAT0 - 131 * (r + 1)} cao={90} d={9}><Thung size={164} /></Roi>; });
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Hai thứ này có <Acc>dính nhau</Acc> không?</>} steps={[[w(b, 1, "bán"), <>…có {XANH("bán nhiều hơn")} không?</>], [t1, <>Giảm giá {DO("sâu hơn")}…</>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 4) }}><path d={`M640 ${560 + Math.sin(f / 14) * 8} Q880 ${700 + Math.sin(f / 11) * 26} 1240 620`} fill="none" stroke="#A3917B" strokeWidth={17} strokeLinecap="round" strokeDasharray="42 30" /></svg>
        <Pop at={0} kieu="xoay" style={{ left: 130, top: 370 }}><div style={{ position: "relative", width: 560, height: 350, transformOrigin: "20% 50%", transform: `rotate(${Math.sin(f / 13) * 3 + 6 * (swing(f, sau, 7, 120) - swing(f, sau + 4, 7, 120))}deg)` }}>{["10%", "30%", "50%"].map((t, i) => <div key={t} style={{ position: "absolute", left: 0, top: 0, opacity: i === 0 ? 1 : ti(f, sau + (i - 1) * 14, 9) }}><Mac size={560} chu={t} c={["#FB7185", "#F43F5E", C.bad][i]} /></div>)}</div></Pop>
        {thung(2, 6, 1240, w(b, 1, "nhiều") - 12)}
        <Pop at={4} kieu="xoay" style={{ left: 850, top: 420, width: 180, zIndex: 3 }}><div style={{ width: 180, height: 180, borderRadius: 90, background: C.acc, boxShadow: "inset 0 -16px 0 rgba(28,16,8,.16)", textAlign: "center", ...TO(130, "#fff"), lineHeight: "172px" }}>?</div></Pop>
        <Chu at={t1 + 4} x={400} y={750} w={560} size={60} c={C.bad}>giảm giá</Chu><Chu at={w(b, 1, "bán")} x={1500} y={310} w={560} size={60} c="#92400E">số đơn</Chu>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* mỗi sản phẩm một đinh ghim */}
      <Phase from={t2} to={t5 - 2}>
        <Dau0 at={t2} size={84} base={<>Mỗi sản phẩm là <Acc>một chấm</Acc></>} steps={[[t4, <>Tiếng Anh gọi là <Acc>scatter</Acc></>], [t3, <>Ngang: {DO("mức giảm")}, dọc: <Acc c="#92400E">số đơn</Acc></>]]} />
        <Pop at={t2} kieu="xoay" style={{ left: 700, top: 226, width: 1080, height: 514 }}><BanGhim w={1080} h={514} k={1} at={t2 + 14} nhip={1.7} c={(i) => [C.acc, ROSE, "#0369A1"][i % 3]} /></Pop>
        <Pop at={t3} kieu="quet" style={{ left: 700, top: 752 }}><Thuoc dai={1080} ngang><div style={{ position: "absolute", right: 34, top: 20, ...TO(46, "#7C2D12") }}>mức giảm giá</div></Thuoc></Pop>
        <Pop at={doc} kieu="cuon" style={{ left: 602, top: 226 }}><Thuoc dai={514}><div style={{ position: "absolute", left: -215, top: 235, width: 500, textAlign: "center", transform: "rotate(-90deg)", ...TO(46, "#7C2D12") }}>số đơn</div></Thuoc></Pop>
        <Ng at={t2} x={130} size={420} shirt={SKY} look="bob" mood="neutral" moc={[[t2 + 20, "happy"]]} raise />
        <Note top={862}>mỗi đinh ghim một sản phẩm · số minh hoạ</Note>
      </Phase>
      {/* thành dải / văng lung tung */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Thành dải đi lên: {XANH("có dính")}</>} steps={[[t6, <>Văng lung tung: <Acc c="#57534E">chưa thấy gì</Acc></>]]} />
        {[0, 1].map((i) => { const at = t5 + i * 4; return <React.Fragment key={i}><Pop at={at} kieu="moc" style={{ left: 110 + i * 880, top: 232 }}><svg width={820} height={604}><path d="M200 460 L150 604 M620 460 L670 604" stroke="#A8703A" strokeWidth={24} strokeLinecap="round" /></svg></Pop><Pop at={at} kieu="xoay" style={{ left: 110 + i * 880, top: 232, width: 820, height: 500 }}><BanGhim w={820} h={500} k={i ? 2 : 1} at={at} ghim={i ? t6 : t5 + 4} nhip={0.5} c={() => (i ? "#78716C" : "#059669")} dai={i ? 0 : muot(f, w(b, 5, "dải") - 6, w(b, 5, "dải") + 20, 0, 1)} /></Pop></React.Fragment>; })}
        <Dau at={w(b, 5, "dính") - 4} x={350} y={724} size={70} c={C.ok} goc={-5}>CÓ DÍNH</Dau><Dau at={w(b, 6, "chưa")} x={1180} y={724} size={70} c="#57534E" goc={4}>CHƯA THẤY</Dau>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* dây đã nối, nhưng ai giật ai? */}
      <Phase from={t7} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Dính thôi nhé…</>} steps={[[w(b, 7, "chưa"), <>…{DO("chưa chắc")} cái này gây ra cái kia</>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t7) }}><path d={`M560 650 Q900 ${800 + Math.sin(f / 11) * 14} 1300 660`} fill="none" stroke="#8A5527" strokeWidth={22} strokeLinecap="round" /><path d={`M560 650 Q900 ${800 + Math.sin(f / 11) * 14} 1300 660`} fill="none" stroke="#D9A066" strokeWidth={8} strokeDasharray="16 16" /></svg>
        <Pop at={t7} kieu="xoay" style={{ left: 130, top: 440 }}><div style={{ transform: `rotate(${Math.sin(f / 13) * 3}deg)`, transformOrigin: "20% 50%" }}><Mac size={500} chu="50%" /></div></Pop>
        {thung(t7, 6, 1250)}
        <Ten at={gay - 6} d="M640 410 Q960 230 1370 410" c={C.bad} net={26} />
        <Dau at={gay + 8} x={730} y={440} size={84} goc={-6}>CHƯA CHẮC</Dau>
      </Phase>
      {/* kế toán: bỏ hình, đưa bảng */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Chính xác là <Acc>bao nhiêu?</Acc></>} steps={[[t10, <>Đưa <Acc>cái bảng</Acc></>], [w(b, 9, "đừng"), <>Đối số thì {DO("đừng vẽ gì hết")}</>]]} />
        <Ng at={t8} x={110} size={480} shirt={C.acc} look="glasses" mood="neutral" moc={[[w(b, 9, "đừng"), "blank"], [t10 + 6, "happy"]]} />
        <Khi den={t10} d={10}><Bong at={t8 + 12} x={520} y={262} size={60}>Đúng từng đồng nhé!</Bong><Pop at={t9 - 10} kieu="moc" style={{ left: 1440, top: DAT0 - 400 }}><ThungRac size={350} mo={ti(f, t9, 12) - ti(f, t10 - 18, 10)} /></Pop>
          {[0, 1, 2].map((i) => { const at = w(b, 9, "đừng") - 8 + i * 9, u = Math.min(1, Math.max(0, (f - at) / 22)), x0 = 760 + i * 268, x = x0 + (1600 - x0) * u, y0 = i ? 730 : 694, y = y0 + (520 - y0) * u - Math.sin(u * Math.PI) * 190, hi = t8 + 5 + i * 5; return f < hi ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, hi) * (1 - muot(u, 0.86, 1, 0, 1)), transform: `translate(${x}px, ${y - 30 * (1 - muot(f, hi, hi + 12, 0, 1))}px) rotate(${u * 200}deg) scale(${1 - 0.45 * u})` }}>{i === 0 ? <Banh R={122} d={CH} /> : <div style={{ position: "absolute", left: -126, top: -66 }}><svg width={252} height={170} viewBox="0 0 340 230"><Hinh3 i={i === 1 ? 0 : 1} /></svg></div>}</div>; })}</Khi>
        <Khi tu={t10 - 2}><Len at={t10 - 2} style={{ left: 660, top: 232 }}><div style={{ position: "relative", width: 1130, height: 604 }}><svg width={1130} height={604} style={{ position: "absolute", left: 0, top: 0 }}><rect width={1130} height={604} rx={26} fill="#14532D" /><rect x={22} y={16} width={1086} height={566} rx={12} fill="#FFFDF4" /><path d="M22 16 H100 V582 H34 a12 12 0 0 1 -12 -12Z" fill="#DCFCE7" />{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M100 ${112 + i * 94} H1108`} stroke="#A7D7B8" strokeWidth={4} /><circle cx={61} cy={86 + i * 106} r={15} fill="#14532D" opacity={0.25} /></g>)}<path d="M560 16 V582" stroke="#F0A8A8" strokeWidth={4} /></svg>{[["Kênh", "Doanh thu"], ["Shopee", "1.071.200.000"], ["TikTok", "947.600.000"], ["Cửa hàng", "741.600.000"], ["Website", "576.800.000"], ["Zalo, khác", "782.800.000"]].map((r, i) => <div key={i} style={{ position: "absolute", left: 130, right: 56, top: i ? 116 + (i - 1) * 94 : 26, height: 90, display: "flex", justifyContent: "space-between", alignItems: "center", ...TO(i ? 60 : 50, i ? C.ink : "#166534"), fontVariantNumeric: "tabular-nums", letterSpacing: "-.02em", opacity: ti(f, t10 + 2 + i * 2) }}><span>{r[0]}</span><span>{r[1]}</span></div>)}</div></Len></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Cứu cái bánh khỏi thùng rác · cưa thước · ba giá vẽ ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11);
  const cuu = swing(f, t1 - 2, 12, 90), RR = 190 + 92 * muot(f, t2 - 4, t2 + 18, 0, 1), BX = 960 - 330 * muot(f, t2 - 4, t2 + 20, 0, 1), BY = 424 + 24 * (1 - cuu) + 102 * muot(f, t2 - 4, t2 + 20, 0, 1), gop = ti(f, w(b, 2, "hai"), 14), keo = 40 * muot(f, w(b, 3, "cũ") - 6, w(b, 3, "cũ") + 14, 0, 1);
  const cua0 = w(b, 8, "cắt") - 6, cat = muot(f, cua0 + 24, cua0 + 54, 0, 1), ve0 = muot(f, t9 - 2, t9 + 34, 0, 1), z = 1 - cat * (1 - ve0), lo = 97 * (1 - z), HT = 520, H = (v: number) => Math.max(0, ((v - lo) / (100 - lo)) * HT), YR = (v: number) => DAT0 - ((v - lo) / (100 - lo)) * HT;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Vậy bánh tròn {DO("bỏ hẳn")} hả?</>} steps={[[t4, <>Vẽ bánh: {XANH("ai cũng thấy ngay")}</>], [t3, <>Khách cũ: <Acc>70% doanh thu</Acc></>], [w(b, 2, "phần"), <>…để nói phần này <Acc>chiếm đa số</Acc></>], [t2, <>Bánh hợp với <Acc>hai ba miếng</Acc></>]]} />
        <Khi den={t2 + 6} d={12}><Pop at={0} kieu="moc" style={{ left: 800, top: DAT0 - 366 }}><ThungRac size={320} mo={1} /></Pop><Ng at={0} x={190} size={440} shirt={SKY} look="bob" mood="worried" moc={[[t1, "happy"]]} /></Khi><Khi den={w(b, 2, "hai") - 2} d={9}><Dau at={t1} x={1240} y={420} size={120} c={C.ok} goc={8}>GIỮ LẠI</Dau></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transform: `translate(${BX}px, ${BY}px) rotate(${Math.sin(f / 8) * 5 * (1 - ti(f, t1, 12))}deg)`, opacity: ti(f, 0, 7) }}><Hien k={1 - gop}><Banh R={RR} d={CH} /></Hien><Hien k={gop}><Banh R={RR} d={[["Khách cũ", 70, C.acc], ["Khách mới", 30, "#C9C2BB"]]} tach={(i) => (i ? 0 : keo)} /></Hien><div style={{ position: "absolute", left: -100 + keo * 0.8, top: 14 + keo * 0.6, width: 300, textAlign: "center", ...TO(116, "#fff"), opacity: ti(f, w(b, 3, "70%")) }}>70%</div></div>
        <Ng at={t3} x={1030} size={440} shirt={C.acc} look="long" mood="neutral" moc={[[w(b, 3, "70%"), "happy"]]} /><Pop at={w(b, 3, "cũ")} kieu="xoay" style={{ left: 1160, top: 250 }}><Icon name="heart" size={150} /></Pop>
        <Ng at={t3 + 8} x={1530} size={250} shirt="#A8A29E" look="short" mood="neutral" />
        <Chu at={w(b, 3, "cũ")} x={1250} y={754} w={440} size={60} c="#fff">khách cũ</Chu><Chu at={t3 + 14} x={1656} y={520} w={330} size={50} c="#57534E">khách mới</Chu>
        {[0, 1, 2].map((i) => <Khi key={i} tu={w(b, 2, "hai") + i * 6} den={t3 + 4}><div style={{ position: "absolute", left: 1090 + i * 220, top: 440 }}><svg width={210} height={230} viewBox="0 0 210 230" style={{ overflow: "visible" }}><path d="M20 70 L190 40 V130 L20 180Z" fill={["#C4B5FD", "#C9C2BB", "#FCD34D"][i]} /><path d="M20 70 Q90 10 190 40Z" fill="#fff" /><path d="M20 70 L190 40 V66 L20 100Z" fill="#fff" /><path d="M20 118 L190 80 V98 L20 138Z" fill="#fff" opacity={0.7} /><circle cx={96} cy={30} r={17} fill="#E11D48" /><path d="M96 14 Q104 -4 120 -4" stroke="#166534" strokeWidth={5} fill="none" /><ellipse cx={104} cy={198} rx={104} ry={16} fill="#E2DDD7" /></svg></div></Khi>)}
        <Note top={862}>số minh hoạ · góc bánh đúng tỷ lệ</Note>
      </Phase>
      {/* thước bị cưa: 98 và 100 bỗng hoá một với ba */}
      <Phase from={t5} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Còn {DO("một cái bẫy")} dính cả với cột</>} steps={[[w(b, 9, "gần"), <>…thì {XANH("gần như bằng nhau")}</>], [t9, <>Kéo về <Acc>số không</Acc>…</>], [w(b, 8, "cột"), <>Cột này {DO("cao gấp ba")} cột kia!</>], [t8, <>{DO("Cắt trục")} từ 97</>], [t7, <>98 với 100</>], [t6, <>Trục phải bắt đầu <Acc>từ số 0</Acc></>]]} />
        <Pop at={t5} kieu="moc" style={{ left: 640, top: DAT0 - HT - 34, width: 150, height: HT + 34 }}><div style={{ position: "relative", width: 150, height: HT + 34, borderRadius: "16px 16px 0 0", background: "#F6CF7A", boxShadow: "inset -26px 0 0 rgba(28,16,8,.1)", overflow: "hidden" }}><svg width={150} height={HT + 34} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 101 }, (_, v) => { const y = YR(v) - (DAT0 - HT - 34), hep = 100 - lo > 30; if (y > HT + 60 || y < 0) return null; const chinh = v % 20 === 0; const o = chinh ? 1 : v % 5 === 0 ? 0.7 : muot(100 - lo, 10, 22, 0.9, 0); return <g key={v} opacity={o}><path d={`M0 ${y} h${chinh || !hep ? 34 : 20}`} stroke="#7C4A1E" strokeWidth={5} />{(chinh || !hep) && <text x={92} y={Math.min(HT + 8, y + 17)} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#7C2D12" opacity={chinh ? 1 : muot(100 - lo, 7, 14, 1, 0)}>{v}</text>}</g>; })}</svg></div></Pop>
        {/* vòng nhấn số 0 */}
        <Khi tu={t6 + 10} den={cua0 + 24}><svg width={190} height={120} style={{ position: "absolute", left: 636, top: DAT0 - 100, overflow: "visible" }}><ellipse cx={94} cy={62} rx={78} ry={42} fill="none" stroke={C.acc} strokeWidth={10} strokeDasharray="370" strokeDashoffset={muot(f, t6 + 10, t6 + 26, 370, 0)} /></svg></Khi>
        {/* cưa ngang chân thước */}
        <Khi tu={t8 - 4} den={cua0 + 40} d={9}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${560 + Math.sin(f / 2.6) * 46 * ti(f, cua0, 6) * muot(f, cua0 + 22, cua0 + 30, 1, 0) - 260 * (1 - ti(f, t8 - 4, 14))}px, ${DAT0 - 150}px)` }}><svg width={470} height={150} viewBox="0 0 470 150" style={{ overflow: "visible", transform: "scaleX(-1)" }}><path d={`M130 20 L470 46 V86 H130Z`} fill="#CBD5E1" /><path d="M130 20 L470 46 V54 L130 34Z" fill="#fff" opacity={0.7} /><path d={`M130 86 ${Array.from({ length: 17 }, (_, i) => `L${140 + i * 20} 104 L${150 + i * 20} 86`).join(" ")}Z`} fill="#94A3B8" /><path d="M20 6 H120 Q140 10 138 40 L130 110 Q126 128 104 126 H30 Q6 124 8 96 L4 34 Q4 8 20 6Z" fill="#B45309" /><rect x={36} y={38} width={66} height={54} rx={24} fill="#FAFAF9" /></svg></div></Khi>
        {([[98, SKY, 920, t5 + 5], [100, "#7C3AED", 1290, t5 + 10]] as [number, string, number, number][]).map(([v, c, x, at]) => { const h = H(v) * muot(f, at, at + 22, 0, 1); return <React.Fragment key={v}><div style={{ position: "absolute", left: x, top: DAT0 - 620, width: 290, height: 620, opacity: ti(f, at) }}><Toa w={290} h={h} c={c} cua={64} /></div><div style={{ position: "absolute", left: x, top: 0, width: 290, textAlign: "center", ...TO(100, "#fff"), transform: `translateY(${DAT0 - h + 26}px)`, opacity: ti(f, v === 98 ? t7 : w(b, 7, "100")) }}><span style={{ background: c, borderRadius: 20, padding: "0 24px 4px" }}>{v}</span></div></React.Fragment>; })}
        {/* mép giấy rách: báo trục đã bị cắt */}
        <Hien k={cat * (1 - ve0)}><svg width={1100} height={60} style={{ position: "absolute", left: 620, top: DAT0 - 28, overflow: "visible" }}><path d={`M0 30 ${Array.from({ length: 28 }, (_, i) => `L${20 + i * 40} ${i % 2 ? 30 : 4}`).join(" ")} V52 H0Z`} fill="#FAFAF9" /><path d={`M0 30 ${Array.from({ length: 28 }, (_, i) => `L${20 + i * 40} ${i % 2 ? 30 : 4}`).join(" ")}`} fill="none" stroke={C.bad} strokeWidth={7} strokeLinejoin="round" /></svg></Hien>
        <Ng at={t5} x={150} size={430} shirt="#44403C" tie mood="neutral" moc={[[t7, "happy"], [w(b, 8, "cột") + 4, "worried"], [w(b, 9, "gần"), "happy"]]} />
        <Hien k={ti(f, w(b, 8, "gấp")) * muot(f, t9 - 2, t9 + 8, 1, 0)}><div style={{ position: "absolute", left: 930, top: 400, ...TO(150, C.bad) }}>×3?</div></Hien>
        <Note top={862}>số minh hoạ · chiều cao luôn vẽ đúng theo cái thước bên cạnh</Note>
      </Phase>
      {/* một giá vẽ nhồi ba hình, rồi tách ra ba giá */}
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={88} base={<>Mỗi hình, <Acc>một câu hỏi</Acc> thôi</>} steps={[[t11, <>Ba câu hỏi, <Acc>ba hình</Acc></>]]} />
        {[1, 0, 2].map((i) => { const k = muot(f, t11 + 4, t11 + 26, 0, 1), x = 680 + (i - 1) * 570 * k; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: i === 1 ? 2 : 1, transform: `translateX(${x}px)`, opacity: i === 1 ? 1 : ti(f, t11 + 2) }}><Pop at={i === 1 ? t10 : t11} kieu="moc" style={{ left: 0, top: 236 }}><svg width={560} height={600} viewBox="0 0 560 600" style={{ display: "block", overflow: "visible" }}><path d="M280 0 V120 M150 400 L70 600 M410 400 L490 600" stroke="#A8703A" strokeWidth={24} strokeLinecap="round" /><rect x={20} y={40} width={520} height={400} rx={14} fill="#fff" stroke="#D9C8A8" strokeWidth={12} /><rect x={10} y={440} width={540} height={26} rx={10} fill="#B7793C" /></svg></Pop></div>; })}
        {[0, 1, 2].map((i) => { const k = muot(f, t11 + 4, t11 + 26, 0, 1), x = 680 + (i - 1) * 570 * k + 110 + [-70, 40, 30][i] * (1 - k), y = 330 + [-34, 24, 56][i] * (1 - k); return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: (0.86 + 0.14 * k) * ti(f, t10 + 6 + i * 4), transform: `translate(${x}px, ${y}px) rotate(${[-7, 5, -4][i] * (1 - k)}deg) scale(${1.02})` }}><Hinh3 i={i} /></div>; })}
        {(["Kênh nào hơn?", "Lên hay xuống?", "Có dính nhau?"] as const).map((t, i) => <Pop key={t} at={t11 + 20 + i * 6} kieu="xoay" style={{ left: 125 + i * 570, top: 590, width: 530, zIndex: 5, display: "grid", placeItems: "center" }}><div style={{ background: C.acc, borderRadius: 18, padding: "10px 28px 16px", boxShadow: "inset 0 -9px 0 rgba(28,16,8,.16)", ...TO(58, "#fff"), whiteSpace: "nowrap" }}>{t}</div></Pop>)}
        <Khi den={t11 + 4} d={9}><Ng at={t10 + 2} x={150} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[t10 + 16, "worried"]]} /><Ng at={t10 + 6} x={1320} size={440} shirt="#44403C" tie mood="neutral" moc={[[t10 + 20, "blank"]]} /></Khi>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const Line12: React.FC<{ at: number; x: number; y: number; W: number; H: number; c?: string }> = ({ at, x, y, W, H, c = C.acc }) => { const f = useCurrentFrame(), X = (i: number) => x + i * W / 11, Y = (v: number) => y + H - v / 6 * H; return <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><line x1={x - 20} x2={x + W + 20} y1={y + H} y2={y + H} stroke="#D6D3D1" strokeWidth={4} /><path d={M12.map((v, i) => `${i ? "L" : "M"}${X(i)} ${Y(v)}`).join(" ")} pathLength={1} fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={lerp(f, at, at + 34, 1, 0)} opacity={0 + (1 - 0) * ti(f, at)} />{M12.map((_, i) => <text key={i} x={X(i)} y={y + H + 42} textAnchor="middle" style={{ font: `600 26px ${FONT}` }} fill={C.ink3}>T{i + 1}</text>)}</svg>; };
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6);
  // cột đứng xoay thành cột ngang: từng cột chạy thẳng tới chỗ mới, không đổi phụt
  const Bars: React.FC<{ at: number; hor?: number }> = ({ at, hor = 0 }) => { const u = (a: number, z: number) => a + (z - a) * hor; return <svg width={1160} height={430} style={{ marginTop: 20 }}>{CH.map(([t, v, c], i) => { const k = lerp(f, at + i * 3, at + 14 + i * 3, 0, 1), an = 1 - Math.sin(hor * Math.PI); return <g key={t}><rect x={u(60 + i * 180, 210)} y={u(370 - v * 12 * k, 18 + i * 70)} width={u(130, v * 32)} height={u(v * 12 * k, 50)} rx={12} fill={c} /><text x={hor > 0.5 ? 226 + v * 32 : 125 + i * 180} y={hor > 0.5 ? 54 + i * 70 : 356 - v * 12 * k} textAnchor={hor > 0.5 ? "start" : "middle"} style={{ font: `800 32px ${DISPLAY}` }} opacity={k * an}>{v}%</text><text x={hor > 0.5 ? 190 : 125 + i * 180} y={hor > 0.5 ? 52 + i * 70 : 410} textAnchor={hor > 0.5 ? "end" : "middle"} style={{ font: `${hor > 0.5 ? 700 : 600} ${hor > 0.5 ? 30 : 28}px ${FONT}` }} fill={hor > 0.5 ? C.ink : C.ink2} opacity={k * an}>{t}</text></g>; })}</svg>; };
  const turn = muot(f, t5 + 30, t5 + 52, 0, 1);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ position: "relative", height: 660 }}>
          <Khi den={t3 - 1} style={{ padding: 40 }}><Pop at={s(b, 1)} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu từng kênh tháng này</UserBubble></Pop><Bars at={s(b, 2) - 6} /></Khi>
          <Khi tu={t3} den={t5 - 1} style={{ padding: 40 }}><Pop at={t3} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu 12 tháng qua</UserBubble></Pop></Khi>
          <Khi tu={t5} style={{ padding: 40 }}><Pop at={t5} style={{ position: "relative", display: "flex", gap: 18 }}>{["Bar", "Bar ngang", "Line", "Table"].map((t, i) => <span key={t} style={{ padding: "14px 28px", borderRadius: 16, font: `700 30px ${FONT}`, background: i < 2 ? pha(i ? turn : 1 - turn, 0, C.bg2, C.acc, 1) : C.bg2, color: i < 2 ? pha(i ? turn : 1 - turn, 0, C.ink2, "#fff", 1) : C.ink2 }}>{t}</span>)}</Pop><Bars at={t5} hor={turn} /></Khi>
        </div></AppWindow></Pop>
        <Phase from={s(b, 4) - 6} to={t5 - 1}><Line12 at={s(b, 4) - 6} x={430} y={330} W={1060} H={360} /></Phase>
        <Phase from={s(b, 2)} to={t3 - 2}><Pop at={s(b, 2)} style={{ left: 370, top: 205 }}><Tag size={36}>nó chọn cột</Tag></Pop></Phase><Phase from={s(b, 4)} to={t5 - 2}><Pop at={s(b, 4)} style={{ left: 370, top: 205 }}><Tag size={36}>nó chọn đường</Tag></Pop></Phase>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t6}><Pop at={t6} style={{ left: 420, top: 260 }}><Person size={420} shirt={SKY} look="bob" mood="happy" /></Pop><Pop at={t6 + 6} style={{ left: 930, top: 310, width: 800, font: `800 74px/1.3 ${DISPLAY}`, letterSpacing: "-.03em" }}>Máy chọn hình,<br /><Moc tu={s(b, 7)}><span><Acc>bạn chọn câu hỏi</Acc></span></Moc></Pop></Phase>
    </>
  );
};

/* ---------- 05. Viết câu hỏi ra giấy, hình tự mọc ra ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t5 = s(b, 5), t6 = s(b, 6);
  const Q = ["Cái nào hơn?", "Lên hay xuống?", "Có dính nhau không?", "Chính xác bao nhiêu?"], i0 = [1, 2, 3, 4].filter((i) => f >= s(b, i)).length;
  const dang = i0 ? muot(f, s(b, i0), s(b, i0) + 20, 0, 1) : 0, px = i0 ? 690 + dang * Q[i0 - 1].length * 35 : 700, py = i0 ? 300 + (i0 - 1) * 132 : 330;
  const px0 = i0 > 1 ? 690 + Q[i0 - 2].length * 35 : 700, tr = i0 ? muot(f, s(b, i0) - 0, s(b, i0) + 5, 0, 1) : 1, BX = px0 + (px - px0) * tr, BY = (i0 > 1 ? 300 + (i0 - 2) * 132 : 330) + (py - (i0 > 1 ? 300 + (i0 - 2) * 132 : 330)) * tr, viet = i0 && dang < 1 ? Math.sin(f * 1.3) * 7 : 0;
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Trước khi vẽ, <Acc>viết câu hỏi ra giấy</Acc></>} steps={[[t5, <>Câu hỏi rõ, {XANH("biểu đồ tự chọn được")}</>]]} />
        <Ng at={0} x={110} size={450} shirt={SKY} look="bob" mood="neutral" moc={[[t5, "happy"]]} />
        <Pop at={2} kieu="moc" style={{ left: 600, top: 232 }}><svg width={1200} height={604} style={{ display: "block", overflow: "visible" }}><rect x={12} y={18} width={1180} height={586} rx={18} fill={TOI} opacity={0.12} /><rect width={1184} height={590} rx={18} fill="#FFFDF2" /><path d="M0 18 a18 18 0 0 1 18 -18 H1166 a18 18 0 0 1 18 18 V40 H0Z" fill={C.acc} />{Array.from({ length: 15 }, (_, i) => <g key={i}><circle cx={50 + i * 77} cy={26} r={10} fill="#FAFAF9" /><path d={`M${50 + i * 77} 26 V-14`} stroke="#8A817A" strokeWidth={8} strokeLinecap="round" /></g>)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M40 ${172 + i * 132} H1144`} stroke="#C7D8F0" strokeWidth={5} />)}</svg></Pop>
        {Q.map((t, i) => <div key={t} style={{ position: "absolute", left: 680, top: 314 + i * 132, whiteSpace: "nowrap", ...TO(76, "#1E3A8A") }}><Go at={s(b, i + 1)} toi={s(b, i + 1) + 20}>{t}</Go></div>)}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${BX + viet * 0.4}px, ${BY + 90 + viet}px)`, opacity: ti(f, 6) * muot(f, t5 - 6, t5 + 6, 1, 0) }}><div style={{ position: "absolute", left: -26, top: 0, width: 52, height: 280, transform: `rotate(${-[40, 40, 50, 60, 76][i0] - (1 - tr) * -10}deg)`, transformOrigin: "50% 0" }}><div style={{ position: "absolute", left: 0, top: 0, width: 52, height: 280 }}><But w={52} h={280} c={AMBER} /></div></div></div>
        {[0, 1, 2, 3].map((i) => <Pop key={i} at={t5 + 4 + i * 8} kieu="moc" style={{ left: 1520, top: 282 + i * 132, width: 200, height: 122 }}>{i < 3 ? <svg width={200} height={122} viewBox="0 -10 340 240" style={{ overflow: "visible" }}><Hinh3 i={i} /></svg> : <svg width={200} height={122} viewBox="0 0 200 122"><rect x={14} width={172} height={120} rx={10} fill="#14532D" /><rect x={22} y={6} width={156} height={108} rx={5} fill="#FFFDF4" />{[0, 1, 2].map((r) => <path key={r} d={`M34 ${30 + r * 31} H90 M112 ${30 + r * 31} H166`} stroke={r ? "#57534E" : "#16A34A"} strokeWidth={11} strokeLinecap="round" />)}</svg>}</Pop>)}
      </Phase>
      <Phase from={t6}><OutroCard at={t6} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Mắt người" },
  "02": { S: B02, tag: "So sánh, xu hướng" },
  "03": { S: B03, tag: "Quan hệ, tra cứu" },
  "04": { S: B04, tag: "Hai cái bẫy" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_BIEUDO = LV.total;
export const LongBieuDo = LV.Video;
