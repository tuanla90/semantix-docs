import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Big, Note, Arrow, muot, swing,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person, nhac } from "./illus";
import { XeTai } from "./hinh";
import { Roi, Bong, Dau, Dat, Di } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, Ro, Go, Tui, ToTien, XucXac } from "./canh";
import TJ from "../../videos/ai-biet-hoi-lai/timings.json";
import BJ from "../../videos/ai-biet-hoi-lai/beats.json";
import { ti, pha, Khi } from "./mem";

/* BẢN DÀI "AI tốt là AI biết hỏi lại" (slug ai-biet-hoi-lai). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ: 1,84 tỷ -22% = 1,44 tỷ; -18% = 1,18 tỷ.
   Beat 04b: xem ghi chú nguồn docs trong content.py.
   Ẩn dụ: AI là bồi bàn bưng món đậy nắp (bưng đại hay hỏi lại khách); bác sĩ và phim chụp đầu; ổ bánh mì bị cắt dần; gương ba cánh; sương mù. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "ai-biet-hoi-lai");
([["một phẩy tám tư", "1,84"], ["một phẩy mười tám", "1,18"], ["một phẩy bốn tư", "1,44"], ["hai mươi hai phần trăm", "22%"], ["sáu trăm triệu", "600 triệu"], ["năm trăm nghìn", "500.000đ"], ["một triệu rưỡi", "1.500.000đ"], ["ngày ba mươi", "ngày 30"], ["ngày mùng ba", "ngày 3"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DO = C.bad, LUC = "#047857", TOI = "#1C1008", BAN = { shirt: EMERALD, look: "glasses" as const }, SEP = { shirt: "#44403C", look: "short" as const, tie: true };
const kep = (v: number) => Math.min(1, Math.max(0, v));
const FULL: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/* ---------- đồ dùng riêng của bài ---------- */
/** bàn ăn trải khăn, mặt bàn ở y = 650 */
const MB = 650;
const BanAn: React.FC<{ z?: number }> = ({ z = 3 }) => <svg width={1920} height={850} style={{ ...FULL, zIndex: z }}><path d={`M130 ${MB + 20} H1790 V836 H130Z`} fill="#5B21B6" /><path d={`M130 ${MB + 20} H1790 V${MB + 74} ${Array.from({ length: 10 }, () => "q-83 62 -166 0").join(" ")}Z`} fill="#fff" /><path d={`M130 ${MB + 20} H1790 V${MB + 36} H130Z`} fill={TOI} opacity={0.12} /><path d={`M1560 ${MB + 90} H1790 V836 H1560Z`} fill={TOI} opacity={0.14} /><rect x={100} y={MB} width={1720} height={34} rx={17} fill="#F5F5F4" /><rect x={100} y={MB + 20} width={1720} height={14} rx={7} fill={TOI} opacity={0.14} /></svg>;
/** đĩa đậy nắp bạc; mo 0..1 nhấc nắp lên rồi tan */
const Mon: React.FC<{ w?: number; mo: number; so?: React.ReactNode; c?: string }> = ({ w: W = 460, mo, so, c = C.acc }) => <div style={{ position: "relative", width: W, height: W * 0.62 }}>
  <div style={{ position: "absolute", left: W * 0.12, bottom: W * 0.085, width: W * 0.76, height: W * 0.3, borderRadius: W * 0.05, background: c, boxShadow: `inset 0 ${W * 0.02}px 0 rgba(255,255,255,.3), inset ${-W * 0.04}px 0 0 rgba(28,16,8,.14)`, textAlign: "center", whiteSpace: "nowrap", ...TO(W * 0.195, "#fff"), lineHeight: `${W * 0.29}px`, opacity: kep(mo * 6) }}>{so}</div>
  <svg width={W} height={W * 0.62} viewBox="0 0 460 285" style={FULL}><g transform={`translate(0 ${-105 * mo})`} opacity={1 - kep(mo * 1.25 - 0.15)}><circle cx={230} cy={28} r={20} fill="#94A3B8" /><circle cx={224} cy={22} r={6} fill="#fff" opacity={0.8} /><path d="M28 248 C28 116 118 44 230 44 C342 44 432 116 432 248Z" fill="#CBD5E1" /><path d="M300 54 C376 84 432 152 432 248 H352 C360 160 344 96 300 54Z" fill={TOI} opacity={0.15} /><path d="M66 206 C78 132 122 92 176 76" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.75} /><rect x={20} y={234} width={420} height={18} rx={9} fill="#94A3B8" /></g><path d="M0 250 H460 Q440 284 380 284 H80 Q20 284 0 250Z" fill="#E7E5E4" /><path d="M0 250 H460 L454 260 H6Z" fill="#fff" /><path d="M40 274 H420 Q404 284 380 284 H80 Q56 284 40 274Z" fill={TOI} opacity={0.1} /></svg>
</div>;
/** nơ bồi bàn cho máy AI, đặt làm con của Ro */
const No: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size} viewBox="0 0 200 200" style={FULL}><path d="M100 160 L70 146 V178Z M100 160 L130 146 V178Z" fill={DO} /><path d="M100 160 L130 146 V178Z" fill={TOI} opacity={0.18} /><circle cx={100} cy={161} r={8.5} fill="#991B1B" /></svg>;
/** áo blouse và ống nghe phủ lên Person cùng cỡ */
const AoBS: React.FC<{ at: number; x: number; size: number }> = ({ at, x, size }) => <Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - size, width: size, height: size }}><svg width={size} height={size} viewBox="0 0 100 100" style={FULL}><path d="M38 68 L50 92 L62 68 L66 71 L55 100 H45 L34 71Z" fill="#CBD5E1" /><path d="M38 68 L50 92 L45 100 L31 73Z M62 68 L50 92 L55 100 L69 73Z" fill="#fff" /><path d="M31 73 L45 100 M69 73 L55 100" stroke="#94A3B8" strokeWidth={1} /><path d="M35 69 C31 86 38 92 42 92 M65 69 C69 84 62 88 61 90" stroke="#334155" strokeWidth={2.2} strokeLinecap="round" fill="none" /><circle cx={43.6} cy={93} r={3.8} fill="#94A3B8" /><circle cx={43.6} cy={93} r={2} fill="#E2E8F0" /><rect x={69} y={84} width={13} height={9} rx={1.4} fill="#E2E8F0" /><path d="M72 80 V87 M76 79 V87" stroke={DO} strokeWidth={1.8} strokeLinecap="round" /></svg></Pop>;
/** hộp đèn soi phim */
const HopDen: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w: W, h: H, children }) => <div style={{ position: "relative", width: W, height: H, borderRadius: 34, background: "#E2E8F0", boxShadow: "inset -16px 0 0 rgba(28,16,8,.12), inset 0 10px 0 rgba(255,255,255,.7)" }}><div style={{ position: "absolute", inset: 28, borderRadius: 18, background: "linear-gradient(180deg,#12355B,#0B2340)", overflow: "hidden" }}>{children}</div><div style={{ position: "absolute", left: W / 2 - 90, top: 6, width: 180, height: 32, borderRadius: 9, background: "#64748B" }} /></div>;
/** con xúc xắc lăn: từ (x0) tới (x1) trên mặt y, d khung */
const Lan: React.FC<{ a: number; d?: number; x0: number; x1: number; y: number; size: number; n: number; c: string; cao?: number; z?: number }> = ({ a, d = 30, x0, x1, y, size, n, c, cao = 200, z = 5 }) => { const f = useCurrentFrame(); if (f < a - 1) return null; const k = kep((f - a) / d), e = 1 - (1 - k) ** 2, nhay = Math.abs(Math.cos(k * Math.PI * 2.5)) * (1 - k) ** 1.4 * cao, mat = k < 0.4 ? 5 : k < 0.68 ? 2 : n; return <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: ti(f, a - 1, 5), transform: `translate(${x0 + (x1 - x0) * e}px, ${y - size - nhay}px) rotate(${(e - 1) * 540}deg)`, transformOrigin: `${size / 2}px ${size / 2}px` }}><XucXac size={size} n={mat} c={c} /></div>; };

/* ---------- 00. Bồi bàn AI bưng đại một món; tấm biển số đeo ba câu hỏi; bịt mắt gieo xúc xắc ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), so = w(b, 1, "1,84");
  const treo = (a: number) => (1 - swing(f, a, 7, 90)) * -70, dai = w(b, 10, "rồi");
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Bạn hỏi AI <Acc>một câu</Acc></>} steps={[[t2, <>Gọn gàng, <Acc c={LUC}>tự tin</Acc></>], [t1, <>Hai giây sau, <Acc>có ngay!</Acc></>]]} />
        <Ng at={0} x={130} y={236} size={460} {...BAN} moc={[[so + 4, "happy"]]} />
        <Ro at={2} x={1290} y={238} size={460}><No size={460} /></Ro>
        <BanAn />
        <Khi den={t1 + 12}><Bong at={3} x={470} y={222} size={62} w={600}>Doanh thu tháng này bao nhiêu?</Bong></Khi>
        <div style={{ position: "absolute", left: 0, top: MB - 330, zIndex: 4, opacity: ti(f, t1 - 4, 6), transformOrigin: "100% 100%", transform: `translateX(${740 - 40 * muot(f, t1 - 4, t1 + 16, 0, 1)}px) scale(${muot(f, t1 - 4, t1 + 16, 0.6, 1)})` }}><Mon w={560} mo={swing(f, so - 6, 12, 90)} so="1,84 tỷ" /></div>
        {f > so + 4 && [[1330, 330], [1290, 470], [820, 400]].map(([x, y], i) => { const k = swing(f, so + 8 + i * 5, 8, 160); return <svg key={i} width={80} height={80} viewBox="-40 -40 80 80" style={{ position: "absolute", left: x - 40, top: y - 40, zIndex: 5, transform: `scale(${k})` }}><path d="M0 -36 Q5 -5 36 0 Q5 5 0 36 Q-5 5 -36 0 Q-5 -5 0 -36Z" fill="#FBBF24" /></svg>; })}
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      {/* mang con số đi báo cáo */}
      <Phase from={t3} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Bạn mang đi <Acc>báo cáo</Acc></>} />
        <Pop at={t3} kieu="moc" style={{ left: 590, top: 236, width: 780, height: 600 }}><svg width={780} height={600} style={FULL}><path d="M190 420 L130 598 M590 420 L650 598" stroke="#8A5527" strokeWidth={28} strokeLinecap="round" /><rect width={780} height={450} rx={30} fill="#C98B4E" /><path d="M752 0 a28 28 0 0 1 28 30 V420 a30 30 0 0 1 -30 30 H736 V0Z" fill={TOI} opacity={0.14} /><rect x={28} y={28} width={724} height={394} rx={16} fill="#fff" />{[0.5, 0.62, 0.56, 0.74, 0.9].map((h, i) => <rect key={i} x={86 + i * 126} y={392 - h * 150} width={92} height={h * 150} rx={10} fill={i === 4 ? C.acc : "#DDD0F5"} />)}<path d="M60 394 H720" stroke="#A8A29E" strokeWidth={6} strokeLinecap="round" /></svg><div style={{ position: "absolute", left: 0, width: 780, top: 50, textAlign: "center", ...TO(170, C.acc) }}>1,84 tỷ</div></Pop>
        <Ng at={t3} x={110} size={460} {...BAN} mood="happy" raise={nhac(f, t3 + 4)} /><Ng at={t3 + 3} x={1390} size={430} {...SEP} mood="neutral" moc={[[t3 + 22, "happy"]]} />
      </Phase>
      {/* con số đeo ba câu hỏi */}
      <Phase from={t4} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<><Acc c={DO}>Khoan!</Acc></>} steps={[[t7, <>Tính theo <Acc>ngày nào?</Acc></>], [t6, <>Trước hay sau <Acc c="#B45309">phí sàn?</Acc></>], [t5, <>Đã trừ <Acc c={DO}>hoàn, huỷ</Acc> chưa?</>]]} />
        <Ro at={t4} x={90} size={470} moc={[[t5, "blank"], [t7 + 20, "sad"]]}><No size={470} /></Ro>
        <Ng at={t4 + 2} x={1450} size={380} {...BAN} mood="happy" moc={[[t4 + 4, "worried"]]} />
        <svg width={1920} height={850} style={FULL}><path d="M620 836 V236 H1420 V836" stroke="#8A5527" strokeWidth={26} strokeLinejoin="round" fill="none" opacity={ti(f, t4 - 1)} /></svg>
        <Pop at={t4} kieu="treo" style={{ left: 700, top: 248, width: 640, height: 172, zIndex: 4 }}><svg width={640} height={30} style={FULL}><path d="M90 0 V26 M550 0 V26" stroke="#A8A29E" strokeWidth={9} /></svg><div style={{ position: "absolute", left: 0, top: 22, width: 640, height: 150, borderRadius: 28, background: C.acc, boxShadow: "inset 0 12px 0 rgba(255,255,255,.26), inset 0 -14px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(116, "#fff"), lineHeight: "144px" }}>1,84 tỷ</div></Pop>
        {([["trừ hoàn, huỷ?", t5, DO, "box"], ["trước hay sau phí?", t6, "#B45309", "receipt"], ["ngày đặt hay giao?", t7, "#0369A1", "clock"]] as [string, number, string, "box"][]).map(([t, a, c, ic], i) => <div key={t} style={{ position: "absolute", left: 670, top: 416 + i * 138, width: 700, height: 134, zIndex: 3 - i, opacity: ti(f, a - 2, 5), transform: `perspective(1400px) rotateX(${treo(a - 2)}deg)`, transformOrigin: "50% 0" }}><svg width={700} height={30} style={FULL}><path d="M120 0 V26 M580 0 V26" stroke="#A8A29E" strokeWidth={9} /></svg><div style={{ position: "absolute", left: 0, top: 20, width: 700, height: 112, borderRadius: 24, background: c, boxShadow: "inset 0 9px 0 rgba(255,255,255,.24), inset 0 -10px 0 rgba(28,16,8,.15)", display: "flex", alignItems: "center", gap: 18, paddingLeft: 24, boxSizing: "border-box", whiteSpace: "nowrap", ...TO(62, "#fff") }}><Icon name={ic} size={86} color={ic === "box" ? undefined : c} />{t}</div></div>)}
      </Phase>
      {/* bịt mắt gieo xúc xắc */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Nó đâu <Acc c={DO}>có biết</Acc></>} steps={[[dai, <>…rồi nói <Acc c={DO}>như chắc lắm</Acc></>], [t10, <>Nó <Acc c={DO}>đoán</Acc></>], [t9, <>Nó cũng <Acc c={DO}>không hỏi</Acc></>]]} />
        <Ro at={t8} x={110} size={590} mood="sad" moc={[[t10, "ok"]]}><No size={590} /><svg width={590} height={590} viewBox="0 0 200 200" style={{ ...FULL, opacity: ti(f, t8 + 8), transform: `translateY(${-30 * (1 - ti(f, t8 + 8, 12))}px)` }}><path d="M22 74 Q100 64 178 74 V104 Q100 96 22 104Z" fill="#292524" /><path d="M178 78 L198 66 L194 88 L200 104 L178 98Z" fill="#292524" /><path d="M24 80 Q100 70 176 80" stroke="#fff" strokeWidth={3} opacity={0.25} fill="none" /></svg></Ro>
        <Khi tu={t9 - 2} den={t10 + 2}><div style={{ position: "absolute", left: 780, top: 250 }}><Bong at={t9 - 2} x={0} y={0} size={190} c="#A8A29E"><span style={{ color: "#A8A29E", padding: "0 40px" }}>?</span></Bong><svg width={320} height={290} style={{ ...FULL, zIndex: 6 }}><path d="M-10 280 L300 0" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ti(f, t9 + 8, 8)} stroke={DO} strokeWidth={24} strokeLinecap="round" opacity={ti(f, t9 + 8, 3)} /></svg></div></Khi>
        <Pop at={t8 + 3} kieu="moc" style={{ left: 1390, top: DAT0 - 400 }}><Person size={400} {...BAN} mood="worried" /></Pop>
        <Lan a={t10 - 4} x0={620} x1={760} y={DAT0} size={190} n={3} c={DO} /><Lan a={t10} x0={640} x1={970} y={DAT0} size={190} n={6} c={C.acc} /><Lan a={t10 + 4} x0={660} x1={1180} y={DAT0} size={190} n={5} c="#0369A1" cao={150} />
        <Bong at={dai} x={600} y={236} size={100} c={C.acc}>1,84 tỷ!</Bong>
      </Phase>
    </>
  );
};

/* ---------- 01. Bác sĩ hỏi trước, có phim chụp đầu; người mới ném thuốc; soi máy AI thấy viên xúc xắc ---------- */
const LoThuoc: React.FC<{ c: string; size?: number }> = ({ c, size = 120 }) => <svg width={size} height={size * 1.36} viewBox="0 0 100 136" style={{ display: "block", overflow: "visible" }}><rect x={20} y={2} width={60} height={28} rx={7} fill="#F8FAFC" /><path d="M58 2 H73 a7 7 0 0 1 7 7 V30 H58Z" fill={TOI} opacity={0.12} /><rect x={8} y={26} width={84} height={108} rx={15} fill={c} /><path d="M66 26 H77 a15 15 0 0 1 15 15 V119 a15 15 0 0 1 -15 15 H66Z" fill={TOI} opacity={0.16} /><rect x={8} y={58} width={84} height={46} fill="#fff" /><path d="M50 66 V96 M35 81 H65" stroke={c} strokeWidth={10} strokeLinecap="round" /><path d="M19 38 V50" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} /></svg>;
const Vien: React.FC<{ c: string; goc?: number }> = ({ c, goc = 0 }) => <svg width={96} height={42} viewBox="0 0 96 42" style={{ display: "block", overflow: "visible", transform: `rotate(${goc}deg)` }}><rect width={96} height={42} rx={21} fill="#fff" /><path d="M0 21 a21 21 0 0 1 21 -21 H48 V42 H21 a21 21 0 0 1 -21 -21Z" fill={c} /><path d="M4 28 Q48 40 92 28 a21 21 0 0 1 -17 14 H21 a21 21 0 0 1 -17 -14Z" fill={TOI} opacity={0.14} /><path d="M18 10 H78" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} /></svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), ke = w(b, 5, "kê"), nh = w(b, 5, "không");
  const ben = Math.sin((f - t2) / 6), o2 = ti(f, t2) * (1 - ti(f, t3 - 4)), o3 = ti(f, t3 - 2) * (1 - ti(f, t4 - 4)), o4 = ti(f, t4 - 2), soi = muot(f, t9 - 6, t9 + 18, 0, 1);
  const TH: [number, number, number, string][] = [[640, 0, 0, ROSE], [768, 0, 1, SKY], [896, 0, 2, AMBER], [1024, 0, 3, EMERALD], [704, 1, 4, C.acc], [832, 1, 5, ROSE], [960, 1, 6, SKY], [768, 2, 7, AMBER], [896, 2, 8, EMERALD]];
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Bạn tới <Acc>bác sĩ</Acc></>} steps={[[t4, <>Có <Acc c={DO}>sốt</Acc> không?</>], [t3, <>Từ <Acc>bao giờ?</Acc></>], [t2, <>Đau <Acc>bên nào?</Acc></>], [t1, <>Bác sĩ giỏi <Acc c={LUC}>không kê đơn ngay</Acc></>]]} />
        <Ng at={0} x={100} size={500} {...BAN} mood="worried" />
        <Khi den={t2 - 2}><Bong at={w(b, 0, "tôi") - 3} x={420} y={226} size={66}>Tôi đau đầu!</Bong></Khi>
        <Pop at={2} kieu="moc" style={{ left: 710, top: 330, width: 460, height: 506, opacity: 1 }}><svg width={460} height={506} style={FULL}><path d="M110 420 V500 M350 420 V500" stroke="#64748B" strokeWidth={24} strokeLinecap="round" /></svg><HopDen w={460} h={440}><svg width={404} height={384} viewBox="0 0 404 384" style={FULL}>
          <path d="M202 34 C286 34 314 96 306 170 C300 226 272 250 262 262 L268 312 Q350 322 380 384 H24 Q54 322 136 312 L142 262 C132 250 104 226 98 170 C90 96 118 34 202 34Z" fill="#7FB4E6" opacity={0.75} /><path d="M202 62 C262 62 284 104 278 150 C230 176 174 176 126 150 C120 104 142 62 202 62Z" fill="#D6EAFB" opacity={0.9} /><path d="M202 62 V168 M150 90 Q176 100 164 128 M254 90 Q228 100 240 128" stroke="#5B93C7" strokeWidth={7} strokeLinecap="round" fill="none" /><ellipse cx={166} cy={202} rx={22} ry={18} fill="#0B2340" opacity={0.75} /><ellipse cx={238} cy={202} rx={22} ry={18} fill="#0B2340" opacity={0.75} />
          <circle cx={150} cy={116} r={56} fill="#F43F5E" opacity={o2 * (0.45 + 0.4 * ben)} /><circle cx={254} cy={116} r={56} fill="#F43F5E" opacity={o2 * (0.45 - 0.4 * ben)} />
          <g opacity={o3}><circle cx={202} cy={118} r={82} fill="#fff" /><circle cx={202} cy={118} r={82} fill="none" stroke={AMBER} strokeWidth={15} />{[0, 90, 180, 270].map((a) => <path key={a} d="M202 50 V64" stroke="#57504A" strokeWidth={8} strokeLinecap="round" transform={`rotate(${a} 202 118)`} />)}<path d="M202 118 V70" stroke="#292524" strokeWidth={10} strokeLinecap="round" transform={`rotate(${-(f - t3) * 12} 202 118)`} /><path d="M202 118 V86" stroke={DO} strokeWidth={11} strokeLinecap="round" transform={`rotate(${-(f - t3) * 1 + 60} 202 118)`} /></g>
          <path d="M202 34 C286 34 314 96 306 170 C230 190 174 190 98 170 C90 96 118 34 202 34Z" fill="#EF4444" opacity={o4 * (0.62 + 0.16 * Math.sin(f / 4))} />
        </svg></HopDen></Pop>
        <Ng at={2} x={1290} size={500} shirt="#F1F5F9" look="curly" beard mood="neutral" moc={[[t1, "happy"]]} /><AoBS at={2} x={1290} size={500} />
        {([["Đau bên nào?", t2, t3], ["Từ bao giờ?", t3, t4], ["Có sốt không?", t4, t5 + 30]] as [string, number, number][]).map(([t, a, z]) => <Khi key={t} tu={a - 1} den={z - 1}><div style={{ position: "absolute", right: 1920 - 1590, top: 218, width: 700, height: 110 }}><Bong at={a - 1} x={700 - 470} y={0} size={62} c={LUC} duoi="phai">{t}</Bong></div></Khi>)}
      </Phase>
      {/* người mới: chưa hỏi đã đổ thuốc */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Mới nghe <Acc>“đau đầu”</Acc>…</>} steps={[[t6, <>Mà là <Acc c={DO}>ẩu</Acc></>], [nh, <>Vậy <Acc>không phải nhanh</Acc></>], [ke, <>…đã <Acc c={DO}>kê thuốc</Acc></>]]} />
        <Ng at={t5} x={100} size={470} {...BAN} mood="worried" moc={[[ke + 30, "blank"]]} />
        <Khi den={ke}><Bong at={t5 + 6} x={400} y={236} size={76}>Đau đầu…</Bong></Khi>
        <Ng at={t5 + 2} x={1310} size={480} shirt="#F1F5F9" look="bob" mood="neutral" moc={[[ke - 6, "happy"], [t6, "worried"]]} raise={nhac(f, ke - 10, t6 - 6)} /><AoBS at={t5 + 2} x={1310} size={480} />
        {TH.map(([x, h, i, c]) => <Di key={i} a={ke - 4 + i * 5} b={ke + 14 + i * 5} x0={1330} y0={480} x1={x - 60} y1={DAT0 - 163 * (h + 1)} cong={Math.max(40, 150 - h * 50)} xoay={-50} an z={4}><LoThuoc c={c} /></Di>)}
        {[[580, 8, ROSE], [1120, -10, SKY], [1180, 24, AMBER]].map(([x, g, c], i) => <Di key={i} a={ke + 34 + i * 4} b={ke + 52 + i * 4} x0={1330} y0={500} x1={x as number} y1={DAT0 - 44} cong={160} xoay={160} an z={5}><Vien c={c as string} goc={g as number} /></Di>)}
        <Dau at={t6 + 1} x={1010} y={236} size={150} goc={-9}>ẨU</Dau>
      </Phase>
      {/* máy trả lời ngay mọi câu; soi phim thấy xúc xắc */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Với <Acc>AI</Acc> cũng vậy</>} steps={[[t9, <>Có khi chỉ là <Acc c={DO}>đoán mượt</Acc></>], [w(b, 8, "chưa"), <>…chưa chắc <Acc c={DO}>là giỏi</Acc></>], [t8, <>Câu nào cũng <Acc>trả lời ngay</Acc></>]]} />
        <Ro at={t7} x={650} size={620} />
        {([[100, 380, ROSE, "bob", "Tăng chưa?", "Tăng!", 0], [1450, 380, AMBER, "short", "Bao nhiêu?", "1,84 tỷ!", 1]] as [number, number, string, "bob", string, string, number][]).map(([x, z, c, l, hoi, dap, i]) => { const a = t8 + 4 + i * 18, d = a + 20; return <React.Fragment key={x}><Ng at={t7 + 2 + i * 3} x={x} size={z} shirt={c} look={l} moc={[[d, "happy"]]} /><Khi tu={a - 2} den={d - 1}><Bong at={a - 2} x={i ? 1360 : 230} y={282} size={64} duoi={i ? "phai" : "trai"}>{hoi}</Bong></Khi><Khi tu={d} den={t9 + 900}><Bong at={d} x={i ? 1230 : 420} y={226} size={76} c={C.acc} duoi={i ? "trai" : "phai"}>{dap}</Bong></Khi></React.Fragment>; })}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 6, opacity: ti(f, t9 - 6, 12), transform: `translateX(${690 + 170 * (1 - soi)}px)` }}><div style={{ position: "absolute", left: 0, top: 292, width: 540, height: 490 }}><HopDen w={540} h={470}><svg width={484} height={414} viewBox="0 0 484 414" style={FULL}><rect x={52} y={50} width={380} height={300} rx={76} fill="#7FB4E6" opacity={0.4} /><rect x={52} y={50} width={380} height={300} rx={76} fill="none" stroke="#BFE0FA" strokeWidth={10} /><path d="M150 350 H334 L346 414 H138Z" fill="#7FB4E6" opacity={0.4} /><path d="M8 150 h34 v110 h-34Z M442 150 h34 v110 h-34Z" fill="#7FB4E6" opacity={0.55} /></svg><div style={{ position: "absolute", left: 137, top: 94, transform: `rotate(${Math.sin(f / 7) * 14}deg)` }}><XucXac size={210} n={5} c={DO} /></div></HopDen></div></div>
      </Phase>
    </>
  );
};

/* ---------- 02. Biển ba ngã; ổ bánh mì cắt dần trên ba kệ; loa quảng cáo nuốt tiền ---------- */
const TY = 700;
const Banh: React.FC<{ so: number; at: number; y: number; cat?: number; het?: string; c?: string; lui?: number; tat?: number }> = ({ so, at, y, cat, het, lui = 0, tat = 1e6 }) => {
  const f = useCurrentFrame(), L0 = (cat ? (lui || so) : so) * TY, L = so * TY, k = cat ? muot(f, cat, cat + 16, 0, 1) : 0, H = 150, vao = kep((f - at + 1) / 18), e = 1 - (1 - vao) ** 3;
  const than = <svg width={L0} height={H} viewBox={`0 0 ${L0} ${H}`} style={{ display: "block" }}><path d={`M0 90 Q0 14 110 10 H${L0 - 110} Q${L0} 14 ${L0} 90 Q${L0} 146 ${L0 - 90} 146 H90 Q0 146 0 90Z`} fill="#D9903D" /><path d={`M0 90 Q4 112 70 114 H${L0 - 70} Q${L0 - 4} 112 ${L0} 90 Q${L0} 146 ${L0 - 90} 146 H90 Q0 146 0 90Z`} fill={TOI} opacity={0.16} /><path d={`M70 34 Q120 22 190 22 H${L0 - 240}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} fill="none" />{Array.from({ length: Math.floor((L0 - 120) / 150) }, (_, i) => <path key={i} d={`M${100 + i * 150} 104 Q${128 + i * 150} 58 ${182 + i * 150} 36 Q${170 + i * 150} 84 ${100 + i * 150} 104Z`} fill="#F7D9A3" />)}</svg>;
  return f < at - 1 ? null : <div style={{ position: "absolute", left: 480, top: y, height: H, transform: `translateX(${1450 * (1 - e)}px)`, opacity: ti(f, at - 1, 4) }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: cat ? L : L0, height: H, overflow: "hidden" }}>{than}</div>
    {cat && <><div style={{ position: "absolute", left: L, top: 0, width: L0 - L, height: H, overflow: "hidden", transform: `translateX(${26 * k}px) rotate(${3 * k}deg)`, transformOrigin: "0 100%", filter: `grayscale(${0.85 * k})`, opacity: (1 - 0.38 * k) * (1 - ti(f, tat)) }}><div style={{ marginLeft: -L }}>{than}</div></div><svg width={40} height={H} style={{ position: "absolute", left: L - 20, top: 0, overflow: "visible", opacity: k }}><ellipse cx={19} cy={79} rx={14} ry={66} fill="#FCEBC8" /></svg><div style={{ position: "absolute", left: L + 26, width: L0 - L, top: 38, textAlign: "center", whiteSpace: "nowrap", opacity: ti(f, cat + 8) * (1 - ti(f, tat)), ...TO(56, DO) }}><span style={{ background: "rgba(255,255,255,.93)", borderRadius: 16, padding: "4px 14px" }}>{het}</span></div>
      <svg width={83} height={182} viewBox="0 0 150 330" style={{ position: "absolute", left: L - 69, top: -150 + 118 * muot(f, cat - 10, cat, 0, 1) - 120 * muot(f, cat + 6, cat + 22, 0, 1), overflow: "visible", zIndex: 7, opacity: muot(f, cat - 14, cat - 8, 0, 1) * muot(f, cat + 8, cat + 20, 1, 0) }}><path d="M112 0 H126 V230 Q70 200 66 120 V0Z" fill="#CBD5E1" transform="translate(0 70)" /><path d="M126 70 V300 L116 292 V70Z" fill="#fff" opacity={0.7} /><rect x={74} y={-30} width={42} height={112} rx={14} fill="#5F3A17" /><circle cx={95} cy={0} r={6} fill="#D6B27A" /><circle cx={95} cy={44} r={6} fill="#D6B27A" /></svg></>}
  </div>;
};
const Loa: React.FC<{ size?: number }> = ({ size = 560 }) => <svg width={size} height={size} viewBox="0 0 280 280" style={{ display: "block", overflow: "visible" }}><path d="M150 190 L186 278 H226 L196 176Z" fill="#57504A" /><path d="M20 30 Q60 110 20 222 L200 176 Q226 168 226 126 Q226 88 200 80Z" fill={ROSE} /><path d="M30 178 Q28 204 20 222 L200 176 Q226 168 226 126 Q140 172 30 178Z" fill={TOI} opacity={0.15} /><path d="M200 80 Q226 88 226 126 Q226 168 200 176 H238 a18 18 0 0 0 18 -18 V98 a18 18 0 0 0 -18 -18Z" fill="#FDE68A" /><ellipse cx={24} cy={126} rx={26} ry={100} fill="#FECDD3" /><ellipse cx={22} cy={126} rx={17} ry={78} fill="#881337" /><path d="M66 66 L186 92" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} /></svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6);
  const Y = [226, 432, 638], so = [w(b, 1, "1,84"), w(b, 2, "1,44"), w(b, 3, "1,18")], cat = [0, w(b, 2, "đơn"), w(b, 3, "phí")], met = w(b, 6, "đủ"), rut = muot(f, w(b, 6, "tăng"), met + 20, 0, 1), goi = [t4 + 2, t4 + 8, t4 + 14];
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Một câu “doanh thu” <Acc>giấu mấy ngã rẽ?</Acc></>} />
        <Ng at={0} x={130} size={520} {...BAN} mood="neutral" moc={[[26, "worried"]]} />
        <Pop at={2} kieu="moc" style={{ left: 1190, top: 226, width: 36, height: 610 }}><div style={{ width: 36, height: 610, borderRadius: "16px 16px 0 0", background: "linear-gradient(90deg,#D9A066,#A8703A)" }} /></Pop>
        {([[0, SKY, 1], [1, AMBER, 0], [2, EMERALD, 1]] as [number, string, number][]).map(([i, c, p]) => <Pop key={i} at={10 + i * 12} kieu="treo" style={{ left: p ? 1080 : 730, top: 256 + i * 150, width: 620, height: 128, zIndex: 3 }}><svg width={620} height={128} style={{ ...FULL, transform: p ? undefined : "scaleX(-1)" }}><path d="M16 4 H540 L612 64 L540 124 H16 Q4 124 4 112 V16 Q4 4 16 4Z" fill={c} /><path d="M4 86 H585 L540 124 H16 Q4 124 4 112Z" fill={TOI} opacity={0.14} /><path d="M22 17 H528" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /></svg><div style={{ position: "absolute", left: p ? 0 : 60, width: 560, top: 0, textAlign: "center", ...TO(80, "#fff"), lineHeight: "120px" }}>doanh thu?</div></Pop>)}
      </Phase>
      {/* ba kệ bánh: cùng một ổ, cắt dần, đúng tỷ lệ */}
      <Phase from={t1} to={t6 - 2}>
        <Dau0 at={t1} size={80} top={106} base={<>Cộng hết <Acc>đơn khách đặt</Acc></>} steps={[[t5, <>Đầu với cuối lệch <Acc c={DO}>hơn 600 triệu</Acc></>], [t4, <>Cả ba đều gọi là <Acc>doanh thu</Acc></>], [t3, <>Trừ tiếp phí, còn <Acc c={LUC}>về túi</Acc></>], [t2, <>Bỏ <Acc c={DO}>hoàn, huỷ</Acc></>]]} />
        {Y.map((y, i) => <Pop key={y} at={t1 + i * 3} kieu="cuon" style={{ left: 100, top: y + 146, width: 1720, height: 34 }}><div style={{ height: 34, borderRadius: 10, background: "#A9713A", boxShadow: "inset 0 7px 0 rgba(255,255,255,.28), inset 0 -8px 0 rgba(28,16,8,.18)" }} /></Pop>)}
        <Banh so={1.84} at={t1 + 2} y={Y[0]} />
        <Banh so={1.44} lui={1.84} at={t2} y={Y[1]} cat={cat[1] + 14} het="−22%" />
        <Banh so={1.18} lui={1.44} at={t3} y={Y[2]} cat={cat[2] + 14} het="phí" tat={t5 - 2} />
        {["1,84", "1,44", "1,18"].map((t, i) => <Pop key={t} at={so[i] - 4} kieu="moc" style={{ left: 100, width: 360, top: Y[i] + 22, textAlign: "right", whiteSpace: "nowrap", ...TO(118, ["#57504A", "#0369A1", LUC][i]) }}>{t}<span style={{ fontSize: 60, letterSpacing: "-.02em" }}> tỷ</span></Pop>)}
        {goi.map((a, i) => <Khi key={i} tu={a} den={t5 + 900}><Pop at={a} kieu="xoay" style={{ left: 640, top: Y[i] + 34, zIndex: 6 }}><div style={{ height: 88, borderRadius: 44, background: C.acc, boxShadow: "0 10px 20px -8px rgba(28,16,8,.5), inset 0 7px 0 rgba(255,255,255,.26)", padding: "0 40px", whiteSpace: "nowrap", ...TO(58, "#fff"), lineHeight: "82px" }}>doanh thu</div></Pop></Khi>)}
        <Khi tu={t5}><svg width={1920} height={850} style={{ ...FULL, zIndex: 6 }}><path d={`M${480 + 1.84 * TY} ${Y[0] + 176} V${Y[2] + 178} M${480 + 1.18 * TY} ${Y[2] - 10} V${Y[2] + 178}`} stroke={DO} strokeWidth={8} strokeDasharray="18 13" /></svg><Pop at={t5 + 4} kieu="xoay" style={{ left: 480 + 1.18 * TY + 40, top: Y[2] + 30, width: 0.66 * TY - 40, zIndex: 7 }}><div style={{ height: 96, borderRadius: 24, background: DO, textAlign: "center", whiteSpace: "nowrap", boxShadow: "inset 0 8px 0 rgba(255,255,255,.25)", ...TO(62, "#fff"), lineHeight: "90px" }}>660 triệu</div></Pop></Khi>
        <Note top={862}>số minh hoạ · độ dài bánh vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* tưởng 1,84 mà túi chỉ có 1,18 */}
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Lấy nhầm <Acc c={DO}>con đầu</Acc></>} steps={[[met - 3, <>…là <Acc c={DO}>đủ mệt</Acc></>], [w(b, 6, "tăng") - 6, <>…để tăng <Acc>tiền quảng cáo</Acc></>]]} />
        <Ng at={t6} x={100} size={480} {...BAN} mood="happy" moc={[[met - 24, "worried"], [met, "sick"]]} />
        <Bong at={t6 + 8} x={400} y={222} size={64}>Mình có 1,84 tỷ!</Bong>
        <Pop at={t6 + 2} kieu="moc" style={{ left: 1240, top: DAT0 - 572 }}><Loa size={570} /></Pop>
        {Array.from({ length: 9 }, (_, i) => { const a = w(b, 6, "tăng") + i * 9, k = kep((f - a) / 24); return f < a || k >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: Math.min(1, k * 8, (1 - k) * 6), transform: `translate(${800 + 450 * k}px, ${570 - 90 * k - Math.sin(k * Math.PI) * 90}px) rotate(${-20 + k * 60}deg) scale(${1 - 0.35 * k})` }}><ToTien w={170} /></div>; })}
        <Pop at={t6 + 4} kieu="moc" style={{ left: 660, top: DAT0 - 360 }}><div style={{ transform: `scale(${1 - 0.3 * rut}, ${1 - 0.42 * rut})`, transformOrigin: "50% 100%" }}><Tui size={370} chu="1,18" /></div></Pop>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Xe giao hàng vắt qua hai tờ lịch; gương ba cánh ---------- */
const ToLich: React.FC<{ thang: string; ngay: string; c: string }> = ({ thang, ngay, c }) => <div style={{ position: "relative", width: 440, height: 470 }}><div style={{ position: "absolute", inset: 0, borderRadius: 34, background: "#fff", boxShadow: "inset 0 0 0 5px #E7E5E4, 0 16px 30px -18px rgba(28,16,8,.5)" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 124, borderRadius: "34px 34px 0 0", background: c, boxShadow: "inset 0 -13px 0 rgba(28,16,8,.15), inset 0 10px 0 rgba(255,255,255,.25)", textAlign: "center", ...TO(64, "#fff"), lineHeight: "114px" }}>{thang}</div>{[90, 326].map((x) => <div key={x} style={{ position: "absolute", left: x, top: -22, width: 24, height: 62, borderRadius: 12, background: "#A8A29E" }} />)}<div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center", ...TO(196, C.ink), lineHeight: "226px" }}>{ngay}</div></div>;
const Guong: React.FC<{ c: string; children: React.ReactNode }> = ({ c, children }) => <div style={{ position: "relative", width: 380, height: 500 }}><div style={{ position: "absolute", inset: 0, borderRadius: "190px 190px 34px 34px", background: c, boxShadow: "inset -16px 0 0 rgba(28,16,8,.16), inset 0 12px 0 rgba(255,255,255,.35)" }} /><div style={{ position: "absolute", inset: 28, borderRadius: "162px 162px 18px 18px", background: "linear-gradient(160deg,#E6F6FE,#B9E2F8)", overflow: "hidden" }}>{children}<svg width={324} height={444} style={FULL}><path d="M60 230 L200 40 L244 54 L92 270Z M112 290 L268 74 L284 84 L134 306Z" fill="#fff" opacity={0.38} /></svg></div></div>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9);
  const giao = w(b, 2, "giao"), k = muot(f, w(b, 2, "đơn") + 8, giao + 22, 0, 1), xe = 240 + 1080 * k, lac = f < t3 - 4 ? 0 : Math.sin((f - t3 + 4) / 11) * ti(f, t3 - 4, 14);
  const gop = muot(f, t8 - 2, t8 + 24, 0, 1), KH = { look: "bun" as const }, ba = w(b, 5, "bằng"), dem = Math.round(muot(f, t8 + 6, t8 + 30, 500, 1500)) * 1000;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dau0 at={0} size={84} base={<>Còn <Acc>hai chỗ</Acc> hay bị bỏ qua</>} steps={[[t3, <>Thuộc <Acc c={DO}>tháng nào?</Acc></>], [giao - 4, <>Đặt ngày 30, <Acc>giao ngày 3</Acc></>], [t2, <>Đặt <Acc>ngày 30</Acc></>], [t1, <>Một là <Acc>ngày</Acc></>]]} />
        <Pop at={0} kieu="treo" style={{ left: 200, top: 250 }}><ToLich thang="Tháng này" ngay="30" c={ROSE} /></Pop>
        <Pop at={4} kieu="treo" style={{ left: 1280, top: 250 }}><ToLich thang="Tháng sau" ngay="3" c={SKY} /></Pop>
        <svg width={1920} height={850} style={FULL}><rect x={100} y={786} width={1720} height={58} rx={16} fill="#57504A" /><path d="M130 815 H1790" stroke="#fff" strokeWidth={7} strokeDasharray="60 44" opacity={0.75} /><path d="M960 330 V786" stroke="#A8A29E" strokeWidth={8} strokeDasharray="20 16" opacity={ti(f, t2)} /></svg>
        <div style={{ position: "absolute", left: 0, top: 786 - 208, zIndex: 4, transform: `translateX(${xe}px)`, opacity: ti(f, 2) }}><div style={{ position: "absolute", left: 0, top: 0 }}><XeTai size={360} lan={(xe - 240) * 1.5} /></div></div>
        {/* phiếu đơn đung đưa giữa hai tháng */}
        <Khi tu={t3 - 4}><svg width={1920} height={850} style={{ ...FULL, zIndex: 5 }}><g transform={`rotate(${lac * 38} 960 236)`}><path d="M960 236 V330" stroke="#A8A29E" strokeWidth={8} /><rect x={870} y={326} width={180} height={150} rx={18} fill={AMBER} /><rect x={1016} y={326} width={34} height={150} rx={14} fill={TOI} opacity={0.14} /><rect x={884} y={334} width={120} height={9} rx={4} fill="#fff" opacity={0.45} /><text x={958} y={438} textAnchor="middle" style={{ font: `800 112px ${DISPLAY}` }} fill="#fff">?</text></g><circle cx={960} cy={238} r={14} fill="#57504A" /></svg></Khi>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* một người soi gương ba cánh: ba tài khoản */}
      <Phase from={t4}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Hai là <Acc>đếm cái gì</Acc></>} steps={[[t9, <>Cùng một người, <Acc>cùng số tiền</Acc></>], [t8, <>Đếm là một: <Acc c={LUC}>1.500.000đ</Acc></>], [t7, <>Đếm là ba: <Acc c="#C2410C">mỗi khách 500.000đ</Acc></>], [t6, <>Một khách, <Acc>hay ba khách?</Acc></>], [ba - 2, <>…bằng <Acc>ba tài khoản</Acc></>], [t5, <>Một chị <Acc>mua ba lần</Acc></>]]} />
        <Ng at={t4} x={90} size={470} {...KH} shirt={ROSE} moc={[[t5, "happy"], [t6, "neutral"], [t9, "happy"]]} />
        {([["app", SKY, 0], ["web", AMBER, 1], ["số của chồng", EMERALD, 2]] as [string, string, number][]).map(([t, c, i]) => { const a = i === 1 ? t4 + 4 : t4 + 8 + i, dx = ((1 - i) * 412 - 190) * gop, tk = ti(f, ba - 2 + i * 6), hien = i === 1 ? 1 : 1 - muot(f, t8 + 14, t8 + 24, 0, 1), td = muot(f, t7 - 2 + i * 4, t7 + 10 + i * 4, 0, 1), lat = td > 0.5; return <div key={t} style={{ position: "absolute", left: 0, top: 0, zIndex: i === 1 ? 3 : 2, opacity: hien, transform: `translateX(${dx}px)` }}><Pop at={a} kieu="moc" style={{ left: 606 + i * 412, top: 240 }}>
          <Guong c={i === 1 ? "#B45309" : "#D97706"}><div style={{ position: "absolute", left: 12, top: 144 }}><Person size={300} {...KH} shirt={ROSE} mood="neutral" /></div><div style={{ position: "absolute", left: 12, top: 144, opacity: tk * (1 - (i === 1 ? gop : 0)) }}><Person size={300} {...KH} shirt={c} mood="neutral" /></div></Guong>
          <div style={{ position: "absolute", left: -4, top: 468, width: 388, height: 126, borderRadius: 22, background: lat ? (gop > 0.4 ? LUC : "#C2410C") : pha(f, ba - 2 + i * 6, "#A8A29E", "#57504A"), boxShadow: "inset 0 9px 0 rgba(255,255,255,.22), inset 0 -10px 0 rgba(28,16,8,.16)", textAlign: "center", whiteSpace: "nowrap", transform: `scaleY(${Math.abs(Math.cos(td * Math.PI)).toFixed(3)})`, fontVariantNumeric: "tabular-nums", ...TO(lat ? 70 : 58, "#fff"), lineHeight: "118px" }}><span style={{ opacity: lat ? 1 : tk }}>{lat ? `${(i === 1 ? dem : 500000).toLocaleString("vi-VN")}đ` : t}</span></div></Pop></div>; })}
        {/* ba cọc tiền dồn làm một */}
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 6, opacity: ti(f, t8 + 20 + i * 5), transform: `translate(1290px, ${DAT0 - 62 * (i + 1) - 40 * (1 - ti(f, t8 + 20 + i * 5, 10))}px)` }}><ToTien w={360} /></div>)}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Bồi bàn hỏi khách trước khi bưng món; nhân viên mới ghi sổ; sương mù tan ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const hay = w(b, 2, "hay"), di = muot(f, t3 + 4, t3 + 24, 0, 1), ghi = w(b, 4, "ghi"), mo = swing(f, w(b, 4, "tính") - 2, 12, 90), ngay = Math.min(3, 1 + Math.floor(Math.max(0, f - t8 + 2) / 12)), tan = muot(f, t10 - 4, t10 + 26, 0, 1);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>AI <Acc>biết hỏi lại</Acc> trông thế nào?</>} steps={[[ghi - 4, <>…và ghi rõ <Acc c={LUC}>tính cách nào</Acc></>], [t4, <>Rồi mới <Acc>tính</Acc></>], [t3, <>Bạn <Acc c={LUC}>chọn</Acc></>], [t1, <>Hỏi một câu, <Acc>đúng chỗ số đổi</Acc></>]]} />
        <Ro at={0} x={110} y={262} size={430} moc={[[t1, "blank"], [t2, "ok"]]}><No size={430} /></Ro>
        <Ng at={2} x={1370} y={262} size={430} {...BAN} raise={nhac(f, t3 - 5, t4 + 4)} moc={[[t3, "happy"]]} />
        <BanAn />
        <Khi tu={t2 - 2} den={t4 + 2}><Bong at={t2 - 2} x={390} y={214} size={58} c={C.acc}>Khách đặt, hay thực nhận?</Bong></Khi>
        {([[560, "khách đặt", w(b, 2, "doanh"), "#57504A", 0], [970, "thực nhận", hay + 4, LUC, 1]] as [number, string, number, string, number][]).map(([x, t, a, c, i]) => <div key={x} style={{ position: "absolute", left: 0, top: 0, zIndex: 4 + i, opacity: i ? 1 : 1 - di, transform: `translateX(${i ? -230 * di : -160 * di}px)` }}><Pop at={6 + i * 8} kieu="moc" style={{ left: x, top: MB - 238 }}><div style={{ transform: `scale(${1 + (i ? 0.26 * di : 0)})`, transformOrigin: "50% 100%" }}><Mon w={390} mo={i ? mo : 0} so="1,18 tỷ" c={LUC} /></div></Pop><Khi tu={a - 2}><div style={{ position: "absolute", left: x + 15, top: MB + 46, width: 360, height: 104, borderRadius: 22, background: c, boxShadow: "0 10px 20px -10px rgba(28,16,8,.6), inset 0 8px 0 rgba(255,255,255,.24)", textAlign: "center", whiteSpace: "nowrap", ...TO(66, "#fff"), lineHeight: "96px" }}>{t}</div></Khi></div>)}
        <Khi tu={ghi - 2}><svg width={1920} height={850} style={{ ...FULL, zIndex: 4, opacity: ti(f, ghi - 2) }}><path d="M1206 330 V646" stroke="#A8703A" strokeWidth={16} strokeLinecap="round" /></svg><Pop at={ghi - 2} kieu="xoay" style={{ left: 1016, top: 226, zIndex: 5 }}><div style={{ width: 380, borderRadius: 22, background: "#FEF3C7", boxShadow: "0 14px 26px -14px rgba(28,16,8,.5), inset 0 -10px 0 rgba(180,83,9,.16)", padding: "16px 0 24px", textAlign: "center", ...TO(56, "#92400E") }}>đã trừ<br />hoàn và phí</div></Pop></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* hỏi hoài: bong bóng hỏi chất đống */}
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Hỏi hoài <Acc c={DO}>cũng bực</Acc></>} />
        <Ro at={t5} x={100} size={480} /><Ng at={t5} x={1370} size={450} {...BAN} mood="neutral" moc={[[t5 + 12, "blank"]]} />
        {[[640, 0], [880, 0], [1120, 0], [760, 1], [1000, 1], [880, 2]].map(([x, h], i) => <Di key={i} a={t5 + 1 + i * 4} b={t5 + 13 + i * 4} x0={470} y0={430} x1={x} y1={DAT0 - 196 * (h + 1)} cong={50} an z={4}><div style={{ width: 226, height: 188, borderRadius: 40, background: [C.acc, SKY, ROSE, AMBER, EMERALD, C.acc][i], boxShadow: "inset 0 12px 0 rgba(255,255,255,.28), inset -14px 0 0 rgba(28,16,8,.13)", textAlign: "center", ...TO(150, "#fff"), lineHeight: "184px" }}>?</div></Di>)}
      </Phase>
      {/* nhân viên mới hỏi một lần rồi ghi sổ */}
      <Phase from={t6} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Nhân viên mới <Acc c={LUC}>mà giỏi</Acc></>} steps={[[t8, <>Hôm sau <Acc c={LUC}>khỏi hỏi nữa</Acc></>], [t7, <>Ghi <Acc>vào sổ</Acc></>], [w(b, 6, "ngày"), <>Ngày đầu, <Acc>hỏi sếp</Acc></>]]} />
        <Ng at={t6} x={90} size={440} shirt={SKY} look="bob" mood="happy" moc={[[w(b, 6, "doanh"), "neutral"], [t7, "happy"]]} />
        <Khi tu={w(b, 6, "doanh") - 3} den={t7 + 1}><Bong at={w(b, 6, "doanh") - 3} x={390} y={220} size={62} c="#0369A1">Trước hay sau phí?</Bong></Khi>
        <Ng at={t6 + 4} x={1400} size={430} {...SEP} moc={[[t7, "happy"]]} />
        <Pop at={t6 + 2} kieu="moc" style={{ left: 560, top: 396, width: 800, height: 440, zIndex: 3 }}><svg width={800} height={440} viewBox="0 0 800 440" style={FULL}><path d="M0 40 H800 V440 H0Z" fill="#5B21B6" /><path d="M18 22 Q200 -4 400 34 Q600 -4 782 22 V418 Q600 392 400 428 Q200 392 18 418Z" fill="#FFFDF6" /><path d="M400 34 Q600 -4 782 22 V418 Q600 392 400 428Z" fill={TOI} opacity={0.04} /><path d="M400 34 V428" stroke="#D9CBB2" strokeWidth={6} />{[130, 220, 310].map((y) => <path key={y} d={`M60 ${y} Q210 ${y - 14} 356 ${y + 5} M444 ${y + 5} Q600 ${y - 14} 742 ${y}`} stroke="#E4DAC5" strokeWidth={6} strokeLinecap="round" fill="none" />)}</svg>
          <div style={{ position: "absolute", left: 40, top: 66, width: 340, ...TO(62, C.ink), lineHeight: "92px", whiteSpace: "nowrap" }}><Go at={t7 - 4} toi={t7 + 8}>doanh thu</Go></div><div style={{ position: "absolute", left: 40, top: 158, width: 340, ...TO(66, C.acc), lineHeight: "92px", whiteSpace: "nowrap" }}><Go at={t7 + 8} toi={t7 + 22}>= sau phí</Go></div>
          <Dau at={t7 + 26} x={446} y={176} size={66} c={LUC} goc={-8}>ĐÃ CHỐT</Dau></Pop>
        <Khi tu={t8 - 3}><Pop at={t8 - 3} kieu="treo" style={{ left: 800, top: 234, width: 320, zIndex: 4 }}><div style={{ height: 150, borderRadius: 26, background: DO, boxShadow: "inset 0 10px 0 rgba(255,255,255,.26), inset 0 -12px 0 rgba(28,16,8,.15)", textAlign: "center", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums", ...TO(84, "#fff"), lineHeight: "142px" }}>ngày {Math.max(2, ngay + 0)}</div></Pop></Khi>
        <Khi tu={t8 + 4}><Pop at={t8 + 4} kieu="moc" style={{ left: 1258, top: DAT0 - 160, zIndex: 6 }}><Icon name="cup" size={176} color={AMBER} /></Pop></Khi>
      </Phase>
      {/* sương mù: chỗ mờ thì hỏi, chỗ rõ thì nhớ */}
      <Phase from={t9}>
        <Dau0 at={t9} size={84} base={<>Còn mơ hồ <Acc>thì hỏi</Acc></>} steps={[[t10, <>Chốt rồi <Acc c={LUC}>thì nhớ</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 216, width: 1720, height: 628, borderRadius: 34, overflow: "hidden", background: "linear-gradient(180deg,#BFE3F7,#EAF6FC 70%)" }}>
          <svg width={1720} height={628} style={FULL}><circle cx={1480} cy={120} r={72} fill="#FCD34D" /><path d="M0 400 Q260 250 560 380 T1160 340 T1720 380 V628 H0Z" fill="#9BD3A5" /><path d="M0 500 Q420 420 860 490 T1720 470 V628 H0Z" fill="#6FB97D" /><path d="M560 628 Q760 540 1000 500 Q1180 470 1300 420 L1360 424 Q1290 490 1160 530 Q1010 580 980 628Z" fill="#E9D3A7" />
            <rect x={1086} y={170} width={32} height={370} rx={8} fill="#A8703A" /><path d="M1106 170 h12 v370 h-12Z" fill={TOI} opacity={0.18} /></svg>
          <div style={{ position: "absolute", left: 850, top: 190, width: 520, height: 170, borderRadius: 28, background: LUC, boxShadow: "inset 0 12px 0 rgba(255,255,255,.26), inset 0 -14px 0 rgba(28,16,8,.15)", textAlign: "center", whiteSpace: "nowrap", ...TO(92, "#fff"), lineHeight: "160px" }}>thực nhận</div>
          <div style={{ position: "absolute", left: 1310, top: 120, opacity: ti(f, t10 + 18), transform: `translateY(${-50 * (1 - swing(f, t10 + 18, 10, 150))}px)` }}><Icon name="lock" size={150} color={AMBER} /></div>
          {[[640, 40, 1.5, 1], [1000, 120, 1.7, 1.2], [760, 260, 1.8, 0.9], [1250, 250, 1.4, 1.3], [430, 330, 1.2, 0.8], [1120, 0, 1.3, 1.1]].map(([x, y, q, v], i) => <svg key={i} width={560} height={260} viewBox="0 0 560 260" style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: 1 - tan * 0.98, transform: `translateX(${Math.sin(f / 26 + i) * 18 + tan * (i % 2 ? 1 : 1) * 520 * v}px) scale(${q})`, transformOrigin: "0 0" }}><path d="M70 230 Q0 226 6 160 Q14 104 80 108 Q92 30 190 32 Q264 30 290 88 Q336 48 392 76 Q438 96 438 136 Q540 130 544 188 Q540 232 470 230Z" fill={i % 2 ? "#F1F5F9" : "#E2E8F0"} /></svg>)}
        </div>
        <Ro at={t9} x={150} y={360} size={460} mood="blank" moc={[[t10 + 4, "ok"]]} z={4} />
        <Khi tu={t9 + 3} den={t10 + 6}><Bong at={t9 + 3} x={490} y={260} size={84} c={C.acc}>Lối nào ạ?</Bong></Khi>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const dg = w(b, 2, "không"), line = "Khi không chắc về định nghĩa chỉ số, hỏi lại người dùng.";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 120, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={92} /></Pop>
        <Pop at={w(b, 0, "phần")} style={{ left: 430, top: 300, width: 1060 }}><AppWindow title="Data Models · Metrics" style={{ position: "relative" }}><div style={{ padding: "18px 44px 26px", font: `600 33px ${FONT}` }}>{([["Label", "Doanh thu thực nhận", s(b, 1)], ["Description", "sau hoàn, huỷ, phí sàn, voucher shop chịu", w(b, 1, "tính")], ["Synonyms", "tiền về, thực thu", w(b, 1, "chốt")]] as [string, string, number][]).map(([k, v, at]) => <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 104, borderBottom: `1px solid ${C.line}` }}><span style={{ color: C.ink3 }}>{k}</span><Pop at={at} style={{ position: "relative" }}>{v}</Pop></div>)}</div></AppWindow></Pop>
        <Pop at={w(b, 1, "cả")} style={{ left: 0, right: 0, top: 750, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={34}>cả công ty dùng chung</Tag></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Pop at={s(b, 2)} style={{ left: 380, top: 250, width: 1160 }}><AppWindow title="AI Assistants · Trợ lý kinh doanh" style={{ position: "relative" }}><div style={{ padding: "36px 46px 46px" }}><div style={{ font: `600 30px ${FONT}`, color: C.ink3 }}>Personality</div><div style={{ border: `3px solid ${C.acc}`, borderRadius: 18, padding: "28px 32px", height: 190, boxSizing: "border-box", marginTop: 16, font: `600 38px/1.5 ${FONT}` }}>{line.slice(0, Math.floor(lerp(f, dg, dg + 44, 0, line.length)))}<span style={{ color: C.acc, opacity: f % 20 < 11 ? 1 : 0 }}>|</span></div></div></AppWindow></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        {["ý tôi là doanh số", "doanh số, không phải tiền thu", "tính theo doanh số nhé"].map((t, i) => { const g = lerp(f, s(b, 4), s(b, 4) + 20, 0, 1); return <Pop key={t} at={s(b, 3, 0.6) + i * 14} style={{ left: 180 + g * 60, top: 230 + i * 150 + (1 - i) * g * 56, opacity: 1 }}><div style={{ background: C.bg2, borderRadius: 26, padding: "20px 32px", font: `600 34px ${FONT}`, whiteSpace: "nowrap" }}>“{t}”</div></Pop>; })}
        <Arrow at={s(b, 4)} x={850} y={440} w={120} color={C.acc} />
        <Pop at={s(b, 4)} style={{ left: 1010, top: 230, width: 720 }}><AppWindow title="Change Requests" style={{ position: "relative" }}><div style={{ padding: "32px 40px 38px" }}><Tag size={24}>đề xuất từ hội thoại</Tag><div style={{ font: `800 42px/1.3 ${DISPLAY}`, marginTop: 20, letterSpacing: "-.02em" }}>“doanh thu” hiểu là doanh số</div><div style={{ display: "flex", gap: 18, marginTop: 34 }}><div style={{ padding: "18px 38px", borderRadius: 16, font: `700 32px ${FONT}`, background: pha(f, w(b, 5, "duyệt"), C.bg2, EMERALD), color: pha(f, w(b, 5, "duyệt"), C.ink, "#fff") }}>{f >= w(b, 5, "duyệt") ? "✓ Approved" : "Approve"}</div><div style={{ padding: "18px 38px", borderRadius: 16, font: `700 32px ${FONT}`, background: C.bg2, color: C.ink3 }}>Reject</div></div></div></AppWindow></Pop>
        <Pop at={s(b, 5)} style={{ left: 1010, top: 660, display: "flex", alignItems: "center", gap: 20 }}><Person size={140} look="long" shirt={C.acc} mood="happy" /><span style={{ font: `700 36px ${FONT}` }}>người phụ trách duyệt</span></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Big at={s(b, 6)} top={290} size={92}>Máy hỏi và ghi</Big>
        <Big at={s(b, 7)} top={440} size={92}><Acc>Bạn chốt nghĩa</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 05. Mở thùng con số ra: bên trong có công thức, hay chỉ có xúc xắc ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), hoi = w(b, 0, "hỏi"), so = w(b, 0, "số"), mo = muot(f, t1 - 6, t1 + 10, 0, 1);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>AI đưa bạn <Acc>một con số</Acc></>} steps={[[t2, <>Không nói được: <Acc c={DO}>nó vừa đoán</Acc></>], [t1, <>Nói rõ được: <Acc c={LUC}>xem tiếp</Acc></>], [hoi - 3, <>Hỏi lại <Acc>đúng một câu</Acc></>]]} />
        <Ro at={0} x={90} size={470} moc={[[so + 8, "blank"], [t1, "ok"], [t2, "sad"]]} z={2} />
        <Ng at={2} x={1380} size={440} {...BAN} moc={[[t1 + 4, "happy"], [t2 + 4, "blank"]]} z={2} />
        {/* thùng con số: ruột, thứ bên trong, rồi mặt trước che lên */}
        <Pop at={1} kieu="moc" style={{ left: 690, top: 496, width: 540, height: 340, zIndex: 1 }}><svg width={540} height={340} style={FULL}><rect x={0} y={0} width={540} height={300} rx={10} fill="#3B1478" />{[0, 1].map((i) => <g key={i} transform={i ? "translate(540 0) scale(-1 1)" : undefined}><g transform={`rotate(${-248 * mo} 4 8)`}><path d="M0 0 H268 V22 H0Z" fill="#9B6BE8" /><path d="M0 14 H268 V22 H0Z" fill={TOI} opacity={0.18} /></g></g>)}</svg></Pop>
        <div style={{ position: "absolute", left: 710, top: 250 + 330 * (1 - swing(f, t1 + 4, 13, 90)) + 330 * muot(f, t2 - 4, t2 + 8, 0, 1), width: 500, height: 290, zIndex: 3, opacity: ti(f, t1 + 3, 3) * (1 - ti(f, t2 + 6, 4)) }}><div style={{ height: 290, borderRadius: 26, background: "#ECFDF5", boxShadow: `inset 0 0 0 7px ${EMERALD}`, paddingTop: 26, boxSizing: "border-box", textAlign: "center", whiteSpace: "nowrap", ...TO(66, LUC) }}>✓ khách đặt,<br />chưa trừ hoàn</div></div>
        {([[712, 3, DO], [876, 6, AMBER], [1040, 5, "#0369A1"]] as [number, number, string][]).map(([x, n, c], i) => { const k = kep((f - t2 - 8 - i * 4) / 26); return k <= 0 ? null : <div key={x} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${900 + (x - 900) * k}px, ${560 - 196 * k - Math.sin(k * Math.PI) * 110}px) rotate(${(1 - k) * -300 + (i - 1) * 7}deg)` }}><XucXac size={168} n={k < 0.6 ? 7 - n : n} c={c} /></div>; })}
        <Pop at={1} kieu="moc" style={{ left: 690, top: 496, width: 540, height: 340, zIndex: 4 }}><div style={{ height: 340, borderRadius: "10px 10px 26px 26px", background: C.acc, boxShadow: "inset 0 12px 0 rgba(255,255,255,.25), inset -22px 0 0 rgba(28,16,8,.13), inset 0 -16px 0 rgba(28,16,8,.13)", textAlign: "center", ...TO(150, "#fff"), lineHeight: "320px" }}>1,84 tỷ</div></Pop>
        <Khi tu={so - 6} den={t1 + 2}><Bong at={so - 6} x={880} y={214} size={62} c={LUC} duoi="phai">Tính theo cách nào?</Bong></Khi>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Bác sĩ hỏi trước" },
  "02": { S: B02, tag: "Ba con số, một tên" },
  "03": { S: B03, tag: "Ngày và cách đếm" },
  "04": { S: B04, tag: "Hỏi một câu, rồi nhớ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_HOILAI = LV.total;
export const LongHoiLai = LV.Video;
