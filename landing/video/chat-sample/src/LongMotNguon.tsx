import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, Chip, LogoMark, useSpring, fadeUp, UserBubble, Assistant, useTyped } from "./kit";
import { BRAND } from "./brand";
import { Icon, Person } from "./illus";
import { XeTai } from "./hinh";
import { Bong, Dat, Dau, Den, Di, KeKho, Lac, Lup, Nguoi, Roi, Sach, Ten, Thung, ThungRac } from "./vat";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Swap, Words, Note, Strike, muot, swing,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, Est,
} from "./longkit";
import { pha, Tan, ti, Khi } from "./mem";
import TJ from "../../videos/mot-nguon-su-that/timings.json";
import BJ from "../../videos/mot-nguon-su-that/beats.json";
import EST05b from "./est/mot-nguon-su-that-05b.json";

/* BẢN DÀI "Một nguồn sự thật" (blog kt-009), dựng theo voice thật.
   - Thời lượng mỗi beat = beats.json; mọi hiệu ứng neo vào giây bắt đầu của câu trong timings.json.
   - Style v4: kiến thức trước (dấu kênh Tuấn LA Lab), Semanio chỉ xuất hiện ở ví dụ cuối beat 05 + một dòng ở outro.
   - Nhịp hai pha: bung ~300ms rồi giữ trong lúc voice giải thích; camera trôi 15px.
   - Không có file audio trong repo: render mặc định là bản câm có phụ đề. Có audio thì --props='{"audio":true}' (xem README).
   Con số theo đúng lời thoại (4,2 / 3,8 / 4,5 tỷ); số mới thêm (3,9 · 4,1 tỷ) là minh hoạ. */
/* beat 05b (giới thiệu sản phẩm) chưa thu voice: timings ước lượng cho tới khi có voice thật */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "mot-nguon-su-that", [{ est: EST05b as Est, after: "05" }]);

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

const Tich: React.FC<{ size?: number }> = ({ size = 92 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={46} fill={EMERALD} stroke="#fff" strokeWidth={7} /><path d="M28 52 L44 68 L73 35" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;
const PB = [{ ten: "Sales", c: SKY, v: 4.2, look: "short" }, { ten: "Finance", c: EMERALD, v: 3.8, look: "bun" }, { ten: "Marketing", c: AMBER, v: 4.5, look: "curly" }] as const;
const ty = (v: number) => `${v.toFixed(1).replace(".", ",")} tỷ`;
/** tấm số: viền trên theo màu phòng */
const The: React.FC<{ c: string; w?: number; size?: number; children: React.ReactNode }> = ({ c, w: W = 270, size = 84, children }) => <div style={{ width: W, boxSizing: "border-box", background: "#fff", borderRadius: 18, border: "3px solid #D6D3D1", borderTop: `16px solid ${c}`, textAlign: "center", padding: `${size * 0.16}px 0 ${size * 0.2}px`, font: `800 ${size}px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink, boxShadow: "0 14px 30px -16px rgba(0,0,0,.35)" }}>{children}</div>;
/** màn hình máy tính */
const Man: React.FC<{ w?: number; h?: number; children?: React.ReactNode }> = ({ w: W = 420, h: H = 230, children }) => <div style={{ position: "relative", width: W, height: H + 46 }}><div style={{ position: "absolute", left: W / 2 - 34, top: H - 4, width: 68, height: 40, background: "#94A3B8" }} /><div style={{ position: "absolute", left: W / 2 - 90, top: H + 32, width: 180, height: 14, borderRadius: 7, background: "#64748B" }} /><div style={{ position: "absolute", inset: 0, height: H, boxSizing: "border-box", background: "#fff", border: "14px solid #334155", borderRadius: 20, overflow: "hidden" }}>{children}</div></div>;

/* ---------- 00. Phiên toà: bục cao đúng bằng con số ---------- */
const DAT0 = 836, PX0 = 84;
/** búa gỗ: gõ xuống ở từng mốc trong `go`, giữa hai lần thì giơ lên */
const Bua: React.FC<{ go: number[] }> = ({ go }) => {
  const f = useCurrentFrame(); let a = -48, toe = 0;
  go.forEach((h, i) => { const cuoi = i === go.length - 1; if (f >= h - 5 && f < h) a = -48 * (1 - Math.pow((f - h + 5) / 5, 2)); else if (f >= h && (cuoi || f < h + 12)) { a = cuoi ? 0 : -48 * muot(f, h + 2, h + 12, 0, 1); } if (f >= h && f < h + 16) toe = muot(f, h - 1, h + 3, 0, 1) * muot(f, h + 5, h + 16, 1, 0); });
  return <svg width={360} height={300} viewBox="0 0 360 300" style={{ display: "block", overflow: "visible" }}><rect x={206} y={268} width={150} height={26} rx={8} fill="#7C4A1E" /><rect x={206} y={268} width={150} height={8} rx={4} fill="#fff" opacity={0.25} />{toe > 0 && [-1, 0, 1].map((k) => <path key={k} d={`M${281 + k * 92} ${246 - (k ? 0 : 60)} l${k * 34} ${k ? -22 : -34}`} stroke={AMBER} strokeWidth={10} strokeLinecap="round" opacity={toe} />)}<g transform={`rotate(${a} 20 206)`}><rect x={14} y={194} width={230} height={24} rx={12} fill="#B9753A" /><rect x={14} y={194} width={230} height={8} rx={4} fill="#fff" opacity={0.28} /><rect x={236} y={146} width={90} height={120} rx={14} fill="#8A4B1F" /><rect x={300} y={146} width={26} height={120} rx={12} fill="#1C1008" opacity={0.18} /><rect x={230} y={160} width={102} height={16} rx={6} fill="#F0B45A" /><rect x={230} y={236} width={102} height={16} rx={6} fill="#F0B45A" /></g></svg>;
};
const Buc: React.FC<{ i: number; at: number; ok: number; x: number; lo: number }> = ({ i, at, ok, x, lo }) => {
  const f = useCurrentFrame(), p = PB[i], cao = p.v * PX0, k = swing(f, at, 11, 100), h = 92 + (cao - 92) * k;
  return <div style={{ position: "absolute", left: x, top: 0, width: 330, height: DAT0, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: DAT0 - cao, transform: `translateY(${cao - h}px)` }}>
    <div style={{ position: "absolute", left: 25, top: -272 }}><Mat size={280} shirt={p.c} look={p.look} moc={[[lo, "worried"], [ok, "happy"]]} /></div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 330, height: cao + 60, background: "#B9753A", borderRadius: "14px 14px 0 0" }}><div style={{ position: "absolute", left: -0, right: 0, top: 0, height: 22, background: "#8A4B1F", borderRadius: "14px 14px 0 0" }} /><div style={{ position: "absolute", right: 0, top: 22, bottom: 0, width: 34, background: "#1C1008", opacity: 0.12 }} /><div style={{ position: "absolute", left: 24, right: 46, top: 38, font: `700 42px ${DISPLAY}`, color: "#FFF4E3" }}>{p.ten}</div><Pop at={at + 5} style={{ left: 20, top: 104 }}><The c={p.c} w={280} size={86}>{ty(p.v)}</The></Pop>{f >= ok && <Pop at={ok} style={{ right: 6, top: 82 }}><Tich size={84} /></Pop>}</div>
  </div></div>;
};
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), toa = w(b, 6, "phiên"), ok = w(b, 7, "chẳng"), go = [toa, w(b, 6, "xử"), w(b, 6, "đứa")];
  const giat = go.reduce((a, h) => (f >= h && f < h + 14 ? Math.sin(((f - h) / 14) * Math.PI) * 5 : a), 0);
  const t8 = s(b, 8), dong = w(b, 8, "chỗ") + 6, bat = w(b, 8, "hiểu") - 4, mo = f < bat ? muot(f, dong, dong + 14, 1, 0) : swing(f, bat, 9, 150);
  return (
    <>
      <Phase from={0} to={t8 - 2}>
        <Dat y={DAT0} />
        <Ng at={0} x={150} y={278} size={330} shirt={C.ink2} look="glasses" tie moc={[[toa, "blank"], [ok, "neutral"]]} />
        {f >= toa - 10 && f < ok + 40 && <div style={{ opacity: muot(f, ok + 24, ok + 38, 1, 0) }}><Roi at={toa - 10} x={222} y={286} cao={330} d={10} z={2}><svg width={186} height={176} viewBox="0 0 186 176"><path d="M20 152 Q-4 60 40 28 Q94 -8 148 28 Q190 60 166 152 Q160 172 142 160 Q134 80 128 62 Q92 44 58 62 Q52 80 44 160 Q26 172 20 152Z" fill="#F5F1EA" />{[[24, 60], [18, 96], [22, 132], [162, 60], [168, 96], [164, 132], [60, 30], [94, 20], [128, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill="none" stroke="#D3CABB" strokeWidth={6} />)}</svg></Roi></div>}
        <svg width={600} height={270} viewBox="0 0 600 270" style={{ position: "absolute", left: 110, top: DAT0 - 262, overflow: "visible" }}><rect x={20} y={20} width={560} height={242} fill="#8A4B1F" /><rect x={0} y={0} width={600} height={34} rx={10} fill="#B9753A" /><rect x={0} y={0} width={600} height={10} rx={5} fill="#fff" opacity={0.25} /><path d="M60 66 H270 V232 H60Z M320 66 H540 V232 H320Z" fill="#1C1008" opacity={0.16} /><rect x={546} y={34} width={34} height={228} fill="#1C1008" opacity={0.14} /></svg>
        <Pop at={toa - 6} kieu="roi" style={{ left: 330, top: DAT0 - 262 - 292, zIndex: 3 }}><Bua go={go} /></Pop>
        <div style={{ transform: `translateY(${-giat}px)` }}>{PB.map((p, i) => <Buc key={i} i={i} x={770 + i * 360} at={w(b, 2 + i, i === 1 ? "ba" : "bốn")} ok={ok + i * 6} lo={toa} />)}</div>
        <An den={s(b, 5, 0.4)}><Bong at={s(b, 1)} x={130} y={116} size={54} duoi="trai">Doanh thu tháng vừa rồi bao nhiêu?</Bong></An>
        <div style={{ position: "absolute", left: 130, top: 118, width: 1660, font: `800 80px/1.15 ${DISPLAY}`, letterSpacing: "-.03em" }}><Swap at={s(b, 5, 0.4)} steps={[[ok, <span style={{ color: C.ok }}>Chẳng ai sai cả</span>], [toa, <>Phiên toà: <Acc c={C.bad}>đứa nào sai?</Acc></>], [s(b, 5, 0.4), <>Ba con số, <Acc>một công ty</Acc></>]]} /></div>
        <Note top={862}>tình huống & số minh hoạ · bục cao đúng tỷ lệ con số</Note>
      </Phase>
      <Phase from={t8}>
        <Ng at={t8} x={130} y={440} size={400} shirt={C.ink2} look="glasses" tie mood="happy" moc={[[bat, "worried"]]} />
        <Dat y={DAT0} />
        {PB.map((p, i) => { const a = t8 + 10 + i * 9, vao = muot(f, a, a + 22, 0, 1), ra = f < bat ? 0 : swing(f, bat + i * 4, 9, 120), x0 = [640, 1010, 1400][i], x1 = 1010, x2 = [730, 1010, 1290][i], x = f < bat ? x0 + (x1 - x0) * vao : x1 + (x2 - x1) * ra, y = f < bat ? 170 + 390 * vao * vao : 560 - [404, 440, 404][i] * ra; return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${y}px) rotate(${f < bat ? 0 : [-9, 2, 9][i] * ra}deg)`, opacity: muot(f, t8, t8 + 8, 0, 1) }}><The c={p.c} w={320} size={104}>{ty(p.v)}</The></div>; })}
        <Moc at={t8 + 2} style={{ left: 850, top: DAT0 - 512 }}><Lac at={bat} goc={4} dai={30}><Thung size={640} mo={mo} nhan={<>Một chỗ</>} /></Lac></Moc>
        <Dau at={w(b, 8, "đắt")} x={880} y={700} size={82} goc={-5}>Hiểu lầm đắt nhất</Dau>
      </Phase>
    </>
  );
};

/* ---------- 01. Kho hay từ điển ---------- */
/** nhà kho mái tôn, cửa cuốn mở dần (mo 0..1). Khung 960x630 */
const KhoNha: React.FC<{ w?: number; mo?: number; chu?: React.ReactNode; children?: React.ReactNode }> = ({ w: W = 960, mo = 0, chu, children }) => { const z = W / 960; return (
  <div style={{ width: W, height: 630 * z }}><div style={{ position: "relative", width: 960, height: 630, transform: `scale(${z})`, transformOrigin: "0 0" }}>
    <svg width={960} height={630} viewBox="0 0 960 630" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={34} y={170} width={892} height={460} fill="#E8DCCB" />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={34 + i * 64} y={170} width={6} height={460} fill="#1C1008" opacity={0.05} />)}<path d="M780 170 H926 V630 H780Z" fill="#1C1008" opacity={0.08} /><path d="M480 0 L972 168 L960 208 L480 46 L0 208 L-12 168Z" fill="#7C5A43" /><path d="M480 46 L926 196 H34Z" fill="#D9C7B0" /><path d="M480 0 L-12 168 L-8 180 L480 14Z" fill="#fff" opacity={0.25} /><rect x={214} y={316} width={532} height={314} fill="#A8917A" /><rect x={230} y={332} width={500} height={298} fill="#3B322C" /></svg>
    <div style={{ position: "absolute", left: 230, top: 332, width: 500, height: 298, overflow: "hidden" }}>{children}<div style={{ position: "absolute", left: 0, top: 0, width: 500, height: 298, transform: `translateY(${-286 * mo}px)`, background: "repeating-linear-gradient(180deg,#B8C2CF 0 26px,#9AA6B5 26px 30px)", display: "grid", placeItems: "center", textAlign: "center", font: `800 56px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: "#1F2937" }}>{chu}</div></div>
  </div></div>); };
const BienTen: React.FC<{ w?: number }> = ({ w: W = 700 }) => <div style={{ width: W, height: 124, background: C.acc, borderRadius: 20, boxShadow: "inset 0 -14px 0 rgba(0,0,0,.16), 0 14px 30px -14px rgba(0,0,0,.4)", display: "grid", placeItems: "center", font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff", whiteSpace: "nowrap" }}>Một nguồn sự thật</div>;
const NGHIA = ["đã chốt", "đã thu", "đã giao", "đã xuất", "đặt trước"], AO5 = [SKY, EMERALD, AMBER, SLATE, ROSE], TOC5 = ["short", "bun", "curly", "glasses", "long"] as const;
const SACH = Array.from({ length: 3 }, (_, r) => { let x = 0; const ds: { x: number; w: number; h: number; c: string; n: number }[] = []; for (let i = 0; x < 1030; i++) { const W = 22 + ((i * 13 + r * 7) % 17); ds.push({ x, w: W, h: 84 + ((i * 29 + r * 11) % 34), c: ["#B45309", "#94A3B8", "#C8A27A", "#6B7F99", "#D6B98C", "#8C6A54"][(i * 5 + r) % 6], n: i }); x += W + 3; } return ds; });
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = w(b, 1, "kho"), t4 = s(b, 4), bay = w(b, 4, "mà"), t5 = s(b, 5), rot = s(b, 3), dich = muot(f, t4, t4 + 22, 0, -370), k = muot(f, bay, bay + 26, 0, 1);
  const lech = f < rot ? 0 : swing(f, rot, 5, 90) * 13 * (1 - k), td = s(b, 7), sang = muot(f, td, td + 14, 0, 1), dua = f < td ? Math.sin((f - t5) / 13) * 3 * Math.max(0, 1 - (f - t5) / 80) : Math.sin((f - td) / 9) * 9 * Math.max(0, 1 - (f - td) / 80);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <div style={{ transform: `translateX(${dich}px)` }}><Moc at={s(b, 1, 0.5)} style={{ left: 480, top: DAT0 - 630 }}><KhoNha mo={f < t4 ? muot(f, s(b, 2) - 12, s(b, 2) + 6, 0, 1) : muot(f, t4 + 4, t4 + 24, 1, 0)} chu={<>nơi dữ liệu<br />được lưu</>}><Pop at={w(b, 2, "một")} kieu="roi" style={{ left: 20, top: 66 }}><Icon name="db" size={230} color="#7C93B0" /></Pop><Pop at={w(b, 2, "file")} kieu="roi" style={{ left: 252, top: 66 }}><Icon name="sheet" size={230} /></Pop></KhoNha></Moc></div>
        <Pop at={bay - 14} kieu="roi" style={{ left: 1290, top: DAT0 - 560 }}><Sach size={444} c="#5B21B6" chu={58} ten={<>Từ<br />điển</>} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${610 + 552 * k}px, ${muot(f, t1 - 14, t1 + 10, 372, 356) - 218 * k - Math.sin(k * Math.PI) * 60}px) rotate(${lech}deg)`, transformOrigin: "30px 20px" }}><Pop at={0} kieu="treo" style={{ left: 0, top: 0 }}><BienTen /></Pop></div>
        <An den={t4 + 8}><Dau at={w(b, 3, "không")} x={690} y={640} size={104} goc={-7}>Không phải</Dau></An>
        <div style={{ position: "absolute", left: 0, right: 0, top: 118, textAlign: "center", font: `800 78px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", opacity: muot(f, t4 - 4, t4 + 8, 1, 0) }}><Words at={2}>Hiểu lầm nằm ngay ở <Acc c={C.bad}>cái tên</Acc></Words></div>
        <Chu at={w(b, 4, "định")} x={1512} y={DAT0 - 200} w={420} size={50} c="#fff">nơi dữ liệu<br />được định nghĩa</Chu>
      </Phase>
      <Phase from={t5}>
        <Dat y={DAT0} />
        <Moc at={t5} style={{ left: 110, top: 116 }}><div style={{ width: 1140, height: DAT0 - 116, position: "relative" }}>
          <svg width={1140} height={720} viewBox="0 0 1140 720" style={{ position: "absolute", overflow: "visible" }}><rect x={24} y={118} width={1092} height={602} fill="#F1E7D8" /><path d="M570 -4 L1150 104 V130 H-10 V104Z" fill="#8A6A50" /><path d="M570 -4 L-10 104 V112 L570 6Z" fill="#fff" opacity={0.3} /><rect x={24} y={118} width={26} height={602} fill="#C9B69C" /><rect x={1090} y={118} width={26} height={602} fill="#B7A286" />{[0, 1, 2].map((r) => <rect key={r} x={50} y={262 + r * 132} width={1040} height={13} fill="#A9825A" />)}</svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 42, textAlign: "center", font: `800 54px ${DISPLAY}`, color: "#fff", letterSpacing: "-.02em" }}>Thư viện</div>
          <svg width={1140} height={720} style={{ position: "absolute", left: 0, top: 0 }}>{SACH.map((ds, r) => ds.map((q) => { const a = s(b, 6) - 24 + (q.n + r * 9) * 0.9, kk = muot(f, a, a + 9, 0, 1); return kk <= 0 || q.x + q.w > 1034 ? null : <rect key={`${r}-${q.n}`} x={53 + q.x} y={262 + r * 132 - q.h - (1 - kk) * 60} width={q.w} height={q.h} rx={3} fill={q.c} opacity={kk * (1 - 0.35 * sang)} />; }))}</svg>
        </div></Moc>
        {AO5.map((c, i) => <React.Fragment key={c}><Nguoi at={w(b, 6, "nhưng") + i * 3} x={150 + i * 212} y={DAT0 - 206} size={206} shirt={c} look={TOC5[i]} /><Pop at={w(b, 6, "hiểu") + 4 + i * 8} style={{ left: 142 + i * 212, top: [470, 550][i % 2], width: 222, textAlign: "center", zIndex: 3 }}><span style={{ display: "inline-block", background: pha(f, td, "#ffffff", "#EDE4FB"), border: `5px solid ${c}`, borderRadius: 22, padding: "8px 18px", font: `800 42px ${DISPLAY}`, letterSpacing: "-.02em", whiteSpace: "nowrap" }}>{NGHIA[i]}</span></Pop></React.Fragment>)}
        <An den={w(b, 8, "chứ")}><Dau at={w(b, 6, "năm")} x={290} y={270} size={92} goc={-4}>5 sự thật, 1 toà nhà</Dau></An>
        {/* cuốn từ điển treo ngoài cửa */}
        <svg width={700} height={240} style={{ position: "absolute", left: 1220, top: 150, overflow: "visible" }}><path d="M0 60 H330" stroke="#57534E" strokeWidth={20} strokeLinecap="round" /><path d="M0 130 L150 60" stroke="#57534E" strokeWidth={14} strokeLinecap="round" /></svg>
        <Pop at={w(b, 5, "từ")} kieu="treo" style={{ left: 1310, top: 214 }}><div style={{ transform: `rotate(${dua}deg)`, transformOrigin: "50% 0" }}><div style={{ width: 10, height: 96, margin: "0 auto", background: "repeating-linear-gradient(180deg,#78716C 0 14px,#D6D3D1 14px 20px)" }} /><div style={{ filter: sang > 0 ? `drop-shadow(0 0 ${36 * sang}px rgba(124,58,202,.5))` : undefined }}><Sach size={400} c="#5B21B6" chu={41} ten={<>doanh thu<br />= một nghĩa</>} /></div></div></Pop>
        <Pop at={w(b, 8, "tầng")} kieu="roi" style={{ left: 1270, width: 500, top: 706, textAlign: "center", zIndex: 6 }}><span style={{ display: "inline-block", background: C.acc, color: "#fff", borderRadius: 20, padding: "14px 34px", font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }}>tầng định nghĩa</span></Pop>
        <Pop at={w(b, 8, "chứ")} style={{ left: 380, width: 600, top: 300, textAlign: "center", zIndex: 6 }}><span style={{ display: "inline-block", background: "#fff", color: C.ink2, border: "4px solid #D6D3D1", borderRadius: 20, padding: "10px 34px", font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }}><Strike at={w(b, 8, "không")}>kho lưu trữ</Strike></span></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Kho không sửa được cái đầu ---------- */
const XeHang: React.FC<{ a: number; ten: string; c: string; toi: number }> = ({ a, ten, c, toi }) => {
  const f = useCurrentFrame(), x = muot(f, a, a + 62, -480, toi); if (f < a) return null;
  return <div style={{ position: "absolute", left: 0, top: DAT0 - 246, transform: `translateX(${x}px)` }}><XeTai size={460} lan={x + 480} c={c} /><div style={{ position: "absolute", left: 24, top: 20, width: 268, height: 96, background: c, borderRadius: 12, display: "grid", placeItems: "center", font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em", color: "#fff" }}>{ten}</div></div>;
};
const NGHI = ["đơn đã chốt", "tiền đã về", "đơn từ ads"], VAT3 = ["receipt", "money", "phoneLive"] as const;
const HOAN = 9, NO = 17;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t2 = s(b, 2), t4 = s(b, 4), t6 = s(b, 6), t7 = s(b, 7), dem = (at: number) => muot(f, at, at + 36, 0, 21), sa = w(b, 4, "sales"), fi = w(b, 4, "finance"), hoan = w(b, 4, "trừ"), thu = w(b, 4, "thu");
  const van = f < t7 ? 0 : f < t7 + 40 ? Math.sin(((f - t7) / 20) * Math.PI * 2) * 24 : 0, vang = muot(f, t7 + 42, t7 + 62, 0, 1);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        {[0, 1, 2, 3].map((i) => <An key={i} den={w(b, 0, "dựng") + 10 + i * 4}><Pop at={w(b, 0, "vài") + i * 4} kieu="roi" style={{ left: 1130 + i * 160, top: DAT0 - 190 - (i % 2) * 90 }}><Icon name="money" size={220} /></Pop></An>)}
        <Dat y={DAT0} />
        {PB.map((p, i) => <XeHang key={i} a={w(b, 0, p.ten.toLowerCase()) - 14} ten={p.ten} c={p.c} toi={1300} />)}
        <Moc at={w(b, 0, "dựng")} style={{ left: 1030, top: DAT0 - 512 }}><KhoNha w={780} mo={0} chu={<>Kho dữ liệu</>} /></Moc>
        <An den={t2 + 2}><Title at={2} top={120} size={78}>Vài trăm triệu, dựng <Acc>một cái kho</Acc></Title><Nguoi at={s(b, 1)} x={130} y={DAT0 - 400} size={400} shirt={C.ink2} look="glasses" tie mood="happy" /><Bong at={s(b, 1)} x={440} y={290} size={56}>Yên tâm, một nguồn rồi!</Bong></An>
        <Pop at={t2} kieu="treo" style={{ left: 330, top: 104 }}><div style={{ width: 520, background: "#fff", border: "4px solid #D6D3D1", borderRadius: 20, overflow: "hidden", textAlign: "center" }}><div style={{ height: 26, background: C.bad }} /><div style={{ font: `800 60px/1.5 ${DISPLAY}`, letterSpacing: "-.03em" }}>6 tháng sau</div></div></Pop>
        {PB.map((p, i) => <React.Fragment key={i}><Di a={w(b, 2, "ba") - 6 + i * 6} b={w(b, 2, "ba") + 16 + i * 6} x0={1180} y0={560} x1={100 + i * 310} y1={286} cong={90} xoay={-12} an z={2}><The c={p.c} w={286} size={94}>{ty(p.v)}</The></Di><Nguoi at={s(b, 3) + i * 5} x={118 + i * 310} y={DAT0 - 250} size={250} shirt={p.c} look={p.look} /><Chu at={w(b, 3, "định") + i * 5} x={243 + i * 310} y={474} w={306} size={44} c={["#0369A1", "#047857", "#B45309"][i]}>{["tính đơn chốt", "tính tiền về", "tính từ ads"][i]}</Chu></React.Fragment>)}
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Title at={t4} top={116} size={74}>Cùng một kho, <Acc>cùng bảng đơn hàng</Acc></Title>
        <Moc at={t4} style={{ left: 468, top: 262 }}><KeKho cot={7} hang={3} o={137} cao={152} c="#8C7A68" co={(i) => {
          const xam = i === HOAN ? muot(f, hoan, hoan + 12, 0, 1) : i === NO ? muot(f, thu, thu + 12, 0, 1) : 0, lac = i === HOAN && f >= hoan ? Math.sin((f - hoan) / 2.4) * 9 * Math.max(0, 1 - (f - hoan) / 24) : i === NO && f >= thu ? Math.sin((f - thu) / 2.4) * 9 * Math.max(0, 1 - (f - thu) / 24) : 0;
          return <div style={{ transform: `rotate(${lac}deg)`, transformOrigin: "50% 100%", position: "relative" }}><Thung size={116} />{xam > 0 && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 78, background: "#FEE2E2", borderRadius: 8, display: "grid", placeItems: "center", textAlign: "center", font: `800 38px/1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad, opacity: xam }}>{i === HOAN ? "hoàn" : <>chưa<br />thu</>}</div>}
            <div style={{ position: "absolute", left: 16, top: -20, display: "flex", gap: 28 }}><i style={{ width: 28, height: 28, borderRadius: 14, background: SKY, transform: `scale(${muot(dem(sa), i, i + 1.5, 0, 1)})` }} /><i style={{ width: 28, height: 28, borderRadius: 14, background: EMERALD, transform: `scale(${muot(dem(fi), i, i + 1.5, 0, 1) * (1 - xam)})` }} /></div></div>; }} /></Moc>
        <Ng at={t4 + 4} x={110} y={DAT0 - 330} size={330} shirt={SKY} look="short" moc={[[w(b, 5, "đều"), "happy"]]} /><Ng at={t4 + 8} x={1480} y={DAT0 - 330} size={330} shirt={EMERALD} look="bun" moc={[[w(b, 5, "đều"), "happy"]]} />
        <Chu at={w(b, 4, "chốt")} x={275} y={400} w={360} size={46} c="#0369A1">đơn đã chốt</Chu><Chu at={w(b, 4, "chốt") + 14} x={275} y={262} w={360} size={112}>4,2 tỷ</Chu>
        <Chu at={thu} x={1645} y={400} w={360} size={46} c="#047857">đã thu, trừ hoàn</Chu><Chu at={hoan + 10} x={1645} y={262} w={360} size={112}>3,8 tỷ</Chu>
        <Pop at={w(b, 5, "đều")} style={{ left: 380, top: DAT0 - 150 }}><Tich size={110} /></Pop><Pop at={w(b, 5, "đều") + 5} style={{ left: 1430, top: DAT0 - 150 }}><Tich size={110} /></Pop>
        <Pop at={w(b, 5, "không")} style={{ left: 560, width: 800, top: 752, textAlign: "center", font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ok }}>chạy đúng, 0 dòng lỗi</Pop>
        <Note top={862}>số minh hoạ · mỗi thùng 0,2 tỷ</Note>
      </Phase>
      <Phase from={t6}>
        {PB.map((p, i) => { const x = 150 + i * 610; return <React.Fragment key={i}><Pop at={w(b, 6, "chứ") + i * 7} style={{ left: x - 10, top: 108 }}><svg width={420} height={250} viewBox="0 0 420 250" style={{ overflow: "visible" }}><path d="M70 190 Q6 184 12 124 Q18 74 72 76 Q92 12 170 22 Q214 -8 266 24 Q346 14 356 82 Q414 92 406 144 Q398 194 330 190 Q290 222 230 198 Q150 226 70 190Z" fill="#fff" stroke={p.c} strokeWidth={6} /><circle cx={196} cy={226} r={12} fill="#fff" stroke={p.c} strokeWidth={5} /></svg><div style={{ position: "absolute", left: 28, top: 38 }}><Icon name={VAT3[i]} size={136} /></div><div style={{ position: "absolute", left: 172, top: 56, width: 200, height: 110, display: "grid", alignContent: "center", font: `800 48px/1.08 ${DISPLAY}`, letterSpacing: "-.03em" }}>{NGHI[i]}</div></Pop>
          <div style={{ transform: `rotate(${i === 1 ? van * 0.22 : 0}deg)`, transformOrigin: `${x + 200}px ${DAT0 - 130}px` }}><Ng at={t6 + i * 3} x={x} y={330} size={400} shirt={p.c} look={p.look} moc={i === 1 ? [[t7, "blank"]] : []} /></div></React.Fragment>; })}
        {Array.from({ length: 8 }, (_, i) => { const k = muot(f, w(b, 6, "nằm") - 12, w(b, 6, "gần") + 12, 0, 1); return <Pop key={i} at={t6 + i * 2} kieu="roi" style={{ left: 126 + i * 210, top: DAT0 - 162, zIndex: 2 }}><div style={{ transform: `translateX(${(i - 3.5) * 26 * (1 - k)}px)` }}><Thung size={204} /></div></Pop>; })}
        <Dat y={DAT0} />
        {f >= t7 - 8 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: muot(f, t7 - 8, t7, 0, 1), transform: `translate(${1070 + 420 * vang}px, ${320 - 360 * vang + 700 * vang * vang}px) rotate(${van + 300 * vang}deg)`, transformOrigin: "40px 200px" }}><Icon name="wrench" size={250} /></div>}
        <Pop at={w(b, 7, "không")} kieu="roi" style={{ left: 330, top: DAT0 - 134, width: 1260, zIndex: 4 }}><div style={{ background: C.ink, borderRadius: 20, textAlign: "center", padding: "18px 0", font: `800 66px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff" }}>Database không sửa được <span style={{ color: "#C4A5F0" }}>cái đầu</span></div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Vườn tự mọc + chuyện của tôi ---------- */
const CAY = [{ ten: "Sales", c: SKY, r: "đơn đã chốt", h: 330, g: -8 }, { ten: "Finance", c: EMERALD, r: "tiền thu thật", h: 250, g: 8 }, { ten: "Marketing", c: AMBER, r: "đơn cuối khách bấm", h: 318, g: 4 }, { ten: "Kho", c: SLATE, r: "hàng đã xuất", h: 256, g: -8 }, { ten: "Kế hoạch", c: ROSE, r: "cả đơn đặt trước", h: 330, g: 8 }];
/** cây mọc từ đất: thân cong, lá, hoa là một tờ file */
const CayFile: React.FC<{ i: number; mam: number; at: number; ngh: number }> = ({ i, mam, at, ngh }) => {
  const f = useCurrentFrame(), q = CAY[i], m = swing(f, mam, 10, 140) * 74, k = muot(f, at, at + 26, 0, 1), h = m + (q.h - 74) * k, x = 290 + i * 335, la = (y: number, sg: number, z: number) => <path d={`M0 ${-y} q${sg * 26 * z} ${-34 * z} ${sg * 74 * z} ${-22 * z} q${-sg * 20 * z} ${34 * z} ${-sg * 74 * z} ${22 * z}Z`} fill={sg > 0 ? "#45AD72" : "#2F8F5B"} />;
  return m <= 0 ? null : <div style={{ position: "absolute", left: x, top: 770, transform: `rotate(${ngh * q.g}deg)`, transformOrigin: "0 0" }}><svg width={2} height={2} style={{ position: "absolute", overflow: "visible" }}><path d={`M0 6 Q${14 * (i % 2 ? 1 : -1)} ${-h / 2} 0 ${-h}`} stroke="#3C9A63" strokeWidth={15} fill="none" strokeLinecap="round" />{la(Math.min(h, 60), 1, m / 74)}{la(Math.min(h, 66), -1, m / 74)}{k > 0.4 && la(h * 0.55, 1, muot(k, 0.4, 1, 0, 0.9))}{k > 0.5 && la(h * 0.7, -1, muot(k, 0.5, 1, 0, 0.8))}</svg>
    {f >= at + 12 && <div style={{ position: "absolute", left: -160, top: -h - 190, width: 320 }}><Pop at={at + 12} kieu="moc" style={{ left: 0, top: 0, width: 320 }}><div style={{ height: 204, boxSizing: "border-box", background: "#fff", border: "3px solid #D6D3D1", borderRadius: 18, overflow: "hidden", boxShadow: "0 16px 30px -18px rgba(0,0,0,.4)", textAlign: "center" }}><div style={{ background: q.c, color: "#fff", font: `800 46px/70px ${DISPLAY}`, letterSpacing: "-.02em" }}>{q.ten}</div><div style={{ height: 130, display: "grid", placeItems: "center", padding: "0 12px", font: `700 44px/1.12 ${DISPLAY}`, letterSpacing: "-.03em" }}>{q.r}</div></div></Pop></div>}
  </div>;
};
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t8 = s(b, 8), t9 = s(b, 9), hai = w(b, 8, "sáng"), ngh = muot(f, w(b, 8, "lệch") - 10, hai + 6, 0, 1), NG = ["Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật", "Thứ Hai"], ngay = [1, 2, 3, 4].map((i) => t8 + (i * (hai - t8)) / 4);
  const lac = Math.sin((f - s(b, 10)) / 11) * 5 * muot(f, s(b, 10), s(b, 10) + 20, 0, 1) * muot(f, s(b, 12) - 10, s(b, 12) + 10, 1, 0), hieu = s(b, 12), vui = s(b, 13), gio = muot(f, s(b, 11), hieu, 0, 1);
  return (
    <>
      <Phase from={0} to={t9 - 2}>
        <An den={t8}><div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", font: `800 76px/1.15 ${DISPLAY}`, letterSpacing: "-.03em" }}><Swap at={0} base={<>Chẳng ai <Acc c={C.bad}>ngồi quyết định</Acc> cả</>} steps={[[s(b, 7), <>5 phòng, 5 file, <Acc c={C.bad}>5 định nghĩa</Acc></>], [s(b, 1), <>Chúng <Acc>tự mọc lên</Acc></>]]} /></div></An>
        <svg width={1920} height={110} style={{ position: "absolute", left: 0, top: 752 }}><path d="M100 28 Q230 2 420 20 T900 16 T1400 18 T1820 26 V92 H100Z" fill="#7A5233" /><path d="M100 28 Q230 2 420 20 T900 16 T1400 18 T1820 26 V40 Q1500 30 1200 34 T600 34 T100 42Z" fill="#A5774D" />{[180, 420, 660, 910, 1180, 1420, 1700].map((x, i) => <ellipse key={x} cx={x} cy={60 + (i % 3) * 10} rx={16} ry={6} fill="#1C1008" opacity={0.18} />)}</svg>
        {CAY.map((_, i) => <CayFile key={i} i={i} mam={s(b, 1) + i * 5} at={s(b, 2 + i)} ngh={ngh} />)}
        <Khi den={s(b, 1) + 10}>{[0, 1, 2, 3, 4].map((i) => <Pop key={i} at={6 + i * 4} style={{ left: 190 + i * 335, width: 200, top: 420, textAlign: "center", font: `800 300px/1 ${DISPLAY}`, color: "#D6D3D1" }}><span style={{ opacity: muot(f, s(b, 1) - 6, s(b, 1) + 8, 1, 0) }}>?</span></Pop>)}</Khi>
        <Pop at={t8} kieu="treo" style={{ left: 760, top: 100, zIndex: 8 }}><div style={{ width: 400, background: "#fff", border: `4px solid ${pha(f, hai, "#D6D3D1", C.bad)}`, borderRadius: 20, overflow: "hidden", textAlign: "center", boxShadow: "0 14px 30px -16px rgba(0,0,0,.4)" }}><div style={{ height: 24, background: pha(f, hai, "#A8A29E", C.bad) }} /><div style={{ font: `800 66px/1.5 ${DISPLAY}`, letterSpacing: "-.03em" }}><Tan moc={ngay}>{NG.map((x, i) => <span key={x} style={{ color: i === 4 ? C.bad : C.ink }}>{x}</span>)}</Tan></div></div></Pop>
        <Note top={862}>5 phòng ban: tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t9}>
        <Dat y={DAT0} />
        {PB.map((p, i) => { const x = [120, 1130, 1470][i], ln = [1, -1, -1][i], a = s(b, 10, 2) + i * 8; return <React.Fragment key={i}><div style={{ transform: `rotate(${lac * 0.5 * ln}deg)`, transformOrigin: `${x + 160}px ${DAT0}px` }}><Ng at={s(b, 10) + 6 + i * 6} x={x} y={DAT0 - 330} size={330} shirt={p.c} look={p.look} moc={[[vui, "happy"]]} /><Pop at={a} style={{ left: x + 10, top: DAT0 - 330 - 186 }}><div style={{ opacity: muot(f, hieu, hieu + 12, 1, 0) }}><The c={p.c} w={310} size={104}>{ty(p.v)}</The></div></Pop></div></React.Fragment>; })}
        <div style={{ transform: `rotate(${lac}deg)`, transformOrigin: `760px ${DAT0}px` }}><Ng at={t9} x={525} y={DAT0 - 460} size={460} shirt={C.acc} look="glasses" moc={[[s(b, 10), "worried"], [hieu, "neutral"], [vui, "happy"]]} /></div>
        <svg width={620} height={330} viewBox="0 0 620 330" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transform: "translate(537px, 672px) scale(.835)", transformOrigin: "0 0", opacity: muot(f, t9 + 4, t9 + 14, 0, 1) }}><rect x={96} y={0} width={330} height={196} rx={16} fill="#334155" /><rect x={110} y={14} width={302} height={168} rx={6} fill="#fff" /><rect x={110} y={14} width={302} height={32} fill="#16A34A" />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((q) => <rect key={`${r}${q}`} x={118 + q * 98} y={54 + r * 32} width={90} height={24} fill={r === 1 && q === 0 ? SKY : r === 2 && q === 1 ? EMERALD : r === 3 && q === 2 ? AMBER : "#E7ECF2"} />))}</svg>
        <An den={hieu + 4}><div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", font: `800 76px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", width: 1000 }}><Swap at={t9} base={<>Tôi từng ở <Acc>đúng cảnh đó</Acc></>} steps={[[s(b, 11), <>Mất gần <Acc c={C.bad}>cả buổi</Acc></>], [s(b, 10), <>Ba người, <Acc c={C.bad}>ba số</Acc></>]]} /></div>
          <Pop at={s(b, 11)} style={{ left: 640, top: 212 }}><svg width={210} height={210} viewBox="0 0 200 200"><circle cx={100} cy={100} r={92} fill="#fff" stroke="#44403C" strokeWidth={14} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 22 V36" stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d="M100 104 V58" stroke="#44403C" strokeWidth={13} strokeLinecap="round" transform={`rotate(${240 + gio * 112} 100 100)`} /><path d="M100 108 V36" stroke={C.bad} strokeWidth={8} strokeLinecap="round" transform={`rotate(${gio * 1350} 100 100)`} /></svg></Pop></An>
        <Pop at={hieu} kieu="cuon" style={{ left: 330, top: 118, zIndex: 6 }}><div style={{ width: 1000, height: 226, boxSizing: "border-box", background: "#FFFDF6", border: "4px solid #D9C8A8", borderRadius: 22, padding: "16px 48px", boxShadow: "0 22px 44px -22px rgba(0,0,0,.4)" }}><div style={{ font: `800 84px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>doanh thu</Acc> (danh từ):</div>{[0, 1].map((i) => <div key={i} style={{ height: 12, width: `${(i ? 60 : 92) * muot(f, hieu + 14 + i * 10, hieu + 34 + i * 10, 0, 1)}%`, borderRadius: 6, background: "#E5D9C0", marginTop: 26 }} />)}</div></Pop>
        <Dau at={w(b, 12, "chưa")} x={800} y={222} size={72} goc={-4}>chưa từng viết</Dau>
        <Pop at={vui} style={{ left: 330, top: 356, width: 1000, textAlign: "center", zIndex: 7 }}><span style={{ display: "inline-block", background: C.ok, color: "#fff", borderRadius: 20, padding: "12px 38px", font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>Không ai ẩu, không ai gian</span></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Thoả thuận: chốt ba công tắc ---------- */
/** công tắc gạt: v −1 (Không) … 1 (Có) */
const Gat: React.FC<{ v: number; chac: number; co: boolean }> = ({ v, chac, co }) => <svg width={230} height={120} viewBox="0 0 230 120" style={{ display: "block", overflow: "visible" }}><rect x={3} y={14} width={224} height={92} rx={46} fill={pha(chac, 0, "#E7E5E4", co ? "#D1FAE5" : "#FEE2E2", 1)} stroke="#A8A29E" strokeWidth={6} /><g transform={`translate(${115 + v * 62} 60)`}><circle r={40} fill={pha(chac, 0, "#78716C", co ? EMERALD : C.bad, 1)} /><circle r={40} fill="#1C1008" opacity={0.1} /><circle cx={-3} cy={-4} r={34} fill="#fff" opacity={0.22} /><path d="M-9 -16 V16 M0 -16 V16 M9 -16 V16" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} /></g></svg>;
const KY = [["M0 30 q20 -46 34 -8 t30 -6 t34 4 t46 -14", SKY], ["M0 20 q16 26 30 -10 q14 -22 22 10 t34 2 q22 -26 60 -8", EMERALD], ["M0 26 q28 -40 26 0 q26 -34 40 -2 q22 -30 70 -12", AMBER]] as const;
const HOI: [string, string, number][] = [["Gồm đơn chưa giao?", "gồm", -1], ["Trừ đơn hoàn?", "trừ", 1], ["Trừ chiết khấu?", "chiết", 1]];
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t3 = s(b, 3), chot = w(b, 5, "chốt"), t6 = s(b, 6), giong = w(b, 5, "con"), bat = w(b, 6, "một"), soi = muot(f, w(b, 0, "gốc"), w(b, 0, "định") + 6, 0, 1), rung = f < t3 ? 0 : Math.sin((f - t3) / 4.5);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        {/* cây số liệu: lá lệch, rễ là định nghĩa */}
        <svg width={1920} height={850} viewBox="0 0 1920 850" style={{ position: "absolute", left: 0, top: 0 }}><path d="M100 470 Q500 452 960 470 T1820 466 V842 H100Z" fill="#8A5F3D" /><path d="M100 470 Q500 452 960 470 T1820 466 V496 Q1400 486 960 498 T100 500Z" fill="#B98A5C" />{[[260, 590], [420, 740], [1480, 570], [1640, 720], [1330, 790], [560, 620]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={26} ry={11} fill="#1C1008" opacity={0.16} />)}
          <path d="M960 480 V640 M960 520 Q900 570 850 640 M960 540 Q1030 590 1080 650 M960 580 Q930 620 900 690 M960 590 Q990 630 1030 700" stroke="#E7C9A2" strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M960 480 Q952 420 960 380 M960 430 Q820 400 640 330 M960 420 Q1100 390 1280 330 M960 390 V300" stroke="#3C9A63" strokeWidth={20} fill="none" strokeLinecap="round" />{[[800, 384, -1], [1120, 380, 1], [880, 410, 1], [1040, 404, -1]].map(([x, y, k]) => <path key={x} d={`M${x} ${y} q${k * 24} -46 ${k * 74} -40 q${-k * 14} 46 ${-k * 74} 40Z`} fill="#45AD72" />)}</svg>
        {PB.map((p, i) => <Pop key={i} at={4 + i * 4} style={{ left: [430, 800, 1170][i], top: [196, 130, 196][i] }}><The c={p.c} w={320} size={100}>{ty(p.v)}</The></Pop>)}
        <Pop at={w(b, 0, "định")} kieu="moc" style={{ left: 660, top: 664, width: 600, textAlign: "center" }}><span style={{ display: "inline-block", background: C.acc, color: "#fff", borderRadius: 24, padding: "16px 48px", font: `800 88px ${DISPLAY}`, letterSpacing: "-.04em" }}>định nghĩa</span></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${1190 - 40 * soi}px, ${150 + 420 * soi}px)`, opacity: muot(f, 10, 20, 0, 1) }}><Lup size={330} /></div>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t1} to={t3 - 2}>
        <Pop at={t1} kieu="cuon" style={{ left: 130, top: 118 }}><div style={{ position: "relative", width: 850, height: 716, boxSizing: "border-box", background: "#FFFDF6", border: "4px solid #D9C8A8", borderRadius: 24, padding: "38px 56px", boxShadow: "0 26px 50px -26px rgba(0,0,0,.4)" }}>
          <div style={{ font: `800 92px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", textAlign: "center" }}>Thoả thuận</div><div style={{ height: 6, background: "#D9C8A8", borderRadius: 3, margin: "22px 0 30px" }} />
          <Pop at={w(b, 2, "viết")} kieu="quet" style={{ left: 56, top: 212, font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em", color: C.acc }}>doanh thu =</Pop>
          {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 56, top: 336 + i * 58, height: 16, borderRadius: 8, background: "#D9C8F2", width: [700, 610, 420][i] * muot(f, w(b, 2, "viết") + 12 + i * 12, w(b, 2, "viết") + 26 + i * 12, 0, 1) }} />)}
          <svg width={740} height={150} style={{ position: "absolute", left: 56, top: 540, overflow: "visible" }}>{KY.map(([d, c], i) => <g key={i} transform={`translate(${20 + i * 250} 34) scale(1.25)`}><path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, w(b, 1, "thỏa") - 4 + i * 9, w(b, 1, "thỏa") + 14 + i * 9, 1, 0)} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" opacity={0 + (1 - 0) * ti(f, w(b, 1, "thỏa") - 4 + i * 9)} /></g>)}<path d="M4 96 H216 M254 96 H466 M504 96 H716" stroke="#A8A29E" strokeWidth={4} /></svg>
        </div></Pop>
        {PB.map((p, i) => { const at = w(b, 2, "mọi") + i * 7, lay = w(b, 2, "lấy") + i * 6, k = muot(f, lay, lay + 26, 0, 1), y = 118 + i * 246; return <React.Fragment key={i}><Pop at={at} style={{ left: 1390, top: y }}><Man w={410} h={186}><div style={{ height: 50, background: p.c, color: "#fff", font: `800 34px/50px ${DISPLAY}`, textAlign: "center" }}>báo cáo {p.ten}</div><div style={{ position: "absolute", left: 0, right: 0, top: 60, textAlign: "center", font: `800 52px/88px ${DISPLAY}`, letterSpacing: "-.03em", color: C.acc, opacity: muot(k, 0.9, 1, 0, 1) }}>= công thức</div></Man></Pop>
          <Ten at={at + 8} d={`M1376 ${y + 96} C1240 ${y + 96} 1180 420 1010 420`} c={p.c} net={10} />
          {k > 0 && k < 1 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${960 + 520 * k}px, ${380 + (y + 50 - 380) * k}px)`, background: C.acc, color: "#fff", borderRadius: 14, padding: "8px 22px", font: `800 42px ${DISPLAY}`, opacity: Math.min(1, k * 8, (1 - k) * 8) }}>ƒ(x)</div>}</React.Fragment>; })}
        <An den={w(b, 2, "mọi") + 6}>{PB.map((p, i) => <Ng key={i} at={t1 + 4 + i * 4} x={1020 + i * 270} y={DAT0 - 290} size={290} shirt={p.c} look={p.look} moc={[[w(b, 1, "thỏa"), "happy"]]} />)}<Dat y={DAT0} x={1010} w={810} /><Chu at={w(b, 2, "một")} x={1415} y={190} w={800} size={112} c={C.acc}>viết 1 lần</Chu><Chu at={w(b, 2, "ở")} x={1415} y={330} w={800} size={112} c={C.acc}>ở 1 chỗ</Chu></An>
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Moc at={t3} style={{ left: 120, top: 124 }}><div style={{ position: "relative", width: 1000, height: 712, boxSizing: "border-box", background: "#F3EEE6", border: "8px solid #B7A78F", borderRadius: 34 }}>{[[22, 22], [946, 22], [22, 658], [946, 658]].map(([x, y]) => <div key={`${x}${y}`} style={{ position: "absolute", left: x, top: y, width: 22, height: 22, borderRadius: 11, background: "#A8967B" }} />)}<div style={{ position: "absolute", left: 0, right: 0, top: 28, textAlign: "center", font: `800 74px ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc }}>doanh thu</div></div></Moc>
        {HOI.map(([q, k, v], i) => { const at = i === 0 ? w(b, 4, "gồm") : i === 1 ? w(b, 4, "trừ") : w(b, 4, "chiết") - 14, cl = chot + i * 9, m = muot(f, cl, cl + 10, 0, 1), dao = rung * [1, -1, 1][i] * 0.9 * (1 - m) * muot(f, at, at + 10, 0, 1); return <Pop key={k} at={at} style={{ left: 170, top: 262 + i * 186, width: 900 }}><div style={{ height: 160, background: "#fff", borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px 0 36px", font: `800 46px ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}><span>{q}</span><span style={{ display: "flex", alignItems: "center", gap: 16 }}><span style={{ width: 130, textAlign: "right", fontSize: 44, color: v > 0 ? C.ok : C.bad, opacity: m }}>{v > 0 ? "Có" : "Không"}</span><Gat v={dao + v * m} chac={m} co={v > 0} /></span></div></Pop>; })}
        {PB.map((p, i) => { const mo = w(b, 5, p.ten.toLowerCase()), k = muot(f, giong - 6, giong + 26, 0, 1); return <Pop key={i} at={t3 + 6 + i * 5} style={{ left: 1200, top: 116 + i * 248 }}><Man w={600} h={190}><div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 220, background: p.c, color: "#fff", display: "grid", placeItems: "center", font: `800 40px ${DISPLAY}` }}>{p.ten}</div><div style={{ position: "absolute", left: 220, right: 0, top: 0, bottom: 0, display: "grid", placeItems: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.05em", color: pha(f, giong + 20, C.ink, C.ok), transform: `translateY(${f >= mo && f < mo + 12 ? -Math.sin(((f - mo) / 12) * Math.PI) * 12 : 0}px)` }}>{ty(p.v + (3.9 - p.v) * k)}</div></Man></Pop>; })}
        <Pop at={giong + 24} style={{ left: 1110, top: 414 }}><Tich size={96} /></Pop>
        <Note top={862}>câu trả lời & số minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        <Title at={t6} top={124} size={104}>Định nghĩa <Acc>một lần</Acc>, dùng mãi</Title>
        <Pop at={t6} kieu="moc" style={{ left: 130, top: 360 }}><svg width={330} height={440} viewBox="0 0 330 440" style={{ overflow: "visible" }}><rect x={20} y={40} width={290} height={380} rx={30} fill="#E7E5E4" /><rect x={20} y={40} width={290} height={380} rx={30} fill="none" stroke="#A8A29E" strokeWidth={8} /><rect x={130} y={120} width={70} height={220} rx={35} fill="#57534E" /><g transform={`translate(165 230) scale(1 ${muot(f, bat, bat + 7, 1, -1)})`}><path d="M-22 0 L-30 108 H30 L22 0Z" fill="#94A3B8" /><circle cy={112} r={44} fill={pha(f, bat, C.bad, EMERALD)} /><circle cx={-12} cy={100} r={14} fill="#fff" opacity={0.4} /></g></svg></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d="M450 330 Q520 300 640 300 H1800" stroke="#78716C" strokeWidth={9} fill="none" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${660 + i * 340} 300 V430`} stroke="#78716C" strokeWidth={9} />)}</svg>
        {[0, 1, 2, 3].map((i) => { const a = bat + 6 + i * 7; return <div key={i} style={{ position: "absolute", left: 505 + i * 340, top: 400 }}><div style={{ transform: "scaleY(-1)" }}><Den size={310} on={muot(f, a, a + 10, 0, 1)} /></div><div style={{ position: "absolute", left: 0, width: 310, top: 344, textAlign: "center", font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ok, opacity: muot(f, a + 4, a + 14, 0, 1) }}>3,9 tỷ</div></div>; })}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 05. Semantic Layer: cuốn từ điển sống ---------- */
/** sách mở nhìn thẳng, trang giữa lật qua lại (lat 0..1) */
const SachMo: React.FC<{ w?: number; lat?: number; mam?: number }> = ({ w: W = 1100, lat = 0, mam = 0 }) => { const x = Math.cos(lat * Math.PI); return <svg width={W} height={W * 0.5} viewBox="0 0 1100 550" style={{ display: "block", overflow: "visible" }}>
  <path d="M550 516 Q300 430 26 500 V96 Q300 26 550 112 Q800 26 1074 96 V500 Q800 430 550 516Z" fill="#5B21B6" /><path d="M550 492 Q306 400 50 470 V74 Q306 4 550 92Z" fill="#FFFDF6" /><path d="M550 492 Q794 400 1050 470 V74 Q794 4 550 92Z" fill="#FFFDF6" /><path d="M550 92 Q520 78 480 66 V462 Q520 474 550 492Z M550 92 Q580 78 620 66 V462 Q580 474 550 492Z" fill="#1C1008" opacity={0.08} />
  {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M100 ${150 + i * 78} Q300 ${96 + i * 78} 490 ${158 + i * 78}`} stroke={i ? "#E3D8C4" : C.acc} strokeWidth={i ? 15 : 22} fill="none" strokeLinecap="round" /><path d={`M610 ${158 + i * 78} Q800 ${96 + i * 78} 1000 ${150 + i * 78}`} stroke={i ? "#E3D8C4" : C.acc} strokeWidth={i ? 15 : 22} fill="none" strokeLinecap="round" /></g>)}
  {lat > 0 && lat < 1 && <path d={`M550 92 Q${550 + 250 * x} ${4 - 90 * Math.sin(lat * Math.PI)} ${550 + 500 * x} ${74 - 130 * Math.sin(lat * Math.PI)} V${470 - 130 * Math.sin(lat * Math.PI)} Q${550 + 250 * x} ${400 - 90 * Math.sin(lat * Math.PI)} 550 492Z`} fill="#F6EEDF" stroke="#D9C8A8" strokeWidth={3} />}
  {mam > 0 && <g transform={`translate(550 100) scale(${mam})`}><path d="M0 0 Q-8 -70 0 -150" stroke="#3C9A63" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M0 -70 q30 -58 104 -44 q-22 58 -104 44Z M0 -104 q-30 -58 -104 -44 q22 58 104 44Z M0 -148 q-34 -36 0 -84 q34 48 0 84Z" fill="#45AD72" /></g>}</svg>; };
const HU: { ten: string; k: string; gom: string; tru: string[]; c: string }[] = [{ ten: "Doanh thu", k: "doanh", gom: "đơn đã giao", tru: ["hoàn", "chiết khấu"], c: C.acc }, { ten: "Lợi nhuận sau phí", k: "lợi", gom: "doanh thu", tru: ["giá vốn", "phí sàn, ship"], c: EMERALD }, { ten: "Khách quay lại", k: "khách", gom: "≥ 2 đơn / 90 ngày", tru: ["đơn huỷ"], c: SKY }];
const RANG = (n: number, R: number) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, d = Math.PI / n, p = (r: number, t: number) => `${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`; return `${i ? "L" : "M"}${p(R - 14, a - d * 0.62)} L${p(R + 14, a - d * 0.34)} L${p(R + 14, a + d * 0.34)} L${p(R - 14, a + d * 0.62)}`; }).join(" ") + "Z";
const Nhong: React.FC<{ x: number; y: number; n: number; R: number; goc: number; c: string }> = ({ x, y, n, R, goc, c }) => <g transform={`translate(${x} ${y}) rotate(${goc})`}><path d={RANG(n, R)} fill={c} strokeLinejoin="round" stroke={c} strokeWidth={5} /><circle r={R * 0.78} fill="#fff" opacity={0.16} /><circle r={R * 0.66} fill="#1C1008" opacity={0.12} />{Array.from({ length: 5 }, (_, i) => <circle key={i} cx={Math.cos((i * Math.PI * 2) / 5) * R * 0.72} cy={Math.sin((i * Math.PI * 2) / 5) * R * 0.72} r={R * 0.07} fill="#1C1008" opacity={0.25} />)}</g>;
const B05Inner: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), song = w(b, 1, "sống"), lat = f < t1 + 10 ? 0 : muot(f, t1 + 10, t1 + 34, 0, 1), lat2 = muot(f, t1 + 40, t1 + 64, 0, 1);
  const xoay = muot(f, w(b, 4, "sửa"), w(b, 4, "sửa") + 50, 0, 96), theo = muot(f, w(b, 4, "sửa") + 16, w(b, 4, "sửa") + 50, 0, 1), sx = w(b, 4, "sửa") + 24;
  const hoi = (a: number) => { const u = f - a; return u < 0 ? null : u < 26 ? muot(u, 0, 26, 0, 1) : u < 36 ? 1 : u < 60 ? 1 + muot(u, 36, 60, 0, 1) : u < 66 ? 2 : 2 - muot(u, 66, 104, 0, 2); };
  const BC = [{ ten: "Looker Studio", k: "looker" }, { ten: "Power BI", k: "power" }];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Moc at={2} style={{ left: 390, top: 296 }}><SachMo w={1140} lat={lat2 > 0 ? lat2 : lat} mam={swing(f, song - 6, 7, 90) * 0.72} /></Moc>
        <Pop at={t1} style={{ left: 60, width: 1800, top: 668, textAlign: "center", zIndex: 6 }}><span style={{ display: "inline-block", background: C.acc, color: "#fff", borderRadius: 30, padding: "10px 60px 18px", font: `800 124px ${DISPLAY}`, letterSpacing: "-.05em" }}>Semantic Layer</span></Pop>
        <Chu at={w(b, 1, "cuốn")} x={960} y={122} w={1500} size={70}>cuốn từ điển sống của tổ chức</Chu>
      </Phase>
      <Phase from={t2} to={t3 - 2}>
        <Title at={t2} top={116} size={76}>Mỗi thứ <Acc>một lần</Acc>: gồm gì, trừ gì</Title>
        <Dat y={DAT0} h={10} c="#A8825C" />
        {HU.map((q, i) => { const x = 130 + i * 575, at = w(b, 2, q.k), g = Math.max(w(b, 2, "gồm") + i * 5, at + 16), t = w(b, 2, "trừ") + i * 5; return <React.Fragment key={q.k}>
          <Pop at={at} kieu="roi" style={{ left: x, top: 300 }}><svg width={510} height={536} viewBox="0 0 510 536" style={{ overflow: "visible" }}><rect x={54} y={0} width={402} height={62} rx={18} fill="#8A6A50" /><rect x={54} y={0} width={402} height={18} rx={9} fill="#fff" opacity={0.25} /><path d="M70 62 H440 Q444 96 476 116 Q500 132 500 170 V496 Q500 532 464 532 H46 Q10 532 10 496 V170 Q10 132 34 116 Q66 96 70 62Z" fill="#E6F2F8" stroke="#A9C3D2" strokeWidth={6} /><path d={`M16 ${220} H494 V496 Q494 526 464 526 H46 Q16 526 16 496Z`} fill={q.c} opacity={0.2} /><path d="M40 176 V440" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.9} /></svg>
            <div style={{ position: "absolute", left: 30, width: 450, top: 104, background: "#fff", border: `5px solid ${q.c}`, borderRadius: 16, textAlign: "center", padding: "12px 0", font: `800 48px ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{q.ten}</div></Pop>
          <Pop at={g} kieu="roi" style={{ left: x + 50, width: 410, top: 524, textAlign: "center", zIndex: 3 }}><div style={{ background: C.ok, color: "#fff", borderRadius: 18, padding: "14px 0", font: `800 42px ${DISPLAY}`, letterSpacing: "-.02em", whiteSpace: "nowrap" }}>+ {q.gom}</div></Pop>
          {q.tru.map((r, j) => { const a = t + j * 9, k = muot(f, a, a + 20, 0, 1); return <div key={r} style={{ position: "absolute", left: x + 50, top: 634 + j * 92, width: 410, textAlign: "center", zIndex: 3, opacity: muot(f, a, a + 6, 0, 1), transform: `translateX(${(1 - k) * 60}px)` }}><div style={{ background: "#fff", color: C.bad, border: `4px solid ${C.bad}`, borderRadius: 18, padding: "10px 0", font: `800 42px ${DISPLAY}`, letterSpacing: "-.02em" }}><Strike at={a + 14}>− {r}</Strike></div></div>; })}</React.Fragment>; })}
        <Note top={862}>quy tắc minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        {/* ba tầng: báo cáo hỏi xuống phải đi qua cuốn từ điển rồi mới tới dữ liệu */}
        {BC.map((q, i) => <Pop key={q.k} at={w(b, 3, "báo") + i * 5} style={{ left: 330 + i * 720, top: 108 }}><Man w={540} h={182}><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 60, background: i ? AMBER : SKY, color: "#fff", textAlign: "center", font: `800 42px/60px ${DISPLAY}` }}><span style={{ opacity: muot(f, w(b, 3, q.k) - 4, w(b, 3, q.k) + 6, 0, 1) }}>{q.ten}</span></div><svg width={512} height={94} style={{ position: "absolute", left: 0, top: 60 }}>{[34, 52, 44, 66, 58, 78].map((h, j) => <rect key={j} x={50 + j * 72} y={90 - h} width={48} height={h} rx={5} fill={i ? "#FCD9A0" : "#A5DBF6"} />)}</svg></Man></Pop>)}
        <Pop at={t3} kieu="moc" style={{ left: 250, top: 410 }}><div style={{ width: 1420, height: 130, background: C.acc, borderRadius: 28, boxShadow: "inset 0 -18px 0 rgba(0,0,0,.18)", display: "flex", alignItems: "center", justifyContent: "center", gap: 40, font: `800 72px ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff" }}>một định nghĩa gốc</div></Pop>
        <Pop at={t3 + 6} kieu="moc" style={{ left: 350, top: 628 }}><div style={{ display: "flex", gap: 60, opacity: muot(f, w(b, 3, "chạm") - 34, w(b, 3, "chạm") - 14, 0.35, 1) }}>{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="db" size={196} color="#7C93B0" />)}</div></Pop>
        {[w(b, 3, "looker") + 30, w(b, 3, "power") + 30, w(b, 3, "đều") + 10, w(b, 3, "chạm") - 34].map((a, i) => { const k = hoi(a); if (k === null || (k <= 0 && f > a + 90)) return null; const x0 = [600, 1320][i % 2], y = k <= 1 ? 300 + (470 - 300) * k : 470 + (720 - 470) * (k - 1), x = k <= 1 ? x0 : x0 + ([740, 1200][i % 2] - x0) * (k - 1); return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 6, transform: `translate(${x - 34}px, ${y - 34}px)`, opacity: Math.min(1, (f - a) / 5) * (f > a + 92 ? muot(f, a + 92, a + 104, 1, 0) : 1) }}><div style={{ width: 68, height: 68, borderRadius: 34, background: pha(f, a + 20, "#ffffff", EMERALD), border: `7px solid ${pha(f, a + 20, i % 2 ? AMBER : SKY, "#ffffff")}`, boxSizing: "border-box", display: "grid", placeItems: "center", font: `800 40px/1 ${DISPLAY}`, color: pha(f, a + 20, C.ink, "#ffffff"), boxShadow: "0 8px 20px -8px rgba(0,0,0,.5)" }}>?</div></div>; })}
      </Phase>
      <Phase from={t4}>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0, opacity: muot(f, t4, t4 + 10, 0, 1) }}><Nhong x={420} y={484} n={24} R={290} goc={xoay} c={C.acc} />{[0, 1, 2].map((i) => { const a = [-34, 0, 34][i] * Math.PI / 180, D = 392; return <Nhong key={i} x={420 + Math.cos(a) * D} y={484 + Math.sin(a) * D} n={8} R={98} goc={-xoay * 3 + [-23.5, 22.5, 23.5][i]} c={PB[i].c} />; })}</svg>
        <Pop at={t4} style={{ left: 200, width: 440, top: 398, textAlign: "center", zIndex: 3 }}><div style={{ background: "#fff", borderRadius: 26, padding: "22px 0", border: `6px solid ${C.acc}` }}><div style={{ font: `800 60px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>doanh thu</div><div style={{ font: `700 42px/1.3 ${DISPLAY}`, color: C.ink3 }}><Tan moc={[sx]}><span>định nghĩa</span><span style={{ color: C.bad }}>− chiết khấu</span></Tan></div></div></Pop>
        {PB.map((p, i) => <Pop key={i} at={t4 + 8 + i * 5} style={{ left: 1130, top: [132, 402, 672][i] - 14 }}><div style={{ position: "relative", width: 680, height: 186, background: "#fff", border: "4px solid #D6D3D1", borderLeft: `22px solid ${p.c}`, borderRadius: 26, boxSizing: "border-box" }}><div style={{ position: "absolute", left: 34, top: 58, font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em" }}>{p.ten}</div><div style={{ position: "absolute", right: 36, top: 28, font: `800 104px ${DISPLAY}`, letterSpacing: "-.05em", color: pha(f, sx + 20, C.ink, C.ok) }}>{ty(4.1 - 0.2 * theo)}</div></div></Pop>)}
        <Chu at={w(b, 4, "đúng")} x={420} y={112} w={640} size={70}>Sửa <Acc>một chỗ</Acc></Chu>
        {[0, 1, 2].map((i) => { const a = t5 + 8 + i * 6; return f < a ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 7, transform: `translate(${[900, 890, 900][i] + 60}px, ${[180, 440, 700][i] + Math.pow(Math.max(0, f - a - 20) / 9, 2) * 90}px) rotate(${Math.sin((f - a) / 4) * 16 * Math.max(0, 1 - (f - a) / 20) + Math.max(0, f - a - 20) * 5}deg)`, opacity: muot(f, a, a + 8, 0, 1) * muot(f, a + 34, a + 44, 1, 0) }}><Icon name="wrench" size={170} /></div>; })}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 05b. Ở Semanio (voice mới, chưa thu: đang chạy theo timings ước lượng) ---------- */
const Src: React.FC<{ at: number; name: string; sub: string; icon: string; left: number }> = ({ at, name, sub, icon, left }) => (
  <Pop at={at} style={{ left, top: 330, width: 340 }}>
    <Card style={{ padding: 30, textAlign: "center" }}>
      <Icon name={icon as any} size={88} color={C.acc} />
      <div style={{ font: `700 32px ${FONT}`, marginTop: 10 }}>{name}</div>
      <div style={{ font: `500 22px ${FONT}`, color: C.ink3, marginTop: 6 }}>{sub}</div>
    </Card>
  </Pop>
);
const Step: React.FC<{ at: number; n: string; t: string; top: number; on: boolean }> = ({ at, n, t, top, on }) => (
  <Pop at={at} style={{ left: 130, top, width: 380, display: "flex", gap: 16, alignItems: "center", font: `600 30px/1.25 ${FONT}`, color: on ? C.ink : C.ink3 }}>
    <span style={{ flex: "none", width: 52, height: 52, borderRadius: 99, display: "grid", placeItems: "center", background: on ? C.acc : C.bg2, color: on ? "#fff" : C.ink3, font: `700 26px ${FONT}` }}>{n}</span>{t}
  </Pop>
);
const bars5b = [{ k: "TikTok Shop", v: 1.5 }, { k: "Shopee", v: 1.1 }, { k: "Cửa hàng", v: 0.75 }, { k: "Website", v: 0.55 }];
/** cột biểu đồ: tách thành component để hook không nằm trong nhánh điều kiện (lỗi React #310) */
const Bar5b: React.FC<{ v: number; at: number; first: boolean }> = ({ v, at, first }) => {
  const g = useSpring(at);
  return (
    <div style={{ flex: 1, height: `${(v / 1.6) * 100 * g}%`, borderRadius: "8px 8px 0 0", background: first ? C.acc : "#E9E3F3", position: "relative" }}>
      <span style={{ position: "absolute", top: -30, left: 0, right: 0, textAlign: "center", font: `600 20px ${FONT}`, color: C.ink2, opacity: Math.min(1, g) }}>{v.toLocaleString("vi-VN")}</span>
    </div>
  );
};
const B05b: React.FC = () => {
  const b = "05b";
  const f = useCurrentFrame();
  const q = useTyped("Doanh thu tháng 11 theo kênh là bao nhiêu?", w(b, 3, "doanh"), 45);
  const ans = s(b, 4), evid = w(b, 4, "xem"), sqlAt = w(b, 4, "truy");
  const chart = useSpring(ans + 12);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
          <Pop at={2} style={{ position: "relative", display: "flex", alignItems: "center", gap: 26, font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "Semanio") - 6} style={{ position: "relative", font: `500 40px ${FONT}`, color: C.ink2 }}>{BRAND.productTagline}</Pop>
        </div>
      </Phase>

      {/* bước 1–2: danh sách bước bên trái giữ nguyên */}
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Step at={s(b, 1)} n="1" t="Kết nối nguồn dữ liệu đang có" top={320} on={f < s(b, 2)} />
        <Step at={s(b, 2) - 4} n="2" t="Định nghĩa mỗi chỉ số một lần" top={460} on={f >= s(b, 2)} />
        <Step at={s(b, 2) - 4} n="3" t="Ai cũng hỏi bằng tiếng Việt" top={600} on={false} />
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 2) - 2}>
        <Src at={w(b, 1, "google")} icon="sheet" name="Google Sheets" sub="bảng tính" left={620} />
        <Src at={w(b, 1, "postgresql")} icon="db" name="PostgreSQL" sub="cơ sở dữ liệu" left={1000} />
        <Src at={w(b, 1, "bigquery")} icon="cloud" name="BigQuery" sub="kho dữ liệu" left={1380} />
        <Pop at={w(b, 1, "không")} style={{ left: 620, width: 1100, top: 640, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={30}>Truy vấn chạy trên nguồn gốc · không chép dữ liệu đi đâu</Tag></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Pop at={s(b, 2)} style={{ left: 620, top: 250, width: 1150 }}>
          <div style={{ background: "#fff", borderRadius: 26, border: `1px solid ${C.line}`, overflow: "hidden", boxShadow: "0 18px 50px -14px rgba(12,10,9,.18)" }}>
            <div style={{ height: 54, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", color: C.ink3, font: `500 18px ${FONT}` }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: C.line }} />)}
              <span style={{ marginLeft: 14 }}>{BRAND.productSlug} · Chỉ số</span>
            </div>
            <div style={{ padding: "16px 40px 26px" }}>
              {[
                { at: w(b, 2, "doanh"), n: "Doanh thu", d: "Đơn đã giao − huỷ − hoàn − chiết khấu" },
                { at: w(b, 2, "khách"), n: "Khách quay lại", d: "Có ≥ 2 đơn đã giao trong 90 ngày" },
              ].map((r, i) => {
                const p = useSpring(r.at);
                const ok = f >= w(b, 2, "một") + i * 6;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, padding: "22px 0", borderBottom: `1px solid ${C.line}`, ...fadeUp(p, 12) }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ font: `700 34px ${FONT}`, color: C.accInk }}>◆ {r.n}</div>
                      <div style={{ font: `400 26px ${FONT}`, color: C.ink2, marginTop: 6 }}>{r.d}</div>
                    </div>
                    <span style={{ font: `600 22px ${FONT}`, color: ok ? C.ok : C.ink3, background: ok ? "#ECFDF5" : C.bg2, borderRadius: 12, padding: "6px 14px", whiteSpace: "nowrap" }}>{ok ? "✓ Đã duyệt" : "Bản nháp"}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Pop>
      </Phase>

      {/* bước 3: hỏi bằng tiếng Việt */}
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 150, top: 110 }}><Tag size={30}>3 · Ai cũng hỏi bằng tiếng Việt</Tag></Pop>
        <Pop at={s(b, 3) + 2} style={{ left: 150, top: 190, width: 1080 }}>
          <div style={{ background: "#fff", borderRadius: 26, border: `1px solid ${C.line}`, overflow: "hidden", height: 690, boxShadow: "0 18px 50px -14px rgba(12,10,9,.18)" }}>
            <div style={{ height: 54, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", color: C.ink3, font: `500 18px ${FONT}` }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: C.line }} />)}
              <span style={{ marginLeft: 14 }}>{BRAND.productSlug} · Workspace Bán hàng</span>
            </div>
            <div style={{ padding: "28px 40px", display: "flex", flexDirection: "column", gap: 20 }}>
              {q.shown && <UserBubble delay={w(b, 3, "doanh")}>{q.shown}</UserBubble>}
              {f >= ans && (
                <Assistant start={ans} wps={12} segs={["Theo định nghĩa đã chốt, doanh thu tháng 11 là", { t: "3,9 tỷ.", k: "b" }]}>
                  <div style={{ display: "flex", gap: 20, marginTop: 14 }}>
                    <Card style={{ flex: 1.2, padding: 24, ...fadeUp(chart, 16) }}>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 190, borderBottom: `1.5px solid ${C.line}`, marginTop: 26 }}>
                        {bars5b.map((x, i) => <Bar5b key={i} v={x.v} at={ans + 16 + i * 3} first={i === 0} />)}
                      </div>
                      <div style={{ display: "flex", gap: 18, marginTop: 8 }}>{bars5b.map((x) => <span key={x.k} style={{ flex: 1, textAlign: "center", font: `500 17px ${FONT}`, color: C.ink3 }}>{x.k}</span>)}</div>
                    </Card>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                      <Pop at={evid} style={{ position: "relative" }}>
                        <Card style={{ padding: 22, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
                          <div style={{ font: `600 22px ${FONT}`, color: C.accInk }}>◆ Định nghĩa đã dùng: Doanh thu</div>
                          <div style={{ font: `400 20px/1.5 ${FONT}`, color: C.ink2, marginTop: 6 }}>Đơn đã giao − huỷ − hoàn − chiết khấu · ✓ đã duyệt</div>
                        </Card>
                      </Pop>
                      <Pop at={sqlAt} style={{ position: "relative" }}>
                        <div style={{ font: `400 18px/1.55 'DejaVu Sans Mono', monospace`, background: "#1C1917", color: "#E7E5E4", borderRadius: 14, padding: "14px 18px" }}>
                          <b style={{ color: "#C4A5F0", fontWeight: 400 }}>SELECT</b> kenh, <b style={{ color: "#C4A5F0", fontWeight: 400 }}>SUM</b>(doanh_thu)<br />
                          <b style={{ color: "#C4A5F0", fontWeight: 400 }}>FROM</b> don_hang <b style={{ color: "#C4A5F0", fontWeight: 400 }}>WHERE</b> …<br />
                          <span style={{ color: "#A8A29E" }}>-- câu truy vấn đã chạy</span>
                        </div>
                      </Pop>
                    </div>
                  </div>
                </Assistant>
              )}
            </div>
          </div>
        </Pop>
        {[{ t: "Sales", c: SKY, k: "sales" }, { t: "Finance", c: EMERALD, k: "finance" }, { t: "Marketing", c: AMBER, k: "marketing" }].map((x, i) => (
          <Pop key={i} at={w(b, 5, x.k)} style={{ left: 1300, top: 250 + i * 160, width: 470 }}>
            <Card style={{ padding: "22px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div><Chip color={x.c}>{x.t}</Chip><div style={{ font: `500 20px ${FONT}`, color: C.ink3, marginTop: 8 }}>hỏi cùng câu</div></div>
              <span style={{ font: `800 50px ${FONT}`, letterSpacing: "-.03em" }}>3,9 tỷ</span>
            </Card>
          </Pop>
        ))}
        <Pop at={w(b, 5, "cũng")} style={{ left: 1300, top: 740, width: 470, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={30}>✓ Một con số</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 06. Hai cây thước + câu hỏi mang về ---------- */
/** thước dọc: n vạch trên chiều cao h */
const Thuoc: React.FC<{ h: number; n: number; c: string }> = ({ h, n, c }) => <svg width={120} height={h} viewBox={`0 0 120 ${h}`} style={{ display: "block", overflow: "visible" }}><rect width={120} height={h} rx={12} fill={c} /><rect width={14} height={h} rx={7} fill="#fff" opacity={0.35} />{Array.from({ length: Math.floor(n * 5) }, (_, i) => { const y = h - ((i + 1) * h) / (n * 5), to = (i + 1) % 5 === 0; return y < 6 ? null : <g key={i}><path d={`M120 ${y} h${to ? -56 : -30}`} stroke="#fff" strokeWidth={to ? 7 : 4} />{to && <text x={40} y={y + 13} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={36} fill="#fff">{(i + 1) / 5}</text>}</g>; })}</svg>;
const B06: React.FC = () => {
  const b = "06", f = useCurrentFrame(), t1 = s(b, 1), t3 = w(b, 3, "bạn"), t4 = s(b, 4), va = w(b, 3, "va"), quang = w(b, 0, "đừng"), H = 520, lan = muot(f, w(b, 3, "năm") - 4, va + 4, 0, 1), dap = f < va + 4 ? 0 : Math.sin((f - va - 4) / 3) * 8 * Math.max(0, 1 - (f - va - 4) / 26);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Title top={116} size={74}>Hai báo cáo <Acc c={C.bad}>lệch nhau</Acc></Title>
        <Moc at={2} style={{ left: 540, top: DAT0 - H }}><Thung size={H / 0.8} nhan={<>doanh<br />thu</>} /></Moc>
        <Pop at={8} kieu="roi" style={{ left: 396, top: DAT0 - H }}><Thuoc h={H} n={4.2} c={SKY} /></Pop><Pop at={14} kieu="roi" style={{ left: 1216, top: DAT0 - H }}><Thuoc h={H} n={3.8} c={EMERALD} /></Pop>
        <Chu at={16} x={250} y={320} w={300} size={96}>4,2</Chu><Chu at={18} x={250} y={424} w={300} size={44} c={C.ink2}>tỷ</Chu><Chu at={22} x={1460} y={320} w={300} size={96}>3,8</Chu><Chu at={24} x={1460} y={424} w={300} size={44} c={C.ink2}>tỷ</Chu>
        <Pop at={quang} style={{ left: 1560, top: DAT0 - 276 }}><ThungRac size={240} mo={muot(f, quang + 6, quang + 16, 0, 1) * muot(f, quang + 50, quang + 60, 1, 0)} /></Pop>
        <Di a={quang + 12} b={quang + 44} x0={1650} y0={150} x1={1614} y1={620} cong={60} xoay={30} an><div style={{ opacity: muot(f, quang + 36, quang + 44, 1, 0) }}><svg width={150} height={190} viewBox="0 0 150 190"><rect width={150} height={190} rx={20} fill="#334155" /><rect x={16} y={16} width={118} height={44} rx={8} fill="#D9F99D" /><text x={126} y={50} textAnchor="end" fontFamily="Inter" fontWeight={800} fontSize={34} fill="#365314">+ −</text>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={16 + (i % 3) * 42} y={74 + Math.floor(i / 3) * 36} width={34} height={28} rx={7} fill={i % 3 === 2 ? AMBER : "#94A3B8"} />)}</svg></div></Di>
        <Note top={862}>số minh hoạ · cùng một thùng, hai cây thước chia vạch khác nhau</Note>
      </Phase>
      <Phase from={t1} to={t3 - 2}>
        <Title at={t1} top={120} size={86}>Chữ <Acc>“doanh thu”</Acc> có mấy định nghĩa?</Title>
        <Dat y={DAT0} h={12} c="#A8825C" x={140} w={1640} />
        <Pop at={w(b, 2, "doanh")} kieu="roi" style={{ left: 330, top: DAT0 - 504 }}><Sach size={400} c="#5B21B6" chu={64} ten={<>doanh<br />thu</>} /></Pop>
        <Chu at={w(b, 2, "hay")} x={880} y={510} w={240} size={84} c={C.ink3}>hay</Chu>
        {AO5.map((c, i) => <Pop key={c} at={w(b, 2, "năm") - 4 + i * 4} kieu="moc" style={{ left: 1030 + i * 118, top: DAT0 - 380 - (i % 2) * 24, zIndex: 5 - i }}><div style={{ transform: `rotate(${[-4, 3, -2, 4, 7][i]}deg)`, transformOrigin: "50% 100%" }}><Sach size={300} c={c} chu={44} ten={<>doanh<br />thu {i + 1}</>} /></div></Pop>)}
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <div style={{ position: "absolute", left: 100, top: 112, width: 790, height: 730, background: "#ECFDF5", borderRadius: 34 }} /><div style={{ position: "absolute", left: 930, top: 112, width: 890, height: 730, background: "#FEF2F2", borderRadius: 34 }} />
        <Chu at={w(b, 3, "mình")} x={495} y={146} w={760} size={68} c={C.ok}>một nguồn</Chu><Chu at={w(b, 3, "năm")} x={1375} y={146} w={860} size={68} c={C.bad}>năm nguồn</Chu>
        <svg width={790} height={600} viewBox="0 0 790 600" style={{ position: "absolute", left: 100, top: 240, overflow: "visible" }}>{[0, 1, 2].map((i) => { const k = muot(f, w(b, 3, "mình") + 16 + i * 5, w(b, 3, "mình") + 40 + i * 5, 0, 1); return <path key={i} d={`M395 210 C395 330 ${160 + i * 235} 300 ${160 + i * 235} 420`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} stroke={PB[i].c} strokeWidth={26} fill="none" strokeLinecap="round" opacity={k > 0 ? 1 : 0} />; })}</svg>
        <Pop at={w(b, 3, "mình")} kieu="roi" style={{ left: 385, top: 240 }}><div style={{ width: 220 }}><Sach size={200} c="#5B21B6" chu={34} ten={<>doanh<br />thu</>} /></div></Pop>
        {PB.map((p, i) => <Pop key={i} at={w(b, 3, "mình") + 32 + i * 5} kieu="moc" style={{ left: 152 + i * 235, top: 640 }}><Person size={200} shirt={p.c} look={p.look} mood="happy" /></Pop>)}
        <svg width={890} height={600} viewBox="0 0 890 600" style={{ position: "absolute", left: 930, top: 240, overflow: "visible" }}>{AO5.map((c, i) => { const a = (-90 + i * 72) * Math.PI / 180, R = 268 - 186 * lan * lan, x = 445 + Math.cos(a) * R * 1.35, y = 318 + Math.sin(a) * R * 0.98; return <g key={c} transform={`translate(${x + dap * (i % 2 ? 1 : -1)} ${y + dap})`} opacity={muot(f, w(b, 3, "hay") + i * 3, w(b, 3, "hay") + i * 3 + 10, 0, 1)}><circle r={80} fill={c} /><path d="M56 -57 A80 80 0 0 1 -30 74 Q50 50 56 -57Z" fill="#1C1008" opacity={0.18} /><ellipse cx={-28} cy={-36} rx={20} ry={13} fill="#fff" opacity={0.5} transform="rotate(-35 -28 -36)" /><text y={22} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={64} fill="#fff">{i + 1}</text></g>; })}{f > va + 2 && Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + 0.3, k = muot(f, va + 2, va + 14, 0, 1); return <path key={i} d={`M${445 + Math.cos(a) * (210 + 30 * k) * 1.2} ${318 + Math.sin(a) * (200 + 30 * k)} L${445 + Math.cos(a) * (240 + 50 * k) * 1.2} ${318 + Math.sin(a) * (230 + 50 * k)}`} stroke={C.bad} strokeWidth={13} strokeLinecap="round" opacity={k} />; })}</svg>
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

/* ---------- ráp theo beats.json ---------- */
const SCENES: import("./longkit").SceneMap = {
  "00": { S: B00, tag: "Sáng thứ Hai · giao ban" },
  "01": { S: B01, tag: "Một nguồn sự thật" },
  "02": { S: B02, tag: "Số liệu minh hoạ" },
  "03": { S: B03 },
  "04": { S: B04, tag: "Số liệu minh hoạ" },
  "05": { S: B05Inner },
  "05b": { S: B05b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "06": { S: B06 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_LONG = LV.total;
export const LongMotNguon = LV.Video;
