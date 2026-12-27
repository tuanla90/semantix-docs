import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Strike, Swap, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, muot, swing, nay,
} from "./longkit";
import { Icon, Person } from "./illus";
import { XeTai, Cay } from "./hinh";
import { May, Bien, Bong, Cua, Dam, Dat, Dau, Di, Gio, Lac, Lup, Roi, Sach, Ten, Thung, Xu } from "./vat";
import { Khi, ti } from "./mem";
import { Chu, Dau0, Ng } from "./LongGoodhart";
import TJ from "../../videos/7-cau-hoi-sai-voi-ai/timings.json";
import BJ from "../../videos/7-cau-hoi-sai-voi-ai/beats.json";

/* BẢN DÀI "7 câu hỏi sai khiến AI trả lời lệch" (slug 7-cau-hoi-sai-voi-ai). Kịch bản mới viết từ blog,
   CHƯA thu voice: timings ước lượng. Tình huống & con số đều minh hoạ.
   Beat 04b: vi/studio/metrics.md, vi/user-guide/04-metrics.md (Synonyms), vi/studio/ai-assistants.md (Personality). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "7-cau-hoi-sai-voi-ai");
joinPhrase(TM, ["một", "tỷ", "tám", "trăm", "bốn", "mươi", "triệu,"], "1,84 tỷ,");
joinPhrase(TM, ["bốn", "trăm", "triệu"], "400 triệu");

/* ---------- đồ dùng riêng của bài ---------- */
const DAT0 = 836;
const TO = (size: number, c: string = C.ink): React.CSSProperties => ({ font: `800 ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.035em", color: c });
type RM = "ok" | "sad" | "blank";
/** 7 chấm tiến độ ở đầu khung */
const Dots: React.FC<{ cur: number }> = ({ cur }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 44, display: "flex", justifyContent: "center", gap: 14 }}>
    {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ width: i === cur ? 64 : 38, height: 38, borderRadius: 99, display: "grid", placeItems: "center", font: `800 22px ${FONT}`, background: i < cur ? "#D6D3D1" : i === cur ? C.acc : "#EDEAE7", color: i === cur ? "#fff" : C.ink2 }}>{i + 1}</div>)}
  </div>
);
const Loi: React.FC<{ n: number; at: number; ten: React.ReactNode; steps?: [number, React.ReactNode][] }> = ({ n, at, ten, steps }) => <><Dots cur={n - 1} /><Dau0 at={at} size={80} top={104} base={<><Acc c={C.bad}>Lỗi {n}:</Acc> {ten}</>} steps={steps} /></>;
/** máy AI đổi nét mặt mềm, mọc lên ở mốc at; lac = các mốc lắc đầu */
const Ro: React.FC<{ at: number; x: number; y?: number; size?: number; moc?: [number, RM][]; mood?: RM; c?: string; z?: number; children?: React.ReactNode }> = ({ at, x, y, size = 380, moc = [], mood = "ok", c = SLATE, z, children }) => {
  const f = useCurrentFrame(), i = moc.filter(([a]) => f >= a).length, cu = i > 1 ? moc[i - 2][1] : mood, moi = i ? moc[i - 1][1] : mood, k = i ? ti(f, moc[i - 1][0]) : 1, g = i ? moc[i - 1][0] : 0, r = f - g, q = i ? Math.sin(r / 4) * 5 * Math.max(0, 1 - r / 44) : 0;
  return <Pop at={at} kieu="moc" style={{ left: x, top: y ?? DAT0 - size * 0.955, width: size, height: size, zIndex: z }}><div style={{ position: "absolute", inset: 0, transform: `rotate(${q}deg)`, transformOrigin: "50% 95%" }}>{k < 1 && <div style={{ position: "absolute", inset: 0 }}><May size={size} mood={cu} c={c} /></div>}<div style={{ position: "absolute", inset: 0, opacity: k }}><May size={size} mood={moi} c={c} /></div>{children}</div></Pop>;
};
/** chữ gõ từng ký tự, giữ chỗ sẵn nên khung không giãn */
const Go: React.FC<{ at: number; toi: number; children: string }> = ({ at, toi, children }) => { const f = useCurrentFrame(), n = Math.round(muot(f, at, toi, 0, children.length)); return <>{children.slice(0, n)}<span style={{ opacity: 0 }}>{children.slice(n)}</span></>; };
/** cục giấy vo */
const Vo: React.FC<{ size?: number }> = ({ size = 110 }) => <svg width={size} height={size} viewBox="0 0 110 110" style={{ display: "block", overflow: "visible" }}><path d="M20 34 L46 10 L78 14 L100 42 L94 80 L64 102 L28 94 L8 62Z" fill="#EDE8E0" /><path d="M78 14 L100 42 L94 80 L64 102 L70 60Z" fill="#1C1008" opacity={0.13} /><path d="M20 34 L48 44 L46 10 M48 44 L70 60 L78 14 M48 44 L28 94 M70 60 L64 102 M8 62 L48 44" stroke="#B8AFA3" strokeWidth={3.5} fill="none" strokeLinejoin="round" /></svg>;
const May0: React.FC<{ w: number; o?: number }> = ({ w: W, o = 0.9 }) => <svg width={W} height={W * 0.5} viewBox="0 0 200 100" style={{ display: "block", overflow: "visible", opacity: o }}><path d="M30 92 Q2 90 6 64 Q10 44 34 46 Q38 16 72 16 Q98 14 108 36 Q124 22 144 32 Q160 40 160 54 Q194 52 194 74 Q192 92 168 92Z" fill="#CBD5E1" /><path d="M30 92 Q2 90 6 64 Q10 78 40 78 H166 Q188 78 194 70 Q194 92 168 92Z" fill="#94A3B8" opacity={0.5} /></svg>;
const ToTien: React.FC<{ w?: number }> = ({ w: W = 320 }) => <svg width={W} height={W * 0.17} viewBox="0 0 320 54" style={{ display: "block", overflow: "visible" }}><path d="M16 0 H304 L320 30 H0Z" fill="#4ADE80" /><path d="M0 30 H320 V52 H0Z" fill="#15803D" /><path d="M0 36 H320 M0 44 H320" stroke="#fff" strokeWidth={2.5} opacity={0.35} /><path d="M128 0 H192 L198 30 V52 H122 V30Z" fill="#FDE68A" /><path d="M122 30 H198 V52 H122Z" fill="#D97706" opacity={0.35} /></svg>;
const Bom: React.FC<{ size?: number; f: number }> = ({ size = 300, f }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><circle cx={92} cy={122} r={70} fill="#292524" /><path d="M150 84 A70 70 0 0 1 60 184 Q140 178 150 84Z" fill="#000" opacity={0.35} /><path d="M46 104 Q54 76 80 68" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.5} /><path d="M118 48 L148 66 L136 84 L108 66Z" fill="#57534E" /><path d="M134 58 Q150 20 180 34" stroke="#B98350" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform={`translate(182 34) scale(${1 + 0.16 * Math.sin(f / 2.3)})`}>{[0, 45, 90, 135].map((a) => <path key={a} d="M-24 0 H24" transform={`rotate(${a + f * 3})`} stroke={a % 90 ? "#FBBF24" : "#F97316"} strokeWidth={8} strokeLinecap="round" />)}<circle r={10} fill="#FEF3C7" /></g></svg>;
const XucXac: React.FC<{ size?: number; n: number; c?: string }> = ({ size = 150, n, c = C.bad }) => { const P: Record<number, [number, number][]> = { 2: [[32, 32], [88, 88]], 3: [[30, 30], [60, 60], [90, 90]], 5: [[32, 32], [88, 32], [60, 60], [32, 88], [88, 88]], 6: [[34, 28], [86, 28], [34, 60], [86, 60], [34, 92], [86, 92]] }; return <svg width={size} height={size} viewBox="0 0 120 120" style={{ display: "block", overflow: "visible" }}><rect x={4} y={4} width={112} height={112} rx={24} fill={c} /><path d="M4 84 Q60 104 116 84 V92 a24 24 0 0 1 -24 24 H28 a24 24 0 0 1 -24 -24Z" fill="#1C1008" opacity={0.17} /><path d="M20 26 Q22 16 34 15 H70" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.45} />{(P[n] ?? P[5]).map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={10.5} fill="#fff" />)}</svg>; };
/** lịch treo tường: sang(i) = độ tô của ngày i (0..1) */
const Lich: React.FC<{ w?: number; ten: string; c?: string; sang?: (i: number) => number; children?: React.ReactNode }> = ({ w: W = 700, ten, c = C.acc, sang = () => 0, children }) => { const o = (W - 60) / 7; return <div style={{ position: "relative", width: W, background: "#fff", borderRadius: 30, boxShadow: "0 18px 40px -18px rgba(0,0,0,.35)" }}><div style={{ height: 96, borderRadius: "30px 30px 0 0", background: c, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.14)", textAlign: "center", ...TO(58, "#fff"), lineHeight: "90px" }}>{ten}</div>{[0.22, 0.78].map((k) => <div key={k} style={{ position: "absolute", left: W * k - 9, top: -22, width: 18, height: 54, borderRadius: 9, background: "#A8A29E" }} />)}<div style={{ position: "relative", height: o * 0.8 * 5 + 40 }}>{Array.from({ length: 30 }, (_, i) => <div key={i} style={{ position: "absolute", left: 34 + (i % 7) * o, top: 22 + Math.floor(i / 7) * o * 0.8, width: o - 8, height: o * 0.8 - 8, borderRadius: 12, background: `color-mix(in srgb, ${EMERALD} ${Math.round(sang(i) * 100)}%, #F1EFEC)`, display: "grid", placeItems: "center", ...TO(o * 0.38, sang(i) > 0.5 ? "#fff" : "#78716C") }}>{i + 1}</div>)}</div>{children}</div>; };

/* ---------- 00. 1,84 tỷ · lệch 400 triệu · hỏi rác nhận rác ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), dot = w(b, 5, "dốt"), so = w(b, 1, "1,84");
  const ve = muot(f, t2, t2 + 24, 0, 1), roiMu = Math.max(0, f - dot), rung = f > t3 && f < t4 ? Math.sin(f * 1.7) * 4 * (Math.sin((f - t3) / 9) > 0 ? 1 : 0) * muot(f, t3, t3 + 60, 1, 0) : 0;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Ng at={0} x={110} size={480} shirt={SKY} look="bob" mood="neutral" moc={[[so + 8, "happy"]]} raise={f > t2 + 10} />
        <Ro at={3} x={1360} size={470} moc={[]} />
        <Bong at={4} x={420} y={170} size={64}><Go at={8} toi={w(b, 0, "nhiêu") + 6}>Doanh thu tháng này bao nhiêu?</Go></Bong>
        <Pop at={so} kieu="xoay" style={{ left: 700, top: 440, zIndex: 5 }}><div style={{ transform: `translate(${-520 * ve}px, ${128 * ve}px) scale(${1 - 0.52 * ve})`, transformOrigin: "50% 50%", width: 620, height: 270, boxSizing: "border-box", background: "#fff", border: `10px solid ${EMERALD}`, borderRadius: 44, display: "grid", placeItems: "center", ...TO(170, "#047857"), boxShadow: "0 20px 44px -20px rgba(0,0,0,.35)" }}>1,84 tỷ</div></Pop>
        <Khi tu={w(b, 1, "gọn")} den={t2 + 2}>{[[690, 410], [1330, 430], [1300, 720], [720, 730]].map(([x, y], i) => <svg key={i} width={70} height={70} viewBox="0 0 70 70" style={{ position: "absolute", left: x - 35, top: y - 35, transform: `scale(${0.8 + 0.3 * Math.sin(f / 5 + i * 1.7)}) rotate(${f + i * 20}deg)` }}><path d="M35 0 Q38 32 70 35 Q38 38 35 70 Q32 38 0 35 Q32 32 35 0Z" fill="#FBBF24" /></svg>)}</Khi>
        <Khi tu={t2 - 2}><Chu at={t2} x={1010} y={440} w={760} size={120}>mang đi<br /><Acc>báo cáo</Acc></Chu></Khi>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 100, borderRadius: 34, background: "linear-gradient(#1E1B4B,#3B3486)", overflow: "hidden" }}><svg width={1720} height={736}>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 211) % 1700} cy={(i * 97) % 420 + 20} r={3 + (i % 3)} fill="#fff" opacity={0.45 + 0.35 * Math.sin(f / 14 + i)} />)}<circle cx={1500} cy={130} r={70} fill="#FDE68A" /><circle cx={1530} cy={112} r={60} fill="#292460" /></svg></div>
        <Ng at={t3} x={190} size={470} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 3, "lệch"), "worried"]]} />
        <Pop at={t3 + 2} kieu="moc" style={{ left: 800, top: 150 }}><div style={{ transform: `translateX(${rung}px) rotate(${rung * 0.5}deg)`, width: 500, height: 686, boxSizing: "border-box", borderRadius: "54px 54px 0 0", background: "#0C0A09", padding: "20px 20px 0" }}><div style={{ width: 460, height: 666, borderRadius: "38px 38px 0 0", background: "#EEF2FF", padding: 26, boxSizing: "border-box" }}><div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 20 }}><div style={{ width: 92, height: 92, borderRadius: 46, background: "#C7D2FE", overflow: "hidden" }}><Person size={92} shirt={C.acc} look="bun" mood="blank" /></div><div style={TO(46)}>Kế toán</div></div>
          <Pop at={w(b, 3, "sao")} kieu="xoay" style={{ position: "relative" }}><div style={{ background: "#fff", borderRadius: "30px 30px 30px 8px", padding: "24px 28px", ...TO(48), lineHeight: 1.28 }}>Sao số chị đưa lệch <span style={{ color: C.bad, fontSize: 74, display: "block", letterSpacing: "-.04em" }}>400 triệu</span> so với sổ?</div></Pop></div></div></Pop>
        <Ro at={t4 - 4} x={1370} size={390} mood="blank" />
        <Bong at={t4 + 2} x={380} y={190} size={58} c={C.bad}>AI này dở rồi!</Bong>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* gỡ mũ "dốt": lỗi nằm ở câu hỏi mù mờ */}
      <Phase from={t5} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>AI trả lời sai vì nó dốt?</>} steps={[[t7, <>Hỏi rác, <Acc c={C.bad}>nhận về rác</Acc></>], [t6, <>Vì câu hỏi <Acc c="#475569">mơ hồ</Acc></>]]} />
        <Ro at={t5} x={735} size={450} mood="sad" moc={[[dot + 6, "ok"], [w(b, 6, "mơ"), "blank"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t5 + 8) * muot(f, dot + 22, dot + 34, 1, 0), transform: `translate(${840 + roiMu * 11}px, ${228 - roiMu * 9 + roiMu * roiMu * 0.8}px) rotate(${roiMu * 7}deg)` }}><svg width={240} height={230} viewBox="0 0 240 230" style={{ display: "block" }}><path d="M120 4 L222 206 Q120 244 18 206Z" fill="#FBBF24" /><path d="M120 4 L222 206 Q180 222 150 224Z" fill="#1C1008" opacity={0.15} /><text x={118} y={176} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}` }} fill="#7C2D12">DỐT</text></svg></div>
        {/* câu hỏi chìm trong sương */}
        <Khi tu={t6 - 2} den={t7 + 4}><Pop at={t6} kieu="roi" style={{ left: 140, top: 400 }}><div style={{ width: 500, height: 320, boxSizing: "border-box", background: "#fff", border: "5px solid #D6D3D1", borderRadius: 28, display: "grid", placeItems: "center", textAlign: "center", ...TO(74) }}><span style={{ filter: `blur(${5 * ti(f, w(b, 6, "câu"), 16)}px)` }}>Doanh thu<br />bao nhiêu?</span></div></Pop>{[[70, 560, 400], [320, 480, 420], [150, 680, 460]].map(([x, y, W], i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, w(b, 6, "câu") + i * 4, 14), transform: `translate(${x + Math.sin(f / 22 + i * 2) * 22}px, ${y - 60}px)` }}><May0 w={W} o={0.86} /></div>)}<Chu at={w(b, 6, "lệch")} x={1520} y={490} w={520} size={96} c={C.bad}>trả lời<br />lệch</Chu></Khi>
        {/* giấy vụn vào, giấy vụn ra */}
        {[0, 1, 2, 3, 4].map((i) => { const at = t7 - 2 + i * 7, u = Math.min(1, Math.max(0, (f - at) / 15)), v = Math.min(1, Math.max(0, (f - at - 21) / 16)), X = v > 0 ? 1130 + (1300 + (i % 3) * 170 - 1130) * v : 150 + i * 36 + (770 - 150 - i * 36) * u, Y = v > 0 ? 560 + ((i < 3 ? DAT0 - 126 : DAT0 - 226) - 560) * v * v - Math.sin(v * Math.PI) * 120 : 700 - 130 * u - Math.sin(u * Math.PI) * 190; return f < at - 4 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: v > 0 ? 3 : 0, opacity: ti(f, at - 4, 5) * (u >= 1 && v === 0 ? 0 : u > 0.85 && v === 0 ? (1 - u) * 6.6 : v > 0 ? Math.min(1, v * 6) : 1), transform: `translate(${X}px, ${Y}px) rotate(${(u + v) * 260}deg)` }}><Vo size={130} /></div>; })}
      </Phase>
      {/* bảy bậc đá qua suối */}
      <Phase from={t8}>
        <Dau0 at={t8} size={88} base={<>Hỏi đúng: <Acc c="#047857">học trong vài phút</Acc></>} steps={[[t9, <><Acc c={C.bad}>7 lỗi</Acc> hay gặp nhất</>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t8) }}><path d="M100 700 H1820 V836 H100Z" fill="#7DD3FC" />{[0, 1, 2].map((i) => <path key={i} d={"M" + Array.from({ length: 87 }, (_, j) => `${100 + j * 20} ${(732 + i * 36 + Math.sin(j * 0.55 + f / 11 + i * 2) * 6).toFixed(1)}`).join(" L")} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />)}<path d="M100 640 H400 Q440 640 436 700 L420 836 H100Z" fill="#6BAF7A" /><path d="M100 640 H400 Q440 640 438 672 H100Z" fill="#8FCB9B" /></svg>
        <Ng at={t8} x={130} y={640 - 340} size={340} shirt={SKY} look="bob" mood="happy" />
        <Khi den={t9 + 2}><Pop at={t8 + 6} kieu="roi" style={{ left: 760, top: 240 }}><Icon name="stopwatch" size={430} color={EMERALD} /></Pop><Chu at={w(b, 8, "vài")} x={1500} y={380} w={620} size={120} c="#047857">vài phút</Chu></Khi>
        {Array.from({ length: 7 }, (_, i) => { const at = t9 + 4 + i * 5, k = swing(f, at, 11, 120), x = 470 + i * 196, y = 640 - (i % 2) * 74; return f < at ? null : <div key={i} style={{ position: "absolute", left: x, top: y, opacity: ti(f, at, 4), transform: `translateY(${(1 - k) * 260}px)` }}><svg width={182} height={196} viewBox="0 0 182 196" style={{ display: "block", overflow: "visible" }}><path d="M12 34 Q20 6 91 6 Q162 6 170 34 L160 150 Q91 190 22 150Z" fill="#A8A29E" /><path d="M112 8 Q162 10 170 34 L160 150 Q140 170 104 176 Q140 90 112 8Z" fill="#1C1008" opacity={0.15} /><ellipse cx={91} cy={36} rx={79} ry={29} fill="#D6D3D1" /><text x={91} y={132} textAnchor="middle" style={{ font: `800 88px ${DISPLAY}` }} fill="#fff">{i + 1}</text></svg></div>; })}
      </Phase>
    </>
  );
};

/* ---------- 01. Lỗi 1: tờ lịch · Lỗi 2: khung ảnh trống ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11);
  const tron = w(b, 2, "trọn"), dauT = w(b, 2, "đầu") - 4, sang = (i: number) => ti(f, tron + i * 0.4, 8) * (i < 15 ? 1 : muot(f, dauT, dauT + 10, 1, 0)), xe = muot(f, t3 + 16, w(b, 3, "giao") + 14, 560, 1080), xanh = w(b, 10, "ba");
  const G1 = 790, G2 = 1236;
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Dat y={DAT0} />
        <Loi n={1} at={0} ten="thiếu mốc thời gian" steps={[[t5, <>Có mốc so, mới biết <Acc c="#047857">tốt hay xấu</Acc></>], [t4, <>Hỏi lại: <Acc c="#047857">kỳ nào, so với kỳ nào</Acc></>], [t3, <>Theo <Acc c={C.bad}>ngày nào?</Acc></>], [t2, <>Trọn tháng, hay <Acc c={C.bad}>tới hôm nay?</Acc></>]]} />
        <Khi den={t3 + 2} d={9}>
          <Ng at={2} x={110} size={400} shirt={SKY} look="bob" mood="neutral" />
          <Pop at={4} kieu="treo" style={{ left: 680, top: 270 }}><Lich w={680} ten="Tháng 6" sang={sang}><div style={{ position: "absolute", left: 130, top: 264, opacity: ti(f, dauT + 4), transform: `translateY(${-nay(f, dauT + 4, 8) * 160}px)`, width: 330 }}><div style={{ display: "inline-block", background: C.bad, color: "#fff", borderRadius: 16, padding: "6px 22px", ...TO(44, "#fff") }}>hôm nay</div></div></Lich></Pop>
          <Bong at={t1} x={110} y={270} size={44}>Doanh thu bao nhiêu?</Bong>
          <Ro at={6} x={1410} size={400} moc={[[t1 + 14, "blank"]]} />
        </Khi>
        {/* ngày đặt và ngày giao là hai ngày khác nhau */}
        <Khi tu={t3} den={t4 + 2} d={9}>
          <Pop at={t3 + 2} kieu="moc" style={{ left: 150, top: DAT0 - 380 }}><div style={{ position: "relative", width: 300, height: 380 }}><Icon name="phoneLive" size={380} style={{ position: "absolute", left: -40 }} /></div></Pop>
          <Pop at={t3 + 6} kieu="moc" style={{ left: 1500, top: DAT0 - 440 }}><svg width={310} height={440} viewBox="0 0 310 440"><path d="M155 6 L304 150 H6Z" fill="#DC2626" /><path d="M155 6 L304 150 H155Z" fill="#1C1008" opacity={0.15} /><rect x={34} y={148} width={242} height={292} fill="#FBE9D0" /><rect x={196} y={148} width={80} height={292} fill="#1C1008" opacity={0.09} /><rect x={104} y={250} width={104} height={190} rx={6} fill="#B45309" /><circle cx={188} cy={350} r={8} fill="#FDE68A" /></svg></Pop>
          <div style={{ position: "absolute", left: 0, top: DAT0 - 234, opacity: ti(f, t3 + 8), transform: `translateX(${xe}px)` }}><XeTai size={450} lan={xe} /></div>
          <Pop at={w(b, 3, "đặt")} kieu="xoay" style={{ left: 120, top: 270 }}><div style={{ background: SKY, borderRadius: 24, padding: "12px 34px", ...TO(76, "#fff") }}>ngày đặt</div></Pop>
          <Pop at={w(b, 3, "giao")} kieu="xoay" style={{ left: 1390, top: 250 }}><div style={{ background: AMBER, borderRadius: 24, padding: "12px 34px", ...TO(76, "#3B1D04") }}>ngày giao</div></Pop>
          <Ten at={w(b, 3, "hay")} d="M560 330 H1340" net={12} c="#A8A29E" />
        </Khi>
        {/* hai tháng đặt cạnh nhau */}
        <Khi tu={t4} d={9}>
          {([["Tháng 5", 330, "#A8A29E", w(b, 4, "năm"), 300], ["Tháng 6", 800, EMERALD, w(b, 4, "sáu"), 390]] as [string, number, string, number, number][]).map(([ten, x, c, at, H]) => <React.Fragment key={ten}><div style={{ position: "absolute", left: x, top: DAT0 - H, width: 380, height: H, background: c, borderRadius: "20px 20px 0 0", transform: `scaleY(${Math.max(0, swing(f, at + 6, 11, 110))})`, transformOrigin: "50% 100%", boxShadow: "inset -46px 0 0 rgba(28,16,8,.1)" }} /><Pop at={at} kieu="treo" style={{ left: x, top: DAT0 - H - 116, width: 380 }}><div style={{ background: "#fff", border: `7px solid ${c}`, borderRadius: 24, textAlign: "center", padding: "8px 0", ...TO(64) }}>{ten}</div></Pop><Pop at={w(b, 4, "giao") - 6 + (x > 500 ? 5 : 0)} kieu="roi" style={{ left: x + 55, top: DAT0 - 156 }}><XeTai size={270} /></Pop></React.Fragment>)}
          <Ten at={t5 + 6} d="M520 396 Q590 262 772 318" c="#047857" net={12} />
          <Ro at={t4 + 2} x={1350} size={440} moc={[]} /><Pop at={w(b, 5, "tốt") - 4} kieu="xoay" style={{ left: 1300, top: 250 }}><div style={{ display: "flex", gap: 20 }}><div style={{ background: "#D1FAE5", borderRadius: 24, padding: "10px 30px", ...TO(64, "#047857") }}>tốt?</div><div style={{ background: "#FEE2E2", borderRadius: 24, padding: "10px 30px", ...TO(64, C.bad) }}>xấu?</div></div></Pop>
          <Note at={t4 + 6} top={862}>cột minh hoạ</Note>
        </Khi>
      </Phase>
      <Phase from={t6} to={t10 - 2}>
        <Dat y={DAT0} />
        <Loi n={2} at={t6} ten="khái niệm mơ hồ" steps={[[t8, <>“<Acc c={C.bad}>Khách tốt</Acc>” là ai?</>]]} />
        <Khi den={t8} d={9}><Ng at={t6 + 2} x={110} size={460} shirt={SKY} look="bob" mood="neutral" /><Bong at={t7} x={430} y={250} size={64}>“Khách tốt” là ai?</Bong><Ro at={t6 + 6} x={1330} size={460} moc={[[w(b, 7, "ai") + 4, "blank"]]} /></Khi>
        {([[130, "Với bạn", t8, "#FDE68A"], [990, "Với AI", t9, "#E2E8F0"]] as [number, string, number, string][]).map(([x, ten, at, nen], i) => <React.Fragment key={ten}><Pop at={t8 + i * 6} kieu="treo" style={{ left: x, top: 330 }}><div style={{ position: "relative", width: 800, height: 500, boxSizing: "border-box", border: "26px solid #B98350", borderRadius: 20, background: `color-mix(in srgb, ${nen} ${Math.round(100 * ti(f, at))}%, #F5F2EE)`, boxShadow: "inset 0 0 0 7px rgba(28,16,8,.16)" }} /></Pop><Chu at={at} x={x + 400} y={236} w={700} size={72} c={i ? "#475569" : "#92400E"}>{ten}</Chu></React.Fragment>)}
        <div style={{ position: "absolute", left: 156, top: 356, width: 748, height: 448, overflow: "hidden" }}><Ng at={t8 + 2} x={40} y={78} size={370} shirt={EMERALD} look="long" mood="happy" />{Array.from({ length: 9 }, (_, i) => <Roi key={i} at={w(b, 8, "chi") - 4 + i * 2} x={430 + Math.floor(i / 6) * 0 + (i % 2) * 14} y={386 - i * 36} cao={300}><ToTien w={270} /></Roi>)}</div>
        <Khi tu={t9}><svg width={330} height={330} viewBox="0 0 100 100" style={{ position: "absolute", left: 1225, top: 366 }}><g fill="none" stroke="#94A3B8" strokeWidth={2.4} strokeDasharray="5 4"><circle cx={50} cy={36} r={18} /><path d="M9 98 C9.6 80 17.5 73.4 38 66 C44 70 56 70 62 66 C82.5 73.4 90.4 80 91 98" /></g></svg><Chu at={t9 + 4} x={1390} y={392} w={300} size={160} c={C.bad}>?</Chu></Khi>
        <Chu at={w(b, 9, "khoảng")} x={1390} y={706} w={700} size={72} c="#475569">khoảng trống</Chu>
      </Phase>
      {/* hai cửa soát: đủ 3 lần, đủ 5 triệu */}
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dots cur={1} /><Dau0 at={t10} size={80} top={104} base={<>Hỏi lại, kèm <Acc c="#047857">định nghĩa</Acc></>} steps={[[t11, <>Định nghĩa trước, <Acc c={C.bad}>đừng để AI tự dựng</Acc></>]]} />
        {([[G1, "≥ 3 lần", "trong 6 tháng", w(b, 10, "ba"), SKY], [G2, "> 5 triệu", "đã chi", w(b, 10, "chi"), AMBER]] as [number, string, string, number, string][]).map(([x, a, c2, at, c], i) => <Pop key={i} at={at - 6} kieu="moc" style={{ left: x - 200, top: 250, zIndex: 4 }}><svg width={400} height={586} style={{ display: "block", overflow: "visible" }}><rect x={8} y={90} width={28} height={496} rx={6} fill="#57504A" /><rect x={364} y={90} width={28} height={496} rx={6} fill="#57504A" /><rect width={400} height={190} rx={26} fill={c} /><rect y={150} width={400} height={40} rx={20} fill="#1C1008" opacity={0.14} /></svg><div style={{ position: "absolute", left: 0, top: 18, width: 400, textAlign: "center", ...TO(84, i ? "#3B1D04" : "#fff") }}>{a}<div style={{ fontSize: 44 }}>{c2}</div></div></Pop>)}
        {([[SKY, "short", 0], [ROSE, "bun", 2], [AMBER, "curly", 1], [EMERALD, "long", 2], ["#8B5CF6", "glasses", 0], ["#0F766E", "bob", 2]] as const).map(([c, l, qua], i) => { const at = xanh - 4 + (5 - i) * 9, x0 = 96 + i * 70, dich = qua === 0 ? G1 - 260 : qua === 1 ? G2 - 260 : 1420 + [0, 0, 0, 108, 0, 216][i], T = 22 + (dich - x0) / 14, u = muot(f, at, at + T, 0, 1), rot = qua < 2 ? muot(f, at + T + 4, at + T + 20, 0, 1) : 0, cho = 0; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 5 - (i % 2), opacity: 1 - rot, transform: `translate(${x0 + (dich - x0) * u + cho}px, ${DAT0 - 190 + rot * 60 - Math.abs(Math.sin((f + i * 6) / 4)) * 9 * (u > 0 && u < 1 ? 1 : 0)}px)` }}><Pop at={t10 + i * 3} kieu="moc" style={{ left: 0, top: 0 }}><Person size={190} shirt={c} look={l} mood={qua === 2 && u >= 1 ? "happy" : rot > 0 ? "blank" : "neutral"} /></Pop></div>; })}
        <Pop at={t11} kieu="roi" style={{ left: 1500, top: 280 }}><Sach size={250} ten={<>khách<br />tốt</>} chu={44} /></Pop>
        <Note top={862}>ngưỡng minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Lỗi 3: hai sợi dây kéo · Lỗi 4: quả bom ---------- */
const Phieu: React.FC<{ n: number; c: string; children: React.ReactNode }> = ({ n, c, children }) => <div style={{ position: "relative", width: 470, height: 200, boxSizing: "border-box", borderRadius: 30, background: "#fff", border: `8px solid ${c}`, display: "flex", alignItems: "center", gap: 20, padding: "0 24px", ...TO(52), boxShadow: "0 14px 30px -16px rgba(0,0,0,.35)" }}><span style={{ width: 84, height: 84, flex: "none", borderRadius: 42, background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 54 }}>{n}</span><span>{children}</span></div>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), vi = w(b, 1, "vì"), quen = w(b, 2, "quên"), hai = w(b, 4, "rồi");
  const giat = Math.sin(f / 5) * 26 * ti(f, vi + 6, 14) * muot(f, t3 - 12, t3, 1, 0.2), roiX = Math.max(0, f - quen);
  const veXe = muot(f, w(b, 9, "không"), w(b, 9, "tháng") + 10, 0, 1), xeX = muot(f, t9, w(b, 9, "giao") - 2, -460, 330) - veXe * 0;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Loi n={3} at={0} ten="hai ý trong một câu" steps={[[t2, <>Trả lời <Acc c={C.bad}>nửa vời</Acc> cả hai</>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M560 500 Q680 ${560 - giat * 0.6} ${760 + giat} 590`} stroke="#B98350" strokeWidth={15} fill="none" strokeLinecap="round" opacity={ti(f, t1 + 4)} /><path d={`M1360 500 Q1240 ${560 + giat * 0.6} ${1160 + giat} 590`} stroke="#B98350" strokeWidth={15} fill="none" strokeLinecap="round" opacity={ti(f, vi + 4) * muot(f, quen, quen + 8, 1, 0)} /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${giat}px) rotate(${giat * 0.12}deg)`, transformOrigin: "960px 836px" }}><Ro at={2} x={730} size={460} moc={[[vi + 8, "blank"], [t2 + 4, "sad"]]} /></div>
        <Pop at={t1} kieu="xoay" style={{ left: 110, top: 290 }}><div style={{ width: 470, height: 300, boxSizing: "border-box", background: SKY, borderRadius: 34, padding: "34px 30px", boxShadow: "inset 0 -18px 0 rgba(28,16,8,.13)", textAlign: "center", ...TO(68, "#fff") }}>Hàng nào<br />bán chạy?</div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${roiX * roiX * 0.55}px) rotate(${roiX * 0.5}deg)`, transformOrigin: "1600px 440px", opacity: muot(f, quen + 8, quen + 18, 1, 0) }}><Pop at={vi} kieu="xoay" style={{ left: 1340, top: 290 }}><div style={{ width: 470, height: 300, boxSizing: "border-box", background: ROSE, borderRadius: 34, padding: "34px 30px", boxShadow: "inset 0 -18px 0 rgba(28,16,8,.13)", textAlign: "center", whiteSpace: "nowrap", ...TO(64, "#fff") }}>Vì sao<br />khách bỏ giỏ?</div></Pop></div>
        {/* hai tờ trả lời viết dở */}
        {[190, 1420].map((x, i) => <Khi key={x} tu={t2} den={i ? quen + 11 : undefined} d={10}><div style={{ position: "absolute", left: 0, top: 0, transform: i ? `translateY(${roiX * roiX * 0.4}px)` : undefined }}><Pop at={t2 + i * 5} kieu="roi" style={{ left: x, top: 622 }}><div style={{ width: 310, height: 210, boxSizing: "border-box", background: "#fff", border: "4px solid #D6D3D1", borderRadius: 14, padding: 28 }}>{[1, 0.6, 0.86].map((k, j) => <div key={j} style={{ height: 17, width: `${k * 100}%`, borderRadius: 9, marginBottom: 26, background: j < 1 ? "#A8A29E" : "transparent", border: j < 1 ? undefined : "4px dashed #D6D3D1", boxSizing: "border-box" }} />)}</div></Pop></div></Khi>)}
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dots cur={2} /><Dau0 at={t3} size={96} top={104} base={<>Một câu, <Acc c="#047857">một ý</Acc></>} />
        <Ro at={t3} x={760} size={440} mood="ok" />
        {([[1, SKY, <>Hàng nào<br />bán chạy?</>, t4 - 6, "box"], [2, ROSE, <>Vì sao<br />bỏ giỏ?</>, hai, "gio"]] as [number, string, React.ReactNode, number, string][]).map(([n, c, chu, at, vat], i) => { const u = muot(f, at, at + 20, 0, 1), lui = i ? muot(f, t4 + 14, t4 + 30, 0, 1) : 0; return <React.Fragment key={n}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 3 - i, opacity: 1 - muot(f, at + 13, at + 20, 0, 1), transform: `translate(${120 + 500 * u}px, ${i ? 300 + 230 * lui : 530 - 40 * u}px) scale(${1 - 0.5 * u})`, transformOrigin: "100% 50%" }}><Pop at={t3 + 2 + i * 6} kieu="xoay" style={{ left: 0, top: 0 }}><Phieu n={n} c={c}>{chu}</Phieu></Pop></div>
          <Pop at={at + 24} kieu="xoay" style={{ left: 1290, top: i ? 560 : 260 }}><div style={{ position: "relative", width: 520, height: 262, boxSizing: "border-box", background: "#fff", border: "4px solid #D6D3D1", borderRadius: 22, padding: 30, boxShadow: "0 14px 30px -16px rgba(0,0,0,.3)" }}><div style={{ position: "absolute", left: 22, top: 32 }}>{vat === "box" ? <Icon name="box" size={196} /> : <Gio size={200} />}</div><div style={{ position: "absolute", left: 246, right: 34, top: 44 }}>{[1, 0.8, 0.94, 0.6].map((k, j) => <div key={j} style={{ height: 18, width: `${k * 100}%`, borderRadius: 9, marginBottom: 27, background: "#D6D3D1" }} />)}</div><svg width={84} height={84} viewBox="0 0 84 84" style={{ position: "absolute", right: -26, top: -26 }}><circle cx={42} cy={42} r={40} fill={EMERALD} /><path d="M23 43 L37 57 L62 29" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></div></Pop></React.Fragment>; })}
      </Phase>
      {/* máy hiểu "bom" theo nghĩa đen */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Loi n={4} at={t5} ten="tiếng lóng nội bộ" />
        <Ng at={t5} x={110} size={460} shirt={SKY} look="bob" mood="neutral" />
        <Bong at={t6} x={420} y={250} size={64}>Đơn “<Acc c={C.bad}>bom</Acc>” nhiều không?</Bong>
        <Ro at={t5 + 5} x={1330} size={420} moc={[[w(b, 6, "bom") + 14, "sad"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 6, "bom") + 10), transform: `translateY(${-14 * Math.sin(f / 9)}px) scale(${swing(f, w(b, 6, "bom") + 10, 10, 120)})`, transformOrigin: "980px 640px" }}><div style={{ position: "absolute", left: 830, top: 470 }}><Bom size={330} f={f} /></div></div>
      </Phase>
      {/* tiếng riêng của văn phòng, máy đứng ngoài cửa */}
      <Phase from={t7} to={t9 - 2}>
        <Pop at={t7} kieu="moc" style={{ left: 100, top: 220 }}><div style={{ position: "relative", width: 1190, height: DAT0 - 220, background: "#FBF3E6", borderRadius: "28px 28px 0 0", boxShadow: "inset 0 18px 0 #D9BE9A, inset 0 -22px 0 #E7D3B4" }} /></Pop>
        <Dat y={DAT0} />
        <Dots cur={3} /><Dau0 at={t7} size={80} top={104} base={<>Tiếng riêng của <Acc>văn phòng bạn</Acc></>} steps={[[t8, <>AI <Acc c={C.bad}>không lớn lên ở đó</Acc></>]]} />
        {([["bom hàng", w(b, 7, "bom"), "#FECACA", -4], ["khách ruột", w(b, 7, "khách"), "#FDE68A", 3], ["hàng xác", w(b, 7, "hàng", ) + 34, "#BAE6FD", -3]] as [string, number, string, number][]).map(([t, at, c, g], i) => <Pop key={t} at={i === 2 ? Math.max(at, w(b, 7, "xác") - 6) : at} kieu="treo" style={{ left: 150 + i * 372, top: 280 }}><div style={{ transform: `rotate(${g}deg)`, width: 340, height: 190, background: c, display: "grid", placeItems: "center", ...TO(62), boxShadow: "0 16px 26px -16px rgba(0,0,0,.4)" }}>{t}<div style={{ position: "absolute", left: 152, top: -14, width: 34, height: 34, borderRadius: 17, background: C.bad }} /></div></Pop>)}
        {([[SLATE, "short"], [ROSE, "bun"], [EMERALD, "long"], [AMBER, "curly"]] as const).map(([c, l], i) => <Ng key={l} at={t7 + 4 + i * 3} x={130 + i * 282} size={280} shirt={c} look={l} mood="happy" />)}
        <Pop at={t7 + 8} kieu="moc" style={{ left: 1300, top: DAT0 - 560 }}><svg width={90} height={560}><rect width={90} height={560} rx={8} fill="#B98350" /><rect x={60} width={30} height={560} fill="#1C1008" opacity={0.16} /><rect x={16} y={60} width={40} height={260} rx={8} fill="#DFF3FE" /><circle cx={24} cy={360} r={11} fill="#FBBF24" /></svg></Pop>
        <Ro at={t8 - 6} x={1420} size={390} mood="blank" />
        <Pop at={t8 + 8} kieu="xoay" style={{ left: 1530, top: 300 }}><div style={{ ...TO(170, C.bad) }}>?</div></Pop>
      </Phase>
      {/* đơn giao tới cửa, khách không nhận */}
      <Phase from={t9}>
        <Dots cur={3} /><Dau0 at={t9} size={80} top={104} base={<>Hỏi lại, <Acc c="#047857">nói thẳng ra</Acc></>} />
        {([[900, 300, 0], [1096, 220, 1]] as const).map(([x, h, l], i) => <div key={i} style={{ position: "absolute", left: x, top: DAT0 - h, opacity: ti(f, t9) }}><Cay h={h} loai={l} gio={Math.sin(f / 22 + i) * 1.5} /></div>)}
        <Dat y={DAT0} h={8} c="#8A817A" />
        <Pop at={t9 + 2} kieu="moc" style={{ left: 1240, top: 236 }}><svg width={580} height={600}><path d="M290 4 L576 190 H4Z" fill="#7C3AED" /><path d="M290 4 L576 190 H290Z" fill="#1C1008" opacity={0.15} /><rect x={40} y={186} width={500} height={414} fill="#FBE9D0" /><rect x={430} y={186} width={110} height={414} fill="#1C1008" opacity={0.08} /></svg><div style={{ position: "absolute", left: 160, top: 226 }}><Cua size={234} c="#B45309" mo={muot(f, w(b, 9, "sau"), w(b, 9, "giao") + 6, 0, 0.95)} trong={<div style={{ alignSelf: "end", opacity: ti(f, w(b, 9, "sau") + 4) }}><Person size={208} shirt={ROSE} look="long" mood="worried" /></div>} /></div></Pop>
        <div style={{ position: "absolute", left: 0, top: DAT0 - 264, transform: `translateX(${xeX}px)` }}><XeTai size={500} lan={xeX} /></div>
        {(() => { const at = w(b, 9, "sau"), di = muot(f, at, at + 18, 0, 1), X = 700 + (1130 - 700) * di - 380 * veXe; return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, at), transform: `translate(${X}px, ${DAT0 - 150 - Math.sin(di * Math.PI) * 90 - Math.sin(veXe * Math.PI) * 60}px) rotate(${-veXe * 12 * Math.sin(veXe * 3.14)}deg)` }}><Thung size={186} c={veXe > 0.5 ? "#E8837A" : "#D9A066"} nhan={veXe > 0.5 ? <span style={{ color: C.bad }}>huỷ</span> : undefined} /></div>; })()}
        <Bong at={w(b, 9, "không")} x={1010} y={250} size={60} c={C.bad} duoi="phai">Tôi không nhận!</Bong>
        <Chu trai at={w(b, 9, "đơn")} x={130} y={260} w={860} size={72}>“đơn bị huỷ</Chu><Chu trai at={w(b, 9, "sau")} x={130} y={346} w={860} size={72}>sau khi giao”</Chu>
      </Phase>
    </>
  );
};

/* ---------- 03. Lỗi 5: nguyên nhân chung · Lỗi 6: cọc tiền bị rút · Lỗi 7: báo cáo kê cốc ---------- */
const PhongBi: React.FC<{ size?: number }> = ({ size = 260 }) => <svg width={size} height={size * 0.7} viewBox="0 0 260 182" style={{ display: "block", overflow: "visible" }}><rect width={260} height={182} rx={18} fill="#C4B5FD" /><path d="M0 164 L104 84 H156 L260 164 Q260 182 242 182 H18 Q0 182 0 164Z" fill="#A78BFA" /><path d="M0 18 Q0 0 18 0 H242 Q260 0 260 18 L142 108 Q130 116 118 108Z" fill="#DDD6FE" /><path d="M0 18 L118 108 Q130 116 142 108 L260 18" fill="none" stroke="#7C3AED" strokeWidth={5} opacity={0.5} /></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13);
  const san = w(b, 8, "sàn") - 6, ship = w(b, 8, "ship") - 6, vou = w(b, 8, "voucher") - 2, vo = w(b, 11, "vô");
  const LAY = [san, san + 5, ship, vou];
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Loi n={5} at={0} ten="thấy đi cùng, tưởng là nhân quả" steps={[[t2, <>Có thể <Acc>khách vốn đã thích bạn</Acc></>]]} />
        <Pop at={2} kieu="moc" style={{ left: 160, top: DAT0 - 290 }}><div style={{ position: "relative", width: 420, height: 290 }}><div style={{ position: "absolute", left: 60, top: 0, transform: "rotate(-7deg)" }}><PhongBi size={320} /></div><div style={{ position: "absolute", left: 20, top: 66 }}><PhongBi size={320} /></div></div></Pop>
        <Pop at={6} kieu="moc" style={{ left: 1390, top: DAT0 - 330 }}><Gio size={380} items={[{ k: "kem", at: 10 }, { k: "sua", at: 14 }, { k: "bim", at: 18 }]} /></Pop>
        <Chu at={w(b, 1, "email")} x={345} y={424} w={520} size={62}>nhiều email</Chu><Chu at={w(b, 1, "mua")} x={1580} y={424} w={520} size={62}>mua thêm</Chu>
        <div style={{ opacity: muot(f, t2 + 4, t2 + 20, 1, 0.25) }}><Ten at={w(b, 1, "làm")} d="M610 700 H1340" c={C.bad} net={18} /></div><Khi tu={w(b, 1, "không")} den={t2 + 14}><Chu at={w(b, 1, "không")} x={970} y={530} w={300} size={140} c={C.bad}>?</Chu></Khi>
        <Pop at={w(b, 2, "khách")} kieu="xoay" style={{ left: 790, top: 226 }}><div style={{ position: "relative", width: 340, height: 340 }}><Person size={340} shirt={ROSE} look="long" mood="happy" /><div style={{ position: "absolute", left: 250, top: -10, transform: `scale(${1 + 0.08 * Math.max(0, Math.sin(f / 4.5))})` }}><Icon name="heart" size={130} /></div></div></Pop>
        <Ten at={w(b, 2, "vừa")} d="M770 420 Q640 430 560 520" c="#047857" net={16} /><Ten at={w(b, 2, "mua") - 4} d="M1160 420 Q1290 430 1370 500" c="#047857" net={16} />
        <Khi tu={t2 + 10}><svg width={120} height={120} viewBox="0 0 120 120" style={{ position: "absolute", left: 910, top: 640 }}><path d="M22 22 L98 98 M98 22 L22 98" stroke={C.bad} strokeWidth={20} strokeLinecap="round" /></svg></Khi>
      </Phase>
      {/* hai nhóm, đồng xu chia ngẫu nhiên */}
      <Phase from={t3} to={t5 - 2}>
        <Dots cur={4} /><Dau0 at={t3} size={80} top={104} base={<>So <Acc c="#047857">hai nhóm</Acc> với nhau</>} steps={[[t4, <>Muốn chắc: <Acc>chia ngẫu nhiên</Acc>, có đối chứng</>]]} />
        {([[110, "nhận email", w(b, 3, "nhận"), "#EDE9FE", [0, 1, 3, 4, 6, 8, 9, 11, 13]], [1090, "không nhận", w(b, 3, "không"), "#F1F0EE", [1, 4, 7, 10, 12, 14]]] as [number, string, number, string, number[]][]).map(([x, t, at, nen, mua], i) => <React.Fragment key={t}><Pop at={at - 4} kieu="moc" style={{ left: x, top: 300 }}><div style={{ width: 720, height: 536, borderRadius: 34, background: nen }} /></Pop><Chu at={at} x={x + 360} y={322} w={700} size={68} c={i ? "#57534E" : C.acc}>{t}</Chu><div style={{ position: "absolute", left: x + 60, top: 408 }}><Dam n={15} cot={5} o={120} at={at + 4} nhip={0.8} mau={(k) => (mua.includes(k) && f >= w(b, 3, "tỷ") + mua.indexOf(k) * 2 ? EMERALD : "#A8A29E")} /></div></React.Fragment>)}
        <Khi den={t4 + 2}><Pop at={w(b, 3, "khác")} kieu="xoay" style={{ left: 870, top: 470, width: 180, textAlign: "center" }}><div style={TO(150, C.bad)}>≠?</div></Pop></Khi>
        <Khi tu={t4}><div style={{ position: "absolute", left: 868, top: 480, transform: `translateY(${-Math.abs(Math.sin((f - t4) / 11)) * 150 * muot(f, t4 + 50, t4 + 72, 1, 0)}px)` }}><Xu size={184} flip={muot(f, t4, t4 + 72, 0, 3)} /></div></Khi>
        <Note top={862}>số minh hoạ · xanh = khách mua lại</Note>
      </Phase>
      {/* cọc tiền khách trả bị rút dần */}
      <Phase from={t5} to={t9 - 2}>
        <Dat y={DAT0} />
        <Loi n={6} at={t5} ten="không nêu bộ lọc" steps={[[w(b, 8, "đã"), <>Đã trừ <Acc c={C.bad}>mấy khoản này</Acc> chưa?</>], [t7, <>Tiền khách trả <Acc c={C.bad}>≠ tiền về túi</Acc></>], [t6, <>“<Acc c={C.bad}>Lợi nhuận</Acc> đơn này bao nhiêu?”</>]]} />
        <Ng at={t5} x={110} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[t7 + 20, "worried"]]} />
        <Chu at={t6 + 4} x={700} y={246} w={460} size={58} c="#15803D"><Swap at={t6 + 4} base={<>khách trả</>} steps={[[vou + 24, <>về túi bạn</>]]} /></Chu>
        {Array.from({ length: 10 }, (_, i) => { const kep = 9 - i, at = LAY[kep], hop = kep < 4 && at !== undefined, bay = hop ? muot(f, at, at + 20, 0, 1) : 0, d = kep < 2 ? 0 : kep - 1, X = 540 + (1150 + 40 - 540) * bay, Y0 = DAT0 - 54 - i * 48, Y = Y0 + ([DAT0 - 548, DAT0 - 348, DAT0 - 148][Math.min(2, d)] - Y0 + (kep === 1 ? -30 : 0)) * bay - Math.sin(bay * Math.PI) * 60; return f < t5 + 6 + i * 2 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: bay ? 6 : 2 + i, opacity: ti(f, t5 + 6 + i * 2, 4) * (bay > 0.86 ? (1 - bay) * 7 : 1), transform: `translate(${X}px, ${Y - nay(f, t5 + 6 + i * 2, 9) * 320}px) scale(${1 - 0.42 * bay})` }}><ToTien w={320} /></div>; })}
        {([["phí sàn", san, <Icon key="a" name="phoneLive" size={150} />, C.acc], ["phí ship", ship, <XeTai key="b" size={250} />, AMBER], ["voucher", vou, <svg key="c" width={210} height={130} viewBox="0 0 210 130"><path d="M10 6 H200 Q206 6 206 12 V46 a20 20 0 0 0 0 38 V118 Q206 124 200 124 H10 Q4 124 4 118 V84 a20 20 0 0 0 0 -38 V12 Q4 6 10 6Z" fill={ROSE} /><path d="M142 12 V120" stroke="#fff" strokeWidth={5} strokeDasharray="10 9" /><text x={74} y={84} textAnchor="middle" style={{ font: `800 56px ${DISPLAY}` }} fill="#fff">−đ</text></svg>, ROSE]] as [string, number, React.ReactNode, string][]).map(([t, at, v, c], i) => <Pop key={t} at={t8 - 6 + i * 4} kieu="xoay" style={{ left: 1130, top: 236 + i * 202 }}><div style={{ position: "relative", width: 690, height: 182, boxSizing: "border-box", borderRadius: 30, background: `color-mix(in srgb, ${c} ${Math.round(8 + 16 * ti(f, at))}%, #fff)`, display: "flex", alignItems: "center", gap: 24, paddingLeft: 20 }}><div style={{ width: 252, display: "grid", placeItems: "center" }}>{v}</div><span style={TO(68)}>{t}</span><span style={{ position: "absolute", right: 26, ...TO(96, C.bad), opacity: ti(f, at + 12) }}>−</span></div></Pop>)}
        <Note top={862}>minh hoạ, không theo tỷ lệ phí thật</Note>
      </Phase>
      {/* báo cáo đẹp để kê cốc */}
      <Phase from={t9} to={t12 - 2}>
        <Dat y={DAT0} />
        <Loi n={7} at={t9} ten="hỏi mở quá" steps={[[vo, <>…đẹp mà <Acc c={C.bad}>vô dụng</Acc></>], [t10, <>“Phân tích giúp tôi <Acc c={C.bad}>tình hình kinh doanh</Acc>”</>]]} />
        <Ng at={t9} x={110} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[t11 + 6, "happy"], [vo, "blank"]]} />
        <Ro at={t9 + 5} x={1380} size={430} moc={[]} />
        <Pop at={t9 + 4} kieu="moc" style={{ left: 590, top: 690 }}><svg width={760} height={146}><rect width={760} height={42} rx={14} fill="#C98B4B" /><rect y={30} width={760} height={12} rx={6} fill="#1C1008" opacity={0.2} /><rect x={50} y={42} width={40} height={104} fill="#A8703A" /><rect x={670} y={42} width={40} height={104} fill="#A8703A" /></svg></Pop>
        {/* tập báo cáo bìa cứng nằm trên bàn */}
        <Roi at={t11} x={660} y={690 - 176} cao={420} z={3}><svg width={620} height={176} viewBox="0 0 620 176" style={{ display: "block", overflow: "visible" }}><path d="M44 0 H576 L620 60 H0Z" fill="#7C3AED" /><path d="M0 60 H620 V84 H0Z" fill="#5B21B6" /><rect x={10} y={84} width={600} height={68} fill="#FAFAF9" /><path d="M10 98 H610 M10 112 H610 M10 126 H610 M10 140 H610" stroke="#D6D3D1" strokeWidth={4} /><path d="M0 152 H620 V176 H0Z" fill="#5B21B6" /><path d="M284 0 H336 L342 60 V176 H278 V60Z" fill="#FBBF24" /><path d="M278 60 H342 V176 H278Z" fill="#D97706" opacity={0.45} /></svg></Roi>
        <Khi tu={t11 + 14} den={vo + 2}>{[[640, 440], [1290, 470], [1000, 400]].map(([x, y], i) => <svg key={i} width={80} height={80} viewBox="0 0 70 70" style={{ position: "absolute", left: x - 40, top: y - 40, transform: `scale(${0.8 + 0.3 * Math.sin(f / 5 + i * 1.7)})` }}><path d="M35 0 Q38 32 70 35 Q38 38 35 70 Q32 38 0 35 Q32 32 35 0Z" fill="#FBBF24" /></svg>)}</Khi>
        <Roi at={vo} x={860} y={318} cao={340} z={4}><Icon name="cup" size={230} color={AMBER} /></Roi>
      </Phase>
      {/* ba sản phẩm sụt mạnh nhất, soi xuống tận nguyên nhân */}
      <Phase from={t12}>
        <Dat y={DAT0} />
        <Dots cur={6} /><Dau0 at={t12} size={80} top={104} base={<><Acc c="#047857">3 sản phẩm</Acc> nào sụt mạnh nhất?</>} steps={[[t13, <>Câu hỏi tốt dẫn tới <Acc c="#047857">một hành động</Acc></>], [w(b, 12, "vì") - 6, <>…và <Acc>vì sao?</Acc></>]]} />
        {([[430, 200, "serum", C.acc], [360, 210, "lipstick", ROSE], [300, 190, "cup", AMBER]] as [number, number, "serum" | "lipstick" | "cup", string][]).map(([h0, h1, ic, c], i) => { const x = 140 + i * 400, a0 = w(b, 12, "sản") + i * 6, a1 = w(b, 12, "sụt") + i * 7, k = muot(f, a1, a1 + 22, 0, 1); return <React.Fragment key={ic}><div style={{ position: "absolute", left: x, top: DAT0 - h0, width: 300, height: h0, borderRadius: "18px 18px 0 0", background: "#E7E2DC", transform: `scaleY(${Math.max(0, swing(f, a0, 11, 110))})`, transformOrigin: "50% 100%" }} /><div style={{ position: "absolute", left: x, top: DAT0 - h0, width: 300, height: h0, borderRadius: "18px 18px 0 0", background: c, clipPath: `inset(${(h0 - h1) * k}px 0 0 0 round 18px 18px 0 0)`, transform: `scaleY(${Math.max(0, swing(f, a0, 11, 110))})`, transformOrigin: "50% 100%" }} /><Pop at={a0 + 4} kieu="moc" style={{ left: x + 75, top: DAT0 - 162 }}><Icon name={ic} size={150} color={i === 0 ? "#C4B5FD" : i === 1 ? "#FECDD3" : "#FDE68A"} /></Pop><Ten at={a1 + 6} d={`M${x + 150} ${DAT0 - h0 + 16} V${DAT0 - h1 - 14}`} c={C.bad} net={14} /></React.Fragment>; })}
        <Di a={w(b, 12, "vì") - 6} b={w(b, 12, "vì") + 16} x0={1300} y0={230} x1={150} y1={DAT0 - 440} an cong={60} z={5}><Lup size={350} /></Di>
        <Ng at={t12 + 4} x={1390} size={430} shirt={SKY} look="bob" mood="neutral" moc={[[t13, "happy"]]} raise={f > t13} />
        <Pop at={t13 + 4} kieu="roi" style={{ left: 1290, top: 560, zIndex: 6 }}><Icon name="wrench" size={220} /></Pop>
        <Note top={862}>cột minh hoạ · nền xám: tháng trước, màu: tháng này</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Ba phím trước phím Enter · AI biết hỏi lại ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), moi = [t1, t2, t3], ent = s(b, 3, 3.2), hoi = w(b, 5, "hỏi") - 6;
  const phim = (x: number, W: number, at: number, c: string, chu: React.ReactNode, key: string, size = 58) => { const n = muot(f, at, at + 5, 0, 1) - 0.55 * muot(f, at + 7, at + 14, 0, 1), k = ti(f, at + 2); return <div key={key} style={{ position: "absolute", left: x, top: 520 }}><div style={{ position: "relative", width: W, height: 260 }}><div style={{ position: "absolute", left: 0, top: 24, width: W, height: 236, borderRadius: 34, background: "#1C1917" }} /><div style={{ position: "absolute", left: 0, top: 0, width: W, height: 226, borderRadius: 34, background: `color-mix(in srgb, ${c} ${Math.round(100 * k)}%, #78716C)`, boxShadow: "inset 0 -16px 0 rgba(28,16,8,.18), inset 0 8px 0 rgba(255,255,255,.25)", transform: `translateY(${n * 24}px)`, display: "grid", placeItems: "center", textAlign: "center", ...TO(size, "#fff") }}>{chu}</div></div></div>; };
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <div style={{ position: "absolute", left: 100, top: 470, width: 1720, height: 366, borderRadius: 48, background: "#44403C", boxShadow: "inset 0 12px 0 rgba(255,255,255,.12), inset 0 -18px 0 rgba(0,0,0,.25)" }} />
        <Dau0 at={0} size={84} base={<>Kiểm <Acc>3 phím</Acc> trước khi gõ Enter</>} />
        {phim(150, 380, moi[0], SKY, "Cụ thể", "a", 72)}{phim(560, 380, moi[1], ROSE, <>Một câu<br />một ý</>, "b", 66)}{phim(970, 380, moi[2], "#0D9488", <>Định nghĩa<br />rõ</>, "c", 62)}{phim(1380, 390, ent, EMERALD, <>Enter ↵</>, "d", 78)}
        <Pop at={w(b, 1, "mốc")} kieu="roi" style={{ left: 130, top: 286 }}><Icon name="clock" size={160} color={SKY} /></Pop>
        <Pop at={w(b, 1, "đối")} kieu="roi" style={{ left: 300, top: 296 }}><svg width={120} height={150}><rect x={4} y={56} width={48} height={94} rx={8} fill="#A8A29E" /><rect x={64} y={10} width={48} height={140} rx={8} fill={SKY} /></svg></Pop>
        <Pop at={w(b, 1, "bộ")} kieu="roi" style={{ left: 428, top: 292 }}><svg width={130} height={156} viewBox="0 0 130 156"><path d="M4 12 H126 L80 76 V146 L50 128 V76Z" fill="#0369A1" /><ellipse cx={65} cy={14} rx={61} ry={12} fill="#7DD3FC" /><path d="M80 24 H118 L80 76 V146 L66 138 V80Z" fill="#1C1008" opacity={0.17} /></svg></Pop>
        <Pop at={t2} kieu="xoay" style={{ left: 620, top: 270 }}><svg width={260} height={190} viewBox="0 0 260 190"><path d="M30 4 H230 Q256 4 256 30 V120 Q256 146 230 146 H110 L60 186 L68 146 H30 Q4 146 4 120 V30 Q4 4 30 4Z" fill={ROSE} /><text x={130} y={112} textAnchor="middle" style={{ font: `800 110px ${DISPLAY}` }} fill="#fff">1</text></svg></Pop>
        <Pop at={w(b, 3, "định")} kieu="roi" style={{ left: 1080, top: 252 }}><Sach size={166} c="#0D9488" ten={<>nghĩa<br />là gì</>} chu={34} /></Pop>
        {([["khách tốt", "khách"], ["doanh thu", "doanh"], ["đơn bom", "đơn"]] as const).map(([t, k], i) => <Chu key={t} trai at={w(b, 3, k)} x={1390} y={248 + i * 70} w={430} size={58} c="#0F766E">{t}</Chu>)}
      </Phase>
      {/* AI tốt dừng ở ngã ba và hỏi lại, như bác sĩ */}
      <Phase from={t4} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Còn <Acc>AI tốt</Acc> thì sao?</>} steps={[[t6, <>Như <Acc c="#047857">bác sĩ giỏi</Acc>: hỏi rồi mới kê đơn</>], [hoi, <>Gặp chỗ mơ hồ, nó <Acc c="#047857">hỏi lại</Acc></>]]} />
        <Ng at={t4} x={110} size={420} shirt={SKY} look="bob" mood="neutral" moc={[[t6, "happy"]]} />
        <Bong at={t4 + 10} x={230} y={240} size={48}>Doanh thu tháng này?</Bong>
        <Ro at={t4 + 5} x={740} size={440} moc={[]} c="#0D9488" />
        <Pop at={w(b, 5, "gặp")} kieu="moc" style={{ left: 1350, top: DAT0 - 480 }}><div style={{ position: "relative", width: 480, height: 480 }}><div style={{ position: "absolute", left: 0, top: 0 }}><Bien chu="ngày đặt" c={SKY} w={430} cao={480} trai size={62} /></div><div style={{ position: "absolute", left: 40, top: 136 }}><Bien chu="ngày giao" c={AMBER} w={430} cao={344} size={62} /></div></div></Pop>
        <Bong at={hoi} x={840} y={256} size={48} c="#0D9488">Tính theo ngày nào?</Bong>
        <Roi at={w(b, 6, "bác")} x={1130} y={DAT0 - 210} cao={360} z={5}><Icon name="stethoscope" size={210} color="#0369A1" /></Roi>
      </Phase>
      {/* AI trả lời ngay mọi thứ: đang gieo xúc xắc */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Trả lời ngay mọi thứ ≠ thông minh</>} steps={[[t8, <>Đó là AI <Acc c={C.bad}>đang đoán</Acc></>]]} />
        <Ro at={t7} x={170} size={540}><svg width={540} height={540} viewBox="0 0 200 200" style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t8 - 4) }}><path d="M22 76 H178 V106 H22Z" fill={C.bad} /><path d="M22 98 H178 V106 H22Z" fill="#1C1008" opacity={0.2} /><path d="M178 80 L198 68 L194 90 L200 108 L178 102Z" fill="#B91C1C" /></svg></Ro>
        {([["1,2 tỷ!", 730, 250, 0], ["1,9 tỷ!", 1130, 330, 11], ["0,8 tỷ!", 1450, 236, 22]] as [string, number, number, number][]).map(([t, x, y, d], i) => <Bong key={t} at={t7 + 12 + d} x={x} y={y} size={76} c={[SKY, AMBER, ROSE][i]}>{t}</Bong>)}
        {[0, 1, 2].map((i) => { const at = w(b, 7, "không") - 8 + i * 9, u = Math.min(1, Math.max(0, (f - at) / 26)), X = 660 + (860 + i * 320 - 660) * u; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, at, 4), transform: `translate(${X}px, ${DAT0 - 226 - nay(f, at, 15) * 200}px) rotate(${-(1 - u) * (1 - u) * 540}deg)` }}><XucXac size={222} n={[5, 2, 6][i]} c={[C.bad, C.acc, "#0D9488"][i]} /></div>; })}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "không")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={32}><Strike at={w(b, 0, "không") + 8}>AI tự hiểu mọi câu mơ hồ</Strike></Tag></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative", font: `600 30px ${FONT}`, color: C.ink2 }}>model to hơn → chỉ đoán mượt hơn</Pop>
        </div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Pop at={s(b, 2)} style={{ left: 260, top: 200, width: 1400 }}>
          <AppWindow title="Metrics · Doanh thu thuần" style={{ position: "relative" }}>
            <div style={{ padding: 30, display: "grid", gridTemplateColumns: "260px 1fr", rowGap: 22, font: `600 28px ${FONT}` }}>
              <span style={{ color: C.ink3 }}>Định nghĩa</span><span>đơn hoàn tất · trừ chiết khấu · bỏ đơn hoàn</span>
              <span style={{ color: C.ink3 }}>Thời gian</span><span>theo ngày giao thành công</span>
              <span style={{ color: C.ink3 }}>Synonyms</span>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {["doanh thu", "doanh số", "tiền bán hàng"].map((t) => <Tag key={t} color={C.ink} bg={C.bg2} size={24}>{t}</Tag>)}
              </div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2, 2.5)} style={{ left: 260, top: 640 }}><Tag color={C.acc} bg="#F5F3FF" size={28}>định nghĩa một lần · khỏi lặp lại bộ lọc mỗi câu hỏi</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 260, top: 740, width: 1400 }}>
          <Card style={{ padding: 22, display: "flex", alignItems: "center", gap: 20 }}>
            <span style={{ font: `700 28px ${FONT}` }}>Đơn huỷ sau giao</span><span style={{ color: C.ink3, font: `500 24px ${FONT}` }}>Synonyms:</span>
            <Pop at={s(b, 3, 1)} style={{ position: "relative" }}><Tag color="#fff" bg={C.acc} size={26}>+ đơn bom</Tag></Pop>
            <Tag color={C.ink} bg={C.bg2} size={24}>bom hàng</Tag>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 360, top: 220, width: 1200 }}>
          <AppWindow title="Trợ lý AI · Personality" style={{ position: "relative" }}>
            <div style={{ padding: 30, font: `500 28px/1.7 ${FONT}`, color: C.ink2 }}>
              <div>Bạn là trợ lý phân tích bán hàng…</div>
              <div>Ưu tiên: tăng trưởng so cùng kỳ, top sản phẩm…</div>
              <Pop at={s(b, 4, 1.5)} style={{ position: "relative", marginTop: 8, padding: "10px 16px", borderRadius: 12, background: "#F5F3FF", color: C.ink, fontWeight: 700 }}>Khi không chắc về định nghĩa chỉ số, hỏi lại người dùng.</Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Soi lại câu hỏi ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), doc = w(b, 0, "đọc"), t1 = s(b, 1), hai = w(b, 1, "hai"), ai = w(b, 1, "thì"), t2 = s(b, 2);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Trước khi trách AI…</>} steps={[[ai, <>…thì <Acc c={C.bad}>AI cũng vậy</Acc></>], [t1, <>Bạn cũng hiểu <Acc>hai cách</Acc>…</>], [doc, <>…<Acc>đọc lại câu hỏi</Acc> của mình</>]]} />
        <Ng at={0} x={110} size={470} shirt={SKY} look="bob" mood="worried" moc={[[doc + 6, "neutral"], [hai, "blank"]]} />
        <Ro at={4} x={1350} size={450} moc={[[ai, "blank"]]} />
        {/* tờ câu hỏi soi dưới kính lúp */}
        <Pop at={w(b, 0, "đọc") - 6} kieu="roi" style={{ left: 640, top: 380 }}><div style={{ width: 640, height: 300, boxSizing: "border-box", background: "#fff", border: "5px solid #D6D3D1", borderRadius: 30, display: "grid", placeItems: "center", ...TO(76), boxShadow: "0 18px 40px -20px rgba(0,0,0,.35)" }}><span>“<Acc c={C.bad}>Khách tốt</Acc> là ai?”</span></div></Pop>
        <Di a={doc} b={t1 - 6} x0={1090} y0={548} x1={690} y1={548} an cong={0} z={5}><Lup size={270} /></Di>
        <Bong at={hai - 4} x={420} y={236} size={50} c={SKY}>chi nhiều?</Bong><Bong at={hai + 6} x={110} y={330} size={50} c={ROSE}>mua đều?</Bong>
        <Bong at={ai + 4} x={1250} y={236} size={50} c={SKY} duoi="phai">chi nhiều?</Bong><Bong at={ai + 12} x={1590} y={330} size={50} c={ROSE} duoi="phai">mua đều?</Bong>
      </Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Lỗi 1–2" },
  "02": { S: B02, tag: "Lỗi 3–4" },
  "03": { S: B03, tag: "Lỗi 5–7" },
  "04": { S: B04, tag: "Ba thước đo" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_7CAU = LV.total;
export const Long7Cau = LV.Video;
