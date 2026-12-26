import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note, Strike,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Noi } from "./LongMoHinh";
import TJ from "../../videos/do-tin-cay-p-value/timings.json";
import BJ from "../../videos/do-tin-cay-p-value/beats.json";
import { ti, Moc } from "./mem";

/* BẢN DÀI "p-value: đồng xu chín lần ngửa" (slug do-tin-cay-p-value). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   11/1.000 là xác suất thật của đồng xu cân (11/1024). Số còn lại minh hoạ. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "do-tin-cay-p-value");
([["không phẩy không ba", "0,03"], ["không phẩy không năm", "0,05"], ["chín mươi bảy phần trăm", "97%"], ["chín mươi chín phần trăm", "99%"], ["mười tám phẩy bốn phần trăm", "18,4%"], ["một nghìn người", "1.000 người"], ["hai trăm nghìn lượt", "200.000 lượt"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const XAM_ = () => "#A8A29E";
export const Xu: React.FC<{ size?: number; ngua?: boolean; flip?: number }> = ({ size = 120, ngua = true, flip = 0 }) => { const k = Math.cos(flip * Math.PI * 4), front = k >= 0 ? ngua : !ngua; return <svg width={size} height={size} viewBox="0 0 120 120" style={{ transform: `scaleX(${Math.max(0.08, Math.abs(k))})`, display: "block" }}><circle cx={60} cy={60} r={57} fill={front ? "#B45309" : "#78716C"} /><circle cx={60} cy={56} r={55} fill={front ? "#FBBF24" : "#D6D3D1"} /><path d="M60 1 A55 55 0 0 1 60 111 A66 66 0 0 0 60 1Z" fill="#451A03" opacity={0.14} /><circle cx={60} cy={56} r={43} fill="none" stroke={front ? "#D97706" : "#A8A29E"} strokeWidth={4} /><path d="M17 40 A46 46 0 0 1 44 13" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />{front ? <path d="M60 26 L68.5 45.5 L89.5 47.3 L73.5 61 L78.5 81.6 L60 70.5 L41.5 81.6 L46.5 61 L30.5 47.3 L51.5 45.5Z" fill="#D97706" /> : <path d="M40 72 V48 L60 36 L80 48 V72Z M52 72 V58 H68 V72" fill="none" stroke="#78716C" strokeWidth={6} strokeLinejoin="round" />}</svg>; };
const KQ = [1, 1, 1, 1, 0, 1, 1, 1, 1, 1];
const Muoi: React.FC<{ at: number; size?: number; gap?: number; step?: number }> = ({ at, size = 130, gap = 16, step = 5 }) => { const f = useCurrentFrame(); return <div style={{ display: "flex", gap }}>{KQ.map((k, i) => { const p = lerp(f, at + i * step, at + i * step + 16, 0, 1); return <div key={i} style={{ opacity: p > 0 ? 1 : 0, transform: `translateY(${-Math.sin(p * Math.PI) * 150}px)` }}><Xu size={size} ngua={!!k} flip={1 - p} /></div>; })}</div>; };
/** 11 người trúng trong lưới 40 x 25 */
const TRUNG = new Set([37, 118, 204, 291, 366, 455, 548, 633, 719, 842, 958]);

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t7 = s(b, 7), LK = ["short", "bob", "glasses", "bun"] as const, nod = f >= s(b, 4) ? Math.max(0, Math.sin((f - s(b, 4)) / 4)) * 14 : 0;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Pop at={0} style={{ left: 480, top: 100, width: 960 }}><div style={{ background: "#fff", border: "14px solid #44403C", borderRadius: 20, height: 400, position: "relative" }}>{([["bản cũ", 18, XAM_(), s(b, 1)], ["bản mới", 21, C.acc, s(b, 1) + 6]] as [string, number, string, number][]).map(([n, v, c, at], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 90 + i * 190, bottom: 70, width: 140, height: v * 11 * lerp(f, at, at + 16, 0, 1), background: c, borderRadius: "12px 12px 0 0" }} /><div style={{ position: "absolute", left: 60 + i * 190, bottom: 16, width: 200, textAlign: "center", font: `600 34px ${FONT}`, color: C.ink2 }}>{n}</div></React.Fragment>)}<Pop at={w(b, 2, "p")} style={{ left: 510, top: 120, font: `800 96px ${DISPLAY}`, letterSpacing: "-.04em" }}>p = <Acc>0,03</Acc></Pop></div></Pop>
        {LK.map((l, i) => <div key={l} style={{ position: "absolute", left: 420 + i * 290, top: 612 + nod }}><Person size={230} look={l} shirt={[SKY, C.acc, EMERALD, ROSE][i]} mood={i === 2 || f >= s(b, 4) ? "happy" : "neutral"} /></div>)}
        <Pop at={w(b, 3, "97")} style={{ left: 940, top: 510 }}><Noi c={C.acc} size={46}>97% chắc ăn rồi!</Noi></Pop><Note left={160} top={835} />
      </Phase>
      <Phase from={t5} to={t7 - 2}><Pop at={t5} style={{ left: 0, right: 0, top: 230, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em" }}><Strike at={s(b, 6)}>p = 0,03 nên 97% đúng</Strike></Pop><Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 480, textAlign: "center", font: `800 170px ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>Sai</Pop></Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 0, right: 0, top: 200, textAlign: "center", font: `800 280px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>p</Acc></Pop><Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 560, textAlign: "center", font: `800 96px ${DISPLAY}`, letterSpacing: "-.04em" }}>nó nói cái gì?</Pop></Phase>
    </>
  );
};


/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t8 = s(b, 8), t12 = s(b, 12), t9 = s(b, 9);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Pop at={0} style={{ left: 860, top: 130 }}><Xu size={200} flip={lerp(f, 4, 26, 1, 0)} /></Pop><div style={{ position: "absolute", left: 238, top: 440 }}><Muoi at={s(b, 1)} /></div>
        <Pop at={w(b, 1, "chín")} style={{ left: 0, right: 0, top: 620, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>9 ngửa</Acc>, 1 sấp</Pop><Pop at={s(b, 2)} style={{ left: 1260, top: 180 }}><Tag color={C.bad} bg="#FEF2F2" size={50}>{f >= s(b, 3) ? "khoan nghi" : "nghi không?"}</Tag></Pop>
      </Phase>
      <Phase from={t5} to={t8 - 2}><Pop at={t5} style={{ left: 0, right: 0, top: 190, textAlign: "center", font: `800 84px/1.25 ${DISPLAY}`, letterSpacing: "-.04em" }}>Nếu đồng xu <Acc>bình thường</Acc>,<br />có khi nào ra vậy không?</Pop><Pop at={s(b, 6)} style={{ left: 560, top: 540, font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em", color: C.ok }}>Có.</Pop><Pop at={s(b, 7)} style={{ left: 860, top: 540, font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>Mà hiếm.</Pop></Phase>
      <Phase from={t8} to={t12 - 2}>
        <Mid at={t8} top={90} size={50}><Swap at={t8} base={<>1.000 người, mỗi người <Acc>tung 10 lần</Acc></>} steps={[[t9, <><Acc c={C.bad}>Chừng 11 người</Acc> ra từ 9 ngửa trở lên</>]]} /></Mid>
        <svg width={1200} height={650} style={{ position: "absolute", left: 160, top: 190 }}>{Array.from({ length: 1000 }, (_, i) => { const x = (i % 40) * 30 + 15, y = Math.floor(i / 40) * 26 + 13, on = f >= t8 + 6 + i * 0.05, hot = TRUNG.has(i) && f >= t9 + 6; return on && <g key={i} opacity={f >= t9 + 6 && !hot ? 0.45 : 1}><circle cx={x} cy={y - 5} r={hot ? 8 : 4.6} fill={hot ? C.bad : XAM_()} /><path d={`M${x - (hot ? 13 : 8)} ${y + (hot ? 15 : 9)} q${hot ? 13 : 8} ${hot ? -22 : -14} ${hot ? 26 : 16} 0Z`} fill={hot ? C.bad : XAM_()} /></g>; })}</svg>
        <Pop at={s(b, 10)} style={{ left: 1410, top: 250, width: 440, font: `800 110px/1.1 ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc c={C.bad}>11</Acc><br /><span style={{ fontSize: 70, color: C.ink3 }}>/ 1.000</span></Pop><Pop at={s(b, 11)} style={{ left: 1410, top: 520, font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em" }}>p = <Acc>0,011</Acc></Pop>
      </Phase>
      <Phase from={t12}><Pop at={t12} style={{ left: 0, right: 0, top: 190, textAlign: "center", font: `800 84px/1.3 ${DISPLAY}`, letterSpacing: "-.04em" }}>Nếu <Acc>chẳng có gì lạ</Acc>,<br />chuyện lạ cỡ này dễ gặp tới đâu?</Pop>{([["p nhỏ", "khó đổ cho hên xui", C.bad, s(b, 13)], ["p lớn", "chuyện thường ngày", XAM_(), s(b, 13) + 22]] as [string, string, string, number][]).map(([a, t, c, at], i) => <Pop key={a} at={at} style={{ left: 260 + i * 720, top: 520, width: 680 }}><Card style={{ padding: "34px 44px", borderLeft: `14px solid ${c}` }}><div style={{ font: `800 80px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>{a}</div><div style={{ font: `600 46px ${FONT}`, color: C.ink2, marginTop: 10 }}>{t}</div></Card></Pop>)}</Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const Quan: React.FC = () => <svg width={300} height={330} viewBox="0 0 300 330"><path d="M42 30 H258 L282 318 H174 L152 146 H148 L126 318 H18Z" fill="#2563EB" /><path d="M222 30 H258 L282 318 H240 Q250 160 222 30Z M126 318 L148 146 H152 L134 318Z M86 318 Q112 200 118 112 L148 146 L126 318Z" fill="#172554" opacity={0.2} /><path d="M66 150 L50 300 M202 150 L214 300" stroke="#93C5FD" strokeWidth={9} strokeLinecap="round" opacity={0.35} /><rect x={36} y={10} width={228} height={34} rx={7} fill="#1D4ED8" /><path d="M44 17 H250" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.35} />{[66, 112, 188, 234].map((x) => <rect key={x} x={x - 6} y={5} width={12} height={44} rx={4} fill="#1E40AF" />)}<circle cx={150} cy={27} r={9} fill="#FBBF24" /><circle cx={147} cy={24} r={3} fill="#FEF3C7" /><path d="M46 52 Q52 104 108 108 M254 52 Q248 104 192 108" fill="none" stroke="#FCD34D" strokeWidth={3.4} strokeDasharray="9 6" strokeLinecap="round" /><path d="M150 46 V142 M138 50 V108 Q140 130 150 138" fill="none" stroke="#1E3A8A" strokeWidth={4} /><path d="M23 300 H128 M172 300 H277" stroke="#FCD34D" strokeWidth={3} strokeDasharray="9 6" /></svg>;
const MuAo: React.FC = () => <svg width={300} height={330} viewBox="0 0 300 330" style={{ overflow: "visible" }}><ellipse cx={150} cy={286} rx={140} ry={10} fill="#1C1008" opacity={0.14} /><ellipse cx={150} cy={250} rx={142} ry={34} fill="#1E1B2E" /><path d="M12 244 Q80 270 150 270 T288 244" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.2} /><path d="M66 60 L78 248 Q150 276 222 248 L234 60Z" fill="#312E45" /><path d="M190 60 H234 L222 248 Q210 253 196 257 Q208 150 190 60Z" fill="#000" opacity={0.3} /><path d="M86 90 L95 190" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.2} /><path d="M75 200 L78 248 Q150 276 222 248 L225 200 Q150 226 75 200Z" fill={C.bad} /><path d="M197 209 L196 257 Q210 253 222 248 L225 200Z" fill="#450A0A" opacity={0.3} /><ellipse cx={150} cy={60} rx={84} ry={20} fill="#4B4766" /><ellipse cx={150} cy={63} rx={70} ry={14} fill="#12101D" /><path d="M210 26 L286 -10" stroke="#312E45" strokeWidth={13} strokeLinecap="round" /><path d="M264 1 L286 -10 M210 26 L222 20" stroke="#fff" strokeWidth={13} strokeLinecap="round" />{[[252, -44, 9], [300, 26, 7], [318, -34, 11]].map(([x, y, r]) => <path key={x} d={`M${x} ${y - r * 1.6} Q${x} ${y} ${x + r * 1.6} ${y} Q${x} ${y} ${x} ${y + r * 1.6} Q${x} ${y} ${x - r * 1.6} ${y} Q${x} ${y} ${x} ${y - r * 1.6}Z`} fill="#FBBF24" />)}</svg>;
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}><Strike at={s(b, 1)}>99% đồng xu gian?</Strike></Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 470, textAlign: "center", font: `800 150px ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>Không</Pop></Phase>
      <Phase from={t2} to={t7 - 2}>
        {([["túi quần bạn", "chắc vừa gặp hên", C.ok, "#ECFDF5", t2, w(b, 2, "hên") - 10], ["tay ông ảo thuật", "nghi là phải", C.bad, "#FEF2F2", s(b, 3), w(b, 3, "nghi")]] as [string, string, string, string, number, number][]).map(([n, k, c, bg, at, a2], i) => <Pop key={n} at={at} style={{ left: 230 + i * 750, top: 110, width: 710 }}><Card style={{ height: 520, position: "relative" }}><div style={{ position: "absolute", left: 205, top: 40 }}>{i ? <MuAo /> : <Quan />}</div><div style={{ position: "absolute", left: i ? 305 : 246, top: (i ? 40 : 62) + Math.sin(f / 12 + i) * 8 }}><Xu size={100} /></div><div style={{ position: "absolute", left: 0, right: 0, top: 374, textAlign: "center", font: `700 44px ${FONT}` }}>{n}</div><Pop at={a2} style={{ left: 0, right: 0, top: 432, textAlign: "center" }}><Tag color={c} bg={bg} size={38}>{k}</Tag></Pop></Card></Pop>)}
        <div style={{ position: "absolute", left: 560, top: 680 }}><Muoi at={s(b, 4) - 6} size={68} gap={13} step={1} /></div><Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 770, textAlign: "center", font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>cùng p = 0,011{f >= s(b, 6) && <>, <Acc>tin khác nhau</Acc></>}</Pop>
      </Phase>
      <Phase from={t7}>{([["Hiếm không?", "p trả lời", true, w(b, 7, "hiếm")], ["Gian không?", "p không trả lời", false, w(b, 8, "gian")]] as [string, string, boolean, number][]).map(([q, a, ok, at], i) => <Pop key={q} at={i ? s(b, 8) : t7} style={{ left: 230 + i * 750, top: 230, width: 710 }}><Card style={{ height: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34, outline: `6px solid ${ok ? C.ok : "#E7E5E4"}` }}><div style={{ font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em", color: ok ? C.ink : C.ink3 }}>{q}</div><Pop at={at} style={{ position: "relative" }}><Tag size={46} color={ok ? C.ok : C.bad} bg={ok ? "#ECFDF5" : "#FEF2F2"}>{a}</Tag></Pop></Card></Pop>)}</Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const MAU = ["#EF4444", "#F97316", "#F59E0B", "#84CC16", "#10B981", "#14B8A6", "#0EA5E9", "#3B82F6", "#6366F1", "#8B5CF6"];
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t7 = s(b, 7), t8 = s(b, 8), t4 = s(b, 4), win = s(b, 6), W = 13;
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 230, textAlign: "center", font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Chỗ hay mất tiền</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 380, textAlign: "center", font: `800 160px ${DISPLAY}`, letterSpacing: "-.05em" }}>Thử <Acc c={C.bad}>nhiều quá</Acc></Pop></Phase>
      <Phase from={t2} to={t7 - 2}>
        <Mid at={t2} top={95} size={50}><Swap at={t2} base={<>20 cái nút, <Acc>đủ màu</Acc></>} steps={[[win, <>Dễ có một nút, <Acc c={C.bad}>tự nhiên thắng</Acc></>], [s(b, 5), <>20 lần, <Acc>hên trúng 1</Acc></>], [t4, <>So từng cái, mốc <Acc>p &lt; 0,05</Acc></>], [s(b, 3), <>Thật ra <Acc>nút nào cũng như nhau</Acc></>]]} /></Mid>
        {Array.from({ length: 20 }, (_, i) => { const p = ["0,62", "0,31", "0,88", "0,17", "0,45", "0,73", "0,09", "0,54", "0,96", "0,28", "0,40", "0,67", "0,22", "0,03", "0,81", "0,36", "0,12", "0,59", "0,48", "0,75"][i], at = t4 + 8 + i * 5, hot = i === W && f >= win; return <Pop key={i} at={t2 + i * 1.5} style={{ left: 180 + (i % 5) * 320, top: 200 + Math.floor(i / 5) * 150 }}><div style={{ width: 280, height: 76, borderRadius: 20, background: MAU[i % 10], opacity: f >= win && !hot ? 0.3 : 1, filter: i > 9 ? "brightness(.8)" : undefined, color: "#fff", font: `700 36px/76px ${FONT}`, textAlign: "center", boxShadow: hot ? `0 0 0 8px #FECACA, 0 0 0 14px ${C.bad}` : undefined }}>Mua ngay</div><div style={{ opacity: 0 + (1 - 0) * ti(f, at), textAlign: "center", font: `700 32px ${FONT}`, marginTop: hot ? 16 : 6, color: hot ? C.bad : C.ink3 }}>p = {p}</div></Pop>; })}
        <Note left={180} top={825}>số minh hoạ</Note>
      </Phase>
      <Phase from={t7} to={t8 - 2}><Mid at={t7} top={110} size={54}>Đem đi khoe, <Acc c={C.bad}>tháng sau xẹp</Acc></Mid><svg width={1200} height={520} style={{ position: "absolute", left: 360, top: 240 }}><path d="M40 470 H1160" stroke="#A8A29E" strokeWidth={6} /><path d="M80 350 L300 340 L480 110 L660 330 L880 345 L1120 340" fill="none" stroke={C.acc} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={lerp(f, t7, t7 + 34, 1, 0)} /><Moc tu={t7 + 12}><circle cx={480} cy={110} r={20} fill={C.bad} /></Moc></svg><Pop at={t7 + 12} style={{ left: 900, top: 270 }}><Tag color={C.bad} bg="#FEF2F2" size={42}>lúc khoe</Tag></Pop></Phase>
      <Phase from={t8}>{([["Chọn trước mình đo gì", "target", C.acc, t8], ["Thấy lạ thì đo lại", "rearview", SKY, s(b, 9)]] as [string, "target" | "rearview", string, number][]).map(([t, ic, c, at], i) => <Pop key={t} at={at} style={{ left: 230 + i * 750, top: 220, width: 710 }}><Card style={{ height: 460, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40 }}><Icon name={ic} size={190} color={c} /><div style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></Card></Pop>)}</Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const Khoang: React.FC<{ at: number; lo: number; hi: number; y: number; c: string; t: string }> = ({ at, lo, hi, y, c, t }) => { const f = useCurrentFrame(), X = (v: number) => 620 + (v + 3) * 95, k = lerp(f, at + 6, at + 24, 0, 1), m = (lo + hi) / 2; return <><Pop at={at} style={{ left: 200, top: y - 34, font: `700 46px ${FONT}` }}>{t}</Pop><div style={{ position: "absolute", left: X(m - (m - lo) * k), top: y - 12, width: (hi - lo) * 95 * k, height: 24, borderRadius: 14, background: c }} /><div style={{ position: "absolute", left: X(m) - 24, top: y - 24, width: 48, height: 48, borderRadius: 30, background: C.ink, opacity: 0 + (1 - 0) * ti(f, at) }} /></>; };
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t6 = s(b, 6), t13 = s(b, 13), t14 = s(b, 14), bip = f >= s(b, 15), dig = w(b, 16, "phải");
  const X = (v: number) => 620 + (v + 3) * 95;
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 210, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em" }}>Trước khi móc ví, <Acc>ba thứ</Acc></Pop><Pop at={8} style={{ left: 830, top: 440 }}><Icon name="money" size={260} color={EMERALD} /></Pop></Phase>
      <Phase from={t1} to={t6 - 2}>
        <Mid at={t1} top={100} size={54}>1. <Acc>Hơn bao nhiêu?</Acc></Mid>
        {([["bản cũ", 18, "18%", "#A8A29E", s(b, 2)], ["bản mới", 18.4, "18,4%", C.acc, w(b, 2, "18,4")]] as [string, number, string, string, number][]).map(([n, v, l, c, at], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 280 + i * 300, top: 740 - v * 22 * lerp(f, at, at + 16, 0, 1), width: 220, height: v * 22 * lerp(f, at, at + 16, 0, 1), background: c, borderRadius: "16px 16px 0 0" }} /><Pop at={at + 8} style={{ left: 260 + i * 300, top: 740 - v * 22 - 84, width: 260, textAlign: "center", font: `800 66px ${DISPLAY}`, letterSpacing: "-.04em" }}>{l}</Pop><Pop at={at} style={{ left: 260 + i * 300, top: 752, width: 260, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink2 }}>{n}</Pop></React.Fragment>)}<div style={{ position: "absolute", left: 230, top: 740, width: 620, height: 5, background: "#A8A29E" }} />
        <Pop at={s(b, 3)} style={{ left: 980, top: 240, width: 700 }}><Card style={{ padding: "26px 44px" }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>200.000 lượt, p = 0,02</div><Pop at={s(b, 4)} style={{ position: "relative", font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ok, marginTop: 10 }}>có thật</Pop></Card></Pop><Pop at={s(b, 5)} style={{ left: 980, top: 510, width: 700 }}><Card style={{ padding: "26px 44px", outline: `5px solid ${C.bad}` }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>+0,4 điểm, đổi cả quy trình</div><div style={{ font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad, marginTop: 10 }}>có bõ không?</div></Card></Pop><Note left={230} top={830}>số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t13 - 2}>
        <Mid at={t6} top={100} size={54}>2. <Acc>Cái khoảng</Acc></Mid>
        <Pop at={t6} style={{ left: X(0) - 3, top: 230 }}><div style={{ width: 6, height: 470, background: XAM_() }} /></Pop><Pop at={t6} style={{ left: X(0) - 200, top: 710, width: 400, textAlign: "center", font: `700 38px ${FONT}`, color: C.ink3 }}>0: như nhau</Pop><Pop at={t6} style={{ left: X(5), top: 710, font: `600 38px ${FONT}`, color: C.ok }}>tốt hơn</Pop><Pop at={t6} style={{ left: X(-3), top: 710, font: `600 38px ${FONT}`, color: C.bad }}>tệ hơn</Pop>
        <Khoang at={s(b, 7)} lo={1} hi={5} y={350} c={C.ok} t="+3 điểm" /><Pop at={w(b, 7, "một")} style={{ left: X(1) - 60, top: 270, width: 120, textAlign: "center", font: `800 44px ${DISPLAY}` }}>+1</Pop><Pop at={w(b, 7, "năm")} style={{ left: X(5) - 60, top: 270, width: 120, textAlign: "center", font: `800 44px ${DISPLAY}` }}>+5</Pop><Pop at={s(b, 9)} style={{ left: X(5) + 90, top: 306 }}><Tag color={C.ok} bg="#ECFDF5" size={46}>làm</Tag></Pop>
        <Khoang at={s(b, 10)} lo={-2} hi={8} y={580} c={AMBER} t="+3 điểm" /><Pop at={w(b, 10, "trừ")} style={{ left: X(-2) - 60, top: 500, width: 120, textAlign: "center", font: `800 44px ${DISPLAY}` }}>−2</Pop><Pop at={w(b, 10, "tám")} style={{ left: X(8) - 60, top: 500, width: 120, textAlign: "center", font: `800 44px ${DISPLAY}` }}>+8</Pop><Pop at={s(b, 12)} style={{ left: X(3) - 110, top: 620 }}><Tag color="#B45309" bg="#FEF3C7" size={46}>đo thêm</Tag></Pop>
        <Note left={200} top={820}>điểm phần trăm · số minh hoạ</Note>
      </Phase>
      <Phase from={t13}>
        <Mid at={t13} top={100} size={54}>3. Rồi mới tới <Acc>p</Acc></Mid>
        <Pop at={t14} style={{ left: 460, top: 200 }}><svg width={1000} height={620} viewBox="0 0 1000 620"><rect x={0} y={400} width={1000} height={220} rx={26} fill="#D6A56A" /><path d="M0 426 a26 26 0 0 1 26 -26 H974 a26 26 0 0 1 26 26Z" fill="#84CC16" />
          <g transform={`translate(${bip ? 0 : Math.sin(f / 10) * 120} 0)`}><path d="M640 40 L500 370" stroke="#57534E" strokeWidth={16} strokeLinecap="round" /><rect x={612} y={20} width={70} height={34} rx={14} fill="#292524" transform="rotate(-66 647 37)" /><rect x={560} y={120} width={96} height={70} rx={14} fill={C.acc} transform="rotate(23 608 155)" /><ellipse cx={500} cy={378} rx={96} ry={20} fill="#44403C" />{bip && [0, 1, 2].map((i) => <ellipse key={i} cx={500} cy={382} rx={110 + ((f + i * 12) % 36) * 3} ry={24 + ((f + i * 12) % 36) * 0.9} fill="none" stroke={C.bad} strokeWidth={5} opacity={1 - ((f + i * 12) % 36) / 36} />)}</g>
          {bip && <><circle cx={500} cy={520} r={56} fill="#A16207" opacity={0.55} /><text x={500} y={542} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={64} fill="#fff">?</text></>}</svg></Pop>
        <Pop at={s(b, 15)} style={{ left: 1160, top: 380 }}><Noi c={C.bad} size={64}>bíp!</Noi></Pop><Pop at={s(b, 16)} style={{ left: 520, top: 660 }}><Tag color="#B45309" bg="#FEF3C7" size={44}>vàng?</Tag></Pop><Pop at={w(b, 16, "hay")} style={{ left: 1150, top: 660 }}><Tag color={C.ink2} bg="#F5F5F4" size={44}>nắp chai?</Tag></Pop><Pop at={dig} style={{ left: 480, top: 230, font: `800 80px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>đào</Acc> mới biết</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t5 = s(b, 5);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Pop at={0} style={{ left: 330, top: 100, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 38, height: 670, boxSizing: "border-box" }}>
          <Pop at={w(b, 0, "so")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>So tỷ lệ chốt hai bản quảng cáo, kèm số lượt mỗi bên</UserBubble></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative", border: `1px solid ${C.line}`, borderRadius: 20, overflow: "hidden", marginTop: 28 }}>{[["", "tỷ lệ chốt", "số lượt"], ["Bản cũ", "18,0%", "4.012"], ["Bản mới", "21,1%", "3.988"]].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 92 : 64, alignItems: "center", background: i ? undefined : "#F5F5F4", borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} ${i ? 44 : 32}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: 390, paddingLeft: 36, boxSizing: "border-box", color: k === 2 && i && f >= s(b, 2) ? C.accInk : undefined }}>{v}</span>)}</div>)}</Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", display: "flex", justifyContent: "flex-end", marginTop: 28 }}><UserBubble>/validate-analysis</UserBubble></Pop>
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 20 }}>{["Cỡ mẫu: hai bên gần bằng nhau", "Cách đo: cùng một định nghĩa chốt"].map((t, i) => <Pop key={t} at={s(b, 4) + i * 9} style={{ position: "relative", display: "flex", gap: 20, alignItems: "center", font: `600 38px ${FONT}`, height: 60 }}><svg width={42} height={42}><circle cx={21} cy={21} r={21} fill={C.ok} /><path d="M12 22 l7 7 l12 -14" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></svg>{t}</Pop>)}</Pop>
        </div></AppWindow></Pop><Note left={330} top={845}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}>
        <Mid at={t5} top={110} size={54}>Khoảng tin cậy và p: <Acc>dùng máy tính A/B</Acc></Mid>
        <Pop at={t5 + 8} style={{ left: 480, top: 230, width: 960 }}><Card style={{ padding: "26px 54px", height: 480, boxSizing: "border-box" }}>{([["Bản cũ", "18,0%", "4.012"], ["Bản mới", "21,1%", "3.988"]] as string[][]).map((r, i) => <Pop key={i} at={w(b, 5, "bỏ") + i * 10} style={{ position: "relative", display: "flex", alignItems: "center", gap: 26, height: 110, font: `700 42px ${FONT}` }}><span style={{ width: 230 }}>{r[0]}</span>{[r[1], r[2]].map((v) => <span key={v} style={{ width: 250, height: 76, border: `3px solid ${C.line}`, borderRadius: 16, font: `700 42px/72px ${FONT}`, textAlign: "center", boxSizing: "border-box" }}>{v}</span>)}</Pop>)}<Pop at={w(b, 5, "test")} style={{ position: "relative", borderTop: `1px solid ${C.line}`, marginTop: 14, paddingTop: 20, font: `800 56px/1.4 ${DISPLAY}`, letterSpacing: "-.03em" }}>hơn <Acc>3,1 điểm</Acc><br />khoảng <Acc>1,4 tới 4,8</Acc> · p &lt; 0,001</Pop></Card></Pop><Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 750, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={44}>đừng bắt AI đoán</Tag></Pop><Note left={480} top={835}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const t3 = s(b, 3), t5 = s(b, 5);
  return (
    <>
      <Phase from={0} to={t3 - 2}><Pop at={0} style={{ left: 240, top: 400 }}><Person size={420} look="glasses" shirt={EMERALD} mood="happy" /></Pop><Pop at={w(b, 0, "có")} style={{ left: 200, top: 230 }}><Noi c={C.ink2} size={50}>Có ý nghĩa thống kê!</Noi></Pop><Pop at={w(b, 0, "hỏi")} style={{ left: 1180, top: 400 }}><Person size={420} look="bob" shirt={C.acc} mood="neutral" /></Pop><Pop at={s(b, 1)} style={{ left: 1130, top: 130 }}><Noi c={C.acc} size={58}>Hơn bao nhiêu?</Noi></Pop><Pop at={s(b, 2)} style={{ left: 1130, top: 270 }}><Noi c={C.acc} size={58}>Khoảng nào?</Noi></Pop></Phase>
      <Phase from={t3} to={t5 - 2}><Pop at={t3} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>Có thật</Pop><Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 440, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>khác với <Acc>đáng tiền</Acc></Pop></Phase>
      <Phase from={t5}><OutroCard at={t5} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đồng xu" },
  "02": { S: B02, tag: "Hiếm hay gian" },
  "03": { S: B03, tag: "Thử nhiều quá" },
  "04": { S: B04, tag: "Ba thứ phải nhìn" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_PVALUE = LV.total;
export const LongPValue = LV.Video;
