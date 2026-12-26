import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Strike, Swap, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, Note,
} from "./longkit";
import { Icon, Person, Car, Coin } from "./illus";
import { Bang, CanDia, Coi, Cua, Dat, Dau, Lup, Ten, Thung, ThungRac } from "./vat";
import { Khi, pha, ti } from "./mem";
import TJ from "../../videos/base-rate-xac-suat-nguoc/timings.json";
import BJ from "../../videos/base-rate-xac-suat-nguoc/beats.json";

/* BẢN DÀI "Base rate & xác suất ngược" (slug base-rate-xac-suat-nguoc). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Mọi con số là minh hoạ (1% gian lận, 95%, 1.000 đơn → 10 thật / 50 oan / 16%).
   Beat 04b: vi/ai-chat/README.md (hỏi tiếng Việt), vi/studio/metrics.md (Two-Metric Formula · Ratio A ÷ B · NULLIF). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "base-rate-xac-suat-nguoc");
const J: [string[], string][] = [
  [["chín", "trăm", "chín", "mươi"], "990"],
  [["chín", "mươi", "chín", "phần", "trăm"], "99%"],
  [["chín", "mươi", "lăm", "phần", "trăm"], "95%"],
  [["chín", "lăm", "phần", "trăm"], "95%"],
  [["bốn", "nghìn", "bốn", "trăm", "bảy", "mươi", "mốt"], "#4471"],
  [["mười", "sáu", "phần", "trăm"], "16%"],
  [["mười", "hai", "tháng"], "12 tháng"],
  [["một", "phần", "trăm"], "1%"],
  [["năm", "phần", "trăm"], "5%"],
  [["ba", "phần", "trăm"], "3%"],
  [["một", "nghìn"], "1.000"],
  [["năm", "mươi"], "50"],
  [["sáu", "mươi"], "60"],
  [["mười", "đơn"], "10 đơn"],
  [["mười", "lần"], "10 lần"],
  [["Mười", "trên", "60"], "10/60"],
];
J.forEach(([p, t]) => joinPhrase(TM, p, t));

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
/* ---------- đồ dùng riêng của bài ---------- */
/** nội dung mờ dần rồi tắt hẳn ở mốc den */
const An: React.FC<{ den: number; dai?: number; children: React.ReactNode }> = ({ den, dai = 12, children }) => { const f = useCurrentFrame(); return f > den ? null : <div style={{ opacity: muot(f, den - dai, den, 1, 0) }}>{children}</div>; };
/** chữ trong cảnh: x là tâm (hoặc mép trái nếu trai) */
const Chu: React.FC<{ at: number; x: number; y: number; w?: number; size?: number; c?: string; dam?: number; trai?: boolean; children: React.ReactNode }> = ({ at, x, y, w: W = 700, size = 48, c = C.ink, dam = 800, trai, children }) => <Pop at={at} style={{ left: trai ? x : x - W / 2, top: y, width: W, textAlign: trai ? "left" : "center", font: `${dam} ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: c, zIndex: 4 }}>{children}</Pop>;
type Mat0 = NonNullable<React.ComponentProps<typeof Person>["mood"]>;
/** người đổi nét mặt mềm: moc = [[khung, nét mặt], …]; mặt mới tan vào mặt cũ */
const Mat: React.FC<React.ComponentProps<typeof Person> & { moc?: [number, Mat0][] }> = ({ moc = [], mood = "neutral", size = 300, ...p }) => { const f = useCurrentFrame(), i = moc.filter(([a]) => f >= a).length, cu = i > 1 ? moc[i - 2][1] : mood, moi = i ? moc[i - 1][1] : mood, k = i ? ti(f, moc[i - 1][0]) : 1; return <div style={{ position: "relative", width: size, height: size }}>{k < 1 && <Person {...p} size={size} mood={cu} style={{ position: "absolute", left: 0, top: 0 }} />}<Person {...p} size={size} mood={moi} style={{ position: "absolute", left: 0, top: 0, opacity: k }} /></div>; };
/** như Nguoi nhưng đổi được nét mặt */
const Ng: React.FC<React.ComponentProps<typeof Mat> & { at: number; x: number; y: number; ten?: React.ReactNode }> = ({ at, x, y, ten, size = 300, ...p }) => <Pop at={at} kieu="moc" style={{ left: x, top: y, width: size, textAlign: "center" }}><Mat size={size} {...p} />{ten && <div style={{ font: `700 40px ${DISPLAY}`, color: C.ink, marginTop: 6, whiteSpace: "nowrap" }}>{ten}</div>}</Pop>;
/** vật lớn (nhà, thùng to) mọc lên chậm và đằm hơn Pop "moc" */
const Moc: React.FC<{ at: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = swing(f, at, 13, 62); return f < at ? null : <div style={{ position: "absolute", ...style, transform: `scaleY(${k})`, transformOrigin: "50% 100%", opacity: ti(f, at, 8) }}>{children}</div>; };

const DAT0 = 836;
const TO = (size: number, c: string = C.ink): React.CSSProperties => ({ font: `800 ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.04em", color: c });
const Tit: React.FC<{ y?: number; size?: number; children: React.ReactNode }> = ({ y = 112, size = 80, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", zIndex: 5, ...TO(size) }}>{children}</div>;
/** máy soi đơn: sang = đèn báo đỏ 0..1 */
const MaySoi: React.FC<{ sang: number }> = ({ sang }) => { const f = useCurrentFrame(), n = sang * (0.55 + 0.45 * Math.sin(f / 3)); return <svg width={620} height={620} viewBox="0 0 620 620" style={{ display: "block", overflow: "visible" }}><path d="M250 74 A60 60 0 0 1 370 74 V96 H250Z" fill={pha(sang * 9, 0, "#A8A29E", "#EF4444")} />{[0, 1, 2, 3, 4].map((i) => { const a = Math.PI + (i * Math.PI) / 4; return <path key={i} d={`M${310 + Math.cos(a) * 84} ${72 + Math.sin(a) * 84} L${310 + Math.cos(a) * 124} ${72 + Math.sin(a) * 124}`} stroke="#EF4444" strokeWidth={14} strokeLinecap="round" opacity={n} />; })}<path d="M0 620 V150 Q0 92 58 92 H562 Q620 92 620 150 V620 H510 V330 H110 V620Z" fill="#475569" /><path d="M510 330 V620 H620 V150 Q620 92 562 92 H520 Q570 100 570 160 V330Z" fill="#1C1008" opacity={0.17} /><path d="M26 160 Q28 116 70 116 H400" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.3} /><rect x={110} y={330} width={400} height={290} fill="#1E293B" opacity={0.45} /><rect x={110} y={330} width={400} height={14} fill={pha(sang * 9, 0, "#38BDF8", "#F87171")} opacity={0.9} /></svg>; };
const Hop: React.FC<{ size: number; so?: React.ReactNode }> = ({ size, so }) => <Thung size={size} nhan={so} />;
/** hình người nhỏ, tâm chân ở (0,0) */
const NG0 = "M-10.5 -38 A10.5 10.5 0 1 0 10.5 -38 A10.5 10.5 0 1 0 -10.5 -38Z M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z";

/* ---------- 00. Băng chuyền soi đơn, rồi hàng nhận diện ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), dung = w(b, 2, "#4471") - 8, di = Math.min(f, dung) * 6.5, k71 = 960 - dung * 6.5, keu = ti(f, w(b, 2, "nhấp"), 8);
  const tha = muot(f, t4, t4 + 22, 0, 1);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <div style={{ position: "absolute", left: -60, top: 740 }}><Bang w={2040} di={di} /></div>
        {Array.from({ length: 9 }, (_, i) => { const x = k71 + di + (4 - i) * 330; return x < -260 || x > 2100 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x - 115}px, 562px)` }}><Hop size={232} so={<span style={{ fontSize: 46 }}>{i === 4 ? "#4471" : `#44${67 + i}`}</span>} /></div>; })}
        <Moc at={0} style={{ left: 650, top: 132, zIndex: 2 }}><MaySoi sang={keu} /></Moc>
        <Pop at={w(b, 1, "95%") + 2} style={{ left: 710, width: 500, top: 244, textAlign: "center", zIndex: 3 }}><span style={{ ...TO(160, "#fff"), lineHeight: 1 }}>95%</span></Pop><Chu at={w(b, 1, "chính")} x={960} y={388} w={500} size={46} c="#CBD5E1">chính xác</Chu>
        <Khi den={t2 + 2}><Chu at={8} x={370} y={150} w={560} size={76}>Máy soi<br /><Acc>đơn gian lận</Acc></Chu><Ng at={s(b, 1)} x={1360} y={280} size={400} shirt={SKY} look="glasses" mood="happy" /></Khi>
        <Khi tu={w(b, 2, "nghi")}><Chu at={w(b, 2, "nghi")} x={1550} y={240} w={520} size={96} c={C.bad}>nghi<br />gian lận!</Chu></Khi>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Dat y={DAT0} h={8} />
        <Pop at={t3} kieu="roi" style={{ left: 640, top: DAT0 - 500, zIndex: 2 }}><Hop size={640} so={<span style={{ fontSize: 120 }}>#4471</span>} /></Pop>
        <Ng at={t3 + 4} x={110} y={DAT0 - 440} size={440} shirt={AMBER} look="short" beard mood="worried" />
        <Tit size={78}><Swap at={t3} base={<>Máy đúng 95%, vậy <Acc c={C.bad}>đơn này…</Acc></>} steps={[[t5, <Acc c={C.bad}>Sai.</Acc>], [t4, <>Huỷ luôn, <Acc c={C.bad}>khoá tài khoản</Acc></>]]} /></Tit>
        <Khi den={t5 + 2}><Dau at={s(b, 3, 2.9)} x={700} y={300} size={98} goc={-7}>gian lận 95%</Dau></Khi>
        <Khi tu={t4 - 1}><div style={{ position: "absolute", left: 1330, top: 0, transform: `translateY(${-420 + (DAT0 - 440 + 420) * tha * tha}px)`, zIndex: 3 }}><Icon name="lock" size={420} /></div></Khi>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 7 }}>{[0, 1].map((i) => <path key={i} d={i ? "M1240 330 L700 790" : "M700 330 L1240 790"} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, t5 - 2 + i * 5, t5 + 8 + i * 5, 0, 1)} opacity={0 + (1 - 0) * ti(f, t5 - 2 + i * 5)} stroke={C.bad} strokeWidth={54} strokeLinecap="round" />)}</svg>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        {/* hàng nhận diện: 6 người bị gọi, 1 là thật */}
        <div style={{ position: "absolute", left: 100, top: 250, width: 1720, height: 590, background: "#E7E5E4", opacity: ti(f, t6) }} />{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 100, top: 290 + i * 100, width: 1720, height: 6, background: "#C9C2BB", opacity: ti(f, t6) }} />)}<Dat y={DAT0} h={8} />
        {([[SKY, "glasses"], [EMERALD, "bun"], [ROSE, "long"], [SLATE, "short"], [AMBER, "bob"], ["#8B5CF6", "curly"]] as const).map(([c, l], i) => { const that = i === 3; return <React.Fragment key={i}><Ng at={t6 + 6 + i * 4} x={112 + i * 286} y={DAT0 - 300} size={266} shirt={that ? "#334155" : c} look={l} mood="neutral" moc={that ? [] : [[w(b, 7, "năm"), "worried"]]} />{that && <Pop at={w(b, 7, "sáu") + 4} kieu="roi" style={{ left: 112 + i * 286 + 64, top: DAT0 - 300 + 70, zIndex: 3 }}><svg width={138} height={52} viewBox="0 0 138 52"><path d="M0 12 Q69 -8 138 12 V38 Q112 58 86 34 Q69 24 52 34 Q26 58 0 38Z" fill="#111827" /><circle cx={38} cy={24} r={10} fill="#fff" /><circle cx={100} cy={24} r={10} fill="#fff" /><circle cx={39} cy={25} r={5} fill="#111827" /><circle cx={101} cy={25} r={5} fill="#111827" /></svg></Pop>}<Pop at={that ? w(b, 7, "sáu") + 8 : w(b, 7, "năm") + i * 3} style={{ left: 112 + i * 286, width: 266, top: 438, textAlign: "center" }}><span style={TO(68, that ? C.bad : C.ok)}>{that ? "thật" : "oan"}</span></Pop></React.Fragment>; })}
        <Tit size={84} y={118}><Swap at={t6} base={<>Gian lận thật: chỉ khoảng <Acc c={C.bad}>16%</Acc></>} steps={[[t7, <>6 cảnh báo, <Acc c={C.ok}>5 cái oan</Acc></>]]} /></Tit>
        <Note top={862}>số minh hoạ · 1/6 ≈ 16%</Note>
      </Phase>
      <Phase from={t8}>
        <Dat y={DAT0} h={8} />
        <Moc at={t8} style={{ left: 180, top: DAT0 - 620 }}><MaySoi sang={0} /></Moc><Pop at={w(b, 8, "không")} style={{ left: 330, top: 420, zIndex: 3 }}><svg width={320} height={260} viewBox="0 0 100 80"><path d="M12 40 L38 66 L88 12" stroke="#4ADE80" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
        {/* ô số để trống */}
        <Khi tu={t9 - 2}><Pop at={t9} kieu="roi" style={{ left: 1010, top: 300 }}><div style={{ width: 720, height: 500, boxSizing: "border-box", borderRadius: 40, border: `14px dashed ${C.bad}`, background: "#FEF2F2", display: "grid", placeItems: "center", paddingBottom: 80 }}><span style={{ ...TO(330, C.bad), lineHeight: 1, transform: `rotate(${Math.sin(f / 9) * 7}deg)`, display: "inline-block" }}>?</span></div></Pop><Chu at={w(b, 9, "tỉ")} x={1370} y={668} w={700} size={84} c={C.bad}>tỉ lệ nền</Chu></Khi>
        <Tit size={78}><Swap at={t8} base={<>Máy <Acc c={C.ok}>không hỏng</Acc></>} steps={[[w(b, 9, "con") - 4, <>Còn <Acc c={C.bad}>một con số</Acc> bạn quên hỏi</>]]} /></Tit>
      </Phase>
    </>
  );
};

/* ---------- 01. Bể trăm con cá, và hai câu sinh đôi ---------- */
const Ca: React.FC<{ c: string; s: number }> = ({ c, s: k }) => { const f = useCurrentFrame(); return <g transform={`scale(${k})`}><path d={`M-26 0 L${-54 + Math.sin(f / 4 + k * 40) * 4} -20 L${-54 - Math.sin(f / 4 + k * 40) * 4} 20Z`} fill={c} /><ellipse rx={36} ry={21} fill={c} /><path d="M-8 -20 Q6 -34 18 -18Z" fill={c} /><path d="M-30 8 Q0 26 32 8 Q20 21 0 21 Q-20 21 -30 8Z" fill="#1C1008" opacity={0.15} /><circle cx={20} cy={-4} r={5} fill="#fff" /><circle cx={21} cy={-4} r={2.6} fill="#111" /></g>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), hien = w(b, 3, "1%"), no = w(b, 4, "não"), lui = muot(f, t9, w(b, 9, "cái") + 18, 0, 1), rot = muot(f, w(b, 9, "cái") + 18, w(b, 9, "cái") + 34, 0, 1);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        {/* bể cá: 100 con = 100 đơn, đúng 1 con đỏ */}
        <div style={{ position: "absolute", left: 100, top: 236, width: 1720, height: 604, borderRadius: "20px 20px 46px 46px", background: "#BFE6F7", border: "16px solid #64748B", borderTop: 0, boxSizing: "border-box", boxShadow: "inset 0 -60px 0 rgba(28,16,8,.07), inset 0 14px 0 rgba(255,255,255,.55)", opacity: ti(f, 0) }} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 100 }, (_, i) => { const hang = Math.floor(i / 20), cot = i % 20, do1 = i === 47, v = (hang % 2 ? -1 : 1) * 0.55, W1 = 1620, x = 150 + ((((cot * 81 + (hang % 2) * 40 + f * v) % W1) + W1) % W1), y = 312 + hang * 108 + Math.sin(f / 15 + i * 1.7) * 10, k = ti(f, 4 + (i * 37) % 30), mep = Math.min(1, (x - 150) / 40, (150 + W1 - x) / 40), phong = do1 ? 0.92 + 0.55 * ti(f, hien, 16) : 0.92; return <g key={i} transform={`translate(${x} ${y}) scale(${v < 0 ? -1 : 1} 1)`} opacity={k * mep * (do1 ? 1 : 1 - 0.45 * ti(f, hien, 16))}><Ca c={do1 ? pha(f, w(b, 0, "hiếm"), "#4B9CC7", "#EF4444") : i % 3 ? "#4B9CC7" : "#3B86B3"} s={phong} /></g>; })}</svg>
        <Tit size={78}><Swap at={2} base={<>Tỉ lệ nền: vốn <Acc c={C.bad}>hiếm</Acc> cỡ nào?</>} steps={[[hien - 6, <>Giả sử <Acc c={C.bad}>1%</Acc>: trăm đơn có một</>], [t1, <>Bao nhiêu <Acc c={C.bad}>đơn gian lận</Acc> trong bể?</>]]} /></Tit>
        <Note top={862}>số minh hoạ · 100 con cá = 100 đơn, 1 con đỏ = 1%</Note>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        {/* não bẻ câu này thành câu kia */}
        <Dat y={DAT0} h={8} />
        <Moc at={t4 + 2} style={{ left: 640, top: 190 }}><div style={{ transform: `scale(${1 + 0.02 * Math.sin(f / 6)})`, transformOrigin: "50% 100%" }}><Icon name="brain" size={640} /></div></Moc>
        <Pop at={w(b, 4, "chính")} kieu="quet" style={{ left: 110, top: 330 }}><div style={{ width: 560, background: "#fff", border: `8px solid ${SKY}`, borderRadius: 34, boxSizing: "border-box", padding: "26px 0 30px", textAlign: "center", ...TO(66) }}>chính xác<div style={{ ...TO(170, "#0284C7"), lineHeight: 1.05 }}>95%</div></div></Pop>
        <Pop at={w(b, 4, "nó")} kieu="quet" style={{ left: 1250, top: 330 }}><div style={{ width: 560, background: "#FEF2F2", border: `8px solid ${C.bad}`, borderRadius: 34, boxSizing: "border-box", padding: "26px 0 30px", textAlign: "center", ...TO(66) }}>kêu là thật<div style={{ ...TO(170, C.bad), lineHeight: 1.05 }}>95%?</div></div></Pop>
        <Ten at={no} d="M690 250 Q960 80 1240 270" c={C.ink} net={15} />
      </Phase>
      <Phase from={t5} to={t9 - 2}>
        {/* cặp sinh đôi: giống nhau, mang hai con số khác hẳn */}
        <Dat y={DAT0} h={8} />
        <Tit size={78}><Swap at={t5} base={<>Hai câu <Acc>sinh đôi</Acc></>} steps={[[t8, <>Câu này mới để <Acc c={C.ok}>ra quyết định</Acc></>], [s(b, 5, 1.7), <>Nghe giống, <Acc c={C.bad}>khác hẳn</Acc></>]]} /></Tit>
        {[0, 1].map((i) => { const mo = i ? 1 : 1 - 0.6 * ti(f, t8, 14), x = 230 + i * 850, at = i ? t7 : t6; return <div key={i} style={{ opacity: mo }}><Ng at={t5 + 3 + i * 5} x={x + 170} y={DAT0 - 560} size={330} shirt={EMERALD} look="glasses" mood="neutral" moc={i ? [[t8, "happy"]] : []} />
          <Pop at={at} kieu="roi" style={{ left: x - 60, top: DAT0 - 262, zIndex: 3 }}><div style={{ width: 790, height: 250, boxSizing: "border-box", background: "#fff", border: `9px solid ${i ? C.bad : SKY}`, borderRadius: 32, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px" }}><span style={TO(58)}>{i ? <>Khi nó kêu,<br />mấy lần thật?</> : <>Máy đúng<br />mấy lần?</>}</span><span style={TO(i ? 170 : 150, i ? C.bad : "#0284C7")}>{i ? "16%" : "95%"}</span></div></Pop></div>; })}
        <Note top={862}>số minh hoạ, cách tính ở phần sau</Note>
      </Phase>
      <Phase from={t9}>
        {/* xe lùi ngược chiều, rơi hố "quên tỉ lệ nền" */}
        <Tit size={80}><Swap at={t9} base={<>Đảo chiều mà <Acc c={C.bad}>quên tỉ lệ nền</Acc></>} steps={[[w(b, 9, "cái"), <>Cái bẫy <Acc c={C.bad}>đắt nhất</Acc></>]]} /></Tit>
        <div style={{ position: "absolute", left: 100, top: 660, width: 330, height: 180, background: "#6B7280" }} /><div style={{ position: "absolute", left: 800, top: 660, width: 1020, height: 180, background: "#6B7280" }} /><div style={{ position: "absolute", left: 430, top: 660, width: 370, height: 180, background: "#292524" }} />{[430, 780].map((x, i) => <div key={x} style={{ position: "absolute", left: x, top: 660, width: 20, height: 180, background: "#1C1008", opacity: 0.4 + i * 0.1 }} />)}
        {[0, 1, 2, 3, 4].map((i) => <svg key={i} width={130} height={60} style={{ position: "absolute", left: 860 + i * 190, top: 760 }}><path d="M4 30 H110 M80 6 L114 30 L80 54" stroke="#F8FAFC" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>)}
        <div style={{ position: "absolute", left: 0, top: 0, clipPath: "inset(0 0 -840px 0)", width: 1920, height: 840, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${1380 - 1010 * lui + 40 * rot}px, ${662 - 262 + 190 * rot * rot}px) rotate(${-26 * rot}deg)`, transformOrigin: "30% 80%" }}><Car w={500} lan={-1010 * lui} color={C.acc} /></div></div>
        <Pop at={t9 + 4} kieu="moc" style={{ left: 1560, top: 290 }}><svg width={220} height={370}><rect x={100} y={180} width={20} height={190} fill="#57534E" /><circle cx={110} cy={110} r={104} fill={C.bad} /><rect x={40} y={90} width={140} height={40} rx={8} fill="#fff" /></svg></Pop>
        <Pop at={w(b, 9, "quên")} kieu="treo" style={{ left: 380, top: 270 }}><div style={{ background: C.bad, borderRadius: 22, padding: "14px 34px", ...TO(58, "#fff"), textAlign: "center" }}>quên<br />tỉ lệ nền</div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Đếm một nghìn cái đầu ---------- */
const GIAN = [37, 142, 218, 305, 391, 476, 563, 688, 774, 915];
const OAN = (() => { const kq: number[] = []; let x = 11; while (kq.length < 50) { x = (x * 281 + 97) % 1000; if (!GIAN.includes(x) && !kq.includes(x)) kq.push(x); } return kq; })();
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), hienDo = w(b, 2, "10 đơn"), gom = muot(f, t6, t6 + 34, 0, 1), keu = w(b, 4, "báo") - 4, can = muot(f, w(b, 9, "đẻ") - 6, w(b, 9, "đẻ") + 26, 0, 1), an = muot(f, t10 + 6, t10 + 26, 0, 1);
  const vt = (i: number) => ({ x: 120 + (i % 50) * 34.3, y: 262 + Math.floor(i / 50) * 29.4 }), cum = (j: number) => ({ x: 200 + (j % 10) * 108, y: 330 + Math.floor(j / 10) * 96 });
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} h={8} />
        <Tit size={90}>Bỏ phần trăm, <Acc c={C.ok}>đếm đầu người</Acc></Tit>
        <Moc at={2} style={{ left: 260, top: DAT0 - 500 }}><ThungRac size={430} mo={muot(f, 10, 26, 0, 1) - muot(f, 62, 76, 0, 1)} /></Moc>
        {(() => { const k = muot(f, w(b, 0, "bỏ") - 8, w(b, 0, "bỏ") + 22, 0, 1); return <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 4) * (1 - muot(k, 0.86, 1, 0, 1)), transform: `translate(${900 - 560 * k}px, ${300 + 220 * k - Math.sin(k * Math.PI) * 230}px) rotate(${-k * 200}deg) scale(${1 - 0.5 * k})` }}><div style={{ ...TO(320, C.bad), lineHeight: 1 }}>%</div></div>; })()}
        {[SKY, ROSE, EMERALD, AMBER].map((c, i) => <Ng key={c} at={w(b, 0, "đếm") + i * 5} x={860 + i * 235} y={DAT0 - 300} size={280} shirt={c} look={(["bob", "long", "curly", "glasses"] as const)[i]} mood="happy" />)}
      </Phase>
      <Phase from={t1} to={t9 - 2}>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 1000 }, (_, i) => { const g = GIAN.indexOf(i), o = OAN.indexOf(i), { x, y } = vt(i), k0 = ti(f, t1 + ((i * 7) % 50) * 0.5, 7), chon = g >= 0 || o >= 0, j = g >= 0 ? g : 10 + o, c = cum(j), m = chon ? gom : 0, bat = g >= 0 ? ti(f, hienDo + g) : o >= 0 ? ti(f, keu + o * 1.1) : 0; if (!chon && gom >= 1) return null; return <path key={i} d={NG0} transform={`translate(${x + (c.x - x) * m} ${y + (c.y - y) * m}) scale(${(0.56 + 0.12 * bat) * (1 - m) + 1.62 * m})`} opacity={k0 * (chon ? 1 : (1 - gom) * (1 - 0.35 * ti(f, hienDo)))} fill={g >= 0 ? pha(f, hienDo + g, "#94A3B8", "#DC2626") : o >= 0 ? pha(f, keu + o * 1.1, "#94A3B8", "#F59E0B") : "#94A3B8"} />; })}
          {GIAN.map((i, g) => { const { x, y } = vt(i), at = t3 + 8 + g * 4, k = muot(f, at, at + 12, 0, 1); return <circle key={i} cx={x} cy={y - 14} r={24 + 34 * (1 - k)} fill="none" stroke="#DC2626" strokeWidth={6} opacity={k * (1 - gom) * (g === 9 ? 0.35 : 1)} />; })}</svg>
        <Tit size={76}><Swap at={t1} base={<><Acc>1.000</Acc> đơn</>} steps={[[t7, <>Chỉ <Acc c={C.bad}>10</Acc> lần là thật</>], [t6, <>Máy kêu <Acc>60 lần</Acc></>], [keu, <>Báo nhầm 5%: khoảng <Acc c="#B45309">50 đơn oan</Acc></>], [t3, <>Máy tóm <Acc c={C.bad}>gần hết 10</Acc></>], [hienDo, <><Acc c={C.bad}>10</Acc> gian lận, <Acc c={C.ink2}>990 sạch</Acc></>]]} /></Tit>
        {/* 10 trên 60 */}
        <Khi tu={t6 + 24}><Moc at={t6 + 26} style={{ left: 1400, top: 270 }}><div style={{ position: "relative", width: 200, height: 520, borderRadius: 24, overflow: "hidden", background: "#F59E0B" }}><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 520 / 6, background: "#DC2626" }} /><div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 40, background: "#1C1008", opacity: 0.13 }} /></div></Moc><Chu trai at={t6 + 32} x={1626} y={560} w={260} size={62} c="#B45309">50 oan</Chu><Chu trai at={t7} x={1626} y={276} w={260} size={62} c={C.bad}>10 thật</Chu><Khi tu={t8 - 2}><Pop at={t8 + 4} style={{ left: 1626, top: 350, zIndex: 4 }}><span style={TO(84, C.bad)}>≈16%</span></Pop></Khi></Khi>
        <Note top={862}>số minh hoạ · mỗi hình là một đơn, đủ 1.000 hình</Note>
      </Phase>
      <Phase from={t9} to={t10 - 2}>
        {/* khối 990 nứt ra 5% = 50, nặng hơn cả khối 10 */}
        <Tit size={76}><Swap at={t9} base={<>Đám đông sạch <Acc>quá lớn</Acc></>} steps={[[w(b, 9, "đẻ") - 4, <>5% của nó <Acc c={C.bad}>nặng hơn</Acc> mọi gian lận</>]]} /></Tit>
        <Dat y={DAT0} h={8} />
        {/* 1 đơn = 200px² : 990 → 330×600, 50 → 330×30, 10 → 66×30 (phóng chung 1 tỷ lệ) */}
        <Moc at={t9 + 2} style={{ left: 130, top: DAT0 - 600 }}><div style={{ width: 330, height: 600, background: "#94A3B8", borderRadius: "14px 14px 0 0", boxShadow: "inset -44px 0 0 rgba(28,16,8,.12)" }} /></Moc><Chu at={t9 + 8} x={295} y={520} w={330} size={64} c="#fff">990<br />sạch</Chu>
        <div style={{ position: "absolute", left: 130, top: DAT0 - 600, width: 330, height: 30, background: "#F59E0B", opacity: ti(f, w(b, 9, "nên")) }} />
        <Ten at={w(b, 9, "5%")} d="M480 250 Q620 190 760 320" c="#B45309" net={12} />
        <div style={{ position: "absolute", left: 700, top: 270, opacity: ti(f, w(b, 9, "nên")) }}><CanDia w={1100} nghieng={-1.6 * can} trai={<div style={{ width: 330, height: 150, background: "#F59E0B", borderRadius: 14, display: "grid", placeItems: "center", ...TO(70, "#fff"), boxShadow: "inset 0 12px 0 rgba(255,255,255,.3)" }}>50 oan</div>} phai={<div style={{ width: 200, height: 50, background: "#DC2626", borderRadius: 10, display: "grid", placeItems: "center", ...TO(40, "#fff") }}>10 thật</div>} /></div>
        <Note top={862}>số minh hoạ · dải cam trên khối xám = 5% chiều cao</Note>
      </Phase>
      <Phase from={t10}>
        {/* cá to nuốt cá bé */}
        <div style={{ position: "absolute", left: 100, top: 240, width: 1720, height: 600, borderRadius: 46, background: "#BFE6F7", boxShadow: "inset 0 -60px 0 rgba(28,16,8,.07)" }} />
        <Tit size={80}><Acc c="#1E3A8A">Độ hiếm</Acc> nuốt <Acc c={C.bad}>độ chính xác</Acc></Tit>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - muot(an, 0.7, 0.95, 0, 1), transform: `translate(${1430 - 300 * an}px, ${540 + Math.sin(f / 9) * 8}px)` }}><svg width={10} height={10} style={{ overflow: "visible" }}><g transform="scale(-1 1)"><Ca c="#EF4444" s={3.4} /></g><text x={-2} y={16} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={54} fill="#fff">95%</text></svg></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t10) }}><g transform={`translate(${90 * an + Math.sin(f / 14) * 8} ${Math.sin(f / 12) * 6})`}><path d={`M330 540 L${170 + Math.sin(f / 6) * 14} 400 V680Z`} fill="#1E3A8A" /><path d={`M300 540 Q420 320 760 320 Q960 326 1070 ${440 - 26 * (1 - an)} L900 548 L1070 ${640 + 26 * (1 - an)} Q960 762 740 760 Q420 756 300 540Z`} fill="#1D4ED8" /><path d="M330 580 Q460 740 740 744 Q930 744 1030 660 Q940 762 740 760 Q440 756 330 580Z" fill="#1C1008" opacity={0.2} /><circle cx={900} cy={430} r={24} fill="#fff" /><circle cx={906} cy={430} r={12} fill="#111827" /><text x={650} y={570} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={120} letterSpacing={-5} fill="#fff">hiếm</text></g></svg>
      </Phase>
    </>
  );
};

/* ---------- 03. Cùng một cái bẫy, đội ba lốt ---------- */
const La: React.FC<{ w: number; c?: string }> = ({ w: W, c = "#E7E5E4" }) => <svg width={W} height={W * 0.66} viewBox="0 0 150 99" style={{ display: "block" }}><rect width={150} height={99} rx={9} fill={c} /><path d="M4 6 L75 58 L146 6" stroke="#1C1008" strokeOpacity={0.25} strokeWidth={6} fill="none" /><path d="M0 88 H150 V90 Q150 99 141 99 H9 Q0 99 0 90Z" fill="#1C1008" opacity={0.1} /></svg>;
const LOT = [["thư rác", SKY], ["hồ sơ", AMBER], ["khách rời", ROSE]] as const, LK = ["bob", "curly", "long", "glasses", "bun", "short"] as const, AOM = [SKY, ROSE, EMERALD, AMBER, "#8B5CF6", SLATE];
const GIOI = [3, 9, 14], ROT = [1, 3, 4, 6, 7, 8, 10, 11, 12, 14, 16, 17, 5, 13];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), hd = w(b, 3, "dìm") - 24, chim = muot(f, hd + 24, hd + 68, 0, 1), quet = muot(f, w(b, 5, "bộ"), w(b, 5, "bộ") + 60, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        {/* ba cái còi giống hệt, mỗi cái đeo một bộ râu và một cái mũ */}
        <Dat y={DAT0} h={8} />
        <Tit size={84}><Swap at={2} base={<>Một cái bẫy, <Acc c={C.bad}>nhiều lốt</Acc></>} steps={[[w(b, 1, "tìm") - 4, <>Cứ săn <Acc c={C.bad}>thứ hiếm</Acc> là gặp</>]]} /></Tit>
        {LOT.map(([t, c], i) => { const at = [4, s(b, 1), s(b, 1, 0.5)][i], x = 130 + i * 580; return <Pop key={t} at={at} kieu="moc" style={{ left: x, top: 306 }}><div style={{ position: "relative", width: 500, height: 530 }}><svg width={500} height={530} viewBox="0 0 500 530" style={{ overflow: "visible" }}><path d="M70 440 V236 Q70 80 250 80 Q430 80 430 236 V440Z" fill="#EF4444" /><path d="M330 98 Q430 130 430 236 V440 H350 V236 Q350 140 330 98Z" fill="#1C1008" opacity={0.17} /><path d="M112 250 Q116 150 200 124" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.45} /><rect x={30} y={430} width={440} height={100} rx={20} fill="#44403C" />{[180, 320].map((xx) => <g key={xx}><circle cx={xx} cy={250} r={52} fill="#fff" stroke="#1C1917" strokeWidth={13} /><circle cx={xx + Math.sin(f / 17 + i) * 14} cy={252} r={17} fill="#1C1917" /></g>)}<path d="M232 248 H268" stroke="#1C1917" strokeWidth={13} /><path d="M250 340 Q200 300 150 344 Q200 394 250 356 Q300 394 350 344 Q300 300 250 340Z" fill="#44280F" /><g transform={`translate(0 ${Math.sin(f / 10 + i) * 5})`}><rect x={110} y={66} width={280} height={34} rx={14} fill={c} /><path d="M160 72 V-10 Q160 -36 186 -36 H314 Q340 -36 340 -10 V72Z" fill={c} /><path d="M296 -36 H314 Q340 -36 340 -10 V72 H296Z" fill="#1C1008" opacity={0.17} /></g></svg><div style={{ position: "absolute", left: 0, right: 0, top: 448, textAlign: "center", ...TO(52, "#fff") }}>{t}</div></div></Pop>; })}
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        {/* thùng spam đầy ắp, bản hợp đồng chìm dần */}
        <Tit size={76}><Swap at={t2} base={<>Lọc thư rác: đúng <Acc c={C.ok}>99%</Acc></>} steps={[[hd, <>1% sai đủ <Acc c={C.bad}>dìm một hợp đồng</Acc></>]]} /></Tit>
        <div style={{ position: "absolute", left: 300, top: 0, width: 1320, height: 836, overflow: "hidden" }}>
          {Array.from({ length: 70 }, (_, i) => { const at = t2 + 6 + i * 2.6, r = nay(f, at, 14), x = 60 + ((i * 263) % 1050 + (i % 7) * 23) % 1050, y = 700 - Math.floor(i / 10) * 44 - ((i * 7) % 30); return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, at, 5), transform: `translate(${x}px, ${y - r * (y - 214)}px) rotate(${((i * 37) % 50) - 25}deg)` }}><La w={170} c={["#D6D3D1", "#C7C1BB", "#E7E5E4"][i % 3]} /></div>; })}
          <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, hd - 4), transform: `translate(480px, ${240 - (1 - muot(f, hd - 4, hd + 14, 0, 1)) * 110 + 270 * chim}px) rotate(${-6 + 14 * chim}deg)` }}><div style={{ width: 380, height: 240, borderRadius: 18, background: "#FDE68A", border: "9px solid #F59E0B", boxSizing: "border-box", display: "grid", placeItems: "center", ...TO(66, "#78350F") }}>Hợp đồng</div></div>
          {Array.from({ length: 24 }, (_, i) => { const at = hd + 24 + i * 1.8, r = nay(f, at, 14), x = 330 + ((i * 197) % 520), y = 640 - Math.floor(i / 6) * 58; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, at, 5), transform: `translate(${x}px, ${y - r * (y - 214)}px) rotate(${((i * 53) % 44) - 22}deg)` }}><La w={180} c={["#E7E5E4", "#D6D3D1", "#C7C1BB"][i % 3]} /></div>; })}
        </div>
        <Pop at={t2} kieu="moc" style={{ left: 260, top: 560, zIndex: 3 }}><svg width={1400} height={280} viewBox="0 0 1400 280"><path d="M0 0 H50 L70 230 H1330 L1350 0 H1400 L1370 250 Q1366 280 1336 280 H64 Q34 280 30 250Z" fill="#475569" /><path d="M52 130 H1348 L1338 230 H62Z" fill="#475569" /><path d="M52 130 H1348 V146 H52Z" fill="#fff" opacity={0.2} /><text x={700} y={216} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={84} letterSpacing={2} fill="#fff">SPAM</text></svg></Pop>
        <Note top={862}>hình minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        {/* 18 hồ sơ, 3 người xuất sắc; chổi lọc gạt rơi cả người giỏi */}
        <Dat y={DAT0} h={8} />
        <Tit size={78}><Swap at={t4} base={<>Sàng lọc <Acc>hồ sơ</Acc></>} steps={[[w(b, 5, "quét") - 4, <>Quét nhầm cả <Acc c={C.bad}>người giỏi</Acc></>], [t5, <>Người xuất sắc: <Acc c="#B45309">thiểu số</Acc></>]]} /></Tit>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 838, overflow: "hidden" }}>{Array.from({ length: 18 }, (_, i) => { const sao = GIOI.includes(i), cot = i % 9, x = 112 + cot * 190, y = 250 + Math.floor(i / 9) * 286, at = t4 + 4 + i * 1.5, qua = w(b, 5, "bộ") + (cot / 9) * 60 + 5, r = ROT.includes(i) ? Math.max(0, f - qua) : 0; return f < at || r > 44 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: r ? 3 : 1, opacity: ti(f, at) * muot(r, 26, 42, 1, 0), transform: `translate(${x}px, ${y + (r * r) / 2.6}px) rotate(${r * (i % 2 ? 1.6 : -1.6)}deg)` }}><div style={{ position: "relative", width: 172, height: 262, borderRadius: 16, background: "#fff", border: `7px solid ${sao ? pha(f, w(b, 5, "xuất"), "#D6D3D1", "#F59E0B") : "#D6D3D1"}`, boxSizing: "border-box", overflow: "hidden" }}><div style={{ position: "absolute", left: 14, top: 10 }}><Person size={130} shirt={AOM[(i * 5 + 1) % 6]} look={LK[(i * 5 + (i >> 1)) % 6]} mood="neutral" /></div>{[0, 1, 2].map((j) => <div key={j} style={{ position: "absolute", left: 18, top: 160 + j * 28, width: [120, 92, 106][(i + j) % 3], height: 14, borderRadius: 7, background: "#E7E5E4" }} />)}{sao && <svg width={62} height={62} viewBox="0 0 24 24" style={{ position: "absolute", right: 4, bottom: 4, opacity: ti(f, w(b, 5, "xuất")) }}><path d="M12 1.5 L15 8.6 L22.6 9.2 L16.8 14.2 L18.6 21.6 L12 17.6 L5.4 21.6 L7.2 14.2 L1.4 9.2 L9 8.6Z" fill="#F59E0B" /></svg>}</div></div>; })}</div>
        <div style={{ position: "absolute", left: 0, top: 236, zIndex: 4, opacity: ti(f, w(b, 5, "bộ") - 4) * (1 - ti(f, w(b, 5, "bộ") + 64)), transform: `translateX(${80 + 1720 * quet}px)` }}><svg width={50} height={600}><rect x={12} width={26} height={600} rx={13} fill="#475569" /><rect x={18} width={6} height={600} rx={3} fill="#fff" opacity={0.4} /></svg></div>
        <Note top={862}>hình minh hoạ · 18 hồ sơ, 3 người xuất sắc</Note>
      </Phase>
      <Phase from={t6}>
        {/* danh sách "sắp rời" 20 người: 7 rời thật, 13 vẫn ở lại */}
        <Dat y={DAT0} h={8} />
        <Tit size={76}><Swap at={t6} base={<>Danh sách <Acc c={C.bad}>“sắp rời”</Acc></>} steps={[[t8, <>Tặng cả loạt: <Acc c={C.bad}>đốt tiền</Acc></>], [w(b, 7, "phần") - 6, <>Phần lớn <Acc c={C.ok}>vẫn ở lại</Acc></>], [t7, <>Mỗi tháng chỉ <Acc c={C.bad}>3%</Acc> rời</>]]} /></Tit>
        <Moc at={t6 + 4} style={{ left: 1500, top: DAT0 - 512 }}><Cua size={320} c="#B45309" mo={muot(f, w(b, 7, "danh") - 10, w(b, 7, "danh") + 8, 0, 1)} /></Moc>
        {Array.from({ length: 20 }, (_, i) => { const roi = [2, 6, 9, 11, 13, 16, 18].includes(i), k0 = [2, 6, 9, 11, 13, 16, 18].indexOf(i), x = 106 + (i % 5) * 268, y = 236 + Math.floor(i / 5) * 150, di = w(b, 7, "danh") + 6 + k0 * 5, k = roi ? muot(f, di, di + 34, 0, 1) : 0, at = t6 + 6 + i * 1.5; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: roi ? 3 : 2, opacity: ti(f, at) * (1 - muot(k, 0.82, 1, 0, 1)), transform: `translate(${x + (1590 - x) * k}px, ${y + (620 - y) * k}px)` }}><Person size={148} shirt={AOM[(i * 5 + 1) % 6]} look={LK[(i * 5 + (i >> 2)) % 6]} mood={roi ? "worried" : "happy"} walk={k > 0 ? f : undefined} /></div>; })}
        {/* voucher cháy trên tay người chẳng định đi đâu */}
        <Khi tu={t8 - 2}>{Array.from({ length: 20 }, (_, i) => i).filter((i) => ![2, 6, 9, 11, 13, 16, 18].includes(i)).map((i, j) => { const at = w(b, 8, "voucher") - 4 + j * 1.6, x = 226 + (i % 5) * 268, y = 268 + Math.floor(i / 5) * 150, ch = muot(f, w(b, 8, "đốt") + j, w(b, 8, "đốt") + j + 40, 0, 1); return f < at ? null : <div key={i} style={{ position: "absolute", left: x, top: y, zIndex: 4, transform: `scale(${swing(f, at, 11, 170)})` }}><svg width={140} height={110} viewBox="0 0 140 110" style={{ overflow: "visible" }}><path d="M6 34 H134 V54 a11 11 0 0 0 0 22 V96 H6 V76 a11 11 0 0 0 0 -22Z" fill={pha(ch * 9, 0, "#10B981", "#44403C")} /><text x={70} y={80} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={38} fill="#fff">quà</text>{[34, 70, 106].map((q, r) => <path key={q} opacity={ti(f, w(b, 8, "đốt") + j)} d={`M${q} ${-14 - Math.sin(f / 3 + r + j) * 9} Q${q + 26} 18 ${q + 13} 38 Q${q} 46 ${q - 13} 38 Q${q - 24} 18 ${q} ${-14 - Math.sin(f / 3 + r + j) * 9}Z`} fill={r % 2 ? "#FBBF24" : "#F97316"} />)}</svg></div>; })}</Khi>
        <Note top={862}>số minh hoạ · 20 người bị gắn cờ bởi bộ lọc đúng 95%: khoảng 7 rời thật</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Phản xạ gõ đầu gối, và máy dò kim loại ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), go = w(b, 1, "phản"), bua = muot(f, go - 12, go, 0, 1) - muot(f, go + 4, go + 22, 0, 1), da = muot(f, go, go + 9, 0, 1) - 0.75 * muot(f, go + 14, go + 40, 0, 1), xoa = muot(f, w(b, 0, "Bayes") + 4, w(b, 0, "Bayes") + 38, 0, 1), dt = muot(f, t2, t4 - 20, 0, 1), dX = 260 + 1120 * dt, mo = muot(f, t5, t5 + 20, 0, 1);
  const vat = [380, 560, 760, 930, 1120, 1330];
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Moc at={0} style={{ left: 220, top: 118 }}><div style={{ width: 1480, height: 710, boxSizing: "border-box", borderRadius: 30, background: "#1F4D3A", border: "26px solid #A9793F" }} /></Moc>
        <div style={{ position: "absolute", left: 300, top: 300, width: 1320, textAlign: "center", clipPath: `inset(0 0 0 ${xoa * 100}%)`, opacity: ti(f, 3), ...TO(140, "#F0FDF4"), lineHeight: 1.3 }}>P(A|B) =<br />P(B|A)·P(A) / P(B)</div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 0, "Bayes") - 8), transform: `translate(${230 + 1300 * xoa}px, ${430 + Math.sin(f / 2.6) * 100}px) rotate(12deg)` }}><svg width={200} height={130}><rect width={200} height={76} rx={16} fill="#92592B" /><rect y={64} width={200} height={60} rx={12} fill="#D6D3D1" /></svg></div>
        <Khi tu={w(b, 0, "tự") - 4}><Chu at={w(b, 0, "tự")} x={960} y={160} w={1300} size={84} c="#FDE68A">không cần thuộc</Chu></Khi>
      </Phase>
      <Phase from={t1} to={t2 - 2}>
        {/* búa phản xạ gõ gối: chân bật lên, câu hỏi bật ra */}
        <Dat y={DAT0} h={8} />
        <Moc at={t1} style={{ left: 100, top: 300 }}><svg width={900} height={536} viewBox="0 0 900 536" style={{ overflow: "visible" }}><rect x={0} y={190} width={440} height={70} rx={24} fill="#7DD3FC" /><rect x={30} y={256} width={40} height={280} fill="#64748B" /><rect x={360} y={256} width={40} height={280} fill="#64748B" /><path d="M20 60 H440 Q520 60 520 130 Q520 196 450 196 H20Z" fill="#1D4ED8" /><path d="M20 150 H510 Q498 196 450 196 H20Z" fill="#1C1008" opacity={0.16} /><g transform={`rotate(${-58 * da} 450 130)`}><path d="M392 130 Q392 74 450 74 Q508 74 508 130 L494 400 H414Z" fill="#1D4ED8" /><path d="M470 78 Q508 90 508 130 L494 400 H466Z" fill="#1C1008" opacity={0.16} /><path d="M414 396 H494 V436 H560 Q592 440 592 484 H414Z" fill="#26211F" /></g><g transform={`rotate(${30 - 62 * bua} 830 -40)`}><path d="M830 -40 L640 130" stroke="#A8A29E" strokeWidth={26} strokeLinecap="round" /><path d="M570 116 L648 60 L706 140 L628 196Z" fill="#DC2626" /></g></svg></Moc>
        <Pop at={go + 6} kieu="xoay" style={{ left: 960, top: 330 }}><div style={{ width: 860, boxSizing: "border-box", borderRadius: 50, background: C.acc, padding: "44px 40px 52px", textAlign: "center", ...TO(108, "#fff") }}>Thứ này vốn<br />hiếm cỡ nào?</div></Pop>
        <Tit size={78}>Một câu hỏi <Acc>phản xạ</Acc></Tit>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        {/* dò kim loại trên bãi biển: máy kêu sáu lần, đào lên năm cái nắp chai */}
        <div style={{ position: "absolute", left: 100, top: 230, width: 1720, height: 610, borderRadius: 44, background: "#BAE6FD", overflow: "hidden" }}><svg width={1720} height={610}><path d="M0 210 Q430 190 860 210 T1720 205 V610 H0Z" fill="#38BDF8" /><path d={`M0 ${292 + Math.sin(f / 16) * 6} Q430 ${262 + Math.sin(f / 13) * 8} 860 290 T1720 286 V610 H0Z`} fill="#FDE3A7" /><circle cx={1500} cy={96} r={56} fill="#FDE047" /></svg></div>
        <Tit size={74}><Swap at={t2} base={<>Đếm trên <Acc>1.000 ca</Acc></>} steps={[[w(b, 3, "mặc"), <>Phần lớn cảnh báo sẽ là <Acc c={C.bad}>oan</Acc></>], [t3, <>Săn thứ <Acc c="#B45309">rất hiếm</Acc></>]]} /></Tit>
        {vat.map((x, i) => { const at = t2 + (Math.acos(1 - (x - 260) / 560) / Math.PI) * (t4 - 20 - t2) + 4, that = i === 4, k = f < at ? 0 : swing(f, at, 11, 120); return <React.Fragment key={x}><div style={{ position: "absolute", left: x + 60, top: 740, width: 130, height: 34, borderRadius: "50%", background: "#1C1008", opacity: 0.16 * ti(f, at) }} /><div style={{ position: "absolute", left: x + 70, top: 640, opacity: ti(f, at, 6), transform: `translateY(${(1 - k) * 90}px)` }}>{that ? <Coin at={0} size={120} /> : <svg width={110} height={110} viewBox="0 0 110 110"><circle cx={55} cy={55} r={48} fill="#94A3B8" stroke="#64748B" strokeWidth={12} strokeDasharray="13 9" /><circle cx={55} cy={55} r={34} fill="#CBD5E1" /></svg>}</div></React.Fragment>; })}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t2 + 2), transform: `translateX(${dX - 250}px)` }}><div style={{ position: "absolute", left: 0, top: 318 }}><Person size={330} shirt={ROSE} look="short" beard mood="neutral" walk={f} /></div><svg width={600} height={840} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g transform={`rotate(${Math.sin(f / 7) * 5} 250 560)`}><path d="M236 548 L400 734" stroke="#334155" strokeWidth={17} strokeLinecap="round" /><rect x={212} y={520} width={74} height={50} rx={12} fill="#475569" /><circle cx={250} cy={545} r={11} fill="#F87171" opacity={0.25 + 0.75 * Math.max(...vat.map((x) => { const at = t2 + (Math.acos(1 - (x - 260) / 560) / Math.PI) * (t4 - 20 - t2); return Math.max(0, 1 - Math.abs(f - at) / 12); }))} /><ellipse cx={410} cy={742} rx={80} ry={22} fill="none" stroke="#334155" strokeWidth={15} /></g></svg></div>
        <Note top={862}>hình minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} h={8} />
        <Tit size={78}><Swap at={t4} base={<>Cảnh báo <Acc c={C.bad}>không phải lệnh khoá</Acc></>} steps={[[t5, <>Nó là <Acc c={C.ok}>lời mời xem kỹ</Acc></>]]} /></Tit>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t4 + 2) * (1 - 0.7 * mo), transform: `translate(${640 - 520 * mo}px, 250px) rotate(${-10 * mo}deg)`, transformOrigin: "50% 100%" }}><Icon name="lock" size={580} /></div>
        <Khi tu={t5 - 2}><div style={{ position: "absolute", left: 840, top: 0, transform: `translateY(${(1 - mo) * 60}px)` }}><svg width={860} height={840} style={{ overflow: "visible" }}><path d="M60 430 L430 200 L800 430 V816 H60Z" fill="#B45309" /></svg><div style={{ position: "absolute", left: 130, top: 480 - 190 * muot(f, t5 + 10, t5 + 34, 0, 1), width: 600, height: 380, borderRadius: 18, background: "#FFFDF6", border: "5px solid #E7D3A1", boxSizing: "border-box", textAlign: "center", paddingTop: 30, ...TO(76) }}>Mời xem kỹ<br /><Acc c={C.bad}>đơn #4471</Acc></div><svg width={860} height={840} style={{ position: "absolute", left: 0, top: 0 }}><path d="M60 430 L430 660 L800 430 V816 H60Z" fill="#F59E0B" /><path d="M60 816 L430 600 L800 816Z" fill="#FBBF24" /><path d="M60 816 L430 600 L800 816" stroke="#1C1008" strokeOpacity={0.14} strokeWidth={8} fill="none" /></svg></div><Pop at={t5 + 24} style={{ left: 1500, top: 500, zIndex: 4 }}><Lup size={320} /></Pop></Khi>
      </Phase>
      <Phase from={t6}>
        {/* nhiệt kế biết sốt, không biết vì sao sốt */}
        <Dat y={DAT0} h={8} />
        <Tit size={76}><Swap at={t6} base={<>Tín hiệu đúng, <Acc c={C.bad}>chưa có nguyên nhân</Acc></>} steps={[[t7, <>Biết <Acc c={C.ok}>ai sắp rời</Acc>, chưa biết <Acc c={C.bad}>vì sao</Acc></>]]} /></Tit>
        <Ng at={t6} x={620} y={DAT0 - 560} size={560} shirt={SKY} look="curly" mood="neutral" moc={[[t6 + 14, "worried"]]} />
        <Pop at={t6 + 6} kieu="roi" style={{ left: 260, top: 236 }}><svg width={240} height={600} viewBox="0 0 240 600"><rect x={70} y={10} width={100} height={450} rx={50} fill="#fff" stroke="#94A3B8" strokeWidth={14} /><circle cx={120} cy={500} r={84} fill="#fff" stroke="#94A3B8" strokeWidth={14} /><circle cx={120} cy={500} r={60} fill={C.bad} /><rect x={100} y={456 - 330 * muot(f, t6 + 14, t6 + 50, 0.1, 1)} width={40} height={60 + 330 * muot(f, t6 + 14, t6 + 50, 0.1, 1)} rx={20} fill={C.bad} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M176 ${90 + i * 74} h34`} stroke="#94A3B8" strokeWidth={10} strokeLinecap="round" />)}</svg></Pop>
        <Khi tu={t7 - 2}><Pop at={w(b, 7, "ai")} kieu="roi" style={{ left: 1130, top: DAT0 - 250 }}><svg width={290} height={250} viewBox="0 0 290 250"><path d="M95 50 V22 Q95 4 113 4 H177 Q195 4 195 22 V50" stroke="#78350F" strokeWidth={17} fill="none" /><rect x={4} y={44} width={282} height={202} rx={26} fill="#B45309" /><path d="M232 44 H260 Q286 44 286 70 V220 Q286 246 260 246 H232Z" fill="#1C1008" opacity={0.16} /><rect x={54} y={44} width={24} height={202} fill="#FBBF24" /><rect x={212} y={44} width={24} height={202} fill="#FBBF24" /></svg></Pop><Pop at={w(b, 7, "vì")} kieu="xoay" style={{ left: 1390, top: 250 }}><div style={{ ...TO(400, C.bad), lineHeight: 1, transform: `rotate(${Math.sin(f / 9) * 6}deg)` }}>?</div></Pop></Khi>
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
          <Pop at={s(b, 0)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}><Strike at={s(b, 0, 1)}>làm Bayes hộ bạn</Strike></Tag></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative", font: `600 32px ${FONT}`, color: C.ink2 }}>người ta sai ở tỉ lệ nền vì <Acc>lười đếm</Acc></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Pop at={s(b, 2)} style={{ left: 310, top: 200, width: 1300 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>12 tháng qua, bao nhiêu phần trăm đơn bị xác nhận là gian lận thật?</UserBubble></div>
              <Pop at={s(b, 2, 3)} style={{ position: "relative", marginTop: 22, display: "inline-block", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 22, padding: "18px 26px" }}>
                <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Tỷ lệ đơn gian lận · 12 tháng</div>
                <div style={{ font: `800 80px ${DISPLAY}` }}>0,8%</div>
                <div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>1.204 / 150.512 đơn</div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Note at={s(b, 2, 3)} left={310} top={720}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 360, top: 200, width: 1200 }}>
          <AppWindow title="Metrics · Two-Metric Formula" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ font: `700 32px ${FONT}` }}>Tỷ lệ đơn gian lận</div>
              <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20 }}>
                <Tag color={C.ink} bg="#FEF2F2" size={28}>A · đơn gian lận xác nhận</Tag><span style={{ font: `800 40px ${FONT}` }}>÷</span><Tag color={C.ink} bg={C.bg2} size={28}>B · tổng đơn</Tag>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}><Tag color={C.ink3} bg={C.bg2} size={22}>Ratio · A ÷ B</Tag><Tag color={C.ink3} bg={C.bg2} size={22}>percent</Tag><Tag color={C.ink3} bg={C.bg2} size={22}>NULLIF chống chia 0</Tag></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 600, display: "flex", justifyContent: "center", gap: 30 }}>
          {[SKY, AMBER, EMERALD].map((c, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}><Person size={80} shirt={c} mood="neutral" /><Tag color={C.ink} bg={C.bg2} size={26}>0,8%</Tag></div>)}
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Big at={s(b, 5)} top={260} size={50}>Công cụ <Strike at={s(b, 5, 1)}>quyết hộ</Strike></Big>
        <Big at={s(b, 6)} top={400} size={56}>đưa con số nền ra nhanh → <Acc>kịp ngờ vực</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 05. Kim trong đống rơm, con rối cắt dây + outro ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), hoi = w(b, 1, "thứ"), cat = w(b, 3, "điều"), dut = muot(f, cat, cat + 16, 0, 1), giat = Math.sin(f / 5) * 34 * (1 - dut);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} h={8} />
        <Tit size={80}><Swap at={0} base={<>Nhớ thế này</>} steps={[[hoi, <>Thứ này vốn <Acc c={C.bad}>hiếm cỡ nào?</Acc></>], [t1, <>Nghe “chính xác <Acc>95%</Acc>”…</>]]} /></Tit>
        <Moc at={2} style={{ left: 330, top: 300 }}><svg width={1260} height={536} viewBox="0 0 1260 536"><path d="M0 536 Q60 300 260 190 Q440 20 640 14 Q860 20 1010 200 Q1210 310 1260 536Z" fill="#EAB308" /><path d="M900 90 Q1000 180 1010 200 Q1210 310 1260 536 H1010 Q1010 270 900 90Z" fill="#1C1008" opacity={0.12} />{Array.from({ length: 150 }, (_, i) => { const u = ((i * 0.618) % 1), x = 50 + u * 1160, tran = 536 - 510 * Math.pow(Math.sin(u * Math.PI), 0.8), y = tran + 26 + ((i * 0.377) % 1) * (510 - tran), g = ((i * 47) % 70) - 35; return y > 520 ? null : <path key={i} d={`M${x - 42} ${y} l84 ${g * 0.8}`} stroke={i % 3 ? "#CA8A04" : "#FDE68A"} strokeWidth={7} strokeLinecap="round" opacity={0.8} />; })}</svg></Moc>
        {/* cây kim, rồi kính lúp rà tới */}
        <svg width={200} height={200} style={{ position: "absolute", left: 1010, top: 480, opacity: ti(f, hoi) }}><path d="M30 170 L160 36" stroke="#E2E8F0" strokeWidth={15} strokeLinecap="round" /><path d="M30 170 L160 36" stroke="#475569" strokeWidth={5} strokeLinecap="round" transform="translate(5 5)" /><ellipse cx={156} cy={42} rx={14} ry={8} fill="#EAB308" transform="rotate(-46 156 42)" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t1), transform: `translate(${muot(f, t1, hoi + 24, 420, 985) + Math.sin(f / 13) * 14}px, ${muot(f, t1, hoi + 24, 370, 420) + Math.cos(f / 11) * 16}px)` }}><Lup size={420} /></div>
      </Phase>
      <Phase from={t2} to={t3 - 2}>
        {/* 12 cái còi hú, chỉ 2 cái kêu đúng (10/60) */}
        <Tit size={80}>Hiếm: <Acc c={C.bad}>rất nhiều</Acc> báo động giả</Tit>
        {Array.from({ length: 12 }, (_, i) => { const that = i === 2 || i === 9, at = t2 + 4 + ((i * 5) % 12) * 2.4, k = ti(f, w(b, 2, "giả"), 10); return <Pop key={i} at={at} kieu="moc" style={{ left: 130 + (i % 6) * 286, top: 262 + Math.floor(i / 6) * 292 }}><div style={{ opacity: that ? 1 : 1 - 0.6 * k, transform: `rotate(${Math.sin(f * 0.9 + i) * 3 * (that ? 1 : 1 - k)}deg)`, transformOrigin: "50% 100%" }}><Coi size={250} sang f={f + i * 7} /></div>{that ? <Pop at={w(b, 2, "giả")} style={{ left: 0, width: 250, top: 206, textAlign: "center" }}><span style={TO(50, C.ok)}>thật</span></Pop> : <Pop at={w(b, 2, "giả") + i} style={{ left: 0, width: 250, top: 206, textAlign: "center" }}><span style={TO(50, C.ink3)}>giả</span></Pop>}</Pop>; })}
        <Note top={862}>hình minh hoạ · 2 trong 12, cùng tỷ lệ 10 trong 60</Note>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        {/* con rối: tín hiệu kéo dây tay, rồi dây đứt */}
        <Dat y={DAT0} h={8} />
        <Tit size={78}>Đừng để tín hiệu <Acc c={C.bad}>giật dây</Acc></Tit>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t3 + 2) }}><g transform={`translate(0 ${-8 * dut})`}><path d="M560 262 H1360" stroke="#92592B" strokeWidth={34} strokeLinecap="round" transform={`rotate(${Math.sin(f / 5) * 3} 960 262)`} /><path d={`M700 280 V${430 - giat * 0.5}`} stroke="#57504A" strokeWidth={7} /><path d={`M1220 270 V${430 + giat * 0.5}`} stroke="#57504A" strokeWidth={7} /></g>
          <path d={`M700 ${430 - giat * 0.5 + 60 * dut} V${600 - giat + 90 * dut}`} stroke="#57504A" strokeWidth={7} opacity={1 - dut} /><path d={`M1220 ${430 + giat * 0.5 + 60 * dut} V${600 + giat + 90 * dut}`} stroke="#57504A" strokeWidth={7} opacity={1 - dut} />
          {/* hai tay */}<path d={`M838 748 Q760 760 700 ${612 - giat + 130 * dut}`} stroke={SKY} strokeWidth={62} fill="none" strokeLinecap="round" /><circle cx={700} cy={606 - giat + 130 * dut} r={36} fill="#F2C6A4" /><path d={`M1082 748 Q1160 760 1220 ${612 + giat + 130 * dut}`} stroke={SKY} strokeWidth={62} fill="none" strokeLinecap="round" /><circle cx={1220} cy={606 + giat + 130 * dut} r={36} fill="#F2C6A4" /></svg>
        <Ng at={t3} x={750} y={DAT0 - 420} size={420} shirt={SKY} look="glasses" mood="worried" moc={[[cat + 10, "happy"]]} />
        <Pop at={t3 + 2} kieu="roi" style={{ left: 170, top: 250 }}><Coi size={330} sang f={f} /></Pop><Khi tu={cat - 20}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${1640 - 330 * muot(f, cat - 20, cat, 0, 1)}px, 340px) rotate(${-90 + Math.sin(f / 3) * 8 * (1 - dut)}deg)` }}><Icon name="scissors" size={230} /></div></Khi>
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Tỉ lệ nền" },
  "02": { S: B02, tag: "Đếm 1.000 đơn" },
  "03": { S: B03, tag: "Nhiều lốt" },
  "04": { S: B04, tag: "Câu hỏi phản xạ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_BASERATE = LV.total;
export const LongBaseRate = LV.Video;
