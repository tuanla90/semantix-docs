import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
  muot, swing, nay,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bang, Bong, CanDia, Coi, Cot, Dat, Dau, Lac, Lup, Ten, Thung, Xu } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, Ro, ToTien, Vo } from "./canh";
import { May } from "./dochung";
import TJ from "../../videos/dual-agent-debate/timings.json";
import BJ from "../../videos/dual-agent-debate/beats.json";
import { ti, Khi, pha } from "./mem";

/* BẢN DÀI "Hai AI cãi nhau: ai cãi lại con số này chưa?" (slug dual-agent-debate). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ (triệu): quý trước 360 + 380 + 360 = 1.100; quý này 390 + 410 = 800.
   800/1.100 = -27%; 800/740 = +8%. Cột vẽ đúng tỷ lệ từ 0. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "dual-agent-debate");
([["hai mươi bảy phần trăm", "27%"], ["hai mươi bảy", "27%"], ["bảy trăm bốn mươi triệu", "740 triệu"], ["ba nghìn hai trăm khách", "3.200 khách"], ["tám phần trăm", "8%"], ["mười hai phần trăm", "12%"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/* ---------- đồ dùng riêng của bài ---------- */
const B1 = "#7C3AED", B2 = "#C2410C", VEST = "#44403C";
const Dc: React.FC<{ x?: number; y?: number; r?: number; o?: number; z?: number; goc?: string; children: React.ReactNode }> = ({ x = 0, y = 0, r = 0, o = 1, z, goc, children }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px)${r ? ` rotate(${r}deg)` : ""}`, transformOrigin: goc }}>{children}</div>;
const ButDo: React.FC<{ size?: number; r?: number }> = ({ size = 160, r = 38 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${r} 50 50)`}><rect x={39} y={2} width={22} height={64} rx={6} fill={C.bad} /><rect x={53} y={2} width={8} height={64} rx={4} fill="#1C1008" opacity={0.2} /><path d="M39 66 H61 L50 94Z" fill="#FDE1C8" /><path d="M45.500 82 H54.500 L50 94Z" fill={C.bad} /><rect x={39} y={14} width={22} height={9} fill="#fff" opacity={0.65} /></g></svg>;
/** AI soi lỗi: thân cam, kẹp cây bút đỏ */
const RoSoi: React.FC<Omit<React.ComponentProps<typeof Ro>, "c" | "children">> = (p) => { const z = p.size ?? 380; return <Ro {...p} c={B2}><div style={{ position: "absolute", left: z * 0.84, top: z * 0.38 }}><ButDo size={z * 0.42} /></div></Ro>; };
/** bục tranh luận có micro */
const Buc: React.FC<{ w?: number; h?: number; ten: React.ReactNode; c?: string; size?: number }> = ({ w: W = 420, h: H = 250, ten, c = "#B7793C", size = 56 }) => <div style={{ position: "relative", width: W, height: H }}><svg width={W} height={H} viewBox="0 0 420 250" preserveAspectRatio="none" style={{ display: "block", overflow: "visible" }}><path d="M52 10 Q30 -34 44 -70" stroke="#A8A29E" strokeWidth={9} fill="none" strokeLinecap="round" /><rect x={30} y={-116} width={36} height={54} rx={18} fill="#A8A29E" transform="rotate(20 48 -90)" /><rect x={30} y={-116} width={36} height={24} rx={12} fill="#E7E5E4" transform="rotate(20 48 -90)" /><path d="M34 34 H386 L364 250 H56Z" fill={c} /><path d="M330 34 H386 L364 250 H318Z" fill="#1C1008" opacity={0.13} /><rect x={8} y={6} width={404} height={36} rx={10} fill="#C98B4B" /><path d="M24 15 H370" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /><path d="M34 42 H386 L385 56 H35Z" fill="#1C1008" opacity={0.18} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 56, height: H - 66, display: "grid", placeItems: "center", textAlign: "center", ...TO(size, "#fff"), whiteSpace: "nowrap" }}>{ten}</div></div>;
/** sổ mở hai trang */
const SoMo: React.FC<{ w?: number; h?: number; bia?: string; children?: React.ReactNode }> = ({ w: W = 640, h: H = 360, bia = "#7C2D12", children }) => <div style={{ position: "relative", width: W, height: H }}><svg width={W} height={H} viewBox="0 0 640 360" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M0 18 H640 V360 H0Z" fill={bia} /><path d="M14 14 Q170 -16 320 20 V344 Q170 310 14 338Z" fill="#FFFDF6" /><path d="M626 14 Q470 -16 320 20 V344 Q470 310 626 338Z" fill="#F7F1E3" /><path d="M320 20 Q300 12 270 8 V322 Q300 330 320 344Z" fill="#1C1008" opacity={0.08} /><path d="M320 20 V344" stroke="#D9C8A8" strokeWidth={4} /></svg>{children}</div>;
const Bang2: React.FC<{ x: number; y: number; w: number; h?: number }> = ({ x, y, w: W, h: H = DAT0 - 640 }) => <svg width={W} height={H} style={{ position: "absolute", left: x, top: y, zIndex: 2, overflow: "visible" }}><rect x={26} y={30} width={W - 52} height={H - 30} fill="#B7793C" /><rect x={26} y={30} width={W - 52} height={16} fill="#1C1008" opacity={0.2} /><rect width={W} height={38} rx={12} fill="#C98B4B" /><path d={`M18 10 H${W - 60}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35} />{[0.33, 0.66].map((k) => <rect key={k} x={W * k} y={50} width={6} height={H - 50} fill="#1C1008" opacity={0.14} />)}</svg>;
/** màn chiếu có slide giảm 27% (hai cột đúng tỷ lệ 1.100 : 800) */
const ManChieu: React.FC<{ w?: number; h?: number; k?: number; chan?: number }> = ({ w: W = 680, h: H = 390, k = 1, chan = 0 }) => <div style={{ position: "relative", width: W, height: H + chan }}>{chan > 0 && <svg width={W} height={chan + 10} style={{ position: "absolute", left: 0, top: H - 6 }}><path d={`M${W / 2} 0 V${chan} M${W / 2} ${chan * 0.4} L${W / 2 - 110} ${chan + 4} M${W / 2} ${chan * 0.4} L${W / 2 + 110} ${chan + 4}`} stroke="#57504A" strokeWidth={14} strokeLinecap="round" /></svg>}<div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, boxSizing: "border-box", border: "14px solid #44403C", borderRadius: 22, background: "#fff" }}><div style={{ position: "absolute", inset: 0, opacity: k }}><div style={{ position: "absolute", left: W * 0.07, bottom: 24, width: W * 0.13, height: H * 0.68, background: "#A8A29E", borderRadius: "10px 10px 0 0" }} /><div style={{ position: "absolute", left: W * 0.23, bottom: 24, width: W * 0.13, height: H * 0.68 * (800 / 1100), background: C.bad, borderRadius: "10px 10px 0 0" }} /><div style={{ position: "absolute", left: W * 0.4, right: 20, top: H * 0.26, textAlign: "center", ...TO(H * 0.3, C.bad) }}>−27%</div></div></div></div>;
/** lá cờ đỏ đánh số chỗ đáng nghi */
const Co: React.FC<{ n: React.ReactNode; h?: number }> = ({ n, h: H = 400 }) => <div style={{ position: "relative", width: 230, height: H }}><svg width={230} height={H} style={{ display: "block", overflow: "visible" }}><path d={`M16 6 V${H}`} stroke="#57504A" strokeWidth={14} strokeLinecap="round" /><path d="M22 10 Q80 -10 126 14 T226 14 V152 Q174 172 126 152 T22 148Z" fill={C.bad} /><path d="M126 14 T226 14 V152 Q174 172 126 152Z" fill="#1C1008" opacity={0.1} /></svg><div style={{ position: "absolute", left: 22, top: 22, width: 204, textAlign: "center", ...TO(104, "#fff") }}>{n}</div></div>;

/** mọc từ mặt đất lên, chỉ lố chừng 3% để vật cao không chạm tiêu đề */
const Moc: React.FC<{ at: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), p = swing(f, at - 3, 13.5, 120), yen = f > at + 26; return <div style={{ position: "absolute", ...style, transform: yen ? undefined : `scale(${1 + (1 - p) * 0.08}, ${Math.max(0, p)})`, transformOrigin: "50% 100%", opacity: muot(f, at - 3, at + 7, 0, 1) }}>{children}</div>; };

/* ---------- 00. Câu trả lời trơn tru, cái cân lệch ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), giam = w(b, 1, "giảm"), cat = w(b, 1, "cắt"), slide = w(b, 3, "slide"), hop = w(b, 3, "họp");
  const keo = Math.max(0, Math.sin(muot(f, cat - 8, cat + 14, 0, 1) * Math.PI)), hai = muot(f, cat + 4, cat + 18, 0, 1), chep = muot(f, t3 + 10, slide + 4, 0, 1);
  const lech = 0.55 * swing(f, w(b, 4, "hai") + 6, 9, 60) - 1.35 * swing(f, w(b, 5, "ba") - 2, 9, 60);
  const hop3 = (c: string, n: number, at: number[]) => <div style={{ position: "relative", width: 290, height: 236 }}>{Array.from({ length: n }, (_, i) => <Pop key={i} at={at[i]} kieu="xoay" style={{ left: i === 2 ? 77 : i * 146 + 4, top: i === 2 ? 8 : 122 }}><div style={{ width: 138, height: 108, borderRadius: 16, background: c, boxShadow: "inset -20px 0 0 rgba(28,16,8,.1), inset 0 7px 0 rgba(255,255,255,.3), inset 0 -10px 0 rgba(28,16,8,.12)", textAlign: "center", ...TO(68, "#fff"), lineHeight: "98px" }}>T{i + 1}</div></Pop>)}</div>;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Ng at={0} x={100} size={450} shirt={SKY} look="bob" mood="neutral" moc={[[t2, "happy"]]} />
        <Ro at={0} x={1360} size={450} c={B1} mood="blank" moc={[[s(b, 1) - 4, "ok"]]} />
        <Khi den={t2 + 2} d={10}><Bong at={3} x={180} y={150} size={56}>Doanh thu quý này ra sao<br />so với quý trước?</Bong></Khi>
        <Khi tu={t2 - 2} d={9}><Dau0 at={t2} size={84} base={<>Gọn gàng, <Acc>chắc nịch</Acc></>} /></Khi>
        <Bong at={giam - 3} x={1060} y={236} size={88} c={B1} duoi="phai"><span style={{ color: C.bad }}>Giảm 27%</span></Bong>
        <Khi den={w(b, 1, "nên") + 4} d={10}><Moc at={2} style={{ left: 740, top: DAT0 - 372 }}><Icon name="laptop" size={430} /></Moc></Khi>
        {/* cắt bớt ngân sách: kéo cắt đôi cọc tiền */}
        <Moc at={w(b, 1, "nên")} style={{ left: 640, top: DAT0 - 226 }}><div style={{ position: "relative", width: 620, height: 226 }}>{[0, 1, 2, 3].map((i) => <React.Fragment key={i}>{[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: 90, top: 172 - i * 54, clipPath: k ? "inset(-6px -6px -6px 56%)" : "inset(-6px 44% -6px -6px)", transform: `translate(${(k ? 74 : -26) * hai}px, 0)` }}><ToTien w={320} /></div>)}</React.Fragment>)}</div></Moc>
        <Dc x={835} y={330 + muot(f, cat - 8, cat + 6, 0, 90) - muot(f, cat + 14, cat + 30, 0, 50)} z={4} o={ti(f, w(b, 1, "nên") + 4)}><svg width={214} height={290} viewBox="0 0 170 230" style={{ overflow: "visible" }}>{[1, -1].map((d) => <g key={d} transform={`rotate(${180 + d * (9 + 17 * (1 - keo))} 85 112)`}><path d="M76 118 L82 8 Q92 14 95 118Z" fill={d > 0 ? "#CBD5E1" : "#94A3B8"} /><circle cx={85 + d * 22} cy={180} r={30} fill="none" stroke={ROSE} strokeWidth={17} /><path d={`M85 112 L${85 + d * 14} 156`} stroke={ROSE} strokeWidth={17} strokeLinecap="round" /></g>)}<circle cx={85} cy={112} r={9} fill="#475569" /></svg></Dc>
        {/* nơ và huy chương: trông rất đáng tin */}
        <Pop at={w(b, 2, "giọng")} kieu="xoay" style={{ left: 1486, top: DAT0 - 100, zIndex: 3 }}><svg width={200} height={92} viewBox="0 0 200 92"><path d="M96 46 L14 6 Q4 46 14 86Z M104 46 L186 6 Q196 46 186 86Z" fill={ROSE} /><path d="M96 46 L14 86 Q8 66 8 50Z M104 46 L186 86 Q192 66 192 50Z" fill="#1C1008" opacity={0.17} /><rect x={78} y={22} width={44} height={48} rx={12} fill="#BE123C" /></svg></Pop>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      {/* chép vô slide, đem lên họp */}
      <Phase from={t3} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Chép vô slide, <Acc>đem lên họp</Acc></>} />
        <Moc at={t3} style={{ left: 560, top: 236 }}><ManChieu w={700} h={410} k={ti(f, slide)} chan={DAT0 - 236 - 410} /></Moc>
        <Ng at={t3} x={100} size={450} shirt={SKY} look="bob" mood="happy" raise />
        <Dc x={440 + 330 * chep} y={560 - 190 * chep - Math.sin(chep * Math.PI) * 90} r={-14 + 14 * chep} z={5} o={ti(f, t3 + 6) * muot(f, slide + 2, slide + 12, 1, 0)}><div style={{ width: 270, background: "#fff", border: "5px solid #C4B5FD", borderRadius: 18, padding: "24px 0", textAlign: "center", ...TO(84, C.bad) }}>−27%</div></Dc>
        {([[VEST, "short", 1250], [EMERALD, "glasses", 1530]] as const).map(([c, l, x], i) => <Ng key={c} at={t3 + 4 + i * 5} x={x} size={330} y={DAT0 - 330 - 74} shirt={c} look={l} tie={!i} mood="neutral" moc={[[hop + 6, "happy"]]} />)}
        <Moc at={t3 + 3} style={{ left: 1230, top: DAT0 - 120, zIndex: 3 }}><svg width={620} height={120}><rect x={30} y={20} width={560} height={100} fill="#B7793C" /><rect x={30} y={30} width={560} height={14} fill="#1C1008" opacity={0.2} /><rect width={620} height={34} rx={11} fill="#C98B4B" /></svg></Moc>
      </Phase>
      {/* cân hai tháng với ba tháng */}
      <Phase from={t4} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Quý này mới <Acc>chạy hai tháng</Acc></>} steps={[[t7, <><Acc c={C.bad}>Phép so</Acc> thì sai</>], [t6, <>Số <Acc c="#047857">không bịa</Acc></>], [t5, <>Hai tháng, so với <Acc c={C.bad}>ba tháng</Acc></>]]} />
        <Ng at={t4} x={90} size={370} shirt={SKY} look="bob" mood="neutral" moc={[[t7, "worried"]]} />
        <Moc at={t4} style={{ left: 510, top: DAT0 - 524 }}><CanDia w={900} nghieng={lech} trai={hop3("#BDB6AF", 3, [w(b, 5, "ba") - 6, w(b, 5, "ba") - 2, w(b, 5, "ba") + 2])} phai={hop3("#A78BFA", 2, [t4 + 8, w(b, 4, "hai")])} /></Moc>
        <Chu at={t5} x={1000 - 382} y={232} w={420} size={56} c="#57534E">quý trước</Chu><Chu at={t4 + 6} x={960 + 342} y={232} w={420} size={56} c={B1}>quý này</Chu>
        <Ro at={t4 + 4} x={1470} size={370} c={B1} mood="ok" moc={[[t7, "sad"]]} />
        <Dau at={w(b, 6, "bịa") - 4} x={478} y={716} size={62} c={C.ok} goc={-6}>SỐ THẬT</Dau><Dau at={w(b, 7, "sai")} x={1090} y={694} size={88} goc={-7}>SO SAI</Dau>
        <Note top={862}>T1, T2, T3 là tháng thứ mấy trong quý · tình huống minh hoạ</Note>
      </Phase>
      {/* cả phòng im re */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Pop at={t8} kieu="cuon" style={{ left: 640, top: 222 }}><ManChieu w={640} h={330} /></Pop>
        <Dau0 at={t8} size={84} base={<>Và <Acc c={C.bad}>không ai hỏi lại</Acc></>} />
        {([[SKY, "bob"], [VEST, "short"], [EMERALD, "glasses"], [ROSE, "bun"], [AMBER, "curly"]] as const).map(([c, l], i) => <React.Fragment key={c}><Ng at={t8 + i * 2} x={[110, 440, 780, 1120, 1450][i]} y={DAT0 - 110 - 340 + (i === 2 ? 26 : 0)} size={350} shirt={c} look={l} tie={i === 1} mood="blank" /></React.Fragment>)}
        {[0, 1, 3, 4].map((i, k) => <Pop key={i} at={w(b, 8, "không") + k * 4} kieu="xoay" style={{ left: [180, 420, 0, 1290, 1560][i], top: [286, 236, 0, 236, 286][i], zIndex: 3 }}><svg width={190} height={92} viewBox="0 0 190 92" style={{ overflow: "visible" }}><path d="M36 0 H154 a36 36 0 0 1 36 36 a36 36 0 0 1 -36 36 H90 L66 100 L64 72 H36 a36 36 0 0 1 -36 -36 a36 36 0 0 1 36 -36Z" fill="#DAD5CF" />{[56, 95, 134].map((x, j) => <circle key={x} cx={x} cy={36} r={11} fill="#78716C" opacity={0.45 + 0.55 * Math.max(0, Math.sin(f / 6 - j * 0.9))} />)}</svg></Pop>)}
        <Bang2 x={100} y={DAT0 - 150} w={1720} h={150} />
      </Phase>
    </>
  );
};

/* ---------- 01. Tự soi gương · tự chấm bài · kế toán và kiểm toán · sân khấu tranh luận ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), dung = w(b, 1, "đúng"), kt = w(b, 5, "Kế"), kiem = w(b, 5, "kiểm"), but = w(b, 5, "bút"), mot = w(b, 9, "một"), hai = w(b, 9, "chuyên") - 8;
  const gat = f > dung ? Math.sin((f - dung) / 3.6) * 4 * Math.max(0, 1 - (f - dung) / 50) : 0, doc = Math.sin(f / 7) * 3 * ti(f, s(b, 1)) * muot(f, dung - 10, dung - 2, 1, 0);
  const cham = [0, 1, 2].map((i) => t2 + 26 + i * 15), but1 = cham.reduce((a, t, i) => a + (i ? 118 * muot(f, t - 9, t - 1, 0, 1) : 0), 0), khoanh = muot(f, but + 2, but + 20, 0, 1), goc = khoanh * Math.PI * 2 - Math.PI * 0.8;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Kêu nó <Acc>tự kiểm tra?</Acc></>} steps={[[dung, <>Nó gật: <Acc c={C.bad}>đúng rồi đó</Acc></>], [s(b, 1), <>Nó tự <Acc>đọc lại một lượt</Acc></>]]} />
        <Ng at={0} x={90} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[dung + 6, "happy"]]} />
        <Khi den={dung}><Bong at={5} x={130} y={286} size={54}>Kiểm tra lại giúp!</Bong></Khi>
        <Dc r={gat + doc} goc="800px 836px"><Ro at={0} x={590} size={420} c={B1} /></Dc>
        {/* tấm gương đứng: người soát cũng chính là nó */}
        <Moc at={3} style={{ left: 1160, top: 226 }}><div style={{ position: "relative", width: 560, height: DAT0 - 226 }}><svg width={560} height={610} viewBox="0 0 560 610" style={{ position: "absolute", left: 0, top: 0 }}><path d="M70 610 L130 540 H430 L490 610Z" fill="#8A5A34" /><rect x={20} y={0} width={520} height={576} rx={150} fill="#B7793C" /><rect x={20} y={0} width={520} height={576} rx={150} fill="none" stroke="#fff" strokeWidth={6} opacity={0.25} /></svg><div style={{ position: "absolute", left: 50, top: 30, width: 460, height: 516, borderRadius: 124, overflow: "hidden", background: "linear-gradient(135deg,#E0F2FE,#BAE0F5)" }}><div style={{ position: "absolute", left: 40, top: 128, transform: `scaleX(-1) rotate(${gat + doc}deg)`, transformOrigin: "50% 95%", opacity: 0.92 }}><May size={390} c={B1} /></div><svg width={460} height={516} style={{ position: "absolute", left: 0, top: 0 }}><path d="M60 330 L250 40 H320 L90 390Z" fill="#fff" opacity={0.36} /></svg></div></div></Moc>
        <Bong at={dung - 2} x={690} y={236} size={62} c={B1}>Đúng rồi đó!</Bong>
      </Phase>
      {/* học trò tự chấm bài của mình */}
      <Phase from={t2} to={t4 - 2}>
        <Dau0 at={t2} size={84} base={<>Học trò <Acc>tự chấm bài mình</Acc></>} steps={[[t3, <>Nghĩ sai, <Acc c={C.bad}>chấm cũng sai theo</Acc></>]]} />
        <Dat y={DAT0} />
        <Ng at={t2} x={150} size={500} shirt={EMERALD} look="short" mood="neutral" moc={[[cham[0], "happy"], [w(b, 3, "sai") + 8, "worried"]]} />
        <Pop at={t2 + 3} kieu="xoay" style={{ left: 820, top: 224 }}><div style={{ position: "relative", width: 820, height: DAT0 - 224, boxSizing: "border-box", borderRadius: "22px 22px 0 0", background: "#fff", border: "5px solid #D6D3D1", borderBottom: 0, overflow: "hidden" }}><svg width={820} height={610} style={{ position: "absolute", left: 0, top: 0 }}><path d="M112 0 V610" stroke="#FCA5A5" strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${132 + i * 118} H820`} stroke="#DBEAFE" strokeWidth={5} />)}</svg><div style={{ position: "absolute", left: 150, top: 34, ...TO(70, "#78716C") }}>Bài làm</div>
          {([["6 × 7 = 42", 1], ["7 × 8 = 54", 0], ["9 × 6 = 56", 0]] as [string, number][]).map(([q, ok], i) => { const a = w(b, 3, "sai") + i * 5, k = ok ? 0 : ti(f, a, 12); return <div key={q} style={{ position: "absolute", left: 150, top: 146 + i * 118, ...TO(84, pha(f, ok ? 9999 : a, C.ink, C.bad, 12)), fontVariantNumeric: "tabular-nums" }}>{q}<div style={{ position: "absolute", left: -8, bottom: -6, height: 9, borderRadius: 5, width: 420 * k, background: C.bad }} /></div>; })}
          <svg width={820} height={610} style={{ position: "absolute", left: 0, top: 0 }}>{cham.map((a, i) => <path key={i} d={`M650 ${190 + i * 118} l26 28 l58 -70`} pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, a, a + 9, 1, 0)} opacity={ti(f, a, 3)} fill="none" stroke={i ? pha(f, w(b, 3, "chấm") + 4, C.ok, C.bad, 14) : C.ok} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />)}</svg></div></Pop>
        {/* bàn học và cây bút của chính nó */}
        <Dc x={1500 + Math.sin(f / 3) * 7 * ti(f, cham[0] - 4) * muot(f, cham[2] + 8, cham[2] + 14, 1, 0) + muot(f, cham[2] + 12, cham[2] + 26, 0, 130)} y={196 + but1 - muot(f, cham[2] + 12, cham[2] + 26, 0, 110)} z={4} o={ti(f, t2 + 10)}><ButDo size={250} r={38} /></Dc>
        <Pop at={w(b, 3, "chấm") + 6} kieu="xoay" style={{ left: 1620, top: 610 }}><svg width={190} height={190} viewBox="0 0 190 190" style={{ overflow: "visible" }}><circle cx={95} cy={95} r={86} fill="#fff" stroke={C.bad} strokeWidth={13} /><text x={95} y={128} textAnchor="middle" style={{ font: `800 100px ${DISPLAY}` }} fill={C.bad}>10</text></svg></Pop>
      </Phase>
      {/* kế toán lập sổ, kiểm toán cầm bút đỏ */}
      <Phase from={t4} to={t8 - 2}>
        <Dau0 at={t4} size={84} base={<>Ngoài đời, <Acc>giải lâu rồi</Acc></>} steps={[[w(b, 7, "được"), <>Người soát <Acc c={C.bad}>được trả công để nghi</Acc></>], [t6, <>Không phải <Acc>vì kế toán dở</Acc></>], [t5, <>Người lập sổ, <Acc c={C.bad}>người cầm bút đỏ</Acc></>]]} />
        <Dat y={DAT0} />
        <Bang2 x={100} y={650} w={1720} h={DAT0 - 650} />
        <Moc at={t4 + 2} style={{ left: 650, top: 276, zIndex: 3 }}><SoMo w={620} h={382}><div style={{ position: "absolute", left: 38, top: 40 }}>{[170, 220, 190, 140, 206].map((q, i) => <div key={i} style={{ width: muot(f, kt + 6 + i * 6, kt + 18 + i * 6, 30, q), height: 18, borderRadius: 9, background: "#D9CDB8", marginBottom: 42 }} />)}</div><div style={{ position: "absolute", left: 330, top: 24, width: 250, textAlign: "right", ...TO(46), lineHeight: "60px", fontVariantNumeric: "tabular-nums" }}>{["1.250", "860", "2.400", "315", "980"].map((v, i) => <div key={v} style={{ opacity: ti(f, kt + 10 + i * 6) }}>{v}</div>)}</div>
          <svg width={620} height={382} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M430 176 C426 134 598 130 602 174 C604 220 434 224 430 176" fill="none" stroke={C.bad} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - khoanh} opacity={ti(f, but, 4)} /></svg></SoMo></Moc>
        {/* bàn tính gỗ */}
        <Moc at={t4} style={{ left: 120, top: 496, zIndex: 1 }}><svg width={210} height={156} viewBox="0 0 210 156"><rect x={7} y={7} width={196} height={142} rx={14} fill="none" stroke="#8A5A34" strokeWidth={14} />{[42, 78, 114].map((y, r) => <g key={y}><path d={`M14 ${y} H196`} stroke="#A8A29E" strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={32 + i * 24 + (i > 1 + (r % 2) ? 46 : 0)} cy={y} rx={11} ry={15} fill={[ROSE, AMBER, SKY][r]} />)}</g>)}</svg></Moc>
        <Ng at={t4 + 5} x={310} y={650 - 372} size={400} shirt={ROSE} look="bun" mood="neutral" moc={[[t6, "happy"]]} z={1} />
        <Ng at={kiem - 4} x={1290} y={650 - 372} size={400} shirt={VEST} look="glasses" mood="neutral" z={1} />
        <Chu at={kt + 4} x={510} y={722} w={440} size={62} c="#fff">kế toán</Chu><Chu at={kiem + 4} x={1490} y={722} w={440} size={62} c="#fff">kiểm toán</Chu>
        <Dc z={5} o={ti(f, w(b, 5, "cầm"))} x={650 + 516 + Math.cos(goc) * 86 - 3 + muot(f, but + 22, but + 40, 0, 96)} y={276 + 176 + Math.sin(goc) * 44 - 196 + muot(f, but + 22, but + 40, 0, 30)}><ButDo size={210} r={30} /></Dc>
        <Khi tu={t7} style={{ zIndex: 5 }}><Dc x={muot(f, t7, t7 + 40, 700, 840) + Math.sin(f / 13) * 14} y={350 + Math.cos(f / 11) * 10}><Lup size={270} /></Dc></Khi>
        {[0, 1, 2, 3].map((i) => { const a = w(b, 7, "trả") + i * 5; return f < a ? null : <Dc key={i} z={4} x={1706} y={650 - 84 - i * 22 - nay(f, a, 10) * 220} o={ti(f, a, 4)}><svg width={100} height={84}><ellipse cx={50} cy={62} rx={46} ry={17} fill="#D97706" /><ellipse cx={50} cy={50} rx={46} ry={17} fill="#FBBF24" /><ellipse cx={50} cy={50} rx={32} ry={10} fill="none" stroke="#D97706" strokeWidth={3} /></svg></Dc>; })}
      </Phase>
      {/* sân khấu tranh luận */}
      <Phase from={t8}>
        <Pop at={t8} kieu="cuon" style={{ left: 100, top: 216 }}><svg width={1720} height={626} style={{ display: "block" }}><rect width={1720} height={540} rx={26} fill="#3B1D5E" /><path d="M430 0 L180 540 H760Z M1290 0 L960 540 H1540Z" fill="#fff" opacity={0.1} /><path d="M0 0 H150 Q120 270 170 540 H0Z M1720 0 H1570 Q1600 270 1550 540 H1720Z" fill="#9F1239" /><path d="M46 0 Q30 270 60 540 M96 0 Q80 270 112 540 M1674 0 Q1690 270 1660 540 M1624 0 Q1640 270 1608 540" stroke="#1C1008" strokeWidth={12} opacity={0.2} fill="none" /><rect y={532} width={1720} height={94} rx={12} fill="#C98B4B" /><rect y={532} width={1720} height={16} fill="#fff" opacity={0.25} /></svg></Pop>
        <Dau0 at={t8} size={84} base={<>Với AI <Acc>cũng làm vậy được</Acc></>} steps={[[t10, <>Tiếng nghề: <Acc>dual agent debate</Acc></>]]} />
        {([[330, "trả lời", mot, "#6D28D9"], [1130, "tìm chỗ sai", hai, "#9A3412"]] as [number, string, number, string][]).map(([x, t, a, c], i) => <React.Fragment key={t}>{i ? <RoSoi at={a} x={x + 30} y={DAT0 - 50 - 240 - 270} size={400} mood="sad" /> : <Ro at={a} x={x + 30} y={DAT0 - 50 - 240 - 270} size={400} c={B1} mood="ok" />}
          <Moc at={t8 + 6 + i * 5} style={{ left: x, top: DAT0 - 50 - 240, zIndex: 3 }}><Buc w={460} h={240} c={pha(f, a, "#8A7661", c, 12)} ten={<span style={{ opacity: ti(f, a + 4) }}>{t}</span>} size={68} /></Moc></React.Fragment>)}
        {/* lời qua tiếng lại */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const a = hai + 14 + i * 13, u = Math.min(1, Math.max(0, (f - a) / 22)), pf = i % 2; return f < a || u >= 1 ? null : <Dc key={i} z={4} o={Math.min(1, u * 6, (1 - u) * 6)} x={pf ? 1010 - 210 * u : 800 + 210 * u} y={pf ? 300 : 440 - Math.sin(u * Math.PI) * 74}><svg width={136} height={110} viewBox="0 0 92 74"><path d="M20 0 H72 a20 20 0 0 1 20 20 V36 a20 20 0 0 1 -20 20 H46 L28 74 L28 56 H20 a20 20 0 0 1 -20 -20 V20 a20 20 0 0 1 20 -20Z" fill={pf ? "#FDBA74" : "#C4B5FD"} /><text x={46} y={42} textAnchor="middle" style={{ font: `800 40px ${DISPLAY}` }} fill="#1C1917">{pf ? "?" : "!"}</text></svg></Dc>; })}
      </Phase>
    </>
  );
};

/* ---------- 02. Ba lá cờ đỏ: cùng kỳ · lọc · mẫu số ---------- */
const KY = 0.44, QT = [360, 380, 360], QN = [390, 410];
const lat = (cx: number, cy: number, r: number, a0: number, a1: number) => { const p = (a: number) => `${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`; return `M${cx} ${cy} L${p(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}Z`; };
/** bánh tròn đứng trên đế, miếng 12% kéo ra theo k; miếng = đúng 12% hình tròn */
const Banh12: React.FC<{ r: number; k: number; c: string }> = ({ r, k, c }) => { const a = -Math.PI / 2 - 0.12 * Math.PI, e = -Math.PI / 2 + 0.12 * Math.PI, R = r * 2 + 40, m = r + 20; return <svg width={R} height={R + 26} viewBox={`0 0 ${R} ${R + 26}`} style={{ display: "block", overflow: "visible" }}><path d={`M${m - r * 0.6} ${R + 26} L${m - r * 0.3} ${m + r * 0.7} H${m + r * 0.3} L${m + r * 0.6} ${R + 26}Z`} fill="#8A5A34" /><path d={lat(m, m, r, e, a + Math.PI * 2)} fill={c} /><path d={lat(m, m, r * 0.86, e, a + Math.PI * 2)} fill="#fff" opacity={0.42} /><path d={lat(m, m, r, 0.2, Math.PI * 0.72)} fill="#1C1008" opacity={0.08} /><g transform={`translate(0 ${-26 * k})`}><path d={lat(m, m, r, a, e)} fill={C.bad} /><path d={lat(m, m, r * 0.86, a, e)} fill="#fff" opacity={0.18} /></g></svg>; };
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13), t14 = s(b, 14), giam = w(b, 5, "giảm"), tang = w(b, 5, "tăng"), luot = w(b, 11, "lượt"), ng = w(b, 11, "người"), con = w(b, 8, "chỉ");
  const cat = muot(f, t3 + 10, t3 + 40, 0, 1), do3 = muot(f, tang - 12, tang + 2, 0, 1), chay = f - t12;
  const thap = (x: number, v: number[], c: string, at: number) => { let y = 0; return <>{v.map((q, i) => { const h = q * KY, day = y; y += h; const a = at + i * 5, bo = v.length === 3 && i === 2; return f < a ? null : <Dc key={i} z={bo ? 3 : 2} x={x + (bo ? -330 * cat : 0)} y={DAT0 - day - h - nay(f, a, 10) * 60} r={bo ? -14 * cat : 0} o={ti(f, a, 5) * (bo ? muot(f, t3 + 20, t3 + 36, 1, 0) : 1)}><div style={{ width: 280, height: h - 6, borderRadius: 16, background: c, boxShadow: "inset -40px 0 0 rgba(28,16,8,.1), inset 0 8px 0 rgba(255,255,255,.28)", display: "grid", placeItems: "center", ...TO(54, "#fff") }}>tháng {i + 1}</div></Dc>; })}</>; };
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Con thứ hai <Acc c={B2}>hỏi gì?</Acc></>} steps={[[t1, <>Đúng <Acc c={C.bad}>ba câu</Acc></>]]} />
        <RoSoi at={0} x={150} size={520} mood="sad" />
        <Khi den={t1 + 2} d={8}><Bong at={3} x={800} y={270} size={170} c={B2}>?</Bong></Khi>
        {[1, 2, 3].map((n, i) => <Moc key={n} at={t1 - 2 + i * 6} style={{ left: 880 + i * 320, top: DAT0 - 520 + i * 0 }}><Lac at={t1 + 6 + i * 6} goc={5}><Co n={n} h={520} /></Lac></Moc>)}
      </Phase>
      {/* gỡ tháng thứ ba khỏi quý trước */}
      <Phase from={t2} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<><Acc c={C.bad}>Cờ 1:</Acc> có so cùng kỳ không?</>} steps={[[tang - 4, <>Cùng kỳ thì <Acc c="#047857">tăng 8%</Acc></>]]} />
        {thap(190, QT, "#A8A29E", t2)}{thap(640, QN, B1, t2 + 4)}
        <div style={{ position: "absolute", left: 190, top: DAT0 - 1100 * KY, width: 280, height: 360 * KY - 6, boxSizing: "border-box", borderRadius: 16, border: "7px dashed #C7C2BC", opacity: ti(f, t3 + 20, 14) }} />
        <Khi den={t3 + 18} d={10}><Chu at={t2 + 14} x={330} y={DAT0 - 1100 * KY - 92} w={400} size={76} c="#57534E">1.100</Chu></Khi>
        <Chu at={w(b, 3, "740")} x={330} y={DAT0 - 740 * KY - 128} w={400} size={88}>740</Chu>
        <Khi tu={t2 + 14}><Chu at={t2 + 14} x={780} y={DAT0 - 800 * KY - 102} w={400} size={88} c={pha(f, t4, "#57534E", B1, 12)}>800</Chu></Khi>
        {/* bảng −27% đổ xuống, bảng +8% dựng lên */}
        <div style={{ position: "absolute", left: 0, top: 200, width: 1920, height: DAT0 - 200, overflow: "hidden" }}><Dc y={do3 * 470}><Moc at={giam - 4} style={{ left: 1010, top: DAT0 - 630 }}><svg width={420} height={430}><path d="M210 170 V430" stroke="#8A5A34" strokeWidth={24} /><rect width={420} height={210} rx={30} fill="#A8A29E" /><path d="M0 170 H420 V180 a30 30 0 0 1 -30 30 H30 a30 30 0 0 1 -30 -30Z" fill="#1C1008" opacity={0.15} /><text x={210} y={138} textAnchor="middle" style={{ font: `800 126px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">−27%</text></svg></Moc></Dc></div>
        <Moc at={tang} style={{ left: 1000, top: DAT0 - 490, zIndex: 3 }}><svg width={440} height={490}><path d="M220 200 V490" stroke="#8A5A34" strokeWidth={26} /><rect width={440} height={260} rx={34} fill={EMERALD} /><path d="M0 214 H440 V226 a34 34 0 0 1 -34 34 H34 a34 34 0 0 1 -34 -34Z" fill="#1C1008" opacity={0.15} /><text x={220} y={172} textAnchor="middle" style={{ font: `800 160px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">+8%</text></svg></Moc>
        <RoSoi at={t2 + 2} x={1440} size={360} mood="sad" moc={[[tang + 6, "ok"]]} />
        <Note top={862}>triệu đồng · xám: quý trước, tím: quý này · số minh hoạ</Note>
      </Phase>
      {/* 32 ghế, 9 ghế trống */}
      <Phase from={t6} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<><Acc c={C.bad}>Cờ 2:</Acc> lọc có đúng không?</>} steps={[[con, <>900 ghế <Acc c={C.bad}>không có ai ngồi</Acc></>]]} />
        {Array.from({ length: 32 }, (_, i) => { const h = Math.floor(i / 8), c = i % 8, vang = [2, 5, 8, 12, 15, 17, 22, 27, 30].indexOf(i), a = t6 + 2 + h * 5 + c, k = vang < 0 ? 0 : muot(f, w(b, 8, "chín") + 4 + vang * 3, w(b, 8, "chín") + 22 + vang * 3, 0, 1), sz = 150; return f < a ? null : <Dc key={i} z={h + 1} x={104 + c * 134} y={214 + h * 148 + (1 - ti(f, a, 9)) * 26} o={ti(f, a, 7)}>
          <svg width={128} height={176} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={8} y={24} width={112} height={150} rx={26} fill="#9F1239" /><path d="M94 24 a26 26 0 0 1 26 26 V174 H98Z" fill="#1C1008" opacity={0.18} /><path d="M24 44 Q28 36 40 35" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.4} /></svg>
          <div style={{ position: "absolute", left: 64 - sz / 2, top: 26, opacity: 1 - k }}><Person size={sz} shirt={["#0EA5E9", "#F59E0B", "#10B981", "#8B5CF6", "#F43F5E", "#64748B"][(i * 5 + h) % 6]} look={(["short", "long", "bob", "glasses", "bun", "curly"] as const)[(i * 7 + h) % 6]} mood="neutral" /></div>
          {vang >= 0 && <svg width={80} height={58} style={{ position: "absolute", left: 24, top: 74, opacity: k }}><rect width={80} height={58} rx={8} fill="#fff" /><circle cx={22} cy={24} r={9} fill="#A8A29E" /><path d="M8 48 q14 -18 28 0Z" fill="#A8A29E" /><path d="M46 22 H70 M46 38 H64" stroke="#D6D3D1" strokeWidth={6} strokeLinecap="round" /></svg>}
          <svg width={128} height={176} style={{ position: "absolute", left: 0, top: 0 }}><rect x={0} y={136} width={128} height={40} rx={12} fill="#BE123C" /><rect x={0} y={136} width={128} height={9} rx={4} fill="#fff" opacity={0.25} /></svg></Dc>; })}
        <Pop at={w(b, 7, "3.200") - 2} kieu="treo" style={{ left: 1250, top: 226, width: 560 }}><div style={{ background: "#292524", borderRadius: 30, padding: "16px 0 26px", textAlign: "center", boxShadow: "inset 0 -12px 0 rgba(0,0,0,.35)" }}><div style={{ ...TO(148, pha(f, con, "#FDE68A", "#6EE7B7", 16)), lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>{(Math.round(muot(f, w(b, 8, "chín") + 4, w(b, 8, "chín") + 48, 32, 23)) / 10).toFixed(1).replace(".", ".")}00</div><div style={TO(52, "#fff")}>khách đang hoạt động</div></div></Pop>
        <RoSoi at={t6 + 4} x={1345} size={330} mood="sad" z={3} />
        <Note top={862}>số minh hoạ · mỗi ghế là 100 khách</Note>
      </Phase>
      {/* 12% của cái bánh nào */}
      <Phase from={t9} to={t12 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<><Acc c={C.bad}>Cờ 3:</Acc> chia cho cái gì?</>} steps={[[luot - 4, <>12% của <Acc c={C.bad}>cái bánh nào?</Acc></>]]} />
        <RoSoi at={t9} x={1410} size={400} mood="sad" />
        <Khi den={luot + 2} d={10}><Moc at={t9 + 2} style={{ left: 400, top: 260 }}><svg width={760} height={576} viewBox="0 0 760 576" style={{ overflow: "visible" }}><ellipse cx={380} cy={552} rx={360} ry={26} fill="#CBD5E1" /><ellipse cx={380} cy={542} rx={300} ry={17} fill="#fff" opacity={0.75} /><path d={lat(380, 536, 500, -Math.PI / 2 - 0.12 * Math.PI, -Math.PI / 2 + 0.12 * Math.PI)} fill={C.bad} /><path d={lat(380, 536, 440, -Math.PI / 2 - 0.12 * Math.PI, -Math.PI / 2 + 0.12 * Math.PI)} fill="#fff" opacity={0.18} /><text x={380} y={208} textAnchor="middle" style={{ font: `800 104px ${DISPLAY}`, letterSpacing: "-.05em" }} fill="#fff" opacity={ti(f, w(b, 10, "mười"), 10)}>12%</text></svg></Moc></Khi>
        <Moc at={luot} style={{ left: 170, top: DAT0 - 546 }}><Banh12 r={240} k={muot(f, luot + 10, luot + 24, 0, 1)} c="#A78BFA" /></Moc>
        <Moc at={ng} style={{ left: 900, top: DAT0 - 326 }}><Banh12 r={130} k={muot(f, ng + 10, ng + 24, 0, 1)} c="#FDBA74" /></Moc>
        <Chu at={luot + 4} x={430} y={530} w={460} size={72} c="#4C1D95">lượt ghé</Chu><Chu at={ng + 4} x={1050} y={408} w={560} size={58} c="#9A3412">người đã bỏ giỏ</Chu>
        <Note top={862}>miếng đỏ đúng 12% mỗi bánh · cỡ hai bánh là minh hoạ</Note>
      </Phase>
      {/* máy vẫn báo xanh, phải có người nghi */}
      <Phase from={t12}>
        <Dat y={DAT0} />
        <Dau0 at={t12} size={84} base={<>Máy <Acc>không báo đỏ</Acc></>} steps={[[t14, <>Phải có <Acc c={C.bad}>người nghi</Acc> mới thấy</>], [t13, <>Lệnh vẫn chạy, <Acc c="#047857">bảng vẫn đẹp</Acc></>]]} />
        <Moc at={t12 + 2} style={{ left: 330, top: 220 }}><Coi size={170} /></Moc>
        <Moc at={t12} style={{ left: 120, top: 366, zIndex: 3 }}><svg width={590} height={DAT0 - 366} viewBox="0 0 590 470" style={{ display: "block", overflow: "visible" }}><rect width={590} height={470} rx={34} fill={SLATE} /><path d="M510 0 H556 a34 34 0 0 1 34 34 V436 a34 34 0 0 1 -34 34 H510Z" fill="#1C1008" opacity={0.16} /><path d="M34 22 H470" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /><rect x={44} y={60} width={420} height={150} rx={22} fill="#1E1B2E" /><text x={254} y={158} textAnchor="middle" style={{ font: `800 68px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#6EE7B7">0 lỗi</text>{[0, 1, 2].map((i) => <g key={i}><circle cx={104 + i * 150} cy={270} r={36} fill="#334155" /><circle cx={104 + i * 150} cy={270} r={26} fill={EMERALD} opacity={0.72 + 0.28 * Math.sin(f / 6 - i)} /><circle cx={96 + i * 150} cy={260} r={7} fill="#fff" opacity={0.7} /></g>)}{[[150, 390, 1], [262, 390, -1]].map(([x, y, d]) => <g key={x} transform={`translate(${x} ${y}) rotate(${d * chay * 3 + (d < 0 ? 22 : 0)})`}>{[0, 45, 90, 135].map((a) => <rect key={a} x={-62} y={-13} width={124} height={26} rx={6} fill="#CBD5E1" transform={`rotate(${a})`} />)}<circle r={46} fill="#CBD5E1" /><circle r={20} fill="#64748B" /></g>)}<rect x={440} y={300} width={150} height={170} fill="#1E1B2E" /></svg></Moc>
        <Pop at={t12 + 3} kieu="quet" style={{ left: 600, top: 746, zIndex: 2 }}><Bang w={1220} di={Math.min(chay, t14 - t12) * 5} /></Pop>
        {[-3, -2, -1, 0, 1].map((i) => { const x = 430 + Math.min(chay, t14 - t12) * 5 - i * 330; return x < 440 || x > 1640 ? null : <Dc key={i} z={2} x={x} y={526} o={Math.min(1, (x - 440) / 60, Math.max(0, 1640 - x) / 60) * ti(f, t12 + 4) * (x > 1190 ? muot(f, t14 - 14, t14 - 2, 1, 0) : 1)}><Icon name="sheet" size={236} /></Dc>; })}
        <Khi tu={t14 - 6} style={{ zIndex: 5 }}><Ng at={t14 - 4} x={1420} y={736 - 360} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 14, "mới"), "worried"]]} /></Khi>
        <Dc z={6} x={muot(f, t14, t14 + 22, 1300, 1000)} y={500} o={ti(f, t14 - 2)}><Lup size={350} /></Dc>
        <Bong at={w(b, 14, "nghi")} x={880} y={250} size={64} c={C.bad} duoi="phai">Khoan, mấy tháng?</Bong>
      </Phase>
    </>
  );
};

/* ---------- 03. Không phải đũa thần · ra toà phải có luật ---------- */
const Song: React.FC<{ x: number; y: number; d: 1 | -1; c: string; k: number }> = ({ x, y, d, c, k }) => { const f = useCurrentFrame(); return <svg width={10} height={10} style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: k, transform: "scale(1.3)", transformOrigin: "0 0" }}>{[0, 1, 2].map((i) => { const r = 40 + ((f * 5 + i * 60) % 180), o = Math.min(1, (r - 40) / 30, (220 - r) / 60); return <path key={i} d={`M0 ${-r * 0.7} L${d * r * 0.55} ${-r * 0.4} L${d * r * 0.42} ${-r * 0.12} L${d * r * 0.74} ${r * 0.12} L${d * r * 0.45} ${r * 0.36} L${d * r * 0.55} ${r * 0.7}`} transform={`translate(${d * r * 0.6} 0)`} fill="none" stroke={c} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" opacity={o} />; })}</svg>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6), dua = w(b, 0, "đũa"), bat = w(b, 1, "bắt"), sai = w(b, 1, "sai"), luat = w(b, 2, "luật");
  const vay = Math.sin(f / 6) * 13 * muot(f, dua - 2, dua + 6, 1, 0), gay = swing(f, dua + 6, 8, 90), gan = muot(f, bat - 10, bat + 10, 0, 1), lac = Math.sin((f - bat) / 2.6) * 7 * ti(f, bat + 8) * muot(f, bat + 30, bat + 44, 1, 0);
  const go = muot(f, luat - 12, luat - 4, 0, -34) + muot(f, luat - 3, luat + 2, 0, 52) - muot(f, luat + 10, luat + 22, 0, 18), roi = muot(f, t6 - 2, t6 + 16, 0, 1), on = ti(f, t6 + 8, 14), rung = Math.sin(f * 0.6) * 6 * on;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Cãi nhau <Acc c={C.bad}>không phải đũa thần</Acc></>} steps={[[bat - 2, <>Bắt tay nhau trên <Acc c={C.bad}>số sai</Acc></>], [t1, <>Hai đứa <Acc>cùng đoán</Acc></>]]} />
        <Dc x={gan * 170}><Ro at={0} x={190} size={460} c={B1} mood="ok" moc={[[t1, "blank"], [bat, "ok"]]} /></Dc><Dc x={-gan * 170}><RoSoi at={3} x={1230} size={460} mood="ok" moc={[[t1 + 6, "blank"], [bat, "ok"]]} /></Dc>
        {/* cây đũa thần vung rồi gãy đôi */}
        <Khi den={t1 + 6} d={12}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ti(f, 2) }}><g transform={`rotate(${vay * 0.8} 960 832)`}><path d="M960 820 V560" stroke="#292524" strokeWidth={30} strokeLinecap="round" /><path d="M960 820 V772" stroke="#FDE68A" strokeWidth={30} strokeLinecap="round" /><g transform={`translate(0 ${gay * 34}) rotate(${gay * 128} 960 560)`}><path d="M960 560 V390" stroke="#292524" strokeWidth={30} strokeLinecap="round" /><path d="M960 400 V384" stroke="#FDE68A" strokeWidth={30} strokeLinecap="round" /><path d="M960 262 L980 316 L1036 318 L992 352 L1008 408 L960 376 L912 408 L928 352 L884 318 L940 316Z" fill={pha(f, dua + 6, "#FBBF24", "#BDB6AF", 12)} strokeLinejoin="round" /></g></g>{[0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.05 + f / 22, r = 150 + 18 * Math.sin(f / 7 + i); return <path key={i} d="M0 -15 L4 -4 L15 0 L4 4 L0 15 L-4 4 L-15 0 L-4 -4Z" transform={`translate(${960 + Math.cos(a) * r * 1.2} ${360 + Math.sin(a) * r * 0.62}) scale(1.6)`} fill={AMBER} opacity={muot(f, dua, dua + 10, 1, 0)} />; })}</svg></Khi>
        <Khi tu={t1} den={bat - 2} d={9}><Bong at={w(b, 1, "cùng") - 2} x={300} y={246} size={64} c={B1}>Chắc giảm 30%?</Bong><Bong at={w(b, 1, "cãi")} x={1150} y={246} size={64} c={B2} duoi="phai">Tôi đoán 20%!</Bong></Khi>
        {/* bắt tay */}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, bat + 2) }}><path d={`M${600 + 170 * gan} 640 Q${830} ${700 + lac} 940 ${640 + lac}`} stroke="#94A3B8" strokeWidth={30} fill="none" strokeLinecap="round" /><path d={`M${1290 - 170 * gan} 640 Q${1070} ${700 + lac} 964 ${640 + lac}`} stroke="#94A3B8" strokeWidth={30} fill="none" strokeLinecap="round" /><circle cx={936} cy={640 + lac} r={35} fill={B1} /><circle cx={970} cy={640 + lac} r={35} fill={B2} /></svg>
        <Pop at={w(b, 1, "một", ) > bat ? w(b, 1, "một") : bat + 16} kieu="xoay" style={{ left: 730, top: 246 }}><svg width={460} height={390} style={{ position: "absolute", left: 0, top: 0 }}><path d="M224 180 V390" stroke="#8A5A34" strokeWidth={22} /></svg><div style={{ position: "relative", width: 460, borderRadius: 30, background: "#78716C", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.18)", textAlign: "center", padding: "10px 0 24px", ...TO(140, "#fff") }}>−25%</div></Pop>
        <Dau at={sai} x={1165} y={236} size={100} goc={-8}>SAI</Dau>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      {/* phiên toà */}
      <Phase from={t2} to={t5 - 2}>
        <svg width={1720} height={620} viewBox="0 0 1720 620" style={{ position: "absolute", left: 100, top: 216, opacity: ti(f, t2) }}><path d="M860 0 L1690 130 H30Z" fill="#E7DFD2" /><rect x={50} y={130} width={1620} height={44} fill="#D9CDB8" /><rect x={50} y={174} width={1620} height={446} fill="#F5EFE4" />{[70, 330, 1300, 1560].map((x) => <g key={x}><rect x={x} y={174} width={90} height={446} fill="#E7DFD2" /><path d={`M${x + 24} 196 V620 M${x + 46} 196 V620 M${x + 68} 196 V620`} stroke="#D0C2A9" strokeWidth={7} /><rect x={x - 14} y={174} width={118} height={24} fill="#D9CDB8" /></g>)}</svg>
        <Dau0 at={t2} size={84} base={<>Ra toà, cãi được là <Acc>nhờ có luật</Acc></>} steps={[[t3, <>Luật của dữ liệu: <Acc>định nghĩa</Acc></>]]} />
        <Dat y={DAT0} />
        <Ro at={t2 + 2} x={110} size={420} c={B1} mood="ok" z={2} /><RoSoi at={t2 + 5} x={1370} size={420} mood="sad" moc={[[t3 + 10, "ok"]]} z={2} />
        <Bang2 x={540} y={672} w={840} h={DAT0 - 672} />
        <Moc at={luat - 4} style={{ left: 545, top: 256, zIndex: 3 }}><SoMo w={830} h={424} bia="#5B21B6">{["định", "nghĩa"].map((t, i) => <div key={t} style={{ position: "absolute", left: i ? 420 : 24, width: 380, top: 120, textAlign: "center", opacity: ti(f, w(b, 3, "định") - 2 + i * 4) * muot(f, s(b, 4) - 8, s(b, 4), 1, 0), ...TO(124, "#5B21B6") }}>{t}</div>)}<div style={{ position: "absolute", left: 30, width: 366, top: 52, textAlign: "center" }}><div style={{ ...TO(64, B1), opacity: ti(f, w(b, 4, "doanh")) }}>Doanh thu</div>{["đã trừ giảm giá", "đã trừ đơn hoàn"].map((t, i) => <div key={t} style={{ marginTop: i ? 18 : 40, ...TO(47), opacity: ti(f, w(b, 4, "doanh") + 10 + i * 8) }}>{t}</div>)}</div>
          <div style={{ position: "absolute", left: 434, width: 366, top: 52, textAlign: "center" }}><div style={{ ...TO(60, "#047857"), opacity: ti(f, w(b, 4, "khách")), lineHeight: 1.1 }}>Khách<br />hoạt động</div>{["có đơn trong", "30 ngày"].map((t, i) => <div key={t} style={{ marginTop: i ? 12 : 26, ...TO(47), opacity: ti(f, w(b, 4, "khách") + 10 + i * 8) }}>{t}</div>)}</div></SoMo></Moc>
        {/* búa toà */}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, overflow: "visible", opacity: ti(f, t2 + 4) }}><rect x={600} y={650} width={150} height={26} rx={8} fill="#7C2D12" /><g transform={`translate(880 652) rotate(${go})`}><path d="M0 0 H-170" stroke="#A8703A" strokeWidth={19} strokeLinecap="round" /><rect x={-250} y={-62} width={76} height={108} rx={15} fill="#92400E" /><rect x={-256} y={-46} width={88} height={16} rx={6} fill="#FBBF24" /><rect x={-256} y={14} width={88} height={16} rx={6} fill="#FBBF24" /></g></svg>
      </Phase>
      {/* có sách thì đối chiếu, mất sách thì to tiếng */}
      <Phase from={t5}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Có luật: cãi là <Acc c="#047857">đối chiếu</Acc></>} steps={[[t6, <>Không có: chỉ là <Acc c={C.bad}>to tiếng</Acc></>]]} />
        <Dc x={rung}><Ro at={t5} x={110} size={500} c={B1} mood="ok" moc={[[t6 + 4, "sad"]]} /></Dc><Dc x={-rung}><RoSoi at={t5 + 3} x={1240} size={500} mood="ok" moc={[[t6 + 4, "sad"]]} /></Dc>
        <Moc at={t5 + 2} style={{ left: 740, top: 560 }}><div style={{ opacity: 1 - on }}><svg width={440} height={276}><path d="M200 30 H240 V240 H200Z" fill="#8A5A34" /><path d="M120 276 Q130 236 220 234 Q310 236 320 276Z" fill="#8A5A34" /></svg></div></Moc>
        <Dc y={-roi * 40} r={roi * 26} o={1 - roi} goc="960px 500px" z={3}><Moc at={t5 + 4} style={{ left: 660, top: 290 }}><SoMo w={600} h={330} bia="#5B21B6">{[0, 1].map((p) => [0, 1, 2].map((i) => { const a = t5 + 14 + i * 9 + p * 5; return <svg key={`${p}${i}`} width={240} height={60} style={{ position: "absolute", left: 36 + p * 292, top: 50 + i * 82 }}><rect x={70} y={18} width={150 - i * 18} height={18} rx={9} fill="#D9CDB8" /><path d="M6 28 L24 46 L54 8" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, a, a + 9, 1, 0)} opacity={ti(f, a, 3)} stroke={C.ok} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>; }))}</SoMo></Moc></Dc>
        <Song x={600} y={560} d={1} c={B1} k={on} /><Song x={1250} y={560} d={-1} c={B2} k={on} />
      </Phase>
    </>
  );
};

/* ---------- 04. Ba bước tự làm ---------- */
/** ô cửa sổ gỗ, hai cánh chớp khép theo dong */
const CuaSo: React.FC<{ ten: string; dong: number; children?: React.ReactNode; c?: string }> = ({ ten, dong, children, c = SKY }) => <div style={{ position: "relative", width: 640, height: 560 }}><div style={{ position: "absolute", left: 60, top: 0, width: 520, height: 430, background: "linear-gradient(#DDF1FD,#F7FCFF)", overflow: "hidden" }}>{children}</div><svg width={640} height={560} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={50} y={-10} width={540} height={450} rx={12} fill="none" stroke="#B7793C" strokeWidth={26} />{[0, 1].map((k) => { const W = 262 * Math.max(0.12, dong), x = k ? 582 - W : 58; return <g key={k}><rect x={x} y={2} width={W} height={426} rx={6} fill={c} />{dong > 0.25 && Array.from({ length: 9 }, (_, i) => <rect key={i} x={x + W * 0.14} y={24 + i * 43} width={W * 0.72} height={20} rx={7} fill="#1C1008" opacity={0.17} />)}</g>; })}<rect x={16} y={440} width={608} height={34} rx={9} fill="#C98B4B" /><rect x={16} y={464} width={608} height={12} rx={6} fill="#1C1008" opacity={0.18} /></svg><div style={{ position: "absolute", left: 0, top: 484, width: 640, textAlign: "center", ...TO(62) }}>{ten}</div></div>;
const Bia: React.FC<{ c?: string }> = ({ c = "#EF4444" }) => <svg width={340} height={520} viewBox="0 0 340 520" style={{ display: "block", overflow: "visible" }}><path d="M130 300 L60 516 M210 300 L280 516 M170 300 V500" stroke="#8A5A34" strokeWidth={22} strokeLinecap="round" />{[168, 128, 88, 46].map((r, i) => <circle key={r} cx={170} cy={170} r={r} fill={i % 2 ? "#fff" : c} />)}<path d="M170 2 A168 168 0 0 1 170 338 A230 230 0 0 0 170 2Z" fill="#1C1008" opacity={0.1} /></svg>;
const MuiTen: React.FC = () => <svg width={230} height={50} viewBox="0 0 230 50" style={{ display: "block", overflow: "visible" }}><path d="M20 25 H200" stroke="#8A5A34" strokeWidth={12} strokeLinecap="round" /><path d="M192 6 L228 25 L192 44Z" fill="#475569" /><path d="M4 4 L42 4 L56 25 L42 46 L4 46 L18 25Z" fill={ROSE} /></svg>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), chep = w(b, 1, "chép"), mo = w(b, 1, "mở"), dt = w(b, 7, "doanh"), quy = w(b, 7, "một"), trung = w(b, 8, "trúng"), trat = w(b, 9, "trật"), ba = w(b, 5, "ba");
  const mocua = muot(f, mo - 4, mo + 16, 0, 1), giay = muot(f, mo + 14, mo + 44, 0, 1), nhac = muot(f, chep, chep + 12, 0, 1), dong = muot(f, t2 + 4, t2 + 26, 0, 1);
  const gat = Math.sin((f - t4) / 3) * 8 * ti(f, t4 - 4) * muot(f, t5 - 8, t5 + 2, 1, 0);
  const ban = (a: number) => Math.min(1, Math.max(0, (f - a) / 13)), u1 = ban(trung - 10), u2 = ban(trat - 10);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Bạn làm được <Acc c="#047857">liền</Acc></>} steps={[[w(b, 0, "với"), <>Với <Acc>chatbot nào</Acc> cũng được</>]]} />
        <Ng at={0} x={110} size={500} shirt={SKY} look="bob" mood="happy" raise />
        {[B1, EMERALD, "#0369A1"].map((c, i) => <Dc key={c} y={-Math.max(0, Math.sin((f - w(b, 0, "chatbot") - i * 6) / 9)) * 34 * ti(f, w(b, 0, "chatbot") + i * 6, 6) * muot(f, w(b, 0, "chatbot") + i * 6 + 20, w(b, 0, "chatbot") + i * 6 + 28, 1, 0)}><Ro at={4 + i * 5} x={690 + i * 385} size={370} c={c} mood="ok" /></Dc>)}
      </Phase>
      {/* hai ô cửa sổ chat: khép cửa cũ, mở cửa mới */}
      <Phase from={t1} to={t3 - 2}>
        <Dau0 at={t1} size={84} base={<><Acc>Bước 1:</Acc> mở cửa sổ chat mới</>} steps={[[t2, <>Đừng hỏi tiếp <Acc c={C.bad}>trong cửa sổ cũ</Acc></>]]} />
        {/* bức tường nhà */}
        <svg width={1720} height={626} style={{ position: "absolute", left: 100, top: 216, opacity: ti(f, t1) }}><rect width={1720} height={620} rx={26} fill="#F6E7D0" /><path d="M0 560 H1720 V594 a26 26 0 0 1 -26 26 H26 a26 26 0 0 1 -26 -26Z" fill="#D9BE9A" />{[[770, 70], [860, 118], [740, 330], [830, 378], [60, 520], [1560, 520]].map(([x, y]) => <rect key={x} x={x} y={y} width={82} height={34} rx={7} fill="#E9D3B2" />)}</svg>
        <Pop at={t1} kieu="xoay" style={{ left: 150, top: 270 }}><CuaSo ten="chat cũ" dong={dong} c="#94A3B8"><div style={{ position: "absolute", left: 85, top: 82 }}><May size={350} c={B1} /></div></CuaSo></Pop>
        <Pop at={t1 + 5} kieu="xoay" style={{ left: 1130, top: 270 }}><CuaSo ten="chat mới" dong={1 - mocua}><div style={{ position: "absolute", left: 85, top: 82 }}><May size={350} c={B2} /></div></CuaSo></Pop>
        <Dc z={5} o={ti(f, chep + 2)} x={350 + (490 - 350) * nhac * 0.4 + (1330 - 406) * giay} y={560 - 70 * nhac + 106 * giay - Math.sin(giay * Math.PI) * 150} r={-5 + 10 * giay}><div style={{ width: 300, boxSizing: "border-box", background: "#fff", border: "5px solid #C4B5FD", borderRadius: 18, padding: "16px 0 22px", textAlign: "center", boxShadow: "0 14px 26px -14px rgba(28,16,8,.4)", ...TO(88, C.bad) }}>−27%</div></Dc>
        <Pop at={w(b, 2, "lỡ") - 4} kieu="xoay" style={{ left: 250, top: 384, zIndex: 6 }}><svg width={440} height={200} viewBox="0 0 440 200" style={{ overflow: "visible" }}><path d="M12 40 H330 V8 L432 100 L330 192 V160 H12Z" fill={C.bad} stroke={C.bad} strokeWidth={10} strokeLinejoin="round" /><path d="M12 124 H400 L330 192 V160 H12Z" fill="#1C1008" opacity={0.15} /><text x={196} y={122} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">lỡ hướng</text></svg></Pop>
      </Phase>
      {/* đừng xin gật, giao việc */}
      <Phase from={t3} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<><Acc>Bước 2:</Acc> đừng hỏi “đúng chưa?”</>} steps={[[t5, <>Giao việc: <Acc c={C.bad}>tìm ba chỗ sai</Acc></>], [t4, <>Hỏi vậy <Acc c={C.bad}>nó dễ gật</Acc></>]]} />
        <Ng at={t3} x={100} size={430} shirt={SKY} look="bob" mood="neutral" moc={[[t4 + 10, "blank"], [t5 + 8, "happy"]]} />
        <Dc y={Math.abs(gat) * 1.6} r={gat * 0.5} goc="1600px 836px"><Ro at={t3 + 4} x={1370} size={440} c={B2} mood="ok" moc={[[t5 + 6, "sad"]]} /></Dc>
        <Khi den={t5 + 2} d={9}><Bong at={w(b, 3, "đúng") - 2} x={250} y={250} size={72}>Đúng chưa?</Bong><Bong at={t4 + 2} x={1040} y={250} size={72} c={B2} duoi="phai">Dạ đúng rồi ạ!</Bong><Pop at={t3 + 6} kieu="xoay" style={{ left: 640, top: 470 }}><div style={{ width: 620, textAlign: "center" }}><svg width={420} height={366} viewBox="0 0 420 366" style={{ overflow: "visible" }}><g transform={`rotate(${gat * 1.8} 210 330)`}><path d="M130 330 V140 Q130 116 154 116 H194 V44 Q194 6 230 10 Q256 14 256 52 V116 H318 Q350 116 346 150 L326 306 Q322 330 298 330Z" fill="#F2C6A4" /><path d="M256 170 H342 M250 224 H336 M246 276 H330" stroke="#DDA67F" strokeWidth={9} strokeLinecap="round" /><rect x={76} y={132} width={72} height={214} rx={14} fill={B2} /></g></svg></div></Pop></Khi>
        {/* tờ báo cáo với ba cờ đỏ */}
        <Moc at={t5} style={{ left: 590, top: 250 }}><div style={{ position: "relative", width: 740, height: DAT0 - 250, boxSizing: "border-box", background: "#fff", border: "5px solid #D6D3D1", borderBottom: 0, borderRadius: "22px 22px 0 0" }}><div style={{ position: "absolute", left: 54, top: 34, ...TO(120) }}>−27%</div>{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 56, top: 222 + i * 122, width: [380, 330, 400][i], height: 24, borderRadius: 12, background: "#E7E5E4" }} />)}{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 56, top: 268 + i * 122, width: [300, 390, 260][i], height: 24, borderRadius: 12, background: "#F1EFEC" }} />)}
          {[0, 1, 2].map((i) => <React.Fragment key={i}><Moc at={ba + i * 9} style={{ left: 500, top: 176 + i * 122 }}><svg width={150} height={116} viewBox="0 0 150 116" style={{ overflow: "visible" }}><path d="M10 4 V116" stroke="#57504A" strokeWidth={11} strokeLinecap="round" /><path d="M15 6 H146 L122 40 L146 76 H15Z" fill={C.bad} /><text x={64} y={61} textAnchor="middle" style={{ font: `800 56px ${DISPLAY}` }} fill="#fff">{i + 1}</text></svg></Moc></React.Fragment>)}</div></Moc>
        <Khi tu={t5 + 10} style={{ zIndex: 5 }}><Dc x={1212 + Math.sin(f / 10) * 14} y={520 + muot(f, ba, ba + 40, -160, 110)}><Lup size={260} /></Dc></Khi>
      </Phase>
      {/* dán định nghĩa lên bảng ghim */}
      <Phase from={t6} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<><Acc>Bước 3:</Acc> dán định nghĩa vô</>} />
        <Pop at={t6} kieu="treo" style={{ left: 470, top: 228 }}><div style={{ width: 1010, height: 500, boxSizing: "border-box", borderRadius: 24, border: "20px solid #B7793C", background: "#E8C99B", boxShadow: "inset 0 0 0 5px rgba(28,16,8,.12)" }} /></Pop>
        {([[520, w(b, 6, "dán"), "#FEF08A", "Doanh thu", dt], [985, w(b, 6, "nghĩa") + 6, "#BAE6FD", "Một quý", quy]] as [number, number, string, string, number][]).map(([x, a, c, t, noi], i) => { const u = muot(f, a - 8, a + 12, 0, 1); return f < a - 8 ? null : <Dc key={t} z={4} o={ti(f, a - 8, 5)} x={300 + (x - 300) * u} y={620 + (282 - 620) * u - Math.sin(u * Math.PI) * 60} r={-22 * (1 - u) + (i ? 2 : -2)} goc="210px 0"><div style={{ position: "relative", width: 440, height: 390, background: c, boxShadow: "0 18px 26px -14px rgba(28,16,8,.45), inset 0 -20px 30px -18px rgba(28,16,8,.18)", borderRadius: 6 }}><div style={{ position: "absolute", left: 200, top: -18, width: 40, height: 40, borderRadius: 20, background: C.bad, boxShadow: "inset -7px -7px 0 rgba(28,16,8,.2)" }} /><div style={{ marginTop: 0, paddingTop: 40, textAlign: "center", ...TO(70, i ? "#0C4A6E" : "#713F12") }}>{t}</div>
          <div style={{ position: "absolute", inset: 0, opacity: ti(f, noi, 10) }}>{i ? <div style={{ position: "absolute", left: 30, top: 150, display: "flex", gap: 16 }}>{[1, 2, 3].map((n) => <div key={n} style={{ width: 116, height: 122, borderRadius: 14, background: "#fff", overflow: "hidden", textAlign: "center", ...TO(62), lineHeight: "84px" }}><div style={{ height: 30, background: SKY }} />T{n}</div>)}</div> : <><div style={{ position: "absolute", left: 50, top: 150 }}><ToTien w={220} /></div><div style={{ position: "absolute", left: 292, top: 132, ...TO(66, C.bad) }}>−</div><div style={{ position: "absolute", left: 340, top: 128 }}><Vo size={74} /></div></>}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: i ? 34 : 38, textAlign: "center", ...TO(48, i ? "#0C4A6E" : "#713F12"), lineHeight: 1.15 }}>{i ? "đủ ba tháng" : <>trừ giảm giá,<br />trừ đơn hoàn</>}</div></div></div></Dc>; })}
        <Ng at={t6} x={90} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[dt, "happy"]]} z={3} />
        <Ro at={t6 + 4} x={1450} size={390} c={B2} mood="blank" moc={[[quy + 10, "ok"]]} z={3} />
        <Note top={862}>hai định nghĩa ví dụ · mỗi nơi tự viết theo cách tính của mình</Note>
      </Phase>
      {/* bắn hai mũi tên: trúng thì sửa, trật thì mất một phút */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Bắt trúng thì <Acc c="#047857">sửa</Acc></>} steps={[[t9, <>Bắt trật, <Acc c="#B45309">mất có một phút</Acc></>]]} />
        <RoSoi at={t8} x={770} size={400} mood="ok" />
        <Moc at={t8 + 3} style={{ left: 130, top: DAT0 - 520 }}><Lac at={trung + 3} goc={4}><Bia /></Lac></Moc><Moc at={t8 + 6} style={{ left: 1450, top: DAT0 - 520 }}><Bia c="#F59E0B" /></Moc>
        <Dc z={4} o={ti(f, trung - 11, 4)} x={780 + (285 - 780) * u1} y={600 + (461 - 600) * u1 - Math.sin(u1 * Math.PI) * 40}><div style={{ transform: "scaleX(-1)" }}><MuiTen /></div></Dc>
        <Pop at={w(b, 8, "sửa") - 4} kieu="xoay" style={{ left: 490, top: DAT0 - 256, zIndex: 3 }}><Lac at={w(b, 8, "sửa") + 4} goc={14}><Icon name="wrench" size={250} /></Lac></Pop>
        {/* mũi tên trật cắm xuống đất */}
        <Dc z={4} o={ti(f, trat - 11, 4)} x={1110 + (1210 - 1110) * u2} y={600 + (DAT0 - 128 - 600) * u2 * u2 - Math.sin(u2 * Math.PI) * 170} r={-30 + 96 * u2 + Math.sin((f - trat) * 1.2) * 5 * ti(f, trat + 3, 2) * muot(f, trat + 4, trat + 22, 1, 0)} goc="115px 25px"><MuiTen /></Dc>
        <Pop at={w(b, 9, "một") - 6} kieu="xoay" style={{ left: 1180, top: 262 }}><Icon name="stopwatch" size={280} color={AMBER} /></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), cmd = "/validate-analysis", a1 = w(b, 1, "validate");
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 40, height: 650, boxSizing: "border-box" }}>
          <Pop at={s(b, 1)} style={{ position: "relative", background: "#F5F5F4", borderRadius: 22, padding: "24px 32px", font: `600 40px ${FONT}` }}>Quý này <b>800 triệu</b>, quý trước <b>1.100 triệu</b></Pop>
          <Pop at={a1 - 6} style={{ position: "relative", marginTop: 28, display: "flex", justifyContent: "flex-end" }}><div style={{ background: C.accSoft, color: C.accInk, borderRadius: 24, padding: "22px 34px", font: `700 40px monospace`, minHeight: 48 }}>{cmd.slice(0, Math.max(1, Math.floor((f - a1) * 0.9)))}</div></Pop>
          {([["Số đo có chuẩn không?", "quý này mới có 2 tháng", w(b, 2, "số"), false], ["Mẫu có đủ không?", "đủ đơn của mọi kênh", w(b, 2, "mẫu"), true], ["Mẫu số có bị trôi không?", "hai kỳ dài khác nhau", w(b, 2, "trôi") - 14, false]] as [string, string, number, boolean][]).map(([q, d, at, ok]) => <Pop key={q} at={at} style={{ position: "relative", marginTop: 20, border: `1px solid ${C.line}`, borderRadius: 20, height: 104, padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", font: `700 38px ${FONT}` }}><span>{q}</span><Tag color={ok ? C.ok : "#92400E"} bg={ok ? "#ECFDF5" : "#FEF3C7"} size={32}>{d}</Tag></Pop>)}
        </div></AppWindow></Pop>
        <Note left={330} top={835}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Metrics"><div style={{ padding: 44, height: 560, boxSizing: "border-box" }}><div style={{ font: `800 60px ${DISPLAY}` }}>Doanh thu</div><Pop at={w(b, 3, "ghi")} style={{ position: "relative", marginTop: 24, border: `2px solid ${C.line}`, borderRadius: 20, padding: "26px 32px", font: `600 40px ${FONT}` }}>Tiền hàng, trừ giảm giá, trừ đơn hoàn</Pop><Pop at={w(b, 4, "mở")} style={{ position: "relative", marginTop: 34, background: "#1C1917", borderRadius: 20, padding: "28px 36px", font: `500 32px/1.5 monospace`, color: "#E7E5E4" }}><span style={{ color: "#C4B5FD" }}>SELECT</span> quy, <span style={{ color: "#C4B5FD" }}>SUM</span>(tien_hang - giam_gia)<br /><span style={{ color: "#C4B5FD" }}>FROM</span> don_hang <span style={{ color: "#FCD34D" }}>WHERE hoan = 0</span> <span style={{ color: "#C4B5FD" }}>GROUP BY</span> quy</Pop></div></AppWindow></Pop>
        <Note left={330} top={755}>màn hình minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Pop at={t5} style={{ left: 330, top: 260 }}><Person size={440} shirt={SKY} look="bob" mood="neutral" /></Pop><Pop at={t5} style={{ left: 950, top: 220 }}><div style={{ width: 620, height: 540, background: "#fff", border: `3px solid ${C.line}`, borderRadius: 24, padding: 48, boxSizing: "border-box", boxShadow: "0 14px 40px rgba(0,0,0,.08)" }}><div style={{ font: `800 50px ${DISPLAY}`, marginBottom: 30 }}>Báo cáo quý</div>{[480, 420, 500, 300].map((q, i) => <div key={i} style={{ width: q, height: 22, borderRadius: 11, background: "#E7E5E4", marginBottom: 24 }} />)}<div style={{ borderTop: `3px solid ${C.ink}`, marginTop: 70, paddingTop: 12, font: `600 34px ${FONT}`, color: C.ink3 }}>người ký</div><svg width={320} height={110} style={{ position: "absolute", left: 60, top: 285 }}><path d="M10 80 C40 10 70 10 60 70 C56 100 100 30 120 50 C140 74 150 80 180 48 C200 26 210 90 300 40" fill="none" stroke={C.acc} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${lerp(f, s(b, 6), s(b, 6) + 26, 0, 1)} 1`} opacity={0 + (1 - 0) * ti(f, s(b, 6))} /></svg></div></Pop></Phase>
    </>
  );
};

/* ---------- 05. Khoan chép; chưa ai cãi thì bạn cãi ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), khoan = w(b, 0, "khoan"), cai = w(b, 2, "bạn"), truot = muot(f, 4, w(b, 0, "tru") + 26, 0, 1), nga = swing(f, cai + 12, 7, 70);
  return (
    <>
      {/* con số trượt êm xuống cầu tuột, chạm vào biển DỪNG */}
      <Phase from={0} to={t1 - 2}>
        <Dau0 at={0} size={84} base={<>AI trả lời <Acc>trơn tru quá</Acc></>} steps={[[khoan - 2, <>…<Acc c={C.bad}>khoan chép</Acc></>]]} />
        <Dat y={DAT0} />
        <Moc at={0} style={{ left: 540, top: 388 }}><svg width={900} height={448} viewBox="0 0 900 448" style={{ overflow: "visible" }}><path d="M90 40 V448 M210 90 V448" stroke="#64748B" strokeWidth={20} /><path d="M90 180 H210 M90 280 H210 M90 370 H210" stroke="#94A3B8" strokeWidth={14} /><path d="M60 40 H200 C420 60 460 400 860 400" stroke={AMBER} strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M60 26 H200 C430 46 470 386 860 386" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} /></svg></Moc>
        <Ro at={0} x={130} size={430} c={B1} mood="ok" />
        {(() => { const k = Math.min(1, truot), q = (p0: number, p1: number, p2: number, p3: number, t: number) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3, t = k * 0.86, X = 540 + q(200, 420, 460, 860, t), Y = 388 + q(40, 60, 400, 400, t), dx = q(200, 420, 460, 860, t + 0.01) - q(200, 420, 460, 860, t - 0.01), dy = q(40, 60, 400, 400, t + 0.01) - q(40, 60, 400, 400, Math.max(0, t - 0.01)), g = (Math.atan2(dy, dx) * 180) / Math.PI; return <Dc z={3} x={X - 190} y={Y - 166} r={g} goc="190px 166px" o={ti(f, 3)}><div style={{ width: 380, height: 140, boxSizing: "border-box", borderRadius: 28, background: C.bad, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.18)", textAlign: "center", ...TO(76, "#fff"), lineHeight: "126px", whiteSpace: "nowrap" }}>Giảm 27%</div></Dc>; })()}
        <Moc at={khoan - 3} style={{ left: 1420, top: DAT0 - 560, zIndex: 4 }}><Lac at={khoan + 6} goc={5}><svg width={360} height={560}><path d="M180 300 V560" stroke="#8A817A" strokeWidth={26} /><path d="M106 4 H254 L356 106 V254 L254 356 H106 L4 254 V106Z" fill={C.bad} /><path d="M114 24 H246 L336 114 V246 L246 336 H114 L24 246 V114Z" fill="none" stroke="#fff" strokeWidth={10} /><text x={180} y={207} textAnchor="middle" style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">KHOAN</text></svg></Lac></Moc>
      </Phase>
      {/* bục đối diện còn trống, bạn bước lên */}
      <Phase from={t1} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Đã có ai <Acc c={C.bad}>cãi lại số này</Acc> chưa?</>} steps={[[t2, <>Chưa có, thì <Acc>bạn cãi</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t1 + 8, 14) * muot(f, cai, cai + 20, 1, 0.55) }}><path d={`M1370 220 H1470 L1700 ${DAT0} H1140Z`} fill="#FDE68A" opacity={0.6} /></svg>
        {/* con số trên bục, bị cãi thì nghiêng */}
        <Dc r={-nga * 9} goc="300px 590px" z={3}><Moc at={t1} style={{ left: 190, top: 330 }}><div style={{ width: 620, height: 270, boxSizing: "border-box", borderRadius: 40, background: C.bad, boxShadow: "inset 0 -26px 0 rgba(28,16,8,.17), inset 0 10px 0 rgba(255,255,255,.22)", textAlign: "center", ...TO(210, "#fff"), lineHeight: "240px" }}>−27%</div></Moc></Dc>
        <Moc at={t1 + 2} style={{ left: 260, top: DAT0 - 240, zIndex: 2 }}><Buc w={480} h={240} c="#6D28D9" ten="AI nói" size={72} /></Moc>
        <Khi den={cai} d={10}><div style={{ position: "absolute", left: 1220, top: 310, width: 400, textAlign: "center", ...TO(260, "#C9A227"), opacity: ti(f, w(b, 1, "ai") - 2), transform: `translateY(${Math.sin(f / 9) * 10}px)` }}>?</div></Khi>
        <div style={{ position: "absolute", left: 1000, top: 216, width: 820, height: DAT0 - 230 - 216, overflow: "hidden" }}><Dc y={muot(f, cai - 12, cai + 10, 430, 0)}><Ng at={cai - 14} x={200} y={DAT0 - 190 - 370 - 216} size={440} shirt={SKY} look="bob" mood="happy" raise /></Dc></div>
        <Moc at={t1 + 5} style={{ left: 1180, top: DAT0 - 240, zIndex: 2 }}><Buc w={480} h={240} c="#0369A1" ten={<span style={{ opacity: ti(f, cai) }}>bạn cãi</span>} size={72} /></Moc>
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Tự chấm bài" },
  "02": { S: B02, tag: "Ba câu hỏi" },
  "03": { S: B03, tag: "Cãi phải có luật" },
  "04": { S: B04, tag: "Tự làm liền" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CAINHAU = LV.total;
export const LongCaiNhau = LV.Video;
