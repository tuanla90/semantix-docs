import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Swap, Strike, Big, Mid, Note, muot, swing,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bong, Dat, Dau, Di, Giay, Lup, May, Nguoi, Sach } from "./vat";
import { Khi, pha, ti } from "./mem";
import TJ from "../../videos/embedding-vector-search/timings.json";
import BJ from "../../videos/embedding-vector-search/beats.json";

/* BẢN DÀI "Embedding & Vector Search" (slug embedding-vector-search). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Hình: mỗi câu là một căn nhà trong thị trấn, gần nghĩa thì ở gần nhau, câu hỏi nhảy dù xuống
   rồi gõ cửa hàng xóm. Vị trí nhà là minh hoạ, vẽ 2 chiều cho dễ nhìn.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "embedding-vector-search");
joinPhrase(TM, ["năm", "triệu"], "5 triệu");

/* ---------- đồ trong thị trấn ---------- */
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
const CO = "#E4EFD6";
/** căn nhà mang tên một câu; sang = 0..1 cửa sổ sáng đèn; so = số nhà */
const Nha: React.FC<{ size?: number; c?: string; ten?: React.ReactNode; hienTen?: number; sang?: number; so?: string; chuTen?: number }> = ({ size = 230, c = C.acc, ten, hienTen = 1, sang = 0, so, chuTen = 42 }) => <div style={{ position: "relative", width: size, height: size }}>
  <svg width={size} height={size} viewBox="0 0 240 240" style={{ position: "absolute", overflow: "visible" }}><ellipse cx={120} cy={238} rx={118} ry={9} fill="#1C1008" opacity={0.12} /><rect x={168} y={18} width={28} height={60} fill="#A8703A" /><rect x={26} y={96} width={188} height={144} fill="#FFF8EA" /><rect x={176} y={96} width={38} height={144} fill="#1C1008" opacity={0.1} /><path d="M120 4 L238 104 Q240 112 230 112 H10 Q0 112 2 104Z" fill={c} /><path d="M120 4 L238 104 Q240 112 230 112 H176Z" fill="#1C1008" opacity={0.15} /><path d="M120 4 L2 104 l12 0 L120 16Z" fill="#fff" opacity={0.35} /><rect x={98} y={166} width={48} height={74} rx={6} fill="#92400E" /><circle cx={136} cy={206} r={4} fill="#FDE68A" />{[40, 160].map((x) => <g key={x}><rect x={x} y={172} width={42} height={40} rx={5} fill="#94A3B8" /><rect x={x} y={172} width={42} height={40} rx={5} fill="#FBBF24" opacity={sang} /><path d={`M${x + 21} 172 v40 M${x} 192 h42`} stroke="#fff" strokeWidth={5} /></g>)}{so && <><circle cx={120} cy={70} r={30} fill="#fff" /><text x={120} y={82} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }} fill={C.ink}>{so}</text></>}</svg>
  {ten !== undefined && <div style={{ position: "absolute", left: -100, right: -100, top: size * 0.43, display: "grid", placeItems: "center", opacity: hienTen }}><div style={{ background: "#fff", borderRadius: 12, padding: "5px 16px", ...chu(chuTen), boxShadow: `inset 0 -5px 0 ${c}, 0 5px 14px rgba(28,16,8,.16)` }}>{ten}</div></div>}</div>;
/** mặt đất thị trấn: cỏ, đường, cây; con là hình SVG vẽ trên đất và bị cắt theo mép đất */
const Pho: React.FC<{ x: number; y: number; w: number; h: number; duong?: string[]; cay?: [number, number][]; children?: React.ReactNode }> = ({ x, y, w: W, h: H, duong = [], cay = [], children }) => { const id = React.useId().replace(/:/g, ""); return <svg width={W} height={H} style={{ position: "absolute", left: x, top: y }}><defs><clipPath id={id}><rect width={W} height={H} rx={40} /></clipPath></defs><g clipPath={`url(#${id})`}><rect width={W} height={H} fill={CO} /><rect y={H - 16} width={W} height={16} fill="#1C1008" opacity={0.1} /><rect width={W} height={10} fill="#fff" opacity={0.5} />{duong.map((d, i) => <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#fff" strokeWidth={46} /><path d={d} stroke="#D6D3C4" strokeWidth={5} strokeDasharray="26 22" /></g>)}{cay.map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><ellipse cx={0} cy={2} rx={30} ry={7} fill="#1C1008" opacity={0.1} /><rect x={-6} y={-30} width={12} height={32} fill="#A8703A" /><circle cx={0} cy={-56} r={36} fill="#65A30D" /><path d="M8 -91 A36 36 0 0 1 8 -21 A46 46 0 0 0 8 -91Z" fill="#1C1008" opacity={0.13} /><circle cx={-12} cy={-68} r={9} fill="#fff" opacity={0.3} /></g>)}{children}</g></svg>; };
/** câu hỏi nhảy dù */
const Du: React.FC<{ size?: number; lac?: number; gap?: number }> = ({ size = 190, lac = 0, gap = 0 }) => <svg width={size} height={size * 1.5} viewBox="0 0 200 300" style={{ overflow: "visible", display: "block", transform: `rotate(${lac}deg)`, transformOrigin: "50% 100%" }}><g opacity={1 - gap} transform={`translate(0 ${gap * 90}) translate(100 0) scale(${1 + gap * 0.25} ${1 - gap * 0.8}) translate(-100 0)`}><path d="M12 96 L92 214 M70 96 L96 214 M130 96 L104 214 M188 96 L108 214" stroke="#78716C" strokeWidth={3} /><path d="M4 100 A96 92 0 0 1 196 100 Q172 82 148 100 Q124 82 100 100 Q76 82 52 100 Q28 82 4 100Z" fill={ROSE} /><path d="M52 100 Q56 30 100 8 Q144 30 148 100 Q124 82 100 100 Q76 82 52 100Z" fill="#fff" opacity={0.45} /><path d="M100 8 A96 92 0 0 1 196 100 Q184 90 172 92 Q160 40 100 8Z" fill="#1C1008" opacity={0.12} /></g><circle cx={100} cy={254} r={44} fill={AMBER} stroke="#fff" strokeWidth={7} /><path d="M120 215 A44 44 0 0 1 120 293 A56 56 0 0 0 120 215Z" fill="#1C1008" opacity={0.14} /><text x={100} y={275} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}` }} fill="#fff">?</text></svg>;
/** đường đứt nối hai điểm, dài dần */
const Noi: React.FC<{ at: number; a: [number, number]; b: [number, number]; c?: string }> = ({ at, a, b, c = EMERALD }) => { const f = useCurrentFrame(), k = muot(f, at, at + 16, 0, 1); return k <= 0 ? null : <line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * k} y2={a[1] + (b[1] - a[1]) * k} stroke={c} strokeWidth={10} strokeDasharray="4 20" strokeLinecap="round" opacity={ti(f, at, 5)} />; };

/* ---------- 00. Gõ "sộp" ra khách VIP ---------- */
const KH: [string, string, React.ComponentProps<typeof Person>["look"]][] = [["VIP", SKY, "bob"], ["mới", ROSE, "short"], ["VIP", EMERALD, "glasses"], ["ngủ đông", "#78716C", "curly"]];
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), q = "khách sộp mua nhiều", go0 = w(b, 0, "khách"), go = s(b, 1) - 8, moi = (go - go0) / q.length;
  const lup = muot(f, s(b, 1), s(b, 2) - 2, 0, 1), ra = ti(f, w(b, 3, "lôi"), 16), hop = w(b, 7, "nằm");
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 260, top: 128 }}><div style={{ width: 1400, height: 136, borderRadius: 70, background: "#fff", border: `6px solid ${C.acc}`, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 30, padding: "0 50px", boxShadow: "0 16px 40px rgba(28,16,8,.1)" }}><svg width={62} height={62} viewBox="0 0 46 46"><circle cx={19} cy={19} r={14} fill="none" stroke={C.ink2} strokeWidth={6} /><path d="M30 30 L42 42" stroke={C.ink2} strokeWidth={7} strokeLinecap="round" /></svg><div style={{ ...chu(72), whiteSpace: "pre" }}>{q.split("").map((c, i) => <span key={i} style={{ opacity: ti(f, go0 + i * moi, 4) }}>{c}</span>)}</div></div></Pop>
        <Dat y={826} x={110} w={1700} h={10} />
        {KH.map(([t, c, look], i) => { const vip = t === "VIP"; return <O key={i} x={120 + i * 430} y={430 - (vip ? 44 * ra : 0)} o={vip ? 1 : 1 - 0.65 * ra} z={1}><Pop at={4 + i * 4} kieu="moc" style={{ left: 0, top: 0 }}><div style={{ position: "relative", width: 396 }}><Nguoi at={0} x={0} y={0} size={396} shirt={c} look={look} mood={vip ? "happy" : "neutral"} /><div style={{ position: "absolute", left: 0, right: 0, top: 268, display: "grid", placeItems: "center" }}><div style={{ background: pha(f, w(b, 2, "khách"), "#FFFFFF", vip ? "#FDE68A" : "#FFFFFF"), borderRadius: 14, padding: "10px 20px", ...chu(vip ? 62 : 52), boxShadow: "0 5px 0 rgba(28,16,8,.16)" }}>{t}</div></div>{vip && <div style={{ position: "absolute", left: 300, top: 0, opacity: ra, transform: `scale(${0.6 + 0.4 * ra})` }}><Dung size={100} /></div>}</div></Pop></O>; })}
        <Khi tu={s(b, 1)} den={s(b, 2) + 6} style={{ zIndex: 4 }}><O x={150 + lup * 1330} y={610}><Lup size={270} /></O></Khi>
        <Khi tu={w(b, 1, "không")} den={s(b, 3) - 2}><Pop at={w(b, 1, "không")} style={{ left: 0, right: 0, top: 296, textAlign: "center", ...chu(66, C.bad) }}>không ai tên “sộp”</Pop></Khi>
        <Khi tu={w(b, 3, "vẫn")}><Pop at={w(b, 3, "vẫn")} style={{ left: 0, right: 0, top: 292, textAlign: "center", ...chu(66, C.ok) }}>vẫn ra đúng nhóm</Pop></Khi>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Title at={s(b, 4)} top={118} size={84}><Swap at={s(b, 4)} base="Chắc ai đó đã ngồi khai?" steps={[[s(b, 5), <>Không, <Acc c={C.bad}>chẳng ai khai gì</Acc></>]]} /></Title>
        <Dat y={826} x={110} w={1700} h={10} />
        <Nguoi at={s(b, 4)} x={170} y={336} size={492} shirt={EMERALD} look="bun" />
        <Pop at={s(b, 4) + 8} kieu="cuon" style={{ left: 830, top: 270 }}><div style={{ width: 900, height: 500, background: "#FFFDF6", borderRadius: 18, border: "5px solid #E7DFCB", boxSizing: "border-box", backgroundImage: "repeating-linear-gradient(transparent 0 92px, #DCE6F2 92px 96px)", display: "grid", placeItems: "center" }}><Strike at={s(b, 5) + 6}><span style={chu(170)}>sộp = VIP</span></Strike></div></Pop>
        <Dau at={w(b, 5, "chẳng") + 6} x={1230} y={650} size={74}>KHÔNG CÓ</Dau>
      </Phase>
      <Phase from={s(b, 6)}>
        <Title at={s(b, 6)} top={118} size={80}><Swap at={s(b, 6)} base={<>Máy <Acc c={C.bad}>không hiểu</Acc> chữ “sộp”</>} steps={[[s(b, 7), <>Nó chỉ biết <Acc>hai nhà này sát vách</Acc></>]]} /></Title>
        <Khi den={s(b, 7) + 4}><Dat y={826} x={110} w={1700} h={10} /><Pop at={s(b, 6)} kieu="moc" style={{ left: 260, top: 296 }}><May size={570} mood="blank" /></Pop><Pop at={s(b, 6) + 10} kieu="xoay" style={{ left: 1010, top: 400 }}><div style={{ width: 640, height: 320, borderRadius: 40, background: "#fff", boxShadow: "inset 0 -18px 0 rgba(28,16,8,.08), 0 14px 36px rgba(28,16,8,.12)", display: "grid", placeItems: "center", ...chu(220) }}>sộp</div></Pop></Khi>
        <Khi tu={s(b, 7) + 2}>
          <Pho x={100} y={250} w={1720} h={594} duong={["M-20 520 C400 420 900 560 1760 470"]} cay={[[90, 230], [1130, 200], [1640, 220], [1250, 420], [180, 420]]} />
          <Pop at={w(b, 7, "toạ")} kieu="moc" style={{ left: 400, top: 344 }}><Nha size={390} ten="sộp" chuTen={74} sang={ti(f, hop)} /></Pop>
          <Pop at={hop} kieu="moc" style={{ left: 800, top: 330 }}><Nha size={390} c={EMERALD} ten="VIP" chuTen={74} sang={ti(f, hop)} /></Pop>
          <Pop at={w(b, 7, "rất")} kieu="roi" style={{ left: 660, top: 690 }}><div style={{ background: AMBER, borderRadius: 16, padding: "12px 34px", ...chu(62, "#fff") }}>rất gần</div></Pop>
          <Pop at={w(b, 7, "gần") + 6} kieu="moc" style={{ left: 1560, top: 500 }}><Nha size={170} c="#A8A29E" /></Pop>
          <Note top={860}>vị trí minh hoạ</Note>
        </Khi>
      </Phase>
    </>
  );
};

/* ---------- 01. Chữ vào máy, ra dãy số; dãy số là địa chỉ ---------- */
const SO = Array.from({ length: 44 }, (_, i) => { const v = Math.sin(i * 78.233 + 12.9) * 0.98; return `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2).replace(".", ",")}`; });
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const chay = Math.max(0, f - s(b, 1) - 10) * 13, vao = muot(f, s(b, 1) - 6, s(b, 1) + 14, 0, 1);
  const kq = muot(f, w(b, 6, "câu"), w(b, 6, "câu") + 26, 0, 1), kx = 560 + 760 * kq, ky = 560 + 40 * kq, k0 = w(b, 5, "kinh"), v0 = w(b, 5, "vĩ");
  const do0 = w(b, 9, "đo"), keo = muot(f, do0, do0 + 34, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Title top={118} size={84}><Swap at={0} base={<>Máy <Acc c={C.bad}>không đọc chữ</Acc></>} steps={[[s(b, 3), <>Tên nó là <Acc>embedding</Acc></>], [s(b, 1), <>Nó <Acc>đọc số</Acc></>]]} /></Title>
        <Dat y={826} x={110} w={1700} h={10} />
        <O x={960} y={486}><div style={{ width: 960, height: 150, overflow: "hidden" }}><div style={{ position: "relative", transform: `translateX(${Math.min(0, chay - 7300)}px)`, width: 7300, height: 150, background: "#FFFDF6", borderTop: "6px solid #E7DFCB", borderBottom: "6px solid #E7DFCB", boxSizing: "border-box" }}>{SO.map((t, i) => <div key={i} style={{ position: "absolute", left: 40 + i * 165, top: 0, height: 138, width: 165, display: "grid", placeItems: "center", ...chu(58, i % 3 ? C.ink : C.acc) }}>{t}</div>)}</div></div></O>
        <Khi den={s(b, 1) + 18}><O x={130 + vao * 300} y={500} o={1 - muot(vao, 0.8, 1, 0, 1)}><Pop at={0} style={{ left: 0, top: 0 }}><div style={{ background: "#fff", borderRadius: 18, padding: "26px 34px", ...chu(66), boxShadow: "0 10px 30px rgba(28,16,8,.13)" }}>khách sộp</div></Pop></O></Khi>
        <Pop at={2} kieu="moc" style={{ left: 520, top: 310, zIndex: 3 }}><svg width={480} height={520} viewBox="0 0 480 520"><rect x={60} y={480} width={70} height={40} rx={8} fill="#44403C" /><rect x={350} y={480} width={70} height={40} rx={8} fill="#44403C" /><rect x={14} y={60} width={452} height={430} rx={46} fill={C.acc} /><path d="M380 60 H420 a46 46 0 0 1 46 46 V444 a46 46 0 0 1 -46 46 H380Z" fill="#1C1008" opacity={0.15} /><path d="M60 74 H360 v14 H46 Q44 74 60 74Z" fill="#fff" opacity={0.35} /><rect x={0} y={170} width={30} height={170} rx={10} fill="#1C1917" /><rect x={450} y={160} width={30} height={180} rx={10} fill="#1C1917" /><rect x={76} y={128} width={310} height={210} rx={30} fill="#1C1917" /><g transform={`translate(230 233) rotate(${chay * 0.7})`}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-13} y={-82} width={26} height={34} rx={6} fill="#6EE7B7" transform={`rotate(${i * 45})`} />)}<circle r={60} fill="#6EE7B7" /><circle r={24} fill="#1C1917" /></g><circle cx={110} cy={412} r={22} fill="#34D399" /><circle cx={180} cy={412} r={22} fill={AMBER} /><rect x={230} y={394} width={150} height={36} rx={18} fill="#1C1008" opacity={0.25} /></svg></Pop>
        <Khi tu={s(b, 0)} den={s(b, 1) - 2}><O x={330} y={420} z={5} o={ti(f, w(b, 0, "không"))}><Dung size={150} sai /></O></Khi>
        <Khi tu={w(b, 2, "vài")}><Pop at={w(b, 2, "vài")} style={{ left: 1050, top: 330, ...chu(68, C.acc) }}>vài trăm tới vài nghìn số</Pop></Khi>
        <Note top={862}>dãy số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Title at={s(b, 4)} top={118} size={82}><Swap at={s(b, 4)} base={<>Dãy số giống như <Acc>toạ độ</Acc></>} steps={[[w(b, 6, "toạ"), <>Toạ độ của <Acc>ý nghĩa</Acc></>]]} /></Title>
        <Pho x={100} y={250} w={1720} h={594} duong={["M-20 420 C420 330 900 420 1760 300", "M880 -20 C860 200 980 400 900 640"]} cay={[[120, 200], [250, 560], [760, 540], [1080, 210], [1640, 520], [1600, 180]]}>
          <g transform={`translate(${kx - 100} 0)`} opacity={ti(f, k0)}><path d="M0 0 V594" stroke={C.bad} strokeWidth={8} strokeDasharray="26 16" /></g><g transform={`translate(0 ${ky - 250})`} opacity={ti(f, v0)}><path d="M0 0 H1720" stroke={SKY} strokeWidth={8} strokeDasharray="26 16" /></g>
        </Pho>
        <Pop at={s(b, 5)} kieu="moc" style={{ left: 400, top: 404 }}><svg width={320} height={300} viewBox="0 0 320 300" style={{ overflow: "visible" }}><ellipse cx={160} cy={298} rx={160} ry={10} fill="#1C1008" opacity={0.12} /><rect x={20} y={60} width={280} height={240} rx={8} fill="#FFF8EA" /><rect x={250} y={60} width={50} height={240} fill="#1C1008" opacity={0.1} /><rect x={44} y={160} width={120} height={90} rx={8} fill="#BAE6FD" /><rect x={190} y={150} width={76} height={150} rx={6} fill="#92400E" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${6 + i * 51.4} 78 h51.4 v46 a25.7 25.7 0 0 1 -51.4 0Z`} fill={i % 2 ? "#fff" : AMBER} />)}<rect x={30} y={4} width={260} height={74} rx={12} fill="#92400E" /></svg><div style={{ position: "absolute", left: 30, width: 260, top: 14, textAlign: "center", ...chu(46, "#fff") }}>cà phê</div></Pop>
        <Pop at={s(b, 6)} kieu="moc" style={{ left: 1160, top: 380 }}><Nha size={340} ten="khách sộp" chuTen={58} sang={kq} /></Pop>
        <Khi den={w(b, 6, "câu") + 4}><Pop at={k0} style={{ left: 590, top: 266, background: "#fff", borderRadius: 14, padding: "6px 18px", ...chu(46, C.bad) }}>kinh độ</Pop><Pop at={v0} style={{ left: 120, top: 586, background: "#fff", borderRadius: 14, padding: "6px 18px", ...chu(46, "#0369A1") }}>vĩ độ</Pop></Khi>
        <Note top={862}>vị trí minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={118} size={82}><Swap at={s(b, 7)} base="Bản đồ thường: 2 chiều" steps={[[do0 - 6, <>Vẽ không nổi, <Acc c={C.ok}>vẫn đo được</Acc></>], [s(b, 8), <>Bản đồ này: <Acc>hàng trăm chiều</Acc></>]]} /></Title>
        <Khi den={do0 - 4}>
          <Pop at={s(b, 7)} kieu="cuon" style={{ left: 130, top: 270 }}><svg width={780} height={540} viewBox="0 0 780 540"><rect width={780} height={540} rx={16} fill={CO} />{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 195} width={97} height={540} fill="#1C1008" opacity={0.05} />)}<path d="M90 470 V90 M90 470 H690" stroke="#44403C" strokeWidth={18} strokeLinecap="round" fill="none" /><path d="M54 112 L90 50 L126 112Z M668 434 L730 470 L668 506Z" fill="#44403C" />{[[250, 330], [420, 200], [560, 340]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M0 0 C-14 -30 -40 -44 -40 -78 A40 40 0 0 1 40 -78 C40 -44 14 -30 0 0Z M0 -94 a16 16 0 1 0 0.1 0Z" fillRule="evenodd" fill={[SKY, AMBER, EMERALD][i]} />)}</svg></Pop>
          <Pop at={s(b, 8)} style={{ left: 1030, top: 240 }}><svg width={720} height={610} viewBox="-360 -305 720 610" style={{ overflow: "visible" }}>{Array.from({ length: 64 }, (_, i) => { const a = i * 2.39996 + 0.2, L = (190 + 100 * Math.abs(Math.sin(i * 3.1))) * swing(f, s(b, 8) + i * 0.45, 13, 120), x = Math.cos(a) * L, y = Math.sin(a) * L; return <g key={i} transform={`rotate(${f * 0.12})`}><path d={`M0 0 L${x} ${y}`} stroke={[C.acc, SKY, ROSE, EMERALD, AMBER][i % 5]} strokeWidth={8} strokeLinecap="round" /><path d="M-16 13 L12 0 L-16 -13Z" transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`} fill={[C.acc, SKY, ROSE, EMERALD, AMBER][i % 5]} /></g>; })}<circle r={44} fill="#44403C" /><circle cx={-12} cy={-12} r={11} fill="#fff" opacity={0.4} /></svg></Pop>
        </Khi>
        <Khi tu={do0 - 5}>
          <Dat y={826} x={110} w={1700} h={10} />
          <Pop at={do0 - 5} kieu="moc" style={{ left: 120, top: 414 }}><Nha size={410} ten="sộp" chuTen={74} sang={keo} /></Pop><Pop at={do0 - 2} kieu="moc" style={{ left: 1390, top: 414 }}><Nha size={410} c={EMERALD} ten="VIP" chuTen={74} sang={keo} /></Pop>
          <O x={690} y={664}><div style={{ width: 690, height: 112, overflow: "hidden" }}><div style={{ transform: `translateX(${-690 * (1 - keo)}px)`, width: 680, height: 104, background: "#FDE047", borderRadius: "0 10px 10px 0", position: "relative" }}><svg width={680} height={104}>{Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${i * 20 + 10} 0 v${i % 5 ? 28 : 56}`} stroke="#44403C" strokeWidth={5} />)}<rect x={666} width={14} height={104} rx={4} fill="#78716C" /></svg></div></div></O>
          <Pop at={do0} kieu="roi" style={{ left: 520, top: 586 }}><svg width={210} height={224} viewBox="0 0 210 224"><rect width={210} height={224} rx={40} fill={AMBER} /><path d="M160 0 H170 a40 40 0 0 1 40 40 V184 a40 40 0 0 1 -40 40 H160Z" fill="#1C1008" opacity={0.14} /><circle cx={100} cy={112} r={66} fill="#fff" opacity={0.9} /><circle cx={100} cy={112} r={26} fill="#44403C" /><path d="M24 16 H150 v10 H18Z" fill="#fff" opacity={0.4} /></svg></Pop>
        </Khi>
      </Phase>
    </>
  );
};

/* ---------- 02. Câu hỏi nhảy dù xuống, gõ cửa hàng xóm ---------- */
const QX = 640, QY = 690;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), roi0 = s(b, 5), roi1 = w(b, 5, "thành") + 14, nb = w(b, 5, "tìm"), lan = muot(f, nb, nb + 34, 0, 1), sang = ti(f, nb + 24, 14);
  const vx = 1060 - 560 * muot(f, s(b, 1), w(b, 1, "nằm") + 12, 0, 1), rx = muot(f, roi0, roi1, 0, 1), dx = 1010 - (1010 - QX) * rx, dy = 220 + (QY - 220) * rx;
  const A: [string, number, number, string][] = [["khách sộp", 170, 560, "sộp"], ["khách VIP", vx, 510, "vip"], ["khách chi đậm", 290, 822, "chi"]], Z: [string, number, number, string][] = [["bỏ giỏ hàng", 1140, 580, "bỏ"], ["không quay lại", 1470, 800, "quay"]];
  const lat = [0, 6].map((t) => muot(f, s(b, 10) + t, s(b, 10) + t + 22, 0, 180));
  return (
    <>
      <Phase from={0} to={s(b, 8) - 2}>
        <Title top={118} size={80}><Swap at={0} base="Và đây là chỗ hay" steps={[[s(b, 7), <>Đó là <Acc>vector search</Acc></>], [nb, <>Tìm <Acc c={C.ok}>hàng xóm gần nhất</Acc></>], [s(b, 4), <Acc c="#B45309">“Ai mua nhiều nhất quý này?”</Acc>], [s(b, 1), <>Gần nghĩa thì <Acc>ở gần nhau</Acc></>]]} /></Title>
        <Pho x={100} y={250} w={1720} h={594} duong={["M-20 380 C300 330 560 330 860 420 S1400 420 1760 300", "M930 -20 C960 180 860 420 940 640"]} cay={[[60, 160], [760, 150], [1060, 200], [1000, 540], [1640, 190], [1290, 560], [60, 560]]}>
          <circle cx={QX - 100} cy={QY - 250} r={440 * lan} fill={AMBER} opacity={0.24 * (lan > 0 ? 1 : 0)} /><circle cx={QX - 100} cy={QY - 250} r={440 * lan} fill="none" stroke={AMBER} strokeWidth={7} opacity={lan} />
          {A.map(([t, x, y], i) => <Noi key={t} at={nb + 8 + i * 4} a={[QX - 100, QY - 250]} b={[x + 14, y - 262]} />)}
        </Pho>
        {A.map(([t, x, y, k], i) => <Pop key={t} at={i === 2 ? w(b, 2, "chi") : i * 4} kieu="moc" style={{ left: 0, top: 0 }}><O x={x} y={y - 230}><Nha size={230} ten={t} hienTen={i === 2 ? 1 : ti(f, w(b, 2, k))} sang={sang} /></O></Pop>)}
        {Z.map(([t, x, y, k]) => <Pop key={t} at={w(b, 3, k)} kieu="moc" style={{ left: x, top: y - 230 }}><div style={{ opacity: 1 - 0.55 * ti(f, nb + 10, 14) }}><Nha size={230} c={ROSE} ten={t} /></div></Pop>)}
        <Khi tu={s(b, 4)}><O x={dx - 95} y={dy - 254} z={6}><Du size={190} lac={Math.sin(f / 13) * 6 * (1 - rx)} gap={ti(f, roi1 - 4, 14)} /></O></Khi>
        <Note top={862}>vẽ 2 chiều cho dễ nhìn · vị trí minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 8)}>
        <Title at={s(b, 8)} top={118} size={84}><Swap at={s(b, 8)} base={<>Tìm kiểu cũ: so <Acc c={C.bad}>mặt chữ</Acc></>} steps={[[s(b, 10), <>Tìm kiểu này: <Acc c={C.ok}>so ý</Acc></>]]} /></Title>
        {["sộp", "VIP"].map((t, i) => { const g = lat[i], sau = g > 90, mat = <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "#fff", boxShadow: "inset 0 -20px 0 rgba(28,16,8,.07), 0 16px 40px rgba(28,16,8,.13)" }} />; return <Pop key={t} at={i ? w(b, 9, "vip") : s(b, 8) + 4} kieu="roi" style={{ left: 170 + i * 960, top: 260 }}><div style={{ position: "relative", width: 620, height: 560, transform: `perspective(2200px) rotateY(${sau ? g - 180 : g}deg)` }}>{mat}{sau ? <div style={{ position: "absolute", inset: 0, borderRadius: 40, overflow: "hidden", background: "#ECFDF5" }}><div style={{ position: "absolute", left: 60, top: 64 }}><Person size={500} shirt={SKY} look="bob" mood="happy" /></div></div> : <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", ...chu(250) }}>{t}</div>}</div></Pop>; })}
        <Khi tu={w(b, 9, "thì")} den={s(b, 10) + 6} style={{ zIndex: 5 }}><Pop at={w(b, 9, "thì")} style={{ left: 870, top: 440 }}><Dung size={180} sai /></Pop><Pop at={w(b, 9, "không")} style={{ left: 760, width: 400, top: 650, textAlign: "center", ...chu(70, C.bad) }}>0 kết quả</Pop></Khi>
        <Khi tu={s(b, 10) + 14} style={{ zIndex: 5 }}><Pop at={s(b, 10) + 14} style={{ left: 870, top: 440 }}><Dung size={180} /></Pop></Khi>
      </Phase>
    </>
  );
};

/* ---------- 03. Nằm dưới RAG ---------- */
const TAILIEU = Array.from({ length: 45 }, (_, i) => { const k = i % 5, n = Math.floor(i / 5), a = n * 2.4 + k, r = 20 + 34 * Math.sqrt(n); return [[230, 170], [570, 130], [930, 190], [330, 440], [790, 440]][k].map((o, j) => o + (j ? Math.sin(a) * r * 0.95 : Math.cos(a) * r * 1.35)) as [number, number]; });
const MAU = [SKY, EMERALD, C.acc, ROSE, AMBER];
const QD: [number, number] = [650, 452];
const GAN = TAILIEU.map((p, i) => [Math.hypot(p[0] - QD[0], p[1] - QD[1]), i]).sort((a, b) => a[0] - b[0]).slice(0, 3).map((x) => x[1]);
const DONG = Array.from({ length: 96 }, (_, i) => { const h = Math.floor(14 - Math.sqrt(Math.max(0, 196 - i * 2.04))), n = 14 - h; let tr = i; for (let r = 0; r < h; r++) tr -= Math.max(1, 14 - r); return [Math.sin(i * 12.98) * 14 + 40 + h * 24 + (((i * 7) % n) / n) * (620 - h * 48), 470 - h * 30 - ((i * 13) % 5) * 4, ((i * 37) % 60) - 30]; });
const Ke: React.FC<{ sang: number; k: number }> = ({ sang, k }) => <svg width={300} height={470} viewBox="0 0 300 470" style={{ display: "block" }}><rect width={300} height={470} rx={12} fill="#A8703A" /><rect x={14} y={14} width={272} height={442} fill="#7C4A21" />{[0, 1, 2].map((r) => <g key={r}><rect x={14} y={148 + r * 148} width={272} height={14} fill="#A8703A" />{Array.from({ length: 7 }, (_, i) => { const h = 96 + ((i * 7 + r * 3 + k) % 4) * 9; return <g key={i}><rect x={22 + i * 37} y={148 + r * 148 - h} width={33} height={h} rx={4} fill="#B8A48C" /><rect x={22 + i * 37} y={148 + r * 148 - h} width={33} height={h} rx={4} fill={MAU[(i + r) % 5]} opacity={sang} /><rect x={27 + i * 37} y={148 + r * 148 - h + 16} width={23} height={8} fill="#fff" opacity={0.6} /></g>; })}</g>)}</svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), nam = w(b, 0, "ngay"), chen = muot(f, nam, nam + 22, 0, 1), t4 = s(b, 4), t5 = s(b, 5), lay = w(b, 5, "lấy"), t6 = s(b, 6), lan = muot(f, lay, lay + 20, 0, 1), roi = muot(f, t5, t5 + 34, 0, 1);
  const luot = w(b, 2, "mỗi"), chung = w(b, 2, "chừng"), di = muot(f, s(b, 7) + 14, w(b, 7, "đi") + 40, 0, 1), px = 90 + di * 685, buoc = di > 0 && di < 1 ? Math.abs(Math.sin(px / 40)) * 12 : 0;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Title top={118} size={80}><Swap at={0} base="Ngay dưới RAG" steps={[[w(b, 0, "tức"), <>AI <Acc>tra tài liệu trước</Acc> khi trả lời</>]]} /></Title>
        <Dat y={836} x={110} w={1700} h={10} />
        <O x={410 - 1450 * (1 - chen)} y={682}><div style={{ width: 1100, height: 154, borderRadius: 16, background: C.acc, boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset 0 -16px 0 rgba(28,16,8,.15)", display: "grid", placeItems: "center", ...chu(80, "#fff") }}>vector search</div></O>
        <O x={0} y={-156 * muot(chen, 0, 0.32, 0, 1)}><Pop at={0} kieu="roi" style={{ left: 510, top: 700 }}><div style={{ width: 900, height: 134, borderRadius: 16, background: EMERALD, boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset 0 -16px 0 rgba(28,16,8,.15)", display: "grid", placeItems: "center", ...chu(84, "#fff") }}>RAG</div></Pop><Pop at={5} kieu="moc" style={{ left: 660, top: 374 }}><May size={350} /></Pop><Pop at={w(b, 0, "tra")} kieu="roi" style={{ left: 1040, top: 396 }}><Sach size={230} c={AMBER} ten={<>tài<br />liệu</>} /></Pop></O>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Title at={s(b, 1)} top={118} size={82}><Swap at={s(b, 1)} base="Hàng nghìn đoạn tài liệu" steps={[[s(b, 3), <>Nên phải <Acc>chọn</Acc></>], [luot, <>Mỗi lượt <Acc c={C.bad}>chỉ đọc được chừng này</Acc></>]]} /></Title>
        <Dat y={826} x={110} w={1700} h={10} />
        <svg width={760} height={560} viewBox="0 0 760 560" style={{ position: "absolute", left: 100, top: 266, overflow: "visible" }}>{DONG.map(([x, y, r], i) => { const t = s(b, 1) + i * 0.42, k = Math.min(1, muot(f, t, t + 12, 0, 1)); return <g key={i} transform={`translate(${x + 40} ${y + 40 - (1 - k) * 260}) rotate(${r})`} opacity={muot(f, t, t + 5, 0, 1)}><rect x={-34} y={-44} width={68} height={88} rx={6} fill="#fff" stroke="#D6D3D1" strokeWidth={3} /><path d="M-20 -24 H20 M-20 -6 H12 M-20 12 H18" stroke={MAU[i % 5]} strokeWidth={7} strokeLinecap="round" /></g>; })}</svg>
        <Pop at={s(b, 1) + 16} kieu="moc" style={{ left: 1310, top: 376 }}><May size={484} /></Pop>
        {[0, 1, 2].map((i) => <Di key={i} a={luot + i * 7} b={luot + i * 7 + 22} x0={560} y0={560} x1={934 + i * 74} y1={560} cong={-230} z={2}><div style={{ opacity: ti(f, luot + i * 7, 5) }}><Giay w={130} h={170} dong={4} /></div></Di>)}
        <Khi tu={chung} den={chung + 40} style={{ zIndex: 2 }}><Di a={chung} b={chung + 22} x0={560} y0={560} x1={1000} y1={420} cong={-160}><Giay w={130} h={170} dong={4} /></Di></Khi>
        <Pop at={s(b, 2) - 6} kieu="moc" style={{ left: 890, top: 640, zIndex: 4 }}><svg width={370} height={190} viewBox="0 0 370 190"><path d="M0 0 H370 L344 168 a22 22 0 0 1 -22 20 H48 a22 22 0 0 1 -22 -20Z" fill={AMBER} /><path d="M290 0 H370 L344 168 a22 22 0 0 1 -22 20 H270Z" fill="#1C1008" opacity={0.14} /><rect width={370} height={24} rx={8} fill="#fff" opacity={0.35} /></svg><div style={{ position: "absolute", inset: "46px 0 0", textAlign: "center", ...chu(56, "#fff") }}>một lượt</div></Pop>
        <Pop at={chung + 20} style={{ left: 1010, top: 330, zIndex: 5 }}><Dung size={130} sai /></Pop>
      </Phase>
      <Phase from={t4} to={s(b, 7) - 2}>
        <Title at={t4} top={118} size={80}><Swap at={t4} base={<>1. Đặt sẵn tài liệu <Acc>lên bản đồ</Acc></>} steps={[[t6, <>3. Đọc rồi <Acc c={C.ok}>mới trả lời</Acc></>], [t5, <>2. Thả câu hỏi, <Acc c="#B45309">lấy đoạn gần nhất</Acc></>]]} /></Title>
        <Pho x={100} y={250} w={1160} h={594}>
          {MAU.map((c, i) => <ellipse key={c} cx={[230, 570, 930, 330, 790][i]} cy={[170, 130, 190, 440, 440][i]} rx={170} ry={118} fill={c} opacity={0.13 * ti(f, t4 + 30)} />)}
          <circle cx={QD[0]} cy={QD[1]} r={150 * lan} fill={AMBER} opacity={0.3 * lan} />
          {TAILIEU.map(([x, y], i) => { const t = t4 + 6 + i * 1.1, k = muot(f, t, t + 10, 0, 1), chon = GAN.includes(i) ? ti(f, lay + 10) : 0, bay = GAN.includes(i) ? muot(f, t6, t6 + 10, 1, 0) : 1; return k <= 0 ? null : <g key={i} opacity={Math.min(1, k * 2) * bay} transform={`translate(${x} ${y - (1 - k) * 120}) scale(${1 + 0.5 * chon})`}><rect x={-20} y={-26} width={40} height={52} rx={5} fill="#fff" stroke={chon > 0.5 ? EMERALD : "#C7C3BE"} strokeWidth={3 + chon} /><path d="M-11 -13 H11 M-11 -1 H7 M-11 11 H10" stroke={MAU[i % 5]} strokeWidth={5} strokeLinecap="round" /></g>; })}
        </Pho>
        <Khi tu={t5}><O x={QD[0] + 100 - 60} y={QD[1] + 250 - 160 - (1 - roi) * 430} z={5}><Du size={120} lac={Math.sin(f / 12) * 7 * (1 - roi)} gap={ti(f, t5 + 30, 12)} /></O></Khi>
        <Pop at={t4 + 6} kieu="moc" style={{ left: 1350, top: 432 }}><May size={428} /></Pop>
        <Khi tu={t5} den={w(b, 6, "trả") - 1}><Bong at={t5} x={1310} y={236} size={50} c={AMBER}>Trả hàng trong<br />mấy ngày?</Bong></Khi>
        {GAN.map((i, k) => <Khi key={i} tu={t6} den={t6 + 44 + k * 8} style={{ zIndex: 6 }}><Di a={t6 + k * 8} b={t6 + k * 8 + 30} x0={TAILIEU[i][0] + 60} y0={TAILIEU[i][1] + 210} x1={1518} y1={742} cong={-60}><Giay w={92} h={118} dong={3} /></Di></Khi>)}
        <Khi tu={w(b, 6, "trả")}><Bong at={w(b, 6, "trả")} x={1310} y={236} size={50} c={C.ok}>7 ngày,<br />còn nguyên tem</Bong></Khi>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={118} size={80}><Swap at={s(b, 7)} base="AI là người thủ thư" steps={[[w(b, 7, "vector"), <>Vector search: <Acc>đi đúng tới kệ</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} h={10} />
        {["nhân sự", "bán hàng", "đổi trả", "kế toán"].map((t, k) => <Pop key={t} at={s(b, 7) + k * 4} kieu="moc" style={{ left: 480 + k * 340, top: 366 }}><div style={{ position: "relative" }}><div style={{ position: "absolute", left: 0, width: 300, top: -76, textAlign: "center", ...chu(50, k === 2 ? C.acc : C.ink2) }}>{t}</div><Ke k={k} sang={k === 2 ? ti(f, w(b, 7, "đi") + 20, 14) : 0} /></div></Pop>)}
        <O x={px} y={480 - buoc} z={4}><Pop at={s(b, 7)} kieu="moc" style={{ left: 0, top: 0 }}><May size={382} /></Pop></O>
      </Phase>
    </>
  );
};

/* ---------- 04. Sát vách mà ngược nhau ---------- */
const MuiTen: React.FC<{ len?: boolean; size?: number }> = ({ len, size = 130 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", transform: len ? undefined : "rotate(180deg)" }}><path d="M50 4 L92 50 H68 V96 H32 V50 H8Z" fill={len ? EMERALD : C.bad} stroke="#fff" strokeWidth={6} strokeLinejoin="round" /></svg>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), sat = muot(f, w(b, 3, "nằm"), w(b, 3, "nằm") + 24, 0, 1), sat2 = muot(f, w(b, 4, "cũng"), w(b, 4, "cũng") + 18, 0, 1), xa = muot(f, s(b, 8) + 4, w(b, 8, "nằm") + 16, 0, 1);
  const co = muot(f, w(b, 3, "nằm"), w(b, 3, "nằm") + 24, 0, 1), di = muot(f, s(b, 0), s(b, 1), 0, 1), thu = muot(f, s(b, 4) - 6, s(b, 4) + 16, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title top={118} size={84}><Swap at={0} base="Đừng vội mừng" steps={[[s(b, 1), <>Gần nghĩa <Acc c={C.bad}>chưa chắc đúng</Acc></>]]} /></Title>
        <Pho x={100} y={250} w={1720} h={594} duong={["M-20 520 H1760"]} cay={[[80, 240], [190, 440], [1640, 200]]} />
        <Pop at={0} kieu="moc" style={{ left: 350, top: 296 }}><Nha size={400} c={SKY} so="12" /></Pop><Pop at={3} kieu="moc" style={{ left: 800, top: 296 }}><Nha size={400} c={ROSE} so="13" sang={ti(f, s(b, 1))} /></Pop>
        <O x={1860 - 480 * di} y={438 - Math.abs(Math.sin(di * 14)) * 10} z={3}><May size={390} /><div style={{ position: "absolute", left: -150, top: 220 }}><div style={{ width: 230, height: 150, borderRadius: 12, background: "#FFFDF6", border: "5px solid #E7DFCB", display: "grid", placeItems: "center", ...chu(50) }}>số 12</div></div></O>
        <Pop at={w(b, 1, "không")} style={{ left: 1130, top: 330, zIndex: 4 }}><Dung size={150} sai /></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Title at={s(b, 2)} top={118} size={80}><Swap at={s(b, 2)} base={<>Nghĩa <Acc c={C.bad}>ngược hẳn nhau</Acc></>} steps={[[w(b, 3, "nằm"), <>…mà vẫn <Acc c={C.bad}>sát vách</Acc></>]]} /></Title>
        <Pho x={100} y={250} w={1720} h={594} duong={["M-20 500 C500 450 1100 540 1760 490"]} cay={[[60, 220], [1660, 210]]} />
        <O x={-140 * thu} y={0} t={`scale(${1 - 0.26 * thu})`} goc="0% 700px">
          {[["doanh thu tăng", 0, EMERALD, "tăng"], ["doanh thu giảm", 1, C.bad, "giảm"]].map(([t, i, c, k]) => <O key={t as string} x={i ? 1130 - 190 * co : 390 + 190 * co - 10} y={330}><Pop at={w(b, 2, k as string)} kieu="moc" style={{ left: 0, top: 0 }}><div style={{ position: "relative" }}><Nha size={380} c={c as string} ten={t} chuTen={50} /><div style={{ position: "absolute", left: 125, top: 38 }}><MuiTen len={!i} size={110} /></div></div></Pop></O>)}
          <Pop at={w(b, 3, "vì")} kieu="roi" style={{ left: 640, top: 728 }}><div style={{ width: 620, textAlign: "center", background: SLATE, borderRadius: 18, padding: "12px 0", ...chu(62, "#fff") }}>khu “doanh thu”</div></Pop></O>
        <Khi tu={s(b, 4)}>{[["trên 5 triệu", 0, EMERALD], ["dưới 5 triệu", 1, C.bad]].map(([t, i, c]) => <O key={t as string} x={(i ? 1490 : 1130) + (i ? -26 : 26) * sat2} y={422}><Pop at={i ? w(b, 4, "dưới") : s(b, 4) + 4} kieu="moc" style={{ left: 0, top: 0 }}><div style={{ position: "relative" }}><Nha size={282} c={c as string} ten={t} chuTen={42} /><div style={{ position: "absolute", left: 96, top: 28 }}><MuiTen len={!i} size={80} /></div></div></Pop></O>)}<Pop at={w(b, 4, "cũng")} kieu="roi" style={{ left: 1210, top: 722 }}><div style={{ width: 470, textAlign: "center", background: SLATE, borderRadius: 18, padding: "10px 0", ...chu(48, "#fff") }}>khu “giá trị đơn”</div></Pop></Khi>
        <Note top={862}>vị trí minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Title at={s(b, 5)} top={118} size={82}><Swap at={s(b, 5)} base={<>Nó đưa tới <Acc>đúng khu phố</Acc></>} steps={[[s(b, 6), <>Vào nhà nào, <Acc c={C.ok}>phải có luật</Acc></>]]} /></Title>
        <Dat y={826} x={110} w={1700} h={10} />
        <Pop at={s(b, 5)} kieu="moc" style={{ left: 110, top: 300 }}><svg width={620} height={526} viewBox="0 0 620 526"><rect x={20} y={90} width={56} height={436} fill="#A8703A" /><rect x={544} y={90} width={56} height={436} fill="#A8703A" /><rect x={56} y={90} width={20} height={436} fill="#1C1008" opacity={0.14} /><rect x={580} y={90} width={20} height={436} fill="#1C1008" opacity={0.14} /><path d="M0 110 Q310 -80 620 110 V170 H0Z" fill={C.acc} /><path d="M0 110 Q310 -80 620 110 V122 Q310 -66 0 122Z" fill="#fff" opacity={0.35} /></svg><div style={{ position: "absolute", left: 0, width: 620, top: 76, textAlign: "center", ...chu(64, "#fff") }}>khu doanh thu</div></Pop>
        <O x={-420 + 640 * muot(f, s(b, 5), s(b, 5) + 32, 0, 1)} y={462} z={3}><May size={390} /></O>
        {([["trên", "trên / dưới", "≷"], ["tăng", "tăng / giảm", ""], ["cộng", "cộng / trừ", "±"]]).map(([k, t, g], i) => <Pop key={k} at={w(b, 6, k)} kieu="moc" style={{ left: 800 + i * 340, top: 290 }}><svg width={320} height={536} viewBox="0 0 320 536"><rect x={147} y={260} width={26} height={276} rx={8} fill="#94A3B8" /><rect x={162} y={260} width={11} height={276} fill="#1C1008" opacity={0.14} /><circle cx={160} cy={150} r={146} fill="#fff" /><circle cx={160} cy={150} r={130} fill={SKY} /><path d="M196 25 A130 130 0 0 1 196 275 A160 160 0 0 0 196 25Z" fill="#1C1008" opacity={0.13} />{g ? <text x={160} y={212} textAnchor="middle" fill="#fff" style={{ font: `800 176px ${DISPLAY}` }}>{g}</text> : <path d="M110 80 L150 130 H126 V214 H94 V130 H70Z M210 220 L250 170 H226 V86 H194 V170 H170Z" fill="#fff" />}</svg><div style={{ position: "absolute", left: 0, width: 320, top: 350, display: "grid", placeItems: "center" }}><div style={{ background: "#fff", borderRadius: 14, padding: "10px 18px", ...chu(50), boxShadow: "0 5px 0 rgba(28,16,8,.14)" }}>{t}</div></div></Pop>)}
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={118} size={82}><Swap at={s(b, 7)} base={<>Mô hình <Acc c={C.ok}>rành tiếng Việt</Acc></>} steps={[[s(b, 8), <>Mô hình <Acc c={C.bad}>học ít tiếng Việt</Acc></>]]} /></Title>
        <Pho x={100} y={250} w={1720} h={594} duong={["M-20 520 C500 480 1100 560 1760 500"]} cay={[[70, 200], [500, 180], [1220, 180], [1650, 200]]}><g opacity={ti(f, s(b, 8) + 6)}><path d={`M${860 - 520 * xa} 360 H${860 + 520 * xa}`} stroke={C.bad} strokeWidth={12} strokeDasharray="4 24" strokeLinecap="round" /></g></Pho>
        <O x={580 - 450 * xa} y={360}><Pop at={s(b, 7)} kieu="moc" style={{ left: 0, top: 0 }}><Nha size={370} ten="sộp" chuTen={76} sang={1 - xa} /></Pop></O>
        <O x={970 + 450 * xa} y={360}><Pop at={s(b, 7) + 5} kieu="moc" style={{ left: 0, top: 0 }}><Nha size={370} c={EMERALD} ten="VIP" chuTen={76} sang={1 - xa} /></Pop></O>
        <Khi tu={w(b, 8, "sộp")}><Pop at={w(b, 8, "sộp")} kieu="moc" style={{ left: 780, top: 440 }}><May size={360} mood="blank" /></Pop></Khi>
        <Note top={862}>vị trí minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}><Pop at={2} style={{ left: 0, right: 0, top: 330, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={120} /></Pop><Mid at={w(b, 0, "mỗi")} top={540} size={44} color={C.ink2}>mỗi thứ một việc</Mid></Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 160, top: 180, width: 760 }}>
          <AppWindow title="Knowledge Bases · Nhân sự" style={{ position: "relative" }}>
            <div style={{ padding: "22px 34px 30px", font: `600 30px ${FONT}` }}>
              {["Quy định nghỉ phép.pdf", "Thưởng Tết.docx", "Nhân viên mới.pdf"].map((t, i) => { const at = w(b, 1, "tải") + i * 6, done = f >= w(b, 1, "đặt") + i * 8; return <Pop key={t} at={at} style={{ position: "relative", display: "flex", alignItems: "center", gap: 20, height: 96, borderBottom: `1px solid ${C.line}` }}><Icon name="doc" size={56} color={[SKY, AMBER, EMERALD][i]} />{t}<span style={{ marginLeft: "auto" }}><Tag color={done ? C.ok : C.ink3} bg={done ? "#ECFDF5" : C.bg2} size={24}>{done ? "Synced" : "Syncing"}</Tag></span></Pop>; })}
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 980, top: 180, width: 780 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Lính mới có tiền Tết không ạ?</UserBubble></div>
              <Pop at={w(b, 2, "trợ")} style={{ position: "relative", marginTop: 22, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "24px 30px" }}><div style={{ font: `600 32px/1.45 ${FONT}` }}>Có, nếu vào làm ít nhất 3 tháng trước Tết.</div><div style={{ marginTop: 16 }}><Tag size={24}>Thưởng Tết.docx</Tag></div></Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 2, "tìm")} style={{ left: 0, right: 0, top: 700, textAlign: "center", font: `700 40px ${FONT}` }}>“lính mới” <Acc>≈</Acc> “nhân viên mới” · “tiền Tết” <Acc>≈</Acc> “thưởng Tết”</Pop>
        <Note left={160} top={820}>tài liệu minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 130, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={40}><Strike at={s(b, 3, 1)}>đoán con số theo nghĩa</Strike></Tag></Pop>
        <Pop at={s(b, 4)} style={{ left: 460, top: 250, width: 1000 }}>
          <AppWindow title="Data Models · Metrics" style={{ position: "relative" }}>
            <div style={{ padding: "18px 44px 30px", font: `600 33px ${FONT}` }}>{([["Label", "Doanh thu", s(b, 4)], ["Aggregation", "SUM", w(b, 4, "tính")], ["Column", "revenue", w(b, 4, "cột")], ["Synonyms", "doanh số, tiền bán, tiền thu", s(b, 5)]] as [string, string, number][]).map(([k, v, at], i) => <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 98, borderBottom: `1px solid ${C.line}` }}><span style={{ color: C.ink3 }}>{k}</span><Pop at={at} style={{ position: "relative", color: i === 3 ? C.accInk : C.ink }}>{v}</Pop></div>)}</div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Big at={s(b, 6)} top={300} size={110}>Tìm theo <Acc>nghĩa</Acc></Big>
        <Big at={s(b, 7)} top={470} size={110}>Tính theo <Acc c="#047857">luật</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 05. Kết ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), roi0 = s(b, 1), roi1 = w(b, 1, "điểm") + 4, nb = w(b, 1, "tìm"), rx = muot(f, roi0 + 4, roi1, 0, 1), lan = muot(f, nb, nb + 26, 0, 1), phep = w(b, 2, "phép"), rao = w(b, 2, "giới");
  const P: [string, number, number][] = [["khách sộp", 430, 560], ["khách VIP", 1300, 520], ["khách chi đậm", 1040, 735]], cx = 860, cy = 660;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Title top={118} size={80}><Swap at={0} base="Gõ lủng củng mà AI vẫn hiểu" steps={[[w(b, 0, "đừng"), <>Đừng nghĩ nó <Acc c={C.bad}>thông minh</Acc></>]]} /></Title>
        <Dat y={826} x={110} w={1700} h={10} />
        <Nguoi at={0} x={130} y={434} size={392} shirt={AMBER} look="curly" mood="happy" />
        <Bong at={s(b, 0) + 4} x={330} y={266} w={620} size={52}>cho xem mấy ông mua dữ nhất đi</Bong>
        <Pop at={3} kieu="moc" style={{ left: 1190, top: 320 }}><May size={544} /></Pop>
        <Pop at={w(b, 0, "đừng")} kieu="roi" style={{ left: 880, top: 500 }}><div style={{ opacity: 1 - 0.45 * ti(f, w(b, 0, "thông")) }}><Icon name="brain" size={290} /></div></Pop><Pop at={w(b, 0, "thông")} style={{ left: 1080, top: 480 }}><Dung size={130} sai /></Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Title at={s(b, 1)} top={118} size={80}><Swap at={s(b, 1)} base={<>Câu của bạn thành <Acc c="#B45309">một điểm</Acc></>} steps={[[rao, <><Acc c={C.bad}>Giới hạn</Acc> cũng ở đó</>], [phep, <Acc>Phép màu ở đó</Acc>], [nb, <>…rồi đi tìm <Acc c={C.ok}>hàng xóm</Acc></>]]} /></Title>
        <Pho x={100} y={250} w={1720} h={594} duong={["M-20 420 C500 320 1100 420 1760 330"]} cay={[[90, 200], [250, 540], [860, 130], [1600, 180], [1580, 540]]}><circle cx={cx - 100} cy={cy - 250} r={480 * lan} fill={AMBER} opacity={0.24 * lan} />{P.map(([t, x, y], i) => <Noi key={t} at={nb + 6 + i * 4} a={[cx - 100, cy - 250]} b={[x + 14, y - 266]} />)}</Pho>
        {P.map(([t, x, y], i) => <Pop key={t} at={s(b, 1) + 3 + i * 4} kieu="moc" style={{ left: x, top: y - 240 }}><Nha size={240} ten={t} chuTen={44} sang={ti(f, nb + 20, 12)} /></Pop>)}
        <O x={cx - 95} y={cy - 254 - (1 - rx) * 420} z={4} o={ti(f, roi0 + 2)}><Du size={190} lac={Math.sin(f / 12) * 6 * (1 - rx)} gap={ti(f, roi1 - 2, 12)} /></O>
        {[[760, 520], [990, 500], [700, 720], [1010, 640]].map(([x, y], i) => <Pop key={i} at={phep + i * 4} style={{ left: x, top: y, zIndex: 5 }}><div style={{ opacity: 1 - ti(f, rao) }}><svg width={90} height={90} viewBox="0 0 90 90"><path d="M45 2 Q48 42 88 45 Q48 48 45 88 Q42 48 2 45 Q42 42 45 2Z" fill="#FBBF24" /></svg></div></Pop>)}
        <div style={{ position: "absolute", left: 100, top: 748, width: 1720, height: 96, overflow: "hidden", zIndex: 6 }}><svg width={1720} height={144} style={{ transform: `translateY(${150 * (1 - muot(f, rao, rao + 22, 0, 1))}px)` }}>{Array.from({ length: 29 }, (_, i) => <g key={i}><path d={`M${i * 60 + 6} 24 L${i * 60 + 29} 0 L${i * 60 + 52} 24 V144 H${i * 60 + 6}Z`} fill="#fff" /><rect x={i * 60 + 40} y={20} width={12} height={124} fill="#1C1008" opacity={0.12} /></g>)}<rect y={36} width={1720} height={16} fill="#E7DFCB" /><rect y={70} width={1720} height={16} fill="#E7DFCB" /></svg></div>
        <Note top={862}>vị trí minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Chữ thành toạ độ" },
  "02": { S: B02, tag: "Bản đồ nghĩa" },
  "03": { S: B03, tag: "Nằm dưới RAG" },
  "04": { S: B04, tag: "Giới hạn" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_EMBEDDING = LV.total;
export const LongEmbedding = LV.Video;
