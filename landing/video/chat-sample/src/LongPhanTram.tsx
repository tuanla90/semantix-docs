import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Title, Swap, Acc, Tag, Strike, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap, Note,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Cay } from "./hinh";
import { Bong, Cot, Dam, Dat, Dau, Di, Giay, Lup, Quan, Roi } from "./vat";
import { Khi, pha, Tan, ti } from "./mem";
import TJ from "../../videos/phan-tram-vs-diem-phan-tram/timings.json";
import BJ from "../../videos/phan-tram-vs-diem-phan-tram/beats.json";
import EST05b from "./est/phan-tram-vs-diem-phan-tram-05b.json";

/* BẢN DÀI "Phần trăm vs điểm phần trăm" (slug phan-tram-vs-diem-phan-tram), dựng theo voice thật.
   Số theo lời thoại: 18%→22%, 100k/50k/75k, Zalo 1→2 đơn, hoàn Shopee 4% (1.000 đơn) / TikTok Shop 10% (100 đơn) → 4,5%.
   Sản phẩm ở beat 05b (lời mới, chưa thu voice), đặt trước phần chốt 06.
   Claim 05b: vi/studio/metrics.md (mẫu Ratio, Growth %, Difference). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "phan-tram-vs-diem-phan-tram", [{ est: EST05b as Est, after: "05" }]);
const FIX = { "Tíc-tóc": "TikTok", "Sốp": "Shop" };
const MONO = "'DejaVu Sans Mono', monospace";

const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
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

/* ---------- 00. Phòng họp: cùng một cái nhích, hai cách nói ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), P = 15, dayB = 520, len = muot(f, w(b, 1, "nhích"), w(b, 1, "hai") + 10, 0, 1);
  const gat = f > s(b, 4) ? Math.sin((f - s(b, 4)) / 5) * 7 * Math.max(0, 1 - (f - s(b, 4)) / 60) : 0, nhay = f > s(b, 5, 1.8) ? Math.abs(Math.sin((f - s(b, 5, 1.8)) / 5)) * 26 * Math.max(0, 1 - (f - s(b, 5, 1.8)) / 48) : 0;
  const x10 = muot(f, w(b, 6, "không") + 26, w(b, 6, "không") + 50, 0, 1);
  return (
    <Phase from={0}>
      <Pop at={0} kieu="cuon" style={{ left: 540, top: 112 }}><div style={{ position: "relative", width: 800, height: 500, background: "#fff", border: "13px solid #57534E", borderRadius: 20, boxSizing: "border-box" }}>
        <Pop at={w(b, 1, "tỷ")} style={{ left: 30, top: 18, ...chu(46, C.ink2) }}>tỷ lệ chốt đơn</Pop>
        <Dat y={dayB - 80} x={40} w={694} />
        <Cot at={w(b, 1, "mười")} x={130} day={dayB - 80} w={200} h={18 * P} c="#C4B5FD" so="18%" size={80} />
        <div style={{ position: "absolute", left: 440, top: dayB - 80 - 22 * P, width: 200, height: 22 * P, borderRadius: "14px 14px 0 0", background: C.acc, transform: `scaleY(${len})`, transformOrigin: "50% 100%" }} />
        <Pop at={w(b, 1, "hai")} style={{ left: 390, width: 300, top: dayB - 80 - 22 * P - 100, textAlign: "center", ...chu(80, C.acc) }}>22%</Pop>
      </div></Pop>
      <Nguoi at={0} x={140} y={310} size={360} shirt={SKY} look="bob" doi={[[s(b, 1), "happy"], [s(b, 4) + 20, "neutral"], [s(b, 5) + 40, "happy"]]} />
      <O x={0} y={0} t={`translateY(${gat - nhay}px)`}><Nguoi at={3} x={1410} y={300} size={370} shirt={C.ink2} look="glasses" tie doi={[[s(b, 4), "blank"], [s(b, 5, 1.8), "happy"]]} /></O>
      <O x={110} y={636}><div style={{ width: 1700, height: 206, background: "#C2813F", borderRadius: 18, boxShadow: "inset 0 20px 0 #A8662A" }} /></O>
      <Khi den={s(b, 5) - 4}><Bong at={s(b, 4)} x={1390} y={170} size={54}>Ừ, tạm…</Bong></Khi>
      <Bong at={s(b, 5, 1.8)} x={1390} y={170} size={54} c={C.ok}>Ồ, to vậy!</Bong>
      <Pop at={s(b, 3) - 4} kieu="roi" style={{ left: 250, top: 680 }}><Khoi w={500} h={140} c="#fff" fg={C.ink2} size={82}>tăng 4%</Khoi></Pop>
      <Pop at={w(b, 5, "tăng")} kieu="roi" style={{ left: 1090, top: 680 }}><Khoi w={610} h={140} c={C.ok} size={82}>tăng hơn 20%</Khoi></Pop>
      <O x={0} y={0} t={`translate(${800 + 60 * x10}px, ${690 + 260 * x10 * x10}px) rotate(${50 * x10}deg)`} o={muot(x10, 0.3, 0.8, 1, 0)}><Pop at={w(b, 6, "không")} style={{ position: "relative" }}><Khoi w={240} h={120} c="#FCA5A5" fg="#991B1B" size={76}>10%?</Khoi></Pop></O>
      <Pop at={w(b, 7, "hai")} style={{ left: 760, width: 320, top: 694, textAlign: "center", ...chu(50, "#fff") }}>một số,<br />hai cách nói</Pop>
      <Note at={0} top={858}>tình huống minh hoạ · cột vẽ đúng tỷ lệ</Note>
    </Phase>
  );
};

/* ---------- 01. Hai thứ trốn sau một chữ: thước đo khoảng cách, và nền 18 ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), day = 800, P = 24;
  const lo = (at: number) => swing(f, at, 10, 90), thuoc = muot(f, w(b, 3, "ra") - 6, w(b, 3, "ra") + 10, 0, 1);
  const xuong = (i: number) => muot(f, s(b, 7) + i * 5, s(b, 7) + 20 + i * 5, 0, 1), O18 = 88, x0 = 150;
  const cay = muot(f, w(b, 11, "nhích"), w(b, 11, "nhích") + 26, 0, 1), cay2 = muot(f, w(b, 11, "to"), w(b, 11, "to") + 34, 0, 1), H = (v: number) => v * 24;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <O x={360} y={560 - 330 * lo(w(b, 0, "hai"))}><PersonD size={440} shirt={SKY} look="curly" doi={[[w(b, 0, "trốn"), "happy"]]} /></O>
        <O x={1120} y={560 - 330 * lo(w(b, 0, "hai") + 8)}><PersonD size={440} shirt={AMBER} look="long" doi={[[w(b, 0, "trốn"), "happy"]]} /></O>
        <O x={210} y={500}><Pop at={0} kieu="moc" style={{ position: "relative" }}><Khoi w={1500} h={330} size={250}>phần trăm</Khoi></Pop></O>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 6) - 2}>
        <Pop at={s(b, 1)} style={{ left: 110, top: 118, ...chu(88) }}><Swap at={s(b, 1)} base={<>Cách một: <Acc c="#0369A1">trừ</Acc></>} steps={[[s(b, 5), <>khoảng cách <Acc c="#0369A1">giữa hai tỷ lệ</Acc></>]]} /></Pop>
        <Dat y={day} x={110} w={1700} />
        <Cot at={w(b, 2, "tỷ")} x={620} day={day} w={290} h={22 * P} c={SKY} /><Cot at={w(b, 2, "trừ")} x={210} day={day} w={290} h={18 * P} c="#BAE6FD" />
        <Pop at={w(b, 3, "hai")} style={{ left: 620, width: 290, top: day - 140, textAlign: "center", ...chu(110, "#fff") }}>22%</Pop><Pop at={w(b, 3, "mười")} style={{ left: 210, width: 290, top: day - 140, textAlign: "center", ...chu(110, "#075985") }}>18%</Pop>
        <svg width={1920} height={860} style={{ position: "absolute" }}><path d={`M500 ${day - 18 * P} H${500 + 560 * thuoc}`} stroke="#44403C" strokeWidth={7} strokeDasharray="20 14" opacity={thuoc} /><path d={`M910 ${day - 22 * P} H${910 + 150 * thuoc}`} stroke="#44403C" strokeWidth={7} strokeDasharray="20 14" opacity={thuoc} /></svg>
        <Pop at={w(b, 3, "trừ")} kieu="roi" style={{ left: 1060, top: day - 24 * P, zIndex: 3 }}><svg width={130} height={24 * P} viewBox={`0 0 130 ${24 * P}`}><rect width={130} height={24 * P} rx={12} fill="#FBBF24" /><rect x={104} width={26} height={24 * P} rx={12} fill="#1C1008" opacity={0.12} />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M0 ${24 * P - i * P} H${i % 2 ? 34 : 58}`} stroke="#78350F" strokeWidth={5} />)}<rect x={0} y={2 * P} width={130} height={4 * P} fill={C.bad} opacity={0.55 * thuoc} /></svg></Pop>
        <Pop at={w(b, 3, "ra")} style={{ left: 1230, top: day - 22 * P - 52, ...chu(230, C.bad) }}>4</Pop>
        <Pop at={w(b, 4, "điểm")} style={{ left: 1230, top: day - 22 * P + 200, ...chu(88, C.bad) }}>điểm<br />phần trăm</Pop>
        <Note at={s(b, 1)} top={858}>thước và cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 10) - 2}>
        <Title at={s(b, 6)} top={118} size={88}>Cách hai: <Acc>so với cái nền</Acc></Title>
        <Dat y={700} x={110} w={1700} />
        {Array.from({ length: 18 }, (_, i) => <Pop key={i} at={s(b, 6) + 4 + i} kieu="moc" style={{ left: x0 + i * (O18 + 2), top: 580 }}><Khoi w={O18} h={120} c={i < 4 ? pha(f, s(b, 7) + 34, "#C4B5FD", "#A78BFA") : "#C4B5FD"} /></Pop>)}
        {[0, 1, 2, 3].map((i) => { const k = xuong(i); return <O key={i} x={0} y={0} z={3} t={`translate(${x0 + 640 + i * (O18 + 2) - 640 * k}px, ${300 + 150 * k}px)`}><Pop at={w(b, 7, "bốn") - 8 + i * 2} kieu="roi" style={{ position: "relative" }}><Khoi w={O18} h={120} c={C.acc} /></Pop></O>; })}
        <Pop at={w(b, 7, "nền")} style={{ left: x0, width: 1618, top: 724, textAlign: "center", ...chu(78, C.ink2) }}>nền 18</Pop>
        <O x={0} y={0} t={`translateX(${-640 * xuong(3)}px)`}><Pop at={w(b, 7, "bốn")} style={{ left: x0 + 640 + 4 * 90 + 26, top: 312, ...chu(96, C.acc) }}><div style={{ transform: `translateY(${150 * xuong(3)}px)` }}>4</div></Pop></O>
        <Pop at={s(b, 8)} style={{ left: 760, top: 330, ...chu(190, C.acc) }}><span style={{ fontSize: 96, color: C.ink2 }}>4 ÷ 18 ≈ </span>22%</Pop>
        <Pop at={w(b, 9, "thay")} style={{ left: 1200, width: 568, top: 724, textAlign: "right", ...chu(66, C.acc) }}>thay đổi tương đối</Pop>
      </Phase>
      <Phase from={s(b, 10)}>
        <Title at={s(b, 10)} top={114} size={84}><Swap at={s(b, 10)} base={<>Cả hai <Acc c={C.ok}>đều đúng</Acc></>} steps={[[w(b, 11, "trong"), <>Thật ra: to lên <Acc c={C.ok}>gần một phần tư</Acc></>], [w(b, 11, "tai"), <>Tai nghe: <Acc c={C.bad}>nhích tí xíu</Acc></>], [s(b, 11), <>Bạn nói: “tăng 4%”</>]]} /></Title>
        <Dat y={790} x={110} w={1700} />
        <Pop at={w(b, 11, "tai") - 10} kieu="roi" style={{ left: 120, top: 330 }}><Icon name="ear" size={250} /></Pop>
        {([[540, 18 * 1.04, cay, C.bad, "+4%", w(b, 11, "nhích")], [1250, 22, cay2, C.ok, "18 → 22", w(b, 11, "to")]] as const).map(([x, v, k, c, t, at], i) => { const h = H(18) + (H(v) - H(18)) * k; return <React.Fragment key={t}>
          <Pop at={s(b, 10) + i * 6} kieu="moc" style={{ left: x - H(18) * 0.375 - 60, top: 790 - H(22), height: H(22), width: H(18) * 0.75 + 120 }}><div style={{ position: "absolute", left: 60, bottom: 0, transform: `scale(${h / H(18)})`, transformOrigin: "50% 100%" }}><Cay h={H(18)} /></div></Pop>
          <div style={{ position: "absolute", left: x - 180, top: 790 - H(18), width: 380, borderTop: "7px dashed #78716C", opacity: muot(f, at - 14, at - 4, 0, 1) }} /><div style={{ position: "absolute", left: x - 180, top: 0, width: 380, borderTop: `7px solid ${c}`, transform: `translateY(${790 - h}px)`, opacity: muot(f, at - 4, at + 6, 0, 1) }} />
          <Pop at={at + 8} style={{ left: x + 222, top: 790 - H(22) + (i ? -20 : 40), ...chu(80, c) }}>{t}</Pop></React.Fragment>; })}
        <Pop at={s(b, 10) + 4} style={{ left: 660, top: 660 }}><div style={{ opacity: muot(f, s(b, 11) - 2, s(b, 11) + 8, 1, 0) }}><Tich size={120} /></div></Pop><Pop at={s(b, 10) + 10} style={{ left: 1370, top: 660 }}><div style={{ opacity: muot(f, s(b, 11) - 2, s(b, 11) + 8, 1, 0) }}><Tich size={120} /></div></Pop>
        <Note at={s(b, 10)} top={858}>cây cao đúng tỷ lệ: 18 thành 18,7 và 18 thành 22</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Máy trừ, thang máy, và chữ "điểm" bị rơi ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), nuot = muot(f, w(b, 1, "trừ") + 8, w(b, 1, "nhau") + 8, 0, 1), ra = muot(f, w(b, 1, "kết"), w(b, 1, "luôn") + 4, 0, 1);
  const PT = 16, day = 800, len = muot(f, w(b, 4, "nhảy"), w(b, 4, "ba") + 6, 0, 1), len2 = muot(f, s(b, 4, 0.3), s(b, 4, 1), 0, 1), roi = f < w(b, 6, "điểm") ? 0 : 1 - nay(f, w(b, 6, "điểm") + 6, 15);
  const banh = f * 2.2 * (nuot > 0 && ra < 1 ? 1 : 0);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Title at={0} top={116} size={84}><Swap at={0} base={<>Nhớ <Acc>một quy tắc</Acc></>} steps={[[s(b, 3), <>Sai một chữ, <Acc c={C.bad}>cả phòng hiểu lệch</Acc></>], [s(b, 1), <>Trừ hai tỷ lệ, ra <Acc c="#0369A1">điểm phần trăm</Acc></>]]} /></Title>
        <O x={0} y={0} t={`translate(${120 + 480 * nuot}px, ${330}px)`} o={muot(nuot, 0.85, 1, 1, 0)}><Pop at={w(b, 1, "hai") - 6} kieu="roi" style={{ position: "relative" }}><Khoi w={300} h={150} c={SKY} size={110}>22%</Khoi></Pop></O>
        <O x={0} y={0} t={`translate(${120 + 480 * nuot}px, ${540}px)`} o={muot(nuot, 0.85, 1, 1, 0)}><Pop at={w(b, 1, "hai")} kieu="roi" style={{ position: "relative" }}><Khoi w={300} h={150} c="#BAE6FD" fg="#075985" size={110}>18%</Khoi></Pop></O>
        <O x={0} y={0} t={`translate(${800 + 340 * ra}px, 440px)`} o={muot(f, w(b, 1, "kết"), w(b, 1, "kết") + 6, 0, 1)}><Khoi w={660} h={170} c={C.bad} size={92}>4 điểm %</Khoi></O>
        <O x={620} y={270} z={3}><Pop at={0} kieu="moc" style={{ position: "relative" }}><svg width={500} height={540} viewBox="0 0 500 540"><path d="M60 500 V540 M440 500 V540" stroke="#57534E" strokeWidth={34} /><rect x={0} y={0} width={500} height={510} rx={44} fill="#64748B" /><path d="M420 0 H456 a44 44 0 0 1 44 44 V466 a44 44 0 0 1 -44 44 H420Z" fill="#1C1008" opacity={0.17} /><rect x={24} y={16} width={380} height={12} rx={6} fill="#fff" opacity={0.35} /><circle cx={230} cy={240} r={138} fill="#F8FAFC" /><path d="M150 240 H310" stroke={C.bad} strokeWidth={44} strokeLinecap="round" transform={`rotate(${Math.sin(banh / 9) * 8} 230 240)`} />{[0, 1, 2].map((i) => <circle key={i} cx={130 + i * 100} cy={446} r={20} fill={[EMERALD, AMBER, ROSE][i]} />)}</svg></Pop></O>
        <Dat y={810} x={110} w={1700} /><Nguoi at={s(b, 3)} x={130} y={440} size={370} shirt={AMBER} look="long" mood="worried" /><Bong at={s(b, 3, 0.6)} x={130} y={290} size={52}>Có 4% thôi?</Bong>
        <Pop at={s(b, 2)} style={{ left: 1240, top: 660, ...chu(84, C.ink3) }}><Strike at={s(b, 2, 0.5)}>4 phần trăm</Strike></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Pop at={s(b, 4)} style={{ left: 110, top: 118, ...chu(80) }}><Swap at={s(b, 4)} base={<>Viết nhầm “tăng 20 <Acc c={C.bad}>điểm</Acc>”</>} steps={[[s(b, 5), <>Sai gấp <Acc c={C.bad}>mười lần</Acc></>]]} /></Pop>
        <Dat y={day} x={110} w={1700} />
        {([[230, 12, len2, "#0369A1", SKY, "thật: 10 → 12", "bun"], [1130, 30, len, C.bad, "#F87171", "tưởng: 10 → 30", "short"]] as const).map(([x, v, k, c, m, t, l], i) => { const cao = (10 + (v - 10) * k) * PT; return <React.Fragment key={t}>
          <O x={x} y={day - 30 * PT - 50}><div style={{ width: 24, height: 30 * PT + 50, background: "#D6D3D1", borderRadius: 8, opacity: i ? 1 : 0.8 }} /></O><O x={x + 376} y={day - 30 * PT - 50}><div style={{ width: 24, height: 30 * PT + 50, background: "#D6D3D1", borderRadius: 8, opacity: i ? 1 : 0.8 }} /></O>
          <div style={{ position: "absolute", left: x + 24, top: day - 30 * PT, width: 352, height: 30 * PT, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 30 * PT, background: m, transform: `translateY(${30 * PT - cao}px)`, boxShadow: "inset -30px 0 0 rgba(28,16,8,.1)" }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 10 * PT, background: "#E7E5E4", display: "grid", placeItems: "center", ...chu(84, C.ink2) }}>10%</div></div>
          <O x={x + 90} y={0} t={`translateY(${day - cao - 212}px)`}><PersonD size={212} shirt={i ? C.bad : SKY} look={l} doi={i ? [[w(b, 4, "nhảy"), "happy"]] : []} /></O>
          <Pop at={i ? w(b, 4, "nhảy") : s(b, 4, 0.6)} style={{ left: x + 420, top: i ? 330 : 560, ...chu(100, c) }}>{i ? "+20" : "+2"}<div style={{ fontSize: 56 }}>điểm</div></Pop>
          <Pop at={i ? w(b, 4, "người") : s(b, 4, 0.3)} style={{ left: x - 80, width: 560, top: 806, textAlign: "center", ...chu(46, C.ink2) }}>{t}</Pop></React.Fragment>; })}
        <Note at={s(b, 4)} top={858} left={1640}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 6)}>
        <Dat y={836} x={110} w={1700} />
        <Pop at={s(b, 6)} kieu="moc" style={{ left: 110, top: 116 }}><div style={{ width: 1130, height: 560, background: "#44403C", borderRadius: 34, padding: 26, boxSizing: "border-box" }}><div style={{ height: "100%", background: "#fff", borderRadius: 14, overflow: "hidden", position: "relative" }}><div style={{ height: 74, background: "#16A34A" }} />{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 74 + i * 88, borderTop: "3px solid #E7E5E4" }} />)}{[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 90 + i * 220, top: 74, bottom: 0, borderLeft: "3px solid #E7E5E4" }} />)}<div style={{ position: "absolute", left: 44, right: 44, top: 210, height: 180, background: "#ECFDF5", border: "8px solid #16A34A", boxSizing: "border-box", borderRadius: 8 }} /></div></div><div style={{ width: 1200, height: 40, marginLeft: -35, background: "#78716C", borderRadius: "0 0 30px 30px" }} /></Pop>
        <Pop at={s(b, 6) + 8} style={{ left: 216, top: 378, zIndex: 3, ...chu(84) }}>tăng 4</Pop><Pop at={s(b, 6) + 12} style={{ left: 0, top: 378, zIndex: 3, ...chu(84) }}><div style={{ transform: `translateX(${712 - 208 * muot(f, w(b, 6, "điểm") + 24, w(b, 6, "điểm") + 40, 0, 1)}px)` }}>phần trăm</div></Pop>
        <O x={0} y={0} z={5} t={`translate(${500 + 60 * roi}px, ${362 + 344 * roi}px) rotate(${-13 * Math.min(1, roi * 1.2)}deg)`}><Pop at={s(b, 6) + 10} style={{ position: "relative" }}><Khoi w={196} h={120} c={C.bad} size={74}>điểm</Khoi></Pop></O>
        <Nguoi at={s(b, 6) + 24} x={1330} y={416} size={420} shirt={C.ink2} look="glasses" tie doi={[[w(b, 6, "sếp"), "happy"]]} />
        <Dau at={w(b, 6, "duyệt")} x={1340} y={270} size={110} goc={-10}>duyệt!</Dau>
        {[0, 1, 2, 3].map((i) => { const a = w(b, 6, "khoản") - 8 + i * 8, k = muot(f, a, a + 34, 0, 1); return <O key={i} x={0} y={0} z={4} o={muot(f, a, a + 5, 0, 1)} t={`translate(${1280 - k * (190 + i * 60)}px, ${600 + 100 * k - Math.sin(k * Math.PI) * 150 + (i % 2) * 14}px) rotate(${-k * 14 + i * 6}deg)`}><Icon name="money" size={190} /></O>; })}
      </Phase>
    </>
  );
};

/* ---------- 03. Cốc cà phê: giảm 50% rồi tăng 50% ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), day = 806, P = 5.3, X = 720;
  const v = f < s(b, 3) ? 100 * muot(f, w(b, 1, "một"), w(b, 1, "một") + 26, 0, 1) - 50 * muot(f, w(b, 2, "giảm"), w(b, 2, "giảm") + 40, 0, 1) : 50 + 25 * muot(f, w(b, 6, "tăng"), w(b, 6, "tăng") + 40, 0, 1);
  const song = Math.sin(f / 6) * 4, mo = muot(f, s(b, 4), s(b, 4) + 12, 0, 1), K = 8;
  const cat = muot(f, w(b, 7, "giảm"), w(b, 7, "giảm") + 24, 0, 1), them = muot(f, w(b, 7, "tăng"), w(b, 7, "tăng") + 24, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 7) - 2}>
        <Pop at={0} kieu="moc" style={{ left: 100, top: 366 }}><Quan c="#92400E" size={560} /></Pop><Dat y={810} x={100} w={1720} />
        <O x={X} y={day - 106 * P - 18}><Pop at={4} kieu="moc" style={{ position: "relative" }}><div style={{ position: "relative", width: 440, height: 106 * P + 18 }}><div style={{ position: "absolute", left: 14, right: 14, bottom: 14, height: Math.max(0, v * P), background: "linear-gradient(90deg,#92400E 70%,#7A3410 70%)", borderRadius: "0 0 34px 34px" }} />{v > 3 && <div style={{ position: "absolute", left: 14, right: 14, bottom: 14 + v * P - 22, height: 26 + song, background: "#D9A066", borderRadius: 13 }} />}
          <div style={{ position: "absolute", left: 14, right: 14, bottom: 14 + 50 * P, height: 50 * P, border: `7px dashed ${C.ok}`, boxSizing: "border-box", borderRadius: 14, opacity: mo * muot(f, s(b, 5), s(b, 5) + 14, 1, 0.25), display: "grid", placeItems: "center", ...chu(90, C.ok) }}><span style={{ opacity: muot(f, s(b, 5), s(b, 5) + 10, 1, 0) }}>về 100?</span></div>
          <div style={{ position: "absolute", inset: 0, border: "14px solid #A8A29E", borderTop: 0, borderRadius: "0 0 50px 50px" }} /><div style={{ position: "absolute", left: 40, top: 40, bottom: 70, width: 16, borderRadius: 8, background: "#fff", opacity: 0.4 }} /></div></Pop></O>
        {([[100, w(b, 1, "một")], [50, w(b, 2, "còn")], [75, w(b, 6, "bảy")]] as const).map(([n, at]) => <Pop key={n} at={at} style={{ left: X + 462, top: day - 14 - n * P - 50, display: "flex", alignItems: "center", gap: 14, ...chu(92, n === 75 ? C.bad : C.ink) }}><span style={{ width: 54, height: 9, borderRadius: 5, background: n === 75 ? C.bad : C.ink }} />{n}k</Pop>)}
        <Pop at={w(b, 2, "giảm")} style={{ left: 1500, top: day - 75 * P - 60, ...chu(104, C.bad) }}><div style={{ opacity: muot(f, s(b, 3) + 10, s(b, 3) + 20, 1, 0) }}>−50%</div></Pop>
        <Pop at={w(b, 3, "tăng")} style={{ left: 1500, top: day - 75 * P - 60, ...chu(104, C.ok) }}><div style={{ opacity: muot(f, w(b, 3, "tăng") + 4, w(b, 3, "tăng") + 14, 0, 1) }}>+50%</div></Pop>
        <Dau at={s(b, 5)} x={150} y={270} size={92} goc={-8}>không nhé</Dau>
        <Pop at={0} style={{ left: 120, top: 130, ...chu(84) }}>Thử <Acc>ngay ở quán</Acc></Pop>
        <Note at={0} top={858}>mức cà phê vẽ đúng tỷ lệ giá</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={118} size={84}><Swap at={s(b, 7)} base={<>Cùng 50%, <Acc>hai cái nền</Acc></>} steps={[[s(b, 8), <>Hai nền khác cỡ, <Acc c={C.bad}>không triệt tiêu</Acc></>]]} /></Title>
        <Dat y={700} x={110} w={1700} />
        <O x={130} y={500}><Pop at={s(b, 7) + 4} kieu="moc" style={{ position: "relative" }}><Khoi w={100 * K} h={200} c="#B45309" size={76}>nền 100k</Khoi></Pop></O>
        <O x={0} y={0} t={`translate(${130}px, ${500 - 225 * cat}px)`} o={muot(cat, 0, 0.2, 0, 1)}><Khoi w={50 * K} h={200} c={C.bad} size={88}>−50k</Khoi></O>
        <O x={1080} y={500}><Pop at={w(b, 7, "lần") + 40} kieu="moc" style={{ position: "relative" }}><Khoi w={50 * K} h={200} c="#D97706" size={76}>nền 50k</Khoi></Pop></O>
        <O x={0} y={0} t={`translate(${1080}px, ${500 - 225 * them}px)`} o={muot(them, 0, 0.2, 0, 1)}><Khoi w={25 * K} h={200} c={C.ok} size={70}>+25k</Khoi></O>
        <Pop at={w(b, 7, "giảm") + 14} style={{ left: 560, top: 332, ...chu(76, C.bad) }}>= một nửa</Pop><Pop at={w(b, 7, "tăng") + 14} style={{ left: 1306, top: 332, ...chu(76, C.ok) }}>= một nửa</Pop>
        <Pop at={w(b, 7, "giảm")} style={{ left: 130, width: 800, top: 726, textAlign: "center", ...chu(60, C.ink2) }}>lần giảm</Pop><Pop at={w(b, 7, "tăng")} style={{ left: 1080, width: 400, top: 726, textAlign: "center", ...chu(60, C.ink2) }}>lần tăng</Pop>
        <Note at={s(b, 7)} top={858}>khối vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Nền nhỏ: con số khổng lồ trên cái bệ tí hon, chiếc mũ ảo thuật ---------- */
const Mu: React.FC<{ size?: number }> = ({ size = 520 }) => <svg width={size} height={size * 0.8} viewBox="0 0 520 416" style={{ overflow: "visible", display: "block" }}><path d="M90 0 H430 L404 340 H116Z" fill="#292524" /><path d="M360 0 H430 L404 340 H346Z" fill="#fff" opacity={0.07} /><path d="M97 60 H423 L417 130 H103Z" fill={ROSE} transform="translate(0 190)" /><ellipse cx={260} cy={350} rx={258} ry={52} fill="#1C1917" /><ellipse cx={260} cy={340} rx={258} ry={48} fill="#44403C" /><path d="M116 330 Q260 372 404 330 L404 338 Q260 384 116 338Z" fill="#1C1917" /></svg>;
const Sao: React.FC<{ x: number; y: number; s: number; c?: string; o?: number }> = ({ x, y, s: S, c = AMBER, o = 1 }) => <path d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5Z" transform={`translate(${x} ${y}) scale(${S})`} fill={c} opacity={o} />;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), lac = Math.sin(f / 7) * 5;
  const nhac = muot(f, w(b, 6, "giấu"), w(b, 6, "giấu") + 26, 0, 1), ph = swing(f, w(b, 4, "tăng"), 11, 90), man = muot(f, w(b, 9, "nhưng"), w(b, 9, "nhưng") + 26, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Dat y={820} x={110} w={1700} />
        <O x={880} y={730}><Khoi w={160} h={90} c="#A8A29E" /></O>
        <O x={410} y={300} t={`rotate(${lac}deg)`} g="50% 100%"><Khoi w={1100} h={430} c={C.bad} size={330}>100%</Khoi></O>
        <Pop at={s(b, 1)} style={{ left: 1080, top: 744, ...chu(72, C.ink2) }}>nền tí hon</Pop>
        <Title at={0} top={118} size={84}>Cái bẫy <Acc c={C.bad}>hay gặp nhất</Acc></Title>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 8) - 2}>
        <Dat y={790} x={110} w={1700} />
        {([["tháng trước", 130, 1, w(b, 2, "một")], ["tháng này", 470, 2, w(b, 3, "hai")]] as const).map(([t, x, n, at]) => <React.Fragment key={t}>{Array.from({ length: n }, (_, i) => <Pop key={i} at={at + i * 6} kieu="roi" style={{ left: x + i * 170, top: 500 }}><Icon name="receipt" size={290} /></Pop>)}<Pop at={at} style={{ left: x - 30 + (n - 1) * 85, width: 350, top: 800, textAlign: "center", ...chu(50, C.ink2) }}>{t}</Pop></React.Fragment>)}
        <Pop at={s(b, 2) + 6} style={{ left: 130, top: 130, ...chu(84) }}><Swap at={s(b, 2) + 6} base={<>Đơn từ <Acc c="#0369A1">Zalo</Acc></>} steps={[[w(b, 7, "bạn"), <>Thật ra: <Acc c={C.bad}>thêm đúng 1 đơn</Acc></>], [w(b, 6, "phép"), <>Nghe như <Acc>phép màu</Acc></>], [s(b, 5), <>Đúng <Acc c={C.ok}>về số học</Acc></>]]} /></Pop>
        <O x={1120} y={562} z={2} o={muot(nhac, 0, 0.1, 0, 1)}><O x={150} y={-10}><Icon name="receipt" size={240} /></O></O>
        <O x={0} y={0} z={3} t={`translate(${1130 + 150 * nhac}px, ${392 - 190 * nhac}px) rotate(${24 * nhac}deg)`} g="260px 340px"><Pop at={s(b, 2) + 22} kieu="moc" style={{ position: "relative" }}><Mu size={520} /></Pop></O>
        <O x={0} y={0} z={2} t={`translate(1060px, ${430 - 262 * ph}px)`} o={Math.min(1, ph * 3) * muot(nhac, 0, 0.5, 1, 0)}><div style={{ width: 660, textAlign: "center", ...chu(200, C.ok) }}>+100%</div></O>
        <svg width={1920} height={860} style={{ position: "absolute", zIndex: 4 } as React.CSSProperties}>{Array.from({ length: 9 }, (_, i) => { const t = (((f - w(b, 4, "tăng")) / 50 + i / 9) % 1 + 1) % 1; return <Sao key={i} x={1390 + Math.cos(i * 2.4) * (180 + 220 * t)} y={300 + Math.sin(i * 2.4) * (60 + 120 * t)} s={0.8 + (i % 3) * 0.7} c={i % 2 ? AMBER : C.acc} o={ti(f, w(b, 4, "tăng")) * Math.sin(t * Math.PI) * muot(nhac, 0, 0.4, 1, 0)} />; })}</svg>
        <Pop at={w(b, 7, "đúng")} style={{ left: 1080, width: 560, top: 800, textAlign: "center", ...chu(56, C.bad) }}>+1 đơn</Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <Title at={s(b, 8)} top={112} size={78}><Swap at={s(b, 8)} base={<>Tự vệ bằng <Acc>một câu hỏi</Acc></>} steps={[[s(b, 10), <>Né số gốc? <Acc c={C.bad}>Nền đang bé</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        <Nguoi at={s(b, 8) + 4} x={120} y={440} size={394} shirt={SKY} look="glasses" doi={[[s(b, 10) + 10, "happy"]]} />
        <Bong at={w(b, 9, "từ")} x={300} y={262} size={56} c={SKY}>Từ bao nhiêu lên bao nhiêu?</Bong>
        <Nguoi at={s(b, 8) + 8} x={1410} y={440} size={394} shirt={C.bad} look="curly" mood="happy" doi={[[w(b, 9, "từ"), "worried"]]} />
        <O x={620} y={400}><Pop at={s(b, 9)} kieu="roi" style={{ position: "relative" }}><Khoi w={700} h={220} c={C.bad} size={180}>+100%</Khoi></Pop></O>
        <O x={905} y={620} z={1} o={muot(f, s(b, 9) + 14, s(b, 9) + 24, 0, 1)}><Khoi w={130} h={210} c="#A8A29E" size={50}>1 → 2</Khoi></O>
        <div style={{ position: "absolute", left: 610, top: 612, width: 720, height: 224, overflow: "hidden", zIndex: 2, opacity: muot(f, s(b, 9) + 6, s(b, 9) + 14, 0, 1) }}>{[-1, 1].map((sg) => <div key={sg} style={{ position: "absolute", left: sg < 0 ? 0 : 360, top: 0, width: 360, height: 224, transform: `translateX(${sg * 290 * man}px)`, background: "repeating-linear-gradient(90deg,#7C3AED 0 30px,#6D28D9 30px 60px)", borderRadius: "0 0 14px 14px" }} />)}<div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 20, background: "#4C1D95" }} /></div>
      </Phase>
    </>
  );
};

/* ---------- 05. Đòn bẩy: điểm cân bằng nằm ở 4,5% chứ không phải 7% ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), X = (v: number) => 330 + (v - 4) * 205, by = 610;
  const nang = w(b, 6, "một"), truot = muot(f, w(b, 7, "bốn") - 22, w(b, 7, "bốn") + 14, 0, 1), px = X(7 + (50 / 1100 * 100 - 7) * truot);
  const goc = -13 * swing(f, nang + 12, 8, 60) * (1 - muot(truot, 0.55, 1, 0, 1)), D = 19;
  const gop = muot(f, w(b, 10, "gộp"), w(b, 10, "gộp") + 30, 0, 1), hien = muot(f, s(b, 8), s(b, 8) + 16, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 8) - 2}>
        <Title at={0} top={112} size={80}><Swap at={0} base={<>Bẫy âm thầm: <Acc c={C.bad}>bình quân phần trăm</Acc></>} steps={[[w(b, 7, "bốn"), <>Tỷ lệ hoàn thật: <Acc c={C.ok}>4,5%</Acc></>], [s(b, 6), <>Đặt <Acc>số đơn</Acc> lên thử</>], [s(b, 4), <>Chia đôi, ra <Acc c={C.bad}>7%</Acc> chứ gì?</>], [s(b, 2), <>Tỷ lệ hoàn <Acc>hai kênh</Acc></>]]} /></Title>
        <O x={0} y={0} t={`translateX(${px}px)`}><svg width={240} height={200} viewBox="0 0 240 200" style={{ position: "absolute", left: -120, top: by + 14 }}><path d="M120 0 L214 184 H26Z" fill="#78716C" /><path d="M120 0 L214 184 H140Z" fill="#1C1008" opacity={0.2} /><rect x={0} y={180} width={240} height={20} rx={8} fill="#57534E" /></svg></O>
        <O x={0} y={0} t={`rotate(${goc}deg)`} g={`${px}px ${by + 14}px`}>
          <div style={{ position: "absolute", left: X(4) - 190, top: by - 10, width: X(10) - X(4) + 380, height: 28, borderRadius: 12, background: "#C2813F", boxShadow: "inset 0 -9px 0 #A8662A" }} />
          {([[4, "Shopee", "4%", "#B45309", "#F59E0B", s(b, 2) + 4, 320, "1.000 đơn", nang], [10, "TikTok Shop", "10%", "#0369A1", "#38BDF8", s(b, 2) + 14, 101, "100 đơn", w(b, 6, "Tíc-tóc") + 6]] as const).map(([v, ten, tl, c, m, at, cao, don, a2]) => <React.Fragment key={ten}>
            <Pop at={at} kieu="roi" style={{ left: X(v) - 190, width: 380, top: by - 170, textAlign: "center" }}><div style={{ opacity: muot(f, a2 - 4, a2 + 6, 1, 0) }}><div style={chu(46, c)}>{ten}</div><Pop at={w(b, 3, v === 4 ? "bốn" : "mười")} style={{ position: "relative", ...chu(108, c) }}>{tl}</Pop></div></Pop>
            <Pop at={v === 4 ? 6 : 16} kieu="roi" style={{ left: X(v) - 95, top: by - 200 }}><div style={{ opacity: muot(f, s(b, 2) - 10, s(b, 2), 1, 0) }}><Khoi w={190} h={190} c={m} size={150}>%</Khoi></div></Pop>
            <Roi at={a2} x={X(v) - cao / 2} y={by - 10 - cao} cao={360}><Khoi w={cao} h={cao} c={m} size={cao > 200 ? 62 : 1}>{cao > 200 ? <span>{ten}<br />{tl}</span> : null}</Khoi></Roi>
            <Pop at={a2 + 10} style={{ left: X(v) - 190, width: 380, top: cao > 200 ? by - 10 - cao - 66 : by - 10 - cao - 164, textAlign: "center", ...chu(50, c) }}>{cao > 200 ? don : <>{ten} {tl}<br />{don}</>}</Pop></React.Fragment>)}
        </O>
        <Pop at={w(b, 4, "bảy")} style={{ left: 0, width: 300, top: by + 60, ...chu(100, C.bad) }}><div style={{ transform: `translateX(${X(7) + 130}px)`, opacity: muot(truot, 0, 0.4, 1, 0) }}>7%?</div></Pop>
        <Pop at={w(b, 7, "bốn") + 8} style={{ left: px + 130, top: by + 60, ...chu(110, C.ok) }}>4,5%</Pop>
        <O x={0} y={0} o={muot(truot, 0, 0.35, 1, 0)}><Dau at={s(b, 5)} x={X(7) - 420} y={by + 60} size={92} goc={-8}>sai</Dau></O>
        <Note at={0} top={858}>số đơn giả sử · khối và điểm tựa đúng tỷ lệ</Note>
      </Phase>
      <Phase from={s(b, 8)}>
        <Title at={s(b, 8)} top={112} size={80}><Swap at={s(b, 8)} base={<>Hai cái nền <Acc>to nhỏ khác nhau</Acc></>} steps={[[s(b, 10), <>Gộp đúng: <Acc c={C.ok}>tính theo nền</Acc></>], [s(b, 9), <>Chia đều là <Acc c={C.bad}>coi như ngang nhau</Acc></>]]} /></Title>
        <svg width={1920} height={860} style={{ position: "absolute", opacity: hien }}>{Array.from({ length: 1000 }, (_, i) => { const c = Math.floor(i / 20), r = i % 20, do_ = i % 25 === 7; return <circle key={i} cx={130 + c * D * 1.13} cy={300 + r * D * 1.13} r={8.6} fill={do_ ? C.bad : "#FBBF24"} />; })}
          <g transform={`translate(${340 * (1 - gop)} 0)`}>{Array.from({ length: 100 }, (_, i) => { const c = Math.floor(i / 20), r = i % 20, do_ = i % 10 === 4; return <circle key={i} cx={130 + (50 + c) * D * 1.13 + 5} cy={300 + r * D * 1.13} r={8.6} fill={do_ ? C.bad : "#38BDF8"} />; })}</g></svg>
        <Pop at={s(b, 8) + 6} style={{ left: 120, width: 1080, top: 224, textAlign: "center", ...chu(52, "#B45309") }}>Shopee: 1.000 đơn</Pop>
        <Pop at={s(b, 8) + 10} style={{ left: 1320, width: 560, top: 224, textAlign: "center", ...chu(52, "#0369A1") }}><span style={{ opacity: 1 - gop }}>TikTok Shop: 100</span></Pop>
        <Pop at={s(b, 9) + 6} kieu="xoay" style={{ left: 1290, top: 400, ...chu(200, C.bad) }}><div style={{ opacity: 1 - gop }}>=</div></Pop>
        <Pop at={s(b, 9) + 14} style={{ left: 1700, top: 446, ...chu(130, C.bad) }}><div style={{ opacity: 1 - gop }}>?</div></Pop>
        <Pop at={w(b, 10, "gộp") + 26} style={{ left: 1390, top: 420, ...chu(150, C.ok) }}>4,5%</Pop>
        <Pop at={w(b, 10, "gộp") + 14} style={{ left: 120, width: 1200, top: 750, textAlign: "center", ...chu(74) }}><span style={{ color: C.bad }}>50 đơn hoàn</span> trên 1.100 đơn</Pop>
        <Note at={s(b, 8)} top={858}>mỗi chấm một đơn · chấm đỏ là đơn hoàn · số giả sử</Note>
      </Phase>
    </>
  );
};

/* ---------- 05b. Semanio (lời mới, chưa thu voice) ---------- */
const B05b: React.FC = () => {
  const b = "05b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Cái nền nằm ngay trong định nghĩa chỉ số</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 260, top: 180, width: 700 }}>
          <AppWindow title="Metric" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ font: `700 38px ${FONT}`, color: C.accInk }}>◆ Tỷ lệ hoàn</div>
              <div style={{ font: `500 24px ${FONT}`, color: C.ink3, marginTop: 14 }}>Mẫu công thức</div>
              <div style={{ font: `700 30px ${FONT}` }}>Tỷ lệ · A ÷ B</div>
              <div style={{ font: `600 26px ${MONO}`, marginTop: 14 }}>A = SUM(don_hoan)</div>
              <div style={{ font: `600 26px ${MONO}` }}>B = SUM(don_hang)</div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1040, top: 200, width: 640 }}>
          <Card style={{ padding: 32 }}>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>Gộp hai kênh</div>
            <div style={{ font: `700 38px ${MONO}`, margin: "14px 0", color: C.ok }}>(40+10) ÷ (1.000+100)</div>
            <div style={{ font: `800 60px ${DISPLAY}`, color: C.ok }}>= 4,5% ✓</div>
            <Pop at={w(b, 2, "trung")} style={{ position: "relative", font: `600 30px ${FONT}`, color: C.ink3, marginTop: 14 }}><Strike at={w(b, 2, "trung") + 20}>(4% + 10%) ÷ 2 = 7%</Strike></Pop>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Mid at={s(b, 3)} top={190} size={40}>Tách tên từ đầu: con số <Acc>đứng trên nền nào</Acc></Mid>
        {[["Chênh lệch", "A − B", "điểm / đơn vị gốc", SKY], ["Tăng trưởng %", "A ÷ B − 1", "so với nền B", C.acc], ["Tỷ lệ", "A ÷ B", "trên nền B", EMERALD]].map(([n, fm, note, c], i) => (
          <Pop key={n} at={s(b, 3, 0.6 + i * 0.5)} style={{ left: 240 + i * 500, top: 320, width: 440 }}>
            <Card style={{ padding: 30, textAlign: "center" }}>
              <div style={{ font: `700 34px ${FONT}`, color: c }}>{n}</div>
              <div style={{ font: `700 40px ${MONO}`, margin: "12px 0" }}>{fm}</div>
              <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>{note}</div>
            </Card>
          </Pop>
        ))}
      </Phase>
    </>
  );
};

/* ---------- 06. Phần trăm luôn đứng trên một cái nền + outro ---------- */
const Kim: React.FC<{ day: number }> = ({ day }) => <svg width={980} height={220} viewBox="0 0 980 220" style={{ overflow: "visible" }}><path d="M800 110 H976" stroke="#94A3B8" strokeWidth={12} strokeLinecap="round" /><rect x={762} y={80} width={50} height={60} rx={10} fill="#64748B" /><rect x={230} y={40} width={540} height={140} rx={26} fill="#E0F2FE" stroke="#94A3B8" strokeWidth={10} /><rect x={242 + 300 * day} y={50} width={518 - 300 * day} height={120} rx={14} fill={EMERALD} /><rect x={242 + 300 * day} y={128} width={518 - 300 * day} height={42} rx={14} fill="#1C1008" opacity={0.13} /><rect x={250} y={54} width={500} height={18} rx={9} fill="#fff" opacity={0.5} /><g transform={`translate(${300 * day} 0)`}><rect x={-10} y={92} width={244} height={36} rx={8} fill="#94A3B8" /><rect x={226} y={48} width={28} height={124} rx={10} fill="#44403C" /><rect x={-34} y={36} width={34} height={148} rx={14} fill="#64748B" /></g></svg>;
const B06: React.FC = () => {
  const b = "06", f = useCurrentFrame(), nen = muot(f, s(b, 2), s(b, 2) + 22, 0, 1), an = muot(f, w(b, 3, "giấu"), w(b, 3, "giấu") + 20, 0, 1), lao = (1 - nen) * (Math.sin(f / 5) * 9 * muot(f, s(b, 1), s(b, 1) + 14, 0, 1));
  const tiem = muot(f, s(b, 4, 0.4), s(b, 4, 1.2), 0, 1), day = muot(f, s(b, 4, 1.3), s(b, 4, 2.8), 0, 1), di = muot(f, s(b, 8, 0.3), s(b, 8, 2.6), 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Title at={2} top={112} size={78}><Swap at={2} base="Nói cho gọn" steps={[[s(b, 3), <>Giấu nền đi, <Acc c={C.bad}>dễ lừa nhất</Acc></>], [s(b, 2), <>Luôn dính vào <Acc>một cái nền</Acc></>], [s(b, 1), <>Phần trăm <Acc>không đứng một mình</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        <O x={760} y={280} t={`translateY(${60 * (1 - nen) }px) rotate(${lao}deg)`} g="50% 100%"><Pop at={0} kieu="roi" style={{ position: "relative" }}><Khoi w={400} h={370} c={C.acc} size={330}>%</Khoi></Pop></O>
        <O x={0} y={0} t={`translate(${-900 + 1460 * nen}px, 650px)`} o={1 - 0.94 * an}><Khoi w={800} h={184} c="#78716C" size={120}>cái nền</Khoi></O>
        <Pop at={w(b, 3, "đánh") - 4} style={{ left: 768, top: 292, zIndex: 4 }}><Icon name="mask" size={384} color="#44403C" /></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Title at={s(b, 4)} top={112} size={78}>Vắc-xin: <Acc c={C.ok}>ghi cả hai số gốc</Acc></Title>
        <Pop at={s(b, 4)} kieu="roi" style={{ left: 980, top: 236 }}><Giay w={820} h={600}><div style={{ marginTop: -40, ...chu(54, C.ink2) }}>Tỷ lệ chốt</div>
          <Pop at={s(b, 4) + 14} style={{ position: "relative", marginTop: 26, ...chu(124) }}><Tan moc={[w(b, 5, "mười") - 2]}><span style={{ color: "#D6D3D1" }}>…% → …%</span><span>18% → 22%</span></Tan></Pop>
          <Pop at={w(b, 5, "cộng")} style={{ position: "relative", marginTop: 30 }}><Khoi w={630} h={120} c={SKY} size={78}>+4 điểm</Khoi></Pop>
          <Pop at={w(b, 5, "hay")} style={{ position: "relative", marginTop: 20 }}><Khoi w={630} h={120} c={C.acc} size={78}>+22%</Khoi></Pop></Giay></Pop>
        <O x={0} y={0} t={`translate(${-900 + 940 * tiem}px, 430px)`}><Kim day={day} /></O>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 9) - 2}>
        <Title at={s(b, 6)} top={112} size={78}><Swap at={s(b, 6)} base={<>Gặp phần trăm, <Acc>hỏi luôn</Acc></>} steps={[[s(b, 8), <>Bạn đi trước <Acc c={C.ok}>phần lớn người đọc</Acc></>], [s(b, 7), <>Đứng trên <Acc>nền nào</Acc>?</>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        <O x={0} y={0} o={muot(f, s(b, 8) - 4, s(b, 8) + 10, 1, 0)}>
          <Pop at={s(b, 6) + 4} kieu="roi" style={{ left: 1070, top: 260 }}><Khoi w={560} h={300} c={C.acc} size={230}>22%</Khoi></Pop>
          <Pop at={s(b, 6) + 10} kieu="moc" style={{ left: 1150, top: 560 }}><Khoi w={400} h={276} c="#A8A29E" size={200}>?</Khoi></Pop>
          <Di a={s(b, 7)} b={s(b, 7) + 22} x0={620} y0={250} x1={1160} y1={500} an z={5}><Lup size={440} /></Di>
        </O>
        <O x={0} y={0} o={muot(f, s(b, 8), s(b, 8) + 12, 0, 1)}><O x={130} y={440}><Dam n={36} cot={12} o={100} mau={() => "#C9C4BF"} /></O></O>
        <O x={0} y={0} z={4} t={`translate(${220 + 1140 * di}px, ${430 - Math.abs(Math.sin(di * 22)) * 14 * (di < 1 ? 1 : 0)}px)`}><Nguoi at={s(b, 6) + 6} x={0} y={0} size={404} shirt={SKY} look="glasses" doi={[[s(b, 8), "happy"]]} /></O>
      </Phase>
      <Phase from={s(b, 9)}>
        <OutroCard at={s(b, 9)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "% vs điểm %" },
  "02": { S: B02 },
  "03": { S: B03 },
  "04": { S: B04 },
  "05": { S: B05 },
  "05b": { S: B05b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "06": { S: B06 },
};
const LV = makeLongVideo(TM, BEATS, SCENES, FIX);
export const TOTAL_PHANTRAM = LV.total;
export const LongPhanTram = LV.Video;
