import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Swap, Mid, Note, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, muot, swing,
} from "./longkit";
import { Icon, Person, GocTay, namTay, nhac } from "./illus";
import { Bong, Dat, Dau, Den, Lac, Roi, Sach, Ten } from "./vat";
import { Khi, pha, ti } from "./mem";
import { Chu, DAT0, Dau0, GiayMau, Mac, May0, Ng, Qua, TO } from "./canh";
import TJ from "../../videos/trinh-bay-so-cho-sep/timings.json";
import BJ from "../../videos/trinh-bay-so-cho-sep/beats.json";

/* BẢN DÀI "Trình bày số cho sếp" (slug trinh-bay-so-cho-sep). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 5.000 đơn × 400k = 2 tỷ → 5.000 × 328k = 1,64 tỷ (−18%).
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "trinh-bay-so-cho-sep");
const J: [string, string][] = [
  ["ba trăm hai mươi tám", "328 nghìn"], ["bốn trăm nghìn", "400 nghìn"], ["hai mươi lăm phút", "25 phút"], ["mười tám phần trăm", "18%"], ["mười bảy", "17"], ["hai mươi", "20"],
];
J.forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const CH: [string, number, string][] = [["Cửa hàng", 3.1, SKY], ["Shopee", 2.6, "#F97316"], ["TikTok Shop", 1.64, C.acc], ["Website", 1.2, EMERALD], ["Zalo", 0.8, AMBER]];
/** cột theo kênh. focus 0..1: làm xám các cột khác, tô đậm TikTok Shop */
const Bars: React.FC<{ W?: number; H?: number; k?: number; focus?: number; note?: number; label?: boolean }> = ({ W = 900, H = 300, k = 1, focus = 0, note, label = true }) => {
  const f = useCurrentFrame();
  const bw = W / 5;
  return (
    <svg width={W} height={H + (label ? 44 : 0)} style={{ overflow: "visible", display: "block" }}>
      {CH.map(([n, v, c], i) => {
        const h = (v / 3.3) * H * Math.min(1, Math.max(0, k * 1.6 - i * 0.15)), hot = i === 2;
        return (
          <g key={n}>
            <rect x={i * bw + bw * 0.17} y={H - h} width={bw * 0.66} height={h} rx={10} fill={hot ? C.acc : c} opacity={hot ? 1 : 1 - focus} />
            {!hot && focus > 0 && <rect x={i * bw + bw * 0.17} y={H - h} width={bw * 0.66} height={h} rx={10} fill="#D6D3D1" opacity={focus} />}
            {label && <text x={i * bw + bw / 2} y={H + 34} textAnchor="middle" style={{ font: `${hot && focus > 0.5 ? 800 : 600} ${Math.min(26, bw / 6.4)}px ${FONT}` }} fill={focus > 0.5 && !hot ? "#A8A29E" : C.ink2}>{n}</text>}
          </g>
        );
      })}
      <line x1={0} x2={W} y1={H} y2={H} stroke="#A8A29E" strokeWidth={3} />
      {note !== undefined && f >= note && <g opacity={lerp(f, note, note + 10, 0, 1)}>
        <path d={`M${bw * 2.5} ${H - (1.64 / 3.3) * H - 14} V${H * 0.16}`} stroke={C.acc} strokeWidth={4} />
        <rect x={bw * 2.5 - 14} y={-H * 0.12} width={262} height={92} rx={18} fill={C.acc} />
        <text x={bw * 2.5 + 10} y={-H * 0.12 + 38} style={{ font: `700 28px ${FONT}` }} fill="#fff">Giá trị mỗi đơn</text>
        <text x={bw * 2.5 + 10} y={-H * 0.12 + 74} style={{ font: `800 32px ${FONT}` }} fill="#fff">400k → 328k</text>
      </g>}
    </svg>
  );
};
/** ruột slide nhỏ, 6 kiểu biểu đồ */
const Mini: React.FC<{ t: number }> = ({ t }) => {
  const c = [SKY, EMERALD, AMBER, ROSE, C.acc, "#F97316"];
  if (t % 5 === 0) return <svg viewBox="0 0 100 50" width="100%">{[30, 42, 20, 36, 26].map((h, i) => <rect key={i} x={8 + i * 18} y={48 - h} width={12} height={h} rx={2} fill={c[(i + t) % 6]} />)}</svg>;
  if (t % 5 === 1) return <svg viewBox="0 0 100 50" width="100%"><polyline points="5,40 25,28 45,34 65,16 95,8" fill="none" stroke={c[t % 6]} strokeWidth={4} strokeLinejoin="round" /><polyline points="5,24 25,30 45,20 65,30 95,26" fill="none" stroke={c[(t + 2) % 6]} strokeWidth={4} strokeLinejoin="round" /></svg>;
  if (t % 5 === 2) return <svg viewBox="0 0 100 50" width="100%"><circle cx={50} cy={25} r={15} fill="none" stroke={c[0]} strokeWidth={12} /><circle cx={50} cy={25} r={15} fill="none" stroke={c[3]} strokeWidth={12} strokeDasharray="34 100" /><circle cx={50} cy={25} r={15} fill="none" stroke={c[2]} strokeWidth={12} strokeDasharray="18 100" strokeDashoffset={-34} /></svg>;
  if (t % 5 === 3) return <svg viewBox="0 0 100 50" width="100%">{[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((q) => <rect key={`${r}${q}`} x={6 + q * 23} y={4 + r * 12} width={19} height={7} rx={2} fill={r ? "#E7E5E4" : "#A8A29E"} />))}</svg>;
  return <svg viewBox="0 0 100 50" width="100%">{[84, 62, 48, 30].map((l, i) => <rect key={i} x={6} y={4 + i * 12} width={l} height={8} rx={2} fill={c[(t + i) % 6]} />)}</svg>;
};
const Thumb: React.FC<{ i: number; size?: number; style?: React.CSSProperties }> = ({ i, size = 200, style }) => (
  <div style={{ width: size, height: size * 0.62, boxSizing: "border-box", background: "#fff", border: `1px solid ${C.line}`, borderRadius: size * 0.05, padding: size * 0.06, boxShadow: "0 6px 18px rgba(0,0,0,.07)", ...style }}>
    <div style={{ height: size * 0.045, width: "55%", borderRadius: 4, background: "#D6D3D1", marginBottom: size * 0.04 }} /><Mini t={i} />
  </div>
);
/* ---------- đồ dùng riêng của bài ---------- */
const SEP = "#44403C", MAU6 = [SKY, EMERALD, AMBER, ROSE, C.acc, "#F97316"];
type V = React.CSSProperties;
const box = (x: number, y: number, W?: number, H?: number, z?: number): V => ({ position: "absolute", left: x, top: y, width: W, height: H, zIndex: z });
/** màn chiếu/bảng có khung, đứng trên hai chân tới mặt đất */
const Man: React.FC<{ w: number; h: number; chan?: number; children?: React.ReactNode }> = ({ w: W, h: H, chan = 0, children }) => <div style={{ position: "relative", width: W, height: H + chan }}>{chan > 0 && [0.16, 0.84].map((k) => <div key={k} style={{ ...box(W * k - 13, H - 10, 26, chan + 10), background: "linear-gradient(90deg,#8A817A 60%,#6B635C 60%)", borderRadius: 5 }} />)}<div style={{ ...box(0, 0, W, H), boxSizing: "border-box", background: "#fff", border: "16px solid #57504A", borderRadius: 26, boxShadow: "0 22px 44px -22px rgba(28,16,8,.5), inset 0 8px 0 rgba(28,16,8,.06)" }} />{children}</div>;
/** rèm lá kéo xuống che biểu đồ: k 0..1 */
const RemLa: React.FC<{ w: number; h: number; k: number; c?: string }> = ({ w: W, h: H, k, c = C.acc }) => { const n = Math.round(H / 44); return <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><g style={{ clipPath: `inset(-4px -4px ${(1 - k) * 100}% -4px)` }}><rect width={W} height={H} fill="#4C1D95" />{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(0 ${(i * H) / n})`}><rect width={W} height={H / n - 3} rx={5} fill={c} /><rect width={W} height={9} rx={4} fill="#fff" opacity={0.28} /><rect y={H / n - 13} width={W} height={10} rx={4} fill="#1C1008" opacity={0.16} /></g>)}</g><g transform={`translate(0 ${H * k})`} opacity={Math.min(1, k * 12)}><rect x={-6} y={-8} width={W + 12} height={18} rx={9} fill="#3B0F73" /><path d={`M${W / 2} 8 V34`} stroke="#8A817A" strokeWidth={5} /><circle cx={W / 2} cy={40} r={10} fill={AMBER} /></g></svg>; };
const dMieng = "M-40 -40 H-12 C-20 -62 20 -62 12 -40 H40 V-12 C62 -20 62 20 40 12 V40 H12 C20 18 -20 18 -12 40 H-40 V12 C-18 20 -18 -20 -40 -12 Z";
/** mảnh ghép: có một mẩu biểu đồ bên trong */
const Mieng: React.FC<{ i: number; size?: number }> = ({ i, size = 120 }) => <svg width={size} height={size} viewBox="-62 -62 124 124" style={{ display: "block", overflow: "visible" }}><path d={dMieng} fill={MAU6[i % 6]} transform="translate(0 5)" /><path d={dMieng} fill="#1C1008" opacity={0.28} transform="translate(0 5)" /><path d={dMieng} fill={MAU6[i % 6]} /><path d="M-34 -10 V-34 H-14" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.45} />{i % 3 === 0 ? <path d="M-18 26 V6 M-2 26 V-10 M14 26 V-2" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.85} /> : i % 3 === 1 ? <path d="M-24 20 L-6 2 L8 12 L26 -14" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.85} /> : <><circle cy={6} r={18} fill="none" stroke="#fff" strokeWidth={9} opacity={0.45} /><path d="M0 -12 A18 18 0 0 1 16 14" stroke="#fff" strokeWidth={9} fill="none" /></>}</svg>;
/** đồng hồ treo tường, giờ tính bằng phút */
const DongHo: React.FC<{ phut: number; size?: number }> = ({ phut, size = 220 }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block" }}><circle cx={100} cy={100} r={96} fill={C.acc} /><circle cx={100} cy={100} r={96} fill="none" stroke="#1C1008" strokeOpacity={0.16} strokeWidth={8} /><circle cx={100} cy={100} r={78} fill="#fff" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 30 V40" stroke="#A8A29E" strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d="M100 100 V60" stroke="#292524" strokeWidth={11} strokeLinecap="round" transform={`rotate(${phut / 2} 100 100)`} /><path d="M100 100 V40" stroke={C.bad} strokeWidth={7} strokeLinecap="round" transform={`rotate(${phut * 6} 100 100)`} /><circle cx={100} cy={100} r={9} fill="#292524" /></svg>;
/** tấm slide dày nằm nghiêng, dùng để chồng đống */
const Tam: React.FC<{ c: string; w?: number }> = ({ c, w: W = 560 }) => <svg width={W} height={96} viewBox="0 0 560 96" style={{ display: "block", overflow: "visible" }}><path d="M56 0 H504 L560 62 H0Z" fill="#fff" /><path d="M56 0 H504 L560 62 H0Z" fill="none" stroke="#D6D0C8" strokeWidth={3} /><path d="M96 14 H300" stroke="#C7C2BC" strokeWidth={8} strokeLinecap="round" /><path d="M150 50 V34 M210 50 V26 M270 50 V38 M330 50 V28 M390 50 V34" stroke={c} strokeWidth={24} /><path d="M0 62 H560 V90 Q560 96 554 96 H6 Q0 96 0 90Z" fill={c} /><path d="M0 80 H560 V90 Q560 96 554 96 H6 Q0 96 0 90Z" fill="#1C1008" opacity={0.18} /></svg>;
/** cột đứng dưới đất: có mặt sáng, mặt tối; xam 0..1 = sơn xám chảy từ đầu cột xuống */
const CotTo: React.FC<{ w: number; h: number; c: string; xam?: number; ten?: React.ReactNode; id: string; size?: number }> = ({ w: W, h: H, c, xam = 0, ten, id, size = 42 }) => <div style={{ position: "relative", width: W, height: H }}><svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><defs><clipPath id={`ct${id}`}><path d={`M0 ${H} V16 Q0 0 16 0 H${W - 16} Q${W} 0 ${W} 16 V${H}Z`} /></clipPath></defs><g clipPath={`url(#ct${id})`}><rect width={W} height={H} fill={c} />{xam > 0 && <path d={`M0 0 H${W} V${(H + 70) * xam - 34} Q${W * 0.9} ${(H + 70) * xam + 16} ${W * 0.78} ${(H + 70) * xam - 40} Q${W * 0.62} ${(H + 70) * xam - 80} ${W * 0.5} ${(H + 70) * xam - 10} Q${W * 0.38} ${(H + 70) * xam + 26} ${W * 0.26} ${(H + 70) * xam - 44} Q${W * 0.12} ${(H + 70) * xam - 76} 0 ${(H + 70) * xam - 20}Z`} fill="#C9C4BF" />}<rect x={W * 0.8} width={W * 0.2} height={H} fill="#1C1008" opacity={0.14} /><path d={`M${W * 0.1} 18 V${H - 16}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /></g></svg>{ten && <div style={{ ...box(0, 0, W), top: undefined, bottom: 18, textAlign: "center", ...TO(size, "#fff"), lineHeight: 1.02 }}>{ten}</div>}</div>;
const Sang: React.FC<{ children: React.ReactNode; c?: string; size?: number }> = ({ children, c = C.ink, size = 50 }) => <span style={{ display: "inline-block", background: "rgba(255,255,255,.95)", borderRadius: 18, padding: "6px 24px", whiteSpace: "nowrap", ...TO(size, c) }}>{children}</span>;

/* ---------- 00. Thức đêm dựng 20 slide · trình 25 phút · đưa sếp 20 mảnh ghép ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), dg = w(b, 1, "dựng"), t2 = s(b, 2), tuong = s(b, 4), dem6 = s(b, 5), hoi = w(b, 6, "hỏi"), o = w(b, 6, "ờ"), t4 = s(b, 7), t5 = s(b, 8), t6 = s(b, 9), them = w(b, 7, "để"), bat = w(b, 9, "rồi");
  const het = s(b, 6) + 14, k = Math.min(1, Math.max(0, (f - t2) / (het - t2))), trang = Math.min(20, 1 + Math.floor(k * 19.99)), gat = Math.max(0, Math.sin((f - t2) / 6)) * 12 * muot(f, t2 + 16, t2 + 30, 0, 1) * muot(f, hoi - 14, hoi - 2, 1, 0), dem = Math.min(20, Math.max(0, Math.floor((f - dg - 6) / 3.6)));
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dau0 at={0} size={88} base={<>Thức tới <Acc>nửa đêm</Acc></>} steps={[[dg, <>Dựng <Acc>20 slide</Acc> chỉn chu</>], [t1, <>Gộp số từ <Acc>ba nguồn</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 100, top: 232, width: 1720, height: DAT0 - 232 }}><div style={{ ...box(0, 0, 1720, DAT0 - 232), opacity: ti(f, 0, 14), background: "#2A2560", borderRadius: 34, overflow: "hidden" }}>
          <svg width={1720} height={604} style={{ position: "absolute" }}><rect x={60} y={44} width={360} height={320} rx={16} fill="#8A5A34" /><rect x={78} y={62} width={324} height={284} rx={6} fill="#0F1238" />{[[110, 100], [170, 180], [230, 92], [300, 260], [130, 290], [370, 230], [200, 320]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#fff" opacity={0.45 + 0.5 * Math.sin(f / 11 + i * 2)} />)}<circle cx={320} cy={140} r={46} fill="#FDE68A" /><circle cx={300} cy={128} r={42} fill="#0F1238" /><path d="M240 62 V346 M78 204 H402" stroke="#8A5A34" strokeWidth={12} /><rect x={696} y={8} width={1002} height={500} rx={18} fill="#8A5A34" /><rect x={710} y={22} width={974} height={472} rx={8} fill="#D9B383" /><rect x={710} y={22} width={974} height={12} fill="#1C1008" opacity={0.16} /></svg>
        </div></Pop>
        <Pop at={4} style={{ left: 566, top: 266 }}><DongHo phut={690 + muot(f, 2, w(b, 0, "đêm") + 10, 0, 30)} size={190} /></Pop>
        <Ng at={3} x={276} y={DAT0 - 436} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 0, "nửa"), "blank"]]} z={1} />
        <div style={{ ...box(100, DAT0 - 84, 1720, 84, 2), background: "#B7793C", borderRadius: "0 0 34px 34px", boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset 0 -20px 0 rgba(28,16,8,.16)", opacity: ti(f, 2) }} />
        <Pop at={8} kieu="moc" style={{ left: 372, top: DAT0 - 196, zIndex: 3 }}><svg width={206} height={141} viewBox="0 0 240 164"><rect x={6} y={2} width={228} height={148} rx={14} fill="#94A3B8" /><path d="M170 2 H220 a14 14 0 0 1 14 14 V136 a14 14 0 0 1 -14 14 H130Z" fill="#1C1008" opacity={0.13} /><circle cx={120} cy={74} r={17} fill="#fff" opacity={0.7} /><rect x={0} y={148} width={240} height={14} rx={7} fill="#64748B" /></svg></Pop>
        <Khi den={t1 + 4}><Pop at={7} kieu="treo" style={{ left: 1130, top: 300 }}><div style={{ position: "relative", width: 340, height: 340, background: "#FDE68A", transform: "rotate(-3deg)", boxShadow: "0 18px 24px -14px rgba(28,16,8,.5), inset 0 -40px 0 rgba(217,119,6,.13)", display: "grid", placeItems: "center", textAlign: "center", ...TO(92, "#78350F"), lineHeight: 1.05 }}><div>Mai<br />họp sếp</div><div style={{ ...box(152, -14, 36, 36), borderRadius: 18, background: C.bad, boxShadow: "inset -6px -6px 0 rgba(28,16,8,.2)" }} /></div></Pop></Khi>
        {(["sheet", "receipt", "doc"] as const).map((n, i) => { const at = t1 + 3 + i * 8, u = muot(f, dg - 4 + i * 4, dg + 12 + i * 4, 0, 1); return f < at ? null : <div key={n} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: 1 - ti(u, 0.7, 0.3), transform: `translate(${840 + i * 320 + (360 - i * 320 - 480) * u}px, ${330 + 210 * u - Math.sin(u * 3.14) * 40}px) scale(${1 - 0.72 * u})` }}><Pop at={at} kieu="xoay" style={{ position: "relative" }}><div style={{ width: 290, height: 290, borderRadius: 36, background: "#fff", display: "grid", placeItems: "center", boxShadow: "0 16px 30px -12px rgba(0,0,0,.5)" }}><Icon name={n} size={216} color={[EMERALD, SKY, ROSE][i]} /></div></Pop></div>; })}
        {Array.from({ length: 20 }, (_, i) => { const at = dg + 14 + i * 3.1, u = muot(f, at, at + 13, 0, 1), x1 = 818 + (i % 5) * 194, y1 = 254 + Math.floor(i / 5) * 123; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transformOrigin: "0 0", opacity: ti(f, at, 5), transform: `translate(${430 + (x1 - 430) * u}px, ${620 + (y1 - 620) * u}px) scale(${0.4 + 0.6 * u})` }}><Thumb i={i} size={182} /></div>; })}
        <Pop at={dg + 14} kieu="xoay" style={{ left: 1330, top: DAT0 - 77, width: 440, textAlign: "right", zIndex: 4, ...TO(62, "#fff"), fontVariantNumeric: "tabular-nums" }}>{Math.max(1, dem)} slide</Pop>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Trình một mạch <Acc>25 phút</Acc></>} steps={[[hoi, <>…rồi hỏi <Acc c={C.bad}>đúng một câu</Acc></>], [s(b, 3), <>Sếp <Acc>gật gù</Acc></>]]} />
        <Ng at={t2} x={70} size={336} shirt={SKY} look="bob" mood="happy" moc={[[o + 10, "worried"]]} chi={nhac(f, t2 + 6, hoi)} />
        <Pop at={t2} kieu="moc" style={{ left: 560, top: 244 }}><Man w={740} h={500} chan={DAT0 - 744}>
          <div style={{ ...box(48, 40, 644), display: "flex", justifyContent: "space-between", ...TO(44) }}><span>Báo cáo quý II</span><span style={{ color: C.acc, fontVariantNumeric: "tabular-nums" }}>{trang}/20</span></div>
          <div style={{ ...box(110, 122, 520, 270), isolation: "isolate" }}>{[5, 6, 7, 9].map((q, i, A) => { const g = (j: number) => ti(f, t2 + ((het - t2) * j) / A.length, 8); return <div key={q} style={{ position: "absolute", inset: 0, mixBlendMode: "plus-lighter", opacity: (i ? g(i) : 1) - (i < A.length - 1 ? g(i + 1) : 0) }}><Mini t={q} /></div>; })}</div>
          <div style={{ ...box(48, 430, 644), display: "flex", justifyContent: "space-between" }}>{Array.from({ length: 20 }, (_, i) => <div key={i} style={{ width: 25, height: 20, borderRadius: 6, background: pha(f, t2 + ((het - 6 - t2) * i) / 20, C.line, C.acc, 6) }} />)}</div>
        </Man></Pop>
        <Khi den={dem6 + 2}><Pop at={t2 + 4} style={{ left: 1490, top: 226 }}><DongHo phut={540 + 25 * k} size={204} /></Pop></Khi>
        <Khi tu={tuong} den={hoi}><Bong at={tuong} x={118} y={340} size={54}>Sếp hiểu rồi!</Bong></Khi>
        {/* trong đầu sếp: đếm slide nhảy rào như đếm cừu */}
        <Khi tu={dem6} den={o - 4}><svg width={540} height={330} viewBox="0 0 540 330" style={{ position: "absolute", left: 1306, top: 216, overflow: "visible", zIndex: 3 }}><g fill="#fff" stroke={C.ink} strokeWidth={5}><circle cx={196} cy={318} r={9} /><circle cx={168} cy={296} r={14} /><path d="M70 262 Q8 258 14 196 Q-10 130 50 104 Q58 34 140 40 Q196 -6 268 26 Q344 -8 404 34 Q484 28 492 100 Q540 132 516 194 Q516 260 446 262 Q380 288 320 266 Q240 290 180 266 Q120 284 70 262Z" /></g>
          <defs><clipPath id="may6"><path d="M70 258 Q12 254 18 196 Q-6 132 54 106 Q62 38 140 44 Q196 -2 268 30 Q344 -4 404 38 Q480 32 488 102 Q536 134 512 194 Q512 256 446 258Z" /></clipPath></defs>
          <g clipPath="url(#may6)"><rect y={226} width={540} height={60} fill="#BFE3C8" /><path d="M246 236 V166 M294 236 V166 M224 182 H316 M224 210 H316" stroke="#B7793C" strokeWidth={13} strokeLinecap="round" />
            {[0, 1, 2].map((i) => { const u = (f - dem6 - 2 - i * 17) / 34; if (u < 0 || u > 1) return null; const nhay = u > 0.24 && u < 0.76 ? Math.sin(((u - 0.24) / 0.52) * Math.PI) : 0, chan = nhay > 0 ? 9 : Math.sin(f * 1.3) * 9; return <g key={i} transform={`translate(${-60 + 660 * u} ${160 - nhay * 74}) rotate(${(u - 0.5) * 34 * (nhay > 0 ? 1 : 0.2)})`}><path d={`M-26 34 L${-26 - chan} 66 M26 34 L${26 + chan} 66`} stroke="#44403C" strokeWidth={9} strokeLinecap="round" /><rect x={-54} y={-36} width={108} height={72} rx={9} fill="#fff" stroke="#57504A" strokeWidth={6} /><text y={20} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}` }} fill={MAU6[(i + 3) % 6]}>{4 - i}</text></g>; })}</g>
        </svg></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${gat}px)` }}><Ng at={t2 + 4} x={1410} size={380} shirt={SEP} tie mood="blank" moc={[[hoi - 4, "neutral"]]} /></div>
        <Bong at={o} x={1326} y={250} size={56} duoi="duoi">Vậy nên làm gì?</Bong>
        <Note top={862} />
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>“Chắc mình <Acc>thiếu số</Acc>”</>} steps={[[t5, <Acc c={C.bad}>Ngược lại!</Acc>], [them, <>Để <Acc>thêm slide</Acc></>]]} />
        <Ng at={t4} x={180} size={460} shirt={SKY} look="bob" mood="worried" moc={[[them, "neutral"], [t5, "blank"]]} chi={nhac(f, them, t5 - 2)} />
        <Lac at={t5} goc={7} dai={30}><div style={{ position: "relative", height: DAT0 }}>{Array.from({ length: 14 }, (_, i) => { const at = i < 9 ? t4 + i * 1.6 : them + 4 + (i - 9) * 9; return <Roi key={i} at={at} x={960 + Math.sin(i * 2.3) * 26} y={DAT0 - 94 - i * 34} cao={i < 9 ? 160 : 90} d={9}><Tam c={MAU6[i % 6]} w={640} /></Roi>; })}</div></Lac>
        <Chu at={them + 6} x={1700} y={520} w={260} size={92} c={C.acc}>+5</Chu>
        <Note top={862} />
      </Phase>
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Đưa sếp <Acc>20 mảnh ghép</Acc></>} steps={[[bat, <>Bắt sếp <Acc c={C.bad}>tự xếp thành tranh</Acc></>]]} />
        <Pop at={t6} kieu="xoay" style={{ left: 790, top: 238 }}><svg width={500} height={290} viewBox="0 0 500 320" preserveAspectRatio="none" style={{ display: "block" }}><rect width={500} height={320} rx={18} fill="#B98350" /><rect x={10} y={8} width={480} height={10} rx={5} fill="#fff" opacity={0.35} /><rect x={28} y={28} width={444} height={264} rx={6} fill="#F6F1E8" /><path d="M139 28 V292 M250 28 V292 M361 28 V292 M28 116 H472 M28 204 H472" stroke="#D3C5AC" strokeWidth={5} strokeDasharray="14 12" /><text x={250} y={212} textAnchor="middle" style={{ font: `800 160px ${DISPLAY}` }} fill={C.bad} opacity={ti(f, bat)}>?</text></svg></Pop>
        <Ng at={t6} x={96} size={420} shirt={SKY} look="bob" mood="happy" chi={nhac(f, t6 + 2)} />
        <Ng at={t6 + 2} x={1400} y={336} size={400} shirt={SEP} tie mood="neutral" moc={[[bat, "worried"]]} z={1} />
        {Array.from({ length: 20 }, (_, i) => { const h = i < 8 ? 0 : i < 15 ? 1 : 2, c = i - [0, 8, 15][h], at = t6 + 6 + i * 2, u = muot(f, at, at + 16, 0, 1), x1 = 706 + h * 46 + c * 84, y1 = 588 - h * 40; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 4 - h, opacity: ti(f, at, 4), transform: `translate(${560 + (x1 - 560) * u}px, ${560 + (y1 - 560) * u - Math.sin(u * 3.14) * 70}px) rotate(${Math.sin(i * 3.1) * 42 * u + (f > bat ? Math.sin((f - bat) / 7 + i) * 4 * ti(f, bat) : 0)}deg)` }}><Mieng i={i} size={118} /></div>; })}
        <Pop at={t6} kieu="moc" style={{ left: 660, top: 694, zIndex: 5 }}><svg width={1160} height={142} style={{ display: "block" }}><rect x={50} y={30} width={34} height={112} fill="#8A5527" /><rect x={1076} y={30} width={34} height={112} fill="#8A5527" /><rect width={1160} height={46} rx={14} fill="#B7793C" /><rect y={30} width={1160} height={16} rx={8} fill="#1C1008" opacity={0.18} /><rect x={16} y={6} width={1128} height={7} rx={3} fill="#fff" opacity={0.35} /></svg></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Hai cuốn báo cáo giống nhau · tung hứng cho bận · ngã ba đường · cái rây ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), com = s(b, 3), mo17 = w(b, 3, "mở"), dat = w(b, 3, "đặt"), t3 = s(b, 4), t4 = s(b, 5), t5 = s(b, 6), quyet = w(b, 4, "quyết"), bo = w(b, 6, "thì");
  const lac = Math.sin((f - t4) / 2.6) * 20 * muot(f, t4 + 12, t4 + 22, 0, 1) * muot(f, bo + 28, bo + 44, 1, 0), RX = 846;
  const hop: [string, number, number, number, string][] = [["lượt thích", -340, 368, 268, ROSE], ["lượt xem", -236, 288, 252, EMERALD], ["giờ họp", 28, 288, 224, SKY]];
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Hai loại báo cáo, <Acc>nhìn thì giống nhau</Acc></>} />
        {[0, 1].map((i) => <Roi key={i} at={2 + i * 7} x={i ? 1226 : 266} y={DAT0 - 530} cao={90}><Sach size={428} ten={<>Báo<br />cáo</>} chu={84} /></Roi>)}
        <Ng at={2} x={762} size={400} shirt={SEP} tie mood="neutral" moc={[[w(b, 0, "nhìn"), "blank"]]} />
      </Phase>
      <Phase from={t1} to={com - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Loại 1: <Acc c={C.bad}>tôi bận thế nào</Acc></>} steps={[[w(b, 2, "càng"), <>Càng nhiều slide <Acc>càng yên tâm</Acc></>], [t2, <>Đo được gì, <Acc>đưa hết</Acc></>]]} />
        {Array.from({ length: 5 }, (_, i) => { const p = (((f - t1) / 46 + i * 0.4) % 2 + 2) % 2, u = p % 1, d = p < 1 ? u : 1 - u; return <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t1 + 8), transform: `translate(${668 + 490 * d}px, ${570 - 4 * (p < 1 ? 326 : 214) * u * (1 - u)}px) rotate(${(p < 1 ? 1 : -1) * (u - 0.5) * 50}deg)` }}><Thumb i={i + 1} size={150} /></div>; })}
        <Ng at={t1} x={728} size={440} shirt={ROSE} look="short" mood="neutral" moc={[[w(b, 2, "càng"), "happy"]]} cam={ti(f, t1 + 4)} camTrai={ti(f, t1 + 4)} camG={[-8 + Math.sin(f / 7) * 8, -48 + Math.sin(f / 7) * 10]} camTraiG={[-8 - Math.sin(f / 7) * 8, -48 - Math.sin(f / 7) * 10]} />
        {Array.from({ length: 12 }, (_, i) => { const phai = i % 2, h = Math.floor(i / 4), c = Math.floor(i / 2) % 2; return <Roi key={i} at={t2 + 4 + i * 5.4} x={(phai ? 1336 : 100) + c * 246} y={DAT0 - 176 * (h + 1) + 2} cao={70} d={8}><div style={{ position: "relative" }}><div style={{ ...box(0, 0, 238, 174), background: MAU6[i % 6], borderRadius: 14, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16)" }} /><div style={{ ...box(8, 8) }}><Thumb i={i} size={222} style={{ boxShadow: "none" }} /></div></div></Roi>; })}
      </Phase>
      {/* slide 17: hàng ghế dưới mở điện thoại đặt cơm, hộp cơm tới nơi mà slide chưa hết */}
      <Phase from={com} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={com} size={88} base={<>Tới <Acc>slide 17</Acc>…</>} />
        <Pop at={com - 4} kieu="moc" style={{ left: 100, top: 240 }}><Man w={620} h={340} chan={DAT0 - 580}><div style={{ ...box(40, 32, 540), display: "flex", justifyContent: "space-between", ...TO(46) }}><span>Báo cáo</span><span style={{ color: C.acc }}>17/20</span></div><div style={box(150, 116, 330)}><Mini t={9} /></div></Man></Pop>
        <Ng at={com - 2} x={270} size={290} shirt={ROSE} look="short" mood="happy" />
        <Ng at={com - 4} x={790} y={318} size={390} shirt={EMERALD} look="long" mood="blank" moc={[[dat + 8, "happy"]]} />
        <Ng at={com - 2} x={1420} y={318} size={390} shirt={AMBER} look="glasses" mood="blank" moc={[[mo17 + 4, "neutral"], [dat + 4, "happy"]]} />
        <Pop at={com - 4} kieu="moc" style={{ left: 780, top: 676 }}><svg width={1040} height={160} style={{ display: "block" }}><rect x={24} y={30} width={992} height={130} fill="#8A5527" /><rect width={1040} height={44} rx={14} fill="#B7793C" /><rect x={16} y={7} width={1008} height={8} rx={4} fill="#fff" opacity={0.35} /><rect x={24} y={44} width={992} height={12} fill="#1C1008" opacity={0.18} /></svg></Pop>
        <Pop at={mo17} kieu="moc" style={{ left: 1152, top: 252, zIndex: 3 }}><div style={{ position: "relative", width: 290, height: 430, borderRadius: 42, background: "#292524" }}><div style={{ ...box(12, 12, 266, 406), borderRadius: 32, background: "#FFF7ED", overflow: "hidden" }}>
          <svg width={266} height={250} viewBox="0 0 266 250" style={{ position: "absolute", left: 0, top: 26 }}><ellipse cx={133} cy={146} rx={116} ry={84} fill="#CBD5E1" /><ellipse cx={133} cy={138} rx={116} ry={84} fill="#fff" /><ellipse cx={133} cy={138} rx={88} ry={62} fill="#EEF2F7" /><path d="M62 150 Q66 86 122 88 Q168 92 164 150 Q112 180 62 150Z" fill="#FFFDF3" stroke="#E7DFC9" strokeWidth={4} /><path d="M118 112 Q190 76 206 126 Q212 168 156 174 Q116 168 118 112Z" fill="#B45309" /><path d="M136 118 L190 142 M130 138 L178 162" stroke="#7C2D12" strokeWidth={7} strokeLinecap="round" /><circle cx={98} cy={168} r={29} fill="#fff" /><circle cx={98} cy={168} r={13} fill="#FBBF24" /><path d="M170 184 q14 -14 28 0 M180 192 q12 -10 24 -2" stroke="#4ADE80" strokeWidth={10} strokeLinecap="round" fill="none" /></svg>
          <div style={{ ...box(18, 296, 230, 88), borderRadius: 24, background: pha(f, dat + 4, C.acc, EMERALD), boxShadow: "inset 0 -10px 0 rgba(28,16,8,.16)" }} />{["Đặt cơm", "Đã đặt!"].map((x, i) => <div key={x} style={{ ...box(18, 296, 230, 88), textAlign: "center", ...TO(50, "#fff"), lineHeight: "80px", opacity: i ? ti(f, dat + 6) : muot(f, dat, dat + 7, 1, 0) }}>{x}</div>)}
        </div><div style={{ ...box(108, 22, 74, 13), borderRadius: 8, background: "#292524" }} /></div></Pop>
        {/* hộp cơm trượt trên bàn từ phải vào */}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, dat + 2, 4), transform: `translate(${1500 + muot(f, dat + 2, dat + 18, 430, 0)}px, 556px)` }}><svg width={230} height={126} viewBox="0 0 230 126" style={{ display: "block", overflow: "visible" }}>{[0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 44} -10 q${10 * Math.sin(f / 6 + i)} -16 0 -30 t0 -28`} stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.7} />)}<path d="M8 38 H222 L206 118 Q205 126 196 126 H34 Q25 126 24 118Z" fill="#F5F5F4" /><path d="M8 38 H222 L218 58 H12Z" fill="#1C1008" opacity={0.13} /><path d="M22 6 H208 Q222 8 226 38 H4 Q8 8 22 6Z" fill="#fff" stroke="#D6D3D1" strokeWidth={4} /><path d="M56 20 V126 M174 20 V126" stroke={C.bad} strokeWidth={9} opacity={0.85} /><path d="M70 100 H160" stroke="#D6D3D1" strokeWidth={6} strokeLinecap="round" /></svg></div>
        <Note top={862} />
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Dau0 at={t3} size={88} base={<>Loại 2: sếp <Acc>cần biết gì</Acc></>} steps={[[quyet, <>…để <Acc c="#047857">quyết cho đúng</Acc></>]]} />
        <Pop at={t3} kieu="moc" style={{ left: 100, top: 232 }}><svg width={1720} height={604} style={{ display: "block", opacity: ti(f, t3, 14) }}><defs><clipPath id="nga3"><rect width={1720} height={604} rx={34} /></clipPath></defs><g clipPath="url(#nga3)"><rect width={1720} height={604} fill="#DFF1FB" /><circle cx={1500} cy={96} r={48} fill="#FCD34D" /><path d="M0 220 Q300 120 640 210 T1240 180 T1720 210 V604 H0Z" fill="#BFE3C8" /><path d="M0 280 Q500 220 860 280 T1720 260 V604 H0Z" fill="#8CCB9B" />
          <path d="M620 604 Q700 480 760 420 Q640 340 330 262 L390 254 Q720 310 860 366 Q1010 310 1330 254 L1396 262 Q1080 340 950 420 Q1010 480 1100 604Z" fill="#6B645E" /><path d="M856 604 V470" stroke="#fff" strokeWidth={9} strokeDasharray="34 26" /><path d="M800 410 Q650 340 420 272 M910 410 Q1060 340 1310 272" stroke="#fff" strokeWidth={6} strokeDasharray="24 20" fill="none" opacity={0.8} />
          <g opacity={ti(f, quyet, 14)}><path d="M960 420 Q1080 340 1390 262 L1330 254 Q1020 310 866 368 Q880 420 960 420Z" fill={EMERALD} /></g></g></svg></Pop>
        <Pop at={t3 + 5} style={{ left: 1160, top: 250 }}><May0 w={210} /></Pop>
        <Pop at={t3 + 3} kieu="moc" style={{ left: 752, top: 300 }}><div style={{ ...box(192, 40, 26, 296), background: "linear-gradient(90deg,#D9A066,#A8703A)", borderRadius: 6 }} /><div style={{ position: "relative", width: 410, height: 200, transformOrigin: "50% 50%", transform: `scaleX(${muot(f, quyet - 5, quyet + 9, -1, 1)})` }}><svg width={410} height={200} viewBox="0 0 410 200" style={{ overflow: "visible" }}><path d="M14 4 H326 L406 100 L326 196 H14 Q0 196 0 182 V18 Q0 4 14 4Z" fill={pha(f, quyet, "#94A3B8", EMERALD)} /><path d="M0 160 H356 L326 196 H14 Q0 196 0 182Z" fill="#1C1008" opacity={0.14} /><rect x={28} y={26} width={270} height={142} rx={10} fill="#fff" /><path d="M52 50 H190" stroke="#C7C2BC" strokeWidth={12} strokeLinecap="round" /><path d="M78 152 V96 M130 152 V112 M182 152 V124 M234 152 V84" stroke={EMERALD} strokeWidth={30} /></svg></div></Pop>
        <Pop at={quyet + 8} kieu="moc" style={{ left: 1440, top: 330 }}><svg width={200} height={170} viewBox="0 0 200 170"><rect x={20} width={14} height={170} rx={6} fill="#57504A" /><path d="M34 8 H190 L160 46 L190 84 H34Z" fill={C.acc} /></svg></Pop>
        <Ng at={t3} x={300} size={430} shirt={SEP} tie mood="worried" moc={[[quyet + 6, "happy"]]} />
        <Bong at={t3 + 8} x={132} y={264} size={56} duoi="phai">Rẽ hướng nào?</Bong>
      </Phase>
      <Phase from={t4}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Cách lọc <Acc>rất đơn giản</Acc></>} steps={[[bo, <>Không thì <Acc c={C.bad}>bỏ khỏi slide</Acc></>], [t5, <>Có <Acc>đổi việc sếp sắp làm</Acc> không?</>]]} />
        <Ng at={t4} x={92} size={330} shirt={SKY} look="bob" mood="neutral" moc={[[bo + 30, "happy"]]} />
        {/* giá treo rây */}
        <Pop at={t4} kieu="moc" style={{ left: 420, top: 226 }}><svg width={852} height={610} style={{ display: "block" }}><rect x={0} y={0} width={26} height={610} rx={8} fill="#8A817A" /><rect x={826} y={0} width={26} height={610} rx={8} fill="#8A817A" /><rect x={16} width={10} height={610} fill="#1C1008" opacity={0.18} /><rect x={842} width={10} height={610} fill="#1C1008" opacity={0.18} /></svg></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${lac}px)`, zIndex: 1, opacity: ti(f, t4 + 2) }}>
          <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${446 - lac} 268 L${RX - 372} 440 M${1246 - lac} 268 L${RX + 372} 440`} stroke="#A3917B" strokeWidth={8} /><ellipse cx={RX} cy={446} rx={374} ry={52} fill="#7C5230" /><ellipse cx={RX} cy={450} rx={350} ry={42} fill="#5B3A1F" />{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${RX - 320 + i * 40} ${450 - 42 * Math.sqrt(1 - ((i * 40 - 320) / 350) ** 2)} V${450 + 42 * Math.sqrt(1 - ((i * 40 - 320) / 350) ** 2)}`} stroke="#D9BE9A" strokeWidth={4} opacity={0.6} />)}</svg>
          {hop.map(([t, x, y, W, c], i) => { const at = bo + 4 + i * 6, r = Math.max(0, f - at), Y = Math.min(400, 1.1 * r * r); return Y >= 400 ? null : <div key={t} style={{ position: "absolute", left: RX + x, top: y, width: W, zIndex: i, transform: `translate(${-lac * Math.min(1, r / 6) + (x < 0 ? 60 : -10) * Math.min(1, r / 12)}px, ${Y}px)` }}><Pop at={t4 + 4 + i * 4} kieu="xoay" style={{ position: "relative" }}><div style={{ height: 78, borderRadius: 39, background: pha(f, bo, c, "#A8A29E"), boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16), inset 0 8px 0 rgba(255,255,255,.28)", textAlign: "center", ...TO(46, "#fff"), lineHeight: "74px" }}>{t}</div></Pop></div>; })}
        </div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t4 + 2), transform: `translateX(${lac}px)` }}><path d={`M${RX - 374} 446 Q${RX - 370} 498 ${RX} 502 Q${RX + 370} 498 ${RX + 374} 446 L${RX + 356} 540 Q${RX + 340} 588 ${RX} 592 Q${RX - 340} 588 ${RX - 356} 540Z`} fill="#B7793C" /><path d={`M${RX - 360} 520 L${RX - 356} 540 Q${RX - 340} 588 ${RX} 592 Q${RX + 340} 588 ${RX + 356} 540 L${RX + 360} 520 Q${RX + 340} 562 ${RX} 566 Q${RX - 340} 562 ${RX - 360} 520Z`} fill="#1C1008" opacity={0.18} /><path d={`M${RX - 340} 478 Q${RX - 200} 510 ${RX - 60} 514`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.4} /></svg>
        <Pop at={t4 + 4} kieu="moc" style={{ left: RX - 330, top: 690, zIndex: 4 }}><svg width={660} height={146} style={{ display: "block" }}><path d="M0 0 H660 L632 134 Q630 146 616 146 H44 Q30 146 28 134Z" fill="#7B8BA1" /><path d="M0 0 H660 L656 22 H4Z" fill="#1C1008" opacity={0.24} /><path d="M520 0 H660 L632 134 Q630 146 616 146 H500Z" fill="#1C1008" opacity={0.13} /><text x={330} y={102} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">không đổi gì</text></svg></Pop>
        {/* viên giữ lại nhảy sang slide */}
        <Pop at={t4 + 4} kieu="moc" style={{ left: 1330, top: 420 }}><Man w={490} h={330} chan={86}><div style={{ ...box(44, 44, 240, 26), borderRadius: 13, background: "#E2DDD7" }} /><div style={{ ...box(44, 88, 340, 18), borderRadius: 9, background: "#EFECE8" }} /></Man></Pop>
        {(() => { const a = bo + 34, u = muot(f, a, a + 24, 0, 1), x0 = RX - 62 + lac, y0 = 366; return <div style={{ position: "absolute", left: 0, top: 0, zIndex: u > 0.02 ? 6 : 2, transform: `translate(${x0 + (1372 - x0) * u}px, ${y0 + (548 - y0) * u - Math.sin(u * 3.14) * 120}px)` }}><Pop at={t4 + 20} kieu="xoay" style={{ position: "relative", width: 390 + 16 * u }}><div style={{ height: 78 + 44 * u, borderRadius: 40, background: C.acc, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.18), inset 0 8px 0 rgba(255,255,255,.28)", overflow: "hidden", position: "relative" }}><div style={{ position: "absolute", inset: 0, textAlign: "center", ...TO(48 + 4 * u, "#fff"), lineHeight: `${74 + 42 * u}px`, whiteSpace: "nowrap" }}>giá trị mỗi đơn</div></div></Pop></div>; })()}
        <Dau at={bo + 62} x={1600} y={350} size={58} c={C.ok} goc={8}>GIỮ</Dau>
      </Phase>
    </>
  );
};

/* ---------- 02. Bóng đèn lên tiêu đề · đổi biển tiêu đề · sơn xám các cột · kéo rèm che biểu đồ ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), mot = w(b, 0, "một"), td = w(b, 0, "nằm"), t1 = s(b, 1), t2 = s(b, 2), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), xam = w(b, 7, "làm"), ghi = w(b, 7, "ghi"), t8 = s(b, 8), doc = w(b, 8, "chỉ"), t9 = s(b, 9), t10 = s(b, 10);
  const len = muot(f, td, td + 24, 0, 1), HB = 292;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Mỗi slide <Acc>một ý</Acc></>} steps={[[td, <>Ý đó nằm <Acc>ngay trên tiêu đề</Acc></>]]} />
        <Ng at={0} x={100} size={450} shirt={SKY} look="bob" mood="neutral" moc={[[td, "happy"]]} chi={nhac(f, 8)} />
        <Pop at={0} kieu="moc" style={{ left: 760, top: 238 }}><Man w={1060} h={530} chan={DAT0 - 768}>
          <div style={{ ...box(48, 46, 964, 128), boxSizing: "border-box", borderRadius: 22, border: "5px dashed #C9C2BA", background: "#F6F3EF" }} />
          <div style={{ ...box(48, 46, 964, 128), borderRadius: 22, background: C.acc, boxShadow: "inset 0 -16px 0 rgba(28,16,8,.16)", transform: `scaleX(${len})`, transformOrigin: "0 50%", opacity: ti(len, 0.02, 0.1) }} />
          <div style={{ ...box(200, 46, 780, 128), ...TO(66, "#fff"), lineHeight: "118px", textAlign: "center", opacity: muot(f, td + 16, td + 28, 0, 1), whiteSpace: "nowrap" }}>Ý chính ở đây</div>
        </Man></Pop>
        {Array.from({ length: 5 }, (_, i) => { const giu = i === 2, at = mot + 8 + Math.abs(i - 2) * 4, u = giu ? 0 : muot(f, at, at + 20, 0, 1), g = giu ? muot(f, mot + 14, mot + 30, 0, 1) * (1 - len) : 0, x = 830 + i * 190, S = 170; const X = giu ? x + (838 - x) * len : x + (i - 2) * 60 * u, Y = giu ? 490 + (256 - 490) * len : 490 + 190 * u * u; return <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: 1 - u, transform: `translate(${X}px, ${Y}px) scale(${1 + 0.5 * g - 0.18 * (giu ? len : 0)}) rotate(${(i - 2) * 26 * u}deg)`, transformOrigin: `${S / 2}px ${S * 0.6}px` }}><Pop at={3 + i * 3} kieu="xoay" style={{ position: "relative" }}><Den size={S} on={giu ? ti(f, mot + 10) : 0.15} /></Pop></div>; })}
      </Phase>
      <Phase from={t1} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Cùng <Acc>một biểu đồ</Acc></>} steps={[[t5, <>Biết ngay <Acc>phải nhìn vào đâu</Acc></>], [t4, <>Tiêu đề <Acc c="#047857">nói luôn kết luận</Acc></>], [t2, <>Tiêu đề <Acc c={C.bad}>kiểu cũ</Acc></>]]} />
        <Pop at={t1} kieu="moc" style={{ left: 100, top: 226 }}><Man w={1220} h={DAT0 - 226}>
          <Khi tu={t2} den={t4}><div style={{ ...box(40, 36, 1140, 150), borderRadius: 20, background: "#EFECE8", display: "grid", placeItems: "center", ...TO(62, "#78716C") }}>Doanh thu theo kênh, quý II</div></Khi>
          {f >= t4 && <Pop at={t4} kieu="treo" style={{ ...box(40, 36, 1140, 150) }}><div style={{ height: 150, borderRadius: 20, background: C.acc, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", textAlign: "center", ...TO(56, "#fff"), lineHeight: 1.12 }}><div>TikTok Shop giảm 18%<br />vì <span style={{ color: "#FDE68A" }}>giá trị mỗi đơn</span></div></div></Pop>}
          <svg width={1220} height={610} style={{ position: "absolute", left: 0, top: 0 }}>{CH.map(([n, v, c], i) => { const h = (v / 3.1) * HB * Math.max(0, swing(f, t1 + 6 + i * 4, 12, 90)), x = 60 + i * 224; return <g key={n}><rect x={x + 22} y={530 - h} width={170} height={h} rx={12} fill={c} /><rect x={x + 158} y={530 - h} width={34} height={h} rx={10} fill="#1C1008" opacity={0.14} /><path d={`M${x + 40} ${530 - h + 16} V514`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.38} /><text x={x + 107} y={574} textAnchor="middle" style={{ font: `700 38px ${DISPLAY}`, letterSpacing: "-.02em" }} fill={C.ink2}>{n}</text></g>; })}<path d="M50 531 H1170" stroke="#A8A29E" strokeWidth={6} strokeLinecap="round" /></svg>
        </Man></Pop>
        <Khi tu={t5 + 6}><Ten at={t5 + 6} d="M1446 560 Q1180 420 806 572" c={C.acc} net={12} /></Khi>
        <Ng at={t1 + 4} x={1410} size={410} shirt={SEP} tie mood="neutral" moc={[[s(b, 3), "blank"], [t5, "happy"]]} />
        <Khi den={t4 + 4}><Bong at={s(b, 3)} x={1392} y={262} size={58} duoi="duoi">Ờ, thì sao?</Bong></Khi>
        {f >= t5 && <Bong at={t5 + 4} x={1412} y={262} size={58} duoi="duoi">À, ra vậy!</Bong>}
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Giúp <Acc>mắt họ</Acc> luôn</>} steps={[[ghi, <>Ghi chú <Acc>ngay cạnh cột</Acc></>], [xam, <>Phần còn lại <Acc c="#57534E">làm xám</Acc></>], [t7, <>Tô đậm <Acc>đúng một cột</Acc></>]]} />
        {CH.map(([n, v, c], i) => { const hot = i === 2; return <Pop key={n} at={t6 + i * 3} kieu="moc" style={{ left: 104 + i * 262, top: DAT0 - (v / 3.1) * 520 }}><CotTo id={`s${i}`} w={226} h={(v / 3.1) * 520} c={hot ? pha(f, t7 + 8, "#B794E0", C.acc, 14) : c} xam={hot ? 0 : muot(f, xam + (i > 2 ? i - 1 : i) * 4, xam + 32 + (i > 2 ? i - 1 : i) * 4, 0, 1)} ten={n === "TikTok Shop" ? <>TikTok<br />Shop</> : n} size={43} /></Pop>; })}
        <Khi tu={t7 + 4}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><rect x={616} y={DAT0 - (1.64 / 3.1) * 520 - 14} width={250} height={(1.64 / 3.1) * 520 + 12} rx={26} fill="none" stroke={AMBER} strokeWidth={12} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - muot(f, t7 + 4, t7 + 26, 0, 1)} /></svg></Khi>
        <Pop at={ghi} kieu="treo" style={{ left: 940, top: 300 }}><svg width={470} height={240} viewBox="0 0 470 240" style={{ display: "block", overflow: "visible" }}><path d="M24 0 H446 Q470 0 470 24 V176 Q470 200 446 200 H70 L-66 262 L0 160 V24 Q0 0 24 0Z" fill={C.acc} /><path d="M0 150 H470 V176 Q470 200 446 200 H70 L-66 262 L0 160Z" fill="#1C1008" opacity={0.14} /></svg><div style={{ ...box(0, 18, 470), textAlign: "center", ...TO(52, "#fff") }}>giá trị mỗi đơn<div style={{ fontSize: 76, lineHeight: 1.2, whiteSpace: "nowrap" }}>400k → <span style={{ color: "#FDE68A" }}>328k</span></div></div></Pop>
        <Ng at={t6 + 2} x={1450} size={360} shirt={SEP} tie mood="neutral" moc={[[ghi, "happy"]]} />
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t8}>
        <Dau0 at={t8} size={84} base={<>Che hết <Acc>biểu đồ</Acc></>} steps={[[t10, <>Thành mục lục: <Acc c={C.bad}>làm lại</Acc></>], [t9, <>Thành câu chuyện: <Acc c="#047857">ổn</Acc></>], [doc, <>Chỉ đọc <Acc>các tiêu đề</Acc></>]]} />
        <svg width={1920} height={300} style={{ position: "absolute", left: 0, top: 0 }}><path d="M40 236 Q960 262 1880 236" stroke="#8A817A" strokeWidth={9} fill="none" /></svg>
        {([["Quý II đạt\nkế hoạch", "Doanh thu\ntheo kênh"], ["TikTok Shop\ngiảm 18%", "Doanh thu\ntheo vùng"], ["Đặt lại giá\nba combo", "Chi phí\nquảng cáo"]] as const).map(([a, z], i) => { const hl = muot(f, doc + 4 + i * 16, doc + 18 + i * 16, 0, 1), loi = ti(f, t10 + i * 4); return <Pop key={a} at={t8 + i * 7} kieu="treo" style={{ left: 104 + i * 582, top: 244 }}><div style={{ transform: `rotate(${Math.sin(f / 26 + i * 1.7) * 0.7}deg)`, transformOrigin: "50% 0" }}>
          {[0.16, 0.84].map((q) => <div key={q} style={{ ...box(548 * q - 10, -16, 20, 46, 3), borderRadius: 6, background: AMBER, boxShadow: "inset -6px 0 0 rgba(28,16,8,.18)" }} />)}
          <Man w={548} h={584}><div style={{ ...box(28, 34, 492, 176), borderRadius: 18, background: C.acc, opacity: 1 - loi * 1, transform: `scaleX(${hl})`, transformOrigin: "0 50%" }} /><div style={{ ...box(28, 34, 492, 176), borderRadius: 18, background: "#E7E2DC", opacity: loi }} />
            <div style={{ ...box(38, 34, 472, 176), display: "grid", placeItems: "center", textAlign: "center", whiteSpace: "pre-line", ...TO(66, pha(f, doc + 10 + i * 16, C.ink, "#fff")), lineHeight: 1.12, opacity: 1 - ti(f, t10 + i * 4, 6) }}>{a}</div><div style={{ ...box(38, 34, 472, 176), display: "grid", placeItems: "center", textAlign: "center", whiteSpace: "pre-line", ...TO(66, "#78716C"), lineHeight: 1.12, opacity: muot(f, t10 + 5 + i * 4, t10 + 13 + i * 4, 0, 1) }}>{z}</div>
            <div style={{ ...box(64, 262, 420) }}><Mini t={[5, 6, 9][i]} /></div><div style={{ ...box(28, 230) }}><RemLa w={492} h={322} k={muot(f, w(b, 8, "che") + i * 5, w(b, 8, "che") + 24 + i * 5, 0, 1)} /></div></Man>
        </div></Pop>; })}
        {[0, 1].map((i) => <Khi key={i} tu={t9 + 4 + i * 7} den={t10}><svg width={120} height={120} viewBox="0 0 120 120" style={box(620 + i * 582, 306, 120, 120, 4)}><circle cx={60} cy={60} r={54} fill={EMERALD} /><circle cx={60} cy={60} r={54} fill="none" stroke="#fff" strokeWidth={7} /><path d="M34 60 H82 M64 40 L84 60 L64 80" stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></Khi>)}
        <Khi den={t10}><Dau at={w(b, 9, "thì")} x={800} y={560} size={130} c={C.ok} goc={-6}>ỔN</Dau></Khi>
        <Dau at={w(b, 10, "làm")} x={668} y={572} size={110} goc={-7}>LÀM LẠI</Dau>
      </Phase>
    </>
  );
};

/* ---------- 03. Sân khấu ba hồi, màn nhung khép mở giữa các hồi ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), tut = w(b, 5, "tụt"), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), mk = w(b, 8, "marketing"), du = w(b, 8, "duyệt");
  const khep = (t: number) => muot(f, t - 13, t - 2, 0, 1) * muot(f, t + 1, t + 16, 1, 0), dong = Math.max(muot(f, t1 - 2, t1 + 16, 1, 0), khep(t4), khep(t7)), sx = 0.15 + 0.86 * dong;
  const cao = 110 + 150 * swing(f, t2 + 6, 12, 80), v = Math.round(muot(f, tut, tut + 26, 400, 328)), day = ti(f, t6, 12);
  const man = (phai: boolean) => <div style={{ ...box(phai ? 960 : 100, 240, 860, DAT0 - 240, 5), transform: `scaleX(${sx})`, transformOrigin: phai ? "100% 0" : "0 0" }}><svg width={860} height={596} viewBox="0 0 860 610" preserveAspectRatio="none" style={{ display: "block" }}><path d={`M0 0 H860 V594 ${Array.from({ length: 10 }, (_, i) => `Q${860 - i * 86 - 43} ${i % 2 ? 604 : 616} ${860 - (i + 1) * 86} 594`).join(" ")}Z`} fill="#C81E3A" />{Array.from({ length: 10 }, (_, i) => <React.Fragment key={i}><rect x={i * 86 + 54} width={32} height={600} fill="#1C1008" opacity={0.2} /><rect x={i * 86 + 14} width={13} height={596} fill="#fff" opacity={0.16} /></React.Fragment>)}</svg></div>;
  return (
    <>
      <Pop at={0} kieu="moc" style={{ left: 100, top: 224 }}><svg width={1720} height={DAT0 - 218} viewBox="0 0 1720 632" preserveAspectRatio="none" style={{ display: "block" }}><defs><clipPath id="sk"><rect y={16} width={1720} height={610} /></clipPath></defs><g clipPath="url(#sk)"><rect y={16} width={1720} height={560} fill="#FBEFE2" /><path d="M560 16 L300 600 H1420 L1160 16Z" fill="#FFF9DB" opacity={0.85} /><rect y={566} width={1720} height={60} fill="#B7793C" /><rect y={566} width={1720} height={8} fill="#fff" opacity={0.3} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${860 + (i - 5) * 150} 574 L${860 + (i - 5) * 176} 626`} stroke="#1C1008" strokeOpacity={0.18} strokeWidth={4} />)}</g><rect width={1720} height={22} rx={11} fill="#D97706" /><rect x={10} y={3} width={1700} height={6} rx={3} fill="#fff" opacity={0.4} /></svg></Pop>
      <Dau0 at={0} size={92} base={<>Câu chuyện có <Acc>ba hồi</Acc></>} steps={[[t8, <>Việc gì, ai làm, <Acc c="#047857">bao giờ xong</Acc></>], [t7 - 2, <>Hồi 3: <Acc c="#047857">đề xuất</Acc></>], [t6, <>Cả phòng <Acc c={C.bad}>ngồi thẳng dậy</Acc></>], [t5, <>Riêng TikTok Shop <Acc c={C.bad}>tụt 18%</Acc></>], [t4 - 2, <>Hồi 2: <Acc c={C.bad}>cái lệch</Acc></>], [t3, <>Cả phòng <Acc>đứng chung một chỗ</Acc></>], [t2, <>Cả quý <Acc>đạt kế hoạch</Acc></>], [t1, <>Hồi 1: <Acc>bối cảnh</Acc></>]]} />
      {man(false)}{man(true)}
      <Khi den={t1} style={{ zIndex: 6 }}>{[SKY, C.bad, EMERALD].map((c, i) => <Pop key={c} at={4 + i * 7} kieu="xoay" style={{ left: 400 + i * 400, top: 380 }}><svg width={320} height={320} viewBox="0 0 320 320"><circle cx={160} cy={160} r={152} fill="#FBBF24" /><circle cx={160} cy={160} r={126} fill={c} /><path d="M52 190 A126 126 0 0 0 268 190 A114 114 0 0 1 52 190Z" fill="#1C1008" opacity={0.18} /><path d="M66 112 A106 106 0 0 1 124 62" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.5} /><text x={160} y={222} textAnchor="middle" style={{ font: `800 180px ${DISPLAY}` }} fill="#fff">{i + 1}</text></svg></Pop>)}</Khi>
      {/* hồi 1: bục dâng lên chạm vạch kế hoạch, cả phòng bước lên một bục */}
      <Khi tu={t1 - 2} den={t4 - 1} d={1}>
        <div style={box(560, DAT0 - 20 - cao, 1080, cao)}><svg width={1080} height={cao} style={{ display: "block" }}><rect width={1080} height={cao} rx={18} fill={SKY} /><rect width={1080} height={26} rx={13} fill="#fff" opacity={0.35} /><rect x={900} width={180} height={cao} rx={18} fill="#1C1008" opacity={0.1} /><rect y={cao - 22} width={1080} height={22} rx={11} fill="#1C1008" opacity={0.14} /></svg><div style={{ position: "absolute", inset: 0, top: 12, display: "grid", placeItems: "center", ...TO(76, "#fff") }}><Swap at={t1} base="Quý II" steps={[[t2 + 10, "đạt 100% kế hoạch"]]} /></div></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: muot(f, t3 - 8, t3 + 2, 1, 0) }}><path d={`M480 ${DAT0 - 280} H1640`} stroke={AMBER} strokeWidth={9} strokeDasharray="26 18" strokeLinecap="round" /></svg>
        <Khi den={t3 + 2}><Chu at={t1 + 10} x={1100} y={472} w={600} size={64} c="#B45309">vạch kế hoạch</Chu></Khi>
        <Ng at={t1 - 2} x={228} y={DAT0 - 20 - 330} size={330} shirt={SKY} look="bob" mood="neutral" moc={[[t2 + 10, "happy"]]} />
        {([[SEP, "short", true], [EMERALD, "long", false], [AMBER, "short", false], [C.acc, "glasses", false]] as const).map(([c, l, tie], i) => <Ng key={c} at={t3 + 4 + i * 6} x={610 + i * 246} y={DAT0 - 280 - 270} size={270} shirt={c} look={l} tie={tie} mood="happy" />)}
      </Khi>
      {/* hồi 2: khối giá trị mỗi đơn tụt, hàng ghế đang ngả ra thì ngồi thẳng dậy */}
      <Khi tu={t4 - 1} den={t7 - 1} d={1}>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><rect x={330} y={DAT0 - 20 - 420} width={380} height={420} rx={22} fill="#E9DCCB" /><rect x={330} y={DAT0 - 20 - 420} width={380} height={420} rx={22} fill="none" stroke="#B8A78F" strokeWidth={6} strokeDasharray="20 14" /></svg>
        <div style={{ ...box(330, DAT0 - 20 - v * 1.05, 380, v * 1.05) }}><CotTo id="gt" w={380} h={v * 1.05} c={pha(f, tut, C.acc, C.bad, 16)} /><div style={{ ...box(0, 40, 380), textAlign: "center", ...TO(116, "#fff"), fontVariantNumeric: "tabular-nums" }}>{v}k<div style={{ fontSize: 60, lineHeight: 1.1, marginTop: 6 }}>giá trị<br />mỗi đơn</div></div></div>
        {[[C.acc, "glasses", 850, false], [SEP, "short", 1112, true], [EMERALD, "long", 1374, false]].map(([c, l, x, tie], i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${(1 - day) * 62 - Math.sin(Math.min(1, Math.max(0, (f - t6) / 16)) * 3.14) * 22}px) rotate(${(1 - day) * (i - 1.4) * 8}deg)`, transformOrigin: `${(x as number) + 150}px 800px` }}><Ng at={t4 - 1} x={x as number} y={376} size={318} shirt={c as string} look={l as "short"} tie={tie as boolean} mood="blank" moc={[[t6, i === 1 ? "worried" : "neutral"]]} /></div>)}
        <svg width={860} height={176} style={box(810, DAT0 - 196)}><rect width={860} height={176} rx={16} fill="#8A5527" /><rect width={860} height={40} rx={14} fill="#B7793C" /><rect x={14} y={6} width={832} height={8} rx={4} fill="#fff" opacity={0.35} /><rect y={150} width={860} height={26} rx={13} fill="#1C1008" opacity={0.16} /></svg>
      </Khi>
      {/* hồi 3: ba combo, người nhận, tờ lịch */}
      <Khi tu={t7 - 1} d={1}>
        <Ng at={t7 - 1} x={760} y={DAT0 - 20 - 430} size={430} shirt={C.acc} look="glasses" mood="neutral" moc={[[mk, "happy"]]} raise={nhac(f, mk)} />
        {[0, 1, 2].map((i) => { const at = t8 + 2 + i * 6, x = 272 + (i === 2 ? 118 : i * 236), y = DAT0 - 20 - 222 - (i === 2 ? 200 : 0); return <React.Fragment key={i}><Roi at={at} x={x} y={y} cao={90}><Qua size={226} /></Roi><Pop at={at + 14} kieu="treo" style={{ left: x + 66, top: y + 98, zIndex: 3 }}><div style={{ transform: `rotate(${-8 + Math.sin(f / 12 + i) * 4}deg)`, transformOrigin: "10% 50%" }}><Mac size={160} chu="giá" c={EMERALD} /></div></Pop></React.Fragment>; })}
        <Chu at={mk + 2} x={966} y={724} w={420} size={58}><Sang c={C.accInk} size={58}>marketing</Sang></Chu>
        <Pop at={du} kieu="treo" style={{ left: 1262, top: 318 }}><div style={{ position: "relative", width: 390, height: 440, borderRadius: 30, background: "#fff", boxShadow: "0 20px 36px -16px rgba(28,16,8,.5)" }}><div style={{ height: 118, borderRadius: "30px 30px 0 0", background: C.bad, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.14)", textAlign: "center", ...TO(62, "#fff"), lineHeight: "108px" }}>duyệt trước</div>{[0.22, 0.78].map((q) => <div key={q} style={{ ...box(390 * q - 10, -24, 20, 58), borderRadius: 10, background: "#A8A29E" }} />)}<div style={{ textAlign: "center", ...TO(122, C.ink), lineHeight: 1.06, marginTop: 26 }}>thứ<br />Sáu</div></div></Pop>
      </Khi>
      <Note top={862}>tình huống & số minh hoạ</Note>
    </>
  );
};

/* ---------- 04. Ghế ba chân · bong bóng lời chúc · cần gạt · tủ phụ lục · cắt dải slide ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), chan = [w(b, 1, "việc"), w(b, 1, "người"), w(b, 1, "hạn")], nang = swing(f, chan[0], 12, 120), t2 = s(b, 2), t3 = s(b, 3), no = s(b, 4) - 4, bua = w(b, 4, "bữa"), t4 = s(b, 5), t5 = s(b, 6), t6 = s(b, 7), gat = w(b, 7, "sửa"), t7 = s(b, 8), t8 = s(b, 9), t9 = s(b, 10), vang = s(b, 11), t10 = s(b, 12), cat = w(b, 12, "dám") + 4;
  const g = muot(f, gat - 2, gat + 18, 0, 1), G: GocTay = [-10 + 20 * g, -50 + 55 * g], [hx, hy] = namTay(1, G), HX = 760 + hx * 420, HY = DAT0 - 420 + hy * 420, PX = 1452, PY = 664;
  const to = muot(f, w(b, 2, "chúng"), w(b, 2, "giá") + 6, 0.12, 1), tan = Math.min(1, Math.max(0, (f - no) / 12));
  const mo = Math.max(muot(f, t8 - 8, t8 + 4, 0, 1) * muot(f, t9 - 14, t9 - 5, 1, 0), muot(f, t9, t9 + 12, 0, 1) * muot(f, vang, vang + 14, 1, 0));
  const kep = f < cat - 14 ? 1 : f < cat ? 1 : muot(f, cat, cat + 5, 1, 0), roi = Math.max(0, f - cat - 5), yR = Math.min(DAT0 - 160 - 252, 0.9 * roi * roi), GK: GocTay = [-45, -80], [kx, ky] = namTay(muot(f, t10, t10 + 10, 0, 1), GK);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Để ý <Acc>câu cuối</Acc></>} steps={[[chan[0], <>Đủ <Acc c="#047857">ba chân</Acc> mới đứng vững</>]]} />
        {(["việc\ncụ thể", "người\nlàm", "hạn\nchót"] as const).map((t, i) => <Pop key={t} at={chan[i]} kieu="moc" style={{ left: 190 + i * 370, top: 440 }}><div style={{ position: "relative", width: 260, height: DAT0 - 440 }}><svg width={260} height={DAT0 - 440} viewBox="0 0 260 396" preserveAspectRatio="none" style={{ display: "block" }}><path d="M0 0 H260 L236 380 Q235 396 220 396 H40 Q25 396 24 380Z" fill={[SKY, C.acc, AMBER][i]} /><path d="M200 0 H260 L236 380 Q235 396 220 396 H186Z" fill="#1C1008" opacity={0.15} /><path d="M26 40 L42 350" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.4} /></svg><div style={{ position: "absolute", inset: 0, top: 20, display: "grid", placeItems: "center", textAlign: "center", whiteSpace: "pre-line", ...TO(74, "#fff"), lineHeight: 1.05 }}>{t}</div></div></Pop>)}
        <Pop at={0} kieu="xoay" style={{ left: 120, top: 262, zIndex: 3 }}><div style={{ position: "relative", width: 1140, height: 186, borderRadius: 40, background: "#B7793C", boxShadow: "inset 0 -34px 0 rgba(28,16,8,.18), inset 0 12px 0 rgba(255,255,255,.3)", transformOrigin: "200px 186px", transform: `translateY(${388 * (1 - nang)}px) rotate(${25.3 * muot(f, chan[0] + 2, chan[0] + 14, 0, 1) * muot(f, chan[1], chan[1] + 11, 1, 0) + Math.sin((f - chan[1]) / 5) * 1.3 * muot(f, chan[1] + 8, chan[1] + 14, 0, 1) * muot(f, chan[2] - 2, chan[2] + 8, 1, 0)}deg)`, textAlign: "center", ...TO(92, "#fff"), lineHeight: "160px" }}>Đặt lại giá ba combo</div></Pop>
        <Ng at={2} x={1390} size={420} shirt={SEP} tie mood="neutral" moc={[[chan[2], "happy"]]} raise={nhac(f, chan[2])} />
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Còn câu này…</>} steps={[[t3, <>Đó là <Acc>lời chúc</Acc></>]]} />
        <Ng at={t2} x={110} size={440} shirt={SKY} look="bob" mood="happy" raise={nhac(f, bua - 4)} />
        <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - tan, transform: `translate(${930 + (1 - to) * -420}px, ${486 + (1 - to) * 150 + Math.sin(f / 15) * 12}px) scale(${to * (1 + tan * 0.16)})` }}><svg width={860} height={520} viewBox="-430 -260 860 520" style={{ position: "absolute", left: -430, top: -260, overflow: "visible" }}><defs><radialGradient id="bbx" cx="42%" cy="38%"><stop offset="0.55" stopColor="#E0F2FE" stopOpacity={0.75} /><stop offset="0.86" stopColor="#DDD6FE" stopOpacity={0.9} /><stop offset="1" stopColor="#F9A8D4" /></radialGradient></defs><ellipse rx={420} ry={250} fill="url(#bbx)" /><path d="M-330 -90 Q-280 -190 -130 -220" stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.95} /><path d="M250 176 Q320 130 350 62" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.8} /><circle cx={-364} cy={-20} r={12} fill="#fff" /></svg><div style={{ position: "absolute", left: -350, top: -150, width: 700, height: 300, display: "grid", placeItems: "center", textAlign: "center", ...TO(88, C.accInk), lineHeight: 1.08 }}>nên cân nhắc<br />tối ưu giá…</div></div>
        {tan > 0 && tan < 1 && <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: 1 - tan * tan }}>{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283, R = 1 + tan * 0.35; return <circle key={i} cx={930 + Math.cos(a) * 420 * R} cy={486 + Math.sin(a) * 250 * R + tan * tan * 40} r={15 * (1 - tan * 0.6)} fill={[SKY, C.acc, "#F472B6"][i % 3]} />; })}</svg>}
        <Ng at={t2 + 4} x={1400} size={400} shirt={SEP} tie mood="neutral" moc={[[t3, "blank"], [bua + 4, "happy"], [bua + 44, "blank"]]} />
        {/* "bữa nào": lịch cứ lật mà hai ly cà phê vẫn để không */}
        <Khi tu={no + 6}><Pop at={no + 6} kieu="moc" style={{ left: 640, top: 640 }}><svg width={700} height={196} style={{ display: "block" }}><path d="M70 40 L40 196 M630 40 L660 196" stroke="#8A5527" strokeWidth={26} strokeLinecap="round" /><rect width={700} height={44} rx={18} fill="#B7793C" /><rect x={18} y={7} width={664} height={8} rx={4} fill="#fff" opacity={0.35} /></svg></Pop>
          {[660, 1150].map((x, i) => <Pop key={x} at={no + 9 + i * 3} kieu="moc" style={{ left: x, top: 640 - 118 }}><svg width={176} height={120} viewBox="0 0 176 120" style={{ display: "block", overflow: "visible", transform: i ? undefined : "scaleX(-1)" }}><path d="M118 34 H142 a24 24 0 0 1 0 50 H112" fill="none" stroke="#E7E5E4" strokeWidth={13} /><path d="M20 16 H124 L112 100 Q110 110 98 110 H46 Q34 110 32 100Z" fill="#fff" stroke="#D6D3D1" strokeWidth={4} /><path d="M98 16 H124 L112 100 Q110 110 98 110 H84Z" fill="#1C1008" opacity={0.1} /><ellipse cx={72} cy={17} rx={52} ry={11} fill="#E7E5E4" /><ellipse cx={72} cy={19} rx={42} ry={7} fill="#A8A29E" /><rect x={4} y={108} width={136} height={12} rx={6} fill="#D6D3D1" /></svg></Pop>)}
          <Pop at={no + 8} kieu="moc" style={{ left: 840, top: 326 }}><div style={{ position: "relative", width: 300, height: 314 }}>{(() => { const M = [1, 3, 5, 8, 10, 12], T = (i: number) => bua + 12 + i * 8, i0 = Math.min(5, M.filter((_, i) => f >= T(i) + 8).length); return [Math.min(5, i0 + 1), i0].map((m, lop) => { const g = lop && i0 < 5 ? muot(f, T(i0), T(i0) + 8, 0, 1) : 0; return <div key={lop} style={{ ...box(0, 0, 300, 314), background: "#fff", borderRadius: 26, border: "4px solid #E2DDD7", boxSizing: "border-box", transform: `scaleY(${1 - g})`, transformOrigin: "50% 0", overflow: "hidden" }}><div style={{ height: 104, background: C.bad, textAlign: "center", ...TO(60, "#fff"), lineHeight: "98px" }}>Tháng</div><div style={{ textAlign: "center", ...TO(156), lineHeight: "196px" }}>{M[m]}</div></div>; }); })()}{[0.24, 0.76].map((q) => <div key={q} style={{ ...box(300 * q - 9, -20, 18, 48), borderRadius: 9, background: "#A8A29E" }} />)}</div></Pop></Khi>
        <Khi tu={bua - 2}><Bong at={bua - 2} x={240} y={226} size={58}>Bữa nào cà phê nha!</Bong></Khi>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Gắn vào thứ <Acc>điều khiển được</Acc></>} steps={[[t6, <>Giá combo <Acc c="#047857">sửa được ngay</Acc></>], [t5, <>Quý trước thì <Acc c={C.bad}>đã rồi</Acc></>]]} />
        <div style={{ position: "absolute", inset: 0, opacity: ti(f, t5, 12) }}><Roi at={t5} x={104} y={384} cao={110} d={16}><svg width={580} height={452} viewBox="0 0 580 452" style={{ display: "block", overflow: "visible" }}><ellipse cx={290} cy={450} rx={290} ry={9} fill="#1C1008" opacity={0.15} /><path d="M24 452 L10 150 Q14 60 96 34 L250 6 Q360 -8 460 34 Q560 74 566 180 L556 452Z" fill="#A39A91" /><path d="M450 30 Q560 74 566 180 L556 452 H440 Q490 240 450 30Z" fill="#1C1008" opacity={0.16} /><path d="M60 120 Q80 74 160 56" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.45} /><path d="M10 330 L70 350 L96 420 M530 300 L484 330 L496 380 M330 4 L346 50 L318 78" stroke="#6B635C" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />{["Doanh thu", "quý trước"].map((t, i) => <React.Fragment key={t}><text x={286} y={222 + i * 98} textAnchor="middle" style={{ font: `800 90px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff" opacity={0.5}>{t}</text><text x={284} y={219 + i * 98} textAnchor="middle" style={{ font: `800 90px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#4A443F">{t}</text></React.Fragment>)}</svg></Roi></div>
        <Pop at={t4} kieu="moc" style={{ left: 1400, top: 452 }}><svg width={420} height={384} viewBox="0 0 420 384" style={{ display: "block" }}><rect width={420} height={384} rx={34} fill={C.acc} /><path d="M330 0 H386 a34 34 0 0 1 34 34 V350 a34 34 0 0 1 -34 34 H330Z" fill="#1C1008" opacity={0.15} /><path d="M40 20 H290" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /><rect x={96} y={74} width={284} height={176} rx={20} fill="#1E1B2E" /><rect y={342} width={420} height={42} rx={21} fill="#1C1008" opacity={0.18} />{[0, 1, 2].map((i) => <circle key={i} cx={176 + i * 62} cy={300} r={18} fill={[ROSE, AMBER, EMERALD][i]} opacity={i === 2 ? 0.3 + 0.7 * g : 1 - 0.65 * g} />)}</svg><div style={{ ...box(96, 74, 284, 176), display: "grid", placeItems: "center", textAlign: "center", ...TO(74, "#A7F3D0"), lineHeight: 1.05 }}>giá<br />combo</div></Pop>
        <Pop at={t4 + 5} kieu="moc" style={{ left: 1540, top: 262 }}><Qua size={194} /></Pop>
        <div style={{ position: "absolute", left: 1626, top: 340, zIndex: 3, opacity: ti(f, t4 + 12) }}><div style={{ transform: `scaleX(${Math.cos(g * Math.PI)})` }}><div style={{ transform: g > 0.5 ? "scaleX(-1)" : undefined }}><Mac size={190} chu={g > 0.5 ? "giá mới" : "giá cũ"} c={g > 0.5 ? EMERALD : "#8A817A"} /></div></div></div>
        {/* cần gạt: đầu cần luôn nằm trong nắm tay */}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t4 + 8) }}><path d={`M${PX} ${PY} L${HX} ${HY}`} stroke="#57504A" strokeWidth={24} strokeLinecap="round" /><path d={`M${PX} ${PY - 5} L${HX} ${HY - 5}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /><circle cx={PX} cy={PY} r={34} fill="#292524" /><circle cx={PX} cy={PY} r={14} fill="#A8A29E" /><circle cx={HX - (PX - HX) * 0.14} cy={HY - (PY - HY) * 0.14} r={29} fill={ROSE} /><circle cx={HX - (PX - HX) * 0.14 - 8} cy={HY - (PY - HY) * 0.14 - 9} r={8} fill="#fff" opacity={0.5} /></svg>
        <Ng at={t4} x={760} size={420} shirt={SKY} look="bob" mood="neutral" moc={[[t5, "worried"], [t6, "neutral"], [gat + 12, "happy"]]} cam={muot(f, t4 + 4, t4 + 14, 0, 1)} camG={G} z={2} />
      </Phase>
      <Phase from={t7} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Mười mấy slide <Acc>còn lại?</Acc></>} steps={[[t9, <>Ai hỏi <Acc c="#047857">thì mở</Acc></>], [t8, <>Cho vào <Acc>phụ lục</Acc></>]]} />
        <Pop at={t7} kieu="moc" style={{ left: 1180, top: 330 }}><svg width={560} height={506} viewBox="0 0 560 506" style={{ display: "block", overflow: "visible" }}><rect width={560} height={506} rx={22} fill="#64748B" /><path d="M470 0 H538 a22 22 0 0 1 22 22 V484 a22 22 0 0 1 -22 22 H470Z" fill="#1C1008" opacity={0.16} /><rect x={14} y={8} width={440} height={9} rx={4} fill="#fff" opacity={0.4} /><rect x={30} y={34} width={500} height={196} rx={12} fill="#1E293B" /><rect x={30} y={262} width={500} height={206} rx={16} fill="#94A3B8" /><rect x={30} y={438} width={500} height={30} rx={14} fill="#1C1008" opacity={0.14} /><rect x={200} y={374} width={160} height={28} rx={14} fill="#475569" /><rect x={190} y={290} width={180} height={58} rx={10} fill="#fff" opacity={0.6} /></svg></Pop>
        {Array.from({ length: 17 }, (_, i) => { const at = t8 - 2 + i * 0.95, u = muot(f, at, at + 15, 0, 1), x0 = 104 + (i % 5) * 204, y0 = 244 + Math.floor(i / 5) * 146; return u >= 1 || f < t7 + i ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transformOrigin: "0 0", opacity: ti(f, t7 + i, 6), transform: `translate(${x0 + (1330 - x0) * u}px, ${y0 + (430 - y0) * u - Math.sin(u * 3.14) * 90}px) scale(${1 - 0.15 * u}) rotate(${Math.sin(i * 2.1) * 3}deg)` }}><Thumb i={i + 2} size={192} /></div>; })}
        {f >= t9 && <div style={{ position: "absolute", left: 1290, top: 0, zIndex: 2, transform: `translateY(${250 + 200 * (1 - swing(f, t9 + 6, 12, 110)) + muot(f, vang, vang + 12, 0, 96)}px)`, opacity: ti(f, t9 + 5, 5) * muot(f, vang + 8, vang + 13, 1, 0) }}><Thumb i={5} size={340} /></div>}
        {/* mặt ngăn kéo trên: kéo ra thì hạ thấp và to lên */}
        <Pop at={t7} kieu="moc" style={{ left: 1180, top: 330, width: 560, height: 506, zIndex: 3 }}><div style={{ ...box(30, 34, 500, 196), transform: `translateY(${mo * 78}px) scale(${1 + mo * 0.09}, ${1 - mo * 0.05})`, transformOrigin: "50% 100%" }}><svg width={500} height={196} style={{ display: "block" }}><rect width={500} height={196} rx={16} fill="#A9B6C7" /><rect y={164} width={500} height={32} rx={14} fill="#1C1008" opacity={0.16} /><rect x={14} y={8} width={400} height={8} rx={4} fill="#fff" opacity={0.5} /><rect x={170} y={134} width={160} height={28} rx={14} fill="#475569" /><rect x={90} y={26} width={320} height={92} rx={12} fill="#fff" /></svg><div style={{ ...box(90, 26, 320, 92), textAlign: "center", ...TO(66, C.ink), lineHeight: "86px" }}>Phụ lục</div></div></Pop>
        {f >= t8 + 12 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${muot(f, vang + 2, vang + 26, 0, -760)}px, ${-Math.abs(Math.sin(f / 4.4)) * 12 * ti(f, vang + 2, 5)}px)` }}><Ng at={t8 + 14} x={250} size={440} shirt={SEP} tie mood="neutral" moc={[[vang - 4, "blank"]]} raise={nhac(f, t9, vang - 6)} /></div>}
        {/* không ai hỏi: mèo ngủ trên nóc tủ, bụi cỏ lăn qua */}
        <Khi tu={vang + 4}><Pop at={vang + 4} kieu="moc" style={{ left: 1240, top: 216 }}><svg width={300} height={116} viewBox="0 0 300 116" style={{ display: "block", overflow: "visible" }}><path d="M250 100 Q306 96 292 62 Q286 48 276 58" stroke="#D97706" strokeWidth={18} strokeLinecap="round" fill="none" /><path d={`M60 116 Q40 ${44 - Math.sin(f / 11) * 4} 150 ${36 - Math.sin(f / 11) * 5} Q276 ${40 - Math.sin(f / 11) * 4} 268 116Z`} fill="#F59E0B" /><path d="M150 38 Q160 58 150 74 M190 42 Q202 60 194 78 M226 56 Q236 70 230 84" stroke="#B45309" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.7} /><path d="M20 60 L22 22 L50 42 Q66 38 82 42 L110 22 L112 60 Q118 112 66 114 Q14 112 20 60Z" fill="#FBBF24" /><path d="M36 78 q9 8 18 0 M78 78 q9 8 18 0" stroke="#292524" strokeWidth={5} strokeLinecap="round" fill="none" /><path d="M61 88 h10 l-5 6Z" fill="#F43F5E" /><path d="M56 40 V54 M66 38 V56 M76 40 V54" stroke="#B45309" strokeWidth={6} strokeLinecap="round" /></svg></Pop></Khi>
        {f >= vang + 6 && (() => { const u = Math.min(1, (f - vang - 6) / 46), x = -160 + 1290 * u, n = Math.abs(Math.sin(u * Math.PI * 3.5)) * 78 * (1 - u * 0.6); return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${x}px, ${DAT0 - 176 - n}px) rotate(${(1290 * u) / 88 * 57.3}deg)`, transformOrigin: "88px 88px" }}><svg width={176} height={176} viewBox="-88 -88 176 176" style={{ display: "block", overflow: "visible" }}><g fill="none" stroke="#A8703A" strokeWidth={5} strokeLinecap="round">{Array.from({ length: 11 }, (_, i) => <ellipse key={i} rx={82 - (i % 3) * 9} ry={30 + (i * 17) % 46} transform={`rotate(${i * 33})`} stroke={i % 3 ? "#B7793C" : "#8A5527"} />)}</g></svg></div>; })()}
        <Khi tu={t9 + 3} den={vang + 2}><Bong at={t9 + 4} x={700} y={330} size={60} duoi="trai">Cho xem<br />chi tiết?</Bong></Khi>
      </Phase>
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={92} base={<>Khó nhất không phải <Acc>làm thêm</Acc></>} steps={[[w(b, 12, "mà"), <>…mà là <Acc c={C.bad}>dám cắt</Acc></>]]} />
        <svg width={1920} height={300} style={{ position: "absolute", left: 0, top: 0 }}><path d="M40 244 H1880" stroke="#8A817A" strokeWidth={9} /></svg>
        {[0, 1].map((p) => <div key={p} style={{ position: "absolute", left: 0, top: 0, transform: p ? `translate(${Math.min(roi, 20) * 1.2}px, ${yR}px) rotate(${Math.min(2.2, roi * 0.2) * muot(f, cat + 24, cat + 32, 1, 0)}deg)` : undefined, transformOrigin: "1400px 330px" }}>{Array.from({ length: p ? 3 : 3 }, (_, j) => { const i = p * 3 + j, at = i < 4 ? t10 + i * 2 : w(b, 12, "làm") + (i - 4) * 9, x = 104 + i * 288; return <Pop key={i} at={at} kieu="xoay" style={{ left: x, top: 252 }}><div style={{ position: "relative", width: 280, height: 170, background: i < 3 ? C.acc : "#A8A29E", borderRadius: 14, boxShadow: "inset 0 -10px 0 rgba(28,16,8,.16)" }}><div style={box(12, 8)}><Thumb i={i * 2} size={256} style={{ height: 146, boxShadow: "none" }} /></div></div></Pop>; })}</div>)}
        {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ ...box(148 + Math.floor(i / 2) * 288 + (i % 2) * 176, 226, 18, 46, 3), borderRadius: 6, background: AMBER, opacity: ti(f, t10 + i * 2) }} />)}
        {(() => { const X = 568 + kx * 410, Y = DAT0 - 410 + ky * 410, r = 24 * kep; return <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t10 + 4), overflow: "visible" }}><g transform={`translate(${X} ${Y})`}>{[-1, 1].map((d) => <g key={d} transform={`translate(0 -78) rotate(${d * r * 0.72})`}><path d={`M${-d * 15} 8 L${d * 5} -246 Q${d * 22} -200 ${d * 20} 8Z`} fill={d > 0 ? "#CBD5E1" : "#94A3B8"} /><path d={`M${-d * 2} 0 L${-d * 24} 44`} stroke={C.acc} strokeWidth={22} strokeLinecap="round" /><ellipse cx={-d * 38} cy={80} rx={34} ry={42} fill="none" stroke={C.acc} strokeWidth={20} /></g>)}<circle cy={-78} r={12} fill="#57504A" /></g></svg>; })()}
        <Ng at={t10} x={568} size={410} shirt={SKY} look="bob" mood="worried" moc={[[cat + 4, "happy"]]} cam={muot(f, t10, t10 + 10, 0, 1)} camG={GK} z={5} />
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const edit = s(b, 4), typed = "TikTok Shop giảm 18% vì giá trị mỗi đơn";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Mid at={0} top={170} size={46}>Một đêm trước buổi họp</Mid>
        <div style={{ position: "absolute", left: 260, top: 330, width: 1400, height: 130, borderRadius: 26, overflow: "hidden", display: "flex", font: `700 38px ${FONT}` }}>
          <div style={{ width: `${lerp(f, 8, w(b, 0, "kiệt"), 0, 86)}%`, background: "#78716C", color: "#fff", display: "grid", placeItems: "center", whiteSpace: "nowrap" }}>gộp số, ráp lại, kiểm tra khớp</div>
          <div style={{ flex: 1, background: C.accSoft }} />
        </div>
        <Pop at={w(b, 0, "kiệt")} style={{ left: 1300, top: 490, width: 420, textAlign: "center", font: `700 34px ${FONT}`, color: C.accInk }}>còn chút xíu để kể chuyện</Pop>
        <Pop at={6} style={{ left: 260, top: 520 }}><Person size={240} shirt={SKY} mood="worried" /></Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 2) - 2}><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 380, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={120} /></Pop></Phase>
      <Phase from={s(b, 2)} to={edit - 2}>
        <Pop at={s(b, 2)} style={{ left: 330, top: 130, width: 1260 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 32 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu TikTok Shop quý này so với quý trước, tách theo số đơn và giá trị mỗi đơn</UserBubble></div>
              <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "26px 32px" }}>
                <div style={{ display: "flex", gap: 24 }}>
                  {([["Doanh thu", "1,64 tỷ", "▼ 18%", C.bad, 0.82], ["Số đơn", "5.000", "0%", C.ink3, 1], ["Giá trị mỗi đơn", "328k", "▼ 18%", C.bad, 0.82]] as [string, string, string, string, number][]).map(([t, v, d, c, r], i) => (
                    <div key={t} style={{ flex: 1 }}><div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>{t}</div><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em", margin: "4px 0" }}>{v}</div><div style={{ font: `700 28px ${FONT}`, color: c }}>{d}</div>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 190, marginTop: 18 }}>{[1, r].map((h, q) => <div key={q} style={{ width: 90, borderRadius: 10, background: q ? (r < 1 ? C.acc : "#A8A29E") : "#D6D3D1", height: 185 * h * lerp(f, s(b, 3) + 8 + i * 6 + q * 6, s(b, 3) + 28 + i * 6 + q * 6, 0, 1) }} />)}</div>
                      <div style={{ display: "flex", gap: 16, font: `500 22px ${FONT}`, color: C.ink3, marginTop: 8 }}><span style={{ width: 90, textAlign: "center" }}>Quý I</span><span style={{ width: 90, textAlign: "center" }}>Quý II</span></div></div>
                  ))}
                </div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={edit} to={s(b, 5) - 2}>
        <Pop at={edit} style={{ left: 180, top: 190, width: 920 }}>
          <AppWindow title="Widget" style={{ position: "relative" }}>
            <div style={{ padding: 36 }}>
              <div style={{ border: `3px solid ${C.acc}`, borderRadius: 14, padding: "0 22px", font: `700 36px/78px ${FONT}`, height: 78, whiteSpace: "nowrap" }}>{typed.slice(0, Math.floor(lerp(f, edit + 6, edit + 60, 0, typed.length)))}<span style={{ opacity: f % 24 < 12 ? 1 : 0, color: C.acc }}>|</span></div>
              <div style={{ marginTop: 34 }}><Bars W={840} H={310} focus={1} /></div>
            </div>
          </AppWindow>
        </Pop>
        <Arrow at={w(b, 4, "rồi")} x={1130} y={470} w={130} color={C.acc} />
        <Pop at={w(b, 4, "xuất")} style={{ left: 1300, top: 330, width: 440, textAlign: "center" }}><Card style={{ padding: 40 }}><Icon name="monitor" size={180} color="#EA580C" /><div style={{ font: `800 44px ${FONT}`, marginTop: 14 }}>PowerPoint</div><div style={{ font: `500 24px ${FONT}`, color: C.ink3, marginTop: 6 }}>.pptx · gói SME Growth trở lên</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        {([["Máy", "lấy số", "monitor", s(b, 5)], ["Bạn", "nghĩ xem nên nói gì với sếp", "", s(b, 6)]] as [string, string, string, number][]).map(([a, t, ic, at], i) => (
          <Pop key={a} at={at} style={{ left: 360, top: 240 + i * 270, width: 1200 }}><Card style={{ padding: "36px 50px", display: "flex", alignItems: "center", gap: 44, border: i ? `3px solid ${C.acc}` : undefined }}>{ic ? <Icon name="monitor" size={150} color="#78716C" /> : <Person size={150} shirt={SKY} mood="happy" />}<div><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>{a}</div><div style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></div></Card></Pop>
        ))}
      </Phase>
    </>
  );
};

/* ---------- 05. Che rồi đọc to · ba bậc thang · dữ liệu đỡ lưng quyết định ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), che = w(b, 0, "che"), doc = w(b, 0, "đọc"), t1 = s(b, 1), ket = w(b, 1, "kết"), san = w(b, 1, "bạn"), t2 = s(b, 2), t3 = s(b, 3), dl = w(b, 3, "có"), t4 = s(b, 4);
  const bac = [t1 + 6, w(b, 1, "một"), ket], buoc = bac.map((a) => muot(f, a + 2, a + 16, 0, 1)), qua = buoc[0] + buoc[1] + buoc[2], nhay = buoc.reduce((a, u) => a + Math.sin(u * Math.PI) * 64, 0);
  const nga = muot(f, t3 + 14, dl, 0, -13) + muot(f, dl + 2, dl + 18, 0, 13) * 1, cot = (i: number) => swing(f, dl - 2 + i * 3, 12, 120);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Trước khi trình, <Acc>che biểu đồ</Acc></>} steps={[[doc, <>Đọc to <Acc>các tiêu đề</Acc></>]]} />
        <Ng at={0} x={110} size={460} shirt={SKY} look="bob" mood="neutral" moc={[[doc, "happy"]]} chi={nhac(f, che - 4, doc)} />
        {[0, 1, 2].map((i) => { const p = ((f - doc) / 26 + i / 3) % 1; return f < doc ? null : <svg key={i} width={300} height={300} style={{ position: "absolute", left: 420, top: 520, opacity: Math.sin(p * 3.14) * ti(f, doc), overflow: "visible" }}><path d={`M${30 + p * 110} ${92 - p * 46} Q${62 + p * 150} 130 ${30 + p * 110} ${168 + p * 46}`} stroke={C.acc} strokeWidth={13} strokeLinecap="round" fill="none" /></svg>; })}
        <Pop at={0} kieu="moc" style={{ left: 760, top: 236 }}><Man w={1060} h={540} chan={60}><div style={{ ...box(34, 34, 992, 140), borderRadius: 20, background: C.acc, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16)", textAlign: "center", ...TO(80, "#fff"), lineHeight: "130px" }}>TikTok Shop giảm 18%</div><div style={box(34, 192)}><svg width={992} height={314}>{CH.map(([n, v, c], i) => <g key={n}><rect x={36 + i * 190} y={306 - v * 88} width={150} height={v * 88} rx={12} fill={c} /><rect x={156 + i * 190} y={306 - v * 88} width={30} height={v * 88} rx={10} fill="#1C1008" opacity={0.14} /></g>)}<path d="M10 308 H982" stroke="#A8A29E" strokeWidth={6} /></svg></div><div style={box(34, 188)}><RemLa w={992} h={318} k={muot(f, che, che + 26, 0, 1)} c="#8B5CF6" /></div></Man></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t1} to={t2 - 2}>
        <Dau0 at={t1} size={88} base={<>Kể được <Acc>một câu chuyện</Acc></>} steps={[[san, <>Bạn <Acc c="#047857">sẵn sàng rồi!</Acc></>], [ket, <>Kết bằng <Acc>việc cần làm</Acc></>]]} />
        <Dat y={DAT0} />
        {([["Quý II đạt\nkế hoạch", SKY], ["TikTok Shop\ngiảm 18%", ROSE], ["Đặt lại giá\nba combo", EMERALD]] as const).map(([t, c], i) => { const H = 192 + i * 88; return <Pop key={t} at={bac[i]} kieu="moc" style={{ left: 420 + i * 466, top: DAT0 - H }}><div style={{ position: "relative", width: 466, height: H }}><svg width={466} height={H} style={{ display: "block" }}><rect width={466} height={H} fill={c} /><rect width={466} height={20} fill="#fff" opacity={0.32} /><rect x={420} width={46} height={H} fill="#1C1008" opacity={0.13} /></svg><div style={{ ...box(0, 32, 440), whiteSpace: "pre-line", textAlign: "center", ...TO(64, "#fff"), lineHeight: 1.06 }}>{t}</div></div></Pop>; })}
        {(() => { const X = [110, 508, 974, 1440], Y = [0, 192, 280, 368], i = Math.min(2, Math.floor(qua)), u = qua - i, x = X[i] + (X[i + 1] - X[i]) * u, y = Y[i] + (Y[i + 1] - Y[i]) * u; return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${x}px, ${-y - nhay}px)` }}><Ng at={t1} x={0} y={DAT0 - 268} size={268} shirt={SKY} look="bob" mood="neutral" moc={[[san, "happy"]]} raise={nhac(f, san)} /></div>; })()}
        <GiayMau tu={san} tat={t2 + 30} n={34} />
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={96} base={<><Acc c={C.bad}>Đừng</Acc> trình dữ liệu</>} />
        <Ng at={t2} x={760} y={270} size={420} shirt={SEP} tie mood="worried" z={0} />
        {Array.from({ length: 20 }, (_, i) => { const h = i < 9 ? 0 : i < 16 ? 1 : 2, c = i - [0, 9, 16][h]; return <Roi key={i} at={t2 + i * 0.5} x={500 + h * 84 + c * 102} y={DAT0 - 128 - h * 60} cao={90} d={8} z={4 - h}><div style={{ transform: `rotate(${Math.sin(i * 3.1) * 40}deg)` }}><Mieng i={i} size={138} /></div></Roi>; })}
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={96} base={<>Trình <Acc>một quyết định</Acc></>} steps={[[dl, <>…có <Acc c="#047857">dữ liệu đỡ lưng</Acc></>]]} />
        {[0.42, 0.62, 0.86].map((h, i) => <div key={i} style={{ ...box(296 + i * 128, DAT0 - 560 * h, 124, 560 * h), transform: `scaleY(${Math.max(0, cot(i))})`, transformOrigin: "50% 100%" }}><CotTo id={`d${i}`} w={124} h={560 * h} c={[AMBER, SKY, EMERALD][i]} /></div>)}
        <Pop at={t3} kieu="moc" style={{ left: 690, top: DAT0 - 560 }}><div style={{ position: "relative", width: 620, height: 560, borderRadius: 36, background: C.acc, boxShadow: "inset -70px 0 0 rgba(28,16,8,.13), inset 0 14px 0 rgba(255,255,255,.28)", transform: `rotate(${nga}deg)`, transformOrigin: "0 100%", display: "grid", placeItems: "center", textAlign: "center" }}><div style={{ ...TO(128, "#fff"), lineHeight: 1.02, marginRight: 40 }}>Quyết<br />định</div></div></Pop>
        <Ng at={t3 + 2} x={1390} size={420} shirt={SKY} look="bob" mood="neutral" moc={[[t3 + 18, "worried"], [dl + 12, "happy"]]} />
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Hai loại báo cáo" },
  "02": { S: B02, tag: "Một slide, một ý" },
  "03": { S: B03, tag: "Ba hồi" },
  "04": { S: B04, tag: "Vậy nên làm gì" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TRINHBAY = LV.total;
export const LongTrinhBay = LV.Video;
