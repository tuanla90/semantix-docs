import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Swap, Strike, muot,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, Note,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bang, Bien, Bong, Coi, Dat, Dau, Giay, May, Nguoi, Roi, Sach, Ten, ThungRac, Lup, Xu } from "./vat";
import { Khi } from "./mem";
import TJ from "../../videos/text-to-sql/timings.json";
import BJ from "../../videos/text-to-sql/beats.json";

/* BẢN DÀI "Text-to-SQL" (slug text-to-sql). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   95–99% đúng cú pháp: theo blog (nghiên cứu 2025). Các con số khác là minh hoạ.
   Hình: AI là đầu bếp đọc phiếu món. Câu SQL đúng cú pháp = món bày đẹp, nhưng có thể nấu sai món.
   Beat 04b: vi/studio/metrics.md, vi/studio/ai-hub/golden-sql.md, vi/admin/security.md (RLS),
   vi/ai-chat/transparency-and-debug.md. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "text-to-sql");
joinPhrase(TM, ["chín", "mươi", "lăm", "tới", "chín", "mươi", "chín", "phần", "trăm"], "95–99%");
joinPhrase(TM, ["mười", "lăm,", "hai", "mươi", "phần", "trăm."], "15–20%.");

const MONO = "'DejaVu Sans Mono', monospace";
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Code: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ children, size = 24, style }) => (
  <div style={{ padding: "18px 22px", borderRadius: 14, background: "#1C1917", color: "#E7E5E4", font: `500 ${size}px/1.6 ${MONO}`, whiteSpace: "pre", ...style }}>{children}</div>
);
const K: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#C4B5FD" }}>{children}</span>;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#86EFAC" }}>{children}</span>;

/* ---------- đồ bếp ---------- */
const chu = (size: number, c: string = C.ink, dam = 800): React.CSSProperties => ({ font: `${dam} ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: c, whiteSpace: "nowrap" });
/** hiện ở `vao`, mờ đi trước `ra`; không đổi vị trí */
const Mo: React.FC<{ vao?: number; ra?: number; children: React.ReactNode }> = ({ vao, ra, children }) => {
  const f = useCurrentFrame(), k = (vao === undefined ? 1 : muot(f, vao, vao + 10, 0, 1)) * (ra === undefined ? 1 : muot(f, ra - 10, ra, 1, 0));
  return k <= 0 ? null : <div style={{ position: "absolute", inset: 0, opacity: k }}>{children}</div>;
};
const O: React.FC<{ x: number; y: number; z?: number; children: React.ReactNode; t?: string; goc?: string; o?: number }> = ({ x, y, z, children, t = "", goc, o }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px) ${t}`, transformOrigin: goc }}>{children}</div>;
const Dung: React.FC<{ size?: number; sai?: boolean }> = ({ size = 92, sai }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={46} fill={sai ? C.bad : EMERALD} stroke="#fff" strokeWidth={7} /><path d={sai ? "M34 34 L66 66 M66 34 L34 66" : "M28 52 L44 68 L73 35"} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;
/** đổi vẻ mặt/trạng thái mềm: lớp mới hiện dần đè lên lớp cũ. moc xếp theo thời gian, mốc đầu là trạng thái gốc */
type Moc<T> = [number, T][];
function Lop<T>({ moc, ve }: { moc: Moc<T>; ve: (x: T) => React.ReactNode }) {
  const f = useCurrentFrame(), day = moc.reduce((a, [t], i) => (i && f >= t + 9 ? i : a), 0);
  return <div style={{ display: "grid" }}>{moc.map(([t, x], i) => i < day || (i > day && f < t) ? null : <div key={i} style={{ gridArea: "1 / 1", opacity: i === day ? 1 : muot(f, t, t + 9, 0, 1) }}>{ve(x)}</div>)}</div>;
}
type Vui = "ok" | "sad" | "blank";
type Mat = React.ComponentProps<typeof Person>["mood"];
/** AI đội mũ bếp */
const Bep: React.FC<{ size?: number; mood?: "ok" | "sad" | "blank" }> = ({ size = 400, mood = "ok" }) => (
  <div style={{ position: "relative", width: size, height: size }}><May size={size} mood={mood} /><svg width={size} height={size} viewBox="0 0 200 200" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <path d="M62 46 V20 A24 24 0 0 1 58 -26 A34 34 0 0 1 100 -44 A34 34 0 0 1 142 -26 A24 24 0 0 1 138 20 V46Z" fill="#F1F5F9" /><path d="M118 46 V-41 A34 34 0 0 1 142 -26 A24 24 0 0 1 138 20 V46Z" fill="#1C1008" opacity={0.1} /><path d="M82 24 V-4 M100 24 V-10 M118 24 V-4" stroke="#CBD5E1" strokeWidth={4} strokeLinecap="round" /><path d="M60 26 H140 V48 H60Z" fill="#DDE4EC" /><path d="M60 26 H140 V31 H60Z" fill="#fff" opacity={0.7} /></svg></div>
);
/** quầy inox */
const Quay: React.FC<{ x?: number; y: number; w?: number; h?: number; children?: React.ReactNode }> = ({ x = 110, y, w: W = 1700, h = 206, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: W, height: h, zIndex: 1 }}><div style={{ position: "absolute", inset: 0, background: "#64748B", borderRadius: "10px 10px 18px 18px" }} /><div style={{ position: "absolute", left: -14, right: -14, top: 0, height: 30, background: "#CBD5E1", borderRadius: 10 }} /><div style={{ position: "absolute", left: -14, right: -14, top: 0, height: 9, background: "#fff", opacity: 0.6, borderRadius: 10 }} /><div style={{ position: "absolute", left: 0, right: 0, top: 30, height: 14, background: "#1C1008", opacity: 0.16 }} />{children}</div>
);
/** đĩa; món nằm trên lòng đĩa. Chân đĩa ở đáy khối */
const Dia: React.FC<{ size?: number; h?: number; children?: React.ReactNode }> = ({ size = 300, h = 260, children }) => (
  <div style={{ position: "relative", width: size, height: h }}><svg width={size} height={size * 0.24} viewBox="0 0 300 72" style={{ position: "absolute", left: 0, bottom: 0, overflow: "visible" }}><ellipse cx={150} cy={66} rx={92} ry={6} fill="#1C1008" opacity={0.16} /><path d="M2 32 Q30 66 110 68 H190 Q270 66 298 32Z" fill="#CBD5E1" /><ellipse cx={150} cy={32} rx={148} ry={28} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={3} /><ellipse cx={150} cy={34} rx={104} ry={17} fill="#E2E8F0" /></svg><div style={{ position: "absolute", left: 0, right: 0, bottom: size * 0.115, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>{children}</div></div>
);
const Nap: React.FC<{ size?: number }> = ({ size = 400 }) => <svg width={size} height={size * 0.62} viewBox="0 0 300 186" style={{ display: "block", overflow: "visible" }}><circle cx={150} cy={18} r={14} fill="#94A3B8" /><circle cx={146} cy={14} r={5} fill="#fff" opacity={0.7} /><path d="M18 168 A132 138 0 0 1 282 168Z" fill="#B6C2D1" /><path d="M196 38 A132 138 0 0 1 282 168 H222 Q232 96 196 38Z" fill="#1C1008" opacity={0.13} /><path d="M48 150 Q54 78 112 48" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.65} /><rect x={6} y={164} width={288} height={18} rx={9} fill="#94A3B8" /><rect x={6} y={164} width={288} height={6} rx={3} fill="#fff" opacity={0.4} /></svg>;
const Trung: React.FC<{ size?: number; chay?: boolean }> = ({ size = 190, chay }) => <svg width={size} height={size * 0.5} viewBox="0 0 190 95" style={{ display: "block", overflow: "visible" }}><path d="M14 66 Q2 44 34 40 Q48 14 86 24 Q126 6 148 32 Q190 36 176 64 Q160 90 96 86 Q34 90 14 66Z" fill={chay ? "#292524" : "#FFFDF8"} stroke={chay ? "#1C1917" : "#E7DFD0"} strokeWidth={4} /><ellipse cx={96} cy={52} rx={32} ry={22} fill={chay ? "#44403C" : "#FBBF24"} /><path d="M78 46 Q86 36 100 36" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={chay ? 0.15 : 0.8} />{chay && <path d="M56 16 q-12 -16 0 -30 q12 -14 0 -30 M96 10 q-12 -16 0 -30 q12 -14 0 -30 M136 16 q-12 -16 0 -30 q12 -14 0 -30" fill="none" stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" opacity={0.6} />}</svg>;
/** hũ gia vị có nhãn */
const Hu: React.FC<{ size?: number; c?: string; ten?: React.ReactNode; chuS?: number }> = ({ size = 150, c = C.acc, ten, chuS = 30 }) => <div style={{ position: "relative", width: size, height: size * 1.2 }}><svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{ display: "block" }}><rect x={20} y={2} width={60} height={18} rx={6} fill="#78716C" /><rect x={20} y={2} width={60} height={6} rx={3} fill="#fff" opacity={0.3} /><path d="M12 34 Q12 20 26 20 H74 Q88 20 88 34 V104 Q88 116 76 116 H24 Q12 116 12 104Z" fill={c} /><path d="M66 20 H74 Q88 20 88 34 V104 Q88 116 76 116 H62 Q72 100 72 68 Q72 34 66 20Z" fill="#1C1008" opacity={0.15} /><path d="M21 34 V100" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} />{ten && <rect x={8} y={48} width={84} height={44} rx={5} fill="#FFFDF8" />}</svg>{ten && <div style={{ position: "absolute", left: 0, right: 0, top: size * 0.48, height: size * 0.44, display: "grid", placeItems: "center", textAlign: "center", font: `800 ${chuS}px/1.05 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}>{ten}</div>}</div>;
/** nồi kính, mực nước cao `muc` px */
const Noi: React.FC<{ w?: number; h: number; muc: number; c: string; children?: React.ReactNode }> = ({ w: W = 360, h, muc, c, children }) => <div style={{ position: "relative", width: W, height: h }}><div style={{ position: "absolute", left: -44, right: -44, top: 60, height: 64, border: "16px solid #78716C", borderRadius: 26, boxSizing: "border-box" }} /><div style={{ position: "absolute", inset: 0, background: "#EEF3F8", border: "10px solid #A3B1C2", borderTop: 0, borderRadius: "0 0 40px 40px", boxSizing: "border-box", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h, background: c, transform: `translateY(${h - muc}px)` }}><div style={{ height: 12, background: "#fff", opacity: 0.35 }} /></div><div style={{ position: "absolute", left: 18, top: 20, bottom: 46, width: 12, borderRadius: 6, background: "#fff", opacity: 0.4 }} /></div><div style={{ position: "absolute", left: -12, right: -12, top: -8, height: 18, borderRadius: 9, background: "#94A3B8" }} />{children}</div>;
/** phiếu gọi món kẹp trên thanh */
const Phieu: React.FC<{ w?: number; children: React.ReactNode; dau?: string }> = ({ w: W = 460, children, dau = "phiếu gọi" }) => <div style={{ position: "relative", width: W }}><div style={{ position: "absolute", left: W / 2 - 46, top: -16, width: 92, height: 36, borderRadius: 8, background: "#78716C", zIndex: 2 }} /><div style={{ background: "#FFFDF6", border: "3px solid #E3D9C3", borderRadius: "10px 10px 0 0", padding: "30px 26px 24px", textAlign: "center" }}><div style={{ font: `700 38px ${FONT}`, color: "#8A7A5C" }}>{dau}</div>{children}</div><svg width={W} height={20} viewBox={`0 0 ${W} 20`} style={{ display: "block", marginTop: -3 }}><path d={`M0 0 H${W} ${Array.from({ length: 12 }, (_, i) => `L${W - ((i + 0.5) * W) / 12} 18 L${W - ((i + 1) * W) / 12} 2`).join(" ")}Z`} fill="#FFFDF6" /></svg></div>;

/* ---------- 00. Món bày đẹp mà sai ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame();
  const n0 = w(b, 0, "viết"), n1 = w(b, 0, "95") + 26, so = muot(f, n0, n1, 0, 100);
  const mo = w(b, 5, "trả"), nang = muot(f, mo, mo + 20, 0, 1), hop = s(b, 7);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <O x={120} y={270 + Math.sin(f / 5) * 4}><Bep size={440} /></O>
        <Quay x={114} y={672} w={452} h={172}><div style={{ position: "absolute", left: 0, right: 0, top: 66, textAlign: "center", ...chu(58, "#fff") }}>100 câu SQL</div></Quay>
        <div style={{ position: "absolute", left: 640, top: 140 }}>{Array.from({ length: 100 }, (_, i) => { const k = Math.min(1, Math.max(0, so - i)), hang = 9 - Math.floor(i / 10), c = i < 95 ? EMERALD : i < 99 ? "#6EE7B7" : C.bad; return <svg key={i} width={64} height={64} viewBox="0 0 64 64" style={{ position: "absolute", left: (i % 10) * 70, top: hang * 70 }}><circle cx={32} cy={32} r={30} fill="#E2E8F0" /><circle cx={32} cy={32} r={21} fill="#F8FAFC" />{k > 0 && <g transform={`translate(32 32) scale(${k})`}><circle r={22} fill={c} /><path d={i < 99 ? "M-10 1 L-3 8 L11 -8" : "M-8 -8 L8 8 M8 -8 L-8 8"} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>}</svg>; })}</div>
        <Pop at={w(b, 0, "95")} style={{ left: 1370, top: 150, ...chu(136, C.ok), letterSpacing: "-.05em" }}>95–99%</Pop>
        <Pop at={w(b, 0, "95") + 8} style={{ left: 1376, top: 312, ...chu(58, C.ink2, 700) }}>đúng cú pháp</Pop>
        <Nguoi at={s(b, 2)} x={1410} y={530} size={315} shirt={SKY} look="short" mood="happy" />
        <Bong at={w(b, 2, "vậy")} x={1390} y={420} size={50} duoi="trai">Yên tâm rồi!</Bong>
        <Note top={860}>theo nghiên cứu 2025 dẫn trong bài blog · mỗi đĩa là một câu SQL</Note>
      </Phase>
      <Phase from={s(b, 3)}>
        <Mo ra={hop}><Title at={s(b, 3)} top={124} size={92}><Swap at={s(b, 3)} base={<>Đây mới là chỗ <Acc c={C.bad}>nguy hiểm</Acc></>} steps={[[s(b, 4), <>Đúng cú pháp <Acc c={C.bad}>chưa chắc đúng số</Acc></>]]} /></Title></Mo>
        <div style={{ position: "absolute", inset: 0, height: 656, overflow: "hidden" }}><O x={190} y={300 + muot(f, hop - 4, hop + 12, 0, 520)}><Bep size={360} /></O><O x={1420} y={muot(f, hop - 4, hop + 12, 0, 420)}><Pop at={s(b, 6)} kieu="roi" style={{ left: 0, top: 402 }}><Coi size={290} /></Pop><Pop at={s(b, 6) + 10} style={{ left: -10, top: 330, width: 310, textAlign: "center", ...chu(56, C.ink2) }}>không kêu</Pop></O></div>
        {([[130, SKY, "bob"], [450, AMBER, "curly"], [1150, C.ink2, "glasses"], [1480, EMERALD, "bun"]] as const).map(([x, c, l], i) => <Nguoi key={x} at={hop + 8 + i * 4} x={x} y={330} size={325} shirt={c} look={l} tie={i === 2} mood="happy" />)}
        <Quay y={640} />
        <Roi at={s(b, 3) + 6} x={690} y={330} z={3} cao={420}><Dia size={540} h={420}><div style={{ ...chu(148), opacity: muot(f, mo - 2, mo + 4, 0, 1), letterSpacing: "-.05em", marginBottom: 34 }}>2,31 tỷ</div></Dia></Roi>
        {f > s(b, 3) + 5 && nang < 1 && <Roi at={s(b, 3) + 6} x={740} y={300} z={4} cao={420}><div style={{ transform: `translate(${nang * 190}px, ${-nang * 230}px) rotate(${nang * 24}deg)`, opacity: 1 - muot(nang, 0.55, 1, 0, 1) }}><Nap size={440} /></div></Roi>}
        <Pop at={w(b, 5, "chạy")} style={{ left: 200, top: 712, zIndex: 4, display: "flex", alignItems: "center", gap: 18, ...chu(58, "#fff") }}><Dung size={76} />chạy trơn tru</Pop>
        <Dau at={w(b, 5, "sai")} x={810} y={292} size={104}>SAI</Dau>
        <Bong at={w(b, 7, "ra")} x={1010} y={176} size={58} duoi="phai">Chốt theo số này!</Bong>
        <Note top={860}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Cháy thì bị trả lại, nấu nhầm món thì lọt ---------- */
const PX = 190, DAY = 806;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  // băng chuyền: món 1 tới cổng rồi bị hất ngược vào thùng; món 2 đi qua cổng tới khách
  const a0 = 10, a1 = w(b, 0, "cơ"), nem = w(b, 0, "từ"), b0 = s(b, 1), g1 = w(b, 1, "câu"), g2 = w(b, 1, "trả"), d1 = muot(f, a0, a1, 0, 330), d2 = muot(f, g1 - 6, g2, 0, 880);
  const v = muot(f, nem, nem + 22, 0, 1);
  // hũ tổng tiền đi rót hai nồi
  const p1 = s(b, 4), p2 = s(b, 5), gA = muot(f, p1, p1 + 12, 0, 1) * muot(f, p1 + 46, p1 + 58, 1, 0), gB = muot(f, p2, p2 + 10, 0, 1) * muot(f, p2 + 32, p2 + 44, 1, 0);
  const rA = muot(f, p1 + 12, p1 + 44, 0, 1), rB = muot(f, p2 + 10, p2 + 30, 0, 1), hut1 = muot(f, w(b, 5, "chiết") + 12, w(b, 5, "chiết") + 34, 0, 1), hut2 = muot(f, w(b, 5, "hoàn"), w(b, 5, "hoàn") + 22, 0, 1);
  const doA = gA > 0.96 && rA < 1, doB = gB > 0.96 && rB < 1, lech = w(b, 6, "chênh");
  const HX = 640 - 240 * gA + 480 * gB, HY = 440 - 250 * gA - 250 * gB, HG = 118 * (muot(gA, 0.6, 1, 0, 1) * -1 + muot(gB, 0.6, 1, 0, 1));
  const lat = (i: number, k: number) => k < 1 && <div style={{ position: "absolute", left: 1200, top: DAY - 10 - (i ? 2.115 : 2.31) * PX, width: 340, height: 0.195 * PX, background: i ? ROSE : AMBER, borderRadius: 8, zIndex: 3, transform: `translate(${k * 330}px, ${-Math.sin(k * Math.PI * 0.62) * 250}px) rotate(${k * 16}deg)`, opacity: muot(rB, 0.9, 1, 0, 1) * (1 - muot(k, 0.65, 1, 0, 1)) }} />;
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title top={120} size={84}><Swap at={0} base={<>Lỗi cú pháp: <Acc c={C.ok}>bị chặn ngay</Acc></>} steps={[[b0, <>Lỗi ngữ nghĩa: <Acc c={C.bad}>lọt qua hết</Acc></>]]} /></Title>
        <O x={120} y={560}><ThungRac size={240} mo={muot(f, nem - 4, nem + 6, 0, 1) * muot(f, nem + 26, nem + 36, 1, 0)} /></O>
        <Pop at={b0 + 10} kieu="moc" style={{ left: 1450, top: 344 }}><Lop<Mat> moc={[[0, "neutral"], [w(b, 1, "sai"), "worried"]]} ve={(m) => <Person size={330} shirt={AMBER} look="bob" mood={m} />} /></Pop>
        <div style={{ position: "absolute", left: 420, top: 664, zIndex: 1 }}><Bang w={1400} di={d1 + d2} /></div>
        <Khi den={nem + 24}><Roi at={2} x={0} y={0} z={2} cao={420}><O x={500 + d1 - v * 690} y={400 - Math.sin(v * Math.PI) * 330 + v * v * 190} t={`rotate(${-v * 60}deg) scale(${1 - v * 0.45})`} goc="50% 100%" o={1 - muot(v, 0.9, 1, 0, 1)}><Dia size={270} h={276}><Trung chay size={200} /></Dia><div style={{ position: "absolute", left: -20, top: 0, width: 310, textAlign: "center", opacity: 1 - muot(v, 0, 0.4, 0, 1) }}><span style={{ display: "inline-block", background: "#1C1917", color: "#FCA5A5", borderRadius: 12, padding: "6px 18px", font: `700 40px ${MONO}` }}>SELEC…</span></div></O></Roi></Khi>
        <Roi at={b0 + 2} x={0} y={0} z={2} cao={420}><O x={500 + d2} y={400}><Dia size={270} h={276}><Trung size={210} /></Dia><div style={{ position: "absolute", left: -20, top: 0, width: 310, textAlign: "center" }}><span style={{ display: "inline-block", background: "#1C1917", color: "#86EFAC", borderRadius: 12, padding: "6px 18px", font: `700 40px ${MONO}` }}>SELECT…</span></div></O></Roi>
        <div style={{ position: "absolute", left: 780, top: 262, width: 330, height: 420, zIndex: 3 }}>
          {[0, 296].map((l) => <div key={l} style={{ position: "absolute", left: l, top: 60, width: 34, height: 362, background: "linear-gradient(90deg,#7B8BA1,#5B6B82)", borderRadius: "0 0 6px 6px" }} />)}
          <div style={{ position: "absolute", left: -20, right: -20, top: 0, height: 104, borderRadius: 20, background: "#475569", display: "flex", alignItems: "center", justifyContent: "center", gap: 16, ...chu(50, "#fff") }}>Database<div style={{ position: "relative", width: 44, height: 44, borderRadius: 22, background: "#94A3B8" }}>{(["do", "xanh"] as const).map((k) => <div key={k} style={{ position: "absolute", inset: 0, borderRadius: 22, background: k === "do" ? "#EF4444" : "#34D399", opacity: k === "do" ? muot(f, nem - 6, nem + 4, 0, 1) * muot(f, b0 - 14, b0 - 4, 1, 0) : muot(d2, 240, 330, 0, 1) }} />)}</div></div>
        </div>
        <Khi den={b0 - 4}><Dau at={nem} x={840} y={416} size={62} goc={-8}>trả lại</Dau></Khi>
        <Bong at={w(b, 1, "sai")} x={1290} y={232} size={50} c={C.bad} duoi="phai">Mình gọi phở mà?</Bong>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 7) - 2}>
        <Pop at={s(b, 2)} kieu="treo" style={{ left: 620, top: 140, width: 500 }}><Phieu w={500}><div style={chu(56)}>Doanh thu<br />tháng này</div></Phieu></Pop>
        {[[160, 2.31 * PX * rA, C.acc], [1190, (2.31 * rB - 0.195 * hut1 - 0.195 * hut2) * PX, EMERALD]].map(([x, m, c], i) => <Pop key={i} at={s(b, 2) + 8 + i * 4} kieu="roi" style={{ left: x as number, top: DAY - 510 }}><Noi h={510} muc={(m as number) + ((m as number) > 1 ? 10 : 0)} c={c as string} /></Pop>)}
        {lat(0, hut1)}{lat(1, hut2)}
        {(doA || doB) && <div style={{ position: "absolute", left: doA ? 334 : 1362, top: 300, width: 22, height: DAY - 310 - 2.31 * PX * (doA ? rA : rB), background: C.acc, borderRadius: 11, opacity: doA ? muot(rA, 0, 0.12, 0, 1) * muot(rA, 0.86, 1, 1, 0) : muot(rB, 0, 0.15, 0, 1) * muot(rB, 0.86, 1, 1, 0) }} />}
        <div style={{ position: "absolute", left: 580, top: 634, width: 560, height: 18, borderRadius: 9, background: "#B07A44" }} />
        <div style={{ opacity: 1 }}><Pop at={w(b, 3, "chiết")} kieu="roi" style={{ left: 770, top: 426 }}><Hu size={180} c={AMBER} ten={<>chiết<br />khấu</>} chuS={36} /></Pop><Pop at={w(b, 3, "hoàn")} kieu="roi" style={{ left: 950, top: 426 }}><Hu size={180} c={ROSE} ten={<>tiền<br />hoàn</>} chuS={36} /></Pop></div>
        <O x={HX - 50} y={HY - 14} z={4}><Pop at={w(b, 3, "tổng")} kieu="roi" style={{ left: 0, top: 0 }}><div style={{ transform: `rotate(${HG}deg)` }}><Hu size={180} c={C.acc} ten={<>tổng<br />tiền</>} chuS={36} /></div></Pop></O>
        <Pop at={p1 + 20} style={{ left: 160, width: 360, top: DAY - 90, textAlign: "center", ...chu(46, "#fff", 700) }}>cộng thẳng</Pop>
        <Pop at={w(b, 5, "đơn", ) + 40} style={{ left: 1190, width: 360, top: DAY - 90, textAlign: "center", ...chu(46, "#fff", 700) }}>đơn đã xong</Pop>
        <Pop at={w(b, 5, "chiết") + 20} style={{ left: 1610, top: 330, ...chu(42, "#B45309", 700) }}>− chiết khấu</Pop>
        <Pop at={w(b, 5, "hoàn") + 8} style={{ left: 1610, top: 400, ...chu(42, ROSE, 700) }}>− đơn hoàn</Pop>
        {[[160, "2,31"], [1190, "1,92"]].map(([x, t], i) => <Pop key={i} at={w(b, 6, "ra") + i * 6} style={{ left: x as number, width: 360, top: DAY - 240, textAlign: "center", ...chu(104, "#fff") }}>{t}<span style={{ fontSize: 50 }}> tỷ</span></Pop>)}
        <Pop at={lech} kieu="quet" style={{ left: 1180, top: DAY - 14 - 2.31 * PX, width: 380, zIndex: 5 }}><div style={{ borderTop: `8px dashed ${C.bad}` }} /></Pop>
        <Pop at={lech + 4} style={{ left: 580, top: 684, width: 580, textAlign: "center", ...chu(92, C.bad) }}>lệch ~17%</Pop>
        <Note top={860}>số minh hoạ · mực nước vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={s(b, 7)} to={s(b, 9) - 2}>
        <Dat y={724} x={160} w={1600} h={10} />
        <Pop at={s(b, 7)} kieu="moc" style={{ left: 270, top: 240 }}><Bep size={500} /></Pop>
        <Pop at={w(b, 7, "giải")} style={{ left: 660, top: 170 }}><Dung size={170} /></Pop>
        <Pop at={s(b, 7) + 8} style={{ left: 170, width: 700, top: 752, textAlign: "center", ...chu(70, C.ok) }}>viết được SQL</Pop>
        <Pop at={w(b, 8, "viết")} kieu="roi" style={{ left: 1130, top: 176 }}><Sach size={440} c={AMBER} ten={<>Công thức<br />nhà bạn</>} chu={56} /></Pop>
        <Pop at={w(b, 8, "chưa")} style={{ left: 1500, top: 120 }}><div style={{ width: 170, height: 170, borderRadius: 85, background: C.bad, display: "grid", placeItems: "center", ...chu(130, "#fff") }}>?</div></Pop>
        <Pop at={w(b, 8, "nghĩa")} style={{ left: 980, width: 740, top: 752, textAlign: "center", ...chu(70, C.bad) }}>viết đúng nghĩa của bạn</Pop>
      </Phase>
      <Phase from={s(b, 9)}>
        <Pop at={s(b, 9)} kieu="cuon" style={{ left: 130, top: 130 }}><div style={{ width: 1180, height: 700, borderRadius: 18, background: "#1D4ED8", position: "relative", overflow: "hidden" }}>
          <svg width={1180} height={700} style={{ position: "absolute" }}>{Array.from({ length: 29 }, (_, i) => <path key={i} d={`M${i * 42} 0 V700 M0 ${i * 42} H1180`} stroke="#fff" strokeWidth={1.5} opacity={0.12} />)}
            {[0, 1, 2, 3].map((i) => <g key={i} fill="none" stroke="#fff" strokeWidth={6} strokeLinejoin="round" pathLength={1}><path d={`M${80 + i * 265} 560 V300 H${290 + i * 265} V560Z M${80 + i * 265} 360 H${290 + i * 265}`} pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, s(b, 9) + 8 + i * 6, s(b, 9) + 30 + i * 6, 1, 0)} />{i < 3 && <path d={`M${298 + i * 265} 460 H${334 + i * 265}`} strokeWidth={8} opacity={muot(f, s(b, 9) + 30 + i * 6, s(b, 9) + 40 + i * 6, 0, 1)} />}</g>)}<path d="M50 590 H1130" stroke="#fff" strokeWidth={6} /></svg>
          {[1, 2, 3, 4].map((n, i) => <div key={n} style={{ position: "absolute", left: 80 + i * 265, width: 210, top: 392, textAlign: "center", ...chu(120, "#fff"), opacity: muot(f, s(b, 9) + 20 + i * 6, s(b, 9) + 32 + i * 6, 0, 1) }}>{n}</div>)}
          <div style={{ position: "absolute", left: 0, right: 0, top: 88, textAlign: "center", ...chu(104, "#fff"), opacity: muot(f, w(b, 9, "kiến") - 4, w(b, 9, "kiến") + 6, 0, 1) }}>bài toán kiến trúc</div></div></Pop>
        <Pop at={s(b, 9) + 8} kieu="moc" style={{ left: 1420, top: 440 }}><ThungRac size={340} mo={muot(f, w(b, 9, "không") - 10, w(b, 9, "không"), 0, 1) * muot(f, w(b, 9, "ngôn") + 14, w(b, 9, "ngôn") + 26, 1, 0)} /></Pop>
        {(() => { const k = w(b, 9, "không"), y = f < k + 20 ? 130 - Math.pow(Math.max(0, 1 - (f - k) / 14), 2) * 500 : 130 + Math.pow((f - k - 20) / 12, 2) * 330; return f < k - 2 || y > 720 ? null : <div style={{ position: "absolute", left: 1400, top: 0, width: 400, height: 560, overflow: "hidden", zIndex: 3 }}><O x={90} y={y}><Sach size={236} c={SLATE} ten={<>Ngôn<br />ngữ</>} chu={44} /></O></div>; })()}
      </Phase>
    </>
  );
};

/* ---------- 02. Bốn trạm trong bếp ---------- */
/** đầu cảnh: bốn trạm, trạm đang đứng được tô */
const Tram: React.FC<{ n: number; at: number; ten: string }> = ({ n, at, ten }) => <><div style={{ position: "absolute", left: 130, top: 118, display: "flex", gap: 14 }}>{[1, 2, 3, 4].map((i) => <div key={i} style={{ width: 84, height: 84, borderRadius: 42, background: i === n ? C.acc : i < n ? EMERALD : "#DAD6D2", display: "grid", placeItems: "center", ...chu(50, "#fff") }}>{i}</div>)}</div><Pop at={at} style={{ left: 560, top: 118, ...chu(74) }}>{ten}</Pop></>;
const THANG = [["tháng", "tháng này", 5, 6, "1/6 – 30/6"], ["quý", "quý vừa rồi", 0, 3, "1/1 – 31/3"], ["đầu", "đầu năm tới giờ", 0, 5.5, "1/1 – 15/6"]] as const;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const n0 = w(b, 0, "ném"), bay = muot(f, n0 - 4, n0 + 16, 0, 1), doi = Math.max(0, f - n0 - 16) / 24, qua = muot(f, s(b, 1) + 16, s(b, 2) - 8, 0, 1);
  const WX = [250, 575, 1026, 1390], WC = [C.acc, SKY, AMBER, ROSE], CAU = ["Doanh thu", "theo sản phẩm", "đơn đã giao", "tháng này"], NHAN = ["đo gì", "chia theo gì", "lọc gì", "khoảng nào"], KEY = ["đo", "chia", "lọc", "khoảng"];
  const mth = THANG.map((x) => w(b, 3, x[0])), it = f < mth[1] ? 0 : f < mth[2] ? 1 : 2, tw = 134;
  const L = it === 0 ? THANG[0][2] : it === 1 ? muot(f, mth[1], mth[1] + 14, 5, 0) : 0, R = it === 0 ? 6 : it === 1 ? muot(f, mth[1], mth[1] + 14, 6, 3) : muot(f, mth[2], mth[2] + 14, 3, 5.5);
  const rut = w(b, 5, "rút"), CHON = [43, 48, 53], TENB = ["đơn hàng", "sản phẩm", "ngày bán"];
  const m1 = w(b, 9, "phân"), m2 = w(b, 9, "giới"), m3 = w(b, 9, "soát"), dd = muot(f, s(b, 9) + 6, m1 - 4, 0, 300) + muot(f, m1 + 14, m2 + 10, 0, 480) + muot(f, m2 + 40, m3 + 6, 0, 480), am = w(b, 9, "doanh");
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title top={124} size={84}><Swap at={0} base={<>Đừng <Acc c={C.bad}>ném thẳng</Acc> câu hỏi cho AI</>} steps={[[s(b, 1), <>Câu hỏi đi qua <Acc>bốn trạm</Acc></>]]} /></Title>
        <Dat y={800} x={110} w={1700} h={10} />
        <Nguoi at={0} x={110} y={440} size={360} shirt={SKY} look="bob" />
        <O x={1430} y={446}><Lop<Vui> moc={[[0, "ok"], [n0 + 14, "blank"], [s(b, 1) + 4, "ok"]]} ve={(m) => <Bep size={380} mood={m} />} /></O>
        {f < s(b, 1) + 4 && <O x={430 + bay * 980 - doi * 260 * (f > n0 + 16 ? 1 : 0)} y={500 - Math.sin(bay * Math.PI) * 170 + Math.min(210, doi * doi * 420)} t={`rotate(${f * 9}deg)`} o={muot(f, 0, 8, 0, 1) * muot(f, s(b, 1) - 8, s(b, 1) + 4, 1, 0)}><svg width={150} height={150} viewBox="0 0 110 110"><path d="M20 30 L52 8 L92 24 L102 62 L80 98 L36 102 L8 70Z" fill="#FDE68A" /><path d="M92 24 L102 62 L80 98 L36 102 L60 48Z" fill="#1C1008" opacity={0.12} /><path d="M52 8 L60 48 L20 30Z" fill="#fff" opacity={0.5} /><path d="M60 48 L102 62 L80 98Z" fill="#1C1008" opacity={0.08} /></svg></O>}
        {[1, 2, 3, 4].map((n, i) => { const x = 520 + i * 222; return <Pop key={n} at={w(b, 1, "bốn") + i * 4 - 8} kieu="moc" style={{ left: x, top: 330, zIndex: 3 }}><svg width={200} height={474} viewBox="0 0 200 474"><path d="M0 474 V90 A100 90 0 0 1 200 90 V474 H160 V150 A60 56 0 0 0 40 150 V474Z" fill={[SKY, AMBER, C.acc, EMERALD][i]} /><path d="M160 474 V150 A60 56 0 0 0 100 94 V0 A100 90 0 0 1 200 90 V474Z" fill="#1C1008" opacity={0.13} /><text x={100} y={76} textAnchor="middle" fill="#fff" style={{ font: `800 74px ${DISPLAY}` }}>{n}</text></svg></Pop>; })}
        {f >= s(b, 1) + 8 && <O x={440 + qua * 980} y={600 - Math.sin(qua * Math.PI * 4) * 16} z={2} o={muot(f, s(b, 1) + 8, s(b, 1) + 16, 0, 1)}><div style={{ width: 96, height: 120, background: "#FFFDF6", border: "4px solid #D6C9AC", borderRadius: 10, display: "grid", placeItems: "center", ...chu(76, C.acc) }}>?</div></O>}
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Tram n={1} at={s(b, 2)} ten="Hiểu ý định" />
        <Pop at={s(b, 2) + 6} kieu="treo" style={{ left: 200, top: 270, width: 1520 }}><div style={{ background: "#FFFDF6", border: "4px solid #E3D9C3", borderRadius: 18, height: 150 }} /></Pop>
        {CAU.map((t, i) => { const at = w(b, 2, KEY[i]), k = muot(f, at - 2, at + 16, 0, 1); return <React.Fragment key={t}>
          <Pop at={s(b, 2) + 8} style={{ left: WX[i], top: 306, ...chu(64, WC[i]) }}><span style={{ opacity: 1 - 0.75 * k }}>{t}</span></Pop>
          <Pop at={s(b, 2) + 12 + i * 3} kieu="moc" style={{ left: 130 + i * 425, top: 600 }}><svg width={390} height={210} viewBox="0 0 390 210"><ellipse cx={195} cy={30} rx={192} ry={28} fill="#1C1008" opacity={0.18} /><path d="M3 30 Q10 204 130 206 H260 Q380 204 387 30 A192 28 0 0 1 3 30Z" fill={WC[i]} /><path d="M290 50 Q360 44 387 30 Q380 204 260 206 H210 Q290 180 290 50Z" fill="#1C1008" opacity={0.14} /></svg></Pop>
          {k > 0 && <O x={WX[i] + (155 + i * 425 - WX[i]) * k} y={306 + 236 * k - Math.sin(k * Math.PI) * 60} z={4}><div style={{ width: 340, textAlign: "center" }}><span style={{ display: "inline-block", background: "#fff", borderRadius: 16, padding: "6px 18px", ...chu(46, WC[i]), opacity: muot(k, 0, 0.3, 0, 1) }}>{t.replace("theo ", "")}</span></div></O>}
          <Pop at={at + 8} style={{ left: 130 + i * 425, width: 390, top: 688, zIndex: 5, textAlign: "center", ...chu(54, "#fff") }}>{NHAN[i]}</Pop>
        </React.Fragment>; })}
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 4) - 2}>
        <Tram n={1} at={-99} ten="Hiểu ý định" />
        <Nguoi at={s(b, 3)} x={140} y={250} size={290} shirt={SKY} look="bob" />
        {THANG.map(([k, t, , , d], i) => <Mo key={k} vao={i ? mth[i] - 2 : undefined} ra={i < 2 ? mth[i + 1] + 2 : undefined}><Bong at={mth[i]} x={450} y={272} size={62} c={C.acc}>{t}</Bong><Pop at={mth[i] + 12} style={{ left: 1110, top: 280, ...chu(104, C.acc) }}>{d}</Pop></Mo>)}
        <Pop at={s(b, 3) + 4} style={{ left: 156, top: 580, width: tw * 12 }} kieu="quet"><div style={{ display: "flex", gap: 0 }}>{Array.from({ length: 12 }, (_, i) => <div key={i} style={{ width: tw - 8, marginRight: 8, height: 180, borderRadius: 16, background: "#fff", border: "4px solid #D6D3D1", boxSizing: "border-box", overflow: "hidden", textAlign: "center" }}><div style={{ height: 40, background: "#A8A29E" }} /><div style={{ ...chu(64, C.ink2), marginTop: 22 }}>T{i + 1}</div></div>)}</div></Pop>
        {f >= mth[0] && <div style={{ position: "absolute", left: 0, top: 0, opacity: muot(f, mth[0], mth[0] + 8, 0, 1) }}><svg width={1920} height={860} style={{ position: "absolute" }}><rect x={150 + L * tw} y={572} width={(R - L) * tw + 4} height={196} rx={20} fill={C.acc} opacity={0.16} /><rect x={150 + L * tw} y={572} width={(R - L) * tw + 4} height={196} rx={20} fill="none" stroke={C.acc} strokeWidth={10} /></svg></div>}
        <Pop at={s(b, 3) + 14} kieu="roi" style={{ left: 156 + 5.5 * tw - 120, top: 772, width: 240, textAlign: "center" }}><svg width={40} height={22} style={{ display: "block", margin: "0 auto" }}><path d="M20 0 L40 22 H0Z" fill={C.bad} /></svg><div style={chu(42, C.bad, 700)}>hôm nay 15/6</div></Pop>
        <Note top={860}>ngày ví dụ</Note>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Tram n={2} at={s(b, 4)} ten="Tìm đúng ngữ cảnh" />
        <div style={{ position: "absolute", left: 160, top: 236 }}>{[0, 1, 2, 3].map((r) => <Pop key={r} at={s(b, 4) + 2} style={{ left: -20, top: (r + 1) * 116 - 8, width: 1640 }} kieu="quet"><div style={{ height: 14, background: "#B07A44", borderRadius: 6 }} /></Pop>)}
          {Array.from({ length: 100 }, (_, i) => { const at = s(b, 4) + 6 + (i % 25) * 1.1 + Math.floor(i / 25) * 3, k = muot(f, at, at + 8, 0, 1), ch = CHON.indexOf(i), x = (i % 25) * 64, y = Math.floor(i / 25) * 116 + 34; return ch >= 0 ? null : <div key={i} style={{ position: "absolute", left: x, top: y, opacity: k * muot(f, rut, rut + 16, 1, 0.22), transform: `translateY(${(1 - k) * -40}px)` }}><Hu size={61} c={["#94A3B8", "#A8B5A2", "#C9B79C", "#A8A29E"][(i * 7) % 4]} /></div>; })}</div>
        {CHON.map((n, i) => { const x0 = 160 + (n % 25) * 64, y0 = 236 + Math.floor(n / 25) * 116 + 34, a = rut + i * 7, k = muot(f, a, a + 22, 0, 1), x1 = 480 + i * 380, y1 = 578, at = s(b, 4) + 10 + (n % 25); return <O key={n} x={x0 + (x1 - x0) * k} y={y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 90} z={3} t={`scale(${0.305 + 0.695 * k})`} goc="0 0" o={muot(f, at, at + 8, 0, 1)}><Hu size={200} c="#94A3B8" /><div style={{ position: "absolute", left: 0, top: 0, opacity: k }}><Hu size={200} c={[C.acc, AMBER, EMERALD][i]} ten={<>{TENB[i].split(" ")[0]}<br />{TENB[i].split(" ")[1]}</>} chuS={40} /></div></O>; })}
        <Mo ra={rut + 8}><Pop at={w(b, 5, "trăm")} style={{ left: 0, right: 0, top: 730, textAlign: "center" }}><span style={chu(76, C.ink2)}>cả trăm bảng</span></Pop></Mo>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 7) - 2}>
        <Tram n={2} at={-99} ten="Tìm đúng ngữ cảnh" />
        {[["Top 5 sản phẩm", "quý trước"], ["Doanh thu theo kênh", "tháng 5"]].map(([t, u], i) => <React.Fragment key={t}><Pop at={s(b, 6) + 2 + i * 6} kieu="treo" style={{ left: 140 + i * 560, top: 270 }}><div style={{ width: 510, height: 540, background: "#FFFDF6", border: "4px solid #E3D9C3", borderRadius: 20, boxSizing: "border-box", padding: "56px 30px 0", textAlign: "center", position: "relative" }}><div style={{ position: "absolute", left: 225, top: -18, width: 50, height: 50, borderRadius: 25, background: C.bad }} /><div style={{ font: `700 38px ${FONT}`, color: "#8A7A5C" }}>câu mẫu</div><div style={{ ...chu(50), marginTop: 16 }}>{t}<br />{u}</div>{[1, 0.8, 0.92, 0.6].map((q, j) => <div key={j} style={{ height: 16, borderRadius: 8, background: "#E3D9C3", width: `${q * 100}%`, marginTop: 28 }} />)}</div></Pop><Dau at={w(b, 6, "duyệt") + i * 7} x={225 + i * 560} y={600} size={64} c={EMERALD} goc={-8}>ĐÃ DUYỆT</Dau></React.Fragment>)}
        <Pop at={w(b, 6, "AI")} kieu="moc" style={{ left: 1310, top: 352 }}><Bep size={470} /></Pop>
        <Bong at={w(b, 6, "bắt")} x={1330} y={112} size={48} duoi="khong">À, làm thế này!</Bong>
      </Phase>
      <Phase from={s(b, 7)} to={s(b, 9) - 2}>
        <Tram n={3} at={s(b, 7)} ten="Viết trên định nghĩa đã chốt" />
        <Pop at={s(b, 7) + 4} kieu="moc" style={{ left: 120, top: 260 }}><svg width={820} height={570} viewBox="0 0 900 570" preserveAspectRatio="none"><path d="M10 40 Q230 0 450 50 Q670 0 890 40 V550 Q670 510 450 560 Q230 510 10 550Z" fill="#92400E" /><path d="M30 26 Q240 -10 450 40 Q660 -10 870 26 V526 Q660 490 450 540 Q240 490 30 526Z" fill="#FFFDF6" /><path d="M450 40 Q560 6 640 6 Q540 100 540 510 Q490 520 450 540Z" fill="#1C1008" opacity={0.05} /><path d="M450 40 V540" stroke="#1C1008" strokeWidth={5} opacity={0.18} /></svg></Pop>
        <Pop at={s(b, 7) + 12} style={{ left: 155, top: 340, width: 350, textAlign: "center", ...chu(40, "#8A7A5C", 700) }}>công thức</Pop><Pop at={s(b, 7) + 16} style={{ left: 155, top: 396, width: 350, textAlign: "center", ...chu(78, C.acc) }}>Doanh<br />thu</Pop>
        {["tổng tiền", "− chiết khấu", "− đơn hoàn", "đơn đã xong"].map((t, i) => <Pop key={t} at={w(b, 7, "định") + i * 7} style={{ left: 575, top: 340 + i * 96, ...chu(54) }}>{t}</Pop>)}
        <Pop at={w(b, 7, "chốt")} kieu="roi" style={{ left: 235, top: 600, zIndex: 4 }}><Icon name="lock" size={190} /></Pop>
        <Pop at={s(b, 7) + 10} kieu="moc" style={{ left: 960, top: 376 }}><Bep size={388} /></Pop>
        <Quay x={990} y={736} w={820} h={110} />
        {[0, 1].map((i) => { const at = s(b, 8) + i * 5, kk = w(b, 8, "không"), l = i ? 0 : muot(f, kk, kk + 14, 0, 1), lua = i ? muot(f, w(b, 8, "hai"), w(b, 8, "hai") + 12, 0, 1) : 0; return <div key={i} style={{ position: "absolute", left: 1366 + i * 246, top: 0, zIndex: 4 - i }}><Pop at={at} kieu="roi" style={{ left: 0, top: 536 }}><div style={{ opacity: 1 - 0.45 * l }}><Noi w={172} h={204} muc={120} c={i ? EMERALD : C.acc}><div style={{ position: "absolute", left: 0, right: 0, bottom: 34, textAlign: "center", ...chu(46, "#fff") }}>cách {i + 1}</div></Noi></div></Pop>
          {i === 0 && l > 0 && <O x={-20} y={404 - (1 - l) * 200} o={muot(l, 0, 0.3, 0, 1)}><svg width={212} height={146} viewBox="0 0 326 150" preserveAspectRatio="none"><rect x={138} y={70} width={50} height={26} rx={12} fill="#44403C" /><path d="M8 146 Q20 92 163 90 Q306 92 318 146Z" fill="#94A3B8" /><path d="M210 93 Q306 100 318 146 H250 Q240 110 210 93Z" fill="#1C1008" opacity={0.15} /></svg><div style={{ position: "absolute", left: 46, top: 96 }}><Icon name="lock" size={120} /></div></O>}
          {i === 1 && lua > 0 && <div style={{ position: "absolute", left: 34, top: 400, transform: `scale(${lua})` }}><Dung size={108} /></div>}</div>; })}
        {f >= w(b, 8, "không") && <Bong at={w(b, 8, "không") + 14} x={1330} y={256} size={52} duoi="trai">Hết đường đoán!</Bong>}
      </Phase>
      <Phase from={s(b, 9)}>
        <Tram n={4} at={s(b, 9)} ten="Chạy an toàn" />
        {([["lock", "đúng quyền", m1], ["stopwatch", "đúng giờ", m2], ["", "soát số lạ", m3]] as const).map(([ic, t, at], i) => <React.Fragment key={t}><Pop at={at - 8} kieu="treo" style={{ left: 480 + i * 480 - 200, top: 226, width: 400, textAlign: "center" }}><div style={{ display: "grid", justifyItems: "center" }}><div style={{ height: 206 }}>{i === 2 ? <Lup size={200} /> : <Icon name={ic as "lock"} size={210} />}</div><div style={{ ...chu(54), marginTop: 4 }}>{t}</div></div></Pop></React.Fragment>)}
        <div style={{ position: "absolute", left: 60, top: 744 }}><Bang w={1800} di={dd} /></div>
        <O x={30 + dd} y={404}><Dia size={300} h={356}><div style={{ position: "relative", width: 300, height: 150 }}>
          <div style={{ position: "absolute", left: 18, bottom: 0, display: "flex", gap: 8, opacity: muot(f, am - 6, am + 6, 1, 0) }}>{["Bắc", "Trung", "Nam"].map((t, i) => { const k = i ? muot(f, m1, m1 + 14, 0, 1) : 0; return <div key={t} style={{ position: "relative", width: 84, height: 120, borderRadius: 12, background: [SKY, AMBER, ROSE][i], display: "grid", placeItems: "center", ...chu(34, "#fff"), overflow: "hidden" }}>{t}<div style={{ position: "absolute", inset: 0, background: "#57534E", transform: `translateY(${(k - 1) * 100}%)`, display: "grid", placeItems: "center" }}><Icon name="lock" size={62} /></div></div>; })}</div>
          <div style={{ position: "absolute", left: -20, right: -20, bottom: 14, textAlign: "center", ...chu(86, C.bad), opacity: muot(f, am - 2, am + 8, 0, 1) }}>−120 tr</div></div></Dia></O>
        <Pop at={am + 4} kieu="roi" style={{ left: 1640, top: 490 }}><Coi size={180} sang f={f} /></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Hai trường phái: xây trên nền, hay bay khinh khí cầu ---------- */
const Bay: React.FC<{ mood?: "ok" | "sad" }> = ({ mood = "ok" }) => <div style={{ position: "relative", width: 360, height: 520 }}><svg width={360} height={520} viewBox="0 0 360 520" style={{ position: "absolute", overflow: "visible" }}><path d="M180 4 A150 150 0 0 1 330 154 Q322 246 232 316 H128 Q38 246 30 154 A150 150 0 0 1 180 4Z" fill={AMBER} /><path d="M180 4 Q104 60 104 154 Q108 250 156 316 H204 Q252 250 256 154 Q256 60 180 4Z" fill="#FDE68A" /><path d="M236 15 A150 150 0 0 1 330 154 Q322 246 232 316 H204 Q300 220 236 15Z" fill="#1C1008" opacity={0.12} /><path d="M66 140 Q70 74 120 44" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.55} /><path d="M132 316 L118 424 M228 316 L242 424" stroke="#78716C" strokeWidth={6} /><path d="M104 440 H256 L244 516 H116Z" fill="#B07A44" /><path d="M104 440 H256 V454 H104Z" fill="#8A5A2C" /></svg><div style={{ position: "absolute", left: 100, top: 318, clipPath: "inset(-40px 0 30px 0)" }}><May size={160} mood={mood} /></div><svg width={360} height={520} viewBox="0 0 360 520" style={{ position: "absolute", left: 0, top: 0 }}><path d="M104 440 H256 L244 516 H116Z" fill="#B07A44" /><path d="M98 436 H262 V454 H98Z" fill="#8A5A2C" /><path d="M140 456 L144 514 M180 456 V514 M220 456 L216 514" stroke="#1C1008" strokeWidth={4} opacity={0.18} /></svg></div>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame();
  const hoi = muot(f, s(b, 5) + 4, w(b, 5, "giữa") + 10, 0, 1), neo = muot(f, w(b, 5, "neo"), w(b, 5, "neo") + 20, 0, 1);
  const len = muot(f, w(b, 4, "nhanh"), w(b, 4, "nhanh") + 30, 0, 1), tran = w(b, 4, "trần"), cham = tran + 10, len2 = muot(f, tran - 8, cham, 0, 1), dap = f > cham ? Math.abs(Math.sin((f - cham) / 5)) * 26 * Math.max(0, 1 - (f - cham) / 30) : 0;
  const lac = Math.sin(f / 16) * 6 * (1 - neo * 0.5), by = 330 - 60 * len - 26 * len2 + dap - hoi * 6, bx = 1230 - 130 * hoi, gx = 440 * muot(f, s(b, 3) - 14, s(b, 3) + 8, 1, 0) + 130 * hoi;
  const G0 = [["Doanh thu", C.acc], ["Khách mới", SKY], ["Đơn hàng", EMERALD]] as const;
  return (
    <Phase from={0}>
      <Mo ra={s(b, 5) + 4}><O x={gx} y={0}><Pop at={s(b, 1)} style={{ left: 140, width: 760, top: 118, textAlign: "center", ...chu(64) }}>Định nghĩa trước</Pop></O><Pop at={s(b, 3)} style={{ left: 1030, width: 760, top: 118, textAlign: "center", ...chu(64) }}>AI tự suy, rồi sửa</Pop></Mo>
      <Mo vao={s(b, 5) + 4}><Title at={s(b, 5) + 6} top={118} size={76}>Các hệ trưởng thành <Acc>về giữa</Acc></Title></Mo>
      <Dat y={834} x={110} w={1700} h={10} />
      <Mo ra={s(b, 1) - 1}><Pop at={2} style={{ left: 0, right: 0, top: 124, textAlign: "center" }}><span style={chu(112)}>Hai trường phái</span></Pop><Pop at={4} kieu="moc" style={{ left: 760, top: 462 }}><Bep size={400} /></Pop>{[0, 1].map((i) => <Pop key={i} at={w(b, 0, "hai") + i * 5} kieu="moc" style={{ left: i ? 1240 : 180, top: 440 }}><Bien w={500} cao={394} size={62} trai={!i} c={i ? AMBER : C.acc} chu={i ? "bay trước" : "xây trước"} /></Pop>)}</Mo>
      <O x={gx} y={0}>
        {G0.map(([t, c], i) => <Pop key={t} at={w(b, 1, "định") + i * 7} kieu="roi" style={{ left: 170 + i * 240, top: 704 }}><div style={{ width: 232, height: 128, background: c, borderRadius: 14, display: "grid", placeItems: "center", boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset 0 -14px 0 rgba(28,16,8,.12)", ...chu(42, "#fff") }}>{t}</div></Pop>)}
      </O>
      <Mo ra={s(b, 5) + 16}><O x={gx} y={0}>
        <Pop at={w(b, 1, "AI")} kieu="roi" style={{ left: 200, top: 384 }}><Bep size={340} /></Pop>
        {[0, 1, 2].map((i) => <Pop key={i} at={w(b, 1, "lắp") + i * 8} kieu="roi" style={{ left: 580 + (i % 2) * 120, top: i === 2 ? 484 : 594 }}><div style={{ width: i === 2 ? 232 : 112, height: 104, background: [AMBER, ROSE, "#FBBF24"][i], borderRadius: 12, boxShadow: "inset 0 12px 0 rgba(255,255,255,.25), inset 0 -12px 0 rgba(28,16,8,.12)", transform: i === 2 ? "translateX(0px)" : undefined }} /></Pop>)}
        <Pop at={w(b, 2, "bịa")} style={{ left: 560, top: 250, display: "flex", alignItems: "center", gap: 14, ...chu(54, C.ok) }}><Dung size={64} />ít bịa</Pop>
        <Pop at={w(b, 2, "tốn")} style={{ left: 560, top: 340, display: "flex", alignItems: "center", gap: 14, ...chu(54, "#B45309") }}><Icon name="tools" size={70} />tốn công dựng</Pop>
      </O></Mo>
      <Mo ra={s(b, 5) + 14}><Pop at={tran - 6} kieu="quet" style={{ left: 1040, top: 214, width: 740, zIndex: 4 }}><div style={{ height: 30, borderRadius: 8, background: C.bad, boxShadow: "inset 0 -9px 0 rgba(28,16,8,.2)" }} /></Pop><Pop at={tran + 4} style={{ left: 1560, top: 262, ...chu(48, C.bad), lineHeight: 1.1 }}>trần chính xác<br />thấp</Pop>
        <Pop at={w(b, 4, "nhanh")} style={{ left: 1040, top: 500, ...chu(54, C.ok), lineHeight: 1.1 }}>nhanh,<br />linh hoạt</Pop>
        {Array.from({ length: 6 }, (_, i) => { const at = w(b, 4, "tốn") + i * 6; return f < at ? null : <Roi key={i} at={at} x={1560 + (i % 3) * 78} y={760 - Math.floor(i / 3) * 40 + (i % 3) * 0} cao={380} d={15}><Xu size={74} /></Roi>; })}
        <Pop at={w(b, 4, "tốn") + 16} style={{ left: 1560, top: 610, ...chu(48, "#B45309") }}>tốn tiền AI</Pop></Mo>
      {neo > 0 && <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${bx + 122 + lac} ${by + 446} Q${bx - 40} ${by + 470} 900 ${626 - (1 - neo) * 140}`} fill="none" stroke="#57534E" strokeWidth={12} strokeDasharray="22 10" strokeLinecap="round" opacity={neo} /></svg>}
      {f >= s(b, 3) - 1 && <O x={bx + lac} y={by} z={3}><Pop at={s(b, 3)} kieu="moc" style={{ left: 0, top: 0 }}><Lop<"ok" | "sad"> moc={[[0, "ok"], [cham, "sad"], [s(b, 5), "ok"]]} ve={(m) => <Bay mood={m} />} /></Pop></O>}
      {neo > 0 && <O x={836} y={612 + (1 - neo) * -140} z={4} o={muot(neo, 0, 0.4, 0, 1)}><svg width={128} height={150} viewBox="0 0 128 150"><circle cx={64} cy={18} r={13} fill="none" stroke="#44403C" strokeWidth={10} /><path d="M64 32 V132 M36 54 H92 M10 88 Q18 134 64 136 Q110 134 118 88" fill="none" stroke="#44403C" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></svg></O>}
      <Pop at={w(b, 5, "neo") + 14} style={{ left: 300, top: 410, ...chu(66, C.acc), lineHeight: 1.12 }}>bay được,<br />nhưng có neo</Pop>
      <Pop at={w(b, 5, "đoán")} style={{ left: 1500, top: 410, ...chu(66, C.ok), lineHeight: 1.12 }}>khỏi<br />đoán mò</Pop>
    </Phase>
  );
};

/* ---------- 04. Phỏng vấn đầu bếp: bốn câu ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), lo = w(b, 6, "lộ");
  const H = [["Hiểu định nghĩa của tôi không?", 2], ["Không chắc thì đoán hay hỏi?", 3], ["Ai hỏi cũng ra một kết quả?", 4], ["Tự áp phân quyền theo dòng?", 5]] as const;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Title top={124} size={84}><Strike at={w(b, 0, "đừng")}>AI nào xịn nhất?</Strike></Title>
        {([[1, 700, 250, 460], [0, 210, 350, 380], [2, 1190, 400, 310]] as const).map(([i, x, y, h]) => <React.Fragment key={i}><Pop at={i * 4} kieu="moc" style={{ left: x, top: 840 - (h - 160), width: 500, height: h - 160 }}><div style={{ height: "100%", borderRadius: "16px 16px 0 0", background: ["#CBD5E1", "#FBBF24", "#D9A066"][i], boxShadow: "inset 0 16px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", ...chu(100, "#fff") }}>{[2, 1, 3][i]}</div></Pop><Pop at={6 + i * 4} kieu="roi" style={{ left: x + 115, top: 840 - (h - 160) - 250 }}><May size={270} c={[SKY, C.acc, EMERALD][i]} /></Pop></React.Fragment>)}
      </Phase>
      <Phase from={s(b, 1)}>
        <Pop at={s(b, 1)} kieu="moc" style={{ left: 150, top: 332 }}><Lop<Mat> moc={[[0, "neutral"], [lo + 4, "worried"]]} ve={(m) => <Person size={350} shirt={C.ink2} look="glasses" tie mood={m} />} /></Pop>
        <Pop at={s(b, 1) + 5} kieu="moc" style={{ left: 1420, top: 330 }}><Lop<Vui> moc={[[0, "ok"], [lo + 4, "sad"]]} ve={(m) => <Bep size={370} mood={m} />} /></Pop>
        <Quay y={664} h={182} />
        <Mo ra={s(b, 2)}><Bong at={s(b, 1) + 4} x={360} y={150} size={76} c={C.acc}>Mình hỏi bốn câu nhé</Bong></Mo>
        {H.map(([t, n], i) => <Mo key={t} vao={s(b, n) - 3} ra={i < 3 ? s(b, n + 1) - 1 : s(b, 6)}><Bong at={s(b, n)} x={300} y={150} size={70} c={C.acc}>{t}</Bong></Mo>)}
        <Pop at={w(b, 2, "định")} kieu="roi" style={{ left: 545, top: 424, zIndex: 3 }}><Sach size={200} ten={<>Định<br />nghĩa</>} chu={36} /></Pop>
        <Pop at={w(b, 3, "hỏi")} kieu="roi" style={{ left: 755, top: 448, zIndex: 3 }}><Icon name="hand" size={226} /></Pop>
        {[0, 1].map((i) => <Pop key={i} at={w(b, 4, "cùng") + i * 6} kieu="roi" style={{ left: 990 + i * 104, top: 494, zIndex: 3 }}><div style={{ width: 98, height: 176, background: "#fff", border: "4px solid #D6D3D1", borderRadius: 12, boxSizing: "border-box", textAlign: "center" }}><Person size={78} shirt={i ? EMERALD : SKY} style={{ margin: "4px auto 0" }} /><div style={chu(46, C.ok)}>1,92</div></div></Pop>)}
        <Pop at={w(b, 5, "phân")} kieu="roi" style={{ left: 1205, top: 456, zIndex: 3 }}><div style={{ position: "relative", transformOrigin: "50% 100%" }}><Icon name="lock" size={220} /></div></Pop>
        {f >= lo - 1 && <Roi at={lo} x={690} y={330} z={5} cao={420}><Giay w={430} h={500} goc={-5}><div style={{ ...chu(66), textAlign: "center" }}>Bảng lương</div>{[1, 0.9, 1, 0.8].map((q, i) => <div key={i} style={{ display: "flex", gap: 20, marginTop: 34 }}><div style={{ height: 20, borderRadius: 10, background: "#D6D3D1", width: `${q * 55}%` }} /><div style={{ height: 20, borderRadius: 10, background: "#FCA5A5", flex: 1 }} /></div>)}</Giay></Roi>}
        <Dau at={lo + 10} x={800} y={620} size={96}>LỘ</Dau>
        <Pop at={w(b, 6, "mất")} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}><span style={chu(92, C.bad)}>một lần là mất khách</span></Pop>
        <Note top={860}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "bốn")} style={{ position: "relative" }}><Tag size={34}>Bốn lớp: có sẵn</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 160, top: 220, width: 620 }}>
          <AppWindow title="Metrics" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ font: `700 30px ${FONT}` }}>Doanh thu thuần</div>
              <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>đã giao · trừ chiết khấu · bỏ đơn hoàn</div>
              <div style={{ marginTop: 14 }}><Tag color={C.acc} bg="#F5F3FF" size={22}>định nghĩa một lần</Tag></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 860, top: 220, width: 900 }}>
          <AppWindow title="AI Hub · Golden SQL" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              {["Doanh thu thuần theo miền, tháng này", "Top 5 sản phẩm quý trước", "Khách mới theo kênh"].map((q, i) => (
                <Pop key={q} at={s(b, 2, 0.6 + i * 0.5)} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${C.line}` }}>
                  <span style={{ font: `600 26px ${FONT}` }}>{q}</span><Tag color={C.ok} bg="#ECFDF5" size={20}>✓ đã duyệt</Tag>
                </Pop>
              ))}
              <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
                <Pop at={w(b, 2, "làm")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={24}>ví dụ mẫu cho AI</Tag></Pop>
                <Pop at={w(b, 2, "bộ")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={24}>bộ đề chấm độ chính xác</Tag></Pop>
              </div>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 4) - 2}>
        <Mid at={s(b, 3)} top={160} size={42}>Phân quyền theo dòng · ép trên mọi kênh</Mid>
        {[["Quản lý miền Bắc", [["Hà Nội", "820 tr"], ["Hải Phòng", "310 tr"]], SKY], ["Quản lý miền Nam", [["TP.HCM", "1,1 tỷ"], ["Cần Thơ", "240 tr"]], AMBER]].map(([who, rows, c], i) => (
          <Pop key={who as string} at={s(b, 3, 1 + i * 0.8)} style={{ left: 260 + i * 740, top: 280, width: 660 }}>
            <Card style={{ padding: 26 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Person size={90} shirt={c as string} mood="neutral" /><span style={{ font: `700 30px ${FONT}` }}>{who as string}</span></div>
              {(rows as string[][]).map(([r, v]) => <div key={r} style={{ display: "flex", justifyContent: "space-between", font: `600 28px ${FONT}`, padding: "12px 0", borderBottom: `1px solid ${C.line}` }}><span>{r}</span><span>{v}</span></div>)}
            </Card>
          </Pop>
        ))}
        <Note at={s(b, 3, 1)} left={260} top={700}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 310, top: 200, width: 1300 }}>
          <AppWindow title="Chat · Debug" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", gap: 12 }}>{["Ý định (Intent)", "Câu lệnh SQL", "Kế hoạch (Plan)"].map((t, i) => <Tag key={t} color={i < 2 ? "#fff" : C.ink} bg={i < 2 ? C.acc : C.bg2} size={24}>{t}</Tag>)}</div>
              <div style={{ display: "flex", gap: 18, marginTop: 18 }}>
                <Code size={22} style={{ flex: 1 }}>{"{"} metric: <G>"net_revenue"</G>,{"\n"}  dimensions: [<G>"region"</G>],{"\n"}  period: <G>"this_month"</G> {"}"}</Code>
                <Code size={22} style={{ flex: 1.3 }}><K>SELECT</K> region, SUM(net_revenue){"\n"}<K>FROM</K> fct_orders{"\n"}<K>WHERE</K> order_month = <G>'2026-06'</G>{"\n"}<K>GROUP BY</K> region</Code>
              </div>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Chốt: biết dừng tay hỏi lại ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), dung = w(b, 2, "dừng"), dua = muot(f, w(b, 2, "biết") - 8, dung, 0, 1), lui = muot(f, dung + 4, dung + 26, 0, 1), sai = w(b, 2, "thay");
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Title at={0} top={122} size={84}><Swap at={0} base="Nên nhớ thế này" steps={[[dung, <>Không chắc thì <Acc c={ROSE}>dừng lại hỏi</Acc></>], [s(b, 2), <>Khó là đúng <Acc>nghĩa của bạn</Acc></>], [s(b, 1), <>Viết SQL: <Acc c={C.ok}>nó giỏi rồi</Acc></>]]} /></Title>
        <O x={210} y={330 + Math.sin(f / 5) * 3}><Lop<Vui> moc={[[0, "ok"], [dung - 4, "blank"], [sai, "ok"]]} ve={(m) => <Bep size={376} mood={m} />} /></O>
        <Pop at={4} kieu="moc" style={{ left: 1400, top: 352 }}><Lop<Mat> moc={[[0, "neutral"], [dung + 14, "happy"]]} ve={(m) => <Person size={340} shirt={SKY} look="bob" mood={m} />} /></Pop>
        <Quay y={670} h={176} />
        <Pop at={w(b, 2, "nghĩa")} kieu="roi" style={{ left: 1170, top: 392, zIndex: 2 }}><Sach size={226} c={AMBER} ten={<>Công thức<br />nhà bạn</>} chu={30} /></Pop>
        <O x={620 + dua * 210 - lui * 210} y={384} z={3}><Pop at={w(b, 1, "viết")} kieu="roi" style={{ left: 0, top: 0 }}><Dia size={390} h={320}><div style={{ position: "relative", ...chu(110), marginBottom: 4 }}><span style={{ opacity: muot(f, dung - 14, dung - 4, 1, 0) }}>1,92 tỷ</span><span style={{ position: "absolute", left: 0, right: 0, textAlign: "center", color: C.bad, opacity: muot(f, dung - 6, dung + 4, 0, 1) }}>??</span></div></Dia></Pop></O>
        <Pop at={w(b, 1, "tốt")} style={{ left: 905, top: 420, zIndex: 4 }}><div style={{ opacity: muot(f, s(b, 2) - 4, s(b, 2) + 8, 1, 0) }}><Dung size={120} /></div></Pop>
        <Bong at={dung + 10} x={540} y={270} size={56} c={ROSE} duoi="trai">Trừ đơn hoàn chưa ạ?</Bong>
        <Note top={860}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Lỗi ngữ nghĩa" },
  "02": { S: B02, tag: "Bốn lớp" },
  "03": { S: B03, tag: "Hai trường phái" },
  "04": { S: B04, tag: "Chọn công cụ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TEXTSQL = LV.total;
export const LongTextSql = LV.Video;
