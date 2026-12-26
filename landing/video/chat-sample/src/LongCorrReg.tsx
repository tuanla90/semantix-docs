import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Swap, muot, swing,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, Note,
} from "./longkit";
import { Icon, Person, Car, Coin } from "./illus";
import { Bong, Dat, Dau, Lup, Num, Quan, Thung } from "./vat";
import { Khi, pha, Tan, ti } from "./mem";
import TJ from "../../videos/correlation-regression/timings.json";
import BJ from "../../videos/correlation-regression/beats.json";

/* BẢN DÀI "Tương quan & hồi quy" (slug correlation-regression). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Mọi con số là minh hoạ. Beat 04b: vi/dashboards/charts.md §8 (Scatter: X, Y, Color By)
   + vi/studio/metrics.md. Không hứa tính hồi quy/R² trong sản phẩm. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "correlation-regression");
/* phụ đề: số đọc bằng chữ → chữ số */
for (const [p, to] of [
  [["R", "bình", "phương"], "R²"], [["không", "phẩy", "tám", "lăm"], "0,85"], [["không", "phẩy", "chín"], "0,9"],
  [["không", "phẩy", "hai"], "0,2"], [["Không", "phẩy", "hai"], "0,2"], [["một", "phẩy", "tám"], "1,8"],
  [["trừ", "một"], "−1"], [["cộng", "một"], "+1"], [["mười", "hai", "tháng"], "12 tháng"],
  [["mười", "tới", "ba", "mươi", "triệu"], "10–30 triệu"], [["một", "trăm", "triệu"], "100 triệu"], [["tám", "mươi", "lăm", "phần", "trăm"], "85%"],
] as [string[], string][]) joinPhrase(TM, p, to);

/* ---------- biểu đồ phân tán dùng chung ---------- */
const rnd = (i: number, k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
type Shape = "up" | "down" | "loose" | "curve";
const pts = (n: number, shape: Shape, noise: number, seed = 1) => Array.from({ length: n }, (_, i) => {
  const x = 0.06 + 0.88 * (i + rnd(i, seed) * 0.6) / n;
  const base = shape === "down" ? 0.9 - 0.75 * x : shape === "curve" ? 0.12 + 0.75 * (1 - Math.exp(-4.2 * x)) : 0.12 + 0.72 * x;
  return [x, Math.min(0.97, Math.max(0.03, base + (rnd(i, seed + 7) - 0.5) * 2 * noise))];
});
const Scatter: React.FC<{
  at: number; W?: number; H?: number; data: number[][]; color?: string; fitAt?: number; fit?: [number, number];
  resAt?: number; xLabel?: string; yLabel?: string; colors?: string[]; xMax?: number; extendAt?: number;
}> = ({ at, W = 640, H = 420, data, color = C.acc, fitAt, fit = [0.12, 0.72], resAt, xLabel, yLabel, colors, xMax = 1, extendAt }) => {
  const f = useCurrentFrame();
  const X = (x: number) => 50 + (x / xMax) * (W - 70), Y = (y: number) => H - 40 - y * (H - 60);
  const fk = fitAt === undefined ? 0 : lerp(f, fitAt, fitAt + 18, 0, 1);
  const ek = extendAt === undefined ? 0 : lerp(f, extendAt, extendAt + 20, 0, 1);
  return (
    <svg width={W} height={H} style={{ overflow: "visible" }}>
      <line x1={50} y1={H - 40} x2={W} y2={H - 40} stroke={C.line} strokeWidth={2} />
      <line x1={50} y1={H - 40} x2={50} y2={10} stroke={C.line} strokeWidth={2} />
      {xLabel && <text x={W} y={H - 6} textAnchor="end" style={{ font: `600 20px ${FONT}`, fill: C.ink3 }}>{xLabel} →</text>}
      {yLabel && <text x={58} y={24} style={{ font: `600 20px ${FONT}`, fill: C.ink3 }}>↑ {yLabel}</text>}
      {resAt !== undefined && f >= resAt && data.map(([x, y], i) => (
        <line key={`r${i}`} x1={X(x)} y1={Y(y)} x2={X(x)} y2={Y(fit[0] + fit[1] * x)} stroke={ROSE} strokeWidth={2.5} strokeDasharray="4 4" opacity={lerp(f, resAt + i, resAt + i + 6, 0, 0.9)} />
      ))}
      {data.map(([x, y], i) => {
        const k = lerp(f, at + i * 1.2, at + i * 1.2 + 8, 0, 1);
        return <circle key={i} cx={X(x)} cy={Y(y)} r={9 * k} fill={colors ? colors[i % colors.length] : color} opacity={0.85} />;
      })}
      {fk > 0 && <line x1={X(0)} y1={Y(fit[0])} x2={X(0) + (X(1) - X(0)) * fk} y2={Y(fit[0] + fit[1] * fk)} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />}
      {ek > 0 && <line x1={X(1)} y1={Y(fit[0] + fit[1])} x2={X(1) + (X(xMax) - X(1)) * ek} y2={Y(fit[0] + fit[1] * (1 + (xMax - 1) * ek))} stroke={C.ink} strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round" />}
    </svg>
  );
};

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
/** hai dãy đã chuẩn hoá và vuông góc nhau: trộn theo rho thì hệ số r của đám điểm ra ĐÚNG bằng rho */
const chuan = (a: number[]) => { const m = a.reduce((x, y) => x + y, 0) / a.length, d = a.map((v) => v - m), sd = Math.sqrt(d.reduce((x, y) => x + y * y, 0) / a.length); return d.map((v) => v / sd); };
const dayX = (n: number) => chuan(Array.from({ length: n }, (_, i) => i + rnd(i, 3) * 0.9)), dayE = (n: number, k: number) => { const x = dayX(n), e = chuan(Array.from({ length: n }, (_, i) => rnd(i, k))), h = x.reduce((a, v, i) => a + v * e[i], 0) / n; return chuan(e.map((v, i) => v - h * x[i])); };
const X18 = dayX(18), E18 = dayE(18, 7), tron = (rho: number, i: number) => rho * X18[i] + Math.sqrt(1 - rho * rho) * E18[i];
/** loa quảng cáo */
const Loa: React.FC<{ w: number; c?: string; keu?: number }> = ({ w: W, c = C.acc, keu = 1 }) => { const f = useCurrentFrame(); return <svg width={W} height={W * 0.8} viewBox="0 0 300 240" style={{ display: "block", overflow: "visible" }}><path d="M62 88 L210 20 V210 L62 146Z" fill={c} /><path d="M62 124 L210 150 V210 L62 146Z" fill="#1C1008" opacity={0.16} /><rect x={20} y={80} width={56} height={74} rx={16} fill="#57504A" /><path d="M62 150 L86 218 H118 L104 158Z" fill="#3F3A37" /><ellipse cx={210} cy={115} rx={19} ry={96} fill="#3F3A37" /><path d="M80 92 L196 42" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} />{[0, 1].map((i) => <path key={i} d={`M${246 + i * 26} ${76 - i * 16} Q${268 + i * 30} 115 ${246 + i * 26} ${154 + i * 16}`} stroke={c} strokeWidth={11} fill="none" strokeLinecap="round" opacity={keu * (0.3 + 0.6 * Math.abs(Math.sin(f / 6 - i)))} />)}</svg>; };

/* ---------- 00. Hai thang máy, con mắt, và hai cái hộp ---------- */
const THANG: [string, number, number][] = [["T1", 12, 210], ["T2", 18, 245], ["T3", 10, 190], ["T4", 25, 300], ["T5", 22, 280], ["T6", 15, 230]];
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), m = [0, 1, 2, 3, 4].reduce((a, i) => a + muot(f, 24 + i * 28, 44 + i * 28, 0, 1), 0), i0 = Math.min(4, Math.floor(m)), noi = (k: 1 | 2) => THANG[i0][k] + (THANG[i0 + 1][k] - THANG[i0][k]) * (m - i0), hq = noi(1) * 17, hd = noi(2) * 1.42;
  const mat = Math.sin(f / 9), gat = f > t3 ? Math.abs(Math.sin((f - t3) / 7)) * 16 * (1 - muot(f, t3 + 46, t3 + 60, 0, 1)) : 0, van = muot(f, w(b, 7, "vặn"), w(b, 7, "vặn") + 26, 0, 1), nhuc = muot(f, w(b, 7, "nhúc"), w(b, 7, "nhúc") + 24, 0, 1), keo = Math.sin(f / 8);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        {/* hai thang máy: độ cao sàn = số của tháng, từ mặt đất lên, đúng tỷ lệ từng trục */}
        <Dat y={DAT0} h={10} />
        {([[240, hq, C.acc, "Chi quảng cáo", noi(1), "triệu"], [1160, hd, EMERALD, "Doanh thu", noi(2), "triệu"]] as const).map(([x, h, c, t, so, dv], i) => <React.Fragment key={t}><Moc at={i * 6} style={{ left: x, top: 128 }}><div style={{ width: 520, height: DAT0 - 128, boxSizing: "border-box", borderRadius: "24px 24px 0 0", background: "#EDE8E3", borderLeft: "18px solid #A8A29E", borderRight: "18px solid #A8A29E", borderTop: "24px solid #78716C" }}>{[1, 2, 3, 4].map((j) => <div key={j} style={{ position: "absolute", left: 18, width: 484, top: j * 136, height: 5, background: "#D6D0C9" }} />)}</div></Moc>
          <div style={{ position: "absolute", left: x + 256, top: 150, width: 8, height: Math.max(0, DAT0 - h - 150), background: "#57504A", opacity: ti(f, 8) }} />
          <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 6 + i * 6), transform: `translate(${x + 40}px, ${DAT0 - h}px)` }}><div style={{ width: 440, height: 170, borderRadius: 24, background: c, boxShadow: "inset 0 14px 0 rgba(255,255,255,.28), inset 0 -22px 0 rgba(28,16,8,.14)", textAlign: "center", paddingTop: 22, boxSizing: "border-box", ...TO(46, "#fff") }}>{t}<div style={{ fontSize: 76, lineHeight: 1 }}>{Math.round(so)} <span style={{ fontSize: 44 }}>{dv}</span></div></div></div></React.Fragment>)}
        <Pop at={10} style={{ left: 800, width: 320, top: 380 }} kieu="xoay"><div style={{ background: "#fff", borderRadius: 30, border: "7px solid #57504A", overflow: "hidden", textAlign: "center" }}><div style={{ background: C.bad, height: 50 }} /><div style={{ position: "relative", height: 170 }}>{THANG.map(([t], i) => <div key={t} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", ...TO(116), opacity: Math.max(0, 1 - Math.abs(m - i) * 2) }}>{t}</div>)}</div></div></Pop>
        <Note top={862}>số minh hoạ · mép trên buồng thang tính từ mặt đất, đúng tỷ lệ từng bên</Note>
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        {/* con mắt nhìn hai quả bóng lên xuống cùng nhau */}
        <Tit size={80}><Swap at={t2} base={<>Hai số này <Acc>có liên quan</Acc> không?</>} steps={[[t5, <>Câu <Acc c="#B45309">đáng tiền</Acc> là hai câu khác</>], [t4, <>Con mắt <Acc c={C.ok}>trả lời rồi</Acc></>]]} /></Tit>
        <Khi den={t5 + 2}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${gat}px)` }}><Moc at={t2} style={{ left: 510, top: 290 }}><svg width={900} height={500} viewBox="0 0 900 500" style={{ overflow: "visible" }}><path d="M0 250 Q220 0 450 0 Q680 0 900 250 Q680 500 450 500 Q220 500 0 250Z" fill="#fff" stroke="#57504A" strokeWidth={24} strokeLinejoin="round" /><g transform={`translate(${Math.sin(f / 23) * 60} ${-mat * 60})`}><circle cx={450} cy={250} r={168} fill={C.acc} /><path d="M450 82 A168 168 0 0 1 450 418 A230 230 0 0 0 450 82Z" fill="#1C1008" opacity={0.18} /><circle cx={450} cy={250} r={82} fill="#1C1917" /><circle cx={414} cy={206} r={32} fill="#fff" /></g></svg></Moc></div>
          {[[180, C.acc], [1560, EMERALD]].map(([x, c], i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2 + 6), transform: `translate(${x}px, ${440 - mat * 170}px)` }}><div style={{ width: 190, height: 190, borderRadius: 95, background: c as string, boxShadow: "inset -26px -12px 0 rgba(28,16,8,.16), inset 20px 20px 0 rgba(255,255,255,.25)" }} /></div>)}<Khi tu={w(b, 3, "có") - 4}><Dau at={w(b, 3, "có")} x={1230} y={650} size={110} c={C.ok} goc={-8}>Có</Dau></Khi></Khi>
        <Khi tu={t5}><Dat y={DAT0} h={8} />{[0, 1].map((i) => <Pop key={i} at={w(b, 5, "câu") + 6 + i * 8} kieu="roi" style={{ left: 250 + i * 800, top: DAT0 - 496 }}><Thung size={620} nhan={<span style={{ fontSize: 60 }}>{i + 1}</span>} /></Pop>)}</Khi>
      </Phase>
      <Phase from={t6}>
        <div style={{ position: "absolute", left: 100, top: 112, width: 845, height: 728, borderRadius: 38, background: "#EEF2FF" }} /><div style={{ position: "absolute", left: 975, top: 112, width: 845, height: 728, borderRadius: 38, background: "#ECFDF5" }} /><Khi den={t7 + 2}><Chu at={t6 + 8} x={1397} y={230} w={700} size={420} c="#A7F3D0">2</Chu></Khi>
        {/* 1: sợi dây buộc hai người chặt tới đâu */}
        <Chu at={t6} x={522} y={140} w={800} size={76}>Chặt cỡ nào?</Chu>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t6 + 10) }}><path d={`M330 660 Q522 ${700 + keo * 110} 714 660`} stroke="#B45309" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M330 660 Q522 ${700 + keo * 110} 714 660`} stroke="#FDE68A" strokeWidth={6} fill="none" strokeDasharray="12 18" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${-keo * -26}px)` }}><Ng at={t6 + 4} x={130} y={DAT0 - 400} size={360} shirt={C.acc} look="short" mood="neutral" /></div><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${keo * -26}px)` }}><Ng at={t6 + 8} x={556} y={DAT0 - 400} size={360} shirt={EMERALD} look="long" mood="neutral" /></div>
        {/* 2: vặn núm thêm một triệu, mực doanh thu nhích lên */}
        <Khi tu={t7}><Chu at={t7} x={1397} y={140} w={820} size={76}>Vặn 1, đổi mấy?</Chu><Pop at={t7 + 4} kieu="xoay" style={{ left: 1010, top: 330 }}><Num size={370} goc={-90 + 90 * van} c={C.acc} /></Pop><Chu at={w(b, 7, "thêm")} x={1195} y={710} w={420} size={54} c={C.acc}>+1 triệu</Chu>
          <Moc at={t7 + 8} style={{ left: 1500, top: 300 }}><div style={{ position: "relative", width: 230, height: 500, borderRadius: 36, background: "#fff", border: "14px solid #94A3B8", boxSizing: "border-box", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 460, transform: `translateY(${250 - 130 * nhuc + Math.sin(f / 8) * 4}px)`, background: EMERALD, boxShadow: "inset 0 14px 0 rgba(255,255,255,.35)" }} /></div></Moc><Pop at={w(b, 7, "bao")} style={{ left: 1500, width: 230, top: 500, textAlign: "center" }}><span style={TO(150)}>?</span></Pop></Khi>
        <Khi tu={t8 - 2}><Pop at={w(b, 8, "tương")} kieu="roi" style={{ left: 212, width: 620, top: 262, textAlign: "center" }}><span style={{ display: "inline-block", background: C.acc, borderRadius: 24, padding: "10px 40px 14px", ...TO(74, "#fff") }}>tương quan</span></Pop></Khi><Khi tu={t9 - 2}><Pop at={w(b, 9, "hồi")} kieu="roi" style={{ left: 1087, width: 620, top: 238, textAlign: "center", zIndex: 5 }}><span style={{ display: "inline-block", background: "#047857", borderRadius: 24, padding: "10px 40px 14px", ...TO(74, "#fff") }}>hồi quy</span></Pop></Khi>
      </Phase>
    </>
  );
};

/* ---------- 01. Thước r từ trừ một tới cộng một ---------- */
const ThuocR: React.FC<{ at: number; r: number }> = ({ at, r }) => { const f = useCurrentFrame(); return <Pop at={at} kieu="quet" style={{ left: 260, top: 112 }}><svg width={1400} height={170} viewBox="0 0 1400 170" style={{ overflow: "visible" }}><defs><linearGradient id="mauR" x1="0" x2="1"><stop offset="0" stopColor="#F43F5E" /><stop offset="0.5" stopColor="#E7E5E4" /><stop offset="1" stopColor="#10B981" /></linearGradient></defs><rect x={0} y={62} width={1400} height={46} rx={23} fill="url(#mauR)" />{[-1, -0.5, 0, 0.5, 1].map((v) => <g key={v}><path d={`M${700 + v * 660} 62 V108`} stroke="#1C1917" strokeWidth={v % 1 ? 4 : 7} />{v % 1 === 0 && <text x={700 + v * 660} y={156} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={46} fill={C.ink}>{v < 0 ? "−1" : v > 0 ? "+1" : "0"}</text>}</g>)}<g transform={`translate(${700 + r * 660} ${Math.sin(f / 9) * 2})`}><path d="M0 62 L-24 22 H24Z" fill="#1C1917" /><rect x={-40} y={-26} width={80} height={56} rx={16} fill="#1C1917" /><text y={17} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={44} fill="#fff">r</text></g></svg></Pop>; };
/** đám điểm 18 tháng, r đúng bằng rho */
const Dam18: React.FC<{ rho: number; x: number; y: number; kx: number; ky: number; c: string; R?: number; op?: number }> = ({ rho, x, y, kx, ky, c, R = 19, op = 1 }) => <g opacity={op}>{X18.map((v, i) => <circle key={i} cx={x + v * kx} cy={y - tron(rho, i) * ky} r={R} fill={c} />)}{X18.map((v, i) => <circle key={`s${i}`} cx={x + v * kx - R * 0.3} cy={y - tron(rho, i) * ky - R * 0.32} r={R * 0.26} fill="#fff" opacity={0.55} />)}</g>;
/** quan hệ cong: tăng nhanh rồi đi ngang; hệ số r tính thẳng từ các điểm này */
const CONG = Array.from({ length: 18 }, (_, i) => { const x = i / 17; return { x, y: 1 - Math.exp(-x * 13) + (rnd(i, 5) - 0.5) * 0.1 }; }), RCONG = (() => { const a = chuan(CONG.map((p) => p.x)), e = chuan(CONG.map((p) => p.y)); return a.reduce((t, v, i) => t + v * e[i], 0) / a.length; })();
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const rho = 0.6 + muot(f, t5 + 4, t5 + 46, 0, 0.38) + muot(f, t6 + 4, t6 + 50, 0, -0.98);
  const r = muot(f, w(b, 0, "chạy"), w(b, 0, "−1") + 8, 0, -1) + muot(f, w(b, 0, "−1") + 12, w(b, 0, "+1") + 14, 0, 2) + muot(f, t1, t2, 0, -0.2) + muot(f, t3, t3 + 26, 0, -1.6) + muot(f, t4 - 4, t4 + 20, 0, rho + 0.8);
  const cung = Math.sin((f - t2) / 13), bap = Math.sin((f - t3) / 16) * 13 - 4, dau = ti(f, t3, 12);
  return (
    <>
      <Phase from={0} to={t7 - 2}>
        <ThuocR at={2} r={r} />
        <Khi den={t1 + 4}><Pop at={w(b, 0, "một") - 6} kieu="moc" style={{ left: 560, top: 330 }}><div style={{ width: 800, textAlign: "center", ...TO(400, C.acc), lineHeight: 1 }}>r</div></Pop><Chu at={w(b, 0, "hệ")} x={960} y={738} w={1000} size={70}>hệ số tương quan</Chu></Khi>
        <Khi tu={t1} den={t4 + 2}><Dat y={DAT0} h={8} />
          {/* dương: cùng một sàn nâng; âm: hai đầu bập bênh */}
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${450 * (1 - muot(f, t3 - 16, t3 + 10, 0, 1))}px)` }}><div style={{ opacity: 1 - 0.6 * dau }}><Moc at={t1 + 6} style={{ left: 130, top: 320 }}><svg width={760} height={516} viewBox="0 0 760 516" style={{ overflow: "visible" }}><path d={`M200 ${340 - cung * 70} L560 510 M560 ${340 - cung * 70} L200 510`} stroke="#64748B" strokeWidth={26} strokeLinecap="round" /><rect x={90} y={300 - cung * 70} width={580} height={44} rx={16} fill="#475569" /><circle cx={240} cy={206 - cung * 70} r={94} fill={C.acc} /><circle cx={520} cy={206 - cung * 70} r={94} fill={EMERALD} /><circle cx={208} cy={172 - cung * 70} r={22} fill="#fff" opacity={0.45} /><circle cx={488} cy={172 - cung * 70} r={22} fill="#fff" opacity={0.45} /></svg></Moc></div>
          <Pop at={t2} style={{ left: 60, width: 200, top: 330, textAlign: "center", opacity: 1 - 0.6 * dau }}><span style={{ ...TO(220, C.ok), lineHeight: 1 }}>+</span></Pop></div>
          <Khi tu={t3 - 2}><Moc at={t3} style={{ left: 980, top: 320 }}><svg width={840} height={516} viewBox="0 0 840 516" style={{ overflow: "visible" }}><path d="M420 330 L330 516 H510Z" fill="#64748B" /><g transform={`rotate(${-bap} 420 330)`}><rect x={30} y={312} width={780} height={38} rx={16} fill="#B45309" /><g><rect x={50} y={150} width={240} height={164} rx={24} fill={ROSE} /><text x={170} y={254} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={70} letterSpacing={-3} fill="#fff">giá</text></g><g><rect x={540} y={150} width={250} height={164} rx={24} fill={SKY} /><text x={665} y={254} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={62} letterSpacing={-3} fill="#fff">số đơn</text></g></g></svg></Moc><Pop at={t3} style={{ left: 1310, width: 180, top: 300, textAlign: "center" }}><span style={{ ...TO(220, C.bad), lineHeight: 1 }}>−</span></Pop></Khi></Khi>
        <Khi tu={t4}><div style={{ position: "absolute", left: 160, top: DAT0 - 6, width: 1100, height: 8, background: "#78716C", borderRadius: 4 }} /><div style={{ position: "absolute", left: 160, top: 320, width: 8, height: DAT0 - 320, background: "#78716C", borderRadius: 4 }} />
          <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${710 - 480} ${580 + 1.6 * 140 * rho} L${710 + 480} ${580 - 1.6 * 140 * rho}`} stroke="#1C1917" strokeWidth={9} strokeLinecap="round" opacity={0.75 * ti(f, t5 + 10) * Math.min(1, Math.max(0, rho * 1.6))} /><Dam18 rho={Math.max(0, rho)} x={710} y={580} kx={300} ky={140} c={C.acc} R={21} /></svg>
          <Chu at={t4 + 4} x={1570} y={400} w={520} size={66}><Tan moc={[t5, t6]} style={{ justifyItems: "center" }}><span>Độ lớn =<br />độ chặt</span><span>Gần 1:<br /><Acc c={C.ok}>gọn một đường</Acc></span><span>Gần 0:<br /><Acc c={C.bad}>chẳng đoán<br />được gì</Acc></span></Tan></Chu></Khi>
        <Note top={862}>điểm minh hoạ, vẽ đúng theo hệ số r trên thước</Note>
      </Phase>
      <Phase from={t7} to={t8 - 2}>
        <Tit size={76}>Cùng “có liên quan”, <Acc c={C.bad}>hai quyết định trái ngược</Acc></Tit>
        {([[100, 0.9, "0,9", C.ok, "#ECFDF5", w(b, 7, "0,9"), "Rót thêm"], [975, 0.2, "0,2", C.bad, "#FEF2F2", w(b, 7, "0,2"), "Khoan đã"]] as const).map(([x, rr, so, c, bg, at, qd]) => <React.Fragment key={so}><div style={{ position: "absolute", left: x, top: 230, width: 845, height: 610, borderRadius: 36, background: bg, opacity: ti(f, t7) }} /><svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><Dam18 rho={rr} x={x + 430} y={560} kx={205} ky={92} c={c} R={17} op={ti(f, at - 6, 12)} /></svg><Pop at={at} style={{ left: x + 40, top: 246 }}><span style={TO(100, c)}>r = {so}</span></Pop><Pop at={s(b, 7, 5) + (rr < 0.5 ? 12 : 0)} kieu="roi" style={{ left: x + 470, top: 262 }}><span style={{ display: "inline-block", background: c, borderRadius: 24, padding: "12px 32px 16px", ...TO(60, "#fff") }}>{qd}</span></Pop></React.Fragment>)}
        <Note top={862}>điểm minh hoạ, vẽ đúng theo hệ số r ghi trên khung</Note>
      </Phase>
      <Phase from={t8}>
        <Tit size={76}><Swap at={t8} base={<>r chỉ đo <Acc>quan hệ thẳng</Acc></>} steps={[[t10, <><Acc c={C.ok}>Nhìn biểu đồ</Acc> trước khi tin số</>], [t9, <>Quan hệ <Acc c={C.bad}>cong</Acc>: r tụt mà vẫn liên quan</>]]} /></Tit>
        <div style={{ position: "absolute", left: 180, top: DAT0 - 66, width: 1160, height: 8, background: "#78716C", borderRadius: 4, opacity: ti(f, t8) }} /><div style={{ position: "absolute", left: 180, top: 250, width: 8, height: DAT0 - 310, background: "#78716C", borderRadius: 4, opacity: ti(f, t8) }} /><Chu at={t8 + 6} x={760} y={DAT0 - 50} w={800} size={44} c={C.ink2} dam={700}>chi quảng cáo</Chu><Chu trai at={t8 + 6} x={210} y={232} w={500} size={44} c={C.ink2} dam={700}>doanh thu</Chu>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>{CONG.map((p, i) => { const k = muot(f, t9 + i, t9 + i + 26, 0, 1), y0 = p.x * 0.95, y = y0 + (p.y - y0) * k; return <circle key={i} cx={240 + p.x * 1050} cy={750 - y * 400} r={20} fill={pha(f, t9 + i, C.acc, "#E11D48", 20)} opacity={ti(f, t8 + 4 + i)} />; })}<path d={`M${Array.from({ length: 41 }, (_, i) => { const x = i / 40; return `${240 + x * 1050} ${750 - (1 - Math.exp(-x * 13)) * 400}`; }).join(" L")}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, w(b, 9, "chi"), w(b, 9, "chi") + 40, 0, 1)} opacity={ti(f, w(b, 9, "chi"))} stroke="#1C1917" strokeWidth={9} fill="none" strokeLinecap="round" /></svg>
        <Khi tu={w(b, 9, "r") - 4}><Pop at={w(b, 9, "r")} style={{ left: 1370, width: 460, top: 280, textAlign: "center" }}><div style={{ ...TO(76) }}>r chỉ còn<div style={{ ...TO(170, C.bad), lineHeight: 1.05 }}>{RCONG.toFixed(1).replace(".", ",")}</div></div></Pop></Khi>
        <Khi tu={t10 - 2}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${260 + 560 * muot(f, t10, t10 + 60, 0, 1)}px, ${175 + Math.sin(f / 15) * 14}px)` }}><Lup size={440} /></div></Khi>
        <Note top={862}>điểm minh hoạ, r tính thẳng từ các điểm đang vẽ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Cây thước khớp qua đám điểm ---------- */
/** 14 tháng; phần lệch đã trừ trung bình và phần cùng chiều x nên đường khớp bình phương tối thiểu ra đúng a = 40, b = 1,8 */
const X14 = dayX(14).map((v) => 20 + v * 9.4), E14 = dayE(14, 11), DL = X14.map((x, i) => ({ x, y: 40 + 1.8 * x + E14[i] * 6.6 }));
const KX = 29, KY = 4.9, OX = 200, OY = 790, px = (x: number) => OX + x * KX, py = (y: number) => OY - y * KY;
const Truc: React.FC<{ at: number }> = ({ at }) => { const f = useCurrentFrame(); return <div style={{ opacity: ti(f, at) }}><div style={{ position: "absolute", left: OX - 4, top: OY, width: 1200, height: 8, background: "#78716C", borderRadius: 4 }} /><div style={{ position: "absolute", left: OX - 4, top: 236, width: 8, height: OY - 236, background: "#78716C", borderRadius: 4 }} /><div style={{ position: "absolute", left: 800, width: 600, top: OY + 10, textAlign: "right", font: `700 40px ${FONT}`, color: C.ink2 }}>chi quảng cáo →</div><div style={{ position: "absolute", left: OX + 20, top: 224, font: `700 40px ${FONT}`, color: C.ink2 }}>↑ doanh thu</div></div>; };
const LoXo: React.FC<{ x: number; y0: number; y1: number; k: number; c: string }> = ({ x, y0, y1, k, c }) => { const n = 7, h = (y1 - y0) * k; return <path d={`M${x} ${y0} ${Array.from({ length: n }, (_, i) => `L${x + (i % 2 ? 9 : -9)} ${y0 + (h * (i + 0.5)) / n}`).join(" ")} L${x} ${y0 + h}`} stroke={c} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={k} />; };
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), khop = w(b, 0, "đường"), g = swing(f, khop, 7, 46), nghieng = -0.9 + 2.7 * g, ya = 40 + (1.8 - nghieng) * 20, U = 270, len = muot(f, w(b, 5, "đi") - 4, w(b, 5, "đi") + 26, 0, 1);
  const thuoc = (bb: number, aa: number) => { const p0 = { x: px(-1), y: py(aa - bb) }, p1 = { x: px(40), y: py(aa + bb * 40) }, L = Math.hypot(p1.x - p0.x, p1.y - p0.y); return <div style={{ position: "absolute", left: 0, top: 0, width: L, height: 30, transform: `translate(${p0.x}px, ${p0.y - 15}px) rotate(${(Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI}deg)`, transformOrigin: "0 50%", background: "#FBBF24", borderRadius: 8, boxShadow: "inset 0 -9px 0 rgba(28,16,8,.16)" }}><svg width={L} height={30}>{Array.from({ length: Math.floor(L / 24) }, (_, i) => <path key={i} d={`M${10 + i * 24} 0 V${i % 5 ? 9 : 16}`} stroke="#78350F" strokeWidth={3} />)}</svg></div>; };
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Tit size={76}><Swap at={2} base={<>Vẽ một <Acc>đường khớp</Acc> qua đám điểm</>} steps={[[t4, <>b, độ dốc: <Acc c={C.bad}>con số đắt giá nhất</Acc></>], [t3, <>a: doanh thu <Acc c={C.ok}>khi chưa chi đồng nào</Acc></>], [t2, <>Công thức quen từ <Acc>cấp ba</Acc></>], [t1, <>Đó là <Acc>hồi quy</Acc></>]]} /></Tit>
        <Truc at={2} />
        <div style={{ opacity: ti(f, khop) }}>{thuoc(nghieng, ya)}</div>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>{DL.map((p, i) => <g key={i} opacity={ti(f, 4 + i * 1.5)}><circle cx={px(p.x)} cy={py(p.y)} r={19 * swing(f, 4 + i * 1.5, 11, 160)} fill={C.acc} /><circle cx={px(p.x) - 6} cy={py(p.y) - 6} r={5} fill="#fff" opacity={0.6} /></g>)}
          {/* a: đoạn từ gốc lên chỗ cây thước cắt trục */}<path d={`M${OX} ${OY} V${py(40 * muot(f, t3 + 4, t3 + 28, 0.01, 1))}`} stroke={C.ok} strokeWidth={26} opacity={ti(f, t3 + 4)} strokeLinecap="round" /><circle cx={OX} cy={py(40)} r={25} fill={C.ok} opacity={ti(f, t3 + 24)} />
          {/* b: bậc thang dưới cây thước */}<path d={`M${px(20)} ${py(76)} H${px(34)} V${py(101.2)}`} stroke={C.bad} strokeWidth={14} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, w(b, 4, "độ"), w(b, 4, "độ") + 26, 0, 1)} opacity={ti(f, w(b, 4, "độ"))} /></svg>
        <Pop at={t3 + 14} style={{ left: OX + 44, top: OY - 170, zIndex: 4 }}><span style={TO(130, C.ok)}>a</span></Pop><Pop at={w(b, 4, "độ") + 14} style={{ left: px(34) + 26, top: py(96), zIndex: 4 }}><span style={TO(130, C.bad)}>b</span></Pop>
        <Khi tu={t2}><Pop at={w(b, 2, "doanh")} kieu="roi" style={{ left: 1440, top: 330 }}><div style={{ width: 380, boxSizing: "border-box", borderRadius: 34, background: "#1F4D3A", border: "14px solid #A9793F", padding: "24px 10px 30px", textAlign: "center", ...TO(56, "#F0FDF4"), lineHeight: 1.3 }}>doanh thu<br />= <span style={{ color: "#86EFAC" }}>a</span> + <span style={{ color: "#FCA5A5" }}>b</span> ×<br />chi<br />quảng cáo</div></Pop></Khi>
        <Note top={862}>số minh hoạ · đường khớp tính đúng từ 14 điểm này</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        {/* bậc thang thật: ngang 1, cao 1,8 */}
        <Dat y={DAT0} h={8} />
        <Tit size={78}><Swap at={t5} base={<>b = <Acc c={C.bad}>1,8</Acc></>} steps={[[t6, <>Con số để <Acc c={C.ok}>cân ngân sách</Acc></>]]} /></Tit>
        <Pop at={w(b, 5, "mỗi")} kieu="quet" style={{ left: 500, top: DAT0 - 130 }}><div style={{ width: U, height: 130, borderRadius: 18, background: C.acc, boxShadow: "inset 0 14px 0 rgba(255,255,255,.28)", display: "grid", placeItems: "center", ...TO(54, "#fff") }}>+1 triệu</div></Pop><Chu at={w(b, 5, "quảng")} x={635} y={DAT0 - 208} w={460} size={50} c={C.acc}>quảng cáo</Chu>
        <div style={{ position: "absolute", left: 860, top: DAT0 - U * 1.8, width: 420, height: U * 1.8, transform: `scaleY(${len})`, transformOrigin: "50% 100%", background: EMERALD, borderRadius: 18, boxShadow: "inset -44px 0 0 rgba(28,16,8,.12)", opacity: ti(f, w(b, 5, "đi") - 4) }} /><Chu at={w(b, 5, "đi") + 24} x={1050} y={DAT0 - 320} w={420} size={86} c="#fff">+1,8<br />triệu</Chu>
        <Ng at={t5 + 2} x={130} y={DAT0 - 340} size={340} shirt={AMBER} look="short" beard mood="neutral" moc={[[w(b, 5, "đi") + 22, "happy"]]} />
        <svg width={500} height={560} style={{ position: "absolute", left: 1330, top: DAT0 - 520, overflow: "visible", opacity: ti(f, t5 + 6, 12) }}><path d={`M10 510 H${10 + 230} V${510 - 230 * 1.8} Z`} fill="#FEE2E2" stroke={C.bad} strokeWidth={12} strokeLinejoin="round" /><text x={125} y={490} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={52} fill="#7F1D1D">1</text><text x={262} y={330} fontFamily="Inter" fontWeight={800} fontSize={72} letterSpacing={-3} fill={C.bad}>1,8</text></svg>
        <Note top={862}>số minh hoạ · rộng 1, cao 1,8, vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t7}>
        <Tit size={76}><Swap at={t7} base={<>Đường khớp <Acc c={C.bad}>không đi qua</Acc> mọi điểm</>} steps={[[t9, <>Phần lệch có <Acc>con số đo riêng</Acc></>], [t8, <>Nó <Acc c={C.ok}>gần tất cả</Acc> nhất</>]]} /></Tit>
        <Truc at={t7} /><div style={{ opacity: ti(f, t7) }}>{thuoc(1.8 + Math.sin(f / 5) * 0.12 * (1 - muot(f, t8, t8 + 40, 0, 1)), 40 - Math.sin(f / 5) * 2.4 * (1 - muot(f, t8, t8 + 40, 0, 1)))}</div>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>{DL.map((p, i) => <LoXo key={i} x={px(p.x)} y0={py(p.y)} y1={py(40 + 1.8 * p.x)} k={muot(f, t8 + i * 2, t8 + 16 + i * 2, 0, 1)} c={pha(f, t9 + i, "#94A3B8", "#DC2626")} />)}{DL.map((p, i) => <g key={i} opacity={ti(f, t7)}><circle cx={px(p.x)} cy={py(p.y)} r={19} fill={C.acc} /><circle cx={px(p.x) - 6} cy={py(p.y) - 6} r={5} fill="#fff" opacity={0.6} /></g>)}</svg>
        <Ng at={t7 + 2} x={1450} y={DAT0 - 400} size={370} shirt={SKY} look="glasses" mood="neutral" moc={[[t8 + 20, "happy"]]} /><Khi tu={t9 - 2}><Pop at={w(b, 9, "phần")} kieu="roi" style={{ left: 1470, top: 250 }}><div style={{ borderRadius: 26, background: C.bad, padding: "14px 32px 18px", ...TO(60, "#fff") }}>phần lệch</div></Pop></Khi>
        <Note top={862}>số minh hoạ · đường khớp tính đúng từ 14 điểm này</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Bức tranh ghép một trăm mảnh ---------- */
/** thứ tự hiện của 100 mảnh */
const TT = Array.from({ length: 100 }, (_, i) => ({ i, k: rnd(i, 13) })).sort((a, z) => a.k - z.k).map((p) => p.i);
const Ghep: React.FC<{ at: number; x: number; y: number; o: number; n: number; id: string }> = ({ at, x, y, o: O, n, id }) => { const f = useCurrentFrame(), S = O * 10; return <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}><defs><g id={id}><rect width={S} height={S} fill="#BAE6FD" /><circle cx={S * 0.8} cy={S * 0.18} r={S * 0.1} fill="#FDE047" /><path d={`M0 ${S * 0.72} Q${S * 0.3} ${S * 0.6} ${S * 0.6} ${S * 0.7} T${S} ${S * 0.66} V${S} H0Z`} fill="#8CCB9C" /><rect x={S * 0.2} y={S * 0.4} width={S * 0.6} height={S * 0.46} fill="#FFF7ED" /><path d={`M${S * 0.16} ${S * 0.42} L${S * 0.24} ${S * 0.26} H${S * 0.76} L${S * 0.84} ${S * 0.42}Z`} fill="#DC2626" /><rect x={S * 0.28} y={S * 0.5} width={S * 0.22} height={S * 0.2} fill="#7DD3FC" /><rect x={S * 0.58} y={S * 0.5} width={S * 0.15} height={S * 0.36} fill="#92400E" /></g></defs><rect x={-12} y={-12} width={S + 24} height={S + 24} rx={14} fill="#A9793F" opacity={ti(f, at)} /><rect width={S} height={S} fill="#EDE8E3" opacity={ti(f, at)} />{TT.map((p, j) => { const c = p % 10, h = Math.floor(p / 10), t0 = at + 14 + j * (40 / Math.max(20, n)) , k = j < n ? muot(f, t0, t0 + 12, 0, 1) : 0; return <g key={p}><rect x={c * O + 2} y={h * O + 2} width={O - 4} height={O - 4} rx={5} fill="#D6D0C9" opacity={ti(f, at) * (1 - k)} /><clipPath id={`${id}${p}`}><rect x={c * O + 0.5} y={h * O + 0.5} width={O - 1} height={O - 1} rx={5} /></clipPath>{k > 0 && <g transform={`translate(0 ${-(1 - k) * 60})`} opacity={k}><use href={`#${id}`} clipPath={`url(#${id}${p})`} /></g>}</g>; })}</svg>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), thu = w(b, 6, "quảng"), tim = w(b, 6, "đi");
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Khi den={t1 + 2}><Tit size={78}><Acc>R²</Acc>: giải thích được bao nhiêu phần?</Tit><Ghep at={4} x={150} y={250} o={58} n={0} id="g0" /><Chu at={w(b, 0, "giải")} x={1290} y={330} w={960} size={80}>100 mảnh = mọi<br />lý do doanh thu<br />lên xuống</Chu><Chu at={w(b, 0, "bao")} x={1290} y={650} w={900} size={80} c={C.bad}>ghép được mấy?</Chu></Khi>
        <Khi tu={t1}><Chu at={w(b, 1, "0,85")} x={500} y={112} w={800} size={92}>R² = <Acc c={C.ok}>0,85</Acc></Chu><Ghep at={t1} x={220} y={250} o={56} n={85} id="g1" /><Khi tu={t2 - 4}><Dau at={t2} x={330} y={690} size={92} c={C.ok} goc={-6}>khá tốt</Dau></Khi></Khi>
        <Khi tu={t3 - 2}><Chu at={t3} x={1420} y={112} w={800} size={92}>R² = <Acc c={C.bad}>0,2</Acc></Chu><Ghep at={t3} x={1140} y={250} o={56} n={20} id="g2" /><Khi tu={t4 - 4}><Dau at={w(b, 4, "vô")} x={1170} y={690} size={82} goc={-6}>khó dự đoán</Dau></Khi></Khi>
        <Khi tu={t1 + 40} den={t3}><Chu at={t1 + 46} x={1380} y={380} w={800} size={150} c={C.ok}>85<span style={{ color: C.ink3 }}>/100</span></Chu><Chu at={t1 + 52} x={1380} y={580} w={800} size={64}>mảnh đã ghép</Chu></Khi>
        <Note top={862}>số minh hoạ · mỗi mảnh = 1%, đếm đủ 85 và 20 mảnh</Note>
      </Phase>
      <Phase from={t5}>
        {/* quảng cáo thú thật: thủ phạm chính là người khác */}
        <div style={{ position: "absolute", left: 100, top: 240, width: 1720, height: 600, background: "#E7E5E4", opacity: ti(f, t5) }} />{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 100, top: 290 + i * 100, width: 1720, height: 6, background: "#C9C2BB", opacity: ti(f, t5) }} />)}<Dat y={DAT0} h={10} />
        <Tit size={76}><Swap at={t5} base={<>R² thấp <Acc c={C.bad}>không phải là sai</Acc></>} steps={[[tim - 6, <>Đi tìm <Acc>nhân tố khác</Acc></>], [t6, <>Nó đang <Acc c={C.ok}>nói thật</Acc></>]]} /></Tit>
        <Pop at={t5 + 4} kieu="moc" style={{ left: 170, top: 420 }}><div style={{ width: 480, height: 416, position: "relative" }}><div style={{ position: "absolute", left: 40, top: 20 }}><Loa w={400} keu={0.4} /></div><div style={{ position: "absolute", left: 60, bottom: 0, width: 360, height: 96, borderRadius: "18px 18px 0 0", background: C.acc, display: "grid", placeItems: "center", ...TO(50, "#fff") }}>quảng cáo</div></div></Pop>
        <Bong at={thu} x={470} y={258} size={56} duoi="trai">Tôi chỉ góp phần nhỏ</Bong>
        {([[760, "cloud", "thời tiết"], [1120, "clock", "mùa vụ"], [1480, "box", "đối thủ"]] as const).map(([x, ic, t], i) => { const k = ti(f, tim + i * 7, 16); return <Pop key={t} at={t5 + 10 + i * 4} kieu="moc" style={{ left: x, top: 480 }}><div style={{ width: 320, height: 356, position: "relative" }}><div style={{ position: "absolute", left: 40, top: 0, filter: `brightness(${0.25 + 0.75 * k})`, opacity: 0.55 + 0.45 * k }}><Icon name={ic} size={240} /></div><div style={{ position: "absolute", left: 0, bottom: 0, width: 320, height: 96, borderRadius: "18px 18px 0 0", background: pha(f, tim + i * 7, "#78716C", "#0F766E", 16), display: "grid", placeItems: "center", ...TO(50, "#fff") }}><Tan moc={[tim + i * 7]} style={{ justifyItems: "center" }}><span>?</span><span>{t}?</span></Tan></div></div></Pop>; })}
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Gà gáy và mặt trời, cây cầu vào sương ---------- */
const Ga: React.FC<{ w: number; gay?: number }> = ({ w: W, gay = 0 }) => <svg width={W} height={W} viewBox="0 0 400 400" style={{ display: "block", overflow: "visible" }}><path d="M80 250 Q-6 210 20 110 Q50 130 60 170 Q50 90 100 70 Q104 140 130 190Z" fill="#0F766E" /><path d="M80 250 Q30 200 48 140 Q80 180 130 200Z" fill="#F59E0B" /><path d="M170 340 V386 M230 340 V386 M150 388 H192 M210 388 H252" stroke="#F59E0B" strokeWidth={13} strokeLinecap="round" /><path d="M76 240 Q90 160 180 170 Q220 170 236 110 L300 130 Q310 260 260 316 Q210 360 140 336 Q80 310 76 240Z" fill="#B45309" /><path d="M76 240 Q80 310 140 336 Q210 360 260 316 Q290 280 298 220 Q270 300 200 306 Q110 306 76 240Z" fill="#1C1008" opacity={0.16} /><path d="M120 240 Q170 200 214 232 Q196 290 146 284 Q120 270 120 240Z" fill="#92400E" /><g transform={`rotate(${-24 * gay} 270 150)`}><path d="M232 120 Q226 60 272 56 Q320 58 318 112 L304 160 H238Z" fill="#D97706" /><path d="M244 62 Q236 24 262 34 Q266 6 286 28 Q308 12 306 44 Q320 52 304 68Z" fill="#DC2626" /><path d={`M314 88 L${362 + 6 * gay} ${96 - 14 * gay} L314 104Z M314 104 L${356 + 2 * gay} ${106 + 18 * gay} L312 120Z`} fill="#FBBF24" /><path d="M306 122 Q322 150 304 158 Q290 146 296 122Z" fill="#DC2626" /><circle cx={290} cy={88} r={9} fill="#fff" /><circle cx={292} cy={88} r={5} fill="#111" /></g></svg>;
const Dao: React.FC<{ h: number }> = ({ h: H }) => { const f = useCurrentFrame(); return <svg width={H} height={H} viewBox="0 0 400 400" style={{ display: "block", overflow: "visible" }}><path d="M130 310 H270 L250 396 H150Z" fill="#DC2626" /><path d="M150 330 H250" stroke="#FDE68A" strokeWidth={12} /><path d="M200 312 Q190 230 200 170 M198 250 Q140 200 96 190 M200 220 Q260 180 316 180 M200 170 Q170 110 130 80 M200 170 Q230 110 276 78" stroke="#78350F" strokeWidth={15} fill="none" strokeLinecap="round" />{[[96, 190], [316, 180], [130, 80], [276, 78], [200, 96], [150, 140], [250, 140], [70, 140], [340, 130], [200, 40], [120, 236], [288, 226]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 31 + Math.sin(f / 12 + i) * 5})`}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos((k * 72 * Math.PI) / 180) * 15} cy={Math.sin((k * 72 * Math.PI) / 180) * 15} r={13} fill={i % 3 ? "#F472B6" : "#F9A8D4"} />)}<circle r={8} fill="#FDE047" /></g>)}</svg>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), gay = Math.max(0, Math.sin(f / 9)), moc2 = muot(f, t1, t1 + 90, 0, 1), day2 = muot(f, w(b, 2, "vừa"), w(b, 2, "vừa") + 24, 0, 1), day3 = muot(f, w(b, 2, "kéo"), w(b, 2, "kéo") + 24, 0, 1), rot = w(b, 3, "rót");
  /* trục 0–100 triệu, đường 40 + 1,8x */
  const QX = 15.6, QY = 2.45, qx = (x: number) => 170 + x * QX, qy = (y: number) => 800 - y * QY, that = (x: number) => (x < 30 ? 40 + 1.8 * x : 94 + 26 * (1 - Math.exp(-(x - 30) / 14))), xe = 12 + 16 * muot(f, t5, t6 - 10, 0, 1) + 66 * muot(f, t6, w(b, 6, "tự"), 0, 1), suong = 1 - muot(f, w(b, 7, "quan") - 10, w(b, 7, "quan") + 24, 0, 0.82), noi = muot(f, t6 - 6, w(b, 6, "100") + 16, 30, 100);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        {/* gà gáy, mặt trời mọc: đi cùng nhau, không phải gà gọi mặt trời lên */}
        <div style={{ position: "absolute", left: 100, top: 112, width: 1720, height: 728, borderRadius: 40, overflow: "hidden", background: pha(f, t1 + 10, "#1E3A5F", "#FDBA74", 70) }}><svg width={1720} height={728}><circle cx={1270} cy={640 - 350 * moc2} r={150} fill="#FDE047" /><circle cx={1270} cy={640 - 350 * moc2} r={200} fill="#FDE047" opacity={0.25} /><path d="M0 590 Q430 500 900 570 T1720 540 V728 H0Z" fill="#4B8A5E" /><path d="M0 660 Q430 610 900 640 T1720 620 V728 H0Z" fill="#3B7049" /></svg></div>
        <Moc at={2} style={{ left: 260, top: 360 }}><Ga w={430} gay={gay} /></Moc>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{[0, 1, 2].map((i) => <path key={i} d={`M${660 + i * 44} ${400 - i * 24} Q${700 + i * 50} 450 ${660 + i * 44} ${500 + i * 24}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={gay * 0.8} />)}</svg>
        <Khi den={t1 + 4}><Chu at={0} x={1180} y={200} w={1000} size={110} c="#fff">Hai cái bẫy<br />đắt nhất</Chu></Khi>
        <Khi tu={t1}><Chu at={w(b, 1, "quảng")} x={480} y={700} w={620} size={66} c="#fff">quảng cáo</Chu><Chu at={w(b, 1, "doanh")} x={1370} y={360} w={420} size={62} c="#7C2D12">doanh thu</Chu><Chu at={w(b, 1, "không")} x={960} y={146} w={1500} size={78} c="#7C2D12">Gà gáy có gọi mặt trời lên đâu</Chu></Khi>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} h={8} />
        <Tit size={78}><Swap at={t2} base={<><Acc c={C.bad}>Tết</Acc> kéo cả hai cùng lên</>} steps={[[rot, <>Rót thêm tiền vào <Acc c={C.bad}>mùa ế</Acc></>], [t3, <>Hồi quy gán công cho <Acc>quảng cáo</Acc></>]]} /></Tit>
        <div style={{ opacity: (1 - 0.65 * ti(f, t3, 14)) * (1 - ti(f, rot - 4, 14)) }}><Moc at={t2} style={{ left: 680, top: DAT0 - 560 }}><Dao h={560} /></Moc></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: (1 - 0.65 * ti(f, t3, 14)) * (1 - ti(f, rot - 4, 14)) }}>{[[day2, "M790 560 Q640 480 540 540"], [day3, "M1130 560 Q1280 480 1390 540"]].map(([k, d], i) => <path key={i} d={d as string} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - (k as number)} opacity={(k as number) > 0 ? 1 : 0} stroke={C.bad} strokeWidth={18} fill="none" strokeLinecap="round" />)}</svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2 + 4), transform: `translate(130px, ${DAT0 - 360 - 60 * day2}px) scale(${1 + 0.12 * day2})`, transformOrigin: "50% 100%" }}><Loa w={400} keu={day2} /></div><Khi den={rot}><Chu at={w(b, 2, "chi")} x={330} y={DAT0 - 78} w={460} size={48}>chi quảng cáo</Chu></Khi>
        <Khi den={rot + 2}>{[SKY, ROSE, EMERALD, AMBER, "#8B5CF6", SLATE].map((c, i) => <Ng key={i} at={w(b, 2, "khách") - 6 + i * 3} x={1330 + (i % 3) * 156} y={DAT0 - 190 - Math.floor(i / 3) * 170} size={190} shirt={c} look={(["bob", "long", "curly", "glasses", "bun", "short"] as const)[i]} mood="happy" />)}</Khi>
        {/* huy chương trao nhầm */}
        <Khi tu={w(b, 3, "gán") - 4}><Pop at={w(b, 3, "hết")} kieu="treo" style={{ left: 200, top: 260, zIndex: 4 }}><svg width={250} height={330} viewBox="0 0 250 330"><path d="M50 0 H110 L140 150 H90Z M200 0 H140 L110 150 H160Z" fill="#DC2626" /><circle cx={125} cy={220} r={98} fill="#FBBF24" /><circle cx={125} cy={220} r={72} fill="#F59E0B" /><path d="M125 172 L139 204 L174 207 L147 230 L156 264 L125 245 L94 264 L103 230 L76 207 L111 204Z" fill="#FEF3C7" /></svg></Pop></Khi>
        <Khi tu={rot}><Moc at={rot + 2} style={{ left: 1190, top: DAT0 - 496 }}><Quan size={620} c="#64748B" /><div style={{ position: "absolute", left: 50, width: 520, top: 56, textAlign: "center", ...TO(50, "#fff") }}>vắng tanh</div></Moc>{Array.from({ length: 8 }, (_, i) => { const u = (((f - rot) + i * 8) % 64) / 64; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, rot + 10) * Math.min(1, u * 8, (1 - u) * 6), transform: `translate(${540 + u * 900}px, ${470 + u * u * 260 - Math.sin(u * Math.PI) * 200}px)` }}><Coin at={0} size={84} /></div>; })}</Khi>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t4}>
        {/* cây cầu = đường khớp; chỉ có móng từ 10 tới 30 triệu */}
        <Tit size={76}><Swap at={t4} base={<>Bẫy hai: <Acc c={C.bad}>ngoại suy</Acc></>} steps={[[t8, <>Chỉ tin <Acc c={C.ok}>vùng đã từng thấy</Acc></>], [t7, <>Vùng đó <Acc c={C.bad}>không có điểm nào</Acc></>], [t6, <>Cắm vào <Acc c={C.bad}>100 triệu?</Acc></>], [t5, <>Học từ tháng chi <Acc>10–30 triệu</Acc></>]]} /></Tit>
        <div style={{ opacity: ti(f, t4) }}><div style={{ position: "absolute", left: 166, top: 800, width: 1640, height: 8, background: "#78716C", borderRadius: 4 }} /><div style={{ position: "absolute", left: 166, top: 236, width: 8, height: 568, background: "#78716C", borderRadius: 4 }} />{[10, 30, 100].map((v) => <div key={v} style={{ position: "absolute", left: qx(v) - 100, width: 200, top: 808, textAlign: "center", font: `800 40px ${FONT}`, color: v > 30 ? C.bad : C.ink }}>{v}</div>)}</div>
        <div style={{ position: "absolute", left: qx(10), top: 236, width: 20 * QX, height: 564, background: pha(f, t8, "#D1FAE5", "#6EE7B7", 16), opacity: ti(f, t5, 14) }} />
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={`M${Array.from({ length: 36 }, (_, i) => { const x = 30 + i * 2; return `${qx(x)} ${qy(that(x))}`; }).join(" L")}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, w(b, 7, "quan"), w(b, 7, "quan") + 50, 0, 1)} opacity={ti(f, w(b, 7, "quan"))} stroke="#0F766E" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d={`M${qx(30)} ${qy(94)} L${qx(noi)} ${qy(40 + 1.8 * noi)}`} stroke={C.bad} strokeWidth={12} strokeDasharray="30 22" strokeLinecap="round" opacity={ti(f, t6 - 6) * (1 - 0.6 * ti(f, t8, 14))} />
          <path d={`M${qx(8)} ${qy(54.4)} L${qx(31)} ${qy(95.8)}`} stroke="#FBBF24" strokeWidth={26} strokeLinecap="round" opacity={ti(f, t4 + 8)} />
          {DL.map((p, i) => { const x = Math.min(30, Math.max(10, 10 + ((p.x - X14[0]) / (X14[13] - X14[0])) * 20)); return <circle key={i} cx={qx(x)} cy={qy(40 + 1.8 * x + E14[i] * 5)} r={13 * swing(f, t5 + 4 + i * 2, 11, 160)} fill={C.acc} />; })}</svg>
        {/* sương che vùng chưa thấy */}
        <div style={{ position: "absolute", left: 0, top: 0, opacity: suong * ti(f, t5 + 20, 20) }}><svg width={1920} height={800}>{Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={860 + ((i * 197) % 800) + Math.sin(f / 30 + i) * 22} cy={290 + ((i * 131) % 470)} rx={150} ry={64} fill="#E2E8F0" opacity={0.62} />)}</svg></div>
        <Khi tu={t5}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${qx(xe) - 90}px, ${qy(40 + 1.8 * xe) - 98}px) rotate(${(-Math.atan((1.8 * QY) / QX) * 180) / Math.PI}deg)`, transformOrigin: "50% 100%" }}><Car w={180} lan={xe * QX} color={SKY} /></div></Khi>
        <Khi tu={w(b, 7, "cong") - 4}><Chu at={w(b, 7, "cong")} x={1420} y={qy(that(80)) + 34} w={700} size={56} c="#0F766E">thật ra đã cong</Chu></Khi>
        <Note top={862} left={620}>chi quảng cáo, triệu đồng · số minh hoạ, trục đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: biểu đồ phân tán từ một câu hỏi ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const byCh = f >= s(b, 3);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "đưa")} style={{ position: "relative" }}><Tag size={34}>Hai chỉ số · một biểu đồ phân tán</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)}>
        <Pop at={s(b, 1)} style={{ left: 260, top: 150, width: 1400 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vẽ biểu đồ phân tán chi quảng cáo và doanh thu theo từng tháng, 12 tháng qua{byCh ? ", tô màu theo kênh" : ""}</UserBubble></div>
              <Pop at={s(b, 1, 3)} style={{ position: "relative", display: "flex", gap: 30, marginTop: 20, alignItems: "flex-start" }}>
                <Scatter key={byCh ? "c" : "a"} at={byCh ? s(b, 3) : s(b, 1, 3)} W={760} H={380} data={pts(12, "up", 0.1, 21)} colors={byCh ? [SKY, ROSE, AMBER] : undefined} xLabel="chi quảng cáo" yLabel="doanh thu" />
                <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
                  <Pop at={s(b, 2)} style={{ position: "relative" }}><Card style={{ padding: 20 }}><div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>Trục X · Metric</div><div style={{ font: `700 28px ${FONT}` }}>Chi quảng cáo</div><div style={{ font: `500 22px ${FONT}`, color: C.ink3, marginTop: 10 }}>Trục Y · Metric</div><div style={{ font: `700 28px ${FONT}` }}>Doanh thu</div></Card></Pop>
                  {byCh && <Pop at={s(b, 3)} style={{ position: "relative", display: "flex", gap: 10 }}><Tag color="#fff" bg={SKY} size={22}>Facebook</Tag><Tag color="#fff" bg={ROSE} size={22}>TikTok</Tag><Tag color="#fff" bg={AMBER} size={22}>Google</Tag></Pop>}
                  <Pop at={s(b, 4)} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={22}>chặt hay lỏng · thẳng hay cong · điểm lạ</Tag></Pop>
                </div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 260, top: 790 }}><Tag color={C.ink2} bg={C.bg2} size={26}>Hồi quy chuẩn (b, R², kiểm định) → công cụ thống kê</Tag></Pop>
        <Pop at={s(b, 1, 3)} style={{ left: 1480, top: 790 }}><Tag color={C.ink3} bg={C.bg2} size={24}>số minh hoạ</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Vạch xuất phát và ba cái rào + outro ---------- */
const RAO: [string, React.ReactNode, string, string][] = [["chặt", <>chặt<br />cỡ nào?</>, "r", C.acc], ["đổi", <>đổi một,<br />đổi mấy?</>, "b", "#DC2626"], ["đường", <>tin tới<br />đâu?</>, "R²", "#047857"]];
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), at = RAO.map(([k]) => w(b, 2, k)), X = [640, 1050, 1460], gay = Math.max(0, Math.sin(f / 9));
  const nh = at.map((a) => muot(f, a + 6, a + 36, 0, 1)), x = 130 + 520 * nh[0] + 410 * nh[1] + 410 * nh[2], y = 330 * nh[0] + nh.reduce((a, k) => a + Math.sin(k * Math.PI) * 70, 0), nayB = Math.abs(Math.sin((f - t1) / 9)) * 210;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <div style={{ position: "absolute", left: 100, top: 690, width: 1720, height: 150, background: "#E07A5F", opacity: ti(f, 0) }} />{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 100, top: 738 + i * 50, width: 1720, height: 6, background: "#fff", opacity: 0.8 * ti(f, 0) }} />)}
        <Tit size={80}><Swap at={0} base={<>Nhớ thế này</>} steps={[[t2, <>Mà là <Acc c={C.ok}>vạch xuất phát</Acc></>], [t1, <>“Đi cùng nhau” <Acc c={C.bad}>chưa phải đích</Acc></>]]} /></Tit>
        <Moc at={t1} style={{ left: 400, top: 330 }}><svg width={34} height={510}><rect x={8} width={18} height={510} rx={8} fill="#57504A" /></svg></Moc><Pop at={t1 + 4} kieu="quet" style={{ left: 426, top: 334, zIndex: 1 }}><svg width={250} height={150} viewBox="0 0 250 150">{Array.from({ length: 15 }, (_, i) => <rect key={i} x={(i % 5) * 50} y={Math.floor(i / 5) * 50} width={50} height={50} fill={i % 2 ? "#fff" : "#1C1917"} />)}<rect x={1} y={1} width={248} height={148} fill="none" stroke="#1C1917" strokeWidth={3} /></svg></Pop>
        {/* hai con số nảy cùng nhịp, rồi nhường chỗ cho ba câu hỏi */}
        <Khi tu={t1 + 4} den={at[0] - 6}>{([[1000, C.acc, "chi"], [1360, EMERALD, "thu"]] as const).map(([bx, c, t]) => <div key={t} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${bx}px, ${560 - nayB}px)` }}><div style={{ width: 230, height: 230, borderRadius: 115, background: c, boxShadow: "inset -28px -14px 0 rgba(28,16,8,.16), inset 22px 22px 0 rgba(255,255,255,.22)", display: "grid", placeItems: "center", ...TO(76, "#fff") }}>{t}</div></div>)}</Khi>
        {RAO.map(([k, t, kh, c], i) => <Pop key={k} at={at[i] - 10} kieu="moc" style={{ left: X[i] - 20, top: 510 }}><div style={{ position: "relative", width: 330, height: 330 }}><div style={{ position: "absolute", left: 24, top: 100, width: 20, height: 228, background: "#78716C" }} /><div style={{ position: "absolute", left: 286, top: 100, width: 20, height: 228, background: "#78716C" }} /><div style={{ position: "absolute", left: 0, top: 0, width: 330, height: 218, borderRadius: 24, background: c, boxShadow: "inset 0 14px 0 rgba(255,255,255,.25)", textAlign: "center", paddingTop: 34, boxSizing: "border-box", ...TO(62, "#fff") }}>{t}</div><div style={{ position: "absolute", left: 95, top: 232, width: 140, height: 96, borderRadius: 48, background: "#fff", border: `8px solid ${c}`, boxSizing: "border-box", display: "grid", placeItems: "center", ...TO(56, c) }}>{kh}</div></div></Pop>)}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, 2), transform: `translate(${x}px, ${840 - 270 - y}px)` }}><Mat size={270} shirt={AMBER} look="short" beard mood="neutral" moc={[[t2, "happy"]]} /></div>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <div style={{ position: "absolute", left: 100, top: 112, width: 1720, height: 728, borderRadius: 40, overflow: "hidden", background: "#FDBA74", opacity: ti(f, t3) }}><svg width={1720} height={728}><circle cx={1270} cy={330 - 30 * muot(f, t3, t4, 0, 1)} r={150} fill="#FDE047" /><circle cx={1270} cy={330 - 30 * muot(f, t3, t4, 0, 1)} r={200} fill="#FDE047" opacity={0.25} /><path d="M0 590 Q430 500 900 570 T1720 540 V728 H0Z" fill="#4B8A5E" /><path d="M0 660 Q430 610 900 640 T1720 620 V728 H0Z" fill="#3B7049" /></svg></div>
        <Moc at={t3} style={{ left: 260, top: 360 }}><Ga w={430} gay={gay} /></Moc>
        <Chu at={t3 + 6} x={960} y={150} w={1500} size={84} c="#7C2D12">Không câu nào chứng minh</Chu><Khi tu={w(b, 3, "nhân") - 6}><Dau at={w(b, 3, "nhân")} x={720} y={560} size={130} goc={-6}>nhân quả</Dau></Khi>
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Tương quan · r" },
  "02": { S: B02, tag: "Hồi quy · độ dốc" },
  "03": { S: B03, tag: "R bình phương" },
  "04": { S: B04, tag: "Hai cái bẫy" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CORRREG = LV.total;
export const LongCorrReg = LV.Video;
