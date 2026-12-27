import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  EMERALD, AMBER, ROSE, SKY, SLATE, Phase, Pop, Acc, Tag, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
  muot, swing, nay,
} from "./longkit";
import { Icon, Person } from "./illus";
import { XeTai } from "./hinh";
import { Bang, Bong, CanDia, Dat, Dau, Di, Giay, Lac, Lup, Quan, Roi, Ten, Thung, ThungRac } from "./vat";
import { Khi, ti, pha } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng, Ro, ToTien } from "./canh";
import TJ from "../../videos/sentiment-analysis/timings.json";
import BJ from "../../videos/sentiment-analysis/beats.json";

/* BẢN DÀI "Sentiment analysis" (slug sentiment-analysis). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ: chê 12/13/13/18%; tháng tư 54/300 lời chê, 38 giao chậm, 6 về kem.
   Beat 04b: Semanio không chấm cảm xúc; xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "sentiment-analysis");
([["mười tám phần trăm", "18%"], ["mười hai phần trăm", "12%"], ["mười lăm phần trăm", "15%"], ["năm mươi tư", "54"], ["ba mươi tám", "38"], ["ba trăm", "300"], ["bốn phẩy bảy", "4,7"], ["năm mươi", "50"], ["mười tám", "18"], ["mười ba", "13"], ["mười ngày", "10 ngày"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
joinPhrase(TM, ["Ba", "trăm"], "300"); joinPhrase(TM, ["Bốn", "phẩy", "bảy"], "4,7"); joinPhrase(TM, ["Ba", "mươi", "tám"], "38");
const G = "#94A3B8", RED = "#DC2626";
const XAM = "#7C8BA1", KEM = "#FBE3B0", MAUM = [EMERALD, XAM, RED], TENM = ["vui", "thường", "bực"];
type M = 0 | 1 | 2;

/* ---------- đồ dùng riêng của bài ---------- */
/** sao đánh giá, on = phần được tô */
const Sao: React.FC<{ on?: number; size?: number }> = ({ on = 1, size = 34 }) => { const id = React.useId().replace(/:/g, ""), d = "M50 6 L63.500 34.500 L95 38.500 L72 60 L78 91.500 L50 76 L22 91.500 L28 60 L5 38.500 L36.500 34.500Z"; return <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><defs><clipPath id={id}><rect width={100 * on} height={100} /></clipPath></defs><path d={d} fill="#DDD8D2" strokeLinejoin="round" stroke="#DDD8D2" strokeWidth={8} /><g clipPath={`url(#${id})`}><path d={d} fill="#FBBF24" strokeLinejoin="round" stroke="#FBBF24" strokeWidth={8} /><path d="M50 6 L63.500 34.500 L95 38.500 L72 60 L78 91.500 L50 76Z" fill="#1C1008" opacity={0.1} /><path d="M40 38 L48 20" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} /></g></svg>; };
/** mặt cảm xúc: 0 vui · 1 thường · 2 bực */
const Mat: React.FC<{ m: M; size?: number }> = ({ m, size = 110 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><circle cx={50} cy={50} r={46} fill={MAUM[m]} /><path d="M50 4 A46 46 0 0 1 50 96 A46 46 0 0 1 14 78.600 Q74 86 78 14 Q66 4 50 4Z" fill="#1C1008" opacity={0.13} /><path d="M18 34 Q26 16 44 13" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} /><ellipse cx={35} cy={43} rx={6} ry={8} fill="#fff" /><ellipse cx={65} cy={43} rx={6} ry={8} fill="#fff" /><path d={["M27 60 Q50 86 73 60", "M33 69 H67", "M30 75 Q50 54 70 75"][m]} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />{m === 2 && <path d="M23 27 L43 35 M77 27 L57 35" stroke="#fff" strokeWidth={6} strokeLinecap="round" />}</svg>;
/** tờ đánh giá */
const To: React.FC<{ w?: number; c?: string; goc?: number }> = ({ w: W = 130, c = KEM, goc = 0 }) => <svg width={W} height={W * 0.7} viewBox="0 0 120 84" style={{ display: "block", overflow: "visible", transform: goc ? `rotate(${goc}deg)` : undefined }}><rect x={1} y={5} width={118} height={78} rx={12} fill="#1C1008" opacity={0.14} /><rect width={118} height={79} rx={12} fill={c} /><path d="M0 60 H118 V67 a12 12 0 0 1 -12 12 H12 a12 12 0 0 1 -12 -12Z" fill="#1C1008" opacity={0.08} /><path d="M16 24 H70 M16 41 H102 M16 57 H84" stroke={c === KEM ? "#C99B4A" : "#fff"} strokeWidth={8} strokeLinecap="round" opacity={0.75} /></svg>;
/** rổ đan: lớp sau (lòng rổ) và lớp trước (thân, vành, biển tên), giấy nằm kẹp ở giữa */
const RoSau: React.FC<{ c: string; w: number }> = ({ c, w: W }) => <svg width={W} height={W * 0.55} viewBox="0 0 360 198" style={{ display: "block", overflow: "visible" }}><ellipse cx={180} cy={194} rx={150} ry={8} fill="#1C1008" opacity={0.14} /><ellipse cx={180} cy={20} rx={172} ry={24} fill={c} /><ellipse cx={180} cy={20} rx={172} ry={24} fill="#1C1008" opacity={0.42} /></svg>;
const RoTruoc: React.FC<{ c: string; w: number; ten?: string }> = ({ c, w: W, ten }) => <div style={{ position: "relative", width: W, height: W * 0.55 }}><svg width={W} height={W * 0.55} viewBox="0 0 360 198" style={{ display: "block", overflow: "visible" }}><path d="M14 26 H346 L312 182 Q310 194 296 194 H64 Q50 194 48 182 Z" fill={c} /><path d="M282 26 H346 L312 182 Q310 194 296 194 H262 Q288 110 282 26Z M40 150 H320 L312 182 Q310 194 296 194 H64 Q50 194 48 182Z" fill="#1C1008" opacity={0.14} /><g fill="#1C1008" opacity={0.17}>{[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((i) => <rect key={`${r}${i}`} x={52 + r * 6 + i * (45 - r * 2)} y={56 + r * 42} width={30 - r * 1.5} height={26} rx={8} />))}</g><rect x={2} y={8} width={356} height={30} rx={15} fill={c} /><rect x={2} y={8} width={356} height={30} rx={15} fill="#fff" opacity={0.22} /><path d="M20 17 H320" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.55} /></svg>{ten && <div style={{ position: "absolute", left: 0, right: 0, top: W * 0.24, display: "flex", justifyContent: "center" }}><div style={{ background: "#fff", borderRadius: 16, padding: "4px 26px 8px", boxShadow: "inset 0 -7px 0 rgba(28,16,8,.08)", whiteSpace: "nowrap", ...TO(ten.length > 6 ? 50 : Math.max(46, W * 0.145), c) }}>{ten}</div></div>}</div>;
/** hũ kem có mặt */
const Hu: React.FC<{ size?: number; vui?: number }> = ({ size = 280, vui = 0 }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><ellipse cx={100} cy={194} rx={84} ry={7} fill="#1C1008" opacity={0.15} /><path d="M20 78 H180 V168 a26 26 0 0 1 -26 26 H46 a26 26 0 0 1 -26 -26Z" fill="#FBCFE8" /><path d="M146 78 H180 V168 a26 26 0 0 1 -26 26 H124 Q156 150 146 78Z" fill="#831843" opacity={0.14} /><path d="M34 92 V160" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.75} /><rect x={10} y={24} width={180} height={58} rx={16} fill="#DB2777" /><path d="M10 62 H190 V66 a16 16 0 0 1 -16 16 H26 a16 16 0 0 1 -16 -16Z" fill="#1C1008" opacity={0.2} /><path d="M28 37 H128" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />{[70, 106, 142, 48, 164].map((x) => <path key={x} d={`M${x} 48 V72`} stroke="#1C1008" strokeWidth={4} opacity={0.13} />)}<g fill="#4A1230"><ellipse cx={74} cy={122} rx={8} ry={10} /><ellipse cx={126} cy={122} rx={8} ry={10} /></g><circle cx={77} cy={118} r={3} fill="#fff" /><circle cx={129} cy={118} r={3} fill="#fff" /><g fill="none" stroke="#4A1230" strokeWidth={7} strokeLinecap="round"><path d="M82 156 Q100 140 118 156 M60 106 L80 100 M140 106 L120 100" opacity={1 - vui} /><path d="M80 146 Q100 168 120 146" opacity={vui} /></g><circle cx={56} cy={142} r={9} fill="#F43F5E" opacity={0.35} /><circle cx={144} cy={142} r={9} fill="#F43F5E" opacity={0.35} /></svg>;
/** ghế đẩu cao */
const Ghe: React.FC<{ w?: number; h?: number }> = ({ w: W = 300, h = 136 }) => <svg width={W} height={h} style={{ display: "block", overflow: "visible" }}><path d={`M${W * 0.2} 20 L${W * 0.1} ${h} M${W * 0.8} 20 L${W * 0.9} ${h}`} stroke="#8A5527" strokeWidth={22} strokeLinecap="butt" /><path d={`M${W * 0.16} ${h * 0.66} H${W * 0.84}`} stroke="#8A5527" strokeWidth={14} /><rect width={W} height={34} rx={12} fill="#C98B4B" /><path d={`M0 20 H${W} V22 a12 12 0 0 1 -12 12 H12 a12 12 0 0 1 -12 -12Z`} fill="#1C1008" opacity={0.18} /></svg>;
/** cửa sổ đêm */
const Dem0: React.FC<{ w: number; h: number }> = ({ w: W, h: H }) => { const f = useCurrentFrame(); return <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><rect width={W} height={H} rx={18} fill="#312E81" /><path d={`M0 ${H * 0.72} L${W * 0.3} ${H * 0.55} L${W * 0.55} ${H * 0.76} L${W * 0.8} ${H * 0.6} L${W} ${H * 0.72} V${H} H0Z`} fill="#1E1B4B" />{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={24 + ((i * 83) % (W - 48))} cy={22 + ((i * 47) % (H * 0.5))} r={2.6 + (i % 3)} fill="#FEF3C7" opacity={0.55 + 0.4 * Math.sin(f / 14 + i * 1.7)} />)}<circle cx={W * 0.27} cy={H * 0.3} r={H * 0.14} fill="#FDE68A" /><circle cx={W * 0.27 + H * 0.06} cy={H * 0.27} r={H * 0.115} fill="#312E81" /><path d={`M${W / 2} 0 V${H} M0 ${H / 2} H${W}`} stroke="#B98350" strokeWidth={13} /><rect x={8} y={8} width={W - 16} height={H - 16} rx={12} fill="none" stroke="#B98350" strokeWidth={18} /></svg>; };
/** bàn gỗ nhìn ngang */
const BanGo: React.FC<{ w: number; h: number }> = ({ w: W, h }) => <svg width={W} height={h} style={{ display: "block", overflow: "visible" }}><path d={`M34 20 V${h} M${W - 34} 20 V${h}`} stroke="#8A5527" strokeWidth={28} /><rect width={W} height={36} rx={12} fill="#C98B4B" /><path d={`M0 22 H${W} V24 a12 12 0 0 1 -12 12 H12 a12 12 0 0 1 -12 -12Z`} fill="#1C1008" opacity={0.18} /></svg>;
const DenBan: React.FC<{ h?: number }> = ({ h = 230 }) => <svg width={h * 0.8} height={h} viewBox="0 0 160 200" style={{ display: "block", overflow: "visible" }}><path d="M36 84 L4 196 H156 L124 84Z" fill="#FDE68A" opacity={0.35} /><path d="M80 80 V186" stroke="#57504A" strokeWidth={10} /><path d="M40 200 Q42 182 80 182 Q118 182 120 200Z" fill="#57504A" /><path d="M54 14 H106 L134 86 H26Z" fill={ROSE} /><path d="M92 14 H106 L134 86 H104Z" fill="#1C1008" opacity={0.17} /><path d="M58 24 L42 74" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.45} /></svg>;

/* ---------- 00. Ba trăm đánh giá trôi tuột ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t5 = s(b, 5), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), moi = w(b, 4, "mỏi"), luot = w(b, 4, "lướt");
  const cuon = 1.7 * Math.max(0, f - 16) + muot(f, luot - 12, t5 + 4, 0, 1500), LOAI: M[] = [0, 2, 1, 0, 2, 0];
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Tối chủ nhật, <Acc>đọc đánh giá</Acc></>} steps={[[s(b, 4), <>Mươi cái đã <Acc c={C.bad}>mỏi mắt</Acc>…</>]]} />
        <Pop at={0} kieu="xoay" style={{ left: 110, top: 240 }}><Dem0 w={320} h={270} /></Pop>
        <Ng at={0} x={320} y={330} size={430} shirt={ROSE} look="long" mood="neutral" moc={[[moi, "blank"]]} />
        <Pop at={2} kieu="moc" style={{ left: 100, top: 730 }}><BanGo w={700} h={DAT0 - 730} /></Pop>
        <Pop at={5} kieu="moc" style={{ left: 124, top: 532 }}><DenBan h={200} /></Pop><Pop at={8} kieu="moc" style={{ left: 640, top: 596 }}><Icon name="serum" size={140} color={C.acc} /></Pop>
        {/* điện thoại to, đánh giá trôi */}
        <Pop at={4} kieu="moc" style={{ left: 850, top: 236 }}><div style={{ position: "relative", width: 430, height: 600, borderRadius: 56, background: "#292524", boxShadow: "inset -12px 0 0 rgba(255,255,255,.08)" }}><div style={{ position: "absolute", left: 18, right: 18, top: 18, bottom: 18, borderRadius: 40, background: "#F1ECFA", overflow: "hidden" }}>{Array.from({ length: 6 }, (_, i) => { const y = ((((i * 160 - cuon) % 960) + 960) % 960) - 170; return <div key={i} style={{ position: "absolute", left: 18, top: 0, width: 358, height: 142, borderRadius: 24, background: "#fff", transform: `translateY(${y}px)`, boxShadow: "inset 0 -8px 0 rgba(28,16,8,.05)" }}><div style={{ position: "absolute", left: 20, top: 30 }}><Mat m={LOAI[i]} size={82} /></div><div style={{ position: "absolute", left: 122, top: 24, display: "flex", gap: 6 }}>{[0, 1, 2, 3, 4].map((k) => <Sao key={k} size={34} on={k < [5, 2, 3, 5, 1, 4][i] ? 1 : 0} />)}</div>{[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: 122, top: 76 + k * 27, width: [204, 130][k], height: 13, borderRadius: 7, background: "#DDD6E8" }} />)}</div>; })}</div></div></Pop>
        <Khi tu={luot - 14}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(1130px, ${690 - 190 * (((f - luot + 14) % 14) / 14)}px)` }}><Icon name="hand" size={190} /></div></Khi>
        <Khi den={s(b, 1) - 1}>{[430, 700].map((y, k) => <Pop key={y} at={6 + k * 5} kieu="xoay" style={{ left: 1350, top: y - 190 }}><div style={{ position: "relative", width: 440, height: 222 }}>{([["serum", C.acc], ["lipstick", ROSE], ["serum", EMERALD]] as const).map(([n, c], i) => (i + k) % 3 === 2 ? <div key={i} style={{ position: "absolute", left: 20 + i * 136, top: 60 }}><Hu size={132} vui={1} /></div> : <div key={i} style={{ position: "absolute", left: 12 + i * 136, top: 24 }}><Icon name={n} size={170} color={c} /></div>)}<div style={{ position: "absolute", left: 0, top: 188, width: 440, height: 30, borderRadius: 10, background: "#C98B4B", boxShadow: "inset 0 -11px 0 rgba(28,16,8,.17)" }} /></div></Pop>)}</Khi>
        <Chu at={s(b, 1)} x={1560} y={226} w={520} size={180} c={C.acc}><span style={{ fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, s(b, 1), s(b, 1) + 26, 0, 300))}</span><div style={{ fontSize: 56, marginTop: -14, color: C.ink, letterSpacing: "-.02em" }}>đánh giá</div></Chu>
        {([[s(b, 2), "Gói đẹp!", 0, 510], [s(b, 3), "Giao chậm!", 2, 670]] as [number, string, M, number][]).map(([at, t, m, y]) => <Bong key={t} at={at} x={1320} y={y} size={60} c={MAUM[m]}><span style={{ display: "flex", alignItems: "center", gap: 20 }}><Mat m={m} size={76} />{t}</span></Bong>)}
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* năm ngôi sao treo dây */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <div style={{ position: "absolute", left: 160, top: 116, width: 1600, height: 26, borderRadius: 13, background: "#B7793C", boxShadow: "inset 0 -9px 0 rgba(28,16,8,.18)" }} />
        {[0, 1, 2, 3, 4].map((i) => <Pop key={i} at={t5 + i * 5} kieu="treo" style={{ left: 190 + i * 320, top: 140 }}><div style={{ width: 260, transform: `rotate(${Math.sin(f / 13 + i * 1.3) * 3.4}deg)`, transformOrigin: "50% 0" }}><svg width={260} height={84} style={{ display: "block" }}><path d="M130 0 V84" stroke="#A3917B" strokeWidth={7} /></svg><div style={{ marginTop: -12 }}><Sao size={260} on={i === 4 ? 0.7 : 1} /></div></div></Pop>)}
        <Chu at={t5 + 8} x={480} y={478} w={700} size={290}>4,7</Chu>
        <Ng at={t5 + 4} x={840} size={330} shirt={ROSE} look="long" mood="neutral" moc={[[s(b, 6), "happy"]]} />
        <Bong at={s(b, 6)} x={1150} y={520} size={72}>Chắc là ổn.</Bong>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* cân hai tháng, lắc mãi không ngã ngũ */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Tốt hơn, hay <Acc c={C.bad}>tệ hơn</Acc> tháng trước?</>} steps={[[t9, <><Acc c={C.bad}>Không có con số</Acc> nào để trả lời</>], [t8, <>…và <Acc>vì cái gì?</Acc></>]]} />
        <Ng at={t7} x={104} size={380} shirt={ROSE} look="long" mood="neutral" moc={[[w(b, 7, "tệ"), "worried"]]} />
        <Pop at={t7 + 2} kieu="moc" style={{ left: 580, top: 312 }}><CanDia w={840} nghieng={0.75 * Math.sin((f - t7) / 13)} trai={<ThangHop t="trước" c={SKY} />} phai={<ThangHop t="này" c={C.acc} />} /></Pop>
        <Pop at={t9} kieu="xoay" style={{ left: 850, top: 566, width: 300, zIndex: 4 }}><div style={{ height: 130, borderRadius: 26, background: "#292524", border: "10px solid #57504A", boxSizing: "border-box", display: "grid", placeItems: "center", ...TO(84, "#FCA5A5"), letterSpacing: ".1em" }}><span style={{ opacity: 0.55 + 0.45 * Math.sin(f / 6) }}>– – –</span></div></Pop>
        <Khi den={t8 + 2}><Pop at={w(b, 7, "tốt")} kieu="xoay" style={{ left: 1540, top: 290 }}><Mat m={0} size={230} /></Pop><Pop at={w(b, 7, "tệ")} kieu="xoay" style={{ left: 1540, top: 560 }}><Mat m={2} size={230} /></Pop></Khi>
        <Chu at={w(b, 8, "vì")} x={1670} y={270} w={320} size={460} c={C.bad}><div style={{ transform: `rotate(${Math.sin(f / 11) * 5}deg)`, transformOrigin: "50% 100%" }}>?</div></Chu>
      </Phase>
    </>
  );
};
const ThangHop: React.FC<{ t: string; c: string }> = ({ t, c }) => <div style={{ width: 240, height: 170, borderRadius: 22, background: c, boxShadow: "inset 0 -20px 0 rgba(28,16,8,.15), inset 0 9px 0 rgba(255,255,255,.25)", textAlign: "center", paddingTop: 18, boxSizing: "border-box", ...TO(56, "#fff"), lineHeight: 1.05 }}>tháng<br />{t}</div>;

/* ---------- 01. Ba cái rổ ---------- */
const TUI: M[] = [0, 2, 1, 0, 2, 0, 1, 2, 0, 1, 0, 2];
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), hoi = w(b, 1, "cộng"), cong = w(b, 0, "cộng"), them = w(b, 9, "thêm"), dem = w(b, 9, "đếm");
  const XR = [510, 950, 1390], x8 = Math.max(0, f - t8), di = x8 < 14 ? (x8 * x8) / 4 : 7 * (x8 - 7), gan = ((di + 126 + 60) % 252) - 126, ep = Math.max(0, 1 - Math.abs(gan) / 46);
  const keo = muot(f, them, them + 26, 380, 0), hang: M[] = [0, 2, 0, 1, 2];
  return (
    <>
      {/* máy tính bỏ túi: cộng được tiền, không cộng được lời */}
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Doanh thu, số đơn: <Acc c="#047857">cộng được</Acc></>} steps={[[t1, <>Lời khen chê thì <Acc c={C.bad}>cộng kiểu gì?</Acc></>]]} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Roi key={i} at={i * 2} x={110 + (i % 2) * 8} y={DAT0 - 42 * (i + 1) - 2} cao={150}><ToTien w={240} /></Roi>)}
        {[0, 1, 2].map((i) => <Roi key={i} at={w(b, 0, "số") - 4 + i * 4} x={430 + (i % 2) * 12} y={DAT0 - 142 - 116 * i} cao={46}><Thung size={178} /></Roi>)}
        <Chu at={2} x={230} y={506} w={320} size={52} c="#047857">doanh thu</Chu><Chu at={w(b, 0, "số") + 12} x={520} y={396} w={300} size={52} c="#92400E">số đơn</Chu>
        <Pop at={0} kieu="moc" style={{ left: 690, top: 236 }}><Lac at={hoi} goc={5} dai={40}><div style={{ position: "relative", width: 500, height: 600, borderRadius: 48, background: "#4C1D95", boxShadow: "inset -26px -22px 0 rgba(28,16,8,.2), inset 10px 10px 0 rgba(255,255,255,.14)" }}>
          <div style={{ position: "absolute", left: 38, top: 38, width: 424, height: 146, borderRadius: 22, background: "#D9F2DC", boxShadow: "inset 0 10px 0 rgba(28,16,8,.12)" }}>
            <Khi den={hoi - 2}><div style={{ textAlign: "right", padding: "38px 24px 0", ...TO(72, "#14532D"), fontVariantNumeric: "tabular-nums" }}>{f < cong ? "0" : Math.round(muot(f, cong, cong + 14, 0, 2050) ) * 1000 === 0 ? "0" : (Math.round(muot(f, cong, cong + 14, 0, 2050)) * 1000).toLocaleString("vi-VN")}</div></Khi>
            <Khi tu={hoi}><div style={{ textAlign: "center", paddingTop: 8, ...TO(116, C.bad) }}>? ? ?</div></Khi>
          </div>
          {Array.from({ length: 16 }, (_, i) => { const nhan = Math.max(0, 1 - Math.abs(((f * 0.7 + i * 5) % 16) - 4) / 2) * (f < hoi ? 1 : 0), cot = i % 4, r = Math.floor(i / 4), ph = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ",", "=", "+"][i]; return <div key={i} style={{ position: "absolute", left: 38 + cot * 108, top: 212 + r * 90, width: 98, height: 76, borderRadius: 18, transform: `translateY(${nhan * 5}px)`, background: cot === 3 ? AMBER : "#EDE9FE", boxShadow: `inset 0 ${-10 + nhan * 6}px 0 rgba(28,16,8,.16)`, display: "grid", placeItems: "center", ...TO(48, cot === 3 ? "#fff" : "#4C1D95") }}>{ph}</div>; })}
        </div></Lac></Pop>
        <Ng at={6} x={1230} size={280} shirt={EMERALD} look="glasses" mood="neutral" moc={[[t1 + 10, "happy"]]} /><Ng at={10} x={1480} size={340} shirt={SLATE} look="curly" mood="neutral" moc={[[t1 + 18, "worried"]]} />
        <Bong at={w(b, 1, "khen")} x={1226} y={424} size={46} c={EMERALD}>Gói đẹp!</Bong><Bong at={w(b, 1, "chê")} x={1476} y={330} size={50} c={C.bad}>Giao chậm!</Bong>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* thả từng tờ vào ba rổ */}
      <Phase from={t2} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Đọc từng cái, <Acc>bỏ vào ba rổ</Acc></>} steps={[[w(b, 6, "phân"), <>…là <Acc>phân tích cảm xúc</Acc></>], [t6, <><Acc>Sentiment analysis</Acc></>]]} />
        <Ng at={t2} x={96} size={400} shirt={ROSE} look="long" mood="neutral" moc={[[t6, "happy"]]} />
        {[0, 1, 2].map((m) => { const nhay = -Math.max(0, Math.sin(((f - t6 - m * 7) / 14) * Math.PI)) * 34 * (f > t6 + m * 7 && f < t6 + m * 7 + 14 ? 1 : 0); return <React.Fragment key={m}>
          <Pop at={t2 + 3 + m * 4} kieu="moc" style={{ left: XR[m], top: DAT0 - 218, zIndex: 1 }}><RoSau c={MAUM[m]} w={400} /></Pop>
          <Pop at={s(b, 3 + m)} kieu="moc" style={{ left: XR[m] + 100, top: 262, zIndex: 1 }}><div style={{ transform: `translateY(${nhay}px)` }}><svg width={200} height={380} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={90} y={180} width={20} height={210} fill="#A8703A" /><rect x={101} y={180} width={9} height={210} fill="#1C1008" opacity={0.2} /></svg><div style={{ position: "relative" }}><Mat m={m as M} size={200} /></div></div></Pop>
          <Pop at={t2 + 3 + m * 4} kieu="moc" style={{ left: XR[m], top: DAT0 - 218, zIndex: 3 }}><RoTruoc c={MAUM[m]} w={400} ten={["vui", "bình thường", "bực"][m]} /></Pop>
        </React.Fragment>; })}
        {TUI.map((m, i) => { const j = TUI.slice(0, i).filter((q) => q === m).length, a = t2 + 16 + i * 11, x = XR[m] + 34 + (j % 3) * 98 + (j > 2 ? 44 : 0), y = DAT0 - 292 - (j > 2 ? 40 : (j % 3) * 7); return <Di key={i} a={a} b={a + 20} x0={250} y0={640} x1={x} y1={y} cong={110} xoay={-22} an z={2}><To w={138} c={pha(f, a + 8, KEM, ["#6EE7B7", "#B6C2D1", "#F87171"][m])} goc={[-9, 6, -4, 8][j % 4]} /></Di>; })}
      </Phase>
      {/* đọc tay rồi tới dây chuyền dán nhãn */}
      <Phase from={t7} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Ít thì <Acc>đọc tay</Acc></>} steps={[[t8, <>Nhiều thì <Acc>AI đọc, dán nhãn</Acc></>]]} />
        <Ng at={t7} x={90} size={420} shirt={ROSE} look="long" mood="neutral" moc={[[w(b, 7, "tay"), "happy"]]} />
        <Pop at={t7 + 2} kieu="xoay" style={{ left: 180, top: 666, zIndex: 3 }}><To w={240} /><Pop at={w(b, 7, "đọc")} kieu="xoay" style={{ left: 140, top: -46 }}><Mat m={0} size={120} /></Pop></Pop>
        <Ro at={t7} x={740} y={752 - 420} size={440} mood="blank" moc={[[t8, "ok"]]} />
        <Pop at={t7} kieu="moc" style={{ left: 1330, top: 330 }}><svg width={300} height={420} style={{ display: "block", overflow: "visible" }}><path d="M16 420 V30 M284 420 V30" stroke="#64748B" strokeWidth={26} /><path d="M24 420 V30 M292 420 V30" stroke="#1C1008" strokeWidth={9} opacity={0.18} /><rect x={-10} y={0} width={320} height={64} rx={20} fill="#64748B" /><path d="M10 15 H230" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /><g transform={`translate(0 ${ep * 78})`}><rect x={132} y={56} width={36} height={110} fill="#94A3B8" /><rect x={80} y={150} width={140} height={48} rx={14} fill={C.acc} /><path d="M80 182 H220 V184 a14 14 0 0 1 -14 14 H94 a14 14 0 0 1 -14 -14Z" fill="#1C1008" opacity={0.2} /></g></svg></Pop>
        <div style={{ position: "absolute", left: 560, top: 560, width: 1260, height: 190, overflow: "hidden", opacity: ti(f, t7), WebkitMaskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)", maskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)" }}>{Array.from({ length: 7 }, (_, i) => { const x = ((i * 252 + di) % 1764) - 180, k = Math.min(1, Math.max(0, (x + 75 - 922) / 34)), m = ([0, 2, 0, 1, 2, 0, 1] as M[])[i]; return <div key={i} style={{ position: "absolute", left: 0, top: 78, transform: `translateX(${x}px)` }}><To w={150} />{k > 0 && <div style={{ position: "absolute", left: 32, top: 4, transform: `scale(${1.5 - 0.5 * k})`, opacity: k }}><Mat m={m} size={88} /></div>}</div>; })}</div>
        <Pop at={t7} kieu="quet" style={{ left: 560, top: 742 }}><Bang w={1260} di={di} /></Pop>
      </Phase>
      {/* cột nhãn được đẩy vào sổ */}
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Bạn có <Acc>thêm một cột</Acc></>} steps={[[w(b, 9, "và"), <>…và cột đó <Acc c="#047857">đếm được</Acc></>]]} />
        <Pop at={t9} kieu="moc" style={{ left: 120, top: 236 }}><div style={{ position: "relative", width: 720, height: 600 }}>{[120, 580].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 540, width: 26, height: 60, background: "#8A5527" }} />)}<div style={{ position: "absolute", left: 0, top: 0, width: 720, height: 554, borderRadius: "26px 0 0 26px", background: "#fff", overflow: "hidden", boxShadow: "0 18px 40px -18px rgba(0,0,0,.35)" }}><div style={{ height: 94, background: SLATE, paddingLeft: 40, ...TO(56, "#fff"), lineHeight: "88px" }}>đánh giá</div>{hang.map((_, i) => <div key={i} style={{ position: "relative", height: 92, background: i % 2 ? "#F5F3F0" : "#fff" }}><div style={{ position: "absolute", left: 34, top: 12 }}><To w={96} /></div><div style={{ position: "absolute", left: 164, top: 24, width: [420, 340, 480, 380, 300][i], height: 16, borderRadius: 8, background: "#D3CCC4" }} /><div style={{ position: "absolute", left: 164, top: 54, width: [260, 400, 220, 330, 420][i], height: 16, borderRadius: 8, background: "#E5DFD8" }} /></div>)}</div></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${keo}px)` }}>
          <div style={{ position: "absolute", left: 846, top: 236, width: 280, height: 554, borderRadius: "0 26px 26px 0", background: "#EDE4FB", overflow: "hidden", opacity: ti(f, t9 + 3), boxShadow: "0 18px 40px -18px rgba(0,0,0,.35)" }}><div style={{ height: 94, background: C.acc, textAlign: "center", ...TO(56, "#fff"), lineHeight: "88px" }}>nhãn</div>{hang.map((m, i) => { const n = f - dem - i * 4; return <div key={i} style={{ position: "relative", height: 92, background: i % 2 ? "rgba(255,255,255,.45)" : undefined }}><div style={{ position: "absolute", left: 101, top: 7, transform: `scale(${1 + 0.24 * Math.max(0, Math.sin((Math.min(1, Math.max(0, n / 12))) * Math.PI))})` }}><Mat m={m} size={78} /></div></div>; })}</div>
          <Ro at={t9 + 2} x={1130} size={430} />
        </div>
        <Bong at={dem - 6} x={1216} y={262} size={76}><span style={{ display: "flex", alignItems: "center", gap: 14 }}>{([0, 1, 2] as M[]).map((m) => <React.Fragment key={m}><Mat m={m} size={78} /><span style={{ marginRight: m < 2 ? 26 : 0, color: MAUM[m] }}>{hang.filter((q) => q === m).length}</span></React.Fragment>)}</span></Bong>
        <Note top={862}>dữ liệu minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Đỏ đầy trước, doanh thu rớt sau ---------- */
const NEG = [12, 13, 13, 18];
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = w(b, 8, "rổ"), t9 = s(b, 9), t10 = s(b, 10);
  const at = [w(b, 2, "12"), w(b, 3, "hai"), w(b, 3, "ba"), w(b, 4, "18")], bay = muot(f, t1, t1 + 22, 0, 1), XC = (i: number) => 118 + i * 288;
  const tuan = [w(b, 7, "bỏ"), w(b, 7, "vài"), w(b, 7, "tuần"), w(b, 7, "sau")], di = muot(f, w(b, 7, "sau") - 2, t8 + 2, 0, 1240);
  const do0 = w(b, 8, "trước") - 6, doA = (i: number) => { const u = Math.min(1, Math.max(0, (f - do0 - i * 6) / 15)); return 63 * u * u; }, roi = do0 + 34, dung = muot(f, t9 + 4, t9 + 28, 0, 1), cot = 90 * (1 - nay(f, roi, 18)) * (1 - dung) - (f > t9 + 28 ? Math.sin((f - t9 - 28) / 3) * 2.4 * Math.max(0, 1 - (f - t9 - 28) / 24) : 0);
  const DAY: [number, number][] = [[20, 0], [128, 0], [236, 0], [70, 1], [182, 1], [40, 2], [150, 2], [226, 2], [96, 3], [190, 3]];
  return (
    <>
      {/* mỗi tờ đỏ là 1% */}
      <Phase from={0} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Một cái nhãn <Acc c={C.bad}>chẳng nói gì</Acc></>} steps={[[t5, <>…mà doanh thu <Acc c="#047857">vẫn đẹp</Acc></>], [at[3] - 6, <>Tháng 4: <Acc c={C.bad}>lời chê vọt lên</Acc></>], [t1, <><Acc>Đếm theo tháng</Acc> mới hay</>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${430 + (XC(0) + 14 - 430) * bay}px, ${430 + (746 - 430) * bay}px) scale(${1 - 0.61 * bay}, ${1 - 0.94 * bay})`, opacity: ti(f, 0) * muot(f, t1 + 16, t1 + 24, 1, 0) }}><div style={{ position: "relative" }}><To w={580} c="#F87171" /><div style={{ position: "absolute", left: 340, top: -70 }}><Mat m={2} size={280} /></div></div></div>
        {NEG.map((n, i) => { const cham = Math.max(0, Math.min(n, Math.floor((f - at[i]) / 1.1) + 1)); return <React.Fragment key={i}>
          <Pop at={t1 + 6 + i * 4} kieu="moc" style={{ left: XC(i), top: 768, width: 250 }}><div style={{ height: 68, borderRadius: "16px 16px 0 0", background: "#57504A", boxShadow: "inset 0 9px 0 rgba(255,255,255,.2)", textAlign: "center", ...TO(48, "#fff"), lineHeight: "66px" }}>tháng {i + 1}</div></Pop>
          {Array.from({ length: n }, (_, j) => <Roi key={j} at={at[i] + j * 1.1} x={XC(i) + 15 + ((j * 5) % 3) * 3 - 3} y={768 - 22 * (j + 1)} cao={64} d={9}><div style={{ width: 220, height: 20, borderRadius: 6, background: i === 3 && j > 12 ? "#B91C1C" : "#EF4444", boxShadow: "inset 0 -6px 0 rgba(28,16,8,.17), inset 0 4px 0 rgba(255,255,255,.35)" }} /></Roi>)}
          <div style={{ position: "absolute", left: XC(i) - 25, width: 300, top: 768 - 22 * n - 108, textAlign: "center", opacity: ti(f, at[i]), ...TO(i === 3 ? 100 : 84, i === 3 ? C.bad : C.ink), fontVariantNumeric: "tabular-nums" }}>{cham}%</div>
        </React.Fragment>; })}
        <Ng at={2} x={1500} size={320} shirt={ROSE} look="long" mood="blank" moc={[[t1, "neutral"], [at[3] + 8, "worried"], [t5 + 6, "happy"]]} />
        {Array.from({ length: 7 }, (_, i) => <Roi key={i} at={t5 + 4 + i * 3} x={1274 + (i % 2) * 8} y={DAT0 - 42 * (i + 1) - 2} cao={150}><ToTien w={236} /></Roi>)}
        <Note top={862} at={t1 + 6}>số minh hoạ · mỗi tờ đỏ là 1% số đánh giá trong tháng</Note>
      </Phase>
      {/* bực viết ngay, bỏ đi thì vài tuần sau */}
      <Phase from={t6} to={t8 - 1}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Khách bực: <Acc c={C.bad}>viết ngay</Acc></>} steps={[[t7, <>Bỏ đi: <Acc>vài tuần sau</Acc></>]]} />
        <Pop at={t6} kieu="moc" style={{ left: 104, top: DAT0 - 520 }}><Quan size={650} c={ROSE} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${di}px, ${-Math.abs(Math.sin(di / 62)) * 14}px)` }}><Ng at={t6 + 2} x={770} size={350} shirt="#8B5CF6" look="curly" mood="worried" moc={[[t7, "blank"]]} /></div>
        <Khi den={t7 + 6}><Bong at={w(b, 6, "viết") - 6} x={950} y={330} size={60} c={C.bad}>Giao chậm quá!</Bong></Khi>
        <Pop at={t6 + 4} kieu="treo" style={{ left: 1490, top: 236 }}><div style={{ position: "relative", width: 310, height: 270 }}><div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#fff", boxShadow: "0 18px 40px -18px rgba(0,0,0,.4), inset 0 -12px 0 rgba(28,16,8,.06)" }} />{["hôm<br/>nay", "tuần<br/>1", "tuần<br/>2", "tuần<br/>3"].map((t, i) => <Khi key={t} tu={i ? tuan[i] - 4 : undefined} den={i < 3 ? tuan[i + 1] + 2 : undefined} d={5}><div style={{ position: "absolute", left: 0, right: 0, top: 86, textAlign: "center", ...TO(78, i ? C.acc : C.bad), lineHeight: 1.02 }} dangerouslySetInnerHTML={{ __html: t }} /></Khi>)}<div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 70, borderRadius: "30px 30px 0 0", background: C.acc, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.15)" }} />{[70, 222].map((x) => <div key={x} style={{ position: "absolute", left: x, top: -20, width: 18, height: 54, borderRadius: 9, background: "#A8A29E" }} />)}</div></Pop>
      </Phase>
      {/* rổ đỏ tràn, đẩy hàng domino, cột doanh thu đổ sau cùng */}
      <Phase from={t8} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Rổ đỏ thường <Acc c={C.bad}>đầy trước</Acc>…</>} steps={[[t9, <>Không phải <Acc>lúc nào cũng vậy</Acc></>], [w(b, 8, "doanh"), <>…doanh thu <Acc c="#047857">rớt sau</Acc></>]]} />
        <Pop at={t8} kieu="moc" style={{ left: 104, top: DAT0 - 218, zIndex: 1 }}><RoSau c={RED} w={400} /></Pop>
        {DAY.map(([x, r], i) => <Roi key={i} at={t8 - 1 + i * 2} x={104 + x} y={DAT0 - 286 - r * 48} cao={i < 3 ? 60 : 150 - r * 20} z={2} d={10}><To w={132} c={i % 2 ? "#F87171" : "#EF6A6A"} goc={[-8, 5, -3, 9, -6][i % 5]} /></Roi>)}
        <Di a={do0 - 12} b={do0 + 1} x0={330} y0={420} x1={486} y1={650} cong={40} xoay={40} an z={3}><To w={112} c="#F87171" goc={30} /></Di>
        <Pop at={t8} kieu="moc" style={{ left: 104, top: DAT0 - 218, zIndex: 3 }}><RoTruoc c={RED} w={400} ten="bực" /></Pop>
        {[0, 1, 2, 3, 4].map((i) => <Pop key={i} at={t8 + 2 + i * 3} kieu="moc" style={{ left: 612 + i * 118, top: DAT0 - 262 }}><div style={{ width: 44, height: 262, borderRadius: 10, background: ["#F87171", "#FB923C", "#FBBF24", "#A3B8CC", "#7DD3B0"][i], boxShadow: "inset -13px 0 0 rgba(28,16,8,.16), inset 8px 8px 0 rgba(255,255,255,.3)", transform: `rotate(${doA(i)}deg)`, transformOrigin: "100% 100%" }} /></Pop>)}
        <Pop at={t8 + 14} kieu="moc" style={{ left: 1216, top: DAT0 - 470 }}><div style={{ position: "relative", width: 150, height: 470, borderRadius: 22, background: EMERALD, boxShadow: "inset -30px 0 0 rgba(28,16,8,.15), inset 11px 11px 0 rgba(255,255,255,.28)", transform: `rotate(${cot}deg)`, transformOrigin: "100% 100%" }}><div style={{ position: "absolute", left: 64, top: 235, transform: "translate(-50%, -50%) rotate(-90deg)", whiteSpace: "nowrap", ...TO(88, "#fff") }}>doanh thu</div></div></Pop>
        <Khi tu={do0 + 8} den={t9 + 4}><div style={{ position: "absolute", left: 640, top: 400, width: 520, textAlign: "center", ...TO(68, C.ink2) }}>vài tuần</div><Ten at={do0 + 8} d="M660 510 H1130" c="#78716C" net={13} /></Khi>
      </Phase>
      {/* không hỏi vì sao: lời chê thành rác */}
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={84} base={<>Đỏ tăng…</>} steps={[[w(b, 10, "phí"), <>…thì <Acc c={C.bad}>phí quá</Acc></>], [w(b, 10, "mà"), <>Đỏ tăng mà <Acc c={C.bad}>không ai hỏi vì sao</Acc></>]]} />
        <Ng at={t10} x={100} size={430} shirt={ROSE} look="long" mood="blank" moc={[[w(b, 10, "phí"), "worried"]]} />
        <Pop at={t10} kieu="moc" style={{ left: 640, top: DAT0 - 262, zIndex: 1 }}><RoSau c={RED} w={480} /></Pop>
        {Array.from({ length: 12 }, (_, i) => { const a = w(b, 10, "không") + (11 - i) * 5, x = 664 + (i % 4) * 104 + (Math.floor(i / 4) % 2) * 30, y = DAT0 - 340 - Math.floor(i / 4) * 44; return f < a ? <Roi key={i} at={t10 + i * 1.4} x={x} y={y} cao={90} z={2} d={9}><To w={136} c="#F87171" goc={[-7, 5, -4, 8][i % 4]} /></Roi> : f < a + 24 ? <div key={i} style={{ position: "absolute", inset: 0, zIndex: 4, opacity: muot(f, a + 18, a + 23, 1, 0) }}><Di a={a} b={a + 23} x0={x} y0={y} x1={1510} y1={510} cong={90} xoay={30}><To w={136} c="#F87171" goc={[-7, 5, -4, 8][i % 4]} /></Di></div> : null; }).reverse()}
        <Pop at={t10} kieu="moc" style={{ left: 640, top: DAT0 - 262, zIndex: 3 }}><RoTruoc c={RED} w={480} ten="bực" /></Pop>
        <Pop at={t10 + 6} kieu="moc" style={{ left: 1390, top: DAT0 - 400, zIndex: 3 }}><ThungRac size={350} mo={muot(f, w(b, 10, "mà"), w(b, 10, "không") + 4, 0, 1)} /></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Chê cái gì: xếp hàng nghi phạm ---------- */
const NHOM: [number, string, number, number][] = [[38, "giao chậm", 0, 0], [6, "kem", 0, 980], [6, "trả lời tin", 0, 1290], [4, "khác", 0, 1600]];
const Ghep: React.FC<{ c: string; loi?: boolean; children?: React.ReactNode }> = ({ c, loi, children }) => { const d = loi ? "M26 0 H494 a26 26 0 0 1 26 26 V474 a26 26 0 0 1 -26 26 H0 V322 a78 78 0 1 0 0 -144 V0Z" : "M26 0 H520 V178 a78 78 0 1 1 0 144 V500 H26 a26 26 0 0 1 -26 -26 V26 a26 26 0 0 1 26 -26Z"; return <div style={{ position: "relative", width: 520, height: 500 }}><svg width={520} height={500} style={{ display: "block", overflow: "visible" }}><path d={d} fill={c} /><path d={loi ? "M0 440 H520 V474 a26 26 0 0 1 -26 26 H0Z" : "M0 440 H520 V500 H26 a26 26 0 0 1 -26 -26Z"} fill="#1C1008" opacity={0.14} /><path d="M40 24 H420" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.4} /></svg><div style={{ position: "absolute", inset: 0 }}>{children}</div></div>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), xep = w(b, 4, "xếp"), sau = w(b, 6, "sáu");
  const roi = muot(f, t8 - 4, t8 + 16, 0, 1), BX = 300 + 1130 * roi, BR = 200 + 170 * roi, cat = 0.5 + 0.5 * Math.sin(f / 4);
  const cho: { x: number; y: number }[] = []; NHOM.forEach(([n], g) => { for (let j = 0; j < n; j++) cho.push(g === 0 ? { x: 138 + (j % 8) * 47, y: 500 - Math.floor(j / 8) * 36 } : { x: NHOM[g][3] - 76 + (j % 3) * 52, y: 600 - Math.floor(j / 3) * 38 }); });
  return (
    <>
      {/* hai mảnh ghép */}
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Biết đỏ tăng: mới <Acc c={C.bad}>một nửa</Acc></>} steps={[[t1, <>Nửa kia: họ <Acc>chê cái gì?</Acc></>]]} />
        <Ng at={0} x={96} size={420} shirt={ROSE} look="long" mood="neutral" />
        <svg width={530} height={510} style={{ position: "absolute", left: 1192, top: DAT0 - 503, overflow: "visible", opacity: ti(f, 8) * muot(f, t1 + 4, t1 + 16, 1, 0) }}><path d="M26 3 H494 a26 26 0 0 1 26 26 V474 a26 26 0 0 1 -26 26 H0 V322 a78 78 0 1 0 0 -144 V3Z" fill="#EEEAF5" stroke="#B7A8D6" strokeWidth={7} strokeDasharray="24 18" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translateX(${340 * nay(f, t1 + 2, 16)}px)`, opacity: ti(f, t1) }}><div style={{ position: "absolute", left: 1192, top: DAT0 - 500 }}><Ghep c={C.acc} loi><div style={{ textAlign: "center", paddingTop: 40, paddingLeft: 70, ...TO(360, "#fff") }}>?</div></Ghep></div></div>
        <Pop at={3} kieu="roi" dist={300} style={{ left: 660, top: DAT0 - 500, zIndex: 2 }}><Ghep c={RED}><div style={{ textAlign: "center", paddingTop: 48, ...TO(92, "#fff") }}>đỏ tăng</div><svg width={360} height={280} viewBox="0 0 360 280" style={{ position: "absolute", left: 76, top: 176 }}>{[70, 110, 90, 220].map((h, i) => <rect key={i} x={10 + i * 88} y={260 - h * ti(f, 8 + i * 5, 14)} width={66} height={h * ti(f, 8 + i * 5, 14)} rx={10} fill="#fff" opacity={i === 3 ? 1 : 0.55} />)}</svg></Ghep></Pop>
      </Phase>
      {/* hũ kem bị soi đèn */}
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Chị đoán: <Acc c={C.bad}>tại lô kem mới</Acc></>} steps={[[t3, <>…tính <Acc c={C.bad}>đổi nhà cung cấp</Acc></>]]} />
        <Ng at={t2} x={96} size={430} shirt={ROSE} look="long" mood="worried" />
        <Pop at={t2} kieu="moc" style={{ left: 600, top: 236 }}><div style={{ position: "relative", width: 700, height: 600, borderRadius: "28px 28px 0 0", background: "#4B4668", overflow: "hidden" }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 120 + i * 120, height: 5, background: "#fff", opacity: 0.16 }} />)}<svg width={700} height={600} style={{ position: "absolute", left: 0, top: 0 }}><path d="M314 74 L80 600 H620 L386 74Z" fill="#FDE68A" opacity={0.32 * ti(f, w(b, 2, "chắc") - 8) + 0.06} /><path d="M350 0 V30" stroke="#A8A29E" strokeWidth={10} /><path d="M290 84 Q296 26 350 26 Q404 26 410 84Z" fill="#94A3B8" /><path d="M362 27 Q404 30 410 84 H374Z" fill="#1C1008" opacity={0.2} /></svg></div></Pop>
        <Pop at={t2 + 4} kieu="moc" style={{ left: 800, top: 700 }}><Ghe w={300} h={DAT0 - 700} /></Pop>
        <Pop at={w(b, 2, "đoán")} kieu="roi" dist={200} style={{ left: 805, top: 418, clipPath: "none" }}><div style={{ transform: `rotate(${Math.sin(f / 2.4) * 1.3 * ti(f, w(b, 2, "chắc"))}deg)`, transformOrigin: "50% 100%" }}><Hu size={290} /></div></Pop>
        <Pop at={t2 + 8} kieu="moc" style={{ left: 1390, top: 372 }}><Giay w={380} h={464}><div style={{ ...TO(54), lineHeight: 1.08, textAlign: "center" }}>nhà<br />cung cấp</div>{[0, 1, 2, 3].map((i) => <div key={i} style={{ height: 13, borderRadius: 7, background: "#E2DCD4", marginTop: 26, width: `${[100, 84, 94, 60][i]}%` }} />)}<svg width={150} height={70} viewBox="0 0 150 70" style={{ position: "absolute", right: 34, bottom: 24 }}><path d="M6 50 Q30 0 40 40 T74 34 T104 40 T144 22" fill="none" stroke="#1D4ED8" strokeWidth={7} strokeLinecap="round" /></svg></Giay></Pop>
        <Khi tu={t3 - 2}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${muot(f, t3 - 2, t3 + 18, 1880, 1610)}px, 520px)` }}><Keo k={cat} /></div></Khi>
      </Phase>
      {/* 54 tờ chê bay về đúng nhóm */}
      <Phase from={t4} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<><Acc c={C.bad}>54 lời chê</Acc>, xếp theo chủ đề</>} steps={[[t6, <>Kem chỉ có <Acc>6</Acc></>], [t5, <>38 cái là <Acc c={C.bad}>giao chậm</Acc></>]]} />
        <Pop at={xep} kieu="moc" style={{ left: 112, top: DAT0 - 313 }}><XeTai size={620} c={RED} /></Pop>
        <Pop at={xep + 4} kieu="moc" style={{ left: 885, top: DAT0 - 190 }}><Hu size={192} /></Pop>
        <Pop at={xep + 8} kieu="moc" style={{ left: 1222, top: DAT0 - 192 }}><svg width={136} height={192} viewBox="0 0 136 192"><rect width={136} height={192} rx={24} fill="#292524" /><rect x={10} y={12} width={116} height={168} rx={15} fill="#E0F2FE" /><path d="M24 40 H92 a12 12 0 0 1 12 12 V74 a12 12 0 0 1 -12 12 H48 L32 102 V86 H24 a6 6 0 0 1 -6 -6 V46 a6 6 0 0 1 6 -6Z" fill={SKY} /><path d="M36 63 H86" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeDasharray="1 24" /><path d="M46 122 H108 V150 H46Z" fill="#fff" /></svg></Pop>
        <Pop at={xep + 12} kieu="moc" style={{ left: 1505, top: DAT0 - 152 }}><Thung size={190} /></Pop>
        {cho.map((p, i) => { const q = (i * 23) % 54, a = xep + 4 + q * 0.75, x0 = 130 + ((i * 397) % 1620), y0 = 250 + ((i * 211) % 500), k = muot(f, a, a + 22, 0, 1), g0 = ((i * 37) % 70) - 35, at = t4 - 2 + (i % 9), W = 78 - 34 * k; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, at, 5), transform: `translate(${x0 + (p.x - x0) * k}px, ${y0 + (p.y - y0) * k - Math.sin(k * Math.PI) * 30}px) rotate(${g0 * (1 - k)}deg) scale(${W / 78})`, transformOrigin: "0 0" }}><To w={78} c={i < 38 ? "#EF4444" : "#F59AA0"} /></div>; })}
        <Chu at={t5} x={672} y={300} w={320} size={200} c={C.bad}>38</Chu><Chu at={t5 + 8} x={690} y={500} w={360} size={60} c={C.bad}>giao chậm</Chu>
        {[1, 2, 3].map((g) => <React.Fragment key={g}><Chu at={xep + 14 + g * 4} x={NHOM[g][3]} y={366} w={320} size={52} c={C.ink2}>{NHOM[g][1]}</Chu><Chu at={g === 1 ? sau : t5 + 10 + g * 4} x={NHOM[g][3]} y={424} w={200} size={104} c={g === 1 ? "#BE185D" : C.ink2}>{NHOM[g][0]}</Chu></React.Fragment>)}
        <Note top={862}>số minh hoạ · mỗi tờ là một lời chê</Note>
      </Phase>
      {/* đèn soi rời hũ kem, chuyển sang xe giao hàng */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <svg width={1920} height={DAT0} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t7) }}><path d={`M790 262 L${BX - BR} ${DAT0} H${BX + BR} L850 262Z`} fill="#FBBF24" opacity={0.33} /><path d="M820 214 V240" stroke="#78716C" strokeWidth={12} /><g transform={`rotate(${28 - 60 * roi} 820 236)`}><path d="M760 300 Q766 234 820 234 Q874 234 880 300Z" fill="#64748B" /><path d="M834 235 Q874 240 880 300 H846Z" fill="#1C1008" opacity={0.2} /></g></svg>
        <Dau0 at={t7} size={84} base={<>Kem <Acc c="#047857">không có lỗi</Acc></>} steps={[[t9, <><Acc c={C.bad}>Suýt nữa</Acc> thì đổi nhầm</>], [t8, <>Lỗi ở <Acc c={C.bad}>khâu giao hàng</Acc></>]]} />
        <Pop at={t7} kieu="moc" style={{ left: 150, top: 700 }}><Ghe w={300} h={DAT0 - 700} /></Pop>
        <Pop at={t7} kieu="moc" style={{ left: 150, top: 410 }}><div style={{ transform: `translateY(${-Math.abs(Math.sin((f - t7) / 5)) * 24 * muot(f, t7 + 10, t7 + 40, 1, 0)}px)` }}><Hu size={300} vui={ti(f, t7 + 2)} /></div></Pop>
        <Dau at={w(b, 7, "không")} x={96} y={718} size={62} c={C.ok} goc={-5}>KHÔNG CÓ LỖI</Dau>
        <Ng at={t7 + 6} x={600} size={350} shirt={ROSE} look="long" mood="worried" moc={[[t9 + 8, "happy"]]} />
        <Pop at={t7 + 2} kieu="moc" style={{ left: 1050, top: DAT0 - 384 }}><div style={{ filter: `brightness(${0.45 + 0.55 * roi})`, transform: `translateX(${Math.sin(f / 1.7) * 2.5 * roi}px)` }}><XeTai size={760} c={RED} /></div></Pop>
        {[0, 1, 2, 3].map((i) => <Pop key={i} at={w(b, 8, "khâu") + i * 5} kieu="xoay" style={{ left: 1090 + i * 108, top: 494 + (i % 2) * 40, zIndex: 3 }}><To w={122} c="#EF4444" goc={[-8, 6, -5, 9][i]} /></Pop>)}
      </Phase>
    </>
  );
};
/** kéo mở/khép, mũi hướng sang trái */
const Keo: React.FC<{ k: number }> = ({ k }) => <svg width={300} height={220} viewBox="0 0 300 220" style={{ display: "block", overflow: "visible" }}>{[1, -1].map((d) => <g key={d} transform={`rotate(${d * (4 + 15 * k)} 150 110)`}><path d={`M150 ${110 - d * 13} L4 ${110} L150 ${110 + d * 11}Z`} fill={d > 0 ? "#CBD5E1" : "#94A3B8"} /><path d="M146 110 L196 110" stroke="#94A3B8" strokeWidth={22} /><ellipse cx={240} cy={110 - d * 26} rx={48} ry={32} fill="none" stroke={C.acc} strokeWidth={20} /></g>)}<circle cx={150} cy={110} r={10} fill="#44403C" /></svg>;

/* ---------- 04. Máy hay nhầm ---------- */
const OcSen: React.FC<{ w?: number; f: number }> = ({ w: W = 400, f }) => { const g = Math.sin(f / 9) * 5; return <svg width={W} height={W * 0.62} viewBox="0 0 400 248" style={{ display: "block", overflow: "visible" }}><ellipse cx={200} cy={242} rx={186} ry={7} fill="#1C1008" opacity={0.13} /><path d={`M${8 - g} 240 Q${40 - g} 206 110 208 H266 Q292 206 296 160 Q298 116 334 114 Q374 116 372 158 Q368 240 306 240Z`} fill="#F2B872" /><path d={`M${8 - g} 240 Q60 222 150 226 H306 Q356 222 370 176 Q364 240 306 240Z`} fill="#1C1008" opacity={0.13} /><path d={`M326 120 L${312 + g} 66 M350 120 L${362 + g} 64`} stroke="#F2B872" strokeWidth={12} strokeLinecap="round" /><circle cx={312 + g} cy={60} r={13} fill="#292524" /><circle cx={362 + g} cy={58} r={13} fill="#292524" /><circle cx={316 + g} cy={56} r={4} fill="#fff" /><circle cx={366 + g} cy={54} r={4} fill="#fff" /><path d="M336 168 Q350 178 362 166" stroke="#7C4A1E" strokeWidth={6} strokeLinecap="round" fill="none" /><g transform={`rotate(${g * 0.3} 170 208)`}><rect x={76} y={48} width={190} height={164} rx={14} fill="#D9A066" /><path d="M220 48 H252 a14 14 0 0 1 14 14 V198 a14 14 0 0 1 -14 14 H220Z" fill="#1C1008" opacity={0.15} /><rect x={150} y={48} width={36} height={164} fill="#F1D9B4" /><path d="M90 62 H138" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /></g></svg>; };
const TIENG = ["ma", "má", "mà", "mả", "mã", "mạ"];
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), nhanh = w(b, 3, "nhanh"), tuong = w(b, 3, "tưởng"), khen = w(b, 5, "khen"), nguy = w(b, 6, "nguy"), ba = w(b, 8, "13"), tam = w(b, 8, "18"), boc = w(b, 9, "bốc"), xem = w(b, 9, "xem");
  const v = 18 * swing(f, t7 + 4, 11, 70) + 1.7 * Math.sin(f / 7) * ti(f, w(b, 7, "lệch") - 6, 12) * muot(f, t8, ba - 20, 1, 0) - 5 * muot(f, ba - 22, ba + 4, 0, 1) + 5 * swing(f, tam, 11, 90), GOC = (x: number) => -120 + x * 9.6, P = (x: number, r: number): [number, number] => [960 + r * Math.sin((GOC(x) * Math.PI) / 180), 516 - r * Math.cos((GOC(x) * Math.PI) / 180)], cung = (a: number, c: number, r: number) => `M${P(a, r).join(" ")} A${r} ${r} 0 0 1 ${P(c, r).join(" ")}`;
  const lup = muot(f, xem, xem + 34, 0, 5), LX = (i: number) => 772 + (i % 3) * 212, LY = (i: number) => 304 + Math.floor(i / 3) * 240;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Đừng tin máy <Acc c={C.bad}>tuyệt đối</Acc></>} steps={[[t3, <>Máy thấy chữ <Acc c="#047857">“nhanh”</Acc>, tưởng khen</>], [t2, <>Khen, hay <Acc c={C.bad}>nói mỉa?</Acc></>], [t1, <>Tiếng Việt <Acc>khó lắm</Acc></>]]} />
        <Ro at={0} x={1370} size={450} moc={[[t1 + 8, "blank"], [nhanh, "ok"]]} />
        <Khi den={t1 + 2} d={9}><Bong at={8} x={1050} y={270} size={68} duoi="phai">Tôi luôn đúng!</Bong></Khi>
        <Khi den={t2 + 4} d={9}><Ng at={0} x={100} size={430} shirt={ROSE} look="long" mood="neutral" moc={[[t1, "worried"]]} />
          {TIENG.map((t, i) => <Roi key={t} at={t1 - 4 + i * 4} x={600 + (i % 3) * 236} y={DAT0 - 196 * (Math.floor(i / 3) + 1)} cao={Math.floor(i / 3) ? 160 : 330}><div style={{ width: 226, height: 190, borderRadius: 30, background: [SKY, AMBER, ROSE, EMERALD, C.acc, "#0D9488"][i], boxShadow: "inset 0 -24px 0 rgba(28,16,8,.15), inset 0 9px 0 rgba(255,255,255,.28)", textAlign: "center", ...TO(104, "#fff"), lineHeight: "164px" }}>{t}</div></Roi>)}</Khi>
        <Khi tu={t2}><Ng at={t2} x={100} size={420} shirt={SLATE} look="curly" mood="blank" moc={[[tuong, "worried"]]} />
          <Bong at={t2} x={330} y={236} size={70} c={C.ink}>Giao đúng 10 ngày,<br /><span style={{ background: `rgba(253,224,71,${0.95 * ti(f, nhanh)})`, borderRadius: 14, padding: "0 12px", marginLeft: -12 }}>nhanh</span> ghê!</Bong>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, t2, t4 + 20, 560, 760)}px)`, opacity: ti(f, t2 + 6) }}><div style={{ position: "absolute", left: 0, top: DAT0 - 262 }}><OcSen w={420} f={f} /></div></div></Khi>
        <Bong at={tuong} x={1230} y={258} size={72} c={EMERALD} duoi="phai"><span style={{ display: "flex", alignItems: "center", gap: 20 }}><Mat m={0} size={88} />Khen!</span></Bong>
      </Phase>
      {/* cùng một câu, hai căn phòng */}
      <Phase from={t4} to={t7 - 2}>
        <Dau0 at={t4} size={92} base={<>“Cay quá!”</>} steps={[[t6, <>Kem dưỡng da: <Acc c={C.bad}>nguy</Acc></>], [t5, <>Quán mì cay: <Acc c="#047857">là khen</Acc></>]]} />
        {[0, 1].map((i) => { return <div key={i} style={{ position: "absolute", left: 100 + i * 880, top: 236, width: 840, height: 600, borderRadius: 34, overflow: "hidden", opacity: ti(f, t4) }}>
          <div style={{ position: "absolute", inset: 0, background: i ? "#CFE8F7" : "#FBD9B5" }} />
          {i ? <><div style={{ position: "absolute", left: 40, top: 200, width: 330, height: 330, borderRadius: "50%", background: "#F3FAFE", border: "16px solid #8FB9D2", boxSizing: "border-box" }} /><svg width={330} height={330} style={{ position: "absolute", left: 40, top: 200 }}><path d="M90 210 L200 90 M130 236 L236 120" stroke="#fff" strokeWidth={18} strokeLinecap="round" /></svg></> : [0, 1, 2, 3].map((k) => <svg key={k} width={90} height={150} style={{ position: "absolute", left: 40 + k * 226, top: 0, transform: `rotate(${Math.sin(f / 16 + k) * 3}deg)`, transformOrigin: "50% 0" }}><path d="M45 0 V26" stroke="#7C2D12" strokeWidth={6} /><ellipse cx={45} cy={70} rx={42} ry={44} fill="#EF4444" /><path d="M58 28 A42 44 0 0 1 58 112 Q78 70 58 28Z" fill="#1C1008" opacity={0.18} /><rect x={27} y={20} width={36} height={12} rx={5} fill="#FBBF24" /><rect x={27} y={108} width={36} height={12} rx={5} fill="#FBBF24" /></svg>)}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 92, background: i ? "#7FA9C4" : "#A8562B", boxShadow: "inset 0 14px 0 rgba(255,255,255,.22)", zIndex: 3 }} />
        </div>; })}
        <Ng at={t4} x={140} y={756 - 390} size={390} shirt="#0D9488" look="bun" mood="neutral" moc={[[t5 + 6, "happy"]]} /><Ng at={t4 + 3} x={1390} y={756 - 390} size={390} shirt={C.acc} look="bob" mood="neutral" moc={[[t6 + 6, "worried"]]} />
        <svg width={390} height={390} viewBox="0 0 100 100" style={{ position: "absolute", left: 1390, top: 366, opacity: 0.8 * ti(f, t6 + 8, 16) }}>{[[40, 45, 4.6], [60, 44, 5], [45, 52, 2.6], [57, 52, 2.2], [50, 30.500, 3.4]].map(([x, y, r]) => <circle key={`${x}`} cx={x} cy={y} r={r} fill="#EF4444" opacity={0.6} />)}</svg>
        <Pop at={t4 + 2} kieu="moc" style={{ left: 530, top: 500 }}><TomMi w={380} f={f} /></Pop><Pop at={t4 + 5} kieu="moc" style={{ left: 1040, top: 482 }}><Hu size={280} vui={0} /></Pop>
        <Bong at={t4 + 4} x={500} y={350} size={62}>Cay quá!</Bong><Bong at={t4 + 7} x={1090} y={300} size={62} duoi="phai">Cay quá!</Bong>
        <Dau at={khen} x={560} y={640} size={96} c={C.ok} goc={-7}>KHEN</Dau><Dau at={nguy} x={1030} y={664} size={84} goc={6}>NGUY</Dau>
        <Chu at={t5} x={300} y={752} w={420} size={56} c="#fff">quán mì cay</Chu><Chu at={t6} x={1590} y={752} w={440} size={56} c="#fff">kem dưỡng da</Chu>
      </Phase>
      {/* cùng một cái cân */}
      <Phase from={t7} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>18% có thể <Acc c={C.bad}>lệch vài điểm</Acc></>} steps={[[w(b, 8, "chiều"), <>…<Acc c="#047857">chiều đi lên</Acc> thì đáng tin hơn</>], [t8, <>Nhưng <Acc>cùng một cái cân</Acc></>]]} />
        <Pop at={t7} kieu="moc" style={{ left: 100, top: 790 }}><svg width={960} height={46} style={{ display: "block", overflow: "visible" }}><rect width={560} height={30} rx={12} fill="#94A3B8" /><path d="M10 9 H540" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /><rect x={20} y={26} width={1010} height={20} rx={8} fill="#57504A" /></svg></Pop>
        <Pop at={t7} kieu="moc" style={{ left: 660, top: 226 }}><svg width={600} height={600} style={{ display: "block", overflow: "visible" }}><path d="M240 440 H360 L376 588 H224Z" fill="#57504A" /><path d="M310 440 H360 L376 588 H320Z" fill="#1C1008" opacity={0.2} /></svg></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ti(f, t7) }}>
          <circle cx={960} cy={516} r={290} fill={SLATE} /><path d="M960 226 A290 290 0 0 1 960 806 A320 320 0 0 0 960 226Z" fill="#1C1008" opacity={0.17} /><circle cx={960} cy={516} r={254} fill="#fff" />
          <path d={cung(16, 20, 206)} fill="none" stroke="#FCA5A5" strokeWidth={92} opacity={ti(f, w(b, 7, "lệch") - 4, 12) * muot(f, t8 + 4, t8 + 18, 1, 0)} />
          {Array.from({ length: 26 }, (_, i) => { const [x1, y1] = P(i, 246), [x2, y2] = P(i, i % 5 ? 228 : 214); return <path key={i} d={`M${x1} ${y1} L${x2} ${y2}`} stroke={i % 5 ? "#C7C2BC" : "#57504A"} strokeWidth={i % 5 ? 4 : 8} strokeLinecap="round" />; })}
          {[0, 5, 10, 15, 20, 25].map((q) => <text key={q} x={P(q, 178)[0]} y={P(q, 178)[1] + 16} textAnchor="middle" style={{ font: `700 46px ${DISPLAY}` }} fill="#57504A">{q}</text>)}
          <circle cx={P(13, 272)[0]} cy={P(13, 272)[1]} r={15} fill="#C4B5FD" opacity={ti(f, ba + 4)} />
          {f > tam && <path d={cung(13.4, 13.4 + 4.3 * muot(f, tam, tam + 18, 0.02, 1), 270)} fill="none" stroke="#34D399" strokeWidth={26} strokeLinecap="round" />}
          <g transform={`rotate(${GOC(v)} 960 516)`}><path d="M946 556 L960 300 L974 556Z" fill={RED} /><path d="M960 300 L974 556 H960Z" fill="#1C1008" opacity={0.2} /></g><circle cx={960} cy={516} r={26} fill="#292524" /><text x={960} y={664} textAnchor="middle" style={{ font: `800 56px ${DISPLAY}` }} fill="#57504A">% chê</text>
        </svg>
        <Pop at={t7 + 2} kieu="moc" style={{ left: 150, top: 790 - 250, zIndex: 1 }}><RoSau c={RED} w={460} /></Pop>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const them = i > 4, x = 168 + (i % 4) * 100 + (i > 3 ? 40 : 0), y = 474 - (i > 3 ? 46 : 0), k = them ? muot(f, ba - 26 + (i - 5) * 4, ba - 8 + (i - 5) * 4, 0, 1) - muot(f, tam - 8 + (i - 5) * 4, tam + 10 + (i - 5) * 4, 0, 1) : 0; return <Roi key={i} at={t7 + 4 + i * 2} x={x} y={y} cao={90} z={2} d={9}><div style={{ transform: `translate(${-k * 60}px, ${-k * 150}px) rotate(${-k * 30}deg)`, opacity: 1 - k }}><To w={134} c="#F87171" goc={[-7, 5, -4, 8][i % 4]} /></div></Roi>; })}
        <Pop at={t7 + 2} kieu="moc" style={{ left: 150, top: 790 - 250, zIndex: 3 }}><RoTruoc c={RED} w={460} ten="bực" /></Pop>
        <Khi den={ba - 2}><Chu at={w(b, 7, "18")} x={1550} y={330} w={520} size={190} c={C.bad}>18%</Chu><Chu at={w(b, 7, "lệch")} x={1550} y={560} w={520} size={76} c={C.ink2}>± vài điểm</Chu></Khi>
        <Chu at={ba} x={1550} y={630} w={520} size={150} c={C.acc}>13%</Chu><Ten at={tam - 2} d="M1550 612 V470" c={C.ok} net={20} /><Chu at={tam} x={1550} y={260} w={520} size={180} c={C.bad}>18%</Chu>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* lồng quay: bốc mẫu ra soát */}
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Mỗi tháng, <Acc>bốc 20–30 cái</Acc></>} steps={[[xem, <>Máy dán nhãn <Acc c="#047857">đúng không?</Acc></>], [w(b, 9, "tự"), <>…ra <Acc>tự đọc</Acc></>]]} />
        <Pop at={t9} kieu="moc" style={{ left: 104, top: 240 }}><svg width={560} height={596} style={{ display: "block", overflow: "visible" }}><path d="M280 270 L90 590 M280 270 L470 590" stroke="#57504A" strokeWidth={30} strokeLinecap="round" /><rect x={40} y={566} width={480} height={30} rx={12} fill="#57504A" /><circle cx={280} cy={264} r={248} fill="#DCEBF7" /><circle cx={280} cy={264} r={248} fill="none" stroke="#7FA9C4" strokeWidth={16} /><g transform={`rotate(${(f - t9) * 3.2} 280 264)`}>{[0, 60, 120].map((a) => <path key={a} d="M280 24 V504" transform={`rotate(${a} 280 264)`} stroke="#7FA9C4" strokeWidth={7} opacity={0.55} />)}</g></svg></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t9) }}>{Array.from({ length: 14 }, (_, i) => { const a = ((f - t9) * 3.2 + i * 26) * (Math.PI / 180), r = 70 + ((i * 53) % 120); return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${384 + Math.cos(a) * r - 45}px, ${504 + Math.sin(a) * r - 32}px) rotate(${(f - t9) * 3.2 + i * 40}deg)` }}><To w={94} c={["#6EE7B7", "#B6C2D1", "#F87171"][i % 3]} /></div>; })}</div>
        <Pop at={t9 + 2} kieu="moc" style={{ left: 734, top: 250 }}><div style={{ position: "relative", width: 680, height: 586 }}>{[90, 560].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 500, width: 28, height: 86, background: "#8A5527" }} />)}<div style={{ position: "absolute", left: 0, top: 0, width: 680, height: 516, boxSizing: "border-box", borderRadius: 28, background: "#4F7F6E", border: "16px solid #B7793C" }} /></div></Pop>
        {([0, 2, 0, 1, 0, 2] as M[]).map((m, i) => { const a = boc + i * 8, ck = xem + 4 + i * 6.6, sai = i === 4; return <React.Fragment key={i}><Di a={a} b={a + 20} x0={560} y0={470} x1={LX(i)} y1={LY(i)} cong={60} xoay={20} an z={3}><div style={{ position: "relative" }}><To w={186} /><div style={{ position: "absolute", left: 106, top: 52 }}><Mat m={m} size={92} />{sai && <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, ck + 10) }}><Mat m={2} size={92} /></div>}</div></div></Di>
          <Pop at={ck} kieu="xoay" style={{ left: LX(i) + 6, top: LY(i) + 122, zIndex: 4 }}><svg width={86} height={86} viewBox="-6 -6 98 88"><circle cx={43} cy={38} r={44} fill="#fff" /><path transform="translate(9 8) scale(.8)" d={sai ? "M18 14 L66 62 M66 14 L18 62" : "M12 40 L34 62 L74 14"} fill="none" stroke={sai ? RED : "#047857"} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop></React.Fragment>; })}
        <Ng at={t9 + 4} x={1440} size={390} shirt={ROSE} look="long" mood="neutral" moc={[[xem + 34, "happy"]]} />
        <Khi tu={w(b, 9, "tự")}>{(() => { const a = Math.min(4, Math.floor(lup)), u = muot(lup - a, 0, 1, 0, 1), x = LX(a) + (LX(a + 1) - LX(a)) * u, y = LY(a) + (LY(a + 1) - LY(a)) * u; return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 6, transform: `translate(${x + 8}px, ${y - 36}px)` }}><Lup size={260} /></div>; })()}</Khi>
      </Phase>
    </>
  );
};
const TomMi: React.FC<{ w?: number; f: number }> = ({ w: W = 380, f }) => <svg width={W} height={W * 0.7} viewBox="0 0 280 196" style={{ display: "block", overflow: "visible" }}><g fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round">{[96, 140, 184].map((x, i) => <path key={x} d={`M${x} 40 q-13 -16 0 -30 t0 -28`} opacity={0.55 + 0.35 * Math.sin(f / 8 + i * 1.6)} />)}</g><path d="M20 78 H260 C260 146 214 184 140 184 C66 184 20 146 20 78Z" fill={RED} /><path d="M206 78 H260 C260 146 214 184 140 184 Q214 160 206 78Z" fill="#1C1008" opacity={0.18} /><rect x={92} y={176} width={96} height={18} rx={7} fill="#B91C1C" /><ellipse cx={140} cy={78} rx={120} ry={27} fill="#FDBA74" /><ellipse cx={140} cy={80} rx={104} ry={21} fill="#EA580C" /><path d="M58 80 q20 -18 40 0 t40 0 t40 0 t40 0 M76 90 q18 -13 36 0 t36 0 t36 0" fill="none" stroke="#FDE68A" strokeWidth={9} strokeLinecap="round" /><path d="M196 72 q16 -20 34 -14 q-6 18 -30 22Z" fill="#DC2626" /><path d="M150 68 L236 -6 M166 74 L256 10" stroke="#78350F" strokeWidth={9} strokeLinecap="round" /><path d="M36 104 Q46 146 84 164" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /></svg>;

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={92} /></Pop>
        <Pop at={w(b, 0, "không")} style={{ left: 0, right: 0, top: 310, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={42}>không chấm cảm xúc</Tag></Pop>
        <Pop at={s(b, 1)} style={{ left: 330, top: 440, width: 600 }}><Card style={{ padding: 34, textAlign: "center" }}><Icon name="brain" size={130} color={ROSE} /><div style={{ font: `700 36px ${FONT}`, marginTop: 14 }}>công cụ AI khác dán nhãn</div></Card></Pop>
        <Pop at={w(b, 1, "hoặc")} style={{ left: 990, top: 440, width: 600 }}><Card style={{ padding: 34, textAlign: "center" }}><Icon name="hand" size={130} color={AMBER} /><div style={{ font: `700 36px ${FONT}`, marginTop: 14 }}>hoặc người đọc tay</div></Card></Pop>
      </Phase>
      <Phase from={t2} to={t3 - 2}>
        <Pop at={t2} style={{ left: 360, top: 170, width: 1200 }}><Card style={{ padding: 0, overflow: "hidden" }}><div style={{ background: "#ECFDF5", padding: "18px 34px", font: `700 32px ${FONT}`, color: "#047857", display: "flex", alignItems: "center", gap: 16 }}><Icon name="sheet" size={50} color={EMERALD} />Google Sheets · danh_gia</div>{[["ngày", "nội dung", "chủ đề", "nhãn"], ["02/04", "Giao chậm quá", "giao hàng", "bực"], ["03/04", "Chất kem mịn", "kem", "vui"], ["03/04", "Dùng cũng được", "kem", "thường"], ["05/04", "Đợi cả tuần", "giao hàng", "bực"]].map((r, i) => <div key={i} style={{ display: "flex", height: 88, alignItems: "center", borderTop: `1px solid ${C.line}`, font: `${i ? 600 : 700} 32px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((x, j) => <span key={j} style={{ width: [180, 460, 280, 280][j], paddingLeft: 34, boxSizing: "border-box", height: "100%", display: "flex", alignItems: "center", background: j === 3 && f >= w(b, 2, "cột") ? C.accSoft : undefined, color: i && j === 3 ? (x === "bực" ? RED : x === "vui" ? "#047857" : C.ink2) : undefined }}>{x}</span>)}</div>)}</Card></Pop>
        <Note left={360} top={760}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title={f >= s(b, 4) ? "Chat" : "Data Models · Metrics"} style={{ position: "relative" }}><div style={{ padding: 36, height: 640, boxSizing: "border-box" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 26, background: C.accSoft, borderRadius: 18, padding: "20px 30px", font: `700 34px ${FONT}`, color: C.accInk }}>Tỷ lệ chê <span style={{ fontWeight: 600, color: C.ink2 }}>= số đánh giá “bực” ÷ tổng số đánh giá</span></div>
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 22, display: "flex", justifyContent: "flex-end" }}><UserBubble>Tỷ lệ chê theo tháng, tách theo chủ đề</UserBubble></Pop>
          <Pop at={s(b, 4, 0.8)} style={{ position: "relative", marginTop: 18 }}><svg width={1180} height={350}><line x1={60} x2={860} y1={300} y2={300} stroke="#D6D3D1" strokeWidth={3} />{[[6, 3, 3], [7, 3, 3], [6, 4, 3], [12.7, 2, 3.3]].map((r, i) => { let y = 300; const k = lerp(f, s(b, 4, 0.8) + i * 5, s(b, 4, 0.8) + 16 + i * 5, 0, 1); return <g key={i}>{r.map((v, j) => { const h = v * 14.500 * k; y -= h; return <rect key={j} x={100 + i * 195} y={y} width={120} height={h} fill={[RED, "#F9A8D4", "#CBD5E1"][j]} />; })}<text x={160 + i * 195} y={y - 14} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }} fill={i === 3 ? RED : C.ink2} opacity={k}>{NEG[i]}%</text><text x={160 + i * 195} y={338} textAnchor="middle" style={{ font: `600 26px ${FONT}` }} fill={C.ink3}>T{i + 1}</text></g>; })}{["giao hàng", "kem", "khác"].map((t, j) => <g key={t}><rect x={920} y={110 + j * 56} width={30} height={30} rx={7} fill={[RED, "#F9A8D4", "#CBD5E1"][j]} /><text x={966} y={135 + j * 56} style={{ font: `600 30px ${FONT}` }} fill={C.ink2}>{t}</text></g>)}</svg></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={830}>số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Pop at={t5} style={{ left: 300, top: 220, width: 620 }}><Card style={{ padding: 44, height: 460, boxSizing: "border-box" }}><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>Mức báo</div><div style={{ font: `800 64px/1.25 ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 14 }}>Tỷ lệ chê<br />&gt; 15%</div><svg width={530} height={130} style={{ marginTop: 20 }}><rect y={40} width={530} height={44} rx={22} fill={C.bg2} /><rect y={40} width={530 * lerp(f, t5 + 8, s(b, 6, 0.8), 0.52, 0.72)} height={44} rx={22} fill={RED} /><line x1={318} x2={318} y1={22} y2={102} stroke={C.ink} strokeWidth={6} /></svg></Card></Pop>
        <Pop at={w(b, 6, "nhắn")} style={{ left: 1000, top: 260, width: 640 }}><div style={{ background: "#E0F2FE", borderRadius: 30, padding: "34px 40px" }}><div style={{ font: `700 30px ${FONT}`, color: "#0369A1" }}>Nhóm Telegram của shop</div><div style={{ background: "#fff", borderRadius: 22, padding: "26px 30px", marginTop: 20, font: `600 36px/1.45 ${FONT}` }}>Tỷ lệ chê tháng 4: <b style={{ color: RED }}>18%</b><br />Nhiều nhất: giao hàng</div></div></Pop>
        <Note left={300} top={760}>cảnh báo Telegram có từ gói SME Growth · số minh hoạ</Note>
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 420, top: 270 }}><Person size={400} shirt={ROSE} look="long" mood="happy" /></Pop><Pop at={t7 + 6} style={{ left: 900, top: 320, width: 800, font: `800 76px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Hỏi khách vì sao:<br /><Acc>việc của mình</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05. Tối nay chia ba rổ ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), chia = w(b, 1, "50"), XR = [900, 1210, 1520], mo = 1 - 0.68 * ti(f, t2, 14);
  const DONG = Array.from({ length: 28 }, (_, i) => { let r = 0, k = i; while (k >= 7 - r) { k -= 7 - r; r++; } return { x: 440 + r * 32 + k * 62, y: DAT0 - 92 - r * 57, r }; });
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={80} base={<>Bao nhiêu đánh giá <Acc c={C.bad}>chưa đếm bao giờ?</Acc></>} steps={[[t2, <>Rổ đỏ <Acc c={C.bad}>nói gì nhiều nhất?</Acc></>], [t1, <>Tối nay: <Acc>50 cái mới nhất</Acc>, ba rổ</>]]} />
        <Pop at={t1 - 2} kieu="xoay" style={{ left: 120, top: 240 }}><Dem0 w={300} h={210} /></Pop>
        <Ng at={0} x={96} size={370} shirt={SKY} look="short" mood="neutral" moc={[[24, "worried"], [t1, "neutral"], [t2, "happy"]]} />
        {[0, 1, 2].map((m) => <React.Fragment key={m}>
          <div style={{ position: "absolute", inset: 0, opacity: m < 2 ? mo : 1 }}><Pop at={10 + m * 5} kieu="moc" style={{ left: XR[m], top: DAT0 - 158, zIndex: 1 }}><RoSau c={MAUM[m]} w={290} /></Pop></div>
        </React.Fragment>)}
        {/* đống đánh giá phủ bụi, tối nay lấy ra chia */}
        {DONG.map(({ x, y }, i) => { const lay = i >= 10, a = chia + 14 + (27 - i) * 3.1, m = ([0, 2, 0, 1, 2, 0][i % 6]) as M, j = i % 5, k = lay ? muot(f, a, a + 20, 0, 1) : 0, x1 = XR[m] + 24 + j * 34, y1 = DAT0 - 226 - (i % 3) * 22, at = i * 0.8; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: ti(f, at, 5) * (k >= 1 && m < 2 ? mo : 1), transform: `translate(${x + (x1 - x) * k}px, ${y + (y1 - y) * k - Math.sin(k * Math.PI) * 120 - nay(f, at, 9) * 60}px)` }}><To w={122} c={pha(f, lay ? a + 6 : 9999, KEM, ["#6EE7B7", "#B6C2D1", "#F87171"][m])} goc={[-7, 4, -3, 8, -5][i % 5]} /></div>; })}
        {[0, 1, 2].map((m) => <div key={m} style={{ position: "absolute", inset: 0, zIndex: 3, opacity: m < 2 ? mo : 1 }}><Pop at={10 + m * 5} kieu="moc" style={{ left: XR[m], top: DAT0 - 158 }}><RoTruoc c={MAUM[m]} w={290} ten={TENM[m]} /></Pop></div>)}
        {[0, 1, 2].map((m) => <div key={m} style={{ position: "absolute", inset: 0, zIndex: 1, opacity: (m < 2 ? mo : 1) * muot(f, t2, t2 + 8, 1, m === 2 ? 0 : 1) }}><Pop at={w(b, 1, "ba") + m * 5} kieu="xoay" style={{ left: XR[m] + 72, top: 370 }}><Mat m={m as M} size={146} /></Pop></div>)}
        <Khi tu={t2}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 6, transform: `translate(${1490 + Math.sin(f / 10) * 34}px, ${330 + 70 * nay(f, t2, 16) * -1 + Math.cos(f / 10) * 12}px)` }}><div style={{ position: "absolute", left: 50, top: 92 }}><To w={220} c="#F87171" goc={-5} /></div><div style={{ position: "relative" }}><Lup size={390} /></div></div></Khi>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Ba cái rổ" },
  "02": { S: B02, tag: "Đếm theo tháng" },
  "03": { S: B03, tag: "Chê cái gì" },
  "04": { S: B04, tag: "Máy hay nhầm" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CAMXUC = LV.total;
export const LongCamXuc = LV.Video;
