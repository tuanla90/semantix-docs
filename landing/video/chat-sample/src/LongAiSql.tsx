import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Swap, Strike, muot, swing, nay,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, SceneMap, Note,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bang, Bien, Bong, Cua, Dat, Dau, Den, Dem, Di, May, Nguoi } from "./vat";
import { Khi, Tan, pha, ti } from "./mem";
import TJ from "../../videos/ai-viet-sql-nghe-data/timings.json";
import BJ from "../../videos/ai-viet-sql-nghe-data/beats.json";

/* BẢN DÀI "AI viết SQL, nghề data đi đâu" (slug ai-viet-sql-nghe-data), dựng theo voice thật.
   Sản phẩm chỉ chạm nhẹ ở beat 05 câu 0 (voice có sẵn, còn đọc "Semantix": cần re-voice; phụ đề đã sửa).
   AI ở phần kiến thức là "AI chung chung". Tiêu đề báo là câu chung, không trích nguồn thật.
   Hình: mình và con máy, chạy đua, cắm nhầm ổ không có thật, bảng công tắc định nghĩa, đòn gánh, la bàn. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "ai-viet-sql-nghe-data");
const MONO = "'DejaVu Sans Mono', monospace";

const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Code: React.FC<{ lines: React.ReactNode[]; size?: number }> = ({ lines, size = 26 }) => (
  <div style={{ background: "#1C1917", color: "#E7E5E4", borderRadius: 12, padding: "20px 26px", font: `500 ${size}px/1.6 ${MONO}` }}>{lines.map((l, i) => <div key={i}>{l}</div>)}</div>
);
const K: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#C4B5FD" }}>{children}</span>;

/* ---------- đồ dùng chung ---------- */
const chu = (size: number, c: string = C.ink, dam = 800): React.CSSProperties => ({ font: `${dam} ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: c, whiteSpace: "nowrap" });
const O: React.FC<{ x: number; y: number; z?: number; children: React.ReactNode; t?: string; goc?: string; o?: number }> = ({ x, y, z, children, t = "", goc, o }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px) ${t}`, transformOrigin: goc }}>{children}</div>;
const Dung: React.FC<{ size?: number; sai?: boolean }> = ({ size = 92, sai }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={46} fill={sai ? C.bad : EMERALD} stroke="#fff" strokeWidth={7} /><path d={sai ? "M34 34 L66 66 M66 34 L34 66" : "M28 52 L44 68 L73 35"} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;
/** đổi vẻ mặt/trạng thái mềm: lớp mới hiện dần đè lên lớp cũ. moc xếp theo thời gian, mốc đầu là trạng thái gốc */
function Lop<T>({ moc, ve }: { moc: [number, T][]; ve: (x: T) => React.ReactNode }) {
  const f = useCurrentFrame(), day = moc.reduce((a, [t], i) => (i && f >= t + 9 ? i : a), 0);
  return <div style={{ display: "grid" }}>{moc.map(([t, x], i) => i < day || (i > day && f < t) ? null : <div key={i} style={{ gridArea: "1 / 1", opacity: i === day ? 1 : muot(f, t, t + 9, 0, 1) }}>{ve(x)}</div>)}</div>;
}
type Vui = "ok" | "sad" | "blank";
type Mat = React.ComponentProps<typeof Person>["mood"];
/** "mình" trong bài */
const Minh: React.FC<{ size?: number; mood?: Mat }> = ({ size = 400, mood = "neutral" }) => <Person size={size} shirt={EMERALD} look="glasses" mood={mood} />;
/** con máy, có thể bịt mắt */
const MayBit: React.FC<{ size: number; bit?: number; mood?: Vui }> = ({ size, bit = 0, mood }) => <div style={{ position: "relative" }}><May size={size} mood={mood} /><svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: bit }}><path d="M16 34 H83 V50 H16Z" fill="#DC2626" /><path d="M83 36 l15 -6 -4 11 7 7 -18 2Z" fill="#B91C1C" /><path d="M16 34 H83 V37 H16Z" fill="#fff" opacity={0.3} /></svg></div>;
/** đồng hồ bấm giờ; goc = độ kim */
const BamGio: React.FC<{ size: number; goc: number }> = ({ size, goc }) => <svg width={size} height={size * 1.15} viewBox="0 0 200 230"><rect x={82} y={2} width={36} height={30} rx={8} fill="#44403C" /><circle cx={100} cy={128} r={96} fill={AMBER} /><path d="M126 36 A96 96 0 0 1 126 220 A120 120 0 0 0 126 36Z" fill="#1C1008" opacity={0.14} /><circle cx={100} cy={128} r={74} fill="#fff" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 62 v12" stroke="#A8A29E" strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 30} 100 128)`} />)}<path d={`M100 128 L100 128 L${100 + 60 * Math.sin((goc * Math.PI) / 180)} ${128 - 60 * Math.cos((goc * Math.PI) / 180)} A60 60 0 ${goc > 180 ? 1 : 0} 0 100 68Z`} fill={EMERALD} opacity={0.25} /><path d="M100 128 V68" stroke={C.bad} strokeWidth={8} strokeLinecap="round" transform={`rotate(${goc} 100 128)`} /><circle cx={100} cy={128} r={9} fill="#44403C" /></svg>;

/* ---------- 00. Vài giây so với cả buổi sáng ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t4 = s(b, 4), t5 = s(b, 5), troi = muot(f, t4, t5 - 4, 0, 1), goc = Math.PI * (1.02 + 0.45 * troi), hoi = s(b, 7);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={826} x={110} w={1700} h={10} />
        <Pop at={0} kieu="moc" style={{ left: 120, top: 432 }}><Minh size={394} /></Pop>
        <Pop at={3} kieu="moc" style={{ left: 1400, top: 432 }}><May size={424} /></Pop>
        <Bong at={s(b, 1) - 4} x={130} y={122} w={760} size={74}>Doanh thu quý vừa rồi theo kênh?</Bong>
        <Pop at={s(b, 2) - 4} style={{ left: 1500, top: 126 }}><BamGio size={230} goc={muot(f, s(b, 2), s(b, 3) + 26, 0, 45)} /></Pop>
        <Pop at={s(b, 3)} kieu="cuon" style={{ left: 570, top: 400, zIndex: 3 }}><Code size={37} lines={[<><K>SELECT</K> kenh, SUM(doanh_thu)</>, <><K>FROM</K> don_hang</>, <><K>WHERE</K> ngay <K>BETWEEN</K></>, <>{"\u00a0\u00a0"}<span style={{ color: "#86EFAC" }}>'2026-07-01'</span> <K>AND</K> <span style={{ color: "#86EFAC" }}>'2026-09-30'</span></>, <><K>GROUP BY</K> kenh;</>]} /></Pop>
        <Pop at={w(b, 3, "đúng")} style={{ left: 990, top: 270, display: "flex", alignItems: "center", gap: 18, ...chu(62, C.ok) }}><Dung size={84} />đúng cú pháp</Pop>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Title at={t4} top={118} size={84}>Ngày xưa: <Acc c="#B45309">hì hục cả buổi sáng</Acc></Title>
        <svg width={1920} height={860} style={{ position: "absolute" }}><g transform={`translate(${960 + Math.cos(goc) * 780} ${880 + Math.sin(goc) * 560})`} opacity={ti(f, t4)}>{Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -104 V-132" stroke="#FBBF24" strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 36 + f})`} />)}<circle r={86} fill="#FBBF24" /><path d="M22 -83 A86 86 0 0 1 22 83 A110 110 0 0 0 22 -83Z" fill="#B45309" opacity={0.16} /></g></svg>
        <Dat y={826} x={110} w={1700} h={10} />
        <Nguoi at={t4} x={770} y={376} size={450} shirt={EMERALD} look="glasses" mood="worried" />
        {Array.from({ length: 5 }, (_, i) => <Pop key={i} at={t4 + 10 + i * 12} kieu="moc" style={{ left: 1300 + (i % 3) * 160 + (i > 2 ? 80 : 0), top: i > 2 ? 560 : 690 }}><Icon name="cup" size={150} /></Pop>)}
        {Array.from({ length: 9 }, (_, i) => <Pop key={i} at={t4 + 6 + i * 7} kieu="moc" style={{ left: 170 + (i < 5 ? i * 110 : (i - 5) * 110 + 55), top: i < 5 ? 722 : 636 }}><svg width={112} height={104} viewBox="0 0 112 104"><path d="M20 22 L52 6 L92 18 L106 56 L86 94 L40 100 L8 70Z" fill="#fff" stroke="#D6D3D1" strokeWidth={4} strokeLinejoin="round" /><path d="M52 6 L58 44 L20 22 M58 44 L106 56 M58 44 L40 100 M58 44 L8 70" stroke="#D6D3D1" strokeWidth={4} fill="none" /></svg></Pop>)}
      </Phase>
      <Phase from={t5}>
        <Title at={t5} top={118} size={84}><Swap at={t5} base="Mình ngồi đực ra" steps={[[hoi, <>Mình còn ngồi đây <Acc c={C.bad}>để làm gì?</Acc></>]]} /></Title>
        <Dat y={826} x={110} w={1700} h={10} />
        <Pop at={t5} kieu="moc" style={{ left: 300, top: 326 }}><Lop<Mat> moc={[[0, "neutral"], [hoi, "worried"]]} ve={(m) => <Minh size={500} mood={m} />} /></Pop>
        {[0, 1, 2].map((i) => <Pop key={i} at={s(b, 6) + i * 6} style={{ left: 690 + i * 66, top: 440 - i * 70 }}><div style={{ width: 34 + i * 16, height: 34 + i * 16, borderRadius: 99, background: "#fff", border: "5px solid #A8A29E" }} /></Pop>)}
        <Pop at={s(b, 6) + 16} style={{ left: 900, top: 236 }}><div style={{ width: 280, height: 230, borderRadius: 110, background: "#fff", border: "5px solid #A8A29E", display: "grid", placeItems: "center", ...chu(170, C.bad) }}>?</div></Pop>
        <Pop at={t5 + 6} kieu="moc" style={{ left: 1290, top: 380 }}><May size={480} /></Pop>
        {[0, 1, 2, 3].map((i) => <Pop key={i} at={t5 + 14 + i * 13} kieu="moc" style={{ left: 960, top: 746 - i * 66 }}><div style={{ width: 270, height: 62, borderRadius: 12, background: "#1C1917", display: "flex", alignItems: "center", gap: 18, padding: "0 20px", boxSizing: "border-box" }}><Dung size={44} /><div style={{ width: 130, height: 12, borderRadius: 6, background: "#C4B5FD" }} /></div></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 01. Chạy đua viết query ---------- */
const RAO = [["cú pháp", "cú", 500], ["hàm", "hàm", 850], ["join bảng", "join", 1200]] as const;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t3 = s(b, 3), xp = s(b, 5);
  const m = [xp, w(b, 6, "cú") - 6, w(b, 6, "hàm") - 2, w(b, 6, "join") - 2, s(b, 7) + 6], X = [120, 360, 710, 1060, 1440], bien = (k: number) => X[k + 1] - X[k];
  const di = (t: number) => { let x = X[0]; for (let k = 0; k < 4; k++) x += bien(k) * Math.max(0, Math.min(1, (t - m[k]) / Math.max(1, m[k + 1] - m[k]))); return x; };
  const rx = (di(f - 3) + di(f) + di(f + 3)) / 3, nhay = RAO.reduce((a, [, , x]) => { const d = (rx + 115 - (x + 115)) / 175; return a + (Math.abs(d) < 1 ? Math.cos((d * Math.PI) / 2) ** 2 : 0); }, 0);
  const px = 120 + 330 * muot(f, xp, s(b, 8), 0, 1), thua = s(b, 8);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={836} x={110} w={1700} h={10} />
        <Pop at={0} kieu="moc" style={{ left: 110, top: 456 }}><Minh size={380} mood="worried" /></Pop>
        <Nguoi at={3} x={1430} y={456} size={380} shirt={SKY} look="bob" mood="worried" />
        <Khi den={s(b, 1) + 8}><Title top={300} size={104}>Bạn cũng <Acc>đang lo?</Acc></Title></Khi>
        {[[330, 170, -8, s(b, 1)], [890, 150, 7, s(b, 1) + 14], [470, 250, -2, s(b, 2)]].map(([x, y, g, at], i) => <Pop key={i} at={at} kieu="xoay" style={{ left: x, top: y, zIndex: i + 2 }}><div style={{ transform: `rotate(${g}deg)`, width: i === 2 ? 980 : 700, height: i === 2 ? 440 : 420, background: "#FBF7EC", border: "5px solid #D9D0BC", boxSizing: "border-box", padding: "26px 40px", boxShadow: "0 16px 40px rgba(28,16,8,.16)" }}><div style={{ ...chu(38, "#78716C"), borderBottom: "5px solid #57534E", paddingBottom: 12, textAlign: "center" }}>TIN CÔNG NGHỆ</div><div style={{ ...chu(i === 2 ? 92 : 60), whiteSpace: "normal", textAlign: "center", marginTop: 24, lineHeight: 1.12 }}>{["Nghề data sắp biến mất?", "Không cần biết SQL nữa?", "AI thay thế Data Analyst tới nơi rồi"][i]}</div>{i < 2 && [1, 0.8].map((k) => <div key={k} style={{ height: 14, background: "#D9D0BC", marginTop: 24, width: `${k * 100}%` }} />)}</div></Pop>)}
        <Note at={s(b, 1)} top={862}>tiêu đề minh hoạ</Note>
      </Phase>
      <Phase from={t3}>
        <Title at={t3} top={112} size={76}><Swap at={t3} base="Mình không né" steps={[[thua, <>Nghề chỉ có nhiêu đó thì <Acc c={C.bad}>lo là phải</Acc></>], [s(b, 7), <>Không mệt, <Acc>không nghỉ trưa</Acc></>], [xp, <>Viết query: <Acc>AI nhanh hơn mình thật</Acc></>]]} /></Title>
        {[[536, 6], [846, 0]].map(([y], i) => <div key={i} style={{ position: "absolute", left: 100, top: y - 22, width: 1720, height: 26, borderRadius: 8, background: i ? "#D6A77A" : "#C9956A", boxShadow: "inset 0 5px 0 rgba(255,255,255,.35)" }} />)}
        <Pop at={t3 + 4} kieu="moc" style={{ left: 1690, top: 226 }}><svg width={120} height={600} viewBox="0 0 120 600"><rect x={0} y={0} width={14} height={600} rx={6} fill="#57534E" />{Array.from({ length: 24 }, (_, i) => <rect key={i} x={14 + (i % 4) * 26} y={8 + Math.floor(i / 4) * 26} width={26} height={26} fill={(i + Math.floor(i / 4)) % 2 ? "#1C1917" : "#fff"} />)}</svg></Pop>
        {RAO.map(([t, k, x]) => <Pop key={k} at={xp + 4} kieu="moc" style={{ left: x, top: 420 }}><svg width={230} height={96} viewBox="0 0 230 96"><path d="M24 40 V96 M206 40 V96" stroke="#57534E" strokeWidth={12} /><rect width={230} height={66} rx={12} fill="#fff" stroke={SKY} strokeWidth={7} /></svg><div style={{ position: "absolute", left: 0, width: 230, top: 9, textAlign: "center", ...chu(42, "#0369A1") }}>{t}</div></Pop>)}
        <O x={rx} y={308 - nhay * 96} z={3}><Pop at={t3} kieu="moc" style={{ left: 0, top: 0 }}><May size={226} /></Pop></O>
        <O x={px} y={548 - Math.abs(Math.sin(px / 14)) * 6} z={3}><Pop at={t3 + 3} kieu="moc" style={{ left: 0, top: 0 }}><Lop<Mat> moc={[[0, "neutral"], [s(b, 7), "worried"]]} ve={(k) => <Minh size={276} mood={k} />} /></Pop></O>
        <Khi tu={w(b, 7, "không")} den={thua + 4}><Pop at={w(b, 7, "không")} style={{ left: 760, top: 620, display: "flex", gap: 60 }}><Icon name="cup" size={170} /></Pop><Pop at={w(b, 7, "không") + 6} style={{ left: 980, top: 660, ...chu(64, C.ink2) }}>mình thì có…</Pop></Khi>
      </Phase>
    </>
  );
};

/* ---------- 02. Cắm vào cái ổ không có thật, rồi phi tiêu bịt mắt ---------- */
const OCAM: [string, number, number][] = [["mã khách", 940, 262], ["hạng", 1380, 262], ["ngày mua", 1380, 556]];
const Tieu: React.FC<{ size?: number; c?: string }> = ({ size = 220, c = AMBER }) => <svg width={size} height={size * 0.3} viewBox="0 0 220 66" style={{ display: "block", overflow: "visible" }}><path d="M0 10 L56 26 V40 L0 56 L16 33Z" fill={c} /><path d="M0 56 L56 40 V33 H16Z" fill="#1C1008" opacity={0.18} /><rect x={50} y={26} width={104} height={14} rx={5} fill="#57534E" /><path d="M150 24 L220 33 L150 42Z" fill="#94A3B8" /></svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), cam0 = s(b, 5), cam1 = w(b, 5, "gọi") + 10, k = muot(f, cam0, cam1, 0, 1), px = 545 + 165 * k - (f > cam1 ? 46 * Math.abs(Math.sin((f - cam1) / 5)) * Math.exp(-(f - cam1) / 16) : 0), py = 470 + 150 * k - Math.sin(k * Math.PI) * 60, bia = s(b, 6), that = muot(f, bia, bia + 24, 1, 0);
  const t8 = s(b, 8), n1 = w(b, 12, "trúng") - 14, n2 = w(b, 12, "bịa") - 14, bit = ti(f, s(b, 9) + 6), nham = Math.sin(f / 9) * 18, k1 = muot(f, n1, n1 + 14, 0, 1), k2 = muot(f, n2, n2 + 14, 0, 1);
  const cay = (q: number, x1: number, y1: number, cong: number) => ({ x: 690 + (x1 - 690) * q, y: 500 + (1 - q) * nham + (y1 - 500) * q - Math.sin(q * Math.PI) * cong });
  const d1 = cay(k1, 1180, 526, 90), d2 = cay(k2, 900, 760, 60);
  return (
    <>
      <Phase from={0} to={t8 - 2}>
        <Title top={118} size={82}><Swap at={0} base="Thử một câu khó hơn" steps={[[bia, <>Không có thì <Acc c={C.bad}>nó tự bịa ra</Acc></>], [w(b, 5, "trong"), <>Cột này <Acc c={C.bad}>không hề tồn tại</Acc></>], [s(b, 3), <>Trả lời <Acc>cái rụp</Acc></>]]} /></Title>
        <Dat y={846} x={100} w={1720} h={8} />
        <Pop at={2} kieu="moc" style={{ left: 110, top: 444 }}><May size={430} /></Pop>
        <Khi den={s(b, 6)}><Bong at={s(b, 2)} x={130} y={238} w={620} size={52}>Giá trị vòng đời của khách VIP?</Bong></Khi>
        <Pop at={4} style={{ left: 880, top: 230 }}><div style={{ width: 930, height: 606, borderRadius: 30, background: "#E7E1D4", boxShadow: "inset 0 -18px 0 rgba(28,16,8,.08), inset 0 10px 0 rgba(255,255,255,.5)" }} /></Pop>
        {OCAM.map(([t, x, y], i) => <Pop key={t} at={8 + i * 5} style={{ left: x, top: y }}><div style={{ width: 380, height: 240, borderRadius: 26, background: "#fff", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.08)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}><div style={{ display: "flex", gap: 46 }}>{[0, 1].map((j) => <div key={j} style={{ width: 34, height: 66, borderRadius: 17, background: "#44403C" }} />)}</div><div style={chu(54)}>{t}</div></div></Pop>)}
        <svg width={410} height={260} style={{ position: "absolute", left: 925, top: 546, opacity: ti(f, bia) }}><rect x={6} y={6} width={398} height={248} rx={26} pathLength={1} fill="#FEF2F2" stroke="none" opacity={1 - that} /><rect x={6} y={6} width={398} height={248} rx={26} fill="none" stroke={C.bad} strokeWidth={8} strokeDasharray="22 16" /></svg>
        <svg width={1920} height={860} style={{ position: "absolute", zIndex: 2, opacity: ti(f, s(b, 3)) }}><path d={`M440 690 Q${(440 + px) / 2} 830 ${px + 8} ${py + 62}`} fill="none" stroke="#44403C" strokeWidth={18} strokeLinecap="round" /></svg>
        <O x={px} y={py} z={3}><Pop at={s(b, 3)} kieu="roi" style={{ left: 0, top: 0 }}><div style={{ position: "relative", width: 380, height: 128 }}><div style={{ width: 320, height: 128, borderRadius: 26, background: C.acc, boxShadow: "inset 0 12px 0 rgba(255,255,255,.22), inset 0 -14px 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", ...chu(42, "#fff"), textAlign: "center" }}>giá trị<br />vòng đời</div>{[26, 78].map((y) => <div key={y} style={{ position: "absolute", left: 320, top: y, width: 54, height: 22, borderRadius: "0 8px 8px 0", background: "#94A3B8" }} />)}</div></Pop></O>
        <Khi tu={w(b, 3, "đẹp")} den={cam0 + 4} style={{ zIndex: 4 }}>{[[500, 420], [840, 400], [800, 600]].map(([x, y], i) => <Pop key={i} at={w(b, 3, "đẹp") + i * 4} style={{ left: x, top: y }}><svg width={84} height={84} viewBox="0 0 90 90"><path d="M45 2 Q48 42 88 45 Q48 48 45 88 Q42 48 2 45 Q42 42 45 2Z" fill="#FBBF24" /></svg></Pop>)}</Khi>
        <Khi tu={w(b, 5, "không")} den={bia + 4} style={{ zIndex: 5 }}><Pop at={w(b, 5, "không")} style={{ left: 1120, top: 600 }}><Dung size={150} sai /></Pop></Khi>
        <Khi tu={s(b, 7)}><Bong at={s(b, 7)} x={170} y={280} size={64}>Xong rồi ạ!</Bong></Khi>
      </Phase>
      <Phase from={t8}>
        <Title at={t8} top={118} size={82}><Swap at={t8} base={<>AI <Acc c={C.bad}>không tra</Acc> dữ liệu của bạn</>} steps={[[s(b, 11), <>Lúc trúng, <Acc c={C.bad}>lúc bịa</Acc></>], [s(b, 10), <>Nó <Acc c={C.bad}>đoán</Acc> cái nghe hợp lý</>]]} /></Title>
        <Dat y={846} x={100} w={1720} h={8} />
        <Pop at={t8} kieu="moc" style={{ left: 120, top: 330 }}><MayBit size={540} bit={bit} /></Pop>
        <Pop at={t8 + 4} style={{ left: 1130, top: 250 }}><svg width={560} height={560} viewBox="0 0 560 560"><circle cx={280} cy={280} r={278} fill="#44403C" />{[[252, "#FFF8EA"], [196, C.bad], [138, "#FFF8EA"], [80, C.bad], [30, "#FDE047"]].map(([r, c], i) => <circle key={i} cx={280} cy={280} r={r as number} fill={c as string} />)}<path d="M360 14 A278 278 0 0 1 360 546 A340 340 0 0 0 360 14Z" fill="#1C1008" opacity={0.1} /></svg></Pop>
        <O x={d1.x} y={d1.y - 30} z={4} o={ti(f, s(b, 10))}><Tieu size={230} c={EMERALD} /></O>
        <O x={d2.x} y={d2.y - 30} z={4} o={ti(f, n1 + 12)}><Tieu size={230} c={ROSE} /></O>
        <Pop at={n1 + 14} style={{ left: 1480, top: 470, zIndex: 5 }}><div style={{ background: C.ok, borderRadius: 16, padding: "8px 26px", ...chu(64, "#fff") }}>trúng</div></Pop>
        <Pop at={n2 + 14} style={{ left: 930, top: 630, zIndex: 5 }}><div style={{ background: C.bad, borderRadius: 16, padding: "8px 26px", ...chu(64, "#fff") }}>bịa</div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Bảng công tắc định nghĩa ---------- */
const TAC = [["trừ", "chiết khấu"], ["tính", "đơn hoàn"], ["đã thu", "tiền về"]];
const Bangg: React.FC<{ at: number; hien: number[]; on: number[]; so: React.ReactNode; che?: number }> = ({ at, hien, on, so, che = 0 }) => { const f = useCurrentFrame(); return <Pop at={at} style={{ left: 0, top: 0 }}><div style={{ position: "relative", width: 1180, height: 580, borderRadius: 36, background: "#CBD5E1", boxShadow: "inset 0 14px 0 rgba(255,255,255,.5), inset 0 -20px 0 rgba(28,16,8,.12)" }}>
  <div style={{ position: "absolute", left: 50, right: 50, top: 46, height: 176, borderRadius: 22, background: "#1C1917", display: "grid", placeItems: "center" }}>{so}</div>
  {TAC.map(([a, c], i) => { const k = on[i]; return <Pop key={i} at={at + 8 + i * 5} style={{ left: 50 + i * 366, top: 254 }}><div style={{ position: "relative", width: 348, height: 280, borderRadius: 24, background: "#fff" }}><div style={{ position: "absolute", left: 64, top: 28, width: 220, height: 104, borderRadius: 52, background: "#A8A29E" }} /><div style={{ position: "absolute", left: 64, top: 28, width: 220, height: 104, borderRadius: 52, background: EMERALD, opacity: k }} /><div style={{ position: "absolute", left: 74, top: 38, width: 84, height: 84, borderRadius: 42, background: "#fff", boxShadow: "0 5px 10px rgba(28,16,8,.3)", transform: `translateX(${116 * k}px)` }} /><div style={{ position: "absolute", left: 0, right: 0, top: 148, textAlign: "center", ...chu(50), opacity: ti(f, hien[i]) }}>{a}<br />{c}</div></div></Pop>; })}
  <div style={{ position: "absolute", left: 40, top: 246, width: 1100, height: 300, overflow: "hidden", opacity: muot(che, 0, 0.08, 0, 1) }}><div style={{ transform: `translateY(${-306 * (1 - che)}px)`, width: 1100, height: 296, borderRadius: 24, background: "#57534E", boxShadow: "inset 0 12px 0 rgba(255,255,255,.12), inset 0 -14px 0 rgba(28,16,8,.25)", display: "grid", placeItems: "center", ...chu(92, "#fff") }}>theo định nghĩa nào?</div></div></div></Pop>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t3 = s(b, 3), t9 = s(b, 9), t11 = s(b, 11), toi = ti(f, s(b, 2), 14), bat = (a: number, d = 9) => muot(f, a, a + d, 0, 1);
  const loan = [bat(t9) - bat(t9 + 16) + bat(t9 + 34), bat(t9 + 8) - bat(t9 + 28), bat(t9 + 20) - bat(t9 + 32) + bat(t9 + 46)], tra = w(b, 9, "trả"), dat = [t11 + 26, t11 + 40, t11 + 54];
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 100, top: 120 }}><div style={{ width: 850, height: 720, borderRadius: 40, background: "#FEF3C7" }} /></Pop>
        <Pop at={2} style={{ left: 970, top: 120 }}><div style={{ width: 850, height: 720, borderRadius: 40, background: pha(f, s(b, 2), "#F5F5F4", "#1C1917", 14) }} /></Pop>
        <Pop at={s(b, 1) - 4} style={{ left: 410, top: 150 }}><Den size={230} on={ti(f, w(b, 1, "cú") - 6)} /></Pop><Pop at={s(b, 2)} style={{ left: 1280, top: 150 }}><div style={{ opacity: 0.5 }}><Den size={230} on={0} /></div></Pop>
        <Pop at={w(b, 1, "cú")} style={{ left: 100, width: 850, top: 400, textAlign: "center", ...chu(130, "#92400E") }}>cú pháp</Pop>
        <Pop at={w(b, 2, "ngữ")} style={{ left: 970, width: 850, top: 400, textAlign: "center", ...chu(130, "#78716C") }}>ngữ cảnh</Pop>
        <Pop at={4} kieu="moc" style={{ left: 330, top: 560 }}><May size={300} /></Pop>
        <Pop at={s(b, 2) + 6} kieu="moc" style={{ left: 1240, top: 560 }}><div style={{ opacity: 0.35 + 0.65 * (1 - toi) }}><May size={300} mood="blank" c="#57534E" /></div></Pop>
      </Phase>
      <Phase from={t3} to={t11 - 2}>
        <Title at={t3} top={118} size={80}><Swap at={t3} base="“Doanh thu tháng này?”" steps={[[s(b, 10), <>Con số dứt khoát, <Acc c={C.bad}>không rõ gốc</Acc></>], [t9, <>Nó <Acc c={C.bad}>gạt bừa</Acc></>], [s(b, 8), "AI không biết"], [s(b, 4), <>Doanh thu <Acc>công ty bạn</Acc> là gì?</>]]} /></Title>
        <Dat y={846} x={100} w={1720} h={8} />
        <O x={90} y={424 - Math.abs(Math.sin(f / 5)) * 10 * bat(t9) * (1 - bat(tra))}><Pop at={t3} kieu="moc" style={{ left: 0, top: 0 }}><Lop<Vui> moc={[[0, "ok"], [s(b, 8), "blank"], [t9, "ok"]]} ve={(m) => <May size={452} mood={m} />} /></Pop></O>
        <O x={620} y={250}><Bangg at={t3 + 4} hien={[s(b, 5), s(b, 6), s(b, 7)]} on={loan} che={muot(f, s(b, 10), s(b, 10) + 18, 0, 1)} so={<Tan moc={[tra]}>{[<div key={0} style={{ ...chu(110, "#FDE68A"), textAlign: "center" }}>doanh thu = ?</div>, <div key={1} style={{ ...chu(124, "#6EE7B7"), textAlign: "center" }}><Dem at={tra} tu={0} toi={2.4} le={1} dai={28} /> tỷ</div>]}</Tan>} /></O>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t11}>
        <Title at={t11} top={118} size={80}><Swap at={t11} base={<>Chỉ <Acc>người hiểu nghề</Acc> mới gạt đúng</>} steps={[[s(b, 12), <>Đó là <Acc c={C.ok}>phần của bạn</Acc></>]]} /></Title>
        <Dat y={846} x={100} w={1720} h={8} />
        <Pop at={t11} kieu="moc" style={{ left: 100, top: 404 }}><Minh size={442} mood="happy" /></Pop>
        <O x={620} y={250}><Bangg at={t11} hien={[0, 0, 0]} on={dat.map((a) => bat(a))} so={<div style={{ ...chu(104, "#6EE7B7") }}>định nghĩa thật</div>} />{dat.map((a, i) => <Pop key={i} at={a + 8} style={{ left: 328 + i * 366, top: 226, zIndex: 3 }}><Dung size={96} /></Pop>)}</O>
      </Phase>
    </>
  );
};

/* ---------- 04. Băng chuyền chuyển việc, đòn gánh, la bàn ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t2 = s(b, 2), t5 = s(b, 5), t7 = s(b, 7), dd = 60 * muot(f, t2, t2 + 26, 0, 1) + 540 * muot(f, s(b, 4) - 8, w(b, 4, "định") + 34, 0, 1), bay = muot(f, 6, s(b, 1) + 8, 0, 1);
  const nhip = Math.sin(f / 6), moc = [w(b, 9, "đo"), w(b, 9, "trong"), w(b, 9, "để")], kim = -200 + 158 * swing(f, moc[0] - 6, 9, 70) + 42 * swing(f, moc[1] - 4, 9, 90) + 42 * swing(f, moc[2] - 4, 9, 90);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Title at={s(b, 1) + 4} top={118} size={84}><Swap at={s(b, 1) + 4} base={<>Nghề data <Acc c={C.ok}>không chết</Acc></>} steps={[[t2, <>Nó đang <Acc>dịch chuyển</Acc></>]]} /></Title>
        <Pop at={s(b, 3)} kieu="moc" style={{ left: 110, top: 250 }}><Bien chu="viết nhanh nhất" c={SLATE} w={500} cao={502} size={50} /></Pop>
        <Pop at={w(b, 4, "định")} kieu="moc" style={{ left: 1260, top: 230 }}><Bien chu="định nghĩa ngữ cảnh" c={EMERALD} w={560} cao={522} size={48} trai /></Pop><Pop at={w(b, 4, "đặt")} kieu="xoay" style={{ left: 1260, top: 350 }}><Bien chu="đặt đúng câu hỏi" c={C.acc} w={560} cao={400} size={48} trai /></Pop>
        <div style={{ position: "absolute", left: 100, top: 740 }}><Bang w={1720} di={dd} /></div>
        <Khi tu={s(b, 0, 0.7)} den={s(b, 3) + 6}><svg width={1920} height={860} style={{ position: "absolute" }}><path d="M800 520 H980 L1020 470 L1060 520 H1130 L1180 270 L1250 680 L1300 520 H1390 L1440 440 L1490 520 H1800" pathLength={1} fill="none" stroke={EMERALD} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={muot(f, s(b, 0, 0.7), w(b, 1, "chết") + 4, 1, 0)} /></svg></Khi>
        <O x={330 + dd} y={0} z={3}><Pop at={0} kieu="moc" style={{ left: 0, top: 384 }}><Lop<Mat> moc={[[0, "neutral"], [6, "happy"]]} ve={(m) => <Minh size={366} mood={m} />} /></Pop></O>
        <O x={368} y={30 - 620 * bay * bay} z={4}><svg width={290} height={420} viewBox="0 0 290 420" style={{ overflow: "visible" }}>{[[80, 70, ROSE], [145, 40, AMBER], [212, 72, SKY]].map(([x, y, c], i) => <g key={i}><path d={`M${x} ${(y as number) + 58} L145 262`} stroke="#A8A29E" strokeWidth={4} /><ellipse cx={x as number} cy={y as number} rx={46} ry={56} fill={c as string} /><ellipse cx={(x as number) - 14} cy={(y as number) - 20} rx={10} ry={15} fill="#fff" opacity={0.45} /></g>)}<path d="M60 300 L100 262 L186 258 L236 296 L228 352 L176 376 L96 372 L58 344Z" fill="#78716C" /><path d="M186 258 L236 296 L228 352 L176 376 L196 312Z" fill="#1C1008" opacity={0.18} /><text x={142} y={338} textAnchor="middle" fill="#fff" style={{ font: `800 62px ${DISPLAY}` }}>lo</text></svg></O>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Title at={t5} top={118} size={84}>Việc lặp lại, <Acc>cứ để máy gánh</Acc></Title>
        <Dat y={840} x={100} w={1720} h={8} />
        <O x={0} y={nhip * 7}>
          <Pop at={t5} kieu="moc" style={{ left: 700, top: 356 }}><May size={516} /></Pop>
          <svg width={1920} height={860} style={{ position: "absolute", zIndex: 3 }}><path d={`M250 ${470 + nhip * 6} Q960 ${360 - nhip * 6} 1670 ${470 + nhip * 6}`} fill="none" stroke="#A8703A" strokeWidth={26} strokeLinecap="round" opacity={ti(f, t5 + 4)} /><path d={`M250 ${464 + nhip * 6} Q960 ${354 - nhip * 6} 1670 ${464 + nhip * 6}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35 * ti(f, t5 + 4)} /></svg>
          {([["bưng số", 110, w(b, 5, "bưng"), "sheet"], ["dọn dữ liệu", 1470, w(b, 5, "dọn"), "box"]] as const).map(([t, x, at, ic]) => <Pop key={t} at={at} kieu="treo" style={{ left: x, top: 470, zIndex: 4 }}><div style={{ position: "relative", width: 340, height: 350, transform: `translateY(${nhip * 6}px)` }}><svg width={340} height={350} viewBox="0 0 340 350"><path d="M170 0 L40 190 M170 0 L300 190" stroke="#78716C" strokeWidth={7} /><path d="M20 190 H320 L286 330 a18 18 0 0 1 -18 14 H72 a18 18 0 0 1 -18 -14Z" fill="#D9A066" /><path d="M250 190 H320 L286 330 a18 18 0 0 1 -18 14 H236Z" fill="#1C1008" opacity={0.14} /><path d="M12 180 H328 v26 H12Z" fill="#B9793F" /></svg><div style={{ position: "absolute", left: 105, top: 66 }}><Icon name={ic} size={130} /></div><div style={{ position: "absolute", left: 0, right: 0, top: 236, textAlign: "center", ...chu(54, "#5B3412") }}>{t}</div></div></Pop>)}
        </O>
      </Phase>
      <Phase from={t7}>
        <Title at={t7} top={118} size={84}><Swap at={t7} base="Còn bạn?" steps={[[s(b, 8), <>Bạn lo <Acc>phần ý nghĩa</Acc></>]]} /></Title>
        <Dat y={840} x={100} w={1720} h={8} />
        <Pop at={t7} kieu="moc" style={{ left: 100, top: 400 }}><Minh size={440} mood="happy" /></Pop>
        <Pop at={t7 + 6} kieu="xoay" style={{ left: 590, top: 256 }}><svg width={580} height={580} viewBox="-290 -290 580 580"><circle r={286} fill="#B45309" /><path d="M80 -274 A286 286 0 0 1 80 274 A350 350 0 0 0 80 -274Z" fill="#1C1008" opacity={0.15} /><circle r={244} fill="#FFFDF6" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M0 -230 v${i % 6 ? 18 : 40}`} stroke={i % 6 ? "#C7C3BE" : "#44403C"} strokeWidth={i % 6 ? 6 : 12} strokeLinecap="round" transform={`rotate(${i * 15})`} />)}<g transform={`rotate(${kim})`}><path d="M196 0 L0 -36 V36Z" fill={C.bad} /><path d="M196 0 L0 36 V0Z" fill="#1C1008" opacity={0.16} /><path d="M-196 0 L0 -36 V36Z" fill="#94A3B8" /></g><circle r={26} fill="#44403C" /></svg></Pop>
        {[["đo cái gì?", 300], ["bối cảnh nào?", 495], ["quyết định gì?", 690]].map(([t, y], i) => { const den = ti(f, moc[i], 8) * (i < 2 ? 1 - 0.55 * ti(f, moc[i + 1]) : 1); return <Pop key={i} at={moc[i]} kieu="quet" style={{ left: 1230, top: y as number }}><div style={{ ...chu(82, i === 1 ? C.acc : i ? C.ok : "#0369A1"), opacity: Math.max(0.45, den) }}>{t}</div></Pop>; })}
      </Phase>
    </>
  );
};

/* ---------- 05. Semanio chạm nhẹ + sợi chỉ đỏ ---------- */
const TUAN = [["doanh thu", "money"], ["khách VIP", "heart"], ["đơn hoàn", "box"], ["báo cáo", "sheet"]] as const;
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t7 = s(b, 7), t8 = s(b, 8);
  const mo = muot(f, t2 - 4, t2 + 26, 0, 1), dang = 0.9 * muot(f, w(b, 3, "ngữ"), w(b, 3, "bịa") + 6, 0, 1), chi = muot(f, t7, t8 - 2, 0, 1), vua = ti(f, t8, 12);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        {/* Cảnh sản phẩm giữ nguyên nội dung; phép phóng cũ của fit.json đặt thẳng ở đây vì các cảnh khác của beat đã vẽ đủ khung */}
        <div style={{ position: "absolute", inset: 0, transform: "translate(-459.1px, -81.1px) scale(1.481)", transformOrigin: "0 0" }}>
          <Mid at={0} top={180} size={36} color={C.ink2}>Loay hoay suốt cả loạt bài blog, rồi thành ý tưởng cho thứ mình đang xây</Mid>
          <Pop at={w(b, 0, "ý")} style={{ left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", font: `800 110px ${DISPLAY}` }}><ProductLogo size={100} /></Pop>
          <Pop at={w(b, 0, "ý") + 20} style={{ left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", gap: 20 }}>
            {[["◆ Định nghĩa chỉ số", C.acc], ["▦ Bảng, cột có thật", SKY], ["💬 Hỏi bằng tiếng Việt", EMERALD]].map(([t, c]) => <Tag key={t} color="#fff" bg={c} size={30}>{t}</Tag>)}
          </Pop>
        </div>
      </Phase>
      <Phase from={t1} to={t3 - 2}>
        <Title at={t1} top={118} size={84}><Swap at={t1} base={<>Cái lõi không nằm ở <Strike at={w(b, 1, "công")}>công cụ</Strike></>} steps={[[t2, <>Lõi là <Acc>tư duy</Acc></>]]} /></Title>
        <Pop at={t1} style={{ left: 690, top: 296 }}><svg width={540} height={540} viewBox="-300 -300 600 600" style={{ overflow: "visible" }}><circle r={290} fill="#FB923C" /><circle r={264} fill="#FED7AA" /><circle r={150} fill="#92400E" /><path d="M40 -145 A150 150 0 0 1 40 145 A190 190 0 0 0 40 -145Z" fill="#1C1008" opacity={0.2} /><text y={28} textAnchor="middle" fill="#fff" style={{ font: `800 82px ${DISPLAY}`, letterSpacing: "-.03em" }}>tư duy</text></svg></Pop>
        <O x={690 + 560 * mo} y={296} z={3} t={`rotate(${mo * 46}deg)`} goc="270px 270px"><Pop at={t1} style={{ left: 0, top: 0 }}><svg width={540} height={540} viewBox="-300 -300 600 600" style={{ overflow: "visible", opacity: 1 - 0.7 * muot(mo, 0.7, 1, 0, 1) }}><path d="M10 -284 Q-10 -340 30 -368" stroke="#92400E" strokeWidth={18} fill="none" strokeLinecap="round" /><path d="M20 -300 Q110 -370 180 -300 Q100 -250 20 -300Z" fill="#65A30D" /><circle r={292} fill="#FB923C" /><path d="M90 -278 A292 292 0 0 1 90 278 A360 360 0 0 0 90 -278Z" fill="#1C1008" opacity={0.13} /><path d="M0 -286 Q-70 0 0 286" stroke="#C2570C" strokeWidth={9} fill="none" opacity={0.6} /><ellipse cx={-150} cy={-130} rx={34} ry={62} fill="#fff" opacity={0.3} transform="rotate(35 -150 -130)" /><text y={36} textAnchor="middle" fill="#fff" style={{ font: `800 104px ${DISPLAY}`, letterSpacing: "-.03em" }}>công cụ</text></svg></Pop></O>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Title at={t3} top={118} size={84}>Dạy <Acc>ngữ cảnh</Acc> trước, hết chỗ bịa</Title>
        <Dat y={846} x={100} w={1720} h={8} />
        <Pop at={t3} kieu="moc" style={{ left: 120, top: 376 }}><May size={506} /></Pop>
        <Pop at={t3 + 3} kieu="moc" style={{ left: 800, top: 250 }}><div style={{ position: "relative", width: 900, height: 594, borderRadius: "16px 16px 60px 60px", border: "12px solid #94A3B8", borderTop: 0, boxSizing: "border-box", background: "#FEF2F2", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, top: 180, textAlign: "center", ...chu(110, C.bad), opacity: muot(dang, 0.45, 0.72, 1, 0) }}>chỗ để bịa</div><div style={{ position: "absolute", left: 0, top: 0, width: 876, height: 582, transform: `translateY(${582 * (1 - dang)}px)`, background: C.acc }}><svg width={1100} height={30} style={{ position: "absolute", left: -100 + Math.sin(f / 9) * 40, top: -20 }}><path d={`M0 30 V14 ${Array.from({ length: 11 }, (_, i) => `q25 -22 50 0 t50 0`).join(" ")} V30Z`} fill={C.acc} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", ...chu(140, "#fff") }}>ngữ cảnh</div></div><div style={{ position: "absolute", left: 30, top: 0, width: 26, height: 520, borderRadius: 13, background: "#fff", opacity: 0.35 }} /></div></Pop>
      </Phase>
      <Phase from={t4}>
        <Title at={t4} top={118} size={84}><Swap at={t4} base="Thứ kênh này sắp làm" steps={[[t8, <Acc c={C.bad}>Ngữ cảnh là vua</Acc>], [t7, <>Chỉ có một <Acc c={C.bad}>sợi chỉ đỏ</Acc></>], [s(b, 6), <>Toàn <Acc>chuyện công sở Việt</Acc></>], [s(b, 5), <>Mỗi tuần <Acc>một khái niệm data</Acc></>]]} /></Title>
        {TUAN.map(([t, ic], i) => <Pop key={t} at={t4 + i * 6} kieu="treo" style={{ left: 120 + i * 430, top: 290 }}><div style={{ position: "relative", width: 390, height: 500, borderRadius: 26, background: "#fff", boxShadow: "0 14px 36px rgba(28,16,8,.13), inset 0 -14px 0 rgba(28,16,8,.05)", transform: `rotate(${Math.sin(f / 24 + i * 1.3) * 1.4}deg)`, transformOrigin: "50% 0", opacity: 1 - 0.75 * vua }}><div style={{ height: 116, borderRadius: "26px 26px 0 0", background: [SKY, EMERALD, C.acc, "#B45309"][i], display: "grid", placeItems: "center", ...chu(56, "#fff") }}>tuần {i + 1}</div><Pop at={s(b, 5) + 8 + i * 14} style={{ left: 85, top: 158 }}><Icon name={ic} size={220} /></Pop><Pop at={s(b, 5) + 14 + i * 14} style={{ left: 0, right: 0, top: 398, textAlign: "center", ...chu(58) }}>{t}</Pop></div></Pop>)}
        <svg width={1920} height={860} style={{ position: "absolute", zIndex: 4 }}><path d="M-10 420 C120 300 220 560 330 470 S560 380 740 470 S1000 560 1180 460 S1440 380 1600 470 S1850 540 1930 430" pathLength={1} fill="none" stroke="#DC2626" strokeWidth={16} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - chi} opacity={ti(f, t7, 4)} /></svg>
        <Pop at={t8} kieu="moc" style={{ left: 460, top: 470, zIndex: 5 }}><div style={{ width: 1000, height: 270, borderRadius: 40, background: "#DC2626", boxShadow: "inset 0 18px 0 rgba(255,255,255,.2), inset 0 -20px 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", ...chu(180, "#fff") }}>ngữ cảnh</div></Pop>
        <Pop at={w(b, 8, "vua") - 6} kieu="moc" style={{ left: 770, top: 246, zIndex: 6 }}><svg width={380} height={240} viewBox="0 0 380 240"><path d="M20 60 L104 130 L190 20 L276 130 L360 60 L330 226 H50Z" fill="#FBBF24" /><path d="M276 130 L360 60 L330 226 H250Z" fill="#1C1008" opacity={0.14} /><rect x={48} y={188} width={284} height={40} rx={8} fill="#F59E0B" /><path d="M104 130 L190 20 L200 34 L112 142Z" fill="#fff" opacity={0.4} />{[[20, 56], [190, 18], [360, 56]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={18} fill="#F59E0B" />)}{[110, 190, 270].map((x, i) => <circle key={x} cx={x} cy={208} r={13} fill={i % 2 ? "#DC2626" : SKY} />)}</svg></Pop>
      </Phase>
    </>
  );
};

/* ---------- 07. Cái cây có rễ, cây bút chì, những cánh cửa ---------- */
const B07: React.FC = () => {
  const b = "07", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), keo = muot(f, t1, t1 + 10, 0, 1) * (0.5 + 0.5 * Math.sin(f / 5));
  const got = t2 + 46, vao = muot(f, t2 + 6, t2 + 24, 0, 1) - muot(f, got, got + 18, 0, 1), xoay = Math.sin(f / 2.6) * 5 * muot(f, t2 + 22, t2 + 26, 0, 1) * muot(f, got - 4, got, 1, 0), nhon = ti(f, got - 12, 8), cua = w(b, 4, "mở");
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Title top={118} size={82}><Swap at={0} base={<>Lo AI <Acc c={C.bad}>cướp nghề?</Acc></>} steps={[[t1, <>Cái này nó <Acc c={C.ok}>không nhổ nổi</Acc></>]]} /></Title>
        <div style={{ position: "absolute", left: 100, top: 640, width: 1720, height: 206, borderRadius: "10px 10px 40px 40px", background: "#D9B48A", boxShadow: "inset 0 18px 0 #86B049" }} />
        <Pop at={2} kieu="moc" style={{ left: 760, top: 220 }}><svg width={620} height={620} viewBox="0 0 620 620" style={{ overflow: "visible" }}><g transform={`rotate(${-1.6 * keo} 310 430)`}><path d="M280 430 L292 240 H330 L342 430Z" fill="#92400E" /><circle cx={190} cy={170} r={110} fill="#65A30D" /><circle cx={430} cy={170} r={110} fill="#4D8A0B" /><circle cx={310} cy={134} r={122} fill="#74B816" /><circle cx={310} cy={210} r={110} fill="#65A30D" /><ellipse cx={262} cy={84} rx={30} ry={18} fill="#fff" opacity={0.3} transform="rotate(-24 262 62)" /></g><g fill="none" stroke="#92400E" strokeLinecap="round"><path d="M300 426 C290 480 180 480 90 560" strokeWidth={30} /><path d="M322 426 C340 480 450 480 540 560" strokeWidth={30} /><path d="M310 426 C306 500 320 540 304 606" strokeWidth={34} /><path d="M210 492 C190 530 200 560 180 600 M420 492 C440 530 430 560 450 600" strokeWidth={16} /></g></svg><div style={{ position: "absolute", left: 60, width: 500, top: 130, textAlign: "center", ...chu(92, "#fff") }}>hiểu nghề</div></Pop>
        <Pop at={0} kieu="moc" style={{ left: 1420, top: 288 }}><Minh size={360} mood="happy" /></Pop>
        <svg width={1920} height={860} style={{ position: "absolute", zIndex: 2 }}><path d={`M${430 - 18 * keo} 500 Q740 ${560 - 60 * keo} 1072 560`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - muot(f, w(b, 0, "cướp") - 6, w(b, 0, "cướp") + 12, 0, 1)} stroke="#B45309" strokeWidth={14} fill="none" strokeLinecap="round" opacity={ti(f, w(b, 0, "cướp") - 6, 4)} /></svg>
        <O x={110 - 24 * keo} y={306} t={`rotate(${-6 * keo}deg)`} goc="180px 340px" z={3}><Pop at={4} kieu="moc" style={{ left: 0, top: 0 }}><Lop<Vui> moc={[[0, "ok"], [w(b, 1, "không"), "sad"]]} ve={(m) => <May size={362} mood={m} />} /></Pop></O>
      </Phase>
      <Phase from={t2} to={t3 - 2}>
        <Title at={t2} top={118} size={84}>Việc của mình: <Acc>mài cho sắc</Acc></Title>
        <Dat y={826} x={110} w={1700} h={10} />
        <O x={130 + 330 * vao} y={440 + xoay} z={2}><Pop at={t2} kieu="quet" style={{ left: 0, top: 0 }}><svg width={1160} height={210} viewBox="0 0 1160 210" style={{ overflow: "visible" }}><rect x={0} y={0} width={90} height={210} rx={24} fill={ROSE} /><rect x={80} y={0} width={60} height={210} fill="#CBD5E1" /><rect x={140} y={0} width={730} height={210} fill={AMBER} /><rect x={140} y={0} width={730} height={56} fill="#fff" opacity={0.25} /><rect x={140} y={150} width={730} height={60} fill="#1C1008" opacity={0.14} /><path d="M868 0 L1000 58 V152 L868 210Z" fill="#F3D3A5" /><path d="M1000 58 Q1030 105 1000 152Z" fill="#44403C" opacity={1 - nhon} /><g opacity={nhon}><path d="M998 57 L1106 105 L998 153Z" fill="#F3D3A5" /><path d="M1064 86 L1112 105 L1064 124Z" fill="#292524" /></g></svg><div style={{ position: "absolute", left: 140, width: 730, top: 52, textAlign: "center", ...chu(94, "#fff") }}>hiểu nghề</div></Pop></O>
        <Pop at={t2 + 4} kieu="moc" style={{ left: 1340, top: 330, zIndex: 4 }}><svg width={420} height={496} viewBox="0 0 420 496"><rect width={420} height={496} rx={44} fill={C.acc} /><path d="M340 0 H376 a44 44 0 0 1 44 44 V452 a44 44 0 0 1 -44 44 H340Z" fill="#1C1008" opacity={0.15} /><path d="M40 16 H320 v14 H28Z" fill="#fff" opacity={0.35} /><circle cx={200} cy={216} r={120} fill="#CBD5E1" /><path d="M110 170 L290 262" stroke="#94A3B8" strokeWidth={34} strokeLinecap="round" /><circle cx={200} cy={216} r={24} fill="#57534E" /></svg></Pop>
        {Array.from({ length: 8 }, (_, i) => { const a = t2 + 24 + i * 3; return <Khi key={i} tu={a} den={a + 34} style={{ zIndex: 5 }}><Di a={a} b={a + 32} x0={1330} y0={420} x1={1130 - (i % 4) * 130} y1={770} cong={220 + (i % 3) * 50}><svg width={70} height={56} viewBox="0 0 70 56" style={{ transform: `rotate(${i * 47 + f * 4}deg)` }}><path d="M6 40 Q20 0 60 14 Q36 18 34 46 Q20 34 6 40Z" fill="#F3D3A5" stroke={AMBER} strokeWidth={5} /></svg></Di></Khi>; })}
        {[[1190, 420], [1290, 590]].map(([x, y], i) => <Pop key={i} at={got + 20 + i * 4} style={{ left: x, top: y, zIndex: 5 }}><svg width={100} height={100} viewBox="0 0 90 90"><path d="M45 2 Q48 42 88 45 Q48 48 45 88 Q42 48 2 45 Q42 42 45 2Z" fill="#FBBF24" /></svg></Pop>)}
      </Phase>
      <Phase from={t3} to={s(b, 6) - 2}>
        <Title at={t3} top={118} size={84}><Swap at={t3} base="Kể mình nghe ở bình luận" steps={[[s(b, 5), <>Mình <Acc>đọc hết</Acc></>], [cua - 2, <>Hay thấy <Acc c={C.ok}>nhiều cửa hơn?</Acc></>], [w(b, 4, "đang"), <>Bạn <Acc c={C.bad}>đang lo?</Acc></>]]} /></Title>
        <Dat y={836} x={100} w={1720} h={10} />
        <Pop at={t3} kieu="moc" style={{ left: 110, top: 396 }}><Lop<Mat> moc={[[0, "worried"], [cua, "happy"]]} ve={(m) => <Person size={440} shirt={SKY} look="bob" mood={m} />} /></Pop>
        {[SKY, EMERALD, C.acc].map((c, i) => <Pop key={i} at={t3 + 4 + i * 5} kieu="moc" style={{ left: 640 + i * 400, top: 298 }}><Cua size={336} c={c} mo={Math.min(1, swing(f, cua + i * 10, 13, 90))} trong={<div style={{ position: "absolute", inset: 0, background: "#FEF3C7", opacity: ti(f, cua + i * 10, 12), display: "grid", placeItems: "center" }}><div style={{ marginLeft: 60 }}><Icon name={(["target", "sheet", "key"] as const)[i]} size={190} /></div></div>} /></Pop>)}
      </Phase>
      <Phase from={s(b, 6)}><OutroCard at={s(b, 6)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01 },
  "02": { S: B02 },
  "03": { S: B03, tag: "Ngữ cảnh" },
  "04": { S: B04 },
  "05": { S: B05, brand: (f) => (f < s("05", 1) ? "semanio" : "lab") },
  "07": { S: B07 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_AISQL = LV.total;
export const LongAiSql = LV.Video;

