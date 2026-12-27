import React from "react";
import { Freeze, useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Swap, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, Note,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bien, Bong, Coi, Cot, Dat, Dau, Dem, Ten, ThungRac } from "./vat";
import { Khi, ti } from "./mem";
import TJ from "../../videos/vanity-metrics/timings.json";
import BJ from "../../videos/vanity-metrics/beats.json";

/* BẢN DÀI "Vanity metrics" (slug vanity-metrics). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng
   (tools/estimate_slug.py). Mọi con số là minh hoạ. Beat 04b: vi/studio/metrics.md (Metric định nghĩa một lần,
   mẫu công thức hai vế Ratio A ÷ B, mẫu số bọc NULLIF, xem trước SQL; AI Chat dùng đúng công thức đã chốt). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "vanity-metrics");

const MONO = "'DejaVu Sans Mono', monospace";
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
/** mũ giấy sinh nhật */
const Mu: React.FC<{ w: number }> = ({ w: W }) => <svg width={W} height={W * 1.15} viewBox="0 0 100 115" style={{ display: "block", overflow: "visible" }}><path d="M50 12 L92 104 Q50 122 8 104Z" fill={ROSE} /><path d="M50 12 L92 104 Q78 111 66 113Z" fill="#1C1008" opacity={0.16} /><path d="M37 41 L68 50 L74 64 L30 56Z M22 74 L82 82 L89 97 L15 88Z" fill="#FDE68A" /><circle cx={50} cy={12} r={12} fill="#FBBF24" /></svg>;
const giay = [ROSE, SKY, AMBER, EMERALD, C.acc];
/** giấy màu bay xuống; tat = khung bắt đầu thưa dần */
const GiayMau: React.FC<{ tu: number; tat: number; n?: number }> = ({ tu, tat, n = 46 }) => { const f = useCurrentFrame(); return f < tu ? null : <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: muot(f, tat, tat + 24, 1, 0) * ti(f, tu) }}>{Array.from({ length: n }, (_, i) => { const y = (((i * 173) % 760) + (f - tu) * (4 + (i % 4))) % 800; return <rect key={i} x={120 + ((i * 367) % 1680) + Math.sin((f + i * 9) / 9) * 14} y={y + 60} width={18} height={11} rx={3} fill={giay[i % 5]} opacity={Math.min(1, y / 60, (800 - y) / 60)} transform={`rotate(${(f * 7 + i * 40) % 360} ${129 + ((i * 367) % 1680)} ${y + 65})`} />; })}</svg>; };

/** hào quang vàng rực quanh người: k 0..1 bung ra / xẹp lại; khung w × h, chân ở đáy */
const HaoQuang: React.FC<{ w: number; h: number; k: number }> = ({ w: W, h: H, k }) => {
  const f = useCurrentFrame(), n = 11, diem = (i: number, r: number, p: number, nhon: boolean) => { const u = i / n, a = Math.PI * (1 + u), q = r * (nhon ? 1 + 0.05 * Math.sin(f / 2.7 + i * 2.1 + p) : 0.7), len = nhon ? H * r * (0.05 + 0.11 * Math.sin(u * Math.PI) + 0.035 * Math.sin(f / 2.2 + i * 1.7 + p)) : 0; return `${(W / 2 + Math.cos(a) * (W / 2) * q).toFixed(1)} ${(H + Math.sin(a) * H * 0.84 * q - len).toFixed(1)}`; };
  const lop = (r: number, c: string, o: number, p: number) => <path d={`M${diem(0, r, p, true)} ${Array.from({ length: n }, (_, i) => `Q${diem(i + 0.62, r, p, false)} ${diem(i + 1, r, p, true)}`).join(" ")}Z`} fill={c} stroke={c} strokeWidth={10} strokeLinejoin="round" opacity={o} />;
  return k <= 0.01 ? null : <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: Math.min(1, k * 2), transform: `scale(${0.55 + 0.45 * k}, ${0.3 + 0.7 * k})`, transformOrigin: "50% 100%" }}>{lop(1, "#F59E0B", 0.5, 0)}{lop(0.88, "#FBBF24", 0.8, 2)}{lop(0.74, "#FEF3C7", 0.95, 4)}</svg>;
};
/** kính đen, vẽ theo hệ 100 của Person; k = đã rơi tới mắt, tuot = tuột xuống mũi */
const KinhDen: React.FC<{ size: number; k: number; tuot?: number }> = ({ size, k, tuot = 0 }) => <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: Math.min(1, k * 4) }}><g transform={`translate(${1.4 * tuot} ${-24 * (1 - k) + 7.4 * tuot}) rotate(${11 * tuot} 50 38)`}><path d="M33.4 34.2 H66.6 V37 H33.4Z" fill="#111827" /><path d="M35.4 34.2 H48.8 V39.6 Q48.4 44.6 42.4 44.6 Q36 44.6 35.4 39.6Z M51.2 34.2 H64.6 V39.6 Q64 44.6 57.6 44.6 Q51.6 44.6 51.2 39.6Z" fill="#111827" /><path d="M37.6 41.4 L43.4 35.8 M53.4 41.4 L59.2 35.8" stroke="#fff" strokeWidth={1.5} strokeLinecap="round" opacity={0.55} /></g></svg>;

/* ---------- 00. Kỷ lục trên điện thoại, doanh thu đứng im ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), aura = w(b, 4, "cộng"), tat = w(b, 5, "không"), dem = muot(f, 6, w(b, 1, "xem") + 4, 200, 18000), loe = muot(f, t3 + 2, t3 + 8, 0, 1) * muot(f, t3 + 8, t3 + 24, 1, 0), HT = 480;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Khi den={t3 + 2}>
          <Moc at={0} style={{ left: 170, top: 116 }}><div style={{ position: "relative", width: 480, height: 720, borderRadius: 60, background: "#26211F", padding: 20, boxSizing: "border-box" }}><div style={{ position: "relative", width: 440, height: 680, borderRadius: 42, overflow: "hidden", background: "#FCE7F3" }}><div style={{ position: "absolute", left: 0, right: 0, top: 380, bottom: 0, background: "#F9C6DC" }} /><div style={{ position: "absolute", left: 40, top: 190 }}><Person size={360} shirt={C.acc} look="long" mood="happy" raise /></div><div style={{ position: "absolute", left: 0, right: 0, top: 540, height: 140, background: "#B45309" }} /><div style={{ position: "absolute", left: 40, top: 448 }}><Icon name="lipstick" size={110} /></div><div style={{ position: "absolute", left: 280, top: 442 }}><Icon name="serum" size={116} /></div><div style={{ position: "absolute", left: 24, top: 26, background: C.bad, color: "#fff", borderRadius: 14, padding: "8px 20px", ...TO(38, "#fff") }}>LIVE</div></div></div></Moc>
          <svg width={300} height={720} style={{ position: "absolute", left: 610, top: 110, overflow: "visible" }}>{Array.from({ length: 9 }, (_, i) => { const u = ((f + i * 14) % 126) / 126; return <path key={i} transform={`translate(${30 + Math.sin(u * 9 + i) * 26 + u * 50} ${640 - u * 600}) scale(${0.5 + u})`} opacity={Math.min(1, u * 8, (1 - u) * 4)} d="M0 14 C-34 -10 -22 -36 0 -20 C22 -36 34 -10 0 14Z" fill={giay[i % 2 ? 0 : 4]} />; })}</svg>
          <div style={{ position: "absolute", left: 800, top: 130, width: 1020, ...TO(220, C.acc), lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{Math.round(dem).toLocaleString("vi-VN")}</div><Chu trai at={w(b, 1, "lượt")} x={810} y={350} w={900} size={72}>lượt xem</Chu>
          {/* mỗi hình = 1.000 lượt: tháng trước 9, tháng này 18 */}
          <An den={t2 + 2}><Chu trai at={w(b, 1, "gấp")} x={810} y={476} w={500} size={44} c={C.ink2} dam={700}>tháng trước</Chu><Chu trai at={w(b, 1, "gấp")} x={810} y={628} w={500} size={44} c={C.ink2} dam={700}>tháng này</Chu><svg width={1020} height={330} style={{ position: "absolute", left: 800, top: 516, overflow: "visible" }}>{Array.from({ length: 27 }, (_, i) => { const nay2 = i >= 9, j = nay2 ? i - 9 : i, at = w(b, 1, "gấp") + 2 + i * 1.1; return f < at ? null : <g key={i} transform={`translate(${36 + j * 55} ${nay2 ? 254 : 100}) scale(${1.28 * swing(f, at, 11, 170)})`} fill={nay2 ? C.acc : "#B8AFA6"}><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></g>; })}</svg></An>
          <Khi tu={t2}><div style={{ position: "absolute", left: 800, top: 470, width: 1020, ...TO(120, SKY) }}>+<Dem at={t2 + 4} toi={4000} dai={36} /></div><Chu trai at={w(b, 2, "người")} x={1250} y={502} w={600} size={60}>người theo dõi</Chu>{[SKY, ROSE, EMERALD, AMBER, "#8B5CF6"].map((c, i) => <Ng key={c} at={t2 + 6 + i * 5} x={800 + i * 200} y={DAT0 - 200} size={200} shirt={c} look={(["bob", "long", "curly", "glasses", "bun"] as const)[i]} mood="happy" />)}</Khi>
        </Khi>
        {/* chụp màn hình khoe cả nhóm; một bạn thả +1.000 aura, chủ kênh toả hào quang */}
        <Khi tu={t3}>
          <GiayMau tu={t3} tat={aura + 6} />
          <Pop at={t3} kieu="xoay" style={{ left: 120, top: 116, zIndex: 3 }}><div style={{ width: 640, boxSizing: "border-box", background: "#fff", border: "16px solid #fff", borderBottomWidth: 34, borderRadius: 14, boxShadow: "0 20px 50px -16px rgba(0,0,0,.45)", transform: "rotate(-3deg)" }}><div style={{ background: "#FCE7F3", borderRadius: 8, padding: "14px 0 20px", textAlign: "center" }}><div style={TO(166, C.acc)}>18.000</div><div style={TO(60)}>Kỷ lục!</div></div></div></Pop>
          <div style={{ position: "absolute", left: 760, top: DAT0 - 680, width: 640, height: 680 }}><HaoQuang w={640} h={680} k={swing(f, aura, 10, 120)} /></div>
          {[SKY, EMERALD].map((c, i) => <Ng key={c} at={t3 + 4 + i * 3} x={110 + i * 350} y={DAT0 - 320 - Math.abs(Math.sin((f + i * 8) / 8)) * 12} size={320} shirt={c} look={(["glasses", "bun"] as const)[i]} mood="happy" raise={i === 0} />)}
          <Ng at={t3 + 2} x={800} y={DAT0 - 560} size={560} shirt={C.acc} look="long" mood="happy" moc={[[aura, "neutral"]]} />
          <div style={{ position: "absolute", left: 800, top: DAT0 - 560 }}><KinhDen size={560} k={1 - nay(f, aura - 4, 9)} /></div>
          <Ng at={t3 + 10} x={1480} y={DAT0 - 340} size={340} shirt={AMBER} look="curly" mood="happy" />
          <Bong at={aura - 2} x={1204} y={322} size={74} c={AMBER} duoi="phai">+1.000 aura!</Bong>
          <div style={{ position: "absolute", inset: "0 0 230px 0", background: "#fff", opacity: loe * 0.75, zIndex: 9 }} />
        </Khi>
      </Phase>
      {/* kế toán nhắn: +0 đồng; hào quang tắt ngúm, kính tuột xuống mũi */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <div style={{ position: "absolute", left: 1290, top: DAT0 - 590, width: 540, height: 590 }}><HaoQuang w={540} h={590} k={(1 - muot(f, tat + 2, tat + 16, 0, 1)) * (1 + 0.05 * Math.sin(f / 2.3))} /></div>
        <Ng at={t5} x={1320} y={DAT0 - 480} size={480} shirt={C.acc} look="long" mood="neutral" moc={[[tat + 6, "blank"]]} />
        <div style={{ position: "absolute", left: 1320, top: DAT0 - 480, opacity: ti(f, t5, 6) }}><KinhDen size={480} k={1} tuot={swing(f, tat + 10, 9, 120)} /></div>
        {[0, 1, 2, 3, 4].map((i) => { const u = Math.min(1, Math.max(0, (f - tat - 6 - (i % 3) * 3) / 34)), r = [70, 96, 84, 104, 66][i] * (0.6 + 0.5 * u); return u <= 0 || u >= 1 ? null : <svg key={i} width={r * 1.5} height={r} viewBox="0 0 150 100" style={{ position: "absolute", left: 1330 + i * 88 - r * 0.4 + (i - 2) * 26 * u, top: DAT0 - 400 - [0, 90, 130, 80, 10][i] - u * 70, opacity: 0.6 * Math.sin(u * Math.PI) }}><path d="M30 92 Q2 88 8 62 Q14 42 38 46 Q44 14 76 16 Q104 18 108 42 Q142 40 142 68 Q140 92 114 92Z" fill="#B8AFA6" /></svg>; })}
        <Ng at={t5} x={110} y={DAT0 - 450} size={450} shirt={SLATE} look="bun" mood="blank" />
        <Bong at={w(b, 5, "doanh") - 3} x={400} y={130} size={88}>Dạ, doanh thu<br /><span style={{ color: C.bad, opacity: ti(f, w(b, 5, "cộng") - 2, 6) }}>+0 đồng</span></Bong>
        <Cot at={t5 + 6} x={620} day={DAT0} w={300} h={300} c="#C9BEEA" /><Chu at={t5 + 14} x={770} y={DAT0 - 90} w={300} size={48} c="#4C3A7A">tháng trước</Chu>
        <Cot at={t6 - 2} x={960} day={DAT0} w={300} h={300} c={C.acc} /><Chu at={t6 + 4} x={1110} y={DAT0 - 90} w={300} size={48} c="#fff">tháng này</Chu>
        <Pop at={w(b, 6, "hệt")} kieu="quet" style={{ left: 590, top: DAT0 - 308, width: 700, zIndex: 3 }}><div style={{ height: 9, borderRadius: 5, background: C.bad }} /></Pop>
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <GiayMau tu={t7 + 6} tat={w(b, 8, "nhầm")} n={26} />
        {/* bữa tiệc mừng nhầm con số */}
        <Pop at={t7} kieu="roi" style={{ left: 130, top: DAT0 - 190 }}><svg width={1010} height={190}><path d="M0 22 Q0 0 22 0 H988 Q1010 0 1010 22 V40 H0Z" fill="#fff" /><path d="M0 40 H1010 V74 Q960 104 910 74 Q860 104 808 74 Q757 104 707 74 Q656 104 606 74 Q556 104 505 74 Q454 104 404 74 Q354 104 303 74 Q252 104 202 74 Q152 104 101 74 Q50 104 0 74Z" fill="#FBCFE8" /><path d="M70 90 V190 M940 90 V190" stroke="#92400E" strokeWidth={26} /></svg></Pop>
        <Pop at={t7 + 6} kieu="roi" style={{ left: 330, top: DAT0 - 432 }}><svg width={610} height={244} viewBox="0 0 610 244" style={{ overflow: "visible" }}><path d="M20 92 Q20 70 42 70 H568 Q590 70 590 92 V244 H20Z" fill="#F9A8D4" /><path d="M20 92 Q20 70 42 70 H568 Q590 70 590 92 V118 Q560 150 530 118 Q500 150 472 118 Q440 150 414 118 Q382 150 356 118 Q326 150 298 118 Q268 150 240 118 Q210 150 182 118 Q152 150 124 118 Q94 150 66 118 Q44 144 20 118Z" fill="#fff" />{[120, 212, 305, 398, 490].map((x, i) => <g key={x}><rect x={x - 9} y={10} width={18} height={62} rx={4} fill={giay[i]} /><path d={`M${x} ${-32 + Math.sin(f / 4 + i) * 3} Q${x + 15} -4 ${x} 6 Q${x - 15} -4 ${x} ${-32 + Math.sin(f / 4 + i) * 3}Z`} fill="#FBBF24" /></g>)}<text x={305} y={214} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={62} letterSpacing={-2} fill="#831843">18.000 lượt xem</text></svg></Pop>
        {([[120, SKY, "glasses"], [900, ROSE, "long"]] as const).map(([x, c, l], i) => <React.Fragment key={i}><Ng at={t7 + 8 + i * 4} x={x} y={DAT0 - 440} size={270} shirt={c} look={l} mood="happy" moc={[[w(b, 8, "nhầm"), "blank"]]} /><Pop at={t7 + 16 + i * 4} kieu="roi" style={{ left: x + 98, top: DAT0 - 470, zIndex: 3 }}><Mu w={78} /></Pop></React.Fragment>)}
        <Pop at={s(b, 7, 1.4)} kieu="moc" style={{ left: 1290, top: DAT0 - HT + 80 }}><div style={{ width: 460, height: 400, boxSizing: "border-box", borderRadius: "36px 36px 0 0", background: "#78716C", boxShadow: "inset -40px 0 0 rgba(28,16,8,.16)", textAlign: "center", paddingTop: 66, ...TO(74, "#fff") }}>Doanh thu<div style={{ fontSize: 110, color: "#FECACA" }}>+0 đ</div></div></Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 118, textAlign: "center", ...TO(92) }}><Swap at={t7} base={<>Không ai sai cả</>} steps={[[w(b, 8, "ăn"), <>Ăn mừng <Acc c={C.bad}>nhầm con số</Acc></>]]} /></div>
      </Phase>
    </>
  );
};

/* ---------- 01. Con công và ba cái cần gạt ---------- */
/** đồng hồ kim: k = góc */
const DongHo: React.FC<{ size: number; k: number; c?: string }> = ({ size, k, c = C.acc }) => <svg width={size} height={size} viewBox="0 0 120 120" style={{ display: "block", overflow: "visible" }}><circle cx={60} cy={60} r={56} fill="#fff" stroke="#57504A" strokeWidth={8} /><path d="M24 84 A42 42 0 1 1 96 84" stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M60 64 V26" stroke="#292524" strokeWidth={8} strokeLinecap="round" transform={`rotate(${k} 60 64)`} /><circle cx={60} cy={64} r={9} fill="#292524" /></svg>;
const Cong: React.FC<{ xoe: number; at?: number[] }> = ({ xoe, at }) => {
  const f = useCurrentFrame(), G = [-66, -55, -44, -33, -22, -11, 11, 22, 33, 44, 55, 66];
  const long = (g: number, dai: number, r: number, i: number, chu?: [string, string], k = 1) => <g key={`${dai}${g}`} transform={`rotate(${g * xoe + Math.sin(f / 18 + i) * 0.7} 960 800)`}><path d={`M960 800 V${800 - dai * k}`} stroke="#0F9F6E" strokeWidth={r > 100 ? 14 : 9} /><g transform={`translate(960 ${800 - dai * k}) scale(${k})`}><ellipse rx={r} ry={r * 1.08} fill="#10B981" /><ellipse rx={r * 0.84} ry={r * 0.9} fill="#FBBF24" /><ellipse rx={r * 0.72} ry={r * 0.77} fill="#0E7490" /><path d={`M${-r * 0.5} ${-r * 0.3} Q${-r * 0.3} ${-r * 0.62} ${r * 0.1} ${-r * 0.64}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity={0.45} />{chu && <g transform={`rotate(${-g * xoe})`}>{chu.map((t, j) => <text key={j} y={(j ? 34 : -10) + 4} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={44} letterSpacing={-1.6} fill="#fff">{t}</text>)}</g>}</g></g>;
  return <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{G.map((g, i) => long(g, 470 - (i % 2) * 90, 58, i))}
    {at && ([[-50, ["Tổng", "lượt xem"]], [0.001, ["Người", "theo dõi"]], [50, ["Lượt", "tải app"]]] as [number, [string, string]][]).map(([g, chu], i) => long(g, i === 1 ? 566 : 520, i === 1 ? 128 : 142, i + 20, chu, 0.42 + 0.58 * muot(f, at[i], at[i] + 14, 0, 1)))}
    <g transform="translate(960 836) scale(.84) translate(-960 -836)"><path d="M900 836 L922 770 M1010 836 L996 770" stroke="#92400E" strokeWidth={14} strokeLinecap="round" /><path d="M862 690 Q862 590 930 560 Q944 470 920 430 Q914 370 962 366 Q1012 368 1008 430 Q990 480 1000 560 Q1060 600 1058 690 Q1050 790 960 794 Q870 790 862 690Z" fill="#1D4ED8" /><path d="M1000 560 Q1060 600 1058 690 Q1050 790 960 794 Q1010 760 1012 690 Q1012 610 1000 560Z" fill="#1C1008" opacity={0.18} /><path d="M884 680 Q888 620 930 596" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.35} /><path d="M946 418 l28 0 l-14 24Z" fill="#F59E0B" />{[940, 982].map((x) => <g key={x}><circle cx={x} cy={402} r={10} fill="#fff" /><circle cx={x} cy={402} r={5.5} fill="#111827" /></g>)}{[-26, 0, 26].map((g) => <g key={g} transform={`rotate(${g} 962 372)`}><path d="M962 370 V318" stroke="#1D4ED8" strokeWidth={6} /><circle cx={962} cy={314} r={10} fill="#22D3EE" /></g>)}</g></svg>;
};
/** cọng lông công nằm ngang, đốm mắt ở đầu phải */
const Long: React.FC<{ w?: number }> = ({ w: W = 300 }) => <svg width={W} height={W * 0.34} viewBox="0 0 300 102" style={{ display: "block", overflow: "visible" }}><path d="M4 62 Q120 44 210 52" stroke="#0F9F6E" strokeWidth={11} strokeLinecap="round" fill="none" />{[70, 100, 130, 160].map((x) => <path key={x} d={`M${x} 54 l22 -22 M${x} 56 l24 18`} stroke="#34D399" strokeWidth={7} strokeLinecap="round" />)}<ellipse cx={242} cy={52} rx={54} ry={44} fill="#10B981" /><ellipse cx={246} cy={52} rx={42} ry={34} fill="#FBBF24" /><ellipse cx={250} cy={52} rx={31} ry={26} fill="#0E7490" /><path d="M232 42 Q240 32 252 32" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.5} /></svg>;
/** cân đồng hồ ngoài chợ: k = góc kim (0 là chỉ đúng số không) */
const CanCho: React.FC<{ size?: number; k: number }> = ({ size = 260, k }) => <svg width={size} height={size * 1.2} viewBox="0 0 260 312" style={{ display: "block", overflow: "visible" }}><path d="M4 34 H256 Q246 70 200 72 H60 Q14 70 4 34Z" fill="#CBD5E1" /><path d="M4 34 H256 L253 46 H7Z" fill="#fff" opacity={0.7} /><rect x={104} y={68} width={52} height={24} fill="#94A3B8" /><path d="M40 90 H220 Q232 90 234 102 L252 300 Q252 312 240 312 H20 Q8 312 8 300 L26 102 Q28 90 40 90Z" fill="#2563EB" /><path d="M196 90 H220 Q232 90 234 102 L252 300 Q252 312 240 312 H212Z" fill="#1C1008" opacity={0.17} /><circle cx={130} cy={200} r={86} fill="#fff" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M130 122 V134" stroke="#57504A" strokeWidth={i ? 5 : 0} strokeLinecap="round" transform={`rotate(${i * 30} 130 200)`} />)}<text x={130} y={152} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={42} fill="#292524">0</text><g transform={`rotate(${k} 130 200)`}><path d="M130 216 V158" stroke={C.bad} strokeWidth={9} strokeLinecap="round" /></g><circle cx={130} cy={200} r={12} fill="#292524" /></svg>;
/** bó rau buộc lạt */
const Rau: React.FC<{ w?: number }> = ({ w: W = 170 }) => <svg width={W} height={W * 0.95} viewBox="0 0 170 162" style={{ display: "block", overflow: "visible" }}>{[-34, -17, 0, 17, 34].map((g, i) => <g key={g} transform={`rotate(${g} 85 150)`}><path d="M85 150 V62" stroke="#BBE7A0" strokeWidth={13} strokeLinecap="round" /><path d="M85 86 C44 78 46 22 85 4 C124 22 126 78 85 86Z" fill={["#15803D", "#22A652", "#2FBF62", "#22A652", "#15803D"][i]} /><path d="M85 80 V24 M85 58 L68 44 M85 58 L102 44" stroke="#D9F7C4" strokeWidth={4} strokeLinecap="round" opacity={0.55} /></g>)}<path d="M60 120 Q85 132 110 120 L108 136 Q85 146 62 136Z" fill="#DC2626" /></svg>;
/** nón lá, theo hệ 100 của Person */
const Non: React.FC<{ size: number }> = ({ size }) => <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M50 -3 L84 25 Q50 34 16 25Z" fill="#EAD9A6" /><path d="M50 -3 L84 25 Q70 29.6 58 30.4Z" fill="#1C1008" opacity={0.13} /><path d="M39 6.4 Q50 9 61 6.4 M28 15.6 Q50 21 72 15.6" stroke="#B99B57" strokeWidth={1.1} fill="none" opacity={0.7} /></svg>;
const CAN: [string, string, string, string, string][] = [["Tỉ lệ chốt đơn", "đơn", "lượt xem", "tỉ", EMERALD], ["Doanh thu mỗi khách", "doanh thu", "số khách", "doanh", SKY], ["Khách quay lại", "khách quay lại", "tổng khách", "tỉ", AMBER]];
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), ko = w(b, 2, "không"), lacDau = f < ko + 8 ? 0 : Math.sin((f - ko - 8) / 3) * 5 * Math.max(0, 1 - (f - ko - 8) / 40), mo = [w(b, 5, "tỉ"), w(b, 5, "doanh"), s(b, 5, 2.4)];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Cong xoe={swing(f, 6, 12, 60)} at={[1e6, 1e6, 1e6]} />
        <Chu trai at={w(b, 0, "vanity")} x={110} y={124} w={600} size={84} c={C.acc}>Vanity<br />metric</Chu><Chu at={w(b, 0, "chỉ")} x={1570} y={124} w={500} size={84}>chỉ số<br /><Acc c={C.bad}>đẹp mã</Acc></Chu>
        <Ng at={s(b, 1)} x={110} y={DAT0 - 300} size={300} shirt={SKY} look="bob" mood="happy" /><Ng at={s(b, 1) + 5} x={1510} y={DAT0 - 300} size={300} shirt={AMBER} look="curly" mood="happy" />
        <Chu at={w(b, 1, "ngầu")} x={260} y={440} w={400} size={76} c={C.ok}>Ngầu!</Chu>
      </Phase>
      {/* công đem lông ra chợ: đặt lên cân, kim vẫn chỉ số không; công xẹp đuôi */}
      <Phase from={t2} to={t3 - 2}>
        <Dat y={DAT0} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: "translate(-400px, 0px)" }}><Cong xoe={1 - 0.8 * muot(f, ko + 12, ko + 32, 0, 1)} /></div>
        <svg width={800} height={730} style={{ position: "absolute", left: 1030, top: 112, overflow: "visible", opacity: ti(f, t2) }}><path d="M36 70 V724 M764 70 V724" stroke="#A8703A" strokeWidth={24} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 100} 0 H${i * 100 + 100} V104 Q${i * 100 + 50} 150 ${i * 100} 104Z`} fill={i % 2 ? "#fff" : ROSE} />)}<path d="M0 0 H800 V22 H0Z" fill="#1C1008" opacity={0.14} /></svg>
        <div style={{ position: "absolute", left: 1370, top: 250, width: 420, height: 420, opacity: ti(f, t2) }}><div style={{ position: "absolute", inset: 0, transform: `rotate(${lacDau}deg)`, transformOrigin: "50% 95%" }}><Mat size={420} shirt="#0F766E" look="bun" mood="neutral" moc={[[ko + 4, "blank"]]} /><Non size={420} /></div></div>
        <div style={{ position: "absolute", left: 1040, top: 640, width: 780, height: 196, borderRadius: 16, background: "#C98B4E", boxShadow: "inset 0 16px 0 rgba(255,255,255,.3), inset 0 -26px 0 rgba(28,16,8,.12)", opacity: ti(f, t2) }} />
        <div style={{ position: "absolute", left: 1080, top: 640 - 300, opacity: ti(f, t2) }}><CanCho size={250} k={f < ko ? 0 : Math.sin((f - ko) / 1.6) * 7 * Math.max(0, 1 - (f - ko) / 16)} /></div>
        {[1380, 1520, 1660].map((x, i) => <Pop key={x} at={t2 + 3 + i * 3} kieu="moc" style={{ left: x - 20, top: 640 - 150 }}><Rau w={165} /></Pop>)}
        {(() => { const k = muot(f, t2 + 8, ko, 0, 1); return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, t2 + 6, 5), transform: `translate(${760 + 300 * k}px, ${430 - 138 * k - Math.sin(k * Math.PI) * 90}px) rotate(${-34 * (1 - k)}deg)` }}><Long w={300} /></div>; })()}
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Dat y={DAT0} />
        <Cong xoe={0.2 + 0.8 * swing(f, t3 - 2, 13, 90)} at={[w(b, 3, "tổng"), w(b, 3, "số"), s(b, 3, 2)]} />
        <Chu trai at={0} x={110} y={124} w={600} size={84} c={C.acc}>Vanity<br />metric</Chu><Chu at={0} x={1570} y={124} w={500} size={84}>chỉ số<br /><Acc c={C.bad}>đẹp mã</Acc></Chu>
        <Ng at={t3} x={110} y={DAT0 - 300} size={300} shirt={SKY} look="bob" mood="blank" /><Ng at={t3 + 3} x={1510} y={DAT0 - 300} size={300} shirt={AMBER} look="curly" mood="blank" />
      </Phase>
      <Phase from={t4}>
        <Moc at={t4} style={{ left: 100, top: 210 }}><div style={{ width: 1720, height: DAT0 - 210, borderRadius: "40px 40px 0 0", background: "#57504A", boxShadow: "inset 0 14px 0 rgba(255,255,255,.12)" }} /></Moc>
        <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", ...TO(76) }}><Swap at={t4} base={<>Chỉ số <Acc c={C.ok}>hành động được</Acc></>} steps={[[t8, <>Không có <Acc c={C.bad}>con số tổng</Acc> nào</>], [t7, <>Toàn là <Acc>tỉ lệ</Acc>, hoặc <Acc>số trên mỗi khách</Acc></>], [t6, <>Số đổi: biết ngay <Acc c={C.ok}>gạt cần nào</Acc></>]]} /></div>
        {CAN.map(([ten, tren, duoi, , c], i) => { const X = 390 + i * 570, at = mo[i], doi = t6 + 14 + i * 18, k = muot(f, doi, doi + 12, 0, 1), gat = muot(f, doi + 10, doi + 24, 0, 1), lat = ti(f, t7 + 8 + i * 8, 14); return f < at - 1 ? <React.Fragment key={i}><div style={{ position: "absolute", left: X - 262, top: 236, width: 524, height: 590, borderRadius: 28, background: "#fff", opacity: 0.1 * ti(f, t4 + 10) }} /></React.Fragment> : <React.Fragment key={i}>
          <div style={{ position: "absolute", left: X - 262, top: 236, width: 524, height: 590, borderRadius: 28, background: "#fff", opacity: 0.1 + 0.08 * k }} />
          <div style={{ position: "absolute", left: X - 130, top: 250, opacity: (1 - lat) * ti(f, at), transform: `scale(${swing(f, at, 11, 140)})` }}><DongHo size={260} k={-46 + 92 * k + Math.sin(f / 13 + i) * 5} c={c} /></div>
          <div style={{ position: "absolute", left: X - 215, top: 262, width: 430, height: 236, borderRadius: 26, background: "#fff", opacity: lat, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, ...TO(56) }}><span>{tren}</span><span style={{ width: 340, height: 9, borderRadius: 5, background: C.acc }} /><span>{duoi}</span></div>
          <Chu at={at + 4} x={X} y={520} w={524} size={i === 1 ? 47 : 52} c="#fff">{ten}</Chu>
          <svg width={300} height={250} viewBox="0 0 300 250" style={{ position: "absolute", left: X - 150, top: 584, overflow: "visible", opacity: ti(f, at) }}><rect x={30} y={186} width={240} height={50} rx={16} fill="#292524" /><rect x={60} y={200} width={180} height={14} rx={7} fill="#0C0A09" /><g transform={`rotate(${-34 + 68 * gat} 150 214)`}><rect x={138} y={48} width={24} height={170} rx={12} fill="#A8A29E" /><rect x={152} y={48} width={10} height={170} rx={5} fill="#1C1008" opacity={0.2} /><circle cx={150} cy={44} r={36} fill={c} /><circle cx={139} cy={32} r={10} fill="#fff" opacity={0.5} /></g></svg>
        </React.Fragment>; })}
        <Khi tu={w(b, 8, "tổng") - 6}><Dau at={w(b, 8, "tổng")} x={640} y={560} size={104} goc={-6}>TỔNG: 0</Dau></Khi>
      </Phase>
    </>
  );
};

/* ---------- 02. Ba câu hỏi ---------- */
const Hoi: React.FC<{ at: number; n: number; children: React.ReactNode }> = ({ at, n, children }) => <Pop at={at} kieu="treo" style={{ left: 100, width: 1720, top: 112, display: "flex", justifyContent: "center", alignItems: "center", gap: 28 }}><span style={{ width: 104, height: 104, borderRadius: 52, background: C.acc, color: "#fff", display: "grid", placeItems: "center", font: `800 68px/1 ${DISPLAY}`, flex: "none" }}>{n}</span><span style={TO(76)}>{children}</span></Pop>;
/** cân sức khoẻ: k 0..1 kim đi từ trái sang phải */
const CanNguoi: React.FC<{ k: number }> = ({ k }) => <svg width={520} height={140} viewBox="0 0 520 140" style={{ display: "block", overflow: "visible" }}><path d="M36 0 H484 Q500 0 504 16 L518 112 Q520 140 494 140 H26 Q0 140 2 112 L16 16 Q20 0 36 0Z" fill="#E2E8F0" /><path d="M440 0 H484 Q500 0 504 16 L518 112 Q520 140 494 140 H452Z" fill="#1C1008" opacity={0.13} /><path d="M36 0 H484 Q496 0 500 12 H20 Q24 0 36 0Z" fill="#fff" /><path d="M150 126 A110 104 0 0 1 370 126Z" fill="#fff" stroke="#64748B" strokeWidth={8} strokeLinejoin="round" /><path d="M318 52 A92 88 0 0 1 350 116" stroke={C.bad} strokeWidth={13} fill="none" strokeLinecap="round" />{[-60, -30, 0, 30].map((g) => <path key={g} d="M260 34 V46" stroke="#78716C" strokeWidth={6} strokeLinecap="round" transform={`rotate(${g} 260 122)`} />)}<path d="M260 122 V52" stroke="#292524" strokeWidth={9} strokeLinecap="round" transform={`rotate(${-62 + 128 * k} 260 122)`} /><circle cx={260} cy={120} r={11} fill="#292524" /></svg>;
/** ly trà sữa trân châu */
const TraSua: React.FC<{ w?: number }> = ({ w: W = 120 }) => <svg width={W} height={W * 1.75} viewBox="0 0 120 210" style={{ display: "block", overflow: "visible" }}><path d="M66 44 L82 -14" stroke={ROSE} strokeWidth={13} strokeLinecap="round" /><path d="M12 46 H108 L96 200 Q95 210 85 210 H35 Q25 210 24 200Z" fill="#E7C39A" /><path d="M12 46 H108 L104 90 Q60 74 16 90Z" fill="#FFF3DF" /><path d="M86 46 H108 L96 200 Q95 210 85 210 H74Z" fill="#1C1008" opacity={0.13} />{[[40, 192], [58, 196], [77, 191], [48, 174], [68, 176], [84, 170], [36, 168]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={9.5} fill="#3B2417" />)}<rect x={4} y={32} width={112} height={18} rx={9} fill="#fff" /><path d="M28 62 L36 160" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /></svg>;
/** đồng hồ số nhảy như công-tơ-mét: các trống số cuộn thật */
const CongTo: React.FC<{ v: number; o: number; cao: number }> = ({ v, o: O, cao }) => <div style={{ display: "flex", gap: 10 }}>{[4, 3, 2, 1, 0].map((p) => { const m = Math.pow(10, p), d = Math.floor(v / m), du = (v / m - d), len = p ? Math.max(0, 1 - (1 - du) * m) : du, vt = (d % 10) + len; return <div key={p} style={{ position: "relative", width: O, height: cao, borderRadius: 16, overflow: "hidden", background: "#1C1917" }}>{Array.from({ length: 11 }, (_, k) => Math.abs(k - vt) < 1.2 ? <div key={k} style={{ position: "absolute", left: 0, top: 0, width: O, height: cao, transform: `translateY(${(k - vt) * cao}px)`, display: "grid", placeItems: "center", font: `800 ${cao * 0.8}px/1 ${DISPLAY}`, color: "#fff" }}>{k % 10}</div> : null)}<div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(0,0,0,.55),transparent 26%,transparent 74%,rgba(0,0,0,.55))" }} /></div>; })}</div>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t11 = s(b, 11), t12 = s(b, 12);
  const nhan = w(b, 8, "nhân"), lo = muot(f, t12 - 4, t12 + 26, 0, 1);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 1) }}><path d="M880 210 L470 836 H1450 L1040 210Z" fill="#FDE68A" opacity={0.55} /><path d="M960 60 V120" stroke="#57504A" strokeWidth={12} /><path d="M850 214 Q858 118 960 112 Q1062 118 1070 214Z" fill="#57504A" /><ellipse cx={960} cy={214} rx={110} ry={14} fill="#FEF9C3" /></svg>
        <Pop at={0} style={{ left: 460, width: 1000, top: 430, textAlign: "center", ...TO(280, C.acc), lineHeight: 1 }} kieu="moc"><span>18.000</span></Pop>
        <Pop at={6} kieu="roi" style={{ left: 566, top: 324 }}><div style={{ transform: "rotate(-14deg)" }}><Mu w={130} /></div></Pop>
        {[0, 1, 2].map((i) => <Pop key={i} at={w(b, 0, "ba") + i * 5} kieu="xoay" style={{ left: [150, 1500, 1590][i], top: [330, 250, 520][i] }}><div style={{ width: 210, height: 210, borderRadius: 105, background: [SKY, AMBER, ROSE][i], display: "grid", placeItems: "center", ...TO(150, "#fff") }}>?</div></Pop>)}
        <Chu at={w(b, 0, "chỉ")} x={960} y={724} w={900} size={72}>chỉ cần <Acc>ba câu hỏi</Acc></Chu>
      </Phase>
      <Phase from={t1} to={t6 - 2}>
        <Hoi at={t1} n={1}>Nó có <Acc>bao giờ giảm</Acc> không?</Hoi>
        <Moc at={t1 + 4} style={{ left: 100, top: 250 }}><svg width={1720} height={590} viewBox="0 0 1720 590"><path d="M0 590 V200 Q0 60 200 40 Q860 -40 1520 40 Q1720 60 1720 200 V590Z" fill="#3F3A37" /><path d="M0 200 Q0 60 200 40 Q860 -40 1520 40 Q1720 60 1720 200 V222 Q1720 84 1520 62 Q860 -16 200 62 Q0 84 0 222Z" fill="#fff" opacity={0.16} /></svg></Moc>
        <div style={{ position: "absolute", left: 180, top: 430, opacity: ti(f, t1 + 8) }}><CongTo v={17984 + Math.max(0, f - t1) * 0.13} o={150} cao={210} /></div>
        <Chu at={w(b, 2, "tổng")} x={575} y={346} w={860} size={56} c="#fff">tổng người theo dõi</Chu><Chu at={w(b, 2, "chỉ")} x={575} y={672} w={860} size={64} c="#FCD34D">chỉ tăng, không giảm</Chu>
        {/* bên phải: mũi tên leo → còi báo không bao giờ kêu → đồng hồ tốc độ */}
        <Khi den={t3 + 2}><Pop at={w(b, 2, "tổng") + 6} style={{ left: 1130, top: 360 }}><svg width={600} height={400} style={{ overflow: "visible" }}>{[0, 1, 2, 3, 4].map((i) => { const k = muot(f, w(b, 2, "tổng") + 8 + i * 14, w(b, 2, "tổng") + 22 + i * 14, 0, 1); return <rect key={i} x={10 + i * 116} y={390 - (70 + i * 72) * k} width={102} height={(70 + i * 72) * k} rx={10} fill="#FCD34D" />; })}</svg></Pop></Khi>
        {/* cân sức khoẻ: mỗi ly trà sữa hạ cánh là kim nhích thêm */}
        <Khi tu={t3} den={t4 + 2}>
          <Ng at={t3} x={1235} y={354 + 6 * (ti(f, t3 + 12, 5) + ti(f, t3 + 24, 5))} size={350} shirt={AMBER} look="curly" mood="happy" moc={[[t3 + 14, "neutral"], [t3 + 25, "worried"]]} />
          <div style={{ position: "absolute", left: 1150, top: 684, opacity: ti(f, t3) }}><CanNguoi k={0.12 + 0.02 * Math.sin(f / 4) + 0.4 * swing(f, t3 + 12, 8, 150) + 0.42 * swing(f, t3 + 24, 8, 150)} /></div>
          {[[1026, 12], [1688, 24]].map(([x, d]) => <div key={x} style={{ position: "absolute", left: x, top: 824 - 189, transform: `translateY(${-nay(f, t3 + d - 9, 9) * 240}px)`, opacity: ti(f, t3 + d - 9, 5) }}><TraSua w={108} /></div>)}
        </Khi>
        <Khi tu={t4} den={t5 + 2}><Pop at={t4 + 2} style={{ left: 1205, top: 262 }}><Coi size={480} f={f} /></Pop><svg width={320} height={260} viewBox="0 0 270 240" style={{ position: "absolute", left: 1310, top: 370, opacity: ti(f, t4 + 24, 20) * 0.8 }}><path d="M0 20 L230 190 M0 20 L120 230 M0 20 L260 90 M52 42 Q58 66 34 74 M112 64 Q112 104 66 134 M178 86 Q170 148 98 190" stroke="#fff" strokeWidth={4} fill="none" /></svg><Chu at={w(b, 4, "cảnh")} x={1445} y={634} w={640} size={56} c="#FCA5A5">còi chưa từng kêu</Chu></Khi>
        <Khi tu={t5}><Pop at={w(b, 5, "đồng")} style={{ left: 1235, top: 306 }} kieu="xoay"><DongHo size={400} k={Math.sin(f / 15) * 58 + Math.sin(f / 6) * 10} c={EMERALD} /></Pop><Khi tu={w(b, 5, "không") - 4}><Chu at={w(b, 5, "không")} x={1440} y={722} w={700} size={60} c="#86EFAC">tốc độ: lên và xuống</Chu></Khi></Khi>
        <Khi tu={t5}><Chu at={w(b, 5, "đo")} x={575} y={752} w={860} size={46} c="#fff">= công-tơ-mét quãng đường</Chu></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t9 - 2}>
        <Hoi at={t6} n={2}>Mai nó <Acc>gấp đôi</Acc>, bạn làm gì khác?</Hoi>
        <Dat y={DAT0} w={800} /><Dat y={DAT0} x={960} w={860} />
        {/* trái: người theo dõi gấp đôi */}
        <Chu trai at={t7} x={110} y={246} w={800} size={56}>Người theo dõi</Chu><Pop at={w(b, 7, "gấp")} style={{ left: 730, top: 222 }}><span style={TO(96, SKY)}>×2</span></Pop>
        <svg width={800} height={210} style={{ position: "absolute", left: 100, top: 330, overflow: "visible" }}>{Array.from({ length: 20 }, (_, i) => { const at = i < 10 ? t7 + 2 + i : w(b, 7, "gấp") + (i - 10) * 2; return f < at ? null : <g key={i} transform={`translate(${40 + (i % 10) * 78} ${88 + Math.floor(i / 10) * 100}) scale(${1.5 * swing(f, at, 11, 170)})`} fill={i < 10 ? "#7CCBF2" : SKY}><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></g>; })}</svg>
        <Ng at={t6 + 4} x={150} y={DAT0 - 280} size={280} shirt={AMBER} look="short" beard mood="neutral" moc={[[w(b, 7, "chẳng"), "blank"]]} /><Chu at={w(b, 7, "chẳng")} x={650} y={620} w={480} size={72} c={C.ink3}>chẳng<br />làm gì cả</Chu>
        {/* phải: tỉ lệ chốt gấp đôi, kịch bản được nhân ra */}
        <Khi tu={t8}><Chu trai at={t8} x={970} y={246} w={800} size={56}>Tỉ lệ chốt đơn</Chu><Pop at={w(b, 8, "gấp")} style={{ left: 1690, top: 222 }}><span style={TO(96, EMERALD)}>×2</span></Pop>
          <Cot at={t8 + 4} x={980} day={DAT0} w={130} h={190} c="#A7DCC7" so="2%" size={56} /><Cot at={w(b, 8, "gấp")} x={1130} day={DAT0} w={130} h={380} c={EMERALD} so="4%" size={64} />
          {[0, 1, 2, 3].map((i) => <Ng key={i} at={w(b, 8, "kịch") + i * 4} x={1300 + (i % 2) * 260} y={DAT0 - 230 - (i < 2 ? 252 : 0)} size={230} shirt={[ROSE, SKY, "#8B5CF6", AMBER][i]} look={(["bun", "glasses", "long", "curly"] as const)[i]} mood="neutral" moc={[[nhan + 6 + i * 5, "happy"]]} />)}
          {[0, 1, 2, 3].map((i) => { const k = muot(f, nhan + i * 5, nhan + 18 + i * 5, 0, 1), x1 = 1445 + (i % 2) * 260, y1 = DAT0 - 130 - (i < 2 ? 252 : 0); return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, w(b, 8, "kịch") + (i ? 6 : 0)), transform: `translate(${1510 + (x1 - 1510) * k}px, ${470 + (y1 - 470) * k}px) scale(${1.25 - 0.45 * k})` }}><Icon name="doc" size={130} /></div>; })}</Khi>
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t9}>
        <Hoi at={t9} n={3}>Nó có gì <Acc>để so</Acc> không?</Hoi>
        {/* bức tường tối, cái bóng khổng lồ của một con số bé */}
        <Moc at={t9 + 2} style={{ left: 100, top: 240 }}><div style={{ width: 1720, height: 598, borderRadius: 36, background: "#4B4640", boxShadow: "inset 0 -110px 0 #3A3531" }} /></Moc>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, s(b, 10) - 8) }}><path d="M960 790 L170 250 H1750Z" fill="#FDE68A" opacity={0.5 + 0.04 * Math.sin(f / 17)} /></svg>
        <Pop at={s(b, 10)} style={{ left: 160, width: 1600, top: 268, textAlign: "center" }} kieu="moc"><div style={{ ...TO(270, "#1C1917"), lineHeight: 1, whiteSpace: "nowrap" }}>5.000.000</div></Pop>
        <Khi den={t11 + 2}><Chu at={w(b, 10, "nhiều")} x={600} y={590} w={500} size={96} c="#FDE68A">nhiều?</Chu><Chu at={w(b, 10, "ít")} x={1320} y={590} w={500} size={96} c="#FDE68A">hay ít?</Chu></Khi>
        <Khi tu={t11}>{([["chi", "money", "so với chi phí?", 170], ["với", "cup", "so với người mua?", 1280]] as const).map(([k, ic, t, x], i) => <Pop key={k} at={i ? s(b, 11, 1.1) : w(b, 11, k)} style={{ left: x, top: 580 }}><div style={{ width: 470, textAlign: "center" }}><div style={{ display: "flex", justifyContent: "center" }}>{i ? <Person size={150} shirt={EMERALD} look="long" mood="happy" /> : <Icon name={ic} size={150} />}</div><div style={{ ...TO(52, "#fff"), whiteSpace: "nowrap" }}>{t}</div></div></Pop>)}</Khi>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t12 - 4), transform: `translateY(${(1 - lo) * 60}px)` }}><svg width={1920} height={850}><path d="M900 836 L920 792 H1000 L1020 836Z" fill="#A8A29E" /><circle cx={960} cy={776} r={26} fill="#FEF08A" /></svg><div style={{ position: "absolute", left: 810, top: 690, width: 300, textAlign: "center", ...TO(46, "#1C1917") }}>5.000.000</div></div>
        <Khi tu={t12}><Chu at={w(b, 12, "lúc")} x={960} y={548} w={620} size={58} c="#1C1917">đứng một mình,<br />bóng nào cũng to</Chu></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Cầu thang chỉ leo lên, cầu trượt chỉ trôi xuống ---------- */
const TONG = [18, 35, 51, 66, 80, 93, 105], TILE = [5, 4.6, 4.1, 3.6, 3, 2.5, 2];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6), W1 = 245, day = 786, PX = 4.4, PT = 92, X = (i: number) => 102 + i * W1;
  const at = (i: number) => (i < 1 ? s(b, 0, 0.6) : s(b, 1, 0.1) + (i - 1) * 24), buoc = TONG.map((_, i) => (i ? muot(f, at(i) + 6, at(i) + 20, 0, 1) : 0)), vi = buoc.reduce((a, v) => a + v, 0), i0 = Math.min(5, Math.floor(vi)), k0 = vi - i0, yT = day - PX * (TONG[i0] + (TONG[i0 + 1] - TONG[i0]) * Math.min(1, k0 * 1.6)) - Math.sin(k0 * Math.PI) * 34;
  const tr = muot(f, w(b, 4, "tỉ"), t5 - 14, 0, 6), j0 = Math.min(5, Math.floor(tr)), yS = (p: number) => { const j = Math.min(5, Math.floor(p)); return day - PT * (TILE[j] + (TILE[j + 1] - TILE[j]) * (p - j)); }, goc = (Math.atan2(yS(Math.min(6, tr + 0.3)) - yS(Math.max(0, tr - 0.3)), W1 * 0.6) * 180) / Math.PI, rung = f > t6 ? Math.sin((f - t6) * 1.3) * 6 * ti(f, t6 + 8) : 0; void j0;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={day} h={8} />
        {TONG.map((v, i) => { const h = v * PX, them = (v - (i ? TONG[i - 1] : 0)) * PX, k = i ? muot(f, at(i) - 6, at(i) + 8, 0, 1) : 1; return <div key={i} style={{ opacity: ti(f, at(i) - 8) }}><div style={{ position: "absolute", left: X(i), top: day - h, width: W1 - 6, height: h, background: C.acc, opacity: 0.38 }} /><div style={{ position: "absolute", left: X(i), top: day - h - (1 - k) * 90, width: W1 - 6, height: them, background: C.acc, boxShadow: "inset 0 9px 0 rgba(255,255,255,.3)" }} /><div style={{ position: "absolute", left: X(i), width: W1 - 6, top: day + 12, textAlign: "center", font: `700 38px ${FONT}`, color: C.ink2 }}>tháng {i + 1}</div></div>; })}
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 4), transform: `translate(${X(vi) + 34}px, ${yT - 176}px)` }}><Person size={176} shirt={AMBER} look="short" beard mood="happy" /></div>
        <div style={{ position: "absolute", left: 100, width: 860, top: 118, ...TO(80) }}><Swap at={2} base={<>Vì sao <Acc>số tổng</Acc><br />lừa được bạn?</>} steps={[[s(b, 1), <>Số tổng: tháng nào<br />cũng <Acc>cộng thêm</Acc></>]]} /></div>
        <Note top={862}>số minh hoạ · tổng lượt xem cộng dồn, cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Dat y={day} h={8} />
        {TILE.map((v, i) => <React.Fragment key={i}><div style={{ position: "absolute", left: X(i) + 52, top: day - v * PT, width: W1 - 110, height: v * PT, background: "#FCA5A5", borderRadius: "10px 10px 0 0", transform: `scaleY(${swing(f, t3 + 4 + i * 5, 13, 110)})`, transformOrigin: "50% 100%", opacity: ti(f, t3 + 4 + i * 5) }} /><Chu at={t3 + 10 + i * 5} x={X(i) + 119} y={day - 62} w={200} size={46} c="#7F1D1D">{v.toLocaleString("vi-VN")}%</Chu><Chu at={t3 + 4} x={X(i) + 119} y={day + 10} w={240} size={38} c={C.ink2} dam={700}>tháng {i + 1}</Chu></React.Fragment>)}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 4, "cùng"), 14) }}><path d={`M${X(0) - 0} ${yS(0) - 4} L${TILE.map((_, i) => `${X(i) + 119} ${yS(i) - 4}`).join(" L")}`} stroke={C.bad} strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${TILE.map((_, i) => `${X(i) + 119} ${yS(i) - 11}`).join(" L")}`} stroke="#fff" strokeWidth={5} opacity={0.45} fill="none" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t3 + 14), transform: `translate(${X(tr) + 119 - 88}px, ${yS(tr) - 182}px) rotate(${goc * 1.3}deg)`, transformOrigin: "88px 176px" }}><Mat size={176} shirt={AMBER} look="short" beard mood="neutral" moc={[[w(b, 4, "trượt") - 10, "worried"]]} /></div>
        <Chu at={t3} x={1310} y={118} w={1040} size={80}>Tỉ lệ: <Acc c={C.bad}>chia lại</Acc> mỗi tháng</Chu><Khi tu={w(b, 4, "tỉ")}><Chu at={w(b, 4, "tỉ")} x={1310} y={222} w={1000} size={56} c={C.ink2}>đơn ÷ lượt xem của tháng đó</Chu></Khi>
        <Note top={862}>số minh hoạ · cùng doanh nghiệp, cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t5}>
        <Moc at={t5} style={{ left: 100, top: 112 }}><div style={{ width: 846, height: 730, borderRadius: 40, background: "#24304F", overflow: "hidden" }}><svg width={846} height={730}><circle cx={730} cy={110} r={56} fill="#FDE68A" /><circle cx={706} cy={96} r={50} fill="#24304F" />{[[80, 60], [560, 70], [620, 190], [400, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" opacity={0.6 + 0.4 * Math.sin(f / 10 + i * 2)} />)}<rect y={660} width={846} height={70} fill="#1A2440" /><rect x={90} y={110} width={430} height={250} rx={16} fill="#fff" /><path d="M126 320 L196 284 L266 250 L336 214 L406 180 L480 144" stroke={C.acc} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x={60} y={430} width={30} height={250} rx={12} fill="#B45309" /><rect x={760} y={530} width={28} height={150} rx={12} fill="#B45309" /><rect x={80} y={570} width={690} height={70} rx={14} fill="#F5F5F4" /><rect x={100} y={500} width={190} height={84} rx={36} fill="#fff" /></svg></div></Moc>
        <div style={{ position: "absolute", left: 176, top: 528, transform: "rotate(-90deg)", opacity: ti(f, t5 + 5) }}><Person size={210} shirt={AMBER} look="short" beard mood="happy" /></div>
        <div style={{ position: "absolute", left: 290, top: 538, width: 576, height: 212, borderRadius: "36px 26px 20px 20px", background: SKY, opacity: ti(f, t5 + 4), transform: `scaleY(${1 + Math.sin(f / 16) * 0.03})`, transformOrigin: "50% 100%", boxShadow: "inset 0 -40px 0 rgba(28,16,8,.12), inset 0 12px 0 rgba(255,255,255,.28)" }} />
        {[0, 1, 2].map((i) => { const u = ((f + i * 24) % 72) / 72; return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${420 + u * 90}px, ${520 - u * 110}px)`, opacity: Math.min(1, u * 5, (1 - u) * 3) * ti(f, t5 + 10), ...TO(44 + i * 8, "#CBD5E1") }}>z</div>; })}
        <Khi tu={t6 - 2}><Moc at={t6} style={{ left: 974, top: 112 }}><div style={{ width: 846, height: 730, borderRadius: 40, background: "#FEF3C7", overflow: "hidden" }}><svg width={846} height={730}><rect y={660} width={846} height={70} fill="#E7D3A1" /><rect x={330} y={110} width={430} height={250} rx={16} fill="#fff" /><path d="M366 144 L436 168 L506 200 L576 238 L646 284 L724 322" stroke={C.bad} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div></Moc>
          <Ng at={t6 + 6} x={1380} y={772 - 400} size={400} shirt={AMBER} look="short" beard mood="neutral" moc={[[w(b, 6, "thức"), "worried"], [w(b, 6, "sửa"), "neutral"]]} />
          <div style={{ position: "absolute", left: 1010, top: 470, transform: `rotate(${rung}deg)`, transformOrigin: "50% 90%", opacity: ti(f, t6 + 4) }}><svg width={320} height={310} viewBox="0 0 320 310"><circle cx={84} cy={66} r={44} fill="#B91C1C" /><circle cx={236} cy={66} r={44} fill="#B91C1C" /><path d="M82 262 L56 300 M238 262 L264 300" stroke="#7F1D1D" strokeWidth={22} strokeLinecap="round" /><circle cx={160} cy={172} r={124} fill={C.bad} /><path d="M232 71 A124 124 0 0 1 232 273 A140 140 0 0 0 232 71Z" fill="#1C1008" opacity={0.2} /><circle cx={160} cy={172} r={92} fill="#fff" /><path d="M160 172 V108 M160 172 L204 196" stroke="#1C1917" strokeWidth={14} strokeLinecap="round" /><circle cx={160} cy={172} r={11} fill="#1C1917" /></svg></div>
          <Pop at={w(b, 6, "sửa")} style={{ left: 1570, top: 590, zIndex: 3 }}><Icon name="doc" size={170} /></Pop><Pop at={w(b, 6, "sửa") + 5} style={{ left: 1650, top: 680, zIndex: 4 }}><div style={{ transform: `rotate(${Math.sin(f / 6) * 14}deg)` }}><Icon name="wrench" size={150} /></div></Pop></Khi>
        <Pop at={w(b, 5, "ngủ")} style={{ left: 100, width: 846, top: 760, textAlign: "center", ...TO(58, "#fff") }}>Số tổng: ngủ ngon</Pop><Pop at={w(b, 6, "đánh")} style={{ left: 974, width: 846, top: 768, textAlign: "center", ...TO(58) }}>Tỉ lệ: <Acc c={C.bad}>đánh thức</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Chữa con số đẹp mã ---------- */
const Buoc: React.FC<{ at: number; n: number; children: React.ReactNode }> = ({ at, n, children }) => <Pop at={at} kieu="treo" style={{ left: 100, width: 1720, top: 112, display: "flex", justifyContent: "center", alignItems: "center", gap: 28 }}><span style={{ borderRadius: 26, background: C.ok, color: "#fff", padding: "12px 28px", ...TO(60, "#fff"), whiteSpace: "nowrap" }}>Bước {n}</span><span style={TO(70)}>{children}</span></Pop>;
const O4: [string, string, string, number][] = [["Lượt xem", "18.000", SKY, 0], ["Theo dõi", "+4.000", ROSE, 0], ["Tải app", "9.200", AMBER, 0], ["Tỉ lệ chốt", "2,3%", EMERALD, 1]];
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), buoc5 = w(b, 5, "tiền"), qd = w(b, 5, "quyết"), dung = w(b, 9, "tới"), rot = w(b, 9, "rớt") - 3, mat = ti(f, rot, 6), quay = ti(f, dung + 5), song = (i: number) => ((f + i * 26) % 104) / 104;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Title at={2} top={114} size={86}>Đừng vứt, <Acc c={C.ok}>chữa nó</Acc></Title>
        <Moc at={0} style={{ left: 480, top: 300 }}><svg width={1330} height={536} viewBox="0 0 1330 536" style={{ overflow: "visible" }}><rect x={10} y={40} width={36} height={440} rx={16} fill="#94A3B8" /><rect x={1284} y={200} width={36} height={280} rx={16} fill="#94A3B8" /><rect x={30} y={390} width={1270} height={46} rx={14} fill="#64748B" /><rect x={46} y={300} width={1240} height={100} rx={30} fill="#fff" /><rect x={62} y={190} width={300} height={130} rx={56} fill="#E0F2FE" />{[70, 1250].map((x) => <g key={x}><circle cx={x} cy={506} r={28} fill="#334155" /><circle cx={x} cy={506} r={11} fill="#CBD5E1" /></g>)}</svg></Moc>
        <Pop at={6} kieu="roi" style={{ left: 850, top: 390, zIndex: 2 }}><div style={{ position: "relative", ...TO(230, C.acc), lineHeight: 1 }}>18.000<div style={{ position: "absolute", left: -20, top: -48, transform: "rotate(-12deg)" }}><Mu w={90} /></div></div></Pop>
        <Pop at={w(b, 0, "chữa")} style={{ left: 1210, top: 412, zIndex: 3 }}><svg width={260} height={120} viewBox="0 0 260 120" style={{ transform: "rotate(-14deg)" }}><rect y={20} width={260} height={76} rx={38} fill="#FCD9B6" /><rect x={84} y={20} width={92} height={76} fill="#F3B98A" />{[104, 130, 156].map((x) => [42, 74].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#D18A55" />))}</svg></Pop>
        <Pop at={10} kieu="moc" style={{ left: 530, top: 600, zIndex: 2 }}><div style={{ width: 1230, height: 106, borderRadius: "40px 26px 0 0", background: "#7DD3FC", boxShadow: "inset 0 14px 0 rgba(255,255,255,.4)" }} /></Pop>
        <Ng at={4} x={110} y={DAT0 - 430} size={430} shirt="#F8FAFC" look="bun" mood="happy" /><Pop at={12} style={{ left: 330, top: 640, zIndex: 3 }}><Icon name="stethoscope" size={190} /></Pop>
      </Phase>
      <Phase from={t1} to={t3 - 2}>
        <Buoc at={t1} n={1}>Số này đổi thì <Acc>tôi làm gì khác?</Acc></Buoc>
        <Dat y={DAT0} />
        <Moc at={t1 + 4} style={{ left: 100, top: 246 }}><div style={{ width: 1330, height: 500, boxSizing: "border-box", borderRadius: 30, background: "#E7DCCB", border: "14px solid #B08D5B", textAlign: "center", paddingTop: 14, ...TO(48, "#57401F") }}>Báo cáo điều hành</div></Moc>
        <Pop at={t2} kieu="roi" style={{ left: 1500, top: DAT0 - 345 }}><ThungRac size={300} mo={muot(f, t2 + 4, t2 + 16, 0, 1)} /></Pop>
        {O4.map(([t, v, c, ok], i) => { const go = t2 + 12 + i * 18, k = ok ? 0 : muot(f, go, go + 24, 0, 1), x0 = 136 + i * 318, X1 = 1505, y = 352 + (640 - 352) * k - Math.sin(k * Math.PI) * 190; return <div key={t} style={{ position: "absolute", left: 0, top: 0, zIndex: k > 0 ? 6 : 2, opacity: ti(f, t1 + 10 + i * 5) * (1 - muot(f, go + 19, go + 25, 0, ok ? 0 : 1)), transform: `translate(${x0 + (X1 - x0) * k}px, ${y}px) rotate(${k * 50}deg) scale(${1 - 0.55 * k})` }}><div style={{ width: 300, height: 340, boxSizing: "border-box", borderRadius: 22, background: "#fff", borderTop: `18px solid ${c}`, textAlign: "center", paddingTop: 20 }}><div style={{ ...TO(50), whiteSpace: "nowrap" }}>{t}</div><div style={{ ...TO(82, c), marginTop: 6 }}>{v}</div><div style={{ height: 94, display: "grid", placeItems: "center" }}>{i > 2 ? <svg width={100} height={80} viewBox="0 0 100 80" style={{ opacity: ti(f, w(b, 1, "tôi") + 12) }}><path d="M12 40 L38 66 L88 12" stroke={C.ok} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg> : <span style={{ ...TO(76, C.ink3), opacity: ti(f, w(b, 1, "tôi") + i * 4) }}>?</span>}</div></div></div>; })}
        <Khi den={t2 + 2}><Ng at={t1 + 8} x={1470} y={DAT0 - 380} size={380} shirt={AMBER} look="short" beard mood="blank" /></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Buoc at={t3} n={2}>Đổi <Acc c={C.bad}>số tổng</Acc> thành <Acc c={C.ok}>tỉ lệ</Acc></Buoc>
        {/* 18 thùng, mỗi thùng 1.000 lượt */}
        <Dat y={DAT0} w={800} />
        {Array.from({ length: 18 }, (_, i) => { const at = t3 + 8 + i * 1.6; return f < at ? null : <div key={i} style={{ position: "absolute", left: 104 + (i % 6) * 130, top: DAT0 - 142 - Math.floor(i / 6) * 142, transform: `translateY(${-nay(f, at, 10) * 260}px)`, opacity: ti(f, at, 5) }}><div style={{ width: 124, height: 138, borderRadius: 12, background: "#D9A066", boxShadow: "inset 0 -34px 0 rgba(28,16,8,.13), inset 0 12px 0 rgba(255,255,255,.25)", display: "grid", placeItems: "center", ...TO(46, "#451A03") }}>1K</div></div>; })}
        <Chu at={w(b, 4, "lượt")} x={490} y={286} w={800} size={80} c={C.acc}>18.000 lượt xem</Chu>
        <Ten at={w(b, 4, "thành")} d="M912 560 Q960 520 1008 560" c={C.ok} net={14} />
        {([["tỉ", "người để lại số", "18.000 lượt xem", 246, SKY], ["doanh", "doanh thu", "18 nghìn lượt xem", 552, EMERALD]] as const).map(([k, a, c2, y, c], i) => <Pop key={k} at={w(b, 4, k)} kieu="quet" style={{ left: 1040, top: y }}><div style={{ width: 780, height: 284, boxSizing: "border-box", borderRadius: 30, background: "#fff", border: `8px solid ${c}`, display: "flex", alignItems: "center", gap: 20, padding: "0 26px" }}><Icon name={i ? "money" : "phoneLive"} size={170} /><div style={{ flex: 1, textAlign: "center", ...TO(54), whiteSpace: "nowrap" }}>{a}<div style={{ height: 10, borderRadius: 5, background: c, margin: "16px 0" }} />{c2}</div></div></Pop>)}
        <Khi den={w(b, 4, "tỉ")}><Chu at={w(b, 3, "tỉ")} x={1430} y={430} w={700} size={170} c={C.ok}>A ÷ B</Chu></Khi>
        <Note top={862}>số minh hoạ · mỗi thùng 1.000 lượt xem</Note>
      </Phase>
      <Phase from={t5} to={t6 - 2}>
        <Buoc at={t5} n={3}>Gắn nó với <Acc c={C.ok}>tiền</Acc> hoặc <Acc>quyết định</Acc></Buoc>
        <Dat y={DAT0} />
        <Pop at={t5 + 2} kieu="moc" style={{ left: 190, top: DAT0 - 330 }}><Icon name="money" size={330} /></Pop>
        <Pop at={t5 + 6} kieu="moc" style={{ left: 1400, top: DAT0 - 420 }}><Bien chu={<>nhân rộng</>} w={400} cao={420} c={C.acc} trai /></Pop>
        {(() => { const x = 960 + Math.sin(f / 14) * 16 * (1 - ti(f, qd, 14)), y = 390 + Math.sin(f / 11) * 10, da = (at: number, x1: number, y1: number) => { const k = muot(f, at - 2, at + 14, 0, 1); return <path d={`M${x} ${y + 120} Q${(x + x1) / 2} ${Math.max(y, y1) + 60} ${x1} ${y1}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} opacity={k > 0 ? 1 : 0} stroke="#B45309" strokeWidth={13} fill="none" strokeLinecap="round" />; }; return <><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{da(buoc5, 380, 610)}{da(qd, 1580, 520)}</svg><div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t5 + 2), transform: `translate(${x - 280}px, ${y - 130}px)` }}><div style={{ width: 560, height: 260, borderRadius: 130, background: EMERALD, boxShadow: "inset 0 -40px 0 rgba(28,16,8,.13), inset 0 14px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", textAlign: "center", ...TO(76, "#fff") }}>Tỉ lệ<br />chốt đơn</div></div></>; })()}
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Dat y={DAT0} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", ...TO(80) }}><Swap at={t6} base={<>Lượt xem vẫn đo <Acc c={C.ok}>độ phủ</Acc></>} steps={[[t7, <>Đừng <Acc c={C.bad}>lái công ty</Acc> bằng nó</>]]} /></div>
        {/* tháp phát sóng: độ phủ là thật */}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t6) }}>{[0, 1, 2, 3].map((i) => { const u = song(i); return <circle key={i} cx={520} cy={380} r={40 + u * 170} fill="none" stroke={SKY} strokeWidth={16} opacity={Math.min(1, u * 6) * (1 - u) * 0.7 * ti(f, w(b, 6, "vẫn"))} />; })}<path d="M400 836 L506 380 H534 L640 836 M424 740 L600 660 M616 740 L446 650 M452 620 L574 560 M588 620 L472 552" stroke="#57504A" strokeWidth={18} fill="none" strokeLinecap="round" /><circle cx={520} cy={372} r={34} fill={C.bad} /></svg>
        {[[110, 0], [236, 1], [690, 2], [820, 3], [950, 4]].map(([x, i]) => { const c = giay[i]; return <Pop key={x} at={t6 + 6 + i * 3} kieu="moc" style={{ left: x, top: DAT0 - 150 }}><svg width={120} height={150}><path d="M4 66 L60 10 L116 66Z" fill={c} /><rect x={16} y={62} width={88} height={88} fill="#fff" /><rect x={16} y={62} width={88} height={88} fill={c} opacity={0.2} /><rect x={42} y={88} width={36} height={34} fill="#FDE047" opacity={0.25 + 0.75 * ti(f, w(b, 6, "độ") + i * 3)} /></svg></Pop>; })}
        <Khi tu={w(b, 6, "đó") - 4}><Chu at={w(b, 6, "đó")} x={1440} y={300} w={700} size={72} c={C.ok}>thông tin thật</Chu></Khi>
        <Khi tu={t7 - 2}><Pop at={t7} kieu="roi" style={{ left: 1230, top: DAT0 - 420 }}><svg width={420} height={420} viewBox="0 0 400 400"><g transform={`rotate(${Math.sin(f / 7) * 20} 200 200)`}><circle cx={200} cy={200} r={172} fill="none" stroke="#26211F" strokeWidth={42} /><path d="M46 184 H354 L342 250 L58 250Z M176 240 H224 L218 362 H182Z" fill="#3F3A37" /><circle cx={200} cy={206} r={92} fill={SKY} /></g><text x={200} y={196} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={42} fill="#fff">lượt</text><text x={200} y={238} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={42} fill="#fff">xem</text></svg></Pop><Dau at={w(b, 7, "đừng")} x={1190} y={560} size={96} goc={-9}>đừng lái</Dau></Khi>
      </Phase>
      {/* họp trực tuyến: bị hỏi tới tỉ lệ chốt là đứng hình, rớt mạng */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Moc at={t8} style={{ left: 100, top: 116, width: 1000, height: 720 }}>
          <svg width={1000} height={720} style={{ position: "absolute", left: 0, top: 0 }}><path d="M430 600 H570 L596 700 H404Z" fill="#64748B" /><path d="M430 600 H570 L575 624 H425Z" fill="#1C1008" opacity={0.25} /><rect x={300} y={690} width={400} height={30} rx={14} fill="#94A3B8" /><rect width={1000} height={606} rx={34} fill="#26211F" /><path d="M34 12 H760" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.16} /></svg>
          <div style={{ position: "absolute", left: 22, top: 22, width: 956, height: 562, borderRadius: 18, overflow: "hidden", background: "#3F3A37" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 590, height: 562, boxSizing: "border-box", background: "#fff", padding: "20px 28px", filter: `grayscale(${mat})` }}><div style={TO(56)}>Báo cáo tháng</div>{([["Lượt xem", SKY, [60, 92, 128, 170]], ["Theo dõi", ROSE, [70, 88, 112, 140]]] as const).map(([t, c, hs], i) => <div key={t} style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 190, marginTop: 18, borderBottom: "5px solid #D6D3D1" }}><span style={{ ...TO(46), width: 206, alignSelf: "center", whiteSpace: "nowrap" }}>{t}</span>{hs.map((h, j) => <span key={j} style={{ width: 66, height: h * swing(f, t8 + 8 + i * 8 + j * 4, 12, 120), background: c, borderRadius: "8px 8px 0 0" }} />)}</div>)}</div>
            <div style={{ position: "absolute", left: 602, top: 0, width: 354, height: 562 }}><div style={{ position: "absolute", inset: 0, background: "#BFE3F5", filter: `grayscale(${mat})` }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: "#93C5DD" }} /><div style={{ position: "absolute", left: -13, bottom: 0 }}><Freeze frame={dung} active={f >= dung}><Mat size={380} shirt={SKY} look="glasses" mood="happy" moc={[[w(b, 8, "thế") + 8, "worried"]]} /></Freeze></div></div>
              <div style={{ position: "absolute", inset: 0, background: "#1E1B2E", opacity: 0.28 * quay + 0.36 * mat }} />
              <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center" }}><svg width={150} height={128} viewBox="0 0 210 180" style={{ opacity: mat }}><path d="M22 66 Q105 -8 188 66 M52 100 Q105 52 158 100 M82 132 Q105 112 128 132" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" /><circle cx={105} cy={160} r={13} fill="#fff" /><path d="M36 162 L174 14" stroke={C.bad} strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ti(f, rot + 4)} /></svg><div style={{ ...TO(50, "#fff"), marginTop: 2, opacity: mat }}>Mất kết nối</div><svg width={90} height={90} viewBox="0 0 90 90" style={{ position: "absolute", left: 132, top: 420, opacity: quay }}>{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={45 + Math.cos((i * Math.PI) / 4) * 32} cy={45 + Math.sin((i * Math.PI) / 4) * 32} r={7.5} fill="#fff" opacity={0.2 + 0.8 * ((((i - f / 4) % 8) + 8) % 8) / 8} />)}</svg></div></div>
          </div>
        </Moc>
        <Ng at={t8 + 8} x={1350} y={DAT0 - 460} size={460} shirt={EMERALD} look="long" mood="neutral" moc={[[rot + 14, "blank"]]} />
        <Bong at={w(b, 8, "thế")} x={1130} y={150} size={78} duoi="phai">Thế còn<br /><Acc>tỉ lệ chốt?</Acc></Bong>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: định nghĩa chỉ số lái được một lần ---------- */
const Field: React.FC<{ k: string; v: React.ReactNode; at: number }> = ({ k, v, at }) => (
  <Pop at={at} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${C.line}`, font: `500 28px ${FONT}` }}>
    <span style={{ color: C.ink3 }}>{k}</span><b>{v}</b>
  </Pop>
);
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "một")} style={{ position: "relative" }}><Tag size={34}>Định nghĩa con số lái được: một lần</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 170, width: 900 }}>
          <AppWindow title="Metrics · New Metric" style={{ position: "relative" }}>
            <div style={{ padding: "16px 34px 30px" }}>
              <Field at={s(b, 1, 0.4)} k="Tên chỉ số" v="Tỉ lệ chốt đơn" />
              <Field at={w(b, 1, "mẫu")} k="Formula Type" v="Two-Metric Formula" />
              <Field at={w(b, 1, "mẫu") + 8} k="Template" v={<span style={{ color: C.acc }}>Ratio · A ÷ B</span>} />
              <Field at={w(b, 1, "đơn")} k="Vế A" v="Số đơn" />
              <Field at={w(b, 1, "lượt")} k="Vế B" v="Lượt xem" />
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1160, top: 250, width: 600 }}>
          <Card style={{ padding: 26, background: "#1C1917", color: "#E7E5E4" }}>
            <div style={{ font: `500 22px ${FONT}`, color: "#A8A29E" }}>Preview SQL</div>
            <div style={{ font: `600 28px/1.6 ${FONT}`, marginTop: 10 }}>[Số đơn] / <span style={{ color: "#86EFAC", fontFamily: MONO }}>NULLIF</span>([Lượt xem], 0)</div>
          </Card>
        </Pop>
        <Pop at={w(b, 2, "chia")} style={{ left: 1160, top: 450 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>✓ tự chặn lỗi chia cho 0</Tag></Pop>
        <Pop at={w(b, 2, "xem")} style={{ left: 1160, top: 530 }}><Tag color={C.ink} bg={C.bg2} size={28}>xem trước câu truy vấn sinh ra</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 360, top: 190, width: 1200 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Tỉ lệ chốt đơn tuần này so với 4 tuần trước thế nào?</UserBubble></div>
              <Pop at={s(b, 3, 3)} style={{ position: "relative", display: "flex", gap: 22, marginTop: 24 }}>
                <Card style={{ padding: 24, flex: 1 }}><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Tuần này</div><div style={{ font: `800 60px ${DISPLAY}`, color: C.bad }}>1,8%</div></Card>
                <Card style={{ padding: 24, flex: 1 }}><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Trung bình 4 tuần trước</div><div style={{ font: `800 60px ${DISPLAY}` }}>2,3%</div></Card>
              </Pop>
              <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 20, display: "flex", gap: 16 }}>
                <Tag size={24}>Metric: Tỉ lệ chốt đơn · đúng công thức đã chốt</Tag><Tag color={C.ink3} bg={C.bg2} size={24}>số minh hoạ</Tag>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 4, "lái")} style={{ left: 0, right: 0, top: 760, textAlign: "center", font: `700 40px ${FONT}` }}>Con số để <Acc c={C.ok}>lái</Acc>, không phải để <Acc c={AMBER}>khoe</Acc>.</Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Tiếng vỗ tay và tấm gương + outro ---------- */
const VoTay: React.FC<{ size: number; nhip: number }> = ({ size, nhip }) => { const f = useCurrentFrame(), a = Math.abs(Math.sin(f / 4 + nhip)); return <div style={{ position: "relative", width: size * 1.6, height: size }}><div style={{ position: "absolute", left: size * 0.62, top: 0, transform: `translateX(${a * size * 0.12}px) rotate(${-8 - a * 10}deg)` }}><Icon name="hand" size={size} /></div><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${-a * size * 0.12}px) rotate(${8 + a * 10}deg) scaleX(-1)` }}><Icon name="hand" size={size} /></div></div>; };
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), lau = w(b, 4, "sửa"), sach = muot(f, lau, lau + 24, 0, 1), vet = <svg width={400} height={400} viewBox="0 0 400 400" style={{ position: "absolute", left: 0, top: 0 }}><path d="M236 168 Q262 154 276 176 Q282 200 256 204 Q232 200 236 168Z M250 214 q12 -4 14 10 q-10 10 -14 -10Z" fill="#44403C" opacity={0.85 * (1 - sach)} /></svg>;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Khi den={t1}><Title at={0} top={360} size={110}>Nhớ thế này</Title></Khi>
        <Khi tu={t1 - 2}><Pop at={t1} style={{ left: 200, top: 330 }}><VoTay size={420} nhip={0} /></Pop><Chu at={w(b, 1, "đẹp")} x={530} y={130} w={820} size={76}><Acc c={C.bad}>Đẹp mã</Acc> =<br />tiếng vỗ tay</Chu></Khi>
        <Khi tu={t2 - 2}><Moc at={t2} style={{ left: 1160, top: 320 }}><svg width={460} height={516} viewBox="0 0 460 516"><path d="M180 470 H280 L330 516 H130Z" fill="#92400E" /><ellipse cx={230} cy={240} rx={214} ry={238} fill="#B45309" /><ellipse cx={230} cy={240} rx={180} ry={204} fill="#D6EEFB" /><path d="M120 210 L230 80 M126 270 L296 80" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.7} /></svg></Moc><Chu at={w(b, 2, "hành")} x={1390} y={130} w={860} size={76}><Acc c={C.ok}>Hành động được</Acc> =<br />tấm gương</Chu></Khi>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        {/* sân khấu: ai cũng vỗ tay, không ai nói mặt có vết bẩn */}
        <Moc at={t3} style={{ left: 100, top: 112 }}><svg width={1720} height={726} viewBox="0 0 1720 726"><rect width={1720} height={726} rx={36} fill="#7F1D1D" />{Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 96} y={0} width={44} height={560} fill="#1C1008" opacity={0.16} />)}<rect y={540} width={1720} height={186} fill="#92400E" /><rect y={540} width={1720} height={14} fill="#fff" opacity={0.2} /><path d="M760 0 L560 560 H1160 L960 0Z" fill="#FEF9C3" opacity={0.3} /></svg></Moc>
        <div style={{ position: "absolute", left: 660, top: 660 - 400, opacity: ti(f, t3 + 4) }}><Mat size={400} shirt={AMBER} look="curly" mood="happy" moc={[[w(b, 3, "nhưng"), "blank"]]} />{vet}</div>
        {[150, 480, 1170, 1500].map((x, i) => <Pop key={x} at={t3 + 6 + i * 3} kieu="moc" style={{ left: x - 10, top: 660 }}><VoTay size={170} nhip={i * 1.1} /></Pop>)}
        <Khi den={w(b, 3, "nhưng") + 2}><Chu at={w(b, 3, "ngầu")} x={1440} y={210} w={560} size={96} c="#FDE68A">Ngầu quá!</Chu></Khi><Khi tu={w(b, 3, "nhưng")}><Chu at={w(b, 3, "không")} x={1440} y={210} w={660} size={76} c="#fff">…mà chẳng ai<br />bảo sửa gì</Chu></Khi>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <div style={{ position: "absolute", left: 130, top: DAT0 - 560, opacity: ti(f, t4) }}><div style={{ position: "relative", width: 560, height: 560 }}><div style={{ transform: "scale(1.4)", transformOrigin: "0 0", width: 400 }}><Mat size={400} shirt={AMBER} look="curly" mood="neutral" moc={[[w(b, 4, "khó"), "worried"], [lau + 26, "happy"]]} />{vet}</div></div></div>
        <Moc at={t4 + 2} style={{ left: 1050, top: 116 }}><svg width={700} height={720} viewBox="0 0 700 720"><path d="M290 660 H410 L470 720 H230Z" fill="#92400E" /><ellipse cx={350} cy={340} rx={330} ry={336} fill="#B45309" /><path d="M560 100 A330 336 0 0 1 560 580 A380 380 0 0 0 560 100Z" fill="#1C1008" opacity={0.18} /><ellipse cx={350} cy={340} rx={286} ry={292} fill="#D6EEFB" /></svg><div style={{ position: "absolute", left: 64, top: 48, width: 572, height: 584, borderRadius: "50%", overflow: "hidden" }}><div style={{ position: "absolute", left: 46, top: 110, transform: "scale(-1.2,1.2)", transformOrigin: "200px 0", width: 400 }}><Mat size={400} shirt={AMBER} look="curly" mood="neutral" moc={[[w(b, 4, "khó"), "worried"], [lau + 26, "happy"]]} />{vet}</div><svg width={572} height={584} style={{ position: "absolute", left: 0, top: 0 }}><path d="M70 220 L210 60 M70 300 L280 60" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.5} /></svg></div></Moc>
        {/* khăn lau */}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, lau - 12) * (1 - ti(f, lau + 30)), transform: `translate(${430 + Math.sin((f - lau) / 3) * 26}px, ${480 + Math.cos((f - lau) / 3) * 14}px)` }}><svg width={150} height={130}><path d="M10 30 Q40 4 80 16 Q130 10 140 50 Q148 100 100 118 Q40 128 18 92 Q0 60 10 30Z" fill="#7DD3FC" /><path d="M36 40 Q70 60 60 100 M84 30 Q110 60 100 100" stroke="#0284C7" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" /></svg></div>
        <Khi den={lau - 2}><Chu at={w(b, 4, "khó")} x={860} y={170} w={420} size={72} c={C.bad}>khó nhìn…</Chu></Khi><Khi tu={lau - 2}><Chu at={lau} x={860} y={170} w={420} size={72} c={C.ok}>sửa được<br />mình</Chu></Khi>
      </Phase>
      <Phase from={t5}><OutroCard at={t5} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đẹp mã · hành động được" },
  "02": { S: B02, tag: "Ba câu hỏi" },
  "03": { S: B03, tag: "Số tổng vs tỉ lệ" },
  "04": { S: B04, tag: "Cách chữa" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES, { "vanity metric": "vanity metric" });
export const TOTAL_VANITY = LV.total;
export const LongVanity = LV.Video;
