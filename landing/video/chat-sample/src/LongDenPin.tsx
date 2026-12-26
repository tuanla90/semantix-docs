import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, ROSE, EMERALD, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
  muot,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Noi } from "./LongMoHinh";
import TJ from "../../videos/thien-kien-trong-doc-so/timings.json";
import BJ from "../../videos/thien-kien-trong-doc-so/beats.json";
import { ti } from "./mem";

/* BẢN DÀI "Cây đèn pin" (slug thien-kien-trong-doc-so). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: mẫu A 6 ngày x 20 + 24 ngày x 2 = 168, mẫu B 30 ngày x 9 = 270; cột vẽ đúng tỷ lệ. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "thien-kien-trong-doc-so");
([["mười hai tỷ", "12 tỷ"], ["ba mươi ngày.", "30 ngày."], ["một trăm khách.", "100 khách."]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const cao = (d: number) => d >= 12 && d < 18; // 6 ngày bán chạy
const A = Array.from({ length: 30 }, (_, d) => (cao(d) ? 20 : 2)), B = A.map(() => 9);
const TOI = "#1C1917";

const Ao: React.FC<{ size?: number; c?: string; t?: string }> = ({ size = 100, c = C.acc, t }) => <svg width={size} height={size} viewBox="0 0 100 100"><path d="M33 9 L8 24 Q4 27 6 31 L14 45 Q16 48 20 46 L27 42 V88 Q27 93 32 93 H68 Q73 93 73 88 V42 L80 46 Q84 48 86 45 L94 31 Q96 27 92 24 L67 9 Q50 25 33 9Z" fill={c} /><path d="M62 14 L67 9 L92 24 Q96 27 94 31 L86 45 Q84 48 80 46 L73 42 V88 Q73 93 68 93 H58 Q68 50 62 14Z M20 46 L27 42 V58 L23 46Z" fill="#1C1008" opacity={0.16} /><path d="M33 9 Q50 25 67 9 L62.5 7.6 Q50 18 37.5 7.6Z" fill="#1C1008" opacity={0.32} /><path d="M35 40 V82 M16 28 L20 36" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} /><path d="M30 87 H70" stroke="#fff" strokeWidth={1.8} strokeDasharray="4 3" opacity={0.5} />{t && <text x={50} y={68} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={32} fill="#fff">{t}</text>}</svg>;
const Den: React.FC<{ size?: number }> = ({ size = 220 }) => <svg width={size} height={size * 0.5} viewBox="0 0 220 110"><rect x={4} y={34} width={132} height={42} rx={12} fill="#E0554A" /><path d="M4 60 H136 V64 a12 12 0 0 1 -12 12 H16 a12 12 0 0 1 -12 -12Z" fill="#450A0A" opacity={0.28} /><path d="M16 42 H118" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} /><path d="M130 34 L170 14 H200 V96 H170 L130 76Z" fill="#475569" /><path d="M130 62 L170 74 H200 V96 H170 L130 76Z" fill="#0F172A" opacity={0.35} /><path d="M140 38 L172 22 H192" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} /><rect x={197} y={12} width={16} height={86} rx={7} fill="#FDE68A" /><rect x={64} y={25} width={32} height={13} rx={6} fill="#334155" /><path d="M18 36 V74 M30 36 V74 M42 36 V74" stroke="#7F1D1D" strokeWidth={4.4} opacity={0.6} /></svg>;
/** kho tối: nội dung sáng ở dưới, lớp đen có lỗ sáng tại (x,y) bán kính r; sang=1 là bật hết đèn */
const Toi: React.FC<{ w: number; h: number; x: number; y: number; r: number; sang?: number; den?: boolean; children: React.ReactNode }> = ({ w: W, h, x, y, r, sang = 0, den = true, children }) => { const lx = W / 2, ly = h + 60, a = Math.atan2(y - ly, x - lx), n = a + Math.PI / 2; return <div style={{ position: "relative", width: W, height: h, borderRadius: 30, background: "#fff", border: `1px solid ${C.line}`, boxSizing: "border-box" }}><div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 30 }}>{children}<div style={{ position: "absolute", inset: 0, opacity: 1 - sang, background: `radial-gradient(circle ${r}px at ${x}px ${y}px, rgba(253,230,138,.12) 0, rgba(253,230,138,.16) 88%, ${TOI} 100%)` }} />{den && <svg width={W} height={h} style={{ position: "absolute", inset: 0, opacity: (1 - sang) * 0.22 }}><mask id="lo"><rect width={W} height={h} fill="#fff" /><circle cx={x} cy={y} r={r * 0.97} fill="#000" /></mask><path mask="url(#lo)" d={`M${lx} ${ly} L${x + Math.cos(n) * r} ${y + Math.sin(n) * r} L${x - Math.cos(n) * r} ${y - Math.sin(n) * r}Z`} fill="#FDE68A" /></svg>}</div>{den && <div style={{ position: "absolute", left: lx - 110, top: ly - 60, transform: `rotate(${(a * 180) / Math.PI}deg)`, opacity: 1 - sang }}><Den /></div>}</div>; };
const Cot: React.FC<{ v: number[]; c: string | ((i: number) => string); W: number; k: number; at?: number }> = ({ v, c, W, k, at = -99 }) => { const f = useCurrentFrame(), cw = W / v.length; return <svg width={W} height={20 * k + 4}>{v.map((x, i) => { const g = lerp(f, at + i * 0.6, at + i * 0.6 + 12, 0, 1); return <rect key={i} x={i * cw + 3} y={20 * k - x * k * g} width={cw - 6} height={x * k * g} rx={4} fill={typeof c === "string" ? c : c(i)} />; })}<path d={`M0 ${20 * k + 2} H${W}`} stroke="#A8A29E" strokeWidth={4} /></svg>; };

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={0} style={{ left: 190, top: 300 }}><Person size={440} look="bob" shirt={ROSE} mood="happy" /></Pop><Pop at={w(b, 0, "khách")} style={{ left: 220, top: 170 }}><Noi c={C.acc}>khách mê mẫu A</Noi></Pop>
        <Pop at={s(b, 1)} style={{ left: 780, top: 170, width: 960 }}><AppWindow title="Báo cáo bán hàng" plain><div style={{ padding: 34, height: 520, boxSizing: "border-box" }}><div style={{ display: "flex", gap: 18 }}><Tag size={36}>mẫu A</Tag><Tag size={36}>lọc: ngày bán chạy</Tag></div><div style={{ display: "flex", alignItems: "flex-end", gap: 24, marginTop: 40, height: 330, borderBottom: "5px solid #A8A29E" }}>{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ flex: 1, height: 290 * lerp(f, s(b, 1) + 14 + i * 3, s(b, 1) + 30 + i * 3, 0, 1), background: C.acc, borderRadius: "12px 12px 0 0", display: "grid", placeItems: "start center", paddingTop: 12, boxSizing: "border-box", font: `800 44px ${DISPLAY}`, color: "#fff", overflow: "hidden" }}>20</div>)}</div></div></AppWindow></Pop>
        <Pop at={s(b, 3)} style={{ left: 780, top: 780, display: "flex", alignItems: "center", gap: 20 }}><Tag size={46}>nhập thêm mẫu A</Tag></Pop><Note left={190} top={800} />
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Mid at={t4} top={110} size={54}>Ba tháng sau</Mid>
        {[0, 1].map((k) => <Pop key={k} at={k ? s(b, 5) : t4 + 4} style={{ left: 200 + k * 780, top: 220, width: 740 }}><Card style={{ height: 520, padding: "30px 36px", boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", font: `800 52px ${DISPLAY}` }}>mẫu {k ? "B" : "A"}<Tag size={38} color={C.bad} bg="#FEF2F2">{k ? "hết hàng" : "ôm đầy kho"}</Tag></div>{[0, 1, 2].map((r) => <div key={r} style={{ height: 124, borderBottom: "10px solid #B45309", display: "flex", alignItems: "flex-end", gap: 4, marginTop: r ? 0 : 10 }}>{!k && Array.from({ length: 6 }, (_, i) => <Pop key={i} at={t4 + 10 + (17 - r * 6 - i) * 1.5} style={{ position: "relative" }}><Ao size={106} t="A" /></Pop>)}{!!k && r === 1 && <div style={{ width: "100%", textAlign: "center", font: `600 42px/110px ${FONT}`, color: C.ink3 }}>trống</div>}</div>)}</Card></Pop>)}<Note left={200} top={780} />
      </Phase>
      <Phase from={t6}><Pop at={t6} style={{ left: 330, top: 230 }}><Person size={480} look="bob" shirt={ROSE} mood="worried" /></Pop><Pop at={t6} style={{ left: 930, top: 300, font: `800 78px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Số nằm sẵn trong máy</Pop><Pop at={s(b, 7)} style={{ left: 930, top: 430, font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>Sao <Acc>không thấy?</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), sang = lerp(f, t5, t5 + 24, 0, 1), W = 1400, cw = 1240 / 30, x0 = 60 + cw * 15;
  const x = f < t3 ? 700 + Math.sin(f / 22) * 460 : lerp(f, t3, t3 + 22, 700 + Math.sin(t3 / 22) * 460, x0), y = f < t3 ? 230 + Math.cos(f / 17) * 90 : lerp(f, t3, t3 + 22, 230 + Math.cos(t3 / 17) * 90, 170);
  return (
    <>
      <Mid at={0} top={90} size={52}><Swap at={0} base={<>Dữ liệu là <Acc>cái kho tối</Acc></>} steps={[[s(b, 10), <>thiên kiến <Acc>xác nhận</Acc></>], [s(b, 9), <>B hơn A <Acc>cả trăm cái</Acc></>], [t5, <>Bật hết đèn: <Acc>đủ 30 ngày</Acc></>], [t3, <>“Cho coi mấy ngày <Acc>mẫu A bán chạy</Acc>”</>], [t2, <>Rọi chỗ nào, <Acc>thấy chỗ đó</Acc></>]]} /></Mid>
      <div style={{ position: "absolute", left: 180, top: 190 }}><Toi w={W} h={540} x={x} y={y} r={f < s(b, 1) ? 0.01 : 175} sang={sang} den={f >= s(b, 1)}>
        {([[A, C.acc, "A"], [B, SKY, "B"]] as [number[], string, string][]).map(([v, c, n], i) => <div key={n} style={{ position: "absolute", left: 60, top: 30 + i * 250 }}><Cot v={v} c={i ? c : (d) => (f >= s(b, 7) && f < s(b, 8) ? (cao(d) ? "#C4B5FD" : c) : f >= s(b, 6) && f < s(b, 7) ? (cao(d) ? c : "#C4B5FD") : c)} W={1240} k={10.5} /></div>)}
      </Toi></div>
      {[["A", C.acc, 0], ["B", "#0369A1", 1]].map(([n, c, i]) => <Pop key={n as string} at={t5 + 16} style={{ left: 1606, top: 270 + (i as number) * 250, font: `800 48px ${DISPLAY}`, color: c as string }}>mẫu {n}<Pop at={s(b, 9)} style={{ position: "relative", font: `800 86px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>{i ? 270 : 168}</Pop></Pop>)}
      <Pop at={s(b, 6)} style={{ left: 180 + 60 + cw * 12 - 170, top: 225 }}><Tag size={36}>20 cái</Tag></Pop><Pop at={s(b, 7)} style={{ left: 260, top: 335 }}><Tag size={36} color={C.ink2} bg="#F5F5F4">24 ngày: 2 cái</Tag></Pop><Pop at={s(b, 8)} style={{ left: 260, top: 505 }}><Tag size={36} color="#0369A1" bg="#E0F2FE">ngày nào cũng 9 cái</Tag></Pop>
      <Pop at={s(b, 11)} style={{ left: 0, right: 0, top: 765, textAlign: "center" }}><Tag size={44} color={C.bad} bg="#FEF2F2">tin trước, tìm số sau</Tag></Pop><Phase from={t5 + 16}><Note left={180} top={760}>số cái mỗi ngày · số minh hoạ</Note></Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t6 = s(b, 6), di = s(b, 7);
  const loai = (i: number) => { const v = (i * 37 + 13) % 100; return v < 60 ? "che" : v < 96 ? "khen" : "vua"; };
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Mid at={0} top={95} size={54}><Swap at={0} base={<>Hỏi khách <Acc>đang ngồi ăn</Acc></>} steps={[[s(b, 5), <>Người chê <Acc c={C.bad}>đâu còn ngồi đó</Acc></>], [s(b, 2), <>10 người, <Acc>9 người khen</Acc></>]]} /></Mid>
        <Pop at={s(b, 1)} style={{ left: 200, top: 200 }}><div style={{ width: 1060, height: 540, borderRadius: 26, background: "#FFFBEB", border: "10px solid #B45309", boxSizing: "border-box", position: "relative" }}>{Array.from({ length: 10 }, (_, i) => <div key={i} style={{ position: "absolute", left: 40 + (i % 5) * 196, top: 40 + Math.floor(i / 5) * 246 }}><Person size={150} look={(["short", "bob", "long", "glasses", "curly", "bun", "short", "long", "bob", "glasses"] as const)[i]} shirt={[SKY, ROSE, EMERALD, C.acc, AMBER, SKY, "#94A3B8", ROSE, EMERALD, AMBER][i]} mood={i === 7 ? "blank" : f >= s(b, 2) + i * 3 ? "happy" : "neutral"} /><div style={{ marginTop: -14, marginLeft: -14, width: 178, height: 34, borderRadius: 10, background: "#D97706" }} />{i !== 7 && <Pop at={s(b, 2) + i * 3} style={{ left: 112, top: -18 }}><Icon name="heart" size={50} color={ROSE} /></Pop>}</div>)}</div></Pop>
        {[0, 1, 2].map((i) => <Pop key={i} at={s(b, 5) + i * 8} style={{ left: 1330 + i * 150, top: 480 }}><div style={{ transform: `translateX(${muot(f, s(b, 5) + i * 8, s(b, 5) + 100, 0, 60)}px)`, filter: "grayscale(1)", opacity: 0.55 }}><Person size={190} look={(["curly", "bob", "short"] as const)[i]} shirt={["#A8A29E", "#94A3B8", "#A8A29E"][i]} mood="worried" walk={f / 3} /></div></Pop>)}<Note left={200} top={770} />
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={95} size={54}><Swap at={t6} base={<>Giả sử có <Acc>100 khách</Acc></>} steps={[[s(b, 11), <>thiên kiến <Acc>kẻ sống sót</Acc></>]]} /></Mid>
        <Pop at={t6} style={{ left: 200, top: 200, width: 900 }}><Card style={{ height: 560, padding: "34px 40px", boxSizing: "border-box" }}><div style={{ display: "grid", gridTemplateColumns: "repeat(20,1fr)", rowGap: 34 }}>{Array.from({ length: 100 }, (_, i) => { const k = loai(i), p = lerp(f, di + (i % 20) * 1.2, di + (i % 20) * 1.2 + 16, 0, 1), an = f >= s(b, 10) ? 0.5 : 0.16; return <svg key={i} width={34} height={64} viewBox="0 0 40 72" style={{ opacity: k === "che" ? 1 - p * (1 - an) : 1 }}><circle cx={20} cy={14} r={12} fill={f < di ? "#A8A29E" : k === "che" ? "#A8A29E" : f >= s(b, 8) && k === "khen" ? EMERALD : "#A8A29E"} /><path d="M2 66 Q2 32 20 32 Q38 32 38 66Z" fill={f < di ? "#A8A29E" : k === "che" ? "#A8A29E" : f >= s(b, 8) && k === "khen" ? EMERALD : "#A8A29E"} />{k === "che" && p > 0.5 && <path d="M6 10 L34 62 M34 10 L6 62" stroke={C.bad} strokeWidth={5} strokeLinecap="round" />}</svg>; })}</div></Card></Pop>
        {([["hỏi trong quán", "36/40", "90% khen", EMERALD, s(b, 9)], ["hỏi đủ 100 người", "36/100", "36% khen", C.bad, s(b, 10)]] as [string, string, string, string, number][]).map(([a, v, d, c, at], i) => <Pop key={a} at={at} style={{ left: 1130, top: 200 + i * 290, width: 590 }}><Card style={{ height: 270, padding: "24px 40px", boxSizing: "border-box" }}><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>{a}</div><div style={{ font: `800 106px/1.15 ${DISPLAY}`, letterSpacing: "-.05em", color: c }}>{v}</div><div style={{ font: `700 38px ${FONT}` }}>{d}</div></Card></Pop>)}
        <Phase from={di} to={s(b, 9) - 2}><div style={{ position: "absolute", left: 1150, top: 260, font: `700 46px/90px ${FONT}` }}><Pop at={di} style={{ position: "relative" }}><span style={{ color: C.bad }}>✕</span> 60 người chê, đã đi</Pop><Pop at={s(b, 8)} style={{ position: "relative" }}>còn 40 người ở lại</Pop><Pop at={w(b, 8, "ba")} style={{ position: "relative", color: "#047857" }}>36 người khen</Pop></div></Phase><Note left={200} top={790}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const Neo: React.FC<{ size?: number }> = ({ size = 160 }) => <svg width={size} height={size} viewBox="0 0 100 100"><circle cx={50} cy={14} r={9} fill="none" stroke="#334155" strokeWidth={7} /><path d="M50 23 V90 M30 36 H70 M10 58 Q14 90 50 91 Q86 90 90 58" fill="none" stroke="#334155" strokeWidth={9} strokeLinecap="round" /><path d="M2 66 L10 50 L22 64Z M98 66 L90 50 L78 64Z" fill="#334155" /></svg>;
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t7 = s(b, 7), lat = s(b, 9), bx = Math.sin(f / 26) * 150, song = (k: number) => `M0 ${40 + k * 40} ` + Array.from({ length: 49 }, (_, i) => `L${i * 40} ${(40 + k * 40 + Math.sin(i / 1.7 + f / 14 + k) * 12).toFixed(1)}`).join(" ") + " V700 H0Z";
  const NG: [React.ComponentProps<typeof Person>["look"], string, string, string, number][] = [["short", SKY, "", "8,5", 0], ["bob", ROSE, "11", "11", w(b, 3, "người")], ["glasses", C.acc, "13", "14", w(b, 3, "lên")], ["bun", AMBER, "", "9,5", 0]];
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Mid at={0} top={95} size={54}><Swap at={0} base={<>Họp đặt <Acc>mục tiêu năm</Acc></>} steps={[[s(b, 4), <>12 <Acc c={C.bad}>ở đâu ra?</Acc></>]]} /></Mid>
        {NG.map(([l, c, n, , at], i) => <React.Fragment key={i}><Pop at={i * 5} style={{ left: 250 + i * 370, top: 440 }}><Person size={300} look={l} shirt={c} /></Pop>{n && <Pop at={at} style={{ left: 330 + i * 370, top: 330 }}><Noi size={56} c={c}>{n} tỷ</Noi></Pop>}</React.Fragment>)}
        <Pop at={w(b, 2, "mười")} style={{ left: 260, top: 230 }}><Noi size={84} c="#0369A1">12 tỷ nhé</Noi></Pop><div style={{ position: "absolute", left: 180, top: 735, width: 1560, height: 60, borderRadius: 18, background: "linear-gradient(#D09A5E 0 22%, #B07A43 22% 78%, #8E5F31 78%)" }} /><Note left={180} top={830} />
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Mid at={t5} top={95} size={54}>Con số đầu tiên: <Acc>cái mỏ neo</Acc></Mid>
        <svg width={1920} height={700} style={{ position: "absolute", left: 0, top: 440, overflow: "visible" }}><g transform="translate(-70 0) scale(1.08 1.1)"><path d={song(0)} fill="#7DD3FC" /><path transform="translate(0 70)" d={song(0)} fill="#38BDF8" opacity={0.4} /><path transform="translate(0 190)" d={song(0)} fill="#0EA5E9" opacity={0.3} /></g></svg>
        <div style={{ position: "absolute", left: 960 - 170 + bx, top: 230 + Math.sin(f / 13) * 8 }}><svg width={340} height={280} viewBox="0 0 340 280"><rect x={163} y={14} width={12} height={168} rx={5} fill="#8A5A34" /><path d="M175 14 l34 10 -34 12Z" fill="#DC2626" /><path d="M180 34 Q262 88 288 164 H180Z" fill="#fff" /><path d="M180 128 H277 Q284 146 288 164 H180Z" fill="#64748B" opacity={0.18} /><path d="M158 50 Q96 100 74 164 H158Z" fill={C.acc} /><path d="M158 128 H88 Q79 146 74 164 H158Z" fill="#1C1008" opacity={0.16} /><path d="M16 178 H324 Q318 226 278 260 H70 Q32 230 16 178Z" fill="#B07A43" /><path d="M42 226 H302 Q292 246 278 260 H70 Q54 246 42 226Z" fill="#DC2626" /><path d="M16 178 H324 L321 192 H19Z" fill="#8A5A34" /><path d="M40 204 H290" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /></svg></div>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${960 + bx} 480 Q${960 + bx * 0.4} 600 960 ${lerp(f, t5, t5 + 24, 500, 660)}`} fill="none" stroke="#475569" strokeWidth={6} strokeDasharray="14 8" /><path d="M700 440 H1220" stroke={C.bad} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" opacity={0 + (1 - 0) * ti(f, s(b, 6))} /></svg>
        <div style={{ position: "absolute", left: 885, top: lerp(f, t5, t5 + 24, 490, 650) }}><Neo size={150} /></div><Pop at={t5 + 24} style={{ left: 1060, top: 680, font: `800 90px ${DISPLAY}`, letterSpacing: "-.05em", color: "#0C4A6E" }}>12 tỷ</Pop>
        <Pop at={s(b, 6)} style={{ left: 480, top: 350, font: `800 64px ${DISPLAY}`, color: C.ink3 }}>11</Pop><Pop at={s(b, 6)} style={{ left: 1370, top: 350, font: `800 64px ${DISPLAY}`, color: C.ink3 }}>13</Pop>
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={95} size={54}><Swap at={t7} base={<>Tự tính, <Acc>viết ra giấy</Acc></>} steps={[[s(b, 10), <>Lệch nhau <Acc>càng tốt</Acc></>], [lat, <><Acc>Lật</Acc> cùng một lúc</>]]} /></Mid>
        {NG.map(([l, c, , v], i) => { const p = lerp(f, lat, lat + 16, 0, 1), open = p > 0.5; return <React.Fragment key={i}><Pop at={t7 + i * 4} style={{ left: 250 + i * 370, top: 500 }}><Person size={260} look={l} shirt={c} mood={f >= s(b, 10) ? "happy" : "neutral"} /></Pop><Pop at={s(b, 8) + i * 5} style={{ left: 250 + i * 370, top: 230 }}><div style={{ width: 260, height: 240, transform: `scaleX(${Math.abs(Math.cos(p * Math.PI)).toFixed(3)})`, borderRadius: 18, background: open ? "#fff" : c, border: `5px solid ${c}`, boxSizing: "border-box", display: "grid", placeItems: "center", font: `800 ${open ? 92 : 110}px ${DISPLAY}`, letterSpacing: "-.05em", color: open ? C.ink : "#fff" }}>{open ? v : "?"}</div></Pop></React.Fragment>; })}
        <Pop at={s(b, 11)} style={{ left: 0, right: 0, top: 790, textAlign: "center" }}><Tag size={46}>8,5 với 14: chỗ này cần cãi</Tag></Pop><Note left={250} top={770}>tỷ · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t8 = s(b, 8), t9 = s(b, 9), q = s(b, 2), nx = lerp(f, q, q + 26, 380, 1060), lat = w(b, 4, "đổi"), p = lerp(f, lat, lat + 16, 0, 1), ng = p > 0.5;
  return (
    <>
      <Phase from={0} to={t3 - 2}><Mid at={0} top={95} size={54}><Swap at={0} base={<>Ai cũng dính</>} steps={[[q, <>Bắt cây đèn <Acc>rọi chỗ khác</Acc></>]]} /></Mid><div style={{ position: "absolute", left: 240, top: 200 }}><Toi w={1440} h={500} x={nx} y={230} r={200}><div style={{ position: "absolute", left: 190, top: 60, width: 380, textAlign: "center" }}><Ao size={280} t="A" /></div><div style={{ position: "absolute", left: 870, top: 60, width: 380, textAlign: "center" }}><Ao size={280} c={SKY} t="B" /></div></Toi></div></Phase>
      <Phase from={t3} to={t8 - 2}>
        <Mid at={t3} top={110} size={54}>1. <Acc>Viết ngược</Acc> điều mình tin</Mid>
        <Pop at={s(b, 4)} style={{ left: 460, top: 230 }}><div style={{ width: 1000, height: 250, borderRadius: 30, transform: `scaleY(${Math.abs(Math.cos(p * Math.PI)).toFixed(3)})`, background: ng ? "#FEF2F2" : C.accSoft, border: `6px solid ${ng ? C.bad : C.acc}`, boxSizing: "border-box", display: "grid", placeItems: "center", font: `800 82px ${DISPLAY}`, letterSpacing: "-.04em" }}><span>Khách {ng && <span style={{ color: C.bad }}>không </span>}mê mẫu A</span></div></Pop><Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 510, textAlign: "center", font: `600 46px ${FONT}`, color: C.ink3 }}>rồi đi tìm số cho câu này</Pop>
        {([["Tìm không ra", "tin chắc hơn", C.ok, s(b, 6)], ["Tìm ra", "cứu một kho hàng", C.accInk, s(b, 7)]] as [string, string, string, number][]).map(([a, d, c, at], i) => <Pop key={a} at={at} style={{ left: 330 + i * 640, top: 600, width: 620 }}><Card style={{ height: 200, textAlign: "center", padding: "34px 20px", boxSizing: "border-box" }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>{a}</div><div style={{ font: `800 60px/1.3 ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{d}</div></Card></Pop>)}
      </Phase>
      <Phase from={t8} to={t9 - 2}><Mid at={t8} top={110} size={54}>2. Ai <Acc>không có mặt</Acc> trong bảng?</Mid><Pop at={t8 + 6} style={{ left: 400, top: 240, width: 1120 }}><Card style={{ padding: 0, overflow: "hidden" }}>{["khách đang ở lại", "khách đang ở lại", "", ""].map((r, i) => <div key={i} style={{ height: 118, borderTop: i ? `1px solid ${C.line}` : undefined, display: "flex", alignItems: "center", gap: 30, padding: "0 40px" }}>{r ? <><Person size={86} shirt={i ? EMERALD : SKY} mood="happy" /><span style={{ font: `700 46px ${FONT}` }}>{r}</span></> : <Pop at={w(b, 8, "không") + (i - 2) * 8} style={{ position: "relative", flex: 1 }}><div style={{ height: 84, border: `4px dashed ${C.bad}`, borderRadius: 16, display: "flex", alignItems: "center", paddingLeft: 26, font: `700 44px ${FONT}`, color: C.bad }}>{i === 2 ? "người đã bỏ đi" : "người chưa từng mua"}</div></Pop>}</div>)}</Card></Pop></Phase>
      <Phase from={t9}><Mid at={t9} top={110} size={54}>3. <Acc>Tự ước</Acc> trước</Mid>{([["tự ước", "9,5 tỷ", C.acc, w(b, 9, "tự")], ["số người khác", "12 tỷ", "#78716C", w(b, 9, "nghe")]] as [string, string, string, number][]).map(([a, v, c, at], i) => <Pop key={a} at={at} style={{ left: 330 + i * 680, top: 260, width: 580 }}><Card style={{ height: 360, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, outline: i ? undefined : `6px solid ${C.acc}` }}><div style={{ font: `600 46px ${FONT}`, color: C.ink3 }}>{a}</div><div style={{ font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: c }}>{v}</div></Card></Pop>)}<Pop at={w(b, 9, "rồi")} style={{ left: 922, top: 395 }}><svg width={76} height={70}><path d="M6 35 H66 M44 12 L68 35 L44 58" fill="none" stroke={C.ink3} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop><Note left={330} top={660}>số minh hoạ</Note></Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Mid at={0} top={130} size={56}>Câu hỏi ngược hay bị <Acc>bỏ qua</Acc></Mid>{([["sheet", "lọc lại bảng", w(b, 1, "lọc")], ["clock", "nhờ người kéo số", w(b, 1, "nhờ")]] as ["sheet" | "clock", string, number][]).map(([ic, t, at], i) => <Pop key={t} at={at} style={{ left: 330 + i * 640, top: 280, width: 620 }}><Card style={{ height: 360, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}><Icon name={ic} size={150} color={i ? AMBER : EMERALD} /><div style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></Card></Pop>)}</Phase>
      <Phase from={t2} to={t5 - 2}>
        <Pop at={t2} style={{ left: 260, top: 95, width: 1400 }}><AppWindow title="Chat"><div style={{ height: 690, padding: 36, boxSizing: "border-box" }}><Pop at={w(b, 2, "những")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Những ngày mẫu A bán dưới trung bình, mẫu B bán ra sao?</UserBubble></Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 34 }}><div style={{ display: "flex", gap: 60, font: `700 42px ${FONT}` }}>{[["mẫu A: 2 cái/ngày", C.acc], ["mẫu B: 9 cái/ngày", SKY]].map(([n, c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 16 }}><span style={{ width: 38, height: 38, borderRadius: 8, background: c }} />{n}</span>)}</div>
            <svg width={1320} height={370} style={{ marginTop: 26 }}>{Array.from({ length: 24 }, (_, i) => { const g = lerp(f, s(b, 3) + 8 + i, s(b, 3) + 22 + i, 0, 1); return <g key={i}><rect x={i * 55 + 4} y={330 - 2 * 34 * g} width={22} height={2 * 34 * g} rx={4} fill={C.acc} /><rect x={i * 55 + 27} y={330 - 9 * 34 * g} width={22} height={9 * 34 * g} rx={4} fill={SKY} /></g>; })}<path d="M0 332 H1320" stroke="#A8A29E" strokeWidth={4} /></svg><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>24 ngày mẫu A bán dưới 5,6 cái (trung bình của nó)</div></Pop></div></AppWindow></Pop><Note left={260} top={855}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Mid at={t5} top={95} size={54}><Swap at={t5} base={<>Nó trả lời <Acc>đúng câu bạn hỏi</Acc></>} steps={[[s(b, 7), <>Câu ngược, <Acc>bạn phải tự hỏi</Acc></>]]} /></Mid><div style={{ position: "absolute", left: 240, top: 200 }}><Toi w={1440} h={500} x={lerp(f, s(b, 7), s(b, 7) + 24, 380, 1060)} y={230} r={200}><div style={{ position: "absolute", left: 160, top: 170, width: 440, textAlign: "center", font: `800 76px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc }}>số mình<br />thích</div><div style={{ position: "absolute", left: 840, top: 170, width: 440, textAlign: "center", font: `800 76px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad }}>số mình<br />né</div></Toi></div></Phase>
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
      <Phase from={0} to={t2 - 2}><Mid at={0} top={95} size={54}><Swap at={0} base={<>Số nào cũng gật? <Acc>Khoan mừng</Acc></>} steps={[[t1, <>Rọi đèn <Acc>qua góc kia</Acc></>]]} /></Mid><div style={{ position: "absolute", left: 240, top: 200 }}><Toi w={1440} h={500} x={lerp(f, t1, t1 + 26, 330, 1080)} y={240} r={205}>{[0, 1].map((k) => <React.Fragment key={k}>{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: 160 + k * 750 + (i % 3) * 120, top: 120 + Math.floor(i / 3) * 130 }}><svg width={110} height={110} viewBox="0 0 100 100"><circle cx={50} cy={50} r={42} fill={k ? "#FEE2E2" : "#D1FAE5"} /><path d={k ? "M34 34 L66 66 M66 34 L34 66" : "M30 52 L45 66 L72 36"} fill="none" stroke={k ? C.bad : C.ok} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg></div>)}</React.Fragment>)}</Toi></div></Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Cây đèn pin" },
  "02": { S: B02, tag: "Kẻ sống sót" },
  "03": { S: B03, tag: "Mỏ neo" },
  "04": { S: B04, tag: "Rọi chỗ khác" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DENPIN = LV.total;
export const LongDenPin = LV.Video;
