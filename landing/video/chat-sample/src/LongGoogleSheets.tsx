import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, Chip } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Center, Strike, Arrow, Big, Note, muot, nay, swing,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, SceneMap,
} from "./longkit";
import { Car, Icon, Person, RearMirror } from "./illus";
import { Khi, Tan, ti } from "./mem";
import { Ban, Bong, Coi, Dat, Dau, Den, KeKho, Lac, Nguoi, Quan, Roi, Thung } from "./vat";
import { Cay } from "./hinh";
import TJ from "../../videos/google-sheets-dung-tran/timings.json";
import BJ from "../../videos/google-sheets-dung-tran/beats.json";

/* BẢN DÀI "Google Sheets đụng trần" (slug google-sheets-dung-tran), dựng theo voice thật.
   Beat sản phẩm đã có sẵn trong voice (05). Audio 05 cũ còn đọc "Semantix": cần re-voice; phụ đề đã sửa thành tên mới.
   Không dùng logo Google/Shopee/TikTok: chỉ chữ + biểu tượng chung. Số theo lời thoại (1,2 / 1,08 tỷ); số khác minh hoạ.
   Ẩn dụ: phòng đêm → đường chạy đổ rào → đồng xu hai mặt, dao đa năng → bốn trần (bánh xe chạy bộ, gương chiếu hậu, một file ba số, một người đội cả công ty) → cây một gốc → cây chọc thủng trần. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "google-sheets-dung-tran");
const FIX = { "Gu-gồ": "Google", "Sít": "Sheets", "Sít,": "Sheets,", "Sít.": "Sheets.", "Tích-tóc": "TikTok", "Sốp": "Shop" };
const SHEET = "#0F9D58";
type MoodP = React.ComponentProps<typeof Person>["mood"];
/** đổi nét mặt thì tan dần 8 khung, không bật trong một khung: doi = [[mốc, mặt mới], …] theo thứ tự thời gian */
type Doi = { doi?: [number, MoodP][] };
const useMat = (mood: MoodP, doi: [number, MoodP][] = []) => { const f = useCurrentFrame(), n = doi.filter(([a]) => f >= a).length; return { cu: n > 1 ? doi[n - 2][1] : mood, moi: n ? doi[n - 1][1] : undefined, k: n ? ti(f, doi[n - 1][0], 8) : 0 }; };
const Ng: React.FC<React.ComponentProps<typeof Nguoi> & Doi> = ({ doi, mood, ...p }) => { const m = useMat(mood, doi); return <>{m.k < 1 && <Nguoi {...p} mood={m.cu} />}{m.k > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: m.k }}><Nguoi {...p} mood={m.moi} /></div>}</>; };
const Pe: React.FC<React.ComponentProps<typeof Person> & Doi> = ({ doi, mood, style, ...p }) => { const m = useMat(mood, doi); return <div style={{ position: "relative", width: p.size, height: p.size, ...style }}>{m.k < 1 && <Person {...p} mood={m.cu} style={{ position: "absolute", left: 0, top: 0 }} />}{m.k > 0 && <Person {...p} mood={m.moi} style={{ position: "absolute", left: 0, top: 0, opacity: m.k }} />}</div>; };

/* ---------- đồ dùng riêng của bài ---------- */
/** "bạn": người ngồi làm báo cáo, luôn là một người */
const Ban2: React.FC<{ at: number; x: number; y: number; size?: number; mood?: MoodP } & Doi> = (p) => <Ng {...p} size={p.size ?? 400} shirt={SKY} look="bob" />;
const Minh: React.FC<{ at: number; x: number; y: number; size?: number; mood?: MoodP; raise?: boolean | number } & Doi> = (p) => <Ng {...p} size={p.size ?? 420} shirt={C.acc} look="glasses" />;
/** tờ bảng tính chung chung, không logo; o = nội dung ô */
const To: React.FC<{ w: number; h: number; ten?: React.ReactNode; hang?: number; cot?: number; o?: (i: number) => React.ReactNode; c?: string; size?: number }> = ({ w: W, h: H, ten, hang = 5, cot = 3, o, c = SHEET, size = 40 }) => (
  <div style={{ width: W, height: H, background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 16px 34px -16px rgba(0,0,0,.45)", display: "flex", flexDirection: "column" }}>
    <div style={{ height: 66, flex: "none", background: c, color: "#fff", font: `800 ${size}px/66px ${DISPLAY}`, letterSpacing: "-.02em", textAlign: "center", boxShadow: "inset 0 5px 0 rgba(255,255,255,.25)", whiteSpace: "nowrap" }}>{ten}</div>
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: `repeat(${cot}, 1fr)`, gridTemplateRows: `repeat(${hang}, 1fr)` }}>{Array.from({ length: hang * cot }, (_, i) => <div key={i} style={{ borderRight: "3px solid #E7E5E4", borderBottom: "3px solid #E7E5E4", display: "grid", placeItems: "center", overflow: "hidden" }}>{o?.(i)}</div>)}</div>
  </div>
);
const Hoi: React.FC<{ at: number; x: number; y: number; size?: number; c?: string }> = ({ at, x, y, size = 130, c = AMBER }) => { const f = useCurrentFrame(), k = swing(f, at, 9, 170); return f < at ? null : <div style={{ position: "absolute", left: x, top: y, font: `800 ${size}px/1 ${DISPLAY}`, color: c, transform: `translateY(${Math.sin((f - at) / 13) * 7}px) scale(${Math.max(0, k)}) rotate(${(1 - k) * -40}deg)`, transformOrigin: "50% 100%", zIndex: 4 }}>?</div>; };
/** đồng hồ treo tường, kim đặt theo giờ */
const DongHo: React.FC<{ size: number; gio: number }> = ({ size, gio }) => <svg width={size} height={size} viewBox="0 0 200 200"><circle cx={100} cy={100} r={94} fill="#F5F5F4" stroke="#A8A29E" strokeWidth={12} /><path d="M100 6 A94 94 0 0 1 100 194 A110 110 0 0 0 100 6Z" fill="#1C1008" opacity={0.08} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 22 V36" stroke="#57534E" strokeWidth={i % 3 ? 4 : 9} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d="M100 104 V54" stroke="#292524" strokeWidth={11} strokeLinecap="round" transform={`rotate(${gio * 30} 100 100)`} /><path d="M100 106 V34" stroke="#292524" strokeWidth={7} strokeLinecap="round" transform={`rotate(${(gio % 1) * 360} 100 100)`} /><circle cx={100} cy={100} r={9} fill={ROSE} /></svg>;

/* ---------- 00. Mười một giờ đêm ---------- */
const KIEU = [["1.200.000", "02/11"], ["1,2tr", "2-11"], ["1200000 đ", "11/02"], ["1.2M", "thứ 2"], ["1tr2", "hôm qua"]];
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame();
  const tat = (i: number) => muot(f, s(b, 1, 0.3) + i * 9, s(b, 1, 0.3) + i * 9 + 8, 1, 0), toi = 1 - (tat(0) + tat(1) + tat(2)) / 3;
  const NG = w(b, 2, "copy"), N2 = w(b, 2, "từ") , TT = w(b, 2, "tích-tóc"), P2 = s(b, 4), P3 = s(b, 6);
  const bay = (at: number, x0: number, x1: number, y: number, k: number) => { const u = muot(f, at, at + 17, 0, 1); return f < at ? null : <div key={`${at}${k}`} style={{ position: "absolute", left: 0, top: 0, zIndex: 6, transform: `translate(${x0 + (x1 - x0) * u}px, ${y - Math.sin(u * Math.PI) * 90}px)`, opacity: muot(f, at, at + 3, 0, 1) }}><div style={{ width: 128, height: 44, borderRadius: 10, background: "#FDE68A", boxShadow: "inset 0 -6px 0 rgba(28,16,8,.14)" }} /></div>; };
  void N2;
  const moB = muot(f, P2, P2 + 8, 0, 1) * muot(f, P3 - 8, P3 + 2, 1, 0), lat = muot(f, w(b, 7, "tháng"), w(b, 7, "tháng") + 40, 0, 3);
  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 108, width: 1720, height: 744, borderRadius: 30, overflow: "hidden", background: "#33415C" }}>
        <div style={{ position: "absolute", inset: 0, background: "#E9D8B4", opacity: 0.55 * (1 - toi) }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "#1F2937" }} />
        <div style={{ position: "absolute", left: 1290, top: 56, width: 330, height: 250, background: "#0F172A", border: "14px solid #64748B", boxSizing: "border-box", opacity: muot(f, s(b, 2) - 6, s(b, 2) + 6, 1, 0) }}><svg width={302} height={222}><circle cx={212} cy={70} r={34} fill="#FDE68A" /><circle cx={226} cy={60} r={30} fill="#0F172A" />{[[40, 40], [90, 110], [140, 50], [60, 170], [250, 160], [180, 180]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4} fill="#fff" opacity={0.8} />)}<path d="M151 0 V222 M0 111 H302" stroke="#64748B" strokeWidth={9} /></svg></div>
      </div>
      <Phase from={0} to={s(b, 2) - 2}>
        {[0, 1, 2].map((i) => <svg key={i} width={300} height={420} style={{ position: "absolute", left: 480 + i * 270, top: 108, overflow: "visible" }}><path d="M150 0 V46" stroke="#94A3B8" strokeWidth={8} /><path d="M80 100 L-30 420 H330 L220 100Z" fill="#FEF3C7" opacity={0.3 * tat(i)} /><path d="M108 46 H192 L228 104 H72Z" fill="#64748B" /><path d="M150 46 H192 L228 104 H170Z" fill="#1C1008" opacity={0.2} /><rect x={84} y={98} width={132} height={14} rx={7} fill={tat(i) > 0.5 ? "#FEF08A" : "#475569"} /></svg>)}
        <Pop at={0} kieu="roi" style={{ left: 170, top: 160 }}><DongHo size={300} gio={muot(f, 0, 30, 10.4, 11)} /></Pop>
        <Pop at={w(b, 0, "cuối")} style={{ left: 170, width: 300, top: 480, textAlign: "center", font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff" }}>cuối tháng</Pop>
        <svg width={700} height={500} style={{ position: "absolute", left: 560, top: 330 }}><ellipse cx={330} cy={330} rx={320} ry={200} fill="#BAE6FD" opacity={0.18 * toi} /></svg>
        <Ban2 at={3} x={670} y={345} size={440} mood="blank" />
        <Pop at={4} kieu="moc" style={{ left: 620, top: 560 }}><svg width={540} height={200} viewBox="0 0 540 200"><rect x={90} y={0} width={360} height={176} rx={16} fill="#475569" /><rect x={90} y={0} width={360} height={10} rx={5} fill="#fff" opacity={0.35} /><circle cx={270} cy={88} r={18} fill="#94A3B8" /><path d="M20 176 H520 L540 200 H0Z" fill="#94A3B8" /></svg></Pop>
        <Ban x={160} y={758} w={1600} />
      </Phase>
      <Phase from={s(b, 2)} to={P2 - 2}>
        {([["Shopee", 160, "#F97316", s(b, 2)], ["sheet 1", 500, SHEET, NG], ["TikTok Shop", 1060, "#334155", TT], ["sheet 2", 1430, SHEET, TT + 8]] as const).map(([t, x, c, at], i) => <Pop key={t} at={at} kieu="treo" style={{ left: x, top: 150 }}><To w={i === 2 ? 330 : 300} h={400} ten={t} c={c} cot={2} hang={5} o={(k) => { const lay = i % 2 === 0; const at2 = (i < 2 ? NG : TT) + 12 + Math.floor(k) * 7, day = lay ? 1 - 0.75 * muot(f, at2, at2 + 4, 0, 1) : muot(f, at2 + 15, at2 + 18, 0, 1); return k < 8 ? <div style={{ width: "82%", height: 40, borderRadius: 9, background: lay ? "#E7E5E4" : "#FDE68A", opacity: day }} /> : null; }} /></Pop>)}
        {Array.from({ length: 8 }, (_, k) => bay(NG + 12 + k * 7, 172 + (k % 2) * 150, 512 + (k % 2) * 150, 228 + Math.floor(k / 2) * 67, k))}
        {Array.from({ length: 8 }, (_, k) => bay(TT + 12 + k * 7, 1080 + (k % 2) * 165, 1442 + (k % 2) * 150, 228 + Math.floor(k / 2) * 67, k))}
        <Ban2 at={s(b, 2)} x={740} y={390} size={400} mood="blank" doi={[[s(b, 3), "worried"]]} />
        <Ban x={160} y={778} w={1600} />
        <Pop at={s(b, 3)} kieu="roi" style={{ left: 1130, top: 580, zIndex: 7 }}><div style={{ width: 620, height: 168, background: "#FDE047", transform: "rotate(-3deg)", boxShadow: "0 14px 24px -12px rgba(0,0,0,.5), inset 0 -22px 0 rgba(28,16,8,.08)", display: "grid", placeItems: "center", font: `800 66px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: "#713F12" }}>Mai sếp cần báo cáo</div></Pop>
      </Phase>
      <div style={{ opacity: moB }}>{f >= P2 - 1 && f < P3 + 3 && <>
        {KIEU.map(([a, d], i) => { const at = w(b, 4, "rải") + i * 6, X = [140, 790, 1420, 420, 1130][i], Y = [150, 130, 160, 470, 480][i]; const u = swing(f, at, 12, 90); return <div key={a} style={{ position: "absolute", left: 0, top: 0, opacity: muot(f, at, at + 4, 0, 1), transform: `translate(${760 + (X - 760) * u}px, ${330 + (Y - 330) * u}px) rotate(${[-5, 2, 5, 4, -4][i] * u}deg)` }}><To w={350} h={290} ten={`file ${i + 1}`} c={[SHEET, "#0E7490", "#B45309", "#7C3AED", "#BE123C"][i]} cot={1} hang={2} o={(k) => <span style={{ font: `800 ${k ? 44 : 58}px ${DISPLAY}`, letterSpacing: "-.03em", color: k ? C.ink2 : C.ink, whiteSpace: "nowrap" }}>{k ? d : a}</span>} /></div>; })}
        <Khi den={s(b, 5)} style={{ zIndex: 6 }}><Pop at={w(b, 4, "mỗi")} style={{ left: 100, width: 1720, top: 770, textAlign: "center", font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em", color: "#FDE68A" }}>mỗi nơi một kiểu</Pop></Khi>
        {f >= s(b, 5) && <Pop at={s(b, 5)} style={{ left: 100, width: 1720, top: 770, textAlign: "center", font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff", zIndex: 6 }}>Cảnh này quen không?</Pop>}
      </>}</div>
      <Phase from={P3}>
        <Ban2 at={P3} x={260} y={330} size={480} mood="sick" />
        <Ban x={160} y={800} w={1600} />
        <div style={{ position: "absolute", left: 930, top: 170 }}><Pop at={P3 + 4} kieu="treo" style={{ position: "relative" }}><div style={{ position: "relative", width: 700, height: 580 }}>
          {[3, 2, 1, 0].map((i) => { const u = Math.min(1, Math.max(0, lat - i)); return u >= 1 ? null : <div key={i} style={{ position: "absolute", inset: 0, transformOrigin: "50% 0", transform: u > 0 ? `perspective(1600px) rotateX(${u * 105}deg)` : undefined, opacity: u > 0.85 ? (1 - u) / 0.15 : 1, background: "#fff", borderRadius: 26, overflow: "hidden", boxShadow: "0 10px 20px -12px rgba(0,0,0,.4)" }}><div style={{ height: 150, background: ROSE, color: "#fff", font: `800 96px/150px ${DISPLAY}`, letterSpacing: "-.03em", textAlign: "center" }}>Tháng {9 + i}</div><div style={{ height: 430, display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}><DongHo size={260} gio={11} /><span style={{ font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em" }}>23h</span></div></div>; })}
        </div></Pop></div>
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 1090 + i * 330, top: 140, width: 26, height: 70, borderRadius: 13, background: "#CBD5E1", zIndex: 5 }} />)}
      </Phase>
      <Note top={862}>tình huống & số minh hoạ</Note>
    </>
  );
};

/* ---------- 01. Nói sòng phẳng: chạy một mạch, rào tự đổ ---------- */
const Rao: React.FC<{ x: number; at: number; t: string; c: string }> = ({ x, at, t, c }) => { const f = useCurrentFrame(), k = f < at ? 0 : Math.min(1, swing(f, at, 14, 120)); return <div style={{ position: "absolute", left: x, top: 420, width: 330, height: 400, transformOrigin: "50% 100%", transform: `perspective(1100px) rotateX(${-82 * k}deg)`, opacity: 1 - 0.55 * k }}><div style={{ position: "absolute", left: 26, top: 20, bottom: 0, width: 24, background: "#A8A29E", borderRadius: 6 }} /><div style={{ position: "absolute", right: 26, top: 20, bottom: 0, width: 24, background: "#78716C", borderRadius: 6 }} /><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 150, borderRadius: 18, background: c, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.16), inset 0 6px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", textAlign: "center", font: `800 50px/1.05 ${DISPLAY}`, letterSpacing: "-.02em", color: "#fff" }}>{t}</div></div>; };
const RanVe = "M330 560 C330 420 520 420 560 540 S760 700 860 560 S1060 420 1160 540 S1340 640 1440 500";
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const mo = muot(f, s(b, 3), s(b, 3) + 14, 0, 1), r1 = w(b, 4, "cài"), r2 = w(b, 4, "học"), r3 = w(b, 4, "xin");
  const chay = f < r1 ? 0 : muot(f, r1 + 4, r1 + 20, 0, 1) + muot(f, r2 + 8, r2 + 30, 0, 1) + muot(f, r3 + 8, r3 + 26, 0, 1), px = 60 + chay * 480;
  const DOAN = w(b, 5, "tư") + 4, chan = muot(f, w(b, 9, "thêm"), w(b, 9, "thêm") + 10, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Minh at={0} x={240} y={300} size={560} mood="neutral" doi={[[s(b, 1), "happy"]]} raise />
        <Pop at={0} style={{ left: 880, top: 280, font: `800 170px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>Khoan!</Pop>
        <Pop at={s(b, 1, 0.8)} style={{ left: 890, top: 480, width: 900, font: `800 76px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: SHEET }}>Nói sòng phẳng trước đã</Pop>
        <Dat y={856} />
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M860 100 L420 830 H1500 L1060 100Z" fill="#FEF3C7" opacity={muot(f, w(b, 2, "vĩ"), w(b, 2, "vĩ") + 12, 0, 0.8)} /><path d="M700 640 H1220 V850 H700Z" fill="#E7B24A" /><path d="M700 640 H1220 V664 H700Z" fill="#fff" opacity={0.35} /><path d="M360 730 H700 V850 H360Z M1220 760 H1560 V850 H1220Z" fill="#CFCAC5" /><path d="M1120 640 H1220 V850 H1120Z M640 730 H700 V850 H640Z M1500 760 H1560 V850 H1500Z" fill="#1C1008" opacity={0.13} /><text x={960} y={800} textAnchor="middle" fill="#713F12" style={{ font: `800 130px ${DISPLAY}` }}>1</text></svg>
        <Pop at={s(b, 2)} kieu="roi" style={{ left: 760, top: 238 }}><Icon name="sheet" size={400} /></Pop>
        <Pop at={w(b, 2, "vĩ")} style={{ left: 1190, top: 190, width: 620, font: `800 92px/1.08 ${DISPLAY}`, letterSpacing: "-.04em", color: SHEET }}>Vĩ đại<br />bậc nhất</Pop>
        <Pop at={s(b, 2) + 4} style={{ left: 120, top: 230, width: 620, textAlign: "right", font: `800 80px/1.1 ${DISPLAY}`, letterSpacing: "-.03em" }}>Google<br />Sheets</Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <div style={{ position: "absolute", left: 100, top: 812, width: 1720, height: 40, background: "#D9775B", borderRadius: 8, boxShadow: "inset 0 10px 0 rgba(255,255,255,.25)" }} />
        <Title at={s(b, 3)} top={122} size={92}>Mở lên là <Acc c={SHEET}>dùng</Acc></Title>
        <Rao x={500} at={r1} t="cài đặt" c={SKY} /><Rao x={980} at={r2} t="học mô hình" c={AMBER} /><Rao x={1440} at={r3} t="xin quyền" c={ROSE} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${px}px, ${-Math.abs(Math.sin(chay * Math.PI * 3)) * 26}px)`, opacity: mo, zIndex: 3 }}><Person size={440} shirt={SKY} look="bob" mood="happy" walk={chay * 60} style={{ position: "absolute", left: 40, top: 376 }} /><div style={{ position: "absolute", left: 180, top: 640 }}><Icon name="sheet" size={170} /></div></div>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        {([["quán cà phê", "#B45309", 130], ["shop áo", ROSE, 560], ["xưởng", SLATE, 990], ["phòng khám", "#0E7490", 1420]] as const).map(([t, c, x], i) => <React.Fragment key={t}><Pop at={DOAN + i * 13} kieu="moc" style={{ left: x, top: 440 }}><Quan size={390} c={c} /></Pop><Pop at={DOAN + 4 + i * 13} style={{ left: x, width: 390, top: 768, textAlign: "center", font: `800 46px ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink2 }}>{t}</Pop><Roi at={w(b, 5, "bắt") + i * 5} x={x + 100} y={262} cao={360}><Icon name="sheet" size={190} /></Roi></React.Fragment>)}
        <Title at={w(b, 5, "lần")} top={122} size={84}>Lần nào cũng <Acc c={SHEET}>bắt đầu từ Sheets</Acc></Title>
        <Dau at={s(b, 6, 0.4)} x={560} y={520} size={120} c="#047857" goc={-6}>Lựa chọn đúng</Dau>
        <Dat y={752} />
      </Phase>
      <Phase from={s(b, 7)} to={s(b, 9) - 2}>
        <Pop at={s(b, 7)} kieu="moc" style={{ left: 120, top: 330 }}><Quan size={600} c={C.acc} /></Pop>
        <Pop at={w(b, 7, "một")} kieu="roi" style={{ left: 800, top: 300 }}><Icon name="db" size={250} color={SKY} /></Pop><Pop at={w(b, 7, "một") + 4} style={{ left: 725, width: 400, top: 176, textAlign: "center", font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>một nguồn</Pop>
        {[EMERALD, SKY, AMBER].map((c, i) => <Ng key={c} at={w(b, 7, "vài") + i * 4} x={690 + i * 170} y={600} size={210} shirt={c} />)}
        <Pop at={w(b, 7, "hỏi")} kieu="treo" style={{ left: 1230, top: 176 }}><To w={580} h={480} ten="một dashboard" cot={1} hang={1} size={46} o={() => <svg width={520} height={370}>{[0.45, 0.6, 0.52, 0.75, 0.9].map((v, i) => { const h = Math.max(0, v * 330 * swing(f, w(b, 7, "hỏi") + 10 + i * 4, 12, 130)); return <rect key={i} x={20 + i * 100} y={360 - h} width={76} height={h} rx={10} fill={SHEET} opacity={0.55 + 0.1 * i} />; })}</svg>} /></Pop>
        <Dau at={w(b, 7, "đủ")} x={1440} y={420} size={110} c="#047857" goc={-7}>Đủ</Dau>
        <div style={{ position: "absolute", left: 290, top: 470, zIndex: 6 }}><Lac at={s(b, 8) + 6} goc0="50% 0" goc={16}><Pop at={s(b, 8)} kieu="roi" style={{ position: "relative" }}><svg width={420} height={230} viewBox="0 0 420 230"><path d="M210 0 V40" stroke="#57534E" strokeWidth={7} /><path d="M60 40 H360 a24 24 0 0 1 24 24 V196 a24 24 0 0 1 -24 24 H60 L6 130Z" fill="#FBBF24" /><path d="M6 130 L60 220 H360 a24 24 0 0 0 24 -24 V176 H34Z" fill="#1C1008" opacity={0.13} /><circle cx={62} cy={130} r={15} fill="#fff" /><text x={228} y={156} textAnchor="middle" fill="#713F12" style={{ font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em" }}>Miễn phí</text></svg></Pop></Lac></div>
        <Dat y={814} /><Note top={862}>biểu đồ minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 9)}>
        <Title at={s(b, 9)} top={122} size={92}>Đừng vẽ rắn <Acc c={C.bad}>thêm chân</Acc></Title>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>
          {[430, 640, 960, 1190, 1330].map((x, i) => { const y = [470, 590, 560, 540, 585][i]; return <g key={x} opacity={chan} transform={`translate(0 ${(1 - chan) * -40})`}><path d={`M${x} ${y} V${y + 170} h52`} stroke={AMBER} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>; })}
          <path d={RanVe} fill="none" stroke="#2F9E63" strokeWidth={104} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, s(b, 9), s(b, 9) + 14, 0.5, 0)} /><path d={RanVe} fill="none" stroke="#A7E3BF" strokeWidth={26} strokeDasharray="2 74" strokeLinecap="round" opacity={muot(f, s(b, 9) + 10, s(b, 9) + 18, 0, 1)} />
          <g opacity={muot(f, s(b, 9) + 8, s(b, 9) + 16, 0, 1)}><path d="M1380 500 Q1390 390 1500 396 Q1610 404 1620 480 Q1612 556 1500 566 Q1400 570 1380 500Z" fill="#2F9E63" /><circle cx={1520} cy={450} r={24} fill="#fff" /><circle cx={1528} cy={452} r={12} fill="#1C1917" /><path d="M1616 494 H1690 M1688 494 l26 -18 M1688 494 l26 18" stroke={ROSE} strokeWidth={10} strokeLinecap="round" /></g>
        </svg>
      </Phase>
    </>
  );
};

/* ---------- 02. Nghịch lý: quá vạn năng ---------- */
/** dao đa năng: mo[i] = độ bung của từng lưỡi 0..1 */
const Dao: React.FC<{ mo: number[]; w?: number }> = ({ mo, w: W = 900 }) => {
  const L = [["M0 -20 H300 Q352 -8 372 20 H0Z", 96, -34], ["M0 -16 H230 V-34 L262 -8 V16 H0Z", 96, -78], ["M0 -14 H190 Q236 -46 250 -8 Q236 34 190 16 H0Z", 804, 82], ["M0 -18 H280 L300 -4 L290 18 H0Z M40 18 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14", 804, 38], ["M0 -10 H150 Q190 -10 190 24 Q190 52 160 52", 450, 96]] as const;
  return <svg width={W} height={W * 0.7} viewBox="0 0 900 630" style={{ overflow: "visible", display: "block" }}>{L.map(([d, x, g], i) => { const trai = x < 450, goc = i === 4 ? 180 + g * 1 : trai ? g : 180 + g; const a0 = trai || i === 4 ? 0 : 180; return <g key={i} transform={`translate(${x} ${430}) rotate(${a0 + (goc - a0) * mo[i]})`}><path d={d} fill={i === 4 ? "none" : "#B6C2D1"} stroke={i === 4 ? "#B6C2D1" : "none"} strokeWidth={i === 4 ? 18 : 0} strokeLinecap="round" /><path d={`M10 -12 H${i === 0 ? 300 : 180}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={i === 4 ? 0 : 0.6} /></g>; })}<rect x={40} y={370} width={820} height={140} rx={70} fill="#DC2626" /><path d="M40 440 H860 a70 70 0 0 1 -70 70 H110 a70 70 0 0 1 -70 -70Z" fill="#1C1008" opacity={0.17} /><path d="M104 394 H796" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.4} />{[96, 804].map((x) => <g key={x}><circle cx={x} cy={440} r={22} fill="#E2E8F0" /><path d={`M${x - 10} 440 h20`} stroke="#64748B" strokeWidth={6} /></g>)}</svg>;
};
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const lat = muot(f, w(b, 1, "lại"), w(b, 1, "lại") + 24, 0, 180), goc = Math.abs(Math.cos((lat * Math.PI) / 180)), sau = lat > 90;
  const DO = ["1,2 tỷ", "ok", "02/11", "chưa chốt", "???"], v3 = s(b, 3);
  const rung = Math.sin((f - v3) / 3.1) * 7 * muot(f, w(b, 3, "sửa"), w(b, 3, "sửa") + 10, 0, 1), DN = ["đơn đã chốt", "tiền đã về", "trừ đơn hoàn", "cộng cả ship"];
  const mo = [0, 1, 2, 3, 4].map((i) => swing(f, s(b, 5) + 6 + i * 9, 11, 110)), nho = muot(f, s(b, 8) - 4, s(b, 8) + 14, 0, 1), do8 = f < w(b, 8, "xây") - 4 ? 0 : swing(f, w(b, 8, "xây") - 4, 12, 90);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title top={122} size={84}>Một <Acc>nghịch lý</Acc></Title>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><ellipse cx={960} cy={846} rx={270 * Math.max(0.2, goc)} ry={13} fill="#1C1008" opacity={0.15} /></svg>
        <Pop at={2} kieu="roi" style={{ left: 660, top: 236 }}><div style={{ width: 600, height: 600, transform: `scaleX(${Math.max(0.03, goc)})`, borderRadius: 300, background: sau ? "#DC2626" : SHEET, boxShadow: "inset 0 0 0 26px rgba(255,255,255,.28), inset 0 -40px 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", textAlign: "center", color: "#fff" }}><div><div style={{ font: `700 60px ${FONT}`, opacity: 0.92 }}>{sau ? "ngày mai" : "hôm nay"}</div><div style={{ font: `800 210px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>{sau ? "Nợ" : "Tiện"}</div></div></div></Pop>
        <Pop at={s(b, 1)} style={{ left: 120, top: 460, width: 500, textAlign: "right", font: `800 74px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: SHEET }}>Mặt trước:<br />tiện</Pop>
        <Pop at={w(b, 1, "nợ")} style={{ left: 1310, top: 460, width: 500, font: `800 74px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad }}>Mặt sau:<br />nợ</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={v3 - 2}>
        <Title at={s(b, 2)} top={122} size={76}>Một ô chứa <Acc>bất cứ thứ gì</Acc></Title>
        <div style={{ position: "absolute", left: 610, top: 470, width: 700, height: 370, border: `16px solid ${SHEET}`, borderTop: 0, borderRadius: "0 0 28px 28px", boxSizing: "border-box", background: "#E8F6EE" }} />
        {DO.map((t, i) => <Roi key={t} at={w(b, 2, "bất") + i * 9} x={[650, 975, 660, 930, 800][i]} y={[718, 718, 606, 606, 494][i]} cao={300}><div style={{ transform: `rotate(${[-3, 4, 3, -4, -2][i]}deg)`, width: [300, 280, 250, 330, 300][i], height: 98, borderRadius: 18, background: [SKY, AMBER, C.acc, ROSE, SLATE][i], boxShadow: "inset 0 -14px 0 rgba(28,16,8,.15), inset 0 6px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff" }}>{t}</div></Roi>)}
        <Ban2 at={s(b, 2) + 3} x={130} y={430} size={420} mood="neutral" doi={[[w(b, 2, "không"), "worried"]]} />
        <Pop at={w(b, 2, "không")} style={{ left: 1370, top: 520, width: 450, font: `800 78px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad }}>Chẳng ai ép<br />nhất quán</Pop>
        <Note top={862}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={v3} to={s(b, 4) - 2}>
        <div style={{ position: "absolute", left: 380, top: 120, transform: `rotate(${rung * 0.35}deg) translateX(${rung}px)`, transformOrigin: "50% 0" }}><Pop at={v3} kieu="treo" style={{ position: "relative" }}><svg width={1160} height={80} style={{ display: "block" }}><path d="M200 0 V80 M960 0 V80" stroke="#78716C" strokeWidth={12} /></svg><div style={{ width: 1160, height: 250, background: "#fff", border: `12px solid ${SHEET}`, borderRadius: 30, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `700 54px/1 ${FONT}`, color: C.ink2, paddingTop: 34 }}>doanh thu =</div><div style={{ position: "relative", height: 130 }}>{DN.map((t, i) => { const at = i ? w(b, 3, "sửa") + (i - 1) * 26 : v3; return <div key={t} style={{ position: "absolute", left: 0, right: 0, top: 10, font: `800 100px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: [C.ink, SKY, "#B45309", ROSE][i], opacity: muot(f, at + 5, at + 11, i ? 0 : 1, 1) * (i === 3 ? 1 : muot(f, w(b, 3, "sửa") + i * 26, w(b, 3, "sửa") + i * 26 + 6, 1, 0)) }}>{t}</div>; })}</div></div></Pop></div>
        {([[SKY, "short"], [AMBER, "curly"], [ROSE, "long"]] as const).map(([c, l], i) => <React.Fragment key={c}><Ng at={v3 + 4 + i * 4} x={250 + i * 530} y={500} size={350} shirt={c} look={l} mood="neutral" doi={[[w(b, 3, "sửa") + i * 26, "happy"], [w(b, 3, "sửa") + i * 26 + 24, "neutral"]]} raise /></React.Fragment>)}
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 4)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 122, textAlign: "center", font: `800 84px/1.15 ${DISPLAY}`, letterSpacing: "-.04em", opacity: 1 - nho }}><Tan moc={[s(b, 5) - 4]}>{<Pop at={s(b, 4)} style={{ position: "relative" }}>Không thua vì yếu</Pop>}{<Pop at={s(b, 5)} style={{ position: "relative" }}>Thua vì <Acc>quá vạn năng</Acc></Pop>}</Tan></div>
        <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${430 - 310 * nho}px, ${236 + 190 * nho}px) scale(${1.15 - 0.45 * nho})` }}><Pop at={s(b, 4)} kieu="roi" style={{ position: "relative" }}><Dao mo={mo} w={920} /></Pop></div>
        <div style={{ opacity: 1 - nho }}>{(["scissors", "wrench", "key", "tools", "lipstick", "cup"] as const).map((n, i) => <Pop key={n} at={s(b, 7) + i * 5} kieu="roi" style={{ left: [130, 210, 120, 1610, 1530, 1620][i], top: [250, 450, 650, 250, 450, 650][i] }}><Icon name={n} size={170} /></Pop>)}</div>
        {f >= s(b, 8) - 2 && <>
          <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M930 850 V470 H1690 V850Z" fill="#FBF3E6" opacity={muot(f, s(b, 8), s(b, 8) + 8, 0, 1)} />{Array.from({ length: 5 * 6 }, (_, i) => { const r = Math.floor(i / 6), at = s(b, 8) + i * 0.7, k = muot(f, at, at + 5, 0, 1); const lech = ((i * 47) % 31) - 15; return <rect key={i} x={940 + (i % 6) * 125} y={786 - r * 66 - (1 - k) * 60} width={117} height={58} rx={6} transform={`translate(${lech * 3.2 * do8 * (r / 2)} ${Math.abs(lech) * do8 * (r / 3)}) rotate(${lech * 1.5 * do8 * (0.3 + r / 4)} ${1000 + (i % 6) * 125} ${815 - r * 66})`} fill={(i + r) % 3 ? "#C2653A" : "#A9522C"} opacity={k} />; })}<g transform={`translate(${70 * do8} ${46 * do8}) rotate(${11 * do8} 1500 470)`}><path d="M860 470 L1310 200 L1760 470Z" fill="#7C2D12" opacity={muot(f, s(b, 8) + 14, s(b, 8) + 22, 0, 1)} /><path d="M1310 200 L1760 470 H1600Z" fill="#1C1008" opacity={muot(f, s(b, 8) + 14, s(b, 8) + 22, 0, 0.18)} /></g><rect x={1240} y={640} width={150} height={210} rx={8} fill="#451A03" opacity={muot(f, s(b, 8) + 10, s(b, 8) + 18, 0, 1)} /></svg>
          <Pop at={s(b, 8)} style={{ left: 120, top: 150, width: 800, font: `800 92px/1.08 ${DISPLAY}`, letterSpacing: "-.04em" }}>Đừng dùng nó để xây nhà</Pop>
        </>}
        <Dat y={854} />
      </Phase>
    </>
  );
};

/* ---------- 03. Bốn cái trần, mỗi trần một cảnh ---------- */
const So: React.FC<{ at: number; n: number; children: React.ReactNode; w?: number }> = ({ at, n, children }) => <>
  <Pop at={at} kieu="xoay" style={{ left: 120, top: 118 }}><div style={{ width: 128, height: 128, borderRadius: 34, background: C.acc, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.18), inset 0 6px 0 rgba(255,255,255,.3)", color: "#fff", display: "grid", placeItems: "center", font: `800 88px ${DISPLAY}` }}>{n}</div></Pop>
  <Pop at={at + 8} style={{ left: 280, top: 132, font: `800 88px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", whiteSpace: "nowrap" }}>{children}</Pop></>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame();
  const gx = w(b, 0, "đụng"), cao = muot(f, 0, gx, 0.35, 1), va = f < gx ? 0 : Math.max(0, 1 - (f - gx) / 24) * Math.sin((f - gx) / 1.8);
  const quay = muot(f, s(b, 2), s(b, 2) + 20, 0, 1) * (f - s(b, 2)) * 2.1, lan = (f - s(b, 6)) * 13;
  const nghi = w(b, 18, "nghỉ"), mu = s(b, 19), sut = muot(f, mu - 4, mu + 12, 0, 1), di = muot(f, nghi, nghi + 26, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <div style={{ position: "absolute", left: 100, top: 150 + va * 8, width: 1720, height: 64, background: "#78716C", borderRadius: 8, boxShadow: "inset 0 -18px 0 rgba(0,0,0,.2)" }} />
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(960 852) scale(${0.62 + 0.38 * cao}) translate(-960 -852)`}><rect x={620} y={440} width={680} height={412} fill="#FBF3E6" /><rect x={1180} y={440} width={120} height={412} fill="#1C1008" opacity={0.08} /><path d="M550 446 L960 216 L1370 446Z" fill={C.acc} /><path d="M960 216 L1370 446 H1210Z" fill="#1C1008" opacity={0.16} />{[[690, 500], [1060, 500], [690, 670]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width={160} height={120} rx={8} fill="#BAE6FD" stroke="#A8A29E" strokeWidth={8} /><path d={`M${x + 80} ${y} v120 M${x} ${y + 60} h160`} stroke="#A8A29E" strokeWidth={6} /></g>)}<rect x={1050} y={660} width={150} height={192} rx={8} fill="#92400E" /><circle cx={1172} cy={760} r={9} fill="#FBBF24" /></g>
          {[[-1, 0], [1, 0], [-1, 1], [1, 1]].map(([k, j], i) => <path key={i} d={`M${960 + k * 30} 214 l${k * (90 + j * 80)} ${-26 - j * 20} l${k * 50} ${20 - j * 30}`} fill="none" stroke="#292524" strokeWidth={9} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, gx + i * 2, gx + 10 + i * 2, 1, 0)} opacity={0 + (1 - 0) * ti(f, gx)} />)}
        </svg>
        <Pop at={w(b, 0, "bốn")} style={{ left: 130, top: 300, width: 460, font: `800 230px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>4</Pop><Pop at={w(b, 0, "bốn") + 5} style={{ left: 134, top: 530, font: `800 86px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>cái trần</Pop>
        <Pop at={4} style={{ left: 1390, top: 480, width: 430, font: `800 66px/1.12 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink2 }}>dữ liệu lớn thành ngôi nhà</Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 6) - 2}>
        <So at={s(b, 2)} n={1}>Thủ công, tốn công</So>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M960 560 L760 852 M960 560 L1160 852" stroke="#78716C" strokeWidth={26} strokeLinecap="round" /><circle cx={960} cy={560} r={278} fill="#fff" opacity={0.7} /><g transform={`rotate(${quay} 960 560)`}><circle cx={960} cy={560} r={278} fill="none" stroke="#A8A29E" strokeWidth={30} />{Array.from({ length: 18 }, (_, i) => <path key={i} d="M960 282 V312" stroke="#57534E" strokeWidth={14} transform={`rotate(${i * 20} 960 560)`} />)}</g></svg>
        <div style={{ position: "absolute", left: 0, top: 0 }}><Pop at={s(b, 2) + 3} kieu="moc" style={{ left: 780, top: 440 }}><Pe size={360} shirt={SKY} look="bob" mood="worried" doi={[[s(b, 4, 1.4), "sick"]]} walk={(f - s(b, 2)) * 0.9} /></Pop></div>
        {(["copy", "dán", "VLOOKUP"] as const).map((t, i) => { const at = w(b, 4, ["copy", "dán", "vlookup"][i]), a = ((quay - (w(b, 4, "copy") - s(b, 2)) * 2.1 + i * 120 - 20) * Math.PI) / 180, k = swing(f, at, 10, 160); return f < at ? null : <div key={t} style={{ position: "absolute", left: 960 + Math.sin(a) * 285 - 150, top: 560 - Math.cos(a) * 285 - 46, width: 300, textAlign: "center", transform: `scale(${Math.max(0, k)})`, zIndex: 4 }}><span style={{ display: "inline-block", background: [SKY, EMERALD, ROSE][i], color: "#fff", borderRadius: 20, padding: "10px 28px", font: `800 54px ${DISPLAY}`, letterSpacing: "-.02em", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.16)" }}>{t}</span></div>; })}
        <Pop at={s(b, 4)} style={{ left: 130, top: 470, width: 440, font: `800 80px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink2 }}>tháng nào cũng quay</Pop>
        <Pop at={s(b, 5)} kieu="roi" style={{ left: 1420, top: 400 }}><DongHo size={330} gio={11} /></Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 10) - 2}>
        <So at={s(b, 6)} n={2}>Báo cáo luôn trễ</So>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={-40} y={712} width={2000} height={140} fill="#6B6560" /><rect x={-40} y={712} width={2000} height={12} fill="#fff" opacity={0.25} />{Array.from({ length: 13 }, (_, i) => { const x = ((i * 170 - lan) % 2210 + 2210) % 2210 - 160; return <rect key={i} x={x} y={778} width={92} height={12} rx={4} fill="#fff" />; })}</svg>
        {[0, 1, 2].map((i) => { const x = ((i * 740 + 400 - lan) % 2220 + 2220) % 2220 - 260; return <div key={i} style={{ position: "absolute", left: 0, top: 462, transform: `translateX(${x}px)` }}><Cay h={256} loai={i % 3} /></div>; })}
        <div style={{ position: "absolute", left: 250, top: 520 }}><Pop at={s(b, 6)} kieu="roi" style={{ position: "relative" }}><Car w={560} color={SKY} lan={lan} /></Pop></div>
        <Pop at={s(b, 8)} style={{ left: 280, top: 300, font: `800 66px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad }}>Số xong, chuyện đã qua</Pop>
        <Pop at={s(b, 9)} kieu="treo" style={{ left: 1000, top: 130 }}><div style={{ position: "relative", marginTop: 90 }}><div style={{ position: "absolute", left: 380, top: -100, width: 40, height: 120, background: "#292524", borderRadius: 10 }} /><RearMirror w={800} /><div style={{ position: "absolute", left: 0, right: 0, top: 96, textAlign: "center", font: `800 88px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#7C2D12" }}>tháng trước</div></div></Pop>
      </Phase>
      <Phase from={s(b, 10)} to={s(b, 15) - 2}>
        <So at={s(b, 10)} n={3}>Dễ sai, nhiều phiên bản</So>
        <Pop at={s(b, 11)} kieu="roi" style={{ left: 760, top: 290 }}><To w={400} h={330} ten="cùng một file" cot={2} hang={4} size={44} o={(i) => <div style={{ width: "76%", height: 18, borderRadius: 9, background: "#E7E5E4" }} />} /></Pop>
        <Ng at={w(b, 12, "sales")} x={130} y={520} size={330} shirt={SKY} look="short" tie mood="worried" /><Ng at={w(b, 12, "kế")} x={1460} y={520} size={330} shirt={EMERALD} look="bun" mood="worried" /><Ng at={w(b, 13, "ba")} x={795} y={560} size={290} shirt={AMBER} look="curly" mood="worried" />
        <Bong at={w(b, 12, "một")} x={180} y={330} size={92} c={SKY}>1,2 tỷ</Bong><Bong at={w(b, 12, "không")} x={1330} y={330} size={92} c={EMERALD} duoi="phai">1,08 tỷ</Bong><Bong at={w(b, 13, "ba") + 6} x={1060} y={620} size={80} c={AMBER}>???</Bong>
        <div style={{ opacity: muot(f, s(b, 14), s(b, 14) + 10, 0, 1), position: "absolute", left: 500, top: 640 }}><Pop at={s(b, 14)} kieu="roi" style={{ position: "relative" }}><Coi size={232} /></Pop></div>
        <Pop at={w(b, 14, "không")} style={{ left: 436, width: 360, textAlign: "center", top: 530, font: `800 60px/1.02 ${DISPLAY}`, letterSpacing: "-.03em", color: SLATE }}>sai mà<br />vẫn im re</Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 15)}>
        <So at={s(b, 15)} n={4}>Một người gánh tất</So>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${sut * 206}px) rotate(${sut * 1.6}deg)`, transformOrigin: "50% 60%" }}>
          {[SKY, EMERALD, AMBER, ROSE, SLATE].map((c, i) => <Ng key={c} at={s(b, 16) + i * 4} x={330 + i * 250} y={278} size={250} shirt={c} mood="neutral" doi={[[mu, "worried"]]} />)}
          <Pop at={s(b, 15) + 4} kieu="xoay" style={{ left: 260, top: 520 }}><div style={{ width: 1400, height: 92, borderRadius: 18, background: SHEET, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.18), inset 0 8px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", color: "#fff", font: `800 56px ${DISPLAY}`, letterSpacing: "-.02em" }}>cái file thần thánh</div></Pop>
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${di * 1240}px)`, opacity: muot(f, nghi + 18, nghi + 28, 1, 0) }}><Pop at={s(b, 16)} kieu="moc" style={{ left: 800, top: 548 }}><Pe size={310} shirt={C.acc} look="glasses" mood="worried" doi={[[nghi - 4, "sick"]]} walk={di * 60} /></Pop></div>
        <Pop at={w(b, 17, "chỉ")} style={{ left: 150, top: 690, width: 600, textAlign: "center", font: `800 62px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", opacity: 1 }}><span style={{ opacity: muot(f, mu - 10, mu - 2, 1, 0) }}>Chỉ một người<br />hiểu công thức</span></Pop>
        <Pop at={nghi} style={{ left: 1200, top: 690, width: 600, textAlign: "center", font: `800 72px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad }}><span style={{ opacity: muot(f, mu - 10, mu - 2, 1, 0) }}>nghỉ một hôm</span></Pop>
        <div style={{ position: "absolute", left: 100, top: 108, width: 1720, height: 744, borderRadius: 26, background: "#111827", opacity: 0.8 * muot(f, mu + 4, mu + 16, 0, 1), zIndex: 6 }} />
        <Pop at={mu + 8} style={{ left: 100, width: 1720, top: 330, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff", zIndex: 7 }}>Cả công ty mù</Pop>
        <Dat y={852} />
      </Phase>
    </>
  );
};

/* ---------- 04. Một cái cây bốn cành héo, cùng một gốc ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame();
  const re = muot(f, s(b, 2), s(b, 2) + 24, 0, 1), xep = s(b, 6), K = 12;
  const CANH = [["copy tay", "copy", 110, 210], ["báo cáo trễ", "báo", 530, 116], ["ba người ba số", "ba", 975, 116], ["một người gánh", "một", 1400, 210]] as const;
  const HOI = [["đo cái gì?", "đo", 240, SKY], ["ngữ cảnh nào?", "ngữ", 640, C.acc], ["ai được sửa?", "sửa", 1060, EMERALD], ["ai được xem?", "xem", 1440, "#B45309"]] as const;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>
          <rect x={100} y={590} width={1720} height={262} rx={0} fill="#8B5E3C" /><rect x={100} y={590} width={1720} height={18} fill="#4FA66A" /><path d="M100 700 Q600 680 1000 706 T1820 696 V852 H100Z" fill="#6F4529" />
          {[[310, 300], [730, 206], [1175, 206], [1600, 300]].map(([x, y], i) => <path key={i} d={`M960 500 C960 ${420 - (i % 3) * 10} ${x} 460 ${x} ${y}`} fill="none" stroke="#8A5A34" strokeWidth={30} strokeLinecap="round" />)}
          <path d="M920 600 Q936 520 930 440 H990 Q984 520 1004 600Z" fill="#8A5A34" /><path d="M966 440 H990 Q984 520 1004 600 H970Z" fill="#1C1008" opacity={0.18} />
          {[["M960 600 V800", 34], ["M950 620 C900 700 700 690 420 720", 20], ["M955 640 C900 740 840 750 760 800", 18], ["M970 620 C1020 700 1220 690 1520 720", 20], ["M965 640 C1020 740 1090 750 1180 800", 18]].map(([d, n], i) => <path key={i} d={d as string} fill="none" stroke="#D9A066" strokeWidth={n as number} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - re} opacity={re > 0 ? 1 : 0} />)}
        </svg>
        {CANH.map(([t, k, x, y], i) => <Pop key={t} at={w(b, 1, k)} kieu="roi" style={{ left: x, top: y, zIndex: 3 }}><div style={{ width: 400, height: 170, borderRadius: "90px 90px 90px 24px", background: ["#C99A3B", "#B98A2F", "#C99A3B", "#B98A2F"][i], boxShadow: "inset -26px -18px 0 rgba(28,16,8,.13), inset 14px 12px 0 rgba(255,255,255,.22)", display: "grid", placeItems: "center", font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff", transform: `rotate(${Math.sin(f / 26 + i) * 1.2}deg)` }}>{t}</div></Pop>)}
        <div style={{ opacity: muot(f, s(b, 1) - 9, s(b, 1) - 1, 1, 0) }}><Pop at={2} kieu="roi" style={{ left: 170, top: 290 }}><Icon name="sheet" size={290} /></Pop><Dau at={w(b, 0, "lỗi")} x={1080} y={360} size={100} c="#047857" goc={-6}>không phải lỗi</Dau></div>
        <div style={{ opacity: muot(f, s(b, 4) - 8, s(b, 4), 1, 0) }}><Pop at={s(b, 2, 0.6)} style={{ left: 1080, top: 712, font: `800 100px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#FDE68A", whiteSpace: "nowrap" }}>cùng một gốc</Pop><Pop at={s(b, 3)} style={{ left: 170, top: 712, font: `800 100px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff" }}>quên hỏi</Pop></div>
        {HOI.map(([t, k, x, c], i) => <Pop key={t} at={w(b, 4, k)} kieu="xoay" style={{ left: x - 60, top: i % 2 ? 640 : 742, zIndex: 4 }}><span style={{ display: "inline-block", background: "#fff", border: `7px solid ${c}`, borderRadius: 24, padding: "12px 28px", font: `800 52px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: c, whiteSpace: "nowrap" }}>{t}</span></Pop>)}
      </Phase>
      <Phase from={s(b, 5)}>
        <Khi den={xep}><Title at={s(b, 5)} top={122} size={84}>Không thiếu <Strike at={s(b, 5, 1.2)}>công thức xịn</Strike></Title></Khi>
        <Khi tu={xep} den={s(b, 7)}><Title at={xep} top={122} size={92}>Thiếu <Acc>cấu trúc</Acc></Title></Khi>
        {f >= s(b, 7) && <Title at={s(b, 7)} top={122} size={92}>Thiếu <Acc>cách tư duy</Acc></Title>}
        <Khi den={xep + 4}><Pop at={s(b, 5) + 8} kieu="xoay" style={{ left: 1010, top: 330 }}><div style={{ width: 720, height: 330, borderRadius: 34, background: "#fff", border: `10px solid ${AMBER}`, boxSizing: "border-box", boxShadow: "0 24px 40px -20px rgba(0,0,0,.35)", display: "grid", placeItems: "center", alignContent: "center", gap: 14 }}><div style={{ font: `italic 800 150px/1 ${DISPLAY}`, color: "#B45309", letterSpacing: "-.04em" }}>fx</div><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink2 }}>=CÔNG THỨC XỊN HƠN</div></div></Pop></Khi>
        <Ban2 at={s(b, 7)} x={220} y={420} size={430} mood="happy" /><Pop at={s(b, 7) + 5} kieu="moc" style={{ left: 600, top: 300 }}><Den size={250} on={ti(f, s(b, 7) + 14)} /></Pop>
        <div style={{ position: "absolute", left: 950, top: 262, opacity: muot(f, xep - 4, xep + 10, 0, 1) }}><KeKho cot={4} hang={3} o={205} cao={190} /></div>
        {Array.from({ length: K }, (_, i) => { const c = [SKY, EMERALD, AMBER, ROSE][i % 4], k = muot(f, xep + 6 + i * 2.4, xep + 24 + i * 2.4, 0, 1), x0 = 130 + ((i * 211) % 620), y0 = 700 - (i % 4) * 96 + ((i * 37) % 20), hang = i % 4, x1 = 962 + hang * 205 + 28, y1 = 262 + Math.floor(i / 4) * 190 + 70, at = s(b, 5) + i * 2; return <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: muot(f, at, at + 4, 0, 1), transform: `translate(${x0 + (x1 - x0) * k}px, ${y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 130 - nay(f, at, 10) * 300}px) rotate(${(1 - k) * (((i * 53) % 50) - 25)}deg)` }}><Thung size={150} c={c} /></div>; })}
        <Dat y={852} />
      </Phase>
    </>
  );
};

/* ---------- 05. Semanio (beat sản phẩm có sẵn trong voice): giữ nguyên cảnh cũ ---------- */
const BigCu: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
/** phép phóng cố định của cảnh sản phẩm giữ nguyên (trước nằm trong fit.json) */
const Vua: React.FC<{ x: [number, number, number]; children: React.ReactNode }> = ({ x: [k, tx, ty], children }) => <div style={{ position: "absolute", inset: 0, transform: `translate(${tx}px, ${ty}px) scale(${k})`, transformOrigin: "0 0" }}>{children}</div>;
/** xe đẩy hai bánh, bánh quay theo quãng */
const Di3: React.FC<{ x: number; di: number; children: React.ReactNode }> = ({ x, di, children }) => <div style={{ position: "absolute", left: 0, top: 480, transform: `translateX(${x}px)` }}><svg width={680} height={380} viewBox="0 0 680 380" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M8 250 L-60 110 H-96" fill="none" stroke="#64748B" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /><rect x={0} y={228} width={620} height={64} rx={16} fill="#B4692E" /><rect x={0} y={270} width={620} height={22} rx={11} fill="#1C1008" opacity={0.18} />{[120, 500].map((c) => <g key={c} transform={`rotate(${(di / 52) * 57.3} ${c} 320)`}><circle cx={c} cy={320} r={52} fill="#292524" /><circle cx={c} cy={320} r={32} fill="#CBD5E1" /><path d={`M${c - 28} 320 h56 M${c} 292 v56`} stroke="#64748B" strokeWidth={8} /></g>)}</svg>{children}</div>;
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame();
  const di = muot(f, s(b, 6) + 14, s(b, 7) + 6, 0, 570);
  const TRAN = [["copy tay", SKY], ["báo cáo trễ", "#D97706"], ["ba người, ba số", ROSE], ["một người gánh", SHEET]] as const;
  const moc = TRAN.map((_, i) => s(b, 7, 0.8) + i * 14), Y = TRAN.map((_, i) => 700 - i * 158), k = moc.reduce((a, m, i) => a + (i ? muot(f, m - 9, m + 3, 0, 1) : 0), 0), ty = 755 - 158 * k;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Vua x={[1.5, -480.0, -236.8]}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Đi đúng từ chỗ đau này</Tag></Pop>
        </div>
        </Vua>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Vua x={[1.236, -226.5, -181.4]}>
        <Pop at={s(b, 1)} style={{ left: 220, top: 330, width: 520 }}><Card style={{ padding: 40, textAlign: "center" }}><Icon name="sheet" size={96} color={SHEET} /><div style={{ font: `700 40px ${FONT}` }}>Google Sheets</div><div style={{ font: `500 26px ${FONT}`, color: C.ok, marginTop: 10 }}>✓ vẫn dùng tiếp</div></Card></Pop>
        <Arrow at={s(b, 2)} x={760} y={450} w={380} color={C.acc} />
        <Pop at={s(b, 2)} style={{ left: 790, top: 380, width: 320, textAlign: "center", font: `600 26px ${FONT}`, color: C.accInk }}>cánh cửa vào</Pop>
        <Pop at={s(b, 2, 0.6)} style={{ left: 1180, top: 330, width: 520 }}><Card style={{ padding: 40, textAlign: "center", borderColor: "#D9C8F2", background: "#FBF8FF", font: `800 56px ${DISPLAY}` }}><ProductLogo size={56} /></Card></Pop>
        <Pop at={s(b, 2, 1.2)} style={{ left: 0, right: 0, top: 660, textAlign: "center", font: `600 38px ${FONT}` }}>Cánh cửa vào, <Strike at={s(b, 2, 1.8)}>không phải cái trần</Strike></Pop>
        </Vua>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Vua x={[1.24, -230.4, -76]}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `500 38px ${FONT}`, color: C.ink2 }}>Ý tưởng gọn thôi:</Pop>
        <Pop at={s(b, 4)} style={{ left: 560, top: 230, width: 800 }}>
          <Card style={{ padding: 36, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
            <div style={{ font: `700 40px ${FONT}`, color: C.accInk }}>◆ Doanh thu</div>
            <div style={{ font: `500 28px ${FONT}`, color: C.ink2, marginTop: 8 }}>Định nghĩa đúng một lần, ở một chỗ</div>
          </Card>
        </Pop>
        {[["bạn", "Bạn", SKY], ["kế", "Kế toán", EMERALD], ["sếp", "Sếp", AMBER]].map(([k, t, c], i) => (
          <Pop key={k} at={w(b, 5, k)} style={{ left: 300 + i * 460, top: 520, width: 400 }}>
            <Card style={{ padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}><Chip color={c}>{t}</Chip><span style={{ font: `800 46px ${FONT}` }}>1,08 tỷ</span></Card>
          </Pop>
        ))}
        <Pop at={w(b, 5, "cùng")} style={{ left: 0, right: 0, top: 700, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>✓ Ai hỏi cũng ra cùng một con số · số minh hoạ</Tag></Pop>
        </Vua>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 7) - 2}>
        <Title at={s(b, 6)} top={122} size={92}>Để dành <Acc>mấy video sau</Acc></Title>
        <Minh at={s(b, 6)} x={130} y={400} size={450} mood="happy" />
        <Di3 x={600 + di} di={di}>{[SKY, AMBER, ROSE].map((m, i) => <div key={m} style={{ position: "absolute", left: 20 + i * 190, top: i === 1 ? -20 : 14, width: 176, height: i === 1 ? 250 : 216, borderRadius: 22, background: m, boxShadow: "inset 0 -16px 0 rgba(28,16,8,.17), inset 0 8px 0 rgba(255,255,255,.32)", display: "grid", placeItems: "center" }}><svg width={90} height={90} viewBox="0 0 90 90"><path d="M20 8 L80 45 L20 82Z" fill="#fff" stroke="#fff" strokeWidth={8} strokeLinejoin="round" /></svg></div>)}</Di3>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 7)}>
        <Pop at={s(b, 7)} style={{ left: 110, top: 130, width: 700, font: `800 104px/1.04 ${DISPLAY}`, letterSpacing: "-.05em" }}>Hôm nay:<br /><Acc>bốn cái trần</Acc></Pop>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M566 668 L890 ${ty - 90} H1800 V${ty + 90} H890Z`} fill="#FDE68A" opacity={0.62 * ti(f, s(b, 7) + 14)} /></svg>
        {TRAN.map(([t, c], i) => { const sang = ti(f, moc[i] - 2, 10); return <Pop key={t} at={s(b, 7) + 3 + i * 3} kieu="quet" style={{ left: 900, top: Y[i], zIndex: 2 }}><div style={{ position: "relative", width: 900, height: 110 }}>{["#A8A29E", c].map((m, n) => <div key={m} style={{ position: "absolute", inset: 0, opacity: n ? sang : 1, borderRadius: 14, background: m, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.2), inset 0 7px 0 rgba(255,255,255,.3)" }} />)}<div style={{ position: "relative", opacity: sang, textAlign: "center", font: `800 74px/100px ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff", whiteSpace: "nowrap" }}>{t}</div></div></Pop>; })}
        <Minh at={s(b, 7)} x={120} y={430} size={420} mood="neutral" doi={[[moc[3], "happy"]]} />
        <Pop at={s(b, 7) + 6} kieu="moc" style={{ left: 440, top: 610, zIndex: 3 }}><div style={{ transform: `rotate(${-6 - k * 9}deg)`, transformOrigin: "30px 60px" }}><svg width={170} height={120} viewBox="0 0 170 120"><rect x={0} y={36} width={104} height={48} rx={14} fill="#334155" /><path d="M100 30 L150 10 V110 L100 90Z" fill="#475569" /><rect x={146} y={6} width={16} height={108} rx={8} fill="#FDE68A" /><rect x={36} y={28} width={30} height={12} rx={6} fill="#EF4444" /><path d="M10 46 H92" stroke="#fff" strokeWidth={6} opacity={0.3} strokeLinecap="round" /></svg></div></Pop>
        <Dat y={852} />
      </Phase>
    </>
  );
};

/* ---------- 06. Cây lớn chọc thủng trần + outro ---------- */
const B06: React.FC = () => {
  const b = "06", f = useCurrentFrame();
  const lon = muot(f, s(b, 2) + 6, s(b, 2) + 40, 0.3, 0.48) + muot(f, s(b, 3), w(b, 3, "đụng"), 0, 0.14) + muot(f, s(b, 4) + 8, s(b, 4) + 40, 0, 0.32), va = w(b, 3, "đụng"), no = s(b, 4) + 14;
  const rung = f > va && f < va + 20 ? Math.sin((f - va) * 1.4) * 5 * (1 - (f - va) / 20) : 0, H = 640 * lon, vo = muot(f, no, no + 26, 0, 1);
  const bo = muot(f, w(b, 5, "dao"), w(b, 5, "dao") + 24, 0, 1), gi = muot(f, s(b, 6) - 6, s(b, 6) + 16, 500, 0);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Minh at={0} x={150} y={340} size={510} mood="happy" />
        {(["key", "scissors", "wrench"] as const).map((n, i) => <Pop key={n} at={w(b, 1, "mẹo") + i * 6} kieu="roi" style={{ left: 920 + i * 240, top: 262 + (i % 2) * 30 }}><div style={{ transform: `rotate(${[-18, 6, 20][i]}deg)` }}><Icon name={n} size={250} /></div></Pop>)}
        <Pop at={3} kieu="moc" style={{ left: 880, top: 460 }}><svg width={800} height={390} viewBox="0 0 800 390"><rect x={0} y={40} width={800} height={350} rx={26} fill={SHEET} /><rect x={0} y={40} width={800} height={70} rx={26} fill="#fff" opacity={0.2} /><path d="M0 310 H800 V364 a26 26 0 0 1 -26 26 H26 a26 26 0 0 1 -26 -26Z" fill="#1C1008" opacity={0.15} /><rect x={350} y={86} width={100} height={64} rx={12} fill="#FDE68A" /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", font: `800 78px/1.05 ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff" }}>mẹo Google Sheets</div></Pop>
        <Dau at={w(b, 1, "đúng")} x={330} y={190} size={92} c="#047857" goc={-6}>Vẫn dùng tốt</Dau>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: i ? 1090 : 100, top: 262 + (i ? 0 : 0), width: i ? 730 : 730, height: 46, background: "#78716C", borderRadius: 6, boxShadow: "inset 0 -13px 0 rgba(0,0,0,.2)", transform: `translateY(${rung}px)`, opacity: muot(f, s(b, 3) - 4, s(b, 3) + 6, 0, 1) }} />)}
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 830 + i * 87, top: 262, width: 88, height: 46, background: "#78716C", boxShadow: "inset 0 -13px 0 rgba(0,0,0,.2)", opacity: muot(f, s(b, 3) - 4, s(b, 3) + 6, 0, 1) * (1 - muot(f, no + 34, no + 44, 0, 1)), transform: `translate(${(i - 1) * 260 * vo}px, ${rung - Math.sin(vo * Math.PI * 0.7) * 110 + vo * vo * 640}px) rotate(${(i - 1) * 160 * vo + vo * 40}deg)` }} />)}
        <div style={{ position: "absolute", left: 960 - H * 0.375, top: 706 - H, transformOrigin: "50% 100%" }}><Cay h={Math.max(10, H)} loai={1} gio={Math.sin(f / 20) * 1.2} /></div>
        <Pop at={s(b, 2)} kieu="moc" style={{ left: 760, top: 640 }}><svg width={400} height={212} viewBox="0 0 400 212"><path d="M40 40 H360 L326 212 H74Z" fill={SHEET} /><path d="M280 40 H360 L326 212 H250Z" fill="#1C1008" opacity={0.15} /><rect x={16} y={0} width={368} height={60} rx={14} fill={SHEET} /><rect x={16} y={0} width={368} height={18} rx={9} fill="#fff" opacity={0.3} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 92, textAlign: "center", font: `800 74px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff" }}>Sheets</div></Pop>
        <Pop at={w(b, 2, "điểm")} style={{ left: 130, top: 640, width: 590, font: `800 80px/1.08 ${DISPLAY}`, letterSpacing: "-.03em", color: SHEET }}>Khởi đầu<br />hoàn hảo</Pop>
        <Pop at={va} style={{ left: 1210, top: 350, width: 600, font: `800 88px/1.08 ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad }}>Đụng trần</Pop>
        <Pop at={w(b, 4, "tin")} style={{ left: 1210, top: 470, width: 600, font: `800 88px/1.08 ${DISPLAY}`, letterSpacing: "-.03em", color: "#047857" }}>là tin vui:<br />bạn đang lớn</Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <div style={{ opacity: 1 - 0.72 * bo, position: "absolute", left: 90, top: 320, transform: `translateX(${gi}px) rotate(${-6 * bo}deg)`, transformOrigin: "50% 100%" }}><Pop at={s(b, 5)} kieu="roi" style={{ position: "relative" }}><Dao mo={[1, 1, 1, 1, 1]} w={740} /></Pop></div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${gi}px)` }}><Pop at={s(b, 5) + 4} style={{ left: 60, top: 150, width: 800, textAlign: "center", font: `800 92px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink2 }}><Strike at={w(b, 5, "dao")}>con dao to hơn</Strike></Pop></div>
        <Ng at={s(b, 6)} x={1080} y={420} size={430} shirt={SKY} look="bob" mood="happy" />
        <Pop at={s(b, 6) + 6} kieu="roi" style={{ left: 1420, top: 330 }}><div style={{ transform: `translateY(${Math.sin(f / 14) * 8}px)` }}><Icon name="brain" size={340} /></div></Pop>
        <Pop at={w(b, 6, "tư")} style={{ left: 1000, top: 150, width: 820, textAlign: "center", font: `800 92px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc }}>cách tư duy mới</Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 7)}>
        <OutroCard at={s(b, 7)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Google Sheets" },
  "02": { S: B02, tag: "Nghịch lý" },
  "03": { S: B03, tag: "Bốn cái trần" },
  "04": { S: B04 },
  "05": { S: B05, brand: (f) => (f < s("05", 6) ? "semanio" : "lab") },
  "06": { S: B06 },
};
const LV = makeLongVideo(TM, BEATS, SCENES, FIX);
export const TOTAL_SHEETS = LV.total;
export const LongGoogleSheets = LV.Video;
void Big;
