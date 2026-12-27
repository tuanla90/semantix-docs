import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, EMERALD, ROSE, SLATE, Phase, Pop, Acc, Tag, Mid, Note, Strike,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Cay, XeTai } from "./hinh";
import { Roi, Bong, Dau, Dat, Coi } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, Ro, Mac } from "./canh";
import TJ from "../../videos/schema-linking/timings.json";
import BJ from "../../videos/schema-linking/beats.json";
import { ti, pha, Khi } from "./mem";

/* BẢN DÀI "Ba chị Hà" (slug schema-linking). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: gmv 125 (gồm 15 đơn huỷ), total 110 (chưa trừ 10 giảm giá), rev_amt 100. Đơn thành công 45 + 30 + 25 = 100.
   Khách Hà Nội: 40 đơn người mua ở Hà Nội, 55 đơn giao tới Hà Nội.
   Ẩn dụ: danh bạ là cuốn sách dựng hình, cột là ngăn kéo trong tủ, nối chữ với cột là cắm phích vào ổ. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "schema-linking");
([
  ["bốn mươi bảng", "40 bảng"], ["một trăm hai mươi lăm triệu", "125 triệu"], ["một trăm mười", "110"], ["một trăm", "100"],
  ["Bốn mươi lăm đơn", "45 đơn"], ["ba mươi đơn", "30 đơn"], ["hai mươi lăm đơn", "25 đơn"],
] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DO = C.bad, XANH = "#047857", MONO = "ui-monospace, 'DejaVu Sans Mono', monospace", TOI = "#1C1008", BAN = { shirt: EMERALD, look: "glasses" as const };
const kep = (v: number) => Math.min(1, Math.max(0, v));

/* ---------- đồ dùng riêng của bài ---------- */
/** vật nặng trượt vào từ mép phải rồi dừng êm */
const Vao: React.FC<{ at: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = kep((f - at + 1) / 20); return <div style={{ position: "absolute", ...style, transform: `translateX(${1300 * (1 - k) ** 3}px)`, opacity: ti(f, at - 1, 4) }}>{children}</div>; };
type H = { n: string; sua: string; look: "bob" | "long" | "bun"; c: string };
const HA: H[] = [{ n: "Hà KT", sua: "Hà kế toán", look: "bob", c: SKY }, { n: "Hà 2", sua: "Hà giao hàng", look: "bun", c: AMBER }, { n: "Hà cũ", sua: "Hà (đã nghỉ)", look: "long", c: "#94A3B8" }];
/** cuốn danh bạ nằm trên đất; k: 0 đóng → 1 mở; L = bề rộng một trang; bìa lật quanh gáy ở cx */
const So: React.FC<{ cx: number; k: number; L?: number }> = ({ cx, k, L = 600 }) => {
  const F = 794, B = F - L * 0.2, v = L * 0.07, a = k * Math.PI, X = (d: number) => cx + d * Math.cos(a), sn = Math.sin(a), ngoai = a < Math.PI / 2, giay = (x: number, r: number) => <g><rect x={x} y={F} width={r} height={DAT0 - F} fill="#F3EBDC" /><path d={`M${x} ${F + 11} h${r} M${x} ${F + 21} h${r}`} stroke="#D9CBB2" strokeWidth={3} /><rect x={x - 6} y={DAT0 - 12} width={r + 12} height={12} rx={5} fill="#5B21B6" /></g>;
  return <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g opacity={kep((k - 0.9) * 10)}>{giay(cx - L, L)}</g>{giay(cx, L)}
    <path d={`M${cx} ${F} H${cx + L} L${cx + L - v} ${B} H${cx}Z`} fill="#FFFDF6" /><path d={`M${cx} ${F} H${cx + L * 0.12} L${cx + L * 0.1} ${B} H${cx}Z`} fill={TOI} opacity={0.08} />
    <path d={`M${cx + L * 0.16} ${F - 24} H${cx + L * 0.92} M${cx + L * 0.16} ${F - 54} H${cx + L * 0.8}`} stroke="#E9DFCB" strokeWidth={8} strokeLinecap="round" />
    <path d={`M${cx} ${F} L${X(L)} ${F - L * 0.82 * sn} L${X(L - v)} ${B - L * 0.72 * sn} L${cx} ${B}Z`} fill={ngoai ? C.acc : "#FFFDF6"} />
    {!ngoai && <path d={`M${cx} ${F} L${X(L)} ${F - L * 0.82 * sn} L${X(L - v)} ${B - L * 0.72 * sn} L${cx} ${B}Z`} fill={TOI} opacity={0.1 * sn + 0.02} />}
    {k < 0.06 && <g opacity={1 - k / 0.06}><path d={`M${cx + 40} ${F - 14} H${cx + L - 34} L${cx + L - v - 28} ${B + 12} H${cx + 40}Z`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.4} /><g transform={`translate(${cx + L / 2 - 10} ${F - L * 0.065}) scale(1 .72)`}><text textAnchor="middle" style={{ font: `800 ${L * 0.15}px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">Danh bạ</text></g></g>}
    {k > 0.9 && <path d={`M${cx} ${B} V${F}`} stroke="#D9CBB2" strokeWidth={5} opacity={(k - 0.9) * 10} />}
  </svg>;
};
/** thẻ tên trước ngực; doi: khung viết lại tên */
const TheTen: React.FC<{ h: H; doi?: number; size?: number; w: number }> = ({ h, doi = 1e9, size = 56, w: W }) => { const f = useCurrentFrame(), k = muot(f, doi, doi + 14, 0, 1), moi = k > 0.5; return <div style={{ width: W, height: size * 1.62, borderRadius: 18, background: moi ? C.acc : "#fff", boxShadow: `0 10px 22px -10px rgba(28,16,8,.5), inset 0 0 0 5px ${moi ? C.acc : h.c}`, display: "grid", placeItems: "center", transform: `scaleY(${Math.abs(Math.cos(k * Math.PI)).toFixed(3)})`, whiteSpace: "nowrap", ...TO(moi ? size * 0.88 : size, moi ? "#fff" : C.ink) }}>{moi ? h.sua : h.n}</div>; };
/** ba chị Hà bật lên từ trang sách */
const BaHa: React.FC<{ at: number[]; cx: number; gap?: number; size?: number; doi?: number[]; hoi?: number; san?: number; chu?: number }> = ({ at, cx, gap = 372, size = 400, doi, hoi, san = 764, chu = 56 }) => <>{HA.map((h, i) => { const x = cx + (i - 1) * gap; return <React.Fragment key={h.n}><Pop at={at[i]} kieu="moc" style={{ left: x - size / 2, top: san - size, width: size, height: size + 20 }}><Person size={size} look={h.look} shirt={h.c} /><div style={{ position: "absolute", left: size / 2 - gap * 0.46, top: size - chu * 1.3 }}><TheTen h={h} w={gap * 0.92} size={chu} doi={doi?.[i]} /></div></Pop>{hoi !== undefined && <Chu at={hoi + i * 4} x={x} y={san - size - 116} w={200} size={112} c={AMBER}>?</Chu>}</React.Fragment>; })}</>;
/** tủ ngăn kéo: mỗi ngăn là một cột dữ liệu */
const NGAN = ["amt_2", "t_total", "sts", "crt_dt", "gmv", "qty", "chn_id", "total", "disc", "flag_x", "prov", "tax_1", "ref_no", "seg", "usr_id", "adj_v", "rev_amt", "note2", "wh_cd", "net_x", "pay_tp", "ship_dt", "ctg", "amt_old", "ch_2"];
const Tu: React.FC<{ x: number; y?: number; w?: number; mo?: (i: number) => number; mo0?: (i: number) => number; ten?: (i: number) => string; hien?: (i: number) => number; c?: string }> = ({ x, y = 216, w: W = 1050, mo = () => 0, mo0 = () => 0, ten = (i) => NGAN[i], hien = () => 1, c = C.acc }) => {
  const o = (W - 60) / 5, h = (DAT0 - y - 74) / 5;
  return <div style={{ position: "absolute", left: x, top: y, width: W, height: DAT0 - y }}>
    <div style={{ position: "absolute", left: 40, bottom: 0, width: 60, height: 40, background: "#5F3A17" }} /><div style={{ position: "absolute", right: 40, bottom: 0, width: 60, height: 40, background: "#5F3A17" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 24, borderRadius: 20, background: "#8A5527", boxShadow: "inset -20px 0 0 rgba(28,16,8,.16), inset 0 10px 0 rgba(255,255,255,.2)" }} />
    {Array.from({ length: 25 }, (_, i) => { const k = mo(i), q = 1 - mo0(i) * 0.6; return <div key={i} style={{ position: "absolute", left: 30 + (i % 5) * o + 5, top: 25 + Math.floor(i / 5) * h + 5, width: o - 10, height: h - 10, zIndex: k > 0 ? 3 : undefined }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "#3F2710" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "#C98B4E", boxShadow: `inset 0 5px 0 rgba(255,255,255,.28), inset 0 -9px 0 rgba(28,16,8,.14), 0 ${26 * k}px ${30 * k}px -8px rgba(28,16,8,${0.6 * k})`, transform: `translateY(${12 * k}px) scale(${1 + 0.13 * k})` }}>
        <div style={{ position: "absolute", left: 10, right: 10, top: h * 0.11, height: h * 0.5, borderRadius: 8, background: `color-mix(in srgb, ${c} ${Math.round(k * 100)}%, #FFFDF6)`, opacity: hien(i), display: "grid", placeItems: "center", whiteSpace: "nowrap", font: `800 ${ten(i).length > 8 ? 37 : 42}px ${DISPLAY}`, letterSpacing: "-.03em", color: k > 0.5 ? "#fff" : C.ink }}>{ten(i)}</div>
        <div style={{ position: "absolute", left: "50%", bottom: h * 0.09, width: 44, height: 13, marginLeft: -22, borderRadius: 7, background: "#5F3A17" }} />
        {q < 1 && <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "#8A5527", opacity: 1 - q }} />}
      </div></div>; })}
  </div>;
};
/** hai cánh cửa tủ, mở quanh bản lề hai bên */
const CanhTu: React.FC<{ x: number; y?: number; w?: number; k: number }> = ({ x, y = 216, w: W = 1050, k }) => k >= 1 ? null : <>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: x + (i * W) / 2 - i, top: y, width: W / 2 + 1, height: DAT0 - y - 24, transform: `scaleX(${Math.cos((k * Math.PI) / 2)})`, transformOrigin: i ? "100% 50%" : "0 50%", background: "#A9713A", borderRadius: i ? "0 20px 20px 0" : "20px 0 0 20px", boxShadow: "inset 0 10px 0 rgba(255,255,255,.22), inset 0 -12px 0 rgba(28,16,8,.14)", overflow: "hidden", zIndex: 4 }}><div style={{ position: "absolute", inset: 44, borderRadius: 16, background: "rgba(28,16,8,.1)", boxShadow: "inset 0 6px 0 rgba(28,16,8,.12)" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", ...TO(130, "#FCE9CF") }}>{i ? "liệu" : "dữ"}</div><div style={{ position: "absolute", [i ? "left" : "right"]: 12, top: 220, width: 20, height: 120, borderRadius: 10, background: "#FBBF24", boxShadow: "inset -6px 0 0 rgba(28,16,8,.2)" }} /></div>)}</>;
/** phích cắm quay sang phải; gốc toạ độ là mép trái thân phích */
const Phich: React.FC<{ chu: string; w?: number }> = ({ chu, w: W = 330 }) => <svg width={W + 60} height={140} style={{ display: "block", overflow: "visible" }}>{[38, 84].map((y) => <g key={y}><rect x={W - 6} y={y} width={62} height={20} rx={6} fill="#CBD5E1" /><rect x={W - 6} y={y + 11} width={62} height={9} rx={4} fill={TOI} opacity={0.2} /></g>)}<rect x={-34} y={48} width={50} height={44} rx={14} fill="#4C1D95" /><path d={`M30 0 H${W - 24} Q${W} 0 ${W} 24 V116 Q${W} 140 ${W - 24} 140 H30 Q0 134 0 104 V36 Q0 6 30 0Z`} fill={C.acc} /><path d={`M0 92 H${W} V116 Q${W} 140 ${W - 24} 140 H30 Q0 134 0 104Z`} fill={TOI} opacity={0.17} /><path d={`M34 16 H${W - 40}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /><text x={W / 2} y={90} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{chu}</text></svg>;
/** ổ cắm có tên cột; lỗ cắm ở mép trái */
const O: React.FC<{ ten: string; w?: number; on?: number; c?: string }> = ({ ten, w: W = 450, on = 0, c = C.acc }) => <div style={{ position: "relative", width: W, height: 164, borderRadius: 26, background: `color-mix(in srgb, ${c} ${Math.round(on * 100)}%, #F5F3F0)`, boxShadow: "0 14px 26px -14px rgba(28,16,8,.5), inset 0 -14px 0 rgba(28,16,8,.1), inset 0 8px 0 rgba(255,255,255,.35)" }}>{[50, 96].map((t) => <div key={t} style={{ position: "absolute", left: 0, top: t, width: 66, height: 22, borderRadius: "0 8px 8px 0", background: "#292524" }} />)}<div style={{ position: "absolute", left: 80, right: 10, top: 0, height: 158, display: "grid", placeItems: "center", ...TO(70, on > 0.5 ? "#fff" : C.ink) }}>{ten}</div></div>;

/* ---------- 00. Ba chị Hà trong cuốn danh bạ dựng hình, rồi máy gắp thú gắp đại một chị ---------- */
const MayGap: React.FC<{ cx: number; ha: number; kep: number; nhac: number; bam: number }> = ({ cx, ha, kep: kk, nhac, bam }) => {
  const y = 148 + ha * 46 - nhac * 42, g = 30 - 21 * kk;
  return <div style={{ position: "relative", width: 800, height: 624 }}>
    <svg width={800} height={624} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect width={800} height={624} rx={34} fill={ROSE} /><path d="M748 0 H766 a34 34 0 0 1 34 34 V590 a34 34 0 0 1 -34 34 H748Z" fill={TOI} opacity={0.16} /><rect x={36} y={100} width={728} height={394} rx={18} fill="#D8F0FB" /><rect x={36} y={452} width={728} height={42} rx={10} fill="#93C5DD" /><rect x={60} y={118} width={680} height={18} rx={9} fill="#94A3B8" />
      <text x={400} y={74} textAnchor="middle" style={{ font: `800 64px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">Danh bạ</text>{Array.from({ length: 5 }, (_, i) => <g key={i}><circle cx={60 + i * 44} cy={50} r={11} fill="#FDE68A" opacity={i % 2 ? 0.95 : 0.6} /><circle cx={740 - i * 44} cy={50} r={11} fill="#FDE68A" opacity={i % 2 ? 0.95 : 0.6} /></g>)}
      <rect x={250} y={518} width={300} height={82} rx={18} fill="#BE123C" /><g transform={`rotate(${bam * 14} 330 560)`}><path d="M330 562 V524" stroke="#CBD5E1" strokeWidth={13} strokeLinecap="round" /><circle cx={330} cy={516} r={21} fill="#FBBF24" /><circle cx={324} cy={509} r={6} fill="#fff" opacity={0.7} /></g><ellipse cx={460} cy={556} rx={36} ry={19} fill="#065F46" /><ellipse cx={460} cy={550} rx={36} ry={19} fill={EMERALD} /></svg>
    {HA.map((h, i) => <div key={h.n} style={{ position: "absolute", left: 51 + i * 242, top: 254, transform: i === 1 ? `translateY(${-42 * nhac}px) rotate(${nhac * Math.sin(nhac * 7) * 2}deg)` : undefined, zIndex: i === 1 ? 2 : 1 }}><Person size={214} look={h.look} shirt={h.c} mood={i === 1 && nhac > 0.02 ? "worried" : "neutral"} /><div style={{ position: "absolute", left: 15, top: 156 }}><TheTen h={h} w={184} size={50} /></div></div>)}
    <svg width={800} height={624} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 3 }}><rect x={cx - 36} y={110} width={72} height={32} rx={9} fill="#475569" /><path d={`M${cx} 140 V${y}`} stroke="#64748B" strokeWidth={9} /><path d={`M${cx - 30} ${y} H${cx + 30} L${cx + 22} ${y + 30} H${cx - 22}Z`} fill="#475569" />{[-1, 1].map((d) => <path key={d} d={`M${cx + d * 16} ${y + 24} Q${cx + d * (46 + g)} ${y + 40} ${cx + d * (32 + g)} ${y + 78} L${cx + d * (10 + g * 0.8)} ${y + 98}`} stroke="#334155" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}<path d="M66 122 L200 122 L96 440 H66Z" fill="#fff" opacity={0.22} /></svg>
  </div>;
};
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), chon = w(b, 8, "chọn");
  const CX = 1172, mo = muot(f, w(b, 1, "mở") - 2, t2 - 1, 0, 1), cx = 158 + muot(f, t8 + 14, t8 + 44, 0, 484) - muot(f, chon - 24, chon - 4, 0, 242);
  return (
    <>
      <Phase from={0} to={t7 - 2}>
        <Dat y={DAT0} />
        <So cx={CX} k={mo} L={620} />
        <Ng at={0} x={96} size={430} shirt="#44403C" tie mood="neutral" moc={[[t6, "blank"]]} />
        <Khi den={t1 + 2}><Bong at={2} x={330} y={236} size={66}>Gọi cho Hà giúp anh!</Bong></Khi>
        <BaHa at={[t2, t2 + 5, t2 + 10]} cx={CX} hoi={t6} />
        {[3, 4, 5].map((c, i) => <Khi key={c} tu={s(b, c) - 2} den={c < 5 ? s(b, c + 1) : t6}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${CX + (i - 1) * 372} 262 v64 m-26 -26 l26 28 l26 -28`} stroke={C.acc} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" transform={`translate(0 ${Math.sin(f / 4) * 7})`} /></svg></Khi>)}
        <Dau0 at={0} size={88} base={<>Sếp nhắn <Acc>một câu</Acc></>} steps={[[t6, <>Gọi <Acc c={DO}>ai đây?</Acc></>], [t2 - 2, <>Ba người <Acc>cùng tên Hà</Acc></>], [t1, <>Mở <Acc>danh bạ</Acc></>]]} />
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t7} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Bạn thì <Acc c={XANH}>hỏi lại</Acc> được</>} />
        <Ng at={t7} x={250} size={500} {...BAN} mood="happy" raise />
        <Ng at={t7 + 2} x={1160} size={500} shirt="#44403C" tie mood="blank" moc={[[t7 + 26, "happy"]]} />
        <Bong at={w(b, 7, "hỏi") - 5} x={660} y={250} size={84} c={EMERALD}>Hà nào anh?</Bong>
      </Phase>
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Còn AI, <Acc c={DO}>chọn đại</Acc></>} steps={[[t9, <>…rồi <Acc c={DO}>báo tỉnh queo</Acc></>]]} />
        <Ro at={t8} x={110} size={470} />
        <Vao at={t8 + 1} style={{ left: 1000, top: DAT0 - 622 }}><MayGap cx={cx} ha={muot(f, chon - 2, chon + 14, 0, 1)} kep={muot(f, chon + 14, chon + 22, 0, 1)} nhac={muot(f, chon + 22, chon + 44, 0, 1)} bam={muot(f, t8 + 14, t8 + 24, 0, 1) - 2 * muot(f, chon - 24, chon - 16, 0, 1) + muot(f, chon - 6, chon, 0, 1)} /></Vao>
        <Bong at={w(b, 9, "em")} x={300} y={226} size={74}>Em gọi xong rồi!</Bong>
      </Phase>
    </>
  );
};

/* ---------- 01. Tủ ngăn kéo không ngăn nào ghi "doanh thu"; phích cắm tìm ổ; hộp thiếc chỉ thấy vỏ ---------- */
const HopThiec: React.FC<{ ten: React.ReactNode; k: number; c?: string; w?: number }> = ({ ten, k, c = C.acc, w: W = 370 }) => <div style={{ position: "relative", width: W, height: W * 1.12 }}><svg width={W} height={W * 1.12} viewBox="0 0 370 414" style={{ display: "block", overflow: "visible" }}><path d="M8 40 V376 A177 34 0 0 0 362 376 V40Z" fill="#CBD5E1" /><path d="M290 60 H362 V376 A177 34 0 0 1 290 402Z" fill={TOI} opacity={0.16} /><path d="M8 74 A177 34 0 0 0 362 74 M8 346 A177 34 0 0 0 362 346" stroke="#94A3B8" strokeWidth={6} fill="none" /><ellipse cx={185} cy={40} rx={177} ry={34} fill="#E8EDF3" /><ellipse cx={185} cy={40} rx={150} ry={25} fill="none" stroke="#A9B6C6" strokeWidth={6} /><g style={{ clipPath: `inset(0 ${100 - k * 100}% 0 0)` }}><path d="M8 108 A177 34 0 0 0 362 108 V312 A177 34 0 0 1 8 312Z" fill={c} /><path d="M290 134 A177 34 0 0 0 362 108 V312 A177 34 0 0 1 290 339Z" fill={TOI} opacity={0.16} /></g><path d="M34 80 V360" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.45} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: W * 0.5, textAlign: "center", opacity: k, ...TO(W * 0.21, "#fff") }}>{ten}</div></div>;
const DayXich: React.FC<{ x0: number; x1: number; y: number; k: number }> = ({ x0, x1, y, k }) => { const n = Math.round((x1 - x0) / 44); return <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{Array.from({ length: n + 1 }, (_, i) => { const u = i / n, yy = y + Math.sin(u * Math.PI) * 22; return <ellipse key={i} cx={x0 + (x1 - x0) * u} cy={yy} rx={i % 2 ? 16 : 30} ry={i % 2 ? 7 : 15} fill="none" stroke={i % 2 ? "#64748B" : "#94A3B8"} strokeWidth={11} opacity={kep(k * (n + 2) - i)} />; })}</svg>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t10 = s(b, 10), t11 = s(b, 11);
  const keo = [w(b, 3, "gmv"), w(b, 3, "total"), w(b, 3, "rev_amt")], ID = [4, 7, 16], TX = 762, mo = muot(f, t1 + 2, t1 + 26, 0, 1);
  const d0 = t2 + 2, qx = muot(f, d0, d0 + 14, 0, 1), qx2 = muot(f, d0 + 14, d0 + 32, 0, 1), qx3 = muot(f, d0 + 32, d0 + 50, 0, 1);
  const YO = [340, 540, 740], dung = w(b, 4, "đúng"), noi = w(b, 4, "nối"), py = YO[1] - muot(f, noi - 4, noi + 10, 0, 200) + muot(f, noi + 14, noi + 32, 0, 200) + muot(f, dung - 6, dung + 10, 0, 200), px = 780 + muot(f, dung + 12, dung + 20, 0, 142), cam = ti(f, dung + 18);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Bạn hỏi AI <Acc>một câu</Acc></>} steps={[[t3, <>Chỉ có <Acc>ba ngăn na ná</Acc></>], [t2, <>Không ngăn nào ghi <Acc c={DO}>doanh thu</Acc></>], [t1, <>Trong máy: <Acc>40 bảng, mấy trăm cột</Acc></>]]} />
        <Ng at={0} x={92} size={330} {...BAN} />
        <Ro at={4} x={392} size={350} moc={[[t2 + 34, "blank"]]} />
        <Bong at={4} x={112} y={230} size={60} w={600}>Doanh thu tháng này bao nhiêu?</Bong>
        <Pop at={2} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Tu x={TX} mo={(i) => { const q = ID.indexOf(i); return q < 0 ? 0 : swing(f, keo[q] - 2, 12, 150); }} mo0={(i) => (ID.includes(i) ? 0 : ti(f, t3))} /><CanhTu x={TX} k={mo} /></Pop>
        {/* thẻ "doanh thu" dò từng ngăn mà không khớp */}
        <Khi tu={d0 - 2} den={t3 + 2}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${600 + 250 * qx + 520 * qx2 - 420 * qx3}px, ${560 - 300 * qx + 210 * qx2 + 150 * qx3}px) rotate(${-4 + Math.sin(f / 5) * 2}deg)`, padding: "14px 34px", borderRadius: 20, background: C.acc, boxShadow: "0 18px 30px -12px rgba(28,16,8,.6), inset 0 6px 0 rgba(255,255,255,.25)", ...TO(66, "#fff"), whiteSpace: "nowrap" }}>doanh thu?</div></Khi>
        <Note top={862}>tên cột minh hoạ</Note>
      </Phase>
      {/* cắm phích vào đúng một ổ */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Phải nối với <Acc>đúng một cột</Acc></>} steps={[[t5, <>Tên gọi: <Acc>schema linking</Acc></>]]} />
        <Pop at={t4 + 2} kieu="moc" style={{ left: 1226, top: 226, width: 580, height: 610 }}><div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#C98B4E", boxShadow: "inset -20px 0 0 rgba(28,16,8,.14), inset 0 10px 0 rgba(255,255,255,.28)" }} />{["gmv", "total", "rev_amt"].map((n, i) => <div key={n} style={{ position: "absolute", left: 60, top: YO[i] - 226 - 82 }}><O ten={n} on={i === 2 ? cam : 0} c={EMERALD} /></div>)}</Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ti(f, t4 + 4) }}><path d={`M500 640 C620 ${800} 640 ${py + 40} ${px - 30} ${py}`} stroke="#4C1D95" strokeWidth={18} fill="none" strokeLinecap="round" /></svg>
        <Ro at={t4} x={96} size={470} moc={[[t4 + 8, "blank"], [dung + 18, "ok"]]} />
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t4 + 4), transform: `translate(${px}px, ${py - 70}px)`, zIndex: 3 }}><Phich chu="doanh thu" /></div>
        {cam > 0 && [0, 1, 2, 3, 4].map((i) => { const a = -2.5 + i * 0.47, r = muot(f, dung + 18, dung + 30, 20, 74); return <svg key={i} width={200} height={200} style={{ position: "absolute", left: 1176, top: YO[2] - 200, overflow: "visible", opacity: muot(f, dung + 26, dung + 40, 1, 0) }}><path d={`M${100 + Math.cos(a) * r} ${110 + Math.sin(a) * r} l${Math.cos(a) * 30} ${Math.sin(a) * 30}`} stroke="#FBBF24" strokeWidth={11} strokeLinecap="round" /></svg>; })}
      </Phase>
      {/* máy chỉ đọc được vỏ hộp */}
      <Phase from={t6} to={t11 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Máy <Acc>thấy được gì?</Acc></>} steps={[[t10 - 2, <>Chỉ thấy <Acc c={DO}>ngoài vỏ hộp</Acc></>]]} />
        <Ro at={t6} x={90} size={450} mood="blank" moc={[[s(b, 7), "ok"], [t10, "sad"]]} />
        {([[620, "rev_amt", "bảng đơn hàng", SKY, "số"], [1330, "prov", "bảng khách", AMBER, "chữ"]] as const).map(([x, n, ban, c, ki], i) => <React.Fragment key={n}>
          <Pop at={t6 + 3 + i * 4} kieu="moc" style={{ left: x, top: DAT0 - 104, width: 470 }}><div style={{ height: 104, borderRadius: "18px 18px 0 0", background: "#57504A", boxShadow: "inset 0 9px 0 rgba(255,255,255,.18)", textAlign: "center", ...TO(56, "#fff"), lineHeight: "100px" }}>{ban}</div></Pop>
          <Pop at={t6 + 6 + i * 4} kieu="moc" style={{ left: x + 50, top: DAT0 - 104 - 414 }}><HopThiec ten={n} k={muot(f, s(b, 7) - 2 + i * 5, s(b, 7) + 10 + i * 5, 0, 1)} c={c === SKY ? "#0284C7" : "#D97706"} /></Pop>
          <Pop at={w(b, 8, i ? "chữ" : "số") - 3} kieu="xoay" style={{ left: x + 334, top: DAT0 - 104 - 420, zIndex: 3 }}><div style={{ width: 144, height: 144, borderRadius: 72, background: "#fff", boxShadow: `inset 0 0 0 10px ${EMERALD}, 0 12px 22px -10px rgba(28,16,8,.5)`, display: "grid", placeItems: "center", transform: "rotate(10deg)", ...TO(58, XANH) }}>{ki}</div></Pop>
        </React.Fragment>)}
        <DayXich x0={1094} x1={1326} y={770} k={muot(f, s(b, 9) + 4, s(b, 9) + 28, 0, 1)} />
        <Dau at={t10} x={1116} y={420} size={82}>HẾT</Dau>
        <Note top={862}>tên minh hoạ</Note>
      </Phase>
      <Phase from={t11}>
        <Dat y={DAT0} />
        <Dau0 at={t11} size={84} base={<>Còn cái nghĩa…</>} steps={[[w(b, 11, "nằm"), <>…nằm <Acc>trong đầu người làm lâu</Acc></>]]} />
        <Ro at={t11} x={90} size={390} mood="blank" />
        <Ng at={t11} x={650} size={500} shirt={C.acc} beard mood="neutral" moc={[[w(b, 11, "nằm"), "happy"]]} />
        <Pop at={w(b, 11, "nghĩa") - 4} kieu="xoay" style={{ left: 1090, top: 228 }}><div style={{ position: "relative", width: 720, height: 460 }}><svg width={720} height={460} viewBox="0 0 720 460" style={{ overflow: "visible" }}><g fill="#E4D6FA"><circle cx={12} cy={318} r={17} /><circle cx={58} cy={276} r={27} /><circle cx={190} cy={130} r={106} /><circle cx={350} cy={104} r={102} /><circle cx={520} cy={126} r={110} /><circle cx={610} cy={236} r={104} /><circle cx={500} cy={330} r={106} /><circle cx={300} cy={340} r={102} /><circle cx={176} cy={262} r={106} /><rect x={150} y={100} width={450} height={260} /></g><path d="M130 86 Q160 48 210 48" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.7} /></svg>
          <div style={{ position: "absolute", left: 80, top: 62, width: 610, textAlign: "center", ...TO(74, C.acc) }}>doanh thu thật</div></div></Pop>
        {[["giảm giá", 262, <Mac key="m" size={168} chu="−%" />], ["đơn huỷ", 556, <Icon key="r" name="receipt" size={150} color={SLATE} />]].map(([t, x, v], i) => <Pop key={i} at={w(b, 11, "nằm") + 12 + i * 8} kieu="moc" style={{ left: 1090 + (x as number) - 130, top: 390, width: 280, height: 210 }}><div style={{ height: 150, display: "grid", placeItems: "center" }}>{v}</div><svg width={280} height={150} style={{ position: "absolute", left: 0, top: 0 }}><path d="M60 128 L220 20" stroke="#292524" strokeWidth={15} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, w(b, 11, "nằm") + 24 + i * 8, w(b, 11, "nằm") + 34 + i * 8, 0, 1)} opacity={ti(f, w(b, 11, "nằm") + 24 + i * 8, 3)} /></svg><div style={{ textAlign: "center", ...TO(50, DO) }}>{t}</div></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 02. Ba chồng tiền đúng tỷ lệ; ba máy tính tiền chạy êm; còi báo ngủ gật ---------- */
const COT: [string, number][] = [["gmv", 125], ["total", 110], ["rev_amt", 100]];
const Cuc: React.FC<{ c: [string, string]; w?: number }> = ({ c, w: W = 236 }) => <svg width={W} height={40} viewBox="0 0 236 40" style={{ display: "block", overflow: "visible" }}><path d="M14 0 H222 L236 22 H0Z" fill={c[0]} /><rect y={22} width={236} height={18} rx={2} fill={c[1]} /><path d="M0 31 H236" stroke="#fff" strokeWidth={2.5} opacity={0.35} /><path d="M94 0 H142 L146 22 V40 H90 V22Z" fill="#FDE68A" /><path d="M90 22 H146 V40 H90Z" fill="#D97706" opacity={0.35} /></svg>;
const MTIEN: Record<string, [string, string]> = { x: ["#4ADE80", "#15803D"], g: ["#FDBA74", "#EA580C"], h: ["#FCA5A5", "#DC2626"] };
const MayTien: React.FC<{ so: number; ten: string; k: number; giay: number; c: string }> = ({ so, ten, k, giay, c }) => <div style={{ position: "relative", width: 400, height: 560 }}>
  <div style={{ position: "absolute", left: 100, top: 0, width: 200, height: 150, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 150 * (1 - giay), width: 200, height: 170, background: "#fff", boxShadow: "inset 0 0 0 4px #E7E5E4" }}><svg width={200} height={150}><path d="M58 74 L88 104 L144 42" stroke={EMERALD} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></div></div>
  <svg width={400} height={560} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={76} y={142} width={248} height={18} rx={9} fill="#292524" /><rect x={24} y={150} width={352} height={150} rx={24} fill={c} /><path d="M24 280 H376 L400 446 H0Z" fill={c} /><path d="M330 150 H352 a24 24 0 0 1 24 24 V280 L400 446 H352 L330 280Z" fill={TOI} opacity={0.16} /><rect x={50} y={170} width={300} height={112} rx={14} fill="#1E1B2E" /><path d="M46 164 H290" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} />
    {[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((q) => <rect key={`${r}${q}`} x={54 - r * 6 + q * (60 + r * 2.4)} y={308 + r * 44} width={46} height={32} rx={8} fill={q === 4 ? "#FBBF24" : "#fff"} opacity={0.95} />))}
    <rect x={0} y={446} width={400} height={114} rx={14} fill="#44403C" /><rect x={14} y={460} width={372} height={86} rx={10} fill="#57504A" /></svg>
  <div style={{ position: "absolute", left: 50, top: 170, width: 300, height: 112, textAlign: "center", ...TO(104, "#86EFAC"), lineHeight: "112px", opacity: k, fontVariantNumeric: "tabular-nums" }}>{Math.round(so * k)}</div><div style={{ position: "absolute", left: 14, top: 460, width: 372, textAlign: "center", ...TO(58, "#fff"), lineHeight: "82px" }}>{ten}</div>
</div>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t7 = s(b, 7), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), at = [s(b, 1), s(b, 3), s(b, 5)], ex = [s(b, 2), s(b, 4)], t6 = s(b, 6), XC = [440, 880, 1320], H1 = 15.5;
  const loi = [w(b, 2, "luôn"), w(b, 4, "chưa")], cam = w(b, 11, "cột") - 2;
  return (
    <>
      <Phase from={0} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Thử <Acc>nối từng cột</Acc></>} steps={[[t6, <>Kế toán dùng <Acc c={XANH}>rev_amt</Acc></>], [at[2], <>Cùng chữ “doanh thu”, <Acc>ba con số</Acc></>], [ex[1], <>total: <Acc c="#C2410C">chưa trừ giảm giá</Acc></>], [at[1], <>Cột <Acc>total</Acc></>], [ex[0], <>gmv: <Acc c={DO}>tính luôn đơn huỷ</Acc></>], [at[0], <>Cột <Acc>gmv</Acc></>]]} />
        {/* một chữ, ba sợi dây chưa biết buộc vào đâu */}
        <Khi den={at[0] - 2}>
          <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{XC.map((x, i) => <path key={x} d={`M${820 + i * 180} 400 C${820 + i * 180} 560 ${x + 118} 560 ${x + 118} 736`} stroke="#A78BFA" strokeWidth={13} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, 6 + i * 6, 22 + i * 6, 0, 1)} opacity={ti(f, 6 + i * 6, 3)} />)}</svg>
          <Pop at={2} kieu="treo" style={{ left: 740, top: 250 }}><div style={{ width: 520, height: 160, borderRadius: 34, background: C.acc, boxShadow: "inset 0 10px 0 rgba(255,255,255,.25), inset 0 -16px 0 rgba(28,16,8,.17)", textAlign: "center", ...TO(96, "#fff"), lineHeight: "150px" }}>doanh thu</div></Pop>
        </Khi>
        <Ro at={0} x={84} size={330} moc={[[at[0] + 10, "ok"], [t6 + 6, "sad"]]} mood="ok" />
        {COT.map(([n, v], i) => { const on = ti(f, at[i] - 6, 10), N = v / 5; return <React.Fragment key={n}>
          <Pop at={2 + i * 4} kieu="moc" style={{ left: XC[i] - 22, top: 752, width: 280 }}><div style={{ height: 84, borderRadius: "18px 18px 0 0", background: `color-mix(in srgb, ${C.acc} ${Math.round(on * 100)}%, #57504A)`, boxShadow: "inset 0 9px 0 rgba(255,255,255,.2)", textAlign: "center", ...TO(56, "#fff"), lineHeight: "82px" }}>{n}</div></Pop>
          {Array.from({ length: N }, (_, j) => { const d = v - (j + 1) * 5, loai = i === 0 && d < 15 ? "h" : (i === 0 && d < 25) || (i === 1 && d < 10) ? "g" : "x", lo = i < 2 ? loi[i] : 1e9, keoR = (loai === "h" || (i === 1 && loai === "g")) ? 26 * swing(f, lo, 11, 130) : 0, q = loai === "x" ? 0 : i === 0 && loai === "g" ? 0 : ti(f, lo); return <Roi key={j} at={at[i] + 1 + j * 0.8} x={XC[i]} y={752 - 22 - H1 * (j + 1)} cao={70} d={9}><div style={{ transform: `translateX(${keoR}px)`, position: "relative" }}><Cuc c={MTIEN.x} />{loai !== "x" && <div style={{ position: "absolute", left: 0, top: 0, opacity: q }}><Cuc c={MTIEN[loai]} /></div>}</div></Roi>; })}
          <div style={{ position: "absolute", left: XC[i] - 80, width: 396, top: 752 - 22 - H1 * N - 118, textAlign: "center", opacity: ti(f, at[i]), ...TO(i === 2 ? 108 : 100, i === 2 ? XANH : C.ink), fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, at[i], at[i] + N * 0.8 + 6, 0, v))}</div>
        </React.Fragment>; })}
        <Chu at={loi[0] + 4} x={XC[0] + 272} y={326} w={190} size={48} c={DO} trai>đơn<br />huỷ</Chu><Chu at={loi[1] + 4} x={XC[1] + 272} y={372} w={190} size={48} c="#C2410C" trai>giảm<br />giá</Chu>
        <Ng at={t6} x={1548} size={290} shirt={SKY} look="bob" mood="happy" />
        <Note top={862}>triệu đồng · số minh hoạ · mỗi cọc tiền 5 triệu, chồng vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t7} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Nối cột nào <Acc c={XANH}>cũng chạy</Acc></>} steps={[[t9, <>…mà <Acc c={DO}>không ai báo lỗi</Acc></>]]} />
        {COT.map(([n, v], i) => <Pop key={n} at={t7 + i * 4} kieu="moc" style={{ left: 104 + i * 440, top: DAT0 - 560 }}><MayTien so={v} ten={n} k={muot(f, t7 + 10 + i * 4, t7 + 26 + i * 4, 0, 1)} giay={muot(f, s(b, 8) + 4 + i * 6, s(b, 8) + 22 + i * 6, 0, 1)} c={[SKY, C.acc, EMERALD][i]} /></Pop>)}
        <Pop at={t7 + 10} kieu="moc" style={{ left: 1440, top: DAT0 - 180 }}><div style={{ width: 360, height: 180, borderRadius: "22px 22px 0 0", background: "#8A817A", boxShadow: "inset 0 10px 0 rgba(255,255,255,.25), inset -20px 0 0 rgba(28,16,8,.14)", textAlign: "center", ...TO(56, "#fff"), lineHeight: "180px" }}>còi báo lỗi</div></Pop>
        <Pop at={t7 + 12} kieu="moc" style={{ left: 1465, top: DAT0 - 180 - 282 }}><Coi size={310} /></Pop>
        {[0, 1, 2].map((i) => { const u = ((f - t9 + i * 16) % 48) / 48; return f < t9 ? null : <div key={i} style={{ position: "absolute", left: 1660 + i * 14 + Math.sin(u * 6) * 14, top: 360 - u * 120, opacity: Math.sin(u * Math.PI) * ti(f, t9), ...TO(54 + u * 34, SLATE) }}>z</div>; })}
        <Note top={862}>triệu đồng · số minh hoạ</Note>
      </Phase>
      {/* hai cuộc gọi nhầm */}
      <Phase from={t10}>
        <Dau0 at={t10} size={84} base={<>Gọi nhầm người: <Acc c={XANH}>biết liền</Acc></>} steps={[[t11, <>Nối nhầm cột: <Acc c={DO}>im re</Acc></>]]} />
        <Pop at={t10} kieu="cuon" style={{ left: 100, top: 220, width: 850, height: 616 }}><div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#FDE7C7", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 96, background: "#D97706" }} /><div style={{ position: "absolute", left: 40, bottom: 12, ...TO(52, "#fff") }}>nhầm người</div></div></Pop>
        <Ng at={t10 + 2} x={130} y={740 - 370} size={370} {...BAN} moc={[[t10 + 28, "worried"]]} /><Ng at={t10 + 4} x={560} y={740 - 370} size={370} shirt={AMBER} look="bun" mood="blank" />
        {[[424, 600, 14], [604, 600, -14]].map(([x, y, g], i) => <Pop key={i} at={t10 + 6} kieu="moc" style={{ left: x, top: y, zIndex: 3 }}><div style={{ width: 64, height: 120, borderRadius: 14, background: "#292524", transform: `rotate(${g}deg)`, padding: 7, boxSizing: "border-box" }}><div style={{ height: 88, borderRadius: 8, background: "#A7F3D0" }} /></div></Pop>)}
        <Bong at={w(b, 10, "nghe") - 6} x={420} y={250} size={62} c="#B45309" duoi="phai">Ủa, ai vậy?</Bong>
        <Pop at={t10 + 4} kieu="cuon" style={{ left: 970, top: 220, width: 850, height: 616 }}><div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#312E5B", overflow: "hidden" }}><svg width={850} height={616}>{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(i * 211) % 830 + 10} cy={(i * 83) % 260 + 14} r={3 + (i % 3)} fill="#fff" opacity={0.35 + 0.3 * Math.sin(f / 14 + i)} />)}<circle cx={740} cy={90} r={50} fill="#FDE68A" /><circle cx={762} cy={76} r={43} fill="#312E5B" /></svg><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 96, background: "#1E1B3A" }} /><div style={{ position: "absolute", left: 40, bottom: 12, ...TO(52, "#fff") }}>nhầm cột</div></div></Pop>
        <Ro at={t10 + 6} x={990} y={740 - 370} size={384} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ti(f, t10 + 10) }}><path d={`M1330 610 C1370 720 ${1360 + muot(f, cam - 12, cam, 0, 40)} 640 ${1410 + muot(f, cam - 12, cam, 0, 76)} 640`} stroke="#A78BFA" strokeWidth={16} fill="none" strokeLinecap="round" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t10 + 10), transform: `translate(${1410 + muot(f, cam - 12, cam, 0, 76)}px, 596px)` }}><svg width={120} height={90}><rect x={62} y={18} width={42} height={14} rx={4} fill="#CBD5E1" /><rect x={62} y={56} width={42} height={14} rx={4} fill="#CBD5E1" /><rect width={72} height={88} rx={20} fill={C.acc} /><rect y={62} width={72} height={26} rx={13} fill={TOI} opacity={0.2} /></svg></div>
        <Pop at={t10 + 8} kieu="moc" style={{ left: 1562, top: 560, width: 226, height: 180 }}><div style={{ width: 226, height: 164, borderRadius: 26, background: "#F5F3F0", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.12)", ...TO(66), lineHeight: "150px", textAlign: "center" }}>gmv</div></Pop>
        <Bong at={cam + 6} x={1200} y={262} size={62} c={C.acc}>125 triệu!</Bong>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Hai vỏ chuối; ba ống bi đơn thành công; bản đồ hai đường về Hà Nội ---------- */
const TT: [string, number, string, string][] = [["completed", 45, C.acc, "#9F67E8"], ["done", 30, "#0284C7", "#38BDF8"], ["paid", 25, "#059669", "#34D399"]];
const VoChuoi: React.FC<{ w?: number }> = ({ w: W = 190 }) => <svg width={W} height={W * 0.62} viewBox="0 0 190 118" style={{ display: "block", overflow: "visible" }}><ellipse cx={95} cy={110} rx={92} ry={8} fill={TOI} opacity={0.14} /><path d="M84 18 Q60 48 8 96 Q2 110 20 108 Q76 88 96 44Z" fill="#FBBF24" /><path d="M104 18 Q132 46 184 94 Q190 108 172 108 Q116 90 92 44Z" fill="#F59E0B" /><path d="M82 26 Q80 78 88 106 Q98 116 106 104 Q116 66 108 26Z" fill="#FCD34D" /><path d="M84 6 h22 l2 30 h-26Z" fill="#92400E" /><path d="M94 40 Q92 76 97 100" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.55} /></svg>;
/** biển chữ A cảnh báo sàn trơn */
const BienA: React.FC<{ so: number; at: number; children: React.ReactNode }> = ({ so, at, children }) => { const f = useCurrentFrame(); return <div style={{ position: "relative", width: 440, height: 560 }}><svg width={440} height={560} style={{ position: "absolute", overflow: "visible" }}><path d="M96 30 H356 L432 556 H380 L330 90Z" fill="#B45309" /><path d="M70 0 H370 Q392 0 396 22 L440 536 Q440 560 418 560 H22 Q0 560 0 536 L44 22 Q48 0 70 0Z" fill="#FBBF24" /><path d="M352 0 H370 Q392 0 396 22 L440 536 Q440 560 418 560 H396Z" fill={TOI} opacity={0.13} /><path d="M74 20 H320" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.55} /><path d="M220 56 L322 226 Q328 242 312 242 H128 Q112 242 118 226Z" fill="#292524" strokeLinejoin="round" /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 96, textAlign: "center", ...TO(130, "#FBBF24") }}>{so}</div><div style={{ position: "absolute", left: 0, right: 0, top: 288, textAlign: "center", opacity: ti(f, at), ...TO(84, "#292524"), lineHeight: 1.1 }}>{children}</div></div>; };
/** bản đồ nhìn từ trên: một đường vào, rẽ hai ngả; k1, k2 = độ vẽ xong từng ngả */
const BanDo: React.FC<{ w: number; h: number; k: [number, number]; mau: [string, string] }> = ({ w: W, h: HH, k, mau }) => { const x0 = W * 0.2, x1 = W * 0.47, m = HH / 2, D = (y: number) => `M${x0 - 6} ${m} C${x0 + (x1 - x0) * 0.55} ${m} ${x0 + (x1 - x0) * 0.35} ${y} ${x1} ${y}`; return <div style={{ position: "absolute", inset: 0, borderRadius: 34, overflow: "hidden", background: "#CFEBD3" }}><svg width={W} height={HH} style={{ position: "absolute", left: 0, top: 0 }}>
  {[[0.08, 0.14, 130, 60], [0.33, 0.93, 170, 60], [0.9, 0.5, 190, 70], [0.62, 0.02, 150, 50]].map(([x, y, a, b], i) => <ellipse key={i} cx={W * x} cy={HH * y} rx={a} ry={b} fill="#B4DDBB" />)}<path d={`M${W * 0.6} -20 C${W * 0.52} ${HH * 0.3} ${W * 0.76} ${HH * 0.42} ${W * 0.66} ${HH * 0.62} S${W * 0.6} ${HH} ${W * 0.7} ${HH + 30}`} stroke="#9ED8F5" strokeWidth={58} fill="none" />
  {[HH * 0.26, HH * 0.75].map((y, i) => <g key={i} opacity={ti(k[i], 0, 0.04)}><path d={D(y)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k[i]} stroke={mau[i]} strokeWidth={86} fill="none" strokeLinecap="round" /></g>)}<path d={`M-20 ${m} H${x0}`} stroke="#6B645E" strokeWidth={86} strokeLinecap="round" /><path d={`M0 ${m} H${x0 - 10}`} stroke="#fff" strokeWidth={6} strokeDasharray="28 22" />{[HH * 0.26, HH * 0.75].map((y, i) => <path key={i} d={D(y)} stroke="#fff" strokeWidth={6} strokeDasharray="28 22" fill="none" opacity={kep(k[i] * 5 - 4)} />)}
</svg></div>; };
const NhaHN: React.FC<{ size?: number }> = ({ size = 230 }) => <svg width={size} height={size} viewBox="0 0 230 230" style={{ display: "block", overflow: "visible" }}><ellipse cx={115} cy={222} rx={108} ry={8} fill={TOI} opacity={0.15} /><rect x={34} y={96} width={162} height={124} fill="#FBF3E6" /><path d="M160 96 H196 V220 H160Z" fill={TOI} opacity={0.1} /><path d="M14 102 L115 22 L216 102 Q218 112 206 112 H24 Q12 112 14 102Z" fill="#DC2626" /><path d="M115 22 L216 102 Q218 112 206 112 H150Z" fill={TOI} opacity={0.17} /><rect x={92} y={148} width={48} height={72} rx={5} fill="#8A5527" /><circle cx={130} cy={186} r={4} fill="#FBBF24" /><rect x={50} y={128} width={32} height={32} rx={4} fill="#BDE7FB" /><rect x={150} y={128} width={32} height={32} rx={4} fill="#BDE7FB" /></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t9 = s(b, 9), t10 = s(b, 10), loc = w(b, 5, "completed"), rot = w(b, 5, "rớt");
  const at = ["45", "30", "25"].map((x) => w(b, 4, x)), XO = [590, 1006, 1422], k1 = muot(f, w(b, 8, "người") - 4, w(b, 8, "người") + 18, 0, 1), k2 = muot(f, w(b, 8, "giao") - 4, w(b, 8, "giao") + 18, 0, 1);
  const xe = muot(f, t6 - 10, t7 + 30, -330, 20), lung = f > t10 ? Math.sin((f - t10) / 9) * 26 * ti(f, t10, 14) : 0;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Đúng cột rồi, <Acc>chưa xong</Acc></>} steps={[[t1, <>Chỗ 1: <Acc c={DO}>chữ trong cột</Acc></>], [w(b, 0, "hai"), <>Còn <Acc c={DO}>hai chỗ dễ trượt</Acc></>]]} />
        <Ro at={0} x={90} size={470} moc={[[w(b, 0, "hai"), "sad"]]} />
        {[1, 2].map((n, i) => <Pop key={n} at={w(b, 0, "vẫn") - 6 + i * 7} kieu="moc" style={{ left: 730 + i * 560, top: DAT0 - 560 }}><BienA so={n} at={i ? 0 : w(b, 1, "chữ") - 4}>{i ? <span style={{ fontSize: 170, lineHeight: 1.2 }}>?</span> : <>chữ<br />trong cột</>}</BienA></Pop>)}
        {[1, 2].map((n, i) => <Roi key={n} at={w(b, 0, "hai") + i * 7} x={560 + i * 576} y={DAT0 - 142} cao={260} z={3}><VoChuoi w={234} /></Roi>)}
      </Phase>
      {/* 100 đơn trong ba ống, lọc một chữ thì hai ống tháo sạch */}
      <Phase from={t2} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Hỏi <Acc>đơn thành công</Acc></>} steps={[[rot - 2, <>…rớt <Acc c={DO}>55 trên 100 đơn</Acc></>], [t5, <>Lọc đúng <Acc>một chữ</Acc></>], [t3, <>Mỗi kênh <Acc>ghi một kiểu</Acc></>]]} />
        <Ro at={t2} x={84} size={430} moc={[[rot + 14, "sad"]]} />
        <Khi den={t5 + 2}><Bong at={t2 + 4} x={110} y={236} size={52} w={400}>Đơn thành công?</Bong></Khi><Bong at={t5 + 5} x={110} y={236} size={52} w={400} c={C.acc}>Lọc chữ completed</Bong>
        {TT.map(([n, v, c, c2], i) => { const x = XO[i], xa = i ? ti(f, rot, 12) : 0; return <React.Fragment key={n}>
          <Pop at={t2 + 4 + i * 4} kieu="moc" style={{ left: x + 30, top: 222, width: 300, height: 420 }}><div style={{ position: "absolute", inset: 0, borderRadius: "26px 26px 0 0", background: "#E3F1F8", boxShadow: "inset 0 0 0 7px #B9D8E8" }} /></Pop>
          <div style={{ position: "absolute", left: x + 42, top: 226, width: 276, height: 610, overflow: "hidden" }}>{Array.from({ length: v }, (_, j) => { const r = Math.floor(j / 6), y = 414 - 50 * (r + 1) + 4, a = at[i] + j * 0.55, d = rot + r * 2.2 + (j % 3), u = Math.max(0, f - d); return f < a ? null : <div key={j} style={{ position: "absolute", left: 2 + (j % 6) * 45.5, top: y, width: 44, height: 44, borderRadius: 22, background: `radial-gradient(circle at 34% 30%, #fff 0 9%, ${c2} 22%, ${c} 78%)`, transform: `translateY(${(i ? 0.9 * u * u : 0) - 420 * (1 - kep((f - a) / 9) ** 2)}px)`, opacity: ti(f, a, 3) }} />; })}</div>
          <Pop at={t2 + 4 + i * 4} kieu="moc" style={{ left: x, top: 640, width: 360, height: 196, zIndex: 2 }}><div style={{ position: "absolute", inset: 0, borderRadius: "20px 20px 0 0", background: `color-mix(in srgb, #A8A29E ${Math.round(xa * 100)}%, ${c})`, boxShadow: "inset 0 10px 0 rgba(255,255,255,.22), inset -20px 0 0 rgba(28,16,8,.13)" }} /></Pop>
          <Chu at={Math.max(t3 + i * 8, t3)} x={x + 180} y={646} w={350} size={61} c="#fff"><span style={{ position: "relative", zIndex: 3 }}>{n}</span></Chu>
          <div style={{ position: "absolute", left: x, top: 720, width: 360, textAlign: "center", zIndex: 5, opacity: ti(f, at[i]), ...TO(96, "#fff"), fontVariantNumeric: "tabular-nums" }}>{i ? <><span style={{ opacity: 1 - xa }}>{Math.round(muot(f, at[i], at[i] + v * 0.55 + 8, 0, v))}</span><span style={{ position: "absolute", left: 0, right: 0, opacity: xa }}>−{v}</span></> : Math.round(muot(f, at[i], at[i] + v * 0.55 + 8, 0, v))}</div>
        </React.Fragment>; })}
        <Note top={862}>số minh hoạ · mỗi viên bi là một đơn</Note>
      </Phase>
      <Phase from={t6}>
        <Dau0 at={t6} size={84} base={<>Chỗ 2: <Acc c={DO}>đường nối</Acc></>} steps={[[t10, <>Không nói, <Acc c={DO}>máy đâu biết</Acc></>], [t9, <>Hai đường, <Acc>hai con số</Acc></>], [t7, <>Đơn của <Acc>khách Hà Nội</Acc></>]]} />
        <Pop at={t6} kieu="cuon" style={{ left: 100, top: 216, width: 1720, height: 620 }}><BanDo w={1720} h={620} k={[k1, k2]} mau={[C.acc, "#EA580C"]} />
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 34 }}>{[[30, 26, 130], [560, 484, 120], [250, 476, 130]].map(([x, y, h], i) => <div key={i} style={{ position: "absolute", left: x, top: y }}><Cay h={h} loai={i % 2 ? 2 : 0} /></div>)}<div style={{ position: "absolute", left: 0, top: 170, transform: `translate(${xe}px, ${lung}px) rotate(${lung / 5}deg)` }}><XeTai size={310} lan={xe + 330} c={SLATE} /></div></div>
          <Khi tu={t7 - 4} den={w(b, 8, "người") + 2}><div style={{ position: "absolute", left: 960, top: 90, width: 520, transform: `translateY(${-Math.abs(Math.sin(f / 9)) * 16}px)` }}><svg width={200} height={260} viewBox="0 0 200 260" style={{ display: "block", margin: "0 auto" }}><path d="M100 256 Q14 150 14 96 A86 86 0 0 1 186 96 Q186 150 100 256Z" fill={DO} /><path d="M100 256 Q186 150 186 96 A86 86 0 0 0 126 14 Q170 130 100 256Z" fill={TOI} opacity={0.16} /><circle cx={100} cy={94} r={38} fill="#fff" /></svg></div><div style={{ position: "absolute", left: 960, top: 380, width: 520, height: 120, borderRadius: 30, background: "#fff", boxShadow: "0 14px 26px -14px rgba(28,16,8,.5)", textAlign: "center", ...TO(72, DO), lineHeight: "116px" }}>khách Hà Nội?</div></Khi>
          {([["người mua", "ở Hà Nội", 40, C.acc, w(b, 8, "người"), <Person key="p" size={230} look="long" shirt={C.acc} mood="happy" />], ["hàng giao", "tới Hà Nội", 55, "#C2410C", w(b, 8, "giao"), <NhaHN key="n" size={226} />]] as [string, string, number, string, number, React.ReactNode][]).map(([n, m, v, c, a, ic], i) => <React.Fragment key={n}>
            <Pop at={a + 8} kieu="moc" style={{ left: 776, top: (i ? 465 : 161) - 145 }}>{ic}</Pop>
            <Pop at={a + 10} kieu="xoay" style={{ left: 1022, top: (i ? 465 : 161) - 90 }}><div style={{ width: 340, height: 180, borderRadius: 26, background: "#fff", boxShadow: "0 14px 26px -14px rgba(28,16,8,.5)", display: "grid", placeItems: "center", textAlign: "center", ...TO(60, c), lineHeight: 1.12 }}><span>{n}<br />{m}</span></div></Pop>
            <Pop at={t9 + i * 14} kieu="moc" style={{ left: 1386, top: (i ? 465 : 161) - 116, width: 300, height: 232 }}><div style={{ height: 232, borderRadius: 34, background: c, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.15), inset 0 10px 0 rgba(255,255,255,.25)", textAlign: "center", paddingTop: 20, boxSizing: "border-box", ...TO(140, "#fff"), lineHeight: "126px" }}>{v}<div style={{ font: `800 48px ${DISPLAY}`, letterSpacing: "-.02em" }}>đơn</div></div></Pop>
          </React.Fragment>)}
        </Pop>
        <Khi tu={t10 - 2}><div style={{ position: "absolute", left: 330, top: 226, ...TO(136, DO), transform: `rotate(${Math.sin(f / 9) * 6}deg)` }}>?</div></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Sửa danh bạ: viết lại tên, dán nhãn ngăn kéo, phủ khăn, chốt hũ, rào đường ---------- */
const Mu: React.FC<{ w: number }> = ({ w: W }) => <svg width={W} height={W * 0.56} viewBox="0 0 200 112" style={{ display: "block", overflow: "visible" }}><path d="M46 48 V88 Q100 112 154 88 V48Z" fill="#312E81" /><path d="M100 4 L198 44 L100 84 L2 44Z" fill="#4338CA" /><path d="M100 84 L198 44 L198 50 L100 91 L2 50 L2 44Z" fill={TOI} opacity={0.3} /><path d="M100 44 L172 62 V96" stroke="#FBBF24" strokeWidth={5} fill="none" /><path d="M164 92 h16 l3 20 h-22Z" fill="#FBBF24" /></svg>;
const ButChi: React.FC<{ w?: number }> = ({ w: W = 300 }) => <svg width={W} height={W * 0.2} viewBox="0 0 300 60" style={{ display: "block", overflow: "visible" }}><path d="M0 30 L58 4 V56Z" fill="#F6DDB9" /><path d="M0 30 L22 20 V40Z" fill="#292524" /><rect x={58} y={4} width={190} height={52} fill="#FBBF24" /><rect x={58} y={4} width={190} height={17} fill="#fff" opacity={0.4} /><rect x={58} y={40} width={190} height={16} fill={TOI} opacity={0.17} /><rect x={248} y={4} width={18} height={52} fill="#CBD5E1" /><path d="M266 4 H286 Q300 4 300 18 V42 Q300 56 286 56 H266Z" fill="#FB7185" /></svg>;
/** ngăn kéo to, nhãn lật sang tên mới */
const NganTo: React.FC<{ cu: string; moi?: string; doi: number; c?: string }> = ({ cu, moi, doi, c = C.acc }) => { const f = useCurrentFrame(), k = moi ? muot(f, doi, doi + 14, 0, 1) : 0, m = k > 0.5; return <div style={{ position: "relative", width: 1190, height: 180, borderRadius: 18, background: "#C98B4E", boxShadow: "inset 0 9px 0 rgba(255,255,255,.28), inset 0 -15px 0 rgba(28,16,8,.14), 0 8px 0 rgba(28,16,8,.2)" }}><div style={{ position: "absolute", left: 34, top: 28, width: 610, height: 118, borderRadius: 16, background: m ? c : "#FFFDF6", boxShadow: "inset 0 -8px 0 rgba(28,16,8,.1)", transform: `scaleY(${Math.abs(Math.cos(k * Math.PI)).toFixed(3)})`, display: "grid", placeItems: "center", whiteSpace: "nowrap", ...TO(m ? 76 : 78, m ? "#fff" : C.ink) }}>{m ? moi : cu}</div><div style={{ position: "absolute", right: 34, top: 74, width: 96, height: 32, borderRadius: 16, background: "#5F3A17", boxShadow: "inset 0 7px 0 rgba(255,255,255,.25)" }} /></div>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t4 = s(b, 4), t7 = s(b, 7), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), sua = w(b, 3, "viết"), ten = w(b, 5, "viết"), phu = w(b, 7, "giấu") - 4, chot = w(b, 9, "chốt"), ghi = w(b, 10, "ghi"), chiu = w(b, 1, "cũng");
  const DOI = [sua, sua + 26, sua + 44], bx = muot(f, sua - 10, sua, 0, 1), pX = 800 + muot(f, sua + 16, sua + 26, 0, 372) + muot(f, sua + 34, sua + 44, 0, 372), hop: [number, string][] = [[4, "doanh thu"], [7, "số đơn"], [16, "số khách"]];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Vậy đổi <Acc c="#B45309">AI xịn hơn?</Acc></>} steps={[[chiu, <>Giỏi cỡ nào <Acc c={DO}>cũng chịu</Acc></>]]} />
        <Ro at={0} x={96} size={540} c="#F59E0B" moc={[[w(b, 1, "ghi") + 6, "blank"], [chiu, "sad"]]} />
        {[0, 1, 2, 3].map((i) => { const u = Math.sin(f / 9 + i * 1.7); return <svg key={i} width={60} height={60} viewBox="0 0 60 60" style={{ position: "absolute", left: [112, 590, 640, 90][i], top: [330, 300, 500, 560][i], opacity: ti(f, 6 + i * 3) * muot(f, chiu - 4, chiu + 8, 1, 0), transform: `scale(${0.8 + 0.25 * u})` }}><path d="M30 0 Q33 27 60 30 Q33 33 30 60 Q27 33 0 30 Q27 27 30 0Z" fill="#FBBF24" /></svg>; })}
        <Khi den={t1 + 22}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, t1 - 4, t1 + 20, 0, 760)}px)` }}><Ro at={3} x={1210} size={430} mood="sad" /></div></Khi>
        <Khi tu={8} den={t1 - 2}><svg width={420} height={220} style={{ position: "absolute", left: 710, top: 470 }}><path d="M30 60 H340 M290 14 L344 60 L290 106" stroke="#F59E0B" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" fill="none" transform="rotate(180 190 60)" /><path d="M30 160 H340 M290 114 L344 160 L290 206" stroke="#A8A29E" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></Khi>
        <Ng at={t1 + 4} x={690} size={440} shirt="#4338CA" look="curly" moc={[[chiu, "worried"]]} />
        <Pop at={t1 + 10} kieu="roi" dist={200} style={{ left: 780, top: 352, zIndex: 3 }}><Mu w={260} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, w(b, 1, "cầm") - 6, w(b, 1, "cầm") + 14, 760, 0)}px)`, opacity: ti(f, w(b, 1, "cầm") - 6) }}><So cx={1480} k={1} L={320} /><div style={{ position: "absolute", left: 1290, top: 806 - 430 }}><Person size={400} look="bun" shirt={AMBER} mood="blank" /></div><div style={{ position: "absolute", left: 1345, top: 700 }}><TheTen h={HA[1]} w={290} size={72} /></div></div>
        <Chu at={chiu} x={1490} y={222} w={200} size={150} c={AMBER}>?</Chu>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Sửa <Acc>danh bạ</Acc> thì được</>} steps={[[sua, <>Hà KT <Acc>= Hà kế toán</Acc></>]]} />
        <Ng at={t2} x={96} size={430} {...BAN} mood="neutral" moc={[[sua + 14, "happy"]]} />
        <So cx={1172} k={1} L={620} />
        <BaHa at={[t2, t2 + 2, t2 + 4]} cx={1172} doi={DOI} chu={62} />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 6, opacity: bx * muot(f, sua + 62, sua + 74, 1, 0), transform: `translate(${pX}px, ${730 - 20 * bx + Math.sin(f / 1.7) * 8}px) rotate(-17deg)`, transformOrigin: "0 50%" }}><ButChi w={270} /></div>
        <Note top={862}>tên minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Cột <Acc>cũng vậy</Acc></>} steps={[[t7, <>Số cũ thì <Acc>giấu đi</Acc></>], [ten - 4, <>rev_amt <Acc>= doanh thu thực</Acc></>]]} />
        <Ng at={t4} x={90} size={440} {...BAN} mood="neutral" moc={[[ten + 14, "happy"]]} />
        <Vao at={t4 + 1} style={{ left: 560, top: 216, width: 1250, height: 620 }}><div style={{ position: "absolute", left: 50, bottom: 0, width: 80, height: 40, background: "#5F3A17" }} /><div style={{ position: "absolute", right: 50, bottom: 0, width: 80, height: 40, background: "#5F3A17" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 602, borderRadius: 24, background: "#8A5527", boxShadow: "inset 0 10px 0 rgba(255,255,255,.2)" }} />{([["rev_amt", "doanh thu thực", ten + 8, C.acc], ["gmv", "tổng đơn đặt", ten + 34, "#0284C7"], ["amt_old", undefined, 1e9, SLATE]] as [string, string | undefined, number, string][]).map(([n, m, a, c], i) => <div key={n} style={{ position: "absolute", left: 30, top: 24 + i * 190 }}><NganTo cu={n} moi={m} doi={a} c={c} /></div>)}
          {/* khăn phủ ngăn cũ */}
          <svg width={1230} height={210} style={{ position: "absolute", left: 10, top: 390, overflow: "visible", transform: `scaleY(${swing(f, phu, 12, 110) * (f < phu ? 0 : 1)})`, transformOrigin: "50% 0", opacity: ti(f, phu, 3) }}><path d={`M0 0 H1230 V176 ${Array.from({ length: 10 }, (_, i) => `q-61 ${i % 2 ? 20 : 40} -123 0`).join(" ")}Z`} fill="#94A3B8" /><path d="M0 0 H1230 V22 H0Z" fill="#fff" opacity={0.3} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${123 * (i + 1)} 26 Q${123 * (i + 1) + 12} 100 ${123 * (i + 1)} 178`} stroke={TOI} strokeWidth={8} opacity={0.12} fill="none" strokeLinecap="round" />)}<text x={615} y={122} textAnchor="middle" style={{ font: `800 78px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">đã cất</text></svg></Vao>
        {[["đã trừ giảm giá", w(b, 6, "đã") - 2, "#EA580C"], ["bỏ đơn huỷ", w(b, 6, "bỏ") - 2, "#DC2626"]].map(([t, a, c], i) => <Pop key={i} at={a as number} kieu="treo" style={{ left: 1256, top: 256 + i * 74, zIndex: 4 }}><div style={{ width: 390, height: 66, borderRadius: 16, background: c as string, boxShadow: "inset 0 6px 0 rgba(255,255,255,.25), 0 8px 14px -8px rgba(28,16,8,.5)", textAlign: "center", ...TO(48, "#fff"), lineHeight: "64px" }}>{t}</div></Pop>)}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 6, opacity: ti(f, ten - 6) * muot(f, ten + 50, ten + 62, 1, 0), transform: `translate(${900 + muot(f, ten + 2, ten + 20, 0, 200) + muot(f, ten + 20, ten + 32, 0, -200) + muot(f, ten + 32, ten + 50, 0, 200)}px, ${340 + muot(f, ten + 20, ten + 32, 0, 190) + Math.sin(f / 1.7) * 9}px) rotate(-19deg)`, transformOrigin: "0 50%" }}><ButChi w={260} /></div>
        <Note top={862}>tên cột minh hoạ</Note>
      </Phase>
      {/* hũ "đơn thành công" đậy nắp, đường giao hàng dựng rào */}
      <Phase from={t9} to={t11 - 2}>
        <Dau0 at={t9} size={84} base={<>Gồm những chữ nào, <Acc>chốt luôn</Acc></>} steps={[[t10, <>Tính theo đường nào, <Acc>ghi ra luôn</Acc></>]]} />
        <Dat y={DAT0} />
        <Pop at={t9} kieu="moc" style={{ left: 120, top: 300, width: 600, height: 536 }}><svg width={600} height={536} style={{ position: "absolute", overflow: "visible" }}><path d="M70 30 H530 V62 Q590 84 590 140 V486 Q590 534 542 534 H58 Q10 534 10 486 V140 Q10 84 70 62Z" fill="#DCEEF6" /><path d="M540 82 Q590 100 590 140 V486 Q590 534 542 534 H500 Q548 500 540 82Z" fill={TOI} opacity={0.08} /><path d="M42 130 V380" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.8} /></svg></Pop>
        {TT.map(([n, , c], i) => <Roi key={n} at={w(b, 9, "gồm") + i * 7} x={200} y={378 + (2 - i) * 104} cao={120} z={2}><div style={{ width: 440, height: 92, borderRadius: 46, background: c, boxShadow: "inset 0 7px 0 rgba(255,255,255,.28), inset 0 -9px 0 rgba(28,16,8,.13)", textAlign: "center", ...TO(62, "#fff"), lineHeight: "86px", transform: `rotate(${[-2, 2, -1][i]}deg)` }}>{n}</div></Roi>)}
        <Pop at={t9 + 2} kieu="moc" style={{ left: 134, top: 706, width: 572, zIndex: 3 }}><div style={{ height: 104, borderRadius: 20, background: "#fff", boxShadow: "0 8px 18px -10px rgba(28,16,8,.4)", textAlign: "center", ...TO(68), lineHeight: "98px" }}>đơn thành công</div></Pop>
        <Roi at={chot - 6} x={168} y={272} cao={46} z={4}><div style={{ width: 504, height: 78, borderRadius: 20, background: "#F59E0B", boxShadow: "inset 0 10px 0 rgba(255,255,255,.35), inset 0 -16px 0 rgba(28,16,8,.15)" }} /></Roi>
        <Pop at={t9 + 4} kieu="cuon" style={{ left: 800, top: 236, width: 1020, height: 600 }}><BanDo w={1020} h={600} k={[1, 1]} mau={[pha(f, ghi, "#6B645E", C.acc), "#6B645E"]} />
          <div style={{ position: "absolute", left: 4, top: 226 }}><XeTai size={220} c={SLATE} /></div>
          <div style={{ position: "absolute", left: 486, top: 46 }}><Person size={200} look="long" shirt={C.acc} mood={f > ghi + 10 ? "happy" : "neutral"} /></div><div style={{ position: "absolute", left: 486, top: 336, opacity: 1 - 0.55 * ti(f, ghi) }}><NhaHN size={210} /></div>
          {[["người mua", "ở Hà Nội"], ["hàng giao", "tới Hà Nội"]].map(([n, m], i) => <div key={n} style={{ position: "absolute", left: 706, top: i ? 368 : 74, width: 296, height: 156, borderRadius: 24, background: i ? "#fff" : pha(f, ghi, "#ffffff", C.acc), opacity: i ? 1 - 0.45 * ti(f, ghi) : 1, display: "grid", placeItems: "center", textAlign: "center", ...TO(54, i ? "#78716C" : pha(f, ghi, "#57534E", "#ffffff")), lineHeight: 1.12 }}><span>{n}<br />{m}</span></div>)}
          <Pop at={ghi + 4} kieu="moc" style={{ left: 282, top: 356, width: 190, height: 150 }}><svg width={190} height={150} style={{ overflow: "visible" }}><rect x={22} y={40} width={16} height={108} fill="#57504A" /><rect x={152} y={40} width={16} height={108} fill="#57504A" /><rect width={190} height={64} rx={10} fill="#fff" /><path d="M10 64 L50 0 H90 L50 64Z M90 64 L130 0 H170 L130 64Z" fill={DO} /><rect y={48} width={190} height={16} rx={8} fill={TOI} opacity={0.15} /></svg></Pop></Pop>
      </Phase>
      <Phase from={t11}>
        <Dat y={DAT0} />
        <Dau0 at={t11} size={84} base={<>Bắt đầu từ số <Acc>hay bị hỏi nhất</Acc></>} steps={[[t12, <>Không cần <Acc c={XANH}>sửa hết một lần</Acc></>]]} />
        <Ng at={t11} x={110} size={490} {...BAN} mood="neutral" moc={[[t12, "happy"]]} />
        <Vao at={t11} style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Tu x={700} w={1110} ten={(i) => { const q = hop.find(([j]) => j === i); return q && f >= w(b, 11, "mấy") + hop.indexOf(q) * 8 ? q[1] : NGAN[i]; }} mo={(i) => { const q = hop.findIndex(([j]) => j === i); return q < 0 ? 0 : swing(f, w(b, 11, "mấy") + q * 8, 12, 150); }} mo0={(i) => (hop.some(([j]) => j === i) ? 0 : ti(f, w(b, 11, "mấy") + 10, 14))} /></Vao>
        <Pop at={t12 + 4} kieu="moc" style={{ left: 490, top: DAT0 - 196, zIndex: 3 }}><Icon name="cup" size={200} color={AMBER} /></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t4 = s(b, 4), t7 = s(b, 7), t8 = s(b, 8), doi = w(b, 1, "tên"), an = w(b, 2, "ẩn"), Ch: React.FC<{ children: React.ReactNode; on?: boolean }> = ({ children, on }) => <span style={{ font: `700 42px ${FONT}`, color: C.accInk, background: C.accSoft, borderRadius: 16, padding: "10px 24px", outline: on ? `5px solid ${C.acc}` : undefined, whiteSpace: "nowrap" }}>{children}</span>;
  return (
    <>
      <Phase from={0} to={t3 - 2}><Pop at={0} style={{ left: 260, top: 100, width: 1400 }}><AppWindow title="Hồ sơ dữ liệu · Đơn hàng"><div style={{ padding: "26px 40px 34px" }}>{([["rev_amt", "Doanh thu thực"], ["total", "Tiền hàng trước giảm giá"], ["status", "Trạng thái đơn"], ["amt_old", ""]] as [string, string][]).map(([n, m], i) => { const a = doi + i * 9, hid = i === 3 && f >= an; return <div key={n} style={{ height: 146, borderTop: i ? `1px solid ${C.line}` : undefined, display: "flex", alignItems: "center", gap: 40, opacity: hid ? 0.45 : 1 }}><Icon name="sheet" size={76} color={hid ? C.ink3 : C.acc} />{m && f >= a ? <Pop at={a} style={{ position: "relative" }}><span style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }}>{m}</span></Pop> : <span style={{ font: `700 52px ${MONO}`, color: C.ink2 }}>{n}</span>}{hid && <Pop at={an} style={{ position: "relative", marginLeft: "auto" }}><Tag size={36} color={C.ink2} bg="#E7E5E4">Đang ẩn</Tag></Pop>}</div>; })}</div></AppWindow></Pop><Note left={260} top={826}>màn hình minh hoạ</Note></Phase>
      <Phase from={t3} to={t4 - 2}><Mid at={t3} top={130} size={60}>Khai <Acc>một lần</Acc></Mid><Pop at={t3 + 4} style={{ left: 300, top: 280, width: 1320 }}><Card style={{ height: 380, padding: "50px 60px", boxSizing: "border-box", outline: `6px solid ${C.acc}` }}><div style={{ font: `800 76px ${DISPLAY}`, letterSpacing: "-.04em" }}>Doanh thu</div><Pop at={w(b, 3, "cộng")} style={{ position: "relative", font: `700 50px/1.7 ${FONT}`, marginTop: 16 }}>= tổng cột <Acc>Doanh thu thực</Acc></Pop><Pop at={w(b, 3, "chỉ")} style={{ position: "relative", font: `700 50px/1.7 ${FONT}` }}>chỉ tính <Acc>completed, done, paid</Acc></Pop></Card></Pop></Phase>
      <Phase from={t4} to={t7 - 2}>
        <Pop at={t4} style={{ left: 260, top: 100, width: 1400 }}><AppWindow title="Hỏi dữ liệu"><div style={{ height: 600, padding: "36px 50px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><span style={{ font: `600 46px ${FONT}`, background: C.acc, color: "#fff", borderRadius: "28px 28px 8px 28px", padding: "18px 34px" }}>doanh thu tháng này?</span></div>
          <Pop at={s(b, 5)} style={{ position: "relative", marginTop: 40, display: "flex", alignItems: "center", gap: 22 }}><span style={{ font: `600 42px ${FONT}`, color: C.ink3 }}>Đã hiểu là</span><Ch on={f >= s(b, 6)}>Doanh thu</Ch><Ch>tháng này</Ch></Pop>
          <Pop at={s(b, 5) + 10} style={{ position: "relative", marginTop: 34, font: `800 150px/1.1 ${DISPLAY}`, letterSpacing: "-.05em", color: f >= s(b, 6) ? "#E7E5E4" : undefined }}>100 <span style={{ fontSize: 70, color: pha(f, s(b, 6), C.ink3, "#E7E5E4") }}>triệu</span></Pop>
        </div></AppWindow></Pop>
        {f >= s(b, 6) && <Pop at={s(b, 6)} style={{ left: 690, top: 400, width: 520, zIndex: 3 }}><Card style={{ padding: "14px 0", boxShadow: "0 24px 60px -16px rgba(12,10,9,.4)" }}>{["Doanh thu", "Số đơn", "Số khách"].map((n, i) => <div key={n} style={{ height: 80, display: "flex", alignItems: "center", padding: "0 34px", font: `700 42px ${FONT}`, background: i === 0 ? C.accSoft : undefined, color: i === 0 ? C.accInk : C.ink }}>{n}</div>)}</Card></Pop>}<Note left={260} top={790}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t7} to={t8 - 2}><Pop at={t7} style={{ left: 260, top: 110, width: 1400 }}><AppWindow title="Hỏi dữ liệu"><div style={{ height: 480, padding: "40px 50px", boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "flex-end" }}><span style={{ font: `600 46px ${FONT}`, background: C.acc, color: "#fff", borderRadius: "28px 28px 8px 28px", padding: "18px 34px" }}>lợi nhuận tháng này?</span></div><Pop at={w(b, 7, "chưa")} style={{ position: "relative", marginTop: 70, display: "inline-block" }}><span style={{ font: `700 52px ${FONT}`, color: "#B45309", background: "#FEF3C7", borderRadius: 24, padding: "24px 40px", display: "inline-block" }}>Chưa làm được: lợi nhuận</span></Pop><Pop at={w(b, 7, "gần")} style={{ position: "relative", marginTop: 34, font: `600 42px ${FONT}`, color: C.ink3 }}>chưa có cột giá vốn, <Strike at={w(b, 7, "gần") + 8}>lấy doanh thu thế vào</Strike></Pop></div></AppWindow></Pop><Note left={260} top={680}>màn hình minh hoạ</Note></Phase>
      <Phase from={t8}><Mid at={t8} top={110} size={60}><Swap at={t8} base={<>Khai nhầm thì <Acc c={DO}>nhầm đều đều</Acc></>} steps={[[s(b, 9), <>Người khai = <Acc>người hiểu số</Acc></>]]} /></Mid><Pop at={t8} style={{ left: 330, top: 280, width: 700 }}><Card style={{ height: 380, padding: "44px 54px", boxSizing: "border-box" }}><div style={{ font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em" }}>Doanh thu</div><div style={{ font: `700 44px/1.9 ${FONT}`, whiteSpace: "nowrap" }}>= tổng cột {f >= s(b, 9) ? <Acc c={C.ok}>Doanh thu thực</Acc> : <Acc c={DO}>gmv</Acc>}</div><div style={{ display: "flex", gap: 24, marginTop: 20 }}>{[0, 1, 2].map((i) => <Pop key={i} at={t8 + 10 + i * 6} style={{ position: "relative" }}><Tag size={42} color={pha(f, s(b, 9), DO, C.ok)} bg={f >= s(b, 9) ? "#ECFDF5" : "#FEF2F2"}>{f >= s(b, 9) ? 100 : 125}</Tag></Pop>)}</div></Card></Pop><Pop at={s(b, 9)} style={{ left: 1170, top: 270 }}><Person size={420} look="glasses" shirt={C.acc} mood="happy" /></Pop><Note left={330} top={700}>triệu đồng · số minh hoạ</Note></Phase>
    </>
  );
};

/* ---------- 05. Em vừa gọi Hà nào vậy? ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), em = w(b, 1, "em");
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>AI đưa <Acc>con số lạ?</Acc></>} steps={[[t1, <>Hỏi nó <Acc>một câu</Acc></>], [w(b, 0, "khoan"), <>Khoan chê <Acc>nó dở</Acc></>]]} />
        <Ro at={0} x={96} size={440} moc={[[em + 20, "blank"]]} />
        <Khi den={em - 2}><Bong at={6} x={300} y={236} size={76} c={C.acc}>125 triệu!</Bong></Khi>
        <Ng at={0} x={1400} size={430} {...BAN} mood="worried" moc={[[w(b, 0, "khoan"), "neutral"], [em, "happy"]]} />
        <Bong at={em - 2} x={930} y={222} size={68} c={EMERALD} duoi="phai">Em vừa gọi Hà nào vậy?</Bong>
        <So cx={962} k={muot(f, t1 - 4, t1 + 18, 0, 1)} L={390} />
        <BaHa at={[t1 + 16, t1 + 20, t1 + 24]} cx={962} gap={250} size={290} san={774} chu={50} />
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Schema linking" },
  "02": { S: B02, tag: "Ba cột, ba số" },
  "03": { S: B03, tag: "Hai chỗ dễ nhầm" },
  "04": { S: B04, tag: "Sửa danh bạ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DANHBA = LV.total;
export const LongDanhBa = LV.Video;
