import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/mau-va-tong-the/timings.json";
import BJ from "../../videos/mau-va-tong-the/beats.json";
import { ti, Khi } from "./mem";

/* BẢN DÀI "Mẫu và tổng thể: ba khách khen" (slug mau-va-tong-the). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Các lần bốc bi là mô phỏng thật (bốc không hoàn lại từ 600 đỏ / 400 xanh, hạt giống cố định). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "mau-va-tong-the");
([["Một trăm phần trăm", "100%"], ["một nghìn viên", "1.000 viên"], ["Sáu trăm đỏ", "600 đỏ"], ["bốn trăm xanh", "400 xanh"], ["hai trăm viên", "200 viên"], ["sáu mươi phần trăm", "60%"], ["một nghìn sáu", "1.600"], ["một trăm người", "100 người"], ["bốn trăm người", "400 người"], ["năm trăm người", "500 người"], ["Năm trăm người", "500 người"], ["Chín mươi phần trăm", "90%"], ["ba mươi ba phần trăm", "33%"], ["năm phần trăm", "5%"], ["chín trăm sáu mươi", "960"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const RED = "#EF4444", BLUE = "#3B82F6";
let seed = 20;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const draw = (n: number) => { let r = 600, t = 1000, k = 0; for (let i = 0; i < n; i++) { if (rnd() < r / t) { k++; r--; } t--; } return k; };
const D3 = Array.from({ length: 10 }, () => draw(3)), D10 = Array.from({ length: 10 }, () => draw(10)), D200 = Array.from({ length: 10 }, () => draw(200));
const Bi: React.FC<{ c: string; size?: number }> = ({ c, size = 90 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={47} fill={c} /><ellipse cx={36} cy={30} rx={15} ry={9} fill="#fff" opacity={0.55} transform="rotate(-30 36 30)" /></svg>;
/** hộp 1.000 viên bi, 40 x 25 */
const COLORS = (() => { const a = Array.from({ length: 1000 }, (_, i) => i < 600); let q = 7; for (let i = 999; i > 0; i--) { q = (q * 16807) % 2147483647; const j = q % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
const Hop: React.FC<{ W?: number; at?: number }> = ({ W = 720, at = 0 }) => { const f = useCurrentFrame(); return <svg width={W} height={W * 0.68} viewBox="0 0 440 299" style={{ overflow: "visible" }}><path d="M4 20 V276 Q4 292 20 292 H420 Q436 292 436 276 V20" fill="#FAFAF9" stroke="#78716C" strokeWidth={8} strokeLinecap="round" />{COLORS.map((r, i) => <circle key={i} cx={22 + (i % 40) * 10.15} cy={34 + Math.floor(i / 40) * 10.1} r={4.5} fill={r ? RED : BLUE} opacity={lerp(f, at + (25 - Math.floor(i / 40)) * 0.8, at + 6 + (25 - Math.floor(i / 40)) * 0.8, 0, 1)} />)}</svg>; };

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t10 = s(b, 10);
  const P: [string, "bob" | "long" | "glasses", string, string][] = [["Mê quá chị ơi!", "bob", ROSE, "em họ"], ["Đúng thứ em cần", "long", SKY, "bạn thân"], ["Sẽ mua thêm!", "glasses", EMERALD, "dễ tính sẵn"]];
  return (
    <>
      <Phase from={0} to={t10 - 2}>
        {P.map(([q, l, c, who], i) => <Pop key={q} at={s(b, 1) - 20 + i * 8} style={{ left: 250 + i * 500, top: 170, width: 420, textAlign: "center" }}><div style={{ background: c, color: "#fff", borderRadius: 28, padding: "22px 20px", font: `700 38px ${FONT}` }}>{q}</div><div style={{ display: "grid", placeItems: "center", marginTop: 26 }}><Person size={290} shirt={c} look={l} mood="happy" /></div><Pop at={s(b, 7 + i)} style={{ position: "relative", marginTop: 22 }}><Tag color="#92400E" bg="#FEF3C7" size={44}>{who}</Tag></Pop></Pop>)}
        <Phase from={s(b, 2)} to={t5 - 2}><Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 610, textAlign: "center", font: `800 130px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.ok }}>100% khen</Pop><Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 750, display: "flex", justifyContent: "center", gap: 20 }}>{[0, 1, 2].map((i) => <Pop key={i} at={s(b, 4) + i * 5} style={{ position: "relative" }}><Icon name="box" size={90} color={AMBER} /></Pop>)}</Pop></Phase>
        <Khi tu={t5}><Note left={250} top={810}>tình huống minh hoạ</Note></Khi>
      </Phase>
      <Phase from={t10}><Pop at={t10} style={{ left: 0, right: 0, top: 320, textAlign: "center", font: `800 120px/1.2 ${DISPLAY}`, letterSpacing: "-.04em" }}>Bao nhiêu người<br /><Acc>mới đủ tin?</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t6 = s(b, 6), t10 = s(b, 10);
  const Y = (v: number) => 690 - v * 440;
  const cols: [number[], number, string, number, number][] = [[D3, 3, "3 viên", t6 - 60, 0], [D10, 10, "10 viên", t6, 0], [D200, 200, "200 viên", s(b, 8), 0]].map((x) => x as [number[], number, string, number, number]);
  return (
    <>
      <Phase from={0} to={t3 - 2}><Pop at={0} style={{ left: 250, top: 190 }}><Hop W={840} /></Pop><Pop at={s(b, 1)} style={{ left: 1210, top: 280, display: "flex", alignItems: "center", gap: 28, font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em" }}><Bi c={RED} />600</Pop><Pop at={w(b, 1, "400")} style={{ left: 1210, top: 420, display: "flex", alignItems: "center", gap: 28, font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em" }}><Bi c={BLUE} />400</Pop><Pop at={s(b, 2)} style={{ left: 1210, top: 580 }}><Tag size={42}>nhắm mắt bốc</Tag></Pop></Phase>
      <Phase from={t3} to={t6 - 2}>
        <Mid at={t3} top={110} size={50}>Bốc <Acc>3 viên</Acc>, mười lần</Mid>
        {D3.map((k, i) => { const at = t3 + 6 + i * 6, one = k === 0 || k === 3; return <Pop key={i} at={at} style={{ left: 250 + (i % 5) * 290, top: 220 + Math.floor(i / 5) * 250, width: 270 }}><div style={{ background: "#fff", border: one && f >= w(b, 4, "gần") ? `6px solid ${C.bad}` : `2px solid ${C.line}`, borderRadius: 26, height: 210, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}><div style={{ display: "flex", gap: 8 }}>{[0, 1, 2].map((j) => <Bi key={j} c={j < k ? RED : BLUE} size={70} />)}</div><span style={{ font: `800 40px ${DISPLAY}`, color: C.ink2 }}>{Math.round(k / 3 * 100)}% đỏ</span></div></Pop>; })}
        <Pop at={w(b, 4, "gần")} style={{ left: 0, right: 0, top: 735, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={42}>gần 3 trên 10 lần ra toàn một màu</Tag></Pop>
      </Phase>
      <Phase from={t6} to={t10 - 2}>
        <Mid at={t6} top={105} size={50}><Swap at={t6} base={<>Bốc 10 viên: <Acc>vẫn còn nhảy</Acc></>} steps={[[s(b, 8), <>Bốc nhiều thì <Acc>tụm lại quanh 60%</Acc></>]]} /></Mid>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M330 230 V700 H1640" fill="none" stroke="#A8A29E" strokeWidth={5} />{[0, 0.5, 1].map((v) => <text key={v} x={310} y={Y(v) + 10} textAnchor="end" style={{ font: `600 30px ${FONT}` }} fill={C.ink3}>{v * 100}%</text>)}<line x1={330} x2={1640} y1={Y(0.6)} y2={Y(0.6)} stroke={RED} strokeWidth={4} strokeDasharray="14 10" /><text x={1655} y={Y(0.6) + 11} style={{ font: `800 34px ${DISPLAY}` }} fill={RED}>60%</text>
          {cols.map(([d, n, t, a], c) => <g key={n} opacity={0 + (1 - 0) * ti(f, a)}><text x={560 + c * 430} y={750} textAnchor="middle" style={{ font: `700 36px ${FONT}` }}>{t}</text>{d.map((k, i) => <circle key={i} cx={560 + c * 430 + (i - 4.5) * 32} cy={Y(k / n)} r={15} fill={[AMBER, SKY, C.acc][c]} opacity={0.9 * lerp(f, a + i * 2, a + 6 + i * 2, 0, 1)} stroke="#fff" strokeWidth={3} />)}</g>)}</svg>
        <Note left={330} top={790}>tỷ lệ đỏ mỗi lần bốc · mỗi chấm một lần · mô phỏng</Note>
      </Phase>
      <Phase from={t10}><Pop at={t10} style={{ left: 260, top: 220 }}><Hop W={640} at={t10 - 40} /></Pop><Pop at={t10} style={{ left: 1010, top: 240, font: `800 66px/1.3 ${DISPLAY}`, letterSpacing: "-.03em" }}>Cái hộp <Acc>không đổi</Acc></Pop><Pop at={s(b, 11)} style={{ left: 1010, top: 350, font: `700 46px ${FONT}`, color: C.ink2 }}>chỉ số viên bốc là đổi</Pop><Pop at={s(b, 12)} style={{ left: 1010, top: 470, display: "flex", alignItems: "center", gap: 20 }}>{(["bob", "long", "glasses"] as const).map((l, i) => <Person key={l} size={130} shirt={[ROSE, SKY, EMERALD][i]} look={l} mood="happy" />)}<span style={{ font: `800 70px ${FONT}`, color: C.ink3 }}>=</span>{[RED, RED, RED].map((c, i) => <Bi key={i} c={c} size={74} />)}</Pop></Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t6 = s(b, 6);
  const R: [number, string, number, string, number, number][] = [[100, "100", 10, "±10", s(b, 2), w(b, 2, "mười")], [400, "400", 5, "±5", s(b, 3), w(b, 3, "lệch")], [1600, "1.600", 2.5, "±2,5", s(b, 4), s(b, 4)]];
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 270, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em" }}>Càng nhiều <Acc>càng tốt?</Acc></Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 460, textAlign: "center", font: `700 54px ${FONT}`, color: C.ink2 }}>đúng, nhưng càng về sau càng ít lời</Pop></Phase>
      <Phase from={t2} to={t6 - 2}>
        <Mid at={t2} top={110} size={50}><Swap at={t2} base={"Có thể lệch bao nhiêu?"} steps={[[s(b, 5), <>Chính xác <Acc>gấp đôi</Acc>, tốn công <Acc c={C.bad}>gấp bốn</Acc></>]]} /></Mid>
        {R.map(([n, l, e, et, at, ae], i) => <React.Fragment key={n}><Pop at={at} style={{ left: 210, top: 235 + i * 175, width: 560, height: 140, display: "flex", alignItems: "center", gap: 26 }}><span style={{ width: 170, textAlign: "right", font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{l}</span><svg width={350} height={130}>{Array.from({ length: n / 20 }, (_, k) => <circle key={k} cx={10 + Math.floor(k / 6) * 24} cy={12 + (k % 6) * 21} r={8.5} fill={["#A78BFA", "#8B5CF6", C.acc][i]} />)}</svg></Pop><Pop at={ae} style={{ left: 810, top: 235 + i * 175 }}><svg width={900} height={140}><line x1={0} x2={640} y1={70} y2={70} stroke="#D6D3D1" strokeWidth={5} strokeLinecap="round" /><rect x={320 - e * 28 * lerp(f, ae, ae + 14, 0, 1)} y={44} width={e * 56 * lerp(f, ae, ae + 14, 0, 1)} height={52} rx={14} fill={["#FCA5A5", "#FCD34D", "#6EE7B7"][i]} /><circle cx={320} cy={70} r={11} fill={C.ink} /><text x={670} y={90} style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{et}</text></svg></Pop></React.Fragment>)}
        <Note left={384} top={775}>mỗi chấm = 20 người · sai số ở mức tin cậy 95%, chọn ngẫu nhiên, tỷ lệ quanh 50% · điểm phần trăm</Note>
      </Phase>
      <Phase from={t6}>
        <div style={{ position: "absolute", left: 300, right: 300, top: 470, height: 12, borderRadius: 8, background: "#E7E5E4" }} />
        {([["3", 330, C.bad, w(b, 6, "ba"), "quá ít"], ["vài trăm", 960, EMERALD, w(b, 7, "vài"), "quyết được rồi"], ["10.000", 1590, "#A8A29E", w(b, 6, "mười"), "chưa cần"]] as [string, number, string, number, string][]).map(([t, x, c, at, n]) => <Pop key={t} at={at} style={{ left: x - 260, top: 300, width: 520, textAlign: "center" }}><div style={{ font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{t}</div><div style={{ width: 50, height: 50, borderRadius: 40, background: c, margin: "46px auto 40px", border: "8px solid #fff", boxSizing: "border-box" }} /><Tag color="#fff" bg={c} size={38}>{n}</Tag></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
/** thành phố nhìn từ trên + ô cửa sổ */
const Pho: React.FC<{ win: number; turn: number }> = ({ win, turn }) => <svg width={1500} height={560} viewBox="0 0 1500 560"><defs><clipPath id="cua"><rect x={750 - win / 2} y={280 - win * 0.33} width={win} height={win * 0.66} rx={16} /></clipPath></defs><rect width={1500} height={560} rx={30} fill="#292524" />
  <g clipPath="url(#cua)"><g opacity={1 - turn}><rect width={1500} height={560} fill="#BAE6FD" />{Array.from({ length: 22 }, (_, i) => { const h = 140 + ((i * 73) % 250), c = ["#A78BFA", "#38BDF8", "#FDBA74", "#6EE7B7", "#FDA4AF"][i % 5]; return <g key={i}><rect x={i * 70 - 10} y={560 - h} width={62} height={h} fill={c} />{Array.from({ length: Math.floor(h / 44) }, (_, k) => <g key={k} fill="#fff" opacity={0.7}><rect x={i * 70 + 2} y={574 - h + k * 44} width={14} height={18} /><rect x={i * 70 + 26} y={574 - h + k * 44} width={14} height={18} /></g>)}</g>; })}<circle cx={1050} cy={90} r={44} fill="#FDE047" /></g>
    <g opacity={turn}><rect width={1500} height={560} fill="#D6D3D1" /><path d="M0 0 H650 L710 560 H0 Z" fill="#A8A29E" /><path d="M1500 0 H850 L790 560 H1500 Z" fill="#8C8580" /><path d="M650 0 H850 L790 560 H710 Z" fill="#E7E5E4" />{[0, 1, 2, 3, 4, 5, 6].map((r) => [0, 1, 2, 3, 4].map((q) => <rect key={`${r}-${q}`} x={330 + q * 62 + (r % 2) * 20} y={40 + r * 74} width={50} height={26} rx={3} fill="#8C8580" opacity={0.55} />))}<rect x={960} y={300} width={90} height={130} rx={10} fill="#44403C" /><rect x={950} y={286} width={110} height={20} rx={8} fill="#292524" /></g></g>
  <rect x={750 - win / 2} y={280 - win * 0.33} width={win} height={win * 0.66} rx={16} fill="none" stroke="#FEF3C7" strokeWidth={16} /><path d={`M750 ${280 - win * 0.33} V${280 + win * 0.33}`} stroke="#FEF3C7" strokeWidth={9} /></svg>;
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t5 = s(b, 5), t8 = s(b, 8);
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 330, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em" }}>Chọn <Acc>đàng hoàng</Acc></Pop></Phase>
      <Phase from={t1} to={t5 - 2}>
        <Mid at={t1} top={100} size={48}>500 người <Acc>trong nhóm VIP</Acc></Mid>
        <Pop at={t1} style={{ left: 220, top: 200, width: 900 }}><Card style={{ padding: 40, height: 560, boxSizing: "border-box", border: `4px solid ${AMBER}` }}><Tag color="#92400E" bg="#FEF3C7" size={38}>nhóm khách VIP</Tag><div style={{ display: "grid", gridTemplateColumns: "repeat(20,1fr)", gap: 9, marginTop: 30 }}>{Array.from({ length: 100 }, (_, i) => <span key={i} style={{ height: 30, borderRadius: 18, background: f < s(b, 2) ? "#D6D3D1" : i < 90 ? EMERALD : "#FCA5A5" }} />)}</div><Pop at={s(b, 2)} style={{ position: "relative", marginTop: 26, font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.ok }}>90% <span style={{ font: `700 44px ${FONT}`, letterSpacing: 0 }}>hài lòng</span></Pop></Card></Pop>
        <Pop at={s(b, 4)} style={{ left: 1200, top: 250 }}><div style={{ display: "flex", gap: 10 }}>{(["short", "bun", "curly"] as const).map((l, i) => <Person key={l} size={170} shirt="#A8A29E" look={l} mood={i % 2 ? "worried" : "blank"} />)}</div><div style={{ font: `700 42px/1.35 ${FONT}`, marginTop: 30 }}>người không hài lòng:<br /><Acc c={C.bad}>đâu có ở trong nhóm</Acc></div></Pop>
        <Note left={220} top={790}>mỗi chấm = 5 người · số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t8 - 2}>
        <Mid at={t5} top={90} size={48}><Swap at={t5} base={"Nhìn thành phố qua cửa sổ"} steps={[[s(b, 7), <>Cửa quay vô hẻm: <Acc c={C.bad}>to cỡ nào cũng là hẻm</Acc></>], [s(b, 6), <>Cửa to: <Acc>thấy rộng hơn</Acc></>]]} /></Mid>
        <Pop at={t5} style={{ left: 210, top: 190 }}><Pho win={f < s(b, 7) ? 230 + 330 * lerp(f, s(b, 6), s(b, 6) + 16, 0, 1) : 560 + 210 * lerp(f, w(b, 7, "phóng"), w(b, 7, "phóng") + 22, 0, 1)} turn={lerp(f, s(b, 7), s(b, 7) + 14, 0, 1)} /></Pop>
      </Phase>
      <Phase from={t8}>
        {([["3 người", "mình còn nghi", "neutral", s(b, 9), C.ink2, C.bg2], ["500 người, lệch", "mình tin", "happy", s(b, 10), C.bad, "#FEF2F2"]] as [string, string, "neutral" | "happy", number, string, string][]).map(([t, r, m, at, c, bg], i) => <Pop key={t} at={t8 + i * 6} style={{ left: 280 + i * 700, top: 200, width: 660 }}><Card style={{ padding: 40, height: 520, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div><div style={{ display: "grid", placeItems: "center", marginTop: 28 }}><Person size={250} shirt={SKY} look="bob" mood={f >= at ? m : "blank"} /></div><Pop at={at} style={{ position: "relative", marginTop: 26 }}><Tag color={c} bg={bg} size={44}>{r}</Tag></Pop></Card></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5), t8 = s(b, 8);
  const Two: React.FC<{ rows: [React.ReactNode, string, string, number, number, string][]; }> = ({ rows }) => <>{rows.map(([ic, t, n, at, a2, c], i) => <Pop key={t} at={at} style={{ left: 260 + i * 720, top: 220, width: 680 }}><Card style={{ padding: 40, height: 520, boxSizing: "border-box", textAlign: "center" }}><div style={{ height: 240, display: "grid", placeItems: "center" }}>{ic}</div><div style={{ font: `700 46px ${FONT}`, marginTop: 20 }}>{t}</div><Pop at={a2} style={{ position: "relative", marginTop: 26 }}><Tag color="#fff" bg={c} size={44}>{n}</Tag></Pop></Card></Pop>)}</>;
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 320, textAlign: "center", font: `800 120px/1.2 ${DISPLAY}`, letterSpacing: "-.04em" }}>Bao nhiêu là đủ?{f >= s(b, 1) && <><br /><Acc>Tuỳ hai chuyện</Acc></>}</Pop></Phase>
      <Phase from={t2} to={t5 - 2}><Mid at={t2} top={110} size={50}>1. Quyết sai thì <Acc>mất gì?</Acc></Mid><Two rows={[[<span key="n" style={{ background: Math.floor(Math.max(0, f - s(b, 3)) / 16) % 2 ? EMERALD : C.acc, color: "#fff", borderRadius: 60, padding: "28px 70px", font: `800 60px ${FONT}` }}>Mua ngay</span>, "đổi màu nút", "vài chục người", s(b, 3), w(b, 3, "vài"), EMERALD], [<svg key="s" width={330} height={240} viewBox="0 0 330 240"><rect x={35} y={86} width={260} height={150} fill="#FFF7ED" stroke="#E7D3BC" strokeWidth={4} /><path d="M20 50 H310 L322 96 H8 Z" fill={ROSE} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${8 + i * 52.3} 96 a26 20 0 0 0 52.3 0 Z`} fill={i % 2 ? "#fff" : ROSE} />)}<rect x={62} y={136} width={120} height={64} rx={6} fill="#BAE6FD" /><rect x={214} y={132} width={52} height={104} rx={5} fill="#92400E" /><rect x={95} y={8} width={140} height={46} rx={10} fill="#44403C" /><text x={165} y={41} textAnchor="middle" style={{ font: `800 27px ${DISPLAY}` }} fill="#fff">MỚI</text></svg>, "mở thêm chi nhánh", "hỏi kỹ hơn nhiều", s(b, 4), w(b, 4, "phải"), C.bad]]} /></Phase>
      <Phase from={t5} to={t8 - 2}><Mid at={t5} top={110} size={50}>2. Khách có <Acc>khác nhau nhiều</Acc> không?</Mid><Two rows={[[<div key="a" style={{ display: "flex" }}>{[0, 1, 2].map((i) => <Person key={i} size={190} shirt={SKY} look="short" mood="happy" />)}</div>, "ai cũng giống ai", "hỏi ít cũng đủ", s(b, 6), w(b, 6, "hỏi"), EMERALD], [<div key="b" style={{ display: "flex" }}><Person size={190} shirt={ROSE} look="long" mood="happy" /><Person size={190} shirt="#57534E" look="glasses" mood="worried" /><Person size={190} shirt={AMBER} look="curly" mood="happy" /></div>, "người mê người ghét", "hỏi nhiều hơn", s(b, 7), w(b, 7, "phải"), C.bad]]} /></Phase>
      <Phase from={t8}>
        <Mid at={t8} top={110} size={50}>Đọc <Acc>lời chê</Acc> cũng vậy</Mid>
        {([["1 / 100", "có khi là xui", 1, s(b, 9), "#A8A29E"], ["15 / 100", "gọi bên đóng gói đi", 15, s(b, 10), C.bad]] as [string, string, number, number, string][]).map(([t, r, n, at, c], i) => <Pop key={t} at={at} style={{ left: 260 + i * 720, top: 210, width: 680 }}><Card style={{ padding: 36, height: 540, boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ font: `800 74px ${DISPLAY}`, letterSpacing: "-.04em", color: i ? C.bad : C.ink }}>{t}</span><svg width={120} height={100} viewBox="0 0 120 100"><path d="M14 34 L58 26 L70 44 L108 32 V90 H14 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth={4} strokeLinejoin="round" /><path d="M58 26 L64 60 L70 44 M30 60 L44 74" fill="none" stroke="#C2410C" strokeWidth={4} strokeLinecap="round" /></svg></div><div style={{ display: "grid", gridTemplateColumns: "repeat(20,1fr)", gap: 8, marginTop: 24 }}>{Array.from({ length: 100 }, (_, k) => <span key={k} style={{ height: 23, borderRadius: 14, background: (k * 37) % 100 < n ? C.bad : "#E7E5E4" }} />)}</div><Pop at={at + 34} style={{ position: "relative", marginTop: 40, textAlign: "center" }}><Tag color="#fff" bg={c} size={42}>{r}</Tag></Pop></Card></Pop>)}
        <Note left={260} top={785}>số khách kêu hộp móp · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t7 = s(b, 7), t8 = s(b, 8);
  const R: [string, string, string, number][] = [["Khăn len", "33%", "3", s(b, 2)], ["Áo thun", "5%", "960", s(b, 5)]];
  return (
    <>
      <Phase from={0} to={t8 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 40, height: 660, boxSizing: "border-box" }}>
          <Pop at={s(b, 1)} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Tỷ lệ hoàn từng món, kèm số đơn</UserBubble></Pop>
          <Pop at={s(b, 2) - 10} style={{ position: "relative", marginTop: 26, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, padding: "6px 40px" }}><div style={{ display: "flex", height: 76, alignItems: "center", font: `600 34px ${FONT}`, color: C.ink3 }}><span style={{ width: 400 }}>món</span><span style={{ width: 320 }}>tỷ lệ hoàn</span><span>số đơn</span></div>{R.map(([t, p, n, at], i) => <Pop key={t} at={at} style={{ position: "relative", display: "flex", height: 104, alignItems: "center", borderTop: `1px solid ${C.line}`, font: `700 42px ${FONT}` }}><span style={{ width: 400 }}>{t}</span><span style={{ width: 320, color: i ? C.ink : C.bad }}>{p}</span><Pop at={i ? w(b, 5, "960") : w(b, 4, "ba")} style={{ position: "relative", display: "flex", gap: 24, alignItems: "center" }}><span>{n}</span><Tag color={i ? C.ok : "#92400E"} bg={i ? "#ECFDF5" : "#FEF3C7"} size={32}>{i ? "đáng đọc" : "quá ít"}</Tag></Pop></Pop>)}</Pop>
          <Pop at={t7} style={{ position: "relative", marginTop: 24, background: "#1C1917", borderRadius: 18, padding: "18px 30px", font: `500 27px/1.45 monospace`, color: "#E7E5E4" }}><span style={{ color: "#C4B5FD" }}>SELECT</span> mon, <span style={{ color: "#C4B5FD" }}>COUNT</span>(*) <span style={{ color: "#C4B5FD" }}>AS</span> so_don ...<br /><span style={{ color: "#FCD34D" }}>WHERE ngay_dat &gt;= '2026-11-01'</span></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t8}><Pop at={t8} style={{ left: 330, top: 250 }}><Person size={420} shirt="#A8A29E" look="bun" mood="neutral" /></Pop><Pop at={t8} style={{ left: 860, top: 260, width: 860, font: `800 72px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Người chưa từng mua: <Acc c={C.bad}>không bảng nào có</Acc></Pop><Pop at={s(b, 9)} style={{ left: 860, top: 520 }}><Tag size={50}>phải đi hỏi</Tag></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 160, textAlign: "center", font: `700 56px ${FONT}`, color: C.ink3 }}>“Khách thích lắm!”</Pop>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 270, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>Bao nhiêu</Acc> khách?</Pop><Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 410, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>Chọn kiểu gì</Acc>?</Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 610, display: "flex", justifyContent: "center", gap: 18 }}>{Array.from({ length: 9 }, (_, i) => <Pop key={i} at={s(b, 3) + i * 3} style={{ position: "relative" }}><Icon name="box" size={120} color={AMBER} /></Pop>)}</Pop>
      </Phase>
      <Phase from={s(b, 4)}><OutroCard at={s(b, 4)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Hộp bi" },
  "02": { S: B02, tag: "Gấp đôi, gấp bốn" },
  "03": { S: B03, tag: "Chọn lệch" },
  "04": { S: B04, tag: "Bao nhiêu là đủ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_MAU = LV.total;
export const LongMau = LV.Video;
