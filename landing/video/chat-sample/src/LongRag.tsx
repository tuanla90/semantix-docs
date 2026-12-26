import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Swap, Strike, swing,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
  muot, Note,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bien, Bong, CanDia, Cua, Dam, Dat, Dau, Dem, Den, Giay, Lac, Lup, May, Nguoi, Sach } from "./vat";
import { Khi, Tan, pha, ti } from "./mem";
import TJ from "../../videos/rag-la-gi/timings.json";
import BJ from "../../videos/rag-la-gi/beats.json";

/* BẢN DÀI "RAG là gì" (slug rag-la-gi). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Mọi con số là minh hoạ. Hình: phòng thi, tủ hồ sơ, người thủ thư và kệ sách.
   Beat 04b: vi/studio/metrics.md, vi/studio/knowledge-bases.md (KB + Database trong một
   AI Assistant), vi/ai-chat/transparency-and-debug.md (ngăn Debug: Intent · SQL · Plan, Copy SQL). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "rag-la-gi");
joinPhrase(TM, ["chín", "mươi", "ngày"], "90 ngày");

const MONO = "'DejaVu Sans Mono', monospace";
const AiBubble: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 22, padding: "20px 26px", font: `500 30px/1.5 ${FONT}`, ...style }}>{children}</div>
);

/* ---------- đồ trong thư viện ---------- */
const chu = (size: number, c: string = C.ink, dam = 800): React.CSSProperties => ({ font: `${dam} ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: c, whiteSpace: "nowrap" });
const O: React.FC<{ x: number; y: number; z?: number; children: React.ReactNode; t?: string; goc?: string; o?: number }> = ({ x, y, z, children, t = "", goc, o }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px) ${t}`, transformOrigin: goc }}>{children}</div>;
const Dung: React.FC<{ size?: number; sai?: boolean }> = ({ size = 92, sai }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={46} fill={sai ? C.bad : EMERALD} stroke="#fff" strokeWidth={7} /><path d={sai ? "M34 34 L66 66 M66 34 L34 66" : "M28 52 L44 68 L73 35"} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;
/** đổi vẻ mặt/trạng thái mềm: lớp mới hiện dần đè lên lớp cũ. moc xếp theo thời gian, mốc đầu là trạng thái gốc */
function Lop<T>({ moc, ve }: { moc: [number, T][]; ve: (x: T) => React.ReactNode }) {
  const f = useCurrentFrame(), day = moc.reduce((a, [t], i) => (i && f >= t + 9 ? i : a), 0);
  return <div style={{ display: "grid" }}>{moc.map(([t, x], i) => i < day || (i > day && f < t) ? null : <div key={i} style={{ gridArea: "1 / 1", opacity: i === day ? 1 : muot(f, t, t + 9, 0, 1) }}>{ve(x)}</div>)}</div>;
}
type Vui = "ok" | "sad" | "blank";
type Mat = React.ComponentProps<typeof Person>["mood"];
/** tủ hồ sơ ba ngăn; mo[i] = 0..1 ngăn thứ i kéo ra, giấy nhô lên */
const Tu: React.FC<{ w?: number; h?: number; ten?: string[]; mo?: number[]; c?: string }> = ({ w: W = 380, h = 430, ten = [], mo = [], c = "#7B8BA1" }) => { const o = (h - 40) / 3; return <div style={{ position: "relative", width: W, height: h }}><svg width={W} height={h} style={{ position: "absolute", overflow: "visible" }}><ellipse cx={W / 2} cy={h} rx={W * 0.54} ry={9} fill="#1C1008" opacity={0.14} /><rect x={0} y={0} width={W} height={h} rx={16} fill={c} /><path d={`M${W - 34} 0 h18 a16 16 0 0 1 16 16 V${h - 16} a16 16 0 0 1 -16 16 h-18Z`} fill="#1C1008" opacity={0.16} /><rect x={8} y={6} width={W - 50} height={8} rx={4} fill="#fff" opacity={0.4} /></svg>
  {[0, 1, 2].map((i) => { const m = mo[i] ?? 0, y = 22 + i * o; return <div key={i} style={{ position: "absolute", left: 20, top: y, width: W - 40, height: o - 8, zIndex: i }}><div style={{ position: "absolute", inset: 0, borderRadius: 8, background: "#2B2523", opacity: Math.min(1, m * 3) }} />
    {m > 0 && [0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: 22 + k * 14, right: 22 + (3 - k) * 14, top: 6, height: o - 10, borderRadius: "8px 8px 0 0", background: ["#FEF3C7", "#fff", "#DBEAFE", "#FFFDF6"][k], border: "2px solid #D6D3D1", transform: `translateY(${-m * (54 - k * 14) + 6}px)` }} />)}
    <div style={{ position: "absolute", left: -m * 10, right: -m * 10, top: 0, height: o - 8, borderRadius: 9, background: "#94A3B8", boxShadow: "inset 0 7px 0 rgba(255,255,255,.35), inset 0 -9px 0 rgba(28,16,8,.13)", transform: `translateY(${m * 34}px)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>{ten[i] && <div style={{ background: "#FFFDF6", borderRadius: 6, padding: "3px 16px", ...chu(38) }}>{ten[i]}</div>}<div style={{ width: 92, height: 15, borderRadius: 8, background: "#475569" }} /></div></div>; })}</div>; };
/** cuốn sách mở, `trai`/`phai` là nội dung hai trang */
const SachMo: React.FC<{ w?: number; h?: number; c?: string; trai?: React.ReactNode; phai?: React.ReactNode }> = ({ w: W = 700, h = 440, c = C.acc, trai, phai }) => <div style={{ position: "relative", width: W, height: h }}><svg width={W} height={h} viewBox="0 0 700 440" preserveAspectRatio="none" style={{ position: "absolute" }}><path d="M4 34 Q180 4 350 44 Q520 4 696 34 V430 Q520 400 350 438 Q180 400 4 430Z" fill={c} /><path d="M20 22 Q186 -8 350 34 Q514 -8 680 22 V410 Q514 382 350 420 Q186 382 20 410Z" fill="#FFF9EA" stroke="#E3D3AE" strokeWidth={4} /><path d="M350 34 Q420 8 470 5 Q404 90 400 398 Q372 408 350 420Z" fill="#1C1008" opacity={0.06} /><path d="M350 34 V420" stroke="#1C1008" strokeWidth={4} opacity={0.2} /></svg><div style={{ position: "absolute", left: W * 0.06, width: W * 0.4, top: h * 0.12, bottom: h * 0.12, textAlign: "center" }}>{trai ?? <Ke n={5} />}</div><div style={{ position: "absolute", left: W * 0.55, width: W * 0.39, top: h * 0.12, bottom: h * 0.12, textAlign: "center" }}>{phai ?? <Ke n={5} />}</div></div>;
const Ke: React.FC<{ n: number; c?: string; g?: number }> = ({ n, c = "#DCD3C0", g = 30 }) => <>{Array.from({ length: n }, (_, i) => <div key={i} style={{ height: 12, borderRadius: 6, background: c, width: `${[100, 88, 96, 64][i % 4]}%`, marginTop: g }} />)}</>;
/** kệ sách; `rut` = cuốn đã bị rút (để trống chỗ) */
const MAUS = ["#F87171", "#60A5FA", "#FBBF24", "#34D399", "#A78BFA", "#FB923C", "#94A3B8", "#F9A8D4"];
const KeSach: React.FC<{ w: number; hang?: number; cao?: number; at: number; rut?: number; ro?: number }> = ({ w: W, hang = 3, cao = 230, at, rut = -1, ro = 0 }) => { const f = useCurrentFrame(), n = Math.floor((W - 50) / 56); return <svg width={W} height={hang * cao + 20} style={{ display: "block", overflow: "visible" }}><rect x={0} y={0} width={W} height={hang * cao + 20} rx={12} fill="#8A5A2C" /><rect x={18} y={16} width={W - 36} height={hang * cao - 8} fill="#5F3B1B" />
  {Array.from({ length: hang * n }, (_, i) => { const r = Math.floor(i / n), k = i % n, h = cao - 62 - ((i * 37) % 5) * 11, x = 28 + k * 56, y = (r + 1) * cao - h - 6, a = muot(f, at + (k + r * 3) * 0.8, at + (k + r * 3) * 0.8 + 9, 0, 1); return <g key={i} opacity={a * (i === rut ? 1 - ro : 1)} transform={`translate(0 ${(1 - a) * -30})`}><rect x={x} y={y} width={50} height={h} rx={5} fill={MAUS[(i * 5 + r) % 8]} /><rect x={x + 36} y={y} width={14} height={h} rx={5} fill="#1C1008" opacity={0.14} /><rect x={x + 5} y={y + 6} width={5} height={h - 12} rx={2.5} fill="#fff" opacity={0.4} /><rect x={x + 9} y={y + 26} width={30} height={26} rx={3} fill="#FFFDF6" opacity={0.85} /></g>; })}
  {Array.from({ length: hang }, (_, r) => <g key={r}><rect x={8} y={(r + 1) * cao - 6} width={W - 16} height={20} rx={4} fill="#B07A44" /><rect x={8} y={(r + 1) * cao - 6} width={W - 16} height={6} rx={3} fill="#fff" opacity={0.25} /></g>)}</svg>; };
const BanHoc: React.FC<{ x: number; y: number; w: number; ten: string; c: string; at: number }> = ({ x, y, w: W, ten, c, at }) => <div style={{ position: "absolute", left: x, top: y, width: W, height: 200, zIndex: 2 }}>{[26, W - 56].map((l) => <div key={l} style={{ position: "absolute", left: l, top: 90, width: 30, height: 112, background: "#8A5A2C" }} />)}<div style={{ position: "absolute", left: 14, right: 14, top: 18, height: 104, background: c, borderRadius: "0 0 14px 14px", display: "grid", placeItems: "center" }}><Pop at={at} style={{ left: 0, right: 0, top: 17, textAlign: "center" }}><span style={chu(58, "#fff")}>{ten}</span></Pop></div><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 26, borderRadius: 8, background: "#C68A4E", boxShadow: "inset 0 8px 0 rgba(255,255,255,.25)" }} /></div>;

/* ---------- 00. Trả lời trôi chảy, tủ hồ sơ vẫn khoá ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), qk = w(b, 8, "quyền"), kk = muot(f, qk, qk + 22, 0, 1), mo = swing(f, qk + 34, 13, 100);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Dat y={808} x={110} w={1700} h={10} />
        <Nguoi at={0} x={120} y={440} size={372} shirt={SKY} look="bob" />
        <Bong at={6} x={130} y={190} w={540} size={50}>Doanh thu TikTok Shop quý trước bao nhiêu?</Bong>
        <Pop at={0} kieu="moc" style={{ left: 760, top: 420 }}><Lac at={s(b, 3) + 6} goc={3}><Tu h={390} w={370} ten={["dữ liệu", "của bạn"]} /></Lac></Pop>
        <Pop at={2} kieu="moc" style={{ left: 1410, top: 436 }}><May size={400} /></Pop>
        <Pop at={s(b, 1)} kieu="xoay" style={{ left: 1010, top: 130, width: 800, zIndex: 3 }}><div style={{ position: "relative", background: "#fff", border: `4px solid ${C.acc}`, borderRadius: 34, padding: "22px 30px 26px", textAlign: "center" }}><div style={{ ...chu(94, C.acc), fontVariantNumeric: "tabular-nums", letterSpacing: "-.05em" }}><Dem at={s(b, 1) + 4} toi={1284560000} dai={40} />đ</div><div style={{ font: `600 44px/1.3 ${FONT}`, color: C.ink2, opacity: muot(f, w(b, 1, "kèm"), w(b, 1, "kèm") + 10, 0, 1) }}>tăng 12,4%, nhờ livestream</div><svg width={54} height={44} style={{ position: "absolute", right: 130, bottom: -40 }}><path d="M6 0 L48 40 L42 0Z" fill="#fff" stroke={C.acc} strokeWidth={4} /><rect x={0} y={-4} width={54} height={7} fill="#fff" /></svg></div></Pop>
        <Dau at={w(b, 2, "sai")} x={1540} y={232} size={100}>SAI</Dau>
        <Pop at={s(b, 3) + 2} kieu="roi" style={{ left: 870, top: 664, zIndex: 4 }}><Icon name="lock" size={140} /></Pop>
        <Dau at={w(b, 3, "mở")} x={752} y={534} size={64} goc={-7}>CHƯA HỀ MỞ</Dau>
        <Pop at={w(b, 4, "trí")} kieu="xoay" style={{ left: 1210, top: 440, zIndex: 3 }}><Icon name="brain" size={210} /></Pop>
        <Pop at={w(b, 4, "trí") + 5} style={{ left: 1160, width: 300, top: 652, textAlign: "center", ...chu(54, C.ink2) }}>trí nhớ</Pop>
        <Note top={862}>con số bịa · minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 8) - 2}>
        <Dat y={808} x={110} w={1700} h={10} />
        <Nguoi at={s(b, 5)} x={130} y={420} size={392} shirt={SKY} look="bob" mood="worried" />
        <Bong at={w(b, 5, "đợi")} x={150} y={236} size={62}>Đợi bản thông minh hơn?</Bong>
        <Pop at={s(b, 5) + 4} kieu="moc" style={{ left: 640, top: 536 }}><May size={290} mood="blank" /></Pop>
        <Pop at={w(b, 5, "bản")} kieu="moc" style={{ left: 1040, top: 176 }}><May size={680} big /></Pop>
        <Pop at={w(b, 7, "gấp")} style={{ left: 1600, top: 140 }}><div style={{ background: AMBER, borderRadius: 24, padding: "8px 30px", ...chu(100, "#fff") }}>×10</div></Pop>
        <Dau at={s(b, 6)} x={220} y={256} size={96}>KHÔNG</Dau>
        <Pop at={w(b, 7, "vẫn")} kieu="xoay" style={{ left: 760, top: 380, zIndex: 5 }}><div style={{ background: "#fff", border: `4px solid ${C.bad}`, borderRadius: 34, padding: "18px 36px", ...chu(64, C.bad) }}>vẫn bịa</div></Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <Title at={s(b, 8)} top={122} size={92}><Swap at={s(b, 8)} base={<>Nó thiếu gì?</>} steps={[[qk, <>Thiếu <Acc>quyền tra cứu</Acc></>]]} /></Title>
        <Dat y={808} x={110} w={1700} h={10} />
        <Pop at={s(b, 8)} kieu="moc" style={{ left: 160, top: 328 }}><May size={516} /></Pop>
        <Pop at={s(b, 8) + 4} kieu="moc" style={{ left: 1240, top: 300 }}><Tu w={480} h={510} ten={["bảng", "định nghĩa", "tài liệu"]} mo={[0, mo, 0]} /></Pop>
        <Pop at={w(b, 8, "trí")} kieu="roi" style={{ left: 790, top: 440 }}><div style={{ opacity: 1 - 0.6 * ti(f, w(b, 8, "minh")) }}><Icon name="brain" size={290} /></div></Pop>
        <Pop at={w(b, 8, "minh") + 2} style={{ left: 1000, top: 420 }}><Dung size={130} sai /></Pop>
        {kk > 0 && <O x={700 + 640 * kk} y={270 + 230 * kk - Math.sin(kk * Math.PI) * 60} z={6} t={`rotate(${muot(f, qk + 22, qk + 34, 0, 90)}deg)`} goc="80% 50%" o={muot(kk, 0, 0.2, 0, 1) * muot(f, qk + 38, qk + 50, 1, 0)}><Icon name="key" size={210} /></O>}
      </Phase>
    </>
  );
};

/* ---------- 01. Phòng thi: học thuộc và mở sách ---------- */
const BangDen: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ position: "absolute", left: 270, top: 112, width: 1380, height: 216, background: "#14532D", border: "16px solid #B07A44", borderRadius: 12, boxSizing: "border-box", display: "grid", placeItems: "center" }}><div style={{ position: "absolute", left: 24, top: 18, width: 420, height: 60, background: "#fff", opacity: 0.05, borderRadius: 30, transform: "rotate(-6deg)" }} />{children}</div>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), len = muot(f, s(b, 7) - 4, s(b, 7) + 10, 0, 420), robot = w(b, 7, "chính"), lenR = Math.min(1.04, swing(f, robot, 13, 110));
  const h1 = s(b, 3), h2 = s(b, 4), bia = w(b, 6, "đoán"), dayPhai = s(b, 7);
  return (
    <Phase from={0}>
      <BangDen><Tan moc={[h1 - 4, h2 - 4, s(b, 7) - 2]} style={{ placeItems: "center" }}>{[<span key={0} style={chu(84, "#ECFDF5")}>Giờ thi</span>, <span key={1} style={chu(84, "#ECFDF5")}>Thủ đô nước Pháp?</span>, <span key={2} style={{ ...chu(68, "#ECFDF5"), textAlign: "center" }}>Công ty bạn tính doanh thu thế nào?</span>, <span key={3} style={chu(76, "#FDE68A")}>AI = người thi học thuộc</span>]}</Tan></BangDen>
      <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 652, overflow: "hidden" }}>
        <O x={0} y={len}><Pop at={w(b, 0, "hai")} kieu="moc" style={{ left: 200, top: 330 }}><Lop<Mat> moc={[[0, "happy"], [s(b, 4) + 40, "worried"], [bia, "happy"]]} ve={(m) => <Person size={325} shirt={ROSE} look="short" mood={m} />} /></Pop></O>
        {f >= robot && <O x={190} y={320 + (1 - lenR) * 400}><May size={360} /></O>}
      </div>
      <BanHoc x={150} y={644} w={760} c={ROSE} ten="thi học thuộc" at={w(b, 1, "học")} />
      <Khi den={s(b, 8) - 2}>
        <Pop at={w(b, 0, "hai") + 5} kieu="moc" style={{ left: 1010, top: 330 }}><Lop<Mat> moc={[[0, "neutral"], [h2 + 60, "happy"]]} ve={(m) => <Person size={325} shirt={EMERALD} look="glasses" mood={m} />} /></Pop>
        <BanHoc x={1010} y={644} w={760} c={EMERALD} ten="thi mở sách" at={w(b, 2, "mở")} />
        <Pop at={w(b, 2, "mở")} kieu="roi" style={{ left: 1350, top: 496, zIndex: 3 }}><SachMo w={380} h={166} c={AMBER} trai={<Ke n={3} g={20} />} phai={<Ke n={3} g={20} c={pha(f, h2, "#DCD3C0", "#FBBF24")} />} /></Pop>
      </Khi>
      <Khi den={h1 - 2}><Pop at={w(b, 1, "xuất")} kieu="roi" style={{ left: 560, top: 370 }}><Icon name="brain" size={250} /></Pop></Khi>
      <Khi tu={h1} den={h2 - 2}>{[540, 1400].map((x, i) => <React.Fragment key={x}><Bong at={w(b, 3, "cả") + i * 4} x={x} y={352} size={62} c={EMERALD}>Paris!</Bong><Pop at={w(b, 3, "đúng") + i * 4} style={{ left: x + 220, top: 326, zIndex: 5 }}><Dung size={84} /></Pop></React.Fragment>)}</Khi>
      <Khi tu={h2} den={bia - 2}><Bong at={s(b, 5)} x={540} y={360} size={52}><Strike at={w(b, 5, "không")}>Em không biết</Strike></Bong></Khi>
      <Khi tu={bia - 1} den={s(b, 7) - 2}><Bong at={bia} x={530} y={350} size={50} c={C.bad}>Cộng hết là ra ạ!</Bong><Dau at={w(b, 6, "hợp")} x={660} y={476} size={76}>BỊA</Dau></Khi>
      <Khi tu={h2} den={s(b, 7) - 2}><Bong at={h2 + 60} x={1330} y={350} size={46} c={EMERALD}>Trang 12 ghi: trừ hoàn</Bong></Khi>
      <Khi tu={s(b, 8)}>
        <Pop at={s(b, 8) + 2} kieu="moc" style={{ left: 1010, top: 400 }}><Den size={330} on={ti(f, w(b, 8, "nghe"), 12)} /></Pop><Pop at={w(b, 8, "nghe")} style={{ left: 960, width: 430, top: 740, textAlign: "center", ...chu(62, "#B45309") }}>nghe hợp lý</Pop>
        <Pop at={s(b, 8) + 6} kieu="moc" style={{ left: 1430, top: 400 }}><Den size={330} on={0} /></Pop><Pop at={w(b, 8, "không")} style={{ left: 1390, width: 410, top: 740, textAlign: "center", ...chu(62, SLATE) }}>nói thật</Pop>
      </Khi>
    </Phase>
  );
};

/* ---------- 02. Chèn một bước; người thủ thư ---------- */
const Khoi: React.FC<{ w?: number; c: string; children: React.ReactNode }> = ({ w: W = 440, c, children }) => <div style={{ width: W, height: 150, background: c, borderRadius: 20, boxShadow: "inset 0 16px 0 rgba(255,255,255,.24), inset 0 -16px 0 rgba(28,16,8,.13)", display: "grid", placeItems: "center", ...chu(66, "#fff") }}>{children}</div>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const tach = muot(f, w(b, 1, "chèn") - 4, w(b, 1, "chèn") + 16, 0, 1), roi = w(b, 1, "bước");
  const g1 = muot(f, s(b, 2) + 8, s(b, 3) + 10, 0, 1), g2 = muot(f, s(b, 5) - 6, s(b, 5) + 20, 0, 1), px = 420 + 300 * g1 + 540 * g2;
  const di = w(b, 7, "đi"), rut = w(b, 7, "rút"), mo = w(b, 7, "mở"), noi = w(b, 7, "theo"), kr = muot(f, rut, rut + 26, 0, 1), km = muot(f, mo, mo + 14, 0, 1), kd = muot(f, di, di + 34, 0, 1), RUT = 28;
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Title top={118} size={84}><Swap at={0} base={<><Acc>RAG</Acc> không phải model mới</>} steps={[[s(b, 1), <><Acc>RAG</Acc> là một quy trình</>]]} /></Title>
        <Dat y={836} x={110} w={1700} h={10} />
        <Khi den={s(b, 1)}><Pop at={4} kieu="roi" style={{ left: 730, top: 224 }}><May size={470} /></Pop><Dau at={w(b, 0, "không")} x={880} y={400} size={96}><Strike at={w(b, 0, "model")}>MỚI</Strike></Dau><Pop at={12} style={{ left: 0, right: 0, top: 700, textAlign: "center" }}><span style={{ ...chu(66, C.ink2, 700) }}>Retrieval Augmented Generation</span></Pop></Khi>
        {f >= s(b, 1) - 2 && <>
          <O x={520 - 390 * tach} y={0}><Pop at={s(b, 1)} kieu="roi" style={{ left: 0, top: 686 }}><Khoi c={SKY}>câu hỏi</Khoi></Pop></O>
          <O x={960 + 390 * tach} y={0}><Pop at={s(b, 1) + 4} kieu="roi" style={{ left: 0, top: 686 }}><Khoi c={EMERALD}>trả lời</Khoi></Pop></O>
          <Pop at={roi} kieu="roi" style={{ left: 650, top: 686 }}><Khoi w={620} c={C.acc}>tra cứu trước</Khoi></Pop>
          <Pop at={s(b, 2)} kieu="moc" style={{ left: 170, top: 366 }}><Person size={330} shirt={SKY} look="bob" /></Pop>
          <Pop at={roi + 12} kieu="moc" style={{ left: 800, top: 290 }}><Tu w={330} h={396} ten={["", "kho", ""]} mo={[swing(f, w(b, 3, "tìm"), 13, 90) * muot(f, s(b, 5) - 6, s(b, 5) + 6, 1, 0), 0, 0]} /></Pop>
          <Pop at={s(b, 2) + 6} kieu="moc" style={{ left: 1420, top: 326 }}><May size={386} mood="ok" /></Pop>
          {[0, 1, 2].map((i) => { const a = w(b, 3, "những") + i * 9, k = muot(f, a, a + 18, 0, 1), n = muot(f, s(b, 4) + i * 4, s(b, 4) + i * 4 + 16, 0, 1); return k <= 0 ? null : <O key={i} x={880 + (1150 + i * 26 - 880) * k + (px - 270 - 1150 + 500 - i * 14) * 0 * n} y={300 + (300 + i * 34 - 300) * k - Math.sin(k * Math.PI) * 70 + n * 46} z={4 + i} o={muot(k, 0, 0.2, 0, 1) * (1 - muot(g2, 0.5, 0.9, 0, 1))} t={`translateX(${n * (-440 + 0) + g2 * 540}px) rotate(${(1 - n) * (i - 1) * 7 + n * (i - 1) * 4}deg)`}><Giay w={150} h={190} dong={5} c="#FCD34D" /></O>; })}
          {g1 > 0 && <O x={px} y={470 - Math.sin(g1 * Math.PI) * 90 - Math.sin(g2 * Math.PI) * 60} z={8} o={muot(g1, 0, 0.15, 0, 1) * (1 - muot(g2, 0.7, 1, 0, 1))}><div style={{ width: 170, height: 190, borderRadius: 16, background: SKY, boxShadow: "inset 0 12px 0 rgba(255,255,255,.25)", display: "grid", placeItems: "center", ...chu(130, "#fff") }}>?</div></O>}
          <Bong at={s(b, 5) + 24} x={1150} y={222} size={50} c={EMERALD} duoi="phai">Theo tài liệu này thì…</Bong>
        </>}
      </Phase>
      <Phase from={s(b, 6)}>
        <div style={{ position: "absolute", left: 110, top: 122 }}><KeSach w={960} at={s(b, 6) - 6} rut={RUT} ro={ti(f, rut - 1, 4)} /></div>
        <Khi den={noi - 2}><Pop at={s(b, 6)} style={{ left: 1130, top: 140, ...chu(84), lineHeight: 1.1 }}>Như một<br /><Acc>thủ thư giỏi</Acc></Pop></Khi>
        <div style={{ position: "absolute", left: 1130, top: 770, width: 690, height: 70, background: "#B07A44", borderRadius: 12, boxShadow: "inset 0 18px 0 rgba(255,255,255,.2)" }} />
        <O x={1300 - 660 * kd + 220 * kr} y={474 - Math.abs(Math.sin(kd * Math.PI * 4)) * 10} z={3}><Pop at={s(b, 6) + 6} kieu="moc" style={{ left: 0, top: 0 }}><Person size={370} shirt={C.acc} look="bun" mood="happy" /></Pop></O>
        {f >= rut - 2 && <O x={138 + (RUT % 16) * 56 + (1330 - 138 - (RUT % 16) * 56) * kr} y={386 + (430 - 386) * kr - Math.sin(kr * Math.PI) * 190} z={5} t={`scale(${0.3 + 0.7 * kr})`} goc="0 0" o={muot(f, rut - 2, rut + 4, 0, 1) * (1 - km)}><Sach size={270} c={C.acc} ten="Doanh thu" chu={40} /></O>}
        {km > 0 && <O x={1150} y={414} z={5} t={`scaleX(${0.4 + 0.6 * km})`} goc="50% 50%" o={km}><SachMo w={650} h={370} trai={<div style={{ ...chu(52, C.acc), whiteSpace: "normal", marginTop: 40 }}>Doanh thu</div>} phai={<><Ke n={2} g={24} /><div style={{ marginTop: 24, background: "#FDE68A", borderRadius: 8, padding: "6px 0", ...chu(42), opacity: ti(f, w(b, 7, "trang")) }}>trừ đơn hoàn</div><Ke n={2} g={24} /></>} /></O>}
        <Bong at={noi} x={1080} y={150} size={60} c={C.acc} duoi="trai">Theo tài liệu này thì…</Bong>
        <Pop at={s(b, 8)} style={{ left: 1130, top: 306, ...chu(58, C.ink) }}>tra trước, nói sau</Pop>
        <Pop at={w(b, 8, "kèm")} kieu="treo" style={{ left: 1500, top: 240, zIndex: 6 }}><div style={{ background: AMBER, borderRadius: 12, padding: "8px 24px", ...chu(44, "#fff") }}>nguồn: trang 12</div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Nhồi vào đầu, hay đưa cuốn sổ ---------- */
const Lua: React.FC<{ f: number; size?: number }> = ({ f, size = 420 }) => { const k = (n: number, p: number) => Math.sin(f / n + p) * 7; return <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible" }}><path d={`M100 ${6 + k(5, 0)} Q${150 + k(6, 1)} 60 158 110 Q172 100 ${170 + k(4, 2)} 76 Q200 130 172 170 Q146 198 100 198 Q50 198 28 168 Q4 128 ${36 + k(5, 3)} 74 Q42 104 56 108 Q58 50 100 ${6 + k(5, 0)}Z`} fill="#F97316" /><path d={`M102 ${70 + k(4, 1)} Q140 112 142 148 Q140 194 100 196 Q60 194 58 150 Q62 130 76 118 Q82 134 90 134 Q88 98 102 ${70 + k(4, 1)}Z`} fill="#FBBF24" /><path d={`M102 ${126 + k(3, 2)} Q122 148 120 168 Q116 194 100 194 Q82 192 82 168 Q86 148 102 ${126 + k(3, 2)}Z`} fill="#FEF3C7" /></svg>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), sua = w(b, 6, "sửa") + 8, lan = w(b, 6, "lần"), cu = w(b, 4, "sáng");
  const lat = muot(f, cu - 4, cu + 14, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Title top={130} size={92}>Chỗ này nhiều người <Acc c={C.bad}>đốt tiền oan</Acc></Title>
        <O x={680} y={270}><Lua f={f} size={560} /></O>
        {[0, 1, 2, 3, 4].map((i) => { const a = 4 + i * 9, y = Math.pow(Math.max(0, f - a) / 26, 2) * 420; return f < a ? null : <O key={i} x={790 + (i % 3) * 80} y={200 + y} z={2} t={`rotate(${(i - 2) * 10 + y * 0.06}deg)`} o={muot(f, a, a + 5, 0, 1) * muot(y, 230, 400, 1, 0)}><Icon name="money" size={200} /></O>; })}
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 5) - 2}>
        <Title at={s(b, 1)} top={118} size={78}>Huấn luyện lại: <Acc c={"#B45309"}>nhồi vào trí nhớ</Acc></Title>
        <Dat y={836} x={110} w={1700} h={10} />
        <Pop at={s(b, 1)} kieu="moc" style={{ left: 290, top: 356 }}><Lop<Vui> moc={[[0, "ok"], [cu + 6, "sad"]]} ve={(m) => <May size={516} mood={m} />} /></Pop>
        <Pop at={w(b, 1, "huấn")} kieu="roi" style={{ left: 398, top: 296, zIndex: 3 }}><svg width={300} height={190} viewBox="0 0 300 190"><path d="M4 20 H296 L184 124 V186 H116 V124Z" fill="#94A3B8" /><path d="M210 20 H296 L184 124 V186 H154 V120Z" fill="#1C1008" opacity={0.16} /><ellipse cx={150} cy={20} rx={146} ry={17} fill="#CBD5E1" /><ellipse cx={150} cy={22} rx={124} ry={11} fill="#475569" /></svg></Pop>
        <Khi den={s(b, 3) - 1}><Pop at={w(b, 1, "dữ")} kieu="moc" style={{ left: 1150, top: 356 }}><Icon name="db" size={500} /></Pop><Pop at={w(b, 1, "công")} style={{ left: 1130, width: 540, top: 288, textAlign: "center", ...chu(60, C.acc) }}>dữ liệu công ty</Pop></Khi>
        {Array.from({ length: 9 }, (_, i) => { const a = w(b, 1, "dữ") + 14 + i * 10, k = Math.max(0, Math.min(1, (f - a) / 30)); return k <= 0 || k >= 1 ? null : <O key={i} x={1330 - 835 * k} y={430 - 120 * k - Math.sin(k * Math.PI) * 90 + Math.pow(k, 8) * 40} z={2} t={`rotate(${((i * 47) % 50) * (1 - k) - k * 20}deg)`} o={muot(k, 0, 0.12, 0, 1)}><Giay w={106} h={134} dong={3} c={["#93C5FD", "#FCD34D", "#86EFAC"][i % 3]} /></O>; })}
        <Pop at={s(b, 3)} kieu="treo" style={{ left: 1110, top: 270 }}><div style={{ position: "relative", width: 520, height: 470 }}><div style={{ position: "absolute", inset: 0, background: "#fff", border: "5px solid #D6D3D1", borderRadius: 26, overflow: "hidden", textAlign: "center" }}><div style={{ background: C.bad, height: 110 }} /><div style={{ ...chu(110), marginTop: 66, opacity: lat }}>sáng mai</div></div>
          <div style={{ position: "absolute", inset: 0, background: "#fff", border: "5px solid #D6D3D1", borderRadius: 26, overflow: "hidden", textAlign: "center", transformOrigin: "0 0", transform: `rotate(${lat * 24}deg) translate(${lat * 60}px, ${lat * 120}px)`, opacity: 1 - muot(lat, 0.3, 1, 0, 1) }}><div style={{ background: C.bad, height: 110 }} /><div style={{ ...chu(110), marginTop: 66 }}>hôm nay</div></div>
          {[110, 380].map((l) => <div key={l} style={{ position: "absolute", left: l, top: -26, width: 24, height: 70, borderRadius: 12, background: "#78716C" }} />)}</div></Pop>
        <Dau at={w(b, 4, "đã")} x={360} y={690} size={104} c="#B45309">ĐÃ CŨ</Dau>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Title at={s(b, 5)} top={118} size={78}>RAG: <Acc c={C.ok}>đưa cuốn sổ</Acc> luôn cập nhật</Title>
        <Dat y={836} x={110} w={1700} h={10} />
        <Pop at={w(b, 5, "cuốn")} kieu="moc" style={{ left: 120, top: 270 }}><SachMo w={1010} h={540} c={EMERALD} trai={<><div style={{ ...chu(46, "#8A7A5C", 700), marginTop: 40 }}>sổ tra cứu</div><div style={{ ...chu(100, C.ok), lineHeight: 1.05, marginTop: 24 }}>Doanh<br />thu</div></>} phai={<div style={{ textAlign: "left" }}><div style={{ ...chu(60), marginTop: 76 }}>đơn đã giao</div><div style={{ ...chu(60, C.bad), marginTop: 26, clipPath: `inset(-10px ${100 - muot(f, sua, sua + 26, 0, 100)}% -10px 0)` }}>− đơn hoàn</div><Ke n={2} g={36} /></div>} /></Pop>
        {f >= sua - 14 && <O x={700 + muot(f, sua, sua + 26, 0, 310) + 300 * muot(f, sua + 30, sua + 46, 0, 1) * 0} y={390 + Math.sin(f / 1.7) * 6 * muot(f, sua, sua + 26, 1, 0) - 60 * muot(f, sua + 28, sua + 42, 0, 1)} z={5} o={muot(f, sua - 14, sua - 4, 0, 1) * muot(f, sua + 30, sua + 42, 1, 0)}><But size={190} /></O>}
        <Pop at={s(b, 5) + 8} kieu="moc" style={{ left: 1330, top: 420 }}><May size={446} /></Pop>
        <Bong at={lan} x={1180} y={256} size={50} c={EMERALD} duoi="phai">Doanh thu, đã trừ hoàn ạ</Bong>
        <Note top={862}>định nghĩa minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Dat y={808} x={110} w={740} h={10} /><Dat y={808} x={1070} w={740} h={10} />
        <Pop at={s(b, 7)} style={{ left: 110, width: 740, top: 132, textAlign: "center", ...chu(74, "#B45309") }}>Huấn luyện lại</Pop>
        {[["Văn phong", AMBER], ["Kỹ năng", "#EA580C"]].map(([t, c], i) => <Pop key={t} at={w(b, 7, i ? "kỹ" : "văn")} kieu="roi" style={{ left: 150 + i * 350, top: 410 }}><Sach size={316} c={c} ten={t} chu={44} /></Pop>)}
        <Pop at={s(b, 8)} style={{ left: 1070, width: 740, top: 132, textAlign: "center", ...chu(74, C.ok) }}>RAG</Pop>
        <Pop at={w(b, 8, "sự")} kieu="moc" style={{ left: 1100, top: 390 }}><SachMo w={680} h={420} c={EMERALD} trai={<div style={{ ...chu(72, C.ok), lineHeight: 1.1, marginTop: 60 }}>Sự<br />thật</div>} phai={<div style={{ ...chu(60), lineHeight: 1.15, marginTop: 70 }}>cập nhật<br />hôm nay</div>} /></Pop>
        <Pop at={s(b, 9)} kieu="roi" style={{ left: 740, top: 236, zIndex: 5 }}><Bien w={480} cao={576} chu="sai số liệu" c={C.bad} size={62} /></Pop>
      </Phase>
    </>
  );
};
const But: React.FC<{ size?: number }> = ({ size = 160 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}><path d="M4 96 L12 72 L28 88Z" fill="#F3D9B1" /><path d="M4 96 L7 87 L13 93Z" fill="#292524" /><path d="M12 72 L70 14 L86 30 L28 88Z" fill="#FBBF24" /><path d="M20 80 L78 22 L86 30 L28 88Z" fill="#1C1008" opacity={0.15} /><path d="M70 14 L78 6 Q84 2 90 8 L94 12 Q98 18 94 22 L86 30Z" fill="#F87171" /></svg>;

/* ---------- 04. Tra bảng, tra định nghĩa ---------- */
const COT = ["ngày đặt", "ngày trả tiền", "tổng tiền", "tiền hoàn"];
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame();
  const m = [w(b, 2, "cột"), s(b, 3), w(b, 4, "ngày"), w(b, 4, "thanh") - 10], X = [2, 3, 0, 1];
  const vt = f < m[1] ? 2 : f < m[2] ? muot(f, m[1], m[1] + 16, 2, 3) : f < m[3] ? muot(f, m[2], m[2] + 18, 3, 0) : muot(f, m[3], m[3] + 14, 0, 1), CW = 300;
  const keo = swing(f, w(b, 2, "chứa"), 14, 80), nguoi = (loc: number, n: number, c: string, at: number) => (i: number) => pha(f, at + (i % 10) * 1.2, "#C9C4BF", (i * 7 + loc) % 40 < n ? c : "#C9C4BF");
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title at={0} top={122} size={84}><Swap at={0} base="Trong phân tích dữ liệu, tra gì?" steps={[[s(b, 1), <>Tra <Acc>bảng</Acc> và <Acc c={C.ok}>định nghĩa</Acc></>]]} /></Title>
        <Dat y={820} x={110} w={1700} h={10} />
        <Pop at={4} kieu="moc" style={{ left: 730, top: 330 }}><May size={520} /></Pop>
        <Khi den={s(b, 1) + 6}>{[0, 1, 2].map((i) => <Pop key={i} at={w(b, 0, "chỉ") + i * 5} kieu="roi" style={{ left: 180 + i * 120, top: 430 + i * 30 }}><Giay w={260} h={330} /></Pop>)}<Pop at={w(b, 0, "văn")} style={{ left: 190, top: 330, ...chu(60, C.ink2) }}>văn bản</Pop></Khi>
        <Pop at={w(b, 1, "cấu")} kieu="roi" style={{ left: 200, top: 420 }}><Icon name="sheet" size={410} /></Pop><Pop at={w(b, 1, "cấu") + 8} style={{ left: 160, width: 490, top: 330, textAlign: "center", ...chu(60, C.acc) }}>cấu trúc bảng</Pop>
        <Pop at={w(b, 1, "định")} kieu="roi" style={{ left: 1350, top: 420 }}><Sach size={316} c={EMERALD} ten={<>Định<br />nghĩa</>} chu={56} /></Pop><Pop at={w(b, 1, "nghiệp")} style={{ left: 1260, width: 490, top: 330, textAlign: "center", ...chu(60, C.ok) }}>của chính bạn</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Pop at={s(b, 2)} kieu="moc" style={{ left: 120, top: 200 }}><Tu w={360} h={636} ten={["khách", "đơn hàng", "sản phẩm"]} mo={[0, keo, 0]} /></Pop>
        <Pop at={w(b, 2, "hàng")} kieu="cuon" style={{ left: 560, top: 330 }}><div style={{ width: CW * 4 + 30, height: 500, background: "#fff", borderRadius: 18, border: "4px solid #D6D3D1", boxSizing: "border-box", padding: 12, display: "flex" }}>{COT.map((t, i) => { const j = X.indexOf(i), o = ti(f, m[j]) * (j < 3 && !(j === 2) ? 1 - ti(f, m[j + 1]) : 1); return <div key={t} style={{ width: CW, position: "relative", borderLeft: i ? "3px solid #E7E5E4" : 0, boxSizing: "border-box", overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, background: "#FEF3C7", opacity: o }} /><div style={{ position: "relative", background: C.acc, height: 84, display: "grid", placeItems: "center", ...chu(43, "#fff") }}>{t}</div>{[0, 1, 2, 3, 4].map((r) => <div key={r} style={{ position: "relative", height: 16, borderRadius: 8, background: "#D6D3D1", margin: "44px 40px 0", width: [180, 140, 200, 120, 170][(r + i) % 5] }} />)}</div>; })}</div></Pop>
        {f >= m[0] - 1 && <O x={560 + vt * CW + 40} y={470} z={5}><Pop at={m[0]} kieu="roi" style={{ left: 0, top: 0 }}><Lup size={340} /></Pop></O>}
        <Khi den={m[1] - 1}><Pop at={m[0]} style={{ left: 560, width: 1230, top: 176, textAlign: "center", ...chu(84) }}>Cột nào là <Acc>doanh thu</Acc>?</Pop></Khi>
        <Khi tu={m[1]} den={s(b, 4) - 1}><Pop at={m[1]} style={{ left: 560, width: 1230, top: 176, textAlign: "center", ...chu(84) }}>Có trừ <Acc c={ROSE}>đơn hoàn</Acc> không?</Pop></Khi>
        <Khi tu={s(b, 4)}><Pop at={s(b, 4)} style={{ left: 560, width: 1230, top: 176, textAlign: "center", ...chu(84) }}>“Tháng này” theo <Acc c={"#B45309"}>ngày nào</Acc>?</Pop></Khi>
      </Phase>
      <Phase from={s(b, 5)}>
        <Title at={s(b, 5)} top={116} size={76}>Doanh thu <Acc>khách quay lại</Acc> quý trước?</Title>
        <div style={{ position: "absolute", left: 955, top: 230, width: 10, height: 600, borderRadius: 5, background: "#E7E5E4" }} />
        {([[0, "không tra", s(b, 6), 24, C.bad, "2,4", "theo internet", "mua từ hai lần"], [1, "có tra", s(b, 7), 11, C.ok, "1,1", "theo sổ của bạn", "≥ 2 lần, trong 90 ngày"]] as const).map(([i, t, at, n, c, so, dn, d2]) => { const x = i ? 1000 : 120, sm = i ? w(b, 7, "lần") : w(b, 6, "khách"); return <React.Fragment key={t}>
          <Pop at={s(b, 5) + 8 + i * 5} kieu="moc" style={{ left: x, top: 246 }}><div style={{ position: "relative" }}><Lop<Vui> moc={[[0, "blank"], [at, "ok"]]} ve={(m0) => <May size={250} mood={m0} c={i ? EMERALD : C.acc} />} /></div></Pop>
          <Pop at={at} kieu="roi" style={{ left: x + 236, top: 330, zIndex: 3 }}>{i ? <Sach size={118} c={EMERALD} ten="" /> : <Icon name="cloud" size={150} />}</Pop>
          <Pop at={at + 4} style={{ left: x + 390, top: 262, ...chu(64, c) }}>{t}</Pop><Pop at={at + 12} style={{ left: x + 390, top: 348, ...chu(40, C.ink2, 700), lineHeight: 1.3 }}>{dn}:<br />{d2}</Pop>
          <div style={{ position: "absolute", left: x + 10, top: 506 }}><Dam n={40} cot={10} o={48} at={s(b, 5) + 14} nhip={0.5} mau={nguoi(i ? 3 : 0, n, c, sm)} /></div>
          <Pop at={w(b, 8, "hai") + i * 8} style={{ left: x + 520, width: 310, top: 540, textAlign: "center", ...chu(150, c), letterSpacing: "-.02em" }}>{so}<div style={{ ...chu(56, c), marginTop: -14 }}>tỷ</div></Pop>
        </React.Fragment>; })}
        <Pop at={w(b, 8, "cùng") + 4} style={{ left: 120, top: 738, ...chu(50, C.ink2) }}>cùng câu hỏi, cùng dữ liệu</Pop>
        <Pop at={w(b, 9, "tra")} style={{ left: 1010, top: 738, ...chu(50, C.ink2) }}>chỉ khác <Acc>có tra hay đoán</Acc></Pop>
        <Note top={862}>số minh hoạ · mỗi người là 0,1 tỷ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: sổ tra cứu dựng sẵn ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "sổ")} style={{ position: "relative" }}><Tag size={34}>Cuốn sổ tra cứu: dựng sẵn</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 220, width: 620 }}>
          <AppWindow title="Metrics" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              {[["Doanh thu", "đơn đã giao − đơn hoàn"], ["Khách quay lại", "≥ 2 đơn · gần nhất ≤ 90 ngày"]].map(([k, v], i) => (
                <Pop key={k} at={s(b, 1, i * 0.8)} style={{ position: "relative", padding: "14px 0", borderBottom: `1px solid ${C.line}` }}>
                  <div style={{ font: `700 30px ${FONT}` }}>{k}</div><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>{v}</div>
                </Pop>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <div style={{ position: "absolute", left: 900, top: 300, display: "flex", alignItems: "center", gap: 20 }}>
          {[["Câu hỏi", SKY], ["Tra định nghĩa", C.acc], ["Viết truy vấn", EMERALD]].map(([t, c], i) => (
            <React.Fragment key={t}>
              <Pop at={s(b, 2, i * 0.8)} style={{ position: "relative" }}><Tag color="#fff" bg={c} size={30}>{t}</Tag></Pop>
              {i < 2 && <Pop at={s(b, 2, i * 0.8 + 0.4)} style={{ position: "relative", font: `800 36px ${FONT}`, color: C.ink3 }}>→</Pop>}
            </React.Fragment>
          ))}
        </div>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 240, top: 230, width: 520 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ font: `700 30px ${FONT}` }}>Kho tri thức</div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>{["Chính sách VIP", "Quy trình đổi trả"].map((t) => <div key={t} style={{ textAlign: "center" }}><Icon name="doc" size={80} color={SKY} /><div style={{ font: `500 22px ${FONT}`, color: C.ink2 }}>{t}</div></div>)}</div>
          </Card>
        </Pop>
        <Pop at={s(b, 3, 0.8)} style={{ left: 240, top: 520, width: 520 }}>
          <Card style={{ padding: 26, display: "flex", alignItems: "center", gap: 20 }}><Icon name="db" size={80} color={AMBER} /><div style={{ font: `700 30px ${FONT}` }}>Cơ sở dữ liệu</div></Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 860, top: 260, width: 820 }}>
          <AppWindow title="Trợ lý AI" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Theo chính sách hiện tại, bao nhiêu khách đủ điều kiện VIP?</UserBubble></div>
              <Pop at={s(b, 4, 2)} style={{ position: "relative", marginTop: 18 }}>
                <AiBubble style={{ fontSize: 26 }}>Chính sách VIP: doanh thu 12 tháng ≥ 50 triệu <Tag color={SKY} bg="#F0F9FF" size={20}>tài liệu</Tag><br />Khách đạt mức đó: <b>214</b> <Tag color="#92400E" bg="#FFFBEB" size={20}>dữ liệu</Tag></AiBubble>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 4, 2)} style={{ left: 860, top: 700 }}><Tag color={C.ink3} bg={C.bg2} size={22}>số minh hoạ</Tag></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 310, top: 200, width: 1300 }}>
          <AppWindow title="Chat · Debug" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", gap: 12 }}>{["Ý định (Intent)", "Câu lệnh SQL", "Kế hoạch (Plan)"].map((t, i) => <Tag key={t} color={i === 1 ? "#fff" : C.ink} bg={i === 1 ? C.acc : C.bg2} size={24}>{t}</Tag>)}</div>
              <div style={{ marginTop: 18, padding: 24, borderRadius: 14, background: "#1C1917", color: "#E7E5E4", font: `500 24px/1.6 ${MONO}` }}>
                SELECT SUM(gross_amt) - SUM(refund_amt)<br />FROM fct_orders<br />WHERE status = 'delivered'<br />  AND customer_id IN (<span style={{ color: "#86EFAC" }}>returning_customers_90d</span>)
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}><Tag color={C.ink} bg={C.bg2} size={22}>Copy SQL</Tag></div>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Mở cửa kho tài liệu + outro ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), dc = w(b, 2, "tra"), mo = muot(f, dc - 6, dc + 24, 0, 1), can = w(b, 3, "đáng"), ng = -0.8 * swing(f, can, 7, 40);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title at={0} top={122} size={84}><Swap at={0} base="Nên nhớ thế này" steps={[[w(b, 1, "đừng"), <Strike key={0} at={w(b, 1, "không")}>Model có đủ thông minh không?</Strike>]]} /></Title>
        <Dat y={808} x={110} w={1700} h={10} />
        <Pop at={2} kieu="moc" style={{ left: 150, top: 300 }}><May size={546} /></Pop>
        <Nguoi at={6} x={1410} y={440} size={372} shirt={SKY} look="bob" mood="worried" />
        <Pop at={w(b, 1, "sai")} kieu="xoay" style={{ left: 700, top: 270, zIndex: 3 }}><div style={{ background: "#fff", border: `5px solid ${C.bad}`, borderRadius: 34, padding: "16px 40px", ...chu(100, C.bad) }}>sai số</div></Pop>
        <Pop at={w(b, 1, "thông")} kieu="roi" style={{ left: 880, top: 440 }}><div style={{ opacity: 1 - 0.55 * ti(f, w(b, 1, "không")) }}><Icon name="brain" size={380} /></div></Pop>
        <Pop at={w(b, 1, "không")} style={{ left: 1160, top: 410 }}><Dung size={150} sai /></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Title at={s(b, 2)} top={122} size={84}>Nó có được <Acc>tra đúng tài liệu</Acc> chưa?</Title>
        <Dat y={836} x={110} w={1700} h={10} />
        <Pop at={s(b, 2) + 2} kieu="moc" style={{ left: 1090, top: 260 }}><Cua size={360} c={C.acc} mo={mo} trong={<div style={{ transform: "scale(.78)" }}><KeSach w={380} hang={3} cao={200} at={s(b, 2)} /></div>} /></Pop>
        <O x={240 + 380 * muot(f, dc + 10, dc + 44, 0, 1)} y={330}><Pop at={s(b, 2)} kieu="moc" style={{ left: 0, top: 0 }}><May size={540} /></Pop></O>
        <Pop at={w(b, 2, "tài")} style={{ left: 1500, top: 470, ...chu(62, C.acc), lineHeight: 1.1 }}>tài liệu<br />của mình</Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 4) - 2}>
        <Pop at={s(b, 3)} kieu="moc" style={{ left: 310, top: 250 }}><CanDia w={1300} nghieng={ng} trai={<May size={270} />} phai={<Person size={250} shirt={ROSE} look="short" mood="happy" />} /></Pop>
        <Title at={can} top={122} size={92}>Biết tra <Acc c={C.ok}>đáng tin hơn</Acc></Title>
        <Pop at={w(b, 3, "tra")} style={{ left: 120, top: 330, ...chu(60, C.ok), lineHeight: 1.1 }}>AI biết<br />tra cứu</Pop>
        <Pop at={w(b, 3, "thiên")} style={{ left: 1500, top: 640, ...chu(60, ROSE), lineHeight: 1.1 }}>thiên tài<br />học thuộc</Pop>
      </Phase>
      <Phase from={s(b, 4)}><OutroCard at={s(b, 4)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Thi học thuộc · mở sách" },
  "02": { S: B02, tag: "Quy trình RAG" },
  "03": { S: B03, tag: "Huấn luyện lại vs RAG" },
  "04": { S: B04, tag: "Tra schema · định nghĩa" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_RAG = LV.total;
export const LongRag = LV.Video;
