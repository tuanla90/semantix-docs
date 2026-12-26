import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note, Strike,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Quan } from "./LongTrongSo";
import { Xu } from "./LongPValue";
import TJ from "../../videos/tuong-quan-nhan-qua/timings.json";
import BJ from "../../videos/tuong-quan-nhan-qua/beats.json";

/* BẢN DÀI "Hai con rối" (slug tuong-quan-nhan-qua). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ, cột vẽ đúng tỷ lệ. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "tuong-quan-nhan-qua");
([["Hai phẩy một,", "2,1,"], ["hai phẩy một ly", "2,1 ly"], ["sáu phẩy một ly", "6,1 ly"], ["một phẩy chín", "1,9"], ["một nghìn khách", "1.000 khách"], ["hai trăm khách", "200 khách"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
/** ngẫu nhiên có hạt giống cố định, để khung nào cũng ra cùng một bộ số. Hạt 5: cặp khớp nhất r = 0,76, sát trung vị 0,75 của 2.000 lần thử */
const rng = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const R1 = rng(5), CAP = Array.from({ length: 24 }, () => [0, 1].map(() => Array.from({ length: 7 }, () => R1())));
const tq = ([a, b]: number[][]) => { const m = (v: number[]) => v.reduce((x, y) => x + y, 0) / v.length, ma = m(a), mb = m(b), c = (u: number[], mu: number, v: number[], mv: number) => u.reduce((x, y, i) => x + (y - mu) * (v[i] - mv), 0); return c(a, ma, b, mb) / Math.sqrt(c(a, ma, a, ma) * c(b, mb, b, mb)); };
const KHOP = CAP.map(tq).reduce((best, v, i, all) => (v > all[best] ? i : best), 0);
const XAM = "#A8A29E";

/** ly trà sữa */
const Ly: React.FC<{ size?: number; c?: string }> = ({ size = 100, c = "#D9A066" }) => <svg width={size * 0.72} height={size} viewBox="0 0 72 100"><path d="M45 2 L37 30" stroke={C.acc} strokeWidth={8} strokeLinecap="round" /><path d="M43.6 3 L38 22" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.6} /><path d="M10 30 H62 L56 92 Q55 97 50 98 Q36 100 22 98 Q17 97 16 92Z" fill={c} /><path d="M10 30 H62 L60.6 44 Q48 51 36 45 T11.4 44Z" fill="#FFF3DC" /><path d="M50 30 H62 L56 92 Q55 97 50 98 L44 98.6 Q54 66 50 30Z" fill="#3B1D08" opacity={0.17} />{[[23, 90], [33, 92], [43, 91], [51, 87], [27, 82], [38, 83], [48, 79], [21.5, 75]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={4.8} fill="#3B2314" /><circle cx={x - 1.5} cy={y - 1.6} r={1.3} fill="#fff" opacity={0.65} /></g>)}<path d="M18 38 L22 80" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} /><path d="M12 23 Q14 13 25 13 H47 Q58 13 60 23Z" fill="#E2E8F0" opacity={0.85} /><rect x={5} y={22} width={62} height={10} rx={5} fill="#F8FAFC" /><path d="M5 28 H67 a5 5 0 0 1 -5 4 H10 a5 5 0 0 1 -5 -4Z" fill="#94A3B8" opacity={0.55} /></svg>;
const DienThoai: React.FC<{ size?: number; off?: boolean }> = ({ size = 160, off }) => <svg width={size * 0.56} height={size} viewBox="0 0 90 160"><rect x={2} y={2} width={86} height={156} rx={17} fill="#94A3B8" /><rect x={5} y={4} width={80} height={152} rx={15} fill="#1E1B2E" /><rect x={10} y={10} width={70} height={140} rx={10} fill={off ? "#CBD5E1" : C.accSoft} />{!off && <><rect x={24} y={34} width={42} height={42} rx={12} fill={C.acc} /><path d="M24 60 Q46 62 66 42 V64 a12 12 0 0 1 -12 12 H36 a12 12 0 0 1 -12 -12Z" fill="#1C1008" opacity={0.16} /><path d="M35 46 h20 M38 50 h14 l-1.8 17 h-10.4Z" fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" /><rect x={20} y={90} width={50} height={9} rx={4.5} fill={C.acc} opacity={0.5} /><rect x={20} y={106} width={34} height={9} rx={4.5} fill={C.acc} opacity={0.3} /><rect x={20} y={126} width={50} height={14} rx={7} fill="#10B981" /></>}<path d="M10 20 a10 10 0 0 1 10 -10 H46 L18 150 a10 10 0 0 1 -8 -10Z" fill="#fff" opacity={0.28} /><rect x={33} y={13} width={24} height={6} rx={3} fill="#1E1B2E" /></svg>;
/** con rối: tay phải giơ theo a (0..1), dây lên tới y=0 */
const Roi: React.FC<{ c: string; a: number; day: boolean }> = ({ c, a, day }) => { const g = 38 - a * 100, r = (g * Math.PI) / 180, hx = 180 + Math.cos(r) * 92, hy = 352 + Math.sin(r) * 92, lx = 100 - Math.cos(r) * 92, G = "#D6A56A", N = "#92400E"; return <svg width={280} height={620} viewBox="0 0 280 620" style={{ overflow: "visible" }}>
  {day && <path d={`M${hx} ${hy} L${hx * 0.5 + 70} 106 M${lx} ${hy} L${lx * 0.5 + 70} 106 M140 214 V106`} stroke="#78716C" strokeWidth={3} />}
  <path d={`M118 480 L108 570 M162 480 L172 570`} stroke={G} strokeWidth={24} strokeLinecap="round" /><ellipse cx={100} cy={582} rx={28} ry={13} fill={N} /><ellipse cx={180} cy={582} rx={28} ry={13} fill={N} />
  <path d={`M180 352 L${hx} ${hy} M100 352 L${lx} ${hy}`} stroke={G} strokeWidth={22} strokeLinecap="round" /><circle cx={hx} cy={hy} r={17} fill={G} stroke={N} strokeWidth={4} /><circle cx={lx} cy={hy} r={17} fill={G} stroke={N} strokeWidth={4} />
  <path d="M96 334 Q140 318 184 334 L200 484 H80Z" fill={c} /><circle cx={140} cy={384} r={7} fill="#fff" /><circle cx={140} cy={424} r={7} fill="#fff" />
  <rect x={128} y={300} width={24} height={26} fill={N} /><circle cx={140} cy={262} r={52} fill={G} stroke={N} strokeWidth={4} /><path d="M88 256 Q92 206 140 206 Q188 206 192 256 Q166 232 140 234 Q114 232 88 256Z" fill={c} /><circle cx={122} cy={262} r={6} fill="#292524" /><circle cx={158} cy={262} r={6} fill="#292524" /><circle cx={108} cy={280} r={9} fill="#F87171" opacity={0.6} /><circle cx={172} cy={280} r={9} fill="#F87171" opacity={0.6} /><path d="M120 284 Q140 302 160 284" fill="none" stroke={N} strokeWidth={5} strokeLinecap="round" /></svg>; };
const BanTay: React.FC = () => <svg width={760} height={220} viewBox="0 0 760 220"><rect x={40} y={170} width={680} height={28} rx={14} fill="#A8703C" /><path d="M56 177 H700" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /><path d="M40 184 a14 14 0 0 0 14 14 H706 a14 14 0 0 0 14 -14Z" fill="#1C1008" opacity={0.18} /><path d="M330 30 H430 V62 Q470 76 470 122 V150 H292 V122 Q292 76 330 62Z" fill="#F2C5A0" /><path d="M404 30 H430 V62 Q470 76 470 122 V150 H440 Q440 90 404 66Z" fill="#B4713C" opacity={0.25} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={291 + i * 45} y={118} width={44} height={90} rx={22} fill="#F2C5A0" /><path d={`M${291 + i * 45} 186 a22 22 0 0 0 44 0 v-8 a22 20 0 0 1 -44 0Z`} fill="#B4713C" opacity={0.28} /><path d={`M${302 + i * 45} 134 V168`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /></g>)}<path d="M316 0 H444 V40 H316Z" fill="#312E45" /><path d="M416 0 H444 V40 H416Z" fill="#000" opacity={0.25} /><rect x={312} y={32} width={136} height={15} rx={7} fill="#fff" /></svg>;
const SanKhau: React.FC<{ mo: number; t0: number }> = ({ mo, t0 }) => { const f = useCurrentFrame(), a = (1 - Math.cos((f - t0) / 14)) / 2; return <div style={{ position: "relative", width: 1100, height: 700, borderRadius: 28, background: "#FEF3C7", overflow: "hidden", border: "10px solid #7F1D1D", boxSizing: "border-box" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 80, background: "#B45309" }} />{mo > 0.02 && <div style={{ position: "absolute", left: 160, top: -20 + Math.cos((f - t0) / 14) * 3, opacity: mo }}><BanTay /></div>}{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 180 + i * 440, top: 60 }}><Roi c={i ? SKY : C.acc} a={a} day /></div>)}<div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 245 * (1 - mo) + 34, background: "repeating-linear-gradient(90deg,#DC2626 0 40px,#B91C1C 40px 80px)", borderBottom: "14px solid #FBBF24" }} /></div>; };

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const t5 = s(b, 5), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Pop at={0} style={{ left: 170, top: 240 }}><Quan c={C.acc} size={430} /></Pop><Pop at={w(b, 0, "app")} style={{ left: 300, top: 600 }}><DienThoai size={230} /></Pop>
        {([["có app", 6, s(b, 1), false], ["không app", 2, s(b, 2), true]] as [string, number, number, boolean][]).map(([n, k, at, off], i) => <Pop key={n} at={at} style={{ left: 700, top: 170 + i * 270, width: 1060 }}><Card style={{ height: 240, padding: "0 44px", display: "flex", alignItems: "center", gap: 34 }}><DienThoai size={150} off={off} /><div style={{ width: 210, font: `700 42px ${FONT}` }}>{n}</div><div style={{ display: "flex", gap: 12, width: 500 }}>{Array.from({ length: k }, (_, j) => <Pop key={j} at={at + 12 + j * 4} style={{ position: "relative" }}><Ly size={98} /></Pop>)}</div><div style={{ font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em" }}>{k}</div></Card></Pop>)}
        <Pop at={s(b, 3)} style={{ left: 700, top: 720 }}><Tag size={52}>gấp 3</Tag></Pop><Pop at={w(b, 4, "bán")} style={{ left: 940, top: 726, font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }}>vậy ai cũng cài là bán gấp 3?</Pop><Note left={170} top={850}>ly mỗi tháng · tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Mid at={t5} top={110} size={54}>Tặng quà cho <Acc>1.000 khách</Acc> cài app</Mid>
        {([["trước khi cài", t5 + 14, true], ["sau khi cài", s(b, 6), false]] as [string, number, boolean][]).map(([n, at, off], i) => <Pop key={n} at={at} style={{ left: 240 + i * 740, top: 240, width: 700 }}><Card style={{ height: 460, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, outline: i ? `6px solid ${C.bad}` : undefined }}><div style={{ font: `700 44px ${FONT}`, color: C.ink3 }}>{n}</div><div style={{ display: "flex", alignItems: "center", gap: 40 }}><DienThoai size={190} off={off} /><Ly size={180} /><Ly size={180} /></div><Pop at={i ? w(b, 6, "hai") : at + 8} style={{ position: "relative", font: `800 90px/1 ${DISPLAY}`, letterSpacing: "-.04em" }}>{i ? "vẫn 2 ly" : "2 ly"}</Pop></Card></Pop>)}<Note left={240} top={740} />
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 330, top: 230 }}><Person size={480} look="bun" shirt={ROSE} mood="worried" /></Pop><Pop at={s(b, 8)} style={{ left: 950, top: 300, font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Số đâu có sai</Pop><Pop at={s(b, 9)} style={{ left: 950, top: 450, font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em" }}>Sai <Acc>ở đâu?</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t2 = s(b, 2), k = lerp(f, t2, t2 + 26, 0, 1);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={0} style={{ left: 410, top: 105 }}><SanKhau mo={k} t0={0} /></Pop>
        <Pop at={w(b, 1, "ra")} style={{ left: 800, top: 395 }}><svg width={330} height={70} viewBox="0 0 400 70" style={{ opacity: 1 - k }}><path d="M20 35 H360 M330 10 L366 35 L330 60" fill="none" stroke={C.bad} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="26 16" /></svg></Pop>
        <Pop at={w(b, 3, "giật")} style={{ left: 1545, top: 200 }}><Tag color={C.bad} bg="#FEF2F2" size={46}>kẻ giật dây</Tag></Pop>
      </Phase>
      <Phase from={t4}>
        <Mid at={t4} top={110} size={54}><Swap at={t4} base={<>Hai chữ <Acc>dễ lẫn</Acc></>} steps={[[s(b, 7), <>Cái sau, <Acc c={C.bad}>đầu mình tự thêm</Acc></>], [s(b, 6), <>Biểu đồ <Acc>chỉ cho thấy cái đầu</Acc></>]]} /></Mid>
        {[0, 1].map((i) => <Pop key={i} at={i ? s(b, 5) : t4} style={{ left: 230 + i * 750, top: 230, width: 710 }}><div style={{ opacity: i && f >= s(b, 6) && f < s(b, 7) ? 0.35 : 1 }}><Card style={{ height: 500, padding: "36px 44px", boxSizing: "border-box", outline: (i ? f >= s(b, 7) : f >= s(b, 6) && f < s(b, 7)) ? `6px ${i ? "dashed" : "solid"} ${i ? C.bad : C.acc}` : undefined }}>{i ? <svg width={620} height={250} viewBox="0 0 620 250"><circle cx={110} cy={125} r={84} fill={C.acc} /><circle cx={510} cy={125} r={84} fill={SKY} /><path d="M214 125 H400 M368 92 L404 125 L368 158" fill="none" stroke={C.ink} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></svg> : <svg width={620} height={250} viewBox="0 0 620 250"><path d="M10 240 H610" stroke="#D6D3D1" strokeWidth={5} /><path d="M20 196 L120 150 L220 172 L320 100 L420 118 L520 50 L600 28" fill="none" stroke={C.acc} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /><path d="M20 224 L120 184 L220 204 L320 138 L420 152 L520 92 L600 68" fill="none" stroke={SKY} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></svg>}<div style={{ font: `800 76px ${DISPLAY}`, letterSpacing: "-.04em", marginTop: 26 }}>{i ? "nhân quả" : "tương quan"}</div><div style={{ font: `600 42px ${FONT}`, color: C.ink2, marginTop: 8 }}>{i ? "cái này làm ra cái kia" : "đi cùng nhau"}</div></Card></div></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const Kem: React.FC = () => <svg width={170} height={250} viewBox="0 0 170 250"><path d="M36 104 H134 L91 240 Q85 250 79 240Z" fill="#E0A458" /><path d="M58 104 L104 196 M88 104 L116 162 M112 104 L68 200 M82 104 L55 164" stroke="#A86A2B" strokeWidth={4} strokeLinecap="round" opacity={0.7} /><path d="M106 104 H134 L91 240 Q88 245 85 245 Q108 170 106 104Z" fill="#451A03" opacity={0.2} /><path d="M29 66 a56 56 0 0 1 112 0 Q148 96 130 102 Q118 118 104 104 Q90 122 74 104 Q58 118 44 102 Q22 98 29 66Z" fill="#F9A8D4" /><path d="M104 14 a56 56 0 0 1 37 52 Q148 96 130 102 Q118 118 104 104 L98 108 Q132 70 104 14Z" fill="#831843" opacity={0.17} /><path d="M46 58 Q48 34 68 24" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />{[[70, 62, 30], [100, 46, -30], [112, 78, 50], [60, 84, -20], [88, 82, 10]].map(([x, y, a], i) => <rect key={i} x={x - 7} y={y - 2.5} width={14} height={5} rx={2.5} fill={["#38BDF8", "#FBBF24", "#10B981", "#7C3AED", "#EF4444"][i]} transform={`rotate(${a} ${x} ${y})`} />)}<path d="M86 6 Q92 -8 106 -8" fill="none" stroke="#4D7C0F" strokeWidth={4} strokeLinecap="round" /><circle cx={84} cy={13} r={13} fill="#DC2626" /><circle cx={79.6} cy={8.6} r={3.8} fill="#fff" opacity={0.75} /></svg>;
const Phao: React.FC = () => { const f = useCurrentFrame(); return <svg width={300} height={250} viewBox="0 0 300 250"><g transform={`translate(0 ${Math.sin(f / 10) * 6})`}><circle cx={150} cy={104} r={62} fill="none" stroke="#F8FAFC" strokeWidth={34} /><circle cx={150} cy={104} r={62} fill="none" stroke={C.bad} strokeWidth={34} strokeDasharray="48.7 48.7" /><circle cx={150} cy={104} r={49} fill="none" stroke="#1C1008" strokeWidth={8} opacity={0.14} /><path d="M82 88 A70 70 0 0 1 128 38" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.75} /></g>{[0, 1].map((k) => <path key={k} d={`M0 ${150 + k * 30} ${Array.from({ length: 16 }, (_, i) => `L${i * 20} ${(150 + k * 30 + Math.sin(i / 1.4 + f / 11 + k) * 8).toFixed(1)}`).join(" ")} V250 H0Z`} fill={k ? "#0369A1" : "#38BDF8"} opacity={0.9} />)}</svg>; };
const Troi: React.FC = () => { const f = useCurrentFrame(); return <svg width={260} height={260} viewBox="-130 -130 260 260"><g transform={`rotate(${f * 0.6})`}>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-7} y={-124} width={14} height={34} rx={7} fill={AMBER} transform={`rotate(${i * 30})`} />)}</g><circle r={76} fill="#FBBF24" /><path d="M20 -73 A76 76 0 1 1 -73 21 A84 84 0 0 0 20 -73Z" fill="#B45309" opacity={0.16} /><path d="M-54 -26 A60 60 0 0 1 -22 -56" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><circle cx={-42} cy={14} r={10} fill="#F97316" opacity={0.4} /><circle cx={42} cy={14} r={10} fill="#F97316" opacity={0.4} /><circle cx={-24} cy={-8} r={8} fill="#92400E" /><circle cx={24} cy={-8} r={8} fill="#92400E" /><path d="M-24 18 Q0 42 24 18" fill="none" stroke="#92400E" strokeWidth={7} strokeLinecap="round" /></svg>; };
const Mui: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; c: string; dash?: boolean }> = ({ x1, y1, x2, y2, at, c, dash }) => { const f = useCurrentFrame(), k = lerp(f, at, at + 14, 0, 1), a = Math.atan2(y2 - y1, x2 - x1), ex = x1 + (x2 - x1) * k, ey = y1 + (y2 - y1) * k; return k > 0 ? <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${x1} ${y1} L${ex} ${ey} M${ex - Math.cos(a - 0.6) * 38} ${ey - Math.sin(a - 0.6) * 38} L${ex} ${ey} L${ex - Math.cos(a + 0.6) * 38} ${ey - Math.sin(a + 0.6) * 38}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? "4 24" : undefined} /></svg> : null; };
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t3 = s(b, 3), t6 = s(b, 6), fl = s(b, 5), hit = w(b, 2, "thể"), H = KHOP;
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 310, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>Nghĩ <Acc>ba đường khác</Acc> đã</Pop></Phase>
      <Phase from={t1} to={t3 - 2}>
        <Mid at={t1} top={95} size={54}>1. <Acc>Hên</Acc></Mid>
        {Array.from({ length: 24 }, (_, i) => { const hot = i === H && f >= hit, L = (q: number) => "M" + CAP[i][q].map((v, k) => `${10 + k * 31} ${(80 - v * 68).toFixed(1)}`).join(" L"); return <Pop key={i} at={t1 + 6 + i * 1.5} style={{ left: 200 + (i % 6) * 256, top: 200 + Math.floor(i / 6) * 150 }}><div style={{ width: 236, height: 130, borderRadius: 18, background: "#fff", border: hot ? `6px solid ${C.bad}` : `1px solid ${C.line}`, boxSizing: "border-box", display: "grid", placeItems: "center", opacity: f >= hit && !hot ? 0.35 : 1 }}><svg width={206} height={92}><path d={L(0)} fill="none" stroke={C.acc} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" /><path d={L(1)} fill="none" stroke={SKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" /></svg></div></Pop>; })}
        <Note left={200} top={820}>24 cặp số ngẫu nhiên · khoanh cặp khớp nhất</Note>
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Mid at={t3} top={110} size={54}>2. <Acc>Ngược chiều</Acc></Mid>
        <Pop at={t3 + 4} style={{ left: 300, top: 260, width: 500 }}><Card style={{ height: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}><DienThoai size={240} /><div style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>cài app</div></Card></Pop><Pop at={t3 + 10} style={{ left: 1120, top: 260, width: 500 }}><Card style={{ height: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}><div style={{ display: "flex", gap: 10 }}><Ly size={200} /><Ly size={240} /></div><div style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>ghiền</div></Card></Pop>
        {f < fl ? <><Mui x1={840} y1={470} x2={1080} y2={470} at={w(b, 4, "cài")} c={XAM} />{f >= w(b, 4, "ghiền") && <Pop at={w(b, 4, "ghiền")} style={{ left: 900, top: 340, font: `800 100px ${DISPLAY}`, color: C.bad }}>✕</Pop>}</> : <Mui x1={1080} y1={470} x2={840} y2={470} at={fl} c={C.acc} />}
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={90} size={54}>3. <Acc>Kẻ thứ ba</Acc></Mid>
        <Pop at={w(b, 7, "kem")} style={{ left: 330, top: 490, width: 460 }}><Card style={{ height: 340, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><Kem /><div style={{ font: `700 42px ${FONT}` }}>kem bán chạy</div></Card></Pop><Pop at={w(b, 7, "mà")} style={{ left: 1130, top: 490, width: 460 }}><Card style={{ height: 340, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><Phao /><div style={{ font: `700 42px ${FONT}` }}>đuối nước tăng</div></Card></Pop>
        <Phase from={s(b, 8)} to={s(b, 9) + 4}><Mui x1={820} y1={660} x2={1100} y2={660} at={s(b, 8)} c={XAM} /><Pop at={w(b, 8, "có")} style={{ left: 910, top: 535, font: `800 100px ${DISPLAY}`, color: C.bad }}>✕</Pop></Phase>
        <Pop at={s(b, 9)} style={{ left: 830, top: 190 }}><Troi /></Pop><Mui x1={830} y1={400} x2={690} y2={475} at={s(b, 9) + 10} c={AMBER} /><Mui x1={1090} y1={400} x2={1230} y2={475} at={s(b, 9) + 10} c={AMBER} /><Pop at={w(b, 9, "nóng")} style={{ left: 1130, top: 250, font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em", color: "#B45309" }}>trời nóng</Pop>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const R2 = rng(3), cua = Array.from({ length: 200 }, (_, i) => [R2(), i % 2]).sort((x, y) => x[0] - y[0]).map((v) => v[1]);
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t9 = s(b, 9), sp = w(b, 3, "chia"), k0 = lerp(f, sp, sp + 34, 0, 1), k = k0 * k0 * (3 - 2 * k0), n = [0, 0];
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Làm sao biết chắc?</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 380, textAlign: "center", font: `800 130px/1.15 ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>Đụng thử</Acc> một cái</Pop></Phase>
      <Phase from={t2} to={t9 - 2}>
        <Mid at={t2} top={90} size={52}><Swap at={t2} base={<>200 khách <Acc>chưa có app</Acc></>} steps={[[s(b, 6), <>Hai bên <Acc>giống nhau từ đầu</Acc></>], [s(b, 3), <>Tung đồng xu, <Acc>chia hai bên</Acc></>]]} /></Mid>
        <Pop at={s(b, 3)} style={{ left: 885, top: 180 }}><Xu size={150} flip={lerp(f, s(b, 3), sp + 20, 1.5, 0)} /></Pop>
        {[0, 1].map((i) => <Pop key={i} at={s(b, 4 + i)} style={{ left: 200 + i * 810, top: 200, width: 710, textAlign: "center" }}><Tag size={46} color={i ? C.ink2 : C.accInk} bg={i ? "#F5F5F4" : C.accSoft}>{i ? "để yên" : "mời cài app"}</Tag></Pop>)}
        {Array.from({ length: 200 }, (_, i) => { const g = cua[i], j = n[g]++, x0 = 260 + (i % 25) * 57, y0 = 360 + Math.floor(i / 25) * 55, x1 = 220 + g * 810 + (j % 14) * 49, y1 = 360 + Math.floor(j / 14) * 55, ruot = i % 20 === 3 || i % 20 === 8, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k, show = f >= t2 + i * 0.12; return show && <svg key={i} width={40} height={46} style={{ position: "absolute", left: x, top: y }}><circle cx={20} cy={11} r={10} fill={ruot && f >= s(b, 7) ? AMBER : f >= s(b, 4) && !g ? C.acc : f >= s(b, 5) && g ? "#78716C" : XAM} /><path d="M2 45 Q2 25 20 25 Q38 25 38 45Z" fill={ruot && f >= s(b, 7) ? AMBER : f >= s(b, 4) && !g ? C.acc : f >= s(b, 5) && g ? "#78716C" : XAM} /></svg>; })}
        <Pop at={s(b, 7)} style={{ left: 200, top: 822 }}><Tag size={36} color="#B45309" bg="#FEF3C7">vàng: người ghiền, bên nào cũng có</Tag></Pop><Pop at={s(b, 8)} style={{ left: 1010, top: 822 }}><Tag size={36} color="#B45309" bg="#FEF3C7">trời nóng, cũng nóng đều</Tag></Pop>
      </Phase>
      <Phase from={t9}>
        <Mid at={t9} top={100} size={54}><Swap at={t9} base={<>Một tháng sau</>} steps={[[s(b, 12), <>App gần như <Acc c={C.bad}>không làm ai mua thêm</Acc></>]]} /></Mid>
        {([["được mời cài", 2.1, "2,1", C.acc, s(b, 10)], ["để yên", 2, "2,0", "#78716C", s(b, 11)]] as [string, number, string, string, number][]).map(([t, v, l, c, at], i) => <React.Fragment key={t}><div style={{ position: "absolute", left: 330 + i * 360, top: 730 - v * 200 * lerp(f, at, at + 18, 0, 1), width: 260, height: v * 200 * lerp(f, at, at + 18, 0, 1), background: c, borderRadius: "18px 18px 0 0" }} /><Pop at={at + 8} style={{ left: 330 + i * 360, top: 730 - v * 200 - 96, width: 260, textAlign: "center", font: `800 80px ${DISPLAY}`, letterSpacing: "-.04em" }}>{l}</Pop><Pop at={at} style={{ left: 310 + i * 360, top: 746, width: 300, textAlign: "center", font: `600 42px ${FONT}`, color: C.ink2 }}>{t}</Pop></React.Fragment>)}<div style={{ position: "absolute", left: 270, top: 730, width: 740, height: 5, background: XAM }} />
        <Pop at={s(b, 13)} style={{ left: 1130, top: 300, width: 560 }}><Card style={{ height: 330, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}><Icon name="box" size={140} color={AMBER} /><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }}><Strike at={s(b, 13) + 18}>1.000 phần quà</Strike></div></Card></Pop><Note left={270} top={830}>ly mỗi tháng · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const CotDoi: React.FC<{ x: number; t: string; a: number; k: number; la: string; lk: string; aa: number; ak: number; at: number }> = ({ x, t, a, k, la, lk, aa, ak, at }) => { const f = useCurrentFrame(); return <><Pop at={at} style={{ left: x, top: 742, width: 560, textAlign: "center", font: `700 46px ${FONT}` }}>{t}</Pop>{([[a, la, C.acc, aa], [k, lk, XAM, ak]] as [number, string, string, number][]).map(([v, l, c, t0], i) => <React.Fragment key={i}><div style={{ position: "absolute", left: x + 60 + i * 230, top: 725 - v * 66 * lerp(f, t0, t0 + 16, 0, 1), width: 210, height: v * 66 * lerp(f, t0, t0 + 16, 0, 1), background: c, borderRadius: "16px 16px 0 0" }} /><Pop at={t0 + 8} style={{ left: x + 60 + i * 230, top: 725 - v * 66 - 84, width: 210, textAlign: "center", font: `800 68px ${DISPLAY}`, letterSpacing: "-.04em" }}>{l}</Pop></React.Fragment>)}</>; };
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t8 = s(b, 8), t9 = s(b, 9);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 240, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Không chia được thì sao?</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 390, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>So <Acc>trong cùng một nhóm</Acc></Pop></Phase>
      <Phase from={t2} to={t8 - 2}>
        <Mid at={t2} top={95} size={54}><Swap at={t2} base={<>Khách ruột với <Acc>khách ruột</Acc></>} steps={[[s(b, 7), <>Cái gấp ba <Acc c={C.bad}>biến mất tiêu</Acc></>], [s(b, 5), <>Vãng lai với <Acc>vãng lai</Acc></>]]} /></Mid>
        <CotDoi x={280} t="khách ruột" a={6.1} k={6} la="6,1" lk="6,0" at={t2} aa={s(b, 3)} ak={s(b, 4)} /><CotDoi x={1000} t="khách vãng lai" a={2.1} k={1.9} la="2,1" lk="1,9" at={s(b, 5)} aa={s(b, 6)} ak={w(b, 6, "với")} /><div style={{ position: "absolute", left: 260, top: 725, width: 1360, height: 5, background: XAM }} />
        <Pop at={s(b, 3)} style={{ left: 1130, top: 230, display: "flex", gap: 40, font: `600 40px ${FONT}` }}>{[["có app", C.acc], ["không app", XAM]].map(([n, c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 38, height: 38, borderRadius: 8, background: c }} />{n}</span>)}</Pop><Note left={260} top={830}>ly mỗi tháng · số minh hoạ</Note>
      </Phase>
      <Phase from={t8} to={t9 - 2}>
        <Mid at={t8} top={110} size={54}>Người có app <Acc>đa số là khách ruột</Acc></Mid>
        {([["có app", 39], ["không app", 1]] as [string, number][]).map(([n, r], i) => <Pop key={n} at={t8 + 6 + i * 10} style={{ left: 260 + i * 720, top: 230, width: 680 }}><Card style={{ padding: "34px 44px 40px" }}><div style={{ font: `700 46px ${FONT}`, marginBottom: 24 }}>{n}</div><div style={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 16 }}>{Array.from({ length: 40 }, (_, j) => <svg key={j} width={54} height={60} viewBox="0 0 40 46"><circle cx={20} cy={11} r={10} fill={j < r ? AMBER : "#D6D3D1"} /><path d="M2 45 Q2 25 20 25 Q38 25 38 45Z" fill={j < r ? AMBER : "#D6D3D1"} /></svg>)}</div></Card></Pop>)}<Pop at={t8 + 24} style={{ left: 260, top: 780 }}><Tag size={40} color="#B45309" bg="#FEF3C7">vàng: khách ruột</Tag></Pop><Note left={1350} top={800}>số minh hoạ</Note>
      </Phase>
      <Phase from={t9}>{([["Không chắc bằng đồng xu", "nhưng đỡ bị lừa", "target", SKY, t9, s(b, 10)], ["Gấp 3 vẫn xài được", "chỉ chỗ khách ruột", "heart", ROSE, s(b, 11), s(b, 12)]] as [string, string, "target" | "heart", string, number, number][]).map(([a, d, ic, c, at, a2], i) => <Pop key={a} at={at} style={{ left: 220 + i * 750, top: 210, width: 730 }}><Card style={{ height: 480, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}><Icon name={ic} size={180} color={c} /><div style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{a}</div><Pop at={a2} style={{ position: "relative" }}><Tag size={42}>{d}</Tag></Pop></Card></Pop>)}</Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const t2 = s(b, 2), t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 270, textAlign: "center", font: `800 96px/1.25 ${DISPLAY}`, letterSpacing: "-.04em" }}>Không công cụ nào<br /><Acc>chứng minh nhân quả</Acc> giùm bạn</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 570, textAlign: "center" }}><Tag size={48} color={C.ink2} bg="#F5F5F4">Semanio cũng vậy</Tag></Pop></Phase>
      <Phase from={t2} to={t6 - 2}>
        <Pop at={t2} style={{ left: 330, top: 95, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 36, height: 690, boxSizing: "border-box" }}>
          <Pop at={w(b, 3, "so")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>So số ly có app và không app, tách khách ruột, khách vãng lai</UserBubble></Pop>
          <Pop at={w(b, 3, "tách")} style={{ position: "relative", border: `1px solid ${C.line}`, borderRadius: 20, overflow: "hidden", marginTop: 26 }}>{[["nhóm", "có app", "không app"], ["Tất cả", "6,0", "2,0"], ["Khách ruột", "6,1", "6,0"], ["Khách vãng lai", "2,1", "1,9"]].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 74 : 54, alignItems: "center", background: i ? undefined : "#F5F5F4", borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} ${i ? 42 : 32}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: k ? 380 : 428, paddingLeft: 36, boxSizing: "border-box" }}>{v}</span>)}</div>)}</Pop>
          <Pop at={s(b, 4)} style={{ position: "relative", display: "flex", justifyContent: "flex-end", marginTop: 26 }}><UserBubble>/validate-analysis</UserBubble></Pop>
          <Pop at={s(b, 5)} style={{ position: "relative", marginTop: 22, display: "flex", alignItems: "center", gap: 22, background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: 18, padding: "20px 28px", font: `600 36px/1.35 ${FONT}` }}><svg width={54} height={50} viewBox="0 0 54 50" style={{ flexShrink: 0 }}><path d="M27 3 L52 47 H2Z" fill={AMBER} /><path d="M27 18 V32 M27 39 V41" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></svg><span>Số gộp chênh 3 lần, trong từng nhóm gần như không chênh.</span></Pop>
        </div></AppWindow></Pop><Note left={330} top={855}>ly mỗi tháng · màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t6}><Pop at={t6} style={{ left: 810, top: 170 }}><Xu size={300} /></Pop><Pop at={w(b, 6, "việc")} style={{ left: 0, right: 0, top: 520, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.05em" }}>Chia khách là <Acc>việc của bạn</Acc></Pop><Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 680, textAlign: "center" }}><Tag size={48} color={C.ok} bg="#ECFDF5">rẻ thôi</Tag></Pop></Phase>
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
      <Phase from={0} to={t1 - 2}><Mid at={0} top={120} size={56}>Hai đường đi lên, <Acc>khoan vỗ tay</Acc></Mid><svg width={1300} height={560} viewBox="0 0 1300 560" style={{ position: "absolute", left: 310, top: 240 }}><path d="M20 540 H1280" stroke="#D6D3D1" strokeWidth={6} />{[["M40 440 L240 370 L440 410 L640 260 L840 290 L1040 130 L1240 80", C.acc], ["M40 510 L240 450 L440 480 L640 340 L840 366 L1040 216 L1240 170", SKY]].map(([d, c], i) => <path key={c} d={d} fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={lerp(f, 4 + i * 6, 54 + i * 6, 1, 0)} />)}</svg></Phase>
      <Phase from={t1} to={t2 - 2}><Pop at={t1} style={{ left: 410, top: 60 }}><SanKhau mo={1} t0={t1} /></Pop><Pop at={t1 + 6} style={{ left: 0, right: 0, top: 778, textAlign: "center", font: `800 76px ${DISPLAY}`, letterSpacing: "-.04em" }}>Ai đang <Acc>giật dây</Acc>?</Pop></Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Hai con rối" },
  "02": { S: B02, tag: "Ba đường khác" },
  "03": { S: B03, tag: "Tung đồng xu" },
  "04": { S: B04, tag: "So cùng nhóm" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CONROI = LV.total;
export const LongConRoi = LV.Video;
