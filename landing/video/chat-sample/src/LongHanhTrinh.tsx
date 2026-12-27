import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Title, muot, nay, swing,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, SceneMap, joinPhrase, Note,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Khi, pha, ti } from "./mem";
import { Ban, Bien, Bong, Coi, Cua, Dam, Dat, Dau, Dem, Lup, Nguoi, Roi, Thung, ThungRac } from "./vat";
import { Cay, Doi, XeTai } from "./hinh";
import TJ from "../../videos/hanh-trinh-cong-cu/timings.json";
import BJ from "../../videos/hanh-trinh-cong-cu/beats.json";

/* BẢN DÀI "Hành trình mười năm qua các công cụ" (slug hanh-trinh-cong-cu), dựng theo voice thật.
   Tên công cụ chỉ ghi chữ, không dùng logo. Sản phẩm ở beat 06 câu 0–4 (voice có sẵn, còn đọc "Semantix": cần re-voice).
   Khách hàng tư vấn chỉ nói theo ngành (xưởng may, phòng khám, XNK), không tên. Số trong mock là minh hoạ.
   Chuyện của chính chủ kênh: chỉ dựng đúng điều lời thoại kể.
   Ẩn dụ: con đường bảy biển báo và bức tường → tệp phình đóng băng → cổ chai → cục u dưới thảm → bóng bay cùng chạm một trần → đảo lơ lửng → đầu tàu → sợi chỉ đỏ vẽ thành vương miện. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "hanh-trinh-cong-cu");
joinPhrase(TM, ["Gu-gồ", "Síts"], "Google Sheets");
joinPhrase(TM, ["Pao-ơ", "Bi-Ai"], "Power BI");
joinPhrase(TM, ["Đây-ta", "Sờ-tu-đi-ô"], "Data Studio");
const TOOLS = [["Excel", "#15803D"], ["Google Sheets", EMERALD], ["Power BI", "#D97706"], ["Data Studio", SKY], ["Superset", ROSE], ["Metabase", "#0E7490"], ["Nocobase", C.acc]] as const;
type MoodP = React.ComponentProps<typeof Person>["mood"];
/** đổi nét mặt thì tan dần 8 khung, không bật trong một khung: doi = [[mốc, mặt mới], …] theo thứ tự thời gian */
type Doi = { doi?: [number, MoodP][] };
const useMat = (mood: MoodP, doi: [number, MoodP][] = []) => { const f = useCurrentFrame(), n = doi.filter(([a]) => f >= a).length; return { cu: n > 1 ? doi[n - 2][1] : mood, moi: n ? doi[n - 1][1] : undefined, k: n ? ti(f, doi[n - 1][0], 8) : 0 }; };
const Ng: React.FC<React.ComponentProps<typeof Nguoi> & Doi> = ({ doi, mood, ...p }) => { const m = useMat(mood, doi); return <>{m.k < 1 && <Nguoi {...p} mood={m.cu} />}{m.k > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: m.k }}><Nguoi {...p} mood={m.moi} /></div>}</>; };
const Pe: React.FC<React.ComponentProps<typeof Person> & Doi> = ({ doi, mood, style, ...p }) => { const m = useMat(mood, doi); return <div style={{ position: "relative", width: p.size, height: p.size, ...style }}>{m.k < 1 && <Person {...p} mood={m.cu} style={{ position: "absolute", left: 0, top: 0 }} />}{m.k > 0 && <Person {...p} mood={m.moi} style={{ position: "absolute", left: 0, top: 0, opacity: m.k }} />}</div>; };


/* ---------- đồ dùng riêng của bài ---------- */
/** người kể chuyện: luôn là một người, áo tím đeo kính */
const Minh: React.FC<{ at: number; x: number; y: number; size?: number; mood?: MoodP; raise?: boolean | number } & Doi> = (p) => <Ng {...p} size={p.size ?? 420} shirt={C.acc} look="glasses" />;
/** màn hình lớn có chân đế */
const Man: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; de?: number }> = ({ x, y, w: W, h: H, children, de = 80 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: W, height: H + de }}>
    <svg width={W} height={H + de} style={{ position: "absolute", overflow: "visible" }}><path d={`M${W / 2 - 70} ${H - 6} H${W / 2 + 70} L${W / 2 + 90} ${H + de - 14} H${W / 2 - 90}Z`} fill="#94A3B8" /><path d={`M${W / 2 - 70} ${H - 6} H${W / 2 + 70} L${W / 2 + 74} ${H + 18} H${W / 2 - 74}Z`} fill="#1C1008" opacity={0.2} /><rect x={W / 2 - 190} y={H + de - 20} width={380} height={20} rx={10} fill="#64748B" /></svg>
    <div style={{ position: "absolute", inset: 0, height: H, background: "#3B3633", borderRadius: 34, boxShadow: "inset 0 -14px 0 rgba(0,0,0,.25), inset 0 5px 0 rgba(255,255,255,.18)" }} />
    <div style={{ position: "absolute", left: 22, top: 22, width: W - 44, height: H - 52, background: "#fff", borderRadius: 16, overflow: "hidden" }}>{children}</div>
  </div>
);
/** cột trong màn hình; v đổi mượt theo mốc: [mốc, giá trị][] */
const Cots: React.FC<{ moc: [number, number[]][]; w: number; h: number; mau?: string[] }> = ({ moc, w: W, h: H, mau = [C.acc, SKY, EMERALD, AMBER, ROSE] }) => {
  const f = useCurrentFrame(), n = moc[0][1].length, o = W / n;
  return <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}>{moc[0][1].map((_, i) => { let v = 0; moc.forEach(([a, x]) => { v = v + (x[i] - v) * Math.min(1.06, muot(f, a, a + 5, 0, 0) + swing(f, a + i, 13, 150)); }); const hh = Math.max(0, v * H); return <g key={i}><rect x={i * o + o * 0.14} y={H - hh} width={o * 0.72} height={hh} rx={10} fill={mau[i % mau.length]} /><rect x={i * o + o * 0.68} y={H - hh} width={o * 0.18} height={hh} rx={8} fill="#1C1008" opacity={0.1} /></g>; })}<rect x={0} y={H - 3} width={W} height={5} rx={2} fill="#D6D3D1" /></svg>;
};
/** bàn tay chỉ một ngón */
const TayChi: React.FC<{ size?: number }> = ({ size = 150 }) => <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{ overflow: "visible" }}><path d="M34 12 a9 9 0 0 1 18 0 V50 a8 8 0 0 1 16 0 V56 a8 8 0 0 1 14 2 V62 a7 7 0 0 1 12 4 V84 Q94 100 84 108 V120 H42 V110 Q30 102 20 82 L12 68 a8 8 0 0 1 13 -9 L34 70Z" fill="#F4CCAC" /><path d="M70 60 V76 M84 64 V78 M52 52 V72" stroke="#DFAA86" strokeWidth={3} strokeLinecap="round" /><path d="M84 60 a7 7 0 0 1 10 6 V84 Q94 100 84 108 V120 H70 Q88 96 84 60Z" fill="#1C1008" opacity={0.1} /><path d="M38 14 V46" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.5} /><rect x={36} y={112} width={54} height={26} rx={6} fill={C.acc} /></svg>;
/** dấu hỏi bật lên rồi lơ lửng nhẹ */
const Hoi: React.FC<{ at: number; x: number; y: number; size?: number; c?: string }> = ({ at, x, y, size = 130, c = AMBER }) => { const f = useCurrentFrame(), k = swing(f, at, 9, 170); return f < at ? null : <div style={{ position: "absolute", left: x, top: y, font: `800 ${size}px/1 ${DISPLAY}`, color: c, transform: `translateY(${Math.sin((f - at) / 13) * 7}px) scale(${Math.max(0, k)}) rotate(${(1 - k) * -40}deg)`, transformOrigin: "50% 100%", zIndex: 4 }}>?</div>; };
/** đồng hồ treo tường, kim đặt theo giờ */
const DongHo: React.FC<{ size: number; gio: number }> = ({ size, gio }) => <svg width={size} height={size} viewBox="0 0 200 200"><circle cx={100} cy={100} r={94} fill="#F5F5F4" stroke="#A8A29E" strokeWidth={12} /><path d="M100 6 A94 94 0 0 1 100 194 A110 110 0 0 0 100 6Z" fill="#1C1008" opacity={0.08} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 22 V36" stroke="#57534E" strokeWidth={i % 3 ? 4 : 9} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d="M100 104 V54" stroke="#292524" strokeWidth={11} strokeLinecap="round" transform={`rotate(${gio * 30} 100 100)`} /><path d="M100 106 V34" stroke="#292524" strokeWidth={7} strokeLinecap="round" transform={`rotate(${(gio % 1) * 360} 100 100)`} /><circle cx={100} cy={100} r={9} fill={ROSE} /></svg>;

/** tường gạch xây từ dưới lên; do = 0..1 độ đổ sập */
const Tuong: React.FC<{ x: number; at: number; doi?: number; cot?: number; hang?: number }> = ({ x, at, doi: sap = 0, cot = 3, hang = 9 }) => { const f = useCurrentFrame(); return <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 3 }}>{Array.from({ length: cot * hang }, (_, i) => { const r = Math.floor(i / cot), k = muot(f, at + r * 2, at + r * 2 + 6, 0, 1), le = r % 2 ? 48 : 0, u = Math.min(1, Math.max(0, sap * 1.6 - (hang - r) * 0.05)); return k <= 0 ? null : <g key={i} opacity={k * (1 - Math.max(0, u - 0.75) * 4)} transform={`translate(${x + (i % cot) * 98 + le + u * (((i * 71) % 260) - 60)} ${722 - r * 62 - (1 - k) * 80 + u * u * (r * 62)}) rotate(${u * (((i * 53) % 140) - 70)} 47 28)`}><rect width={94} height={58} rx={6} fill={(i + r) % 3 ? "#C2653A" : "#A9522C"} /><rect width={94} height={12} rx={6} fill="#fff" opacity={0.18} /><rect y={46} width={94} height={12} rx={6} fill="#1C1008" opacity={0.14} /></g>; })}</svg>; };

/* ---------- 00. Con đường bảy biển báo ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame();
  const B = 620, moc = TOOLS.map((_, i) => s(b, 1 + i)), di = moc.reduce((a, m) => a + muot(f, m - 10, m + 9, 0, B), 0) + muot(f, 0, moc[0] - 14, 0, 260) + muot(f, s(b, 8), s(b, 8) + 40, 0, 860);
  const X0 = 260 + 760 + B, tuong = s(b, 9) + 8, sap = muot(f, w(b, 10, "gỡ"), w(b, 10, "gỡ") + 40, 0, 1), dap = f > tuong + 16 ? Math.sin((f - tuong - 16) / 2) * 8 * Math.max(0, 1 - (f - tuong - 16) / 20) : 0;
  return (
    <Phase from={0}>
      <Doi top={470} di={di} />
      <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={-60} y={690} width={2040} height={18} fill="#4FA66A" /><rect x={-60} y={706} width={2040} height={160} fill="#6B6560" />{Array.from({ length: 13 }, (_, i) => <rect key={i} x={((i * 170 - di) % 2210 + 2210) % 2210 - 160} y={784} width={92} height={12} rx={4} fill="#fff" opacity={0.85} />)}</svg>
      {[0, 1, 2, 3].map((i) => { const x = ((i * 640 + 420 - di) % 2560 + 2560) % 2560 - 260; return <div key={i} style={{ position: "absolute", left: 0, top: 460, transform: `translateX(${x}px)` }}><Cay h={240} loai={i % 3} /></div>; })}
      {TOOLS.map(([t, c], i) => { const x = X0 + i * B - di; return x < -560 || x > 2000 ? null : <div key={t} style={{ position: "absolute", left: 0, top: 268, transform: `translateX(${x}px)` }}><Bien chu={t} c={c} w={520} cao={440} size={64} /></div>; })}
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${dap}px)`, zIndex: 4 }}><Pe size={430} shirt={C.acc} look="glasses" mood="neutral" doi={[[s(b, 8), "happy"], [tuong + 12, "worried"], [s(b, 11), "happy"]]} walk={di / 12} style={{ position: "absolute", left: 190, top: 372 }} /></div>
      <Khi den={s(b, 1) - 4}><Pop at={3} style={{ left: 700, top: 140, width: 1100, font: `800 150px/1.05 ${DISPLAY}`, letterSpacing: "-.05em" }}>Mười năm<br />làm <Acc>dữ liệu</Acc></Pop></Khi>
      <Khi tu={s(b, 8)} den={s(b, 9)}><Bong at={s(b, 8)} x={600} y={392} size={66} c={C.acc}>Đây rồi, điểm dừng!</Bong></Khi>
      <Tuong x={840} at={tuong} doi={sap} cot={4} />
      <Khi tu={s(b, 9)} den={s(b, 10)}><Pop at={w(b, 9, "bức")} style={{ left: 1290, top: 170, width: 540, font: `800 96px/1.05 ${DISPLAY}`, letterSpacing: "-.04em", color: "#B45309" }}>Lại một<br />bức tường</Pop></Khi>
      <Pop at={s(b, 11)} style={{ left: 700, top: 150, width: 1120, font: `800 112px/1.06 ${DISPLAY}`, letterSpacing: "-.05em" }}>Không phải<br /><Acc>một công cụ</Acc> nào</Pop>
    </Phase>
  );
};

/* ---------- 01. Excel ---------- */
const Mu: React.FC<{ w?: number }> = ({ w: W = 200 }) => <svg width={W} height={W * 0.62} viewBox="0 0 200 124" style={{ overflow: "visible" }}><path d="M46 54 V96 Q100 122 154 96 V54Z" fill="#1E293B" /><path d="M100 8 L196 50 L100 92 L4 50Z" fill="#334155" /><path d="M100 92 L196 50 L100 50Z" fill="#1C1008" opacity={0.2} /><path d="M100 50 L172 62 V104" fill="none" stroke="#FBBF24" strokeWidth={5} /><circle cx={172} cy={110} r={9} fill="#FBBF24" /></svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const go = w(b, 2, "gõ"), hoi = w(b, 2, "hỏi"), tim = f > s(b, 1) ? 1 + 0.08 * Math.max(0, Math.sin((f - s(b, 1)) / 4.4)) : 1;
  const phinh = muot(f, s(b, 5), s(b, 6) - 4, 0, 1), dong = ti(f, s(b, 6), 12), cho = s(b, 7) + 10;
  const DL = ["1", "abc", "✓", "9/3", "ok", "120k", "áo", "?", "2,5", "HN", "x", "45k"];
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        {[[EMERALD, "bun", 760], [AMBER, "curly", 1060], [SKY, "short", 1360]].map(([c, l, x], i) => { const at = w(b, 2, "ai") + i * 4, k = Math.min(1.05, swing(f, at, 13, 130)); return f < at ? null : <div key={c} style={{ position: "absolute", left: x as number, top: 330 - 205 * k }}><Person size={300} shirt={c as string} look={l as "bun"} mood="happy" /></div>; })}
        <Roi at={0} x={690} y={330} cao={110}><div style={{ width: 1120, height: 500, borderRadius: 24, overflow: "hidden", background: "#fff", boxShadow: "0 18px 40px -18px rgba(0,0,0,.4)", border: "10px solid #15803D", boxSizing: "border-box" }}><div style={{ height: 96, background: "#15803D", color: "#fff", font: `800 66px/86px ${DISPLAY}`, letterSpacing: "-.03em", paddingLeft: 34 }}>Excel</div><div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>{DL.map((t, i) => { const at = go + i * 3; return <div key={i} style={{ height: 129, borderRight: "4px solid #E7E5E4", borderBottom: "4px solid #E7E5E4", display: "grid", placeItems: "center", background: i === 6 ? pha(f, hoi, "#ffffff", "#DCFCE7") : "#fff", font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink2 }}><span style={{ opacity: muot(f, at, at + 5, 0, 1), transform: `translateY(${(1 - muot(f, at, at + 6, 0, 1)) * -26}px)` }}>{t}</span></div>; })}</div></div></Roi>
        <Bong at={hoi} x={1330} y={312} size={64} c="#15803D">Có ngay!</Bong>
        <Minh at={2} x={150} y={372} size={480} mood="happy" />
        <Pop at={s(b, 1)} kieu="xoay" style={{ left: 520, top: 262 }}><div style={{ transform: `scale(${tim})` }}><Icon name="heart" size={190} /></div></Pop>
        <Roi at={s(b, 3) + 6} x={268} y={360} cao={260} z={4}><Mu w={244} /></Roi>
        <Pop at={w(b, 3, "tư")} style={{ left: 110, top: 150, width: 560, font: `800 66px/1.05 ${DISPLAY}`, letterSpacing: "-.03em", color: "#15803D" }}>học tư duy<br />dữ liệu ở đây</Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 8) - 2}>
        <Pop at={s(b, 5)} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: 834 }}><div style={{ position: "absolute", left: 960 - 230 - 330 * phinh, bottom: 0, width: 460 + 660 * phinh, height: 300 + 230 * phinh, transform: `translateY(${f < s(b, 6) ? Math.sin(f / 2) * 3 * phinh : 0}px)` }}><div style={{ position: "absolute", inset: 0, borderRadius: `${30 + 150 * phinh}px ${30 + 150 * phinh}px 30px 30px`, background: "#15803D", boxShadow: "inset -40px -26px 0 rgba(28,16,8,.16), inset 24px 18px 0 rgba(255,255,255,.2)", overflow: "hidden" }}>{Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: "8%", right: "8%", top: 90 + i * 46, height: 20, borderRadius: 10, background: "#fff", opacity: 0.22 }} />)}<div style={{ position: "absolute", inset: 0, background: "#BAE6FD", opacity: 0.62 * dong }} /></div><div style={{ position: "absolute", left: 0, right: 0, top: "32%", textAlign: "center", font: `800 ${120 + 40}px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: pha(f, s(b, 6), "#ffffff", "#0C4A6E"), fontVariantNumeric: "tabular-nums" }}><Dem at={s(b, 5) + 8} toi={48000} dai={70} /><div style={{ font: `700 56px ${FONT}`, letterSpacing: 0 }}>dòng</div></div>
          <svg width="100%" height={150} viewBox="0 0 1100 150" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: -8, opacity: dong }}><path d="M160 0 H940 Q1040 10 1100 90 L1070 70 L1040 120 L1000 50 L960 100 L900 34 L850 90 L790 30 L700 110 L640 28 L560 84 L480 30 L400 100 L330 30 L250 80 L190 36 L110 116 L60 60 L0 100 Q50 10 160 0Z" fill="#E0F2FE" /></svg></div></Pop>
        <Dat y={834} h={12} />
        <Khi den={s(b, 6)}><Title at={s(b, 5)} top={150} size={120}>File cứ <Acc c="#15803D">phình</Acc></Title></Khi>
        <Pop at={s(b, 6)} style={{ left: 120, right: 120, top: 120, textAlign: "center", font: `800 130px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: "#0369A1" }}>Treo máy</Pop>
        <Minh at={s(b, 5) + 4} x={70} y={480} size={360} mood="neutral" doi={[[s(b, 6), "sick"]]} />
        <Pop at={s(b, 7)} kieu="roi" style={{ left: 1500, top: 330 }}><svg width={330} height={380} viewBox="0 0 330 380"><rect x={140} y={10} width={50} height={46} rx={10} fill="#57534E" /><circle cx={165} cy={212} r={150} fill="#475569" /><circle cx={165} cy={212} r={126} fill="#fff" /><circle cx={165} cy={212} r={61} fill="none" stroke={ROSE} strokeWidth={122} opacity={0.9} pathLength={1} strokeDasharray={`${muot(f, cho, cho + 38, 0, 1)} 1`} transform="rotate(-90 165 212)" /><circle cx={165} cy={212} r={76} fill="#fff" /></svg><div style={{ position: "absolute", left: 0, width: 330, top: 150, textAlign: "center", font: `800 110px/1.1 ${DISPLAY}`, letterSpacing: "-.05em" }}><Dem at={cho} toi={5} dai={38} /></div><div style={{ textAlign: "center", font: `800 50px ${DISPLAY}`, color: C.ink2 }}>giây một ô</div></Pop>
        <Note top={862}>số dòng minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 8)}>
        {([["Kế toán", "1,82 tỷ", EMERALD, "bun"], ["Sales", "2,05 tỷ", SKY, "short"], ["Kho", "1,64 tỷ", AMBER, "curly"]] as const).map(([t, v, c, l], i) => { const at = s(b, 8) + 4 + i * 12, x = 130 + i * 600; return <React.Fragment key={t}><Ng at={at} x={x + 40} y={470} size={380} shirt={c} look={l} mood="neutral" doi={[[s(b, 9), "happy"], [s(b, 10), "neutral"]]} /><Pop at={at + 4} kieu="moc" style={{ left: x, top: 690, width: 460, zIndex: 3 }}><div style={{ height: 160, background: "#fff", borderRadius: 20, borderTop: `16px solid ${c}`, boxShadow: "0 12px 26px -14px rgba(0,0,0,.4)", textAlign: "center", boxSizing: "border-box" }}><div style={{ font: `800 86px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", paddingTop: 6 }}>{v}</div><div style={{ font: `600 38px/1 ${FONT}`, color: C.ink2 }}>{t}</div></div></Pop>
          <Pop at={s(b, 9) + i * 4} style={{ left: x + 380, top: 600, zIndex: 4 }}><svg width={110} height={110} viewBox="0 0 100 100"><circle cx={50} cy={50} r={46} fill={EMERALD} stroke="#fff" strokeWidth={7} /><path d="M28 52 L44 68 L73 35" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop></React.Fragment>; })}
        <Khi den={s(b, 9)}><Title at={s(b, 8)} top={190} size={110}>Một câu hỏi, <Acc c={C.bad}>ba đáp số</Acc></Title></Khi>
        <Khi tu={s(b, 9)} den={s(b, 10)}><Title at={s(b, 9)} top={190} size={110}>Không ai sai</Title></Khi>
        <Pop at={s(b, 10)} kieu="treo" style={{ left: 310, top: 118 }}><div style={{ width: 1300, height: 330, background: "#FFFDF7", borderRadius: 26, boxShadow: "0 20px 40px -20px rgba(0,0,0,.4), inset 0 18px 0 #7C3ACA", padding: "46px 60px 0", boxSizing: "border-box" }}><div style={{ font: `800 100px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>doanh thu <span style={{ color: C.ink3 }}>là</span></div><div style={{ position: "relative", height: 110 }}>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 44 + i * 60, width: i ? 760 : 1160, height: 0, borderTop: "7px dashed #C9B6E8" }} />)}<div style={{ position: "absolute", right: 20, top: -40 }}><Pop at={w(b, 11, "chưa")} style={{ position: "relative" }}><span style={{ font: `800 88px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad, background: "#FFFDF7", padding: "0 20px" }}>chưa ai viết</span></Pop></div></div></div></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Dashboard, rồi cổ chai dời sang chính mình ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const moc = w(b, 0, "data"), bam = w(b, 2, "bấm"), sang = muot(f, s(b, 3) - 4, s(b, 3) + 28, 0, 1), gui = w(b, 4, "gửi");
  const doiCho = muot(f, s(b, 11) - 6, s(b, 11) + 18, 0, 1), HOI2 = s(b, 6);
  const bay = muot(f, gui, gui + 26, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <div style={{ position: "absolute", left: 1330, top: 124, width: 470, height: 320, borderRadius: 14, overflow: "hidden", border: "16px solid #B98350", boxSizing: "border-box", background: pha(f, s(b, 3) - 4, "#1E3A5F", "#BAE6FD", 30) }}><svg width={438} height={288}><circle cx={219} cy={300 - 170 * sang} r={62} fill="#FBBF24" /><path d="M0 230 Q110 180 219 226 T438 214 V288 H0Z" fill="#4FA66A" /><path d="M219 0 V288 M0 144 H438" stroke="#B98350" strokeWidth={12} /></svg></div>
        <Khi den={s(b, 1)}><Pop at={3} style={{ left: 150, top: 180, width: 1100, font: `800 120px/1.05 ${DISPLAY}`, letterSpacing: "-.05em" }}>Lên đời <Acc>công cụ</Acc></Pop></Khi>
        {([["Power BI", "#D97706", 0, 150], ["Data Studio", SKY, moc, 640]] as const).map(([t, c, at, x]) => <Khi key={t} den={s(b, 1) + 8}><Roi at={at + 4} x={x} y={410} cao={420}><div style={{ position: "relative" }}><Thung size={440} c={c} mo={muot(f, s(b, 1) - 22, s(b, 1) - 4, 0, 1)} nhan={<span style={{ fontSize: 60, whiteSpace: "nowrap" }}>{t.split(" ").map((z) => <div key={z}>{z}</div>)}</span>} /></div></Roi></Khi>)}
        <Khi tu={s(b, 1)}><Roi at={s(b, 1)} x={0} y={0} cao={90}><Man x={120} y={124} w={1160} h={620}>
          <div style={{ display: "flex", gap: 20, padding: "24px 30px 0" }}>{([["doanh thu", 4.2, 1, " tỷ", 4.4], ["đơn", 12480, 0, "", 12910]] as const).map(([t, v, le, sau, v2]) => <div key={t} style={{ flex: 1, background: "#F1EFEC", borderRadius: 18, padding: "8px 26px" }}><div style={{ font: `600 38px/1.2 ${FONT}`, color: C.ink2 }}>{t}</div><div style={{ font: `800 78px/1.05 ${DISPLAY}`, letterSpacing: "-.04em" }}><Dem at={f < s(b, 3) ? s(b, 1) + 6 : s(b, 3) + 6} tu={f < s(b, 3) ? 0 : v} toi={f < s(b, 3) ? v : v2} dai={26} le={le} sau={sau} /></div></div>)}</div>
          <div style={{ position: "absolute", left: 30, top: 196 }}><Cots w={1056} h={350} mau={[C.acc]} moc={[[s(b, 1) + 6, [0.5, 0.72, 0.6, 0.88, 0.7, 0.95]], [bam, [0.3, 0.4, 0.95, 0.5, 0.35, 0.62]], [s(b, 3) + 6, [0.42, 0.6, 0.8, 0.66, 0.75, 1]]]} /></div>
        </Man></Roi></Khi>
        <Khi tu={bam - 12} den={s(b, 3)}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(620px, ${muot(f, bam - 12, bam, 800, 560) + muot(f, bam + 6, bam + 20, 0, 40)}px)` }}><TayChi size={170} /></div></Khi>
        <Minh at={2} x={1370} y={430} size={420} mood="neutral" doi={[[s(b, 1) + 6, "happy"]]} />
        <Khi tu={w(b, 1, "mừng")} den={s(b, 4)}>{[0, 1].map((i) => { const u = ((f - w(b, 1, "mừng") + i * 14) % 30) / 30; return <svg key={i} width={36} height={50} viewBox="0 0 36 50" style={{ position: "absolute", left: i ? 1612 : 1512, top: 610 + u * 110, opacity: 1 - u }}><path d="M18 0 Q36 26 18 46 Q0 26 18 0Z" fill="#38BDF8" /></svg>; })}</Khi>
        <Khi tu={gui - 2}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 6, transform: `translate(${1100 + 200 * bay}px, ${480 - Math.sin(bay * Math.PI) * 230 + 40 * bay}px) rotate(${-18 + 40 * bay}deg)`, opacity: muot(f, gui + 24, gui + 32, 1, 0) }}><svg width={190} height={150} viewBox="0 0 190 150"><path d="M4 70 L186 6 L122 144 L84 94Z" fill="#fff" stroke="#CBD5E1" strokeWidth={5} strokeLinejoin="round" /><path d="M84 94 L186 6 L4 70Z" fill="#E0F2FE" /><path d="M84 94 L88 136 L104 118Z" fill="#94A3B8" /></svg></div></Khi>
        <Pop at={gui + 22} kieu="moc" style={{ left: 640, top: 640, zIndex: 5 }}><div style={{ padding: "18px 34px 10px", background: "#fff", borderRadius: 26, boxShadow: "0 16px 34px -16px rgba(0,0,0,.45)" }}><Dam n={7} cot={7} o={90} at={gui + 24} nhip={2} mau={(i) => [SKY, EMERALD, AMBER, ROSE, SLATE, C.acc, SKY][i]} /><div style={{ textAlign: "center", font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em" }}>cả công ty xem</div></div></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 9) - 2}>
        <Minh at={s(b, 5)} x={140} y={400} size={440} mood="happy" doi={[[HOI2 + 24, "worried"]]} />
        <Khi den={HOI2}><Bong at={s(b, 5)} x={330} y={220} size={80} c={C.acc}>Xong rồi!</Bong></Khi>
        <Roi at={s(b, 5) + 2} x={0} y={0} cao={90}><Man x={620} y={300} w={640} h={450} de={70}><div style={{ position: "absolute", left: 30, top: 30, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>{[C.acc, SKY, EMERALD].map((c, i) => <div key={c} style={{ width: 258, height: 160, borderRadius: 16, background: "#F1EFEC", display: "flex", alignItems: "flex-end", gap: 12, padding: 18, boxSizing: "border-box" }}>{[0.5, 0.8, 0.6, 0.95].map((v, k) => <div key={k} style={{ flex: 1, height: `${v * (70 + i * 10)}%`, background: c, borderRadius: 6 }} />)}</div>)}<div style={{ width: 258, height: 160, borderRadius: 16, border: `7px dashed ${pha(f, s(b, 7), "#D6D3D1", C.bad)}`, boxSizing: "border-box", display: "grid", placeItems: "center", font: `800 58px/1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad }}><span style={{ opacity: ti(f, s(b, 7)) }}>chưa có</span></div></div></Man></Roi>
        <Nguoi at={HOI2} x={1330} y={390} size={460} shirt={C.ink2} look="short" tie />
        <Bong at={w(b, 6, "hỏi")} x={1130} y={128} size={62} duoi="phai">Còn khách cũ thì sao?</Bong>
        <Bong at={s(b, 8)} x={120} y={168} size={62} c={C.acc}>Để em về dựng thêm…</Bong>
        <Ban x={110} y={816} w={1700} />
      </Phase>
      <Phase from={s(b, 9)}>
        <Title at={s(b, 9)} top={122} size={88}>Nút cổ chai <Acc c={C.bad}>không mất đi</Acc></Title>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M130 270 H820 Q930 270 980 390 H1780 V640 H980 Q930 770 820 770 H130 Q110 770 110 750 V290 Q110 270 130 270Z" fill="#D7EFE4" stroke="#7DBFA3" strokeWidth={12} strokeLinejoin="round" /><path d="M150 300 H800" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.8} />
          {Array.from({ length: 24 }, (_, i) => { const at = s(b, 9) + i * 2, k = nay(f, at, 12), cot = 6 - Math.floor(i / 4), x = 226 + cot * 98 - 10, y = 706 - (i % 4) * 100; return f < at ? null : <g key={i} opacity={muot(f, at, at + 4, 0, 1)} transform={`translate(${x - k * 260} ${y + Math.sin((f + i * 9) / 8) * 3})`}><circle r={45} fill={[SKY, AMBER, ROSE, C.acc][i % 4]} /><circle cx={-13} cy={-15} r={11} fill="#fff" opacity={0.5} /><text y={21} textAnchor="middle" fill="#fff" style={{ font: `800 60px ${DISPLAY}` }}>?</text></g>; })}</svg>
        <div style={{ position: "absolute", left: 1010, top: 398, width: 780, height: 240, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-260 * doiCho}px)`, opacity: 1 - doiCho }}><Pop at={s(b, 9) + 6} kieu="roi" style={{ left: 20, top: 4 }}><Icon name="sheet" size={232} /></Pop></div>
          <div style={{ position: "absolute", left: 10, top: 4, transform: `translateY(${270 * (1 - doiCho)}px)` }}><Pe size={236} shirt={C.acc} look="glasses" mood="worried" /></div>
        </div>
        <Khi den={s(b, 11)}><Pop at={w(b, 10, "file")} style={{ left: 1290, top: 452, font: `800 110px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#15803D" }}>cái file</Pop></Khi>
        <Pop at={w(b, 11, "chính")} style={{ left: 1290, top: 452, font: `800 110px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc, whiteSpace: "nowrap" }}>là mình</Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Mã nguồn mở: miễn phí, trừ một đêm ---------- */
/** tủ máy chủ; day = mức đầy 0..1 */
const TuMay: React.FC<{ w?: number; day: number; f: number }> = ({ w: W = 340, day, f }) => <svg width={W} height={W * 1.5} viewBox="0 0 200 300" style={{ overflow: "visible" }}><rect x={8} y={4} width={184} height={288} rx={16} fill="#334155" /><path d="M158 4 H176 a16 16 0 0 1 16 16 V276 a16 16 0 0 1 -16 16 H158Z" fill="#1C1008" opacity={0.2} />{[0, 1, 2, 3, 4].map((i) => { const on = Math.min(1, Math.max(0, day * 5 - (4 - i))); return <g key={i} transform={`translate(24 ${22 + i * 52})`}><rect width={152} height={42} rx={8} fill="#1E293B" /><rect x={8} y={9} width={104} height={24} rx={6} fill="#475569" /><rect x={8} y={9} width={104 * on} height={24} rx={6} fill={day > 0.97 ? "#EF4444" : i > 2 ? "#22C55E" : AMBER} /><circle cx={132} cy={21} r={8} fill={day > 0.97 ? "#EF4444" : "#22C55E"} opacity={0.6 + 0.4 * Math.sin(f / 4 + i)} /></g>; })}<path d="M20 16 V278" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.25} /></svg>;
const THAM = 700;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame();
  const day = muot(f, s(b, 4) + 8, w(b, 4, "hết"), 0.55, 1), don = muot(f, s(b, 5) + 6, s(b, 6) + 30, 0, 1), kq = s(b, 6);
  const gio = muot(f, s(b, 5), w(b, 5, "một") + 6, 22.5, 25);
  const ep = muot(f, w(b, 8, "không"), w(b, 8, "không") + 14, 0, 1), chay = muot(f, w(b, 8, "biến"), s(b, 9) + 16, 0, 1), ux = 520 + 880 * chay;
  const tham = Array.from({ length: 86 }, (_, i) => { const x = 120 + i * 20; const h = 200 * (1 - 0.24 * Math.sin(chay * Math.PI)); return `${i ? "L" : "M"}${x} ${(THAM - h * Math.exp(-((x - ux) ** 2) / 21000)).toFixed(1)}`; }).join("");
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Khi den={s(b, 2)}><Title top={122} size={92}>Tìm tới <Acc>mã nguồn mở</Acc></Title></Khi>
        <Minh at={0} x={130} y={400} size={450} mood="neutral" doi={[[s(b, 1), "happy"]]} />
        {([["Superset", ROSE, 690], ["Metabase", "#0E7490", 1240]] as const).map(([t, c, x]) => <Pop key={t} at={w(b, 1, t.toLowerCase())} kieu="roi" style={{ left: x, top: 470 }}><Thung size={460} c={c} mo={muot(f, s(b, 2) - 12, s(b, 2) + 4, 0, 1)} nhan={<span style={{ fontSize: 66, letterSpacing: "-.03em" }}>{t}</span>} /></Pop>)}
        <Pop at={w(b, 2, "mười")} kieu="roi" style={{ left: 640, top: 150, width: 330 }}><div style={{ textAlign: "center" }}><Icon name="stopwatch" size={210} /><div style={{ font: `800 68px/1 ${DISPLAY}`, letterSpacing: "-.04em" }}>15 phút</div></div></Pop>
        <Pop at={w(b, 2, "license")} kieu="roi" style={{ left: 1030, top: 150, width: 340 }}><div style={{ textAlign: "center" }}><Icon name="money" size={210} /><div style={{ font: `800 68px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#15803D" }}>0 đồng</div></div></Pop>
        <Pop at={w(b, 2, "dữ")} kieu="roi" style={{ left: 1430, top: 150, width: 380 }}><div style={{ textAlign: "center" }}><Icon name="db" size={210} /><div style={{ font: `800 68px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc, whiteSpace: "nowrap" }}>máy mình</div></div></Pop>
        <Bong at={s(b, 3)} x={160} y={225} size={62} c={C.acc}>Tự chủ thật!</Bong>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 8) - 2}>
        <div style={{ position: "absolute", left: 100, top: 108, width: 1720, height: 744, borderRadius: 30, background: "#26324A", overflow: "hidden" }}><svg width={1720} height={744}><rect y={640} width={1720} height={104} fill="#1B2437" /><circle cx={1000} cy={130} r={56} fill="#FDE68A" /><circle cx={1024} cy={114} r={50} fill="#26324A" />{[[700, 70], [860, 180], [1180, 90], [620, 200], [1240, 210]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill="#fff" opacity={0.7} />)}</svg></div>
        <Roi at={s(b, 4)} x={170} y={236} cao={140}><TuMay w={340} day={day - 0.45 * don} f={f} /></Roi>
        <Pop at={w(b, 4, "hết")} kieu="roi" style={{ left: 250, top: 112 }}><Coi size={170} sang f={f} /></Pop>
        <Pop at={s(b, 4, 0.8)} style={{ left: 545, top: 250, width: 420, font: `800 150px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: pha(f, w(b, 4, "hết") - 4, "#FDE68A", "#FCA5A5") }}>{Math.round((day - 0.45 * don) * 100)}%</Pop>
        <Pop at={w(b, 4, "hết")} style={{ left: 550, top: 400, font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff", whiteSpace: "nowrap" }}>đầy ổ đĩa</Pop>
        <Minh at={s(b, 4) + 6} x={760} y={440} size={410} mood="worried" doi={[[s(b, 5) + 20, "sick"]]} />
        <Pop at={s(b, 5)} kieu="roi" style={{ left: 1190, top: 530 }}><ThungRac size={260} mo={muot(f, s(b, 5) + 4, s(b, 5) + 14, 0, 1)} /></Pop>
        {Array.from({ length: 9 }, (_, i) => { const at = s(b, 5) + 14 + i * 8, u = muot(f, at, at + 18, 0, 1); return f < at || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${470 + 810 * u}px, ${520 - Math.sin(u * Math.PI) * 260 + 60 * u}px) rotate(${u * 220}deg)`, opacity: muot(f, at, at + 3, 0, 1) * muot(f, at + 15, at + 18, 1, 0) }}><div style={{ width: 104, height: 76, borderRadius: 10, background: "#fff", display: "grid", placeItems: "center", font: `800 38px ${DISPLAY}`, color: C.ink2 }}>log</div></div>; })}
        <Pop at={s(b, 5)} kieu="xoay" style={{ left: 1440, top: 150 }}><DongHo size={320} gio={gio} /></Pop>
        <Pop at={w(b, 5, "một")} style={{ left: 1420, width: 360, top: 480, textAlign: "center", font: `800 84px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#FDE68A" }}>1h sáng</Pop>
        <Dau at={kq + 4} x={176} y={640} size={76} c="#22C55E" goc={-5}>Công cụ: 0đ</Dau>
        <Dau at={s(b, 7) + 4} x={1175} y={640} size={68} c="#EF4444" goc={-5}>Đêm đó: không</Dau>
        <Note top={862}>mức đầy ổ đĩa minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 8)}>
        <Title at={s(b, 9)} top={122} size={100}>Chi phí chỉ <Acc c={C.bad}>dời chỗ</Acc></Title>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><rect x={100} y={THAM + 18} width={1720} height={134} fill="#D9A066" /><path d="M100 760 H1820 M100 806 H1820" stroke="#1C1008" strokeWidth={4} opacity={0.12} /><path d={`${tham} V${THAM + 40} H120Z`} fill="#B4335A" /><path d={tham} fill="none" stroke="#F3A9BE" strokeWidth={14} strokeLinecap="round" />{Array.from({ length: 29 }, (_, i) => <path key={i} d={`M${130 + i * 59} ${THAM + 40} v26`} stroke="#F3A9BE" strokeWidth={8} strokeLinecap="round" />)}<text x={ux} y={THAM + 8} textAnchor="middle" fill="#fff" style={{ font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }}>chi phí</text></svg>
        <Pop at={s(b, 8)} kieu="roi" style={{ left: 330, top: 250 }}><div style={{ transform: `translateY(${104 * ep}px)`, opacity: 1 }}><svg width={380} height={170} viewBox="0 0 380 170"><path d="M70 0 H190 V74 Q250 92 330 104 Q372 112 372 150 H70Z" fill="#334155" /><path d="M70 126 H372 V150 H70Z" fill="#1C1008" opacity={0.35} /><path d="M84 10 V110" stroke="#fff" strokeWidth={8} opacity={0.25} strokeLinecap="round" /></svg></div></Pop>
        <Pop at={s(b, 8) + 6} style={{ left: 330, top: 176, width: 460, font: `800 72px/1.05 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink2 }}>giấy phép</Pop>
        <Pop at={s(b, 9)} style={{ left: 1190, top: 330, width: 620, textAlign: "center", font: `800 72px/1.05 ${DISPLAY}`, letterSpacing: "-.03em", color: "#B4335A" }}>đêm thức của mình</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Đi tư vấn, rồi bảy quả bóng cùng chạm một trần ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame();
  const m = [w(b, 1, "google"), w(b, 1, "appsheet"), w(b, 1, "nocobase")], leo = muot(f, m[0], m[0] + 14, 0, 1) + muot(f, m[1], m[1] + 14, 0, 1) + muot(f, m[2], m[2] + 14, 0, 1);
  const BAC = [["Google Sheets", EMERALD, 660, 130], ["AppSheet", SKY, 1040, 250], ["Nocobase", C.acc, 1420, 370]] as const, tran = w(b, 6, "trần");
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title top={122} size={84}>Song song: <Acc>đi tư vấn</Acc></Title>
        {BAC.map(([t, c, x, h], i) => { const k = Math.max(0, swing(f, m[i] - 8, 13, 120)); return <div key={t} style={{ position: "absolute", left: x, top: 852 - h, width: 384, height: h, background: c, borderRadius: "16px 16px 0 0", transform: `scaleY(${k})`, transformOrigin: "50% 100%", boxShadow: "inset 0 10px 0 rgba(255,255,255,.3), inset -30px 0 0 rgba(28,16,8,.1)", display: "grid", placeItems: "center", font: `800 ${i ? 60 : 54}px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff", whiteSpace: "nowrap" }}>{t}</div>; })}
        {BAC.map(([t, , x, h], i) => <Pop key={t} at={6 + i * 6} style={{ left: x, top: 852 - h }}><div style={{ width: 384, height: h, border: "6px dashed #D6D3D1", borderBottom: 0, borderRadius: "16px 16px 0 0", boxSizing: "border-box", opacity: 1 - ti(f, m[i] - 4) }} /></Pop>)}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${Math.min(1, leo) * 430 + Math.max(0, leo - 1) * 380}px, ${-(Math.min(1, leo) * 130 + Math.max(0, leo - 1) * 120) - Math.abs(Math.sin(leo * Math.PI)) * 50}px)` }}><Minh at={2} x={230} y={472} size={380} mood="happy" /><Pop at={8} kieu="roi" style={{ left: 510, top: 690 }}><Icon name="toolbox" size={170} /></Pop></div>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Khi den={s(b, 4)}><Title at={s(b, 3)} top={118} size={80}>Mỗi nghề, <Acc>một cách sắp số</Acc></Title></Khi>
        <Khi tu={s(b, 4)}><Title at={s(b, 4)} top={118} size={80}>Không phần mềm nào <Acc>dạy điều này</Acc></Title></Khi>
        {([["xưởng", "spool", "xưởng may", "#D97706", 120], ["phòng", "stethoscope", "phòng khám", SKY, 690], ["công", "ship", "xuất nhập khẩu", "#1D4ED8", 1260]] as const).map(([k, ic, t, c, x], i) => { const at = w(b, 2, k), v = s(b, 3) + i * 8; return <React.Fragment key={k}>
          <Pop at={at} kieu="moc" style={{ left: x, top: 250 }}><div style={{ width: 540, height: 600, borderRadius: "36px 36px 0 0", background: "#fff", boxShadow: "0 18px 40px -20px rgba(0,0,0,.35)", borderTop: `22px solid ${c}`, boxSizing: "border-box", textAlign: "center" }}><div style={{ marginTop: 14 }}><Icon name={ic} size={230} /></div><div style={{ font: `800 62px/1.1 ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></div></Pop>
          <svg width={460} height={180} style={{ position: "absolute", left: x + 40, top: 640, overflow: "visible" }}>{i === 0 ? Array.from({ length: 15 }, (_, n) => <rect key={n} x={(n % 5) * 92 + 4} y={Math.floor(n / 5) * 58 + 4} width={84} height={48} rx={8} fill={c} opacity={muot(f, v + n, v + n + 8, 0, n < 5 ? 1 : 0.4)} />) : i === 1 ? <g opacity={ti(f, v, 12)}><path d="M230 30 V80 M230 80 H70 V120 M230 80 V120 M230 80 H390 V120" fill="none" stroke={c} strokeWidth={9} /><rect x={160} y={2} width={140} height={52} rx={12} fill={c} />{[0, 160, 320].map((z) => <rect key={z} x={z} y={118} width={140} height={52} rx={12} fill={c} opacity={0.5} />)}</g> : <g>{[0, 1, 2, 3].map((n) => <g key={n} opacity={muot(f, v + n * 4, v + n * 4 + 8, 0, 1)}><rect x={n * 118} y={34 + (n % 2) * 60} width={104} height={54} rx={8} fill={[ROSE, AMBER, EMERALD, SKY][n]} /><path d={n < 3 ? `M${n * 118 + 104} ${61 + (n % 2) * 60} L${n * 118 + 118} ${61 + ((n + 1) % 2) * 60}` : ""} stroke="#57534E" strokeWidth={7} strokeLinecap="round" /></g>)}</g>}</svg>
        </React.Fragment>; })}
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 5)}>
        <div style={{ position: "absolute", left: 100, top: 230, width: 1720, height: 50, background: "#78716C", borderRadius: 8, boxShadow: "inset 0 -14px 0 rgba(0,0,0,.22)", opacity: ti(f, tran - 8, 10), zIndex: 3 }} />
        <Khi den={tran - 4}><Title at={s(b, 5)} top={122} size={92}>Công cụ nào cũng mạnh</Title></Khi>
        <Pop at={tran} style={{ left: 120, right: 120, top: 112, textAlign: "center", font: `800 92px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad }}>cái trần giống nhau</Pop>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 852, overflow: "hidden", zIndex: 2 }}>{TOOLS.map(([t, c], i) => { const at = s(b, 5) + i * 3, len = muot(f, at, tran + 6, 0, 1), cham = tran + 6, bep = f < cham ? 0 : Math.max(0, swing(f, cham, 8, 160)) * 0.12, y = 760 - 480 * len + (f < tran - 14 ? 0 : 0), x = 215 + i * 249, lac = Math.sin(f / 18 + i) * 7 * (1 - bep * 4); return <div key={t} style={{ position: "absolute", left: x - 118, top: y, opacity: muot(f, at, at + 6, 0, 1), transform: `translateX(${lac}px)` }}><svg width={236} height={520} viewBox="0 0 236 520" style={{ overflow: "visible" }}><path d={`M118 ${258 * (1 - bep)} Q${118 + Math.sin(f / 12 + i) * 24} 350 118 460`} fill="none" stroke="#A8A29E" strokeWidth={5} /><g transform={`translate(118 0) scale(${1 + bep} ${1 - bep}) translate(-118 0)`}><path d="M118 4 C196 4 224 66 220 122 C214 190 160 232 126 250 H110 C76 232 22 190 16 122 C12 66 40 4 118 4Z" fill={c} /><path d="M170 22 C214 50 224 84 220 122 C214 190 160 232 126 250 H118 C190 190 204 90 170 22Z" fill="#1C1008" opacity={0.15} /><ellipse cx={74} cy={70} rx={18} ry={34} fill="#fff" opacity={0.45} transform="rotate(24 74 70)" /><path d="M104 262 L118 246 L132 262Z" fill={c} /></g><foreignObject x={0} y={84} width={236} height={110} style={{ whiteSpace: "normal" }}><div style={{ height: 110, display: "grid", placeItems: "center", textAlign: "center", font: `800 ${t.length > 9 ? 42 : 39}px/1 ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff" }}>{t === "Data Studio" ? <span>Data<br />Studio</span> : t === "Google Sheets" ? <span>Google<br />Sheets</span> : t}</div></foreignObject></svg></div>; })}</div>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}><Minh at={s(b, 5)} x={775} y={500} size={350} mood="happy" doi={[[tran, "worried"]]} /></div>
        <Dat y={852} />
      </Phase>
    </>
  );
};

/* ---------- 05. Gọi tên cái trần: hòn đảo nằm cao hơn mọi công cụ ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame();
  const lui = muot(f, 6, s(b, 1), 0, 1), dao = s(b, 4), TH = [["Excel", "#15803D", "excel", 700, 300], ["Power BI", "#D97706", "power", 1060, 350], ["Superset", ROSE, "superset", 1420, 270]] as const;
  const soi = s(b, 8), nao = w(b, 10, "đầu"), lx = muot(f, s(b, 9) - 6, s(b, 9) + 30, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Khi den={dao}><Title at={s(b, 1)} top={122} size={84}>Không ai thua <Acc>vì yếu</Acc></Title></Khi>
        {TH.map(([t, c, k, x, h], i) => { const at = f < 0 ? 0 : w(b, 2, k), g = 0.62 + 0.38 * Math.max(0, swing(f, at, 10, 130)), H = h * 1.2; return <div key={t} style={{ position: "absolute", left: x, top: 852 - H, width: 310, height: H, transformOrigin: "50% 100%", transform: `scaleY(${muot(f, 6 + i * 6, 24 + i * 6, 0, 1) * g})` }}><svg width={310} height={H} viewBox={`0 0 310 ${H}`} style={{ overflow: "visible" }}><path d={`M20 40 H290 L306 ${H} H4Z`} fill={c} /><path d={`M230 40 H290 L306 ${H} H236Z`} fill="#1C1008" opacity={0.15} />{[0, 1, 2, 3, 4].map((n) => <rect key={n} x={8 + n * 61} y={0} width={48} height={56} rx={6} fill={c} />)}<rect x={8} y={36} width={292} height={12} fill="#fff" opacity={0.3} /></svg></div>; })}
        {TH.map(([t, , k, x, h]) => <Pop key={t} at={w(b, 2, k)} style={{ left: x, width: 310, top: 852 - h * 1.2 + 120, textAlign: "center", font: `800 66px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff", whiteSpace: "nowrap" }}>{t}</Pop>)}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${260 * (1 - lui)}px)` }}><Minh at={0} x={130} y={432} size={420} mood="neutral" doi={[[s(b, 3), "happy"], [dao, "neutral"]]} /></div>
        <Khi den={s(b, 1)}><Bong at={4} x={400} y={230} size={64} c={C.acc}>Lùi lại nhìn cả mười năm</Bong></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${Math.sin(f / 22) * 9 - 420 * (1 - muot(f, dao, dao + 28, 0, 1))}px)`, opacity: muot(f, dao, dao + 8, 0, 1), zIndex: 4 }}><svg width={1920} height={440} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M560 300 H1800 Q1760 356 1600 366 Q1520 420 1400 392 Q1280 440 1140 396 Q980 420 900 372 Q640 372 560 300Z" fill="#8B5E3C" /><path d="M560 300 H1800 Q1786 330 1740 338 H640 Q586 330 560 300Z" fill="#4FA66A" /><path d="M1400 392 Q1520 420 1600 366 Q1760 356 1800 300 H1640 Q1560 360 1400 392Z" fill="#1C1008" opacity={0.15} /></svg>
          <Pop at={w(b, 5, "đo")} kieu="roi" style={{ left: 660, top: 140 }}><div style={{ width: 460, height: 160, borderRadius: 26, background: C.acc, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.18), inset 0 7px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", color: "#fff", font: `800 76px ${DISPLAY}`, letterSpacing: "-.04em" }}>đo cái gì?</div></Pop>
          <Pop at={w(b, 5, "ngữ")} kieu="roi" style={{ left: 1160, top: 140 }}><div style={{ width: 560, height: 160, borderRadius: 26, background: SKY, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.18), inset 0 7px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", color: "#fff", font: `800 76px ${DISPLAY}`, letterSpacing: "-.04em" }}>ngữ cảnh nào?</div></Pop>
        </div>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 6)} to={soi - 2}>
        <Title at={s(b, 6)} top={118} size={92}>Doanh thu là <Acc>cửa nào</Acc>?</Title>
        {([["chốt đơn", SKY, "receipt", w(b, 6, "chốt"), 210], ["đã thu tiền", EMERALD, "money", w(b, 6, "đã"), 700]] as const).map(([t, c, ic, at, x], i) => <React.Fragment key={t}><Pop at={s(b, 6) + 3 + i * 4} kieu="moc" style={{ left: x, top: 246 }}><Cua size={320} c={c} mo={muot(f, at, at + 18, 0, 1)} trong={<Icon name={ic} size={220} />} /></Pop><Pop at={at} style={{ left: x - 60, width: 440, top: 780, textAlign: "center", font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em", color: c }}>{t}</Pop></React.Fragment>)}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, s(b, 7), s(b, 7) + 24, 700, 0)}px)`, opacity: ti(f, s(b, 7), 5) }}><div style={{ position: "absolute", left: 1180, top: 440 }}><XeTai size={600} lan={-muot(f, s(b, 7), s(b, 7) + 24, 700, 0)} /></div></div>
        <Pop at={w(b, 7, "phí")} style={{ left: 1180, width: 600, top: 300, textAlign: "center", font: `800 84px/1.05 ${DISPLAY}`, letterSpacing: "-.04em", color: "#B45309" }}>gồm phí ship?</Pop>
        <Dat y={758} />
      </Phase>
      <Phase from={soi}>
        <Roi at={soi} x={0} y={0} cao={90}><Man x={120} y={210} w={800} h={520} de={76}><div style={{ position: "absolute", left: 36, top: 36, width: 690, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>{Array.from({ length: 9 }, (_, i) => <div key={i} style={{ height: 112, borderRadius: 16, background: ["#E9E3F3", "#E0F2FE", "#DCFCE7"][i % 3] }} />)}</div></Man></Roi>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${200 + 440 * Math.sin(lx * Math.PI * 1.5 + 0.2) ** 2}px, ${260 + 180 * lx}px)`, zIndex: 3, opacity: ti(f, soi + 6) }}><Lup size={280} /></div>
        <Pop at={w(b, 9, "phần")} style={{ left: 120, width: 800, top: 116, textAlign: "center", font: `800 76px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink2 }}>phần mềm: không có</Pop>
        <Ng at={soi + 4} x={1130} y={372} size={480} shirt={EMERALD} look="bun" mood="neutral" doi={[[nao, "happy"]]} />
        <Pop at={nao} kieu="roi" style={{ left: 1260, top: 170 }}><div style={{ transform: `scale(${1 + 0.04 * Math.sin(f / 6)})` }}><Icon name="brain" size={230} /></div></Pop>
        {["đo cái gì", "ngữ cảnh"].map((t, i) => <Pop key={t} at={nao + 8 + i * 6} kieu="xoay" style={{ left: i ? 1500 : 990, top: i ? 200 : 260 }}><span style={{ display: "inline-block", background: i ? SKY : C.acc, color: "#fff", borderRadius: 22, padding: "14px 28px", font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{t}</span></Pop>)}
        <Pop at={w(b, 10, "người")} style={{ left: 1500, top: 560, width: 330, font: `800 76px/1.05 ${DISPLAY}`, letterSpacing: "-.04em" }}>người hiểu nghề</Pop>
        <Dat y={852} />
      </Phase>
    </>
  );
};

/* ---------- 06. Semanio: đứng trên vai các công cụ (voice có sẵn): giữ nguyên cảnh cũ ---------- */
const BigCu: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const MidCu: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
/** phép phóng cố định của cảnh sản phẩm giữ nguyên (trước nằm trong fit.json) */
const Vua: React.FC<{ x: [number, number, number]; children: React.ReactNode }> = ({ x: [k, tx, ty], children }) => <div style={{ position: "absolute", inset: 0, transform: `translate(${tx}px, ${ty}px) scale(${k})`, transformOrigin: "0 0" }}>{children}</div>;
const B06: React.FC = () => {
  const b = "06", f = useCurrentFrame();
  const base = [["tự", "Tự do hỏi", "Excel", EMERALD], ["kỷ", "Kỷ luật mô hình hoá", "Power BI", AMBER], ["quyền", "Quyền làm chủ dữ liệu", "Superset", ROSE]] as const;
  const go = w(b, 5, "không"), roi = muot(f, go + 16, go + 34, 0, 1), chi = w(b, 6, "sợi"), mang = w(b, 6, "mang"), cuon = muot(f, mang - 14, mang + 22, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Vua x={[1.308, -298.7, -98.8]}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", font: `800 90px ${DISPLAY}` }}><ProductLogo size={84} /></Pop>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 290, textAlign: "center", font: `600 34px ${FONT}`, color: C.ink2 }}>Không để chê công cụ cũ · <b style={{ color: C.ink }}>đứng trên vai chúng</b></Pop>
        <Pop at={s(b, 4)} style={{ left: 360, right: 360, top: 400 }}>
          <div style={{ background: C.acc, color: "#fff", borderRadius: 16, padding: "22px 30px", textAlign: "center" }}>
            <div style={{ font: `800 36px ${FONT}` }}>Tầng ngữ cảnh</div>
            <div style={{ font: `500 24px ${FONT}`, opacity: 0.9, marginTop: 4 }}>câu hỏi tiếng Việt không bị trả về con số sai mà trông rất tròn</div>
          </div>
        </Pop>
        <div style={{ position: "absolute", left: 360, right: 360, top: 560, display: "flex", gap: 20 }}>
          {base.map(([k, t, n, c]) => (
            <Pop key={k} at={w(b, 3, k)} style={{ position: "relative", flex: 1 }}>
              <div style={{ background: "#fff", border: `3px solid ${c}`, borderRadius: 14, padding: "22px 18px", textAlign: "center", height: 150 }}>
                <div style={{ font: `700 30px ${FONT}` }}>{t}</div><div style={{ font: `600 24px ${FONT}`, color: c, marginTop: 8 }}>của {n}</div>
              </div>
            </Pop>
          ))}
        </div>
        </Vua>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 6) - 2}>
        <Title at={s(b, 5)} top={122} size={92}>Đây <Acc c={C.bad}>không phải</Acc> video bán hàng</Title>
        <Minh at={s(b, 5)} x={180} y={392} size={460} mood="neutral" doi={[[go + 18, "happy"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - Math.max(0, roi - 0.6) * 2.5, transform: `translate(${260 * roi}px, ${520 * roi * roi}px) rotate(${Math.sin(f / 10) * 3 * (1 - roi) + 46 * roi}deg)`, transformOrigin: "1230px 260px" }}><Pop at={s(b, 5)} kieu="treo" style={{ left: 860, top: 260 }}><svg width={800} height={440} viewBox="0 0 800 440" style={{ overflow: "visible" }}><path d="M190 0 H760 Q800 0 800 40 V400 Q800 440 760 440 H190 L0 220Z" fill="#DC2626" /><path d="M160 406 H800 V400 Q800 440 760 440 H190Z" fill="#1C1008" opacity={0.18} /><path d="M196 22 H756" stroke="#fff" strokeWidth={12} opacity={0.35} strokeLinecap="round" /><circle cx={150} cy={220} r={34} fill="#FAFAF9" /><path d="M150 220 Q150 90 20 24" fill="none" stroke="#78716C" strokeWidth={9} strokeLinecap="round" /><circle cx={20} cy={22} r={15} fill="#57534E" /><text x={492} y={262} textAnchor="middle" fill="#fff" style={{ font: `800 116px ${DISPLAY}`, letterSpacing: "-.04em" }}>mua ngay!</text></svg></Pop></div>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 6)}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M100 560 H1820 V826 a26 26 0 0 1 -26 26 H126 a26 26 0 0 1 -26 -26Z" fill="#8B5E3C" /><path d="M100 560 H1820 V584 H100Z" fill="#4FA66A" />{[[260, 790], [560, 640], [900, 800], [1240, 650], [1560, 800], [1720, 640]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={38} ry={16} fill="#1C1008" opacity={0.14} />)}
          <path d="M1700 720 C1560 640 1460 800 1300 720 S1040 640 900 730 S640 790 520 690 S410 560 402 500" fill="none" stroke="#DC2626" strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={cuon < 1e-3 ? -(1 - muot(f, chi, chi + 34, 0, 1)) : cuon * 0.999} opacity={ti(f, chi, 5) * (1 - Math.max(0, cuon - 0.85) * 6.6)} /></svg>
        {TOOLS.filter((_, i) => i === 0 || i === 2 || i === 4).map(([t, c], i) => <Pop key={t} at={s(b, 6) + 3 + i * 4} kieu="moc" style={{ left: 800 + i * 340, top: 300 }}><div style={{ width: 310, height: 262, borderRadius: "24px 24px 0 0", background: c, boxShadow: "inset -20px 0 0 rgba(28,16,8,.14), inset 0 10px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", whiteSpace: "nowrap", font: `800 64px ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff" }}>{t}</div></Pop>)}
        <Minh at={s(b, 6)} x={140} y={178} size={390} mood="neutral" doi={[[mang, "happy"]]} />
        <div style={{ position: "absolute", left: 402, top: 440, zIndex: 4, opacity: ti(f, mang - 12, 8), transform: `translate(-50%, -50%) scale(${0.35 + 0.65 * cuon}) rotate(${cuon * 300}deg)` }}><svg width={230} height={230} viewBox="0 0 230 230"><circle cx={115} cy={115} r={106} fill="#DC2626" /><g fill="none" stroke="#fff" strokeWidth={9} opacity={0.32} strokeLinecap="round"><path d="M30 80 Q110 20 196 82 M18 118 Q110 50 212 122 M26 156 Q112 90 204 158" /></g><g fill="none" stroke="#1C1008" strokeWidth={9} opacity={0.2} strokeLinecap="round"><path d="M80 18 Q150 110 84 212 M122 10 Q190 110 126 220" /></g></svg></div>
        <Khi den={w(b, 6, "đáng")}><Pop at={chi} style={{ left: 640, width: 1180, top: 130, textAlign: "center", font: `800 92px/1.05 ${DISPLAY}`, letterSpacing: "-.04em" }}>sợi <Acc c="#DC2626">chỉ đỏ</Acc> ở dưới</Pop></Khi>
        <Pop at={w(b, 6, "đáng")} style={{ left: 640, width: 1180, top: 130, textAlign: "center", font: `800 92px/1.05 ${DISPLAY}`, letterSpacing: "-.04em" }}>mới <Acc>đáng mang về</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 07. Đầu tàu và sợi chỉ đỏ + outro ---------- */
const VUA = "M100 760 C340 700 380 800 560 720 S640 620 640 700 L600 380 L790 540 L960 290 L1130 540 L1320 380 L1280 700 H640 C900 800 1300 760 1420 740 S1700 700 1820 770";
const B07: React.FC = () => {
  const b = "07", f = useCurrentFrame();
  const di = muot(f, s(b, 2), s(b, 3) + 40, -1500, 0), TOA = [["Excel", "#15803D"], ["Power BI", "#D97706"], ["Superset", ROSE]] as const;
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Minh at={0} x={170} y={352} size={500} mood="happy" />
        <Pop at={6} kieu="roi" style={{ left: 830, top: 236 }}><svg width={860} height={616} viewBox="0 0 860 616"><path d="M430 60 Q250 -10 20 40 V560 Q250 510 430 590Z" fill="#FFFDF7" /><path d="M430 60 Q610 -10 840 40 V560 Q610 510 430 590Z" fill="#FFFDF7" /><path d="M430 60 Q610 -10 840 40 V560 Q610 510 430 590Z" fill="#1C1008" opacity={0.05} /><path d="M20 560 Q250 510 430 590 Q610 510 840 560 V590 Q610 540 430 616 Q250 540 20 590Z" fill={EMERALD} /><path d="M430 60 V590" stroke="#1C1008" strokeWidth={6} opacity={0.18} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M490 ${150 + i * 74} Q640 ${104 + i * 74} 790 ${124 + i * 74}`} fill="none" stroke="#D6D3D1" strokeWidth={14} strokeLinecap="round" />)}</svg><div style={{ position: "absolute", left: 40, width: 370, top: 170, textAlign: "center", font: `800 92px/1.02 ${DISPLAY}`, letterSpacing: "-.04em", color: EMERALD, transform: "rotate(-2deg)" }}>mẹo<br />Sheets</div></Pop>
        <Dau at={s(b, 1)} x={1090} y={520} size={100} c="#047857" goc={-7}>Vẫn dùng tốt</Dau>
        <Dat y={856} />
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Doi top={450} di={-di * 0.4} />
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={-60} y={676} width={2040} height={180} fill="#D9CBB4" />{Array.from({ length: 28 }, (_, i) => <rect key={i} x={-50 + i * 76} y={762} width={36} height={38} rx={4} fill="#8A5A2E" />)}<rect x={-60} y={750} width={2040} height={14} fill="#64748B" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${di}px)` }}>
          {TOA.map(([t, c], i) => <div key={t} style={{ position: "absolute", left: 90 + i * 330, top: 480 }}><svg width={330} height={280} viewBox="0 0 330 280" style={{ overflow: "visible" }}><rect x={300} y={196} width={40} height={14} fill="#44403C" /><rect x={8} y={20} width={296} height={200} rx={18} fill={c} /><path d="M8 170 H304 V202 a18 18 0 0 1 -18 18 H26 a18 18 0 0 1 -18 -18Z" fill="#1C1008" opacity={0.16} /><rect x={20} y={30} width={272} height={10} rx={5} fill="#fff" opacity={0.4} />{[74, 238].map((x) => <g key={x} transform={`rotate(${(di / 38) * 57.3} ${x} 232)`}><circle cx={x} cy={232} r={38} fill="#292524" /><circle cx={x} cy={232} r={22} fill="#94A3B8" /><path d={`M${x - 20} 232 h40 M${x} 212 v40`} stroke="#475569" strokeWidth={6} /></g>)}</svg><div style={{ position: "absolute", left: 8, width: 296, top: 76, textAlign: "center", font: `800 64px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff", whiteSpace: "nowrap" }}>{t}</div></div>)}
          <div style={{ position: "absolute", left: 1080, top: 300 }}><svg width={740} height={460} viewBox="0 0 740 460" style={{ overflow: "visible" }}><rect x={0} y={60} width={250} height={320} rx={18} fill={C.acc} /><rect x={-16} y={36} width={290} height={40} rx={14} fill="#4C1D95" /><rect x={44} y={106} width={160} height={104} rx={12} fill="#BAE6FD" /><path d="M250 150 H620 a90 90 0 0 1 90 90 V380 H250Z" fill={C.acc} /><path d="M0 320 H710 V380 H0Z" fill="#1C1008" opacity={0.18} /><path d="M270 166 H620 Q670 170 690 206" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.4} /><path d="M520 150 V74 H500 L516 36 H604 L620 74 H600 V150Z" fill="#4C1D95" /><path d="M690 380 L740 412 H640Z" fill="#57534E" /><circle cx={700} cy={250} r={22} fill="#FDE68A" />{[110, 330, 480, 620].map((x, i) => { const r = i ? 48 : 60; return <g key={x} transform={`rotate(${(di / r) * 57.3} ${x} ${452 - r})`}><circle cx={x} cy={452 - r} r={r} fill="#292524" /><circle cx={x} cy={452 - r} r={r * 0.62} fill="#CBD5E1" /><path d={`M${x - r * 0.55} ${452 - r} h${r * 1.1} M${x} ${452 - r * 1.55} v${r * 1.1}`} stroke="#64748B" strokeWidth={7} /></g>; })}</svg><div style={{ position: "absolute", left: 256, width: 440, top: 196, textAlign: "center", font: `800 74px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff", whiteSpace: "nowrap" }}>cách tư duy</div>
            {[0, 1, 2, 3].map((i) => { const u = ((f * 1.1 + i * 16) % 64) / 64; return <div key={i} style={{ position: "absolute", left: 510 - u * 210, top: 6 - u * 130, width: 60 + u * 80, height: 60 + u * 80, borderRadius: 99, background: "#A8A29E", opacity: 0.55 * (1 - u) * Math.min(1, u * 6) }} />; })}</div>
        </div>
        <Khi den={s(b, 3)}><Title at={s(b, 2) + 6} top={118} size={84}>Thứ chạy <Acc>trước mọi công cụ</Acc></Title></Khi>
        <Khi tu={s(b, 3)}><Title at={s(b, 3)} top={118} size={92}><Acc>Cách tư duy</Acc> về số</Title></Khi>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 5) - 2}>
        <Title at={s(b, 4)} top={118} size={84}>Mỗi tuần <Acc>một khái niệm</Acc></Title>
        <svg width={1920} height={300} style={{ position: "absolute", left: 0, top: 0 }}><path d="M100 262 Q960 330 1820 262" fill="none" stroke="#A8703A" strokeWidth={9} /></svg>
        {[0, 1, 2, 3].map((i) => { const at = s(b, 4) + 8 + i * 16, g = Math.sin(f / 20 + i) * 1.6; return <div key={i} style={{ position: "absolute", left: 140 + i * 420, top: 280 + (i % 3 ? 14 : 0), transform: `rotate(${g}deg)`, transformOrigin: "50% 0" }}><Pop at={at} kieu="treo" style={{ position: "relative" }}><div style={{ width: 370, height: 440, background: "#fff", borderRadius: 24, boxShadow: "0 18px 36px -18px rgba(0,0,0,.4)", overflow: "hidden", textAlign: "center" }}><div style={{ background: [SKY, EMERALD, AMBER, ROSE][i], color: "#fff", font: `800 62px/106px ${DISPLAY}`, letterSpacing: "-.03em" }}>Tuần {i + 1}</div><div style={{ paddingTop: 34 }}><Icon name={(["target", "db", "stopwatch", "brain"] as const)[i]} size={240} /></div></div></Pop><div style={{ position: "absolute", left: 172, top: -18, width: 26, height: 60, borderRadius: 8, background: "#D9A066" }} /></div>; })}
        <Pop at={w(b, 4, "gọn")} style={{ left: 120, right: 120, top: 760, textAlign: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink2 }}>gọn trong vài phút</Pop>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M640 700 L600 380 L790 540 L960 290 L1130 540 L1320 380 L1280 700Z" fill="#FBBF24" opacity={muot(f, s(b, 6), s(b, 6) + 16, 0, 1)} /><path d="M960 290 L1130 540 L1320 380 L1280 700 H1040Z" fill="#1C1008" opacity={muot(f, s(b, 6), s(b, 6) + 16, 0, 0.12)} /><path d={VUA} fill="none" stroke="#DC2626" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, s(b, 5), s(b, 6) + 14, 1, 0)} />{[[600, 380, SKY], [960, 290, ROSE], [1320, 380, EMERALD]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={30 * Math.max(0, swing(f, s(b, 6) + 10 + i * 4, 9, 160))} fill={c as string} />)}</svg>
        <Pop at={s(b, 6)} style={{ left: 120, right: 120, top: 122, textAlign: "center", font: `800 120px/1.05 ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>Ngữ cảnh</Acc> là vua</Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <OutroCard at={s(b, 7)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Excel" },
  "02": { S: B02, tag: "Dashboard" },
  "03": { S: B03, tag: "Mã nguồn mở" },
  "04": { S: B04, tag: "Tư vấn" },
  "05": { S: B05, tag: "Cái trần" },
  "06": { S: B06, brand: (f) => (f < s("06", 5) ? "semanio" : "lab") },
  "07": { S: B07 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_HANHTRINH = LV.total;
export const LongHanhTrinh = LV.Video;
