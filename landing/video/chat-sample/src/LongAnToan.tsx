import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Big, Mid, Note,
  loadSlug, makeLongVideo, ProductLogo, OutroCard, SceneMap,
  muot, nay, swing,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bong, Cua, Dat, Dau, Di, Giay, Lac, Lup, Roi, Sach, Ten, Thung } from "./vat";
import { Khi, ti, pha } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng, Ro, ToTien } from "./canh";
import TJ from "../../videos/data-cho-ai-an-toan/timings.json";
import BJ from "../../videos/data-cho-ai-an-toan/beats.json";

/* BẢN DÀI "Đưa dữ liệu cho AI có an toàn không?" (slug data-cho-ai-an-toan). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Bốn câu hỏi = bốn ổ khoá trên cánh cửa, mở dần qua từng beat.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "data-cho-ai-an-toan");
const QS: [string, string][] = [["AI thấy gì?", SKY], ["Gửi đi đâu?", AMBER], ["Ai giữ khoá?", C.acc], ["Ai được hỏi gì?", EMERALD]];

/* ---- Ổ khoá: k 0 = đóng, 1 = mở ---- */
const Padlock: React.FC<{ c: string; k?: number; size?: number }> = ({ c, k = 0, size = 90 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 90 108" style={{ overflow: "visible", display: "block" }}>
    <g transform={`translate(0 ${-14 * k}) rotate(${-24 * k} 68 46)`}><path d="M22 52 V32 A23 23 0 0 1 68 32 V52" fill="none" stroke="#78716C" strokeWidth={11} strokeLinecap="round" /></g>
    <rect x={8} y={46} width={74} height={58} rx={13} fill={c} /><rect x={8} y={46} width={74} height={17} rx={8} fill="#fff" opacity={0.2} />
    <circle cx={45} cy={72} r={8} fill="#1C1917" /><path d="M42 74 h6 l3 17 h-12 Z" fill="#1C1917" />
  </svg>
);

/* ---------- đồ dùng riêng của bài ---------- */
/** cặp hồ sơ có nhãn */
const HoSo: React.FC<{ w?: number; c?: string; chu?: string; size?: number }> = ({ w: W = 220, c = AMBER, chu, size }) => <div style={{ position: "relative", width: W, height: W * 0.74 }}><svg width={W} height={W * 0.74} viewBox="0 0 220 163" style={{ display: "block", overflow: "visible" }}><path d="M8 20 a14 14 0 0 1 14 -14 H84 L104 28 H198 a14 14 0 0 1 14 14 V146 H8Z" fill={c} /><path d="M8 20 a14 14 0 0 1 14 -14 H84 L104 28 H198 a14 14 0 0 1 14 14 V146 H8Z" fill="#1C1008" opacity={0.22} /><rect x={22} y={20} width={176} height={100} rx={6} fill="#fff" /><path d="M0 54 a12 12 0 0 1 12 -12 H208 a12 12 0 0 1 12 12 L212 149 a14 14 0 0 1 -14 13 H22 a14 14 0 0 1 -14 -13Z" fill={c} /><path d="M5 132 H215 L212 149 a14 14 0 0 1 -14 13 H22 a14 14 0 0 1 -14 -13Z" fill="#1C1008" opacity={0.13} /><path d="M20 54 H150" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} /></svg>{chu && <div style={{ position: "absolute", left: 0, right: 0, top: W * 0.34, textAlign: "center", whiteSpace: "nowrap", ...TO(size ?? W * 0.2, "#fff") }}>{chu}</div>}</div>;
/** toà ngân hàng */
const NganHang: React.FC<{ w?: number }> = ({ w: W = 560 }) => <svg width={W} height={W * 0.9} viewBox="0 0 560 504" style={{ display: "block", overflow: "visible" }}><ellipse cx={280} cy={500} rx={280} ry={8} fill="#1C1008" opacity={0.12} /><rect x={50} y={180} width={460} height={260} fill="#E7DFD2" /><rect x={236} y={268} width={88} height={172} rx={6} fill="#5B4636" /><path d="M280 268 V440" stroke="#1C1008" strokeWidth={5} opacity={0.4} /><circle cx={270} cy={360} r={6} fill="#FBBF24" /><circle cx={290} cy={360} r={6} fill="#FBBF24" />{[62, 160, 348, 446].map((x) => <g key={x}><rect x={x} y={186} width={52} height={254} fill="#FBF7EF" /><rect x={x + 34} y={186} width={18} height={254} fill="#1C1008" opacity={0.12} /><path d={`M${x + 12} 200 V430`} stroke="#fff" strokeWidth={6} /><rect x={x - 8} y={176} width={68} height={20} rx={5} fill="#D9CDB8" /><rect x={x - 8} y={424} width={68} height={20} rx={5} fill="#D9CDB8" /></g>)}<path d="M20 150 L280 10 L540 150Z" fill="#64748B" /><path d="M280 10 L540 150 H400Z" fill="#1C1008" opacity={0.14} /><rect x={20} y={146} width={520} height={36} rx={6} fill="#7B8BA1" /><circle cx={280} cy={98} r={34} fill="#FBBF24" /><text x={280} y={114} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}` }} fill="#92400E">đ</text><rect x={30} y={440} width={500} height={28} rx={5} fill="#CFC3AE" /><rect x={6} y={466} width={548} height={32} rx={5} fill="#B9AB94" /></svg>;
/** hộp cắm chìa khoá: on = đang chạy */
const HopKhoa: React.FC<{ on: number }> = ({ on }) => <svg width={240} height={330} viewBox="0 0 240 330" style={{ display: "block", overflow: "visible" }}><rect width={240} height={330} rx={34} fill="#475569" /><path d="M186 0 H206 a34 34 0 0 1 34 34 V296 a34 34 0 0 1 -34 34 H186Z" fill="#1C1008" opacity={0.18} /><path d="M30 20 H150" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /><circle cx={120} cy={92} r={40} fill="#1E293B" /><circle cx={120} cy={92} r={29} fill="#94A3B8" /><circle cx={120} cy={92} r={29} fill="#34D399" opacity={on} /><path d="M106 78 Q112 70 122 70" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} /><rect x={-8} y={158} width={34} height={96} rx={8} fill="#1E293B" /><rect x={62} y={176} width={116} height={14} rx={7} fill="#1C1008" opacity={0.25} /><rect x={62} y={206} width={116} height={14} rx={7} fill="#1C1008" opacity={0.25} /><rect x={62} y={236} width={116} height={14} rx={7} fill="#1C1008" opacity={0.25} /></svg>;
/** dây cắm từ hộp khoá sang máy, sáng và chạy khi on */
const Day: React.FC<{ on: number; f: number }> = ({ on, f }) => <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M1070 690 C1180 690 1180 800 1290 800 H1450" fill="none" stroke="#94A3B8" strokeWidth={24} strokeLinecap="round" /><path d="M1070 690 C1180 690 1180 800 1290 800 H1450" fill="none" stroke="#34D399" strokeWidth={24} strokeLinecap="round" opacity={on} /><path d="M1070 690 C1180 690 1180 800 1290 800 H1450" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeDasharray="4 40" strokeDashoffset={-f * 4} opacity={on} /></svg>;
const Thu: React.FC<{ w?: number; c?: string }> = ({ w: W = 200, c = "#A78BFA" }) => <svg width={W} height={W * 0.68} viewBox="0 0 200 136" style={{ display: "block", overflow: "visible" }}><rect x={3} y={6} width={197} height={132} rx={14} fill="#1C1008" opacity={0.13} /><rect width={200} height={132} rx={14} fill={c} /><path d="M6 126 L78 62 H122 L194 126 Q192 132 186 132 H14 Q8 132 6 126Z" fill="#fff" opacity={0.28} /><path d="M4 8 L88 80 Q100 90 112 80 L196 8 Q192 0 186 0 H14 Q8 0 4 8Z" fill="#fff" opacity={0.5} /></svg>;
/** nhà cắt ngang: mái có tên, trong là children */
const Nha: React.FC<{ w: number; h: number; ten: string; c?: string; nen?: string; size?: number; mai?: number; children?: React.ReactNode }> = ({ w: W, h: H, ten, c = "#B45309", nen = "#FFF4DF", size = 58, mai = 110, children }) => <div style={{ position: "relative", width: W, height: H }}><div style={{ position: "absolute", left: 24, top: mai - 4, width: W - 48, height: H - mai + 4, background: nen, boxShadow: `inset 14px 0 0 #E2CBA3, inset -14px 0 0 #CDB285`, overflow: "hidden" }}>{children}</div><svg width={W} height={mai + 14} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M${W * 0.1} 0 H${W * 0.9} L${W} ${mai} H0Z`} fill={c} strokeLinejoin="round" stroke={c} strokeWidth={10} /><path d={`M${W * 0.03} ${mai - 26} H${W * 0.97} L${W} ${mai} H0Z`} fill="#1C1008" opacity={0.18} /></svg><div style={{ position: "absolute", left: 0, top: mai * 0.14, width: W, textAlign: "center", ...TO(size, "#fff") }}>{ten}</div></div>;
/** dấu ✓ trong vòng trắng */
const Tich: React.FC<{ size?: number; sai?: boolean }> = ({ size = 100, sai }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><circle cx={50} cy={50} r={47} fill={sai ? C.bad : EMERALD} /><path d="M50 3 A47 47 0 0 1 50 97 A56 56 0 0 0 50 3Z" fill="#1C1008" opacity={0.12} /><path d={sai ? "M32 32 L68 68 M68 32 L32 68" : "M27 52 L44 69 L74 34"} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></svg>;

/* ---------- 00. Câu hỏi sai ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), ro = w(b, 2, "rò"), sk = w(b, 2, "số") - 2, gv = w(b, 2, "giá"), chang = w(b, 4, "chẳng"), dau = w(b, 6, "ở"), ai = w(b, 6, "ai"), kt = w(b, 8, "kiểm");
  const muc = 520 + 70 * muot(f, ro, t4, 0, 1) + Math.sin(f / 9) * 3, vung = muot(f, ro + 8, t4 - 20, 0, 1);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Xem thử một <Acc>công cụ AI</Acc></>} steps={[[t3, <>Lo vậy là <Acc c="#047857">đúng</Acc></>], [w(b, 2, "lỡ"), <>…lỡ <Acc c={C.bad}>rò ra ngoài</Acc> thì sao?</>], [t2 + 14, <>Đưa hết <Acc>số khách, giá vốn</Acc>?</>]]} />
        <Ng at={0} x={90} size={410} shirt={ROSE} look="long" mood="neutral" moc={[[t1, "happy"], [t2, "neutral"], [w(b, 2, "lỡ"), "worried"]]} />
        <Ro at={2} x={1370} size={450} moc={[[ro + 6, "sad"]]} />
        {/* máy vẽ thử một biểu đồ */}
        <Khi den={t2 + 8} d={9}><Pop at={10} kieu="xoay" style={{ left: 800, top: 250 }}><div style={{ position: "relative", width: 560, height: 380, borderRadius: 40, background: "#fff", border: `5px solid ${SLATE}`, boxSizing: "border-box" }}><svg width={550} height={370} style={{ display: "block" }}><path d="M40 320 H510" stroke="#D6D0C8" strokeWidth={7} strokeLinecap="round" />{[250, 190, 130, 90].map((h, i) => <rect key={i} x={62 + i * 114} y={320 - h * muot(f, 16 + i * 5, 34 + i * 5, 0, 1)} width={86} height={h * muot(f, 16 + i * 5, 34 + i * 5, 0, 1)} rx={12} fill={[C.acc, SKY, EMERALD, AMBER][i]} />)}</svg><svg width={70} height={56} style={{ position: "absolute", right: 60, bottom: -51 }}><path d="M4 0 L62 50 L48 0Z" fill="#fff" stroke={SLATE} strokeWidth={5} strokeLinejoin="round" /><rect x={0} y={-6} width={60} height={9} fill="#fff" /></svg></div></Pop><Bong at={t1 - 4} x={420} y={330} size={64}>Hay thật!</Bong></Khi>
        {/* đổ hồ sơ vào bể, bể rò */}
        <Khi tu={t2 + 6}>
          <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 1 }}><rect x={1130} y={752} width={330} height={44} fill="#94A3B8" /><rect x={1130} y={782} width={330} height={14} fill="#1C1008" opacity={0.2} /><rect x={1122} y={740} width={34} height={68} rx={8} fill="#64748B" /><rect x={700} y={400} width={440} height={432} rx={34} fill="#E8F3FA" /></svg>
        </Khi>
        {([[sk, 716, "số khách", C.acc], [gv, 918, "giá vốn", "#DB2777"]] as [number, number, string, string][]).map(([a, x, t, c], i) => <Di key={t} a={a} b={a + 22} x0={280} y0={600} x1={x} y1={446 + i * 14} cong={150} xoay={-16} an z={2}><div style={{ transform: `translateY(${f > a + 22 ? muc - 520 + Math.sin(f / 8 + i * 2) * 6 : 0}px)` }}><HoSo w={206} c={c} chu={t} size={44} /></div></Di>)}
        <Khi tu={t2 + 6} style={{ zIndex: 3 }}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d={`M706 ${muc} Q810 ${muc - 14} 920 ${muc} T1134 ${muc} V798 a30 30 0 0 1 -30 30 H736 a30 30 0 0 1 -30 -30Z`} fill="#38BDF8" opacity={0.62} /><rect x={700} y={400} width={440} height={432} rx={34} fill="none" stroke="#7FA9C4" strokeWidth={13} /><path d="M1106 680 V780" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} />
          <g opacity={ti(f, ro, 5)}><path d="M700 640 L724 662 L704 682 L730 706 L700 730" stroke="#334155" strokeWidth={8} fill="none" strokeLinejoin="round" />{Array.from({ length: 9 }, (_, i) => { const u = (((f - ro) / 24 + i / 9) % 1 + 1) % 1; return f - ro < u * 24 ? null : <ellipse key={i} cx={696 - u * 104} cy={690 + u * u * 138} rx={12 - u * 3} ry={14} fill="#38BDF8" />; })}</g>
          <ellipse cx={596} cy={831} rx={130 * vung} ry={12 * vung} fill="#38BDF8" /><ellipse cx={576} cy={828} rx={60 * vung} ry={4 * vung} fill="#fff" opacity={0.5} />
        </svg></Khi>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* đố vui: ba bục, không ai bấm chuông */}
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>“<Acc>AI có an toàn không?</Acc>”</>} steps={[[chang, <>Hỏi vậy, <Acc c={C.bad}>chẳng ai trả lời được</Acc></>]]} />
        {([[SKY, "short", 0], [EMERALD, "glasses", 1], [AMBER, "bun", 2]] as const).map(([c, l, i]) => <React.Fragment key={i}><Ng at={t4 + i * 4} x={150 + i * 570} y={300} size={400} shirt={c} look={l} mood="neutral" moc={[[chang + i * 5, i === 1 ? "blank" : "worried"]]} />
          <Pop at={t4 + i * 4} kieu="moc" style={{ left: 120 + i * 570, top: 610, zIndex: 3 }}><div style={{ position: "relative", width: 460, height: 226, borderRadius: "28px 28px 0 0", background: C.acc, boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset -40px 0 0 rgba(28,16,8,.13)" }}><div style={{ position: "absolute", left: 130, top: 42, width: 200, height: 150, borderRadius: 24, background: "#1E1B2E", overflow: "hidden" }}><Khi den={chang + i * 5 + 3}><div style={{ textAlign: "center", paddingTop: 22, ...TO(80, "#94A3B8"), letterSpacing: ".08em", opacity: 0.5 + 0.5 * Math.sin(f / 5 + i) }}>…</div></Khi><Khi tu={chang + i * 5}><div style={{ textAlign: "center", paddingTop: 4, ...TO(120, "#FCA5A5") }}>?</div></Khi></div><div style={{ position: "absolute", left: 360, top: -26, width: 70, height: 34, borderRadius: "35px 35px 0 0", background: "#A8A29E" }} /></div></Pop></React.Fragment>)}
      </Phase>
      {/* gửi tiền: gửi ở đâu, ai giữ chìa */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Gửi tiền <Acc>có an toàn không?</Acc></>} steps={[[ai, <>…và <Acc c="#B45309">ai giữ chìa khoá</Acc></>], [t6, <>Còn tuỳ <Acc>gửi ở đâu</Acc></>]]} />
        <Ng at={t5} x={90} size={390} shirt={ROSE} look="long" mood="worried" moc={[[t6, "neutral"]]} /><Pop at={t5 + 6} kieu="roi" dist={120} style={{ left: 150, top: 730, zIndex: 3 }}><div style={{ position: "relative" }}><ToTien w={260} /><div style={{ position: "absolute", left: 6, top: 42 }}><ToTien w={260} /></div></div></Pop>
        <Pop at={t5 + 3} kieu="moc" style={{ left: 520, top: DAT0 - 536 }}><NganHang w={600} /></Pop>
        <Pop at={t5 + 8} kieu="moc" style={{ left: 1140, top: DAT0 - 170, zIndex: 2 }}><Thung size={220} /></Pop><Roi at={dau} x={1168} y={DAT0 - 170 - 56} cao={70} z={2}><div style={{ transform: "rotate(-6deg)" }}><ToTien w={150} /></div></Roi>
        <Ng at={t5 + 10} x={1400} size={420} shirt="#44403C" look="short" beard mood="neutral" /><Pop at={ai} kieu="xoay" style={{ left: 1420, top: 520, zIndex: 4 }}><div style={{ transform: `rotate(${Math.sin(f / 10) * 5 - 12}deg)` }}><Icon name="key" size={350} /></div></Pop>
      </Phase>
      {/* bốn ổ khoá treo trên xích */}
      <Phase from={t7}>
        <Dau0 at={t7} size={88} base={<>Đổi thành <Acc>bốn câu hỏi</Acc></>} steps={[[t8, <>Câu nào cũng <Acc c="#047857">kiểm tra được</Acc></>]]} />
        <svg width={1920} height={400} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t7 - 1) }}>{Array.from({ length: 29 }, (_, i) => <ellipse key={i} cx={100 + i * 61.5} cy={286 + Math.sin((i / 28) * Math.PI) * 26} rx={i % 2 ? 40 : 34} ry={i % 2 ? 9 : 20} fill="none" stroke={i % 2 ? "#64748B" : "#94A3B8"} strokeWidth={11} />)}</svg>
        {QS.map(([t, c], i) => <Pop key={t} at={t7 + 3 + i * 8} kieu="treo" style={{ left: 100 + i * 435, top: 292 + [6, 22, 22, 6][i], width: 415 }}><div style={{ transform: `rotate(${Math.sin(f / 13 + i * 1.3) * 3}deg)`, transformOrigin: "50% 0" }}><div style={{ marginLeft: 57 }}><Padlock c={c} size={300} /></div><div style={{ margin: "34px auto 0", textAlign: "center", whiteSpace: "nowrap", ...TO(58) }}>{t}</div></div></Pop>)}
        {[0, 1, 2, 3].map((i) => <Pop key={i} at={kt - 4 + i * 6} kieu="xoay" style={{ left: 366 + i * 435, top: 540, zIndex: 4 }}><Tich size={134} /></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 01. AI thấy gì: bản đồ, và đầu bếp nấu trong bếp của bạn ---------- */
const LK = ["bob", "short", "long", "glasses", "bun", "curly"] as const, MK = [SKY, AMBER, EMERALD, C.acc, ROSE, SLATE];
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9);
  const soi = Math.max(0, muot(f, w(b, 1, "phải"), t2 - 4, 0, 17)), i0 = Math.min(16, Math.floor(soi)), u = muot(soi - i0, 0, 1, 0, 1), CX = (i: number) => 640 + (Math.floor(i / 6) % 2 ? 5 - (i % 6) : i % 6) * 196, CY = (i: number) => 246 + Math.floor(i / 6) * 198;
  const dh = w(b, 3, "bảng"), dt = w(b, 3, "cột"), tr = w(b, 3, "tiền"), duong = muot(f, dh + 10, dt + 4, 0, 0.5) + muot(f, dt + 16, tr + 4, 0, 0.5), nau = w(b, 5, "nấu"), chay = w(b, 8, "chạy"), quay = Math.max(0, f - chay) * 3.4;
  return (
    <>
      {/* tưởng máy phải soi từng người, từng đơn */}
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Câu 1: <Acc>AI thấy những gì?</Acc></>} steps={[[t2, <>…<Acc c={C.bad}>không cần</Acc> vậy đâu</>], [t1, <>Tưởng phải đọc <Acc>từng khách, từng đơn</Acc></>]]} />
        <Ro at={0} x={90} size={500} moc={[[t1 + 20, "blank"], [t2 + 4, "ok"]]} />
        {Array.from({ length: 18 }, (_, i) => <Pop key={i} at={3 + i * 2} kieu="xoay" style={{ left: 640 + (i % 6) * 196, top: 246 + Math.floor(i / 6) * 198 }}><div style={{ position: "relative", width: 180, height: 184, borderRadius: 26, background: i % 2 ? "#FFF3D6" : "#E9E2F8", boxShadow: "inset 0 -11px 0 rgba(28,16,8,.07)", opacity: 1 - 0.55 * ti(f, t2, 12) }}>{i % 2 ? <div style={{ position: "absolute", left: 24, top: 22 }}><Icon name="receipt" size={134} color={AMBER} /></div> : <div style={{ position: "absolute", left: 20, top: 33 }}><Person size={140} look={LK[(i / 2) % 6]} shirt={MK[(i / 2) % 6]} mood="neutral" /></div>}</div></Pop>)}
        <Khi tu={w(b, 1, "phải") - 4} den={t2 + 6}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${CX(i0) + (CX(i0 + 1) - CX(i0)) * u - 20}px, ${CY(i0) + (CY(i0 + 1) - CY(i0)) * u - 18}px)` }}><Lup size={270} /></div></Khi>
        <Dau at={t2} x={800} y={440} size={150} goc={-7}>KHÔNG CẦN</Dau>
      </Phase>
      {/* tấm bản đồ */}
      <Phase from={t3} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Nó chỉ cần <Acc>tấm bản đồ</Acc></>} />
        <Pop at={t3 + 3} kieu="xoay" style={{ left: 530, top: 232 }}><svg width={1290} height={604} style={{ display: "block", overflow: "visible" }}><path d="M0 26 L430 0 L860 34 L1290 6 V574 L860 602 L430 568 L0 594Z" fill="#FBE9BC" /><path d="M430 0 L860 34 V602 L430 568Z" fill="#92400E" opacity={0.09} /><path d="M0 540 L430 514 L860 548 L1290 520 V574 L860 602 L430 568 L0 594Z" fill="#92400E" opacity={0.09} /><path d="M30 470 Q150 410 270 470 T420 450 M930 96 Q1050 150 1160 100 T1270 118 M470 110 Q600 60 700 116 T850 130" fill="none" stroke="#D9BC84" strokeWidth={8} strokeLinecap="round" /><path d="M1140 440 l34 -96 34 96 -34 -20Z" fill="#DC2626" opacity={0.7} transform="translate(26 60)" /></svg></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><defs><clipPath id="bd1"><rect x={600} y={200} width={1100 * duong} height={640} /></clipPath></defs><path d="M770 470 C930 420 1000 640 1180 610 S1420 420 1570 430" clipPath="url(#bd1)" fill="none" stroke={C.bad} strokeWidth={13} strokeDasharray="4 34" strokeLinecap="round" /></svg>
        <Ro at={t3} x={80} size={450} moc={[[t3 + 1, "ok"]]} />
        <Pop at={dh} kieu="moc" style={{ left: 656, top: 282 }}><Icon name="sheet" size={240} /></Pop><Chu at={dh + 4} x={780} y={520} w={420} size={54}>bảng đơn hàng</Chu>
        <Pop at={dt} kieu="moc" style={{ left: 1050, top: 392 }}><Icon name="money" size={270} /></Pop><Chu at={dt + 4} x={1186} y={640} w={420} size={54}>cột doanh thu</Chu>
        <Pop at={tr} kieu="moc" style={{ left: 1440, top: 330 }}><div style={{ position: "relative", width: 330, height: 150 }}><div style={{ position: "absolute", left: 0, top: 10 }}><Icon name="money" size={140} /></div><div style={{ position: "absolute", left: 146, top: 62, width: 48, height: 17, borderRadius: 9, background: C.bad }} /><div style={{ position: "absolute", left: 200, top: 10 }}><Icon name="box" size={130} /></div></div></Pop><Chu at={w(b, 3, "trừ")} x={1604} y={490} w={420} size={54}>đã trừ hàng hoàn</Chu>
      </Phase>
      {/* đầu bếp nấu trong bếp của bạn */}
      <Phase from={t4} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Giống <Acc>thuê đầu bếp</Acc> về nhà</>} steps={[[t6, <>Không ai <Acc c={C.bad}>khuân cả tủ lạnh</Acc> đi</>], [t5, <>Nấu <Acc c="#047857">trong bếp của bạn</Acc></>]]} />
        <div style={{ position: "absolute", left: 80, top: 236 }}><Nha w={1090} h={600} ten="bếp của bạn"><div style={{ position: "absolute", inset: 0, opacity: 0.5, backgroundImage: "linear-gradient(#EBD7AE 4px, transparent 4px), linear-gradient(90deg, #EBD7AE 4px, transparent 4px)", backgroundSize: "92px 92px" }} /></Nha></div>
        <Ng at={t4 + 6} x={420} size={350} shirt="#E8EDF3" look="short" mood="neutral" moc={[[nau, "happy"]]} /><Pop at={t4 + 8} kieu="moc" style={{ left: 502, top: 412, zIndex: 2 }}><svg width={186} height={132} viewBox="0 0 186 132"><path d="M34 122 V74 C-8 64 2 14 46 24 C58 -8 128 -8 140 24 C184 14 194 64 152 74 V122Z" fill="#fff" /><path d="M34 98 H152 V122 a8 8 0 0 1 -8 8 H42 a8 8 0 0 1 -8 -8Z" fill="#E2E8F0" /><path d="M70 60 V90 M94 54 V90 M118 60 V90" stroke="#CBD5E1" strokeWidth={6} strokeLinecap="round" /></svg></Pop>
        <Pop at={t4 + 4} kieu="moc" style={{ left: 150, top: 600 }}><svg width={280} height={236} viewBox="0 0 280 236" style={{ display: "block", overflow: "visible" }}><rect y={86} width={280} height={150} rx={12} fill="#64748B" /><rect x={34} y={128} width={212} height={82} rx={10} fill="#1E293B" /><path d="M46 140 H150 L100 198 H46Z" fill="#fff" opacity={0.1} /><rect y={76} width={280} height={24} rx={8} fill="#94A3B8" />{[60, 110, 160, 210].map((x) => <circle key={x} cx={x} cy={114} r={8} fill="#CBD5E1" />)}<g opacity={ti(f, nau)}>{[90, 120, 150, 180].map((x, i) => <path key={x} d={`M${x} 78 q-9 -16 0 ${-20 - 5 * Math.sin(f / 3 + i)} q9 12 0 ${20 + 5 * Math.sin(f / 3 + i)}Z`} fill="#FB923C" />)}</g><path d="M66 0 H204 V44 a18 18 0 0 1 -18 18 H84 a18 18 0 0 1 -18 -18Z" fill={RO0} /><path d="M172 0 H204 V44 a18 18 0 0 1 -18 18 H160 Q176 40 172 0Z" fill="#1C1008" opacity={0.18} /><rect x={46} y={6} width={178} height={12} rx={6} fill="#7F1D1D" /><g fill="none" stroke="#B8AFA6" strokeWidth={9} strokeLinecap="round">{[104, 138, 170].map((x, i) => <path key={x} d={`M${x} -20 q-12 -14 0 -26 t0 -26`} opacity={ti(f, nau) * (0.5 + 0.4 * Math.sin(f / 7 + i * 1.5))} />)}</g></svg></Pop>
        <Pop at={t4 + 8} kieu="moc" style={{ left: 846, top: 396 }}><Lac at={t6 + 4} goc={3} dai={50}><div style={{ position: "relative", width: 256, height: 440 }}><svg width={256} height={440} style={{ display: "block" }}><rect width={256} height={426} rx={26} fill="#7DD3FC" /><path d="M206 0 H230 a26 26 0 0 1 26 26 V400 a26 26 0 0 1 -26 26 H206Z" fill="#1C1008" opacity={0.14} /><path d="M0 142 H256" stroke="#0369A1" strokeWidth={7} opacity={0.5} /><path d="M32 64 V112 M32 176 V256" stroke="#0369A1" strokeWidth={15} strokeLinecap="round" /><path d="M24 18 H150" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><rect x={24} y={424} width={34} height={16} fill="#334155" /><rect x={196} y={424} width={34} height={16} fill="#334155" /></svg><div style={{ position: "absolute", left: 58, top: 282, width: 180, height: 76, borderRadius: 12, background: "#fff", transform: "rotate(-4deg)", textAlign: "center", ...TO(48, "#0369A1"), lineHeight: "72px" }}>dữ liệu</div></div></Lac></Pop>
        <Ng at={t4 + 2} x={1180} size={360} shirt={ROSE} look="long" mood="neutral" moc={[[nau, "happy"]]} />
        <Di a={w(b, 5, "đưa")} b={w(b, 5, "thức") + 6} x0={1260} y0={600} x1={640} y1={650} cong={110} xoay={-14} an z={4}><div style={{ width: 200, height: 150, borderRadius: 16, background: "#fff", border: `6px solid ${AMBER}`, boxSizing: "border-box", textAlign: "center", ...TO(48, "#92400E"), lineHeight: 1.05, paddingTop: 18 }}>công<br />thức</div></Di>
        <Pop at={t4 + 9} kieu="moc" style={{ left: 1520, top: 480 }}><Nha w={300} h={356} ten="nhà họ" c="#64748B" nen="#E6EAF0" size={50} mai={92}><div style={{ position: "absolute", left: 76, bottom: 0, width: 100, height: 170, borderRadius: "14px 14px 0 0", background: "#475569" }} /></Nha></Pop>
        <Khi tu={w(b, 6, "khuân") - 2}><Ten at={w(b, 6, "khuân") - 2} d="M1090 470 C1200 330 1460 320 1640 452" c="#78716C" net={15} /></Khi>
        <Dau at={w(b, 6, "tủ")} x={1210} y={312} size={104} goc={-6}>KHÔNG</Dau>
      </Phase>
      {/* câu lệnh chạy trong máy của bạn */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>AI chỉ <Acc>viết câu lệnh</Acc></>} steps={[[t9, <>Danh sách khách <Acc c="#047857">nằm yên tại chỗ</Acc></>], [t8, <>Lệnh chạy <Acc c="#047857">trong máy của bạn</Acc></>]]} />
        <Ro at={t7} x={90} size={480} moc={[[t7 + 1, "ok"]]} />
        <div style={{ position: "absolute", left: 800, top: 232 }}><div style={{ position: "relative", width: 1010, height: 604 }}><svg width={1010} height={604} style={{ display: "block" }}><path d="M420 500 H590 L620 592 H390Z" fill="#94A3B8" /><rect x={330} y={580} width={350} height={24} rx={12} fill="#64748B" /><rect width={1010} height={520} rx={38} fill="#3F3A37" /><path d="M960 0 H972 a38 38 0 0 1 38 38 V482 a38 38 0 0 1 -38 38 H960Z" fill="#1C1008" opacity={0.25} /><rect x={26} y={26} width={958} height={404} rx={20} fill="#EDF6FB" /></svg><div style={{ position: "absolute", left: 0, top: 440, width: 1010, textAlign: "center", ...TO(56, "#fff") }}>máy của bạn</div></div></div>
        {/* bánh răng chạy lệnh */}
        <Pop at={t7 + 6} kieu="xoay" style={{ left: 868, top: 396 }}><svg width={250} height={250} viewBox="-125 -125 250 250" style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${quay})`}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-19} y={-116} width={38} height={44} rx={8} fill={pha(f, chay, "#A8B4C4", EMERALD)} transform={`rotate(${i * 45})`} />)}<circle r={86} fill={pha(f, chay, "#A8B4C4", EMERALD)} /><path d="M0 -86 A86 86 0 0 1 0 86 A100 100 0 0 0 0 -86Z" fill="#1C1008" opacity={0.14} /><circle r={36} fill="#EDF6FB" /></g></svg></Pop>
        <Di a={w(b, 7, "viết") - 2} b={w(b, 7, "viết") + 14} x0={270} y0={600} x1={480} y1={470} cong={20} an z={5}><div style={{ transform: `translate(${muot(f, t8 - 2, chay + 2, 0, 376)}px, ${muot(f, t8 - 2, chay + 2, 0, -196)}px)` }}><div style={{ width: 290, height: 118, borderRadius: 20, background: "#1E1B2E", boxShadow: "inset 0 -12px 0 rgba(255,255,255,.08)", display: "grid", placeItems: "center", ...TO(56, "#A7F3D0") }}>câu lệnh</div></div></Di>
        {/* danh sách khách ngủ yên */}
        <Pop at={t7 + 9} kieu="moc" style={{ left: 1240, top: 282 }}><div style={{ position: "relative", width: 510, height: 360, borderRadius: 26, background: "#fff", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.06)" }}>{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 24, right: 24, top: 14 + i * 112, height: 104 }}><div style={{ position: "absolute", left: 0, top: 0 }}><Person size={104} look={LK[i * 2]} shirt={MK[i * 2]} mood="blank" /></div><div style={{ position: "absolute", left: 126, top: 34, width: 200 - i * 26, height: 16, borderRadius: 8, background: "#CFC8C0" }} /><div style={{ position: "absolute", left: 126, top: 64, width: 130 + i * 20, height: 16, borderRadius: 8, background: "#E5DFD8" }} /></div>)}<Khi tu={t9}>{[0, 1, 2].map((i) => { const q = ((f / 46 + i / 3) % 1 + 1) % 1; return <div key={i} style={{ position: "absolute", left: 360 + q * 90, top: 190 - q * 150, ...TO(52 + q * 50, C.acc), opacity: Math.sin(q * Math.PI) }}>z</div>; })}</Khi></div></Pop>
      </Phase>
    </>
  );
};
const RO0 = "#DC2626";

/* ---------- 02. Gửi đi đâu, có bị giữ lại không ---------- */
const Long: React.FC<{ w?: number }> = ({ w: W = 420 }) => <svg width={W} height={W * 1.05} viewBox="0 0 400 420" style={{ display: "block", overflow: "visible" }}><path d="M200 -8 a22 22 0 1 0 0.1 0Z" fill="none" stroke="#B45309" strokeWidth={13} /><path d="M20 190 Q24 36 200 36 Q376 36 380 190 V376 H20Z" fill="#fff" opacity={0.18} />{[20, 80, 140, 200, 260, 320, 380].map((x, i) => <path key={x} d={`M${x} 380 V${[190, 150, 150, 150, 150, 150, 190][i]} Q${x} ${[90, 80, 60, 40, 60, 80, 90][i]} 200 36`} fill="none" stroke="#D97706" strokeWidth={11} />)}<rect x={4} y={196} width={392} height={18} rx={9} fill="#B45309" /><rect x={0} y={376} width={400} height={42} rx={14} fill="#B45309" /><path d="M0 398 H400 V404 a14 14 0 0 1 -14 14 H14 a14 14 0 0 1 -14 -14Z" fill="#1C1008" opacity={0.2} /></svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), giu = w(b, 0, "giữ"), day = w(b, 2, "dạy"), tuy = w(b, 2, "tuỳ"), cam = w(b, 3, "cam"), khac = w(b, 4, "khác"), hl = w(b, 7, "huấn"), lt = w(b, 7, "lưu");
  const gat = 0.5 - 0.5 * Math.cos((Math.max(0, f - tuy) / 22) * Math.PI) * (f < tuy ? 1 : 1), bat = f < tuy ? 0 : gat;
  const cuaT = muot(f, t2, t2 + 18, 0, 0.92), cuaP = muot(f, t3, t3 + 18, 0, 0.92);
  const MayNho: React.FC<{ hoc?: number }> = ({ hoc = 0 }) => <div style={{ position: "relative", width: 220, height: 360 }}><div style={{ position: "absolute", left: 6, bottom: 0 }}><MayHoc size={208} hoc={hoc} /></div></div>;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Pop at={1} kieu="xoay" style={{ left: 1090, top: 96 }}><div style={{ transform: `translateX(${Math.sin(f / 26) * 12}px)` }}><Icon name="cloud" size={720} /></div></Pop>
        <Dau0 at={0} size={84} base={<>Câu 2: gửi đi thì <Acc>đi đâu?</Acc></>} steps={[[w(b, 0, "và"), <>…có bị <Acc c="#B45309">giữ lại</Acc> không?</>]]} />
        <Ng at={0} x={90} size={430} shirt={ROSE} look="long" mood="neutral" moc={[[giu + 4, "worried"]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><defs><clipPath id="gd1"><rect x={400} y={200} width={960 * muot(f, w(b, 0, "gửi"), w(b, 0, "đâu") + 4, 0, 1)} height={620} /></clipPath></defs><path d="M480 660 C700 360 1050 340 1380 640" clipPath="url(#gd1)" fill="none" stroke="#C4B5FD" strokeWidth={12} strokeDasharray="4 32" strokeLinecap="round" /></svg>
        <Di a={w(b, 0, "gửi")} b={w(b, 0, "đâu") + 4} x0={360} y0={600} x1={1352} y1={654} cong={210} xoay={-14} an z={3}><div style={{ transform: `translateY(${f > w(b, 0, "đâu") + 6 ? Math.sin(f / 7) * 5 : 0}px)` }}><Thu w={210} /></div></Di>
        <Roi at={giu - 8} x={1240} y={DAT0 - 445} cao={130} z={4}><Long w={424} /></Roi>
      </Phase>
      {/* một toà nhà, hai cửa */}
      <Phase from={t1} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Cùng một hãng, <Acc>hai cửa</Acc></>} steps={[[w(b, 3, "các"), <>Hãng lớn <Acc c="#047857">thường cam kết</Acc> không dạy</>], [t3, <>Cửa <Acc c="#047857">cho doanh nghiệp</Acc></>], [tuy - 4, <>…tuỳ <Acc>cài đặt</Acc></>], [w(b, 2, "có"), <>…<Acc c={C.bad}>có thể</Acc> được dùng để dạy AI</>], [t2, <>Cửa <Acc c={C.bad}>chat cá nhân</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 232 }}><div style={{ position: "relative", width: 1720, height: 604, background: "#E7E0F4", borderRadius: "34px 34px 0 0", boxShadow: "inset -26px 0 0 rgba(28,16,8,.06)" }}><div style={{ height: 96, borderRadius: "34px 34px 0 0", background: SLATE, boxShadow: "inset 0 -13px 0 rgba(28,16,8,.18)", textAlign: "center", ...TO(58, "#fff"), lineHeight: "84px" }}>cùng một hãng AI</div>{[846].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 96, width: 26, height: 508, background: "#CFC4E6" }} />)}</div></div>
        {([["chat cá nhân", ROSE, 160, t1 + 4, cuaT], ["doanh nghiệp", EMERALD, 1036, t1 + 14, cuaP]] as [string, string, number, number, number][]).map(([t, c, x, at, mo], i) => <React.Fragment key={t}>
          <Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - 400, zIndex: 2 }}><Cua size={250} c={c} mo={mo} trong={<MayNho hoc={i ? 0 : ti(f, day - 6, 12)} />} /></Pop>
          <Pop at={at + 3} kieu="xoay" style={{ left: x - 34, top: 352, width: 320, zIndex: 3 }}><div style={{ height: 70, borderRadius: 18, background: "#fff", textAlign: "center", ...TO(48, i ? "#047857" : C.bad), lineHeight: "64px", whiteSpace: "nowrap" }}>{t}</div></Pop></React.Fragment>)}
        <Khi den={w(b, 2, "có") - 4} d={9}><Ng at={t1 + 8} x={510} size={360} shirt={ROSE} look="long" mood="neutral" /></Khi>
        <Khi den={w(b, 3, "thường") - 4} d={9}><Ng at={t1 + 18} x={1400} size={360} shirt="#334155" look="glasses" tie mood="neutral" /></Khi>
        <Khi tu={w(b, 2, "nội")} den={day + 2}><Di a={w(b, 2, "nội")} b={w(b, 2, "có")} x0={604} y0={700} x1={400} y1={560} cong={50} an z={4}><Thu w={170} /></Di></Khi>
        <Chu at={w(b, 2, "có")} x={690} y={410} w={440} size={74} c={C.bad}>có thể<br />dạy AI</Chu>
        <Pop at={tuy - 4} kieu="xoay" style={{ left: 540, top: 630 }}><svg width={300} height={136} style={{ display: "block", overflow: "visible" }}><rect width={300} height={136} rx={68} fill={`color-mix(in srgb, ${C.bad} ${Math.round(100 - bat * 100)}%, #94A3B8)`} /><path d="M0 68 a68 68 0 0 0 68 68 H232 a68 68 0 0 0 68 -68 Q292 112 232 112 H68 Q8 112 0 68Z" fill="#1C1008" opacity={0.16} /><circle cx={232 - 164 * bat} cy={68} r={52} fill="#fff" /></svg></Pop>
        <Khi tu={t3 + 10} den={cam}><Di a={t3 + 14} b={w(b, 3, "các")} x0={1494} y0={700} x1={1276} y1={560} cong={50} an z={4}><Thu w={170} c="#6EE7B7" /></Di></Khi>
        <Pop at={w(b, 3, "thường")} kieu="moc" style={{ left: 1380, top: 404 }}><Giay w={390} h={432}><div style={{ ...TO(58), textAlign: "center", lineHeight: 1.1 }}>không dùng<br />để dạy</div>{[0, 1, 2].map((i) => <div key={i} style={{ height: 14, borderRadius: 7, background: "#E2DCD4", marginTop: 24, width: `${[100, 86, 60][i]}%` }} />)}</Giay></Pop>
        <Dau at={cam} x={1400} y={706} size={62} c={C.ok} goc={-6}>CAM KẾT</Dau>
      </Phase>
      {/* sách đã đóng, nhưng ngăn tủ vẫn đầy */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Nhưng <Acc>để ý</Acc></>} steps={[[w(b, 5, "một"), <>…trong <Acc c="#B45309">một thời gian</Acc></>], [t5, <>Nhiều nơi vẫn <Acc c="#B45309">giữ nhật ký</Acc></>], [w(b, 4, "không"), <>Không dạy <Acc c={C.bad}>khác</Acc> không lưu</>]]} />
        <Ro at={t4} x={90} size={440} moc={[[t4 + 1, "ok"]]} />
        <Pop at={w(b, 4, "dùng") - 6} kieu="roi" dist={200} style={{ left: 540, top: DAT0 - 360 }}><div style={{ position: "relative" }}><Sach size={290} ten={<>dạy<br />AI</>} chu={52} /></div></Pop><Pop at={w(b, 4, "dạy")} kieu="xoay" style={{ left: 700, top: 660, zIndex: 3 }}><Tich size={150} sai /></Pop>
        <Chu at={khac} x={1000} y={450} w={260} size={260} c={C.bad}>≠</Chu>
        <Pop at={w(b, 4, "không") + 4} kieu="moc" style={{ left: 1180, top: 330 }}><div style={{ position: "relative", width: 380, height: 506 }}><svg width={380} height={506} style={{ display: "block", overflow: "visible" }}><rect width={380} height={506} rx={20} fill="#B7793C" /><path d="M322 0 H360 a20 20 0 0 1 20 20 V486 a20 20 0 0 1 -20 20 H322Z" fill="#1C1008" opacity={0.18} />{[186, 344].map((y) => <g key={y}><rect x={24} y={y} width={332} height={140} rx={14} fill="#D9A066" /><path d={`M24 ${y + 118} H356 V${y + 126} a14 14 0 0 1 -14 14 H38 a14 14 0 0 1 -14 -14Z`} fill="#1C1008" opacity={0.14} /><rect x={134} y={y + 52} width={112} height={22} rx={11} fill="#7C4A1E" /></g>)}<rect x={24} y={24} width={332} height={146} rx={14} fill="#5B3A1C" /></svg></div></Pop>
        {Array.from({ length: 7 }, (_, i) => <Roi key={i} at={t5 + i * 6} x={1222 + ((i * 3) % 4) * 58} y={328 - (i % 2) * 24} cao={76} z={2} d={10}><div style={{ transform: `rotate(${[-6, 4, -3, 7, -5, 3, 6][i]}deg)`, width: 122, height: 150, borderRadius: 12, background: ["#FEF3C7", "#fff", "#E0F2FE"][i % 3], boxShadow: "0 3px 0 rgba(28,16,8,.14)" }}>{[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 18, top: 22 + k * 24, width: [84, 62, 74][k], height: 11, borderRadius: 6, background: "#CBB994" }} />)}</div></Roi>)}
        <Pop at={w(b, 4, "không") + 6} kieu="moc" style={{ left: 1180, top: 410, zIndex: 3 }}><div style={{ position: "relative", width: 380, height: 156, borderRadius: 18, background: "#E2AE74", boxShadow: "inset 0 -20px 0 rgba(28,16,8,.15), inset 0 9px 0 rgba(255,255,255,.35)", textAlign: "center", ...TO(64, "#5B3A1C"), lineHeight: "132px", transform: `translateY(${muot(f, t5 - 8, t5 + 4, -386 + 380, 0)}px)` }}>nhật ký</div></Pop>
        <Pop at={w(b, 5, "một") - 4} kieu="moc" style={{ left: 1584, top: DAT0 - 262 }}><div style={{ position: "relative" }}><svg width={236} height={264} style={{ position: "absolute", left: 0, top: 0 }}><path d="M62 214 L44 256 M174 214 L192 256" stroke="#92400E" strokeWidth={18} strokeLinecap="round" /></svg><div style={{ position: "relative" }}><DongHo f={f} size={236} /></div></div></Pop>
      </Phase>
      {/* truyền miệng, rồi mở điều khoản */}
      <Phase from={t6} to={t7 - 1}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Đừng nghe <Acc c={C.bad}>truyền miệng</Acc></>} />
        {([[SKY, "short"], [AMBER, "bun"], [ROSE, "long"]] as const).map(([c, l], i) => <React.Fragment key={i}><Ng at={t6 - 2 + i * 3} x={130 + i * 590} size={440} shirt={c} look={l} mood={i === 2 ? "worried" : "neutral"} /><Bong at={t6 + 2 + i * 8} x={[330, 950, 1450][i]} y={[300, 250, 236][i]} size={[62, 54, 46][i]} duoi={i === 2 ? "phai" : "trai"}>{["Nghe nói…", "…hình như…", "…chắc ổn?"][i]}</Bong></React.Fragment>)}
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Mở <Acc>điều khoản</Acc> ra</>} steps={[[w(b, 7, "tìm"), <>…tìm đúng <Acc>hai chữ</Acc></>]]} />
        <Ng at={t7} x={90} size={430} shirt={ROSE} look="long" mood="neutral" moc={[[lt, "happy"]]} />
        <Pop at={t7 + 2} kieu="xoay" style={{ left: 610, top: 236 }}><div style={{ position: "relative", width: 1180, height: 600 }}><svg width={1180} height={600} style={{ display: "block", overflow: "visible" }}><path d="M0 40 Q300 -20 590 40 Q880 -20 1180 40 V600 Q880 540 590 600 Q300 540 0 600Z" fill="#1D4ED8" /><path d="M20 28 Q300 -26 584 36 V584 Q300 526 20 580Z" fill="#fff" /><path d="M1160 28 Q880 -26 596 36 V584 Q880 526 1160 580Z" fill="#FAF8F5" /><path d="M584 36 V584 M596 36 V584" stroke="#1C1008" strokeWidth={5} opacity={0.13} />{[[74, 90, 420], [74, 134, 360], [74, 178, 440], [74, 376, 430], [74, 420, 330], [74, 464, 410], [660, 90, 430], [660, 134, 380], [660, 178, 300], [660, 376, 420], [660, 420, 440], [660, 464, 260]].map(([x, y, l], i) => <rect key={i} x={x} y={y} width={l} height={17} rx={8} fill="#DDD6CC" />)}</svg>
          {([["huấn luyện", 56, hl], ["lưu trữ", 650, lt]] as [string, number, number][]).map(([t, x, at]) => <div key={t} style={{ position: "absolute", left: x, top: 222, width: 480, textAlign: "center" }}><div style={{ position: "absolute", left: 0, top: 4, height: 118, width: 480, borderRadius: 20, background: "#FDE047", clipPath: `inset(0 ${100 - 100 * muot(f, at - 2, at + 14, 0, 1)}% 0 0)` }} /><div style={{ position: "relative", ...TO(94), color: pha(f, at - 2, "#CFC8BE", C.ink), lineHeight: "122px" }}>{t}</div></div>)}</div></Pop>
        <Khi tu={w(b, 7, "tìm") - 2}>{(() => { const k = muot(f, w(b, 7, "tìm") - 2, hl + 2, 0, 1), k2 = muot(f, w(b, 7, "và") - 4, lt + 4, 0, 1); return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${1000 - 130 * k + 590 * k2}px, ${640 - 80 * k - Math.sin(k2 * Math.PI) * 40}px)` }}><Lup size={300} /></div>; })()}</Khi>
      </Phase>
    </>
  );
};
/** máy nhỏ đội mũ cử nhân, ôm sách khi hoc → 1 */
const MayHoc: React.FC<{ size: number; hoc: number }> = ({ size, hoc }) => <svg width={size} height={size * 1.3} viewBox="0 0 200 260" style={{ display: "block", overflow: "visible" }}><path d="M70 210 H130 L138 240 H62Z" fill="#64748B" /><rect x={46} y={234} width={108} height={22} rx={10} fill="#94A3B8" />{[8, 172].map((x) => <rect key={x} x={x} y={132} width={20} height={50} rx={9} fill="#94A3B8" />)}<rect x={26} y={96} width={148} height={118} rx={30} fill={SLATE} /><rect x={42} y={114} width={116} height={80} rx={19} fill="#1E1B2E" /><ellipse cx={76} cy={146} rx={9.500} ry={11} fill="#A7F3D0" /><ellipse cx={124} cy={146} rx={9.500} ry={11} fill="#A7F3D0" /><path d="M82 166 Q100 182 118 166" fill="none" stroke="#A7F3D0" strokeWidth={6} strokeLinecap="round" /><g opacity={hoc} transform={`translate(0 ${-26 * (1 - hoc)})`}><path d="M100 34 L190 68 L100 102 L10 68Z" fill="#7C3ACA" /><path d="M100 68 L172 74 V112" stroke="#FBBF24" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={172} cy={116} r={8} fill="#FBBF24" /></g><g opacity={hoc} transform={`translate(0 ${30 * (1 - hoc)})`}><path d="M44 200 Q72 188 100 202 Q128 188 156 200 V250 Q128 238 100 252 Q72 238 44 250Z" fill="#F43F5E" /><path d="M52 200 Q74 192 97 204 V242 Q74 230 52 240Z M148 200 Q126 192 103 204 V242 Q126 230 148 240Z" fill="#fff" /></g></svg>;
const DongHo: React.FC<{ f: number; size: number }> = ({ f, size }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><circle cx={100} cy={100} r={96} fill={AMBER} /><path d="M100 4 A96 96 0 0 1 100 196 A112 112 0 0 0 100 4Z" fill="#1C1008" opacity={0.16} /><circle cx={100} cy={100} r={76} fill="#fff" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 34 V44" stroke="#A8A29E" strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d="M100 100 V62" stroke="#292524" strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 0.8} 100 100)`} /><path d="M100 100 V44" stroke="#292524" strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 9.600} 100 100)`} /><circle cx={100} cy={100} r={9} fill="#292524" /></svg>;

/* ---------- 03. Ai giữ chìa khoá ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), dl = w(b, 2, "dữ"), tin = w(b, 2, "bạn"), hd = w(b, 3, "hoá"), rut = w(b, 3, "rút"), cat = w(b, 3, "cắt"), co = w(b, 1, "có"), ca = w(b, 4, "cả"), kp = w(b, 6, "không"), ma = w(b, 6, "mà"), rn = w(b, 6, "ra");
  const cam = muot(f, t1, co + 2, 0, 1), on = ti(f, co + 4, 10), rutK = muot(f, rut - 2, rut + 16, 0, 1), on2 = 1 - ti(f, rut + 12, 10);
  const len = 0.5 - 0.5 * Math.cos(Math.max(0, f - rn + 4) / 13);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Câu 3: ai giữ <Acc c="#B45309">chìa khoá?</Acc></>} steps={[[t1, <>Muốn gọi AI <Acc c="#B45309">phải có khoá</Acc></>]]} />
        <Ng at={0} x={90} size={410} shirt={ROSE} look="long" mood="neutral" moc={[[co + 8, "happy"]]} />
        <Day on={on} f={f} />
        <Ro at={2} x={1350} size={460} mood="blank" moc={[[co + 8, "ok"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 1, transform: `translate(${440 + 216 * cam}px, ${186 + 364 * cam}px) scale(${1.5 - 0.5 * cam}) rotate(${Math.sin(f / 9) * 7 * (1 - cam)}deg)`, transformOrigin: "0 0", opacity: ti(f, 3) }}><Icon name="key" size={260} /></div>
        <Pop at={4} kieu="moc" style={{ left: 840, top: DAT0 - 330, zIndex: 2 }}><HopKhoa on={on} /></Pop>
      </Phase>
      {/* khoá của bên bán: dữ liệu đi qua quầy của họ */}
      <Phase from={t2} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Nếu là khoá <Acc c={C.bad}>của bên bán</Acc></>} steps={[[tin, <>…phải tin <Acc c={C.bad}>thêm một người</Acc></>], [dl, <>Dữ liệu <Acc c={C.bad}>đi qua tay họ</Acc></>]]} />
        <Ng at={t2} x={90} size={410} shirt={ROSE} look="long" mood="neutral" moc={[[w(b, 2, "tay"), "worried"]]} />
        <Ro at={t2 + 2} x={1390} size={430} moc={[[t2 + 3, "ok"]]} />
        <Ng at={t2 + 4} x={740} y={330} size={420} shirt="#44403C" tie mood="neutral" moc={[[tin, "happy"]]} />
        <Pop at={t2 + 4} kieu="moc" style={{ left: 640, top: 716, zIndex: 3 }}><div style={{ width: 620, height: 120, borderRadius: "18px 18px 0 0", background: "#B7793C", boxShadow: "inset 0 16px 0 rgba(255,255,255,.25), inset 0 -14px 0 rgba(28,16,8,.12)", textAlign: "center", ...TO(56, "#fff"), lineHeight: "124px" }}>bên bán công cụ</div></Pop>
        <Pop at={w(b, 2, "khoá") + 2} kieu="roi" dist={150} style={{ left: 1080, top: 566, zIndex: 4 }}><Icon name="key" size={210} /></Pop>
        {[0, 1, 2].map((i) => { const a = dl + i * 26, k = muot(f, a, a + 18, 0, 1), k2 = muot(f, a + 28, a + 48, 0, 1), x = 400 + 310 * k + 610 * k2, y = 640 - 72 * k - 40 * k2 - Math.sin(k * Math.PI) * 130 - Math.sin(k2 * Math.PI) * 110; return f < a || k2 >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, a, 5) * muot(k2, 0.6, 1, 1, 0), transform: `translate(${x}px, ${y}px)` }}><HoSo w={200} c={C.acc} chu="dữ liệu" size={46} /></div>; })}
        <Bong at={tin + 4} x={1040} y={270} size={60}>Cứ tin tôi!</Bong>
      </Phase>
      {/* khoá của bạn: hoá đơn về bạn, rút là cắt */}
      <Phase from={t3} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Nếu là khoá <Acc c="#047857">của bạn</Acc></>} steps={[[rut, <>…rút khoá là <Acc c="#047857">cắt ngay</Acc></>], [hd, <>Hoá đơn <Acc c="#047857">về bạn</Acc></>]]} />
        <Ng at={t3} x={90} size={410} shirt={ROSE} look="long" mood="neutral" moc={[[t3 + 14, "happy"]]} />
        <Day on={on2} f={f} />
        <Ro at={t3 + 2} x={1350} size={460} moc={[[cat - 4, "blank"]]} />
        <Pop at={t3 + 3} kieu="quet" style={{ left: 0, top: 0, width: 1920, height: 850, zIndex: 1 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${656 - 150 * rutK}px, ${550 - 60 * swing(f, rut + 14, 12, 90) * rutK}px) rotate(${-14 * rutK}deg)` }}><Icon name="key" size={260} color={EMERALD} /></div></Pop>
        <Pop at={t3} kieu="moc" style={{ left: 840, top: DAT0 - 330, zIndex: 2 }}><HopKhoa on={on2} /></Pop>
        {[0, 1].map((i) => <Di key={i} a={hd - 4 + i * 12} b={hd + 22 + i * 12} x0={1400} y0={470} x1={196 + i * 104} y1={656 + i * 14} cong={40} xoay={-20} an z={5}><div style={{ transform: `rotate(${i ? 7 : -7}deg)` }}><Icon name="receipt" size={170} color={EMERALD} /></div></Di>)}
        <Khi tu={cat - 2}><svg width={170} height={170} viewBox="0 0 100 100" style={{ position: "absolute", left: 1130, top: 660, zIndex: 4 }}><circle cx={50} cy={50} r={46} fill="#fff" /><g opacity={ti(f, cat - 2)}><path d="M30 30 L70 70 M70 30 L30 70" stroke={C.bad} strokeWidth={15} strokeLinecap="round" /></g></svg></Khi>
      </Phase>
      {/* cả hệ thống nằm trong tủ máy chủ của mình */}
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Dữ liệu <Acc>nhạy cảm nhất?</Acc></>} steps={[[w(b, 4, "đặt"), <>Đặt cả hệ thống <Acc c="#047857">trong máy của mình</Acc></>]]} />
        <Ng at={t4} x={90} size={410} shirt={ROSE} look="long" mood="neutral" moc={[[ca + 14, "happy"]]} />
        <div style={{ position: "absolute", left: 640, top: 232 }}><div style={{ position: "relative", width: 1160, height: 604, borderRadius: 34, background: "#334155", boxShadow: "inset -26px 0 0 rgba(28,16,8,.22)" }}><div style={{ position: "absolute", left: 36, top: 92, width: 1074, height: 330, borderRadius: 20, background: "#1E293B" }} />{[0, 1].map((r) => <div key={r} style={{ position: "absolute", left: 36, top: 438 + r * 74, width: 1074, height: 62, borderRadius: 14, background: "#475569", boxShadow: "inset 0 6px 0 rgba(255,255,255,.16)" }}>{Array.from({ length: 14 }, (_, i) => <div key={i} style={{ position: "absolute", left: 28 + i * 30, top: 17, width: 12, height: 28, borderRadius: 5, background: "#1E293B" }} />)}{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: "absolute", left: 780 + i * 46, top: 19, width: 24, height: 24, borderRadius: 12, background: i % 3 === 1 ? AMBER : "#34D399", opacity: 0.45 + 0.55 * Math.max(0, Math.sin(f / 5 + i * 1.9 + r)) }} />)}</div>)}</div></div>
        <div style={{ position: "absolute", left: 870, top: 240, width: 700, textAlign: "center", zIndex: 5, opacity: ti(f, t4 + 6), ...TO(56, "#fff"), lineHeight: "78px" }}>máy chủ của mình</div>
        <Roi at={w(b, 4, "nhạy")} x={716} y={420} cao={90} z={3}><HoSo w={290} c={C.acc} chu="dữ liệu" size={62} /></Roi>
        <Pop at={ca - 6} kieu="moc" style={{ left: 1060, top: 654 - 296, zIndex: 3 }}><div style={{ position: "relative", width: 310, height: 296 }}><Ro at={ca - 6} x={0} y={0} size={310} moc={[[ca - 5, "ok"]]} /></div></Pop>
        <Pop at={w(b, 4, "hệ")} kieu="moc" style={{ left: 1420, top: 372, zIndex: 3 }}><Icon name="monitor" size={300} color={C.acc} /></Pop>
      </Phase>
      {/* ở ngân hàng: dữ liệu có ra khỏi nhà không */}
      <Phase from={t5}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Tôi làm báo cáo <Acc>ở ngân hàng</Acc></>} steps={[[ma + 6, <>Dữ liệu có <Acc c={C.bad}>ra khỏi nhà</Acc> không?</>], [kp, <>Không hỏi: AI <Acc>giỏi cỡ nào?</Acc></>], [t6, <>Câu đầu tiên <Acc>tôi hỏi</Acc></>]]} />
        <Khi den={kp + 4} d={10}><Pop at={t5} kieu="moc" style={{ left: 760, top: DAT0 - 576 }}><NganHang w={650} /></Pop></Khi>
        <Ng at={t5 + 4} x={110} size={470} shirt={C.acc} look="glasses" mood="neutral" />
        <Bong at={t6} x={470} y={290} size={72}><span style={{ display: "inline-block", minWidth: 60, textAlign: "center" }}>?</span></Bong>
        {/* bục huy chương */}
        <Khi tu={kp} den={ma + 4} d={9}><Pop at={kp} kieu="moc" style={{ left: 900, top: 680 }}><div style={{ width: 680, height: 156, borderRadius: "20px 20px 0 0", background: "#FBBF24", boxShadow: "inset 0 16px 0 rgba(255,255,255,.3), inset -40px 0 0 rgba(28,16,8,.1)", textAlign: "center", ...TO(80, "#78350F"), lineHeight: "150px" }}>giỏi cỡ nào?</div></Pop><Ro at={kp + 3} x={1050} y={680 - 372} size={390} moc={[[kp + 4, "ok"]]} /></Khi>
        {/* ngôi nhà và cặp hồ sơ rón rén ở cửa */}
        <Khi tu={ma}><Pop at={ma} kieu="moc" style={{ left: 760, top: 236 }}><Nha w={760} h={600} ten="nhà mình" c={C.acc} nen="#EEE7FA" mai={120} size={64}><div style={{ position: "absolute", left: 60, top: 60, width: 200, height: 180, borderRadius: 16, background: "#BAE6FD", border: "14px solid #fff", boxSizing: "border-box" }} /><div style={{ position: "absolute", right: 14, bottom: 0, width: 290, height: 380, background: "#2B2140", borderRadius: "18px 0 0 0" }} /></Nha></Pop>
          <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, w(b, 6, "dữ")), transform: `translate(${1236 + 250 * len}px, ${DAT0 - 284 - Math.abs(Math.sin(f / 5)) * 10 * Math.abs(Math.sin(Math.max(0, f - rn + 4) / 13))}px)` }}><svg width={270} height={270} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{[0, 1].map((i) => <path key={i} d={`M${100 + i * 70} 214 L${100 + i * 70 + Math.sin(f / 5 + i * Math.PI) * 16} 276 h24`} stroke="#5B21B6" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}</svg><div style={{ position: "relative" }}><HoSo w={300} c="#EC4899" chu="dữ liệu" size={58} /></div><svg width={270} height={80} style={{ position: "absolute", left: 14, top: 157, overflow: "visible" }}>{[96, 174].map((x) => <g key={x}><circle cx={x} cy={34} r={16} fill="#fff" /><circle cx={x + 5} cy={35} r={8} fill="#292524" /></g>)}</svg></div></Khi>
      </Phase>
    </>
  );
};

/* ---------- 04. Ai được hỏi gì: cửa sau, sợi dây dắt, ngăn kéo ---------- */
const NGAN: [string, string][] = [["Hà Nội", "1,2 tỷ"], ["Đà Nẵng", ""], ["Cần Thơ", ""], ["TP.HCM", ""]];
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), khong = w(b, 1, "không"), hoi = w(b, 2, "lương"), sau = w(b, 4, "cửa"), chi = w(b, 5, "AI"), toi = w(b, 5, "đó"), thi = w(b, 6, "thì");
  const vong = muot(f, t2 - 4, t2 + 30, 0, 1310), mo = muot(f, w(b, 2, "là"), t3, 0, 0.9), RX = 560 + 330 * muot(f, chi - 6, chi + 20, 0, 1) - 16 * Math.sin((f - chi - 20) / 4) * Math.max(0, 1 - Math.max(0, f - chi - 20) / 26) * (f > chi + 20 ? 1 : 0), keo = muot(f, thi - 2, thi + 16, 0, 1);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Câu 4: trong công ty…</>} steps={[[w(b, 0, "ai") - 4, <>Câu 4: <Acc>ai được hỏi gì?</Acc></>]]} />
        <Ro at={0} x={1330} size={490} />
        {([["#44403C", "short", 0], [EMERALD, "bun", 1], [SKY, "glasses", 2]] as const).map(([c, l, i]) => <React.Fragment key={i}><Ng at={3 + i * 5} x={90 + i * 390} size={400 - i * 14} shirt={c} look={l} tie={i === 0} mood="neutral" /><Bong at={w(b, 0, "ai") - 2 + i * 7} x={270 + i * 390} y={[292, 312, 332][i]} size={64} c={[C.ink, "#047857", "#0369A1"][i]}>{["Lãi?", "Tồn kho?", "Lương?"][i]}</Bong></React.Fragment>)}
      </Phase>
      {/* cửa trước khoá, cửa sau mở */}
      <Phase from={t1} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Cửa trước: <Acc>khoá chặt</Acc></>} steps={[[t4, <>Thế là có <Acc c={C.bad}>cửa sau</Acc></>], [t3, <>AI <Acc c={C.bad}>trả lời luôn</Acc></>], [t2, <>Nhưng đi vòng, <Acc>hỏi AI</Acc></>]]} />
        <div style={{ position: "absolute", left: 480, top: 236 }}><Nha w={900} h={600} ten="bảng lương" c="#475569" nen="#E3E8EF" size={66} mai={120} /></div>
        <Pop at={t1 + 3} kieu="moc" style={{ left: 560, top: DAT0 - 400 }}><div style={{ position: "relative" }}><Cua size={250} c={C.bad} mo={0} /><div style={{ position: "absolute", left: 62, top: 150 }}><Lac at={khong} goc={13} dai={34} goc0="50% 0"><Padlock c={AMBER} size={130} /></Lac></div></div></Pop>
        <Pop at={t1 + 6} kieu="moc" style={{ left: 1040, top: DAT0 - 400 }}><div style={{ position: "relative" }}><Cua size={250} c={SLATE} mo={mo} trong={<div style={{ width: 226, height: 380, position: "relative" }}><div style={{ position: "absolute", left: 6, bottom: 0 }}><MayHoc size={210} hoc={0} /></div></div>} /></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${vong}px, ${-Math.abs(Math.sin(vong / 70)) * 12}px)` }}><Ng at={t1 + 2} x={110} size={390} shirt={SKY} look="glasses" mood="neutral" moc={[[khong + 8, "worried"], [t2, "neutral"], [t3 + 8, "happy"]]} /></div>
        <Bong at={hoi} x={1376} y={250} size={50} duoi="phai">Lương trung bình<br />phòng kế toán?</Bong>
        <Di a={t3 - 2} b={t3 + 18} x0={1110} y0={600} x1={1450} y1={716} cong={60} an z={6}><div style={{ width: 330, height: 110, borderRadius: 20, background: "#fff", border: `6px solid ${C.bad}`, boxSizing: "border-box", display: "grid", placeItems: "center", ...TO(62, C.bad) }}>14,2 triệu</div></Di>
        <Pop at={sau - 4} kieu="treo" style={{ left: 1000, top: 352, width: 330, zIndex: 4 }}><div style={{ height: 80, borderRadius: 18, background: C.bad, boxShadow: "inset 0 -10px 0 rgba(28,16,8,.17)", textAlign: "center", ...TO(60, "#fff"), lineHeight: "74px" }}>cửa sau</div></Pop>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      {/* dây dắt: quyền dài tới đâu, máy đi tới đó */}
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Cách chặn: <Acc>quyền tới đâu</Acc>…</>} steps={[[chi, <>…AI chỉ lấy <Acc c="#047857">tới đó</Acc></>]]} />
        <Ng at={t5} x={90} size={410} shirt={SKY} look="glasses" mood="neutral" moc={[[toi, "happy"]]} />
        <Pop at={w(b, 5, "quyền") - 2} kieu="xoay" style={{ left: 226, top: 716, zIndex: 3 }}><div style={{ width: 170, height: 84, borderRadius: 18, background: "#fff", border: `6px solid ${EMERALD}`, boxSizing: "border-box", textAlign: "center", ...TO(52, "#047857"), lineHeight: "66px" }}>quyền</div></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: ti(f, w(b, 5, "quyền")) }}><path d={`M396 760 Q${(396 + RX + 60) / 2} ${760 + 70 * muot(f, chi - 6, chi + 20, 1, 0)} ${RX + 60} 742`} fill="none" stroke={EMERALD} strokeWidth={15} strokeLinecap="round" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${RX}px)` }}><Ro at={t5 + 2} x={0} size={400} moc={[[t5 + 3, "ok"]]} /></div>
        {/* thanh chắn */}
        <Pop at={t5 + 6} kieu="moc" style={{ left: 1318, top: 300 }}><svg width={60} height={536}><rect width={60} height={536} rx={16} fill="#F8FAFC" />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${40 + i * 78} L60 ${4 + i * 78} V${42 + i * 78} L0 ${78 + i * 78}Z`} fill={C.bad} />)}<rect x={42} width={18} height={536} rx={9} fill="#1C1008" opacity={0.16} /></svg></Pop>
        {[0, 1].map((r) => <React.Fragment key={r}><Pop at={t5 + 8 + r * 4} kieu="moc" style={{ left: 1430, top: r ? 340 : 590 }}><div style={{ position: "relative" }}><HoSo w={330} c="#94A3B8" chu={r ? "phòng khác" : "lương"} size={r ? 54 : 70} /><div style={{ position: "absolute", left: 252, top: -14 }}><Lac at={toi - 6 + r * 4} goc={12} dai={30} goc0="50% 0"><Padlock c={AMBER} size={94} /></Lac></div></div></Pop></React.Fragment>)}
        <div style={{ position: "absolute", left: 1416, top: 584, width: 384, height: 12, borderRadius: 6, background: "#B7793C", opacity: ti(f, t5 + 8) }} />
        <Di a={toi - 4} b={toi + 16} x0={1130} y0={440} x1={470} y1={330} cong={30} an z={5}><HoSo w={230} c={EMERALD} chu="phần mình" size={42} /></Di>
      </Phase>
      {/* chỉ ngăn Hà Nội mở */}
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Quản lý <Acc>chi nhánh Hà Nội</Acc> hỏi</>} steps={[[t7, <>Không hơn <Acc c="#047857">một dòng</Acc></>], [thi, <>…ra <Acc c="#047857">doanh thu Hà Nội</Acc></>]]} />
        <Ng at={t6} x={80} size={400} shirt={EMERALD} look="bun" mood="neutral" moc={[[thi + 8, "happy"]]} />
        <Bong at={w(b, 6, "hỏi")} x={300} y={300} size={60}>Doanh thu?</Bong>
        <Ro at={t6 + 3} x={520} size={360} moc={[[t6 + 4, "ok"]]} />
        <div style={{ position: "absolute", left: 940, top: 232 }}><div style={{ width: 780, height: 604, borderRadius: 26, background: "#8A5527", boxShadow: "inset -24px 0 0 rgba(28,16,8,.2)" }} /></div>
        {NGAN.map(([t, v], i) => <Pop key={t} at={t6 + 5 + i * 3} kieu="xoay" style={{ left: 968, top: 256 + i * 142, zIndex: i ? 1 : 3 }}><div style={{ position: "relative", width: 710, height: 128, borderRadius: 18, background: i ? "#C99A63" : "#6EE7B7", boxShadow: `inset 0 -15px 0 rgba(28,16,8,.14), inset 0 8px 0 rgba(255,255,255,.3)${i ? "" : `, 0 ${22 * keo}px ${30 * keo}px -8px rgba(28,16,8,.5)`}`, transform: i ? undefined : `translate(${-34 * keo}px, ${10 * keo}px) scale(${1 + 0.1 * keo})` }}><div style={{ position: "absolute", left: 38, top: 24, ...TO(62, i ? "#5B3A1C" : "#064E3B") }}>{t}</div>{i ? <div style={{ position: "absolute", right: 48, top: 14 }}><Lac at={t7 + i * 5} goc={12} dai={30} goc0="50% 0"><Padlock c={AMBER} size={80} /></Lac></div> : <div style={{ position: "absolute", right: 38, top: 12, opacity: keo, ...TO(84, "#064E3B") }}>{v}</div>}</div></Pop>)}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const Row: React.FC<{ i: number; at: number; children: React.ReactNode }> = ({ i, at, children }) => <Pop at={at} style={{ left: 200, top: 190 + i * 162, width: 1520 }}><Card style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 40px", height: 142, boxSizing: "border-box" }}><Padlock c={QS[i][1]} k={lerp(f, at + 6, at + 20, 0, 1)} size={62} /><span style={{ width: 330, font: `800 38px ${DISPLAY}`, letterSpacing: "-.02em" }}>{QS[i][0]}</span><div style={{ font: `600 34px/1.35 ${FONT}`, flex: 1 }}>{children}</div></Card></Pop>;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}><Pop at={2} style={{ left: 0, right: 0, top: 360, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={120} /></Pop></Phase>
      <Phase from={s(b, 1)} to={s(b, 5) - 2}>
        <Row i={0} at={s(b, 1)}>Để viết câu lệnh: câu hỏi, tên bảng, tên cột, định nghĩa</Row>
        <Row i={1} at={s(b, 2)}>Câu lệnh chạy trên database của bạn, tài khoản chỉ đọc</Row>
        <Row i={3} at={s(b, 3)}>Tự lọc theo quyền người hỏi, trong từng câu lệnh</Row>
        <Row i={2} at={s(b, 4)}>Khoá AI riêng, cài trên máy chủ riêng <Tag size={26}>gói Enterprise</Tag></Row>
      </Phase>
      <Phase from={s(b, 5)}>
        <Big at={s(b, 5)} top={280} size={90}>Tin thì tốt.</Big>
        <Big at={s(b, 6)} top={420} size={90}><Acc>Nhưng cứ hỏi.</Acc></Big>
        <Mid at={w(b, 6, "bắt")} top={580} size={46} color={C.ink2}>bắt bên bán chỉ ra cho xem</Mid>
      </Phase>
    </>
  );
};

/* ---------- 05. Đừng trả lời có hay không: mở bốn ổ khoá ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t7 = s(b, 7), t8 = s(b, 8), ngoi = w(b, 7, "hãy"), mo = muot(f, ngoi - 6, ngoi + 22, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Lần tới <Acc>có ai hỏi</Acc>…</>} steps={[[t1, <>Đừng trả lời <Acc c={C.bad}>có, hay không</Acc></>]]} />
        <Ng at={0} x={90} size={440} shirt={ROSE} look="long" mood="neutral" />
        <Ng at={3} x={1390} size={430} shirt={SKY} look="short" mood="neutral" moc={[[w(b, 0, "an"), "worried"]]} />
        <Bong at={w(b, 0, "đưa") - 6} x={790} y={250} size={58} duoi="phai">Đưa dữ liệu cho AI<br />có an toàn không?</Bong>
        {(["CÓ", "KHÔNG"] as const).map((t, i) => { const at = w(b, 1, i ? "hay" : "có"), k = ti(f, at + 8, 12); return <Pop key={t} at={at - 4} kieu="moc" style={{ left: 560 + i * 390, top: 520, zIndex: 3 }}><div style={{ position: "relative", width: 360, height: 316 }}><div style={{ position: "absolute", left: 168, top: 130, width: 26, height: 186, background: "#A8703A" }} /><div style={{ position: "absolute", left: 0, top: 0, width: 360, height: 160, borderRadius: 34, background: i ? C.bad : EMERALD, boxShadow: "inset 0 -17px 0 rgba(28,16,8,.16), inset 0 9px 0 rgba(255,255,255,.28)", textAlign: "center", ...TO(90, "#fff"), lineHeight: "148px" }}>{t}</div><svg width={360} height={160} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M-14 168 L374 -8" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} opacity={k > 0 ? 1 : 0} stroke="#292524" strokeWidth={20} strokeLinecap="round" /></svg></div></Pop>; })}
      </Phase>
      {/* cánh cửa bốn ổ khoá */}
      <Phase from={t2} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Hỏi lại <Acc>bốn câu</Acc></>} steps={[[ngoi, <>…<Acc c="#047857">ngồi nói chuyện tiếp</Acc></>], [t7, <>Trả lời rõ được <Acc c="#047857">cả bốn?</Acc></>]]} />
        <Ng at={t2} x={90} size={430} shirt={ROSE} look="long" mood="neutral" moc={[[ngoi, "happy"]]} />
        <Pop at={t2} kieu="moc" style={{ left: 620, top: 232 }}><div style={{ position: "relative", width: 1080, height: 604, background: "#8A5527", borderRadius: "20px 20px 0 0" }}><div style={{ position: "absolute", left: 26, top: 26, width: 1028, height: 578, background: "#FDF0D5", overflow: "hidden" }}>
          <svg width={1028} height={578} style={{ position: "absolute", left: 0, top: 0 }}><path d="M560 0 V60" stroke="#78716C" strokeWidth={8} /><path d="M470 124 Q478 56 560 56 Q642 56 650 124Z" fill={AMBER} /><path d="M470 124 H650 L820 578 H300Z" fill="#FDE68A" opacity={0.4} /></svg>
          <div style={{ position: "absolute", left: 280, top: 200 }}><Person size={300} shirt="#44403C" tie mood="happy" /></div><div style={{ position: "absolute", left: 640, top: 200 }}><Person size={300} shirt={EMERALD} look="bun" mood="happy" /></div>
          <div style={{ position: "absolute", left: 300, top: 470, width: 640, height: 34, borderRadius: 12, background: "#C98B4B", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)" }} />{[360, 850].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 504, width: 26, height: 80, background: "#8A5527" }} />)}<div style={{ position: "absolute", left: 560, top: 370 }}><Icon name="cup" size={116} color={C.acc} /></div>
        </div>
          <div style={{ position: "absolute", left: 26, top: 26, width: 1028, height: 578, background: "#64748B", boxShadow: "inset 0 0 0 16px #526077, inset -40px 0 0 rgba(28,16,8,.12)", transform: `perspective(2200px) rotateY(${80 * mo}deg)`, transformOrigin: "0 50%" }}>
            {QS.map(([t, c], i) => { const at = s(b, 3 + i) - 2, k = ti(f, at, 9), m = muot(f, t7 + 4 + i * 11, t7 + 16 + i * 11, 0, 1); return <div key={t} style={{ position: "absolute", left: 44, top: 30 + i * 132, width: 900, height: 122, borderRadius: 24, background: `color-mix(in srgb, ${c} ${Math.round(k * 100)}%, #75849A)`, boxShadow: "inset 0 -13px 0 rgba(28,16,8,.14), inset 0 7px 0 rgba(255,255,255,.2)" }}><div style={{ position: "absolute", left: 40, top: 16, opacity: 0.35 + 0.65 * k, transform: `translateY(${(1 - k) * 6}px)`, whiteSpace: "nowrap", ...TO(74, "#fff") }}>{k > 0.02 ? <span style={{ opacity: k }}>{t}</span> : null}</div><div style={{ position: "absolute", right: 60, top: 12 }}><Padlock c={m > 0.5 ? "#D1FAE5" : "#FDE68A"} k={m} size={78} /></div></div>; })}
          </div></div></Pop>
      </Phase>
      <Phase from={t8}><OutroCard at={t8} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Câu 1/4" },
  "02": { S: B02, tag: "Câu 2/4" },
  "03": { S: B03, tag: "Câu 3/4" },
  "04": { S: B04, tag: "Câu 4/4" },
  "04b": { S: B04b, brand: () => "semanio" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_ANTOAN = LV.total;
export const LongAnToan = LV.Video;
