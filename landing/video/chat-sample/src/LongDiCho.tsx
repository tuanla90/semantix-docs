import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  AMBER, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { May, Noi } from "./LongMoHinh";
import { Gio } from "./LongGioHang";
import TJ from "../../videos/bat-dau-tu-cau-hoi/timings.json";
import BJ from "../../videos/bat-dau-tu-cau-hoi/beats.json";
import { Moc } from "./mem";

/* BẢN DÀI "Đi chợ chưa biết nấu gì" (slug bat-dau-tu-cau-hoi). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Tình huống và số minh hoạ (nghìn đồng mỗi ngày, khung 2 giờ): tiền bán 300, 1.200, 900, 700, 600, 800; tiền công 360 mỗi khung. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "bat-dau-tu-cau-hoi");
([["Sáu tới tám giờ", "6 tới 8 giờ"], ["ba trăm nghìn", "300 nghìn"], ["ba trăm sáu mươi", "360"], ["ghé sáu giờ", "ghé 6 giờ"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DO = C.bad, CAFE = "#92400E", CONG = "#F59E0B";
const grow = (f: number, a: number, d = 18) => lerp(f, a, a + d, 0, 1);

/* ---------- đồ chợ ---------- */
type D = "rau" | "ca" | "thit" | "ca2" | "trung";
const Do: React.FC<{ k: D; size?: number }> = ({ k, size = 150 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>
  {k === "rau" && <><path d="M50 60 Q14 62 12 32 Q20 14 38 24 Q42 4 58 10 Q72 2 76 22 Q94 22 88 44 Q80 62 50 60Z" fill="#22C55E" /><path d="M50 58 Q40 40 28 34 M50 58 Q52 34 56 20 M50 58 Q64 42 78 36" fill="none" stroke="#15803D" strokeWidth={4} strokeLinecap="round" /><path d="M38 56 H62 L57 96 H43Z" fill="#DCFCE7" /><rect x={36} y={66} width={28} height={9} rx={4} fill="#DC2626" /></>}
  {k === "ca" && <><path d="M8 52 Q34 20 68 46 L92 26 Q88 52 92 78 L68 58 Q34 84 8 52Z" fill="#60A5FA" strokeLinejoin="round" /><path d="M34 34 Q46 52 34 68" fill="none" stroke="#1D4ED8" strokeWidth={4} /><circle cx={22} cy={48} r={4.5} fill="#fff" /><circle cx={21} cy={48} r={2.4} fill="#1C1917" /><path d="M46 46 q5 5 0 10 M56 46 q5 5 0 10" fill="none" stroke="#DBEAFE" strokeWidth={3.5} strokeLinecap="round" /></>}
  {k === "thit" && <><path d="M14 44 Q16 16 48 20 Q90 20 88 54 Q86 84 50 80 Q12 80 14 44Z" fill="#F87171" /><path d="M14 44 Q16 16 48 20 Q90 20 88 54" fill="none" stroke="#FEE2E2" strokeWidth={9} strokeLinecap="round" /><circle cx={42} cy={52} r={10} fill="#FEF2F2" /><circle cx={42} cy={52} r={4} fill="#FCA5A5" /><path d="M60 46 q8 6 4 18" fill="none" stroke="#FECACA" strokeWidth={5} strokeLinecap="round" /></>}
  {k === "ca2" && <><path d="M50 26 Q86 20 88 56 Q86 90 50 90 Q14 90 12 56 Q14 20 50 26Z" fill="#EF4444" /><path d="M50 26 L36 14 M50 26 L64 14 M50 26 V8" stroke="#16A34A" strokeWidth={8} strokeLinecap="round" /><path d="M28 48 q4 -10 14 -12" stroke="#FECACA" strokeWidth={6} fill="none" strokeLinecap="round" /></>}
  {k === "trung" && <>{[30, 68].map((x) => <path key={x} d={`M${x} 34 q19 22 18 36 a18 18 0 0 1 -36 0 q-1 -14 18 -36Z`} fill="#FDE8D0" stroke="#E7B98A" strokeWidth={3} />)}</>}
</svg>;
const TuLanh: React.FC<{ day: number }> = ({ day }) => {
  const ds: D[] = ["rau", "ca", "thit", "ca2", "trung", "rau", "thit", "ca2", "ca", "trung", "rau", "thit"];
  return <div style={{ position: "relative", width: 620, height: 660 }}><div style={{ position: "absolute", left: 0, top: 0, width: 430, height: 660, borderRadius: 34, background: "#E2E8F0", border: "8px solid #94A3B8", boxSizing: "border-box" }}><div style={{ position: "absolute", inset: 18, borderRadius: 18, background: "#F8FAFC" }} />{[0, 1, 2, 3].map((r) => <div key={r} style={{ position: "absolute", left: 22, right: 22, top: 158 + r * 150, height: 8, background: "#CBD5E1" }} />)}{ds.map((k, i) => <Pop key={i} at={day + i * 3} style={{ left: 26 + (i % 3) * 120, top: 38 + Math.floor(i / 3) * 150 }}><Do k={k} size={118} /></Pop>)}</div><div style={{ position: "absolute", left: 430, top: 0, width: 190, height: 660, borderRadius: "8px 34px 34px 8px", background: "#CBD5E1", border: "8px solid #94A3B8", boxSizing: "border-box" }}><div style={{ position: "absolute", right: 20, top: 250, width: 16, height: 150, borderRadius: 8, background: "#64748B" }} /></div></div>;
};
const Giay: React.FC<{ title: string; items: [string, number][]; w?: number; h?: number; fs?: number }> = ({ title, items, w: W = 620, h = 520, fs = 56 }) => <div style={{ width: W, height: h, background: "#FFFBEB", borderRadius: 14, boxShadow: "0 20px 46px -16px rgba(12,10,9,.3)", border: "2px solid #FDE68A", padding: "36px 48px", boxSizing: "border-box", transform: "rotate(-1.5deg)" }}><div style={{ font: `800 ${fs}px ${DISPLAY}`, letterSpacing: "-.03em", color: "#92400E", borderBottom: "4px solid #FDE68A", paddingBottom: 18, whiteSpace: "nowrap" }}>{title}</div>{items.map(([n, a]) => <Pop key={n} at={a} style={{ position: "relative", display: "flex", alignItems: "center", gap: 24, marginTop: 28, font: `700 ${fs * 0.86}px ${FONT}`, whiteSpace: "nowrap" }}><span style={{ width: 40, height: 40, borderRadius: 10, border: `5px solid ${CAFE}`, boxSizing: "border-box", flex: "none" }} />{n}</Pop>)}</div>;
const Cafe: React.FC<{ size?: number }> = ({ size = 200 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><path d="M34 22 q-6 -8 0 -15 M50 20 q-6 -8 0 -15 M66 22 q-6 -8 0 -15" fill="none" stroke="#CBD5E1" strokeWidth={4.5} strokeLinecap="round" /><ellipse cx={49} cy={92} rx={45} ry={6.4} fill="#CBD5E1" /><ellipse cx={49} cy={90} rx={45} ry={6} fill="#F8FAFC" /><path d="M78 44 Q98 42 96 57 Q94 71 76 69" fill="none" stroke="#E2E8F0" strokeWidth={7} strokeLinecap="round" /><path d="M15 36 H81 V60 Q81 87 56 87 H40 Q15 87 15 60Z" fill="#FFFFFF" /><path d="M66 36 H81 V60 Q81 87 56 87 H50 Q70 70 66 36Z" fill="#475569" opacity={0.17} /><path d="M23 48 V60 Q24 70 31 76" fill="none" stroke="#E2E8F0" strokeWidth={4} strokeLinecap="round" /><path d="M15 66 H80.6 M15.8 71 H79.6" stroke="#E0554A" strokeWidth={2.6} /><ellipse cx={48} cy={36} rx={33} ry={7.6} fill="#E2E8F0" /><ellipse cx={48} cy={36.6} rx={28.6} ry={5.6} fill={CAFE} /><path d="M30 36 Q42 32 54 35" fill="none" stroke="#D6A56A" strokeWidth={2.4} strokeLinecap="round" /></svg>;

/* ---------- biểu đồ khung giờ ---------- */
const KG: [string, number][] = [["6–8h", 300], ["8–10h", 1200], ["10–12h", 900], ["12–14h", 700], ["14–16h", 600], ["16–18h", 800]];
const nn = (v: number) => v >= 1000 ? `${Math.floor(v / 1000)}.${String(v % 1000).padStart(3, "0")}` : String(v);
const Khung: React.FC<{ x: number; base: number; k: number; at: number; conLai: number; step?: number; wd?: number; fs?: number; sang?: boolean }> = ({ x, base, k, at, conLai, step = 250, wd = 92, fs = 42, sang }) => {
  const f = useCurrentFrame();
  return <>{KG.map(([n, v], i) => { const a = i ? conLai + i * 4 : at, a2 = i ? a : at + 34; return <React.Fragment key={n}>
    <div style={{ position: "absolute", left: x + i * step, top: base - v * k * grow(f, a), width: wd, height: v * k * grow(f, a), background: i === 0 && sang ? DO : C.acc, borderRadius: "12px 12px 0 0" }} /><div style={{ position: "absolute", left: x + i * step + wd + 8, top: base - 360 * k * grow(f, a2), width: wd, height: 360 * k * grow(f, a2), background: CONG, borderRadius: "12px 12px 0 0" }} />
    <Pop at={a + 8} style={{ left: x + i * step - 30, width: wd + 60, top: base - v * k - fs * 1.3, textAlign: "center", font: `800 ${fs}px ${DISPLAY}`, letterSpacing: "-.03em" }}>{nn(v)}</Pop>{i === 0 && <Pop at={a2 + 8} style={{ left: x + wd - 14, width: wd + 60, top: base - 360 * k - fs * 1.3, textAlign: "center", font: `800 ${fs}px ${DISPLAY}`, letterSpacing: "-.03em", color: "#B45309" }}>360</Pop>}
    <Pop at={a} style={{ left: x + i * step - 30, width: wd * 2 + 68, top: base + 14, textAlign: "center", font: `700 ${fs * 0.86}px ${FONT}`, color: C.ink2, whiteSpace: "nowrap" }}>{n}</Pop></React.Fragment>; })}<div style={{ position: "absolute", left: x - 40, top: base, width: step * 6, height: 5, background: "#A8A29E" }} /></>;
};
const CT: React.FC<{ left: number; top: number; at: number }> = ({ left, top, at }) => <Pop at={at} style={{ left, top, display: "flex", gap: 34, font: `600 34px ${FONT}`, color: C.ink2, whiteSpace: "nowrap" }}>{([["tiền bán", C.acc], ["tiền công", CONG]] as [string, string][]).map(([n, c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 30, height: 30, borderRadius: 8, background: c }} />{n}</span>)}</Pop>;
const Chu: React.FC<{ size?: number; mood?: React.ComponentProps<typeof Person>["mood"] }> = ({ size = 400, mood = "neutral" }) => <Person size={size} look="curly" shirt={CAFE} mood={mood} />;
const Trong: React.FC = () => { const f = useCurrentFrame(); return <div style={{ height: 560, position: "relative" }}><div style={{ position: "absolute", left: 30, top: 30, width: 230, bottom: 30, borderRadius: 18, background: "#F5F5F4", padding: 20, boxSizing: "border-box" }}>{["cột", "đường", "tròn", "bảng"].map((n) => <div key={n} style={{ height: 88, borderRadius: 14, background: "#fff", border: `2px solid ${C.line}`, display: "grid", placeItems: "center", font: `600 36px ${FONT}`, color: C.ink3, marginBottom: 18 }}>{n}</div>)}</div><div style={{ position: "absolute", left: 290, right: 30, top: 30, bottom: 30, borderRadius: 18, border: `5px dashed ${C.line}`, display: "grid", placeItems: "center", font: `600 46px ${FONT}`, color: "#C7C2BD", opacity: 0.7 + 0.3 * Math.sin(f / 9) }}>kéo thả vào đây</div></div>; };

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const t3 = s(b, 3), t5 = s(b, 5), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t3 - 2}><Mid at={0} top={90} size={56}>Quán cà phê <Acc>mua phần mềm báo cáo</Acc></Mid><Pop at={0} style={{ left: 190, top: 330 }}><Chu size={420} mood="happy" /></Pop><Pop at={4} style={{ left: 600, top: 500 }}><Cafe size={230} /></Pop><Pop at={s(b, 1)} style={{ left: 380, top: 220 }}><Tag size={48} color="#B45309" bg="#FEF3C7">mấy chục triệu</Tag></Pop>{([["sổ bán hàng", "receipt", w(b, 2, "sổ")], ["chấm công", "clock", w(b, 2, "chấm")], ["kho", "box", w(b, 2, "kho")]] as const).map(([n, ic, a], i) => <Pop key={n} at={a} style={{ left: 980, top: 230 + i * 180, width: 700 }}><Card style={{ height: 155, display: "flex", alignItems: "center", gap: 40, padding: "0 44px", boxSizing: "border-box", font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}><Icon name={ic} size={96} />{n}<span style={{ marginLeft: "auto", font: `700 40px ${FONT}`, color: C.ok }}>đã nối</span></Card></Pop>)}<Note left={190} top={800}>tình huống minh hoạ</Note></Phase>
      <Phase from={t3} to={t5 - 2}><Pop at={t3} style={{ left: 310, top: 120, width: 1300 }}><AppWindow title="phần mềm báo cáo" plain><Trong /></AppWindow></Pop></Phase>
      <Phase from={t5} to={t7 - 2}><Pop at={t5} style={{ left: 120, top: 180, width: 950 }}><AppWindow title="phần mềm báo cáo" plain><Trong /></AppWindow></Pop><Pop at={t5} style={{ left: 1250, top: 360 }}><Chu size={440} mood="blank" /></Pop><Pop at={w(b, 6, "giờ")} style={{ left: 1130, top: 200 }}><Noi c={CAFE} size={64}>Giờ tôi hỏi gì đây?</Noi></Pop></Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Máy không hư</Pop><Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 410, textAlign: "center", font: `800 140px ${DISPLAY}`, letterSpacing: "-.05em" }}>nó thiếu <Acc>câu hỏi</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6), t9 = s(b, 9);
  const G: [D, string, string, number][] = [["rau", "rau tươi", "mua", s(b, 1)], ["ca", "cá ngon", "mua", s(b, 2)], ["thit", "thịt giảm giá", "cũng mua", s(b, 3)]];
  return (
    <>
      <Phase from={0} to={t4 - 2}><Mid at={0} top={90} size={56}>Đi chợ mà <Acc>chưa biết nấu gì</Acc></Mid>
        {G.map(([k, n, m, a], i) => <Pop key={k} at={a} style={{ left: 170 + i * 320, top: 240, width: 300 }}><Card style={{ height: 440, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}><Do k={k} size={190} /><div style={{ font: `800 42px ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{n}</div><Pop at={w(b, i + 1, "mua")} style={{ position: "relative" }}><Tag size={36} color={C.ok} bg="#ECFDF5">{m}</Tag></Pop></Card></Pop>)}
        <Pop at={0} style={{ left: 1220, top: 300 }}><div style={{ position: "relative" }}>{G.map(([k, , , a], i) => { const q = grow(f, a + 16, 14); return <div key={k} style={{ position: "absolute", left: 90 + i * 120, top: 120 - (1 - q) * 130, opacity: q }}><Do k={k} size={160} /></div>; })}<Gio size={540} /></div></Pop>
      </Phase>
      <Phase from={t4} to={t6 - 2}><Mid at={t4} top={70} size={56}>Tủ lạnh đầy nhóc</Mid><Pop at={t4} style={{ left: 250, top: 170 }}><TuLanh day={t4 + 4} /></Pop><Pop at={t4 + 6} style={{ left: 1130, top: 380 }}><Person size={440} look="bun" shirt="#F43F5E" mood={f >= s(b, 5) ? "blank" : "happy"} /></Pop><Pop at={w(b, 5, "tối")} style={{ left: 1080, top: 230 }}><Noi c="#BE123C" size={66}>Tối nay ăn gì?</Noi></Pop></Phase>
      <Phase from={t6} to={t9 - 2}><Mid at={t6} top={90} size={56}>Đi chợ giỏi: <Acc>nghĩ món trước</Acc></Mid>
        <Pop at={s(b, 7)} style={{ left: 200, top: 270, width: 640 }}><Card style={{ height: 460, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}><svg width={360} height={250} viewBox="0 0 360 250"><path d="M130 60 q-14 -20 0 -40 M180 54 q-14 -20 0 -40 M230 60 q-14 -20 0 -40" fill="none" stroke="#A8A29E" strokeWidth={9} strokeLinecap="round" /><path d="M40 96 H320 Q316 226 230 232 H130 Q44 226 40 96Z" fill="#DC2626" /><ellipse cx={180} cy={96} rx={142} ry={30} fill="#FDBA74" /><circle cx={130} cy={94} r={15} fill="#EF4444" /><circle cx={226} cy={98} r={14} fill="#EF4444" /><path d="M160 88 q20 -14 40 2 q-18 14 -40 -2Z" fill="#60A5FA" /><path d="M100 100 l22 6 M196 84 l18 -4 M244 88 l18 4" stroke="#16A34A" strokeWidth={7} strokeLinecap="round" /></svg><div style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>canh chua cá</div></Card></Pop>
        <Pop at={s(b, 8)} style={{ left: 870, top: 440, font: `800 100px ${DISPLAY}`, color: C.ink3 }}>→</Pop><Pop at={s(b, 8)} style={{ left: 1040, top: 250 }}><Giay title="Đi chợ" items={[["cá", s(b, 8) + 10], ["cà chua", s(b, 8) + 18], ["rau thơm", s(b, 8) + 26]]} h={490} /></Pop></Phase>
      <Phase from={t9}><Mid at={t9} top={120} size={60}>Dữ liệu cũng <Acc>một chiều</Acc></Mid>{([["1", "câu hỏi", s(b, 10)], ["2", "số cần có", s(b, 11)], ["3", "công cụ", s(b, 12)]] as [string, string, number][]).map(([k, n, a], i) => <React.Fragment key={k}><Pop at={a} style={{ left: 170 + i * 555, top: 310, width: 470 }}><Card style={{ height: 330, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, outline: i ? undefined : `7px solid ${C.acc}` }}><span style={{ width: 110, height: 110, borderRadius: 55, background: i ? "#D6D3D1" : C.acc, color: "#fff", display: "grid", placeItems: "center", font: `800 62px ${DISPLAY}` }}>{k}</span><span style={{ font: `800 68px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</span></Card></Pop>{i > 0 && <Pop at={a} style={{ left: 170 + i * 555 - 82, top: 415, width: 80, textAlign: "center", font: `800 84px ${DISPLAY}`, color: C.ink3 }}>→</Pop>}</React.Fragment>)}</Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t6 = s(b, 6), t9 = s(b, 9);
  return (
    <>
      <Phase from={0} to={t3 - 2}><Mid at={0} top={130} size={60}>Sao mới là <Acc>câu hỏi?</Acc></Mid><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 330, textAlign: "center" }}><Noi c={C.ink} size={90}>Cho tôi xem doanh thu</Noi></Pop><Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 590, textAlign: "center" }}><Tag size={56} color={DO} bg="#FEF2F2">nghe giống, chưa phải</Tag></Pop></Phase>
      <Phase from={t3} to={t6 - 2}><Mid at={t3} top={90} size={56}><Swap at={t3} base={<>Thử <Acc>bằng một câu</Acc></>} steps={[[s(b, 5), <>Làm y như cũ = <Acc c={DO}>tò mò thôi</Acc></>]]} /></Mid>{([["Số cao", "M20 150 L90 110 L160 120 L300 20", C.ok, t3], ["Số thấp", "M20 30 L90 60 L160 50 L300 150", DO, s(b, 4)]] as [string, string, string, number][]).map(([n, d, c, a], i) => <Pop key={n} at={a} style={{ left: 190 + i * 790, top: 220, width: 750 }}><Card style={{ height: 520, position: "relative", padding: 0 }}><div style={{ position: "absolute", left: 50, top: 36, font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div><svg width={320} height={170} viewBox="0 0 320 170" style={{ position: "absolute", left: 380, top: 40 }}><path d={d} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></svg><div style={{ position: "absolute", left: 50, right: 50, top: 270, borderTop: `3px solid ${C.line}`, paddingTop: 30, font: `600 44px ${FONT}`, color: C.ink3 }}>mình làm gì?<Pop at={s(b, 5) + i * 6} style={{ position: "relative", marginTop: 16, font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em", color: DO }}>y như cũ</Pop></div></Card></Pop>)}</Phase>
      <Phase from={t6} to={t9 - 2}><Mid at={t6} top={90} size={56}>Cái làm anh <Acc>mất ngủ</Acc></Mid><Pop at={t6} style={{ left: 220, top: 300 }}><Chu size={460} mood="worried" /></Pop><Pop at={w(b, 7, "cái")} style={{ left: 800, top: 250, width: 880 }}><Card style={{ height: 230, display: "flex", alignItems: "center", gap: 40, padding: "0 50px", boxSizing: "border-box" }}><svg width={170} height={130} viewBox="0 0 170 130"><path d="M35 100 A50 50 0 0 1 135 100Z" fill="#FBBF24" /><path d="M85 30 V12 M36 50 L22 36 M134 50 L148 36 M18 92 H4 M152 92 H166" stroke="#F59E0B" strokeWidth={9} strokeLinecap="round" /><path d="M6 106 H164" stroke="#78716C" strokeWidth={8} strokeLinecap="round" /></svg><span style={{ font: `800 74px ${DISPLAY}`, letterSpacing: "-.04em" }}>ca sáng sớm</span></Card></Pop>{([["Giữ?", C.ok, w(b, 8, "Giữ")], ["Cắt?", DO, w(b, 8, "hay")]] as [string, string, number][]).map(([n, c, a], i) => <Pop key={n} at={a} style={{ left: 800 + i * 450, top: 520, width: 430 }}><Card style={{ height: 190, display: "grid", placeItems: "center", font: `800 96px ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{n}</Card></Pop>)}</Phase>
      <Phase from={t9}><Pop at={t9} style={{ left: 160, top: 150, width: 1600 }}><Card style={{ height: 260, display: "grid", placeItems: "center", outline: `7px solid ${C.acc}`, font: `800 70px/1.25 ${DISPLAY}`, letterSpacing: "-.04em", textAlign: "center" }}><span><Acc>Khung giờ nào</Acc>, tiền công<br />nhiều hơn tiền bán?</span></Card></Pop>{([["chỗ để nhìn", "từng khung giờ", s(b, 10)], ["thứ để so", "tiền bán, tiền công", s(b, 11)], ["việc chờ quyết", "giữ hay cắt ca", s(b, 12)]] as [string, string, number][]).map(([n, d, a], i) => <Pop key={n} at={a} style={{ left: 160 + i * 543, top: 480, width: 514 }}><Card style={{ height: 230, padding: "40px 40px", boxSizing: "border-box" }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>{n}</div><div style={{ font: `800 48px/1.6 ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{d}</div></Card></Pop>)}</Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t9 = s(b, 9);
  return (
    <>
      <Phase from={0} to={t4 - 2}><Pop at={0} style={{ left: 240, top: 170 }}><Giay title="Cần đúng hai thứ" items={[["tiền bán theo giờ", s(b, 1)], ["tiền công theo giờ", s(b, 2)]]} w={760} h={480} fs={68} /></Pop><Pop at={s(b, 3)} style={{ left: 1150, top: 250, font: `800 180px ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>Hết.</Acc></Pop><Pop at={s(b, 3) + 8} style={{ left: 1160, top: 490, font: `600 48px/1.5 ${FONT}`, color: C.ink3 }}>kho, nhà cung cấp…<br />để sau</Pop></Phase>
      <Phase from={t4}>
        <Mid at={t4} top={80} size={56}><Swap at={t4} base={<>Đặt <Acc>hai cột</Acc> cạnh nhau</>} steps={[[t9, <>Một hình, <Acc>có chuyện để bàn</Acc></>], [s(b, 8), <>Mấy khung kia <Acc c={C.ok}>vẫn ổn</Acc></>], [s(b, 6), <>6–8h: tiền công <Acc c={DO}>nhiều hơn tiền bán</Acc></>]]} /></Mid>
        <Moc tu={s(b, 6) + 20}><div style={{ position: "absolute", left: 190, top: 480, width: 280, height: 340, borderRadius: 34, border: `7px solid ${DO}`, background: "rgba(254,242,242,.7)" }} /></Moc>
        <Khung x={235} base={740} k={0.42} at={s(b, 5)} conLai={s(b, 8)} sang /><CT left={1150} top={175} at={t4} />
        {f >= s(b, 7) && f < s(b, 8) + 4 && <Phase from={s(b, 7)} to={s(b, 8)}><Pop at={s(b, 7)} style={{ left: 640, top: 420, display: "flex", alignItems: "center", gap: 34 }}><Cafe size={170} /><span style={{ font: `700 52px/1.35 ${FONT}`, whiteSpace: "nowrap" }}>chưa trừ<br />cà phê, sữa</span></Pop></Phase>}
        <Note left={195} top={835}>nghìn đồng mỗi ngày · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t6 = s(b, 6), t8 = s(b, 8);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 230, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em" }}>Khoan <Acc>cắt ca</Acc></Pop><div style={{ position: "absolute", left: 0, right: 0, top: 480, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}><Pop at={s(b, 1)} style={{ position: "relative" }}><Tag size={56}>câu trả lời</Tag></Pop><Pop at={w(b, 1, "đẻ")} style={{ position: "relative", font: `800 80px ${DISPLAY}`, color: C.ink3 }}>→</Pop><Pop at={w(b, 1, "câu") > w(b, 1, "đẻ") ? w(b, 1, "câu") : w(b, 1, "đẻ") + 8} style={{ position: "relative" }}><Tag size={56} color="#B45309" bg="#FEF3C7">câu hỏi tiếp</Tag></Pop></div></Phase>
      <Phase from={t2} to={t4 - 2}><Mid at={t2} top={90} size={56}><Swap at={t2} base={<>Khách 6 giờ sáng, <Acc>chiều có quay lại?</Acc></>} steps={[[s(b, 3), <>Cắt ca sáng, <Acc c={DO}>mất luôn ly chiều?</Acc></>]]} /></Mid>
        {([["6 giờ sáng", 230, "#FEF3C7"], ["buổi chiều", 1070, "#E0E7FF"]] as [string, number, string][]).map(([n, x, bg], i) => { const mat = f >= s(b, 3) ? grow(f, i ? w(b, 3, "mất") : s(b, 3) + 10, 12) : 0; return <Pop key={n} at={i ? w(b, 2, "chiều") : t2} style={{ left: x, top: 220, width: 620 }}><div style={{ height: 520, borderRadius: 34, background: bg, position: "relative", filter: `grayscale(${mat})`, opacity: 1 - mat * 0.55 }}><div style={{ position: "absolute", left: 40, top: 26, font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div><div style={{ position: "absolute", left: 60, bottom: 0 }}><Person size={330} look="long" shirt="#0EA5E9" mood="happy" /></div><div style={{ position: "absolute", left: 400, bottom: 50 }}><Cafe size={170} /></div></div></Pop>; })}<Pop at={w(b, 2, "chiều")} style={{ left: 880, top: 420, width: 160, textAlign: "center", font: `800 130px ${DISPLAY}`, color: AMBER }}>?</Pop>
      </Phase>
      <Phase from={t4} to={t6 - 2}><Mid at={t4} top={90} size={56}><Swap at={t4} base={<>Phải <Acc>nhận ra từng khách</Acc></>} steps={[[s(b, 5), <>Chưa ghi số khách, <Acc c={DO}>chưa trả lời được</Acc></>]]} /></Mid><Pop at={t4} style={{ left: 260, top: 230, width: 1400 }}><AppWindow title="sổ bán hàng" plain><div style={{ padding: "20px 40px 26px" }}>{[["giờ", "món", "khách"], ["6:12", "cà phê sữa", "?"], ["6:40", "bạc xỉu", "?"], ["15:05", "cà phê sữa", "?"], ["15:20", "trà đào", "?"]].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 98 : 66, alignItems: "center", borderTop: i > 1 ? `1px solid ${C.line}` : undefined, background: i ? undefined : "#F5F5F4", borderRadius: i ? 0 : 14, font: `${i ? 700 : 600} ${i ? 46 : 34}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: [360, 580, 340][k], paddingLeft: 32, boxSizing: "border-box", ...(k === 2 && i ? { color: DO, font: `800 60px ${DISPLAY}` } : {}) }}>{v}</span>)}</div>)}</div></AppWindow></Pop><Note left={260} top={815}>màn hình minh hoạ</Note></Phase>
      <Phase from={t6} to={t8 - 2}><Mid at={t6} top={110} size={60}>Gom <Acc>vì có câu hỏi</Acc></Mid><Pop at={t6 + 4} style={{ left: 300, top: 260 }}><Giay title="Cần gom thêm" items={[["số điện thoại khách", w(b, 6, "gom")]]} w={760} h={330} fs={64} /></Pop><Pop at={w(b, 7, "không")} style={{ left: 1160, top: 280, width: 480 }}><Card style={{ height: 290, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, opacity: 0.5 }}><Icon name="db" size={130} color={C.ink3} /><span style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em", textDecoration: "line-through" }}>gom cho đủ</span></Card></Pop></Phase>
      <Phase from={t8}><Mid at={t8} top={90} size={56}>Đang hỏi <Acc>khó cỡ nào?</Acc></Mid>{([["Đã xảy ra chuyện gì?", "dễ", C.ok, 180, s(b, 9)], ["Vì sao?", "khó hơn", "#D97706", 320, s(b, 10)], ["Sắp tới ra sao?", "khó nhất", DO, 460, s(b, 11)]] as [string, string, string, number, number][]).map(([n, d, c, h, a], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 190 + i * 520, top: 770 - h * grow(f, a), width: 500, height: h * grow(f, a), background: c, borderRadius: "24px 24px 0 0", opacity: 0.92 }} /><Pop at={a + 6} style={{ left: 190 + i * 520, top: 770 - h + 28, width: 500, textAlign: "center", font: `800 44px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff", whiteSpace: "nowrap" }}>{n}<div style={{ font: `700 52px/1.7 ${FONT}` }}>{d}</div></Pop></React.Fragment>)}</Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t5 = s(b, 5), t7 = s(b, 7), Q = "tiền bán và tiền công theo khung giờ", ve = s(b, 3), go = Math.floor(lerp(f, w(b, 1, "tiền"), s(b, 2) + 6, 0, Q.length));
  const Ch: React.FC<{ children: React.ReactNode; on?: boolean }> = ({ children, on }) => <span style={{ font: `700 32px ${FONT}`, color: C.accInk, background: C.accSoft, borderRadius: 12, padding: "7px 18px", outline: on ? `4px solid ${C.acc}` : undefined, whiteSpace: "nowrap" }}>{children}</span>;
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 330, top: 260 }}><Chu size={460} /></Pop><Pop at={w(b, 0, "lo")} style={{ left: 900, top: 270, font: `800 100px/1.2 ${DISPLAY}`, letterSpacing: "-.04em" }}>Lo chuyện gì?<br /><Acc>bạn nghĩ</Acc></Pop></Phase>
      <Phase from={t1} to={t7 - 2}><Pop at={t1} style={{ left: 260, top: 60, width: 1400 }}><AppWindow title="Hỏi dữ liệu"><div style={{ height: 740, position: "relative" }}>
        <div style={{ position: "absolute", left: 36, right: 36, top: 20, height: 82, borderRadius: 20, border: `3px solid ${C.acc}`, display: "flex", alignItems: "center", padding: "0 28px", font: `600 42px ${FONT}` }}>{Q.slice(0, go)}<span style={{ opacity: f % 30 < 15 && go < Q.length ? 1 : 0, color: C.acc }}>|</span></div>
        {f >= ve - 8 && <><Khung x={100} base={570} k={0.27} at={ve - 8} conLai={ve - 8} step={208} wd={76} fs={34} /></>}
        <Pop at={w(b, 3, "đã")} style={{ left: 40, top: 122, display: "flex", alignItems: "center", gap: 14 }}><span style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Đã hiểu là</span><Ch on={f >= s(b, 4) && f < t5}>Tiền bán</Ch><Ch>Tiền công</Ch><Ch>theo Khung giờ</Ch></Pop><CT left={920} top={132} at={ve} />
        <Pop at={t5} style={{ left: 40, top: 660, display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap" }}><span style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Hỏi tiếp</span>{["Tiền bán 6–8h theo thứ?", "So với tháng trước?"].map((n, i) => <span key={n} style={{ font: `600 32px ${FONT}`, border: `3px solid ${C.line}`, borderRadius: 999, padding: "9px 22px", background: i === 0 && f >= s(b, 6) ? C.accSoft : "#fff" }}>{n}</span>)}</Pop>
      </div></AppWindow></Pop><Note left={260} top={865}>màn hình & số minh hoạ · file có sẵn cột khung giờ</Note></Phase>
      <Phase from={t7}><Mid at={t7} top={110} size={60}>Giữ hay cắt: <Acc>bạn quyết</Acc></Mid><Pop at={t7} style={{ left: 730, top: 250 }}><Chu size={460} mood="happy" /></Pop>{([["Giữ", 330], ["Cắt", 1240]] as [string, number][]).map(([n, x], i) => <Pop key={n} at={t7 + 6 + i * 5} style={{ left: x, top: 380, width: 350 }}><Card style={{ height: 190, display: "grid", placeItems: "center", font: `800 96px ${DISPLAY}`, letterSpacing: "-.04em" }}>{n}</Card></Pop>)}</Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t2 = s(b, 2);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 330, top: 110 }}><div style={{ width: 1260, height: 680, background: "#FFFBEB", border: "3px solid #FDE68A", borderRadius: 18, boxShadow: "0 24px 60px -20px rgba(12,10,9,.3)", transform: "rotate(-1deg)", backgroundImage: "repeating-linear-gradient(transparent 0 108px,#FDE68A 108px 111px)", padding: "120px 90px", boxSizing: "border-box" }}>{f >= t1 && <><Pop at={t1 + 10} style={{ position: "relative", font: `800 84px/111px ${DISPLAY}`, letterSpacing: "-.04em" }}>Tuần này mình phải</Pop><Pop at={w(b, 1, "quyết")} style={{ position: "relative", font: `800 84px/111px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>quyết chuyện gì</Acc>,</Pop><Pop at={w(b, 1, "mà")} style={{ position: "relative", font: `800 84px/111px ${DISPLAY}`, letterSpacing: "-.04em" }}>mà đang <Acc c={DO}>thiếu số?</Acc></Pop></>}</div></Pop></Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đi chợ" },
  "02": { S: B02, tag: "Câu hỏi thật" },
  "03": { S: B03, tag: "Hai cột cạnh nhau" },
  "04": { S: B04, tag: "Hỏi tiếp" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DICHO = LV.total;
export const LongDiCho = LV.Video;
