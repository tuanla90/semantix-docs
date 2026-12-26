import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Title, Swap, Acc, Tag, muot, swing,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap, Note,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bong, Coi, Cot, Dat, Dau, Quan, Roi, Thung } from "./vat";
import { pha, ti, Moc } from "./mem";
import TJ from "../../videos/tin-hieu-vs-nhieu/timings.json";
import BJ from "../../videos/tin-hieu-vs-nhieu/beats.json";
import EST04b from "./est/tin-hieu-vs-nhieu-04b.json";

/* BẢN DÀI "Tín hiệu vs nhiễu" (slug tin-hieu-vs-nhieu), dựng theo voice thật. Mọi chuỗi số là minh hoạ.
   Sản phẩm ở beat 04b (lời mới, chưa thu voice). Claim: vi/notifications/README.md (Anomaly Alert: vùng bình thường,
   mùa vụ, Sensitivity, Learning Period 30–90 ngày), vi/ai-chat/metric-diagnostics.md (Spike vs Period Change). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "tin-hieu-vs-nhieu", [{ est: EST04b as Est, after: "04" }]);

/* ---------- đồ nghề của bài ---------- */
const O: React.FC<{ x: number; y: number; w?: number; o?: number; z?: number; t?: string; g?: string; children?: React.ReactNode }> = ({ x, y, w: W, o = 1, z, t, g, children }) => <div style={{ position: "absolute", left: x, top: y, width: W, opacity: o, zIndex: z, transform: t, transformOrigin: g }}>{children}</div>;
const chu = (size: number, color: string = C.ink, more: React.CSSProperties = {}): React.CSSProperties => ({ font: `800 ${size}px/1.1 ${DISPLAY}`, letterSpacing: "-.035em", color, whiteSpace: "nowrap", ...more });
const Tich: React.FC<{ size?: number; sai?: boolean }> = ({ size = 92, sai }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={46} fill={sai ? C.bad : EMERALD} stroke="#fff" strokeWidth={7} /><path d={sai ? "M33 33 L67 67 M67 33 L33 67" : "M28 52 L44 68 L73 35"} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;
/** cọc biển: chân ở (x, day) */
const Coc: React.FC<{ at: number; x: number; day: number; cao: number; c: string; children: React.ReactNode; w?: number }> = ({ at, x, day, cao, c, children, w: W = 420 }) => <Pop at={at} kieu="roi" style={{ left: x - W / 2, top: day - cao, width: W, height: cao, zIndex: 4 }}><div style={{ position: "absolute", left: W / 2 - 8, top: 40, bottom: 0, width: 16, borderRadius: 8, background: "linear-gradient(90deg,#78716C 55%,#57534E 55%)" }} /><div style={{ position: "relative", background: c, color: "#fff", borderRadius: 22, padding: "14px 0 18px", textAlign: "center", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.14)" }}>{children}</div></Pop>;
type Mat = "neutral" | "blank" | "sick" | "happy" | "worried";
/** người đổi nét mặt mềm: doi = [[khung, nét mặt], …], mặt mới tan đè lên mặt cũ trong 8 khung */
const PersonD: React.FC<React.ComponentProps<typeof Person> & { doi?: [number, Mat][] }> = ({ doi = [], mood = "neutral", size = 300, ...p }) => {
  const f = useCurrentFrame(), L: [number, Mat][] = [[-99, mood], ...doi];
  return <div style={{ position: "relative", width: size, height: size }}>{L.map(([a, m], i) => { const sau = L[i + 1]?.[0]; return f < a || (sau !== undefined && f > sau + 9) ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: i ? ti(f, a, 8) : 1 }}><Person size={size} mood={m} {...p} /></div>; })}</div>;
};
const Nguoi: React.FC<React.ComponentProps<typeof PersonD> & { at: number; x: number; y: number }> = ({ at, x, y, size = 300, ...p }) => <Pop at={at} kieu="moc" style={{ left: x, top: y, width: size }}><PersonD size={size} {...p} /></Pop>;
/** khối số đứng: có bề dày bên phải và dưới */
const Khoi: React.FC<{ w: number; h: number; c?: string; size?: number; children?: React.ReactNode; fg?: string }> = ({ w: W, h, c = C.acc, size = 90, children, fg = "#fff" }) => <div style={{ width: W, height: h, background: c, borderRadius: 18, boxShadow: `inset 0 -${Math.min(18, h * 0.12)}px 0 rgba(28,16,8,.17), inset ${-W * 0.06}px 0 0 rgba(28,16,8,.09), inset 0 7px 0 rgba(255,255,255,.22)`, display: "grid", placeItems: "center", textAlign: "center", ...chu(size, fg) }}>{children}</div>;

/** 10 tuần trước (tệ nhất −9, đỉnh +9), rồi tới tuần rồi −8. Số minh hoạ, bốn tuần cuối theo lời thoại */
const QK = [4, -6, 7, -9, 5, -7, 3, 9, -5, 6];
const pt = (v: number) => (v > 0 ? `+${v}` : `−${-v}`);
/** cột % treo lên/xuống quanh trục 0, k = 0→1 độ dài */
const CotPT: React.FC<{ x: number; y0: number; v: number; S: number; w: number; k: number; c: string; size?: number; nguoc?: boolean }> = ({ x, y0, v, S, w: W, k, c, size = 44, nguoc }) => {
  const h = Math.abs(v) * S;
  return <>
    <div style={{ position: "absolute", left: x, top: v > 0 ? y0 - h : y0, width: W, height: h, background: c, borderRadius: v > 0 ? "12px 12px 0 0" : "0 0 12px 12px", boxShadow: `inset -${W * 0.12}px 0 0 rgba(28,16,8,.1)`, transform: `scaleY(${k})`, transformOrigin: v > 0 ? "50% 100%" : "50% 0" }} />
    <div style={{ position: "absolute", left: x - 60, width: W + 120, top: v > 0 !== !!nguoc ? y0 - size * 1.2 : y0 + size * 0.14, textAlign: "center", opacity: Math.min(1, k * 1.6), transform: `translateY(${nguoc ? 0 : (v > 0 ? -h : h) * k}px)`, ...chu(size, C.ink2) }}>{pt(v)}</div>
  </>;
};
/** đường cong mềm qua các điểm */
const mem = (P: number[][]) => P.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, c] = P[i - 1], m = (a + x) / 2; return `C${m} ${c} ${m} ${y} ${x} ${y}`; }).join(" ");

/* ---------- 00. Con số −8%, trái tim thắt, và nhịp thở của cả chuỗi ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), roi8 = muot(f, w(b, 1, "giảm"), w(b, 1, "tám") + 12, 0, 1);
  const that = 1 - 0.34 * muot(f, s(b, 2), s(b, 2) + 9, 0, 1) * muot(f, s(b, 2) + 22, s(b, 2) + 40, 1, 0.25) + Math.sin(f / 4) * 0.035, cat = Math.sin(f / 5) * 9;
  const x = (i: number) => 140 + i * 150, S = 24, y0 = 500, tho = 1 + 0.07 * Math.sin((f - s(b, 9)) / 13) * muot(f, s(b, 9, 1.5), s(b, 9, 2.4), 0, 1);
  const moc = (i: number) => (i === 9 ? s(b, 6) : i === 8 ? s(b, 7) : i === 7 ? s(b, 8) : s(b, 8, 0.9) + (6 - i) * 4);
  const all = [...QK, -8], ve = muot(f, s(b, 9, 1.2), s(b, 9, 2.8), 0, 1), up = swing(f, s(b, 10, 0.3), 12, 90), tat = ti(f, s(b, 10, 0.6), 14);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Dat y={836} x={110} w={1700} />
        <Pop at={0} kieu="moc" style={{ left: 110, top: 118 }}><div style={{ position: "relative", width: 900, height: 600, background: "#fff", border: "26px solid #44403C", borderRadius: 34, boxSizing: "border-box" }}>
          <div style={{ position: "absolute", left: 40, top: 26, ...chu(54, C.ink2) }}>doanh thu tuần rồi</div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 132, height: 7, background: "#A8A29E", borderRadius: 4 }} />
          <div style={{ position: "absolute", left: 90, top: 139, width: 210, height: 360, background: C.bad, borderRadius: "0 0 18px 18px", boxShadow: "inset -26px 0 0 rgba(28,16,8,.12)", transform: `scaleY(${roi8})`, transformOrigin: "50% 0" }} />
          <Pop at={w(b, 1, "tám")} style={{ left: 350, top: 220, ...chu(220, C.bad) }}>−8%</Pop>
        </div><div style={{ width: 160, height: 90, background: "#57534E", margin: "0 auto" }} /><div style={{ width: 420, height: 28, background: "#44403C", margin: "0 auto", borderRadius: 14 }} /></Pop>
        <Nguoi at={6} x={1050} y={436} size={400} shirt={SKY} look="short" doi={[[w(b, 1, "tám"), "worried"]]} />
        <O x={1140} y={190} t={`scale(${that}, ${2 - that > 1.2 ? 1.12 : 1})`} g="50% 50%"><Pop at={s(b, 1)} style={{ position: "relative" }}><Icon name="heart" size={220} /></Pop></O>
        <Roi at={s(b, 3)} x={1520} y={150}><Coi size={230} sang f={f} /></Roi>
        <Pop at={s(b, 3) + 8} style={{ left: 1440, width: 390, top: 384, textAlign: "center", ...chu(66) }}>họp khẩn?</Pop>
        <Pop at={s(b, 4)} style={{ left: 1530, top: 492 }}><div style={{ transform: `rotate(${cat}deg)` }}><Icon name="scissors" size={210} /></div></Pop>
        <Pop at={w(b, 4, "cắt")} style={{ left: 1430, width: 410, top: 706, textAlign: "center", ...chu(56) }}>cắt quảng cáo?</Pop>
        <Note at={0} top={858}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 10) - 2}>
        <Title at={s(b, 5)} top={112} size={86}><Swap at={s(b, 5)} base={<>Khoan đã</>} steps={[[w(b, 9, "cái"), <>Chỉ là <Acc c={C.ok}>một nhịp thở</Acc></>], [s(b, 6), <>Nhìn lại <Acc>các tuần trước</Acc></>]]} /></Title>
        <O x={260} y={290} z={2} o={muot(f, s(b, 7), s(b, 7) + 14, 1, 0)}><Pop at={s(b, 5)} kieu="moc" style={{ position: "relative" }}><Icon name="hand" size={400} color="#F2B38B" /></Pop></O>
        <O x={0} y={0} t={`scaleY(${tho})`} g={`960px ${y0}px`}><Dat y={y0 - 3} x={110} w={1700} />
          {all.map((v, i) => <CotPT key={i} x={x(i)} y0={y0} v={v} S={S} w={110} c={i === 10 ? "#F87171" : v > 0 ? "#86EFAC" : "#FECACA"} k={i === 10 ? ti(f, s(b, 5), 12) : muot(f, moc(i), moc(i) + 14, 0, 1)} />)}
          <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><path d={mem(all.map((v, i) => [x(i) + 55, y0 - v * S]))} fill="none" stroke={C.acc} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ve} opacity={ve > 0 ? Math.min(1, ve * 12) : 0} /></svg></O>
        <Note at={s(b, 5)} top={858}>số minh hoạ · đơn vị: % so với tuần trước đó</Note>
      </Phase>
      <Phase from={s(b, 10)}>
        <Title at={s(b, 10)} top={112} size={82}>Đừng phản ứng với <Acc>mọi dao động</Acc></Title>
        <Dat y={820} x={110} w={1700} />
        <O x={690} y={650}><div style={{ width: 540, height: 170, borderRadius: 24, background: "#57534E", boxShadow: "inset 0 -20px 0 rgba(28,16,8,.25), inset 0 8px 0 rgba(255,255,255,.18)", display: "grid", placeItems: "center", ...chu(80, "#fff") }}>họp khẩn</div></O>
        <O x={785} y={373}><div style={{ opacity: 1 - tat }}><Coi size={350} sang f={f} /></div><O x={0} y={0} o={tat}><Coi size={350} /></O></O>
        <O x={0} y={0} z={4} t={`translate(720px, ${-420 + 680 * up}px)`}><svg width={480} height={400} viewBox="0 0 480 400"><path d="M20 400 V220 A220 214 0 0 1 460 220 V400Z" fill="#7DD3FC" opacity={0.42} /><path d="M66 370 V224 A174 170 0 0 1 150 84" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.75} /><circle cx={240} cy={14} r={24} fill="#0369A1" /><rect x={0} y={376} width={480} height={24} rx={12} fill="#0369A1" /></svg></O>
        <Nguoi at={s(b, 10) + 4} x={180} y={430} size={400} shirt={SKY} look="short" mood="worried" doi={[[s(b, 10, 0.9), "happy"]]} />
        <Pop at={s(b, 10) + 8} kieu="moc" style={{ left: 1390, top: 520 }}><Icon name="cup" size={320} color="#92400E" /></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Phao trên mặt nước; trăm chuyện vặt; cái đài dò sóng ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const nuoc = (x: number, k = 1) => 620 + k * (48 * Math.sin(x / 210 + f / 17) + 26 * Math.sin(x / 97 - f / 23));
  const song = (k: number, dy: number) => `M-80 ${nuoc(-80, k) + dy} ` + Array.from({ length: 53 }, (_, i) => `L${i * 40 - 80} ${nuoc(i * 40 - 80, k) + dy}`).join(" ") + " V870 H-80Z";
  const m = [w(b, 3, "trời"), w(b, 3, "lớn"), w(b, 3, "đối")], cao = 330 - 90 * muot(f, m[0] + 6, m[0] + 26, 0, 1) + 190 * muot(f, m[1] + 8, m[1] + 30, 0, 1) - 120 * muot(f, m[2] + 8, m[2] + 28, 0, 1) + 9 * Math.sin(f / 9);
  const do_ = muot(f, s(b, 5) - 4, s(b, 5) + 30, 0, 1), N = 60;
  const y = (i: number) => { const n = Math.sin(i * 1.7 + f / 6) * 58 + Math.sin(i * 0.9 - f / 9) * 42 + Math.sin(i * 2.9 + f / 4) * 26, bac = i < 30 ? 90 : i > 36 ? -100 : 90 - (190 * (i - 30)) / 6; return n * (1 - 0.88 * do_) + bac * do_; };
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title at={0} top={112} size={84}><Swap at={0} base={<>Không con số nào <Acc>đứng yên</Acc></>} steps={[[w(b, 1, "kể"), <>Cả khi bạn <Acc>chẳng đổi gì</Acc></>]]} /></Title>
        <svg width={1920} height={870} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={song(0.8, -34)} fill="#BAE6FD" /></svg>
        {([["doanh thu", 400, C.bad, w(b, 1, "doanh")], ["số đơn", 960, AMBER, w(b, 1, "số")], ["tỷ lệ chốt", 1520, EMERALD, w(b, 1, "tỷ")]] as const).map(([t, x, c, at], i) => <O key={t} x={0} y={0} z={2} t={`translate(${x}px, ${nuoc(x)}px) rotate(${6 * Math.sin(f / 17 + i * 2)}deg)`}><Pop at={at} kieu="roi" style={{ left: -210, top: -330, width: 420 }}><svg width={420} height={420} viewBox="0 0 420 420" style={{ overflow: "visible", display: "block" }}><rect x={202} y={90} width={16} height={180} fill="#57534E" /><path d="M150 230 H270 L320 400 H100Z" fill={c} /><path d="M232 230 H270 L320 400 H258Z" fill="#1C1008" opacity={0.16} /><path d="M136 278 H284 L298 326 H122Z" fill="#fff" opacity={0.85} /></svg><div style={{ position: "absolute", left: 20, width: 380, top: 0, height: 110, borderRadius: 20, background: "#fff", border: `9px solid ${c}`, boxSizing: "border-box", display: "grid", placeItems: "center", ...chu(66) }}>{t}</div></Pop></O>)}
        <svg width={1920} height={870} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, overflow: "visible" }}><path d={song(1, 0)} fill="#0EA5E9" opacity={0.72} /><path d="M110 620 H1810" stroke="#fff" strokeWidth={9} strokeDasharray="34 24" opacity={ti(f, w(b, 1, "mức"), 12)} /></svg>
        <Pop at={w(b, 1, "mức")} style={{ left: 0, width: 1920, top: 746, textAlign: "center", zIndex: 4, ...chu(78, "#fff") }}>mức trung bình</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Title at={s(b, 2)} top={112} size={82}>Tổng của <Acc>trăm chuyện vặt</Acc></Title>
        <Dat y={800} x={110} w={1700} />
        <svg width={520} height={520} style={{ position: "absolute", left: 110, top: 262 }}>{Array.from({ length: 100 }, (_, i) => { const k = swing(f, s(b, 2) + 6 + ((i * 37) % 100) * 0.5, 11, 160), len = (i * 7 + Math.floor(i / 10) * 3) % 10 < 5; return <path key={i} d={len ? "M0 -17 L18 14 H-18Z" : "M0 17 L18 -14 H-18Z"} fill={len ? EMERALD : "#F87171"} transform={`translate(${28 + (i % 10) * 51} ${28 + Math.floor(i / 10) * 51}) scale(${k})`} />; })}</svg>
        <O x={0} y={0} t={`translate(700px, ${800 - cao}px)`}><Pop at={s(b, 2) + 8} kieu="moc" style={{ position: "relative" }}><div style={{ width: 230, height: cao, background: C.acc, borderRadius: "16px 16px 0 0", boxShadow: "inset -28px 0 0 rgba(28,16,8,.13), inset 0 10px 0 rgba(255,255,255,.25)" }} /></Pop></O>
        <Pop at={w(b, 2, "tuần")} style={{ left: 640, width: 350, top: 716, textAlign: "center", ...chu(56, "#fff") }}>tuần này</Pop>
        <Pop at={s(b, 2) + 44} kieu="roi" style={{ left: 1000, top: 290 }}><Icon name="cloud" size={250} color="#94A3B8" /></Pop>
        <svg width={260} height={330} style={{ position: "absolute", left: 1000, top: 470, opacity: ti(f, m[0] + 4) }}>{Array.from({ length: 12 }, (_, i) => { const t = ((f * 0.035 + i * 0.31) % 1 + 1) % 1; return <path key={i} d="M0 0 L-8 34" transform={`translate(${46 + ((i * 53) % 180)} ${t * 270})`} stroke={SKY} strokeWidth={10} strokeLinecap="round" opacity={Math.sin(t * Math.PI)} />; })}</svg>
        <Nguoi at={s(b, 2) + 24} x={1260} y={510} size={290} shirt={EMERALD} look="bob" mood="happy" /><Roi at={m[1] - 4} x={1322} y={384} z={4}><Thung size={160} /></Roi>
        <Pop at={s(b, 2) + 34} kieu="moc" style={{ left: 1545, top: 560 }}><Quan c={C.bad} size={265} /></Pop><Dau at={w(b, 3, "sale")} x={1590} y={420} size={74}>sale</Dau>
      </Phase>
      <Phase from={s(b, 4)}>
        <Title at={s(b, 4)} top={112} size={82}><Swap at={s(b, 4)} base={<>Nhấp nhô, không mang tin</>} steps={[[s(b, 5), <>Đổi thật, có nguyên nhân: <Acc c={C.ok}>tín hiệu</Acc></>], [w(b, 4, "nhiễu"), <>Không mang tin: <Acc c={C.bad}>nhiễu</Acc></>]]} /></Title>
        <Pop at={s(b, 4)} kieu="moc" style={{ left: 170, top: 250 }}><svg width={1580} height={590} viewBox="0 0 1580 590" style={{ display: "block", overflow: "visible" }}>
          <path d="M1290 50 L1450 -30" stroke="#78716C" strokeWidth={12} strokeLinecap="round" /><rect x={120} y={556} width={150} height={34} rx={10} fill="#44403C" /><rect x={1310} y={556} width={150} height={34} rx={10} fill="#44403C" />
          <rect x={0} y={40} width={1580} height={524} rx={64} fill="#B45309" /><path d="M1500 40 H1516 a64 64 0 0 1 64 64 V500 a64 64 0 0 1 -64 64 H1500Z" fill="#1C1008" opacity={0.18} /><rect x={50} y={58} width={1420} height={14} rx={7} fill="#fff" opacity={0.35} />
          <circle cx={250} cy={310} r={186} fill="#78350F" /><circle cx={250} cy={310} r={150 + 6 * Math.sin(f / 3) * (1 - do_ * 0.6)} fill="#451A03" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${250 - Math.sqrt(140 * 140 - (i * 50 - 100) ** 2)} ${210 + i * 50} H${250 + Math.sqrt(140 * 140 - (i * 50 - 100) ** 2)}`} stroke="#92400E" strokeWidth={12} strokeLinecap="round" />)}
          <rect x={490} y={110} width={800} height={400} rx={30} fill="#FFFBEB" /><path d="M520 310 H1260" stroke="#D6D3D1" strokeWidth={5} strokeDasharray="16 14" />
          <path d={Array.from({ length: N }, (_, i) => `${i ? "L" : "M"}${520 + (i * 740) / (N - 1)} ${310 + y(i)}`).join(" ")} fill="none" stroke={pha(f, s(b, 5), C.bad, "#059669", 24)} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
          <g transform={`rotate(${-70 + 150 * do_} 1410 310)`}><circle cx={1410} cy={310} r={84} fill="#FDE68A" /><circle cx={1410} cy={310} r={84} fill="none" stroke="#1C1008" strokeOpacity={0.15} strokeWidth={16} /><rect x={1402} y={236} width={16} height={56} rx={8} fill="#78350F" /></g></svg></Pop>
        <Pop at={w(b, 5, "nguyên")} style={{ left: 1080, top: 660, zIndex: 4, ...chu(46, "#059669") }}>▲ nguyên nhân</Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Con số lẻ loi, rồi dải bình thường của các tuần đã qua ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), dai = muot(f, w(b, 3, "đặt"), w(b, 3, "đặt") + 30, 0, 1);
  const S = 21, y0 = 415, P = 112, x = (i: number) => 130 + i * P, g = s(b, 4, 0.2), te = w(b, 5, "giảm"), dinh = w(b, 5, "tăng"), lay = w(b, 5, "lấy");
  const lt = muot(f, te, te + 24, 0, 1), ld = muot(f, dinh, dinh + 24, 0, 1), k18 = muot(f, w(b, 8, "giảm"), w(b, 8, "vượt") + 14, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Title at={0} top={112} size={84}><Swap at={0} base={<>Mẹo <Acc>dễ nhất</Acc></>} steps={[[s(b, 3), <>Đặt cạnh <Acc c={C.ok}>dải bình thường</Acc></>], [s(b, 2), <>Đứng một mình: <Acc c={C.bad}>vô nghĩa</Acc></>], [s(b, 1), <>Đừng kết luận từ <Acc>một con số</Acc></>]]} /></Title>
        <O x={0} y={0} o={1 - dai}><svg width={1920} height={860} style={{ position: "absolute" }}><path d="M900 210 H1020 L1330 790 H590Z" fill="#FDE68A" opacity={0.5 * ti(f, 8, 14)} /><ellipse cx={960} cy={790} rx={370} ry={34} fill="#FCD34D" opacity={0.6 * ti(f, 8, 14)} /></svg></O>
        <O x={110} y={330} o={Math.min(1, dai * 3)}><div style={{ width: 1700, height: 460, borderRadius: 26, background: "#D1FAE5", borderTop: `10px dashed ${EMERALD}`, borderBottom: `10px dashed ${EMERALD}`, boxSizing: "border-box", transform: `scaleX(${dai})`, transformOrigin: "0 50%" }} /></O>
        <Pop at={w(b, 3, "dải")} style={{ left: 150, top: 350, ...chu(66, "#047857") }}>dải bình thường</Pop>
        <O x={0} y={0} t={`translateY(${-30 * dai}px)`}><Pop at={4} kieu="roi" style={{ left: 690, top: 480 }}><Khoi w={540} h={300} c={C.bad} size={210}>−8%</Khoi></Pop></O>
        <O x={0} y={0} o={muot(f, s(b, 3) - 6, s(b, 3) + 6, 1, 0)}><Nguoi at={s(b, 1) + 6} x={180} y={440} size={360} shirt={SKY} look="bob" doi={[[s(b, 2), "worried"]]} /><Bong at={s(b, 2, 0.3)} x={250} y={300} size={64}>Tệ lắm!</Bong>
          <Nguoi at={s(b, 1) + 12} x={1390} y={440} size={360} shirt={AMBER} look="curly" doi={[[s(b, 2, 0.8), "happy"]]} /><Bong at={s(b, 2, 1)} x={1440} y={300} size={64}>Ổn mà!</Bong></O>
      </Phase>
      <Phase from={s(b, 4)}>
        <Title at={s(b, 4)} top={106} size={78}><Swap at={s(b, 4)} base={<>Khỏi cần <Acc>thống kê</Acc></>} steps={[[s(b, 8), <>Giảm 18: <Acc c={C.bad}>ngẩng đầu lên</Acc></>], [s(b, 7), <>Giảm 8 thì <Acc c={C.ok}>kệ nó</Acc></>], [s(b, 6), <>Còn trong dải: <Acc c={C.ok}>gần như là nhiễu</Acc></>], [s(b, 5), <>Nhìn lại <Acc>8 tới 12 tuần</Acc></>]]} /></Title>
        <O x={110} y={y0 - 9 * S} o={0.85 * ti(f, lay, 16)}><div style={{ width: 1370, height: 18 * S, background: "#D1FAE5" }} /></O>
        <svg width={1920} height={860} style={{ position: "absolute" }}><path d={`M110 ${y0 + 9 * S} H${110 + 1370 * lt}`} stroke={EMERALD} strokeWidth={9} strokeDasharray="24 16" opacity={Math.min(1, lt * 6)} /><path d={`M110 ${y0 - 9 * S} H${110 + 1370 * ld}`} stroke={EMERALD} strokeWidth={9} strokeDasharray="24 16" opacity={Math.min(1, ld * 6)} /></svg>
        <Dat y={y0 - 3} x={110} w={1370} />
        {QK.map((v, i) => <CotPT key={i} x={x(i)} y0={y0} nguoc v={v} S={S} w={84} size={40} k={muot(f, g + i * 4, g + i * 4 + 14, 0, 1)} c={i === 3 ? pha(f, te, "#FECACA", "#F87171") : i === 7 ? pha(f, dinh, "#86EFAC", "#22C55E") : v > 0 ? "#86EFAC" : "#FECACA"} />)}
        <CotPT x={x(10)} y0={y0} nguoc v={-8} S={S} w={84} size={40} k={muot(f, s(b, 6, 0.4), s(b, 6, 1), 0, 1)} c={AMBER} />
        <CotPT x={x(11)} y0={y0} nguoc v={-18} S={S} w={84} size={46} k={k18} c={C.bad} />
        <Pop at={te} style={{ left: 1500, top: y0 + 9 * S - 58, ...chu(50, "#047857") }}>tệ nhất −9%</Pop><Pop at={dinh} style={{ left: 1500, top: y0 - 9 * S - 30, ...chu(50, "#047857") }}>đỉnh +9%</Pop>
        <Dat y={836} x={1480} w={340} /><O x={0} y={0} t={`translateY(${-30 * muot(f, w(b, 8, "ngẩng"), w(b, 8, "ngẩng") + 14, 0, 1)}px)`}><O x={0} y={0} t="translateY(0px)"><Nguoi at={s(b, 6)} x={1530} y={646} size={220} shirt={SKY} look="short" doi={[[s(b, 7), "happy"], [w(b, 8, "vượt"), "worried"]]} /></O></O>
        <Note at={s(b, 4)} top={858}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Bậc thang đi xuống, cây héo, tấm bạt nhún, con ếch ---------- */
const XuS: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block" }}><circle cx={100} cy={100} r={96} fill="#F59E0B" /><circle cx={100} cy={100} r={76} fill="#FCD34D" /><path d="M42 92 A60 60 0 0 1 92 42" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} /><text x={100} y={122} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, fill: "#92400E" }}>sấp</text></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), day = 836, W = 260;
  const buoc = (i: number) => s(b, 3, 0.3) + (i - 1) * 25, LV2 = [0, 2, 5, 8, 12];
  const lun = (i: number) => (i === 1 ? 4 * muot(f, s(b, 2), s(b, 2) + 14, 0, 1) - 2 * muot(f, buoc(1), buoc(1) + 14, 0, 1) : LV2[i] * muot(f, buoc(i), buoc(i) + 16, 0, 1) );
  const di = [1, 2, 3, 4].reduce((a, i) => a + muot(f, i === 1 ? s(b, 1) + 10 : buoc(i) + 4, i === 1 ? s(b, 1) + 28 : buoc(i) + 22, 0, 1), 0), i0 = Math.min(3, Math.floor(di)), fr = di - i0;
  const yy = 190 + 32 * (lun(i0) * (1 - fr) + lun(i0 + 1) * fr);
  const heo = muot(f, w(b, 6, "mất"), w(b, 6, "hút") + 20, 0, 1), can = muot(f, w(b, 6, "chết"), w(b, 6, "dần") + 24, 0, 1);
  const t8 = s(b, 8, 0.2), xuong = f < t8 + 16 ? muot(f, t8, t8 + 16, 0, 1) : Math.exp(-(f - t8 - 16) / 26) * Math.cos((f - t8 - 16) / 7), nong = muot(f, s(b, 9), s(b, 10, 1.4), 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Title at={0} top={112} size={80}><Swap at={0} base={<>Cách hai để <Acc>bắt tín hiệu</Acc></>} steps={[[s(b, 4), <>Như tung đồng xu <Acc c={C.bad}>bốn lần đều sấp</Acc></>], [s(b, 3), <>Bốn tuần liền giảm: <Acc c={C.bad}>khó mà ngẫu nhiên</Acc></>], [s(b, 2), <>Một tuần giảm: <Acc c={C.ok}>nhiễu</Acc></>], [s(b, 1), <>Để ý <Acc>một chuỗi cùng chiều</Acc></>]]} /></Title>
        <O x={0} y={210}>{[0, 1, 2, 3, 4].map((i) => <O key={i} x={0} y={0} t={`translate(${110 + i * W}px, ${190 + 32 * lun(i) - 40}px)`}><div style={{ width: W + 1, height: Math.max(20, day - 210 - 190 + 40 - 32 * lun(i)), background: i ? pha(f, i === 1 ? s(b, 2) : buoc(i), "#A78BFA", "#7C3AED") : "#A78BFA", boxShadow: "inset 0 14px 0 rgba(255,255,255,.28), inset -16px 0 0 rgba(28,16,8,.1)", display: "grid", placeItems: "center", ...chu(46, "#fff") }}>{i ? <span style={{ opacity: ti(f, i === 1 ? s(b, 2) + 8 : buoc(i) + 8) }}>tuần {i}</span> : null}</div></O>)}</O>
        <O x={0} y={0} z={3} t={`translate(${110 + di * W + 20}px, ${yy + 210 - 40 - 220 - Math.sin(fr * Math.PI) * 26}px)`}><PersonD size={220} shirt={SKY} look="short" doi={[[buoc(3), "worried"]]} /></O>
        <Dat y={day} x={110} w={1700} />
        {[0, 1, 2, 3].map((i) => { const a = s(b, 4) + 6 + i * 9; return <Roi key={i} at={a} x={1450 + (i % 2) * 190} y={300 + Math.floor(i / 2) * 200} cao={420}><div style={{ transform: `scaleY(${f < a + 13 ? Math.abs(Math.cos((f - a) / 2.6)) * 0.85 + 0.15 : 1})` }}><XuS size={176} /></div></Roi>; })}
        <Note at={s(b, 2)} top={858}>số minh hoạ · bậc thấp dần đúng theo mức giảm cộng dồn</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Title at={s(b, 5)} top={112} size={84}>Thay đổi <Acc c={C.bad}>có hệ thống</Acc></Title>
        <Dat y={800} x={110} w={1700} />
        <Pop at={s(b, 5) + 4} kieu="moc" style={{ left: 200, top: 220 }}><svg width={620} height={580} viewBox="0 0 620 580" style={{ overflow: "visible", display: "block" }}>
          <g fill="none" strokeLinecap="round"><path d={`M310 420 C310 ${300 + 20 * heo} ${310 + 10 * heo} ${200 + 30 * heo} ${310 + 150 * heo} ${150 + 90 * heo}`} stroke={pha(f, w(b, 6, "mất"), "#16A34A", "#A16207", 50)} strokeWidth={22} /></g>
          {[-1, 1].map((g) => <path key={g} d="M0 0 C30 -60 110 -70 150 -30 C110 10 40 20 0 0Z" fill={pha(f, w(b, 6, "mất"), "#22C55E", "#CA8A04", 50)} transform={`translate(310 ${340 - (g > 0 ? 40 : 0)}) scale(${g} 1) rotate(${70 * heo})`} />)}
          <g transform={`translate(${310 + 150 * heo} ${150 + 90 * heo}) rotate(${115 * heo})`}>{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={0} cy={-76} rx={36} ry={62} transform={`rotate(${i * 45}) scale(${1 - 0.3 * heo})`} fill={pha(f, w(b, 6, "mất"), "#F43F5E", "#B08968", 50)} />)}<circle r={46} fill="#FBBF24" /></g>
          <path d="M190 420 H430 L402 580 H218Z" fill="#C2410C" /><path d="M376 420 H430 L402 580 H362Z" fill="#1C1008" opacity={0.17} /><rect x={170} y={404} width={280} height={46} rx={12} fill="#EA580C" /></svg></Pop>
        <Pop at={w(b, 6, "sản")} style={{ left: 110, width: 800, top: 806, textAlign: "center", ...chu(48, C.ink2) }}><span>sản phẩm mất sức hút</span></Pop>
        <Pop at={s(b, 5) + 10} kieu="moc" style={{ left: 1060, top: 220 }}><svg width={700} height={580} viewBox="0 0 700 580" style={{ overflow: "visible", display: "block" }}>
          <rect x={312 + 38 * can} y={230} width={Math.max(0, 76 * (1 - can))} height={300} fill="#38BDF8" /><rect x={322 + 28 * can} y={230} width={Math.max(0, 16 * (1 - can))} height={300} fill="#fff" opacity={0.5} />
          {[0, 1].map((i) => { const t = (f * 0.03 + i * 0.5) % 1; return <path key={i} d="M0 -20 Q20 8 0 18 Q-20 8 0 -20Z" transform={`translate(350 ${246 + t * t * 270})`} fill="#38BDF8" opacity={can * Math.sin(Math.min(1, t * 1.05) * Math.PI) ** 0.5 || 0} />; })}
          <path d="M700 60 H440 a90 90 0 0 0 -140 74 V230 H400 V170 a20 20 0 0 1 20 -20 H700Z" fill="#94A3B8" /><path d="M700 60 H470 V80 H700Z" fill="#fff" opacity={0.45} /><rect x={286} y={206} width={128} height={34} rx={10} fill="#64748B" /><rect x={470} y={10} width={30} height={60} fill="#64748B" /><rect x={410} y={-22} width={150} height={40} rx={20} fill={C.bad} />
          <path d="M150 420 H550 L520 580 H180Z" fill="#64748B" /><path d={`M${160 + 30 * can} ${436 + 90 * can} H${540 - 30 * can} L520 570 H180Z`} fill="#0EA5E9" /><path d="M460 420 H550 L520 580 H446Z" fill="#1C1008" opacity={0.13} /></svg></Pop>
        <Pop at={w(b, 6, "một")} style={{ left: 1010, width: 800, top: 806, textAlign: "center", ...chu(48, C.ink2) }}><span>một kênh chết dần</span></Pop>
      </Phase>
      <Phase from={s(b, 7)} to={s(b, 9) - 2}>
        <Title at={s(b, 7)} top={112} size={84}><Swap at={s(b, 7)} base={<>Người ta hay <Acc c={C.bad}>làm ngược</Acc></>} steps={[[w(b, 8, "tự"), <>Cú sốc lẻ <Acc c={C.ok}>tự bật lại</Acc></>], [s(b, 8), <>Hoảng vì <Acc c={C.bad}>cú sốc lẻ</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        <Pop at={s(b, 7)} kieu="moc" style={{ left: 640, top: 480 }}><svg width={900} height={356} viewBox="0 0 900 356" style={{ overflow: "visible", display: "block" }}><path d="M60 60 L20 356 M840 60 L880 356" stroke="#64748B" strokeWidth={26} strokeLinecap="round" /><path d={`M50 50 Q450 ${50 + 380 * Math.max(-0.12, xuong)} 850 50`} fill="none" stroke="#1D4ED8" strokeWidth={26} strokeLinecap="round" /></svg></Pop>
        <O x={0} y={0} t={`translate(990px, ${312 + 190 * Math.max(-0.5, xuong)}px)`}><Pop at={s(b, 7) + 5} kieu="roi" style={{ position: "relative" }}><Khoi w={200} h={200} c={pha(f, t8, C.acc, C.bad, 12)} size={92}>số</Khoi></Pop></O>
        <Nguoi at={s(b, 7) + 4} x={150} y={440} size={396} shirt={AMBER} look="long" doi={[[t8 + 6, "worried"], [w(b, 8, "tự") + 14, "neutral"]]} />
        <Bong at={t8 + 10} x={280} y={270} size={64} c={C.bad}>Cháy nhà rồi!</Bong>
        <Pop at={w(b, 8, "sau")} style={{ left: 1530, top: 420, ...chu(62, C.ok) }}>một tuần<br />là hồi</Pop>
      </Phase>
      <Phase from={s(b, 9)}>
        <Title at={s(b, 9)} top={112} size={84}><Swap at={s(b, 9)} base={<>Quen dần với <Acc c={C.bad}>đà giảm chậm</Acc></>} steps={[[s(b, 10), <>Con ếch trong nồi <Acc c={C.bad}>nóng dần</Acc></>], [w(b, 9, "quá"), <>Tới khi <Acc c={C.bad}>quá muộn</Acc></>]]} /></Title>
        <Dat y={800} x={110} w={680} />
        {[100, 96, 91, 86, 80, 74].map((v, i) => <Cot key={i} at={s(b, 9) + 6 + i * 15} x={130 + i * 110} day={800} w={88} h={v * 4.6} c={["#C4B5FD", "#B5A1FB", "#A78BFA", "#E58FA3", "#F87171", "#DC2626"][i]} />)}
        <Pop at={s(b, 9)} kieu="moc" style={{ left: 880, top: 230 }}><svg width={920} height={610} viewBox="0 0 920 610" style={{ overflow: "visible", display: "block" }}>
          {[0, 1, 2, 3, 4].map((i) => { const h = (50 + 50 * nong) * (1 + 0.16 * Math.sin(f / 3 + i * 2)); return <g key={i} transform={`translate(${190 + i * 100} 606)`}><path d={`M-40 0 Q-46 ${-h * 0.5} 0 ${-h} Q46 ${-h * 0.5} 40 0Z`} fill="#F97316" /><path d={`M-20 0 Q-24 ${-h * 0.3} 0 ${-h * 0.6} Q24 ${-h * 0.3} 20 0Z`} fill="#FDE047" /></g>; })}
          <g transform={`translate(390 ${206 + Math.sin(f / 14) * 7})`}><ellipse cx={0} cy={60} rx={170} ry={110} fill="#22C55E" /><circle cx={-82} cy={-44} r={52} fill="#22C55E" /><circle cx={82} cy={-44} r={52} fill="#22C55E" /><circle cx={-82} cy={-48} r={34} fill="#fff" /><circle cx={82} cy={-48} r={34} fill="#fff" /><g transform={`translate(0 ${10 * nong})`}><circle cx={-78} cy={-48} r={16} fill="#1C1917" /><circle cx={86} cy={-48} r={16} fill="#1C1917" /></g><path d={`M-80 44 Q0 ${100 - 90 * nong} 80 44`} fill="none" stroke="#14532D" strokeWidth={12} strokeLinecap="round" /><ellipse cx={0} cy={60} rx={170} ry={110} fill="#EF4444" opacity={0.35 * nong} /><path d="M150 -70 q22 34 0 46 q-22 -12 0 -46" fill="#38BDF8" opacity={muot(nong, 0.5, 0.7, 0, 1)} /></g>
          <path d={`M90 300 ${Array.from({ length: 31 }, (_, i) => `L${90 + i * 20} ${290 + Math.sin(i * 0.8 + f / 7) * (4 + 8 * nong)}`).join(" ")} V470 H90Z`} fill={pha(f, s(b, 9), "#38BDF8", "#F87171", Math.round(s(b, 10, 1.4) - s(b, 9)))} opacity={0.82} />
          <path d="M80 330 H700 V470 a40 40 0 0 1 -40 40 H120 a40 40 0 0 1 -40 -40Z" fill="#64748B" /><path d="M600 330 H700 V470 a40 40 0 0 1 -40 40 H590Z" fill="#1C1008" opacity={0.18} /><rect x={60} y={312} width={660} height={34} rx={17} fill="#475569" /><rect x={0} y={362} width={90} height={34} rx={17} fill="#475569" /><rect x={690} y={362} width={90} height={34} rx={17} fill="#475569" />
          <rect x={824} y={30} width={56} height={420} rx={28} fill="#E7E5E4" /><circle cx={852} cy={470} r={56} fill={C.bad} /><rect x={838} y={360 - 300 * nong} width={28} height={110 + 300 * nong} rx={14} fill={C.bad} /></svg></Pop>
        <Note at={s(b, 9)} top={858}>cột doanh thu là số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Mùa vụ: vòng tháng, cột trong tuần, tàu lượn Tết, hai đường cùng kỳ ---------- */
const TET = [70, 78, 92, 100, 40, 30, 45, 55, 62, 68];
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), day = 790, T7: [string, number][] = [["T2", 60], ["T3", 58], ["T4", 62], ["T5", 64], ["T6", 72], ["T7", 92], ["CN", 96]];
  const X = (i: number) => 150 + i * 180, Y = (v: number) => 800 - v * 4;
  const cuon = (u: number) => { const i = Math.max(0, Math.min(8, Math.floor(u))), t = u - i, e = t * t * (3 - 2 * t); return [X(u), Y(TET[i]) + (Y(TET[i + 1]) - Y(TET[i])) * e]; };
  const u = 3 * muot(f, w(b, 5, "trước"), w(b, 5, "điểm") + 6, 0, 1) + 2 * muot(f, w(b, 5, "trong"), w(b, 5, "sâu") + 4, 0, 1) + 4 * muot(f, w(b, 5, "sau"), w(b, 5, "chậm") + 16, 0, 1);
  const [cx, cy] = cuon(u), [ex, ey] = cuon(Math.min(9, u + 0.08)), [dx, dy] = cuon(Math.max(0, u - 0.08)), ng = (Math.atan2(ey - dy, ex - dx) * 180) / Math.PI;
  const sap = muot(f, w(b, 6, "trong"), w(b, 6, "trong") + 22, 0, 1);
  const den = muot(f, s(b, 8), s(b, 8) + 30, 0, 1), phang = muot(f, w(b, 8, "mùa"), w(b, 8, "tiêu") + 8, 0, 1), G = 4.5, nho = muot(f, s(b, 8) - 6, s(b, 8) + 8, 1, 0);
  const yN = (v: number, he: number) => 780 - (v + (74 - v) * phang) * he * G - 30 * phang;
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title at={0} top={112} size={84}><Swap at={0} base={<>Cái bẫy làm nhiễu <Acc c={C.bad}>thêm rối</Acc></>} steps={[[s(b, 1), <>Bẫy <Acc c={C.bad}>mùa vụ</Acc></>]]} /></Title>
        <Pop at={0} kieu="moc" style={{ left: 670, top: 240 }}><svg width={590} height={590} viewBox="-320 -320 640 640" style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${-f * 1.5})`}>{Array.from({ length: 12 }, (_, i) => { const a = ((i * 30 - 105) * Math.PI) / 180, c = a + Math.PI / 6; return <g key={i}><path d={`M0 0 L${Math.cos(a) * 310} ${Math.sin(a) * 310} A310 310 0 0 1 ${Math.cos(c) * 310} ${Math.sin(c) * 310}Z`} fill={["#F9A8D4", "#F472B6", "#86EFAC", "#4ADE80", "#FCD34D", "#FBBF24", "#F59E0B", "#FDBA74", "#FB923C", "#93C5FD", "#60A5FA", "#38BDF8"][i]} /><text transform={`rotate(${i * 30}) translate(0 -232)`} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}`, fill: "#292524" }}>T{i + 1}</text></g>; })}<circle r={120} fill="#fff" /></g><circle r={120} fill="none" stroke="#1C1008" strokeOpacity={0.1} strokeWidth={14} /><path d="M0 -258 L-34 -330 H34Z" fill={C.bad} /></svg></Pop>
        <Pop at={6} style={{ left: 670, width: 590, top: 505, textAlign: "center", ...chu(52) }}><span>cả năm</span></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Pop at={s(b, 2)} style={{ left: 120, top: 118, ...chu(82) }}><Swap at={s(b, 2)} base={<>Cuối tuần <Acc c="#0369A1">luôn cao hơn</Acc></>} steps={[[s(b, 3), <>Ngày đôi thì <Acc c={C.bad}>vọt lên</Acc></>]]} /></Pop>
        <Dat y={day} x={110} w={1700} />
        {T7.map(([t, v], i) => <Cot key={t} at={s(b, 2) + 2 + i * 3} x={130 + i * 172} day={day} w={140} h={v * 3.1} c={i > 4 ? SKY : "#BAE6FD"} />)}
        {T7.map(([t], i) => <Pop key={t} at={s(b, 2) + 6 + i * 3} style={{ left: 110 + i * 172, width: 180, top: 796, textAlign: "center", ...chu(46, C.ink2) }}><span>{t}</span></Pop>)}
        <Cot at={s(b, 3)} x={1440} day={day} w={250} h={190 * 3.1} c={ROSE} />
        <Roi at={s(b, 3) + 14} x={1450} y={330}><div style={{ transform: `rotate(${-6 + 3 * Math.sin(f / 6)}deg)`, width: 230, height: 170, background: "#FDE047", borderRadius: 22, display: "grid", placeItems: "center", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.13)", ...chu(82, "#9F1239") }}>11/11</div></Roi>
        <Note at={s(b, 2)} top={858}>doanh thu theo ngày · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Title at={s(b, 4)} top={106} size={82}><Swap at={s(b, 4)} base={<>Tết <Acc c={C.bad}>bóp méo hết</Acc></>} steps={[[w(b, 6, "bạn"), <>Nhầm <Acc c={C.bad}>mùa vụ</Acc> thành tín hiệu</>], [s(b, 6), <>So <Acc>cận Tết</Acc> với <Acc>trong Tết</Acc></>]]} /></Title>
        <svg width={1920} height={870} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 28 }, (_, k) => { const [x, y] = cuon((k * 9) / 27); return <path key={k} d={`M${x} ${y + 10} V800`} stroke="#D6D3D1" strokeWidth={11} opacity={ti(f, s(b, 4) + k * 0.8, 10)} />; })}
          <path d={mem(TET.map((v, i) => [X(i), Y(v)]))} fill="none" stroke="#9F1239" strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - muot(f, s(b, 4), s(b, 4) + 36, 0, 1)} />
          {[[3, C.ok], [5, C.bad]].map(([i, c], k) => <circle key={k} cx={X(i as number)} cy={Y(TET[i as number])} r={26} fill={c as string} stroke="#fff" strokeWidth={8} opacity={ti(f, k ? w(b, 6, "trong") : s(b, 6))} />)}
          <path d={`M760 ${Y(100)} H${760 + 290 * sap} V${Y(100) + (Y(30) - Y(100) - 60) * sap}`} fill="none" stroke={C.bad} strokeWidth={12} strokeDasharray="26 16" opacity={Math.min(1, sap * 5)} /></svg>
        <Dat y={800} x={110} w={1700} />
        {([["trước Tết", 420, w(b, 5, "trước"), C.ok], ["trong Tết", 960, w(b, 5, "trong"), C.bad], ["sau Tết", 1500, w(b, 5, "sau"), "#B45309"]] as const).map(([t, x, at, c]) => <Pop key={t} at={at} style={{ left: x - 200, width: 400, top: 804, textAlign: "center", ...chu(50, c) }}><span>{t}</span></Pop>)}
        <O x={0} y={0} z={3} t={`translate(${cx}px, ${cy}px) rotate(${ng}deg)`}><Pop at={s(b, 4) + 8} style={{ left: -110, top: -214, width: 220 }}><div style={{ position: "relative", width: 220, height: 214 }}><O x={25} y={0}><PersonD size={170} shirt={SKY} look="bob" mood="happy" doi={[[w(b, 5, "trong"), "worried"]]} /></O><svg width={220} height={90} viewBox="0 0 220 90" style={{ position: "absolute", left: 0, top: 124 }}><path d="M0 0 H220 L200 66 H20Z" fill="#F59E0B" /><path d="M176 0 H220 L200 66 H172Z" fill="#1C1008" opacity={0.17} /><g><circle cx={56} cy={68} r={20} fill="#44403C" /><circle cx={164} cy={68} r={20} fill="#44403C" /></g></svg></div></Pop></O>
        <Bong at={w(b, 6, "kêu")} x={1250} y={214} size={58} c={C.bad}>Công ty đang sụp!</Bong>
        <Dau at={w(b, 6, "nhầm")} x={150} y={560} size={96}>nhầm!</Dau>
        <Note at={s(b, 4)} top={858} left={1560}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={106} size={82}><Swap at={s(b, 7)} base={<>Muốn biết <Acc>có đổi thật không</Acc></>} steps={[[w(b, 8, "mùa"), <>Mùa vụ <Acc c={C.ok}>tự triệt tiêu</Acc></>], [s(b, 8), <>So với <Acc c={C.ok}>cùng kỳ năm ngoái</Acc></>], [w(b, 7, "đừng"), <>Đừng so <Acc c={C.bad}>với tuần trước</Acc></>]]} /></Title>
        <Dat y={800} x={110} w={1700} />
        <svg width={1920} height={870} style={{ position: "absolute", left: 0, top: 0 }}>
          {TET.map((v, i) => <path key={i} d={`M${X(i)} ${yN(v, 1)} V${yN(v, 1.14)}`} stroke={EMERALD} strokeWidth={34} opacity={0.75 * muot(f, s(b, 8, 0.9) + i * 3, s(b, 8, 0.9) + i * 3 + 12, 0, 1)} />)}
          <g transform={`translate(0 ${-60 * (1 - den)})`} opacity={den}><path d={mem(TET.map((v, i) => [X(i), yN(v, 1)]))} fill="none" stroke="#A8A29E" strokeWidth={18} strokeLinecap="round" /></g>
          <path d={mem(TET.map((v, i) => [X(i), yN(v, 1.14)]))} fill="none" stroke={C.acc} strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - muot(f, s(b, 7), s(b, 7) + 34, 0, 1)} />
          {[3, 4].map((i, k) => <circle key={i} cx={X(i)} cy={yN(TET[i], 1.14)} r={28} fill={C.bad} stroke="#fff" strokeWidth={8} opacity={ti(f, w(b, 7, "tuần") + k * 12) * nho} />)}</svg>
        <O x={0} y={0} o={nho}><Pop at={w(b, 7, "trước")} kieu="xoay" style={{ left: 880, top: 340 }}><Tich size={170} sai /></Pop></O>
        <Pop at={s(b, 7) + 24} style={{ left: 1000, top: 250, ...chu(66, C.acc) }}><div style={{ transform: `translate(${380 * phang}px, ${5 * phang}px)` }}>năm nay</div></Pop>
        <Pop at={w(b, 8, "năm")} style={{ left: 1380, top: 690, ...chu(66, "#78716C") }}><div style={{ transform: `translateY(${-265 * phang}px)` }}>năm ngoái</div></Pop>
        <Pop at={w(b, 8, "tiêu")} style={{ left: 150, top: 560, ...chu(76, C.ok) }}>còn lại: thay đổi thật</Pop>
        <Note at={s(b, 7)} top={858}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: cảnh báo bất thường (lời mới, chưa thu voice) ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const N = 28, W = 820, H = 300;
  const base = (i: number) => 150 - (i % 7 >= 5 ? 60 : 0);
  const val = (i: number) => base(i) + Math.sin(i * 2.3) * 14 + (i === 24 ? 95 : 0);
  const n = lerp(f, s(b, 1), s(b, 1) + 50, 2, N);
  const x = (i: number) => (i / (N - 1)) * W;
  const up = Array.from({ length: N }, (_, i) => `${x(i)},${base(i) - 32}`);
  const lo = Array.from({ length: N }, (_, i) => `${x(i)},${base(i) + 32}`).reverse();
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Dải bình thường: không cần kẻ tay</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 5) - 2}>
        <Pop at={s(b, 1)} style={{ left: 140, top: 170, width: 960 }}>
          <AppWindow title="Cảnh báo bất thường · Anomaly Alert" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ font: `700 28px ${FONT}` }}>Doanh thu theo ngày</div>
              <svg width={W} height={H} style={{ marginTop: 14, overflow: "visible" }}>
                <polygon points={[...up, ...lo].join(" ")} fill="#ECFDF5" stroke={EMERALD} strokeDasharray="6 6" opacity={lerp(f, s(b, 1, 3), s(b, 1, 4), 0, 1)} />
                <polyline points={Array.from({ length: Math.ceil(n) }, (_, i) => `${x(i)},${val(i)}`).join(" ")} fill="none" stroke={SKY} strokeWidth={4} />
                <Moc tu={s(b, 3)}><circle cx={x(24)} cy={val(24)} r={14} fill="none" stroke={C.bad} strokeWidth={5} /></Moc>
              </svg>
              <div style={{ display: "flex", justifyContent: "space-between", font: `500 22px ${FONT}`, color: C.ink3 }}><span>vùng xanh: AI học từ lịch sử · cuối tuần thấp/cao theo nhịp</span><span>số minh hoạ</span></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1180, top: 220 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>🔕 Rung trong vùng quen: im lặng</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 1180, top: 300 }}><Tag color="#fff" bg={C.bad} size={30}>🔔 Lệch hẳn ra ngoài: báo</Tag></Pop>
        <Pop at={s(b, 1, 5)} style={{ left: 1180, top: 410, width: 560 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ display: "flex", justifyContent: "space-between", font: `500 26px ${FONT}` }}><span style={{ color: C.ink3 }}>Learning Period</span><b>30–90 ngày</b></div>
            <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 18 }}>
              <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Sensitivity</div>
              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>{["Low", "Medium", "High"].map((t) => <Tag key={t} color={t === "Medium" ? "#fff" : C.ink} bg={t === "Medium" ? C.acc : C.bg2} size={24}>{t}</Tag>)}</div>
            </Pop>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 410, top: 200, width: 1100 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>/metric-diagnostics Doanh thu tuần này giảm?</UserBubble></div>
              <Pop at={s(b, 5, 3)} style={{ position: "relative", display: "flex", gap: 20, marginTop: 22 }}>
                <Card style={{ padding: 22, flex: 1 }}><div style={{ font: `700 28px ${FONT}` }}>⚡ Cú sốc lẻ</div><div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>khởi phát · đỉnh · hồi phục</div></Card>
                <Card style={{ padding: 22, flex: 1 }}><div style={{ font: `700 28px ${FONT}` }}>📉 Đà giảm đều</div><div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>so kỳ này với kỳ trước</div></Card>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Kim đồng hồ rung, giấc ngủ thở đều + outro ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), cx = 800, cy = 780, R = 520, lech = w(b, 3, "lệch"), troi = w(b, 3, "trôi");
  const a = Math.sin(f * 0.42) * 5 + Math.sin(f * 0.17) * 6 + 62 * muot(f, lech, lech + 14, 0, 1) - 70 * muot(f, w(b, 3, "hoặc") - 10, w(b, 3, "hoặc") + 10, 0, 1) + 76 * muot(f, troi, w(b, 3, "nhịp") + 14, 0, 1);
  const cung = (a0: number, a1: number, r: number) => { const p = (t: number) => [cx + Math.sin((t * Math.PI) / 180) * r, cy - Math.cos((t * Math.PI) / 180) * r]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const den = 230 * muot(f, s(b, 2) - 4, s(b, 2) + 14, 0, 1) - 230 * muot(f, w(b, 2, "mỗi"), w(b, 2, "mỗi") + 16, 0, 1) + 230 * muot(f, lech + 12, lech + 30, 0, 1), tho = Math.sin((f - s(b, 4)) / 10);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Title at={0} top={106} size={80}><Swap at={0} base="Nhớ thế này" steps={[[w(b, 3, "hoặc"), <>Hoặc <Acc c={C.bad}>trôi đều một chiều</Acc></>], [s(b, 3), <>Chỉ chỉnh khi <Acc c={C.bad}>lệch hẳn</Acc></>], [s(b, 2), <>Kim rung thì <Acc c={C.ok}>đừng chỉnh</Acc></>], [s(b, 1), <>Chỉ số là <Acc>cây kim luôn rung</Acc></>]]} /></Title>
        <svg width={1920} height={870} style={{ position: "absolute", left: 0, top: 0 }}><path d={`${cung(-90, 90, R + 46)} Z`} fill="#F5F5F4" /><path d={cung(-82, -26, R - 30)} stroke="#FECACA" strokeWidth={84} fill="none" /><path d={cung(-26, 26, R - 30)} stroke="#6EE7B7" strokeWidth={84} fill="none" /><path d={cung(26, 82, R - 30)} stroke="#FECACA" strokeWidth={84} fill="none" />
          {Array.from({ length: 13 }, (_, i) => { const t = ((i * 13 - 78) * Math.PI) / 180; return <path key={i} d={`M${cx + Math.sin(t) * (R - 90)} ${cy - Math.cos(t) * (R - 90)} L${cx + Math.sin(t) * (R - 124)} ${cy - Math.cos(t) * (R - 124)}`} stroke="#A8A29E" strokeWidth={10} strokeLinecap="round" />; })}
          <g transform={`rotate(${a} ${cx} ${cy})`}><path d={`M${cx - 20} ${cy} L${cx} ${cy - R + 34} L${cx + 20} ${cy}Z`} fill="#292524" /><path d={`M${cx} ${cy} V${cy - R + 34} L${cx + 20} ${cy}Z`} fill="#fff" opacity={0.18} /></g><circle cx={cx} cy={cy} r={52} fill={C.acc} /><circle cx={cx} cy={cy} r={22} fill="#fff" /></svg>
        <Dat y={836} x={110} w={1700} />
        <Pop at={s(b, 1)} style={{ left: cx - 350, width: 700, top: 440, textAlign: "center", ...chu(60, "#047857") }}><span>rung<span style={{ display: "inline-block", width: 190 }} />quen</span></Pop>
        <Nguoi at={s(b, 1) + 8} x={1420} y={450} size={386} shirt={SKY} look="glasses" doi={[[w(b, 2, "mỗi"), "happy"], [lech + 6, "worried"]]} />
        <O x={0} y={0} z={4} t={`translate(${1440 - den}px, 560px) rotate(${-24 + (f > lech + 30 ? 12 * Math.sin((f - lech - 30) / 5) * muot(f, lech + 30, lech + 40, 0, 1) : 0)}deg)`}><Pop at={s(b, 2) - 8} style={{ position: "relative" }}><Icon name="wrench" size={230} /></Pop></O>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 5) - 2}>
        <Title at={s(b, 4)} top={106} size={80}><Swap at={s(b, 4)} base={<>Phần lớn là <Acc c={C.ok}>hơi thở</Acc></>} steps={[[w(b, 4, "không"), <>Hơi thở, <Acc c={C.bad}>không phải triệu chứng</Acc></>]]} /></Title>
        <svg width={1920} height={870} style={{ position: "absolute", left: 0, top: 0 }}><path d={Array.from({ length: 86 }, (_, i) => `${i ? "L" : "M"}${110 + i * 20} ${320 - 62 * Math.sin((f - s(b, 4) - (85 - i) * 1.6) / 10)}`).join(" ")} fill="none" stroke={EMERALD} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /></svg>
        <O x={0} y={0}><Pop at={s(b, 4)} kieu="moc" style={{ left: 240, top: 430 }}><svg width={1440} height={406} viewBox="0 0 1440 406" style={{ display: "block", overflow: "visible" }}><rect x={0} y={0} width={56} height={406} rx={20} fill="#92400E" /><rect x={1390} y={150} width={50} height={256} rx={18} fill="#92400E" /><rect x={30} y={270} width={1380} height={80} rx={16} fill="#B45309" /><rect x={56} y={196} width={1334} height={84} rx={30} fill="#F5F5F4" /><rect x={76} y={120} width={330} height={100} rx={50} fill="#fff" stroke="#E7E5E4" strokeWidth={6} /></svg></Pop></O>
        <O x={330} y={388} t="rotate(-78deg)" g="50% 50%"><PersonD size={300} shirt={SKY} look="short" mood="happy" /></O>
        <svg width={1920} height={870} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M530 700 C500 ${540 - 14 * tho} 560 ${476 - 30 * tho} 780 ${476 - 40 * tho} C1000 ${476 - 40 * tho} 1180 590 1620 600 L1630 720 H530Z`} fill={C.acc} /><path d={`M570 640 C565 ${560 - 20 * tho} 640 ${506 - 36 * tho} 790 ${504 - 40 * tho}`} fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.35} /></svg>
        <Dat y={836} x={110} w={1700} />
      </Phase>
      <Phase from={s(b, 5)}>
        <OutroCard at={s(b, 5)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Nhiễu · tín hiệu" },
  "02": { S: B02, tag: "Dải bình thường" },
  "03": { S: B03, tag: "Chuỗi cùng chiều" },
  "04": { S: B04, tag: "Mùa vụ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TINHIEU = LV.total;
export const LongTinHieu = LV.Video;
