import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/cohort-analysis/timings.json";
import BJ from "../../videos/cohort-analysis/beats.json";
import { ti, pha, Moc } from "./mem";

/* BẢN DÀI "Cohort: cái xô thủng đáy" (slug cohort-analysis). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số liệu một shop khớp nhau: NEW x KEEP + OLD = tổng từng tháng (600 -> 842, +40%). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "cohort-analysis");
([["bốn mươi phần trăm", "40%"], ["hai mươi phần trăm", "20%"], ["tám mươi phần trăm", "80%"], ["một trăm phần trăm", "100%"], ["hai trăm khách", "200 khách"], ["Còn bốn mươi", "Còn 40"], ["Bốn mươi lăm", "45"], ["bốn mươi lăm", "45"], ["hai mươi lăm", "25"], ["Năm mươi hai", "52"], ["Năm mươi tám", "58"], ["Sáu mươi tư", "64"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const NEW = [200, 220, 240, 260, 290, 320], KEEP = [100, 45, 30, 25, 22, 20], OLD = [400, 330, 270, 230, 195, 165];
const COL = ["#7C3AED", SKY, EMERALD, AMBER, ROSE, "#64748B"];
const TOT = OLD.map((o, m) => Math.round(o + NEW.slice(0, m + 1).reduce((x, n, c) => x + n * KEEP[m - c] / 100, 0)));
/** cột khách mua mỗi tháng; mix = độ rõ của lớp màu theo nhóm */
const Cot: React.FC<{ at: number; mix?: number; x?: number; hi?: number }> = ({ at, mix = 0, x = 360, hi }) => { const f = useCurrentFrame(); return <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><line x1={x - 20} x2={x + 1200} y1={720} y2={720} stroke="#A8A29E" strokeWidth={5} />{TOT.map((t, m) => { const k = lerp(f, at + m * 4, at + 14 + m * 4, 0, 1), sc = 0.56 * k, X = x + 20 + m * 200; let y = 717; const seg = [[OLD[m], "#D6D3D1", -1] as [number, string, number], ...NEW.slice(0, m + 1).map((n, c) => [n * KEEP[m - c] / 100, COL[c], c] as [number, string, number])]; return <g key={m} opacity={k}><rect x={X} y={717 - t * sc} width={140} height={t * sc} rx={10} fill={C.acc} />{mix > 0 && <g opacity={mix}>{seg.map(([v, c, id], i) => { const h = v * sc; y -= h; return <rect key={i} x={X} y={y} width={140} height={h} fill={c} stroke="#fff" strokeWidth={2} opacity={hi === undefined || hi === id ? 1 : 0.18} />; })}</g>}<text x={X + 70} y={700 - t * sc} textAnchor="middle" style={{ font: `800 38px ${DISPLAY}` }} fill={C.ink}>{t}</text><text x={X + 70} y={764} textAnchor="middle" style={{ font: `600 30px ${FONT}` }} fill={C.ink3}>T{m + 1}</text></g>; })}</svg>; };

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t6 = s(b, 6), out = s(b, 4);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Mid at={0} top={105} size={48}>Khách mua mỗi tháng</Mid><Cot at={4} />
        <Pop at={w(b, 1, "40%")} style={{ left: 360, top: 150 }}><span style={{ font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em", color: C.ok }}>+40%</span></Pop>
        <Pop at={s(b, 2)} style={{ left: 1610, top: 400 }}><Person size={260} shirt={EMERALD} look="bun" mood="happy" /></Pop>
        <Note left={360} top={800} />
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Mid at={t3} top={105} size={48}><Acc>200</Acc> khách mới hồi tháng 1</Mid>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 200 }, (_, i) => { const stay = (i * 7) % 5 === 0, k = lerp(f, t3 + i * 0.08, t3 + 6 + i * 0.08, 0, 1), g = stay ? 0 : lerp(f, out + (i % 20) * 0.6, out + 14 + (i % 20) * 0.6, 0, 1); return <circle key={i} cx={390 + (i % 20) * 60} cy={230 + Math.floor(i / 20) * 46 + g * 40} r={16} fill={stay ? C.acc : g > 0 ? "#D6D3D1" : C.acc} opacity={k * (1 - g * 0.75)} />; })}</svg>
        <Pop at={out} style={{ left: 0, right: 0, top: 715, textAlign: "center", font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em" }}>còn <Acc>40</Acc><Moc tu={s(b, 5)}><span style={{ color: C.bad }}> · 10 người vào, 8 người đi</span></Moc></Pop>
      </Phase>
      <Phase from={t6}><Pop at={t6} style={{ left: 0, right: 0, top: 360, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>Đang lớn</Acc>, hay <Acc c={C.bad}>đang thủng</Acc>?</Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
/** xô thủng: mực nước lvl 0..1, pour = lực rót, layers = các ca nước nhuộm màu */
const Xo: React.FC<{ lvl: number; pour: number; layers?: number }> = ({ lvl, pour, layers = 0 }) => {
  const f = useCurrentFrame();
  const top = 640 - 340 * lvl, wx = (y: number) => 60 * (y - 280) / 380;
  const wave = `M0 ${top} ${Array.from({ length: 13 }, (_, i) => `L${i * 50} ${top + Math.sin(f / 7 + i) * 5}`).join(" ")} L600 680 L0 680 Z`;
  return <svg width={600} height={840} viewBox="0 0 600 840" style={{ overflow: "visible" }}>
    <defs><clipPath id="xo"><path d="M66 260 L118 660 H482 L534 260 Z" /></clipPath></defs>
    {pour > 0 && <><path d="M380 60 L560 20 L580 90 L440 140 Z" fill="#94A3B8" /><path d="M428 118 L574 70 L580 90 L440 140Z" fill="#1C1008" opacity={0.18} /><path d="M402 64 L546 32" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /><path d={`M388 104 Q330 110 326 200 V${top} h${18 + pour * 26} V210 Q350 140 420 128 Z`} fill="#38BDF8" opacity={0.85} /></>}
    <path d="M54 250 L110 670 H490 L546 250 Z" fill="#EEF4F9" stroke="#64748B" strokeWidth={10} strokeLinejoin="round" />
    <g clipPath="url(#xo)"><path d={wave} fill="#38BDF8" />{layers > 0 && COL.slice(0, 5).map((c, i) => { const h = (640 - top + 20) / 5; return <rect key={c} x={0} y={660 - (i + 1) * h} width={600} height={h + 1} fill={c} opacity={0.85 * lerp(layers * 5, i, i + 1, 0, 1)} />; })}</g>
    <path d="M478 262 L438 660 H482 L534 260Z" fill="#0F172A" opacity={0.12} /><path d="M100 300 L138 610" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.6} /><path d="M106 640 H494 L490 670 H110Z" fill="#64748B" /><path d="M54 250 Q300 292 546 250" fill="none" stroke="#64748B" strokeWidth={12} strokeLinecap="round" /><path d={`M${54 + wx(0) * 0} 250 Q300 -20 546 250`} fill="none" stroke="#94A3B8" strokeWidth={9} strokeLinecap="round" /><rect x={262} y={104} width={76} height={24} rx={12} fill="#E0554A" /><path d="M272 111 H322" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
    {[200, 300, 400].map((x, i) => <g key={x}><ellipse cx={x} cy={668} rx={15} ry={9} fill="#334155" />{[0, 1, 2].map((k) => { const p = ((f * 2.4 + k * 38 + i * 17) % 114) / 114; return <path key={k} d="M0 -14 Q10 2 0 10 Q-10 2 0 -14 Z" transform={`translate(${x} ${690 + p * 130}) scale(1.3)`} fill="#38BDF8" opacity={1 - p} />; })}</g>)}
  </svg>;
};
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t3 = s(b, 3), t7 = s(b, 7);
  const lvl = f < t2 ? 0.62 - 0.22 * lerp(f, s(b, 1), t2, 0, 1) : 0.4 + 0.45 * lerp(f, t2, s(b, 6), 0, 1);
  const lay = lerp(f, s(b, 8), s(b, 9) + 6, 0, 1);
  return (
    <>
      <Pop at={0} style={{ left: 260, top: 30 }}><Xo lvl={lvl} pour={f >= t2 ? 0.3 + 0.7 * lerp(f, t2, s(b, 6) + 20, 0, 1) : 0} layers={f >= s(b, 8) ? lay : 0} /></Pop>
      <Phase from={0} to={t3 - 2}><Pop at={s(b, 1)} style={{ left: 1000, top: 300 }}><Tag color={C.bad} bg="#FEF2F2" size={50}>rỉ ra hoài</Tag></Pop><Pop at={t2} style={{ left: 1000, top: 410 }}><Tag color="#0369A1" bg="#E0F2FE" size={50}>rót nhanh hơn</Tag></Pop><Pop at={w(b, 2, "mực")} style={{ left: 1000, top: 540, font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em" }}>mực nước <Acc>vẫn lên</Acc></Pop></Phase>
      <Phase from={t3} to={t7 - 2}><Pop at={t3} style={{ left: 1000, top: 230, font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em" }}>Mực nước = <Acc>con số tổng</Acc></Pop><Pop at={w(b, 4, "cũ")} style={{ left: 1000, top: 370, font: `700 50px ${FONT}` }}>khách cũ còn lại</Pop><Pop at={w(b, 4, "mới")} style={{ left: 1000, top: 445, font: `700 50px ${FONT}` }}>+ khách mới rót vào</Pop><Pop at={s(b, 5)} style={{ left: 1000, top: 560 }}><Tag color={C.bad} bg="#FEF2F2" size={42}>lỗ to cỡ nào? không thấy</Tag></Pop><Pop at={s(b, 6)} style={{ left: 1000, top: 655 }}><Tag color="#92400E" bg="#FEF3C7" size={42}>tháng sau phải rót nhiều hơn</Tag></Pop></Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 1000, top: 170, width: 760, font: `800 66px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>Nhuộm màu <Acc>từng ca nước</Acc></Pop>{["Tháng 5", "Tháng 4", "Tháng 3", "Tháng 2", "Tháng 1"].map((t, i) => <Pop key={t} at={s(b, 8) + (4 - i) * 8} style={{ left: 1000, top: 290 + i * 66, display: "flex", gap: 22, alignItems: "center", font: `700 40px ${FONT}` }}><span style={{ width: 52, height: 38, borderRadius: 10, background: COL[4 - i] }} />khách {t.toLowerCase()}</Pop>)}<Pop at={s(b, 10)} style={{ left: 1000, top: 660 }}><Tag size={56}>cohort</Tag></Pop></Phase>
    </>
  );
};

/* ---------- bảng giữ chân ---------- */
const Bang: React.FC<{ rows: number[][]; at?: (r: number, c: number) => number; hiRow?: number; hiCol?: number; x?: number; top?: number; cw?: number; rh?: number; ns?: number[]; on?: (r: number, c: number) => boolean; c?: string }> = ({ rows, at = () => 0, hiRow, hiCol, x = 330, top = 200, cw = 180, rh = 88, ns, on, c = "124,58,237" }) => {
  const f = useCurrentFrame(); const n = Math.max(...rows.map((r) => r.length));
  return <div style={{ position: "absolute", left: x, top }}><div style={{ display: "flex", height: 56, font: `600 28px ${FONT}`, color: C.ink3 }}><span style={{ width: 190 }} />{Array.from({ length: n }, (_, k) => <span key={k} style={{ width: cw, textAlign: "center" }}>{k ? `${k} tháng` : "lúc đầu"}</span>)}</div>{rows.map((r, i) => <div key={i} style={{ display: "flex", alignItems: "center", height: rh }}><span style={{ width: 190, font: `700 34px ${FONT}` }}>Tháng {i + 1}</span>{Array.from({ length: n }, (_, k) => { const v = r[k], dim = on ? !on(i, k) : (hiRow !== undefined && hiRow !== i) || (hiCol !== undefined && hiCol !== k); if (v === undefined) return <span key={k} style={{ width: cw - 10, marginRight: 10, height: rh - 10, borderRadius: 12, border: "2px dashed #E7E5E4", boxSizing: "border-box" }} />; const a = at(i, k), o = lerp(f, a, a + 8, 0, 1); return <span key={k} style={{ width: cw - 10, marginRight: 10, height: rh - 10, borderRadius: 12, background: `rgba(${c},${0.1 + v / 118})`, color: v > 40 ? "#fff" : C.ink, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", font: `800 36px/1 ${DISPLAY}`, opacity: o * (dim ? 0.22 : 1) }}>{v}%{ns && <span style={{ font: `600 22px/1 ${FONT}`, marginTop: 6 }}>{Math.round(ns[i] * v / 100)} người</span>}</span>; })}</div>)}</div>;
};
const A = NEW.map((_, i) => KEEP.slice(0, 6 - i));

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t8 = s(b, 8), t10 = s(b, 10);
  const row = f >= t3 && f < t8, col = f >= t10;
  const at = (r: number, c: number) => r === 0 && false ? 0 : s(b, 1) + r * 5 + c * 4;
  const seq = [w(b, 4, "100%"), w(b, 5, "45"), w(b, 6, "ba"), w(b, 6, "25"), w(b, 6, "25") + 4, w(b, 6, "25") + 8];
  return (
    <>
      <Mid at={0} top={95} size={48}><Swap at={0} base={"Mỗi hàng một nhóm, mỗi cột một tuổi"} steps={[[s(b, 12), <>Khách vào sau <Acc c={C.bad}>không ở lại lâu hơn</Acc></>], [s(b, 9), <>Đọc dọc: <Acc>cùng một tuổi</Acc></>], [t3, <>Đọc ngang: <Acc>tốc độ rỉ</Acc></>]]} /></Mid>
      <Bang rows={A} at={at} on={row ? (r, c) => r === 0 && f >= seq[c] : col ? (_r, c) => c === 1 : undefined} />
      <Pop at={t10} style={{ left: 696, top: 246 }}><div style={{ width: 178, height: 450, borderRadius: 20, border: `6px solid ${C.acc}`, boxSizing: "border-box" }} /></Pop>
      <Pop at={s(b, 11, 2)} style={{ left: 885, top: 624 }}><Tag color="#fff" bg={C.bad} size={38}>45, 45, vẫn 45</Tag></Pop>
      <Note left={330} top={810}>% khách còn quay lại mua · số minh hoạ</Note>
    </>
  );
};

/* ---------- 03 ---------- */
const R2 = [[100, 45, 32, 27, 24], [100, 52, 38, 33], [100, 58, 44], [100, 64], [100]];
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t9 = s(b, 9);
  const at = [s(b, 3), s(b, 4), s(b, 5), s(b, 6)];
  return (
    <>
      <Phase from={0} to={t9 - 2}>
        <Mid at={0} top={95} size={48}><Swap at={0} base={"Một shop khác"} steps={[[s(b, 8), <>Cái lỗ <Acc>đang nhỏ lại</Acc></>]]} /></Mid>
        <Bang rows={R2} x={200} rh={100} cw={190} at={(r, c) => c === 1 ? Math.max(8, Math.min(at[r] ?? 0, 99999)) : 8 + r * 4 + c * 3} on={f >= t2 ? (_r, c) => c === 1 : undefined} c="5,150,105" />
        <Pop at={t2} style={{ left: 576, top: 246 }}><div style={{ width: 188, height: 412, borderRadius: 20, border: `6px solid ${EMERALD}`, boxSizing: "border-box" }} /></Pop>
        <Phase from={s(b, 1)} to={t2 - 2}><Pop at={s(b, 1)} style={{ left: 1400, top: 300 }}><Tag color={C.ink2} bg={C.bg2} size={38}>tổng tăng chậm hơn</Tag></Pop></Phase>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><Moc tu={t2}><line x1={1360} x2={1740} y1={660} y2={660} stroke="#A8A29E" strokeWidth={4} /></Moc>{[45, 52, 58, 64].map((v, i) => { const h = v * 5.6 * lerp(f, at[i], at[i] + 10, 0, 1); return <g key={v} opacity={0 + (1 - 0) * ti(f, at[i])}><rect x={1375 + i * 92} y={658 - h} width={72} height={h} rx={10} fill={EMERALD} opacity={0.55 + i * 0.15} /><text x={1411 + i * 92} y={642 - h} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }}>{v}</text></g>; })}</svg>
        <Pop at={s(b, 7)} style={{ left: 1340, top: 700 }}><Tag color={C.ok} bg="#ECFDF5" size={34}>nhóm sau ở lại nhiều hơn</Tag></Pop>
        <Note left={200} top={810}>% khách còn quay lại mua · số minh hoạ</Note>
      </Phase>
      <Phase from={t9}>
        <Mid at={t9} top={130} size={56}>Từ tháng 3, <Acc>mình đổi cái gì?</Acc></Mid>
        {([["box", "gói hàng kỹ hơn?", s(b, 10), AMBER], ["phoneLive", "nhắn hỏi thăm?", s(b, 11), SKY]] as ["box" | "phoneLive", string, number, string][]).map(([ic, t, at2, c], i) => <Pop key={t} at={at2} style={{ left: 350 + i * 630, top: 270, width: 590 }}><Card style={{ padding: 40, height: 340, boxSizing: "border-box", textAlign: "center" }}><Icon name={ic} size={170} color={c} /><div style={{ font: `700 44px ${FONT}`, marginTop: 24 }}>{t}</div></Card></Pop>)}
        <Pop at={s(b, 13)} style={{ left: 0, right: 0, top: 680, textAlign: "center", font: `700 48px ${FONT}` }}>Bảng <Acc>chỉ đúng chỗ để hỏi</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t6 = s(b, 6), t8 = s(b, 8);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Mid at={0} top={95} size={48}><Swap at={0} base={"Hai chỗ hay đọc nhầm"} steps={[[s(b, 5), <>Nó <Acc>mới một tháng tuổi</Acc></>], [s(b, 1), <>Nhầm 1: <Acc c={C.bad}>so lệch tuổi</Acc></>]]} /></Mid>
        <Bang rows={A} on={f >= s(b, 2) ? (r, c) => (r === 0 && c === 5) || (r === 4 && c === 1 && f >= w(b, 2, "năm")) : undefined} />
        <Pop at={w(b, 2, "20%")} style={{ left: 1430, top: 345 }}><Tag color={C.bad} bg="#FEF2F2" size={36}>5 tháng tuổi</Tag></Pop><Pop at={w(b, 2, "45")} style={{ left: 890, top: 616 }}><Tag color={C.bad} bg="#FEF2F2" size={36}>1 tháng tuổi</Tag></Pop>
        <Note left={330} top={810}>số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Mid at={t6} top={130} size={50}>So lúc <Acc>cùng tuổi</Acc></Mid>
        <svg width={420} height={600} style={{ position: "absolute", left: 750, top: 210 }}><path d="M210 10 V570" stroke="#D6D3D1" strokeWidth={6} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i % 5 ? 190 : 176} ${570 - i * 56} H210`} stroke="#A8A29E" strokeWidth={5} />)}</svg>
        <Pop at={w(b, 6, "sáu")} style={{ left: 420, top: 330 }}><Person size={450} shirt={SKY} look="short" mood="happy" /></Pop><Pop at={w(b, 6, "một")} style={{ left: 1100, top: 560 }}><Person size={220} shirt={ROSE} look="short" mood="happy" /></Pop>
        <Pop at={w(b, 6, "sáu")} style={{ left: 545, top: 230 }}><Tag color="#0369A1" bg="#E0F2FE" size={42}>6 tuổi</Tag></Pop><Pop at={w(b, 6, "một")} style={{ left: 1130, top: 460 }}><Tag color="#BE123C" bg="#FFE4E6" size={42}>1 tuổi</Tag></Pop>
      </Phase>
      <Phase from={t8}>
        <Mid at={t8} top={120} size={48}><Swap at={t8} base={<>Nhầm 2: <Acc c={C.bad}>nhóm quá nhỏ</Acc></>} steps={[[s(b, 11), <>Cạnh % luôn để <Acc>số người</Acc></>]]} /></Mid>
        <Pop at={t8} style={{ left: 330, top: 260, display: "flex", gap: 20 }}>{[0, 1, 2, 3, 4].map((i) => { const gone = (i === 4 && f >= w(b, 9, "còn")) || (i === 3 && f >= s(b, 10)); return <div key={i} style={{ opacity: gone ? 0.18 : 1 }}><Person size={236} shirt={COL[i]} look={(["short", "bob", "glasses", "bun", "curly"] as const)[i]} mood={gone ? "blank" : "happy"} /></div>; })}</Pop>
        <Phase from={w(b, 9, "80%")}><Pop at={w(b, 9, "80%")} style={{ left: 0, right: 0, top: 530, textAlign: "center", font: `800 170px ${DISPLAY}`, letterSpacing: "-.05em", color: pha(f, s(b, 10), C.ink, C.bad) }}>{f >= s(b, 10) ? "60%" : "80%"}<span style={{ font: `700 60px ${FONT}`, letterSpacing: 0, color: C.ink3 }}>{f >= s(b, 11) ? "  (3 trên 5 người)" : ""}</span></Pop></Phase>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5);
  const S4 = A.slice(0, 4).map((r, i) => r.slice(0, 4 - i).concat());
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 330, top: 150, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 44, height: 500, boxSizing: "border-box" }}><Pop at={w(b, 1, "khách")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Khách mua lần đầu theo từng tháng, sau đó còn bao nhiêu người quay lại?</UserBubble></Pop></div></AppWindow></Pop>
        <Pop at={w(b, 0, "SME")} style={{ left: 330, top: 745 }}><Tag size={36}>từ gói SME Growth</Tag></Pop>
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        <Pop at={t2} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ height: 660 }} /></AppWindow></Pop>
        <Bang rows={S4} ns={NEW} x={450} top={220} cw={210} rh={112} at={(r, c) => t2 + 4 + r * 4 + c * 3} />
        <Pop at={s(b, 4)} style={{ left: 1270, top: 624 }}><Tag color={C.ink2} bg={C.bg2} size={32}>tháng chưa tới</Tag></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}>
        <Bang rows={A} x={150} top={200} cw={130} rh={84} on={f >= s(b, 7) ? (_r, c) => c === 1 : f >= s(b, 6) ? (r) => r === 0 : undefined} />
        <Pop at={s(b, 6)} style={{ left: 1210, top: 290, font: `800 58px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>→ Ngang:<br /><Acc>tốc độ rỉ</Acc></Pop><Pop at={s(b, 7)} style={{ left: 1210, top: 490, font: `800 58px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>↓ Dọc:<br /><Acc>có khá lên không</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 150, top: 20, transform: "scale(.8)" }}><div style={{ transform: "scale(.86)", transformOrigin: "0 0" }}><Xo lvl={0.45 + 0.35 * lerp(f, 0, s(b, 2), 0, 1)} pour={0.8} layers={f >= s(b, 1) ? lerp(f, s(b, 1), s(b, 1) + 24, 0, 1) : 0} /></div></Pop>
        <Pop at={s(b, 1)} style={{ left: 820, top: 200, width: 920, font: `800 76px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Nhóm khách mới có <Acc>ở lại lâu hơn</Acc> nhóm cũ không?</Pop>
        <Pop at={s(b, 2)} style={{ left: 820, top: 530 }}><Tag color={C.ok} bg="#ECFDF5" size={46}>có: đang xây</Tag></Pop><Pop at={s(b, 3)} style={{ left: 820, top: 630 }}><Tag color={C.bad} bg="#FEF2F2" size={46}>không: đang rót nước</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}><OutroCard at={s(b, 4)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Cái xô thủng" },
  "02": { S: B02, tag: "Đọc bảng" },
  "03": { S: B03, tag: "Shop khác" },
  "04": { S: B04, tag: "Đọc nhầm" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_COHORT = LV.total;
export const LongCohort = LV.Video;
