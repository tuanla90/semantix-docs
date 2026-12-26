import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  AMBER, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, swing, nay, muot,
} from "./longkit";
import { Person } from "./illus";
import { Noi } from "./LongMoHinh";
import TJ from "../../videos/du-bao-ton-kho-thuc-chien/timings.json";
import BJ from "../../videos/du-bao-ton-kho-thuc-chien/beats.json";

/* BẢN DÀI "Đèn báo xăng" (slug du-bao-ton-kho-thuc-chien). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: 6 cái/ngày x 5 ngày = 30, phòng hờ 3 x 5 = 15, đèn sáng ở 45. Nhập xa 6 x 20 = 120. Mùa lạnh 12 x 5 + 15 = 75.
   Bẫy hết hàng: 20 ngày x 6 = 120; 120/30 = 4, đúng ra là 6. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "du-bao-ton-kho-thuc-chien");
([
  ["ba mươi cái", "30 cái"], ["là mười lăm", "là 15"], ["Ba mươi cộng mười lăm", "30 cộng 15"], ["bốn mươi lăm cái", "45 cái"], ["hai mươi ngày mới", "20 ngày mới"], ["một trăm hai mươi cái", "120 cái"],
  ["ba mươi ngày", "30 ngày"], ["một trăm hai", "120"], ["mười hai cái", "12 cái"], ["bảy mươi lăm", "75"], ["tám trăm mã", "800 mã"], ["còn hai mươi", "còn 20"], ["thêm năm mươi", "thêm 50"],
] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DO = C.bad, VANG = "#F59E0B", KAKI = "#C8A46B", AO = "#1D4ED8";
const grow = (f: number, a: number, d = 18) => lerp(f, a, a + d, 0, 1);

/* ---------- chuyển động: rơi, nảy, đung đưa, xếp khối, nước dâng (không zoom, không trượt) ---------- */
/** cột xếp bằng từng khối, khối rơi xuống chồng lên nhau; mỗi khối = 1 cái áo */
const Khoi: React.FC<{ x: number; base: number; w: number; u: number; tu: number; n: number; at: number; c: string; step?: number }> = ({ x, base, w: W, u, tu, n, at, c, step = 2 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => { const a = at + i * step; return f < a ? null : <div key={i} style={{ position: "absolute", left: x, top: base - (tu + i + 1) * u, transform: `translateY(${-nay(f, a, 9) * (tu ? 110 : 260)}px)`, width: W, height: u - 4, borderRadius: 9, background: c, opacity: lerp(f, a, a + 3, 0, 1) }} />; })}</>;
};
/** bình nước: mức dâng lên rồi sóng sánh. v = số cái, k = px mỗi cái */
const Binh: React.FC<{ id: string; w: number; h: number; k: number; cho: number; at: number }> = ({ id, w: W, h, k, cho, at }) => {
  const f = useCurrentFrame(), p = swing(f, at, 11, 60), q = swing(f, at + 14, 11, 80), son = 3 + 13 * Math.max(0, 1 - Math.max(0, f - at) / 60);
  const mat = (y: number, pha: number) => `M0 ${y} ` + Array.from({ length: 13 }, (_, i) => `L${(i + 1) * W / 13} ${y + Math.sin(i * 0.95 + f / 7 + pha) * son}`).join(" ") + ` V${h} H0 Z`;
  return <svg width={W} height={h} viewBox={`0 0 ${W} ${h}`} style={{ display: "block", overflow: "visible" }}><defs><clipPath id={id}><path d={`M0 0 H${W} V${h - 30} Q${W} ${h} ${W - 30} ${h} H30 Q0 ${h} 0 ${h - 30} Z`} /></clipPath></defs><g clipPath={`url(#${id})`}><rect width={W} height={h} fill="#F5F3FF" />{f >= at && <><path d={mat(h - (cho * p + 15 * q) * k, 1.4)} fill={VANG} /><path d={mat(h - cho * p * k, 0)} fill={C.acc} /></>}</g><path d={`M0 0 V${h - 30} Q0 ${h} 30 ${h} H${W - 30} Q${W} ${h} ${W} ${h - 30} V0`} fill="none" stroke="#A8A29E" strokeWidth={8} strokeLinecap="round" /></svg>;
};
/** xúc xắc lăn rồi dừng: tự chiếu 6 mặt lên SVG (không dùng CSS 3D vì cạnh bo tròn bị hở và lộ mặt sau) */
type V3 = [number, number, number];
const XucXac: React.FC<{ at: number; size?: number; seed?: number }> = ({ at, size = 190, seed = 0 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = lerp(f, at, at + 38, 0, 1), rad = Math.PI / 180, ax = (27 + (1 - p) * (560 + seed * 130)) * rad, ay = ((seed ? 38 : -34) - (1 - p) * (430 - seed * 90)) * rad;
  const xoay = ([x, y, z]: V3): V3 => { const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = -x * Math.sin(ay) + z * Math.cos(ay); return [x1, y * Math.cos(ax) - z1 * Math.sin(ax) * -1, z1 * Math.cos(ax) - y * Math.sin(ax)]; };
  const nut: Record<number, [number, number][]> = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[26, 26], [50, 50], [74, 74]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]], 6: [[29, 24], [29, 50], [29, 76], [71, 24], [71, 50], [71, 76]] };
  // [số nút, pháp tuyến, trục ngang, trục dọc]; hai mặt đối nhau cộng lại bằng 7
  const mat: [number, V3, V3, V3][] = [[seed ? 3 : 5, [0, 0, 1], [1, 0, 0], [0, 1, 0]], [seed ? 4 : 2, [0, 0, -1], [-1, 0, 0], [0, 1, 0]], [seed ? 5 : 3, [1, 0, 0], [0, 0, -1], [0, 1, 0]], [seed ? 2 : 4, [-1, 0, 0], [0, 0, 1], [0, 1, 0]], [6, [0, -1, 0], [1, 0, 0], [0, 0, 1]], [1, [0, 1, 0], [1, 0, 0], [0, 0, -1]]];
  const R = 50, h = nay(f, at, 14), thay = mat.map(([n, N, U, V]) => ({ n, N: xoay(N), U: xoay(U), V: xoay(V) })).filter((m) => m.N[2] > 0.001);
  const goc = (m: typeof thay[number], a: number, c: number) => `${(m.N[0] + a * m.U[0] + c * m.V[0]) * R} ${(m.N[1] + a * m.U[1] + c * m.V[1]) * R}`;
  return <svg width={size} height={size} viewBox="-88 -88 176 176" style={{ display: "block", overflow: "visible" }}><ellipse cx={0} cy={84} rx={62 * (1 - h * 0.4)} ry={11 * (1 - h * 0.4)} fill="#1C1917" opacity={0.16 * (1 - h * 0.7)} /><g transform={`translate(0 ${-h * 48})`}>
    {thay.map((m) => <path key={`n${m.n}`} d={`M${goc(m, -1, -1)} L${goc(m, 1, -1)} L${goc(m, 1, 1)} L${goc(m, -1, 1)} Z`} fill="#B79BE3" stroke="#B79BE3" strokeWidth={9} strokeLinejoin="round" />)}
    {thay.map((m) => { const sang = Math.max(0, m.N[0] * -0.25 + m.N[1] * -0.75 + m.N[2] * 0.6), k = R / 50; return <g key={m.n} transform={`matrix(${m.U[0] * k} ${m.U[1] * k} ${m.V[0] * k} ${m.V[1] * k} ${(m.N[0] - m.U[0] - m.V[0]) * R} ${(m.N[1] - m.U[1] - m.V[1]) * R})`}><rect x={0} y={0} width={100} height={100} rx={14} fill={`hsl(265 70% ${86 + sang * 14}%)`} />{nut[m.n].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={C.acc} />)}</g>; })}
  </g></svg>;
};
/** nét tự vẽ: k 0..1 */
const net = (k: number) => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - k });

/* ---------- vật ---------- */
/** ma = chỗ áo đã bán hết: khung nét đứt màu xám đậm, không chìm vào nền trắng */
const AoMa: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><path d="M50 14 V6 Q50 0 56 2" fill="none" stroke="#57534E" strokeWidth={3.5} strokeLinecap="round" /><path d="M36 16 L16 26 L4 66 L18 71 L26 48 V96 H74 V48 L82 71 L96 66 L84 26 L64 16 Q50 28 36 16Z" fill="#E3DFDB" stroke="#78716C" strokeWidth={3} strokeDasharray="7 5" strokeLinejoin="round" strokeLinecap="round" /></svg>;
const Ao: React.FC<{ size?: number; c?: string; ma?: boolean }> = ({ size = 150, c = AO, ma }) => ma ? <AoMa size={size} /> : <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><path d="M50 14 V6 Q50 0 56 2" fill="none" stroke="#78716C" strokeWidth={3.5} strokeLinecap="round" /><path d="M36 16 L16 26 L4 66 L18 71 L26 48 V96 H74 V48 L82 71 L96 66 L84 26 L64 16 Q50 28 36 16Z" fill={c} strokeLinejoin="round" /><path d="M36 16 Q50 34 64 16 L58 12 Q50 20 42 12Z" fill="#172554" opacity={0.55} /><path d="M50 27 V96" stroke="#fff" strokeWidth={2.6} opacity={0.7} /><path d="M33 68 H43 M57 68 H67" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.6} /></svg>;
const Quan: React.FC<{ w?: number; c?: string }> = ({ w: W = 260, c = KAKI }) => <svg width={W} height={W * 0.2} viewBox="0 0 260 52" style={{ display: "block" }}><rect x={3} y={3} width={254} height={46} rx={16} fill={c} /><path d="M20 26 H238" stroke="#8B6B38" strokeWidth={4} strokeLinecap="round" opacity={0.6} /><rect x={206} y={3} width={26} height={46} fill="#8B6B38" opacity={0.35} /></svg>;
const Nui: React.FC<{ at: number; n?: number; k?: number }> = ({ at, n = 6, k = 1 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, r) => Array.from({ length: n - r }, (_, i) => { const a = at + r * 5 + i * 1.5, h = nay(f, a, 10), bep = f > a + 10 && f < a + 15 ? 0.86 : 1; return f < a ? null : <div key={`${r}-${i}`} style={{ position: "absolute", left: (i * 130 + r * 65) * k, bottom: r * 44 * k, transform: `translateY(${-h * 620}px) rotate(${h * (i % 2 ? 14 : -14)}deg) scaleY(${bep})`, transformOrigin: "50% 100%" }}><Quan w={215 * k} c={(r + i) % 3 ? KAKI : "#B89058"} /></div>; }))}</>;
};
/** đồng hồ xăng: p 0..1, vach = mức đèn sáng */
const DongHo: React.FC<{ p: number; vach?: number; size?: number; tren?: string; lo?: string; hi?: string }> = ({ p, vach = 0.25, size = 560, tren, lo = "E", hi = "F" }) => {
  const f = useCurrentFrame(), a = (v: number) => Math.PI * (1 - v), X = (v: number, r: number) => 280 + Math.cos(a(v)) * r, Y = (v: number, r: number) => 290 - Math.sin(a(v)) * r, on = p <= vach + 0.001, pk = p + Math.sin(f / 8) * 0.004, nh = on ? 0.6 + 0.4 * Math.sin(f / 4) : 0;
  const cung = (v1: number, v2: number, r: number) => `M${X(v1, r)} ${Y(v1, r)} A${r} ${r} 0 0 1 ${X(v2, r)} ${Y(v2, r)}`;
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 560 403" style={{ display: "block", overflow: "visible" }}>
      <path d="M20 300 A260 260 0 0 1 540 300 V350 Q540 390 500 390 H60 Q20 390 20 350Z" fill="#1C1917" />
      <path d={cung(0.02, vach, 208)} fill="none" stroke={VANG} strokeWidth={24} /><path d={cung(vach + 0.02, 0.98, 208)} fill="none" stroke="#57534E" strokeWidth={24} />
      {[0, 0.25, 0.5, 0.75, 1].map((v) => <path key={v} d={`M${X(v, 170)} ${Y(v, 170)} L${X(v, 188)} ${Y(v, 188)}`} stroke="#A8A29E" strokeWidth={6} />)}
      <path d={`M280 290 L${X(pk, 176)} ${Y(pk, 176)}`} stroke="#F87171" strokeWidth={13} strokeLinecap="round" /><circle cx={280} cy={290} r={24} fill="#F5F5F4" />
      <text x={78} y={360} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={42} fill="#A8A29E">{lo}</text><text x={482} y={360} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={42} fill="#A8A29E">{hi}</text>
      <circle cx={280} cy={352} r={24} fill={on ? VANG : "#44403C"} opacity={on ? nh : 1} />{on && <circle cx={280} cy={352} r={40} fill={VANG} opacity={0.25 * nh} />}
      {tren && <text x={280} y={492} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={104} letterSpacing={-4} fill={C.acc}>{tren}</text>}
    </svg>
  );
};
/** lan = quãng đường đã đi (px): bánh xe quay đúng theo quãng đường, đứng thì bánh đứng; khoi = độ đậm khói 0..1 */
const Xe: React.FC<{ size?: number; lan?: number; khoi?: number }> = ({ size = 330, lan = 0, khoi = 1 }) => { const f = useCurrentFrame(); return <svg width={size} height={size * 0.5} viewBox="0 0 330 165" style={{ display: "block", overflow: "visible" }}>{[0, 1, 2].map((i) => { const u = ((f + i * 9) % 27) / 27; return <circle key={i} cx={8 - u * 70} cy={122 - u * 34} r={6 + u * 17} fill="#A8A29E" opacity={0.5 * khoi * (1 - u)} />; })}<path d="M20 118 Q14 84 46 78 L86 72 L122 32 Q128 26 138 26 H214 Q224 26 230 34 L258 74 L296 82 Q318 88 314 120 Q314 128 304 128 H30 Q20 128 20 118Z" fill={C.acc} /><path d="M108 72 L134 42 H166 V72Z M178 72 V42 H210 L232 72Z" fill="#E0F2FE" /><rect x={296} y={92} width={18} height={14} rx={5} fill="#FDE68A" />{[88, 246].map((x) => <g key={x} transform={`rotate(${(lan / (size / 330) / 30) * 57.3} ${x} 128)`}><circle cx={x} cy={128} r={30} fill="#1C1917" /><circle cx={x} cy={128} r={13} fill="#D6D3D1" /><path d={`M${x} 108 V148`} stroke="#57534E" strokeWidth={5} /></g>)}</svg>; };
const CayXang: React.FC<{ size?: number }> = ({ size = 260 }) => <svg width={size} height={size * 1.2} viewBox="0 0 200 240" style={{ display: "block" }}><rect x={30} y={20} width={110} height={210} rx={16} fill="#DC2626" /><rect x={48} y={42} width={74} height={56} rx={8} fill="#FEF2F2" /><text x={85} y={80} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={22} fill="#991B1B">XĂNG</text><path d="M140 110 H152 Q164 110 164 124 V176 Q164 190 176 190 Q188 190 188 176 V84 L166 62" fill="none" stroke="#1C1917" strokeWidth={9} strokeLinecap="round" /><rect x={18} y={222} width={134} height={18} rx={6} fill="#57534E" /></svg>;
const Tai: React.FC<{ size?: number; lan?: number }> = ({ size = 330, lan = 0 }) => { return <svg width={size} height={size * 0.52} viewBox="0 0 330 172" style={{ display: "block", overflow: "visible" }}><g transform={`translate(0 ${Math.sin(lan / 23) * 1.5})`}><rect x={12} y={14} width={200} height={118} rx={12} fill="#FDE68A" stroke="#D97706" strokeWidth={5} /><path d="M218 48 H270 L312 92 V132 H218Z" fill="#D97706" strokeLinejoin="round" /><path d="M232 62 H264 L286 90 H232Z" fill="#E0F2FE" /></g>{[70, 262].map((x) => <g key={x} transform={`rotate(${(lan / (size / 330) / 28) * 57.3} ${x} 138)`}><circle cx={x} cy={138} r={28} fill="#1C1917" /><circle cx={x} cy={138} r={12} fill="#D6D3D1" /><path d={`M${x} 118 V158`} stroke="#57534E" strokeWidth={5} /></g>)}</svg>; };
/** giá treo: áo đung đưa quanh móc. ban = frame bắt đầu bán dần từng cái cho tới khi còn n; mỗi cái bán đi thì móc giật một nhịp */
const Ke: React.FC<{ n: number; w?: number; ban?: number; at?: number }> = ({ n, w: W = 820, ban, at = 0 }) => {
  const f = useCurrentFrame(), sz = Math.min(150, (W - 90) / 5 - 10);
  return <div style={{ position: "relative", width: W, height: 330 }}>{[10, W - 24].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 30, width: 14, height: 300, background: "#78716C" }} />)}
    {Array.from({ length: 5 }, (_, i) => { const het = i < n ? 1e9 : ban === undefined ? -1e9 : ban + (4 - i) * 6, da = f - het, giat = da > 0 && da < 60 ? Math.sin(da / 2.6) * 20 * Math.exp(-da / 13) : 0, vao = Math.max(0, f - at), lac = Math.sin(vao / 4.2 + i) * 12 * Math.exp(-vao / 22) + Math.sin(f / 19 + i * 1.3) * 1.8; return <div key={i} style={{ position: "absolute", left: 50 + i * ((W - 90) / 5), top: 32, transformOrigin: "52% 0", transform: `rotate(${lac + giat}deg)` }}><Ao size={sz} ma={da >= 0} c={da >= 0 ? "#A8A29E" : AO} /></div>; })}
    <div style={{ position: "absolute", left: 0, top: 30, width: W, height: 14, borderRadius: 7, background: "#78716C" }} /></div>;
};

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t3 = s(b, 3), t6 = s(b, 6), nghieng = 7 * swing(f, t3 + 20, 6, 50) + Math.sin(f / 17) * 0.35;
  return (
    <>
      <Phase from={0} to={t2 - 2}><Mid at={0} top={90} size={56}>Tháng 12: <Acc c={DO}>hết áo khoác</Acc></Mid><div style={{ position: "absolute", left: 170, top: 330 }}><Ke n={0} w={880} ban={12} /></div><Pop at={s(b, 1)} style={{ left: 1230, top: 390 }}><Person size={400} look="bob" shirt={AMBER} mood="worried" /></Pop><Pop at={s(b, 1) + 6} style={{ left: 1190, top: 240 }}><Noi c="#B45309" size={56}>Còn áo khoác không?</Noi></Pop><Note left={170} top={800}>tình huống minh hoạ</Note></Phase>
      <Phase from={t2} to={t3 - 2}><Mid at={t2} top={90} size={56}>Trên gác: <Acc c="#8B6B38">một núi quần kaki</Acc></Mid><div style={{ position: "absolute", left: 420, bottom: 300, width: 900, height: 400 }}><Nui at={t2 + 2} n={7} k={1.18} /></div><div style={{ position: "absolute", left: 300, top: 782, width: 1300, height: 14, borderRadius: 7, background: "#A8A29E" }} /></Phase>
      <Phase from={t3} to={t6 - 2}>
        <Mid at={t3} top={90} size={56}>Cùng một shop, <Acc>một người đặt</Acc></Mid>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><path d="M960 640 L1050 800 H870 Z" fill="#57534E" /><rect x={760} y={800} width={400} height={16} rx={8} fill="#A8A29E" /></svg>
        <div style={{ position: "absolute", left: 210, top: 620, width: 1500, height: 24, transform: `rotate(${nghieng}deg)`, transformOrigin: "50% 50%" }}><div style={{ position: "absolute", inset: 0, borderRadius: 12, background: "#78716C" }} /><div style={{ position: "absolute", left: 40, bottom: 18 }}><Ke n={0} w={520} at={t3} /></div><div style={{ position: "absolute", left: 890, bottom: 24, width: 560, height: 300 }}><Nui at={t3 + 6} n={5} k={0.78} /></div></div>
        <Pop at={w(b, 5, "thiếu")} style={{ left: 250, top: 690 }}><Tag size={60} color={DO} bg="#FEF2F2">thiếu</Tag></Pop><Pop at={w(b, 5, "thừa")} style={{ left: 1440, top: 790 }}><Tag size={60} color="#8B6B38" bg="#FEF9EC">thừa</Tag></Pop>
      </Phase>
      <Phase from={t6}><div style={{ position: "absolute", left: 690, top: 540 }}><XucXac at={w(b, 6, "đặt") + 3} size={270} /></div><div style={{ position: "absolute", left: 980, top: 560 }}><XucXac at={w(b, 6, "đặt") + 9} seed={1} size={250} /></div><Pop at={t6} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `800 96px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Vừa thiếu, vừa thừa</Pop><Pop at={w(b, 6, "đặt")} style={{ left: 0, right: 0, top: 310, textAlign: "center", font: `800 128px ${DISPLAY}`, letterSpacing: "-.05em" }}>đặt hàng <Acc>theo cảm giác</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
/** mặt đường: di = quãng đường xe đã đi. Vạch kẻ, cây, trạm xăng đều lùi đúng bằng di, nên cả cảnh là một khối */
const Duong: React.FC<{ top: number; di?: number }> = ({ top, di = 0 }) => <div style={{ position: "absolute", left: -60, top, width: 2040, height: 76, background: "#57534E", overflow: "hidden" }}><div style={{ position: "absolute", left: -120, top: 34, width: 2400, height: 8, background: "repeating-linear-gradient(90deg,#FDE68A 0 60px,transparent 60px 120px)", transform: `translateX(${-(di % 120)}px)` }} /></div>;
const Cay: React.FC<{ x: number; h: number }> = ({ x, h }) => <svg width={110} height={h} viewBox={`0 0 110 ${h}`} style={{ position: "absolute", left: 0, top: 768 - h, transform: `translateX(${x}px)`, overflow: "visible" }}><rect x={48} y={h - 56} width={14} height={56} rx={4} fill="#A16207" opacity={0.55} /><ellipse cx={55} cy={(h - 46) / 2} rx={44} ry={(h - 40) / 2} fill="#86C79A" /><ellipse cx={42} cy={(h - 46) / 2 - 6} rx={22} ry={(h - 60) / 3.2} fill="#A7DBB6" /></svg>;
const CAY: [number, number][] = [[60, 150], [420, 120], [760, 165], [1240, 130], [1620, 155], [1980, 120], [2330, 160], [2790, 135]];
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t4 = s(b, 4), t7 = s(b, 7), tr = s(b, 6);
  // xe đứng giữa khung, cả con đường lùi lại: chạy đều V px/khung, thắng êm từ phanh tới dung, rồi đứng hẳn
  const V = 11, dung = s(b, 3), phanh = Math.max(20, dung - 48), L = dung - phanh, q = Math.max(0, Math.min(L, f - phanh));
  const di = V * (Math.min(f, phanh) + q - (q * q) / (2 * L)), het = V * (phanh + L / 2), toc = 1 - q / L;
  const xeTai = muot(f, tr - 8, t7 + 4, 2060, 1080), p = muot(f, 0, s(b, 2) + 6, 0.7, 0.2);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={80} size={56}><Swap at={0} base={<>Đợi tắt máy <Acc>mới đi kiếm xăng?</Acc></>} steps={[[s(b, 3), <>Đèn sáng, <Acc>vẫn còn một ít</Acc></>], [s(b, 2), <>Đèn vàng sáng, <Acc>ghé liền</Acc></>]]} /></Mid>
        {CAY.map(([x, h]) => <Cay key={x} x={x - 700 + het - di} h={h} />)}{CAY.map(([x, h]) => <Cay key={`b${x}`} x={x - 3800 + het - di} h={h} />)}
        <div style={{ position: "absolute", left: 0, top: 470, transform: `translateX(${1330 + het - di}px)` }}><CayXang size={250} /></div>
        <Pop at={0} style={{ left: 680, top: 180 }}><DongHo p={p} /></Pop><Duong top={765} di={di} />
        <div style={{ position: "absolute", left: 900, top: 632 + Math.sin(di / 31) * 1.6 }}><Xe size={340} lan={di} khoi={toc} /></div>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Mid at={t4} top={80} size={56}><Swap at={t4} base={<>Kho hàng <Acc>cũng vậy</Acc></>} steps={[[tr, <>Hàng còn <Acc c={DO}>phải đi đường</Acc></>], [s(b, 5), <>Kệ trống mới đặt: <Acc c={DO}>trễ rồi</Acc></>]]} /></Mid>
        <Pop at={t4} style={{ left: 170, top: 240 }}><Ke n={0} w={800} at={t4} ban={s(b, 5) - 24} /></Pop><Duong top={765} />{f >= tr - 8 && <div style={{ position: "absolute", left: 0, top: 612, transform: `translateX(${xeTai}px) scaleX(-1)`, transformOrigin: "165px 0" }}><Tai size={330} lan={2060 - xeTai} /></div>}
        <Pop at={s(b, 5)} style={{ left: 1130, top: 300 }}><Tag size={52} color={DO} bg="#FEF2F2">hết hàng để bán</Tag></Pop>
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 610, top: 100 }}><DongHo p={0.8 - 0.35 * swing(f, t7 + 4, 6, 45)} vach={0.45} size={700} lo="0" hi="đầy" /></Pop><Pop at={w(b, 7, "mấy")} style={{ left: 0, right: 0, top: 660, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}>Còn <Acc>mấy cái</Acc> thì sáng?</Pop></Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const TON: [number, number][] = [[0, 93], [8, 45], [13, 15], [13, 105], [18, 75]];
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t7 = s(b, 7), t11 = s(b, 11), g = w(b, 5, "15"), X = (d: number) => 330 + d * 72, Y = (v: number) => 745 - v * 4.8, Fve = s(b, 10) - 6, Fxong = Fve + 54, THUNG = 5, xuong = (j: number) => Fve + 4 + j * 8, nhap = Array.from({ length: THUNG }, (_, j) => muot(f, xuong(j) + 9, xuong(j) + 21, 0, 1)).reduce((x, y) => x + y, 0) / THUNG,
    MOC: [number, number][] = [[t7 + 6, 0], [w(b, 8, "45"), 8], [Fve, 13], [Fxong, 13], [t11 - 4, 15.4]],
    day = MOC.reduce((v, [f1, d1], i) => { if (!i) return 0; const [f0, d0] = MOC[i - 1]; return f <= f0 ? v : d0 + (d1 - d0) * muot(f, f0, f1, 0, 1); }, 0), ngay = (d: number) => MOC.find((m) => m[1] === d)![0];
  const pts: [number, number][] = []; for (let i = 0; i < TON.length; i++) { const [d, v] = TON[i]; if (d <= day) pts.push([d, v]); else { const [d0, v0] = TON[i - 1]; if (d > d0) pts.push([day, v0 + (v - v0) * (day - d0) / (d - d0)]); break; } }
  if (day >= 13) { const k = pts.findIndex(([d, v]) => d === 13 && v === 105); if (k >= 0) { pts[k] = [13, 15 + 90 * nhap]; if (day === 13) pts.length = k + 1; } }
  const cu = pts[pts.length - 1], tan = lerp(f, Fxong - 4, Fxong + 12, 1, 0);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={90} size={56}><Swap at={0} base={<>Một mã <Acc>áo khoác</Acc></>} steps={[[s(b, 3), <>Lúc chờ, bán hết <Acc>30 cái</Acc></>]]} /></Mid>
        <Pop at={s(b, 1)} style={{ left: 190, top: 220, width: 600 }}><Card style={{ height: 240, display: "flex", alignItems: "center", gap: 36, padding: "0 44px", boxSizing: "border-box" }}><Ao size={170} /><span><span style={{ display: "block", font: `800 110px/1 ${DISPLAY}`, letterSpacing: "-.04em" }}>6</span><span style={{ font: `600 42px ${FONT}`, color: C.ink3 }}>cái mỗi ngày</span></span></Card></Pop>
        <Pop at={s(b, 2)} style={{ left: 840, top: 220, width: 890 }}><Card style={{ height: 240, display: "flex", alignItems: "center", gap: 44, padding: "0 44px", boxSizing: "border-box" }}><Tai size={270} /><span><span style={{ display: "block", font: `800 110px/1 ${DISPLAY}`, letterSpacing: "-.04em" }}>5</span><span style={{ font: `600 42px ${FONT}`, color: C.ink3 }}>ngày hàng mới về</span></span></Card></Pop>
        {[0, 1, 2, 3, 4].map((d) => <Pop key={d} at={s(b, 3) + d * 5} style={{ left: 190 + d * 312, top: 510, width: 292 }}><div style={{ background: C.accSoft, borderRadius: 24, height: 270, padding: "18px 20px", boxSizing: "border-box" }}><div style={{ font: `700 36px ${FONT}`, color: C.accInk, textAlign: "center" }}>ngày {d + 1}</div><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginTop: 14, justifyItems: "center" }}>{Array.from({ length: 6 }, (_, i) => <Ao key={i} size={74} />)}</div></div></Pop>)}<Note left={190} top={815}>số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Mid at={t4} top={90} size={56}><Swap at={t4} base={<>Có ngày đắt, <Acc>bán tới 9</Acc></>} steps={[[s(b, 6), <>Để dành <Acc c="#B45309">15 cái phòng hờ</Acc></>]]} /></Mid>
        {[0, 1, 2, 3, 4].map((d) => <React.Fragment key={d}><Khoi x={300 + d * 270} base={740} w={200} u={52} tu={0} n={6} at={t4 + d * 2} c={C.acc} step={1} /><Khoi x={300 + d * 270} base={740} w={200} u={52} tu={6} n={3} at={w(b, 4, "chín") - 6 + d * 3} c={VANG} step={3} /><div style={{ position: "absolute", left: 300 + d * 270, top: 750, width: 200, textAlign: "center", font: `600 36px ${FONT}`, color: C.ink3 }}>ngày {d + 1}</div><Pop at={t4 + 30 + d * 2} kieu="quet" style={{ left: 300 + d * 270, top: 740 - 4 * 52, width: 200, height: 100, borderRadius: 9, background: C.acc, textAlign: "center", font: `800 66px/100px ${DISPLAY}`, color: "#fff" }}>6</Pop><Pop at={Math.max(s(b, 5) + 6, w(b, 4, "chín") + 24) + d * 4} kieu="quet" style={{ left: 300 + d * 270, top: 740 - 8 * 52, width: 200, height: 48, borderRadius: 9, background: VANG, textAlign: "center", font: `800 48px/48px ${DISPLAY}`, color: "#78350F" }}>+3</Pop></React.Fragment>)}
        <div style={{ position: "absolute", left: 260, top: 740, width: 1350, height: 5, background: "#A8A29E" }} /><Pop at={g} style={{ left: 1610, top: 300, font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: "#B45309" }}>= 15</Pop><Note left={260} top={820}>mỗi khối một cái áo · số minh hoạ</Note>
      </Phase>
      <Phase from={t7} to={t11 - 2}>
        <Mid at={t7} top={70} size={56}><Swap at={t7} base={<>30 + 15 = <Acc>còn 45 là đèn sáng</Acc></>} steps={[[s(b, 10), <>= <Acc>điểm đặt hàng</Acc></>]]} /></Mid>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <rect x={X(0)} y={Y(15)} width={18.6 * 72} height={15 * 4.8} fill="#FEF3C7" /><path d={`M${X(0)} ${Y(45)} H${X(18.6)}`} stroke={VANG} strokeWidth={6} strokeDasharray="18 14" /><path d={`M${X(0)} 190 V745 H${X(18.6)}`} fill="none" stroke="#A8A29E" strokeWidth={5} />
          {pts.length > 1 && <path d={"M" + pts.map(([d, v]) => `${X(d)} ${Y(v)}`).join(" L")} fill="none" stroke={C.acc} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />}{cu && <circle cx={X(cu[0])} cy={Y(cu[1])} r={16} fill={C.acc} />}
          {day >= 8 && [0, 1, 2].map((i) => { const u = ((f + i * 14) % 42) / 42; return <circle key={i} cx={X(8)} cy={Y(45)} r={16 + u * 62} fill="none" stroke={VANG} strokeWidth={7 * (1 - u) + 1} opacity={1 - u} />; })}{day >= 8 && <circle cx={X(8)} cy={Y(45)} r={24} fill={VANG} />}{day >= 8 && <path d={`M${X(8)} 766 H${X(Math.min(13, day))}`} stroke="#B45309" strokeWidth={7} strokeLinecap="round" />}
          <text x={X(0) - 24} y={Y(45) + 14} textAnchor="end" fontFamily="Inter" fontWeight={800} fontSize={44} fill="#B45309">45</text><text x={X(0) - 24} y={Y(15) + 14} textAnchor="end" fontFamily="Inter" fontWeight={800} fontSize={44} fill="#B45309">15</text><text x={X(0) - 24} y={Y(93) + 14} textAnchor="end" fontFamily="Inter" fontWeight={700} fontSize={36} fill={C.ink3}>còn</text>
        </svg>
        {day >= 13 && Array.from({ length: THUNG }, (_, j) => { const u = muot(f, xuong(j), xuong(j) + 14, 0, 1), dich = Y(15) - (j + 1) * 86.4, x = X(13) - 120 + u * 128, y = 676 + (dich - 676) * u - Math.sin(u * Math.PI) * 60; return f < xuong(j) ? null : <div key={j} style={{ position: "absolute", left: 0, top: 0, width: 96, height: 82, borderRadius: 10, background: "#FDE68A", border: "4px solid #D97706", boxSizing: "border-box", display: "grid", placeItems: "center", opacity: tan, transform: `translate(${x}px, ${y}px) rotate(${Math.sin(u * Math.PI) * -14}deg)` }}><Ao size={54} /></div>; })}
        {day >= 8 && tan > 0 && <div style={{ position: "absolute", left: 0, top: 672, transform: `translateX(${X(Math.min(13, day)) - 138}px)`, opacity: tan }}><Tai size={130} lan={X(Math.min(13, day))} /></div>}{day >= 8 && <Pop at={ngay(8)} style={{ left: X(8) + 40, top: Y(45) - 92 }}><Tag size={42} color="#B45309" bg="#FEF3C7">đặt liền</Tag></Pop>}{day >= 13 && <Pop at={Fve + 10} style={{ left: X(13) + 150, top: Y(105) - 40 }}><Tag size={42}>hàng về, +90</Tag></Pop>}
        <div style={{ position: "absolute", left: X(1), top: Y(15) + 14, font: `700 34px ${FONT}`, color: "#B45309" }}>phòng hờ</div>{day >= 13 && <Pop at={ngay(13)} style={{ left: X(8), width: 360, top: 776, textAlign: "center", font: `700 38px ${FONT}`, color: "#B45309" }}>5 ngày chờ</Pop>}<Note left={330} top={775}>số áo còn trong kho theo ngày · số minh hoạ</Note>
      </Phase>
      <Phase from={t11}>
        <Mid at={t11} top={100} size={56}>Hàng về càng lâu, <Acc>đèn sáng càng sớm</Acc></Mid>
        {([["về sau 5 ngày", 30, t11], ["về sau 20 ngày", 120, s(b, 12)]] as [string, number, number][]).map(([n, v, a], i) => <React.Fragment key={n}><Pop at={i ? w(b, 11, "20") : a} style={{ left: 170, top: 285 + i * 230, width: 400, textAlign: "right", font: `700 48px ${FONT}` }}>{n}</Pop>{Array.from({ length: v / 6 }, (_, j) => { const aj = a + j * 1.8; return f < aj ? null : <div key={j} style={{ position: "absolute", left: 610 + j * 44.4, top: 260 + i * 230, transform: `translateY(${-nay(f, aj, 8) * 130}px)`, width: 39, height: 120, borderRadius: 9, background: i ? DO : C.acc }} />; })}<Pop at={a + 8 + v / 4} style={{ left: 630 + v * 7.4, top: 268 + i * 230, font: `800 88px ${DISPLAY}`, letterSpacing: "-.04em" }}>{v}</Pop></React.Fragment>)}<Note left={610} top={690}>mỗi vạch một ngày chờ, bán 6 cái · chưa kể phòng hờ · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t8 = s(b, 8), t10 = s(b, 10), t14 = s(b, 14), n6 = s(b, 4), n0 = s(b, 5), het = s(b, 7), k = 62, base = 700;
  const Ngay: React.FC<{ at: number; bo?: number; nga?: number }> = ({ at, bo = 1e9, nga }) => <>{Array.from({ length: 30 }, (_, i) => { const h = i < 20 ? 6 * k * swing(f, at + i, 11, 190) : 0; return <React.Fragment key={i}><div style={{ position: "absolute", left: 230 + i * 48, top: base - h, width: 38, height: h, background: C.acc, borderRadius: "8px 8px 0 0" }} />{i >= 20 && f >= bo && f < (nga ?? 1e9) + (i - 20) * 2 + 20 && <div style={{ position: "absolute", left: 230 + i * 48, top: base - 6 * k, width: 38, height: 6 * k, borderRadius: 8, background: "repeating-linear-gradient(135deg,#FECACA 0 8px,#FEF2F2 8px 16px)", transformOrigin: "100% 100%", transform: nga !== undefined ? `rotate(${lerp(f, nga + (i - 20) * 2, nga + (i - 20) * 2 + 16, 0, 1) ** 2 * 88}deg)` : `scaleY(${swing(f, bo + (i - 20) * 1.5, 11, 160)})`, opacity: nga !== undefined ? 1 - lerp(f, nga + (i - 20) * 2 + 12, nga + (i - 20) * 2 + 19, 0, 1) : 1 }} />}</React.Fragment>; })}<div style={{ position: "absolute", left: 200, top: base, width: 1500, height: 5, background: "#A8A29E" }} />{[["ngày 1", 200], ["ngày 20", 1090], ["ngày 30", 1580]].map(([n, x]) => <div key={n} style={{ position: "absolute", left: x as number, top: base + 16, font: `600 34px ${FONT}`, color: C.ink3 }}>{n}</div>)}</>;
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `800 320px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.acc }}>6<span style={{ color: AMBER }}>?</span></Pop><Pop at={6} style={{ left: 0, right: 0, top: 590, textAlign: "center", font: `700 60px ${FONT}`, color: C.ink2 }}>chỗ dễ sai nhất</Pop></Phase>
      <Phase from={t1} to={s(b, 3) - 2}><Pop at={t1} style={{ left: 0, right: 0, top: 300, textAlign: "center", font: `800 170px ${DISPLAY}`, letterSpacing: "-.05em" }}>120 <Swap at={t1} steps={[[s(b, 2), <>: 30</>]]} /> <Swap at={t1} steps={[[w(b, 2, "bốn"), <>= <Acc c={DO}>4</Acc></>]]} /></Pop><Mid at={t1 + 6} top={560} size={48} color={C.ink3}>bán cả tháng<Swap at={t1 + 6} base={""} steps={[[s(b, 2), ", chia đều 30 ngày"]]} /></Mid></Phase>
      <Phase from={s(b, 3)} to={t8 - 2}><Mid at={s(b, 3)} top={90} size={56}><Swap at={s(b, 3)} base={<>Mở <Acc>từng ngày</Acc> ra coi</>} steps={[[het, <>10 ngày cuối: <Acc c={DO}>hết hàng</Acc></>], [n0, <>10 ngày cuối: <Acc c={DO}>số 0</Acc></>]]} /></Mid><Ngay at={n6 - 10} bo={het} /><Pop at={n6 + 20} style={{ left: 560, top: base - 6 * k - 96, font: `800 72px ${DISPLAY}` }}>6 mỗi ngày</Pop><div style={{ opacity: muot(f, het - 6, het + 2, 1, 0) }}><Pop at={n0} style={{ left: 1190, top: base - 140, width: 480, textAlign: "center", font: `800 110px ${DISPLAY}`, color: DO }}>0</Pop></div><Note left={200} top={790}>số áo bán mỗi ngày · số minh hoạ</Note></Phase>
      <Phase from={t8} to={t10 - 2}>
        <Mid at={t8} top={90} size={56}>Máy chỉ ghi <Acc>số bán được</Acc></Mid><Pop at={t8} style={{ left: 200, top: 230, width: 620 }}><Card style={{ height: 500, padding: "36px 48px", boxSizing: "border-box" }}><div style={{ font: `800 50px ${DISPLAY}` }}>Sổ bán áo khoác</div>{["ngày 21", "ngày 22", "ngày 23"].map((n, i) => <div key={n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 116, borderTop: i ? `1px solid ${C.line}` : undefined, font: `700 48px ${FONT}`, marginTop: i ? 0 : 14 }}><span style={{ color: C.ink2 }}>{n}</span><span style={{ color: DO, font: `800 68px ${DISPLAY}` }}>0</span></div>)}</Card></Pop>
        {(["bob", "short", "bun"] as const).map((l, i) => <Pop key={l} at={s(b, 9) + i * 6} style={{ left: 900 + i * 290, top: 430 }}><Person size={280} look={l} shirt={["#0EA5E9", "#F59E0B", "#F43F5E"][i]} mood="worried" /></Pop>)}<Pop at={s(b, 9) + 4} style={{ left: 960, top: 280 }}><Noi c="#B45309" size={56}>Còn áo khoác không?</Noi></Pop><Pop at={w(b, 9, "nó")} style={{ left: 900, top: 735, width: 860, textAlign: "center" }}><Tag size={42} color={DO} bg="#FEF2F2">không ai ghi lại</Tag></Pop>
      </Phase>
      <Phase from={t10} to={t14 - 2}>
        <Mid at={t10} top={80} size={56}>Cái vòng <Acc c={DO}>tự quay</Acc></Mid>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><g><circle cx={960} cy={500} r={215} fill="none" stroke={DO} strokeWidth={14} strokeLinecap="round" opacity={0.75} /></g>{f >= s(b, 12) && [0, 1, 2].map((i) => { const g = (f - s(b, 12)) * 0.075 - i * 0.16 - 1.57; return <circle key={i} cx={960 + Math.cos(g) * 215} cy={500 + Math.sin(g) * 215} r={22 - i * 5} fill={DO} opacity={1 - i * 0.28} />; })}</svg>
        {([["đặt 120", 960, 285, w(b, 10, "đặt")], ["lại hết hàng", 1240, 620, s(b, 11)], ["lại thấy bán ít", 680, 620, s(b, 12)]] as [string, number, number, number][]).map(([n, x, y, a]) => <Pop key={n} at={a} style={{ left: x - 220, top: y - 65, width: 440 }}><div style={{ height: 130, borderRadius: 32, background: "#fff", border: `5px solid ${DO}`, display: "grid", placeItems: "center", font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div></Pop>)}
      </Phase>
      <Phase from={t14}><Mid at={t14} top={90} size={56}>Bỏ ngày hết hàng <Acc c={C.ok}>trước khi chia</Acc></Mid><div style={{ position: "absolute", inset: 0 }}><Ngay at={t14 - 60} bo={t14 - 60} nga={t14 + 8} /></div><Pop at={t14 + 40} style={{ left: 1190, top: base - 330, width: 520 }}><Card style={{ padding: "30px 40px", textAlign: "center" }}><div style={{ font: `700 50px ${FONT}`, color: C.ink2 }}>120 : 20</div><div style={{ font: `800 120px/1.1 ${DISPLAY}`, color: C.ok, letterSpacing: "-.04em" }}>= 6</div></Card></Pop><Note left={200} top={790}>số minh hoạ</Note></Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t4 = s(b, 4), t6 = s(b, 6), t8 = s(b, 8), L = w(b, 2, "75");
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Mid at={0} top={80} size={56}><Swap at={0} base={<>Con số 6 <Acc>cũng đổi</Acc></>} steps={[[s(b, 2), <>Mùa lạnh, <Acc>đèn sáng sớm hơn</Acc></>]]} /></Mid>
        {([["ngày thường", 6, 30, 45, 0], ["mùa lạnh", 12, 60, 75, s(b, 1)]] as [string, number, number, number, number][]).map(([n, d, c, v, a], i) => { const at2 = i ? s(b, 2) : 8, kk = 4.2; return <Pop key={n} at={a} style={{ left: 190 + i * 790, top: 200, width: 750 }}><Card style={{ height: 570, position: "relative", padding: 0 }}><div style={{ position: "absolute", left: 44, top: 32, font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div><div style={{ position: "absolute", left: 44, top: 108, font: `600 40px ${FONT}`, color: C.ink3 }}>bán {d} cái / ngày</div><div style={{ position: "absolute", left: 60, bottom: 50 }}><Binh id={`binh${i}`} w={200} h={340} k={kk} cho={c} at={at2} /></div><Pop at={at2 + 12} style={{ left: 290, bottom: 50 + c * kk / 2 - 28, font: `700 40px ${FONT}`, color: C.accInk, whiteSpace: "nowrap" }}>{c} lúc chờ</Pop><Pop at={at2 + 12} style={{ left: 290, bottom: 50 + c * kk + 10, font: `700 40px ${FONT}`, color: "#B45309", whiteSpace: "nowrap" }}>15 phòng hờ</Pop><Pop at={i ? L : at2 + 12} style={{ right: 40, top: 28, font: `800 130px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>{v}</Pop></Card></Pop>; })}<Note left={190} top={805}>cái áo · số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t4 - 2}><Mid at={t3} top={90} size={56}>Hết mùa, nhớ <Acc>hạ đèn xuống</Acc></Mid><div style={{ position: "absolute", left: 180, bottom: 330, width: 800, height: 360 }}><Nui at={t3 + 4} n={5} k={1.05} /></div><div style={{ position: "absolute", left: 140, top: 752, width: 820, height: 12, borderRadius: 6, background: "#A8A29E" }} /><Pop at={t3 + 4} style={{ left: 1090, top: 260 }}><DongHo p={0.7} vach={0.75 - 0.3 * swing(f, t3 + 26, 7, 50)} size={600} lo="0" hi="100" /></Pop><Pop at={t3 + 10} style={{ left: 1090, top: 715, width: 600, textAlign: "center", font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em" }}>75 → <Acc>45</Acc></Pop></Phase>
      <Phase from={t4} to={t6 - 2}><Mid at={t4} top={80} size={56}><Swap at={t4} base={<>800 mã, <Acc>không cần làm kỹ hết</Acc></>} steps={[[s(b, 5), <>Vài chục mã, <Acc>canh sát</Acc></>]]} /></Mid><div style={{ position: "absolute", left: 230, top: 200 }}>{Array.from({ length: 800 }, (_, i) => { const on = i % 40 < 2 && f >= s(b, 5); return <div key={i} style={{ position: "absolute", left: (i % 40) * 36.5, top: Math.floor(i / 40) * 28, width: 29, height: 21, borderRadius: 5, background: on ? C.acc : "#D6D3D1", transform: `rotateY(${on ? (1 - lerp(f, s(b, 5) + Math.floor(i / 40), s(b, 5) + Math.floor(i / 40) + 9, 0, 1)) * 180 : 0}deg)`, opacity: grow(f, t4 + (i % 40 + Math.floor(i / 40)) / 2.4, 4) }} />; })}</div><Pop at={s(b, 5)} style={{ left: 330, top: 770, font: `700 42px ${FONT}`, color: C.accInk }}>40 mã này canh sát</Pop><Note left={1330} top={785}>mỗi ô một mã · số minh hoạ</Note></Phase>
      <Phase from={t6} to={t8 - 2}><Mid at={t6} top={120} size={60}>Mã còn lại: <Acc>một luật gọn</Acc></Mid>{([["còn", "20", w(b, 7, "còn")], ["đặt thêm", "50", w(b, 7, "đặt")]] as [string, string, number][]).map(([n, v, a], i) => <Pop key={n} at={a} style={{ left: 290 + i * 720, top: 290, width: 600 }}><Card style={{ height: 360, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", outline: i ? `6px solid ${C.acc}` : undefined }}><div style={{ font: `700 54px ${FONT}`, color: C.ink3 }}>{n}</div><div style={{ font: `800 190px/1.1 ${DISPLAY}`, letterSpacing: "-.05em", color: i ? C.acc : "#B45309" }}>{v}</div></Card></Pop>)}<Pop at={w(b, 7, "đặt")} style={{ left: 895, top: 400, width: 110, textAlign: "center", font: `800 90px ${DISPLAY}`, color: C.ink3 }}>→</Pop><Note left={290} top={700}>ví dụ, tuỳ mã hàng</Note></Phase>
      <Phase from={t8}><Mid at={t8} top={100} size={56}><Swap at={t8} base={<>Hàng mới: <Acc>chưa có gì để tính</Acc></>} steps={[[s(b, 9), <>Lô nhỏ trước, <Acc>rồi hẵng đặt lớn</Acc></>]]} /></Mid><Pop at={t8} style={{ left: 260, top: 280 }}><div style={{ position: "relative" }}><Ao size={360} c="#DB2777" /><div style={{ position: "absolute", left: 270, top: -10 }}><Tag size={46} color="#fff" bg="#DB2777">MỚI</Tag></div></div></Pop>{([["lô nhỏ", 3, s(b, 9)], ["nhìn vài tuần", 0, w(b, 9, "nhìn")], ["đặt lớn", 12, w(b, 9, "đặt")]] as [string, number, number][]).map(([n, k, a], i) => <Pop key={n} at={a} style={{ left: 780 + i * 330, top: 270, width: 305 }}><Card style={{ height: 420, padding: "24px 16px", boxSizing: "border-box", textAlign: "center" }}><div style={{ height: 290, display: "flex", flexWrap: "wrap", alignContent: "center", justifyContent: "center", gap: 6 }}>{k ? Array.from({ length: k }, (_, j) => <Ao key={j} size={62} c="#DB2777" />) : <svg width={230} height={180} viewBox="0 0 230 180"><path d="M10 170 H222 M10 170 V10" stroke="#A8A29E" strokeWidth={6} fill="none" /><path d="M24 140 L70 118 L116 126 L162 80 L210 52" {...net(lerp(f, w(b, 9, "nhìn"), w(b, 9, "nhìn") + 26, 0, 1))} fill="none" stroke={C.acc} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" /></svg>}</div><div style={{ font: `800 42px ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{n}</div></Card></Pop>)}</Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const LS = [38, 41, 39, 43, 40, 42, 41, 44, 42, 44, 40, 45], DB = [43, 44, 44, 45], GIAU = [42, 43, 42];
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t3 = s(b, 3), t4 = s(b, 4), Q = "dự báo số áo khoác bán ra, 4 tuần tới", go = Math.floor(lerp(f, w(b, 0, "dự"), t1 - 12, 0, Q.length)), X = (i: number) => 100 + i * 78, Y = (v: number) => 440 - v * 7.6, d = grow(f, t1 + 14, 24), hid = f >= t3, man = swing(f, t3, 12, 120), che = 1 - lerp(f, w(b, 3, "đoán"), w(b, 3, "đoán") + 14, 0, 1), pt = (a: number[], o: number) => a.map((v, i) => `${X(i + o)} ${Y(v)}`).join(" L");
  return (
    <>
      <Phase from={0} to={t4 - 2}><Pop at={0} style={{ left: 260, top: 80, width: 1400 }}><AppWindow title="Hỏi dữ liệu"><div style={{ height: 680, position: "relative" }}>
        <div style={{ position: "absolute", left: 40, right: 40, top: 24, height: 88, borderRadius: 20, border: `3px solid ${C.acc}`, display: "flex", alignItems: "center", padding: "0 30px", font: `600 44px ${FONT}` }}>{Q.slice(0, go)}<span style={{ opacity: f % 30 < 15 && go < Q.length ? 1 : 0, color: C.acc }}>|</span></div>
        {f >= t1 - 10 && <Pop at={t1 - 10} style={{ left: 40, top: 130 }}><svg width={1320} height={520} viewBox="0 0 1320 520">
          <path d="M70 440 H1300" stroke="#A8A29E" strokeWidth={5} />
          {!hid && <><path d={`M${X(11)} ${Y(45)} L${DB.map((v, i) => `${X(12 + i)} ${Y(v + 5 + i)}`).join(" L")} L${[...DB].map((v, i) => [v, i]).reverse().map(([v, i]) => `${X(12 + i)} ${Y(v - 5 - i)}`).join(" L")} Z`} fill={C.acc} opacity={0.18 * d} /><path d={`M${X(11)} ${Y(45)} L${pt(DB, 12)}`} fill="none" stroke={C.acc} strokeWidth={9} strokeDasharray="20 14" opacity={d} /></>}
          {hid && <path d={`M${X(8)} ${Y(42)} L${pt(GIAU, 9)}`} fill="none" stroke={VANG} strokeWidth={9} strokeDasharray="18 13" opacity={grow(f, w(b, 3, "đoán"), 12)} />}{hid && <rect x={X(8) + 30} y={440 - 380 * man} width={X(11) - X(8)} height={380 * man} rx={16} fill="#FDE68A" opacity={0.4 + 0.6 * che} />}
          <path d={`M${pt(hid ? LS.slice(0, 9) : LS, 0)}`} {...net(lerp(f, t1 - 10, t1 + 14, 0, 1))} fill="none" stroke={C.acc} strokeWidth={9} strokeLinejoin="round" />{hid && <path d={`M${X(8)} ${Y(42)} L${pt(LS.slice(9), 9)}`} fill="none" stroke={C.acc} strokeWidth={9} strokeLinejoin="round" opacity={f >= w(b, 3, "cho") ? 1 : 0.15} />}
          <text x={X(5)} y={495} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={34} fill={C.ink3}>12 tuần đã bán</text><text x={X(13.5)} y={495} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={34} fill={C.accInk} opacity={hid ? 0 : d}>4 tuần tới</text>
        </svg></Pop>}
        {!hid && <Pop at={s(b, 2)} style={{ left: 985, top: 350 }}><Tag size={34}>khoảng tin cậy 80%</Tag></Pop>}<Pop at={w(b, 3, "lệch")} style={{ left: 728, top: 400 }}><Tag size={40} color="#B45309" bg="#FEF3C7">lệch chừng 6%</Tag></Pop>
      </div></AppWindow></Pop><Note left={260} top={840}>màn hình & số minh hoạ</Note></Phase>
      <Phase from={t4}><Mid at={t4} top={90} size={56}><Swap at={t4} base={<>Chỗ này <Acc>bạn mới biết</Acc></>} steps={[[s(b, 5), <>Đèn ở số nào, <Acc>bạn đặt</Acc></>]]} /></Mid>{([["ngày nào hết hàng", w(b, 4, "ngày")], ["hàng đi mấy ngày", w(b, 4, "hàng") + 24]] as [string, number][]).map(([n, a], i) => <Pop key={n} at={a} style={{ left: 170, top: 270 + i * 210, width: 620 }}><Card style={{ height: 180, display: "grid", placeItems: "center", font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</Card></Pop>)}<Pop at={t4 + 4} style={{ left: 860, top: 300 }}><Person size={380} look="long" shirt={C.acc} mood="happy" /></Pop><Pop at={s(b, 5)} style={{ left: 1290, top: 290 }}><DongHo p={0.44} vach={0.45} size={480} tren="45" lo="0" hi="100" /></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Mid at={0} top={110} size={60}>Chọn <Acc>một mã bán chạy</Acc></Mid><Pop at={0} style={{ left: 260, top: 280 }}><Ao size={400} /></Pop>{([["Ngày bán mấy cái?", w(b, 1, "ngày")], ["Đặt thì mấy ngày mới về?", w(b, 1, "đặt")]] as [string, number][]).map(([n, a], i) => <Pop key={n} at={a} style={{ left: 780, top: 290 + i * 200, width: 900 }}><Card style={{ height: 170, display: "flex", alignItems: "center", padding: "0 50px", boxSizing: "border-box", font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</Card></Pop>)}</Phase>
      <Phase from={t2} to={t4 - 2}><Mid at={t2} top={90} size={60}>Nhân lên, <Acc>cộng phòng hờ</Acc></Mid><Pop at={t2 + 4} style={{ left: 620, top: 190 }}><DongHo p={0.9 - 0.46 * swing(f, t2 + 10, 6, 40)} vach={0.45} size={680} lo="0" hi="100" tren={f >= s(b, 3) + 10 ? "45" : undefined} /></Pop></Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đèn báo xăng" },
  "02": { S: B02, tag: "Còn mấy cái thì đặt" },
  "03": { S: B03, tag: "Bán 0 vì hết hàng" },
  "04": { S: B04, tag: "Chỉnh đèn theo mùa" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_XANG = LV.total;
export const LongXang = LV.Video;
