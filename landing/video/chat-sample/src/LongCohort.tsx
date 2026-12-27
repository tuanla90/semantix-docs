import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Note, muot, nay, swing,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Cay } from "./hinh";
import { Bien, Bong, Cua, Dat, Dau, Lac, Lup, Quan, Roi, Thung, Vang } from "./vat";
import { Khi, ti, pha } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng, GiayMau, Mac, Qua } from "./canh";
import TJ from "../../videos/cohort-analysis/timings.json";
import BJ from "../../videos/cohort-analysis/beats.json";

/* BẢN DÀI "Cohort: cái xô thủng đáy" (slug cohort-analysis). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số liệu một shop khớp nhau: NEW x KEEP + OLD = tổng từng tháng (600 -> 842, +40%). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "cohort-analysis");
([["bốn mươi phần trăm", "40%"], ["hai mươi phần trăm", "20%"], ["tám mươi phần trăm", "80%"], ["một trăm phần trăm", "100%"], ["hai trăm khách", "200 khách"], ["Còn bốn mươi", "Còn 40"], ["Bốn mươi lăm", "45"], ["bốn mươi lăm", "45"], ["hai mươi lăm", "25"], ["Năm mươi hai", "52"], ["Năm mươi tám", "58"], ["Sáu mươi tư", "64"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const NEW = [200, 220, 240, 260, 290, 320], KEEP = [100, 45, 30, 25, 22, 20], OLD = [400, 330, 270, 230, 195, 165];
const COL = ["#7C3AED", SKY, EMERALD, AMBER, ROSE, "#64748B"];
const TOT = OLD.map((o, m) => Math.round(o + NEW.slice(0, m + 1).reduce((x, n, c) => x + n * KEEP[m - c] / 100, 0)));
const NUOC = "#38BDF8", DO = "#B91C1C", XANH = "#047857";

/* ---------- đồ dùng riêng của bài ---------- */
/** hình người nhỏ, gốc toạ độ ở giữa hai chân, cao 46 */
const NGUOI = "M0 -46 a10.5 10.5 0 1 1 -0.01 0Z M-18 0 Q-18 -22 0 -22 Q18 -22 18 0Z";
/** một ly nước màu: mực nước đúng bằng v% chiều cao ly */
const Lo: React.FC<{ w: number; h: number; v: number; c: string; so?: React.ReactNode; size?: number; mo?: number }> = ({ w: W, h: H, v, c, so, size = 46, mo = 1 }) => {
  const f = useCurrentFrame(), id = React.useId().replace(/:/g, ""), r = Math.min(W, H) * 0.16, t = Math.max(5, W * 0.03), hn = (H - 2 * t) * v / 100, y = H - t - hn, a = Math.min(4, H * 0.012);
  const song = `M0 ${y} ${Array.from({ length: 9 }, (_, i) => `L${(i * W) / 8} ${y + (v < 99 ? Math.sin(f / 9 + i * 0.9) * a : 0)}`).join(" ")} V${H} H0Z`;
  return <div style={{ position: "relative", width: W, height: H }}><svg width={W} height={H} style={{ display: "block", overflow: "visible" }}>
    <defs><clipPath id={id}><path d={`M${t} ${t * 0.6} H${W - t} V${H - t - r} a${r} ${r} 0 0 1 ${-r} ${r} H${t + r} a${r} ${r} 0 0 1 ${-r} ${-r}Z`} /></clipPath></defs>
    <path d={`M0 0 H${W} V${H - r} a${r} ${r} 0 0 1 ${-r} ${r} H${r} a${r} ${r} 0 0 1 ${-r} ${-r}Z`} fill="#A9C9DB" /><path d={`M${t} 0 H${W - t} V${H - t - r} a${r} ${r} 0 0 1 ${-r} ${r} H${t + r} a${r} ${r} 0 0 1 ${-r} ${-r}Z`} fill="#F1F9FD" />
    <g clipPath={`url(#${id})`}><path d={song} fill={c} opacity={mo} /><rect x={0} y={y} width={W} height={Math.max(3, H * 0.022)} fill="#fff" opacity={0.35 * mo} /><rect x={W * 0.76} width={W * 0.24} height={H} fill="#1C1008" opacity={0.1} /></g>
    <path d={`M${W * 0.13} ${H * 0.14} V${H * 0.72}`} stroke="#fff" strokeWidth={Math.max(5, W * 0.045)} strokeLinecap="round" opacity={0.65} /><rect x={-3} y={-3} width={W + 6} height={Math.max(8, H * 0.03)} rx={5} fill="#8FB6CB" />
  </svg>{so !== undefined && <div style={{ position: "absolute", left: -20, right: -20, top: H * 0.55 - size * 0.6, textAlign: "center", ...TO(size), lineHeight: 1.2, WebkitTextStroke: `${size * 0.2}px #fff`, paintOrder: "stroke fill", fontVariantNumeric: "tabular-nums" }}>{so}</div>}</div>;
};
type Lop = { h: number; c: string };
/** xô thủng trong suốt, đứng trên hai chồng gạch; miệng xô ở y=60, đáy ở 490, mặt đất ở 590 (khung 560x590).
    lop = các lớp nước từ đáy lên (h = phần chiều cao xô), lo = cỡ lỗ, ro = nước chảy mạnh nhẹ */
const XO_H = 400, XO_DAY = 474;
const matNuoc = (h: number) => XO_DAY - h * XO_H;
const Xo: React.FC<{ w?: number; lop: Lop[]; lo?: number; ro?: number; cRo?: string; vong?: number; gach?: boolean }> = ({ w: W = 500, lop, lo = 1, ro = 1, cRo, vong = 0, gach = true }) => {
  const f = useCurrentFrame(), id = React.useId().replace(/:/g, ""), nua = (y: number) => 186 + ((XO_DAY - y) / 414) * 64;
  let y = XO_DAY; const L = lop.filter((l) => l.h > 0.002).map((l) => { y -= l.h * XO_H; return { ...l, y }; });
  const day = L.length ? cRo ?? L[0].c : NUOC;
  return <svg width={W} height={(W * 590) / 560} viewBox="0 0 560 590" style={{ display: "block", overflow: "visible" }}>
    <defs><clipPath id={id}><path d="M28 60 L94 466 Q96 482 114 482 H446 Q464 482 466 466 L532 60Z" /></clipPath></defs>
    {gach && [[92, 0], [382, 1]].map(([x, k]) => <g key={k}>{[0, 1].map((i) => <g key={i}><rect x={x + (i ? 0 : 0)} y={494 + i * 48} width={88} height={46} rx={5} fill={i ? "#C2694B" : "#D27A5A"} /><rect x={x} y={530 + i * 48} width={88} height={10} rx={4} fill="#1C1008" opacity={0.16} /></g>)}</g>)}
    {ro > 0.01 && <><ellipse cx={280} cy={588} rx={70 + 34 * ro} ry={9} fill={day} opacity={0.55} />{[210, 280, 350].map((x, i) => <g key={x} fill={day}>{Array.from({ length: 3 }, (_, k) => { const p = ((f * (0.9 + 0.5 * ro) + k * 13 + i * 5) % 39) / 39, r = 5 + 5 * ro; return <path key={k} d={`M0 ${-r * 1.9} Q${r} 0 0 ${r} Q${-r} 0 0 ${-r * 1.9}Z`} transform={`translate(${x} ${500 + p * p * 84})`} opacity={Math.min(1, ro * 2) * Math.min(1, p * 6) * Math.min(1, (1 - p) * 8)} />; })}</g>)}</>}
    <ellipse cx={280} cy={60} rx={260} ry={34} fill="#DCE9F1" /><ellipse cx={280} cy={63} rx={246} ry={28} fill="#C3D6E2" />
    <path d="M20 60 L88 468 Q92 490 114 490 H446 Q468 490 472 468 L540 60 Q500 96 280 96 Q60 96 20 60Z" fill="#E8F3F9" opacity={0.9} />
    <g clipPath={`url(#${id})`}>{[...L].reverse().map((l, i) => { const n = nua(l.y), d = i ? 0 : Math.sin(f / 11) * 3; return <g key={L.length - i}><path d={`M${280 - n} ${l.y + d} A${n} ${n * 0.13} 0 0 0 ${280 + n} ${l.y - d} L540 520 H20Z`} fill={l.c} />{i === 0 && <><ellipse cx={280} cy={l.y} rx={n} ry={n * 0.13} fill={l.c} transform={`rotate(${-d * 0.3} 280 ${l.y})`} /><ellipse cx={280} cy={l.y} rx={n} ry={n * 0.13} fill="#fff" opacity={0.32} transform={`rotate(${-d * 0.3} 280 ${l.y})`} /></>}</g>; })}</g>
    <path d="M456 88 Q510 80 540 60 L472 468 Q468 490 446 490 H392 Q424 300 456 88Z" fill="#1C1008" opacity={0.1} /><path d="M74 130 L112 398" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} />
    <path d="M88 468 L86 456 Q280 486 474 456 L472 468 Q468 490 446 490 H114 Q92 490 88 468Z" fill="#64748B" opacity={0.75} />
    <path d="M20 60 A260 34 0 0 0 540 60" fill="none" stroke="#64748B" strokeWidth={13} strokeLinecap="round" /><path d="M20 60 A260 34 0 0 1 540 60" fill="none" stroke="#94A3B8" strokeWidth={9} />
    {lo > 0.02 && [210, 280, 350].map((x) => <g key={x}><ellipse cx={x} cy={482} rx={17 * lo} ry={11 * lo} fill="#1E293B" />{vong > 0 && <ellipse cx={x} cy={482} rx={17 * lo + 12} ry={11 * lo + 12} fill="none" stroke={C.bad} strokeWidth={7} opacity={vong} />}</g>)}
  </svg>;
};
/** ca nước có vòi bên trái; đặt sao cho đầu vòi ở (0,0), nghiêng quanh vòi */
const Ca: React.FC<{ size?: number; c?: string; day?: number; k?: number }> = ({ size = 200, c = NUOC, day = 0.75, k = 0 }) => {
  const id = React.useId().replace(/:/g, "");
  return <div style={{ position: "absolute", left: -size * 0.07, top: -size * 0.17, width: size, height: size, transform: `rotate(${-64 * k}deg)`, transformOrigin: "7% 17%" }}><svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}>
    <defs><clipPath id={id}><path d="M34 30 H150 L142 184 Q141 192 132 192 H58 Q49 192 48 184Z" /></clipPath></defs>
    <path d="M150 62 H172 Q190 62 188 82 L182 130 Q180 148 162 148 H146" fill="none" stroke="#94A3B8" strokeWidth={15} strokeLinecap="round" /><path d="M14 34 Q26 20 44 22 H154 L145 186 Q144 198 132 198 H58 Q46 198 45 186 L38 62 Q26 48 14 34Z" fill="#DDEBF3" />
    <g clipPath={`url(#${id})`}><rect x={-160} y={192 - 162 * day} width={520} height={400} fill={c} transform={`rotate(${50 * k} 100 ${192 - 90 * day})`} /></g><path d="M118 22 H154 L145 186 Q144 198 132 198 H108 Q126 120 118 22Z" fill="#1C1008" opacity={0.1} /><path d="M62 48 L70 168" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.6} /><path d="M14 34 Q26 20 44 22 H154" fill="none" stroke="#94A3B8" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></svg></div>;
};
/** dòng nước rơi từ (x,y0) xuống y1, k = độ dày; dau/cuoi 0..1 = phần dòng đã tới / đã dứt */
const Dong: React.FC<{ x: number; y0: number; y1: number; k: number; c?: string; dau?: number; cuoi?: number }> = ({ x, y0, y1, k, c = NUOC, dau = 1, cuoi = 0 }) => {
  const f = useCurrentFrame(), a = y0 + (y1 - y0) * cuoi, b2 = y0 + (y1 - y0) * dau, r = 6 + 14 * k;
  return dau <= cuoi || k <= 0.01 ? null : <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 2 }}><path d={`M${x + 4} ${a} Q${x - r - 4} ${a + 8} ${x - r - 6} ${Math.min(b2, a + 40)} V${b2} H${x + r - 6} V${Math.min(b2, a + 50)} Q${x + r - 4} ${a + 24} ${x + 12} ${a + 10}Z`} fill={c} opacity={0.92} />{dau >= 1 && cuoi < 0.9 && [0, 1, 2, 3].map((i) => { const p = ((f + i * 5) % 20) / 20; return <circle key={i} cx={x - 6 + (i % 2 ? 1 : -1) * (14 + p * 44)} cy={b2 - Math.sin(p * Math.PI) * 34} r={6 * (1 - p) + 2} fill={c} opacity={1 - p} />; })}</svg>;
};
/** điện thoại mở gian hàng online */
const ShopDt: React.FC<{ w?: number }> = ({ w: W = 310 }) => <svg width={W} height={W * 1.82} viewBox="0 0 310 564" style={{ display: "block", overflow: "visible" }}><rect width={310} height={564} rx={42} fill="#1E1B2E" /><rect x={14} y={14} width={282} height={536} rx={30} fill="#fff" /><path d="M14 92 V44 a30 30 0 0 1 30 -30 H266 a30 30 0 0 1 30 30 V92Z" fill={C.acc} /><rect x={105} y={26} width={100} height={14} rx={7} fill="#1E1B2E" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${14 + i * 47} 84 h47 v36 a23.5 23.5 0 0 1 -47 0Z`} fill={i % 2 ? "#fff" : C.acc} stroke="#E9E3F7" strokeWidth={i % 2 ? 2 : 0} />)}<path d="M14 84 H296 V94 H14Z" fill="#1C1008" opacity={0.15} />{[[30, 168, "#FDE2E8"], [162, 168, "#E0F2FE"], [30, 326, "#FEF3C7"], [162, 326, "#DCFCE7"]].map(([x, y, c], i) => <g key={i}><rect x={x as number} y={y as number} width={118} height={142} rx={16} fill={c as string} /><rect x={(x as number) + 14} y={(y as number) + 112} width={64} height={12} rx={6} fill="#1C1008" opacity={0.18} /></g>)}<path d="M60 188 h16 q13 14 26 0 h16 l14 26 -17 9 v45 h-52 v-45 l-17 -9Z" fill={ROSE} transform="translate(0 2)" /><path d="M192 256 q2 -30 30 -34 l14 -26 26 12 q4 40 0 56 h-66 q-6 0 -4 -8Z" fill={SKY} /><path d="M56 366 h66 l8 62 h-82Z" fill={AMBER} /><path d="M72 370 v-10 a17 17 0 0 1 34 0 v10" fill="none" stroke="#B45309" strokeWidth={6} /><circle cx={221} cy={388} r={30} fill="none" stroke={EMERALD} strokeWidth={13} /><rect x={204} y={346} width={34} height={16} rx={6} fill={EMERALD} /><rect x={36} y={486} width={238} height={46} rx={23} fill="#10B981" /><path d="M110 509 H200" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></svg>;
const GMAU = [ROSE, SKY, AMBER, EMERALD, C.acc];
/** ly đã có nước sẵn, con số hiện khi được đọc tới */
const LoSo: React.FC<{ at: number; w: number; h: number; v: number; c: string }> = ({ at, w: W, h: H, v, c }) => <div style={{ position: "relative" }}><Lo w={W} h={H} v={v} c={c} /><Pop at={at} kieu="xoay" style={{ left: 0, top: 0, width: W, height: H, textAlign: "center", ...TO(76), lineHeight: `${H}px`, WebkitTextStroke: "14px #fff", paintOrder: "stroke fill" }}>{v}%</Pop></div>;

/* ---------- bảng giữ chân (màn hình sản phẩm) ---------- */
const Bang: React.FC<{ rows: number[][]; at?: (r: number, c: number) => number; hiRow?: number; hiCol?: number; x?: number; top?: number; cw?: number; rh?: number; ns?: number[]; on?: (r: number, c: number) => boolean; c?: string }> = ({ rows, at = () => 0, hiRow, hiCol, x = 330, top = 200, cw = 180, rh = 88, ns, on, c = "124,58,237" }) => {
  const f = useCurrentFrame(); const n = Math.max(...rows.map((r) => r.length));
  return <div style={{ position: "absolute", left: x, top }}><div style={{ display: "flex", height: 56, font: `600 28px ${FONT}`, color: C.ink3 }}><span style={{ width: 190 }} />{Array.from({ length: n }, (_, k) => <span key={k} style={{ width: cw, textAlign: "center" }}>{k ? `${k} tháng` : "lúc đầu"}</span>)}</div>{rows.map((r, i) => <div key={i} style={{ display: "flex", alignItems: "center", height: rh }}><span style={{ width: 190, font: `700 34px ${FONT}` }}>Tháng {i + 1}</span>{Array.from({ length: n }, (_, k) => { const v = r[k], dim = on ? !on(i, k) : (hiRow !== undefined && hiRow !== i) || (hiCol !== undefined && hiCol !== k); if (v === undefined) return <span key={k} style={{ width: cw - 10, marginRight: 10, height: rh - 10, borderRadius: 12, border: "2px dashed #E7E5E4", boxSizing: "border-box" }} />; const a = at(i, k), o = lerp(f, a, a + 8, 0, 1); return <span key={k} style={{ width: cw - 10, marginRight: 10, height: rh - 10, borderRadius: 12, background: `rgba(${c},${0.1 + v / 118})`, color: v > 40 ? "#fff" : C.ink, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", font: `800 36px/1 ${DISPLAY}`, opacity: o * (dim ? 0.22 : 1) }}>{v}%{ns && <span style={{ font: `600 22px/1 ${FONT}`, marginTop: 6 }}>{Math.round(ns[i] * v / 100)} người</span>}</span>; })}</div>)}</div>;
};
const A = NEW.map((_, i) => KEEP.slice(0, 6 - i));

/* ---------- 00. Quầy điện thoại đông khách · 200 người còn 40 · sàn sập: 10 vào 8 đi ---------- */
const Q00 = Array.from({ length: 200 }, (_, i) => ({ i, k: (i * 137 + 41) % 200 })).sort((a, b) => a.k - b.k).slice(0, 40).map((v) => v.i);
const TuiThung: React.FC<{ lo: number }> = ({ lo }) => { const f = useCurrentFrame(); return <svg width={420} height={600} viewBox="0 0 420 600" style={{ display: "block", overflow: "visible" }}>
  <path d="M30 600 V20 H390 V600" fill="none" stroke="#8A5A34" strokeWidth={24} strokeLinejoin="round" /><path d="M210 20 V60" stroke="#57504A" strokeWidth={10} /><path d="M140 130 Q142 62 210 60 Q278 62 280 130" fill="none" stroke={DO} strokeWidth={12} strokeLinecap="round" />
  {lo > 0.05 && Array.from({ length: 6 }, (_, i) => { const p = ((f * 1.3 + i * 10) % 60) / 60; return <path key={i} d={NGUOI} transform={`translate(${210 + Math.sin(i * 2.4) * 16} ${430 + p * p * 160}) rotate(${Math.sin(i + f / 6) * 24}) scale(1.05)`} fill={C.acc} opacity={lo * Math.min(1, p * 6) * Math.min(1, (1 - p) * 5)} />; })}
  <path d="M88 128 H332 L352 410 H68Z" fill={ROSE} /><path d="M270 128 H332 L352 410 H282Z" fill="#1C1008" opacity={0.14} /><path d="M88 128 H332 L334 156 H86Z" fill="#fff" opacity={0.22} /><path d="M112 176 L100 370" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.4} />
  {[0, 1, 2].map((i) => <path key={i} d={NGUOI} transform={`translate(${146 + i * 64} 316) scale(1.5)`} fill="#fff" opacity={0.92} />)}
  <path d={`M${210 - 62 * lo} 412 L${210 - 38 * lo} ${412 - 40 * lo} L${210 - 14 * lo} ${412 - 22 * lo} L${210 + 12 * lo} ${412 - 46 * lo} L${210 + 34 * lo} ${412 - 20 * lo} L${210 + 62 * lo} 412Z`} fill="#3B0A18" />
</svg>; };
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), sap = w(b, 5, "tám"), lon = w(b, 6, "đang"), thung = w(b, 6, "hay") + 8, tang = w(b, 1, "tăng"), cot = (m: number) => t1 + 4 + m * 9;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Một <Acc>shop online</Acc></>} steps={[[t2 - 3, <>Khách tăng 40%, <Acc c={XANH}>ăn mừng!</Acc></>], [t1, <>Khách mua <Acc>mỗi tháng</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 130, top: DAT0 - 564 }}><ShopDt /></Pop>
        {[[70, ROSE, "long"], [330, SKY, "curly"]].map(([x, c, l], i) => <Ng key={i} at={t2 - 2 + i * 5} x={x as number} size={230} shirt={c as string} look={l as "long"} mood="happy" raise={i === 1} />)}
        <Ng at={5} x={190} size={270} shirt={AMBER} look="bun" mood="neutral" moc={[[tang, "happy"]]} z={2} />
        {TOT.map((t, m) => { const n = t / 20, day = DAT0 - 62, x = 640 + m * 200; return <React.Fragment key={m}>
          <Pop at={5 + m * 2} kieu="moc" style={{ left: x, top: DAT0 - 58, width: 176, height: 58, borderRadius: "14px 14px 0 0", background: "#57504A", boxShadow: "inset 0 10px 0 rgba(255,255,255,.14)", textAlign: "center", ...TO(42, "#fff"), lineHeight: "60px" }}>T{m + 1}</Pop>
          <svg width={176} height={520} style={{ position: "absolute", left: x, top: day - 520, overflow: "visible" }}>{Array.from({ length: Math.ceil(n) }, (_, i) => { const at = cot(m) + Math.floor(i / 4) * 1.6 + (i % 4) * 0.5, r = Math.floor(i / 4), k = ti(f, at, 6), phan = Math.min(1, n - i); return <g key={i} transform={`translate(${22 + (i % 4) * 44} ${520 - r * 42 - (1 - k) * 26})`} opacity={k}><path d={NGUOI} fill={i >= 30 ? EMERALD : C.acc} transform="scale(.88)" style={{ clipPath: phan < 0.99 ? `inset(0 ${(1 - phan) * 100}% 0 0)` : undefined }} /></g>; })}</svg>
          <Chu at={cot(m) + 14} x={x + 88} y={day - Math.ceil(n / 4) * 42 - 66} w={240} size={50}>{t}</Chu>
        </React.Fragment>; })}
        <Pop at={w(b, 1, "40%") - 2} kieu="xoay" style={{ left: 626, top: 218, ...TO(132, XANH) }}>+40%</Pop>
        <GiayMau tu={t2 - 4} tat={t3 - 4} />
        <Note top={862}>số minh hoạ · mỗi hình là 20 khách, xanh là phần tăng thêm so với tháng 1</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<><Acc>200 khách mới</Acc> tháng 1, giờ còn?</>} steps={[[t4 - 2, <>200 khách, <Acc c={DO}>chỉ còn 40</Acc></>]]} />
        <Ng at={t3} x={110} size={370} shirt={SLATE} look="glasses" mood="neutral" moc={[[t4 + 14, "worried"]]} />
        <Bong at={w(b, 3, "giờ")} x={104} y={324} size={50}>Còn mấy người?</Bong>
        <Pop at={t3 + 4} kieu="moc" style={{ left: 1548, top: DAT0 - 416 }}><Cua size={260} c={C.bad} mo={muot(f, t4 - 14, t4 + 2, 0, 1)} /></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 200 }, (_, i) => {
          const q = Q00.indexOf(i), x0 = 566 + (i % 20) * 48, y0 = 368 + Math.floor(i / 20) * 51.5, hien = ti(f, t3 + 4 + (i % 20) * 0.7 + Math.floor(i / 20) * 1.6, 6), di = t4 - 9 + (19 - (i % 20)) * 0.5 + (i * 7 % 9) * 0.6, k = q < 0 ? muot(f, di, di + 19, 0, 1) : muot(f, t4, t4 + 20, 0, 1);
          const x1 = q < 0 ? 1690 + (i % 5) * 8 : 590 + (q % 8) * 70, y1 = q < 0 ? 800 : 466 + Math.floor(q / 8) * 90, sc = q < 0 ? 1 + 0.5 * k : 1 + 0.75 * k, o = q < 0 ? muot(f, di + 13, di + 19, 1, 0) : 1;
          return o * hien <= 0 ? null : <path key={i} d={NGUOI} fill={C.acc} opacity={o * hien} transform={`translate(${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k - Math.abs(Math.sin((f + i) / 3)) * 7 * Math.sin(k * Math.PI)}) scale(${sc})`} />; })}</svg>
        <Chu at={t4 + 17} x={1330} y={500} w={420} size={270} c={C.acc}>40</Chu><Chu at={t4 + 12} x={1680} y={340} w={360} size={54} c={DO}>160 đã đi</Chu>
        <Note top={862}>số minh hoạ · mỗi hình là một khách</Note>
      </Phase>
      <Phase from={t5} to={t6 - 2}>
        <Dau0 at={t5} size={88} base={<>10 người vào</>} steps={[[sap, <>10 người vào, <Acc c={DO}>8 người đi</Acc></>]]} />
        <Pop at={t5 - 1} kieu="moc" style={{ left: 100, top: 566, width: 1720, height: 280 }}><div style={{ position: "absolute", inset: 0, borderRadius: "0 0 40px 40px", background: "linear-gradient(#3B3154,#171226)" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 88, textAlign: "center", ...TO(130, "#FCA5A5"), opacity: ti(f, sap + 23) }}>−8 khách</div></Pop>
        {Array.from({ length: 10 }, (_, i) => { const o = i === 2 || i === 7, at = sap + (i % 5) * 2, r = o ? 0 : Math.max(0, f - at - 3), y = 0.85 * r * r, mo = o ? 0 : muot(f, at - 2, at + 9, 0, 1), x = 100 + i * 172; return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: x - 10, top: 200, width: 210, height: 646, overflow: r > 0 ? "hidden" : "visible", zIndex: 2 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${Math.min(y, 700)}px) rotate(${(i % 2 ? 1 : -1) * r * 0.8}deg)` }}><Ng at={t5 - 1 + i * 1.6} x={0} y={166} size={200} shirt={GMAU[i % 5]} look={(["short", "bob", "glasses", "bun", "curly", "long"] as const)[(i * 5) % 6]} mood="happy" moc={o ? [] : [[at, "worried"]]} /></div></div>
          <div style={{ position: "absolute", left: x, top: 562, width: 169, height: 26, zIndex: 3, transformOrigin: "0 6px", transform: `rotate(${mo * 86 + (mo >= 1 ? Math.sin((f - at) / 3) * 5 * Math.max(0, 1 - (f - at) / 40) : 0)}deg)` }}><div style={{ height: 26, borderRadius: 6, background: "#C98B4E", boxShadow: "inset 0 -9px 0 rgba(28,16,8,.2)" }} /></div>
        </React.Fragment>; })}
      </Phase>
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Shop này…</>} steps={[[thung, <>…đang lớn, hay <Acc c={DO}>đang thủng?</Acc></>], [lon, <>…<Acc c={XANH}>đang lớn</Acc></>]]} />
        <Pop at={t6} kieu="moc" style={{ left: 220, top: DAT0 - 500 }}><svg width={90} height={500}><rect x={10} width={70} height={500} rx={12} fill="#FCD34D" /><rect x={58} width={22} height={500} rx={8} fill="#1C1008" opacity={0.12} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M10 ${30 + i * 30} h${i % 5 ? 24 : 42}`} stroke="#92400E" strokeWidth={6} />)}</svg></Pop>
        <Pop at={t6 + 2} kieu="moc" style={{ left: 340, top: DAT0 - 448 }}><div style={{ transform: `scale(${0.6 + 0.4 * swing(f, lon, 11, 120)})`, transformOrigin: "50% 97%" }}><Quan size={560} c={C.acc} /></div></Pop>
        <Pop at={t6 + 6} kieu="moc" style={{ left: 1200, top: DAT0 - 590 }}><TuiThung lo={muot(f, thung, thung + 9, 0, 1)} /></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Xô thủng: vòi nước, tấm che, nhuộm màu từng ca ---------- */
const VoiNuoc: React.FC<{ goc: number }> = ({ goc }) => <svg width={520} height={600} viewBox="0 0 520 600" style={{ display: "block", overflow: "visible" }}><path d="M22 90 V56 Q22 26 54 26 H400 Q440 26 440 66 V596" fill="none" stroke="#8FA3B8" strokeWidth={48} /><path d="M14 84 V54 Q16 16 56 14 H402 Q448 18 452 66 V596" fill="none" stroke="#fff" strokeWidth={9} opacity={0.45} /><path d="M58 44 H396 Q420 44 422 68 V596" fill="none" stroke="#1C1008" strokeWidth={9} opacity={0.16} /><rect x={-10} y={76} width={64} height={26} rx={8} fill="#64748B" />{[[180, 0], [330, 0]].map(([x]) => <rect key={x} x={x} y={-6} width={30} height={64} rx={7} fill="#64748B" />)}{[170, 500].map((y) => <rect key={y} x={408} y={y} width={64} height={30} rx={7} fill="#64748B" />)}<g transform={`translate(440 320) rotate(${goc})`}><circle r={74} fill="none" stroke="#DC2626" strokeWidth={22} /><path d="M-70 0 H70 M0 -70 V70" stroke="#DC2626" strokeWidth={17} /><path d="M-52 -52 A74 74 0 0 1 20 -71" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /><circle r={20} fill="#7F1D1D" /></g></svg>;
const TamChe: React.FC = () => <svg width={600} height={196} viewBox="0 0 600 196" style={{ display: "block", overflow: "visible" }}>{Array.from({ length: 6 }, (_, i) => <g key={i}><path d={`M${i * 100 + 3} 22 L${i * 100 + 50} 2 L${i * 100 + 97} 22 V196 H${i * 100 + 3}Z`} fill={i % 2 ? "#C98B4E" : "#D69A5C"} /><rect x={i * 100 + 82} y={16} width={15} height={180} fill="#1C1008" opacity={0.12} /></g>)}<rect x={0} y={44} width={600} height={18} fill="#8A5A34" /><rect x={0} y={158} width={600} height={18} fill="#8A5A34" />{[130, 300, 470].map((x) => <text key={x} x={x} y={146} textAnchor="middle" style={{ font: `800 104px ${DISPLAY}` }} fill="#fff" stroke="#8A5A34" strokeWidth={12} paintOrder="stroke">?</text>)}</svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t10 = s(b, 10), cu = w(b, 4, "cũ"), moi = w(b, 4, "mới"), nhuom = w(b, 7, "nhuộm");
  const mo = muot(f, w(b, 2, "rót"), w(b, 2, "nhanh") + 10, 0, 1), them = muot(f, t6, t6 + 40, 0, 1), rot = (mo * 0.55 + them * 0.45) * muot(f, t7 - 16, t7 - 6, 1, 0);
  const muc = 0.62 - 0.2 * muot(f, 20, t2 + 6, 0, 1) + 0.36 * muot(f, w(b, 2, "nhanh") + 8, t3 + 20, 0, 1) - 0.78 * muot(f, t7 - 4, t7 + 34, 0, 1);
  const P = [s(b, 8) + 2, s(b, 8, 1.4), s(b, 9) + 2, s(b, 9) + 27, s(b, 9) + 52];
  const lop: Lop[] = P.map((p, c) => { let v = NEW[c] * muot(f, p + 8, p + 22, 0, 1); for (let m = c + 1; m < 5; m++) v -= NEW[c] * (KEEP[m - 1 - c] - KEEP[m - c]) / 100 * muot(f, P[m] - 12, P[m] + 14, 0, 1); return { h: v / 700, c: COL[c] }; });
  const tach = muot(f, cu - 4, cu + 8, 0, 1), nuoc: Lop[] = muc > 0.004 ? [{ h: muc * 0.56, c: pha(f, cu - 4, NUOC, "#0369A1", 12) }, { h: muc * 0.44, c: NUOC }] : [];
  const bx = 960 - 580 * muot(f, t7 - 4, t7 + 26, 0, 1), tren = DAT0 - 526, yMat = (h: number) => tren + matNuoc(h) * 0.893, tong = lop.reduce((a, l) => a + l.h, 0), coMau = f >= P[0] + 8;
  return (
    <>
      <Phase from={0}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Cái xô <Acc c={DO}>thủng đáy</Acc></>} steps={[[t7 - 1, <></>], [t6, <>Tháng sau <Acc c={DO}>phải rót nhiều hơn</Acc></>], [t5, <>Lỗ thủng to cỡ nào? <Acc c={DO}>Không thấy</Acc></>], [t3, <>Mực nước là <Acc>con số tổng</Acc></>], [w(b, 2, "mực"), <>Rót nhanh hơn, <Acc>nước vẫn lên</Acc></>], [t2, <>Rót <Acc>nhanh hơn</Acc> thì sao?</>]]} />
      </Phase>
      <Dong x={1040} y0={338} y1={yMat(Math.max(0.05, muc)) + 6} k={rot} dau={muot(f, w(b, 2, "rót") + 2, w(b, 2, "rót") + 12, 0, 1)} />
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${bx - 250}px)` }}>
        <Pop at={0} kieu="moc" style={{ left: 0, top: tren }}><Xo lop={coMau ? lop : nuoc} ro={coMau ? 0.75 : Math.min(1, muc * 3) * 0.9} />
          <div style={{ position: "absolute", left: 0, width: 500, textAlign: "center", top: matNuoc(muc * 0.28) * 0.893 - 34, ...TO(50, "#fff"), opacity: tach * muot(f, t5 - 4, t5 + 5, 1, 0) }}>khách cũ</div><div style={{ position: "absolute", left: 0, width: 500, textAlign: "center", top: matNuoc(muc * 0.76) * 0.893 - 14, ...TO(50, "#fff"), opacity: ti(f, moi - 2) * muot(f, t7 - 14, t7 - 5, 1, 0) }}>khách mới</div>
        </Pop>
      </div>
      <Phase from={0} to={t7 - 2}>
        <Khi den={t6 - 2}><Ng at={4} x={150} size={400} shirt={AMBER} look="bun" mood="neutral" moc={[[w(b, 1, "rỉ"), "worried"], [w(b, 2, "lên") - 8, "happy"], [t5, "worried"]]} /></Khi>
        {/* phao nổi trên mặt nước: con số tổng */}
        <Khi tu={t3 - 2} den={t5 + 12}><div style={{ position: "absolute", left: 726, top: 0, transform: `translateY(${yMat(muc) - 150 + Math.sin(f / 11) * 5}px) rotate(${Math.sin(f / 15) * 2}deg)`, transformOrigin: "100px 150px" }}><svg width={210} height={190} viewBox="0 0 210 190" style={{ overflow: "visible" }}><rect x={98} y={70} width={12} height={90} fill="#78716C" /><rect x={0} y={0} width={208} height={84} rx={18} fill={C.acc} /><rect x={0} y={60} width={208} height={24} rx={12} fill="#1C1008" opacity={0.15} /><text x={104} y={60} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">TỔNG</text><path d="M44 156 H164 Q160 188 104 188 Q48 188 44 156Z" fill="#F97316" /><path d="M44 156 H164 L161 166 H47Z" fill="#fff" opacity={0.6} /></svg></div></Khi>
        <Pop at={t2 - 4} kieu="moc" style={{ left: 1018, top: 238 }}><VoiNuoc goc={mo * 300 + them * 420} /></Pop>
        <Ng at={t2} x={1510} size={310} shirt={SKY} look="short" mood="neutral" moc={[[w(b, 2, "lên") - 8, "happy"], [t6 + 6, "sick"]]} />
        <Pop at={t5 + 2} kieu="moc" style={{ left: 660, top: DAT0 - 190, zIndex: 3 }}><TamChe /></Pop>
        <Phase from={t6}>{([[110, 200, "tháng này", t6], [330, 330, "tháng sau", t6 + 14]] as [number, number, string, number][]).map(([x, z, t, at], i) => <React.Fragment key={t}><Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - z, width: z, height: z }}><div style={{ position: "absolute", left: z * 0.07, top: z * 0.17 }}><Ca size={z} day={0.85} /></div></Pop><Chu at={at + 4} x={x + z / 2 - 8} y={DAT0 - z - 78} w={340} size={50} c={i ? DO : C.ink2}>{t}</Chu></React.Fragment>)}</Phase>
        <Note at={t3} top={862}>hình minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <div style={{ position: "absolute", left: 310, top: 0, width: 1920, height: 300 }}><Dau0 at={t7} size={78} base={<>Nhuộm màu <Acc>từng ca nước</Acc></>} steps={[[t10, <>Tiếng Anh gọi là…</>], [s(b, 9), <>Mỗi màu, <Acc>một nhóm vào cùng lúc</Acc></>]]} /></div>
        {/* quầy năm ca nước, mỗi tháng một màu */}
        <Pop at={t7 + 4} kieu="moc" style={{ left: 780, top: 640, width: 1040, height: DAT0 - 640 }}><div style={{ position: "absolute", inset: 0, borderRadius: "14px 14px 0 0", background: "#C98B4E" }} /><div style={{ position: "absolute", left: -14, right: -14, top: -4, height: 32, borderRadius: 10, background: "#8A5A34" }} />{P.map((_, i) => <div key={i} style={{ position: "absolute", left: 22 + i * 202, top: 66, width: 188, height: 84, borderRadius: 16, background: pha(f, nhuom + i * 5, "#EAF6FC", COL[i]), textAlign: "center", ...TO(46), lineHeight: "82px", color: pha(f, nhuom + i * 5, C.ink, "#FFFFFF") }}>tháng{"\u2009 "}{i + 1}</div>)}</Pop>
        {P.map((p, i) => { const k1 = muot(f, p - 13, p, 0, 1), k3 = muot(f, p + 22, p + 38, 0, 1), k = k1 * (1 - k3), ng = muot(f, p - 2, p + 7, 0, 1) - muot(f, p + 17, p + 25, 0, 1), X0 = 816 + i * 202, Y0 = 636 - 190 + 32, X1 = bx + 110, Y1 = 326; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: k > 0 ? 5 : 1, transform: `translate(${X0 + (X1 - X0) * k}px, ${Y0 + (Y1 - Y0) * k - Math.sin(k * Math.PI) * 30}px)` }}><Pop at={t7 + 8 + i * 2} kieu="moc" style={{ left: 0, top: 0, width: 160, height: 158 }}><div style={{ position: "absolute", left: 0, top: 0 }}><Ca size={190} c={pha(f, nhuom + i * 5, NUOC, COL[i], 12)} day={0.8 - 0.74 * muot(f, p + 2, p + 19, 0, 1)} k={ng} /></div></Pop></div>; })}
        {P.map((p, i) => <Dong key={i} x={bx + 104} y0={334} y1={yMat(Math.max(0.03, tong)) + 4} k={0.5} c={COL[i]} dau={muot(f, p + 4, p + 10, 0, 1)} cuoi={muot(f, p + 18, p + 24, 0, 1)} />)}
        <Pop at={t10 + 8} kieu="treo" style={{ left: 1000, top: 232, zIndex: 2 }}><div style={{ width: 600, height: 170, borderRadius: 34, background: C.acc, boxShadow: "inset 0 -22px 0 rgba(28,16,8,.16)", textAlign: "center", ...TO(128, "#fff"), lineHeight: "152px" }}>cohort</div></Pop>
        <Note at={t7} top={862}>số minh hoạ · độ dày mỗi lớp là số khách còn lại</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Kệ ly nước màu · đọc ngang · hầm vàng chiều dọc · cột 45% · máy chạy bộ ---------- */
const Ke: React.FC<{ rows: number[][]; mau: (r: number) => string; x: number; top: number; cw: number; rh: number; at: (r: number, c: number) => number; hd?: (c: number) => number; tag: (r: number) => number; mo?: (r: number, c: number) => number; size?: number }> = ({ rows, mau, x, top, cw, rh, at, hd, tag, mo = () => 1, size = 46 }) => { const nh = 128, n = rows.length, W = (r: number) => nh + rows[r].length * cw; return <>
  <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M${x} ${top - 6} ${rows.map((_, r) => `H${x + W(r) + 8} V${top + (r + 1) * rh}`).join(" ")} H${x}Z`} fill="#F1DFC2" />{rows.map((_, r) => <g key={r}><rect x={x + W(r) - 2} y={top + r * rh - 6} width={12} height={rh} rx={4} fill="#A9713B" /><rect x={x - 8} y={top + (r + 1) * rh - 13} width={W(r) + 22} height={15} rx={5} fill="#B7793C" /><rect x={x - 8} y={top + (r + 1) * rh - 4} width={W(r) + 22} height={6} rx={3} fill="#1C1008" opacity={0.18} /></g>)}<rect x={x - 8} y={top - 12} width={W(0) + 22} height={14} rx={5} fill="#B7793C" /><rect x={x - 10} y={top - 12} width={14} height={n * rh + 14} rx={5} fill="#A9713B" /></svg>
  {rows.map((r, i) => <React.Fragment key={i}><Pop at={tag(i)} style={{ left: x + 14, top: top + i * rh + rh * 0.12, width: nh - 30, height: rh * 0.66, borderRadius: 14, background: mau(i), textAlign: "center", ...TO(44, "#fff"), lineHeight: `${rh * 0.64}px`, boxShadow: "inset 0 -8px 0 rgba(28,16,8,.14)" }} kieu="xoay">T{i + 1}</Pop>{r.map((v, c) => <div key={c} style={{ position: "absolute", left: 0, top: 0, opacity: mo(i, c) }}><Roi at={at(i, c)} x={x + nh + c * cw + 12} y={top + (i + 1) * rh - 13 - (rh - 23)} cao={0}><LoDay at={at(i, c)} w={cw - 24} h={rh - 23} v={v} c={mau(i)} size={size} /></Roi></div>)}</React.Fragment>)}
  {hd && rows[0].map((_, c) => <Chu key={c} at={hd(c)} x={x + nh + c * cw + cw / 2} y={top - 66} w={cw + 40} size={42} c={C.ink2}>{c ? `${c}\u2009 tháng` : "mới mua"}</Chu>)}
</>; };
/** khối lớn dựng lên từ đáy, không nảy quá đà nên không chạm tiêu đề */
const Len: React.FC<{ at: number; style: React.CSSProperties; children?: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = muot(f, at, at + 14, 0, 1); return f < at ? null : <div style={{ position: "absolute", ...style, opacity: Math.min(1, (f - at + 1) / 6), transform: `scale(${0.88 + 0.12 * k})`, transformOrigin: "50% 100%" }}>{children}</div>; };
/** ly mọc lên rồi nước dâng tới mực v */
const LoDay: React.FC<{ at: number; w: number; h: number; v: number; c: string; size?: number; tu?: number; dai?: number }> = ({ at, w: W, h: H, v, c, size, tu = 0, dai = 16 }) => { const f = useCurrentFrame(), k = muot(f, at, at + dai, 0, 1), x = tu + (v - tu) * k; return <Lo w={W} h={H} v={x} c={c} size={size} so={`${Math.round(x)}%`} />; };
const A6 = (r: number) => COL[r];
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t12 = s(b, 12), t13 = s(b, 13);
  const NG = [w(b, 4, "100%"), w(b, 5, "45") - 4, w(b, 6, "ba"), w(b, 6, "25"), t7, t7 + 8], hdAt = (c: number) => (c ? t2 + 6 + c * 15 : t2);
  const G45 = [w(b, 11, "45"), s(b, 11, 0.9), s(b, 11, 1.7), s(b, 11, 1.95), s(b, 11, 2.2)], lat = (m: number) => t12 + 4 + m * 9;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={76} base={<>Xếp từng nhóm <Acc>lên kệ</Acc></>} steps={[[t2, <>Mỗi cột là <Acc>tuổi của nhóm</Acc></>], [t1, <>Mỗi hàng là <Acc>một nhóm khách</Acc></>]]} />
        <Ke rows={A} mau={A6} x={110} top={284} cw={198} rh={92} at={(r, c) => c === 0 ? 2 + r * 4 : hdAt(c) + r * 2} tag={(r) => t1 + r * 5} hd={hdAt} />
        <Ng at={4} x={1400} size={370} shirt={AMBER} look="bun" mood="happy" raise />
        <Note top={862}>% khách còn quay lại mua · số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Đọc ngang: <Acc>nhóm tháng 1</Acc></>} steps={[[t7, <>Đọc ngang ra <Acc c={DO}>tốc độ rỉ</Acc></>]]} />
        {KEEP.map((v, i) => <Pop key={i} at={t3 + i * 2} kieu="moc" style={{ left: 116 + i * 286, top: DAT0 - 440 }}><Lo w={250} h={440} v={v * muot(f, NG[i], NG[i] + 16, 0, 1)} c={COL[0]} /><div style={{ position: "absolute", left: 0, width: 250, top: 362, textAlign: "center", ...TO(48, "#fff"), opacity: ti(f, NG[i] + 6) }}>{i ? `${i}\u2009 tháng` : "mới mua"}</div></Pop>)}
        {KEEP.map((v, i) => <Chu key={i} at={NG[i]} x={241 + i * 286} y={272} w={280} size={96} c={i ? C.ink : COL[0]}>{v}%</Chu>)}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4 }}><path d={`M${KEEP.map((v, i) => `${241 + i * 286} ${DAT0 - 7 - 426 * v / 100}`).join(" L")}`} pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, t7, t7 + 26, 1, 0)} fill="none" stroke={C.bad} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" opacity={ti(f, t7, 4)} />{KEEP.map((v, i) => <circle key={i} cx={241 + i * 286} cy={DAT0 - 7 - 426 * v / 100} r={15} fill="#fff" stroke={C.bad} strokeWidth={9} opacity={ti(f, t7 + i * 5)} />)}</svg>
        <Note top={862}>% khách còn quay lại mua · số minh hoạ</Note>
      </Phase>
      <Phase from={t8} to={t10 - 2}>
        <Dau0 at={t8} size={84} base={<>Đa số <Acc c={DO}>dừng ở chiều ngang</Acc></>} steps={[[t9, <>Chuyện hay nằm ở <Acc>chiều dọc</Acc></>]]} />
        {/* mặt đất cắt ngang: trên là đường, dưới là hầm vàng */}
        <Pop at={t8 - 1} kieu="moc" style={{ left: 100, top: 520 }}><svg width={1720} height={326} viewBox="0 0 1720 326" style={{ display: "block", overflow: "visible" }}><path d="M0 0 H1070 V40 Q1040 90 1050 170 Q1060 290 1160 296 H1610 Q1680 290 1676 200 Q1676 110 1590 100 H1290 V0 H1720 V296 Q1720 326 1690 326 H30 Q0 326 0 296Z" fill="#A9713B" /><path d="M1070 0 V40 Q1040 90 1050 170 Q1060 290 1160 296 H1610 Q1680 290 1676 200 Q1676 110 1590 100 H1290 V0Z" fill="#3A2415" />{Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={60 + ((i * 211) % 960)} cy={86 + ((i * 97) % 210)} rx={16 + (i % 3) * 9} ry={9 + (i % 2) * 5} fill="#1C1008" opacity={0.14} />)}<path d="M0 0 H1070 V26 H0Z M1290 0 H1720 V26 H1290Z" fill="#65A30D" /><path d="M0 18 H1070 V26 H0Z M1290 18 H1720 V26 H1290Z" fill="#1C1008" opacity={0.18} /></svg></Pop>
        <div style={{ position: "absolute", left: 1300, top: 660, width: 420, height: 156, opacity: 0.25 + 0.75 * ti(f, t9, 14) }}><svg width={420} height={156} style={{ position: "absolute", overflow: "visible" }}><ellipse cx={210} cy={110} rx={230} ry={70} fill="#FDE68A" opacity={0.22 + 0.08 * Math.sin(f / 9)} /></svg>{[[0, 40, 130], [110, 10, 170], [250, 34, 140]].map(([x, y, z]) => <div key={x} style={{ position: "absolute", left: x, top: y + 16 }}><Vang size={z} /></div>)}</div>
        <Pop at={t8 + 3} kieu="moc" style={{ left: 1214, top: 440 }}><svg width={130} height={372}><path d="M16 0 V372 M114 0 V372" stroke="#E0B27C" strokeWidth={15} strokeLinecap="round" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M16 ${26 + i * 40} H114`} stroke="#C98B4E" strokeWidth={13} />)}</svg></Pop>
        {[[110, SKY, "short"], [330, ROSE, "long"], [550, SLATE, "glasses"]].map(([x, c, l], i) => <Ng key={i} at={t8 + i * 3} x={x as number} y={522 - 270} size={270} shirt={c as string} look={l as "short"} mood="happy" moc={[[t9 + 14 + i * 4, "neutral"]]} />)}
        <Pop at={w(b, 8, "dừng")} kieu="moc" style={{ left: 850, top: 522 - 300 }}><svg width={200} height={300} viewBox="0 0 200 300"><rect x={91} y={150} width={18} height={150} fill="#78716C" /><path d="M62 8 H138 L192 62 V138 L138 192 H62 L8 138 V62Z" fill="#DC2626" /><path d="M66 20 H134 L180 66 V134 L134 180 H66 L20 134 V66Z" fill="none" stroke="#fff" strokeWidth={7} /><text x={100} y={122} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}` }} fill="#fff">DỪNG</text></svg></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${muot(f, t9 + 4, t9 + 44, 0, 288)}px)` }}><Ng at={t8 + 8} x={1164} y={290} size={230} shirt={AMBER} look="bun" mood="neutral" moc={[[t9 + 30, "happy"]]} /></div>
        <Pop at={t8 + 6} kieu="moc" style={{ left: 1500, top: 524 - 290 }}><Cay h={290} gio={Math.sin(f / 20)} /></Pop>
      </Phase>
      <Phase from={t10} to={t12 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={80} base={<>Đọc dọc: <Acc>ai cũng 1 tháng tuổi</Acc></>} steps={[[s(b, 11, 1.6), <>Năm nhóm, <Acc c={DO}>vẫn 45%</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d="M650 262 L500 836 H1000 L850 262Z" fill="#FDE68A" opacity={0.55 * ti(f, t10 + 6, 14)} /><path d="M640 266 Q650 214 700 214 H800 Q850 214 860 266Z" fill="#475569" /><path d="M812 214 Q850 214 860 266 H824Z" fill="#1C1008" opacity={0.22} /><ellipse cx={750} cy={266} rx={96} ry={11} fill="#FEF3C7" /></svg>
        {NEW.slice(0, 5).map((_, r) => { const y = 292 + r * 109; return <React.Fragment key={r}>
          <Pop at={t10 + 2 + r * 2} kieu="xoay" style={{ left: 110, top: y + 10, width: 104, height: 74, borderRadius: 16, background: COL[r], textAlign: "center", ...TO(48, "#fff"), lineHeight: "72px" }}>T{r + 1}</Pop>
          <div style={{ position: "absolute", left: 0, top: 0, opacity: 0.28 }}><div style={{ position: "absolute", left: 250, top: y }}><Lo w={240} h={94} v={100} c={COL[r]} /></div>{r < 4 && <div style={{ position: "absolute", left: 1010, top: y }}><Lo w={240} h={94} v={30} c={COL[r]} /></div>}</div>
          <Pop at={t10 + 3 + r * 3} kieu="moc" style={{ left: 545, top: y }}><LoSo at={G45[r]} w={410} h={94} v={45} c={COL[r]} /></Pop>
          <div style={{ position: "absolute", left: 230, top: y + 95, width: r < 4 ? 1040 : 750, height: 13, borderRadius: 5, background: "#B7793C", boxShadow: "inset 0 -4px 0 rgba(28,16,8,.2)" }} />
        </React.Fragment>; })}
        <Ng at={t10 + 3} x={1340} size={430} shirt={AMBER} look="bun" mood="neutral" moc={[[s(b, 11, 1.6), "worried"]]} />
        <Chu at={s(b, 11, 1.6)} x={1556} y={262} w={520} size={104} c={DO}>vẫn 45%</Chu>
        <Note top={862}>% khách còn quay lại mua · số minh hoạ</Note>
      </Phase>
      <Phase from={t12}>
        <Dat y={DAT0} />
        <Dau0 at={t12} size={80} base={<>Nửa năm, <Acc>chạy đủ chương trình</Acc></>} steps={[[t13, <>Khách vào sau <Acc c={DO}>không ở lại lâu hơn</Acc></>]]} />
        <Pop at={t12} kieu="xoay" style={{ left: 120, top: DAT0 - 470, width: 420, height: 470 }}><div style={{ position: "absolute", inset: 0, borderRadius: 26, background: "#fff", boxShadow: "0 18px 40px -18px rgba(0,0,0,.4)" }} />{[5, 4, 3, 2, 1, 0].map((m) => { const k = m === 5 ? 0 : muot(f, lat(m), lat(m) + 10, 0, 1); return k >= 1 ? null : <div key={m} style={{ position: "absolute", inset: 0, borderRadius: 26, background: "#fff", textAlign: "center", transformOrigin: "0 100%", transform: `translate(${-k * 30}px, ${k * k * 90}px) rotate(${-k * 26}deg)`, opacity: muot(f, lat(m) + 3, lat(m) + 10, 1, 0) || (m === 5 ? 1 : 0), ...TO(260), lineHeight: "480px", paddingTop: 50, boxSizing: "border-box" }}>{m + 1}</div>; })}<div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 112, borderRadius: "26px 26px 0 0", background: C.acc, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.14)", textAlign: "center", ...TO(68, "#fff"), lineHeight: "100px" }}>tháng</div></Pop>
        <Khi den={t13 + 2} d={12}>{[<Mac key="a" size={250} chu="−20%" />, <Icon key="c" name="phoneLive" size={330} />, <Qua key="b" size={210} />].map((v, i) => <Pop key={i} at={w(b, 12, "chạy") - 2 + i * 7} kieu="moc" style={{ left: [1240, 1420, 1620][i], top: DAT0 - [155, 318, 204][i], zIndex: 2 - (i % 2) }}>{v}</Pop>)}</Khi>
        {/* máy chạy bộ nhìn thẳng: chạy hoài, số đứng yên */}
        <svg width={620} height={130} viewBox="0 0 620 130" style={{ position: "absolute", left: 600, top: DAT0 - 128 }}><path d="M90 0 H530 L610 104 H10Z" fill="#292524" />{Array.from({ length: 5 }, (_, i) => { const p = ((f * 1.6 + i * 20) % 100) / 100, y = p * 104, n = 220 + p * 80; return <path key={i} d={`M${310 - n} ${y} H${310 + n}`} stroke="#fff" strokeWidth={3 + p * 5} opacity={0.22} />; })}<path d="M90 0 L10 104 H42 L112 0Z M530 0 L610 104 H578 L508 0Z" fill="#64748B" /><rect x={4} y={102} width={612} height={26} rx={10} fill="#44403C" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${Math.sin(f / 3.4) * 9}px, ${-Math.abs(Math.sin(f / 3.4)) * 20}px)` }}><Ng at={t12 - 16} x={710} y={264} size={400} shirt={AMBER} look="bun" mood="neutral" moc={[[t12 + 26, "worried"]]} /></div>
        <Pop at={t12} kieu="moc" style={{ left: 640, top: 560 }}><svg width={540} height={236} viewBox="0 0 540 236" style={{ display: "block", overflow: "visible" }}><path d="M36 120 L8 236 M504 120 L532 236" stroke="#64748B" strokeWidth={30} strokeLinecap="round" /><rect width={540} height={170} rx={34} fill="#475569" /><rect y={132} width={540} height={38} rx={19} fill="#1C1008" opacity={0.2} /><rect x={90} y={18} width={360} height={118} rx={20} fill="#0F172A" /><circle cx={46} cy={76} r={20} fill="#EF4444" /><circle cx={494} cy={76} r={20} fill="#22C55E" /><text x={270} y={114} textAnchor="middle" style={{ font: `800 104px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#4ADE80">45%</text></svg></Pop>
        {/* đường phẳng lì năm nhóm */}
        <Pop at={t13 + 1} kieu="moc" style={{ left: 1290, top: 300 }}><svg width={530} height={536} viewBox="0 0 530 536" style={{ display: "block", overflow: "visible" }}><path d="M90 440 L60 536 M440 440 L470 536" stroke="#8A5A34" strokeWidth={18} strokeLinecap="round" /><rect width={530} height={450} rx={24} fill="#8A5A34" /><rect x={18} y={18} width={494} height={414} rx={12} fill="#F8FAFC" /><path d="M50 366 H486" stroke="#A8A29E" strokeWidth={6} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => { const at = t13 + 4 + i * 11, k = swing(f, at, 11, 130), x = 58 + i * 88; return <g key={i}><rect x={x} y={363 - 126 * k} width={66} height={Math.max(0, 126 * k)} rx={9} fill={COL[i]} /><text x={x + 33} y={216} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink} opacity={ti(f, at + 6)}>45</text><text x={x + 33} y={414} textAnchor="middle" style={{ font: `800 40px ${DISPLAY}` }} fill={C.ink2} opacity={ti(f, at)}>T{i + 1}</text></g>; })}<path d="M46 236 H490" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, t13 + 56, t13 + 74, 1, 0)} opacity={ti(f, t13 + 56, 4)} stroke={C.bad} strokeWidth={10} strokeLinecap="round" /></svg></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Shop đi chậm như rùa · bốn cái xô lỗ nhỏ dần · tháng ba đổi gì ---------- */
const R2 = [[100, 45, 32, 27, 24], [100, 52, 38, 33], [100, 58, 44], [100, 64], [100]];
const Rua: React.FC<{ f: number }> = ({ f }) => { const g = (p: number) => Math.sin(f / 5 + p) * 13; return <svg width={460} height={300} viewBox="0 0 460 300" style={{ display: "block", overflow: "visible" }}>
  {[[120, 0], [290, 2.2]].map(([x, p]) => <path key={x} d={`M${x} 214 L${x + g(p + 1.6)} 276`} stroke="#4D7C0F" strokeWidth={46} strokeLinecap="round" />)}
  <path d="M66 226 Q26 226 14 250 Q44 254 82 244Z" fill="#65A30D" /><path d="M330 214 Q352 150 372 118 Q396 82 428 96 Q460 114 446 152 Q432 184 400 188 Q388 226 356 238Z" fill="#84CC16" /><path d="M400 188 Q388 226 356 238 L330 230 Q372 210 386 178Z" fill="#1C1008" opacity={0.14} /><circle cx={420} cy={126} r={9} fill="#1C1917" /><circle cx={423} cy={123} r={3} fill="#fff" /><path d="M416 160 Q430 166 442 154" stroke="#3F6212" strokeWidth={6} strokeLinecap="round" fill="none" />
  <path d="M52 226 Q60 60 206 54 Q352 60 362 226 Q206 250 52 226Z" fill="#047857" /><path d="M206 54 Q352 60 362 226 Q320 234 276 236 Q320 130 206 54Z" fill="#1C1008" opacity={0.16} /><path d="M206 92 L262 124 V178 L206 208 L150 178 V124Z" fill="#34D399" opacity={0.65} /><path d="M206 92 V58 M262 124 L310 96 M262 178 L336 214 M150 178 L76 214 M150 124 L104 96" stroke="#34D399" strokeWidth={8} opacity={0.6} strokeLinecap="round" /><path d="M92 146 Q110 92 160 74" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.45} /><path d="M46 218 Q206 256 368 218 Q372 240 356 246 Q206 270 58 246 Q42 240 46 218Z" fill="#A3E635" />
  {[[170, 3.4], [336, 1]].map(([x, p]) => <g key={x}><path d={`M${x} 226 L${x + g(p)} 278`} stroke="#84CC16" strokeWidth={50} strokeLinecap="round" /></g>)}
</svg>; };
/** tờ lịch một tháng, dấu hỏi to */
const LichHoi: React.FC<{ w?: number; hoi: number }> = ({ w: W = 440, hoi }) => <div style={{ position: "relative", width: W, height: W * 1.08, background: "#fff", borderRadius: 34, boxShadow: "0 20px 44px -18px rgba(0,0,0,.4)" }}><div style={{ height: 120, borderRadius: "34px 34px 0 0", background: COL[2], boxShadow: "inset 0 -16px 0 rgba(28,16,8,.14)", textAlign: "center", ...TO(72, "#fff"), lineHeight: "108px" }}>tháng{"\u2009 "}3</div>{[0.1, 0.9].map((k) => <div key={k} style={{ position: "absolute", left: W * k - 11, top: -26, width: 22, height: 64, borderRadius: 11, background: "#A8A29E" }} />)}<div style={{ position: "absolute", left: 0, right: 0, top: 118, textAlign: "center", ...TO(290, C.acc), lineHeight: "350px", transform: `rotate(${(1 - hoi) * -40}deg) scale(${0.3 + 0.7 * hoi})`, opacity: Math.min(1, hoi) }}>?</div></div>;
const XopHoi: React.FC<{ k: number }> = ({ k }) => <svg width={300} height={246} viewBox="0 0 300 246" style={{ display: "block", overflow: "visible", clipPath: `inset(-20px ${100 - k * 106}% -20px -20px)` }}><rect x={-8} y={-6} width={316} height={252} rx={26} fill="#BAE6FD" opacity={0.72} />{Array.from({ length: 48 }, (_, i) => <g key={i}><circle cx={24 + (i % 8) * 36} cy={22 + Math.floor(i / 8) * 40} r={14} fill="#E0F2FE" opacity={0.9} /><path d={`M${16 + (i % 8) * 36} ${20 + Math.floor(i / 8) * 40} q2 -8 10 -8`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}<rect x={118} y={-6} width={62} height={252} fill="#F43F5E" opacity={0.85} /></svg>;
const TinNhan: React.FC<{ w?: number }> = ({ w: W = 210 }) => <svg width={W} height={W * 1.86} viewBox="0 0 210 390" style={{ display: "block" }}><rect width={210} height={390} rx={32} fill="#1E1B2E" /><rect x={11} y={11} width={188} height={368} rx={22} fill="#EEF2FF" /><rect x={74} y={20} width={62} height={11} rx={6} fill="#1E1B2E" /><rect x={62} y={64} width={122} height={74} rx={20} fill={C.acc} /><path d="M80 90 H166 M80 112 H138" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><rect x={26} y={164} width={112} height={56} rx={20} fill="#fff" /><path d="M66 206 C40 188 48 174 58 176 Q64 178 66 184 Q68 178 76 176 C86 174 92 188 66 206Z" fill={ROSE} transform="translate(16 2)" /><rect x={26} y={318} width={158} height={40} rx={20} fill="#fff" /></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13);
  const at = [s(b, 3), s(b, 4), s(b, 5), s(b, 6)], LO = [1, 0.74, 0.48, 0.26], bo = Math.max(0, f - 6) * 1.35;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dau0 at={0} size={88} base={<>Một <Acc c={XANH}>shop khác</Acc></>} steps={[[t1, <>Tổng khách <Acc c={DO}>tăng chậm hơn</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 100, top: 560 }}><svg width={1720} height={286} viewBox="0 0 1720 286" style={{ display: "block" }}><path d="M0 196 H700 L1720 20 V256 Q1720 286 1690 286 H30 Q0 286 0 256Z" fill="#86C06C" /><path d="M0 196 H700 L1720 20 V46 L704 222 H0Z" fill="#fff" opacity={0.28} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${60 + i * 140} 262 q6 -26 0 -30 M${72 + i * 140} 262 q2 -18 12 -22`} stroke="#3F6212" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.4} />)}</svg></Pop>
        <Pop at={1} kieu="moc" style={{ left: 120, top: 768 - 432 }}><Quan size={540} c={EMERALD} /></Pop>
        <Ng at={5} x={560} y={768 - 300} size={300} shirt={EMERALD} look="glasses" mood="happy" moc={[[w(b, 1, "nhìn"), "blank"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 6), transform: `translate(${900 + bo}px, ${486 - bo * 0.1725}px) rotate(-9.8deg)`, transformOrigin: "200px 290px" }}><Rua f={f} /><div style={{ position: "absolute", left: 30, top: -46, width: 350, textAlign: "center", opacity: ti(f, w(b, 1, "Tổng")) }}><span style={{ display: "inline-block", whiteSpace: "nowrap", background: C.acc, borderRadius: 18, padding: "4px 26px 10px", ...TO(52, "#fff") }}>tổng khách</span></div></div>
      </Phase>
      <Phase from={t2} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Đọc dọc: <Acc>một tháng tuổi</Acc></>} steps={[[t8, <>Cái lỗ <Acc c={XANH}>đang nhỏ lại</Acc></>], [t7, <>Nhóm sau <Acc c={XANH}>ở lại nhiều hơn</Acc></>]]} />
        {at.map((a, i) => { const k = muot(f, a - 2, a + 16, 0, 1), v = R2[i][1]; return <React.Fragment key={i}>
          <Pop at={t2 + i * 4} kieu="moc" style={{ left: 104 + i * 436, top: DAT0 - 421 }}><Xo w={400} lop={[{ h: (v / 100) * k, c: COL[i] }]} lo={LO[i]} ro={LO[i] * k} vong={muot(f, t8 + i * 5, t8 + i * 5 + 9, 0, 1) * (i === 3 ? 1 : 0.8)} /><div style={{ position: "absolute", left: 0, width: 400, top: 268, textAlign: "center", ...TO(56, "#fff"), opacity: k }}>nhóm T{i + 1}</div></Pop>
          <Chu at={a} x={304 + i * 436} y={262} w={420} size={128} c={C.ink}>{v}%</Chu>
        </React.Fragment>; })}
        <Note top={862}>% khách còn quay lại sau một tháng · số minh hoạ</Note>
      </Phase>
      <Phase from={t9} to={t12 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Từ tháng 3, <Acc>mình đổi cái gì?</Acc></>} steps={[[t11, <>Nhắn <Acc>hỏi thăm khách?</Acc></>], [t10, <>Gói hàng <Acc>kỹ hơn?</Acc></>]]} />
        <Ng at={t9} x={110} size={430} shirt={EMERALD} look="glasses" mood="neutral" moc={[[t10, "happy"]]} />
        <Pop at={t9 + 6} kieu="treo" style={{ left: 600, top: DAT0 - 475 }}><LichHoi hoi={swing(f, w(b, 9, "đổi"), 9, 130)} /></Pop>
        <Pop at={t9 + 12} kieu="moc" style={{ left: 1110, top: DAT0 - 246 }}><div style={{ position: "relative" }}><div style={{ position: "absolute", left: 0, top: 6 }}><Thung size={300} /></div><XopHoi k={muot(f, t10 + 6, t10 + 26, 0, 1)} /></div></Pop>
        <Pop at={t9 + 18} kieu="moc" style={{ left: 1540, top: DAT0 - 400 }}><TinNhan w={215} /></Pop>
        <Bong at={w(b, 11, "hỏi")} x={1300} y={304} size={48} duoi="phai">Hàng tới ổn không?</Bong>
      </Phase>
      <Phase from={t12}>
        <Dat y={DAT0} />
        <Dau0 at={t12} size={84} base={<>Bảng <Acc c={DO}>không trả lời giùm</Acc></>} steps={[[t13, <>Nó chỉ <Acc c={XANH}>đúng chỗ để hỏi</Acc></>]]} />
        <Ng at={t12} x={104} size={400} shirt={EMERALD} look="glasses" mood="worried" moc={[[t13 + 12, "happy"]]} />
        <Khi den={t13 + 2}><Bong at={t12 + 2} x={150} y={318} size={50}>Vì sao vậy?</Bong></Khi>
        <Lac at={t12 + 8} goc={1.6} dai={40}><div style={{ position: "relative", width: 1920, height: 850 }}><Ke rows={R2} mau={A6} x={620} top={306} cw={152} rh={105} at={(r, c) => t12 - 14 + r * 2 + c * 2} tag={(r) => t12 + r} mo={(r) => (r === 2 ? 1 : 1 - 0.72 * ti(f, t13, 12))} /></div></Lac>
        <Pop at={w(b, 13, "chỉ")} kieu="moc" style={{ left: 1226, top: 516, zIndex: 3 }}><div style={{ transform: `translateX(${Math.sin(Math.max(0, f - t13 - 20) / 5) * 9}px)` }}><Bien trai w={470} cao={DAT0 - 516} c={C.bad} size={60} chu="hỏi ở đây" /></div></Pop>
        <Note top={862}>% khách còn quay lại mua · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Hai vỏ chuối: so lệch tuổi · nhóm quá nhỏ ---------- */
const VoChuoi: React.FC<{ w?: number }> = ({ w: W = 280 }) => <svg width={W} height={W * 0.5} viewBox="0 0 280 140" style={{ display: "block", overflow: "visible" }}><ellipse cx={140} cy={132} rx={128} ry={9} fill="#1C1008" opacity={0.13} /><path d="M128 30 Q60 36 10 118 Q8 130 22 128 Q80 96 132 92Z" fill="#FACC15" /><path d="M150 30 Q222 36 270 116 Q274 130 258 128 Q200 96 146 92Z" fill="#EAB308" /><path d="M124 26 Q96 84 104 126 Q112 138 124 128 Q148 80 158 28Z" fill="#FDE047" /><path d="M156 28 Q170 84 190 122 Q182 136 168 128 Q138 90 138 40Z" fill="#FACC15" /><path d="M118 34 L128 4 H150 L160 34 Q140 46 118 34Z" fill="#CA8A04" /><rect x={126} y={0} width={26} height={12} rx={4} fill="#713F12" /><path d="M112 118 Q112 80 130 46" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5} /></svg>;
const VuongMien: React.FC = () => <svg width={190} height={112} viewBox="0 0 190 112" style={{ display: "block", overflow: "visible" }}><path d="M14 104 L4 30 L54 62 L95 6 L136 62 L186 30 L176 104Z" fill="#FBBF24" /><path d="M95 6 L136 62 L186 30 L176 104 H118Z" fill="#D97706" opacity={0.4} /><rect x={14} y={88} width={162} height={20} rx={6} fill="#D97706" />{[[4, 28, ROSE], [95, 6, SKY], [186, 28, EMERALD]].map(([x, y, c]) => <circle key={x} cx={x as number} cy={y as number} r={10} fill={c as string} />)}</svg>;
/** ly nước có mặt: gia = râu bạc, be = ngậm ti giả */
const LyMat: React.FC<{ v: number; c: string; gia?: number; be?: number; vui?: number }> = ({ v, c, gia = 0, be = 0, vui = 0 }) => { const f = useCurrentFrame(), nhay = f % 97 < 5; return <div style={{ position: "relative", width: 330, height: 450 }}><Lo w={330} h={450} v={v} c={c} /><svg width={330} height={450} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
  {[112, 218].map((x) => nhay ? <path key={x} d={`M${x - 15} 128 q15 8 30 0`} stroke="#1C1917" strokeWidth={7} fill="none" strokeLinecap="round" /> : <g key={x}><ellipse cx={x} cy={128} rx={15} ry={19} fill="#1C1917" /><circle cx={x + 5} cy={121} r={5.5} fill="#fff" /></g>)}<circle cx={78} cy={162} r={17} fill="#FB7185" opacity={0.45} /><circle cx={252} cy={162} r={17} fill="#FB7185" opacity={0.45} />
  <path d={`M138 166 Q165 ${176 + vui * 22} 192 166`} stroke="#7F1D1D" strokeWidth={8} strokeLinecap="round" fill="none" opacity={(1 - be) * (1 - gia)} />
  <g opacity={gia}><path d="M92 158 Q128 146 165 160 Q202 146 238 158 Q242 236 165 258 Q88 236 92 158Z" fill="#CFCAC5" /><path d="M165 160 Q202 146 238 158 Q242 236 165 258 Q214 214 165 160Z" fill="#1C1008" opacity={0.1} /><path d="M146 186 Q165 198 184 186" stroke="#7F1D1D" strokeWidth={7} strokeLinecap="round" fill="none" /><path d="M88 96 Q110 82 134 94 M196 94 Q220 82 242 96" stroke="#D6D3D1" strokeWidth={13} strokeLinecap="round" fill="none" /></g>
  <g opacity={be}><rect x={122} y={160} width={86} height={44} rx={22} fill={SKY} /><circle cx={165} cy={182} r={14} fill="#fff" /><circle cx={165} cy={210} r={20} fill="none" stroke="#0369A1" strokeWidth={9} /><path d="M165 -6 Q150 -44 176 -52 Q196 -48 184 -30" stroke="#6B4636" strokeWidth={10} strokeLinecap="round" fill="none" /></g>
</svg><div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", ...TO(118), WebkitTextStroke: "20px #fff", paintOrder: "stroke fill" }}>{v}%</div></div>; };
const TiGia: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={42} y={44.5} width={16} height={8} rx={4} fill={SKY} /><circle cx={50} cy={48.5} r={2.6} fill="#fff" /><circle cx={50} cy={54} r={3.6} fill="none" stroke="#0369A1" strokeWidth={1.7} /></svg>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11);
  const nam = w(b, 2, "45") - 34, sau = w(b, 6, "sáu"), mot = w(b, 6, "một"), cung = w(b, 7, "cùng"), roi1 = w(b, 9, "còn"), ph = [w(b, 9, "80%"), w(b, 10, "sáu")];
  const mien = Math.max(0, f - t4);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <div style={{ position: "absolute", left: 100, top: DAT0 - 90, width: 1720, height: 96, borderRadius: 24, background: "#6B6560" }}>{Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: 40 + i * 190, top: 46, width: 110, height: 10, borderRadius: 5, background: "#fff", opacity: 0.7 }} />)}</div>
        <Dau0 at={0} size={88} base={<>Hai chỗ <Acc c={DO}>hay đọc nhầm</Acc></>} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${muot(f, 0, 58, 0, 170)}px, ${-Math.abs(Math.sin(f / 5)) * 12}px)` }}><Ng at={0} x={130} y={DAT0 - 440 - 60} size={440} shirt={AMBER} look="bun" mood="happy" moc={[[32, "worried"]]} /></div>
        {[[850, 1, 8], [1390, 2, 15]].map(([x, n, at]) => <React.Fragment key={n}><Pop at={at + 3} kieu="moc" style={{ left: x + 100, top: 300 }}><svg width={150} height={400} style={{ overflow: "visible" }}><path d="M75 100 V390" stroke="#A8703A" strokeWidth={18} strokeLinecap="round" /><path d="M75 -6 L160 140 H-10Z" fill={AMBER} stroke={AMBER} strokeWidth={16} strokeLinejoin="round" /><text x={75} y={126} textAnchor="middle" style={{ font: `800 104px ${DISPLAY}` }} fill="#3B1D04">{n}</text></svg></Pop><Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - 215 }}><VoChuoi w={350} /></Pop></React.Fragment>)}
      </Phase>
      <Phase from={t1} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Nhầm 1: <Acc c={DO}>so lệch tuổi</Acc></>} steps={[[t5, <>Nó <Acc>mới một tháng tuổi</Acc> thôi</>], [t3, <>Nhóm T5 <Acc>giỏi hơn hả?</Acc></>]]} />
        {([[200, 0, 20, t1 + 2], [820, 4, 45, t1 + 8]] as [number, number, number, number][]).map(([x, c, v, at], i) => <React.Fragment key={i}><Pop at={at} kieu="moc" style={{ left: x - 30, top: DAT0 - 76, width: 390, height: 76, borderRadius: "16px 16px 0 0", background: "#57504A", boxShadow: "inset 0 10px 0 rgba(255,255,255,.14)", textAlign: "center", ...TO(48, "#fff"), lineHeight: "78px" }}>nhóm T{c + 1}</Pop><Pop at={at + 2} kieu="moc" style={{ left: x, top: DAT0 - 76 - 450 }}><LyMat v={v} c={COL[c]} gia={i ? 0 : ti(f, t5, 12)} be={i ? ti(f, t5, 12) : 0} vui={i ? 1 : 0} /></Pop></React.Fragment>)}
        {f >= t3 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t3, 4) * muot(f, t4 + 14, t4 + 24, 1, 0), transform: `translate(${909 + mien * 13}px, ${226 - nay(f, t3, 11) * 18 + 0.9 * mien * mien}px) rotate(${mien * 6}deg)` }}><div style={{ width: 152, height: 90 }}><div style={{ transform: "scale(.8)", transformOrigin: "0 0" }}><VuongMien /></div></div></div>}
        <Khi den={t5 + 6}><Dau at={t4} x={846} y={470} size={110} goc={-9}>KHÔNG</Dau></Khi>
        <Khi tu={t5}><Chu at={t5} x={676} y={452} w={290} size={62} c={COL[0]}>5{"\u2009 "}tháng<br />tuổi</Chu><Chu at={w(b, 5, "một")} x={1300} y={452} w={290} size={62} c="#BE123C">1{"\u2009 "}tháng<br />tuổi</Chu></Khi>
        <Ng at={t1 + 4} x={1430} size={390} shirt={AMBER} look="bun" mood="neutral" moc={[[t3, "happy"], [t4 + 4, "worried"], [t5 + 14, "happy"]]} />
        <Note top={862}>% khách còn quay lại mua · số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>So chiều cao <Acc c={DO}>lệch tuổi</Acc></>} steps={[[t7, <>Muốn so, <Acc c={XANH}>so lúc cùng tuổi</Acc></>]]} />
        <Len at={t6} style={{ left: 860, top: 232 }}><svg width={200} height={604} viewBox="0 0 200 604"><rect width={200} height={604} rx={22} fill="#FDE68A" /><rect x={168} width={32} height={604} rx={12} fill="#1C1008" opacity={0.1} /><path d="M100 30 V590" stroke="#fff" strokeWidth={10} opacity={0.6} />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M0 ${594 - i * 40} h${i % 5 ? 34 : 60} M200 ${594 - i * 40} h${i % 5 ? -34 : -60}`} stroke="#92400E" strokeWidth={7} />)}<circle cx={100} cy={80} r={34} fill="#fff" opacity={0.8} /><path d="M100 102 C62 74 74 54 88 58 Q98 60 100 70 Q102 60 112 58 C126 54 138 74 100 102Z" fill={ROSE} /></svg></Len>
        <Khi den={cung}><Ng at={t6 + 4} x={300} size={520} shirt={SKY} look="short" mood="happy" /><div style={{ position: "absolute", left: 500, top: 0, height: 6 }} /><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M640 ${DAT0 - 454} H${640 + 260 * ti(f, sau, 14)}`} stroke={SKY} strokeWidth={8} strokeDasharray="22 14" opacity={ti(f, sau)} /></svg><Chu at={sau} x={250} y={360} w={300} size={76} c="#0369A1">6{"\u2009 "}tuổi</Chu></Khi>
        <Khi tu={cung - 1}><Pop at={cung} kieu="moc" style={{ left: 330, top: DAT0 - 420, width: 440, height: 420 }}><svg width={440} height={420} style={{ position: "absolute" }}><rect width={440} height={420} rx={20} fill="#8A5A34" /><rect x={20} y={20} width={400} height={400} rx={8} fill="#DBEAFE" /><rect x={20} y={392} width={400} height={28} fill="#8A5A34" /></svg><div style={{ position: "absolute", left: 64, top: 80 }}><Person size={312} shirt={SKY} look="short" mood="happy" /><TiGia size={312} /></div></Pop><Chu at={cung + 6} x={550} y={330} w={460} size={62} c="#0369A1">ảnh lúc 1 tuổi</Chu></Khi>
        <Ng at={mot - 4} x={1180} y={DAT0 - 340} size={340} shirt={ROSE} look="curly" mood="happy" /><div style={{ position: "absolute", left: 1180, top: DAT0 - 340, opacity: ti(f, mot + 6) }}><TiGia size={340} /></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${1280} ${DAT0 - 302} H${1280 - 226 * ti(f, mot + 4, 14)}`} stroke={ROSE} strokeWidth={8} strokeDasharray="22 14" opacity={ti(f, mot + 4)} /></svg>
        <Chu at={mot} x={1350} y={400} w={320} size={76} c="#BE123C">1{"\u2009 "}tuổi</Chu>
      </Phase>
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Nhầm 2: <Acc c={DO}>nhóm quá nhỏ</Acc></>} steps={[[t11, <>Cạnh phần trăm, <Acc>để số người</Acc></>], [t10, <>Một người đổi ý, <Acc c={DO}>rớt còn 60%</Acc></>], [t9, <>5 khách, còn 4: <Acc>80%</Acc></>]]} />
        <Pop at={t8} kieu="moc" style={{ left: 110, top: 676 }}><svg width={1180} height={160} viewBox="0 0 1180 160" style={{ display: "block" }}><path d="M70 40 V160 M590 40 V160 M1110 40 V160" stroke="#8A5A34" strokeWidth={30} /><rect width={1180} height={46} rx={14} fill="#C98B4E" /><rect y={30} width={1180} height={16} rx={8} fill="#1C1008" opacity={0.18} /></svg></Pop>
        {[0, 1, 2, 3, 4].map((i) => { const at = i === 4 ? roi1 - 4 : i === 3 ? w(b, 10, "đổi") - 4 : 1e6, k = muot(f, at, at + 26, 0, 1), x = 128 + i * 230; return k >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: k > 0 ? 3 : 1, opacity: muot(f, at + 14, at + 26, 1, 0), transform: `translate(${k * (i === 4 ? 230 : 420)}px, ${k * 150 - Math.sin(k * Math.PI) * 70}px)` }}><Ng at={t8 + 2 + i * 3} x={x} y={680 - 226} size={226} shirt={COL[i]} look={(["short", "bob", "glasses", "bun", "curly"] as const)[i]} mood="happy" moc={i > 2 ? [[at - 10, "blank"]] : [[t10 + 16, "neutral"]]} /></div>; })}
        <Pop at={t8 + 4} kieu="treo" style={{ left: 1390, top: 216 }}><svg width={420} height={330} viewBox="0 0 420 330" style={{ display: "block", overflow: "visible" }}><path d="M80 90 L210 6 L340 90" fill="none" stroke="#A3917B" strokeWidth={9} strokeLinejoin="round" /><circle cx={210} cy={8} r={13} fill="#57504A" /><rect y={84} width={420} height={236} rx={34} fill={pha(f, ph[1] - 4, C.acc, "#DC2626")} /><rect y={284} width={420} height={36} rx={18} fill="#1C1008" opacity={0.16} />{([["100%", -1e6, ph[0]], ["80%", ph[0], ph[1]], ["60%", ph[1], 1e6]] as [string, number, number][]).map(([t, a, z]) => <text key={t} x={210} y={248} textAnchor="middle" style={{ font: `800 ${t.length > 3 ? 144 : 166}px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff" opacity={muot(f, a - 1, a + 8, 0, 1) * muot(f, z - 9, z - 1, 1, 0)}>{t}</text>)}</svg></Pop>
        <Pop at={t11 + 4} kieu="treo" style={{ left: 1390, top: 532, width: 420 }}><svg width={420} height={40} style={{ display: "block" }}><path d="M90 0 V40 M330 0 V40" stroke="#A3917B" strokeWidth={9} /></svg><div style={{ height: 130, borderRadius: 28, background: AMBER, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.14)", textAlign: "center", ...TO(70, "#3B1D04"), lineHeight: "116px" }}>3 / 5 người</div></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5);
  const S4 = A.slice(0, 4).map((r, i) => r.slice(0, 4 - i).concat());
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 330, top: 150, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 44, height: 500, boxSizing: "border-box" }}><Pop at={w(b, 1, "khách")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Khách mua lần đầu theo từng tháng, sau đó còn bao nhiêu người quay lại?</UserBubble></Pop></div></AppWindow></Pop>
        <Pop at={w(b, 0, "SME")} style={{ left: 330, top: 745 }}><Tag size={36}>từ gói SME Growth</Tag></Pop>
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        <Pop at={t2} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ height: 660 }} /></AppWindow></Pop>
        <Bang rows={S4} ns={NEW} x={450} top={220} cw={210} rh={112} at={(r, c) => t2 + 4 + r * 4 + c * 3} />
        <Pop at={s(b, 4)} style={{ left: 1270, top: 624 }}><Tag color={C.ink2} bg={C.bg2} size={32}>tháng chưa tới</Tag></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}>
        <Bang rows={A} x={150} top={200} cw={130} rh={84} on={f >= s(b, 7) ? (_r, c) => c === 1 : f >= s(b, 6) ? (r) => r === 0 : undefined} />
        <Pop at={s(b, 6)} style={{ left: 1210, top: 290, font: `800 58px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>→ Ngang:<br /><Acc>tốc độ rỉ</Acc></Pop><Pop at={s(b, 7)} style={{ left: 1210, top: 490, font: `800 58px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>↓ Dọc:<br /><Acc>có khá lên không</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Bảng tổng đi lên · nhóm mới với nhóm cũ · đang xây hay đang rót nước ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), dung = w(b, 0, "đừng"), day = 0.6 + 0.14 * muot(f, t3, t4, 0, 1), XT = DAT0 - 442;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Con số tổng <Acc c={XANH}>đi lên</Acc></>} steps={[[dung, <>…khoan, <Acc c={DO}>đừng vội mừng</Acc></>]]} />
        <Ng at={0} x={130} size={440} shirt={AMBER} look="bun" mood="happy" moc={[[dung + 4, "neutral"]]} />
        <Pop at={2} kieu="moc" style={{ left: 700, top: 250 }}><svg width={1060} height={586} viewBox="0 0 1060 586" style={{ display: "block", overflow: "visible" }}><path d="M480 500 H580 L604 570 H456Z" fill="#94A3B8" /><rect x={390} y={560} width={280} height={26} rx={12} fill="#64748B" /><rect width={1060} height={510} rx={36} fill="#1E293B" /><rect x={24} y={24} width={1012} height={462} rx={18} fill="#F8FAFC" />{TOT.map((t, m) => { const H = t * 0.4 * swing(f, 8 + m * 5, 11, 120); return <g key={m}><rect x={76 + m * 156} y={450 - H} width={118} height={H} rx={12} fill={C.acc} /><rect x={160 + m * 156} y={450 - H} width={34} height={H} rx={10} fill="#1C1008" opacity={0.12} /><text x={135 + m * 156} y={428 - t * 0.4} textAnchor="middle" style={{ font: `800 48px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink} opacity={ti(f, 14 + m * 5)}>{t}</text></g>; })}<path d="M50 450 H1010" stroke="#94A3B8" strokeWidth={7} strokeLinecap="round" /></svg></Pop>
        <GiayMau tu={6} tat={dung - 4} />
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t1} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Nhóm mới có <Acc>ở lại lâu hơn</Acc> không?</>} />
        {([[230, 0, "nhóm cũ", 45, t1], [1360, 4, "nhóm mới", 45 + 17 * Math.sin((f - t1) / 9), t1 + 8]] as [number, number, string, number, number][]).map(([x, c, t, v, at], i) => <React.Fragment key={i}><Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - 460 }}><Lo w={330} h={460} v={v} c={COL[c]} so={i ? "?" : "45%"} size={i ? 190 : 118} /></Pop><Chu at={at + 4} x={x + 165} y={290} w={440} size={64} c={i ? "#BE123C" : COL[0]}>{t}</Chu></React.Fragment>)}
        <Ng at={t1 + 3} x={740} size={440} shirt={AMBER} look="bun" mood="neutral" />
        <Pop at={w(b, 1, "ở")} kieu="xoay" style={{ left: 1130, top: 470, zIndex: 3 }}><div style={{ transform: `rotate(${Math.sin(f / 10) * 5}deg)` }}><Lup size={250} /></div></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Có: bạn <Acc c={XANH}>đang xây</Acc></>} steps={[[t3, <>Không: bạn <Acc c={DO}>đang rót nước</Acc></>]]} />
        {Array.from({ length: 48 }, (_, i) => { const r = Math.floor(i / 8), c = i % 8, cua = c >= 5 && c <= 6 && r < 4, at = t2 - 4 + r * 5 + c * 0.7; return cua ? null : <Roi key={i} at={at} x={130 + c * 82} y={DAT0 - 58 - r * 58} cao={90} d={8}><div style={{ width: 79, height: 55, borderRadius: 8, background: (r + c) % 3 ? "#D27A5A" : "#C2694B", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)" }} /></Roi>; })}
        <Pop at={t2 + 3} kieu="moc" style={{ left: 540, top: DAT0 - 230, width: 162, height: 230, borderRadius: "14px 14px 0 0", background: "#8A5A34", boxShadow: "inset -20px 0 0 rgba(28,16,8,.15)" }}><div style={{ position: "absolute", right: 34, top: 118, width: 20, height: 20, borderRadius: 10, background: "#FBBF24" }} /></Pop>
        <Roi at={t2 + 28} x={96} y={DAT0 - 58 * 6 - 118} cao={70}><svg width={724} height={130} viewBox="0 0 724 130" style={{ display: "block" }}>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${i * 120.6} 36 h120.6 v44 a60.3 48 0 0 1 -120.6 0Z`} fill={i % 2 ? "#fff" : EMERALD} />)}<rect width={724} height={44} rx={14} fill="#059669" /><path d="M20 14 H700" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.4} /></svg></Roi>
        <Ng at={t2 + 2} x={210} size={270} shirt={AMBER} look="bun" mood="happy" z={3} /><Pop at={t2 + 4} kieu="moc" style={{ left: 268, top: DAT0 - 276, zIndex: 4 }}><svg width={156} height={90} viewBox="0 0 156 90" style={{ overflow: "visible" }}><path d="M14 76 Q14 6 78 6 Q142 6 142 76Z" fill="#FBBF24" /><path d="M94 8 Q142 16 142 76 H112 Q114 30 94 8Z" fill="#1C1008" opacity={0.14} /><rect x={2} y={70} width={152} height={17} rx={8} fill="#F59E0B" /><path d="M66 8 h24 v62 h-24Z" fill="#fff" opacity={0.4} /></svg></Pop>
        <Phase from={t2}>
          <Pop at={t2 + 4} kieu="moc" style={{ left: 1338, top: 238 }}><VoiNuoc goc={Math.max(0, f - t3) * 7} /></Pop>
          <Dong x={1360} y0={340} y1={XT + matNuoc(day) * 0.75 + 4} k={0.8} dau={muot(f, t3 + 6, t3 + 14, 0, 1)} />
          <Pop at={t2 + 2} kieu="moc" style={{ left: 1070, top: XT }}><Xo w={420} lop={[{ h: day, c: NUOC }]} ro={1} /></Pop>
          <Ng at={t3 - 4} x={1486} size={270} shirt={SKY} look="short" mood="sick" />
        </Phase>
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Cái xô thủng" },
  "02": { S: B02, tag: "Đọc bảng" },
  "03": { S: B03, tag: "Shop khác" },
  "04": { S: B04, tag: "Đọc nhầm" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_COHORT = LV.total;
export const LongCohort = LV.Video;
