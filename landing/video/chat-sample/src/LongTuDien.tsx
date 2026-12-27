import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing,
} from "./longkit";
import { Icon, Person, nhac } from "./illus";
import { DAT0, TO, Chu, Dau0, Ng, Mac } from "./canh";
import { Bang, Bong, Dat, Den, Roi, Sach, Thung } from "./vat";
import { Khi, pha, ti } from "./mem";
import TJ from "../../videos/data-catalog-tu-dien-du-lieu/timings.json";
import BJ from "../../videos/data-catalog-tu-dien-du-lieu/beats.json";

/* BẢN DÀI "Data catalog: cuốn từ điển đang nằm trong đầu một người" (slug data-catalog-tu-dien-du-lieu). Kịch bản mới viết từ blog,
   CHƯA thu voice: timings ước lượng. Số minh hoạ: 8.400 - 5.100 = 3.300 tin thừa, thanh vẽ đúng tỷ lệ. Nguồn docs 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "data-catalog-tu-dien-du-lieu");
([["tám nghìn bốn trăm dòng", "8.400 dòng"], ["năm nghìn một trăm dòng", "5.100 dòng"], ["Ba nghìn ba trăm tin", "3.300 tin"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/* ---------- đồ dùng riêng của bài: mỗi cột dữ liệu là một lon đồ hộp dán mã, nhìn ngoài không biết trong có gì ---------- */
const Lon: React.FC<{ w?: number; ma?: React.ReactNode; c?: string; chu?: number; cu?: number }> = ({ w: W = 200, ma, c = C.acc, chu = 42, cu = 0 }) => (
  <svg width={W} height={W * 1.2} viewBox="0 0 200 240" style={{ display: "block", overflow: "visible" }}>
    <path d="M10 24 V214 A90 22 0 0 0 190 214 V24Z" fill="#C3CBD6" /><path d="M10 58 A90 20 0 0 0 190 58 V184 A90 20 0 0 1 10 184Z" fill={c} /><path d="M10 72 A90 20 0 0 0 190 72 M10 170 A90 20 0 0 0 190 170" stroke="#fff" strokeWidth={4} opacity={0.4} fill="none" />
    <path d="M150 40 Q176 36 190 24 V214 Q178 226 150 231Z" fill="#1C1008" opacity={0.18} /><path d="M30 52 V212" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.34} />
    <ellipse cx={100} cy={24} rx={90} ry={20} fill="#E8ECF1" /><ellipse cx={100} cy={24} rx={74} ry={14} fill="#AEB8C5" /><ellipse cx={100} cy={27} rx={70} ry={11} fill="#CBD3DD" /><ellipse cx={104} cy={26} rx={20} ry={6} fill="none" stroke="#8894A4" strokeWidth={4} />
    <text x={100} y={142 + chu * 0.16} textAnchor="middle" style={{ font: `800 ${chu}px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">{ma}</text>
    {cu > 0 && <g opacity={cu}><path d="M10 24 V214 A90 22 0 0 0 190 214 V24 A90 20 0 0 0 10 24Z" fill="#A8A29E" opacity={0.62} /><path d="M14 20 Q60 -8 104 4 Q160 -4 188 22 Q150 40 100 38 Q44 40 14 20Z" fill="#E7E2DA" /></g>}
  </svg>
);
const LonO: React.FC<React.ComponentProps<typeof Lon> & { x: number; day?: number }> = ({ x, day = DAT0, ...p }) => <div style={{ position: "absolute", left: x, top: day - (p.w ?? 200) * 1.18 }}><Lon {...p} /></div>;
/** sách mở nằm trên mặt đất; lat 0..1 = một tờ đang lật từ phải sang trái */
const SachMo: React.FC<{ w: number; h: number; lat?: number; trai?: React.ReactNode; phai?: React.ReactNode }> = ({ w: W, h: H, lat = 0, trai, phai }) => {
  const g = Math.cos(lat * Math.PI), m = W / 2;
  return <div style={{ position: "relative", width: W, height: H }}>
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M0 22 H${W} V${H} H0Z`} fill="#5B21B6" /><path d={`M${W - 24} 22 H${W} V${H} H${W - 24}Z`} fill="#1C1008" opacity={0.2} />{[0, 7, 14].map((d) => <path key={d} d={`M16 ${H - 30 + d} Q${m / 2} ${H - 52 + d} ${m} ${H - 22 + d} Q${m * 1.5} ${H - 52 + d} ${W - 16} ${H - 30 + d}`} stroke="#D9CFB8" strokeWidth={5} fill="none" />)}<path d={`M16 12 Q${m / 2} -10 ${m} 20 V${H - 24} Q${m / 2} ${H - 54} 16 ${H - 32}Z`} fill="#FFFBEB" /><path d={`M${W - 16} 12 Q${m * 1.5} -10 ${m} 20 V${H - 24} Q${m * 1.5} ${H - 54} ${W - 16} ${H - 32}Z`} fill="#FFF7DC" /><path d={`M${m - 46} 12 L${m} 20 V${H - 24} L${m - 46} ${H - 36}Z M${m + 46} 12 L${m} 20 V${H - 24} L${m + 46} ${H - 36}Z`} fill="#1C1008" opacity={0.09} /></svg>
    <div style={{ position: "absolute", left: 40, top: 30, width: m - 70, height: H - 90 }}>{trai}</div><div style={{ position: "absolute", left: m + 34, top: 30, width: m - 70, height: H - 90 }}>{phai}</div>
    {lat > 0 && lat < 1 && <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M${m} 20 Q${m + (m / 2) * g} ${-10 - Math.sin(lat * Math.PI) * 34} ${m + (m - 16) * g} ${12 - Math.sin(lat * Math.PI) * 60} V${H - 32 - Math.sin(lat * Math.PI) * 60} Q${m + (m / 2) * g} ${H - 54 - Math.sin(lat * Math.PI) * 34} ${m} ${H - 24}Z`} fill="#F6EBC8" stroke="#E6D7AC" strokeWidth={3} /></svg>}
  </div>;
};
const rangCua = (r: number, n = 10) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, d = Math.PI / n, p = (t: number, q: number) => `${Math.cos(a + t * d) * q} ${Math.sin(a + t * d) * q}`; return `${i ? "L" : "M"}${p(-0.55, r * 0.8)} L${p(-0.36, r)} L${p(0.36, r)} L${p(0.55, r * 0.8)}`; }).join(" ") + "Z";
const BanhRang: React.FC<{ x: number; y: number; r: number; goc: number; c: string; n?: number }> = ({ x, y, r, goc, c, n = 10 }) => <g transform={`translate(${x} ${y})`}><g transform={`rotate(${goc})`}><path d={rangCua(r, n)} fill={c} strokeLinejoin="round" stroke={c} strokeWidth={6} /><circle r={r * 0.6} fill="#1C1008" opacity={0.13} /><circle r={r * 0.5} fill={c} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * r * 0.33} cy={Math.sin((a * Math.PI) / 180) * r * 0.33} r={r * 0.09} fill="#1C1008" opacity={0.2} />)}</g><circle r={r * 0.15} fill="#F5F5F4" /><path d={`M${-r * 0.5} ${-r * 0.42} A${r * 0.66} ${r * 0.66} 0 0 1 ${r * 0.1} ${-r * 0.66}`} stroke="#fff" strokeWidth={r * 0.07} strokeLinecap="round" fill="none" opacity={0.4} /></g>;
const May1: React.FC<{ x: number; y: number; w: number; h: number; day?: number; c?: string }> = ({ x, y, w: W, h: H, c = "#E4EEF9" }) => <g transform={`translate(${x} ${y}) scale(${W / 800} ${H / 270})`}><path d="M110 250 Q10 244 20 160 Q26 104 96 100 Q104 24 220 34 Q300 -14 400 26 Q510 -18 590 40 Q700 30 706 112 Q786 126 780 188 Q772 254 680 250Z" fill={c} /><path d="M110 250 Q10 244 20 160 Q40 214 130 216 H690 Q760 214 780 178 Q780 254 680 250Z" fill="#1C1008" opacity={0.06} /></g>;
/** biển tên cài trước ngực / dán lên đồ vật */
const The: React.FC<{ children: React.ReactNode; size?: number; c?: string; bg?: string; w?: number }> = ({ children, size = 44, c = C.ink, bg = "#fff", w: W }) => <div style={{ display: "inline-block", width: W, textAlign: "center", boxSizing: "border-box", background: bg, borderRadius: 14, padding: "4px 20px 8px", boxShadow: "0 6px 14px -6px rgba(28,16,8,.45)", whiteSpace: "nowrap", ...TO(size, c) }}>{children}</div>;
const MA = ["rev_amt", "status", "flg_2", "qty", "cust_v2", "sku_id", "type_b", "amt_x"];
const MAU = [C.acc, SKY, EMERALD, AMBER, ROSE];

/* ---------- 00. Tủ đầy lon dán mã, không ai biết trong lon có gì ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), hot = w(b, 1, "rev_amt"), mot = w(b, 5, "một");
  const mo = muot(f, t1 + 2, t1 + 22, 0, 1), k = muot(f, hot + 4, hot + 26, 0, 1), W = 290;
  const lx = 885 + (404 - 885) * k, ly = 366 + (DAT0 - W * 1.18 - 366) * k, ls = (150 / W) * (1 - k) + k, bay = (f - t6 - 8) * 31;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Khi den={hot + 12}><Pop at={2} kieu="moc" style={{ left: 640, top: 232 }}><div style={{ position: "relative", width: 640, height: DAT0 - 232, background: "#8A5A34", borderRadius: "18px 18px 0 0" }}><div style={{ position: "absolute", left: 20, right: 20, top: 84, bottom: 26, background: "#4A2F1C" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 8, textAlign: "center", ...TO(52, "#FDE8C8") }}>dữ liệu</div>
          {[1, 2].map((r) => <div key={r} style={{ position: "absolute", left: 20, right: 20, top: 84 + r * 242 - 14, height: 16, background: "#A8703A" }} />)}
          {["ngay", "", "sku_id", "status", "qty", "flg_2"].map((m, i) => m && <div key={m} style={{ position: "absolute", left: 56 + (i % 3) * 189, top: 134 + Math.floor(i / 3) * 242 }}><Lon w={150} ma={m} chu={41} c={["#64748B", "", SKY, EMERALD, AMBER, ROSE][i]} /></div>)}</div></Pop></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: ti(f, 14, 4), transformOrigin: "0 0", transform: `translate(${lx}px, ${ly}px) scale(${ls})` }}><Lon w={W} ma="rev_amt" chu={41} /></div>
        <Khi den={hot + 10} style={{ zIndex: 3 }}><Pop at={2} kieu="moc" style={{ left: 660, top: 316, width: 600, height: 494 }}>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: i * 300, top: 0, width: 300, height: 494, background: "#B98350", boxSizing: "border-box", border: "10px solid #A06B3B", transformOrigin: i ? "100% 50%" : "0 50%", transform: `scaleX(${1 - 0.93 * mo})` }}><div style={{ position: "absolute", inset: 34, background: "#1C1008", opacity: 0.1, borderRadius: 8 }} /><div style={{ position: "absolute", top: 210, [i ? "left" : "right"]: 6, width: 20, height: 62, borderRadius: 10, background: "#FBBF24" }} /></div>)}</Pop></Khi>
        <Ng at={0} x={90} size={300} shirt="#44403C" tie mood="worried" />
        <Khi den={t2 - 4}><Bong at={4} x={104} y={384} size={52}>Gấp!</Bong></Khi>
        <Ng at={3} x={1440} size={380} shirt={SKY} look="bob" mood="neutral" moc={[[hot + 6, "worried"]]} />
        {([["giảm giá", <Mac key="a" size={206} chu="−10%" />, 128], ["thuế", <Icon key="b" name="receipt" size={196} />, 190], ["đơn hoàn", <Thung key="c" size={184} c="#E8837A" nhan={<span style={{ color: C.bad }}>hoàn</span>} />, 147]] as [string, React.ReactNode, number][]).map(([t, v, h], i) => { const x = 738 + i * 236, at = s(b, 2 + i); return <React.Fragment key={t}>
          <Pop at={at - 3} kieu="moc" style={{ left: x, top: DAT0 - 116, width: 222, height: 116 }}><div style={{ height: 116, background: "#EADFCB", borderRadius: "14px 14px 0 0", boxShadow: "inset -26px 0 0 rgba(28,16,8,.08), inset 0 12px 0 rgba(255,255,255,.55)", textAlign: "center", paddingTop: 34, boxSizing: "border-box", ...TO(46) }}>{t}</div></Pop>
          <Roi at={at} x={x + (222 - [206, 196, 184][i]) / 2} y={DAT0 - 116 - h} cao={250}>{v}</Roi>
          <Pop at={at + 8} kieu="moc" style={{ left: x, top: 392 + Math.sin((f + i * 17) / 9) * 6, width: 222, textAlign: "center", ...TO(130, "#D97706") }}>?</Pop></React.Fragment>; })}
        <Dau0 at={0} size={88} base={<>Sếp cần <Acc>doanh thu, gấp</Acc></>} steps={[[s(b, 4), <>Đơn hoàn <Acc c={C.bad}>tính sao?</Acc></>], [s(b, 3), <>Có <Acc c={C.bad}>thuế</Acc> không?</>], [t2, <>Trừ <Acc c={C.bad}>giảm giá</Acc> chưa?</>], [t1, <>Mở ra: cột <Acc>rev_amt</Acc></>]]} />
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      {/* bàn họp: đúng một người sáng đèn, rồi anh ấy bay đi nghỉ */}
      <Phase from={t5} to={t7 - 2}>
        <Dau0 at={t5} size={88} base={<>Đúng <Acc>một người biết</Acc></>} steps={[[t6, <>Hôm nay anh ấy <Acc c={C.bad}>nghỉ phép</Acc></>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 690, overflow: "hidden" }}>
          <svg width={1920} height={690} style={{ position: "absolute", opacity: ti(f, mot) * (1 - ti(f, t6)) }}><path d="M930 214 H990 L1190 690 H730Z" fill="#FDE68A" opacity={0.7} /></svg>
          {([["short", AMBER], ["bun", ROSE], ["glasses", C.acc], ["curly", "#64748B"], ["long", EMERALD]] as const).map(([l, c], i) => <div key={l} style={{ position: "absolute", left: 0, top: 0, transform: i === 2 ? `translateY(${muot(f, t6, t6 + 16, 0, 380)}px)` : undefined }}><Ng at={t5 + (i === 2 ? 0 : 2 + i * 2)} x={136 + i * 332} y={350} size={320} shirt={c} look={l} mood={i === 2 ? "neutral" : "blank"} moc={i === 2 ? [[mot, "happy"]] : [[t6 + 10, "worried"]]} /></div>)}
          <div style={{ position: "absolute", left: 888, top: 226, opacity: 1 - ti(f, t6) }}><Pop at={mot} kieu="moc" style={{ left: 0, top: 0 }}><Den size={144} /></Pop></div>
        </div>
        <Pop at={t5} kieu="moc" style={{ left: 100, top: 640 }}><svg width={1720} height={196} style={{ display: "block" }}><rect x={30} y={30} width={1660} height={166} fill="#B7793C" /><path d="M30 30 H1690 V60 H30Z" fill="#1C1008" opacity={0.2} /><path d="M1500 30 H1690 V196 H1500Z" fill="#1C1008" opacity={0.08} /><rect width={1720} height={42} rx={12} fill="#D39A5B" /><rect x={16} y={7} width={1500} height={8} rx={4} fill="#fff" opacity={0.35} /></svg></Pop>
        <Pop at={w(b, 6, "nghỉ") - 4} kieu="moc" style={{ left: 798, top: 500 }}><svg width={324} height={150} style={{ display: "block", overflow: "visible" }}><path d="M14 4 H310 L324 146 H0Z" fill="#fff" /><path d="M0 146 H324 L322 128 H2Z" fill="#1C1008" opacity={0.14} /><path d="M14 4 H310 L312 24 H12Z" fill={ROSE} /><text x={162} y={98} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.bad}>nghỉ phép</text></svg></Pop>
        {/* máy bay nhỏ chở anh ấy đi */}
        <Khi tu={t6 + 8}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${-380 + bay}px, ${212 + Math.sin(f / 7) * 5}px) scale(.82)` }}><div style={{ position: "absolute", left: 186, top: -6 }}><Person size={116} shirt={C.acc} look="glasses" mood="happy" /></div><svg width={390} height={190} viewBox="0 0 390 190" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M20 30 L70 30 L112 96 L40 100Z" fill="#E11D48" /><path d="M26 92 Q120 92 200 98 H300 Q356 100 362 128 Q352 166 280 166 H150 Q60 156 26 92Z" fill={ROSE} /><path d="M40 112 Q140 140 361 130 Q350 166 280 166 H150 Q70 158 40 112Z" fill="#1C1008" opacity={0.15} /><path d="M300 98 Q290 64 262 62 L276 98Z" fill="#BAE6FD" /><path d="M120 132 H262 L230 152 H104Z" fill="#FDE68A" /><circle cx={230} cy={178} r={14} fill="#44403C" /><ellipse cx={372} cy={128} rx={6} ry={46 * Math.abs(Math.sin(f * 1.3)) + 8} fill="#44403C" opacity={0.7} /><circle cx={366} cy={128} r={10} fill="#44403C" /></svg></div></Khi>
      </Phase>
      {/* núi lon và chỗ trống hình cuốn sách */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Không thiếu <Acc>dữ liệu</Acc></>} steps={[[t8, <>Thiếu <Acc c={C.bad}>cuốn từ điển</Acc> của nó</>]]} />
        {[5, 4, 3, 2].flatMap((n, r) => Array.from({ length: n }, (_, i) => ({ r, i, n }))).map(({ r, i }, j) => <Roi key={j} at={t7 + j * 1.2} x={110 + r * 72 + i * 144} y={DAT0 - 162 - r * 142} cao={100 - r * 26} z={10 - r}><Lon w={138} ma={MA[(j * 3) % 8]} chu={41} c={MAU[(j * 2 + r) % 5]} /></Roi>)}
        <Ng at={t7 + 2} x={860} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[t8 + 8, "worried"]]} />
        <Pop at={t8 - 6} kieu="moc" style={{ left: 1340, top: 616 }}><svg width={440} height={220} style={{ display: "block", overflow: "visible" }}><path d="M176 40 H264 L286 200 H154Z" fill="#A8703A" /><path d="M230 40 H264 L286 200 H236Z" fill="#1C1008" opacity={0.16} /><rect x={90} y={192} width={260} height={28} rx={10} fill="#8A5A34" /><path d="M20 0 H420 L440 46 H0Z" fill="#C98B4E" /><rect x={0} y={44} width={440} height={16} rx={8} fill="#8A5A34" /></svg></Pop>
        <Pop at={w(b, 8, "cuốn")} kieu="moc" style={{ left: 1400, top: 232 }}><svg width={320} height={392} style={{ display: "block", overflow: "visible" }}><rect x={6} y={6} width={308} height={376} rx={24} fill={C.accSoft} opacity={0.55 + 0.25 * Math.sin(f / 9)} /><rect x={6} y={6} width={308} height={376} rx={24} fill="none" stroke={C.acc} strokeWidth={8} strokeDasharray="26 18" strokeLinecap="round" strokeDashoffset={-f * 0.7} /><path d="M52 10 V378" stroke={C.acc} strokeWidth={6} strokeDasharray="20 16" opacity={0.6} /><text x={184} y={178} textAnchor="middle" style={{ font: `800 74px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.acc}>từ</text><text x={184} y={256} textAnchor="middle" style={{ font: `800 74px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.acc}>điển</text></svg></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Bia đá khắc số 7 · cái biết nằm trong đầu một người · bus factor · ghế trên lửa ---------- */
const Bia: React.FC<{ w: number; h: number; c?: string; children?: React.ReactNode }> = ({ w: W, h: H, c = "#CBBFA9", children }) => <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><path d={`M0 ${H} V${W * 0.32} Q4 4 ${W / 2} 2 Q${W - 4} 4 ${W} ${W * 0.32} V${H}Z`} fill={c} /><path d={`M${W * 0.82} ${W * 0.1} Q${W} ${W * 0.16} ${W} ${W * 0.36} V${H} H${W * 0.82}Z`} fill="#1C1008" opacity={0.15} /><path d={`M${W * 0.07} ${W * 0.42} Q${W * 0.1} ${W * 0.14} ${W * 0.4} ${W * 0.08}`} stroke="#fff" strokeWidth={W * 0.03} strokeLinecap="round" fill="none" opacity={0.45} /><path d={`M${W * 0.96} ${H * 0.66} L${W * 0.87} ${H * 0.72} L${W * 0.92} ${H * 0.8} M${W * 0.05} ${H * 0.7} L${W * 0.14} ${H * 0.76} L${W * 0.1} ${H * 0.86}`} stroke="#1C1008" strokeWidth={5} opacity={0.25} fill="none" />{children}</svg>;
const Lua: React.FC<{ w: number; h: number; k: number }> = ({ w: W, h: H, k }) => { const f = useCurrentFrame(); return <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}>{["#EF4444", "#FB923C", "#FDE047"].map((c, L) => <path key={c} fill={c} d={Array.from({ length: 5 }, (_, i) => { const o = W / 5, x = o * (i + 0.5), hh = H * k * (1 - L * 0.27) * (0.68 + 0.2 * Math.sin(f / 4 + i * 1.9 + L) + (i % 2 ? 0 : 0.14)), q = o * (0.72 - L * 0.16); return `M${x - q} ${H} Q${x - q * 1.05} ${H - hh * 0.5} ${x + Math.sin(f / 5 + i) * 8} ${H - hh} Q${x + q * 1.05} ${H - hh * 0.5} ${x + q} ${H}Z`; }).join(" ")} />)}</svg>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11);
  const moc = (at: number, h: number) => muot(f, at, at + 20, h, 0), vang = w(b, 7, "vắng"), dung = w(b, 7, "đứng"), mot = w(b, 10, "một"), lua = w(b, 10, "ngồi");
  const quay = f < dung ? f * 2.4 : dung * 2.4 + 14 * (1 - Math.exp(-(f - dung) / 6)), ng = 2.2 * swing(f, vang + 8, 11, 90) + 3 * swing(f, dung, 9, 90), lt = [0, 1, 2].map((i) => muot(f, t5 + 10 + i * 20, t5 + 28 + i * 20, 0, 1)).find((k) => k > 0 && k < 1) ?? 0;
  const bx = muot(f, t8 - 2, t8 + 30, -1300, 330);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dau0 at={0} size={88} base={<>Mở bảng nào <Acc>cũng gặp</Acc></>} steps={[[t4, <><Acc>Anh Minh</Acc>, ba năm trước</>], [t3, <>Ai <Acc>đặt</Acc> số này?</>], [t1, <>Trạng thái bằng <Acc c={C.bad}>7</Acc> là gì?</>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: DAT0, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 478, top: 500, transform: `translateY(${moc(8, 340)}px)` }}><Bia w={236} h={336} c="#D8CCB7"><text x={118} y={200} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}` }} fill="#6B5B45">flg_2</text></Bia></div>
          <div style={{ position: "absolute", left: 1206, top: 500, transform: `translateY(${moc(14, 340)}px)` }}><Bia w={236} h={336} c="#D8CCB7"><text x={118} y={200} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}` }} fill="#6B5B45">loại B</text></Bia></div>
          <div style={{ position: "absolute", left: 734, top: 236, transform: `translateY(${moc(0, 600)}px)` }}><Bia w={452} h={600}><text x={226} y={150} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#6B5B45">trạng thái</text><text x={230} y={390} textAnchor="middle" style={{ font: `800 250px ${DISPLAY}`, letterSpacing: "-.05em" }} fill={pha(f, t1, "#6B5B45", C.bad)}>= 7</text></Bia></div>
        </div>
        <Pop at={w(b, 4, "anh")} kieu="xoay" style={{ left: 776, top: 652 }}><div style={{ width: 368, height: 150, borderRadius: 16, background: "linear-gradient(100deg,#FCD34D,#D97706)", textAlign: "center", paddingTop: 12, boxSizing: "border-box", boxShadow: "inset 0 0 0 6px rgba(120,53,15,.35)", ...TO(56, "#5B2B06") }}>anh Minh<div style={{ ...TO(46, "#5B2B06") }}>3 năm trước</div></div></Pop>
        <svg width={1720} height={70} style={{ position: "absolute", left: 100, top: DAT0 - 34, overflow: "visible", opacity: ti(f, 0) }}><path d="M0 40 Q200 14 400 34 Q560 -4 860 18 Q1120 -6 1320 32 Q1540 12 1720 40 Q1700 58 1600 58 H120 Q20 58 0 40Z" fill="#E9D5AC" /><path d="M0 40 Q30 50 120 48 H1600 Q1700 48 1720 40 Q1700 58 1600 58 H120 Q20 58 0 40Z" fill="#1C1008" opacity={0.12} /></svg>
        <Ng at={2} x={110} size={350} z={2} shirt={SKY} look="bob" mood="neutral" moc={[[t1, "worried"], [t2 + 10, "neutral"]]} />
        <Ng at={6} x={1460} size={350} z={2} shirt={ROSE} look="bun" mood="blank" moc={[[t2, "happy"], [t4, "neutral"]]} />
        <Khi tu={t1} den={t3 - 3}><Bong at={t1} x={128} y={352} size={52}>7 là gì?</Bong></Khi><Khi tu={t2} den={t3 + 24}><Bong at={t2} x={1268} y={334} size={52} duoi="phai">Đơn huỷ một phần</Bong></Khi><Khi tu={t3}><Bong at={t3} x={128} y={352} size={52}>Ai đặt?</Bong></Khi>
        <svg width={1920} height={DAT0 + 20} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, pointerEvents: "none" }}>{Array.from({ length: 16 }, (_, i) => { const at = i % 2 ? 4 : 10, u = Math.max(0, Math.min(1, (f - at) / 24)); return <circle key={i} cx={500 + i * 62 + Math.sin(i * 7) * 30 * u} cy={DAT0 - 20 - Math.sin(u * Math.PI) * (40 + (i % 4) * 22)} r={9 + (i % 3) * 4} fill="#E2CB9A" opacity={u > 0 && u < 1 ? 1 - u : 0} />; })}</svg>
        <Note top={878}>tình huống minh hoạ</Note>
      </Phase>
      {/* sách trắng trơn · cái biết trong đầu anh Minh */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Không được <Acc c={C.bad}>ghi ở đâu hết</Acc></>} steps={[[t6, <>Nằm trong <Acc>đầu anh Minh</Acc></>]]} />
        <Pop at={t5} kieu="moc" style={{ left: 110, top: 330 }}><SachMo w={860} h={506} lat={lt} trai={<div style={{ textAlign: "center", paddingTop: 140, ...TO(84, "#C9BC98"), opacity: ti(f, w(b, 5, "không")) }}>trống</div>} phai={<div style={{ textAlign: "center", paddingTop: 140, ...TO(84, "#C9BC98"), opacity: ti(f, w(b, 5, "ghi")) }}>trống</div>} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, t6 - 6, t6 + 12, 260, 0)}px)` }}><Ng at={t5 + 4} x={1010} size={330} shirt={SKY} look="bob" mood="worried" /></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><g opacity={ti(f, t6 + 4)}><May1 x={1030} y={208 + Math.sin(f / 20) * 4} w={790} h={270} /><circle cx={1500} cy={492} r={20} fill="#E4EEF9" /><circle cx={1540} cy={524} r={12} fill="#E4EEF9" /></g></svg>
        {["rev_amt", "= 7", "flg_2"].map((m, i) => <Pop key={m} at={w(b, 6, "trong") + i * 6} kieu="moc" style={{ left: 1180 + i * 172, top: 262 + Math.sin(f / 20) * 4 }}><Lon w={150} ma={m} chu={m.length < 5 ? 66 : 41} c={[C.acc, C.bad, EMERALD][i]} /></Pop>)}
        <Ng at={t6} x={1400} size={380} shirt={C.acc} look="glasses" mood="neutral" moc={[[w(b, 6, "đầu"), "happy"]]} z={2} />
        <Pop at={w(b, 6, "anh") - 4} kieu="moc" style={{ left: 1460, top: DAT0 - 84, width: 260, textAlign: "center", zIndex: 3 }}><The size={48}>anh Minh</The></Pop>
      </Phase>
      {/* bốn người đội một sàn máy: vắng dần thì máy nghiêng rồi đứng */}
      <Phase from={t7} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Mấy người <Acc>vắng mặt</Acc>…</>} steps={[[w(b, 7, "thì"), <>…thì công việc <Acc c={C.bad}>đứng lại?</Acc></>]]} />
        <Pop at={t7} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><div style={{ position: "absolute", inset: 0, transform: `rotate(${ng}deg)`, transformOrigin: "450px 590px" }}><svg width={1920} height={DAT0} style={{ overflow: "visible" }}><path d="M560 380 V520 M930 366 V520 M1300 380 V520" stroke="#8A817A" strokeWidth={26} /><BanhRang x={620} y={382} r={124} goc={quay} c={AMBER} /><BanhRang x={878} y={370} r={142} goc={-quay * 0.87 + 14} c={EMERALD} n={12} /><BanhRang x={1144} y={384} r={126} goc={quay} c={SKY} /><rect x={1330} y={316} width={250} height={206} rx={18} fill="#64748B" /><rect x={1540} y={316} width={40} height={206} rx={14} fill="#1C1008" opacity={0.18} />{[0, 1, 2].map((i) => <circle key={i} cx={1386 + i * 66} cy={368} r={20} fill={f < dung ? ((Math.floor(f / 8) + i) % 3 ? "#CBD5E1" : "#34D399") : pha(f, dung, "#CBD5E1", "#F87171")} />)}<rect x={1360} y={420} width={150} height={70} rx={10} fill="#1E1B2E" /><rect x={250} y={518} width={1420} height={72} rx={16} fill={C.acc} /><rect x={250} y={566} width={1420} height={24} rx={12} fill="#1C1008" opacity={0.2} /><text x={960} y={572} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">công việc</text></svg></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: DAT0, overflow: "hidden" }}>{([["bun", ROSE], ["short", AMBER], ["glasses", C.acc], ["long", EMERALD]] as const).map(([l, c], i) => { const di = i === 3 ? vang : i === 2 ? vang + 12 : 0; return <div key={l} style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${di ? muot(f, di, di + 14, 0, 320) : i === 1 ? (ng / 5.2) * 32 : 0}px)` }}><Ng at={t7 + i * 3} x={300 + i * 340} y={DAT0 - 288} size={300} shirt={c} look={l} mood="neutral" moc={[[vang + 10, "worried"]]} /></div>; })}</div>
        {[3, 2].map((i) => <Pop key={i} at={(i === 3 ? vang : vang + 12) + 12} kieu="moc" style={{ left: 320 + i * 340, top: DAT0 - 70, width: 260, textAlign: "center" }}><The size={52} c={C.bad}>vắng</The></Pop>)}
      </Phase>
      <Phase from={t8} to={t9 - 2}>
        <Dau0 at={t8} size={88} base={<>Tiếng Anh: <Acc>bus factor</Acc></>} />
        <Ng at={t8} x={1530} y={DAT0 - 300} size={290} shirt={ROSE} look="bun" mood="worried" />
        <div style={{ position: "absolute", left: 60, right: 60, top: DAT0 - 14, height: 34, borderRadius: 10, background: "#44403C" }}><div style={{ position: "absolute", left: 30, right: 30, top: 14, height: 5, backgroundImage: "repeating-linear-gradient(90deg,#FDE68A 0 50px,transparent 50px 90px)" }} /></div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${bx}px)` }}>
          <svg width={1170} height={600} viewBox="0 0 1170 600" style={{ position: "absolute", left: 0, top: 236, overflow: "visible" }}><path d="M30 60 Q30 10 80 10 H1060 Q1120 10 1134 90 L1160 330 V500 Q1160 526 1134 526 H56 Q30 526 30 500Z" fill={AMBER} /><path d="M30 440 H1160 V500 Q1160 526 1134 526 H56 Q30 526 30 500Z" fill="#1C1008" opacity={0.17} /><path d="M70 28 H1040" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.45} />{[0, 1, 2].map((i) => <rect key={i} x={78 + i * 262} y={64} width={234} height={206} rx={20} fill="#DFF3FD" />)}<path d="M872 64 H1062 Q1088 64 1096 100 L1120 270 H872Z" fill="#DFF3FD" /></svg>
          {([["glasses", C.acc], ["long", EMERALD], ["short", AMBER]] as const).map(([l, c], i) => <div key={l} style={{ position: "absolute", left: 88 + i * 262, top: 296, width: 214, height: 210, overflow: "hidden" }}><Person size={214} shirt={i === 2 ? SKY : c} look={l} mood="happy" /></div>)}
          <svg width={1170} height={600} viewBox="0 0 1170 600" style={{ position: "absolute", left: 0, top: 236, overflow: "visible" }}>{[0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 262} 262 L${190 + i * 262} 72 H${230 + i * 262} L${160 + i * 262} 262Z`} fill="#fff" opacity={0.3} />)}<text x={480} y={408} textAnchor="middle" style={{ font: `800 128px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#5B2B06">bus factor</text><rect x={1112} y={390} width={48} height={44} rx={10} fill="#FEF9C3" />{[250, 930].map((x) => <g key={x} transform={`translate(${x} 530)`}><circle r={70} fill="#292524" /><circle r={38} fill="#D6D3D1" /><g transform={`rotate(${(bx / 70) * 57.3})`}>{[0, 60, 120].map((a) => <path key={a} d="M-32 0 H32" transform={`rotate(${a})`} stroke="#78716C" strokeWidth={8} />)}</g><circle r={11} fill="#57534E" /></g>)}</svg>
        </div>
      </Phase>
      {/* ghế trên lửa */}
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={88} base={<>Còn <Acc>công ty mình?</Acc></>} steps={[[t11, <>Chỉ là <Acc c="#B45309">chưa thấy nóng</Acc></>], [lua, <>…là đang <Acc c={C.bad}>ngồi trên lửa</Acc></>], [t10, <>Nếu câu trả lời <Acc c={C.bad}>là một</Acc>…</>]]} />
        <Pop at={t9} kieu="moc" style={{ left: 120, top: 260 }}><svg width={420} height={576} style={{ display: "block", overflow: "visible" }}><rect x={20} y={30} width={380} height={546} rx={14} fill="#7C8CA3" /><rect x={320} y={30} width={80} height={546} rx={14} fill="#1C1008" opacity={0.16} /><rect x={4} y={14} width={412} height={34} rx={10} fill="#56657B" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={56 + (i % 3) * 112} y={162 + Math.floor(i / 3) * 78} width={84} height={56} rx={8} fill={i === 7 ? "#FDE047" : pha(f, mot + (i * 5) % 9, "#FDE68A", "#3F4A5A")} />)}<rect x={160} y={486} width={100} height={90} rx={8} fill="#3F4A5A" /><rect x={40} y={64} width={340} height={76} rx={14} fill="#fff" /><text x={210} y={119} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>công ty mình</text></svg></Pop>
        <Pop at={t9 + 4} kieu="moc" style={{ left: 740, top: 592 }}><svg width={400} height={244} style={{ display: "block", overflow: "visible" }}><path d="M80 26 L30 244 M320 26 L370 244 M52 150 H348" stroke="#57504A" strokeWidth={20} strokeLinecap="round" /><rect x={20} y={0} width={360} height={44} rx={16} fill="#B7793C" /><rect x={20} y={28} width={360} height={16} rx={8} fill="#1C1008" opacity={0.2} /></svg></Pop>
        <Ng at={t9 + 4} x={760} y={236} size={360} shirt={SKY} look="bob" mood="neutral" moc={[[t11, "happy"]]} />
        <div style={{ position: "absolute", left: 730, top: DAT0 - 180, zIndex: 3, opacity: ti(f, lua) }}><Lua w={420} h={186} k={muot(f, lua, lua + 26, 0.1, 1)} /></div>
        <svg width={420} height={26} style={{ position: "absolute", left: 730, top: DAT0 - 20, zIndex: 4, opacity: ti(f, lua) }}><rect x={20} y={4} width={210} height={20} rx={10} fill="#7C4A1E" /><rect x={200} y={6} width={200} height={20} rx={10} fill="#92592A" /></svg>
        <Pop at={t9 + 8} kieu="treo" style={{ left: 1290, top: 300 }}><svg width={490} height={536} style={{ display: "block", overflow: "visible" }}><path d="M90 380 V536 M400 380 V536" stroke="#8A817A" strokeWidth={22} /><rect width={490} height={400} rx={30} fill="#292524" /><rect x={16} y={340} width={458} height={44} rx={20} fill="#fff" opacity={0.06} /><text x={245} y={82} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#FDE68A">bus factor</text><text x={245} y={344} textAnchor="middle" style={{ font: `800 280px ${DISPLAY}` }} fill="#fff" opacity={1 - ti(f, mot, 7)}>?</text><text x={245} y={344} textAnchor="middle" style={{ font: `800 290px ${DISPLAY}` }} fill="#FB7185" opacity={ti(f, mot, 7)}>1</text></svg></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Tủ thẻ thư viện, mỗi cột một thẻ, năm câu ---------- */
const Lat: React.FC<{ w: number; h: number; c: string; chu: string; size?: number }> = ({ w: W, h: H, c, chu, size = 56 }) => <div style={{ width: W, height: H, borderRadius: 18, background: c, boxShadow: "inset 0 -16px 0 rgba(28,16,8,.16), inset -26px 0 0 rgba(28,16,8,.08), inset 0 9px 0 rgba(255,255,255,.32)", display: "grid", placeItems: "center", ...TO(size, "#fff") }}>{chu}</div>;
const MangNhen: React.FC<{ s?: number }> = ({ s: S = 200 }) => <svg width={S} height={S} viewBox="0 0 200 200" style={{ display: "block" }}><g fill="none" stroke="#fff" strokeWidth={3.5} opacity={0.75}><path d="M0 0 L190 20 M0 0 L160 90 M0 0 L92 160 M0 0 L20 190" /><path d="M60 6 Q52 26 50 28 Q34 44 28 48 Q14 56 6 60 M110 12 Q96 44 90 51 Q66 80 52 90 Q28 104 12 110 M160 17 Q140 66 132 74 Q98 116 76 132 Q40 152 17 160" /></g></svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t8 = s(b, 8), t10 = s(b, 10);
  const mo = muot(f, t1, t1 + 16, 0, 1), len = muot(f, t1 + 10, t1 + 32, 0, 1), gg = w(b, 3, "giảm"), ho = w(b, 3, "hoàn"), th = w(b, 3, "thuế");
  const truot = (at: number, y0: number, y1: number) => { const a = muot(f, at, at + 16, 0, 1), u = Math.min(1, Math.max(0, (f - at - 13) / 11)); return `translate(${490 * a}px, ${y0 + (y1 - y0) * u * u}px) rotate(${Math.sin(a * Math.PI) * 5}deg)`; };
  const di = (f - t6) * 6.4, sang = muot(f, s(b, 9), s(b, 9) + 34, 0, 1), im = w(b, 9, "nằm"), muoi = w(b, 11, "mười"), ba = w(b, 11, "ba");
  const wrap = (x: number, n: number) => ((x % n) + n) % n;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Cuốn từ điển đó là…</>} steps={[[w(b, 1, "trả"), <>…trả lời <Acc>năm câu</Acc></>], [t1, <>Mỗi cột <Acc>một tấm thẻ</Acc></>], [w(b, 0, "catalog") - 6, <><Acc>data catalog</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 120, top: DAT0 - 420 }}><Sach size={334} ten={<>Từ<br />điển</>} chu={58} /></Pop>
        <Ng at={4} x={490} size={350} shirt={EMERALD} look="long" mood="neutral" moc={[[t1, "happy"]]} />
        <div style={{ position: "absolute", left: 1090, top: 0, width: 480, height: 512, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 224, transform: `translateY(${(1 - len) * 300}px)`, width: 480, height: 380, background: "#FFFDF6", borderRadius: "20px 20px 0 0", boxShadow: "inset 0 0 0 5px #E3D4B3", opacity: ti(f, t1 + 8, 4) }}><div style={{ height: 96, background: C.acc, borderRadius: "20px 20px 0 0", textAlign: "center", paddingTop: 12, boxSizing: "border-box", ...TO(60, "#fff") }}>rev_amt</div><div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 40 }}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ width: 74, height: 74, borderRadius: 40, background: pha(f, w(b, 1, "năm") - 8 + i * 5, "#EFE6D2", MAU[i]), display: "grid", placeItems: "center", ...TO(48, "#fff") }}>{i + 1}</div>)}</div></div></div>
        <Pop at={3} kieu="moc" style={{ left: 900, top: 500 }}><svg width={860} height={336} style={{ display: "block", overflow: "visible" }}><rect width={860} height={336} rx={16} fill="#A8703A" /><rect x={-14} y={-14} width={888} height={30} rx={10} fill="#8A5A34" />{Array.from({ length: 8 }, (_, i) => { const x = 22 + (i % 4) * 206, y = 34 + Math.floor(i / 4) * 150; return <g key={i}><rect x={x} y={y} width={196} height={134} rx={10} fill="#C98B4E" /><rect x={x} y={y + 112} width={196} height={22} rx={10} fill="#1C1008" opacity={0.14} /><rect x={x + 38} y={y + 22} width={120} height={36} rx={6} fill="#FFF7E6" /><path d={`M${x + 76} ${y + 80} q22 26 44 0`} stroke="#5B3A1C" strokeWidth={9} fill="none" strokeLinecap="round" /></g>; })}
          <g transform={`translate(${430} 0) scale(${1 + 0.17 * mo}) translate(-430 0)`} opacity={ti(f, t1, 5)}><rect x={196} y={12 + 20 * (1 - mo)} width={468} height={150} rx={12} fill="#D79C60" /><rect x={196} y={138 + 20 * (1 - mo)} width={468} height={24} rx={12} fill="#1C1008" opacity={0.18} /><path d="M396 126 q34 30 68 0" stroke="#5B3A1C" strokeWidth={12} fill="none" strokeLinecap="round" /></g></svg></Pop>
        <Pop at={w(b, 0, "catalog") - 4} kieu="xoay" style={{ left: 1110, top: 524, width: 440, zIndex: 3 }}><div style={{ background: "#FFF7E6", borderRadius: 12, border: "5px solid #8A5A34", textAlign: "center", padding: "2px 0 8px", ...TO(58, "#5B2B06") }}>data catalog</div></Pop>
      </Phase>
      {/* 1. Nghĩa: bóc từng lớp ra */}
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>1. <Acc>Nghĩa</Acc> là gì?</>} />
        <Ng at={t2} x={110} size={380} shirt={SKY} look="bob" mood="neutral" moc={[[th + 10, "happy"]]} />
        <Pop at={t2 + 2} kieu="moc" style={{ left: 550, top: 560 }}><Lat w={410} h={276} c={EMERALD} chu="tiền hàng" size={72} /></Pop>
        <Pop at={t2 + 5} kieu="moc" style={{ left: 550, top: 0, height: 560 }}><div style={{ position: "absolute", left: 0, top: 0, transform: truot(ho - 6, 452, 624) }}><Lat w={410} h={108} c={ROSE} chu="đơn hoàn" /></div></Pop>
        <Pop at={t2 + 8} kieu="moc" style={{ left: 550, top: 0, height: 452 }}><div style={{ position: "absolute", left: 0, top: 0, transform: truot(gg - 6, 344, 728) }}><Lat w={410} h={108} c={AMBER} chu="giảm giá" /></div></Pop>
        <Chu at={gg + 14} x={1245} y={w(b, 3, "đơn") > 0 ? 530 : 0} w={400} size={62} c={C.bad}>đã trừ</Chu>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, th - 12, th + 6, 460, 0) + 26 * Math.exp(-Math.max(0, f - th - 6) / 6) * Math.sin(Math.max(0, f - th - 6) / 2.4)}px)`, opacity: ti(f, th - 12, 5) }}><div style={{ position: "absolute", left: 1510, top: 696 }}><Lat w={300} h={140} c="#78716C" chu="thuế" size={64} /></div></div>
        <Chu at={th} x={1660} y={600} w={400} size={62} c="#57534E">chưa gồm</Chu>
        <Chu at={th + 12} x={755} y={462} w={420} size={80} c="#047857">= rev_amt</Chu>
      </Phase>
      {/* 2. Ai giữ: có tên thì có chỗ gọi */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>2. <Acc>Ai giữ?</Acc></>} steps={[[t5, <>Sai thì <Acc>hỏi người đó</Acc></>]]} />
        <Ng at={t4} x={130} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[t5, "worried"], [t5 + 34, "happy"]]} goi={nhac(f, t5 + 2)} />
        <Pop at={t4 + 2} kieu="moc" style={{ left: 760, top: 696 }}><div style={{ width: 330, height: 140, borderRadius: "16px 16px 0 0", background: "#EADFCB", boxShadow: "inset -34px 0 0 rgba(28,16,8,.08), inset 0 12px 0 rgba(255,255,255,.55)" }} /></Pop>
        <Roi at={t4 + 4} x={815} y={432} cao={180}><Lon w={222} ma="rev_amt" chu={41} /></Roi>
        <div style={{ position: "absolute", left: 1270, top: 0, width: 460, height: DAT0, transform: "scaleX(-1)" }}><Ng at={t4 + 5} x={0} size={460} shirt={ROSE} look="bun" mood="happy" goi={nhac(f, t5 + 16)} /></div>
        <Pop at={t4 + 12} kieu="moc" style={{ left: 1270, top: DAT0 - 156, width: 460, textAlign: "center", zIndex: 3 }}><The size={52}>chị Thu<div style={{ ...TO(44, C.ink2) }}>kế toán</div></The></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t5 + 18) }}><path d="M560 470 Q920 170 1280 470" stroke={C.acc} strokeWidth={13} strokeLinecap="round" strokeDasharray="2 34" strokeDashoffset={-f * 2.6} fill="none" /></svg>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
      {/* 3. Lấy từ đâu: dây chuyền từng bước */}
      <Phase from={t6} to={t8 - 2}>
        <Dau0 at={t6} size={88} base={<>3. <Acc>Lấy từ đâu?</Acc></>} steps={[[s(b, 7), <>Đi qua <Acc>mấy bước?</Acc></>]]} />
        <Pop at={t6} kieu="quet" style={{ left: 100, top: 740 }}><Bang w={1720} di={di} /></Pop>
        <div style={{ position: "absolute", left: 230, top: 0, width: 1590, height: 760, overflow: "hidden", opacity: ti(f, t6), WebkitMaskImage: "linear-gradient(90deg,#000 92%,transparent)", maskImage: "linear-gradient(90deg,#000 92%,transparent)" }}>{Array.from({ length: 6 }, (_, i) => { const x = wrap(i * 290 + di, 1740) - 40, X = x + 230; return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${X < 1100 ? 622 : 552}px)` }}>{X < 640 ? <Thung size={158} /> : X < 1100 ? <Thung size={158} c="#34D399" /> : <Lon w={166} ma="rev_amt" chu={41} />}</div>; })}</div>
        <Pop at={t6 + 1} kieu="moc" style={{ left: 96, top: 430, zIndex: 3 }}><svg width={250} height={320} style={{ display: "block", overflow: "visible" }}><path d="M0 40 V290 A125 34 0 0 0 250 290 V40Z" fill={C.acc} /><path d="M196 40 H250 V290 A125 34 0 0 1 196 318Z" fill="#1C1008" opacity={0.17} /><path d="M0 118 A125 34 0 0 0 250 118 M0 210 A125 34 0 0 0 250 210" stroke="#fff" strokeWidth={5} opacity={0.3} fill="none" /><ellipse cx={125} cy={40} rx={125} ry={34} fill="#A78BFA" /><text x={125} y={196} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">bảng đơn</text></svg></Pop>
        {([[560, "bỏ đơn", "hoàn", SKY], [1010, "cộng", "theo ngày", "#EA580C"]] as const).map(([x, a, c2, c], i) => <Pop key={x} at={t6 + 3 + i * 4} kieu="moc" style={{ left: x, top: 400, zIndex: 3 }}><svg width={320} height={350} style={{ display: "block", overflow: "visible" }}><rect width={320} height={350} rx={30} fill={c} /><path d="M256 0 H290 a30 30 0 0 1 30 30 V320 a30 30 0 0 1 -30 30 H256Z" fill="#1C1008" opacity={0.16} /><path d="M32 24 H210" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.45} /><rect x={30} y={62} width={260} height={150} rx={18} fill="#fff" /><text x={160} y={126} textAnchor="middle" style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>{a}</text><text x={160} y={186} textAnchor="middle" style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>{c2}</text><BanhRang x={94} y={284} r={44} goc={f * 4} c="#CBD5E1" n={8} />{[0, 1].map((j) => <circle key={j} cx={196 + j * 56} cy={284} r={17} fill={(Math.floor(f / 9) + j) % 2 ? "#FDE047" : "#fff"} opacity={0.9} />)}</svg></Pop>)}
        {[221, 720, 1170].map((x, i) => <Pop key={x} at={w(b, 7, "mấy") - 8 + i * 8} kieu="moc" style={{ left: x - 56, top: [286, 256, 256][i], zIndex: 4 }}><div style={{ width: 112, height: 112, borderRadius: 60, background: C.ink, display: "grid", placeItems: "center", ...TO(70, "#fff") }}>{i + 1}</div></Pop>)}
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
      {/* 4. Còn tin được không */}
      <Phase from={t8} to={t10 - 2}>
        <Dau0 at={t8} size={88} base={<>4. <Acc>Còn tin được</Acc> không?</>} />
        {[0, 1].map((i) => <Pop key={i} at={t8 + i * 4} kieu="moc" style={{ left: 100 + i * 880, top: 232 }}><div style={{ position: "relative", width: 840, height: DAT0 - 232, borderRadius: 34, overflow: "hidden", background: i ? "#CFCAC4" : "#CDE9F8" }}>
          {i === 0 ? <><div style={{ position: "absolute", inset: 0, background: "linear-gradient(#BAE6FD,#FEF3C7)", opacity: sang }} /><svg width={840} height={604} style={{ position: "absolute" }}><g transform={`translate(436 ${600 - 424 * sang})`}><circle r={118} fill="#FDE68A" opacity={0.6} /><circle r={82} fill="#FBBF24" />{Array.from({ length: 10 }, (_, j) => <path key={j} d="M0 -134 V-162" transform={`rotate(${j * 36 + f * 0.6})`} stroke="#FBBF24" strokeWidth={12} strokeLinecap="round" />)}</g><path d="M0 500 Q200 420 420 480 T840 450 V604 H0Z" fill="#86D3A0" /><path d="M0 540 Q240 490 460 530 T840 510 V604 H0Z" fill="#5DBB7E" /></svg></>
            : <div style={{ position: "absolute", inset: 0 }}><div style={{ position: "absolute", inset: 0, background: "#5B544E", opacity: muot(f, im, im + 22, 0, 0.9) }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 74, background: "#8A7A6B" }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 60, height: 14, background: "#1C1008", opacity: 0.18 }} /><div style={{ opacity: ti(f, im + 4, 16) }}><div style={{ position: "absolute", left: 0, top: 0 }}><MangNhen s={270} /></div><div style={{ position: "absolute", right: 0, top: 0, transform: "scaleX(-1)" }}><MangNhen s={220} /></div><svg width={840} height={604} style={{ position: "absolute", left: 0, top: 0 }}><g transform={`rotate(${Math.sin(f / 14) * 5} 640 0)`}><path d={`M640 0 V${150 + 60 * muot(f, im, im + 40, 0, 1)}`} stroke="#fff" strokeWidth={3} opacity={0.7} /><g transform={`translate(640 ${170 + 60 * muot(f, im, im + 40, 0, 1)})`}><circle r={24} fill="#1C1917" /><path d="M-20 -8 L-46 -24 M-22 4 L-50 4 M-18 14 L-42 32 M20 -8 L46 -24 M22 4 L50 4 M18 14 L42 32" stroke="#1C1917" strokeWidth={5} strokeLinecap="round" /><circle cx={-8} cy={2} r={5} fill="#fff" /><circle cx={8} cy={2} r={5} fill="#fff" /></g></g></svg></div></div>}
          <div style={{ position: "absolute", left: i ? 290 : 110, top: 212 }}><Lon w={258} ma="rev_amt" chu={41} cu={i ? ti(f, im + 4, 20) : 0} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 16, textAlign: "center" }}>{<Pop at={i ? im + 8 : w(b, 9, "mỗi")} kieu="moc" style={{ left: 0, right: 0, bottom: 0, textAlign: "center" }}><The size={56} c={i ? "#57534E" : "#047857"}>{i ? "im từ quý trước" : "cập nhật mỗi sáng"}</The></Pop>}</div>
        </div></Pop>)}
        <Ng at={t8 + 6} x={624} y={DAT0 - 392} size={300} shirt={EMERALD} look="long" mood="neutral" moc={[[w(b, 9, "mỗi"), "happy"], [im + 6, "worried"]]} />
      </Phase>
      {/* 5. Ai đang xài */}
      <Phase from={t10}>
        <Dau0 at={t10} size={88} base={<>5. <Acc>Ai đang xài?</Acc></>} steps={[[ba - 6, <>…hay <Acc c={C.bad}>không ai đụng</Acc></>], [muoi, <><Acc c="#047857">Mười báo cáo</Acc> đang dùng</>]]} />
        <div style={{ position: "absolute", left: 100, top: DAT0, width: 1720, height: 6, borderRadius: 4, background: "#A8A29E" }} />
        <Pop at={t10 + 1} kieu="moc" style={{ left: 452, top: 462 }}><svg width={740} height={374} style={{ display: "block" }}><rect x={8} y={10} width={18} height={364} fill="#8A5A34" /><rect x={714} y={10} width={18} height={364} fill="#8A5A34" /><rect width={740} height={24} rx={8} fill="#B98350" /><rect y={16} width={740} height={8} rx={4} fill="#1C1008" opacity={0.2} /></svg></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t10 + 3) }}>{Array.from({ length: 10 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5), x = 539 + c * 142, on = ti(f, muoi + i * 2.4, 6), d = r ? `M380 700 C450 ${668 - c * 6} ${x} ${640 - c * 8} ${x} 712` : `M380 ${600 - c * 8} C430 ${590 - c * 9} ${x} ${600 - c * 12} ${x} 476`; return <g key={i} fill="none" strokeWidth={9} strokeLinecap="round"><path d={d} stroke="#CFC9C2" /><path d={d} stroke={MAU[c]} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - on} opacity={on > 0 ? 1 : 0} /></g>; })}</svg>
        <Khi den={ba - 12}><Ng at={t10 + 4} x={1310} size={420} shirt={EMERALD} look="long" mood="neutral" moc={[[muoi + 8, "happy"]]} /></Khi>
        <Pop at={t10} kieu="moc" style={{ left: 114, top: DAT0 - 330 }}><Lon w={280} ma="rev_amt" chu={41} /></Pop>
        {Array.from({ length: 10 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5), on = ti(f, muoi + 4 + i * 2.4, 6); return <Pop key={i} at={t10 + 2 + i} kieu="xoay" style={{ left: 474 + c * 142, top: r ? 700 : 330 }}><svg width={130} height={136} viewBox="0 0 130 136" style={{ display: "block" }}><path d="M50 96 H80 L86 124 H44Z" fill="#94A3B8" /><rect x={30} y={120} width={70} height={12} rx={6} fill="#64748B" /><rect width={130} height={100} rx={12} fill="#44403C" /><rect x={9} y={9} width={112} height={82} rx={6} fill="#57534E" /><g opacity={on}><rect x={9} y={9} width={112} height={82} rx={6} fill="#fff" />{[34, 52, 44, 62].map((h, j) => <rect key={j} x={20 + j * 24} y={84 - h} width={17} height={h} rx={3} fill={MAU[(c + j) % 5]} />)}</g></svg></Pop>; })}
        <Pop at={ba - 10} kieu="moc" style={{ left: 1210, top: 232 }}><div style={{ position: "relative", width: 610, height: DAT0 - 226, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#FDBA74,#FEF3C7 62%)" }}><svg width={610} height={610} style={{ position: "absolute" }}><circle cx={470} cy={120} r={56} fill="#FEF9C3" /><path d="M0 440 Q160 380 330 430 T610 410 V610 H0Z" fill="#EBC07F" /><path d="M0 500 Q200 450 380 494 T610 480 V610 H0Z" fill="#D9A55C" /><g fill="#3F8F5B"><rect x={66} y={236} width={54} height={262} rx={27} /><path d="M66 400 H40 Q12 400 12 370 V332 a16 16 0 0 1 32 0 V364 H66Z M120 370 H142 V312 a16 16 0 0 1 32 0 V376 Q174 406 146 406 H120Z" /></g><path d="M98 262 V480" stroke="#1C1008" strokeWidth={9} strokeLinecap="round" opacity={0.15} /></svg>
          <div style={{ position: "absolute", left: 262, top: 262, transform: "rotate(-9deg)" }}><Lon w={196} ma="amt_x" chu={48} cu={1} /></div><svg width={610} height={610} style={{ position: "absolute" }}><path d="M210 520 Q340 452 500 500 Q560 520 610 516 V610 H180Z" fill="#D9A55C" />{(() => { const x = 660 - (f - ba) * 7.4; return <g transform={`translate(${x} ${470 - Math.abs(Math.sin((f - ba) / 6)) * 26}) rotate(${-(f - ba) * 9})`} fill="none" stroke="#8A5A2B" strokeWidth={5}>{[0, 36, 72, 108, 144].map((a) => <ellipse key={a} rx={46} ry={24} transform={`rotate(${a})`} />)}<circle r={46} /></g>; })()}</svg>
          <Pop at={w(b, 11, "năm")} kieu="moc" style={{ left: 0, right: 0, bottom: 18, textAlign: "center" }}><The size={56} c={C.bad}>3 năm bỏ quên</The></Pop></div></Pop>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Bịt mắt đoán, gửi thừa 3.300 tin, thiếu một tờ giấy dán ---------- */
/** chồng phiếu, mỗi tờ 100 dòng; day = mép dưới */
const Chong: React.FC<{ x: number; day: number; w: number; n: number; k: number; c: string; tu?: number; K: number }> = ({ x, day, w: W, n, k, c, tu = 0, K }) => { const m = Math.round((n / 100) * k), h = K * 100; return <svg width={W} height={(n / 100) * h + 4} style={{ position: "absolute", left: x, top: day - ((n + tu) / 100) * h, overflow: "visible" }}>{Array.from({ length: m }, (_, i) => <g key={i}><rect x={((i * 37) % 9) - 4} y={(n / 100 - i - 1) * h} width={W} height={h + 0.6} rx={1.5} fill={c} /><rect x={((i * 37) % 9) - 4} y={(n / 100 - i - 1) * h + h - 1.6} width={W} height={1.8} fill="#1C1008" opacity={0.28} /></g>)}{m > 0 && <rect x={W * 0.82} y={(n / 100 - m) * h} width={W * 0.18} height={m * h} fill="#1C1008" opacity={0.13} />}</svg>; };
const PhongBi: React.FC<{ w?: number; c?: string }> = ({ w: W = 120, c = "#FDE68A" }) => <svg width={W} height={W * 0.66} viewBox="0 0 120 80" style={{ display: "block", overflow: "visible" }}><rect width={120} height={80} rx={9} fill={c} /><path d="M4 76 L48 40 M116 76 L72 40" stroke="#1C1008" strokeWidth={4} opacity={0.16} /><path d="M4 6 L60 50 L116 6 Q112 0 104 0 H16 Q8 0 4 6Z" fill="#1C1008" opacity={0.14} /></svg>;
const Tu1: React.FC<{ ten: string; vien?: number }> = ({ ten, vien = 0 }) => <div style={{ position: "relative", width: 480, height: 580 }}><div style={{ position: "absolute", inset: -14, borderRadius: 34, background: EMERALD, opacity: 0.4 * vien }} /><svg width={480} height={580} style={{ position: "absolute", display: "block" }}><rect x={30} y={556} width={420} height={24} fill="#3F4A5A" /><rect width={480} height={562} rx={22} fill="#7C8CA3" /><path d="M400 0 H458 a22 22 0 0 1 22 22 V540 a22 22 0 0 1 -22 22 H400Z" fill="#1C1008" opacity={0.15} />{[0, 1, 2].map((i) => <g key={i}><rect x={28} y={26 + i * 176} width={424} height={160} rx={14} fill="#93A3B9" /><rect x={28} y={166 + i * 176} width={424} height={20} rx={10} fill="#1C1008" opacity={0.12} /><rect x={180} y={128 + i * 176} width={120} height={18} rx={9} fill="#3F4A5A" /></g>)}<rect x={74} y={42} width={332} height={78} rx={10} fill="#fff" /><text x={240} y={99} textAnchor="middle" style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.02em" }} fill={C.ink}>{ten}</text></svg></div>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), K = 0.05;
  const bit = ti(f, w(b, 1, "đoán") - 6, 8), vi = w(b, 4, "vì"), gop = muot(f, w(b, 4, "trùng") + 6, w(b, 4, "trùng") + 34, 0, 1), bam = w(b, 5, "bấm"), nhan = muot(f, bam, bam + 5, 0, 1) * (1 - muot(f, bam + 14, bam + 22, 0, 1));
  const gui = muot(f, bam + 14, t6 + 4, 0, 1), rung = [t7, w(b, 7, "hai"), w(b, 7, "ba")], giay = w(b, 9, "một");
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Không có <Acc>từ điển</Acc> thì sao?</>} steps={[[t1, <>Thì mình <Acc c={C.bad}>đoán</Acc></>]]} />
        <div style={{ position: "absolute", left: 0, top: 0 }}><Ng at={0} x={330} size={520} shirt={SKY} look="bob" mood="worried" chi={nhac(f, w(b, 1, "đoán") - 2)} /><svg width={520} height={520} viewBox="0 0 100 100" style={{ position: "absolute", left: 330, top: DAT0 - 520, overflow: "visible", opacity: bit }}><path d="M33 33.5 Q50 30.5 67 33.5 V42.5 Q50 45 33 42.5Z" fill={C.bad} /><path d="M33 39 Q50 42 67 39 V42.5 Q50 45 33 42.5Z" fill="#1C1008" opacity={0.18} /><path d="M33 36 L25 32 L26 38 Z M33 38 L24.5 41.5 L29 45Z" fill="#B91C1C" /></svg></div>
        {([["khach", C.acc], ["khach_2", EMERALD]] as const).map(([m, c], i) => <div key={m} style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-Math.abs(Math.sin((f + i * 11) / 11)) * 16}px)` }}><Pop at={4 + i * 5} kieu="moc" style={{ left: 1130 + i * 340, top: DAT0 - 366 }}><Lon w={310} ma={m} chu={38} c={c} /></Pop><Pop at={8 + i * 5} kieu="moc" style={{ left: 1130 + i * 340, top: 300, width: 310, textAlign: "center", ...TO(150, "#D97706") }}>?</Pop></div>)}
      </Phase>
      {/* hai chồng phiếu đúng tỷ lệ · người trùng số gộp lại */}
      <Phase from={t2} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Hai bảng <Acc>khách</Acc></>} steps={[[w(b, 4, "gộp") - 4, <>Mới: gộp người <Acc>trùng số</Acc></>], [t4, <>Bảng mới: <Acc c="#047857">5.100 dòng</Acc></>], [t3, <>Bảng cũ: <Acc c="#57534E">8.400 dòng</Acc></>]]} />
        {([["bảng cũ", 8400, "#B8B0A8", w(b, 3, "8.400"), "#57504A"], ["bảng mới", 5100, "#34D399", w(b, 4, "5.100"), "#047857"]] as const).map(([t, n, c, at, c2], i) => { const x = 130 + i * 430, k = muot(f, at - 8, at + 22, 0.06, 1); return <React.Fragment key={t}>
          <Pop at={t2 + i * 5} kieu="moc" style={{ left: x - 20, top: DAT0 - 72 }}><div style={{ width: 380, height: 72, borderRadius: "14px 14px 0 0", background: c2, textAlign: "center", paddingTop: 5, boxSizing: "border-box", ...TO(50, "#fff") }}>{t}</div></Pop>
          <div style={{ opacity: ti(f, t2 + i * 5 + 4) }}><Chong x={x + 10} day={DAT0 - 72} w={320} n={n} k={k} c={c} K={K} /></div>
          <Chu at={at + 2} x={x + 170} y={DAT0 - 72 - n * K - 104} w={400} size={88} c={i ? "#047857" : "#57504A"}>{i ? "5.100" : "8.400"}</Chu></React.Fragment>; })}
        <Khi den={vi - 2}><Ng at={t2 + 3} x={1210} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[t3, "blank"], [t4, "worried"]]} /></Khi>
        {[0, 2, 1].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${(1 - i) * 256 * gop}px)`, opacity: i === 1 ? 1 : 1 - muot(gop, 0.82, 1, 0, 1) }}><Ng at={vi + i * 4} x={990 + i * 256} size={300} shirt={ROSE} look="bun" mood="neutral" moc={i === 1 ? [[w(b, 4, "trùng") + 30, "happy"]] : []} /></div>)}
        <Pop at={w(b, 4, "gộp")} kieu="moc" style={{ left: 996, top: 330, width: 806 }}><div style={{ textAlign: "center" }}><The size={56} c={C.acc}>cùng số điện thoại</The></div></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 4, "gộp") + 4) }}><path d={`M1396 430 V462 M${1140 + 256 * gop} 516 V478 Q${1140 + 256 * gop} 462 ${Math.min(1396, 1156 + 256 * gop)} 462 H${Math.max(1396, 1636 - 256 * gop)} Q${1652 - 256 * gop} 462 ${1652 - 256 * gop} 478 V516 M1396 462 V516`} stroke={C.acc} strokeWidth={9} fill="none" strokeLinecap="round" /></svg>
        <Note top={862}>số minh hoạ · mỗi tờ phiếu 100 dòng, hai chồng vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* bấm gửi từ chồng cũ */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Đoán nhầm <Acc c={C.bad}>bảng cũ</Acc></>} steps={[[t6, <>Gửi thừa <Acc c={C.bad}>3.300 tin</Acc></>], [bam - 4, <>…rồi bấm <Acc>gửi khuyến mãi</Acc></>]]} />
        <Pop at={t5} kieu="moc" style={{ left: 100, top: DAT0 - 72 }}><div style={{ width: 270, height: 72, borderRadius: "14px 14px 0 0", background: "#57504A", textAlign: "center", paddingTop: 5, boxSizing: "border-box", ...TO(50, "#fff") }}>bảng cũ</div></Pop>
        <div style={{ opacity: ti(f, t5 + 2) }}><Chong x={120} day={DAT0 - 72} w={230} n={8400} k={1 - 0.94 * gui} c="#B8B0A8" K={K} /></div>
        <Ng at={t5} x={400} size={370} shirt={SKY} look="bob" mood="happy" moc={[[t6, "worried"]]} chi={nhac(f, bam - 12, bam + 16)} z={2} />
        <Pop at={t5 + 3} kieu="moc" style={{ left: 880, top: 400 }}><svg width={310} height={436} style={{ display: "block", overflow: "visible" }}><rect x={40} y={386} width={60} height={50} fill="#4C1D95" /><rect x={210} y={386} width={60} height={50} fill="#4C1D95" /><path d="M0 110 Q0 0 110 0 H200 Q310 0 310 110 V376 Q310 398 288 398 H22 Q0 398 0 376Z" fill={C.acc} /><path d="M244 8 Q310 30 310 110 V376 Q310 398 288 398 H244Z" fill="#1C1008" opacity={0.17} /><path d="M26 110 Q28 28 110 24" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.45} /><rect x={150} y={54} width={170} height={36} rx={18} fill="#2E1065" /><rect x={24} y={186 + 14} width={246} height={150} rx={24} fill="#4C1D95" /><rect x={24} y={176 + 20 * nhan} width={246} height={146} rx={24} fill="#F43F5E" /><rect x={24} y={296 + 20 * nhan} width={246} height={26} rx={13} fill="#1C1008" opacity={0.18} /><text x={147} y={274 + 20 * nhan} textAnchor="middle" style={{ font: `800 88px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">GỬI</text></svg></Pop>
        {Array.from({ length: 13 }, (_, i) => { const a = bam + 8 + i * 3.4, k = muot(f, a, a + 20, 0, 1); return f < a || k >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, a, 3) * muot(k, 0.88, 1, 1, 0), transform: `translate(${1150 + 200 * k}px, ${440 + (DAT0 - 60 - 420 * (i / 13) - 440 - 40) * k - Math.sin(k * Math.PI) * 130}px) rotate(${k * 30 - 15}deg)` }}><PhongBi w={116} c={i % 2 ? "#FDE68A" : "#FBCFE8"} /></div>; })}
        <Chong x={1290} day={DAT0} w={230} n={5100} k={Math.min(1, gui * (8400 / 5100))} c="#34D399" K={K} /><Chong x={1290} day={DAT0} w={230} n={3300} tu={5100} k={Math.max(0, (gui * 8400 - 5100) / 3300)} c={pha(f, t6 - 4, "#34D399", "#EF4444")} K={K} />
        <Chu at={bam + 40} x={1550} y={660} w={280} size={72} trai c="#047857">5.100<div style={{ ...TO(46, C.ink2) }}>vừa đủ</div></Chu>
        <Chu at={t6 + 2} x={1550} y={424} w={290} size={92} trai c={C.bad}>3.300<div style={{ ...TO(50, C.bad) }}>tin thừa</div></Chu>
        <Note top={862}>số minh hoạ · chồng tin vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* một khách nhận ba lần */}
      <Phase from={t7} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Có người nhận <Acc c={C.bad}>hai, ba lần</Acc></>} />
        <Ng at={t7} x={290} size={500} shirt={ROSE} look="bun" mood="neutral" moc={[[rung[1], "blank"], [rung[2] + 2, "worried"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${rung.reduce((a, r) => a + (f > r ? Math.sin((f - r) * 1.4) * 9 * Math.exp(-(f - r) / 7) : 0), 0)}px)` }}><Pop at={t7} kieu="moc" style={{ left: 1040, top: 232 }}><svg width={440} height={604} style={{ display: "block" }}><rect width={440} height={604} rx={52} fill="#292524" /><rect x={18} y={18} width={404} height={568} rx={38} fill="#C7D2FE" /><rect x={150} y={32} width={140} height={22} rx={11} fill="#292524" /></svg></Pop>
          {rung.map((r, i) => <Pop key={i} at={r + (i ? 0 : 4)} kieu="xoay" style={{ left: 960, top: 306 + i * 168 }}><div style={{ width: 600, height: 146, borderRadius: 30, background: "#fff", boxShadow: "0 14px 30px -12px rgba(28,16,8,.5)", display: "flex", alignItems: "center", gap: 28, padding: "0 32px", boxSizing: "border-box" }}><PhongBi w={120} c={i ? "#FCA5A5" : "#FDE68A"} /><span style={TO(58)}>Tặng mã 10%</span></div></Pop>)}</div>
      </Phase>
      {/* hai cái tủ y như nhau, thiếu một tờ dán */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Không ai <Acc>làm ẩu</Acc> cả</>} steps={[[s(b, 9), <>Chỉ thiếu <Acc>một dòng ghi chú</Acc></>]]} />
        <Pop at={t8} kieu="moc" style={{ left: 130, top: DAT0 - 580 }}><Tu1 ten="khach" /></Pop><Pop at={t8 + 4} kieu="moc" style={{ left: 1310, top: DAT0 - 580 }}><Tu1 ten="khach_2" vien={ti(f, w(b, 9, "xài"), 14)} /></Pop>
        <Ng at={t8 + 2} x={760} size={420} shirt={SKY} look="bob" mood="neutral" moc={[[t8 + 14, "worried"], [w(b, 9, "xài"), "happy"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, giay - 4, 5), transform: `translate(${muot(f, giay - 4, giay + 18, 560, 150)}px, ${muot(f, giay - 4, giay + 18, 232, 420)}px) rotate(${muot(f, giay - 4, giay + 18, 14, -4)}deg)` }}><div style={{ position: "relative", width: 430, height: 270, background: "#FEF08A", boxShadow: "inset 0 -20px 0 rgba(28,16,8,.05), 0 18px 34px -14px rgba(28,16,8,.55)", padding: "34px 34px", boxSizing: "border-box" }}><div style={{ position: "absolute", left: 145, top: -20, width: 140, height: 40, background: "#fff", opacity: 0.65 }} /><Pop at={w(b, 9, "bảng")} style={{ position: "relative", whiteSpace: "nowrap", marginTop: 10, ...TO(58) }}>Bảng này cũ.</Pop><Pop at={w(b, 9, "xài")} style={{ position: "relative", whiteSpace: "nowrap", ...TO(58, "#047857") }}>Xài bảng mới</Pop></div></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4 }}><path d="M640 400 Q960 210 1270 380" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, w(b, 9, "xài") + 4, w(b, 9, "xài") + 24, 1, 0)} opacity={ti(f, w(b, 9, "xài") + 4, 4)} stroke={EMERALD} strokeWidth={16} strokeLinecap="round" fill="none" /><path d="M1216 384 L1280 388 L1262 326" stroke={EMERALD} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={ti(f, w(b, 9, "xài") + 22, 5)} /></svg>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Một cái sheet bốn cột · mười lon · chép vào sách · chậu cây có người chăm ---------- */
const COT = [246, 446, 214, 294], DAUCOT = ["tên", "nghĩa", "ai giữ", "sửa lần cuối"];
/** bảng tính trên màn hình: moc(k) mốc hiện cột k, hang(i) mốc hiện dòng i */
const BangTinh: React.FC<{ moc: (k: number) => number; dong: React.ReactNode[][]; hang: (i: number) => number; n?: number }> = ({ moc, dong, hang, n = 4 }) => <div style={{ position: "relative", width: 1200, height: 100 + n * 92, background: "#fff" }}>{DAUCOT.map((h, k) => { const x = COT.slice(0, k).reduce((a, q) => a + q, 0); return <React.Fragment key={h}><div style={{ position: "absolute", left: x, top: 0, width: COT[k], height: "100%", boxSizing: "border-box", borderRight: k < 3 ? "4px solid #E7E5E4" : undefined }} /><Pop at={moc(k)} kieu="moc" style={{ left: x, top: 0, width: COT[k] - 4, height: 100 }}><div style={{ height: 100, background: "#10B981", display: "grid", placeItems: "center", whiteSpace: "nowrap", ...TO(48, "#fff") }}>{h}</div></Pop></React.Fragment>; })}
  {Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 100 + i * 92, height: 4, background: "#E7E5E4" }} />)}
  {dong.map((r, i) => r.map((v, k) => <Pop key={`${i}${k}`} at={hang(i) + k * 3} kieu="quet" style={{ left: COT.slice(0, k).reduce((a, q) => a + q, 0) + 20, top: 118 + i * 92, whiteSpace: "nowrap", ...TO(k ? 44 : 46, k ? C.ink2 : C.ink) }}>{v}</Pop>))}</div>;
const ManHinh: React.FC<{ children: React.ReactNode; h: number }> = ({ children, h }) => <div style={{ position: "relative", width: 1240 }}><div style={{ background: "#292524", borderRadius: 26, padding: 20, height: h + 40, boxSizing: "border-box" }}><div style={{ height: h, overflow: "hidden", borderRadius: 10, background: "#fff" }}>{children}</div></div></div>;
const Cay1: React.FC<{ heo: number }> = ({ heo }) => { const f = useCurrentFrame(), g = Math.sin(f / 24) * 1.4 * (1 - heo), la = (x: number, y: number, r: number, S = 1) => <g transform={`translate(${x} ${y}) rotate(${r + (r > 0 ? 62 : -62) * heo + g}) scale(${S})`}><path d="M0 0 Q34 -34 0 -104 Q-34 -34 0 0Z" fill={mau} /><path d="M0 0 Q34 -34 0 -104 Q8 -40 0 0Z" fill="#1C1008" opacity={0.14} /><path d="M0 -8 V-84" stroke="#fff" strokeWidth={3} opacity={0.4} /></g>, mau = `color-mix(in srgb, #B08D57 ${Math.round(heo * 100)}%, #22A55E)`; const tx = 130 + 56 * heo + g * 2, ty = 34 + 86 * heo; return <svg width={260} height={250} style={{ display: "block", overflow: "visible" }}><path d={`M130 250 Q128 ${140 + 10 * heo} ${tx} ${ty}`} stroke={mau} strokeWidth={13} strokeLinecap="round" fill="none" />{la(130, 206, -58, 0.95)}{la(130, 190, 58, 0.95)}{la(129 + 10 * heo, 140 + 14 * heo, -46)}{la(130 + 12 * heo, 124 + 16 * heo, 48)}<g transform={`translate(${tx} ${ty}) rotate(${110 * heo + g * 2})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-25} rx={15} ry={24} transform={`rotate(${a}) scale(${1 - 0.35 * heo})`} fill={`color-mix(in srgb, #A8A29E ${Math.round(heo * 85)}%, #F472B6)`} />)}<circle r={15} fill="#FBBF24" /></g></svg>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8);
  const xe = muot(f, t1 - 4, t1 + 20, 0, 1200), chep = w(b, 5, "chép"), cp = muot(f, chep, chep + 26, 0, 1), sau = w(b, 7, "ba"), doi = w(b, 7, "nghĩa"), ten = w(b, 8, "tên");
  const heo = muot(f, doi, doi + 40, 0, 1) * (1 - muot(f, ten + 8, ten + 40, 0, 1)), chon = (i: number) => (i * 53 + 17) % 240 < 10;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Khoan <Acc c={C.bad}>mua phần mềm</Acc></>} steps={[[w(b, 1, "bốn") - 4, <>…với <Acc>bốn cột</Acc></>], [t1, <>Mở <Acc c="#047857">một cái sheet</Acc></>]]} />
        <Ng at={0} x={96} size={420} shirt={SKY} look="bob" mood="neutral" moc={[[t1 + 8, "happy"]]} raise={nhac(f, w(b, 0, "khoan") - 4, t1)} z={3} />
        <Khi den={t1 + 22}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${xe}px)` }}><Pop at={2} kieu="moc" style={{ left: 860, top: 232 }}><svg width={680} height={604} style={{ display: "block", overflow: "visible" }}><rect x={210} y={4} width={360} height={330} rx={16} fill={C.acc} /><path d="M490 4 H554 a16 16 0 0 1 16 16 V334 H490Z" fill="#1C1008" opacity={0.2} /><rect x={236} y={76} width={236} height={160} rx={16} fill="#fff" /><text x={354} y={144} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>phần</text><text x={354} y={208} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>mềm</text><path d="M240 28 H440" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.4} /><path d="M20 150 H100 L190 480 H600" stroke="#57504A" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M126 220 H660 L610 420 H180Z" fill="#94A3B8" opacity={0.9} /><path d="M150 290 H640 M166 356 H626 M250 222 L276 418 M370 222 L378 418 M490 222 L482 418 M600 222 L574 418" stroke="#fff" strokeWidth={7} opacity={0.55} />{[250, 540].map((x) => <g key={x} transform={`translate(${x} 556)`}><circle r={46} fill="#292524" /><circle r={22} fill="#D6D3D1" /><path d="M-20 0 H20 M0 -20 V20" stroke="#78716C" strokeWidth={6} transform={`rotate(${(xe / 46) * 57.3})`} /></g>)}<path d="M250 500 V540 M540 484 V540" stroke="#57504A" strokeWidth={16} /></svg></Pop></div></Khi>
        <Khi tu={t1 + 4}><Pop at={t1 + 4} kieu="moc" style={{ left: 560, top: 256 }}><div style={{ position: "relative" }}><svg width={1240} height={580} style={{ position: "absolute", left: 0, top: 0 }}><path d="M540 480 H700 L720 562 H520Z" fill="#94A3B8" /><rect x={440} y={554} width={360} height={26} rx={12} fill="#64748B" /></svg><ManHinh h={468}><BangTinh moc={(k) => w(b, 1, ["tên", "nghĩa", "ai", "sửa"][k])} hang={(i) => w(b, 1, "cuối") - 6 + i * 6} dong={[["Doanh thu", "đã trừ giảm, hoàn", "chị Thu", "03/11"], ["Khách mới", "mua lần đầu", "anh Bảo", "03/11"], ["Đơn huỷ", "huỷ trước khi giao", "chị Mai", "04/11"]]} /></ManHinh></div></Pop></Khi>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
      {/* tường lon, nhặt đúng mười */}
      <Phase from={t2} to={t4 - 2}>
        <Dau0 at={t2} size={88} base={<>Đừng ghi <Acc c={C.bad}>hết mấy trăm cột</Acc></>} steps={[[t3, <>Ghi <Acc>mười con số</Acc> hay bị hỏi</>]]} />
        <Dat y={DAT0} />
        <Pop at={t2} kieu="moc" style={{ left: 1200, top: 238 }}><svg width={620} height={598} style={{ display: "block", overflow: "visible" }}><rect x={6} y={70} width={24} height={528} fill="#8A5A34" /><rect x={590} y={70} width={24} height={528} fill="#8A5A34" /><rect x={30} y={70} width={560} height={300} fill="#F3E7D2" />{[1, 2].map((r) => <rect key={r} x={6} y={70 + r * 148} width={608} height={16} rx={4} fill="#A8703A" />)}</svg></Pop>
        <Pop at={t2} kieu="moc" style={{ left: 1200, top: 238, zIndex: 4, width: 620, height: 82 }}><div style={{ height: 82, borderRadius: 14, background: "#A8703A", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.14)", textAlign: "center", paddingTop: 8, boxSizing: "border-box", ...TO(50, "#fff") }}>hay bị hỏi nhất</div></Pop>
        {(() => { let d = 0; return Array.from({ length: 240 }, (_, i) => { const x = 112 + (i % 24) * 43, y = 236 + Math.floor(i / 24) * 60, hot = chon(i), j = hot ? d++ : 0, a = t3 + 6 + j * 4, k = hot ? muot(f, a, a + 22, 0, 1) : 0, X = 1246 + (j % 5) * 110, Y = 238 + 70 + Math.floor(j / 5) * 148 + 24, S = 1 + 1.55 * k; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: hot ? 3 : undefined, transformOrigin: "0 0", transform: `translate(${x + (X - x) * k}px, ${y + (Y - y) * k - Math.sin(k * Math.PI) * 50}px) scale(${S})`, opacity: ti(f, t2 + (i % 24) * 0.5, 6) * (hot ? 1 : 1 - 0.55 * ti(f, t3, 14)) }}><svg width={38} height={50} style={{ display: "block" }}><path d="M1 6 V43 A18 5 0 0 0 37 43 V6Z" fill="#C3CBD6" /><path d="M1 13 A18 4 0 0 0 37 13 V36 A18 4 0 0 1 1 36Z" fill={hot ? pha(f, t3, "#A8A29E", C.acc) : "#A8A29E"} /><path d="M29 8 L37 6 V43 L29 47Z" fill="#1C1008" opacity={0.18} /><ellipse cx={19} cy={6} rx={18} ry={5} fill="#E8ECF1" /></svg></div>; }); })()}
        <Ng at={t2 + 3} x={1396} y={DAT0 - 230} size={230} shirt={SKY} look="bob" mood="worried" moc={[[t3 + 20, "happy"]]} />
        <Note top={862}>mỗi lon một cột dữ liệu · minh hoạ</Note>
      </Phase>
      {/* trả lời xong chép luôn */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<><Acc>Mẹo</Acc> nhỏ</>} steps={[[chep - 4, <>…<Acc>chép luôn</Acc> vào sheet</>], [w(b, 5, "trả") - 2, <>Trả lời xong…</>], [t5, <>Có người hỏi <Acc>cột này là gì</Acc></>]]} />
        <Pop at={t4} kieu="moc" style={{ left: 540, top: 470 }}><SachMo w={840} h={366} trai={<div style={{ paddingTop: 14, ...TO(56) }}>rev_amt<div style={{ marginTop: 70, color: C.acc, opacity: ti(f, chep + 20) }}>rev_net</div></div>} phai={<div style={{ paddingTop: 16, ...TO(44, C.ink2) }}>đã trừ giảm giá, trừ hoàn</div>} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - ti(f, w(b, 5, "trả") - 4) }}><Pop at={t4} kieu="moc" style={{ left: 850, top: 222 }}><Den size={220} /></Pop></div>
        <Ng at={t4} x={110} size={370} shirt={EMERALD} look="long" mood="neutral" moc={[[w(b, 5, "trả") + 14, "happy"]]} /><Ng at={t4 + 3} x={1440} size={370} shirt={SKY} look="bob" mood="happy" />
        <Bong at={w(b, 5, "hỏi") - 6} x={126} y={308} size={54}>rev_net là gì?</Bong>
        <Bong at={w(b, 5, "trả")} x={1410} y={280} size={54} duoi="phai">Doanh thu<br />trừ phí sàn</Bong>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, chep, 5), transform: `translate(${1448 + (994 - 1448) * cp}px, ${304 + (642 - 304) * cp - Math.sin(cp * Math.PI) * 30}px)` }}><div style={{ whiteSpace: "nowrap", transformOrigin: "0 0", transform: `scale(${1.227 - 0.227 * cp})`, ...TO(44, C.acc) }}>doanh thu<br />trừ phí sàn</div></div>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
      {/* mỗi dòng là một chậu cây: không ai chăm thì héo */}
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Viết thì <Acc c="#047857">dễ</Acc></>} steps={[[t8, <>Mỗi dòng phải có <Acc>tên một người</Acc></>], [w(b, 7, "mà"), <>…mà <Acc c={C.bad}>sheet thì chưa</Acc></>], [doi - 3, <>Nghĩa <Acc c={C.bad}>đổi rồi</Acc>…</>], [t7, <>Khó là <Acc>ba tháng sau</Acc></>]]} />
        {([["doanh thu", "chị Thu", "bun", ROSE], ["khách mới", "anh Bảo", "short", AMBER], ["đơn huỷ", "chị Mai", "long", EMERALD]] as const).map(([d, p, l, c], i) => { const x = 130 + i * 520; return <React.Fragment key={d}>
          <Pop at={t6 + i * 4} kieu="moc" style={{ left: x + 20, top: 372 }}><Cay1 heo={heo} /></Pop>
          <Pop at={t6 + i * 4} kieu="moc" style={{ left: x, top: 604 }}><svg width={300} height={232} style={{ display: "block", overflow: "visible" }}><path d="M22 40 H278 L248 222 Q246 232 236 232 H64 Q54 232 52 222Z" fill="#C2693B" /><path d="M214 40 H278 L248 222 Q246 232 236 232 H204Z" fill="#1C1008" opacity={0.16} /><rect x={4} y={6} width={292} height={46} rx={12} fill="#D9804F" /><rect x={20} y={14} width={190} height={8} rx={4} fill="#fff" opacity={0.35} /></svg></Pop>
          <Pop at={t6 + 4 + i * 4} kieu="moc" style={{ left: x, top: 668, width: 300, textAlign: "center" }}><The size={48}>{d}</The></Pop>
          <Pop at={ten - 4 + i * 6} kieu="xoay" style={{ left: x, top: 750, width: 300, textAlign: "center" }}><The size={48} c="#fff" bg={C.acc}>{p}</The></Pop>
          <Ng at={ten - 2 + i * 6} x={x + 276} size={244} shirt={c} look={l} mood="happy" /></React.Fragment>; })}
        <Khi den={ten - 4}><Ng at={t6 + 6} x={1510} size={330} shirt={SKY} look="bob" mood="happy" moc={[[doi + 6, "worried"]]} /></Khi>
        <div style={{ opacity: 1 - ti(f, t8 - 4) }}><Pop at={t7} kieu="treo" style={{ left: 1600, top: 236 }}><div style={{ width: 216, height: 220, borderRadius: 24, background: "#fff", boxShadow: "0 16px 34px -14px rgba(28,16,8,.45)", overflow: "hidden", textAlign: "center" }}><div style={{ height: 76, background: C.bad, paddingTop: 6, boxSizing: "border-box", ...TO(48, "#fff") }}>tháng</div><div style={{ position: "relative", height: 144 }}>{[1, 2, 3].map((n, i) => <div key={n} style={{ position: "absolute", inset: 0, paddingTop: 4, ...TO(108), opacity: (i ? ti(f, sau - 8 + i * 9, 7) : 1) * (i < 2 ? 1 - ti(f, sau + 1 + i * 9, 7) : 1) }}>+{n}</div>)}</div></div></Pop></div>
        <Note top={862}>ví dụ minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const O: React.FC<{ t: string; children: React.ReactNode; h?: number }> = ({ t, children, h = 92 }) => <div style={{ marginBottom: 26 }}><div style={{ font: `600 32px ${FONT}`, color: C.ink3, marginBottom: 10 }}>{t}</div><div style={{ minHeight: h, boxSizing: "border-box", border: `2px solid ${C.line}`, borderRadius: 18, padding: "14px 26px", display: "flex", alignItems: "center", gap: 16, font: `600 40px ${FONT}` }}>{children}</div></div>;
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t5 = s(b, 5), t7 = s(b, 7), full = "Tiền hàng, đã trừ giảm giá";
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Metrics"><div style={{ padding: 44, height: 560, boxSizing: "border-box" }}>
          <O t="Tên chỉ số">Doanh thu</O>
          <Pop at={w(b, 1, "mô")} style={{ position: "relative" }}><O t="Mô tả">{full.slice(0, Math.max(0, Math.floor((f - w(b, 2, "tiền")) * 0.7)))}</O></Pop>
          <Pop at={w(b, 1, "tên")} style={{ position: "relative" }}><O t="Tên gọi khác">{([["doanh số", w(b, 3, "doanh")], ["tiền bán hàng", w(b, 3, "tiền")]] as [string, number][]).map(([t, at]) => <Pop key={t} at={at} style={{ position: "relative" }}><Tag size={36}>{t}</Tag></Pop>)}</O></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={755}>màn hình minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Pop at={t4} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 44, height: 560, boxSizing: "border-box" }}>
          <Pop at={t4} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh số tháng 11 bao nhiêu?</UserBubble></Pop>
          <Pop at={w(b, 4, "trợ")} style={{ position: "relative", marginTop: 40, font: `800 110px/1 ${DISPLAY}`, letterSpacing: "-.04em" }}>412 triệu</Pop>
          <Pop at={w(b, 4, "đọc")} style={{ position: "relative", marginTop: 40, background: C.accSoft, borderRadius: 20, padding: "26px 34px", font: `600 40px/1.35 ${FONT}`, color: C.accInk }}><b>Doanh thu</b> = tiền hàng, đã trừ giảm giá</Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={755}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Mid at={t5} top={120} size={54}>Bài phỏng vấn <Acc>ba vòng</Acc></Mid>
        {([["1", "Ai đọc, theo kỳ nào"], ["2", "Chỉ số nào quan trọng"], ["3", "Cột nào hay nhầm"]] as [string, string][]).map(([n, t], i) => <Pop key={n} at={w(b, 5, "phỏng") + i * 7} style={{ left: 210 + i * 510, top: 250, width: 480 }}><Card style={{ padding: 36, height: 300, boxSizing: "border-box" }}><div style={{ font: `800 90px/1 ${DISPLAY}`, color: C.acc }}>{n}</div><div style={{ font: `700 42px/1.25 ${FONT}`, marginTop: 24 }}>{t}</div></Card></Pop>)}
        {([["nó hỏi", w(b, 6, "nó"), "#F5F5F4", C.ink], ["bạn trả lời", w(b, 6, "bạn"), "#F5F5F4", C.ink], ["người phụ trách duyệt", w(b, 6, "người"), "#FEF3C7", "#92400E"], ["áp dụng", w(b, 6, "áp"), "#ECFDF5", "#047857"]] as [string, number, string, string][]).map(([t, at, bg, c], i) => <Pop key={t} at={at} style={{ left: [210, 520, 910, 1500][i], top: 610 }}><Tag color={c} bg={bg} size={44}>{t}</Tag></Pop>)}
        {[[435, 1], [825, 2], [1434, 3]].map(([x, i]) => <Pop key={i} at={w(b, 6, ["", "bạn", "người", "áp"][i])} style={{ left: x, top: 608, font: `700 50px ${FONT}`, color: C.ink3 }}>→</Pop>)}
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 40 }}><Person size={320} shirt={ROSE} look="bun" mood="neutral" /><Person size={320} shirt={C.acc} look="glasses" mood="happy" /><Person size={320} shirt={EMERALD} look="short" mood="neutral" /></Pop><Pop at={w(b, 7, "người")} style={{ left: 0, right: 0, top: 580, textAlign: "center", font: `800 80px ${DISPLAY}`, letterSpacing: "-.04em" }}>Nghĩa đúng, từ <Acc>người trong công ty</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05. Tối nay hỏi thử một câu ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), doc = w(b, 1, "đọc"), mo = muot(f, t2 + 2, t2 + 22, 0.04, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Tối nay <Acc>hỏi thử một câu</Acc></>} steps={[[w(b, 1, "mình") - 3, <>…mình <Acc c={C.bad}>còn đọc được số</Acc> không?</>], [t1, <>Người rành nhất <Acc>nghỉ ngày mai</Acc></>]]} />
        <Pop at={0} kieu="xoay" style={{ left: 110, top: 240 }}><svg width={600} height={430} style={{ display: "block" }}><defs><clipPath id="cuaSo"><rect width={600} height={430} rx={18} /></clipPath></defs><g clipPath="url(#cuaSo)"><rect width={600} height={430} fill="#1E2A52" /><path d="M452 60 A62 62 0 1 0 512 150 A50 50 0 1 1 452 60Z" fill="#FDE68A" />{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(i * 137) % 580 + 10} cy={(i * 71) % 240 + 14} r={3 + (i % 3)} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 11 + i * 2)} />)}<path d="M0 330 H70 V270 H150 V350 H220 V240 H300 V320 H380 V280 H470 V350 H540 V300 H600 V430 H0Z" fill="#111A38" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={26 + i * 66} y={352 + (i % 2) * 24} width={16} height={18} fill="#FDE68A" opacity={0.8} />)}</g><path d="M300 0 V430 M0 215 H600" stroke="#B98350" strokeWidth={16} /><rect x={10} y={10} width={580} height={410} rx={14} fill="none" stroke="#B98350" strokeWidth={20} /></svg></Pop>
        <Ng at={2} x={220} size={390} shirt={SKY} look="bob" mood="neutral" moc={[[doc, "worried"]]} />
        {/* bong bóng nghĩ: anh Minh nằm biển */}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 8) }}><circle cx={588} cy={520} r={12} fill="#BFE3F5" /><circle cx={650} cy={478} r={20} fill="#BFE3F5" /><circle cx={742} cy={430} r={32} fill="#BFE3F5" /></svg>
        <Pop at={6} kieu="xoay" style={{ left: 790, top: 226 }}><div style={{ position: "relative", width: 1020, height: 350, borderRadius: 150, overflow: "hidden", background: "#BFE3F5" }}><svg width={1020} height={350} style={{ position: "absolute" }}><g opacity={ti(f, t1)}><circle cx={820} cy={84} r={46} fill="#FBBF24" /><path d={`M0 206 Q130 ${194 + Math.sin(f / 9) * 6} 260 206 T520 206 T780 206 T1020 206 V350 H0Z`} fill="#38BDF8" /><path d="M0 262 Q300 226 620 262 T1020 250 V350 H0Z" fill="#FBE3AE" /></g><g opacity={ti(f, t1)} transform={`rotate(${Math.sin(f / 20) * 2} 250 290)`}><path d="M236 300 Q262 200 236 110" stroke="#A8703A" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M236 112 Q140 60 90 130 Q160 96 236 112 Q150 110 130 190 Q180 130 236 112 Q320 50 384 116 Q310 92 236 112 Q320 112 340 186 Q290 130 236 112Z" fill="#22A55E" /></g><text x={510} y={206} textAnchor="middle" opacity={1 - ti(f, t1 - 6)} style={{ font: `800 190px ${DISPLAY}` }} fill="#fff">?</text></svg>
          <div style={{ position: "absolute", left: 432, top: 92 }}><Pop at={t1 + 2} kieu="moc" style={{ left: 0, top: 0 }}><Person size={236} shirt={C.acc} look="glasses" mood="happy" /></Pop></div>
          <Pop at={w(b, 1, "nghỉ")} kieu="moc" style={{ left: 654, top: 262, width: 260 }}><The size={50} c={C.bad}>nghỉ phép</The></Pop></div></Pop>
        {["rev_amt", "status", "flg_2", "type_b"].map((m, i) => <Pop key={m} at={4 + i * 3} kieu="moc" style={{ left: 800 + i * 256, top: DAT0 - 238 }}><div style={{ position: "relative" }}><Lon w={200} ma={m} chu={41} c={MAU[i]} /><div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, doc + i * 5, 10) }}><Lon w={200} ma="?" chu={96} c="#78716C" /></div></div></Pop>)}
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Ngập ngừng? <Acc c="#047857">Mở sheet ra</Acc></>} steps={[[t3, <>Viết <Acc>dòng đầu tiên</Acc></>]]} />
        <Ng at={t2} x={96} size={430} shirt={SKY} look="bob" mood="worried" moc={[[t3 + 4, "happy"]]} z={2} />
        <div style={{ position: "absolute", left: 560, top: 236, opacity: ti(f, t2), transformOrigin: "50% 100%", transform: `scaleY(${mo})` }}><ManHinh h={500}><BangTinh moc={(k) => t2 + 8 + k * 3} hang={() => 0} dong={[]} />{["Doanh thu", "đã trừ giảm, hoàn"].map((t, k) => { const a = t3 + (k ? 14 : 0), n = Math.round(muot(f, a, a + (k ? 22 : 13), 0, t.length)); return <div key={t} style={{ position: "absolute", left: (k ? COT[0] : 0) + 40, top: 138, whiteSpace: "nowrap", ...TO(k ? 44 : 46, C.acc) }}>{t.slice(0, n)}{f >= a && f < a + (k ? 60 : 14) && <span style={{ display: "inline-block", width: 5, height: 44, marginLeft: 4, verticalAlign: -6, background: C.acc }} />}</div>; })}</ManHinh></div>
        <Pop at={t2} kieu="moc" style={{ left: 500, top: 776 }}><svg width={1330} height={60} viewBox="0 0 1400 60" preserveAspectRatio="none" style={{ display: "block" }}><path d="M40 0 H1360 L1400 44 Q1400 60 1380 60 H20 Q0 60 0 44Z" fill="#94A3B8" /><path d="M0 40 H1400 Q1400 60 1380 60 H20 Q0 60 0 44Z" fill="#1C1008" opacity={0.2} /><rect x={560} y={6} width={280} height={14} rx={7} fill="#64748B" /></svg></Pop>
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Trong đầu một người" },
  "02": { S: B02, tag: "Năm câu" },
  "03": { S: B03, tag: "Đoán nhầm bảng" },
  "04": { S: B04, tag: "Bắt đầu nhỏ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TUDIEN = LV.total;
export const LongTuDien = LV.Video;
