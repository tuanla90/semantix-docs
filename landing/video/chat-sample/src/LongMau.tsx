import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Note, muot, swing,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person, nhac } from "./illus";
import { XeTai } from "./hinh";
import { Bong, Dam, Dat, Dau, Quan, Roi, Thung } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng } from "./canh";
import TJ from "../../videos/mau-va-tong-the/timings.json";
import BJ from "../../videos/mau-va-tong-the/beats.json";
import { ti, Khi, pha } from "./mem";

/* BẢN DÀI "Mẫu và tổng thể: ba khách khen" (slug mau-va-tong-the). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Các lần bốc bi là mô phỏng thật (bốc không hoàn lại từ 600 đỏ / 400 xanh, hạt giống cố định). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "mau-va-tong-the");
([["Một trăm phần trăm", "100%"], ["một nghìn viên", "1.000 viên"], ["Sáu trăm đỏ", "600 đỏ"], ["bốn trăm xanh", "400 xanh"], ["hai trăm viên", "200 viên"], ["sáu mươi phần trăm", "60%"], ["một nghìn sáu", "1.600"], ["một trăm người", "100 người"], ["bốn trăm người", "400 người"], ["năm trăm người", "500 người"], ["Năm trăm người", "500 người"], ["Chín mươi phần trăm", "90%"], ["ba mươi ba phần trăm", "33%"], ["năm phần trăm", "5%"], ["chín trăm sáu mươi", "960"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const RED = "#EF4444", BLUE = "#3B82F6";
let seed = 20;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const draw = (n: number) => { let r = 600, t = 1000, k = 0; for (let i = 0; i < n; i++) { if (rnd() < r / t) { k++; r--; } t--; } return k; };
const D3 = Array.from({ length: 10 }, () => draw(3)), D10 = Array.from({ length: 10 }, () => draw(10)), D200 = Array.from({ length: 10 }, () => draw(200));
const COLORS = (() => { const a = Array.from({ length: 1000 }, (_, i) => i < 600); let q = 7; for (let i = 999; i > 0; i--) { q = (q * 16807) % 2147483647; const j = q % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; })();

/* ---------- đồ dùng riêng của bài ---------- */
const Bi: React.FC<{ c: string; size?: number }> = ({ c, size = 90 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={48} fill={c} /><path d="M50 98 A48 48 0 0 0 98 50 A60 60 0 0 1 50 98Z M98 50 A48 48 0 0 1 14 82 A56 56 0 0 0 98 50Z" fill="#1C1008" opacity={0.16} /><ellipse cx={34} cy={29} rx={16} ry={10} fill="#fff" opacity={0.6} transform="rotate(-35 34 29)" /></svg>;
/** hộp kính 1.000 viên bi, 40 x 25, đúng 600 đỏ 400 xanh; do = tô hết một màu */
const Hop: React.FC<{ W?: number; at?: number }> = ({ W = 720, at = 0 }) => { const f = useCurrentFrame(); return <svg width={W} height={W * 0.68} viewBox="0 0 440 299" style={{ display: "block", overflow: "visible" }}><rect x={4} y={6} width={432} height={289} rx={18} fill="#EAF6FC" />{COLORS.map((r, i) => { const h = Math.floor(i / 40), k = muot(f, at + (24 - h) * 0.9, at + 7 + (24 - h) * 0.9, 0, 1); return k <= 0 ? null : <circle key={i} cx={22 + (i % 40) * 10.15} cy={34 + h * 10.1 - (1 - k) * 40} r={4.9} fill={r ? RED : BLUE} opacity={k} />; })}<rect x={4} y={6} width={432} height={289} rx={18} fill="none" stroke="#9CC7DD" strokeWidth={7} /><path d="M20 40 V250" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} /><rect x={-4} y={-2} width={448} height={20} rx={8} fill="#7DB4CF" /><path d="M8 4 H330" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} /></svg>; };
/** cái tô có nhãn */
const To: React.FC<{ w: number; c?: string; children?: React.ReactNode; size?: number }> = ({ w: W, c = "#7C3AED", children, size = 50 }) => <div style={{ position: "relative", width: W, height: W * 0.46 }}><svg width={W} height={W * 0.46} viewBox="0 0 200 92" style={{ display: "block", overflow: "visible" }}><path d="M4 8 H196 Q192 66 142 82 H58 Q8 66 4 8Z" fill={c} /><path d="M196 8 Q192 66 142 82 H112 Q158 60 164 8Z" fill="#1C1008" opacity={0.15} /><rect x={58} y={80} width={84} height={12} rx={4} fill={c} /><rect x={58} y={80} width={84} height={12} rx={4} fill="#1C1008" opacity={0.25} /><rect x={0} y={2} width={200} height={13} rx={6.5} fill="#fff" /><rect x={0} y={9} width={200} height={6} rx={3} fill="#1C1008" opacity={0.12} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: W * 0.1, height: W * 0.27, display: "grid", placeItems: "center", ...TO(size, "#fff"), lineHeight: 1 }}>{children}</div></div>;
/** nồi kính nhìn thấu bên trong; phần trong nồi vẽ bằng children (toạ độ theo khung W x H) */
const NoiCanh: React.FC<{ w: number; h: number; muc?: number; mau?: string; children?: React.ReactNode }> = ({ w: W, h: H, muc = 0.16, mau = "#FCD9A0", children }) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block", overflow: "visible" }}>
  <path d={`M-52 ${H * 0.3} h70 v46 h-70 a23 23 0 0 1 0 -46Z M${W + 52} ${H * 0.3} h-70 v46 h70 a23 23 0 0 0 0 -46Z`} fill="#64748B" /><path d={`M10 0 V${H - 70} Q10 ${H} 80 ${H} H${W - 80} Q${W - 10} ${H} ${W - 10} ${H - 70} V0Z`} fill="#EAF2F7" />
  <path d={`M24 ${H * muc} V${H - 72} Q24 ${H - 14} 82 ${H - 14} H${W - 82} Q${W - 24} ${H - 14} ${W - 24} ${H - 72} V${H * muc}Z`} fill={mau} /><ellipse cx={W / 2} cy={H * muc} rx={W / 2 - 24} ry={15} fill="#fff" opacity={0.45} />{children}
  <path d={`M10 0 V${H - 70} Q10 ${H} 80 ${H} H${W - 80} Q${W - 10} ${H} ${W - 10} ${H - 70} V0`} fill="none" stroke="#94A3B8" strokeWidth={16} strokeLinejoin="round" /><path d={`M44 40 V${H - 110}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.6} /><rect x={-8} y={-12} width={W + 16} height={26} rx={13} fill="#64748B" /><rect x={10} y={-7} width={W * 0.7} height={7} rx={3.5} fill="#fff" opacity={0.4} />
</svg>;
/** vật to hiện êm, nhích lên từ dưới */
const Len: React.FC<{ at: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = muot(f, at - 1, at + 15, 0, 1); return f < at - 1 ? null : <div style={{ position: "absolute", ...style, opacity: Math.min(1, k * 1.15), transform: k < 1 ? `translateY(${(1 - k) * 46}px)` : undefined }}>{children}</div>; };
/** cái vá dài: tay nắm ở (hx,hy), lòng vá nằm ngang tại (bx,by) */
const Va: React.FC<{ hx: number; hy: number; bx: number; by: number; children?: React.ReactNode }> = ({ hx, hy, bx, by, children }) => { const x = bx - 88, y = by - 2, d = Math.hypot(x - hx, y - hy), ux = (x - hx) / d, uy = (y - hy) / d, p = (k: number) => `${hx + ux * k} ${hy + uy * k}`; return <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 1 }}><path d={`M${p(0)} L${x} ${y}`} stroke="#64748B" strokeWidth={20} strokeLinecap="round" /><path d={`M${p(-70)} L${p(60)}`} stroke="#7C2D12" strokeWidth={28} strokeLinecap="round" /><path d={`M${p(-66)} L${p(56)}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.25} /><g transform={`translate(${bx} ${by})`}>{children}<path d="M-104 0 H104 Q98 78 0 82 Q-98 78 -104 0Z" fill="#94A3B8" /><path d="M104 0 Q98 78 0 82 Q70 58 74 0Z" fill="#1C1008" opacity={0.16} /><path d="M-86 16 Q-76 52 -42 66" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.5} /><rect x={-110} y={-7} width={220} height={14} rx={7} fill="#CBD5E1" /></g></svg>; };
/** hình người nhỏ, dùng trong svg */
const Nho: React.FC<{ x: number; y: number; o?: number; c: string }> = ({ x, y, o = 60, c }) => <g transform={`translate(${x} ${y}) scale(${o / 60})`} fill={c}><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></g>;
/** túi xách, món mới của shop */
const TuiXach: React.FC<{ size?: number }> = ({ size = 320 }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><path d="M62 76 C62 6 138 6 138 76" fill="none" stroke="#92400E" strokeWidth={13} strokeLinecap="round" /><path d="M34 70 H166 L186 184 Q187 198 172 198 H28 Q13 198 14 184Z" fill="#F43F5E" /><path d="M142 70 H166 L186 184 Q187 198 172 198 H140 Q156 130 142 70Z" fill="#1C1008" opacity={0.15} /><path d="M30 92 L34 70 H166 L170 92 Q172 132 100 134 Q28 132 30 92Z" fill="#E11D48" /><path d="M44 80 H126" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.4} /><rect x={82} y={116} width={36} height={34} rx={8} fill="#FBBF24" /><circle cx={100} cy={131} r={6} fill="#92400E" /><path d="M22 186 H178" stroke="#fff" strokeWidth={3} strokeDasharray="9 7" opacity={0.5} /></svg>;
const Be: React.FC<{ at: number; x: number; w: number; h: number; c?: string; size?: number; z?: number; children?: React.ReactNode }> = ({ at, x, w: W, h: H, c = "#57504A", size = 52, z = 2, children }) => <Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - H, width: W, height: H, borderRadius: "16px 16px 0 0", background: c, boxShadow: "inset 0 10px 0 rgba(255,255,255,.14), inset -26px 0 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", textAlign: "center", ...TO(size, "#fff"), zIndex: z }}>{children}</Pop>;

/* ---------- 00. Ba khách khen ---------- */
const KH = [["Mê quá chị ơi!", "bob", SKY, "em họ"], ["Đúng thứ em cần!", "curly", AMBER, "bạn thân"], ["Mua thêm nha!", "glasses", EMERALD, "dễ tính sẵn"]] as const;
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t10 = s(b, 10), me = w(b, 1, "mê"), gap = w(b, 4, "gấp");
  const mucA = t10 + 14, mucB = mucA + 34, nhung = Math.sin(muot(f, mucA, mucB, 0, 1) * Math.PI);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Bạn vừa <Acc>ra món mới</Acc></>} steps={[[t3, <>Khách nào <Acc c="#047857">cũng khen!</Acc></>], [t2, <>Ba <Acc c="#047857">trên ba</Acc></>], [t1, <>Ba khách đầu tiên <Acc>nhắn liền</Acc></>]]} />
        <Ng at={0} x={90} size={420} shirt={ROSE} look="bun" mood="happy" raise={nhac(f, t3)} />
        <Be at={0} x={556} w={330} h={130} c={C.acc} size={58}>món mới</Be><Pop at={4} kieu="moc" style={{ left: 561, top: DAT0 - 130 - 322 }}><div style={{ transform: `rotate(${swing(f, 10, 5, 90) * 4 - 4}deg)`, transformOrigin: "50% 100%" }}><TuiXach size={320} /></div></Pop>
        {KH.map(([q, l, c], i) => <React.Fragment key={q}><Ng at={t1 - 4 + i * 5} x={930 + i * 298} size={292} shirt={c} look={l} mood="happy" /><Khi den={t2 + 4}><Bong at={me + i * 11} x={[900, 1170, 1486][i]} y={[424, 292, 424][i]} size={44} c={c}>{q}</Bong></Khi><Roi at={t2 + 4 + i * 5} x={1006 + i * 298} y={428} cao={100}><Icon name="heart" size={140} /></Roi></React.Fragment>)}
        <Chu at={t3} x={1376} y={214} w={900} size={196} c={C.ok}>100%</Chu>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Nhập kho <Acc c={C.bad}>gấp ba</Acc> thôi!</>} />
        <Ng at={t4 - 6} x={90} size={420} shirt={ROSE} look="bun" mood="happy" raise={1} />
        {Array.from({ length: 18 }, (_, i) => { const h = Math.floor(i / 6); return <Roi key={i} at={h === 0 ? t4 + i : gap - 6 + (i - 6) * 1.8} x={560 + (i % 6) * 208 + (h === 1 ? 14 : 0)} y={DAT0 - 158 * (h + 1)} cao={[120, 150, 95][h]} d={9}><Thung size={196} c={h === 0 ? "#D9A066" : h === 1 ? "#E8A04E" : "#F0B25E"} /></Roi>; })}
      </Phase>
      <Phase from={t5} to={t10 - 2}>
        <Pop at={t5} kieu="cuon" style={{ left: 100, top: 214, width: 1720, height: DAT0 - 214, borderRadius: "26px 26px 0 0", background: "#E9E3DA", overflow: "hidden" }}>{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 50 + i * 100, height: 8, background: "#CFC6B9" }} />)}{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 60 + i * 560, top: -60, width: 480, height: 760, background: "linear-gradient(#FFF7D6, rgba(255,247,214,0))", clipPath: "polygon(38% 0,62% 0,100% 100%,0 100%)", opacity: 0.35 + 0.65 * ti(f, s(b, 7 + i), 12) }} />)}</Pop>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Khoan.</>} steps={[[s(b, 9), <>…và người <Acc c="#B45309">dễ tính sẵn</Acc></>], [s(b, 8), <>…<Acc c="#B45309">bạn thân</Acc></>], [s(b, 7), <>Toàn người nhà: <Acc c="#B45309">em họ</Acc></>], [s(b, 6), <>Ba người đó <Acc>là ai?</Acc></>]]} />
        {KH.map(([, l, c, ai], i) => { const lat = w(b, 7 + i, ["em", "bạn", "dễ"][i]) - 3, k = muot(f, lat, lat + 12, 0, 1); return <React.Fragment key={ai}><Ng at={t5 + 2 + i * 4} x={150 + i * 560} size={440} shirt={c} look={l} mood="happy" moc={[[s(b, 6), "neutral"], [lat, i === 1 ? "happy" : i === 2 ? "happy" : "worried"]]} /><Pop at={t5 + 8 + i * 4} kieu="moc" style={{ left: 170 + i * 560, top: DAT0 - 142, zIndex: 3 }}><div style={{ width: 400, height: 124, borderRadius: 20, border: "8px solid #57504A", boxSizing: "border-box", background: k > 0.5 ? "#FEF3C7" : "#fff", transform: `scaleY(${1 - 0.9 * Math.sin(k * Math.PI)})`, display: "grid", placeItems: "center", ...TO(k > 0.5 ? 66 : 80, k > 0.5 ? "#92400E" : "#A8A29E") }}>{k > 0.5 ? ai : "?"}</div></Pop></React.Fragment>; })}
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={88} base={<>Hỏi bao nhiêu người <Acc>mới đủ tin?</Acc></>} />
        <Be at={t10} x={150} w={420} h={130} c="#B7793C" />
        <Ng at={t10} x={130} y={DAT0 - 130 - 440} size={440} shirt={ROSE} look="bun" mood="neutral" cam={1} z={2} />
        <Len at={t10 + 1} style={{ left: 740, top: 520 }}><NoiCanh w={960} h={DAT0 - 520}>{Array.from({ length: 48 }, (_, i) => <Nho key={i} x={84 + (i % 16) * 53} y={136 + Math.floor(i / 16) * 72 + Math.sin(f / 13 + i) * 4} o={70} c={["#B45309", "#9A3412", "#7C3AED", "#0369A1", "#047857"][(i * 7) % 5]} />)}</NoiCanh></Len>
        <div style={{ opacity: ti(f, t10 + 2, 8) }}><Va hx={643} hy={DAT0 - 130 - 206} bx={1100 + 20 * nhung} by={400 + 220 * nhung}>{f > mucA + 17 && [0, 1, 2].map((i) => <Nho key={i} x={-54 + i * 54} y={14} o={78} c={["#7C3AED", "#0369A1", "#047857"][i]} />)}</Va></div>
      </Phase>
    </>
  );
};

/** 200 viên bi chất thành ụ: số viên mỗi hàng từ dưới lên */
const DONG = [20, 20, 20, 19, 19, 18, 17, 16, 15, 13, 11, 8, 4];
/* ---------- 01. Hộp một nghìn viên bi ---------- */
const BiMat: React.FC<{ S: number; k: number }> = ({ S, k }) => <svg width={S} height={S} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, opacity: k, overflow: "visible" }}><path d="M65.5 36 L76 31 L74.5 37 L79 41 L65.5 41.5Z" fill="#5B21B6" /><path d="M32.6 33.4 Q50 30.4 67.4 33.4 V42.4 Q50 45 32.6 42.4Z" fill={C.acc} /><path d="M32.6 39.4 Q50 42 67.4 39.4 V42.4 Q50 45 32.6 42.4Z" fill="#1C1008" opacity={0.2} /></svg>;
/** ống kính: cột đỏ cao đúng tỷ lệ đỏ của một lần bốc, phần xanh ở trên */
const Khay: React.FC<{ x: number; at: number; d: number[]; n: number; ten: string; vao: number }> = ({ x, at, d, n, ten, vao }) => { const f = useCurrentFrame(), H = 400; return <div style={{ position: "absolute", left: x, top: 330 }}>
  <svg width={516} height={H + 20} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ti(f, vao) }}>{d.map((k, i) => { const X = 20 + i * 48, q = muot(f, at + i * 3, at + 16 + i * 3, 0, 1), hd = (k / n) * H * q, hx = (1 - k / n) * H * q; return <g key={i}><defs><clipPath id={`ong${n}${i}`}><rect x={X} y={0} width={40} height={H} rx={17} /></clipPath></defs><rect x={X} y={0} width={40} height={H} rx={17} fill="#E6F1F7" /><g clipPath={`url(#ong${n}${i})`}><rect x={X} y={H - hd} width={40} height={hd} fill={RED} /><rect x={X} y={H - hd - hx} width={40} height={hx} fill={BLUE} opacity={0.9} />{n < 20 && Array.from({ length: n - 1 }, (_, j) => <rect key={j} x={X} y={H - ((j + 1) * H * q) / n - 1.5} width={40} height={3} fill="#fff" opacity={0.65} />)}<rect x={X + 27} y={0} width={13} height={H} fill="#1C1008" opacity={0.12} /><rect x={X + 7} y={14} width={6} height={H - 28} rx={3} fill="#fff" opacity={0.45} /></g><rect x={X - 4} y={-8} width={48} height={14} rx={7} fill="#9CC7DD" /></g>; })}</svg>
  <Pop at={vao} kieu="moc" style={{ left: 0, top: H - 26, width: 516, height: 132, borderRadius: 18, background: "#B7793C", boxShadow: "inset 0 10px 0 rgba(255,255,255,.2), inset 0 -18px 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", ...TO(68, "#fff") }}>{ten}</Pop></div>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6), t8 = s(b, 8), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), boc = t2 + 6, gan = w(b, 4, "gần");
  const chong = (hang: number[], n: number, k: number, d: number, x: number, day: number, mau?: string) => { let j = 0; return hang.flatMap((m, r) => Array.from({ length: m }, (_, q) => { const i = j++; return <div key={i} style={{ position: "absolute", left: x + (q - m / 2) * d, top: day - d - r * d * 0.86 }}><Bi c={mau ?? ((i * 7 + 3) % n < k ? RED : BLUE)} size={d} /></div>; })); };
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Một hộp, <Acc>1.000 viên bi</Acc></>} steps={[[t2, <>Nhắm mắt <Acc>bốc</Acc></>], [s(b, 1), <><Acc c={C.bad}>600 đỏ</Acc>, <Acc c="#1D4ED8">400 xanh</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 110, top: DAT0 - 571 }}><Hop W={840} at={-8} /></Pop>
        <Khi den={t2 + 2}><Pop at={w(b, 1, "600")} style={{ left: 1010, top: 242, display: "flex", alignItems: "center", gap: 22, ...TO(110, C.bad) }}><Bi c={RED} size={104} />600</Pop><Pop at={w(b, 1, "400")} style={{ left: 1010, top: 376, display: "flex", alignItems: "center", gap: 22, ...TO(110, "#1D4ED8") }}><Bi c={BLUE} size={104} />400</Pop></Khi>
        <Ng at={2} x={1370} size={450} shirt={EMERALD} look="short" mood="neutral" moc={[[t2, "happy"]]} /><div style={{ position: "absolute", left: 1370, top: DAT0 - 450 }}><BiMat S={450} k={ti(f, t2)} /></div>
        {[0, 1, 2].map((i) => { const a = boc + i * 5, u = muot(f, a, a + 20, 0, 1); return f < a ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, a, 4), transform: `translate(${640 + (1072 + i * 70 - 640) * u}px, ${300 + (DAT0 - 190 - 300) * u - Math.sin(u * Math.PI) * 70}px)` }}><Bi c={i < 2 ? RED : BLUE} size={84} /></div>; })}
        <Pop at={4} kieu="moc" style={{ left: 1040, top: DAT0 - 134, zIndex: 3 }}><To w={290} c="#7C3AED" /></Pop>
        <Note top={862}>hộp vẽ đủ 1.000 viên</Note>
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Mỗi lần bốc <Acc>3 viên</Acc></>} steps={[[t5, <>Tưởng hộp chỉ có <Acc c={C.bad}>một màu</Acc></>], [gan - 4, <>Gần 3 lần ra <Acc c={C.bad}>toàn một màu</Acc></>], [s(b, 4), <>Bốc <Acc>mười lần</Acc></>]]} />
        {[500, 800].map((y) => <Pop key={y} at={t3} kieu="moc" style={{ left: 90, top: y, width: 1190, height: 36, borderRadius: 12, background: "#B7793C", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.18)" }}>{null}</Pop>)}
        {D3.map((k, i) => { const x = 104 + (i % 5) * 234, y = 500 + Math.floor(i / 5) * 300, at = t3 + 5 + i * 5, mot = k === 0 || k === 3, m = ti(f, gan + i, 10); return <div key={i} style={{ opacity: mot ? 1 : 1 - 0.55 * m }}>{[0, 1, 2].map((j) => <Roi key={j} at={at + j * 3} x={x + 14 + j * 66} y={y - 168 - (j === 1 ? 14 : 0)} cao={90} d={8}><Bi c={j < k ? RED : BLUE} size={76} /></Roi>)}<Pop at={t3 + i} kieu="moc" style={{ left: x, top: y - 101 }}><To w={220} c={mot ? pha(f, gan + i, "#78716C", "#F59E0B") : "#78716C"} size={52}>{i + 1}</To></Pop></div>; })}
        <Ng at={t3 + 2} x={1390} size={420} shirt={EMERALD} look="short" mood="neutral" moc={[[gan, "worried"], [t5, "happy"]]} />
        <Pop at={t5 + 6} kieu="xoay" style={{ left: 1330, top: 214 }}><svg width={490} height={250} viewBox="0 0 490 250" style={{ display: "block", overflow: "visible" }}><circle cx={250} cy={252} r={14} fill="#DDD0F7" /><path d="M80 226 Q10 216 22 150 Q30 104 82 104 Q92 26 180 28 Q238 -8 296 34 Q388 12 408 88 Q478 96 474 158 Q468 222 400 226Z" fill="#DDD0F7" /><rect x={128} y={58} width={240} height={146} rx={14} fill="#fff" />{Array.from({ length: 28 }, (_, i) => <g key={i}><circle cx={150 + (i % 7) * 33} cy={80 + Math.floor(i / 7) * 34} r={15} fill={RED} /><circle cx={145 + (i % 7) * 33} cy={74 + Math.floor(i / 7) * 34} r={4} fill="#fff" opacity={0.6} /></g>)}<rect x={128} y={58} width={240} height={146} rx={14} fill="none" stroke="#9CC7DD" strokeWidth={8} /></svg></Pop>
        <Note top={862}>mười lần bốc mô phỏng · tính ra chừng 28% số lần toàn một màu</Note>
      </Phase>
      <Phase from={t6} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Bốc <Acc>10 viên</Acc></>} steps={[[s(b, 9), <>Lần nào cũng <Acc c={C.bad}>quanh 60% đỏ</Acc></>], [t8, <>Bốc <Acc>200 viên</Acc></>], [s(b, 7), <>Đỡ hơn, vẫn <Acc>còn nhảy</Acc></>]]} />
        <Khay x={100} vao={t6 - 6} at={t6 - 14} d={D3} n={3} ten="3 viên" /><Khay x={652} vao={t6 - 4} at={t6 + 8} d={D10} n={10} ten="10 viên" /><Khay x={1204} vao={t6 - 2} at={t8 + 4} d={D200} n={200} ten="200 viên" />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t6 + 4) }}><path d="M96 490 H1716" stroke="#fff" strokeWidth={13} /><path d="M96 490 H1716" stroke={C.ink} strokeWidth={7} strokeDasharray="24 15" /></svg>
        <Chu at={t6 + 6} x={1732} y={446} w={140} trai size={66}>60%</Chu>
        <Note top={862}>mỗi ống một lần bốc · phần đỏ là tỷ lệ bi đỏ, vẽ đúng tỷ lệ · mô phỏng</Note>
      </Phase>
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={88} base={<>Cái hộp <Acc>không đổi</Acc></>} steps={[[t12, <>Ba khách khen = <Acc c={C.bad}>bốc 3 viên</Acc></>], [t11, <>Chỉ <Acc>số viên bốc</Acc> là đổi</>]]} />
        <Pop at={t10} kieu="moc" style={{ left: 110, top: DAT0 - 490 }}><Hop W={720} at={t10 - 40} /></Pop>
        <Khi den={t12 + 2}>{([[3, 2, 960, 220, [2, 1], 74], [10, 6, 1220, 250, [4, 3, 2, 1], 58], [200, 122, 1610, 400, [], 20]] as [number, number, number, number, number[], number][]).map(([n, k, cx, W, hang, d], i) => { const at = t10 + 6 + i * 4, day = DAT0 - W * 0.46 + 14, vao = t11 + 2 + i * 12; return <React.Fragment key={n}><div style={{ opacity: ti(f, vao), transform: `translateY(${-30 * (1 - muot(f, vao, vao + 10, 0, 1))}px)` }}>{n < 100 ? chong(hang, n, k, d, cx, day) : DONG.flatMap((m, r) => Array.from({ length: m }, (_, q) => [r, q, m] as const)).map(([r, q, m], j) => { return <div key={j} style={{ position: "absolute", left: cx + (q - m / 2) * 19.5, top: day - 24 - r * 16.5 }}><Bi c={(j * 77 + 5) % 200 < k ? RED : BLUE} size={21} /></div>; })}</div><Pop at={at} kieu="moc" style={{ left: cx - W / 2, top: DAT0 - W * 0.46, zIndex: 2 }}><To w={W} c="#57504A" size={[58, 64, 92][i]}><span style={{ opacity: ti(f, vao) }}>{n}</span></To></Pop></React.Fragment>; })}</Khi>
        {KH.map(([, l, c], i) => <React.Fragment key={l}><Ng at={t12 + i * 5} x={900 + i * 306} size={300} shirt={c} look={l} mood="happy" /><Bong at={w(b, 12, "khen") - 4 + i * 5} x={966 + i * 306} y={318} c={c}><Bi c={RED} size={104} /></Bong></React.Fragment>)}
        <Note top={862}>số bi trong tô vẽ đúng số lượng · mô phỏng</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Vắt chanh, bia phi tiêu, ba cái tô ---------- */
/** bia: 20px = 1 điểm phần trăm, vòng ngoài cùng là 10 điểm */
const Bia: React.FC<{ r: number; k: number; seed: number }> = ({ r, k, seed: s0 }) => { const f = useCurrentFrame(); return <svg width={420} height={420} viewBox="-210 -210 420 420" style={{ display: "block", overflow: "visible" }}><circle r={206} fill="#57504A" />{[200, 150, 100, 50].map((R, i) => <circle key={R} r={R} fill={i % 2 ? "#FFF7E8" : "#F6C9C4"} />)}<path d="M145 -145 A205 205 0 0 1 0 205 A260 260 0 0 0 145 -145Z" fill="#1C1008" opacity={0.08} /><circle r={7} fill={C.ink} />
  <circle r={r * muot(f, k, k + 14, 0, 1)} fill="rgba(124,58,237,.2)" stroke={C.acc} strokeWidth={7} strokeDasharray="17 11" />
  {Array.from({ length: 11 }, (_, i) => { const a = i * 2.4 + s0, q = Math.sqrt((i + 0.6) / 11) * r * 0.9, x = Math.cos(a) * q, y = Math.sin(a) * q, t = k + 4 + i * 2, u = muot(f, t, t + 7, 0, 1); return f < t ? null : <g key={i} opacity={Math.min(1, u * 2)} transform={`translate(${x + (1 - u) * 90} ${y + (1 - u) * 60})`}><path d="M0 0 L24 16" stroke="#475569" strokeWidth={5} strokeLinecap="round" /><path d="M20 13 L31 11 L40 18 L33 21 L32 29 L22 22Z" fill={ROSE} /><circle r={5.5} fill={C.ink} /></g>; })}</svg>; };
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), it = w(b, 1, "càng");
  const VAT = [6, 40, it, it + 24], TANG = [130, 62, 28, 11], muc = VAT.reduce((a, t, i) => a + TANG[i] * muot(f, t + 6, t + 20, 0, 1), 0), ep = VAT.reduce((a, t, i) => a + [52, 24, 12, 6][i] * muot(f, t, t + 8, 0, 1), 0), nhun = VAT.reduce((a, t) => a + 26 * Math.sin(muot(f, t - 6, t + 2, 0, 1) * Math.PI), 0);
  const R: [number, string, number, string, number, number, number][] = [[5, "100 người", 10, "±10", s(b, 2), w(b, 2, "lệch"), 5], [20, "400 người", 5, "±5", s(b, 3), w(b, 3, "lệch"), 10], [80, "1.600 người", 2.5, "±2,5", s(b, 4), w(b, 4, "1.600"), 16]];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Càng nhiều <Acc>càng tốt?</Acc></>} steps={[[it - 4, <>…càng về sau <Acc c={C.bad}>càng ít lời</Acc></>], [t1, <><Acc c="#047857">Đúng</Acc>, nhưng…</>]]} />
        <Ng at={0} x={130} size={460} shirt={AMBER} look="curly" mood="happy" moc={[[it, "blank"]]} />
        {/* bàn ép chanh: mỗi lần ép ra ít nước hơn lần trước */}
        <Pop at={0} kieu="moc" style={{ left: 820, top: 236, width: 860, height: DAT0 - 236 }}><svg width={860} height={600} viewBox="0 0 860 620" preserveAspectRatio="none" style={{ display: "block", overflow: "visible" }}>
          <rect x={60} y={20} width={44} height={584} rx={12} fill="#64748B" /><rect x={756} y={20} width={44} height={584} rx={12} fill="#64748B" /><rect x={86} y={20} width={18} height={584} fill="#1C1008" opacity={0.16} /><rect x={782} y={20} width={18} height={584} fill="#1C1008" opacity={0.16} /><rect x={30} y={0} width={800} height={48} rx={18} fill="#475569" /><rect x={50} y={8} width={560} height={9} rx={4.5} fill="#fff" opacity={0.3} /><rect x={10} y={592} width={840} height={28} rx={12} fill="#475569" />
          <rect x={414} y={40} width={32} height={60 + ep - nhun} fill="#94A3B8" /><rect x={250} y={92 + ep - nhun} width={360} height={36} rx={14} fill="#475569" />
          <g transform={`translate(430 252) scale(${1 + ep / 260} ${1 - ep / 172})`}><path d="M-150 0 Q-150 -124 0 -124 Q150 -124 150 0Z" fill="#FACC15" /><path d="M60 -112 Q150 -90 150 0 H92 Q108 -66 60 -112Z" fill="#1C1008" opacity={0.13} /><path d="M-112 -46 Q-96 -92 -50 -106" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.6} /><ellipse rx={150} ry={17} fill="#FEF08A" /></g>
          <path d="M240 262 H620 L588 296 H272Z" fill="#94A3B8" /><path d="M396 296 H464 L446 322 H414Z" fill="#64748B" />
          {VAT.map((t, j) => Array.from({ length: [9, 5, 3, 1][j] }, (_, i) => { const u = (f - t - 5 - i * 1.7) / 12; return u <= 0 || u >= 1 ? null : <ellipse key={`${j}${i}`} cx={430 + ((i % 3) - 1) * 9} cy={326 + (252 - muc) * u * u} rx={8} ry={14} fill="#FACC15" />; }))}
          <path d="M270 344 L294 560 Q296 588 324 588 H536 Q564 588 566 560 L590 344Z" fill="#EAF6FC" /><clipPath id="lyc"><path d="M270 344 L294 560 Q296 588 324 588 H536 Q564 588 566 560 L590 344Z" /></clipPath><g clipPath="url(#lyc)"><rect x={260} y={588 - muc} width={340} height={240} fill="#FDE047" /><rect x={260} y={588 - muc} width={340} height={9} fill="#fff" opacity={0.6} />{TANG.map((_, i) => { const y = TANG.slice(0, i + 1).reduce((a, v) => a + v, 0); return <path key={i} d={`M260 ${588 - y} H600`} stroke="#A16207" strokeWidth={5} strokeDasharray="14 10" opacity={0.6 * ti(f, VAT[i] + 18)} />; })}</g><path d="M270 344 L294 560 Q296 588 324 588 H536 Q564 588 566 560 L590 344" fill="none" stroke="#9CC7DD" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /><path d="M300 372 L316 540" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
        </svg></Pop>
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Kết quả <Acc>lệch bao nhiêu?</Acc></>} steps={[[w(b, 5, "thì") - 4, <>…tốn công <Acc c={C.bad}>gấp bốn</Acc></>], [t5, <>Chính xác <Acc c="#047857">gấp đôi</Acc>…</>]]} />
        {R.map(([n, ten, e, et, at, ae, cot], i) => { const cx = 380 + i * 580; return <React.Fragment key={ten}><Pop at={i === 0 ? t2 : t2 + 8 + i * 5} kieu="moc" style={{ left: cx - 200, top: 218 }}><div style={{ width: 400, height: 400 }}><Bia r={e * 20} k={i === 2 ? s(b, 4) + 4 : ae} seed={i * 1.3} /></div></Pop>
          <Pop at={i === 0 ? t2 : t2 + 8 + i * 5} kieu="moc" style={{ left: cx - 130, top: 600, zIndex: -1 }}><svg width={260} height={236} style={{ display: "block" }}><path d="M78 0 L22 236 M182 0 L238 236" stroke="#B7793C" strokeWidth={20} strokeLinecap="round" /></svg></Pop>
          <div style={{ position: "absolute", left: cx - cot * 14, top: 768 - Math.ceil(n / cot) * 28 }}><Dam n={n} cot={cot} o={28} at={at + 4} nhip={i === 2 ? 0.4 : 1} mau={() => [SKY, C.acc, "#047857"][i]} /></div>
          <Be at={i === 0 ? t2 + 2 : t2 + 10 + i * 5} x={cx - 235} w={470} h={66} c="#57504A" size={48}><span style={{ opacity: ti(f, at) }}>{ten}</span></Be>
          <Chu at={i === 2 ? s(b, 4) + 12 : ae + 6} x={cx + 160 + (i === 2 ? 20 : 0)} y={212} w={260} size={76} c={C.acc}><span style={{ background: "rgba(255,255,255,.94)", borderRadius: 20, padding: "0 16px" }}>{et}</span></Chu></React.Fragment>; })}
        {[0, 1].map((i) => <React.Fragment key={i}><Chu at={w(b, 5, "gấp") + i * 6} x={670 + i * 580} y={404} w={170} size={76} c="#047857">÷2</Chu><Chu at={w(b, 5, "tốn") + i * 6} x={670 + i * 580} y={650} w={170} size={92} c={C.bad}>×4</Chu></React.Fragment>)}
        <Note top={862}>mỗi hình 20 người · mỗi phi tiêu một lần khảo sát · điểm phần trăm, độ tin cậy 95%, chọn ngẫu nhiên, tỷ lệ quanh 50%</Note>
      </Phase>
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Đừng hỏi <Acc c={C.bad}>ba người</Acc></>} steps={[[w(b, 7, "chọn"), <>…<Acc>chọn đàng hoàng</Acc> là đủ quyết</>], [t7, <>Vài trăm người…</>], [w(b, 6, "mà"), <>Cũng chưa cần <Acc>10.000 người</Acc></>]]} />
        <Ng at={t6} x={600} size={470} shirt={ROSE} look="bun" mood="neutral" moc={[[w(b, 6, "ba"), "worried"], [w(b, 6, "mười"), "blank"], [w(b, 7, "vài"), "happy"]]} />
        {/* muỗng nhỏ */}
        <Pop at={t6 + 4} kieu="moc" style={{ left: 190, top: DAT0 - 230, width: 300, height: 230 }}><div style={{ position: "absolute", left: 40, top: 40 }}><Dam n={3} cot={3} o={72} mau={() => C.bad} /></div><div style={{ position: "absolute", left: 28, top: 110 }}><To w={240} c="#DC2626" size={66}>3</To></div></Pop>
        <Dau at={w(b, 6, "ba") + 8} x={170} y={430} size={74} goc={-8}>QUÁ ÍT</Dau>
        {/* nồi khổng lồ */}
        <Pop at={w(b, 6, "mà") - 4} kieu="moc" style={{ left: 1200, top: 300 }}><NoiCanh w={560} h={DAT0 - 300} muc={0.1}>{Array.from({ length: 180 }, (_, i) => <Nho key={i} x={52 + (i % 20) * 24} y={104 + Math.floor(i / 20) * 47 + Math.sin(f / 13 + i) * 2} o={36} c="#C2853F" />)}</NoiCanh></Pop>
        <Pop at={w(b, 6, "mười")} kieu="xoay" style={{ left: 1290, top: 480, width: 380, height: 130, borderRadius: 24, background: "#57504A", boxShadow: "inset 0 -16px 0 rgba(28,16,8,.2)", display: "grid", placeItems: "center", ...TO(96, "#fff") }}>10.000</Pop>
        <Dau at={w(b, 6, "mười") + 16} x={1270} y={650} size={70} c="#57504A" goc={-7}>CHƯA CẦN</Dau>
        <Pop at={w(b, 7, "vài") - 3} kieu="moc" style={{ left: 640, top: DAT0 - 190, zIndex: 3 }}><To w={390} c="#047857" size={76}>vài trăm</To></Pop>
        <Note top={862}>hình minh hoạ, không theo tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Khuấy đều, nhóm VIP, cửa sổ, cây cầu ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), chon = w(b, 0, "chọn");
  const tron = muot(f, 12, chon + 16, 0, 1), goc = f / 9;
  const cw = 380 + 330 * muot(f, t6, t6 + 24, 0, 1) + 150 * muot(f, w(b, 7, "phóng"), w(b, 7, "phóng") + 40, 0, 1), ch = cw * 0.62, quay = muot(f, w(b, 7, "quay") - 6, w(b, 7, "quay") + 22, 0, 1), CX = 1200, CY = 508;
  const tin = w(b, 10, "tin"), di = muot(f, t10, tin + 2, 0, 1), sap = swing(f, tin + 2, 8, 90);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Chữ quan trọng <Acc>nằm khúc sau</Acc></>} steps={[[chon - 4, <>Chọn <Acc>đàng hoàng</Acc></>]]} />
        <Be at={0} x={150} w={420} h={130} c="#B7793C" />
        <Ng at={0} x={130} y={DAT0 - 130 - 440} size={440} shirt={ROSE} look="bun" mood="neutral" moc={[[chon, "happy"]]} cam={1} z={2} />
        {/* gia vị chìm dưới đáy, khuấy đều rồi mới múc */}
        <Pop at={0} kieu="moc" style={{ left: 740, top: 500 }}><NoiCanh w={960} h={DAT0 - 500} muc={0.18}>{Array.from({ length: 84 }, (_, i) => { const x0 = 70 + ((i * 131) % 820), y0 = i % 2 ? 278 + ((i * 17) % 28) : 88 + ((i * 53) % 150), x1 = 66 + ((i * 197) % 828), y1 = 88 + ((i * 89) % 214); return <circle key={i} cx={x0 + (x1 - x0) * tron + Math.sin(goc + i) * 24 * Math.sin(tron * Math.PI)} cy={y0 + (y1 - y0) * tron + Math.cos(goc + i * 1.7) * 9 * Math.sin(tron * Math.PI)} r={i % 2 ? 14 : 11} fill={i % 2 ? RED : "#65A30D"} />; })}</NoiCanh></Pop>
        <div style={{ opacity: ti(f, 3) }}><Va hx={643} hy={DAT0 - 130 - 206} bx={1130 + Math.cos(goc) * 120} by={640 + Math.sin(goc) * 34} /></div>
      </Phase>
      <Phase from={t1} to={t5 - 2}>
        <Len at={t1} style={{ left: 90, top: 214, width: 1210, height: DAT0 - 214, borderRadius: "30px 30px 0 0", background: "#3B1D6E", overflow: "hidden" }}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: "absolute", left: i * 202, top: 0, width: 101, bottom: 0, background: "#fff", opacity: 0.035 }} />)}<div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60, background: "#9F1239" }} /></Len>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Hỏi 500 người <Acc>nhóm VIP</Acc></>} steps={[[t4, <>Người chê <Acc c={C.bad}>đâu có ở trong nhóm</Acc></>], [s(b, 3), <>Tất nhiên rồi!</>], [t2, <><Acc c="#047857">90%</Acc> hài lòng</>]]} />
        <Pop at={t1 + 3} kieu="treo" style={{ left: 150, top: 262 }}><div style={{ width: 400, height: 190, borderRadius: 28, background: "#FBBF24", boxShadow: "inset 0 -22px 0 rgba(146,64,14,.35), inset 0 12px 0 rgba(255,255,255,.4)", display: "grid", placeItems: "center", ...TO(140, "#451A03"), letterSpacing: ".04em", lineHeight: "170px" }}>VIP</div></Pop>
        <Chu at={t2} x={930} y={240} w={640} size={190} c="#6EE7B7">90%</Chu>
        <div style={{ position: "absolute", left: 134, top: 508 }}><Dam n={100} cot={20} o={56} at={t1 + 4} nhip={0.12} mau={(i) => ((i * 37) % 100 < 90 ? pha(f, t2 + (i % 20) * 0.5, "#C4B5FD", "#34D399") : pha(f, t2 + (i % 20) * 0.5, "#C4B5FD", "#FCA5A5"))} /></div>
        {([["short", "worried", "#78716C", 1316], ["long", "blank", "#94A3B8", 1540], ["curly", "worried", "#A8A29E", 1428]] as const).map(([l, m, c, x], i) => <Ng key={l} at={t4 + i * 6} x={x} y={i === 2 ? DAT0 - 280 : DAT0 - 330} size={280} shirt={c} look={l} mood={m} />)}
        <Pop at={t1 + 6} kieu="moc" style={{ left: 1320, top: DAT0 - 250, zIndex: 3 }}><svg width={500} height={250} style={{ display: "block", overflow: "visible" }}><path d="M34 60 Q250 190 466 60" stroke="#BE123C" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M44 58 Q250 176 456 58" stroke="#fff" strokeWidth={5} fill="none" opacity={0.35} />{[34, 466].map((x) => <g key={x}><rect x={x - 11} y={40} width={22} height={196} fill="#D97706" /><rect x={x - 11} y={40} width={8} height={196} fill="#FDE68A" /><circle cx={x} cy={28} r={23} fill="#FBBF24" /><rect x={x - 42} y={230} width={84} height={20} rx={10} fill="#B45309" /></g>)}</svg></Pop>
        <Note top={862}>mỗi hình 5 người · số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t8 - 2}>
        <Pop at={t5} kieu="cuon" style={{ left: 60, top: 212, width: 1800, height: DAT0 + 6 - 212, borderRadius: 26, background: "#F6E7D2", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 44, background: "#C98F55" }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 44, height: 12, background: "#E6CDA9" }} /></Pop>
        <Dau0 at={t5} size={88} base={<>Nhìn thành phố <Acc>qua cửa sổ</Acc></>} steps={[[w(b, 7, "cũng") - 4, <>…vẫn chỉ thấy <Acc c={C.bad}>cái hẻm</Acc></>], [t7, <>Cửa quay <Acc c={C.bad}>vô hẻm</Acc>…</>], [t6, <>Cửa to: <Acc>thấy rộng hơn</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t5 + 2) }}><defs><clipPath id="cuaSo"><rect x={CX - cw / 2} y={CY - ch / 2} width={cw} height={ch} rx={10} /></clipPath></defs>
          <g clipPath="url(#cuaSo)"><g transform={`translate(${CX - 450 - quay * 900} ${CY - 290})`}>
            <rect width={902} height={580} fill="#BAE6FD" /><circle cx={650} cy={130} r={48} fill="#FDE047" /><path d="M120 150 q20 -40 60 -30 q30 -40 70 0 q46 0 40 40 h-168 q-18 0 -2 -10Z" fill="#fff" opacity={0.9} />{Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 74 - 10} y={260 - ((i * 47) % 80)} width={80} height={400} fill="#93C5FD" opacity={0.65} />)}
            {Array.from({ length: 11 }, (_, i) => { const h = 190 + ((i * 97) % 190), c = ["#A78BFA", "#38BDF8", "#FB923C", "#34D399", "#FB7185"][i % 5]; return <g key={i}><rect x={i * 84 - 8} y={580 - h} width={74} height={h} rx={6} fill={c} /><rect x={i * 84 + 48} y={580 - h} width={18} height={h} fill="#1C1008" opacity={0.13} />{Array.from({ length: Math.floor((h - 20) / 40) }, (_, k) => <g key={k} fill="#FEF9C3"><rect x={i * 84 + 2} y={596 - h + k * 40} width={16} height={20} rx={3} /><rect x={i * 84 + 28} y={596 - h + k * 40} width={16} height={20} rx={3} /></g>)}</g>; })}
            <g transform="translate(900 0)"><rect width={902} height={580} fill="#B9B0A6" /><path d="M0 0 H300 L352 420 L0 580Z" fill="#A2705A" /><path d="M902 0 H602 L550 420 L902 580Z" fill="#8C5F4C" /><path d="M300 0 H602 L550 420 H352Z" fill="#CFC7BC" /><path d="M352 420 H550 L902 580 H0Z" fill="#78716C" />{Array.from({ length: 11 }, (_, r) => Array.from({ length: 4 }, (_, q) => <g key={`${r}${q}`} opacity={0.35}><rect x={8 + q * 76 + (r % 2) * 30} y={14 + r * 40} width={62} height={26} rx={3} fill="#5B3527" />{q > 0 && <rect x={584 + q * 76 + (r % 2) * 26} y={14 + r * 40} width={62} height={26} rx={3} fill="#3F2318" />}</g>))}<path d="M306 70 Q450 120 596 70" stroke="#57534E" strokeWidth={5} fill="none" />{[[360, SKY], [440, ROSE], [512, AMBER]].map(([x, c]) => <path key={x} d={`M${x} 92 h46 v62 h-46Z`} fill={c as string} />)}<path d="M600 404 H700 L690 540 H610Z" fill="#64748B" /><path d="M668 404 H700 L690 540 H662Z" fill="#1C1008" opacity={0.2} /><rect x={588} y={386} width={124} height={24} rx={10} fill="#475569" /><path d="M622 386 Q614 330 640 322 L634 296 L650 308 H664 L680 296 L676 324 Q698 340 690 386Z" fill="#292524" /><circle cx={650} cy={318} r={4} fill="#FDE047" /><circle cx={666} cy={318} r={4} fill="#FDE047" /><path d="M690 380 Q724 372 716 336" stroke="#292524" strokeWidth={10} strokeLinecap="round" fill="none" /></g>
          </g></g>
          <rect x={CX - cw / 2} y={CY - ch / 2} width={cw} height={ch} rx={10} fill="none" stroke="#B7793C" strokeWidth={30} /><path d={`M${CX} ${CY - ch / 2} V${CY + ch / 2}`} stroke="#B7793C" strokeWidth={15} /><rect x={CX - cw / 2 - 15} y={CY - ch / 2 - 15} width={cw + 30} height={ch + 30} rx={16} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} /><rect x={CX - cw / 2 - 40} y={CY + ch / 2 + 10} width={cw + 80} height={26} rx={9} fill="#A8703A" /></svg>
        <Ng at={t5} x={120} size={460} shirt={SKY} look="glasses" mood="neutral" moc={[[t6, "happy"], [w(b, 7, "hẻm"), "blank"], [w(b, 7, "cũng"), "worried"]]} />
      </Phase>
      <Phase from={t8}>
        <Dau0 at={t8} size={88} base={<>500 người mà lệch <Acc c={C.bad}>còn nguy hơn</Acc></>} steps={[[t10, <>500 người: <Acc c={C.bad}>mình tin</Acc></>], [t9, <>Ba người: <Acc>mình còn nghi</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t8), overflow: "visible" }}>
          {[80, 1000].map((x) => <g key={x}><rect x={x} y={730} width={840} height={106} fill="#7CC4EC" /><path d={`M${x} 742 ${Array.from({ length: 14 }, () => "q15 -12 30 0 t30 0").join(" ")}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} /></g>)}
          <path d="M80 600 H400 Q380 720 396 836 H80Z M920 600 H740 Q756 720 744 836 H920Z M1000 600 H1290 Q1274 720 1286 836 H1000Z M1840 600 H1700 Q1716 720 1704 836 H1840Z" fill="#A8794B" /><path d="M80 588 H404 V618 H80Z M736 588 H920 V618 H736Z M1000 588 H1294 V618 H1000Z M1696 588 H1840 V618 H1696Z" fill="#7BBF86" />
          {/* cầu ba tấm ván */}
          <path d="M392 588 Q570 668 748 588" stroke="#8A5A34" strokeWidth={9} fill="none" /><path d="M392 470 Q570 560 748 470 M392 470 V592 M748 470 V592" stroke="#8A5A34" strokeWidth={11} fill="none" strokeLinecap="round" />{[0, 1, 2].map((i) => <g key={i} transform={`rotate(${[13, 0, -13][i] + Math.sin(f / 7 + i * 1.6) * 3.4} ${450 + i * 120} ${[616, 632, 616][i]})`}><rect x={412 + i * 120} y={[606, 622, 606][i]} width={76} height={26} rx={6} fill="#D9A066" /><rect x={412 + i * 120} y={[622, 638, 622][i]} width={76} height={10} rx={5} fill="#1C1008" opacity={0.2} /></g>)}
          {/* cầu 500: nhìn chắc, mà trụ lệch và nứt */}
          <g transform={`rotate(${sap * 7} 1290 600)`}><path d="M1284 478 H1710" stroke="#64748B" strokeWidth={14} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1300 + i * 96} y={478} width={13} height={104} fill="#64748B" />)}<rect x={1276} y={572} width={440} height={96} rx={14} fill="#475569" /><rect x={1276} y={572} width={440} height={16} rx={8} fill="#fff" opacity={0.25} /><rect x={1276} y={642} width={440} height={26} rx={13} fill="#1C1008" opacity={0.22} /><text x={1480} y={641} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">500 người</text><path d="M1652 574 L1638 604 L1660 624 L1642 668" stroke="#FCA5A5" strokeWidth={9} fill="none" strokeLinejoin="round" opacity={ti(f, w(b, 8, "lệch"))} /></g>
          <g transform={`rotate(${15 + sap * 16} 1420 836)`}><rect x={1392} y={672} width={56} height={170} fill="#64748B" /><rect x={1428} y={672} width={20} height={170} fill="#1C1008" opacity={0.18} /></g>
        </svg>
        <Chu at={t8 + 4} x={570} y={366} w={320} size={66}>3 người</Chu>
        <Ng at={t8 + 2} x={86} y={594 - 350} size={350} shirt={SKY} look="bob" mood="neutral" moc={[[t9, "worried"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${di * 250}px, ${sap * 46}px) rotate(${sap * 7}deg)`, transformOrigin: "1290px 600px" }}><Ng at={t8 + 6} x={1000} y={594 - 350} size={350} shirt={SKY} look="bob" mood="neutral" moc={[[t10, "happy"], [tin + 5, "worried"]]} /></div>
        <Chu at={w(b, 8, "lệch")} x={1660} y={356} w={300} size={84} c={C.bad}>lệch!</Chu>
      </Phase>
    </>
  );
};

/* ---------- 04. Bao nhiêu là đủ ---------- */
const Kien: React.FC<{ mop: number; c: number }> = ({ mop, c }) => <svg width={60} height={78} viewBox="0 0 60 78" style={{ display: "block", overflow: "visible" }}>{[0, 1].map((k) => { const o = k ? mop : 1 - mop; return o <= 0 ? null : <g key={k} opacity={k ? o : 1}>{k ? <><path d="M2 8 L20 2 L30 16 L44 4 L58 10 L54 40 L58 74 Q30 78 2 75 L8 44Z" fill="#EF4444" /><path d="M44 4 L58 10 L54 40 L58 74 L42 76 L46 40Z" fill="#1C1008" opacity={0.18} /><path d="M20 2 L30 16 L26 40 L34 56 M8 44 L26 40" stroke="#7F1D1D" strokeWidth={3} fill="none" opacity={0.7} /></> : <><rect x={2} y={4} width={56} height={72} rx={4} fill={c % 3 ? "#D9A066" : "#CF9557"} /><rect x={44} y={4} width={14} height={72} rx={4} fill="#1C1008" opacity={0.12} /><rect x={24} y={4} width={11} height={72} fill="#F6E3C4" opacity={0.75} /><rect x={9} y={50} width={22} height={14} rx={2} fill="#fff" opacity={0.85} /></>}</g>; })}</svg>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), goi = w(b, 10, "gọi");
  const kim = 74 * Math.sin(f / 9) * muot(f, t1 + 2, t2, 1, 0.55), doi = ti(f, w(b, 3, "màu"), 12) * (1 - ti(f, w(b, 3, "lại") - 4, 12)), lan = muot(f, w(b, 3, "màu") - 4, w(b, 3, "màu") + 18, 0, 1), rut = muot(f, w(b, 3, "lại") - 8, w(b, 3, "lại") + 12, 0, 1);
  const T7: [string, "bob" | "curly" | "glasses" | "bun" | "long", string, "happy" | "worried" | "blank"][] = [["Mê!", "bob", ROSE, "happy"], ["Ghét!", "glasses", "#57534E", "blank"], ["Cũng được", "curly", AMBER, "happy"], ["Ghét!", "long", C.acc, "worried"], ["Mê!", "bun", EMERALD, "happy"]];
  const thu = (i: number) => (i * 37 + 11) % 100, sang = (i: number) => { const r = thu(i); return r === 0 ? ti(f, w(b, 9, "móp") - 6) : r < 15 ? ti(f, t10 + 6 + r * 3) : 0; }, dem = Array.from({ length: 100 }, (_, i) => sang(i)).filter((v) => v > 0.5).length;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Vậy bao nhiêu <Acc>là đủ?</Acc></>} steps={[[t1, <>Tuỳ <Acc>hai chuyện</Acc></>]]} />
        <Ng at={0} x={110} size={450} shirt={EMERALD} look="short" mood="neutral" />
        <Be at={0} x={680} w={1080} h={190} c="#475569" z={1} />
        <Pop at={2} kieu="moc" style={{ left: 900, top: 262 }}><svg width={640} height={390} viewBox="0 0 640 390" style={{ display: "block", overflow: "visible" }}><path d="M10 390 V320 A310 310 0 0 1 630 320 V390Z" fill="#292524" /><path d="M58 330 A262 262 0 0 1 582 330" stroke="#44403C" strokeWidth={60} fill="none" />{[[180, 232, EMERALD], [236, 304, AMBER], [308, 360, ROSE]].map(([a, z, c]) => { const p = (d: number) => `${320 + Math.cos((d as number * Math.PI) / 180) * 262} ${330 + Math.sin((d as number * Math.PI) / 180) * 262}`; return <path key={a} d={`M${p(a as number)} A262 262 0 0 1 ${p(z as number)}`} stroke={c as string} strokeWidth={54} fill="none" />; })}<text x={150} y={330} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}` }} fill="#A7F3D0">ít</text><text x={478} y={330} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}` }} fill="#FECDD3">nhiều</text><g transform={`rotate(${kim} 320 340)`}><path d="M308 340 L316 118 H324 L332 340Z" fill="#fff" /></g><circle cx={320} cy={340} r={32} fill="#fff" /><circle cx={320} cy={340} r={14} fill="#57534E" /></svg></Pop>
        {[0, 1].map((i) => <Pop key={i} at={w(b, 1, "hai") - 4 + i * 6} kieu="moc" style={{ left: 706 + i * 860, top: DAT0 - 350, zIndex: 3 }}><svg width={170} height={350} viewBox="0 0 170 350" style={{ display: "block", overflow: "visible" }}><rect x={25} y={290} width={120} height={36} rx={18} fill="#1C1917" /><g transform={`rotate(${Math.sin(f / 9 + i * 2) * 11} 85 308)`}><rect x={72} y={110} width={26} height={200} rx={10} fill="#CBD5E1" /><circle cx={85} cy={76} r={70} fill={i ? "#EA580C" : C.acc} /><circle cx={62} cy={50} r={15} fill="#fff" opacity={0.4} /><text x={85} y={108} textAnchor="middle" style={{ font: `800 92px ${DISPLAY}` }} fill="#fff">{i + 1}</text></g></svg></Pop>)}
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>1. Quyết sai thì <Acc>mất gì?</Acc></>} steps={[[w(b, 4, "phải"), <>…phải <Acc c={C.bad}>hỏi kỹ hơn nhiều</Acc></>], [t4, <>Mở thêm chi nhánh…</>], [w(b, 3, "sai"), <>Sai thì <Acc c="#047857">đổi lại</Acc></>], [t3, <>Đổi màu cái nút: <Acc c="#047857">vài chục người</Acc></>]]} />
        {[90, 960].map((x, i) => <Pop key={x} at={t2 + i * 4} kieu="moc" style={{ left: x, top: 640, width: 850 + (i ? 20 : -40), height: 22, borderRadius: 11, background: "#B7793C" }}>{null}</Pop>)}
        <Pop at={t2} kieu="moc" style={{ left: 170, top: 222, width: 650, height: 418 }}><svg width={650} height={418} style={{ position: "absolute", left: 0, top: 0 }}><rect x={290} y={350} width={70} height={56} fill="#78716C" /><rect x={215} y={396} width={220} height={22} rx={11} fill="#57534E" /><rect width={650} height={362} rx={26} fill="#292524" /><rect x={18} y={18} width={614} height={326} rx={12} fill="#F1F5F9" /><rect x={60} y={52} width={300} height={22} rx={11} fill="#CBD5E1" /><rect x={60} y={90} width={450} height={16} rx={8} fill="#E2E8F0" /></svg>
          <div style={{ position: "absolute", left: 85, top: 144, width: 480, height: 150, borderRadius: 75, overflow: "hidden", background: C.acc }}><div style={{ position: "absolute", inset: 0, background: "#EA580C", clipPath: `inset(0 ${100 - 100 * lan * (1 - rut)}% 0 0)` }} /><div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.16), inset 0 10px 0 rgba(255,255,255,.25)", borderRadius: 75, textAlign: "center", ...TO(72, "#fff"), lineHeight: "138px" }}>Mua ngay</div></div>
          <svg width={130} height={210} viewBox="0 0 130 210" style={{ position: "absolute", left: 0, top: 128, opacity: ti(f, t3) * (1 - 0 * doi), transform: `translateX(${70 + 480 * lan * (1 - rut)}px)`, overflow: "visible" }}><rect x={0} y={0} width={50} height={178} rx={16} fill={f < w(b, 3, "sai") ? "#EA580C" : pha(f, w(b, 3, "sai"), "#EA580C", C.acc)} /><rect x={32} y={0} width={18} height={178} rx={9} fill="#1C1008" opacity={0.16} /><path d="M25 178 V200 H84 V232" stroke="#94A3B8" strokeWidth={11} fill="none" /><rect x={70} y={222} width={28} height={70} rx={12} fill="#44403C" /></svg></Pop>
        <div style={{ position: "absolute", left: 495 - 252, top: DAT0 - 92 }}><Dam n={24} cot={12} o={42} at={w(b, 3, "vài")} nhip={0.8} mau={() => EMERALD} /></div>
        {/* chi nhánh: giàn giáo trước, quán mọc lên sau */}
        <svg width={620} height={410} style={{ position: "absolute", left: 1086, top: 230, opacity: ti(f, t2 + 6) * (1 - ti(f, t4 + 22, 16)) }}>{[10, 210, 410, 610].map((x) => <path key={x} d={`M${x} 0 V410`} stroke="#94A3B8" strokeWidth={13} />)}{[24, 154, 284].map((y) => <path key={y} d={`M0 ${y} H620`} stroke="#94A3B8" strokeWidth={13} />)}{[0, 1, 2].map((i) => <path key={i} d={`M${10 + i * 200} ${154 + (i % 2) * 130} L${210 + i * 200} ${24 + (i % 2) * 130}`} stroke="#CBD5E1" strokeWidth={9} />)}{[154, 284].map((y) => <rect key={y} x={0} y={y - 15} width={620} height={15} fill="#D9A066" />)}</svg>
        <Pop at={t4} kieu="moc" style={{ left: 1152, top: 640 - 390 }}><Quan size={488} c={ROSE} moi /></Pop>
        <div style={{ position: "absolute", left: 1396 - 420, top: DAT0 - 172 }}><Dam n={96} cot={24} o={35} at={w(b, 4, "phải") - 4} nhip={0.22} mau={() => C.bad} /></div>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>2. Khách <Acc>khác nhau nhiều không?</Acc></>} steps={[[w(b, 7, "phải"), <>…phải <Acc c={C.bad}>hỏi nhiều hơn</Acc></>], [t7, <>Người mê, người ghét…</>], [w(b, 6, "hỏi"), <>…<Acc c="#047857">hỏi ít cũng đủ</Acc></>], [t6, <>Ai cũng <Acc>giống ai</Acc></>]]} />
        {T7.map(([q, l, c, m], i) => { const lat = t7 + i * 6, k = muot(f, lat, lat + 14, 0, 1), sau = k > 0.5; return <React.Fragment key={i}><div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 850, transform: `scaleX(${Math.max(0.04, Math.abs(Math.cos(k * Math.PI)))})`, transformOrigin: `${280 + i * 340}px 50%` }}><Ng at={t5 + i * 3} x={100 + i * 340} size={360} shirt={sau ? c : SKY} look={sau ? l : "short"} mood={sau ? m : "happy"} /></div><Khi den={t7 + 3}><Bong at={t6 + 2 + i * 3} x={170 + i * 340} y={330} size={56} c={SKY}>Thích!</Bong></Khi><Bong at={lat + 12} x={[180, 510, 806, 1190, 1540][i]} y={i % 2 ? 236 : 340} size={56} c={q === "Ghét!" ? C.bad : q === "Mê!" ? EMERALD : "#B45309"}>{q}</Bong></React.Fragment>; })}
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Đọc <Acc>lời chê</Acc> cũng vậy</>} steps={[[t10, <>Cùng kêu hộp móp: <Acc c={C.bad}>có chuyện rồi</Acc></>], [t9, <>Một người kêu: <Acc>có khi là xui</Acc></>]]} />
        <Ng at={t8} x={80} size={400} shirt={ROSE} look="bun" mood="neutral" moc={[[t10 + 20, "worried"]]} goi={nhac(f, goi - 4)} />
        <Len at={t8} style={{ left: 520, top: 322, width: 1300, height: DAT0 - 322 }}><svg width={1300} height={514} style={{ display: "block" }}><rect width={1300} height={514} rx={12} fill="#EFE7DC" />{[0, 1, 2, 3, 4].map((r) => <g key={r}><rect y={r * 102 + 92} width={1300} height={12} fill="#78716C" /></g>)}<rect width={18} height={514} rx={6} fill="#57534E" /><rect x={1282} width={18} height={514} rx={6} fill="#57534E" /></svg></Len>
        {Array.from({ length: 100 }, (_, i) => <div key={i} style={{ position: "absolute", left: 543 + (i % 20) * 63, top: 322 + Math.floor(i / 20) * 102 + 15, opacity: ti(f, t8 + 3 + (i % 20) * 0.5 + Math.floor(i / 20)) }}><Kien mop={sang(i)} c={i} /></div>)}
        <Chu at={w(b, 9, "móp") - 6} x={1170} y={206} w={1000} size={100} c={dem > 1 ? C.bad : C.ink}><span style={{ fontVariantNumeric: "tabular-nums" }}>{Math.max(1, dem)}</span><span style={{ color: "#A8A29E" }}> / 100 khách</span></Chu>
        <Khi den={t10 + 4}><Bong at={w(b, 9, "xui") - 14} x={110} y={330} size={48}>Chắc xui thôi…</Bong></Khi><Bong at={goi + 8} x={96} y={330} size={46} c={C.bad}>Đóng gói lại giùm!</Bong>
        <Note top={862}>mỗi thùng một khách · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t7 = s(b, 7), t8 = s(b, 8);
  const R: [string, string, string, number][] = [["Khăn len", "33%", "3", s(b, 2)], ["Áo thun", "5%", "960", s(b, 5)]];
  return (
    <>
      <Phase from={0} to={t8 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 40, height: 660, boxSizing: "border-box" }}>
          <Pop at={s(b, 1)} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Tỷ lệ hoàn từng món, kèm số đơn</UserBubble></Pop>
          <Pop at={s(b, 2) - 10} style={{ position: "relative", marginTop: 26, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, padding: "6px 40px" }}><div style={{ display: "flex", height: 76, alignItems: "center", font: `600 34px ${FONT}`, color: C.ink3 }}><span style={{ width: 400 }}>món</span><span style={{ width: 320 }}>tỷ lệ hoàn</span><span>số đơn</span></div>{R.map(([t, p, n, at], i) => <Pop key={t} at={at} style={{ position: "relative", display: "flex", height: 104, alignItems: "center", borderTop: `1px solid ${C.line}`, font: `700 42px ${FONT}` }}><span style={{ width: 400 }}>{t}</span><span style={{ width: 320, color: i ? C.ink : C.bad }}>{p}</span><Pop at={i ? w(b, 5, "960") : w(b, 4, "ba")} style={{ position: "relative", display: "flex", gap: 24, alignItems: "center" }}><span>{n}</span><Tag color={i ? C.ok : "#92400E"} bg={i ? "#ECFDF5" : "#FEF3C7"} size={32}>{i ? "đáng đọc" : "quá ít"}</Tag></Pop></Pop>)}</Pop>
          <Pop at={t7} style={{ position: "relative", marginTop: 24, background: "#1C1917", borderRadius: 18, padding: "18px 30px", font: `500 27px/1.45 monospace`, color: "#E7E5E4" }}><span style={{ color: "#C4B5FD" }}>SELECT</span> mon, <span style={{ color: "#C4B5FD" }}>COUNT</span>(*) <span style={{ color: "#C4B5FD" }}>AS</span> so_don ...<br /><span style={{ color: "#FCD34D" }}>WHERE ngay_dat &gt;= '2026-11-01'</span></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t8}><Pop at={t8} style={{ left: 330, top: 250 }}><Person size={420} shirt="#A8A29E" look="bun" mood="neutral" /></Pop><Pop at={t8} style={{ left: 860, top: 260, width: 860, font: `800 72px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Người chưa từng mua: <Acc c={C.bad}>không bảng nào có</Acc></Pop><Pop at={s(b, 9)} style={{ left: 860, top: 520 }}><Tag size={50}>phải đi hỏi</Tag></Pop></Phase>
    </>
  );
};


/* ---------- 05. Hai câu hỏi chặn một kho hàng tồn ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), dung = w(b, 3, "đỡ") + 10, xe = muot(f, t3 - 8, dung, -420, 120), can = muot(f, t3 + 2, t3 + 20, 0, 1) - 0.06 * (swing(f, t3 + 18, 6, 150) - ti(f, t3 + 18, 3));
  const tam = (x: number, t: string, c: string) => <g><path d={`M${x + 40} 0 V44 M${x + 300} 0 V44`} stroke="#57504A" strokeWidth={8} /><rect x={x} y={40} width={340} height={104} rx={20} fill={c} /><rect x={x} y={122} width={340} height={22} rx={11} fill="#1C1008" opacity={0.18} /><text x={x + 170} y={108} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.035em" }} fill="#fff">{t}</text></g>;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Nghe ai nói “khách thích lắm”</>} steps={[[t2, <><Acc>Chọn kiểu gì?</Acc></>], [t1, <><Acc>Bao nhiêu khách?</Acc></>], [w(b, 0, "hỏi"), <>…hỏi lại <Acc>hai câu</Acc></>]]} />
        <Ng at={0} x={110} size={470} shirt={AMBER} look="curly" mood="happy" moc={[[t1 + 6, "neutral"], [t2 + 6, "worried"]]} />
        <Bong at={w(b, 0, "khách") - 4} x={350} y={244} size={62} c={AMBER}>Khách thích lắm!</Bong>
        <Be at={2} x={740} w={330} h={120} c={C.acc} size={56}>món mới</Be><Pop at={5} kieu="moc" style={{ left: 765, top: DAT0 - 120 - 282 }}><TuiXach size={280} /></Pop>
        <Ng at={4} x={1310} size={470} shirt={ROSE} look="bun" mood="neutral" />
        <Pop at={t1} kieu="xoay" style={{ left: 1090, top: 420, zIndex: 3 }}><div style={{ width: 250, height: 170, borderRadius: 30, background: "#EA580C", boxShadow: "inset 0 -18px 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", textAlign: "center", ...TO(58, "#fff"), lineHeight: 1.05 }}><span>bao<br />nhiêu?</span></div></Pop><Pop at={t2} kieu="xoay" style={{ left: 1090, top: 616, zIndex: 3 }}><div style={{ width: 250, height: 170, borderRadius: 30, background: "#047857", boxShadow: "inset 0 -18px 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", textAlign: "center", ...TO(58, "#fff"), lineHeight: 1.05 }}><span>chọn<br />kiểu gì?</span></div></Pop>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Hai câu đó…</>} steps={[[w(b, 3, "đỡ"), <>…đỡ cả một <Acc c={C.bad}>kho hàng tồn</Acc></>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${xe}px)` }}><div style={{ position: "absolute", left: 0, top: DAT0 - 282 }}><XeTai size={540} lan={xe + 420} c="#64748B" /></div>{Array.from({ length: 6 }, (_, i) => { const h = i < 3 ? 0 : i < 5 ? 1 : 2; return <div key={i} style={{ position: "absolute", left: [14, 128, 242, 70, 186, 128][i], top: DAT0 - 282 + 14 - 88 * (h + 1), transform: `rotate(${Math.sin(f / 5 + i) * 1.4 * (1 - ti(f, dung + 6))}deg)` }}><Thung size={110} /></div>; })}</div>
        <Pop at={t3} kieu="moc" style={{ left: 1440, top: DAT0 - 330 }}><Quan size={410} c={ROSE} /></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t3), overflow: "visible" }}><rect x={1392} y={480} width={50} height={356} rx={12} fill="#57504A" /><g transform={`translate(1416 520) rotate(${62 * (1 - can)})`}><g transform="translate(-730 0)">{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 61} y={-20} width={61} height={40} fill={i % 2 ? "#fff" : C.bad} />)}<rect x={0} y={6} width={732} height={14} fill="#1C1008" opacity={0.14} />{tam(-4, "bao nhiêu?", "#EA580C")}{tam(360, "chọn kiểu gì?", "#047857")}</g></g><circle cx={1416} cy={520} r={34} fill="#292524" /><circle cx={1416} cy={520} r={13} fill="#FBBF24" /></svg>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Hộp bi" },
  "02": { S: B02, tag: "Gấp đôi, gấp bốn" },
  "03": { S: B03, tag: "Chọn lệch" },
  "04": { S: B04, tag: "Bao nhiêu là đủ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_MAU = LV.total;
export const LongMau = LV.Video;
