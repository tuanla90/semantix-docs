import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Title, muot, swing,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Baby, Person } from "./illus";
import { Khi, Tan, pha, ti } from "./mem";
import { Ban, Bong, Cua, Dat, Dau, Den, Nguoi, Roi, Thung } from "./vat";
import { Cay } from "./hinh";
import TJ from "../../videos/tu-cong-cu-den-tu-duy/timings.json";
import BJ from "../../videos/tu-cong-cu-den-tu-duy/beats.json";

/* BẢN DÀI "Từ công cụ đến tư duy" (slug tu-cong-cu-den-tu-duy): video mở lại kênh, dựng theo voice thật.
   Sản phẩm chỉ chạm ở beat 04 câu 6 (voice có sẵn, còn đọc "Semantix": cần re-voice; phụ đề đã sửa).
   Chuyện của chính chủ kênh: chỉ dựng đúng điều lời thoại kể, không thêm chi tiết đời tư.
   Ẩn dụ: cửa cuốn kéo lên, tờ nợ → em bé bên micro, viên gạch blog xây nền → con sóng AI, rùa và thỏ → thi viết với máy, ô gạch rơi dưới chân → tấm biển lật mặt, đài cũ, quân đô-mi-nô, cuộn chỉ gỡ thành sợi, quân vua. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "tu-cong-cu-den-tu-duy");
type MoodP = React.ComponentProps<typeof Person>["mood"];
/** đổi nét mặt thì tan dần 8 khung, không bật trong một khung: doi = [[mốc, mặt mới], …] theo thứ tự thời gian */
type Doi = { doi?: [number, MoodP][] };
const useMat = (mood: MoodP, doi: [number, MoodP][] = []) => { const f = useCurrentFrame(), n = doi.filter(([a]) => f >= a).length; return { cu: n > 1 ? doi[n - 2][1] : mood, moi: n ? doi[n - 1][1] : undefined, k: n ? ti(f, doi[n - 1][0], 8) : 0 }; };
const Ng: React.FC<React.ComponentProps<typeof Nguoi> & Doi> = ({ doi, mood, ...p }) => { const m = useMat(mood, doi); return <>{m.k < 1 && <Nguoi {...p} mood={m.cu} />}{m.k > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: m.k }}><Nguoi {...p} mood={m.moi} /></div>}</>; };
const Pe: React.FC<React.ComponentProps<typeof Person> & Doi> = ({ doi, mood, style, ...p }) => { const m = useMat(mood, doi); return <div style={{ position: "relative", width: p.size, height: p.size, ...style }}>{m.k < 1 && <Person {...p} mood={m.cu} style={{ position: "absolute", left: 0, top: 0 }} />}{m.k > 0 && <Person {...p} mood={m.moi} style={{ position: "absolute", left: 0, top: 0, opacity: m.k }} />}</div>; };


const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);

/* ---------- đồ dùng riêng của bài ---------- */
/** người kể chuyện: luôn là một người, áo tím đeo kính */
const Minh: React.FC<{ at: number; x: number; y: number; size?: number; mood?: MoodP; raise?: boolean | number } & Doi> = (p) => <Ng {...p} size={p.size ?? 420} shirt={C.acc} look="glasses" />;
const chu = (size: number, color: string = C.ink): React.CSSProperties => ({ font: `800 ${size}px/1.06 ${DISPLAY}`, letterSpacing: "-.04em", color });
/** số thứ tự lý do, đứng góc trái */
const LyDo: React.FC<{ n: number; children: React.ReactNode; c?: string }> = ({ n, children, c = C.ink }) => <Pop at={0} style={{ left: 110, top: 112, display: "flex", alignItems: "center", gap: 24, whiteSpace: "nowrap", zIndex: 6 }}><div style={{ width: 104, height: 104, borderRadius: 99, background: C.acc, display: "grid", placeItems: "center", boxShadow: "inset 0 -9px 0 rgba(28,16,8,.18)", ...chu(70, "#fff") }}>{n}</div><div style={chu(76, c)}>{children}</div></Pop>;
const Micro: React.FC<{ h: number }> = ({ h }) => <svg width={h * 0.42} height={h} viewBox="0 0 126 300" style={{ overflow: "visible" }}><path d="M63 178 V282 M24 288 H102" stroke="#475569" strokeWidth={14} strokeLinecap="round" /><path d="M12 92 V112 Q12 172 63 172 Q114 172 114 112 V92" fill="none" stroke="#94A3B8" strokeWidth={12} strokeLinecap="round" /><rect x={28} y={6} width={70} height={140} rx={35} fill="#334155" /><path d="M34 52 H92 M34 74 H92 M34 96 H92" stroke="#64748B" strokeWidth={7} /><path d="M44 22 Q38 40 40 110" stroke="#fff" strokeWidth={8} opacity={0.35} strokeLinecap="round" fill="none" /></svg>;
const May: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size * 0.72} viewBox="0 0 300 216" style={{ overflow: "visible" }}><circle cx={92} cy={38} r={36} fill="#475569" /><circle cx={92} cy={38} r={14} fill="#CBD5E1" /><circle cx={168} cy={38} r={36} fill="#475569" /><circle cx={168} cy={38} r={14} fill="#CBD5E1" /><rect x={20} y={70} width={200} height={138} rx={22} fill="#334155" /><rect x={20} y={168} width={200} height={40} rx={20} fill="#1C1008" opacity={0.25} /><path d="M220 116 L288 82 V194 L220 162Z" fill="#475569" /><circle cx={60} cy={110} r={12} fill="#EF4444" /><path d="M34 84 H206" stroke="#fff" strokeWidth={6} opacity={0.3} strokeLinecap="round" /></svg>;
/** người máy viết nhanh */
const Robot: React.FC<{ size: number; f: number; nhanh?: number }> = ({ size, f, nhanh = 1 }) => <svg width={size} height={size} viewBox="0 0 300 300" style={{ overflow: "visible" }}><path d="M150 30 V8" stroke="#64748B" strokeWidth={9} /><circle cx={150} cy={6} r={12} fill="#F43F5E" /><rect x={72} y={30} width={156} height={124} rx={34} fill="#94A3B8" /><path d="M196 30 a34 34 0 0 1 32 34 V120 a34 34 0 0 1 -34 34 H176 Q212 130 196 30Z" fill="#1C1008" opacity={0.14} /><rect x={92} y={58} width={116} height={62} rx={22} fill="#1E293B" /><circle cx={124} cy={89} r={12} fill="#67E8F9" /><circle cx={176} cy={89} r={12} fill="#67E8F9" /><path d="M88 46 Q110 36 150 36" stroke="#fff" strokeWidth={7} opacity={0.5} fill="none" strokeLinecap="round" /><path d="M46 300 V214 Q46 172 90 172 H210 Q254 172 254 214 V300Z" fill="#64748B" /><path d="M210 172 Q254 172 254 214 V300 H214Z" fill="#1C1008" opacity={0.15} />{[0, 1].map((i) => <g key={i} transform={`rotate(${(i ? 1 : -1) * (14 + 12 * nhanh * Math.sin(f / 1.4 + i * 2))} ${i ? 232 : 68} 206)`}><path d={i ? "M232 206 L286 262 L236 292" : "M68 206 L14 262 L64 292"} fill="none" stroke="#94A3B8" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /></g>)}</svg>;
const To: React.FC<{ s: number; c?: string; sql?: boolean }> = ({ s: S, c = C.acc, sql }) => <svg width={S} height={S * 1.24} viewBox="0 0 100 124"><rect width={100} height={124} rx={9} fill="#fff" stroke="#CBD5E1" strokeWidth={4} />{sql ? <text x={50} y={46} textAnchor="middle" fill={c} style={{ font: `800 36px ${DISPLAY}`, letterSpacing: "-.03em" }}>SQL</text> : <rect x={16} y={18} width={68} height={24} rx={6} fill={c} opacity={0.8} />}<path d="M18 64 H82 M18 84 H72 M18 104 H78" stroke="#CBD5E1" strokeWidth={8} strokeLinecap="round" /></svg>;

/* ---------- 00. Kéo cửa cuốn lên lại ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame();
  const mo = muot(f, 4, 30, 0, 1), xe = s(b, 2), no = s(b, 7), TIN = [[SKY, "bun"], [ROSE, "short"], [EMERALD, "curly"]] as const;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><rect x={150} y={250} width={1000} height={600} fill="#E7D8C3" /><rect x={200} y={300} width={900} height={550} fill="#4A3F38" />{[0, 1].map((i) => <rect key={i} x={230} y={500 + i * 160} width={840} height={16} fill="#8A6A4A" />)}</svg>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 250 + i * 206, top: 546, width: 186, height: 112, borderRadius: 14, border: "5px dashed #A8937C", boxSizing: "border-box", opacity: ti(f, s(b, 4) + i * 4) }} />)}
        <div style={{ position: "absolute", left: 250, top: 352, width: 250, height: 146, borderRadius: 16, background: "#94A3B8", display: "grid", placeItems: "center", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.2)", opacity: ti(f, s(b, 1) - 4) }}><svg width={90} height={90} viewBox="0 0 90 90"><path d="M18 6 L82 45 L18 84Z" fill="#fff" stroke="#fff" strokeWidth={8} strokeLinejoin="round" /></svg></div>
        <Pop at={xe + 6} style={{ left: 540, top: 372, whiteSpace: "nowrap", ...chu(62, "#FDE68A") }}>hơn 1 năm trước</Pop>
        <Minh at={2} x={700} y={470} size={380} mood="happy" />
        <div style={{ position: "absolute", left: 200, top: 300, width: 900, height: 550, overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, transform: `translateY(${-560 * mo}px)`, background: "repeating-linear-gradient(180deg, #94A3B8 0 40px, #7C8BA1 40px 50px)" }}><div style={{ position: "absolute", left: 400, bottom: 24, width: 100, height: 22, borderRadius: 11, background: "#334155" }} /></div></div>
        <div style={{ position: "absolute", left: 130, top: 130, width: 1040, height: 150, borderRadius: 22, background: C.acc, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.18), inset 0 8px 0 rgba(255,255,255,.28)", display: "grid", placeItems: "center", ...chu(92, "#fff") }}>Tuấn LA Lab</div>
        <Pop at={s(b, 1)} kieu="treo" style={{ left: 1260, top: 170 }}><svg width={500} height={560} viewBox="0 0 500 560"><rect width={500} height={560} rx={28} fill="#fff" stroke="#E7E5E4" strokeWidth={5} /><path d="M0 120 V28 a28 28 0 0 1 28 -28 H472 a28 28 0 0 1 28 28 V120Z" fill={ROSE} />{[110, 390].map((x) => <rect key={x} x={x - 12} y={-26} width={24} height={74} rx={12} fill="#475569" />)}</svg><div style={{ position: "absolute", left: 0, width: 500, top: 190, textAlign: "center", ...chu(160, C.ink) }}><div style={{ ...chu(96, C.bad), marginBottom: 10 }}>hơn</div>1 năm</div></Pop>
        {Array.from({ length: 12 }, (_, i) => { const at = xe + i * 4, u = muot(f, at, at + 24, 0, 1); return f < s(b, 1) + 6 || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 1262, top: 292, width: 496, height: 434, zIndex: 20 - i, opacity: ti(f, s(b, 1) + 6, 4) * (1 - Math.max(0, u - 0.6) * 2.5), transformOrigin: "100% 0", transform: `translate(${u * 260}px, ${-u * u * 90}px) rotate(${u * 38}deg)`, background: "#fff", borderRadius: "0 0 24px 24px", display: "grid", placeItems: "center", boxShadow: u > 0 ? "0 10px 24px -12px rgba(0,0,0,.4)" : undefined, ...chu(120, C.ink2) }}>tháng {i + 1}</div>; })}
        <Dat y={850} />
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 8) - 2}>
        <Khi den={no}><Pop at={s(b, 5)} kieu="moc" style={{ left: 760, top: 112 }}><svg width={900} height={740} viewBox="0 0 900 740"><path d="M0 60 Q0 0 60 0 H840 Q900 0 900 60 V740 H0Z" fill="#1E293B" /><path d="M36 76 Q36 36 76 36 H824 Q864 36 864 76 V740 H36Z" fill="#EDE9FE" /><rect x={350} y={14} width={200} height={12} rx={6} fill="#475569" /></svg></Pop>
          {TIN.map(([c, l], i) => { const at = s(b, 6) - 6 + i * 13; return <React.Fragment key={c}><Pop at={s(b, 5) + 5 + i * 4} style={{ left: 820, top: 186 + i * 212, zIndex: 3 }}><div style={{ width: 160, height: 160, borderRadius: 99, background: "#fff", overflow: "hidden", position: "relative" }}><Person size={150} shirt={c} look={l} mood="neutral" style={{ position: "absolute", left: 5, top: 16 }} /></div></Pop><Pop at={at} kieu="moc" style={{ left: 1000, top: 196 + i * 212, zIndex: 3 }}><div style={{ background: i ? "#fff" : C.acc, borderRadius: "34px 34px 34px 8px", padding: "16px 30px", width: 540, boxSizing: "border-box", boxShadow: "0 10px 22px -12px rgba(0,0,0,.35)", ...chu(60, i ? C.ink2 : "#fff") }}>Anh ơi, anh bỏ kênh rồi à?</div></Pop></React.Fragment>; })}</Khi>
        <Minh at={s(b, 5)} x={180} y={390} size={460} mood="neutral" doi={[[s(b, 6) + 8, "worried"], [no + 10, "neutral"]]} />
        <Pop at={no} kieu="roi" style={{ left: 790, top: 170 }}><div style={{ width: 960, height: 560, background: "#FFFDF7", borderRadius: 26, boxShadow: "0 22px 44px -22px rgba(0,0,0,.4), inset 0 18px 0 #F43F5E", padding: "80px 70px", boxSizing: "border-box", transform: "rotate(-2deg)" }}><div style={chu(84, C.ink3)}>Giấy nợ</div><div style={{ ...chu(124), marginTop: 34 }}>một câu<br />trả lời <Acc>thật</Acc></div></div></Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 8)}>
        <Title at={s(b, 8)} top={118} size={100}>Có tới <Acc>ba lý do</Acc></Title>
        {[0, 1, 2].map((i) => { const at = s(b, 9) + i * 7; return <React.Fragment key={i}><svg width={10} height={300} style={{ position: "absolute", left: 435 + i * 520, top: 220 }}><path d="M5 0 V120" stroke="#78716C" strokeWidth={8} /></svg><Pop at={s(b, 8) + i * 3} kieu="treo" style={{ left: 280 + i * 520, top: 330 }}><Den size={320} on={ti(f, at)} /></Pop><Pop at={at} style={{ left: 280 + i * 520, width: 320, top: 670, textAlign: "center", ...chu(170, C.acc) }}>{i + 1}</Pop></React.Fragment>; })}
      </Phase>
    </>
  );
};

/* ---------- 01. Lý do 1: em bé ngủ, micro nghỉ; gạch blog xây nền ---------- */
const BeThuc: React.FC<{ size: number; thuc: number; f: number }> = ({ size, thuc, f }) => <div style={{ position: "relative", width: size * 1.33, height: size, transform: `translateX(${Math.sin(f / 1.6) * 5 * thuc}px)` }}><div style={{ opacity: thuc >= 1 ? 0 : 1 }}><Baby size={size} /></div>{thuc > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: thuc }}><div style={{ clipPath: "polygon(-10% -10%, 68% -10%, 68% 26%, 110% 26%, 110% 110%, -10% 110%)" }}><Baby size={size} /></div><svg viewBox="0 0 160 120" width={size * 1.33} height={size} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M58 44 H77 V56 H58Z M83 44 H102 V56 H83Z" fill="#FBDCC6" /><circle cx={67.5} cy={50.5} r={4.2} fill="#2B2523" /><circle cx={92.5} cy={50.5} r={4.2} fill="#2B2523" /><circle cx={69} cy={49} r={1.4} fill="#fff" /><circle cx={94} cy={49} r={1.4} fill="#fff" /><ellipse cx={80} cy={65} rx={6.4} ry={5 + Math.sin(f / 2.4) * 1.2} fill="#8F3F37" /><path d="M57 56 q-3 6 0 9 q4 -3 0 -9Z M103 56 q3 6 0 9 q-4 -3 0 -9Z" fill="#7DD3FC" /></svg></div>}</div>;
const Noi: React.FC<{ w: number }> = ({ w: W }) => <svg width={W} height={W * 0.42} viewBox="0 0 640 270" style={{ overflow: "visible" }}><path d="M20 0 H620 L586 176 Q580 200 556 200 H84 Q60 200 54 176Z" fill="#D9A066" /><path d="M20 0 H620 L614 34 H26Z" fill="#fff" opacity={0.3} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${84 + i * 59} 52 V176`} stroke="#1C1008" strokeWidth={14} strokeLinecap="round" opacity={0.13} />)}<path d="M70 236 Q320 306 570 236" fill="none" stroke="#A8703A" strokeWidth={20} strokeLinecap="round" /><path d="M130 200 V250 M510 200 V250" stroke="#A8703A" strokeWidth={20} /></svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const noi = w(b, 2, "nói"), giat = w(b, 2, "giật"), gac = s(b, 3), thuc = ti(f, giat, 6), ru = (1 - thuc) * Math.sin(f / 16) * 2.6;
  const N = 15, g0 = s(b, 5) + 6, NH = 9, nen = w(b, 7, "nền"), lon = muot(f, s(b, 6), s(b, 7) + 10, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Khi den={s(b, 2)}><LyDo n={1}>Đời thường thôi</LyDo></Khi>
        <Khi tu={s(b, 2)} den={giat}><LyDo n={1}>Bé đang ngủ…</LyDo></Khi>
        <Khi tu={giat} den={gac}><LyDo n={1}>…là <Acc c={C.bad}>giật mình dậy</Acc></LyDo></Khi>
        <Khi tu={gac}><LyDo n={1}>Đành <Acc>gác máy quay</Acc></LyDo></Khi>
        <Khi tu={3}><div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${ru}deg)`, transformOrigin: "520px 860px" }}><Pop at={s(b, 1)} kieu="roi" style={{ left: 230, top: 278 }}><BeThuc size={440} thuc={thuc} f={f} /></Pop><Pop at={4} kieu="moc" style={{ left: 170, top: 590 }}><Noi w={700} /></Pop></div></Khi>
        <Khi tu={noi} den={gac}>{[0, 1, 2, 3].map((i) => { const u = ((f - noi + i * 9) % 36) / 36; return <svg key={i} width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, u * 5, (1 - u) * 3) }}><path d={`M${1330 - u * 460} ${540 - 60 - u * 130} Q${1290 - u * 520} 540 ${1330 - u * 460} ${540 + 60 + u * 130}`} fill="none" stroke={AMBER} strokeWidth={16} strokeLinecap="round" /></svg>; })}</Khi>
        <Khi tu={s(b, 2) - 6}><Minh at={s(b, 2) - 4} x={1430} y={430} size={420} mood="happy" doi={[[giat + 2, "worried"]]} /></Khi>
        <Khi den={gac + 6}><Pop at={s(b, 2) + 6} kieu="moc" style={{ left: 1340, top: 510 }}><Micro h={340} /></Pop></Khi>
        <Pop at={giat + 3} kieu="xoay" style={{ left: 760, top: 270, ...chu(130, C.bad) }}><span style={{ opacity: muot(f, gac - 6, gac + 2, 1, 0) }}>Oe oe!</span></Pop>
        <Khi tu={gac - 2}><svg width={520} height={40} style={{ position: "absolute", left: 1040, top: 420 }}><rect width={520} height={26} rx={8} fill="#B98350" /><rect y={16} width={520} height={10} rx={5} fill="#1C1008" opacity={0.18} /></svg><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${muot(f, gac, gac + 20, 1330, 1150)}px, ${muot(f, gac, gac + 20, 560, 212) - Math.sin(ti(f, gac, 20) * Math.PI) * 60}px)` }}><May size={290} /></div></Khi>
        <Dat y={860} />
      </Phase>
      <Phase from={s(b, 4)}>
        <Khi den={s(b, 5)}><Title at={s(b, 4)} top={118} size={92}>Mình <Acc>không biến mất</Acc></Title></Khi>
        <Khi tu={s(b, 5)} den={s(b, 6)}><Title at={s(b, 5)} top={118} size={92}>Mình <Acc>chuyển qua viết</Acc></Title></Khi>
        <Khi tu={s(b, 6)} den={nen - 4}><Title at={s(b, 6)} top={118} size={92}>Bé lớn, <Acc>kho blog</Acc> cũng lớn</Title></Khi>
        <Khi tu={nen}><Title at={nen} top={118} size={92}>Cái <Acc>nền</Acc> cho mọi thứ</Title></Khi>
        <Minh at={s(b, 4)} x={130} y={404} size={410} mood="happy" />
        <Pop at={s(b, 4) + 4} kieu="moc" style={{ left: 390, top: 636, zIndex: 3 }}><Icon name="laptop" size={230} /></Pop>
        <Ban x={110} y={806} w={560} />
        {Array.from({ length: N }, (_, i) => { const at = g0 + i * NH, u = muot(f, at, at + 20, 0, 1), r = Math.floor(i / 5), x1 = 760 + (i % 5) * 206, y1 = 752 - r * 104; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: u < 1 ? 5 : 2, opacity: ti(f, at, 5), transform: `translate(${500 + (x1 - 500) * u}px, ${660 + (y1 - 660) * u - Math.sin(u * Math.PI) * 230}px) rotate(${(1 - u) * -24}deg)` }}><div style={{ width: 200, height: 98, borderRadius: 14, background: [C.acc, SKY, EMERALD, AMBER, ROSE][(i * 2 + r) % 5], boxShadow: "inset 0 -12px 0 rgba(28,16,8,.17), inset 0 6px 0 rgba(255,255,255,.32)", display: "grid", placeItems: "center", ...chu(56, "#fff") }}>blog</div></div>; })}
        <Khi tu={s(b, 6) - 2}><div style={{ position: "absolute", left: 830, top: 226, width: 900, height: 330, zIndex: 6, transform: `translateY(${muot(f, g0 + 10 * NH - 2, g0 + 10 * NH + 14, 104, 0)}px)` }}><div style={{ position: "absolute", left: 0, bottom: 20, transformOrigin: "50% 100%", transform: `translateY(${(1 - ti(f, s(b, 6), 12)) * -40}px) scale(${0.62 + 0.38 * lon})` }}><Baby size={300} at={s(b, 6)} /></div><svg width={90} height={330} style={{ position: "absolute", left: 420, top: 4 }}><rect x={20} width={50} height={330} rx={10} fill="#FBBF24" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M20 ${20 + i * 32} h${i % 2 ? 18 : 30}`} stroke="#92400E" strokeWidth={6} />)}</svg><svg width={60} height={60} style={{ position: "absolute", left: 370, top: 0, transform: `translateY(${236 - 100 * lon}px)` }}><path d="M50 8 V52 L6 30Z" fill={C.bad} /></svg></div></Khi>
        <Pop at={nen} kieu="moc" style={{ left: 1430, top: 254, zIndex: 1 }}><svg width={300} height={290} viewBox="0 0 300 290"><path d="M26 0 V290" stroke="#78716C" strokeWidth={16} strokeLinecap="round" /><path d={`M34 12 Q100 ${-8 + Math.sin(f / 6) * 12} 164 16 T288 12 V150 Q230 ${168 + Math.sin(f / 6) * 12} 164 150 T34 150Z`} fill={C.acc} /><path d="M136 48 L200 84 L136 120Z" fill="#fff" /></svg></Pop>
        <Dat y={852} />
      </Phase>
    </>
  );
};

/* ---------- 02. Lý do 2: con sóng AI; rùa và thỏ ---------- */
const Rua: React.FC<{ w: number; di: number }> = ({ w: W, di }) => <svg width={W} height={W * 0.62} viewBox="0 0 400 248" style={{ overflow: "visible" }}>{[90, 160, 230, 290].map((x, i) => <path key={x} d={`M${x} 176 l${Math.sin(di / 14 + i * 1.7) * 16} 56`} stroke={i % 2 ? "#5FA86B" : "#4A8F57"} strokeWidth={36} strokeLinecap="round" />)}<path d="M300 150 Q340 150 346 104 Q352 66 384 72 Q414 80 404 116 Q392 176 316 186Z" fill="#6DBB7A" /><circle cx={386} cy={92} r={6} fill="#1E293B" /><path d="M390 112 q-10 8 -18 4" stroke="#1E293B" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M40 176 L6 190 L46 194Z" fill="#6DBB7A" /><path d="M30 184 Q34 30 184 30 Q328 30 334 184Z" fill="#7C3ACA" /><path d="M250 46 Q326 84 334 184 H270 Q282 100 250 46Z" fill="#1C1008" opacity={0.15} /><rect x={18} y={172} width={330} height={24} rx={12} fill="#C9B6E8" /><path d="M154 76 L226 116 L154 156Z" fill="#fff" /><path d="M66 128 Q84 70 140 52" stroke="#fff" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" /></svg>;
const Tho: React.FC<{ w: number; di: number }> = ({ w: W, di }) => { const c = Math.sin(di / 26); return <svg width={W} height={W * 0.74} viewBox="0 0 360 266" style={{ overflow: "visible" }}><path d={`M96 190 l${-46 * c - 10} 56`} stroke="#A8A29E" strokeWidth={28} strokeLinecap="round" /><path d={`M226 196 l${46 * c + 10} 52`} stroke="#A8A29E" strokeWidth={24} strokeLinecap="round" /><circle cx={38} cy={150} r={24} fill="#fff" /><path d="M40 164 Q54 96 150 100 Q254 100 262 160 Q258 214 160 214 Q50 218 40 164Z" fill="#D6D3D1" /><path d="M262 160 Q258 214 160 214 Q90 216 60 196 Q180 206 262 160Z" fill="#1C1008" opacity={0.12} /><path d="M252 74 Q200 20 176 26 Q168 50 236 92Z M276 66 Q246 -4 222 -6 Q208 18 258 80Z" fill="#D6D3D1" /><path d="M240 72 Q206 38 190 38 Q196 54 232 80Z" fill="#FDA4AF" /><circle cx={276} cy={112} r={50} fill="#E7E5E4" /><circle cx={292} cy={104} r={7} fill="#1E293B" /><circle cx={326} cy={118} r={8} fill="#FB7185" /></svg>; };
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const NOI = [["agent", SKY], ["RAG", EMERALD], ["MCP", AMBER], ["model mới", ROSE], ["tool mới", C.acc], ["API mới", "#0E7490"]] as const, song = muot(f, s(b, 1) - 8, s(b, 1) + 50, 1500, 520), hut = muot(f, w(b, 2, "không"), s(b, 3) - 6, 0, 1), nhip = Math.sin(f / 11) * 14;
  const nuot = s(b, 4), ngon = s(b, 5), chay = f - s(b, 6), nga = w(b, 6, "chưa"), thoX = Math.min(1, muot(f, w(b, 6, "vội") - 6, nga, 0, 1)), sut = muot(f, nga, nga + 16, 0, 1);
  const nuoc = (y: number, a: number, v: number) => `M-60 ${y} ${Array.from({ length: 35 }, (_, i) => `L${-60 + i * 60} ${(y + Math.sin(i * 0.9 + f / v) * a).toFixed(1)}`).join(" ")} V868 H-60Z`;
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <LyDo n={2}>Làn sóng AI</LyDo>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={nuoc(660, 14, 12)} fill="#BAE6FD" />
          <g transform={`translate(${song + 560 * hut} 0)`}><path d="M-420 868 C-120 850 -20 690 60 520 C140 330 330 170 610 190 C820 206 900 330 860 420 C820 350 720 330 640 372 C520 436 520 640 700 868Z" fill="#0EA5E9" /><path d="M-60 780 C80 690 120 520 210 400 C300 280 460 224 620 246" fill="none" stroke="#fff" strokeWidth={18} opacity={0.4} strokeLinecap="round" /><path d="M640 372 C520 436 520 640 700 868 H480 C380 660 430 420 640 372Z" fill="#1C1008" opacity={0.14} />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={610 + i * 32} cy={194 + i * i * 3.2 + Math.sin(f / 5 + i) * 6} r={30 - Math.abs(i - 4) * 3} fill="#fff" />)}</g></svg>
        {NOI.map(([t, c], i) => { const at = s(b, 1) + 8 + i * 6; return <div key={t} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, at), transform: `translate(${song + 560 * hut + [150, 330, 250, 60, 240, 470][i]}px, ${[560, 330, 450, 690, 610, 256][i] + Math.sin(f / 9 + i * 1.4) * 13}px) rotate(${Math.sin(f / 13 + i) * 6}deg)` }}><div style={{ padding: "12px 26px", borderRadius: 20, background: c, whiteSpace: "nowrap", boxShadow: "inset 0 -8px 0 rgba(28,16,8,.18), 0 10px 18px -10px rgba(0,0,0,.5)", ...chu(52, "#fff") }}>{t}</div></div>; })}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${70 + 110 * muot(f, 0, s(b, 2), 0, 1)}px, ${nhip}px) rotate(${Math.sin(f / 13) * 2.4}deg)`, transformOrigin: "300px 700px" }}><Minh at={2} x={110} y={330} size={380} mood="neutral" doi={[[s(b, 1) + 16, "happy"], [w(b, 2, "không"), "worried"]]} /><svg width={560} height={150} viewBox="0 0 560 150" style={{ position: "absolute", left: 20, top: 650 }}><path d="M0 0 H560 Q530 130 430 140 H130 Q30 130 0 0Z" fill="#B45309" /><path d="M0 0 H560 L552 28 H8Z" fill="#fff" opacity={0.28} /><path d="M20 80 Q60 134 130 140 H430 Q500 134 540 80Z" fill="#1C1008" opacity={0.16} /></svg><svg width={300} height={300} style={{ position: "absolute", left: 380, top: 560, overflow: "visible" }}><g transform={`rotate(${Math.sin(f / 4.5) * 26} 60 100)`}><path d="M60 0 L60 200" stroke="#D9A066" strokeWidth={16} strokeLinecap="round" /><path d="M36 190 H84 V270 Q60 292 36 270Z" fill="#D9A066" /></g></svg></div>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 5 }}><path d={nuoc(782, 12, 9)} fill="#38BDF8" opacity={0.9} /></svg>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Khi den={nuot}><Title at={s(b, 3)} top={118} size={88}>Muốn <Acc>thử tận tay</Acc></Title></Khi>
        <Khi tu={nuot} den={ngon}><Title at={nuot} top={118} size={88}>Tiêu hoá thành <Acc>của mình</Acc></Title></Khi>
        <Khi tu={ngon}><Title at={ngon} top={118} size={88}>Ngốn <Acc c={C.bad}>thời gian</Acc> kinh khủng</Title></Khi>
        <Minh at={s(b, 3)} x={130} y={404} size={410} mood="happy" doi={[[ngon, "sick"]]} />
        <Pop at={s(b, 3) + 4} kieu="moc" style={{ left: 700, top: 330 }}><svg width={620} height={480} viewBox="0 0 620 480"><path d="M170 0 H450 L390 90 H230Z" fill="#94A3B8" /><path d="M170 0 H450 L440 18 H182Z" fill="#fff" opacity={0.4} /><rect x={60} y={86} width={500} height={390} rx={40} fill="#475569" /><rect x={60} y={416} width={500} height={60} rx={30} fill="#1C1008" opacity={0.2} /><rect x={100} y={126} width={420} height={250} rx={26} fill="#1E293B" />{([[230, 250, 78, 1, "#FBBF24"], [352, 226, 58, -1.35, "#38BDF8"], [430, 306, 46, 1.7, "#F43F5E"]] as const).map(([x, y, r, v, c]) => <g key={x} transform={`translate(${x} ${y}) rotate(${f * v * 1.6})`}>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-r * 0.13} y={-r * 1.14} width={r * 0.26} height={r * 0.3} fill={c} transform={`rotate(${i * 36})`} />)}<circle r={r * 0.92} fill={c} /><circle r={r * 0.34} fill="#1E293B" /></g>)}<path d="M96 104 H524" stroke="#fff" strokeWidth={8} opacity={0.3} strokeLinecap="round" /></svg></Pop>
        {Array.from({ length: 9 }, (_, i) => { const at = s(b, 3) + 10 + i * 17, u = muot(f, at, at + 24, 0, 1); return f < at || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: -1, opacity: Math.min(1, u * 6), transform: `translate(${430 + 500 * u}px, ${560 - Math.sin(u * Math.PI) * 190 - 190 * u}px) rotate(${u * 200}deg)` }}><div style={{ width: 130, height: 84, borderRadius: 18, background: NOI[i % 6][1], display: "grid", placeItems: "center", ...chu(50, "#fff") }}>mới</div></div>; })}
        {[0, 1].map((i) => { const at = nuot + 26 + i * 46, u = muot(f, at, at + 26, 0, 1); return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: -1, opacity: ti(f, at, 5), transform: `translate(${1170 + (i ? 150 : 330) * u}px, 716px) rotate(${u * 90}deg)` }}><svg width={130} height={130} viewBox="0 0 130 130"><path d="M65 4 L120 42 L100 118 H30 L10 42Z" fill={C.acc} /><path d="M65 4 L120 42 L100 118 L65 60Z" fill="#1C1008" opacity={0.16} /><path d="M65 4 L10 42 L65 60Z" fill="#fff" opacity={0.35} /></svg></div>; })}
        <Pop at={nuot + 4} kieu="roi" style={{ left: 1470, top: 250 }}><svg width={300} height={440} viewBox="0 0 300 440"><path d="M50 40 H250 V90 Q250 160 168 214 Q250 268 250 340 V400 H50 V340 Q50 268 132 214 Q50 160 50 90Z" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth={6} /><clipPath id="catTren"><path d="M56 46 H244 V90 Q244 156 150 210 Q56 156 56 90Z" /></clipPath><rect clipPath="url(#catTren)" x={50} y={muot(f, nuot, s(b, 6), 70, 206)} width={200} height={150} fill="#FBBF24" /><clipPath id="catDuoi"><path d="M56 394 H244 V340 Q244 272 150 218 Q56 272 56 340Z" /></clipPath><rect clipPath="url(#catDuoi)" x={50} y={muot(f, nuot, s(b, 6), 390, 270)} width={200} height={150} fill="#FBBF24" /><path d={`M150 206 V${390}`} stroke="#FBBF24" strokeWidth={7} strokeDasharray="14 8" strokeDashoffset={-f * 4} /><rect x={24} y={8} width={252} height={38} rx={14} fill="#B45309" /><rect x={24} y={394} width={252} height={38} rx={14} fill="#B45309" /></svg></Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 6)}>
        <Khi den={w(b, 6, "còn")}><Title at={s(b, 6)} top={118} size={92}>Thà <Acc>chậm lên video</Acc></Title></Khi>
        <Khi tu={w(b, 6, "còn")}><Title at={w(b, 6, "còn")} top={118} size={92}>hơn <Acc c={C.bad}>vội vàng</Acc> nói</Title></Khi>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M100 470 H1240 Q1250 548 1330 548 H1500 Q1580 548 1590 470 H1820 V530 Q1820 560 1790 560 H130 Q100 560 100 530Z" fill="#B98350" /><path d="M100 470 H1240 V486 H100Z M1590 470 H1820 V486 H1590Z" fill="#4FA66A" /><path d="M100 800 H1820 V856 H100Z" fill="#B98350" /><path d="M100 800 H1820 V816 H100Z" fill="#4FA66A" /></svg>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}><path d="M1240 480 Q1250 548 1330 548 H1500 Q1580 548 1590 480 V560 H1240Z" fill="#A06D3F" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: ti(f, w(b, 6, "vội") - 6, 5), transform: `translate(${-120 + 1340 * thoX + sut * 50}px, ${250 - Math.abs(Math.sin(thoX * Math.PI * 5)) * 50 * (1 - sut) + sut * 90}px) rotate(${sut * 62}deg)`, transformOrigin: "190px 130px" }}><Tho w={340} di={1340 * thoX} /></div>
        <Pop at={nga + 4} style={{ left: 1370, top: 224, width: 460, textAlign: "center", zIndex: 5, ...chu(64, C.bad) }}>chưa thử<br />tới nơi</Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${150 + chay * 6.2}px, 562px)` }}><Pop at={s(b, 6)} kieu="cuon" style={{ left: 0, top: 0 }}><Rua w={400} di={chay * 6.2} /></Pop></div>
        <Pop at={s(b, 6) + 6} kieu="moc" style={{ left: 1660, top: 640 }}><svg width={130} height={170} viewBox="0 0 130 170"><path d="M14 6 V170" stroke="#78716C" strokeWidth={12} strokeLinecap="round" /><path d="M20 10 H124 L100 46 L124 82 H20Z" fill={EMERALD} /></svg></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Lý do 3: thi viết với máy, rồi gạch dưới chân rơi dần ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame();
  const viet = w(b, 1, "viết"), nn = s(b, 2), hi = s(b, 3), ra = w(b, 3, "giờ"), roi = s(b, 5), cho = s(b, 6), troi = muot(f, hi, ra, 0, 1);
  const OT = [0, 6, 1, 5, 2, 4];
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Khi den={nn}><LyDo n={3}>Trăn trở nhất</LyDo></Khi>
        <Khi tu={nn} den={hi}><LyDo n={3}><Acc>Nhoay nhoáy!</Acc></LyDo></Khi>
        <Khi tu={hi}><LyDo n={3}>Cùng một câu truy vấn</LyDo></Khi>
        <Minh at={2} x={150} y={400} size={410} mood="neutral" doi={[[nn, "worried"], [hi + 10, "sick"]]} />
        <Pop at={8} kieu="moc" style={{ left: 520, top: 640, zIndex: 3 }}><div style={{ position: "relative" }}><To s={140} sql /><svg width={90} height={150} viewBox="0 0 90 150" style={{ position: "absolute", left: 60 + Math.sin(f / 9) * 26, top: -56 }}><path d="M70 0 L88 10 L26 126 L4 142 L8 114Z" fill={AMBER} /><path d="M8 114 L26 126 L4 142Z" fill="#292524" /></svg></div></Pop>
        <Ban x={110} y={806} w={740} />
        <Khi tu={24}><Pop at={26} kieu="roi" style={{ left: 1010, top: 404 }}><Robot size={410} f={f} nhanh={muot(f, viet - 4, viet + 8, 0, 1)} /></Pop></Khi>
        {Array.from({ length: 18 }, (_, i) => { const at = viet + i * 9, u = muot(f, at, at + 15, 0, 1), y1 = 678 - Math.floor(i / 2) * 26; return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 2 + i, opacity: ti(f, at, 4), transform: `translate(${1330 + (i % 2 ? 330 : 170) * u}px, ${640 + (y1 - 640) * u - Math.sin(u * Math.PI) * 130}px) rotate(${(1 - u) * 60 + ((i * 37) % 9) - 4}deg)` }}><To s={104} sql c="#0E7490" /></div>; })}
        <Ban x={950} y={806} w={870} />
        <Pop at={hi} kieu="treo" style={{ left: 480, top: 250 }}><svg width={360} height={250} viewBox="0 0 360 250"><clipPath id="cuaSo"><rect x={12} y={12} width={336} height={226} /></clipPath><rect width={360} height={250} rx={12} fill="#B98350" /><g clipPath="url(#cuaSo)"><rect x={12} y={12} width={336} height={226} fill={pha(f, ra - 14, "#BAE6FD", "#FDBA74", 16)} /><circle cx={30 + 300 * troi} cy={200 - Math.sin(troi * Math.PI) * 140} r={34} fill="#FBBF24" /><path d="M0 210 Q90 170 180 206 T360 196 V250 H0Z" fill="#4FA66A" /></g><path d="M180 12 V238 M12 125 H348" stroke="#B98350" strokeWidth={12} /></svg></Pop>
        <Pop at={w(b, 3, "cả")} style={{ left: 880, top: 320, ...chu(84, "#B45309"), whiteSpace: "nowrap" }}>cả buổi</Pop>
        <Pop at={w(b, 3, "vài")} kieu="xoay" style={{ left: 1390, top: 236 }}><Khoi c="#0E7490">vài giây</Khoi></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Khi den={cho}><Title at={s(b, 4)} top={118} size={88}>Dân data, dân BI như mình…</Title></Khi>
        <Khi tu={cho}><Title at={cho} top={118} size={110}>còn <Acc>chỗ đứng</Acc> không?</Title></Khi>
        <Khi tu={s(b, 4)}><div style={{ position: "absolute", left: 100, top: 706, width: 1720, height: 146, borderRadius: 18, background: "#292524", boxShadow: "inset 0 16px 22px rgba(0,0,0,.5)" }} /></Khi>
        <div style={{ position: "absolute", left: 100, top: 0, width: 1720, height: 852, overflow: "hidden", borderRadius: "0 0 18px 18px" }}>{Array.from({ length: 7 }, (_, i) => { const k = OT.indexOf(i), at = k < 0 ? 1e6 : roi + 4 + k * 14, u = f < at ? 0 : (f - at) / 30, lac = f > at - 8 && f < at ? Math.sin(f * 1.7) * 3 : 0; return u > 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${10 + i * 244 + lac}px, ${690 - (1 - ti(f, s(b, 4) + i, 9)) * 60 + u * u * 420}px) rotate(${u * (i % 2 ? 34 : -34)}deg)`, opacity: ti(f, s(b, 4) + i, 8) }}><div style={{ width: 236, height: 96, borderRadius: 16, background: i === 3 ? "#FBBF24" : "#D9A066", boxShadow: "inset 0 -20px 0 rgba(28,16,8,.2), inset 0 8px 0 rgba(255,255,255,.35)" }} /></div>; })}</div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${Math.sin(f / 7) * 2.2 * ti(f, roi + 50, 20)}deg)`, transformOrigin: "960px 690px" }}><Minh at={s(b, 4)} x={740} y={268} size={440} mood="neutral" doi={[[roi + 8, "worried"]]} /></div>
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={118} size={100}>Bí, <Acc>bí rất lâu</Acc></Title>
        <Minh at={s(b, 7)} x={190} y={350} size={480} mood="worried" />
        <Pop at={s(b, 7) + 4} kieu="moc" style={{ left: 740, top: 440, zIndex: 3 }}><Micro h={410} /></Pop>
        <Pop at={s(b, 8)} style={{ left: 960, top: 270 }}><svg width={840} height={280} viewBox="0 0 840 280" style={{ overflow: "visible" }}><path d="M60 0 H780 Q840 0 840 60 V190 Q840 250 780 250 H130 L40 280 L70 246 Q0 240 0 190 V60 Q0 0 60 0Z" fill="#fff" stroke="#D6D3D1" strokeWidth={8} />{[0, 1, 2].map((i) => <circle key={i} cx={290 + i * 130} cy={128 - Math.max(0, Math.sin(f / 7 - i * 0.9)) * 24} r={30} fill="#A8A29E" />)}</svg></Pop>
        {Array.from({ length: 9 }, (_, i) => { const at = s(b, 7) + 10 + i * 12, u = muot(f, at, at + 18, 0, 1), x1 = 1020 + ((i * 5) % 9) * 84, y1 = 764 - (i > 5 ? 74 : 0); return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: ti(f, at, 4), transform: `translate(${560 + (x1 - 560) * u}px, ${600 + (y1 - 600) * u - Math.sin(u * Math.PI) * 190}px) rotate(${u * 320}deg)` }}><svg width={96} height={90} viewBox="0 0 96 90"><path d="M12 34 L34 6 L66 4 L90 30 L86 66 L58 86 L24 80 L6 58Z" fill="#E7E5E4" stroke="#A8A29E" strokeWidth={4} strokeLinejoin="round" /><path d="M34 6 L46 40 L90 30 M46 40 L24 80 M46 40 L12 34" stroke="#A8A29E" strokeWidth={4} fill="none" /></svg></div>; })}
        <Dat y={852} />
      </Phase>
    </>
  );
};
const Khoi: React.FC<{ c: string; children: React.ReactNode }> = ({ c, children }) => <span style={{ display: "inline-block", background: c, borderRadius: 24, padding: "18px 34px", whiteSpace: "nowrap", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.18), inset 0 7px 0 rgba(255,255,255,.3)", ...chu(84, "#fff") }}>{children}</span>;

/* ---------- 04. Ngữ cảnh + Semanio chạm nhẹ ---------- */
/** phép phóng cố định của cảnh sản phẩm giữ nguyên (trước nằm trong fit.json) */
const Vua: React.FC<{ x: [number, number, number]; children: React.ReactNode }> = ({ x: [k, tx, ty], children }) => <div style={{ position: "absolute", inset: 0, transform: `translate(${tx}px, ${ty}px) scale(${k})`, transformOrigin: "0 0" }}>{children}</div>;
/** mảnh ghép 240x240, khuyết ba cạnh trên trái phải */
const Manh: React.FC<{ c: string; children?: React.ReactNode }> = ({ c, children }) => <div style={{ position: "relative", width: 240, height: 240 }}><svg width={240} height={240} viewBox="0 0 240 240"><path d="M8 0 H86 A34 34 0 0 0 154 0 H232 Q240 0 240 8 V86 A34 34 0 0 0 240 154 V232 Q240 240 232 240 H8 Q0 240 0 232 V154 A34 34 0 0 0 0 86 V8 Q0 0 8 0Z" fill={c} /><path d="M0 212 H240 V232 Q240 240 232 240 H8 Q0 240 0 232Z" fill="#1C1008" opacity={0.18} /><path d="M10 6 H80 M160 6 H230" stroke="#fff" strokeWidth={8} opacity={0.4} strokeLinecap="round" /></svg><div style={{ position: "absolute", inset: 0, top: 20, display: "grid", placeItems: "center", textAlign: "center", ...chu(72, "#fff") }}><span>{children}</span></div></div>;
/** công tắc gạt; v = -1 trái … 1 phải */
const Gat: React.FC<{ y: number; trai: string; phai: string; v: number; c: string }> = ({ y, trai, phai, v, c }) => <div style={{ position: "absolute", left: 40, top: y, width: 760, height: 180 }}><div style={{ position: "absolute", left: 0, top: 0, width: 240, height: 180, display: "grid", placeItems: "center", textAlign: "center", ...chu(58, C.ink), opacity: 0.45 + 0.55 * Math.max(0, -v) }}>{trai}</div><div style={{ position: "absolute", left: 520, top: 0, width: 240, height: 180, display: "grid", placeItems: "center", textAlign: "center", ...chu(58, C.ink), opacity: 0.45 + 0.55 * Math.max(0, v) }}>{phai}</div><div style={{ position: "absolute", left: 260, top: 36, width: 240, height: 108, borderRadius: 54, background: "#D6D3D1", boxShadow: "inset 0 10px 14px rgba(28,16,8,.2)" }}><div style={{ position: "absolute", left: 70, top: 4, width: 100, height: 100, borderRadius: 99, background: c, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.2), inset 0 8px 0 rgba(255,255,255,.4)", transform: `translateX(${v * 64}px)` }} /></div></div>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame();
  const thu = w(b, 0, "ai"), va = Math.sin(Math.min(1, Math.max(0, (f - thu) / 44)) * Math.PI), nc = s(b, 1), ghep = muot(f, w(b, 2, "riêng"), w(b, 2, "riêng") + 22, 0, 1);
  const ship = w(b, 4, "gồm"), chot = w(b, 4, "chốt"), nghe = w(b, 5, "người"), ph = muot(f, nghe + 4, nghe + 16, 0, 1), ph2 = muot(f, nghe + 14, nghe + 26, 0, 1);
  const lung = (at: number, k: number) => Math.sin(Math.max(0, f - at) / 8) * 0.85 * (1 - k) + k;
  const doi = w(b, 8, "đổi"), chay = muot(f, s(b, 7) + 6, doi - 4, 0, 1), re = muot(f, doi - 4, s(b, 8) + 44, 0, 1);
  const bz = (p: number[], u: number) => p[0] * (1 - u) ** 3 + 3 * p[1] * u * (1 - u) ** 2 + 3 * p[2] * u * u * (1 - u) + p[3] * u ** 3, bd = (p: number[], u: number) => 3 * ((p[1] - p[0]) * (1 - u) ** 2 + 2 * (p[2] - p[1]) * u * (1 - u) + (p[3] - p[2]) * u * u);
  const PX = [900, 1160, 1200, 1500], PY = [640, 640, 320, 320], gx = re > 0 ? bz(PX, re) : 260 + 640 * chay, gy = re > 0 ? bz(PY, re) : 640, goc = re > 0 ? (Math.atan2(bd(PY, re), bd(PX, re)) * 180) / Math.PI : 0;
  const O = [["#94A3B8", 0, 0], ["#64748B", 1, 0], ["#94A3B8", 2, 0], ["#64748B", 0, 1], ["#64748B", 2, 1]] as const;
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Khi den={nc}><Title at={0} top={118} size={84}>Thứ <Acc>AI không tự làm được</Acc></Title></Khi>
        <Khi tu={nc} den={s(b, 2)}><Title at={nc} top={108} size={112}><Acc>Ngữ cảnh</Acc></Title></Khi>
        <Khi tu={s(b, 2)}><Title at={s(b, 2)} top={118} size={84}>Nghiệp vụ <Acc>của riêng bạn</Acc></Title></Khi>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M660 780 L620 852 M1260 780 L1300 852" stroke="#8A6A4A" strokeWidth={26} strokeLinecap="round" opacity={ti(f, 2)} /></svg>
        <Pop at={0} kieu="moc" style={{ left: 584, top: 266 }}><svg width={752} height={526} viewBox="-16 -23 752 526"><rect x={-16} y={-23} width={752} height={526} rx={26} fill="#B98350" /><rect width={720} height={480} fill="#3B3633" />{O.map(([c, x, y]) => <rect key={`${x}${y}`} x={x * 240 + 2} y={y * 240 + 2} width={236} height={236} rx={8} fill={c} />)}{([[240, 120, 0], [480, 120, 1], [120, 240, 0], [600, 240, 0], [240, 360, 3], [480, 360, 4], [360, 240, 1]] as const).map(([x, y, o], i) => <circle key={i} cx={x} cy={y} r={34} fill={O[o][0]} />)}{O.map(([, x, y]) => <path key={`${x}${y}`} d={`M${x * 240 + 14} ${y * 240 + 9} H${x * 240 + 76}`} stroke="#fff" strokeWidth={7} opacity={0.35} strokeLinecap="round" />)}</svg></Pop>
        <Pop at={3} kieu="roi" style={{ left: 120, top: 434 }}><Robot size={420} f={f} nhanh={0.3} /></Pop>
        <Khi den={s(b, 2)}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, 8), transform: `translate(${430 + 200 * va}px, ${600 - 60 * va}px) rotate(${-14 + 10 * va + Math.sin(f / 2) * 3 * Math.max(0, va - 0.9) * 10}deg) scale(.8)` }}><Manh c="#A8A29E">?</Manh></div></Khi>
        <Minh at={nc - 6} x={1390} y={420} size={430} mood="happy" />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, nc, 6), transform: `translate(${1440 + (840 - 1440) * ghep}px, ${190 + (529 - 190) * ghep - Math.sin(ghep * Math.PI) * 90 - (1 - Math.min(1.04, Math.max(0, swing(f, nc, 13, 130)))) * 120}px) rotate(${(1 - ghep) * (6 + Math.sin(f / 13) * 2)}deg)` }}><Manh c={C.acc}>ngữ<br />cảnh</Manh></div>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Khi den={s(b, 4)}><Title at={s(b, 3)} top={118} size={92}>Câu query: <Acc c="#047857">viết được</Acc></Title></Khi>
        <Khi tu={s(b, 4)} den={s(b, 5)}><Title at={s(b, 4)} top={118} size={92}>Doanh thu: <Acc c={C.bad}>không biết</Acc></Title></Khi>
        <Khi tu={s(b, 5)}><Title at={s(b, 5)} top={118} size={92}>Chỉ <Acc>người hiểu nghề</Acc></Title></Khi>
        <Pop at={s(b, 3)} kieu="roi" style={{ left: 110, top: 434 }}><Robot size={420} f={f} nhanh={0.3 + 0.7 * (1 - ti(f, s(b, 4)))} /></Pop>
        {[0, 1, 2].map((i) => { const at = s(b, 3) + 5 + i * 7, u = muot(f, at, at + 14, 0, 1); return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, at, 4) * muot(f, s(b, 4) + 2, s(b, 4) + 12, 1, 0), transform: `translate(${430 + (300 + i * 270) * u}px, ${600 - 210 * u - Math.sin(u * Math.PI) * 120}px) rotate(${(1 - u) * 40 + (i - 1) * 5}deg)` }}><To s={230} sql c="#047857" /></div>; })}
        <Pop at={s(b, 4) + 6} kieu="moc" style={{ left: 550, top: 262 }}><div style={{ position: "relative", width: 840, height: 588, borderRadius: 34, background: "#FFFDF7", boxShadow: "0 20px 44px -22px rgba(0,0,0,.45), inset 0 -20px 0 rgba(28,16,8,.08)", border: "10px solid #B98350", boxSizing: "border-box" }}><div style={{ textAlign: "center", paddingTop: 22, ...chu(76, C.acc) }}>doanh thu</div><div style={{ opacity: ti(f, ship) }}><Gat y={130} trai="gồm ship" phai="chưa ship" v={lung(ship, ph)} c={AMBER} /></div><div style={{ opacity: ti(f, chot) }}><Gat y={340} trai="chốt đơn" phai="đã thu tiền" v={lung(chot, ph2)} c={SKY} /></div></div></Pop>
        <Khi tu={s(b, 4) + 10} den={nghe}><div style={{ position: "absolute", left: 254, top: 222, transform: `rotate(${Math.sin(f / 9) * 7}deg)`, ...chu(170, C.bad) }}>?</div></Khi>
        <Nguoi at={s(b, 5)} x={1420} y={420} size={430} shirt={EMERALD} look="bun" mood="happy" />
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 7) - 2}>
        <Vua x={[1.202, -194.1, -53.8]}>
        <Mid at={s(b, 6)} top={200} size={36} color={C.ink2}>Nung nấu suốt loạt bài blog, rồi thành ý tưởng cho thứ mình đang xây</Mid>
        <Pop at={w(b, 6, "ý")} style={{ left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", font: `800 110px ${DISPLAY}` }}><ProductLogo size={100} /></Pop>
        <Pop at={w(b, 6, "ý") + 20} style={{ left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", gap: 20 }}>
          {[["◆ Định nghĩa chỉ số", C.acc], ["▦ Bảng, cột có thật", SKY], ["💬 Hỏi bằng tiếng Việt", EMERALD]].map(([t, c]) => <Tag key={t} color="#fff" bg={c} size={30}>{t}</Tag>)}
        </Pop>
        </Vua>
      </Phase>
      <Phase from={s(b, 7)}>
        <Khi den={s(b, 8)}><Title at={s(b, 7)} top={118} size={92}>Hiểu ra <Acc>rồi</Acc></Title></Khi>
        <Khi tu={s(b, 8)}><Title at={s(b, 8)} top={118} size={110}>Kênh phải <Acc>đổi hướng</Acc></Title></Khi>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={-60} y={250} width={2040} height={606} fill="#DCEFE2" opacity={ti(f, s(b, 7) - 1)} /><g fill="none" stroke="#6B6560" strokeWidth={150}><path d="M-60 640 H1980" /><path d="M820 640 H900 C1160 640 1200 320 1500 320 H1980" /></g><g fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="56 40"><path d="M-60 640 H860 M1130 640 H1980" /><path d="M900 640 C1160 640 1200 320 1500 320 H1980" stroke="#FDE68A" opacity={ti(f, doi - 8)} /></g>
          <g opacity={ti(f, doi - 10)} transform={`rotate(${-90 * (1 - muot(f, doi - 10, doi + 2, 0, 1))} 1290 716)`}><rect x={1276} y={560} width={28} height={160} rx={8} fill="#fff" />{[0, 1, 2].map((i) => <rect key={i} x={1276} y={574 + i * 50} width={28} height={26} fill="#DC2626" />)}</g><circle cx={1290} cy={724} r={24} fill="#475569" opacity={ti(f, doi - 10)} /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, s(b, 7) + 2), transform: `translate(${gx - 130}px, ${gy - 60}px) rotate(${goc}deg)`, transformOrigin: "130px 60px" }}><svg width={260} height={120} viewBox="0 0 260 120" style={{ overflow: "visible" }}>{[[40, -6], [180, -6], [40, 108], [180, 108]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={46} height={18} rx={7} fill="#1C1917" />)}<rect width={260} height={120} rx={34} fill={C.acc} /><rect y={94} width={260} height={26} rx={13} fill="#1C1008" opacity={0.18} /><rect x={196} y={18} width={34} height={84} rx={12} fill="#BAE6FD" /><path d="M84 28 L142 60 L84 92Z" fill="#fff" stroke="#fff" strokeWidth={6} strokeLinejoin="round" /><rect x={248} y={14} width={12} height={24} rx={6} fill="#FDE68A" /><rect x={248} y={82} width={12} height={24} rx={6} fill="#FDE68A" /></svg></div>
        {[[330, 420, 170, 0], [700, 380, 200, 1], [1650, 420, 150, 2]].map(([x, y, h, l], i) => <Pop key={x} at={s(b, 7) + 2 + i * 3} kieu="moc" style={{ left: x, top: y }}><Cay h={h} loai={l} /></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 05. Tấm biển lật mặt, đài cũ, đô-mi-nô, sợi chỉ, quân vua ---------- */
const CUON = "M640 480 C560 340 380 360 360 500 C340 650 560 700 620 560 C680 420 440 320 400 470 C360 640 600 660 600 500 C600 380 420 400 440 520 C460 620 660 600 700 480";
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame();
  const lat = muot(f, s(b, 1) - 4, s(b, 1) + 20, 0, 180), do1 = w(b, 5, "đo"), do2 = w(b, 5, "bối"), nga = w(b, 4, "trước"), nghieng = (at: number, g: number) => { const u = Math.min(1, Math.max(0, (f - at) / 18)); return g * u * u; }, go = w(b, 6, "gỡ"), keo = muot(f, go, go + 34, 0, 1);
  const DO = [["tools", SKY, 47], ["sheet", EMERALD, 55], ["monitor", AMBER, 70], ["db", ROSE, 90]] as const;
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M160 130 H1760" stroke="#78716C" strokeWidth={26} strokeLinecap="round" /><path d="M520 140 V300 M1400 140 V300" stroke="#A8A29E" strokeWidth={14} strokeDasharray="22 10" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${Math.sin(f / 13) * 1.2}deg)`, transformOrigin: "960px 130px" }}><Roi at={0} x={330} y={290} cao={90}><div style={{ perspective: 2600 }}><div style={{ position: "relative", width: 1260, height: 480, transformStyle: "preserve-3d", transform: `rotateX(${lat}deg)` }}>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: i ? "rotateX(180deg)" : undefined, borderRadius: 40, background: i ? C.acc : "#0369A1", boxShadow: "inset 0 -30px 0 rgba(28,16,8,.18), inset 0 12px 0 rgba(255,255,255,.28)", display: "flex", alignItems: "center", justifyContent: "center", gap: 50, whiteSpace: "nowrap", ...chu(170, "#fff") }}><Icon name={i ? "brain" : "tools"} size={270} />{i ? "Tư duy" : "Công cụ"}</div>)}</div></div></Roi></div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Khi tu={s(b, 2)} den={s(b, 3)}><Title at={s(b, 2)} top={118} size={92}>Mẹo Sheets <Acc c="#047857">ngày xưa</Acc>?</Title></Khi>
        <Khi tu={s(b, 3)}><Title at={s(b, 3)} top={118} size={92}>Vẫn dùng tốt, <Acc c="#047857">đừng bỏ</Acc></Title></Khi>
        <Pop at={s(b, 2)} kieu="moc" style={{ left: 640, top: 330 }}><svg width={980} height={500} viewBox="0 0 980 500" style={{ overflow: "visible" }}><path d="M820 40 L930 -110" stroke="#94A3B8" strokeWidth={12} strokeLinecap="round" /><circle cx={932} cy={-114} r={14} fill="#94A3B8" /><path d="M250 40 Q250 -50 350 -50 H630 Q730 -50 730 40" fill="none" stroke="#7C4A21" strokeWidth={30} /><rect x={0} y={30} width={980} height={450} rx={54} fill="#B4692E" /><rect x={0} y={400} width={980} height={80} rx={40} fill="#1C1008" opacity={0.16} /><path d="M50 50 H930" stroke="#fff" strokeWidth={12} opacity={0.35} strokeLinecap="round" /><circle cx={250} cy={255} r={170} fill="#3F2A1A" />{[140, 104, 68].map((r) => <circle key={r} cx={250} cy={255} r={r + Math.max(0, Math.sin(f / 3.2)) * 6 * ti(f, s(b, 3))} fill="none" stroke="#7C5A3A" strokeWidth={14} />)}<circle cx={250} cy={255} r={34} fill="#7C5A3A" /><rect x={480} y={96} width={440} height={170} rx={20} fill="#FEF3C7" /><circle cx={560} cy={360} r={46} fill="#3F2A1A" /><path d="M560 360 V322" stroke="#FDE68A" strokeWidth={9} strokeLinecap="round" transform={`rotate(${muot(f, s(b, 3) - 8, s(b, 3) + 6, -60, 60)} 560 360)`} />{[0, 1, 2].map((i) => <rect key={i} x={680 + i * 86} y={326} width={64} height={68} rx={12} fill="#FEF3C7" />)}</svg><div style={{ position: "absolute", left: 480, width: 440, top: 118, textAlign: "center", ...chu(66, "#047857") }}>mẹo<br />Google Sheets</div></Pop>
        <Minh at={s(b, 2)} x={150} y={404} size={420} mood="neutral" doi={[[s(b, 3), "happy"]]} />
        <Khi tu={s(b, 3)}>{Array.from({ length: 6 }, (_, i) => { const u = ((f - s(b, 3) + i * 9) % 54) / 54; return <svg key={i} width={90} height={110} viewBox="0 0 90 110" style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, u * 6, (1 - u) * 4), transform: `translate(${880 - u * (60 + i * 60) + Math.sin(u * 9 + i) * 24}px, ${520 - u * 280}px)` }}><ellipse cx={24} cy={90} rx={22} ry={16} fill={[C.acc, SKY, ROSE][i % 3]} /><path d="M42 88 V12 Q70 20 78 46" fill="none" stroke={[C.acc, SKY, ROSE][i % 3]} strokeWidth={10} strokeLinecap="round" /></svg>; })}</Khi>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Title at={s(b, 4)} top={118} size={88}>Đứng <Acc>trước</Acc> mọi công cụ</Title>
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: i ? 590 : 230, top: 292, width: 210, height: 560, transformOrigin: "100% 100%", transform: `rotate(${nghieng(nga + i * 9, i ? 44 : 47)}deg)`, zIndex: 5 - i }}><Pop at={s(b, 4) + i * 5} kieu="moc" style={{ left: 0, top: 0 }}><div style={{ width: 210, height: 560, borderRadius: 28, background: C.acc, boxShadow: "inset -22px -16px 0 rgba(28,16,8,.17), inset 10px 10px 0 rgba(255,255,255,.28)", display: "grid", placeItems: "center" }}><Icon name={i ? "brain" : "target"} size={170} /></div></Pop></div>)}
        {DO.map(([ic, c, g], i) => <div key={ic} style={{ position: "absolute", left: 880 + i * 160, top: 512, width: 100, height: 340, transformOrigin: "100% 100%", transform: `rotate(${nghieng(nga + 16 + i * 5, g)}deg)`, zIndex: 3 }}><Pop at={s(b, 4) + 12 + i * 4} kieu="moc" style={{ left: 0, top: 0 }}><div style={{ width: 100, height: 340, borderRadius: 20, background: c, boxShadow: "inset -14px -12px 0 rgba(28,16,8,.17), inset 7px 7px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center" }}><Icon name={ic} size={78} /></div></Pop></div>)}
        <Pop at={do1} kieu="xoay" style={{ left: 1200, top: 246, zIndex: 6 }}><Khoi c={C.acc}>đo cái gì?</Khoi></Pop>
        <Pop at={do2} kieu="xoay" style={{ left: 1200, top: 392, zIndex: 6 }}><Khoi c="#0369A1">bối cảnh nào?</Khoi></Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 8) - 2}>
        <Khi den={s(b, 7)}><Title at={s(b, 6)} top={118} size={92}>Mỗi tuần <Acc>gỡ một khái niệm</Acc></Title></Khi>
        <Khi tu={s(b, 7)}><Title at={s(b, 7)} top={118} size={92}>Chuyện <Acc>công sở Việt</Acc>, gặp thật</Title></Khi>
        <Minh at={s(b, 6)} x={130} y={424} size={400} mood="neutral" doi={[[go + 20, "happy"]]} />
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g transform="translate(420 -130) scale(1.25)" opacity={ti(f, s(b, 6) + 3) * muot(keo, 0.8, 0.98, 1, 0)}><path d={CUON} fill="none" stroke="#DC2626" strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={-keo} /></g><path d="M500 640 Q860 700 1180 420 T1980 400" fill="none" stroke="#DC2626" strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - keo} opacity={ti(f, go, 5)} /></svg>
        {([["cup", 760, 500, AMBER], ["receipt", 1070, 330, SKY], ["doc", 1340, 216, EMERALD], ["clock", 1590, 236, ROSE]] as const).map(([ic, x, y, c], i) => <Pop key={ic} at={s(b, 7) - 4 + i * 6} kieu="xoay" style={{ left: x, top: y }}><div style={{ width: 230, height: 230, borderRadius: 999, background: "#fff", border: `14px solid ${c}`, boxSizing: "border-box", display: "grid", placeItems: "center", boxShadow: "0 14px 26px -14px rgba(0,0,0,.4)", transform: `rotate(${Math.sin(f / 15 + i) * 4}deg)` }}><Icon name={ic} size={140} /></div></Pop>)}
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 8)}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M-60 420 C300 300 480 700 800 640 C920 616 860 480 960 480 C1060 480 1000 616 1120 640 C1440 700 1600 300 1980 420" fill="none" stroke="#DC2626" strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, s(b, 8) - 4, s(b, 8) + 34, 1, 0)} /></svg>
        {[250, 480, 1290, 1520].map((x, i) => <Pop key={x} at={s(b, 8) + 4 + i * 4} kieu="moc" style={{ left: x, top: 580 }}><div style={{ transformOrigin: "50% 100%", transform: `rotate(${(x < 900 ? 1 : -1) * 13 * muot(f, s(b, 9) + 8, s(b, 9) + 22, 0, 1)}deg)` }}><svg width={150} height={272} viewBox="0 0 150 272"><circle cx={75} cy={50} r={46} fill="#A8A29E" /><path d="M42 92 H108 L98 116 Q100 184 130 220 H20 Q50 184 52 116Z" fill="#A8A29E" /><rect x={6} y={216} width={138} height={54} rx={16} fill="#8A847E" /><path d="M96 14 A46 46 0 0 1 90 94 H108 L98 116 Q100 184 130 220 H104 Q80 170 84 96 Q110 60 96 14Z" fill="#1C1008" opacity={0.14} /></svg></div></Pop>)}
        <Pop at={s(b, 9)} kieu="roi" style={{ left: 740, top: 262, zIndex: 3 }}><svg width={440} height={592} viewBox="0 0 440 592"><path d="M202 0 H238 V34 H276 V68 H238 V120 H202 V68 H164 V34 H202Z" fill="#FBBF24" /><path d="M100 150 Q220 70 340 150 L306 262 H134Z" fill="#FBBF24" /><path d="M112 262 H328 V300 H112Z" fill="#F59E0B" /><path d="M140 300 H300 Q306 420 372 496 H68 Q134 420 140 300Z" fill="#FBBF24" /><rect x={30} y={490} width={380} height={100} rx={28} fill="#F59E0B" /><path d="M262 104 Q306 118 340 150 L306 262 H328 V300 H300 Q306 420 372 496 H410 V562 Q410 590 382 590 H300 Q240 420 262 104Z" fill="#1C1008" opacity={0.12} /><path d="M126 160 L152 250" stroke="#fff" strokeWidth={14} opacity={0.5} strokeLinecap="round" /></svg></Pop>
        <Pop at={s(b, 9) + 3} style={{ left: 120, right: 120, top: 118, textAlign: "center", zIndex: 4, ...chu(120) }}><Acc>Ngữ cảnh</Acc> là vua</Pop>
        <Dat y={852} />
      </Phase>
    </>
  );
};

/* ---------- 07. Mở cửa chào + outro ---------- */
const B07: React.FC = () => {
  const b = "07", f = useCurrentFrame();
  const mo = muot(f, s(b, 1) - 14, s(b, 1) + 4, 0, 1), ra = muot(f, s(b, 1), s(b, 1) + 20, 0, 1), doc = s(b, 5);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Khi den={s(b, 1)}><Title at={0} top={118} size={92}><Acc>Cảm ơn</Acc> bạn đã chờ</Title></Khi>
        <Khi tu={s(b, 1)} den={s(b, 2)}><Title at={s(b, 1)} top={118} size={92}>Mình <Acc>quay lại</Acc> thật rồi</Title></Khi>
        <Khi tu={s(b, 2)}><Title at={s(b, 2)} top={118} size={92}>Rất vui <Acc>được gặp</Acc></Title></Khi>
        <Pop at={0} kieu="moc" style={{ left: 190, top: 246 }}><Cua size={376} c={C.acc} mo={mo} trong={<div style={{ width: 340, height: 580, background: "#FDE68A" }} />} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, s(b, 1) - 8, 6), transform: `translateX(${-240 * (1 - ra)}px)` }}><Pe size={440} shirt={C.acc} look="glasses" mood="happy" raise style={{ position: "absolute", left: 520, top: 414 }} /></div>
        {([[ROSE, "bun", 1040], [SKY, "short", 1300]] as const).map(([c, l, x], i) => <Ng key={x} at={4 + i * 6} x={x} y={530} size={320} shirt={c} look={l} mood="neutral" doi={[[s(b, 1) + 4 + i * 4, "happy"]]} />)}
        <Pop at={w(b, 0, "google")} kieu="moc" style={{ left: 1080, top: 300 }}><div style={{ background: EMERALD, borderRadius: 24, padding: "24px 34px", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.17), inset 0 7px 0 rgba(255,255,255,.3)", whiteSpace: "nowrap", ...chu(62, "#fff") }}>từ thời Google Sheets</div></Pop>
        <Nguoi at={s(b, 2)} x={1530} y={530} size={320} shirt={AMBER} look="curly" mood="happy" />
        <Pop at={w(b, 2, "mới")} kieu="xoay" style={{ left: 1610, top: 440 }}><span style={{ display: "inline-block", background: AMBER, borderRadius: 18, padding: "8px 24px", ...chu(56, "#fff") }}>mới</span></Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Khi den={s(b, 4)}><Title at={s(b, 3)} top={118} size={92}><Acc>Kể</Acc> mình nghe</Title></Khi>
        <Khi tu={s(b, 4)} den={doc}><Title at={s(b, 4)} top={118} size={84}>Bạn có <Acc c={C.bad}>lo cho nghề data</Acc>?</Title></Khi>
        <Khi tu={doc}><Title at={doc} top={118} size={100}>Mình <Acc>đọc hết</Acc></Title></Khi>
        <Minh at={s(b, 3)} x={1330} y={384} size={470} mood="happy" />
        <Pop at={s(b, 3) + 2} kieu="moc" style={{ left: 700, top: 430, zIndex: 3 }}><svg width={560} height={422} viewBox="0 0 560 422"><path d="M0 150 Q0 0 150 0 H410 Q560 0 560 150 V380 H0Z" fill="#DC2626" /><path d="M410 0 Q560 0 560 150 V380 H470 V150 Q470 20 410 0Z" fill="#1C1008" opacity={0.16} /><rect x={90} y={120} width={330} height={34} rx={17} fill="#450A0A" /><path d="M40 130 Q56 40 150 30" fill="none" stroke="#fff" strokeWidth={14} opacity={0.4} strokeLinecap="round" /><path d="M80 380 H190 V422 H80Z M370 380 H480 V422 H370Z" fill="#7F1D1D" /></svg><div style={{ position: "absolute", left: 60, width: 400, top: 200, textAlign: "center", ...chu(92, "#fff") }}>bình luận</div></Pop>
        {Array.from({ length: 18 }, (_, i) => { const at = s(b, 3) + 8 + i * 8, u = muot(f, at, at + 28, 0, 1); return f < at || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: u > 0.8 ? 2 : 4, opacity: Math.min(1, u * 6, (1 - u) * 8), transform: `translate(${100 + 780 * u}px, ${(560 - (i % 3) * 90) + ((500 - 560 + (i % 3) * 90) * u) - Math.sin(u * Math.PI) * 190}px) rotate(${-14 + 24 * u}deg) scale(${1 - 0.25 * u})` }}><svg width={210} height={150} viewBox="0 0 210 150"><path d="M30 0 H180 Q210 0 210 30 V86 Q210 116 180 116 H86 L46 150 V116 H30 Q0 116 0 86 V30 Q0 0 30 0Z" fill={[SKY, EMERALD, AMBER, C.acc][i % 4]} /><path d="M36 42 H172 M36 74 H128" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></svg></div>; })}
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 6)}>
        <OutroCard at={s(b, 6)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Lý do 1" },
  "02": { S: B02, tag: "Lý do 2" },
  "03": { S: B03, tag: "Lý do 3" },
  "04": { S: B04, brand: (f) => (f >= s("04", 6) && f < s("04", 7) ? "semanio" : "lab") },
  "05": { S: B05 },
  "07": { S: B07 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TUDUY = LV.total;
export const LongTuDuy = LV.Video;
