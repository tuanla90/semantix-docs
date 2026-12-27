import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
  muot, swing,
} from "./longkit";
import { Icon, Person, nhac } from "./illus";
import { AoKhoac } from "./hinh";
import { Bong, Coi, Cua, Dat, Dau, Gio, Lup, Quan, Roi, Ten, Thung } from "./vat";
import { Khi, pha, ti } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng, ToTien, May0 } from "./canh";
import TJ from "../../videos/funnel-analysis/timings.json";
import BJ from "../../videos/funnel-analysis/beats.json";

/* BẢN DÀI "Funnel Analysis" (slug funnel-analysis). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 82k →44%→ 36k →33%→ 12k →75%→ 9k; vá 33→50% = 13,5k đơn.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "funnel-analysis");
const J: [string, string][] = [
  ["tám mươi hai nghìn", "82.000"], ["ba mươi sáu nghìn", "36.000"], ["bốn mươi nghìn", "40.000"], ["mười hai nghìn", "12.000"],
  ["mười ba nghìn rưỡi", "13.500"], ["chín nghìn tám", "9.800"], ["chín nghìn", "9.000"],
  ["bốn mươi bốn phần trăm", "44%"], ["bốn mươi tám phần trăm", "48%"], ["năm mươi phần trăm", "50%"], ["chín phần trăm", "9%"],
  ["bốn mươi bốn", "44"], ["sáu mươi bảy", "67"], ["bảy mươi lăm", "75"], ["ba mươi ba", "33"], ["năm mươi", "50"],
];
J.forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const dot = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const STEPS: [string, number, string][] = [["Xem sản phẩm", 82, SKY], ["Thêm vào giỏ", 36, "#6366F1"], ["Tới bước trả tiền", 12, AMBER], ["Mua xong", 9, EMERALD]];

/* ---------- đồ dùng riêng của bài ---------- */
const LUC = "#047857", CAM = "#B45309", NC = "#38BDF8", XAM = "#BDB6AF", NGAN = ["xem", "vào giỏ", "trả tiền", "mua"], CHUM = ["#0369A1", "#4338CA", CAM, LUC];
const kep = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const Dc: React.FC<{ x?: number; y?: number; r?: number; o?: number; z?: number; goc?: string; children: React.ReactNode }> = ({ x = 0, y = 0, r = 0, o = 1, z, goc, children }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px) rotate(${r}deg)`, transformOrigin: goc }}>{children}</div>;
/** vật cao mọc từ mặt đất, không nảy quá đà để khỏi chạm tiêu đề */
const Len: React.FC<{ at: number; x: number; y: number; children: React.ReactNode }> = ({ at, x, y, children }) => { const f = useCurrentFrame(), k = muot(f, at, at + 13, 0, 1); return f < at ? null : <div style={{ position: "absolute", left: x, top: y, transform: `scale(${1.1 - 0.1 * k}, ${Math.max(0.02, k)})`, transformOrigin: "50% 100%", opacity: ti(f, at - 1, 4) }}>{children}</div>; };
const Ve: React.FC<{ z?: number; o?: number; children: React.ReactNode }> = ({ z, o = 1, children }) => <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: z, opacity: o }}>{children}</svg>;
const nguoi = <><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></>;
/** người nhỏ, chân ở (x,y), cao khoảng o px */
const Nho: React.FC<{ x: number; y: number; o?: number; c: string; r?: number; op?: number }> = ({ x, y, o = 50, c, r = 0, op = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${o / 52})`} fill={c} opacity={op}>{nguoi}</g>;
/** đám đông xếp hàng trên một mặt phẳng: đáy ở day, mép trái x; mọc lần lượt từ mốc at */
const DamDong: React.FC<{ n: number; cot: number; o: number; x: number; day: number; c: string; at: number; nhip?: number }> = ({ n, cot, o, x, day, c, at, nhip = 0.7 }) => { const f = useCurrentFrame(); return <>{Array.from({ length: Math.ceil(n) }, (_, i) => { const k = muot(f, at + i * nhip, at + i * nhip + 8, 0, 1), le = i + 1 > n ? 0.5 : 1; return k <= 0 ? null : <g key={i} opacity={le} transform={`translate(${x + (i % cot) * o + o / 2} ${day - Math.floor(i / cot) * o * 0.98}) scale(${(o / 54) * k})`} fill={c}>{nguoi}</g>; })}</>; };
/** mặt nước gợn */
const song = (x0: number, x1: number, y: number, f: number, a = 6) => Array.from({ length: 25 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 24; return `${i ? "L" : "M"}${x.toFixed(1)} ${(y + Math.sin(x / 48 + f / 7) * a).toFixed(1)}`; }).join(" ");
/** tia nước phun từ lỗ (x,y) sang ngang rồi rơi xuống day; m = độ mạnh, trai = phun sang trái */
const Tia: React.FC<{ x: number; y: number; m: number; day?: number; trai?: boolean; xa?: number; o?: number }> = ({ x, y, m, day = DAT0 - 4, trai, xa = 150, o = 1 }) => { const f = useCurrentFrame(), d = (trai ? -1 : 1) * xa * (0.55 + 0.45 * m), r = 11 + 17 * m, ex = x + d; return <g opacity={o}><path d={`M${x} ${y} Q${x + d * 0.86} ${y + 8} ${ex} ${day}`} stroke={NC} strokeWidth={r * 2} fill="none" strokeLinecap="round" /><path d={`M${x} ${y - r * 0.3} Q${x + d * 0.86} ${y + 2} ${ex} ${day}`} stroke="#fff" strokeWidth={r * 0.34} fill="none" strokeDasharray="34 30" strokeDashoffset={-f * 13} strokeLinecap="round" opacity={0.7} /><ellipse cx={ex} cy={day} rx={60 + 90 * m} ry={12} fill="#7DD3FC" opacity={0.85} />{[0, 1, 2, 3].map((i) => { const p = ((f * 1.3 + i * 9) % 26) / 26; return <circle key={i} cx={ex + (i - 1.5) * (22 + 36 * p)} cy={day - Math.sin(p * Math.PI) * (26 + 26 * m)} r={6} fill="#7DD3FC" opacity={1 - p} />; })}</g>; };
/** vòi nước: ống từ mép trái tới x rồi quặt xuống y1 */
const Voi: React.FC<{ x: number; y: number; van: number; goc: number; dai?: number; chu?: string }> = ({ x, y, van, goc, dai = 60, chu }) => <g><path d={`M100 ${y} H${x - 44} a44 44 0 0 1 44 44 V${y + dai}`} stroke="#94A3B8" strokeWidth={72} fill="none" /><path d={`M100 ${y - 22} H${x - 40} a62 62 0 0 1 44 18`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.5} strokeLinecap="round" /><path d={`M100 ${y + 26} H${x - 52}`} stroke="#1C1008" strokeWidth={14} opacity={0.13} /><rect x={x - 50} y={y + dai - 8} width={100} height={30} rx={9} fill="#64748B" /><rect x={van - 52} y={y - 46} width={104} height={92} rx={16} fill="#7B8BA1" /><rect x={van - 8} y={y - 60} width={16} height={26} fill="#57504A" /><g transform={`translate(${van} ${y - 60}) scale(1 .42) rotate(${goc})`}><circle r={54} fill="none" stroke={ROSE} strokeWidth={22} /><path d="M-54 0 H54 M0 -54 V54" stroke={ROSE} strokeWidth={17} /></g>{chu && <text x={(van + x) / 2 + 6} y={y + 15} textAnchor="middle" style={{ font: `800 44px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#1E293B">{chu}</text>}</g>;
/** miếng dán vá */
const Va: React.FC<{ x: number; y: number; k: number; r?: number; w?: number }> = ({ x, y, k, r = -18, w: W = 170 }) => <g transform={`translate(${x} ${y - (1 - k) * 60}) rotate(${r})`} opacity={kep(k * 3)}><rect x={-W / 2} y={-W * 0.19} width={W} height={W * 0.38} rx={W * 0.19} fill="#F2B27A" /><rect x={-W * 0.19} y={-W * 0.19} width={W * 0.38} height={W * 0.38} fill="#FDE3C8" /><path d={`M${-W / 2 + 6} ${W * 0.06} Q0 ${W * 0.2} ${W / 2 - 6} ${W * 0.06} V${W * 0.08} a${W * 0.1} ${W * 0.1} 0 0 1 ${-W * 0.1} ${W * 0.11} H${-W * 0.4} a${W * 0.1} ${W * 0.1} 0 0 1 ${-W * 0.1} ${-W * 0.11}Z`} fill="#1C1008" opacity={0.12} />{[-0.36, -0.29, 0.29, 0.36].map((d) => [-0.07, 0.07].map((e) => <circle key={`${d}${e}`} cx={d * W} cy={e * W} r={W * 0.017} fill="#C2773D" />))}</g>;
/** phễu bốn tầng, bề ngang đúng tỷ lệ số người; at = mốc hiện từng tầng, hot = mốc khe giỏ → trả tiền đỏ lên, hoi = mốc hiện dấu hỏi ở khe */
const Pheu: React.FC<{ x: number; y: number; W: number; bh?: number; gap?: number; at: number[]; hot?: number; hoi?: number; nhan?: boolean; do9?: number }> = ({ x, y, W, bh = 100, gap = 56, at, hot, hoi, nhan = true, do9 }) => {
  const f = useCurrentFrame(), V = [82, 36, 12, 9], half = (v: number) => (v / 82) * (W / 2), nong = hot === undefined ? 0 : ti(f, hot);
  return <Ve>{V.map((v, i) => { const k = swing(f, at[i], 13, 140), h = half(v), Y = y + i * (bh + gap), nx = i < 3 ? half(V[i + 1]) : 0, kn = i < 3 ? ti(f, at[i + 1], 14) : 0, bad = i === 1 ? nong : 0, c = STEPS[i][2]; return f < at[i] ? null : <g key={i} opacity={ti(f, at[i], 5)}>
    {i < 3 && <><path d={`M${x - h} ${Y + bh - 4} H${x + h} L${x + nx} ${Y + bh + gap + 4} H${x - nx}Z`} fill={bad ? pha(f, hot!, c, C.bad) : c} opacity={(0.2 + 0.3 * bad) * kn} />
      {kn > 0.5 && Array.from({ length: 6 }, (_, j) => { const p = ((f + j * 9 + i * 5) % 54) / 54, mat = j < [3, 4, 1][i], sg = j % 2 ? 1 : -1; return mat ? <Nho key={j} x={x + sg * (nx + (h - nx) * 0.55 + p * 90)} y={Y + bh + 30 + p * p * 120} o={40} r={sg * p * 70} c={bad ? C.bad : XAM} op={Math.sin(p * Math.PI) * 0.95} /> : <Nho key={j} x={x + (j - 4) * nx * 0.42} y={Y + bh + 10 + p * (gap + 20)} o={36} c={c} op={Math.sin(p * Math.PI) * 0.8} />; })}</>}
    <g transform={`translate(${x} 0) scale(${Math.max(0.02, k)} 1)`}><rect x={-h} y={Y} width={h * 2} height={bh} rx={Math.min(20, h * 0.4)} fill={c} /><path d={`M${-h} ${Y + bh * 0.72} H${h} V${Y + bh - 16} a16 16 0 0 1 -16 16 H${-h + 16} a16 16 0 0 1 -16 -16Z`} fill="#1C1008" opacity={0.15} /><path d={`M${-h + 20} ${Y + 15} H${h - 20}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /></g>
    {i < 3 && hoi !== undefined && <g opacity={ti(f, hoi + i * 5)}><rect x={x - 72} y={Y + bh - 8} width={144} height={gap + 16} rx={26} fill="#fff" stroke={C.acc} strokeWidth={7} /><text x={x} y={Y + bh + gap / 2 + 18} textAnchor="middle" style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.02em" }} fill={C.acc}>? %</text></g>}
    {nhan && <g opacity={ti(f, at[i] + 5)}><path d={`M${x + h + 14} ${Y + bh / 2} H${x + W / 2 + 30}`} stroke="#D6D0C8" strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" /><text x={x + W / 2 + 52} y={Y + bh / 2 + 30} style={{ font: `800 88px ${DISPLAY}`, letterSpacing: "-.04em", fontVariantNumeric: "tabular-nums" }} fill={i === 3 && do9 !== undefined ? pha(f, do9, CHUM[i], C.bad) : CHUM[i]}>{dot(v * 1000 * muot(f, at[i], at[i] + 18, 0.2, 1))}</text><text x={x + W / 2 + 372} y={Y + bh / 2 + 24} style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>{NGAN[i]}</text></g>}
  </g>; })}</Ve>;
};
/** loa quảng cáo hướng sang phải */
const Loa: React.FC<{ size?: number }> = ({ size = 260 }) => <svg width={size} height={size * 0.86} viewBox="0 0 260 224" style={{ display: "block", overflow: "visible", transform: "scaleX(-1)" }}><path d="M150 140 L168 208 Q170 220 182 220 H198 Q210 220 207 206 L192 136Z" fill="#92400E" /><path d="M34 14 L190 66 V146 L34 198Z" fill={AMBER} /><path d="M34 134 L190 112 V146 L34 198Z" fill="#1C1008" opacity={0.15} /><path d="M56 36 L176 74" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.5} /><rect x={186} y={58} width={50} height={96} rx={18} fill="#B45309" /><ellipse cx={34} cy={106} rx={24} ry={96} fill="#FDE68A" /><ellipse cx={36} cy={106} rx={14} ry={72} fill="#7C2D12" opacity={0.75} /></svg>;
/** điện thoại */
const Dt: React.FC<{ w?: number; h?: number; children?: React.ReactNode }> = ({ w: W = 440, h: H = 596, children }) => <div style={{ position: "relative", width: W, height: H, borderRadius: 54, background: "#292524", boxShadow: "inset -10px 0 0 rgba(255,255,255,.1)" }}><div style={{ position: "absolute", inset: 16, borderRadius: 40, background: "#fff", overflow: "hidden" }}>{children}</div></div>;
/** ngọn lửa đáy ở (x,y) */
const Lua: React.FC<{ x: number; y: number; s?: number; lech?: number }> = ({ x, y, s: S = 1, lech = 0 }) => { const f = useCurrentFrame() + lech, r = Math.sin(f / 2.7) * 9 + Math.sin(f / 4.4) * 6; return <g transform={`translate(${x} ${y}) scale(${S})`}><path d={`M0 0 Q-78 -10 -62 -78 Q-50 -112 -24 -132 Q-22 -104 -6 -96 Q-12 -150 ${22 + r} -196 Q24 -150 48 -118 Q82 -66 52 -20 Q34 0 0 0Z`} fill="#F97316" /><path d={`M2 0 Q-40 -10 -28 -52 Q-14 -76 ${6 + r * 0.6} -108 Q14 -74 30 -52 Q44 -12 2 0Z`} fill="#FDE047" /></g>; };
/** n kiện hàng, mỗi kiện 1.000 đơn; phần thêm tô xanh, kiện lẻ cắt đúng phần lẻ */
const Kien: React.FC<{ x: number; n: number; k: number; at: number; cot?: number; size?: number }> = ({ x, n, k, at, cot = 3, size = 132 }) => { const f = useCurrentFrame(); return <>{Array.from({ length: Math.ceil(n) }, (_, i) => { const them = i >= 9, le = i + 1 > n ? n - i : 1, a = them ? k + (i - 9) * 5 : at + i * 1.6, hien = f >= a; return hien ? <Roi key={i} at={a} x={x + (i % cot) * (size + 4)} y={DAT0 - size * 0.8 * (Math.floor(i / cot) + 1) + 2} cao={them ? 90 : 60}><div style={{ clipPath: le < 1 ? `inset(${(1 - le) * 84 + 12}% -4px -4px -4px)` : undefined }}><Thung size={size} c={them ? "#34D399" : undefined} /></div></Roi> : null; })}</>; };
/** thước giữ khách: ống đứng 0..100% */
const Thuoc: React.FC<{ x: number; tu: number; v: number; c: string }> = ({ x, tu, v, c }) => { const H = 470, y = (p: number) => DAT0 - 40 - (p / 100) * H; return <Ve z={2}><rect x={x} y={y(100) - 20} width={120} height={H + 60} rx={38} fill="#EFECE8" /><rect x={x + 14} y={y(v)} width={92} height={(v / 100) * H + 26} rx={26} fill={c} /><rect x={x + 82} y={y(v) + 16} width={14} height={(v / 100) * H - 6} rx={7} fill="#1C1008" opacity={0.13} /><rect x={x} y={y(100) - 20} width={120} height={H + 60} rx={38} fill="none" stroke="#D6D0C8" strokeWidth={9} />{[0, 25, 50, 75, 100].map((p) => <path key={p} d={`M${x + 136} ${y(p)} h22`} stroke="#A8A29E" strokeWidth={6} strokeLinecap="round" />)}<path d={`M${x - 22} ${y(tu)} H${x + 142}`} stroke="#57504A" strokeWidth={8} strokeDasharray="16 12" strokeLinecap="round" /></Ve>; };

/* ---------- 00. Tăng quảng cáo mà doanh thu đứng im: bơm nước vào xô thủng ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), gap = w(b, 0, "gấp"), v = muot(f, t1 + 14, w(b, 1, "82") + 14, 40, 82);
  const nang = [0, 1, 2].reduce((a, i) => a + 40 * ti(f, gap + i * 5, 8), 0), dt = w(b, 2, "doanh"), ga = w(b, 2, "gần"), m = muot(f, t6, t6 + 40, 0.35, 1), di = muot(f, w(b, 3, "đổi"), t4 + 2, 0, 150);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Tháng rồi, <Acc>gấp đôi quảng cáo</Acc></>} steps={[[t1, <>Lượt xem <Acc c={LUC}>tăng vọt</Acc></>]]} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Roi key={i} at={i < 3 ? i * 2 : gap + (i - 3) * 5} x={i < 3 ? 130 : 130} y={DAT0 - 41 * (i < 3 ? i + 1 : i + 1)} cao={i < 3 ? 40 : 60}><ToTien w={250} /></Roi>)}
        <Dc x={122 + Math.sin(f * 1.4) * 1.6} y={DAT0 - 123 - 262 - nang * 1.03} o={ti(f, 0)}><Loa size={304} /></Dc>
        <Ve o={ti(f, 6)}>{[0, 1, 2].map((i) => { const p = ((f + i * 11) % 33) / 33; return <path key={i} d={`M${440 + p * 66} ${470 - nang - 44 - p * 30} q${30 + p * 14} ${44 + p * 30} 0 ${88 + p * 60}`} stroke={AMBER} strokeWidth={13} strokeLinecap="round" fill="none" opacity={Math.sin(p * Math.PI)} />; })}</Ve>
        {/* trang web của shop */}
        <Len at={0} x={590} y={262}><div style={{ position: "relative", width: 800, height: 574 }}><div style={{ position: "absolute", left: 40, top: 0, width: 720, height: 516, borderRadius: 30, background: "#292524" }}><div style={{ position: "absolute", inset: 18, borderRadius: 16, background: "#F5F1FB", overflow: "hidden" }}><div style={{ height: 76, background: C.acc, textAlign: "center", ...TO(48, "#fff"), lineHeight: "70px" }}>shop thời trang</div><div style={{ position: "absolute", left: 0, right: 0, bottom: 18, display: "flex", justifyContent: "space-evenly" }}>{["#E11D48", "#0EA5E9", "#F59E0B"].map((c, i) => <div key={c} style={{ width: 192, height: 214, borderRadius: 22, background: "#fff", display: "grid", placeItems: "center", transform: `translateY(${Math.sin(f / 14 + i) * 3}px)` }}><AoKhoac size={176} c={c} /></div>)}</div><div style={{ position: "absolute", left: 0, right: 0, top: 88, textAlign: "center", opacity: ti(f, t1), ...TO(124, "#0369A1"), fontVariantNumeric: "tabular-nums" }}>{dot(v * 1000)}<span style={{ fontSize: 52, color: C.ink, letterSpacing: "-.02em" }}> lượt xem</span></div><div style={{ position: "absolute", left: 50, right: 50, top: 112, opacity: 1 - ti(f, t1 - 5), display: "flex", gap: 20 }}>{[270, 170, 90].map((k) => <div key={k} style={{ width: k, height: 62, borderRadius: 31, background: "#DDD2F0" }} />)}</div></div></div><svg width={800} height={62} style={{ position: "absolute", left: 0, top: 512 }}><path d="M0 0 H800 L776 46 Q770 58 752 58 H48 Q30 58 24 46Z" fill="#CBD5E1" /><path d="M10 22 H790 L776 46 Q770 58 752 58 H48 Q30 58 24 46Z" fill="#1C1008" opacity={0.16} /><rect x={330} width={140} height={16} rx={8} fill="#94A3B8" /></svg></div></Len>
        {/* khách kéo tới */}
        <Ve z={3}>{Array.from({ length: 16 }, (_, i) => { const p = (((f * 0.0105 + i / 16) % 1) + 1) % 1, on = i % 2 ? ti(f, gap + i * 2) : ti(f, 8); return <Nho key={i} x={400 + p * 480} y={DAT0 - Math.abs(Math.sin(f / 4 + i)) * 9} o={84} c={[SKY, "#6366F1", ROSE, EMERALD][i % 4]} op={on * kep(p * 7) * kep((1 - p) * 5)} />; })}</Ve>
        <Ng at={2} x={1420} size={400} shirt={AMBER} look="short" mood="neutral" moc={[[w(b, 1, "82"), "happy"]]} />
        <Note top={862} />
      </Phase>
      {/* lượt xem gấp đôi, doanh thu y nguyên */}
      <Phase from={t2} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Vui được <Acc c={LUC}>vài hôm</Acc>…</>} steps={[[dt, <>…doanh thu <Acc c={C.bad}>gần như đứng im</Acc></>]]} />
        {([[110, 4, "trước", 0], [384, 8.2, "này", 0], [800, 6, "trước", 1], [1074, 6, "này", 1]] as const).map(([x, n, t, l], i) => { const a0 = l ? (i === 2 ? w(b, 2, "nhìn") - 4 : ga - 6) : t2 + 2 + i * 6; return <React.Fragment key={i}>
          <Pop at={l ? w(b, 2, "nhìn") - 8 : t2} kieu="moc" style={{ left: x, top: DAT0 - 62 }}><div style={{ width: 250, height: 62, borderRadius: "14px 14px 0 0", background: "#57504A", textAlign: "center", ...TO(46, "#fff"), lineHeight: "56px" }}>{t}</div></Pop>
          {Array.from({ length: Math.ceil(n) }, (_, j) => <Roi key={j} at={a0 + j * 2.4} x={x + (l ? 8 : 25)} y={DAT0 - 62 - (l ? 40 : 56) * (j + 1)} cao={l ? 26 : 60}>{l ? <ToTien w={234} /> : <svg width={200} height={54} style={{ display: "block", clipPath: j + 1 > n ? "inset(80% 0 0 0)" : undefined }}><rect width={200} height={52} rx={13} fill={SKY} opacity={i ? 1 : 0.55} /><path d="M66 26 Q100 -4 134 26 Q100 56 66 26Z" fill="#fff" /><circle cx={100} cy={26} r={11} fill="#0C4A6E" /></svg>}</Roi>)}
        </React.Fragment>; })}
        <Chu at={t2 + 4} x={234} y={438} w={320} size={64} c="#0369A1">lượt xem</Chu><Chu at={w(b, 2, "nhìn") - 4} x={1062} y={416} w={500} size={64} c={LUC}>doanh thu</Chu>
        <Ve o={ti(f, ga + 8)}><path d={`M790 ${DAT0 - 62 - 254} H1330`} stroke={C.bad} strokeWidth={9} strokeDasharray="22 16" strokeLinecap="round" /></Ve>
        <Ng at={t2} x={1410} size={410} shirt={AMBER} look="short" mood="happy" moc={[[dt, "worried"]]} />
        <Note top={862}>tháng trước so với tháng này · tình huống & số minh hoạ</Note>
      </Phase>
      {/* đòi đuổi agency, mà khoan */}
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Chắc tại <Acc c={C.bad}>quảng cáo dở</Acc></>} steps={[[t4 - 2, <>Khoan đã!</>], [w(b, 3, "đổi"), <>Đổi agency <Acc c={C.bad}>thôi</Acc></>]]} />
        <Ng at={t3} x={130} size={450} shirt={AMBER} look="short" mood="blank" moc={[[t4, "neutral"]]} />
        <Khi den={t4 - 2}><Bong at={w(b, 3, "quảng")} x={400} y={268} size={62}>Quảng cáo dở!</Bong></Khi>
        <Pop at={t3 + 2} kieu="xoay" style={{ left: 1500, top: DAT0 - 496 }}><Cua size={310} mo={muot(f, w(b, 3, "đổi") - 6, w(b, 3, "đổi") + 16, 0, 0.9)} /></Pop>
        <Dc x={di}><Ng at={t3 + 4} x={790} size={400} shirt={SLATE} look="short" tie mood="neutral" moc={[[w(b, 3, "quảng") + 6, "worried"], [t4 + 4, "neutral"]]} /><Khi tu={w(b, 3, "đổi") - 4}><div style={{ position: "absolute", left: 890, top: DAT0 - 152 }}><Thung size={196} nhan="agency" /></div></Khi></Dc>
        <Roi at={t4 - 4} x={1306} y={DAT0 - 480} cao={130} z={4}><svg width={260} height={480} style={{ display: "block", overflow: "visible" }}><rect x={119} y={180} width={22} height={300} rx={6} fill="#57504A" /><path d="M76 0 H184 L260 76 V184 L184 260 H76 L0 184 V76Z" fill="#fff" /><path d="M82 14 H178 L246 82 V178 L178 246 H82 L14 178 V82Z" fill={C.bad} /><path d="M178 14 L246 82 V178 L178 246 H140 Q226 130 178 14Z" fill="#1C1008" opacity={0.13} /><text x={130} y={152} textAnchor="middle" style={{ font: `800 66px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">khoan</text></svg></Roi>
      </Phase>
      {/* xô thủng */}
      <Phase from={t5}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Bơm nước vào <Acc c={C.bad}>xô thủng</Acc></>} steps={[[t6, <>Bơm càng mạnh, <Acc c={C.bad}>chảy ra càng nhiều</Acc></>]]} />
        <Pop at={t5} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Ve><defs><clipPath id="xoNuoc"><path d="M668 440 L712 800 Q716 828 744 828 H1096 Q1124 828 1128 800 L1172 440Z" /></clipPath></defs><path d="M668 440 L712 800 Q716 828 744 828 H1096 Q1124 828 1128 800 L1172 440Z" fill="#E2E8F0" /><g clipPath="url(#xoNuoc)"><path d={`${song(650, 1190, 590, f, 8 + 6 * m)} V850 H650Z`} fill={NC} /><path d={`${song(650, 1190, 612, f + 9, 8 + 6 * m)} V850 H650Z`} fill="#0EA5E9" opacity={0.6} />{[0, 1, 2, 3, 4].map((i) => { const p = ((f * (0.5 + 0.7 * m) + i * 20) % 100) / 100; return <Nho key={i} x={820 + p * 330} y={640 + Math.sin(p * 5 + i) * 26 + p * 90} o={70} r={Math.sin(f / 9 + i) * 16 + p * 40} c="#fff" op={kep(p * 6) * 0.95} />; })}</g><path d="M1080 440 L1050 828 H1096 Q1124 828 1128 800 L1172 440Z" fill="#1C1008" opacity={0.12} /><path d="M712 480 L742 770" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.6} /><path d="M668 440 L712 800 Q716 828 744 828 H1096 Q1124 828 1128 800 L1172 440" fill="none" stroke="#64748B" strokeWidth={16} strokeLinejoin="round" /><ellipse cx={920} cy={440} rx={254} ry={26} fill="none" stroke="#64748B" strokeWidth={16} /><ellipse cx={1138} cy={716} rx={14} ry={30} fill="#1E293B" /></Ve></Pop>
        <Ve z={2}><g opacity={ti(f, t5 + 4)}><rect x={900 - 14 - 16 * m} y={330} width={28 + 32 * m} height={262} fill={NC} /><path d="M900 336 V584" stroke="#fff" strokeWidth={9} strokeDasharray="40 34" strokeDashoffset={-f * (10 + 9 * m)} opacity={0.6} strokeLinecap="round" /><Tia x={1146} y={718} m={m} xa={270} />{[0, 1, 2].map((i) => { const p = ((f * (0.8 + 0.8 * m) + i * 16) % 48) / 48, X = 270 * (0.55 + 0.45 * m); return <Nho key={i} x={1160 + X * (p * 1.15)} y={740 + 86 * p * p} o={72} r={p * 100} c="#0C4A6E" op={kep(p * 6) * kep((1 - p) * 6)} />; })}</g><g opacity={ti(f, t5)}><Voi x={900} y={306} van={210} goc={150 * muot(f, t6, t6 + 24, 0, 1)} dai={46} chu="quảng cáo" /></g></Ve>
        <Ng at={t5 + 2} x={150} size={420} shirt={AMBER} look="short" mood="neutral" moc={[[t6 + 12, "worried"]]} />
        <Chu at={t5 + 22} x={1580} y={600} w={460} size={72} c={C.bad}>khách bỏ đi</Chu>
      </Phase>
    </>
  );
};

/* ---------- 01. Bậc thang bốn bước rồi phễu đúng tỷ lệ ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), at = [t1, w(b, 1, "thêm"), w(b, 1, "tới"), w(b, 1, "rồi")], ve = muot(f, 6, w(b, 0, "phễu") + 12, 0, 1), lo = w(b, 0, "lỗ");
  const net = (d: string, i: number, c = "#F5F5F4") => <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - kep(ve * 5 - i)} opacity={ve * 5 > i ? 1 : 0} stroke={c} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Muốn thấy lỗ, <Acc>vẽ cái phễu</Acc></>} />
        <Ng at={0} x={160} size={480} shirt={AMBER} look="short" mood="neutral" moc={[[w(b, 0, "vẽ"), "happy"]]} />
        <Len at={0} x={730} y={236}><svg width={1060} height={600} style={{ display: "block", overflow: "visible" }}><path d="M130 510 L90 600 M930 510 L970 600" stroke="#8A5527" strokeWidth={26} strokeLinecap="round" /><rect width={1060} height={536} rx={26} fill="#B7793C" /><rect x={24} y={24} width={1012} height={488} rx={14} fill="#1F4B3F" /><path d="M24 420 L520 24 H700 L200 512 H38 a14 14 0 0 1 -14 -14Z" fill="#fff" opacity={0.04} /><rect x={340} y={516} width={380} height={22} rx={8} fill="#8A5527" /><rect x={380} y={504} width={80} height={14} rx={6} fill="#F5F5F4" /><rect x={476} y={504} width={54} height={14} rx={6} fill="#FDA4AF" />
          {net("M170 74 H890 L710 190 H350Z", 0)}{net("M350 204 H710 L600 304 H460Z", 1.2)}{net("M460 318 H600 L570 404 H490Z", 2.4)}{net("M490 418 H570 V476 H490Z", 3.4)}
          <g opacity={ti(f, lo)}>{[[300, 176, -1], [764, 176, 1], [432, 300, -1], [628, 300, 1]].map(([x, y, d], i) => { const p = ((f + i * 8) % 36) / 36; return <circle key={i} cx={x + d * p * 60} cy={y + p * p * 110} r={13} fill="#FDA4AF" opacity={Math.sin(p * Math.PI)} />; })}</g></svg></Len>
      </Phase>
      {/* bậc thang: mỗi hình 3.000 khách */}
      <Phase from={t1} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Khách đi qua <Acc>bốn bước</Acc></>} steps={[[t3, <>Ít dần là <Acc c={LUC}>bình thường</Acc></>], [t2, <>Bước sau <Acc>ít người hơn</Acc></>]]} />
        {([[356, "phoneLive", 210], [266, "box", 140], [180, "money", 0], [100, "clap", 0]] as const).map(([h, ic, z], i) => <React.Fragment key={ic}>
          <Pop at={t1 + i * 2} kieu="moc" style={{ left: 104 + i * 430, top: DAT0 - h }}><div style={{ width: 426, height: h, borderRadius: "20px 20px 0 0", background: "#EAE6E1" }} /></Pop>
          <Pop at={at[i]} kieu="moc" style={{ left: 104 + i * 430, top: DAT0 - h }}><div style={{ position: "relative", width: 426, height: h, borderRadius: "20px 20px 0 0", background: STEPS[i][2], boxShadow: "inset -30px 0 0 rgba(28,16,8,.12), inset 0 12px 0 rgba(255,255,255,.35)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", ...TO(64, "#fff") }}>{z > 0 && <Icon name={ic} size={z} color={i === 1 ? "#F2C078" : undefined} />}<div>{["xem", "vào giỏ", "trả tiền", "mua xong"][i]}</div></div></Pop>
          <Ve><DamDong n={[27, 12, 4, 3][i]} cot={9} o={46} x={104 + i * 430 + 6} day={DAT0 - h - 2} c={CHUM[i]} at={at[i] + 8} /></Ve>
        </React.Fragment>)}
        <Ten at={t2} d="M420 300 Q960 330 1600 580" c={C.acc} net={13} />
        <Dau at={t3 + 6} x={1200} y={244} size={76} c={C.ok} goc={-5}>BÌNH THƯỜNG</Dau>
        <Note top={862}>số minh hoạ · mỗi hình là 3.000 khách</Note>
      </Phase>
      {/* phễu đúng tỷ lệ */}
      <Phase from={t4}>
        <Dau0 at={t4} size={84} base={<>Phễu của <Acc>shop này</Acc></>} steps={[[w(b, 6, "mà"), <>…mà là <Acc>tỷ lệ giữa hai tầng</Acc></>], [t6, <>Đừng nhìn <Acc c={C.bad}>từng tầng</Acc>…</>], [t5, <>“Có <Acc c={C.bad}>9.000</Acc> thôi à?”</>]]} />
        <Dat y={DAT0} />
        <Pheu x={650} y={228} W={1060} at={[t4, w(b, 4, "36"), w(b, 4, "12"), w(b, 4, "9")]} hoi={w(b, 6, "tỷ")} do9={t5} />
        <Ng at={t4 + 4} x={110} size={330} shirt={AMBER} look="short" mood="neutral" moc={[[t5, "worried"], [w(b, 6, "mà"), "neutral"]]} />
        <Note top={862}>số minh hoạ · bề ngang mỗi tầng vẽ đúng tỷ lệ số người</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Trong 100 người còn mấy · chảy máu ở giỏ hàng · so với chính mình ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const moc = [w(b, 0, "44"), w(b, 1, "33"), w(b, 2, "75")], di = (f - t3) * 5.4;
  const r1 = muot(f, t8 + 8, w(b, 8, "48") + 26, 0, 48), r2 = muot(f, t9 + 2, w(b, 9, "67") + 24, 0, 67), rung = Math.sin(f * 1.7) * 4 * muot(f, t10, t10 + 8, 0, 1) * muot(f, t10 + 26, t10 + 50, 1, 0.25);
  const binh = (x: number, rot: number, at: number, c: string, ma = 0) => { const y0 = 300, H = 500, y = y0 + (H * rot) / 100; return <Ve z={1} o={ti(f, at)}><g opacity={1 - ma}><rect x={x} y={y0 - 14} width={400} height={H + 50} rx={44} fill="#EAF6FC" /><path d={`${song(x + 10, x + 390, y, f, 6)} V${DAT0 - 44} a36 36 0 0 1 -36 36 H${x + 46} a36 36 0 0 1 -36 -36Z`} fill={c} /><path d={song(x + 10, x + 390, y + 4, f, 6)} stroke="#fff" strokeWidth={7} fill="none" opacity={0.6} /><path d={`M${x + 36} 340 V700`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.6} /></g><rect x={x} y={y0 - 14} width={400} height={H + 50} rx={44} fill="none" stroke={ma ? "#A8A29E" : "#8FBDD3"} strokeWidth={13} strokeDasharray={ma ? "26 22" : undefined} /></Ve>; };
  return (
    <>
      {/* 100 người mỗi cổng */}
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={80} base={<>Từ xem sang giỏ: <Acc>giữ 44%</Acc></>} steps={[[t2, <>Trả tiền sang mua: <Acc c={LUC}>giữ 75%</Acc></>], [t1, <>Giỏ sang trả tiền: <Acc c={C.bad}>chỉ giữ 33%</Acc></>]]} />
        {([[44, "xem → giỏ", "#4338CA"], [33, "giỏ → trả tiền", C.bad], [75, "trả tiền → mua", LUC]] as const).map(([n, t, c], k) => { const x = 116 + k * 614, m = moc[k]; return <React.Fragment key={t}>
          <Ve o={ti(f, k * 4)}>{Array.from({ length: 100 }, (_, i) => { const hang = (i * 37 + 11) % 100, giu = hang < n, r = f - m - (giu ? hang * 0.3 : (hang - n) * 0.25), roi = giu ? 0 : muot(r, 0, 22, 0, 1), nhay = giu && r > 0 ? Math.sin(Math.min(1, r / 12) * Math.PI) * 14 : 0; return <Nho key={i} x={x + (i % 10) * 46 + 23} y={DAT0 - 4 - Math.floor(i / 10) * 40 - nhay + roi * 10} o={42} c={giu ? pha(f, m + hang * 0.3, "#A8A29E", c) : "#A8A29E"} op={1 - 0.72 * roi} />; })}</Ve>
          <Chu at={m - 2} x={x + 230} y={208} w={460} size={108} c={c}>{n}%</Chu><Chu at={k * 5} x={x + 230} y={326} w={600} size={50} c={C.ink}>{t}</Chu>
        </React.Fragment>; })}
        <Note top={862}>số minh hoạ · mỗi nhóm 100 người</Note>
      </Phase>
      {/* người lướt qua cửa hàng */}
      <Phase from={t3} to={t5 - 2}>
        <Dau0 at={t3} size={84} base={<>Mất hơn nửa ở đây: <Acc c={LUC}>chưa đáng lo</Acc></>} steps={[[t4, <>Phần lớn <Acc>chỉ lướt xem</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 220, width: 1720, height: DAT0 - 220, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#DCEEFB,#F8FBFD)", opacity: ti(f, t3) }}><div style={{ position: "absolute", left: 480, top: -34 }}><Quan size={760} c={C.acc} /></div><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60, background: "#C7C2BC", boxShadow: "inset 0 10px 0 #E7E3DE" }} /><Dc x={90 + ((f * 0.7) % 200)} y={30}><May0 w={240} o={0.6} /></Dc><Dc x={1330 - ((f * 0.5) % 200)} y={60}><May0 w={280} o={0.6} /></Dc>
          {([[0, SKY, "bob"], [560, EMERALD, "long"], [1060, ROSE, "bun"], [1530, SLATE, "curly"]] as const).map(([x, c, l], i) => { const X = ((x + di * (1 + (i % 2) * 0.12) + 330) % 2120) - 360; return <Dc key={c} x={X} y={236 - Math.abs(Math.sin(f / 5 + i)) * 9}><Person size={350} shirt={c} look={l} mood={i % 2 ? "blank" : "neutral"} /></Dc>; })}</div>
      </Phase>
      {/* ba người có giỏ, hai người bỏ đi */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={80} base={<>Đã bỏ vào giỏ là <Acc c={LUC}>muốn mua</Acc></>} steps={[[w(b, 6, "mới"), <>…đó mới là <Acc c={C.bad}>chảy máu</Acc></>], [t6, <>Mất <Acc c={C.bad}>hai phần ba</Acc> số đó</>]]} />
        {([[ROSE, "bun"], [SKY, "bob"], [EMERALD, "long"]] as const).map(([c, l], i) => { const x = 110 + i * 480, u = i < 2 ? muot(f, t6 + 2 + (1 - i) * 10, t6 + 40 + (1 - i) * 10, 0, 1) : 0; return <React.Fragment key={c}>
          <Dc x={-u * 50} y={0} o={1 - u}><Ng at={t5 + i * 5} x={x} size={430} shirt={c} look={l} mood="happy" moc={i < 2 ? [[t6, "blank"]] : []} /></Dc>
          <Pop at={t5 + 6 + i * 5} kieu="moc" style={{ left: x + 214, top: DAT0 - 238, zIndex: 3 }}><Gio size={276} items={[{ k: (["tay", "sua", "kem"] as const)[i], at: t5 + 14 + i * 6 }, { k: (["bim", "tui", "mi"] as const)[i], at: t5 + 20 + i * 6 }]} /></Pop>
          {i < 2 && <Ve z={4} o={ti(f, t6 + 26)}>{[0, 1, 2].map((j) => { const p = ((f + j * 15 + i * 6) % 45) / 45; return <path key={j} d={`M${x + 270 + j * 66} ${DAT0 - 40 + p * 18} q18 30 0 42 q-18 -12 0 -42Z`} fill={C.bad} opacity={Math.sin(p * Math.PI) * 0.9} />; })}<ellipse cx={x + 338} cy={DAT0} rx={kep((f - t6 - 26) / 60) * 150} ry={11} fill={C.bad} /></Ve>}
        </React.Fragment>; })}
        <Pop at={t5 + 14} kieu="moc" style={{ left: 1560, top: DAT0 - 236 }}><Coi size={260} sang={f > t6} f={f} /></Pop>
        {[0, 1, 2].map((i) => <Khi key={i} den={i < 2 ? t6 : undefined}><Pop at={w(b, 5, "ý") - 8 + i * 5} kieu="xoay" style={{ left: 330 + i * 480, top: 250 + Math.sin(f / 12 + i) * 6 }}><Icon name="heart" size={170} /></Pop></Khi>)}
      </Phase>
      {/* so với chính mình ba tháng trước */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Bất thường à? <Acc>So với gì?</Acc></>} steps={[[t10, <>Có thứ gì đó <Acc c={C.bad}>vừa hỏng</Acc></>], [t9, <>Giờ rớt <Acc c={C.bad}>67%</Acc></>], [t8, <>Ba tháng trước rớt <Acc>48%</Acc></>]]} />
        <Ng at={t7} x={104} size={400} shirt={AMBER} look="short" mood="neutral" moc={[[t9 + 10, "worried"]]} />
        {binh(570, r1, t7, "#93C5FD", 1 - ti(f, t8, 12))}
        <Khi den={t8 + 6}><Chu at={w(b, 7, "có")} x={770} y={400} w={400} size={260} c="#A8A29E">?</Chu></Khi>
        <Dc x={rung}>{binh(1130, r2, t7, NC)}<Ve z={2} o={ti(f, t10 - 2)}><path d="M1290 836 L1322 752 L1282 706 L1340 632 L1306 580" stroke="#1E293B" strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M1322 752 L1378 728 M1340 632 L1392 640" stroke="#1E293B" strokeWidth={8} strokeLinecap="round" /></Ve></Dc>
        <Ve z={2}><Tia x={974} y={770} m={0.25} xa={70} o={ti(f, t8 + 6) * muot(f, t9 - 10, t9, 1, 0)} /><Tia x={1536} y={760} m={0.9} xa={90} o={ti(f, t9)} /></Ve>
        <Chu at={t8 + 16} x={770} y={330} w={380} size={110} c="#1D4ED8">48%</Chu><Chu at={t9 + 12} x={1330} y={330} w={380} size={130} c={C.bad}>67%</Chu>
        <Chu at={t8} x={770} y={742} w={400} size={56} c="#1E3A8A">trước</Chu><Chu at={t7 + 6} x={1330} y={742} w={400} size={56} c="#0C4A6E">bây giờ</Chu>
        <Pop at={t7 + 10} kieu="moc" style={{ left: 1622, top: 440 }}><div style={{ position: "relative", width: 200, height: 396 }}><div style={{ position: "absolute", left: 88, top: 170, width: 24, height: 226, background: "#78716C", boxShadow: "inset -9px 0 0 rgba(28,16,8,.18)" }} /><Coi size={200} sang={f > t10} f={f} /></div></Pop>
        <Note top={862}>số minh hoạ · phần cạn đi là khách rớt từ giỏ sang trả tiền, vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Vá nhầm chỗ · vá đúng chỗ · mái dột mà đi sơn tường ---------- */
/** một cách vá: thước giữ khách bên trái, đồ nghề ở giữa, kiện đơn bên phải */
const Cach: React.FC<{ a: number; tu: number; den: number; ten: string; tv: number; kq: number; tk: number; tot?: boolean; children: React.ReactNode }> = ({ a, tu, den, ten, tv, kq, tk, tot, children }) => { const f = useCurrentFrame(), v = muot(f, tv, tv + 30, tu, den), n = muot(f, tk, tk + 24, 9, kq); return <>
  <Pop at={a} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Thuoc x={150} tu={tu} v={v} c={tot ? EMERALD : AMBER} /></Pop>
  <Chu at={a + 4} x={440} y={DAT0 - 40 - v * 4.7 - 66} w={260} size={108} c={tot ? LUC : CAM}><span style={{ fontVariantNumeric: "tabular-nums" }}>{Math.round(v)}%</span></Chu><Chu at={a + 8} x={474} y={742} w={340} size={48} c={C.ink}>{ten}</Chu>
  {children}
  <Kien x={1330} n={kq} at={a + 2} k={tk} cot={4} size={118} /><Chu at={a + 6} x={1570} y={tot ? 268 : 340} w={560} size={104} c={tot ? LUC : C.ink}><span style={{ fontVariantNumeric: "tabular-nums" }}>{dot(n * 1000)}</span><span style={{ fontSize: 56, color: C.ink }}> đơn</span></Chu>
</>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), nham = w(b, 0, "vá"), va = muot(f, t5 - 4, t5 + 12, 0, 1), son = muot(f, t8 + 8, t8 + 74, 0, 1), rx = 930 + 250 * son, ry = 590 + Math.sin(f / 5.5) * 120;
  return (
    <>
      {/* ống chảy một nơi, băng dán một nẻo */}
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Đốt tiền oan: <Acc c={C.bad}>vá nhầm chỗ</Acc></>} />
        <Ng at={0} x={110} size={420} shirt={AMBER} look="short" mood="happy" moc={[[nham + 20, "blank"]]} />
        <Pop at={0} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Ve><path d="M700 480 V832 M1380 480 V832" stroke="#7B8BA1" strokeWidth={30} /><path d="M650 832 H750 M1330 832 H1430" stroke="#57504A" strokeWidth={18} strokeLinecap="round" /><path d="M560 420 H1820" stroke="#94A3B8" strokeWidth={170} /><path d="M560 362 H1820" stroke="#fff" strokeWidth={17} opacity={0.5} /><path d="M560 484 H1820" stroke="#1C1008" strokeWidth={42} opacity={0.13} />{[560, 1000, 1440].map((x) => <rect key={x} x={x} y={318} width={48} height={204} rx={11} fill="#64748B" />)}<ellipse cx={1642} cy={494} rx={46} ry={20} fill="#1E293B" /></Ve></Pop>
        <Ve z={2}><g opacity={ti(f, 3)}><Tia x={1640} y={496} m={1} xa={80} /></g><Va x={740} y={400} k={ti(f, nham - 14, 12)} w={210} /><Va x={890} y={430} k={ti(f, nham, 12)} r={14} w={210} /><Va x={792} y={452} k={ti(f, nham + 14, 12)} r={-4} w={210} /></Ve>
        {/* tiền cháy */}
        {[0, 1, 2, 3, 4].map((i) => <Roi key={i} at={2 + i * 2} x={960} y={DAT0 - 46 * (i + 1)} cao={60} z={2}><ToTien w={280} /></Roi>)}
        <Ve z={3} o={ti(f, w(b, 0, "đốt"))}><Lua x={1030} y={612} s={0.72} lech={7} /><Lua x={1172} y={612} s={0.66} lech={20} /><Lua x={1100} y={618} s={0.94} /></Ve>
      </Phase>
      {/* cách một: đánh bóng gian hàng */}
      <Phase from={t1} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Cách một: <Acc>dồn vào bước đầu</Acc></>} steps={[[t3, <>Đơn chỉ nhích lên <Acc>9.800</Acc></>], [t2, <>Đổi ảnh, <Acc>viết lại mô tả</Acc></>]]} />
        <Cach a={t1} tu={44} den={48} ten="xem → giỏ" tv={w(b, 2, "kéo") + 6} kq={9.8} tk={t3 + 4}>
          <Len at={t1 + 4} x={660} y={262}><svg width={560} height={574} style={{ display: "block", overflow: "visible" }}><path d="M150 380 L90 572 M410 380 L470 572" stroke="#8A5527" strokeWidth={24} strokeLinecap="round" /><rect x={30} y={0} width={500} height={486} rx={26} fill="#B7793C" /><rect x={54} y={24} width={452} height={438} rx={14} fill="#fff" /><path d="M530 460 a26 26 0 0 1 -26 26 H56 a26 26 0 0 1 -26 -26Z" fill="#1C1008" opacity={0.15} /></svg>
            <div style={{ position: "absolute", left: 74, top: 44, width: 412, height: 272, borderRadius: 12, background: f >= t2 + 6 ? "#E6F6EF" : "#EFECE8", display: "grid", placeItems: "center", overflow: "hidden" }}><div style={{ gridArea: "1/1", opacity: 1 - ti(f, t2 + 2), filter: "saturate(.25)" }}><AoKhoac size={210} c="#94A3B8" /></div><div style={{ gridArea: "1/1", opacity: ti(f, t2 + 2), transform: `scale(${0.9 + 0.1 * ti(f, t2 + 2, 14)})` }}><AoKhoac size={256} c="#E11D48" /></div></div>
            <svg width={412} height={120} style={{ position: "absolute", left: 74, top: 334 }}>{[380, 330, 250].map((k, i) => <g key={i}><rect y={i * 38} width={k} height={20} rx={10} fill="#E7E3DE" /><rect y={i * 38} width={k * muot(f, w(b, 2, "viết") + i * 8, w(b, 2, "viết") + 12 + i * 8, 0, 1)} height={20} rx={10} fill={C.acc} /></g>)}</svg></Len>
        </Cach>
        <Note top={862}>số minh hoạ · mỗi kiện 1.000 đơn · giả sử hai bước còn lại giữ nguyên</Note>
      </Phase>
      {/* cách hai: vá đúng khe đang rò */}
      <Phase from={t4} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Cách hai: <Acc c={LUC}>vá đúng bước đang rò</Acc></>} steps={[[t6, <>Đơn lên hẳn <Acc c={LUC}>13.500</Acc></>]]} />
        <Cach a={t4} tu={33} den={50} ten="giỏ → trả tiền" tv={t5 + 4} kq={13.5} tk={t6 + 2} tot>
          <Pop at={t4 + 4} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Ve><path d="M940 232 V836" stroke="#94A3B8" strokeWidth={250} /><path d="M850 232 V836" stroke="#fff" strokeWidth={20} opacity={0.5} /><path d="M1034 232 V836" stroke="#1C1008" strokeWidth={62} opacity={0.12} /><rect x={790} y={230} width={300} height={54} rx={12} fill="#64748B" /><rect x={790} y={770} width={300} height={66} rx={12} fill="#64748B" /><ellipse cx={950} cy={520} rx={36} ry={52} fill="#1E293B" /></Ve></Pop>
          <Ve z={2}><g opacity={ti(f, t4 + 10) * (1 - ti(f, t5 + 2))}><Tia x={962} y={524} m={1} xa={210} /></g><Va x={946} y={520} k={va} w={290} r={-16} /><ellipse cx={1172} cy={DAT0 - 2} rx={110 * (1 - 0.5 * ti(f, t5 + 20, 40))} ry={10} fill="#7DD3FC" opacity={ti(f, t4 + 12)} /></Ve>
        </Cach>
        <Note top={862}>số minh hoạ · mỗi kiện 1.000 đơn · giả sử hai bước còn lại giữ nguyên</Note>
      </Phase>
      {/* cùng một công sức */}
      <Phase from={t7} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Cùng <Acc>một công sức</Acc></>} />
        {([[100, SKY, "long", 0.8, "+9%", CAM, w(b, 7, "bên")], [1000, EMERALD, "glasses", 4.5, "+50%", LUC, w(b, 7, "50") - 24]] as const).map(([x, c, l, n, t, mau, a], i) => <React.Fragment key={t}>
          <Ng at={t7 + i * 3} x={x} size={420} shirt={c} look={l} mood="neutral" moc={[[a + 6, i ? "happy" : "blank"]]} raise={i ? nhac(f, a + 8) : 0} />
          <Ve z={5} o={ti(f, t7 + 8)}>{[0, 1].map((j) => { const p = ((f + j * 20) % 40) / 40; return <path key={j} d={`M${x + (j ? 312 : 100)} ${540 + p * 60} q15 24 0 34 q-15 -10 0 -34Z`} fill={NC} opacity={Math.sin(p * Math.PI)} />; })}</Ve>
          {Array.from({ length: Math.ceil(n) }, (_, j) => <Roi key={j} at={a + j * 3} x={x + 450 + (j % 2) * 186 + (j === 4 ? 93 : 0)} y={DAT0 - 145 * (Math.floor(j / 2) + 1)} cao={90}><div style={{ clipPath: j + 1 > n ? `inset(${(j + 1 - n) * 82 + 12}% -4px -4px -4px)` : undefined }}><Thung size={180} c={i ? "#34D399" : "#F2C078"} /></div></Roi>)}
          <Chu at={a + 4} x={x + 632} y={i ? 262 : 520} w={440} size={150} c={mau}>{t}</Chu>
        </React.Fragment>)}
        <Ve o={ti(f, t7 + 4)}><path d="M960 300 V820" stroke="#D6D0C8" strokeWidth={7} strokeDasharray="6 22" strokeLinecap="round" /></Ve>
        <Note top={862}>số minh hoạ · số đơn tăng thêm, mỗi kiện 1.000 đơn</Note>
      </Phase>
      {/* mái dột mà đi sơn tường */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Mái dột, <Acc c={C.bad}>đừng đi sơn tường</Acc></>} />
        <Len at={t8} x={680} y={228}><svg width={840} height={608} viewBox="0 0 840 608" style={{ display: "block", overflow: "visible" }}><defs><clipPath id="tuongNha"><rect x={90} y={226} width={660} height={382} /></clipPath></defs>
          <path d="M40 240 L420 14 L800 240Z" fill="#D9694A" /><g stroke="#A8452B" strokeWidth={6} opacity={0.55} fill="none">{[0, 1, 2, 3].map((r) => <path key={r} d={`M${336 - r * 80} ${72 + r * 46} ` + Array.from({ length: 5 + r * 3 }, () => { const l = (168 + r * 160) / (5 + r * 3); return `q${l / 2} 18 ${l} 0`; }).join(" ")} />)}</g><path d="M420 14 L800 240 H640Z" fill="#1C1008" opacity={0.13} />
          <rect x={90} y={226} width={660} height={382} fill="#FEF3C7" /><g clipPath="url(#tuongNha)"><rect x={90} y={226} width={Math.max(0, rx - 680 - 90)} height={382} fill="#86EFAC" /><rect x={rx - 680 - 66} y={226} width={60} height={382} fill="#86EFAC" opacity={0.5} /></g><path d="M90 226 H750 V262 H90Z" fill="#1C1008" opacity={0.13} /><rect x={90} y={586} width={660} height={22} fill="#1C1008" opacity={0.13} />
          <path d="M18 250 L420 12 L822 250" fill="none" stroke="#8C3A22" strokeWidth={25} strokeLinecap="round" strokeLinejoin="round" /><path d="M556 112 l44 -10 32 36 -28 42 -50 -14 Z" fill="#1C1917" />
          <rect x={510} y={352} width={170} height={256} rx={10} fill="#6B4123" /><rect x={522} y={364} width={146} height={244} rx={7} fill="#A8703C" /><rect x={542} y={384} width={106} height={82} rx={7} fill="#1C1008" opacity={0.17} /><rect x={542} y={492} width={106} height={82} rx={7} fill="#1C1008" opacity={0.17} /><circle cx={650} cy={480} r={9} fill="#FBBF24" />
          {Array.from({ length: 9 }, (_, i) => { const t = ((f + i * 6) % 54) / 54; return <path key={i} d={`M${570 + (i % 3) * 22} ${180 + t * t * 400} q-15 27 0 37 q15 -10 0 -37`} fill={NC} opacity={kep((1 - t) * 6)} />; })}<ellipse cx={592} cy={606} rx={80 + 90 * muot(f, t8, t8 + 70, 0, 1)} ry={14} fill="#7DD3FC" /></svg></Len>
        <Ng at={t8} x={300} size={420} shirt={SKY} look="long" mood="happy" raise={1} />
        <Ve z={5} o={ti(f, t8 + 5)}><path d={`M697 662 L${rx - 8} ${ry}`} stroke="#C98B4E" strokeWidth={15} strokeLinecap="round" /><rect x={rx - 16} y={ry - 66} width={48} height={132} rx={16} fill="#16A34A" /><rect x={rx + 14} y={ry - 58} width={9} height={116} rx={4} fill="#fff" opacity={0.4} /></Ve>
        <Pop at={t8 + 3} kieu="moc" style={{ left: 130, top: DAT0 - 150 }}><svg width={160} height={150} style={{ display: "block", overflow: "visible" }}><path d="M18 34 Q80 -40 142 34" fill="none" stroke="#78716C" strokeWidth={8} /><path d="M10 30 H150 L138 140 Q137 150 127 150 H33 Q23 150 22 140Z" fill="#94A3B8" /><path d="M118 30 H150 L138 140 Q137 150 127 150 H104Z" fill="#1C1008" opacity={0.15} /><ellipse cx={80} cy={30} rx={70} ry={14} fill="#22C55E" /></svg></Pop>
        <Ng at={t8 + 3} x={1490} size={330} shirt={AMBER} look="short" mood="worried" />
      </Phase>
    </>
  );
};

/* ---------- 04. Phóng to tầng rò: dòng khách hẹp dần qua từng bước con ---------- */
const SUB: [string, number, string][] = [["vào giỏ", 36, "giữa"], ["mở trang", 33, "mở"], ["địa chỉ", 18, "nhập"], ["vận chuyển", 14.5, "chọn"], ["trả tiền", 12, "rồi"]];
/** màn hình trong điện thoại: hàng nhập địa chỉ */
const OGo: React.FC<{ y: number; ten: string; chu: string; con?: boolean }> = ({ y, ten, chu, con }) => <div style={{ position: "absolute", left: 24, right: 24, top: y }}><div style={{ ...TO(44, C.ink2) }}>{ten}</div><div style={{ height: 76, marginTop: 6, borderRadius: 18, background: "#F5F5F4", border: `5px solid ${con ? C.acc : "#D6D3D1"}`, boxSizing: "border-box", padding: "4px 18px", ...TO(46), whiteSpace: "nowrap" }}>{chu}{con && <span style={{ color: C.acc }}>|</span>}</div></div>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), soi = muot(f, 6, w(b, 0, "phóng") + 12, 0, 1), at = SUB.map((x) => w(b, 1, x[2])), M = 9.6, Y = 340, X = [100, 420, 770, 1130, 1480, 1820], phi = w(b, 6, "phí"), dk = w(b, 6, "bắt");
  const go = (t: string, a: number, n = 3) => t.slice(0, Math.max(0, Math.floor((f - a) / n)));
  const chon = w(b, 5, "chọn"), nap = muot(f, phi, phi + 10, 0, 1), bat = swing(f, phi + 2, 9, 150);
  return (
    <>
      {/* kính lúp soi vào khe giỏ → trả tiền */}
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Phóng to <Acc c={C.bad}>đúng tầng đang rò</Acc></>} />
        <Pheu x={620} y={232} W={1000} at={[0, 1, 2, 3]} hot={4} nhan={false} />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, 3), transform: `translate(${760 - 350 * soi}px, ${380 - 158 * soi}px) scale(${0.8 + 0.2 * soi})`, transformOrigin: "41% 41%" }}><svg width={520} height={520} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 0, "phóng") + 5, 9) }}><defs><clipPath id="matKinh"><circle cx={213} cy={213} r={166} /></clipPath></defs><g clipPath="url(#matKinh)"><rect width={430} height={430} fill="#FEE2E2" /><rect x={20} y={40} width={390} height={74} fill="#6366F1" /><path d="M20 114 H406 L276 310 H150Z" fill={C.bad} opacity={0.22} /><rect x={150} y={308} width={126} height={90} rx={14} fill={AMBER} />{[0, 1, 2, 3, 4, 5].map((i) => { const p = ((f * 1.2 + i * 10) % 60) / 60, giu = i % 3 === 0, sg = i % 2 ? 1 : -1; return <Nho key={i} x={213 + (giu ? 0 : sg * (70 + 60 * p + i * 6))} y={150 + p * (giu ? 160 : 230)} o={74} r={giu ? 0 : sg * p * 60} c={giu ? CAM : C.bad} op={Math.sin(p * Math.PI)} />; })}</g></svg><div style={{ position: "relative" }}><Lup size={520} /></div></div>
        <Ng at={1} x={1290} size={480} shirt={AMBER} look="short" mood="neutral" moc={[[w(b, 0, "phóng"), "happy"]]} />
      </Phase>
      {/* dòng khách, bề dày đúng tỷ lệ */}
      <Phase from={t1} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Giữa giỏ và trả tiền: <Acc>mấy bước con</Acc></>} steps={[[t2, <>Rơi nhiều nhất: <Acc c={C.bad}>ô nhập địa chỉ</Acc></>]]} />
        <Ve o={ti(f, t1)}><path d={`M124 ${Y} H1820 V${Y + 12 * M} H1570 C1520 ${Y + 12 * M} 1510 ${Y + 14.5 * M} 1479 ${Y + 14.5 * M} H1220 C1170 ${Y + 14.5 * M} 1160 ${Y + 18 * M} 1129 ${Y + 18 * M} H860 C810 ${Y + 18 * M} 800 ${Y + 33 * M} 769 ${Y + 33 * M} H510 C460 ${Y + 33 * M} 450 ${Y + 36 * M} 419 ${Y + 36 * M} H124 a24 24 0 0 1 -24 -24 V${Y + 24} a24 24 0 0 1 24 -24Z`} fill="#E3F2FA" /></Ve>
        <Ve>{SUB.map(([ten, v, k], i) => { const h = v * M, tr = i ? SUB[i - 1][1] * M : h, roi = tr - h, mo = muot(f, at[i], at[i] + 14, 0, 1), nong = i === 2 ? ti(f, t2) : 0, x = X[i], x1 = X[i + 1], xr = x + 34, c = nong ? pha(f, t2, NC, C.bad) : NC; return mo <= 0 ? null : <g key={ten}>
          <clipPath id={`doan${i}`}><rect x={x - 60} y={0} width={(x1 - x + 60) * mo} height={850} /></clipPath>
          <g clipPath={`url(#doan${i})`}><path d={i ? `M${x - 1} ${Y} H${x1} V${Y + h} H${x + 90} C${x + 40} ${Y + h} ${x + 30} ${Y + tr} ${x - 1} ${Y + tr}Z` : `M${x + 24} ${Y} H${x1} V${Y + h} H${x + 24} a24 24 0 0 1 -24 -24 V${Y + 24} a24 24 0 0 1 24 -24Z`} fill={NC} /><rect x={i ? x : x + 20} y={Y + 12} width={x1 - x} height={9} fill="#fff" opacity={0.4} /></g>
          {i > 0 && <g opacity={ti(f, at[i] + 8)}><rect x={xr - 26} y={Y + tr - 14} width={Math.max(roi, 12)} height={DAT0 - Y - tr + 10} fill={c} opacity={0.92} rx={Math.min(8, roi / 3)} /><path d={`M${xr - 26 + Math.max(roi, 12) / 2} ${Y + tr} V${DAT0 - 20}`} stroke="#fff" strokeWidth={Math.min(9, roi / 4)} strokeDasharray="30 34" strokeDashoffset={-f * 11} opacity={0.6} /><ellipse cx={xr - 26 + roi / 2} cy={DAT0 - 3} rx={roi * 0.7 + 34} ry={11} fill={c} opacity={0.5} />{Array.from({ length: [0, 1, 4, 1, 1][i] }, (_, j) => { const p = ((f * 1.1 + j * 14 + i * 9) % 56) / 56; return <Nho key={j} x={xr - 26 + roi * (0.5 + (j % 2 ? 0.24 : -0.24) * (i === 2 ? 1 : 0))} y={Y + tr + 40 + p * p * (DAT0 - Y - tr - 46)} o={i === 2 ? 60 : 38} r={(j % 2 ? 1 : -1) * p * 80} c={i === 2 && nong > 0.5 ? "#7F1D1D" : "#0C4A6E"} op={Math.sin(p * Math.PI)} />; })}</g>}
          {Array.from({ length: 3 }, (_, j) => { const p = ((f * 1.6 + j * 34 + i * 21) % 102) / 102; return <Nho key={j} x={x + 30 + p * (x1 - x - 50)} y={Y + h - 14 - ((j * 37) % 100) * 0.006 * h} o={42} c="#fff" op={mo >= 1 ? Math.sin(p * Math.PI) * 0.75 : 0} />; })}
          <g opacity={ti(f, at[i] + 5)}><text x={(x + x1) / 2 + (i ? 24 : 0)} y={Y - 26} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={nong ? pha(f, t2, C.ink, C.bad) : C.ink}>{ten}</text><text x={(x + x1) / 2 + (i ? 30 : 0)} y={Y + h / 2 + 24} textAnchor="middle" style={{ font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#0C4A6E">{dot(v * 1000)}</text></g>
        </g>; })}</Ve>
        <Dau at={t2 + 12} x={980} y={640} size={84} goc={-4}>MẤT 15.000</Dau>
        <Note top={862}>số minh hoạ · bề dày dòng khách vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* gõ tay từng chữ */}
      <Phase from={t3} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Bắt <Acc c={C.bad}>gõ tay từng chữ</Acc></>} />
        <Len at={t3} x={700} y={268}><Dt w={520} h={568}><OGo y={30} ten="tỉnh" chu={go("Hà Nnôi", w(b, 3, "tỉnh") - 14)} con={f < w(b, 3, "xã")} /><OGo y={162} ten="xã" chu={go("Thahn X", w(b, 3, "xã"), 2)} con={f >= w(b, 3, "xã") && f < w(b, 3, "số")} /><OGo y={294} ten="số nhà" chu={go("12 ngõ", w(b, 3, "số"))} con={f >= w(b, 3, "số")} /><svg width={488} height={104} style={{ position: "absolute", left: 0, bottom: 0 }}><rect width={488} height={104} fill="#D6D3D1" />{Array.from({ length: 20 }, (_, i) => { const nh = f % 6 < 3 && (Math.floor(f / 6) * 7) % 20 === i; return <rect key={i} x={10 + (i % 10) * 47} y={12 + Math.floor(i / 10) * 44} width={41} height={36} rx={8} fill={nh ? "#A78BFA" : "#fff"} />; })}</svg></Dt></Len>
        <Ng at={t3 + 2} x={150} size={470} shirt={ROSE} look="bun" mood="neutral" moc={[[w(b, 3, "tỉnh"), "worried"]]} />
        <Ve z={5} o={ti(f, w(b, 3, "xã"))}>{[0, 1].map((j) => { const p = ((f + j * 20) % 40) / 40; return <path key={j} d={`M${j ? 500 : 262} ${510 + p * 70} q17 28 0 38 q-17 -10 0 -38Z`} fill={NC} opacity={Math.sin(p * Math.PI)} />; })}</Ve>
        <Pop at={t3 + 6} kieu="moc" style={{ left: 1330, top: 340 }}><svg width={440} height={496} style={{ display: "block", overflow: "visible" }}><path d="M110 400 L70 494 M330 400 L370 494" stroke="#57504A" strokeWidth={28} strokeLinecap="round" /><circle cx={118} cy={52} r={52} fill="#D97706" /><circle cx={322} cy={52} r={52} fill="#D97706" /><circle cx={220} cy={236} r={204} fill={AMBER} /><circle cx={220} cy={236} r={166} fill="#fff" /><path d="M360 90 A204 204 0 0 1 250 438 A230 230 0 0 0 360 90Z" fill="#1C1008" opacity={0.13} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M220 88 V112" transform={`rotate(${i * 30} 220 236)`} stroke="#A8A29E" strokeWidth={11} strokeLinecap="round" />)}<path d="M220 236 V146" transform={`rotate(${(f - t3) * 1.2} 220 236)`} stroke="#292524" strokeWidth={18} strokeLinecap="round" /><path d="M220 236 V112" transform={`rotate(${(f - t3) * 9} 220 236)`} stroke={C.bad} strokeWidth={11} strokeLinecap="round" /><circle cx={220} cy={236} r={17} fill="#292524" /></svg></Pop>
      </Phase>
      {/* bỏ câu than, nhận việc cụ thể */}
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Hết than <Acc c={C.bad}>“khách không mua”</Acc></>} />
        <Ng at={t4} x={330} size={490} shirt={AMBER} look="short" mood="worried" moc={[[w(b, 4, "khách") + 14, "happy"]]} />
        <Pop at={t4 + 1} kieu="moc" style={{ left: 1130, top: DAT0 - 432 }}><svg width={400} height={432} style={{ display: "block", overflow: "visible" }}><path d="M20 60 H380 L346 402 Q342 430 314 430 H86 Q58 430 54 402Z" fill="#94A3B8" /><path d="M300 60 H380 L346 402 Q342 430 314 430 H252Z" fill="#1C1008" opacity={0.15} /><path d="M96 120 L116 376 M160 120 L168 376 M232 120 L228 376" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.35} /><ellipse cx={200} cy={60} rx={182} ry={30} fill="#57504A" /><path d="M18 60 a182 30 0 0 0 364 0" fill="none" stroke="#64748B" strokeWidth={18} /></svg></Pop>
        {(() => { const a = w(b, 4, "khách"), p = muot(f, a, a + 26, 0, 1), k = kep((p - 0.72) / 0.28); return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t4 + 3) * (1 - k), transform: `translate(${830 + 290 * p}px, ${380 - Math.sin(p * Math.PI) * 170 + 60 * p}px) rotate(${-5 + 26 * p}deg) scale(${1 - 0.62 * p})`, transformOrigin: "50% 50%" }}><svg width={420} height={250} style={{ display: "block", overflow: "visible" }}><path d="M0 14 Q105 -8 210 8 T420 4 L412 240 Q310 256 205 240 T6 248Z" fill="#FDE68A" /><path d="M412 240 Q310 256 205 240 T6 248 L4 214 Q110 222 210 210 T414 208Z" fill="#1C1008" opacity={0.12} /><text x={210} y={112} textAnchor="middle" style={{ font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>khách</text><text x={210} y={190} textAnchor="middle" style={{ font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>không mua</text></svg></div>; })()}
      </Phase>
      {/* chọn sẵn địa chỉ */}
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Việc cụ thể: <Acc c={LUC}>chọn sẵn địa chỉ</Acc></>} />
        <Ng at={t5 + 2} x={170} size={470} shirt={ROSE} look="bun" mood="neutral" moc={[[chon + 14, "happy"]]} />
        <Len at={t5} x={720} y={268}><Dt w={520} h={568}><div style={{ position: "absolute", left: 24, top: 28, ...TO(56) }}>giao tới</div>{["Hà Nội", "Hải Phòng", "Huế"].map((t, i) => { const k = i ? 0 : ti(f, chon + 8); return <div key={t} style={{ position: "absolute", left: 24, right: 24, top: 112 + i * 104, height: 92, borderRadius: 24, boxSizing: "border-box", border: `6px solid ${k > 0.5 ? EMERALD : "#E7E3DE"}`, background: k > 0.5 ? "#E6F6EF" : "#fff", display: "flex", alignItems: "center", gap: 18, padding: "0 20px", transform: `scale(${1 - 0.04 * Math.sin(kep((f - chon - 4) / 10) * Math.PI) * (i ? 0 : 1)})` }}><svg width={44} height={56} viewBox="0 0 44 56"><path d="M22 54 Q2 32 2 21 a20 20 0 0 1 40 0 Q42 32 22 54Z" fill={["#E11D48", "#0EA5E9", "#F59E0B"][i]} /><circle cx={22} cy={21} r={8} fill="#fff" /></svg><span style={{ ...TO(52), paddingBottom: 6 }}>{t}</span></div>; })}<div style={{ position: "absolute", left: 24, right: 24, bottom: 18, height: 84, borderRadius: 26, background: pha(f, chon + 20, "#D6D3D1", EMERALD), textAlign: "center", ...TO(54, "#fff"), lineHeight: "76px" }}>xong</div></Dt></Len>
        <Ve z={5} o={ti(f, chon - 6)}><g transform={`translate(${1130 + 60 * (1 - muot(f, chon - 6, chon + 6, 0, 1))} ${430 + 90 * (1 - muot(f, chon - 6, chon + 6, 0, 1))})`}><path d="M0 0 L0 92 L24 72 L42 112 L64 102 L46 64 L78 62Z" fill="#292524" stroke="#fff" strokeWidth={7} strokeLinejoin="round" /></g></Ve>
        <Pop at={chon + 14} kieu="xoay" style={{ left: 1380, top: 400 }}><svg width={340} height={340} viewBox="0 0 340 340"><circle cx={170} cy={170} r={166} fill={EMERALD} /><path d="M286 52 A166 166 0 0 1 120 328 A190 190 0 0 0 286 52Z" fill="#1C1008" opacity={0.15} /><path d="M92 176 L148 232 L252 116" fill="none" stroke="#fff" strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
      </Phase>
      {/* phí ship bật ra phút chót · cổng bắt đăng ký */}
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Hai chỗ rò <Acc>hay gặp nữa</Acc></>} />
        <Ng at={t6} x={100} size={380} shirt={SKY} look="bob" mood="happy" moc={[[phi + 4, "worried"]]} />
        <Pop at={t6 + 2} kieu="moc" style={{ left: 480, top: DAT0 - 230 }}><Thung size={288} mo={nap} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: DAT0 - 192, overflow: "hidden", zIndex: 1 }}><Ve o={ti(f, phi, 3)}><path d={Array.from({ length: 9 }, (_, i) => `${i ? "L" : "M"}${624 + (i % 2 ? 34 : -34)} ${650 - (i * 170 * bat) / 8}`).join(" ")} stroke="#78716C" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" /><g transform={`translate(624 ${650 - 170 * bat - 80}) rotate(${Math.sin((f - phi) / 5) * 5 * Math.exp(-(f - phi) / 40)})`}><rect x={-176} y={-82} width={352} height={150} rx={30} fill={C.bad} /><path d="M-176 34 H176 V38 a30 30 0 0 1 -30 30 H-146 a30 30 0 0 1 -30 -30Z" fill="#1C1008" opacity={0.17} /><text y={18} textAnchor="middle" style={{ font: `800 86px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">phí ship</text></g></Ve></div>
        <Ng at={t6 + 6} x={890} size={360} shirt={EMERALD} look="long" mood="happy" moc={[[dk + 8, "worried"]]} />
        <Pop at={t6 + 12} kieu="moc" style={{ left: 1066, top: DAT0 - 200, zIndex: 3 }}><Gio size={230} items={[{ k: "tay", at: t6 + 16 }, { k: "sua", at: t6 + 19 }]} /></Pop>
        <Pop at={t6 + 8} kieu="moc" style={{ left: 1350, top: DAT0 - 560 }}><svg width={470} height={560} style={{ display: "block", overflow: "visible" }}><rect x={0} y={80} width={54} height={480} rx={10} fill="#8A5527" /><rect x={416} y={80} width={54} height={480} rx={10} fill="#8A5527" /><path d="M36 80 H54 V560 H36Z M452 80 H470 V560 H452Z" fill="#1C1008" opacity={0.18} />{(() => { const h = 1 - muot(f, dk - 4, dk + 14, 0, 1); return <g><g transform={`translate(54 0) scale(${1 - 0.86 * h} 1) translate(-54 0)`}><path d="M62 150 H232 V540 H62Z" fill="#B7793C" /><path d="M62 230 H232 M62 460 H232 M118 150 V540 M176 150 V540" stroke="#7C4A1E" strokeWidth={9} /></g><g transform={`translate(416 0) scale(${1 - 0.86 * h} 1) translate(-416 0)`}><path d="M238 150 H408 V540 H238Z" fill="#B7793C" /><path d="M238 230 H408 M238 460 H408 M294 150 V540 M352 150 V540" stroke="#7C4A1E" strokeWidth={9} /></g></g>; })()}<rect x={-26} y={0} width={522} height={124} rx={26} fill={C.acc} /><path d="M-26 92 H496 V98 a26 26 0 0 1 -26 26 H0 a26 26 0 0 1 -26 -26Z" fill="#1C1008" opacity={0.16} /></svg><Chu at={t6 + 14} x={235} y={16} w={520} size={66} c="#fff">bắt đăng ký</Chu><Pop at={dk + 12} kieu="xoay" style={{ left: 145, top: 254 }}><Icon name="lock" size={180} /></Pop></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const col = (t: string, vs: number[], x: number, at: number, bad: boolean) => (
    <Pop at={at} style={{ left: x, top: 0, width: 520 }}>
      <div style={{ font: `700 30px ${FONT}`, marginBottom: 14 }}>{t}</div>
      {vs.map((v, i) => { const hot = i === 2, pc = i ? Math.round((v / vs[i - 1]) * 100) : 100; return <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, height: 74 }}><div style={{ height: 50, borderRadius: 10, minWidth: 8, width: (v / vs[0]) * 330 * lerp(f, at + i * 5, at + i * 5 + 16, 0, 1), background: hot && bad ? C.bad : STEPS[i][2] }} /><span style={{ font: `700 26px ${FONT}`, color: hot && bad ? C.bad : C.ink2 }}>{i ? `giữ ${pc}%` : `${String(v).replace(".", ",")}k`}</span></div>; })}
    </Pop>
  );
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 130, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={92} /></Pop>
        <Pop at={w(b, 0, "khai")} style={{ left: 460, top: 300, width: 1000 }}>
          <AppWindow title="Advanced Analysis · Funnel" style={{ position: "relative" }}>
            <div style={{ padding: "20px 40px 30px", font: `600 30px ${FONT}` }}>
              {["Xem sản phẩm", "Thêm vào giỏ", "Tới bước trả tiền", "Mua xong"].map((t, i) => <Pop key={t} at={w(b, 0, "bước") + 14 + i * 8} style={{ position: "relative", display: "flex", gap: 22, alignItems: "center", height: 72, borderBottom: `1px solid ${C.line}` }}><span style={{ width: 44, height: 44, borderRadius: 14, background: STEPS[i][2], color: "#fff", display: "grid", placeItems: "center" }}>{i + 1}</span>{t}</Pop>)}
              <Pop at={w(b, 0, "tính")} style={{ position: "relative", display: "flex", justifyContent: "space-between", marginTop: 22 }}><span style={{ color: C.ink3 }}>Conversion Window</span><span>7 days</span></Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Pop at={s(b, 1)} style={{ left: 330, top: 120, width: 1260 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 32 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vẽ phễu tháng này, bước nào rớt nhiều nhất, so điện thoại với máy tính</UserBubble></div>
              <Pop at={s(b, 2)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "26px 34px" }}>
                <div style={{ position: "relative", height: 360 }}>{col("Điện thoại", [62, 27, 6.75, 5.05], 0, s(b, 2, 0.3), f >= s(b, 3))}{col("Máy tính", [20, 9, 5.25, 3.95], 590, s(b, 2, 0.6), false)}</div>
                <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 10 }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Giỏ → Trả tiền: điện thoại giữ 25%, máy tính giữ 58%</Tag></Pop>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Note left={330} top={860}>Funnel có từ gói SME Growth · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)}>
        {([["Máy", "chỉ ra chỗ rò", s(b, 4)], ["Bạn", "tự tay đi thử một vòng, rồi vá", s(b, 5)]] as [string, string, number][]).map(([a, t, at], i) => (
          <Pop key={a} at={at} style={{ left: 330, top: 240 + i * 270, width: 1260 }}><Card style={{ padding: "36px 50px", display: "flex", alignItems: "center", gap: 44, border: i ? `3px solid ${C.acc}` : undefined }}>{i ? <Person size={150} shirt={AMBER} mood="happy" /> : <Icon name="monitor" size={150} color="#78716C" />}<div><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>{a}</div><div style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></div></Card></Pop>
        ))}
      </Phase>
    </>
  );
};

/* ---------- 05. Phễu thủng ba chỗ: vá lỗ nặng nhất rồi mới mở thêm nước ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), nang = w(b, 2, "chỗ"), v = w(b, 2, "vá"), k = ti(f, v, 14), g = muot(f, t3, t3 + 20, 0, 1), day = muot(f, v + 6, t4 - 4, 0.2, 0.62) + 0.22 * g, ra = 0.3 + 0.3 * k + 0.4 * g, Y0 = 596 - 172 * (0.62 + 0.3 * g);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Phễu nào <Acc>cũng rò</Acc></>} steps={[[t3, <>Rồi hãy <Acc c={LUC}>bơm thêm nước</Acc></>], [v, <>Vá chỗ đó <Acc c={LUC}>trước</Acc></>], [t2, <>Chỗ nào rò <Acc c={C.bad}>nặng nhất?</Acc></>], [t1, <>Chặn hết? <Acc>Chuyện không tưởng</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Ve><defs><clipPath id="pheuKinh"><path d="M640 396 H1280 L1014 640 V716 H906 V640Z" /></clipPath><clipPath id="lyDon"><path d="M850 726 H1070 V832 H850Z" /></clipPath></defs>
          <path d="M700 500 V832 M1220 500 V832" stroke="#A8703C" strokeWidth={24} /><path d="M686 520 H1234" stroke="#A8703C" strokeWidth={24} />
          <path d="M640 396 H1280 L1014 640 V716 H906 V640Z" fill="#E2E8F0" /><g clipPath="url(#pheuKinh)"><path d={`${song(630, 1290, Y0, f, 7)} V720 H630Z`} fill={NC} />{[0, 1, 2].map((i) => { const p = ((f * 0.9 + i * 27) % 80) / 80; return <Nho key={i} x={960 + (i - 1) * 130 * (1 - p)} y={Y0 + 50 + p * 230} o={54} r={Math.sin(f / 8 + i) * 14} c="#fff" op={Math.sin(p * Math.PI) * 0.9} />; })}</g><path d="M1160 396 H1280 L1014 640 V716 H980 V640Z" fill="#1C1008" opacity={0.11} /><path d="M700 424 L880 590" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.6} /><path d="M640 396 L906 640 V716 M1280 396 L1014 640 V716" stroke="#64748B" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M624 396 H1296" stroke="#64748B" strokeWidth={19} strokeLinecap="round" />
          <g clipPath="url(#lyDon)"><rect x={850} y={832 - 104 * day} width={220} height={110} fill="#34D399" /></g><path d="M846 728 V832 H1074 V728" fill="none" stroke="#8FBDD3" strokeWidth={11} strokeLinejoin="round" /></Ve></Pop>
        <Ve z={2}><g opacity={ti(f, 4)}><rect x={960 - 14 - 12 * g} y={340} width={28 + 24 * g} height={Y0 - 336} fill={NC} /><rect x={960 - 10 - 26 * ra} y={712} width={20 + 52 * ra} height={832 - 712 - 100 * day} fill={NC} opacity={0.9} /><path d={`M960 350 V${Y0 - 6}`} stroke="#fff" strokeWidth={7} strokeDasharray="30 28" strokeDashoffset={-f * 12} opacity={0.6} />
          <g opacity={1 - k}><Tia x={1156} y={510} m={0.62 + 0.38 * ti(f, nang, 16)} xa={230} /></g><Tia x={786} y={532} m={0.04} xa={90} trai /><Tia x={1052} y={606} m={0.02} xa={100} />
          <ellipse cx={1154} cy={510} rx={24} ry={20} fill="#1E293B" /><circle cx={788} cy={532} r={11} fill="#1E293B" /><circle cx={1050} cy={606} r={10} fill="#1E293B" /><Va x={1156} y={510} k={k} r={-42} w={190} /></g>
          <g opacity={ti(f, nang) * (1 - ti(f, v + 4))}><circle cx={1156} cy={510} r={84 + Math.sin(f / 5) * 6} fill="none" stroke={C.bad} strokeWidth={13} strokeDasharray="30 18" strokeDashoffset={f} /></g></Ve>
        <Ve z={3} o={ti(f, 0)}><Voi x={960} y={300} van={250} goc={170 * g} dai={26} chu="khách" /></Ve>
        <Ng at={0} x={130} size={420} shirt={AMBER} look="short" mood="neutral" moc={[[t1, "blank"], [t2, "neutral"], [v + 8, "happy"]]} />
        <Ng at={3} x={1450} size={390} shirt={EMERALD} look="glasses" mood="worried" moc={[[v + 8, "happy"]]} />
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Vẽ phễu" },
  "02": { S: B02, tag: "Tỷ lệ giữa hai tầng" },
  "03": { S: B03, tag: "Vá đúng chỗ" },
  "04": { S: B04, tag: "Phóng to" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_FUNNEL = LV.total;
export const LongFunnel = LV.Video;
