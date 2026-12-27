import React from "react";
import { interpolateColors, useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Note, Strike,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing, nay,
} from "./longkit";
import { Person, namTay } from "./illus";
import { XeTai } from "./hinh";
import { DAT0, TO, Chu, Dau0, Ng, XucXac, Go } from "./canh";
import { Roi, Bong, Dau, Thung, Lup, Dat, Dam, ThungRac, Ten, Quan, KeKho } from "./vat";
import TJ from "../../videos/phan-vi-percentile/timings.json";
import BJ from "../../videos/phan-vi-percentile/beats.json";
import { ti, Khi, Tan } from "./mem";

/** 100 chấm = 1.000 đơn (mỗi chấm 10 đơn), đã xếp nhanh tới chậm. Tổng 3.000 nên trung bình đúng 30; vị trí 50/90/99 = 25/55/105 phút. */
const V = [9, 9, 10, 10, 10, 11, 11, 12, 12, 12, 13, 13, 13, 14, 14, 14, 15, 15, 15, 16, 16, 16, 17, 17, 17, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 21, 21, 21, 22, 22, 22, 23, 23, 23, 23, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 28, 28, 29, 29, 30, 31, 31, 32, 33, 34, 35, 36, 37, 38, 40, 41, 43, 44, 46, 47, 49, 51, 53, 55, 56, 60, 64, 69, 75, 81, 88, 96, 105, 112];
/* BẢN DÀI "Phân vị: người đứng cuối hàng" (slug phan-vi-percentile). CHƯA thu voice: timings ước lượng.
   Cột vẽ đúng tỷ lệ từ V. Số minh hoạ. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "phan-vi-percentile");
([["ba mươi phút", "30 phút"], ["Lấy một nghìn đơn", "Lấy 1.000 đơn"], ["hai mươi lăm phút", "25 phút"], ["chín trăm chín mươi", "990"], ["chín trăm", "900"], ["Năm mươi lăm phút", "55 phút"], ["năm mươi lăm phút", "55 phút"], ["Một trăm lẻ năm phút", "105 phút"], ["bảy mươi lăm phút", "75 phút"], ["chín mươi lăm phần trăm", "95%"], ["thứ chín mươi", "thứ 90"], ["không phẩy chín", "0,9"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const pha2 = (k: number, a: string, z: string) => interpolateColors(Math.min(1, Math.max(0, k)), [0, 1], [a, z]);
const mau = (i: number) => (i >= 98 ? C.bad : i >= 89 ? "#FB923C" : i >= 50 ? "#A78BFA" : "#C4B5FD");
const TIM = "#7C3AED", CAM = "#C2410C", LK = ["short", "bob", "long", "glasses", "bun", "curly"] as const, AO = [SKY, EMERALD, AMBER, C.acc, "#0F766E", "#6366F1"];
const NAMSAO = "M12 1.8 L15.1 8.4 L22.3 9.3 L17 14.2 L18.4 21.4 L12 17.8 L5.6 21.4 L7 14.2 L1.7 9.3 L8.9 8.4Z";
/** ngôi sao đặc, có khối; mat = vẽ mặt cau có */
const Ngoi: React.FC<{ size?: number; c?: string; mat?: boolean }> = ({ size = 120, c = AMBER, mat }) => <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", overflow: "visible" }}><path d={NAMSAO} fill={c} stroke={c} strokeWidth={1.6} strokeLinejoin="round" /><path d="M12 1.8 L15.1 8.4 L22.3 9.3 L17 14.2 L18.4 21.4 L12 17.8Z" fill="#1C1008" opacity={0.13} /><path d="M9.6 9.4 L11.4 5.4" stroke="#fff" strokeWidth={1.1} strokeLinecap="round" opacity={0.6} />{mat && <g stroke="#451A03" strokeLinecap="round" fill="none" strokeWidth={0.75}><path d="M8.4 9.9 L10.6 10.8 M15.6 9.9 L13.4 10.8" /><path d="M10 15.4 Q12 13.6 14 15.4" /><circle cx={9.9} cy={12.1} r={0.55} fill="#451A03" /><circle cx={14.1} cy={12.1} r={0.55} fill="#451A03" /></g>}</svg>;
/** tô bún bò; lanh 0..1: hết khói, nước ngả xanh, đóng đá */
const To: React.FC<{ size?: number; lanh?: number }> = ({ size = 300, lanh = 0 }) => { const f = useCurrentFrame(); return <svg width={size} height={size * 0.8} viewBox="0 0 300 240" style={{ display: "block", overflow: "visible" }}><g opacity={1 - lanh}>{[0, 1, 2].map((i) => <path key={i} d={`M${105 + i * 45} 80 q${Math.sin(f / 9 + i) * 14} -22 0 -40 q${-Math.sin(f / 9 + i) * 14} -18 0 -32`} fill="none" stroke="#CFC8C1" strokeWidth={9} strokeLinecap="round" />)}</g><ellipse cx={150} cy={108} rx={132} ry={30} fill="#C2410C" /><ellipse cx={150} cy={106} rx={116} ry={22} fill="#EA580C" /><path d="M60 106 Q90 92 120 106 T180 106 T240 104" fill="none" stroke="#FEF3C7" strokeWidth={9} strokeLinecap="round" /><path d="M72 112 Q110 122 150 112 T226 112" fill="none" stroke="#FEF3C7" strokeWidth={8} strokeLinecap="round" /><ellipse cx={120} cy={101} rx={24} ry={8} fill="#7C2D12" /><ellipse cx={182} cy={104} rx={22} ry={8} fill="#7C2D12" /><circle cx={150} cy={96} r={6} fill="#16A34A" /><circle cx={208} cy={98} r={5} fill="#16A34A" /><ellipse cx={150} cy={106} rx={118} ry={24} fill="#7DD3FC" opacity={lanh * 0.8} /><g opacity={lanh}><path d="M92 104 L100 62 L128 58 L134 102Z M150 108 L156 74 L190 70 L198 106Z" fill="#BAE6FD" /><path d="M100 62 L128 58 L124 76 L104 80Z M156 74 L190 70 L186 86 L160 90Z" fill="#fff" opacity={0.8} /></g><path d="M18 112 Q24 208 104 218 H196 Q276 208 282 112 Q230 140 150 140 Q70 140 18 112Z" fill="#fff" /><path d="M18 112 Q24 208 104 218 H196 Q276 208 282 112 Q230 140 150 140 Q70 140 18 112Z" fill="#E0F2FE" opacity={0.5 + lanh * 0.5} /><path d="M224 134 Q256 126 282 112 Q276 208 196 218 H168 Q216 190 224 134Z" fill="#0F172A" opacity={0.13} /><path d="M40 140 Q50 178 84 198" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><path d="M32 158 Q150 196 268 158 M40 172 Q150 208 260 172" fill="none" stroke={SKY} strokeWidth={6} /><rect x={104} y={216} width={92} height={16} rx={5} fill="#94A3B8" /></svg>; };
/** bàn gỗ hai chân */
const BanGo: React.FC<{ x: number; y: number; w: number; day?: number; z?: number }> = ({ x, y, w: W, day = DAT0, z = 1 }) => <svg width={W} height={day - y} style={{ position: "absolute", left: x, top: y, zIndex: z, overflow: "visible" }}><path d={`M${W * 0.12} 20 V${day - y} M${W * 0.88} 20 V${day - y}`} stroke="#8A5527" strokeWidth={24} /><path d={`M${W * 0.12 + 7} 20 V${day - y} M${W * 0.88 + 7} 20 V${day - y}`} stroke="#1C1008" strokeWidth={10} opacity={0.2} /><rect width={W} height={34} rx={9} fill="#B7793C" /><rect y={22} width={W} height={12} rx={6} fill="#1C1008" opacity={0.18} /><path d={`M14 8 H${W - 40}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} /></svg>;
/** quán bún bò: mặt quán có bảng tên */
const QuanBun: React.FC<{ size?: number }> = ({ size = 640 }) => <div style={{ position: "relative", width: size, height: size * 0.8 }}><Quan size={size} c={ROSE} /><div style={{ position: "absolute", left: 0, right: 0, top: size * 0.088, height: size * 0.115, display: "grid", placeItems: "center", ...TO(size * 0.078, "#fff") }}>BÚN BÒ</div></div>;
/** đồng hồ tròn, nêm tô k phần của một giờ */
const DongHo: React.FC<{ size?: number; k?: number; c?: string; children?: React.ReactNode }> = ({ size = 240, k = 0.5, c = TIM, children }) => { const a = Math.min(0.9999, Math.max(0, k)) * 2 * Math.PI, x = 100 + Math.sin(a) * 74, y = 100 - Math.cos(a) * 74; return <div style={{ position: "relative", width: size, height: size }}><svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block" }}><circle cx={100} cy={100} r={96} fill="#44403C" /><path d="M100 4 A96 96 0 0 1 100 196 A110 110 0 0 0 100 4Z" fill="#1C1008" opacity={0.25} /><circle cx={100} cy={100} r={82} fill="#fff" />{k > 0.002 && <path d={`M100 100 V26 A74 74 0 ${a > Math.PI ? 1 : 0} 1 ${x} ${y}Z`} fill={c} opacity={0.28} />}{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 24 V34" stroke="#A8A29E" strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d={`M100 100 L${100 + Math.sin(a) * 60} ${100 - Math.cos(a) * 60}`} stroke={c} strokeWidth={9} strokeLinecap="round" /><circle cx={100} cy={100} r={9} fill={c} /></svg>{children}</div>; };

/** tô bún nở: k 0..1, sợi phồng thành gò rồi trào qua miệng tô, rủ xuống bàn (đáy tô ở y = 232) */
const ToNo: React.FC<{ size?: number; k: number }> = ({ size = 360, k }) => {
  const h = 22 + 100 * k, go = (u: number, g: number) => `M${150 - 118 * u} 116 C${150 - 134 * u} ${116 - h * g} ${150 - 74 * u} ${108 - h * 1.12 * g} 150 ${108 - h * 1.12 * g} C${150 + 74 * u} ${108 - h * 1.12 * g} ${150 + 134 * u} ${116 - h * g} ${150 + 118 * u} 116`;
  const soi: [number, number, number][] = [[34, 104, -5], [56, 66, 4], [82, 92, -4], [112, 54, 5], [176, 74, -5], [206, 100, 4], [236, 62, -4], [262, 104, 5]];
  const net = (d: string, w: number, i: string | number) => <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#D9B45F" strokeWidth={w + 4} /><path d={d} stroke="#FEF3C7" strokeWidth={w} /></g>;
  return <svg width={size} height={size * 0.8} viewBox="0 0 300 240" style={{ display: "block", overflow: "visible" }}>
    <ellipse cx={150} cy={108} rx={132} ry={30} fill="#C2410C" /><ellipse cx={150} cy={106} rx={116} ry={22} fill="#EA580C" />
    <path d={`${go(1, 1)}Z`} fill="#F6DFA4" />{[1, 0.84, 0.68, 0.52, 0.36, 0.2].map((u, i) => net(go(u, 1 - i * 0.09), 9, i))}
    {([[-0.62, 0.3, 0.1, 0.62, 0.5, 0.34], [-0.42, 0.62, 0, 0.36, 0.66, 0.62], [-0.8, 0.12, -0.2, 0.42, 0.24, 0.1], [-0.1, 0.16, 0.34, 0.5, 0.82, 0.14], [-0.3, 0.86, 0.06, 0.66, 0.36, 0.88]] as const).map(([a, b, c, d, e, g], i) => net(`M${150 + a * 112} ${114 - h * 1.08 * b} Q${150 + c * 112} ${114 - h * 1.08 * d} ${150 + (c + e) * 56} ${114 - h * 0.54 * (d + g) + 6} T${150 + e * 112} ${114 - h * 1.08 * g}`, 9, `n${i}`))}
    <path d={`M${206} ${116 - h * 0.86} Q262 ${116 - h * 0.6} 268 116 H214 Q236 ${116 - h * 0.4} 206 ${116 - h * 0.86}Z`} fill="#1C1008" opacity={0.08} />
    <g transform={`translate(0 ${-h * 1.02 + 20})`}><ellipse cx={118} cy={96} rx={27} ry={10} fill="#7C2D12" transform="rotate(-14 118 96)" /><ellipse cx={180} cy={95} rx={25} ry={10} fill="#7C2D12" transform="rotate(13 180 95)" /><circle cx={148} cy={86} r={7} fill="#16A34A" /><circle cx={164} cy={90} r={5} fill="#16A34A" /></g>
    <path d="M18 112 Q24 208 104 218 H196 Q276 208 282 112 Q230 140 150 140 Q70 140 18 112Z" fill="#F0F9FF" /><path d="M224 134 Q256 126 282 112 Q276 208 196 218 H168 Q216 190 224 134Z" fill="#0F172A" opacity={0.13} /><path d="M32 158 Q150 196 268 158 M40 172 Q150 208 260 172" fill="none" stroke={SKY} strokeWidth={6} /><rect x={104} y={216} width={92} height={16} rx={5} fill="#94A3B8" />
    {soi.map(([x, L, d], i) => { const q = Math.min(1, Math.max(0, (k - 0.3 - (i % 4) * 0.07) / 0.42)), y0 = 112 + 27 * (1 - ((x - 150) / 132) ** 2); return q <= 0.02 ? null : net(`M${x} ${y0 - 14} Q${x + d} ${y0 + L * q * 0.45} ${x - d * 0.6} ${y0 + L * q}`, 9, `s${i}`); })}
    {[-1, 1].map((m) => { const q = Math.min(1, Math.max(0, (k - 0.55) / 0.45)); return q <= 0.02 ? null : <g key={m} transform={m > 0 ? "translate(300 0) scale(-1 1)" : undefined}>{net(`M26 ${104} Q${-6 - 4 * q} ${108 + 20 * q} ${2} ${112 + 114 * q}`, 9, "a")}{q > 0.9 && <g opacity={(q - 0.9) * 10}>{net("M2 226 Q-26 218 -30 226 Q-20 232 10 226 Q34 220 40 227", 9, "b")}</g>}</g>; })}
  </svg>;
};
const RONG = "#E3DFDA";
/** hàng năm sao xám, sao đầu sáng lên (mặt cau có) từ mốc sang */
const Sao5: React.FC<{ at: number; x: number; y: number; size?: number; sang: number }> = ({ at, x, y, size = 168, sang }) => { const f = useCurrentFrame(); return <>{[0, 1, 2, 3, 4].map((i) => <Pop key={i} at={at + i * 2} kieu="moc" style={{ left: x + i * size * 1.24, top: y }}><Ngoi size={size} c={RONG} /></Pop>)}{f >= sang && <div style={{ position: "absolute", left: x, top: y, zIndex: 2, transform: `scale(${1 + (1 - Math.min(1, swing(f, sang, 9, 160))) * 0.9})`, opacity: ti(f, sang, 5) }}><Ngoi size={size} mat /></div>}</>; };
/** tin nhắn trong khung chat; minh = bên mình gửi (nằm phải) */
const Tin: React.FC<{ at: number; y: number; minh?: string; size?: number; children: React.ReactNode }> = ({ at, y, minh, size = 60, children }) => <Pop at={at} kieu="moc" style={{ left: 40, right: 40, top: y, textAlign: minh ? "right" : "left" }}><div style={{ display: "inline-block", padding: "22px 40px 28px", borderRadius: 46, borderBottomRightRadius: minh ? 10 : 46, borderBottomLeftRadius: minh ? 46 : 10, background: minh ?? "#EFEBE6", textAlign: "left", whiteSpace: "nowrap", ...TO(size, minh ? "#fff" : C.ink) }}>{children}</div></Pop>;
/** màn hình máy đặt đứng trên mặt đất */
const ManHinh: React.FC<{ at: number; x: number; y: number; w: number; children?: React.ReactNode }> = ({ at, x, y, w: W, children }) => <Pop at={at} kieu="moc" style={{ left: x, top: y, width: W, height: DAT0 - y }}><div style={{ position: "relative", height: "100%", borderRadius: "46px 46px 0 0", background: "#fff", border: "10px solid #292524", borderBottom: 0, boxSizing: "border-box" }}>{children}</div></Pop>;
const DauChat: React.FC<{ c?: string; cao?: number; children: React.ReactNode }> = ({ c = "#FFE4E6", cao = 104, children }) => <div style={{ height: cao, background: c, borderRadius: "36px 36px 0 0", display: "flex", alignItems: "center", gap: 24, paddingLeft: 40, whiteSpace: "nowrap", ...TO(52) }}>{children}</div>;

/** vật rất to dâng lên từ mặt đất, không nảy */
const Len: React.FC<{ at: number; x: number; y: number; w: number; h: number; children: React.ReactNode }> = ({ at, x, y, w: W, h: H, children }) => { const f = useCurrentFrame(), k = muot(f, at - 1, at + 19, 0, 1); return <div style={{ position: "absolute", left: x, top: y, width: W, height: H, transform: `scaleY(${0.72 + 0.28 * k})`, transformOrigin: "50% 100%", opacity: muot(f, at - 1, at + 13, 0, 1) }}>{children}</div>; };

/* ---------- 00. Khách nhắn một đằng, chấm một nẻo ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), hai = w(b, 9, "hai"), nam = w(b, 9, "nằm");
  const quet = muot(f, nam - 4, nam + 26, -16, 13) + muot(f, nam + 26, nam + 58, 0, -11), quay = muot(f, 6, w(b, 0, "tiếng") + 8, 0, 1.97);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Giao trễ <Acc c={C.bad}>gần 2 tiếng</Acc></>} steps={[[t3, <>Phù…</>], [s(b, 2), <>Khách <Acc>nhắn lại</Acc></>], [s(b, 1), <>Quán nhắn <Acc c={ROSE}>xin lỗi</Acc></>]]} />
        <Ng at={0} x={70} size={520} shirt={ROSE} look="bun" mood="worried" moc={[[t3, "happy"]]} />
        <ManHinh at={0} x={660} y={228} w={1160}>
          <DauChat><To size={92} />Khách đặt bún bò</DauChat>
          <Pop at={3} kieu="moc" style={{ left: 40, right: 40, top: 118, height: 112, borderRadius: 30, background: "#FEF2F2" }}><div style={{ position: "absolute", left: 24, top: 8 }}><DongHo size={96} k={quay - Math.floor(quay)} c={C.bad} /></div><div style={{ position: "absolute", left: 146, top: 24, whiteSpace: "nowrap", ...TO(50, C.bad) }}>Đơn trễ gần 2 tiếng</div></Pop>
          <Tin at={s(b, 1)} y={246} minh={ROSE}>Dạ quán xin lỗi mình,<br />bún tới trễ quá ạ</Tin>
          <Tin at={w(b, 2, "dạ")} y={452}>Dạ, không sao đâu ạ</Tin>
        </ManHinh>
        <Note top={862} />
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Mở app lên…</>} steps={[[t5, <Acc c={C.bad}>Một sao</Acc>]]} />
        <Ng at={t4} x={70} size={520} shirt={ROSE} look="bun" mood="happy" moc={[[t5 + 6, "blank"]]} />
        <ManHinh at={t4 + 1} x={660} y={262} w={1160}><div style={{ textAlign: "center", paddingTop: 44, ...TO(70) }}>Đánh giá mới</div></ManHinh>
        <Sao5 at={t4 + 5} x={762} y={470} sang={t5} />
        <Note top={862} />
      </Phase>
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Tháng đó dính <Acc c={C.bad}>sáu cái như vậy</Acc></>} />
        {LK.map((l, i) => { const x = 104 + i * 290; return <React.Fragment key={l}>
          <Ng at={t6 + i * 2} x={x - 16} size={300} shirt={AO[i]} look={l} mood="worried" />
          <Pop at={t6 + 7 + i * 4} kieu="moc" style={{ left: x, top: 246 }}><svg width={268} height={296} style={{ position: "absolute", overflow: "visible" }}><path d="M34 0 H234 Q268 0 268 34 V222 Q268 256 234 256 H166 L134 292 L102 256 H34 Q0 256 0 222 V34 Q0 0 34 0Z" fill="#fff" stroke={C.bad} strokeWidth={6} /></svg><div style={{ position: "absolute", left: 60, top: 20 }}><Ngoi size={148} mat /></div>{[0, 1, 2, 3, 4].map((n) => <div key={n} style={{ position: "absolute", left: 24 + n * 46, top: 194 }}><Ngoi size={36} c={n ? RONG : AMBER} /></div>)}</Pop></React.Fragment>; })}
        <Note top={862} />
      </Phase>
      <Phase from={t7} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Quán <Acc>coi lại sổ</Acc></>} steps={[[t8, <>Không ai <Acc c="#047857">tính sai</Acc></>], [w(b, 7, "giao"), <>Giao trung bình <Acc>30 phút</Acc></>]]} />
        <Ng at={t7} x={90} size={480} shirt={ROSE} look="bun" mood="worried" moc={[[t8, "blank"]]} />
        <Len at={t7} x={610} y={236} w={1200} h={600}><svg width={1200} height={600} viewBox="0 0 1200 600" style={{ display: "block", overflow: "visible" }}><path d="M0 26 Q0 8 18 8 H1182 Q1200 8 1200 26 V600 H0Z" fill="#9F1239" /><path d="M28 30 Q320 -2 600 44 V586 Q320 540 28 572Z" fill="#FFFDF6" /><path d="M1172 30 Q880 -2 600 44 V586 Q880 540 1172 572Z" fill="#F7F1E3" /><path d="M600 44 V586" stroke="#1C1008" strokeWidth={6} opacity={0.18} /><path d="M520 34 Q570 36 600 44 V586 Q570 570 520 564Z M680 34 Q630 36 600 44 V586 Q630 570 680 564Z" fill="#1C1008" opacity={0.06} />{[210, 370].map((y) => <path key={y} d={`M70 ${y} Q320 ${y - 22} 556 ${y + 10}`} stroke="#E3D6B8" strokeWidth={5} fill="none" />)}</svg>
          <Chu at={t7 + 8} x={80} y={88} w={450} size={76} trai>1.000 đơn</Chu><Chu at={t7 + 16} x={80} y={250} w={500} size={76} trai>30.000 phút</Chu>
          <Chu at={w(b, 7, "trung")} x={890} y={84} w={500} size={60} c={C.ink3}>trung bình</Chu><Chu at={w(b, 7, "30")} x={890} y={150} w={560} size={230} c={TIM}>30</Chu><Chu at={w(b, 7, "30") + 6} x={890} y={410} w={400} size={76} c={TIM}>phút</Chu></Len>
        <Dau at={s(b, 8, 0.25)} x={730} y={642} size={90} c={C.ok} goc={-7}>TÍNH ĐÚNG</Dau>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Mấy người đợi <Acc c={C.bad}>2 tiếng</Acc>…</>} steps={[[nam, <>…nằm ở đâu <Acc>trong số 30?</Acc></>]]} />
        {([[770, 214, 250, "curly", C.bad, 0], [1180, 206, 260, "glasses", AMBER, 5], [1500, 510, 320, "long", "#0F766E", 10]] as const).map(([x, y, z, l, c, d], i) => { const k = muot(f, hai + d - 6, hai + d + 8, 0, 1) * (1 - muot(f, nam + d * 0.6, nam + d * 0.6 + 14, 0, 1)); return <div key={l} style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, k * 2.4), transform: i < 2 ? `translateY(${(1 - k) * 210}px)` : `translateX(${(k - 1) * 190}px)` }}><Person size={z} shirt={c} look={l} mood="worried" style={{ position: "absolute", left: x, top: y }} /></div>; })}
        <Len at={t9} x={640} y={0} w={1000} h={DAT0}><svg width={1000} height={840} style={{ overflow: "visible", display: "block" }}><g style={{ font: `800 700px ${DISPLAY}`, letterSpacing: "-.04em" }}>{Array.from({ length: 8 }, (_, i) => <text key={i} x={24 - i * 3} y={834} fill="#4C1D95">30</text>)}<text x={0} y={834} fill={TIM}>30</text></g></svg></Len>
        <Ng at={t9 + 3} x={70} size={400} shirt={ROSE} look="bun" mood="neutral" moc={[[nam + 30, "worried"]]} cam={1} z={3} />
        <div style={{ position: "absolute", left: 462, top: 288, zIndex: 2, opacity: ti(f, t9 + 9), transform: `rotate(${quet}deg)`, transformOrigin: "76px 360px" }}><div style={{ transform: "scaleX(-1)" }}><Lup size={440} /></div><div style={{ position: "absolute", left: 160, top: 80, width: 200, textAlign: "center", ...TO(170, C.bad), opacity: ti(f, nam + 30), transform: `rotate(${-quet}deg)` }}>?</div></div>
        <Note top={862} />
      </Phase>
    </>
  );
};

/* ---------- 01. Xếp hàng rồi chỉ tay ---------- */
const X0 = 110, ST = 16.6, YD = 770, PM = 3.2;
const cao = (n: number) => { const i = Math.min(99, Math.max(0, n - 1)), a = Math.floor(i), z = Math.min(99, a + 1); return (V[a] + (V[z] - V[a]) * (i - a)) * PM; };
const xCot = (n: number) => X0 + (n - 0.5) * ST;
/** mũi tên to chỉ xuống, đầu nhọn ở giữa đáy khung 120x166 (tâm x 47.5) */
const MuiChi: React.FC = () => <svg width={120} height={166} viewBox="0 0 120 166" style={{ display: "block", overflow: "visible" }}><path d="M27.5 14 a12 12 0 0 1 12 -12 H55.500 a12 12 0 0 1 12 12 V84 H92 Q104 86 97 97 L55 160 Q47.500 169 40 160 L-2 97 Q-9 86 3 84 H27.500Z" fill={C.bad} /><path d="M55.500 2 a12 12 0 0 1 12 12 V84 H92 Q104 86 97 97 L55 160 Q51 165 47.500 165 Q66 110 52 84 V2Z" fill="#1C1008" opacity={0.17} /><path d="M37 16 V76" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /></svg>;
const HANG: [number, "short" | "bob" | "long" | "glasses" | "bun" | "curly", string, number][] = [[12, "bun", EMERALD, 3], [17, "short", SKY, 5], [22, "bob", C.acc, 0], [25, "glasses", "#0F766E", 6], [38, "long", "#6366F1", 1], [55, "short", "#FB923C", 4], [105, "curly", C.bad, 2]];
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t6 = s(b, 6), t9 = s(b, 9), t10 = s(b, 10), t13 = s(b, 13), t14 = s(b, 14), xep = w(b, 0, "xếp");
  const toi9 = w(b, 6, "900") + 14, toi99 = w(b, 10, "990") + 14, n = muot(f, t6, toi9, 50, 90) + muot(f, t10, toi99, 0, 9);
  const M: [string, number, string, number, number, number, string, number][] = [["P50", 50, "25 phút", t3 + 8, w(b, 3, "25"), w(b, 5, "P50"), TIM, 235], ["P90", 90, "55 phút", toi9, s(b, 7), w(b, 8, "P90"), CAM, 168], ["P99", 99, "105 phút", toi99, s(b, 11), w(b, 12, "P99"), C.bad, 240]];
  const chi = s(b, 15), pv = w(b, 16, "phân"), no = muot(f, w(b, 13, "nở") - 6, w(b, 13, "đôi") + 12, 0, 1), them = w(b, 13, "coi");
  // người chậm nhất lách phía sau lưng cả hàng lên chen, không ai nhận quen, lủi về cuối
  const chen = muot(f, t2 - 8, t2 + 20, 0, 1) * (1 - muot(f, w(b, 2, "người") - 2, w(b, 2, "quen") + 14, 0, 1)), laAi = w(b, 2, "đây");
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dau0 at={0} size={88} base={<>1.000 đơn, <Acc>xếp một hàng</Acc></>} steps={[[t2, <>Khỏi chen, <Acc c={C.bad}>không có người quen</Acc></>], [s(b, 1), <>Nhanh trước, <Acc c={C.bad}>chậm sau</Acc></>]]} />
        <Dat y={YD} />
        {HANG.map(([v, l, c, i0], i) => { const a = xep + i * 3, k = muot(f, a, a + 26, 0, 1), cu = i === 6, q = cu ? chen : 0, x = 122 + (i0 + (i - i0) * k - q * 5.5) * 244, H = v * 2.9; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: cu ? 0 : i + 1, transform: `translate(${x}px, ${-Math.abs(Math.sin(k * Math.PI * 3)) * 16 - Math.sin(q * Math.PI * 4) ** 2 * 10}px)` }}><Pop at={i0 * 2} kieu="moc" style={{ left: 0, top: YD - H - 226, width: 226, height: H + 226 }}><Ng at={-90} x={0} y={0} size={226} shirt={c} look={l} mood={v > 100 ? "sick" : v > 50 ? "worried" : v < 30 ? "happy" : "neutral"} moc={cu ? [[t2 - 6, "happy"], [laAi + 6, "worried"]] : i < 2 ? [[t2 + 14, "blank"]] : []} /><div style={{ position: "absolute", left: 14, right: 14, top: 226, height: H, borderRadius: "12px 12px 0 0", background: c, boxShadow: "inset -26px 0 0 rgba(28,16,8,.15), inset 0 8px 0 rgba(255,255,255,.3)" }} /></Pop><div style={{ opacity: (1 - muot(f, a - 6, a, 0, 1) + muot(f, a + 24, a + 32, 0, 1)) * (1 - Math.min(1, q * 14)) }}><Chu at={i0 * 2 + 4} x={113} y={YD + 10} w={240} size={50}>{v} phút</Chu></div></div>; })}
        <Khi den={w(b, 2, "người") + 2}><Bong at={laAi - 10} x={496} y={322} size={60} c={SKY}>Quen ai vậy?</Bong></Khi>
        <Note top={862}>cột cao là đợi lâu · số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t13 - 2}>
        <Dau0 at={t3} size={84} base={<>Người <Acc>chính giữa</Acc> hàng</>} steps={[[s(b, 12), <>Đó là <Acc c={C.bad}>P99</Acc></>], [t10, <>Người thứ <Acc c={C.bad}>990</Acc></>], [t9, <>Cứ 10 người, <Acc c={CAM}>1 người đợi từ 55 phút</Acc></>], [s(b, 8), <>Đó là <Acc c={CAM}>P90</Acc></>], [t6, <>Đi tới người thứ <Acc c={CAM}>900</Acc></>], [s(b, 5), <><Acc>P50</Acc>, hay trung vị</>], [s(b, 4), <>Bún <Acc c={CAM}>còn nóng</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{V.map((v, i) => { const H = v * PM * swing(f, t3 - 4 + i * 0.16, 14, 150), sang = muot(n, i - 1.2, i + 0.2, 0, 1), dang = Math.max(0, 1 - Math.abs(n - 1 - i)); return <g key={i}><rect x={X0 + i * ST + 1.5} y={YD - H} width={ST - 3} height={H} rx={4} fill="#DEDAD5" /><rect x={X0 + i * ST + 1.5} y={YD - H} width={ST - 3} height={H} rx={4} fill={mau(i)} opacity={sang} /><rect x={X0 + i * ST + 1.5} y={YD - H} width={ST - 3} height={H} rx={4} fill={i >= 98 ? C.bad : i >= 89 ? CAM : TIM} opacity={dang} /></g>; })}</svg>
        <Dat y={YD} />
        <Chu at={t3 + 6} x={X0} y={YD + 12} w={400} size={46} c={C.ink2} trai>nhanh nhất</Chu><Pop at={t3 + 6} style={{ left: 1390, top: YD + 12, width: 380, textAlign: "right", ...TO(46, C.ink2) }}>chậm nhất</Pop>
        {M.map(([ten, k, ph, a, ap, an, c, h]) => { const x = xCot(k), y = YD - cao(k), g = muot(f, a, a + 10, 0, 1); return f < a ? null : <React.Fragment key={ten}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 2 }}><path d={`M${x} ${y} V${y - h * g} H${x - 90 * g}`} fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" /></svg>
          <Pop at={k === 50 ? ap : an} kieu="xoay" style={{ left: x - 338, top: y - h - 54, zIndex: 3 }}><div style={{ width: 250, height: 108, borderRadius: 24, background: c, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(82, "#fff"), lineHeight: "100px" }}>{k === 50 ? <Tan moc={[an - 3]}><span>giữa</span><span>{ten}</span></Tan> : ten}</div></Pop>
          <Pop at={ap} style={{ left: x - 510, top: y - h + 60, width: 424, textAlign: "right", zIndex: 3, ...TO(86, c) }}>{ph}</Pop></React.Fragment>; })}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${xCot(n) - 47.5}px, ${YD - cao(n) - 174 + Math.sin(f / 7) * 4 - muot(f, t3 + 2, t3 + 14, 60, 0)}px)`, opacity: ti(f, t3 + 2) }}><div style={{ transform: "scale(1.28)", transformOrigin: "47.5px 166px" }}><MuiChi /></div></div>
        {/* tô bún còn nóng đậu trên bảng P50 */}
        <Pop at={s(b, 4)} kieu="moc" style={{ left: xCot(50) - 338 + 25, top: YD - cao(50) - 235 - 54 - 193 * 0.8, zIndex: 3 }}><To size={200} /></Pop>
        {/* mười người, mỗi người đứng trước đúng một phần mười hàng */}
        {Array.from({ length: 10 }, (_, i) => { const a = t9 + i * 3, k = swing(f, a, 13, 170) * (1 - muot(f, t10 - 14 + i, t10 - 2 + i, 0, 1)); return k <= 0.001 ? null : <div key={i} style={{ position: "absolute", left: X0 + i * 166 + 2, top: YD - 162, zIndex: 4, transform: `scaleY(${k})`, transformOrigin: "50% 100%", opacity: Math.min(1, k * 3) }}><Person size={162} shirt={i === 9 ? C.bad : "#8B7BD8"} look={LK[(i * 5 + 1) % 6]} mood={i === 9 ? "worried" : "happy"} /></div>; })}
        <Note top={862}>mỗi cột 10 đơn, cao là lâu · số minh hoạ</Note>
      </Phase>
      <Phase from={t13} to={t14 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t13} size={88} base={<>Bún nở <Acc c={C.bad}>gấp đôi</Acc></>} steps={[[them, <>Coi như <Acc c="#047857">được thêm phần</Acc></>]]} />
        <BanGo x={480} y={640} w={880} />
        <Pop at={t13} kieu="moc" style={{ left: 520, top: 640 - 260 * 0.773 }}><To size={260} /></Pop><Chu at={t13} x={650} y={338} w={300} size={64} c={TIM}>25 phút</Chu>
        <Pop at={t13 + 2} kieu="moc" style={{ left: 910, top: 640 - 340 * 0.773 }}><ToNo size={340} k={no} /></Pop><Chu at={t13 + 2} x={1080} y={226} w={400} size={64} c={C.bad}>105 phút</Chu>
        <Ng at={t13} x={90} size={380} shirt={ROSE} look="bun" mood="worried" moc={[[them, "happy"]]} />
        <Ng at={t13 + 1} x={1390} size={430} shirt={C.bad} look="curly" mood="worried" moc={[[them + 8, "blank"]]} />
        <Note top={862} />
      </Phase>
      <Phase from={t14}>
        <Dat y={DAT0} />
        <Dau0 at={t14} size={88} base={<>Không cộng, <Acc c={C.bad}>không chia</Acc></>} steps={[[pv - 6, <>Cái đó gọi là <Acc>phân vị</Acc></>], [chi, <>Xếp hàng, <Acc>rồi chỉ tay</Acc></>]]} />
        <Ng at={t14} x={90} size={440} shirt={ROSE} look="bun" mood="neutral" moc={[[chi, "happy"]]} />
        <Khi den={chi + 6}><Pop at={t14} kieu="moc" style={{ left: 1090, top: DAT0 - 452 }}><ThungRac size={400} mo={1 - ti(f, chi - 8, 8)} /></Pop>
          {[["+", SKY, w(b, 14, "cộng")], ["÷", AMBER, w(b, 14, "chia")]].map(([t, c, a], i) => { const k = muot(f, a as number, (a as number) + 22, 0, 1); return <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: 1 - muot(k, 0.93, 1, 0, 1), transform: `translate(${640 + i * 210 + (1206 - 640 - i * 210) * k}px, ${650 + (k * -170) - Math.sin(k * Math.PI) * 170}px) rotate(${k * 200}deg) scale(${1 - k * 0.35})` }}><Pop at={t14 + 2 + i * 3} kieu="moc" style={{ left: 0, top: 0, width: 186, height: 186 }}><div style={{ width: 186, height: 186, borderRadius: 40, background: c as string, boxShadow: "inset 0 -20px 0 rgba(28,16,8,.17), inset 0 8px 0 rgba(255,255,255,.35)", textAlign: "center", ...TO(150, "#fff"), lineHeight: "158px" }}>{t}</div></Pop></div>; })}</Khi>
        {/* hàng người dưới băng rôn */}
        {[[660, 0], [1770, 6]].map(([x, d]) => <Pop key={x} at={pv - 6 + d} kieu="moc" style={{ left: x, top: 250 }}><div style={{ width: 20, height: DAT0 - 250, borderRadius: 8, background: "linear-gradient(90deg,#D9A066,#A8703A)" }} /></Pop>)}
        <Pop at={pv} kieu="quet" style={{ left: 670, top: 266, width: 1110, height: 150 }}><div style={{ height: 150, borderRadius: 14, background: C.acc, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(100, "#fff"), lineHeight: "134px" }}>phân vị</div></Pop>
        {[0, 1, 2, 3, 4].map((i) => { const cuoi = i === 4, a = chi - 4 + i * 3; return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, a, a + 18, 420, 0)}px)`, opacity: ti(f, a, 8), zIndex: 1 }}><Person size={236} shirt={cuoi ? C.bad : AO[i]} look={LK[(i + 1) % 6]} mood={cuoi ? "worried" : "neutral"} style={{ position: "absolute", left: 680 + i * 214, top: DAT0 - 236 }} /></div>; })}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, w(b, 15, "chỉ") - 6), transform: `translate(${muot(f, w(b, 15, "chỉ") - 6, w(b, 15, "chỉ") + 14, 760, 1606)}px, ${DAT0 - 236 - 142 + Math.sin(f / 6) * 5}px)` }}><MuiChi /></div>
      </Phase>
    </>
  );
};

/* ---------- 02. Hoà tan: viên sủi, mười ống thông nhau, quán trà đá, nồi nước lèo ---------- */
/** ly trà đá */
const TraDa: React.FC<{ size?: number }> = ({ size = 86 }) => <svg width={size} height={size * 1.5} viewBox="0 0 100 150" style={{ display: "block", overflow: "visible" }}><path d="M8 4 H92 L80 140 Q79 148 70 148 H30 Q21 148 20 140Z" fill="#E0F2FE" /><path d="M13 36 H87 L78 136 Q77 142 70 142 H30 Q23 142 22 136Z" fill="#D9A441" /><ellipse cx={50} cy={36} rx={37} ry={7} fill="#EFC66B" /><g fill="#fff" opacity={0.72}><rect x={24} y={26} width={26} height={26} rx={6} transform="rotate(-12 37 39)" /><rect x={52} y={30} width={25} height={25} rx={6} transform="rotate(14 64 42)" /><rect x={36} y={56} width={24} height={24} rx={6} transform="rotate(24 48 68)" /></g><path d="M74 4 H92 L80 140 Q79 148 70 148 H62 Q72 90 74 4Z" fill="#1C1008" opacity={0.1} /><path d="M20 16 L29 122" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.75} /></svg>;
/** dây chuyền vàng, vẽ theo khung 100x100 của Person cỡ size */
const DayVang: React.FC<{ size: number; day?: number }> = ({ size, day = 91 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M37.500 69 Q41 ${day - 2} 50 ${day - 2} Q59 ${day - 2} 62.500 69`} fill="none" stroke="#B45309" strokeWidth={4.4} strokeLinecap="round" /><path d={`M37.500 69 Q41 ${day - 2} 50 ${day - 2} Q59 ${day - 2} 62.500 69`} fill="none" stroke="#FBBF24" strokeWidth={3.2} strokeLinecap="round" strokeDasharray="0.1 3.6" /><path d={`M37.500 69 Q41 ${day - 2} 50 ${day - 2} Q59 ${day - 2} 62.500 69`} fill="none" stroke="#FDE68A" strokeWidth={1.1} strokeLinecap="round" /><circle cx={50} cy={day} r={5.4} fill="#D97706" /><circle cx={50} cy={day - 0.5} r={4.300} fill="#FBBF24" /><path d={`M47.600 ${day - 1.6} L50 ${day - 3.4} L52.400 ${day - 1.6}`} fill="none" stroke="#fff" strokeWidth={1} strokeLinecap="round" opacity={0.8} /></svg>;
/** ví da căng phồng, tiền thò ra */
const ViDay: React.FC<{ size?: number }> = ({ size = 190 }) => <svg width={size} height={size * 0.8} viewBox="0 0 190 152" style={{ display: "block", overflow: "visible" }}>{[[26, -9, "#4ADE80"], [44, -3, "#22C55E"], [62, 4, "#86EFAC"], [84, 10, "#4ADE80"]].map(([x, g, c], i) => <g key={i} transform={`rotate(${g} ${(x as number) + 40} 90)`}><rect x={x as number} y={6 + (i % 2) * 8} width={84} height={90} rx={5} fill={c as string} /><rect x={(x as number) + 9} y={15 + (i % 2) * 8} width={66} height={70} rx={4} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} /></g>)}<path d="M10 62 Q8 46 24 46 H166 Q182 46 180 62 L176 136 Q175 150 160 150 H30 Q15 150 14 136Z" fill="#7C2D12" /><path d="M140 46 H166 Q182 46 180 62 L176 136 Q175 150 160 150 H128 Q146 100 140 46Z" fill="#1C1008" opacity={0.2} /><path d="M24 60 H160" stroke="#FDBA74" strokeWidth={4} strokeDasharray="9 7" strokeLinecap="round" opacity={0.7} /><path d="M190 84 H146 a16 16 0 0 0 0 32 H190Z" fill="#92400E" /><circle cx={152} cy={100} r={8} fill="#FBBF24" /></svg>;
/** dây chuyền vàng rơi vào cổ từng người ngồi bàn; mo = độ hiện chung */
const VangCo: React.FC<{ at: number; x: number; z: number; mo: number }> = ({ at, x, z, mo }) => { const f = useCurrentFrame(); return f < at || mo <= 0 ? null : <div style={{ position: "absolute", left: x, top: DAT0 - z - nay(f, at, 9) * 60, opacity: ti(f, at, 5) * mo }}><DayVang size={z} day={74} /></div>; };
const NGOI: [number, number, string, (typeof LK)[number]][] = [[264, 360, EMERALD, "bob"], [504, 360, "#6366F1", "glasses"], [1682, 360, AMBER, "short"]];
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), tan = w(b, 1, "hoà"), do0 = w(b, 10, "đổ"), sao = s(b, 11);
  const ong = w(b, 7, "ông"), den = muot(f, ong - 2, ong + 24, 0, 1), caBan = w(b, 8, "cả"), day0 = w(b, 9, "tiền") - 4, day1 = w(b, 9, "vẫn") + 6, dk = muot(f, day0, day1, 0, 1), G: readonly [number, number] = [35 - 35 * dk, -80 + 60 * dk], TY = 480, xTay = 800 - TY / 2 + namTay(1, G)[0] * TY, xBill = xTay + muot(f, day1 - 4, w(b, 9, "mình") + 2, 0, 100), het = 1 - muot(f, t9 - 4, t9 + 10, 0, 1);
  const k1 = muot(f, t1 - 4, t1 + 14, 0, 1), chim = muot(f, t1 + 14, t1 + 30, 0, 1), sui = muot(f, tan, tan + 26, 0, 1);
  const deu = muot(f, t5, w(b, 5, "ra") + 8, 0, 1) * (1 - muot(f, t6 - 2, t6 + 24, 0, 1)), PX = 3.1, DAY = 664;
  const nh = muot(f, do0, do0 + 24, 0, 1), lan = muot(f, do0 + 26, w(b, 10, "tan") + 16, 0, 1), nhuom = lan * (1 - muot(f, w(b, 10, "tan") + 6, sao, 0, 1)), ks = muot(f, sao, sao + 24, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Sao trung bình <Acc c={C.bad}>không thấy họ?</Acc></>} steps={[[t1, <>Vì nó <Acc>hoà tan</Acc></>]]} />
        <Ng at={0} x={110} size={440} shirt={ROSE} look="bun" mood="neutral" moc={[[tan + 8, "worried"]]} />
        <Pop at={0} kieu="moc" style={{ left: 690, top: 266 }}><svg width={480} height={570} viewBox="0 0 480 570" style={{ display: "block", overflow: "visible" }}><ellipse cx={240} cy={564} rx={190} ry={10} fill="#1C1008" opacity={0.15} /><path d="M20 10 H460 L420 540 Q418 566 392 566 H88 Q62 566 60 540Z" fill="#E0F2FE" /><path d="M32 150 H448 L416 530 Q414 552 392 552 H88 Q66 552 64 530Z" fill="#A78BFA" /><ellipse cx={240} cy={150} rx={208} ry={24} fill="#C4B5FD" />
          <g transform={`translate(240 ${100 + chim * 300})`} opacity={f >= t1 + 13 ? 1 - sui : 0}><g transform={`scale(${1 - sui * 0.7}) rotate(${chim * 40})`}><rect x={-86} y={-46} width={172} height={92} rx={30} fill={C.bad} /></g></g>
          <ellipse cx={240} cy={390} rx={60 + sui * 130} ry={34 + sui * 90} fill={C.bad} opacity={0.4 * Math.sin(Math.min(1, sui * 1.02) * Math.PI)} />
          {Array.from({ length: 16 }, (_, i) => { const u = (((f * 2.4 + i * 37) % 260) / 260); return <circle key={i} cx={110 + ((i * 71) % 260)} cy={520 - u * 350} r={5 + (i % 4) * 3} fill="#fff" opacity={0.6 * Math.sin(u * Math.PI) * muot(f, tan - 4, tan + 8, 0, 1)} />; })}
          <path d="M380 10 H460 L420 540 Q418 566 392 566 H350 Q390 300 380 10Z" fill="#1C1008" opacity={0.08} /><path d="M66 60 L92 470" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} /><text x={240} y={276} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">trung bình</text></svg></Pop>
        <Pop at={3} kieu="moc" style={{ left: 1290, top: 0, width: 440, height: DAT0 }}><Person size={440} shirt={C.bad} look="curly" mood="worried" style={{ position: "absolute", left: 0, top: DAT0 - 440 }} /></Pop>
        <Khi den={t1 + 15} d={2}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${1410 - 580 * k1}px, ${716 - 396 * k1 - Math.sin(k1 * Math.PI) * 170}px) rotate(${-k1 * 20}deg)` }}><Pop at={4} kieu="moc" style={{ left: 0, top: 0, width: 200, height: 96 }}><div style={{ width: 200, height: 96, borderRadius: 32, background: C.bad, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16), inset 0 6px 0 rgba(255,255,255,.3)", textAlign: "center", ...TO(50, "#fff"), lineHeight: "84px" }}>2 tiếng</div></Pop></div></Khi>
        <Note top={862} />
      </Phase>
      <Phase from={t2} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Lấy <Acc>10 người</Acc></>} steps={[[w(b, 6, "có"), <><Acc c={C.bad}>Không ai</Acc> đợi 30 phút cả</>], [t5, <>Cộng lại chia 10, <Acc>đúng 30</Acc></>], [s(b, 4), <>1 người đợi <Acc c={C.bad}>2 tiếng</Acc></>], [s(b, 3), <>9 người đợi <Acc>20 phút</Acc></>]]} />
        {Array.from({ length: 10 }, (_, i) => { const cuoi = i === 9, a = cuoi ? s(b, 4) : s(b, 3) + i * 2, v0 = cuoi ? 120 : 20, day = muot(f, a, a + (cuoi ? 24 : 14), 0, 1), v = (v0 + (30 - v0) * deu) * day, x = 112 + i * 171, H = v * PX, song = Math.sin(f / 7 + i) * 2.5; return <React.Fragment key={i}>
          <Ng at={t2 + i * 2} x={x - 4} y={DAT0 - 156} size={156} shirt={cuoi ? C.bad : "#8B7BD8"} look={LK[(i * 5 + 1) % 6]} mood="neutral" moc={cuoi ? [[a, "worried"]] : [[a, "happy"], [w(b, 6, "có") + i, "blank"]]} />
          <Pop at={t2 + 4 + i * 2} kieu="cuon" style={{ left: x + 16, top: 226, width: 116, height: DAY - 226 }}><svg width={116} height={DAY - 226} style={{ display: "block", overflow: "visible" }}><rect width={116} height={DAY - 226} rx={18} fill="#E7EEF5" />{day > 0 && <path d={`M7 ${DAY - 233 - H + song} Q30 ${DAY - 233 - H - song * 2} 58 ${DAY - 233 - H} T109 ${DAY - 233 - H - song} V${DAY - 246} a13 13 0 0 1 -13 13 H20 a13 13 0 0 1 -13 -13Z`} fill={cuoi ? pha2(deu, C.bad, "#8B5CF6") : "#8B5CF6"} />}<path d={`M22 22 V${DAY - 262}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.65} /><path d={`M96 8 H100 a10 10 0 0 1 10 10 V${DAY - 244} a10 10 0 0 1 -10 10 H96Z`} fill="#1C1008" opacity={0.08} /></svg></Pop>
          <div style={{ position: "absolute", left: x + 4, top: DAY - 8 - H + 4, width: 140, textAlign: "center", opacity: ti(f, a + 5), ...TO(cuoi ? 44 : 50, "#fff"), fontVariantNumeric: "tabular-nums" }}>{Math.round(v)}</div></React.Fragment>; })}
        <Pop at={t2 + 8} kieu="quet" style={{ left: 122, top: DAY - 6 }}><svg width={1676} height={22} style={{ display: "block" }}><rect width={1676} height={22} rx={11} fill="#94A3B8" /><rect y={12} width={1676} height={10} rx={5} fill="#1C1008" opacity={0.16} /></svg></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 5, "ra")) }}><path d={`M108 ${DAY - 7 - 30 * PX} H1812`} stroke={AMBER} strokeWidth={7} strokeDasharray="22 14" strokeLinecap="round" /></svg>
        <Note top={862}>số phút đợi · mực nước vẽ đúng tỷ lệ · số minh hoạ</Note>
      </Phase>
      {/* quán trà đá: ông tỷ phú ngồi giữa, cả bàn thành tỷ phú, tờ tính tiền thì trượt về phía mình */}
      <Phase from={t7} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Ở <Acc c="#047857">quán trà đá</Acc></>} steps={[[w(b, 9, "vẫn"), <>…vẫn là <Acc c={C.bad}>mình trả</Acc></>], [t9, <>Tới lúc <Acc>trả tiền nước</Acc></>], [t8, <>Tính trung bình, <Acc c={CAM}>cả bàn đều giàu</Acc></>], [ong - 2, <>Có <Acc c={CAM}>ông tỷ phú</Acc> ghé quán</>]]} />
        {[128, 1770].map((x) => <Pop key={x} at={t7} kieu="moc" style={{ left: x, top: 236, width: 22, height: DAT0 - 236 }}><div style={{ height: DAT0 - 236, borderRadius: 8, background: "linear-gradient(90deg,#D9A066,#A8703A)" }} /></Pop>)}
        <Pop at={t7} kieu="quet" style={{ left: 100, top: 222, zIndex: 3 }}><svg width={1720} height={88} style={{ display: "block", overflow: "visible" }}>{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${i * 86} 0 H${(i + 1) * 86} V54 a43 30 0 0 1 -86 0Z`} fill={i % 2 ? "#fff" : EMERALD} />)}{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${i * 86} 54 a43 30 0 0 0 86 0`} fill="none" stroke="#1C1008" strokeWidth={5} opacity={0.1} />)}<rect width={1720} height={14} rx={6} fill="#047857" /></svg></Pop>
        {/* bảng treo trên cả bàn */}
        {[560, 1330].map((x) => <Pop key={x} at={w(b, 8, "trung") - 2} kieu="quet" style={{ left: x, top: 294, width: 10, height: 30 }}><div style={{ height: 30, background: "#A8A29E", borderRadius: 4 }} /></Pop>)}
        <Pop at={w(b, 8, "trung")} kieu="treo" style={{ left: 430, top: 318, width: 1040, zIndex: 2 }}><div style={{ height: 88, borderRadius: 20, background: "#FBBF24", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.14), inset 0 7px 0 rgba(255,255,255,.4)", textAlign: "center", whiteSpace: "nowrap", ...TO(66, "#451A03"), lineHeight: "76px" }}>trung bình: tỷ phú</div></Pop>
        {NGOI.map(([x, z, c, l], i) => <React.Fragment key={x}><Ng at={t7 + i * 2} x={x - z / 2} size={z} shirt={c} look={l} mood="neutral" moc={[[ong + 12, "blank"], [caBan + i * 3, "happy"]]} /><VangCo at={caBan + i * 3} x={x - z / 2} z={z} mo={het} /></React.Fragment>)}
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, ong - 2, 6), transform: `translate(${(1 - den) * 620}px, ${-Math.abs(Math.sin(den * Math.PI * 3)) * 12}px)` }}><Person size={TY} shirt="#334155" look="short" tie mood="happy" cam={muot(f, t9, t9 + 12, 0, 1)} camG={G} style={{ position: "absolute", left: 800 - TY / 2, top: DAT0 - TY }} /><div style={{ position: "absolute", left: 800 - TY / 2, top: DAT0 - TY }}><DayVang size={TY} day={78} /></div></div>
        <Ng at={t7 + 3} x={1480 - 215} size={430} shirt={ROSE} look="bun" mood="neutral" moc={[[ong + 12, "blank"], [caBan + 9, "happy"], [w(b, 9, "vẫn"), "blank"], [w(b, 9, "mình"), "worried"]]} /><VangCo at={caBan + 9} x={1480 - 215} z={430} mo={het} />
        {/* bàn nhựa thấp */}
        <Pop at={t7} kieu="moc" style={{ left: 110, top: 756, zIndex: 2 }}><svg width={1700} height={DAT0 - 756} style={{ display: "block", overflow: "visible" }}>{[40, 560, 1080, 1600].map((x, i) => <g key={x}><path d={`M${x} 20 H${x + 60} L${x + 60 + (i > 1 ? 12 : -8)} ${DAT0 - 756} H${x + (i > 1 ? 24 : 0) - 4}Z`} fill="#1D4ED8" /><path d={`M${x + 40} 20 H${x + 60} L${x + 60 + (i > 1 ? 12 : -8)} ${DAT0 - 756} H${x + 42 + (i > 1 ? 14 : -6)}Z`} fill="#1C1008" opacity={0.18} /></g>)}<rect y={14} width={1700} height={34} rx={10} fill="#1D4ED8" /><rect width={1700} height={26} rx={12} fill="#3B82F6" /><path d="M20 9 H1640" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} /></svg></Pop>
        {[146, 382, 985, 1594].map((x, i) => <Pop key={x} at={t7 + 4 + i * 2} kieu="moc" style={{ left: x - 43, top: 762 - 129, zIndex: 3 }}><TraDa /></Pop>)}
        <Pop at={ong + 24} kieu="moc" style={{ left: 570, top: 762 - 128, zIndex: 3 }}><ViDay size={160} /></Pop>
        {/* tờ tính tiền: tay ông tỷ phú đẩy từ sau lưng tờ giấy */}
        {f >= t9 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translateX(${xBill - 125}px)` }}><Pop at={t9 + 2} kieu="moc" style={{ left: 0, top: 762 - 184 }}><svg width={250} height={184} viewBox="0 0 250 184" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 8px 8px rgba(28,16,8,.22))" }}><path d="M0 10 L16 0 L32 10 L48 0 L64 10 L80 0 L96 10 L112 0 L128 10 L144 0 L160 10 L176 0 L192 10 L208 0 L224 10 L240 0 L250 8 V184 H0Z" fill="#fff" /><text x={125} y={70} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.bad}>tiền nước</text><path d="M22 96 H228" stroke="#A8A29E" strokeWidth={5} strokeDasharray="12 9" strokeLinecap="round" /><path d="M24 124 H130 M178 124 H226 M24 152 H104 M178 152 H226" stroke="#D6D3D1" strokeWidth={13} strokeLinecap="round" /></svg></Pop></div>}
        <Note top={862} />
      </Phase>
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={88} base={<>Đổ vô <Acc>nồi chung</Acc></>} steps={[[sao, <>Cái một sao thì <Acc c={C.bad}>không tan</Acc></>], [w(b, 10, "tan") - 3, <>…là <Acc>tan mất</Acc></>]]} />
        <Ng at={t10} x={90} size={370} shirt={ROSE} look="bun" mood="neutral" moc={[[sao + 6, "worried"]]} />
        <Pop at={t10} kieu="moc" style={{ left: 500, top: 330 }}><svg width={780} height={506} viewBox="0 0 620 402" style={{ display: "block", overflow: "visible" }}><ellipse cx={310} cy={394} rx={262} ry={10} fill="#1C1008" opacity={0.15} /><path d="M62 128 H30 a14 14 0 0 0 -14 14 V162 a14 14 0 0 0 14 14 H62 M558 128 H590 a14 14 0 0 1 14 14 V162 a14 14 0 0 1 -14 14 H558" fill="none" stroke="#475569" strokeWidth={17} /><ellipse cx={310} cy={84} rx={264} ry={48} fill="#64748B" /><ellipse cx={310} cy={86} rx={240} ry={38} fill="#EA580C" /><ellipse cx={310} cy={88} rx={222} ry={31} fill="#FB923C" /></svg></Pop>
        {/* cái "2 tiếng" rơi vô nồi rồi tan, người đợi đứng ngoài nhìn */}
        <svg width={0} height={0}><clipPath id="mieng"><path d="M-200 -400 H2200 V440 H1192 Q1150 486 890 488 Q630 486 588 440 H-200Z" /></clipPath></svg>
        <div style={{ position: "absolute", inset: 0, clipPath: nh > 0.6 ? "url(#mieng)" : undefined }}><div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - muot(lan, 0.55, 1, 0, 1), transform: `translate(${1455 - 680 * nh}px, ${244 + 170 * nh * nh - 330 * nh * (1 - nh) + 300 * lan}px) rotate(${-50 * nh}deg)`, transformOrigin: "115px 115px" }}><Pop at={t10 + 6} kieu="roi" style={{ left: 0, top: 0 }}><svg width={230} height={230} viewBox="0 0 230 230" style={{ display: "block", overflow: "visible" }}><circle cx={115} cy={115} r={112} fill={C.bad} /><path d="M115 3 A112 112 0 0 1 115 227 A130 130 0 0 0 115 3Z" fill="#1C1008" opacity={0.17} /><circle cx={115} cy={115} r={92} fill="#fff" /><text x={115} y={112} textAnchor="middle" style={{ font: `800 92px ${DISPLAY}` }} fill={C.bad}>2</text><text x={115} y={168} textAnchor="middle" style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.bad}>tiếng</text></svg></Pop></div></div>
        <Khi den={sao - 2} d={8}><Ng at={t10 + 2} x={1390} size={360} shirt={C.bad} look="curly" mood="worried" moc={[[do0 + 10, "blank"]]} /></Khi>
        <svg width={780} height={506} viewBox="0 0 620 402" style={{ position: "absolute", left: 500, top: 330, overflow: "visible", opacity: ti(f, t10 + 4) }}><g clipPath="url(#trong)"><clipPath id="trong"><ellipse cx={310} cy={88} rx={222} ry={31} /></clipPath><ellipse cx={310} cy={92} rx={60 + lan * 170} ry={8 + lan * 25} fill={C.bad} opacity={nhuom * 0.75} />{lan > 0 && [0, 1, 2].map((i) => { const u = ((f - do0 + i * 14) % 42) / 42; return <ellipse key={i} cx={310} cy={90} rx={50 + u * 170} ry={7 + u * 24} fill="none" stroke="#FED7AA" strokeWidth={5} opacity={(1 - u) * Math.min(1, lan * 4) * (1 - muot(f, sao + 20, sao + 50, 0, 1))} />; })}</g><path d="M46 84 A264 48 0 0 0 574 84 V338 a52 52 0 0 1 -52 52 H98 a52 52 0 0 1 -52 -52Z" fill="#94A3B8" /><path d="M46 84 A264 48 0 0 0 574 84 V100 A264 48 0 0 1 46 100Z" fill="#CBD5E1" /><path d="M478 121 Q548 110 574 84 V338 a52 52 0 0 1 -52 52 H440 Q500 240 478 121Z" fill="#0F172A" opacity={0.17} /><path d="M88 160 V322" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.5} /><text x={300} y={284} textAnchor="middle" style={{ font: `800 74px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">nồi chung</text></svg>
        {f >= sao && <div style={{ position: "absolute", left: 0, top: 0, zIndex: ks > 0.35 ? 4 : 0, opacity: ti(f, sao, 5), transform: `translate(${720 + 640 * ks}px, ${430 + (DAT0 - 400 - 430) * ks - 300 * Math.sin(ks * Math.PI) * 0.62 + (f > sao + 24 ? -nay(f, sao + 13, 11) * 60 : 0)}px) rotate(${(1 - ks) * -90}deg) scale(${0.45 + 0.55 * ks})` }}><Ngoi size={400} mat /><div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", opacity: 0 }}>1</div></div>}
        <Chu at={sao + 24} x={1564} y={330} w={500} size={92} c={C.bad}>1 sao</Chu>
        <Note top={862} />
      </Phase>
    </>
  );
};

/* ---------- 03. Ba con mèo: thân bằng nhau, đuôi dài ngắn khác nhau ---------- */
/** xe máy giao đồ ăn; lan = quãng đường đã chạy (bánh quay), be 0..1 = bánh trước xẹp, đầu xe chúi xuống */
const XeMay: React.FC<{ size?: number; lan?: number; be?: number }> = ({ size = 460, lan = 0, be = 0 }) => <svg width={size} height={size * 0.72} viewBox="0 0 300 216" style={{ display: "block", overflow: "visible" }}><ellipse cx={150} cy={211} rx={130} ry={6} fill="#1C1008" opacity={0.15} /><g transform={`rotate(${be * 3.6} 66 211)`}><rect x={6} y={26} width={112} height={92} rx={12} fill={ROSE} /><path d="M92 26 H106 a12 12 0 0 1 12 12 V106 a12 12 0 0 1 -12 12 H92Z" fill="#1C1008" opacity={0.17} /><path d="M18 36 H80" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} /><path d="M30 66 H92 Q90 92 61 92 Q32 92 30 66Z" fill="#fff" /><path d="M40 62 q6 -8 12 0 t12 0 t12 0" fill="none" stroke="#FEF3C7" strokeWidth={5} /><path d="M24 124 H150 Q160 124 160 136 L168 164 H196 L222 84 L238 88 L216 184 H112 Q104 146 70 146 H28 Q16 136 24 124Z" fill="#0EA5E9" /><path d="M150 160 H200 L196 184 H112 L110 172Z" fill="#1C1008" opacity={0.18} /><path d="M30 118 H142 Q152 118 152 128 H26 Q24 118 30 118Z" fill="#292524" /><path d="M224 88 L212 56 M196 58 L226 52" stroke="#57504A" strokeWidth={9} strokeLinecap="round" /><path d="M226 74 Q246 74 246 90 Q246 100 232 100 L222 98Z" fill="#FDE68A" /><path d="M222 140 Q262 128 280 164 L262 166 Q250 150 224 158Z" fill="#0284C7" /></g>{[66, 246].map((x) => { const e = x > 200 ? be : 0; return <g key={x} transform={`translate(0 ${e * 11})`}><path d={`M${x - 33 - 5 * e} 178 a${33 + 5 * e} 33 0 0 1 ${66 + 10 * e} 0 a${33 + 5 * e} ${33 - 11 * e} 0 0 1 ${-66 - 10 * e} 0Z`} fill="#26211F" /><circle cx={x} cy={178} r={19} fill="#CBD5E1" /><path d="M-17 0 H17 M0 -17 V17" transform={`translate(${x} 178) rotate(${(lan / (33 * size / 300)) * 57.3})`} stroke="#94A3B8" strokeWidth={4} /><circle cx={x} cy={178} r={7} fill="#475569" /></g>; })}</svg>;
const BanAn: React.FC<{ size?: number }> = ({ size = 460 }) => <svg width={size} height={size * 0.72} viewBox="0 0 300 216" style={{ display: "block", overflow: "visible" }}><ellipse cx={150} cy={211} rx={140} ry={6} fill="#1C1008" opacity={0.13} />{[1, -1].map((d) => <g key={d} transform={d < 0 ? "translate(300 0) scale(-1 1)" : undefined}><path d="M14 60 Q12 50 22 50 Q32 50 33 60 L40 140 H76 V156 H26Z" fill="#B7793C" /><path d="M32 154 V210 M70 154 V210" stroke="#8A5527" strokeWidth={10} strokeLinecap="round" /></g>)}<path d="M60 92 H240 L252 164 Q236 176 222 164 Q206 178 190 164 Q170 178 150 164 Q130 178 110 164 Q94 178 78 164 Q64 176 48 164Z" fill="#fff" /><path d="M60 92 H240 L252 164 Q236 176 222 164 Q206 178 190 164 Q170 178 150 164 Q130 178 110 164 Q94 178 78 164 Q64 176 48 164Z" fill={SKY} opacity={0.35} /><path d="M206 92 H240 L252 164 Q236 176 222 164 Q216 130 206 92Z" fill="#1C1008" opacity={0.12} /><path d="M150 170 V210 M118 210 H182" stroke="#8A5527" strokeWidth={13} strokeLinecap="round" /><rect x={52} y={82} width={196} height={16} rx={8} fill="#fff" /><rect x={52} y={90} width={196} height={8} rx={4} fill={SKY} opacity={0.35} /><path d="M88 82 L96 26 H204 L212 82Z" fill="#44403C" /><text x={150} y={66} textAnchor="middle" style={{ font: `800 32px ${DISPLAY}` }} fill="#fff">Tối T7</text></svg>;
const DienThoai: React.FC<{ size?: number }> = ({ size = 330 }) => <svg width={size * 0.62} height={size} viewBox="0 0 186 300" style={{ display: "block", overflow: "visible" }}><rect width={186} height={300} rx={28} fill="#292524" /><rect x={10} y={10} width={166} height={280} rx={20} fill="#F1F5F9" /><rect x={22} y={36} width={104} height={52} rx={18} fill="#fff" /><path d="M38 54 H108 M38 70 H86" stroke="#A8A29E" strokeWidth={8} strokeLinecap="round" /><rect x={22} y={102} width={122} height={52} rx={18} fill="#fff" /><path d="M38 120 H124 M38 136 H98" stroke="#A8A29E" strokeWidth={8} strokeLinecap="round" /><rect x={70} y={210} width={94} height={52} rx={20} fill="#7C3AED" />{[96, 117, 138].map((x) => <circle key={x} cx={x} cy={236} r={7} fill="#fff" />)}</svg>;
/** mèo ngồi thu lu: thân dài đúng 30 phút (165px), đuôi mọc thêm `duoi` px về bên phải; chân ở đáy khung cao 150 */
const Meo: React.FC<{ c: string; dam: string; duoi: number; pha?: number; to?: boolean }> = ({ c, dam, duoi, pha: ph = 0, to }) => { const f = useCurrentFrame(), n = Math.max(2, Math.round(duoi / 16)), P = Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return `${i ? "L" : "M"}${(140 + (25 + duoi - 13) * u).toFixed(1)} ${(128 - Math.sin(u * duoi / 74 - f / 11 + ph) * 13 * Math.min(1, u * 2.4) * Math.min(1, duoi / 60)).toFixed(1)}`; }).join(""); return <svg width={165} height={150} style={{ display: "block", overflow: "visible" }}>{duoi > 1 && <><path d={P} fill="none" stroke={dam} strokeWidth={29} strokeLinecap="round" strokeLinejoin="round" /><path d={P} fill="none" stroke={c} strokeWidth={23} strokeLinecap="round" strokeLinejoin="round" /><path d={P} fill="none" stroke={dam} strokeWidth={23} strokeDasharray="13 40" strokeDashoffset={-46} opacity={0.55} /></>}<path d="M18 150 Q-4 72 66 62 Q165 56 165 150Z" fill={c} /><path d="M118 74 Q165 86 165 150 H124 Q146 110 118 74Z" fill="#1C1008" opacity={0.13} /><path d="M104 72 q8 10 4 24 M124 80 q8 10 4 24" stroke={dam} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} /><path d="M10 42 L8 -4 L38 16 Q54 12 70 16 L100 -4 L98 42Z" fill={c} /><path d="M17 28 L16 10 L30 20Z M91 28 L92 10 L78 20Z" fill="#FDA4AF" /><ellipse cx={54} cy={52} rx={48} ry={40} fill={c} /><path d="M46 14 V28 M54 13 V30 M62 14 V28" stroke={dam} strokeWidth={6} strokeLinecap="round" opacity={0.8} />{[36, 72].map((x) => <g key={x}>{to ? <><circle cx={x} cy={50} r={9} fill="#fff" /><circle cx={x + 2} cy={50} r={5.500} fill="#1C1917" /></> : <path d={`M${x - 8} 51 q8 8 16 0`} stroke="#1C1917" strokeWidth={4.6} strokeLinecap="round" fill="none" />}</g>)}<path d="M49 63 H59 L54 69Z" fill="#F43F5E" /><path d="M54 69 q-7 8 -13 2 M54 69 q7 8 13 2" stroke="#1C1917" strokeWidth={3.4} fill="none" strokeLinecap="round" /><path d="M20 60 L2 57 M20 68 L3 71 M88 60 L106 57 M88 68 L105 71" stroke="#1C1917" strokeWidth={2.400} opacity={0.5} /><ellipse cx={46} cy={144} rx={17} ry={9} fill="#fff" opacity={0.85} /><ellipse cx={82} cy={144} rx={17} ry={9} fill="#fff" opacity={0.85} /></svg>; };
/** đồng hồ quay k 0..1 qua bốn tiếng: kim dài đi bốn vòng, kim ngắn chỉ tới số 4 */
const DongHo4: React.FC<{ size?: number; k: number }> = ({ size = 190, k }) => { const a = (k * 4 * Math.PI) / 6 + 1e-4, x = 100 + Math.sin(a) * 74, y = 100 - Math.cos(a) * 74; return <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block" }}><circle cx={100} cy={100} r={96} fill="#44403C" /><path d="M100 4 A96 96 0 0 1 100 196 A110 110 0 0 0 100 4Z" fill="#1C1008" opacity={0.25} /><circle cx={100} cy={100} r={82} fill="#fff" /><path d={`M100 100 V26 A74 74 0 0 1 ${x} ${y}Z`} fill={C.bad} opacity={0.28} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 24 V34" stroke="#A8A29E" strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d="M100 100 V38" stroke="#44403C" strokeWidth={6} strokeLinecap="round" transform={`rotate(${k * 1440} 100 100)`} /><path d="M100 100 V56" stroke={C.bad} strokeWidth={10} strokeLinecap="round" transform={`rotate(${k * 120} 100 100)`} /><circle cx={100} cy={100} r={9} fill={C.bad} /></svg>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t4 = s(b, 4), t8 = s(b, 8), t9 = s(b, 9), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13), t14 = s(b, 14), t15 = s(b, 15), gach = w(b, 14, "ít"), con = s(b, 10), q4 = Math.min(1, Math.max(0, (f - (t9 - 5)) / 38)), bo = w(b, 9, "shop"), PX = 5.5, XM = 330, lat = muot(f, t15 - 6, t15 + 12, 0, 1), di = muot(f, t15 - 4, t15 + 30, 0, 1100);
  const R: [string, number, string, string, number, number, string][] = [["#FDBA74", 55, "55 phút", "#EA580C", s(b, 5), 412, CAM], ["#CBD5E1", 75, "75 phút", "#64748B", s(b, 6), 624, CAM], ["#A8A29E", 240, "4 tiếng", "#57534E", s(b, 7), 836, C.bad]];
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Ba chỗ, trung bình <Acc>đều 30 phút</Acc></>} steps={[[s(b, 3), <>Trả lời <Acc>tin nhắn</Acc></>], [s(b, 2), <>Chờ bàn <Acc>tối thứ bảy</Acc></>], [s(b, 1), <>Giao <Acc>đồ ăn</Acc></>]]} />
        {[390, 960, 1530].map((x, i) => <React.Fragment key={x}><Pop at={i * 4} kieu="moc" style={{ left: x - 14, top: 440, width: 28, height: DAT0 - 440 }}><div style={{ width: 28, height: DAT0 - 440, background: "linear-gradient(90deg,#78716C,#44403C)", borderRadius: 6 }} /></Pop><Pop at={i * 4} kieu="moc" style={{ left: x - 125, top: 220, width: 250, height: 250 }}><DongHo size={250} k={0.5 * muot(f, 8 + i * 4, w(b, 0, "30") + 6, 0, 1)}><div style={{ position: "absolute", left: 18, top: 88, width: 104, textAlign: "center", ...TO(64, TIM), opacity: ti(f, w(b, 0, "30") - 4) }}>30</div></DongHo></Pop></React.Fragment>)}
        <Pop at={s(b, 1)} kieu="moc" style={{ left: 150, top: DAT0 - 331 }}><XeMay size={470} /></Pop>
        <Pop at={s(b, 2)} kieu="moc" style={{ left: 722, top: DAT0 - 334 }}><BanAn size={476} /></Pop>
        <Pop at={s(b, 3)} kieu="moc" style={{ left: 1425, top: DAT0 - 342 }}><DienThoai size={342} /></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* ba con mèo hiện hai lượt: đuôi mọc dần, rồi so trung bình với P90 */}
      {([[t4, t8 - 2], [t12, t14 - 2]] as const).map(([v0, v1], lan) => <Phase key={lan} from={v0} to={v1}>
        <Dau0 at={v0} size={84} base={lan ? <>Nhìn trung bình: <Acc>y như nhau</Acc></> : <>Giờ nhìn <Acc c={CAM}>P90</Acc></>} steps={lan ? [[w(b, 13, "biết"), <>Biết ngay <Acc c={C.bad}>chữa chỗ nào trước</Acc></>], [t13, <>Nhìn <Acc c={CAM}>P90</Acc>…</>]] : []} />
        {lan === 1 && <Pop at={w(b, 13, "chữa")} kieu="quet" style={{ left: 100, top: 634, width: 1720, height: 202 }}><div style={{ height: 202, borderRadius: 24, background: "#FEE2E2" }} /></Pop>}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, v0 + 4) }}><path d={`M${XM + 165} 222 V836`} stroke="#A78BFA" strokeWidth={7} strokeDasharray="18 13" strokeLinecap="round" /></svg>
        <Chu at={v0 + 6} x={XM + 185} y={220} w={460} size={46} c={TIM} trai>trung bình 30</Chu>
        {R.map(([c, p, t, dam, a, y, mc], i) => { const g = lan ? muot(f, t13 + i * 3, t13 + 18 + i * 5, 0, 1) : muot(f, a, a + (i === 2 ? 30 : 18), 0, 1), dai = (p - 30) * PX * g; return <React.Fragment key={t}><Dat y={y} />
          <Pop at={v0 + i * 3} kieu="moc" style={{ left: 112, top: y - 144, width: 200, height: 144, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>{i === 0 ? <XeMay size={194} /> : i === 1 ? <BanAn size={196} /> : <DienThoai size={144} />}</Pop>
          <Pop at={v0 + 3 + i * 3} kieu="moc" style={{ left: XM, top: y - 150 }}><Meo c={c} dam={dam} duoi={dai} pha={i * 2} to={g > 0.5} /></Pop>
          <div style={{ position: "absolute", left: i === 2 ? 1290 : XM + p * PX + 26, top: i === 2 ? y - 148 : y - 72, whiteSpace: "nowrap", opacity: muot(g, 0.7, 1, 0, 1), ...TO(i === 2 ? 88 : 72, mc) }}>{t}</div><div style={{ position: "absolute", left: XM + 192, top: y - 100, whiteSpace: "nowrap", opacity: ti(f, v0 + 8 + i * 3) * (1 - muot(g, 0, 0.16, 0, 1)), ...TO(84, TIM) }}>30 phút</div></React.Fragment>; })}
        {lan === 1 && <Dau at={w(b, 13, "chữa") + 4} x={590} y={660} size={64} goc={-5}>CHỮA TRƯỚC</Dau>}
        <Note top={862}>thân mèo là trung bình, chót đuôi là P90, vẽ đúng tỷ lệ · số minh hoạ</Note>
      </Phase>)}
      {/* còn hàng không shop: kim quay bốn tiếng, hàng còn đầy kệ, chỗ khách đứng thì trống */}
      <Phase from={t8} to={t12 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Khách hỏi: <Acc>còn hàng không?</Acc></>} steps={[[t11, <>…khách thì <Acc c={C.bad}>hết</Acc></>], [con, <>Hàng thì <Acc c="#047857">còn</Acc>…</>], [t9 - 3, <><Acc c={C.bad}>4 tiếng</Acc> sau, shop đáp</>]]} />
        <ManHinh at={t8} x={100} y={232} w={760}>
          <DauChat c="#EDE9FE">Nhắn shop</DauChat>
          <Tin at={w(b, 8, "còn")} y={122} size={56}>Còn hàng không shop?</Tin>
          <div style={{ position: "absolute", left: 122, top: 252, opacity: ti(f, t9 - 8) }}><DongHo4 size={186} k={q4} /></div><div style={{ position: "absolute", left: 338, top: 300, whiteSpace: "nowrap", opacity: ti(f, t9), ...TO(84, C.bad) }}>4 tiếng</div>
          <Tin at={w(b, 9, "dạ")} y={456} minh={TIM} size={56}>Dạ còn</Tin>
        </ManHinh>
        <Pop at={t8 + 2} kieu="moc" style={{ left: 920, top: DAT0 - 480 }}><KeKho cot={3} hang={3} o={150} cao={150} co={(i) => <Thung size={132} c={["#D9A066", "#C98B4E", "#E0B07C"][(i * 2) % 3]} />} /></Pop>
        <Chu at={con} x={1157} y={234} w={400} size={100} c="#047857">còn</Chu>
        <svg width={360} height={360} viewBox="0 0 100 100" style={{ position: "absolute", left: 1440, top: DAT0 - 360, overflow: "visible", opacity: ti(f, bo + 18) }}><path d="M9 98 C9.600 80 17.500 73.400 38 68 Q43.600 66 43.600 59 C37 54 34 47 34 38 V32 C34 20 41 14 50 14 C59 14 66 20 66 32 V38 C66 47 63 54 56.400 59 Q56.400 66 62 68 C82.500 73.400 90.400 80 91 98Z" fill={muot(f, t11, t11 + 9, 0, 1) > 0.5 ? "#FEF2F2" : "#F5F5F4"} stroke={pha2(ti(f, t11), "#D6D3D1", C.bad)} strokeWidth={1.8} strokeDasharray="4.500 3.400" strokeLinecap="round" /></svg>
        <Chu at={t11} x={1620} y={352} w={400} size={100} c={C.bad}>hết</Chu>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - muot(f, bo + 6, bo + 20, 0, 1), transform: `translate(${muot(f, bo - 2, bo + 22, 0, 330)}px, ${-Math.abs(Math.sin(muot(f, bo - 2, bo + 22, 0, 3 * Math.PI))) * 9}px)` }}><Ng at={t8 + 1} x={1440} size={360} shirt={SKY} look="bob" mood="happy" moc={[[t9 + 2, "neutral"], [t9 + 14, "blank"]]} /></div>
        <Note top={862} />
      </Phase>
      <Phase from={t14}>
        <Dat y={DAT0} />
        <Dau0 at={t14} size={84} base={<>Cam kết <Acc>đàng hoàng</Acc></>} steps={[[t15, <>95% đơn, <Acc c="#047857">tới trong 2 ngày</Acc></>], [gach, <>Ít ai ghi <Acc c={C.bad}>trung bình</Acc></>]]} />
        {[210, 850].map((x) => <Pop key={x} at={t14} kieu="moc" style={{ left: x, top: 420, width: 34, height: DAT0 - 420 }}><div style={{ height: DAT0 - 420, background: "linear-gradient(90deg,#D9A066,#A8703A)", borderRadius: 6 }} /></Pop>)}
        <Pop at={t14} kieu="moc" style={{ left: 110, top: 240, width: 880, height: 410 }}><div style={{ position: "relative", height: 410, borderRadius: 30, overflow: "hidden", background: lat < 0.5 ? "#57534E" : "#047857", boxShadow: "0 16px 30px -16px rgba(0,0,0,.4)", transform: `scaleY(${Math.max(0.02, Math.abs(Math.cos(lat * Math.PI)))})` }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 40, background: "#1C1008", opacity: 0.16 }} />
          {lat < 0.5 ? <><div style={{ position: "absolute", left: 0, right: 0, top: 58, textAlign: "center", ...TO(100, "#fff") }}>Trung bình<br />2 ngày</div><svg width={880} height={410} style={{ position: "absolute", left: 0, top: 0 }}><path d="M90 300 Q400 180 790 96" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, gach, gach + 14, 0, 1)} fill="none" stroke={ROSE} strokeWidth={24} strokeLinecap="round" opacity={ti(f, gach, 3)} /></svg></> : <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", ...TO(100, "#fff") }}><div style={{ fontSize: 160, lineHeight: 1.05 }}>95% đơn</div><div style={{ fontSize: 86 }}>trong 2 ngày</div></div>}</div></Pop>
        {/* xe tải thả 20 thùng: 19 kịp, 1 trễ */}
        {Array.from({ length: 20 }, (_, i) => { const tre = i === 19, a = tre ? w(b, 15, "tới") : t15 + 12 + i * 1.6, c = i % 5, h = Math.floor(i / 5); return <Roi key={i} at={a} x={1066 + c * 148} y={DAT0 - 112 * (h + 1)} cao={tre ? 70 : 90}><div style={{ position: "relative" }}><Thung size={140} c={tre ? "#FCA5A5" : "#D9A066"} /><svg width={140} height={112} viewBox="0 0 140 112" style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, a + 12) }}><circle cx={70} cy={64} r={33} fill={tre ? C.bad : "#059669"} />{tre ? <path d="M70 44 V66 L84 74" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : <path d="M54 65 L66 77 L87 52" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" />}</svg></div></Roi>; })}
        <Khi den={t15 + 32}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${di}px)`, zIndex: 3 }}><Pop at={t14 + 3} kieu="moc" style={{ left: 1040, top: DAT0 - 386 }}><XeTai size={760} lan={di} c="#059669" /></Pop></div></Khi>
        <Note top={862}>mỗi thùng 5% số đơn · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Bảng tính, rồi ba điều nhớ ---------- */
const GIO = [3, 3, 4, 9, 24, 31, 12, 5, 4, 3, 2];
/** 100 đĩa: lúc đầu rải đều 11 cột, sau dồn về đúng số GIO */
const DIA = (() => { const dau = Array.from({ length: 100 }, (_, j) => [j % 11, Math.floor(j / 11)]), dem = Array(11).fill(0) as number[], cho: number[] = [], toi: [number, number][] = []; dau.forEach(([c], j) => { if (dem[c] < GIO[c]) toi[j] = [c, dem[c]++]; else cho.push(j); }); let c = 0; cho.forEach((j) => { while (dem[c] >= GIO[c]) c++; toi[j] = [c, dem[c]++]; }); return dau.map((d, j) => ({ d, t: toi[j], thu: cho.indexOf(j) })); })();
const Co: React.FC<{ x: number; at: number; c: string; ten: string; trai?: boolean; children: React.ReactNode }> = ({ x, at, c, ten, trai, children }) => { const f = useCurrentFrame(); return <div style={{ position: "absolute", left: x, top: 0, zIndex: 2 }}><Pop at={at} kieu="moc" style={{ left: -13, top: 390, width: 26, height: DAT0 - 390 }}><div style={{ height: DAT0 - 390, borderRadius: 8, background: "linear-gradient(90deg,#8A817A,#57504A)" }} /></Pop><Pop at={at + 4} kieu="quet" style={{ left: trai ? -193 : 13, top: 398, width: 180 }}><svg width={180} height={104} style={{ display: "block", overflow: "visible", transform: trai ? "scaleX(-1)" : undefined }}><path d={`M0 0 Q50 ${10 + Math.sin(f / 9) * 5} 96 0 T180 ${4 + Math.sin(f / 9) * 5} V${98 + Math.sin(f / 9) * 5} Q140 108 96 98 T0 100Z`} fill={c} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 14, textAlign: "center", ...TO(64, "#fff") }}>{ten}</div></Pop><div style={{ position: "absolute", left: trai ? -330 : 28, top: 312, width: 300, textAlign: trai ? "right" : "left", opacity: ti(f, at + 8), ...TO(62, c), fontVariantNumeric: "tabular-nums" }}>{children}</div></div>; };
/** lồng cầu quay số trên chân đế: mỗi quả bóng là một số phút; quả "?" lăn ra khay ở mốc ra */
const LongCau: React.FC<{ at: number; x: number; f0: number; ra: number }> = ({ at, x, f0, ra }) => {
  const f = useCurrentFrame(), q = (f - f0) / 9, R = 176, k = nay(f, ra, 11), BO: [string, string, number, number][] = [["25", TIM, 0, 108], ["75", C.bad, 1.05, 112], ["25", TIM, 2.1, 100], ["75", C.bad, 3.15, 112], ["25", TIM, 4.2, 104], ["75", C.bad, 5.25, 108]];
  return <Pop at={at} kieu="moc" style={{ left: x, top: 230, width: 420, height: DAT0 - 230 }}><svg width={420} height={DAT0 - 230} viewBox={`0 0 420 ${DAT0 - 230}`} style={{ display: "block", overflow: "visible" }}>
    <path d="M200 190 L70 590 M200 190 L330 590" stroke="#8A5527" strokeWidth={24} strokeLinecap="round" /><path d="M208 200 L336 590" stroke="#1C1008" strokeWidth={8} opacity={0.2} strokeLinecap="round" /><rect x={30} y={584} width={340} height={22} rx={8} fill="#B7793C" />
    <circle cx={200} cy={190} r={R} fill="#E0F2FE" opacity={0.75} />
    {BO.map(([t, c, p, r], i) => { const a = q + p, bx = 200 + Math.cos(a) * r, by = 196 + Math.sin(a) * r * 0.94; return <g key={i} transform={`translate(${bx} ${by})`}><circle r={40} fill={c} /><path d="M12 -38 A40 40 0 0 1 12 38 A52 52 0 0 0 12 -38Z" fill="#1C1008" opacity={0.18} /><circle r={27} fill="#fff" /><text y={12} textAnchor="middle" style={{ font: `800 36px ${DISPLAY}`, letterSpacing: "-.04em" }} fill={c}>{t}</text></g>; })}
    <g fill="none" stroke="#64748B" strokeWidth={6}><circle cx={200} cy={190} r={R} strokeWidth={11} />{[0, 1, 2].map((i) => <ellipse key={i} cx={200} cy={190} rx={R * Math.abs(Math.cos(q * 0.7 + (i * Math.PI) / 3))} ry={R} opacity={0.5} />)}<path d={`M${200 - R} 190 H${200 + R}`} opacity={0.5} /></g><circle cx={200} cy={190} r={17} fill="#44403C" />
    <path d={`M200 190 L${200 + Math.cos(q) * 62} ${190 + Math.sin(q) * 62}`} stroke="#44403C" strokeWidth={13} strokeLinecap="round" /><circle cx={200 + Math.cos(q) * 62} cy={190 + Math.sin(q) * 62} r={15} fill={ROSE} />
    <path d="M118 512 H282 L268 556 H132Z" fill="#94A3B8" /><path d="M240 512 H282 L268 556 H232Z" fill="#1C1008" opacity={0.17} />
    {f >= ra && <g transform={`translate(200 ${478 - k * 74})`} opacity={ti(f, ra, 4)}><circle r={46} fill={AMBER} /><path d="M14 -44 A46 46 0 0 1 14 44 A60 60 0 0 0 14 -44Z" fill="#1C1008" opacity={0.18} /><circle r={32} fill="#fff" /><text y={18} textAnchor="middle" style={{ font: `800 52px ${DISPLAY}` }} fill={CAM}>?</text></g>}
  </svg></Pop>;
};
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t3 = s(b, 3), t5 = s(b, 5), t7 = s(b, 7), t8 = s(b, 8), t6 = s(b, 6), t9 = s(b, 9), t10 = s(b, 10), t12 = s(b, 12), cot = w(b, 2, "cột"), go = w(b, 2, "gõ"), ra = w(b, 2, "ra"), be = w(b, 6, "bể"), nhay = w(b, 6, "nhảy"), xui = w(b, 5, "một");
  const COT = [[1, "11:20", 25], [2, "11:25", 18], [3, "11:32", 41], [4, "11:40", 22]] as const;
  const xa = muot(f, t8, w(b, 8, "khách") + 4, 0, 1), P90 = 32 + 43 * xa, XX = (v: number) => 230 + v * 17.2, xl = XX(25), xr = XX(P90), giua = (xl + xr) / 2, tr = 14 + 96 * xa, YB = 612, lac = Math.sin(f / 7) * (1 + 7 * xa), hen = w(b, 8, "hên");
  const xx = muot(f, t6 - 10, be + 2, -760, 0), xep = muot(f, be, be + 14, 0, 1), ve = w(b, 9, "hồi"), GV: readonly [number, number] = [-6, -58], [vx, vy] = namTay(1, GV), rungVe = Math.sin(f / 2.3) * 1.6 * ti(f, ve, 12);
  const nangK = muot(f, t10, t12 + 26, 0, 1), sunX = 210 + nangK * 690, sunY = 470 - Math.sin(nangK * Math.PI * 0.5) * 250, don = w(b, 12, "dồn");
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Tự tính <Acc>thì dễ</Acc></>} steps={[[ra, <>Ra <Acc c={CAM}>P90</Acc></>], [s(b, 1), <>Bảng tính <Acc>có sẵn hàm</Acc></>]]} />
        <Ng at={0} x={90} size={460} shirt={ROSE} look="bun" mood="neutral" moc={[[ra, "happy"]]} />
        <Pop at={0} kieu="moc" style={{ left: 600, top: 226, width: 1210, height: DAT0 - 226 }}><div style={{ position: "absolute", left: 470, bottom: 0, width: 270, height: 80, background: "#78716C", clipPath: "polygon(22% 0,78% 0,100% 100%,0 100%)" }} />
          <div style={{ position: "absolute", left: 0, top: 0, width: 1210, height: 550, borderRadius: 34, background: "#292524" }}><div style={{ position: "absolute", inset: 20, borderRadius: 18, background: "#fff", overflow: "hidden" }}>
            <div style={{ height: 96, background: "#ECFDF5", display: "flex", alignItems: "center", gap: 24, padding: "0 30px", ...TO(54), whiteSpace: "nowrap" }}><span style={{ color: "#059669", fontStyle: "italic" }}>fx</span><span style={{ letterSpacing: "-.01em" }}><Go at={s(b, 1)} toi={s(b, 1, 1.3)}>=PERCENTILE(</Go><span style={{ color: "#059669" }}><Go at={cot} toi={cot + 10}>C2:C1001</Go></span><span style={{ color: CAM }}><Go at={go} toi={go + 14}>; 0,9)</Go></span></span></div>
            {["A", "B", "C"].map((t, i) => <div key={t} style={{ position: "absolute", left: [0, 170, 440][i], top: 96, width: [170, 270, 270][i], height: 414, boxSizing: "border-box", borderRight: "3px solid #E7E5E4", background: i === 2 ? `rgba(16,185,129,${0.2 * ti(f, cot)})` : undefined }}><div style={{ height: 74, background: "#F1EFEC", textAlign: "center", ...TO(42, "#78716C"), lineHeight: "70px" }}>{["đơn", "giờ đặt", "phút"][i]}</div>{COT.map((r, j) => <div key={j} style={{ height: 85, boxSizing: "border-box", borderTop: "3px solid #E7E5E4", textAlign: "center", ...TO(46, i === 2 ? C.ink : "#A8A29E"), lineHeight: "80px" }}>{r[i]}</div>)}</div>)}
            <div style={{ position: "absolute", left: 710, top: 96, right: 0, bottom: 0 }}><Chu at={ra} x={230} y={56} w={440} size={84} c={CAM}>P90</Chu><Chu at={ra + 6} x={230} y={140} w={440} size={200} c={CAM}>55</Chu><Chu at={ra + 9} x={230} y={350 - 8} w={440} size={52} c={CAM}>phút</Chu></div>
          </div></div></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* thanh kẹp phiếu trong bếp */}
      <Phase from={t3} to={t5 - 2}>
        <Dau0 at={t3} size={88} base={<>Nhớ <Acc>ba điều</Acc></>} steps={[[s(b, 4), <>1. Ít đơn, <Acc c={C.bad}>đừng xem P99</Acc></>]]} />
        <Pop at={t3} kieu="quet" style={{ left: 110, top: 236 }}><svg width={1700} height={54}><rect width={1700} height={54} rx={12} fill="#94A3B8" /><rect y={34} width={1700} height={20} rx={10} fill="#1C1008" opacity={0.2} /><path d="M20 12 H1600" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /></svg></Pop>
        {[0, 1, 2].map((i) => { const mo = i ? ti(f, s(b, 4)) * 0.72 : 0, a = t3 + 2 + i * 4; return <div key={i} style={{ position: "absolute", left: 170 + i * 560, top: 270, transform: `rotate(${Math.sin((f + i * 20) / 17) * 1.1}deg)`, transformOrigin: "50% 0", opacity: 1 - mo }}><Pop at={a} kieu="treo" style={{ left: 0, top: 0, width: 460, filter: "drop-shadow(0 12px 14px rgba(28,16,8,.22))" }}><div style={{ position: "relative", height: 548, background: "#FDEFC3", clipPath: "polygon(0 0,100% 0,100% 97%,95% 100%,90% 97%,85% 100%,80% 97%,75% 100%,70% 97%,65% 100%,60% 97%,55% 100%,50% 97%,45% 100%,40% 97%,35% 100%,30% 97%,25% 100%,20% 97%,15% 100%,10% 97%,5% 100%,0 97%)" }}><div style={{ height: 176, background: [C.bad, TIM, AMBER][i], textAlign: "center", ...TO(150, "#fff"), lineHeight: "168px" }}>{i + 1}</div>
          {i === 0 ? <><div style={{ position: "absolute", left: 50, top: 210 }}><Dam n={3} cot={3} o={120} mau={() => "#A8A29E"} at={a} /></div><div style={{ position: "absolute", left: 0, right: 0, top: 362, textAlign: "center", ...TO(120, C.bad) }}><Strike at={w(b, 4, "đừng")}>P99</Strike></div></> : i === 1 ? <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", ...TO(120, TIM), lineHeight: 1.15 }}>P50<br /><span style={{ color: CAM }}>P90</span></div> : <div style={{ position: "absolute", left: 95, top: 220 }}><DongHo size={270} k={0.5} c={CAM} /></div>}</div></Pop></div>; })}
        <Note top={862} />
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Có <Acc>50 đơn</Acc> thôi</>} steps={[[w(b, 6, "là") - 2, <>…là <Acc c={C.bad}>số nhảy</Acc></>], [t6, <>Shipper <Acc c={C.bad}>bể bánh</Acc> một bữa</>], [xui, <>P99 chỉ là <Acc c={C.bad}>một người xui nhất</Acc></>]]} />
        <Khi den={t6 - 4}><div style={{ position: "absolute", left: 110, top: DAT0 - 560 }}><Dam n={50} cot={10} o={84} at={t5} mau={(i) => (i === 49 ? pha2(ti(f, xui), "#A8A29E", C.bad) : "#A8A29E")} /></div>
        <div style={{ position: "absolute", left: 110, top: DAT0 - 140, width: 840, textAlign: "center", opacity: ti(f, t5 + 8), ...TO(104, C.ink2) }}>50 đơn</div>
        <Ten at={xui + 2} d="M958 664 Q1010 690 1070 690" c={C.bad} net={9} /></Khi>
        <Ng at={xui} x={1060} size={420} shirt={C.bad} look="curly" mood="worried" moc={[[nhay - 4, "sick"]]} />
        {/* shipper chạy tới thì bể bánh trước, xe chúi đầu */}
        {f >= t6 - 11 && <div style={{ position: "absolute", left: 180, top: DAT0 - 600 * 0.72, transform: `translateX(${xx}px)`, opacity: muot(f, t6 - 10, t6 - 4, 0, 1) }}>
          <XeMay size={600} lan={xx + 760} be={xep} />
          <div style={{ position: "absolute", left: 0, top: 0, width: 600, height: 432, transform: `rotate(${xep * 3.6}deg)`, transformOrigin: "132px 422px" }}><div style={{ position: "absolute", left: 110, top: 240 - 290 }}><Ng at={-90} x={0} y={0} size={290} shirt={EMERALD} look="short" mood="happy" moc={[[be + 2, "worried"]]} cam={1} camG={[12, -72]} /><svg width={290} height={290} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M30.500 33 C28 14 38 7.500 50 7.500 C62 7.500 72 14 69.500 33 Q60 26.500 50 26.500 Q40 26.500 30.500 33Z" fill="#047857" /><path d="M58 8.400 C68 11 71.500 20 69.500 33 Q66 30.400 62 28.800 Q66 18 58 8.400Z" fill="#1C1008" opacity={0.17} /><path d="M36 20 Q39 13 46 11.500" stroke="#fff" strokeWidth={2.400} strokeLinecap="round" fill="none" opacity={0.5} /></svg></div></div>
          <svg width={600} height={432} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{[0, 1, 2, 3, 4].map((i) => { const u = Math.min(1, Math.max(0, (f - be - i * 3) / 17)); return <circle key={i} cx={560 + u * (52 + i * 11)} cy={404 - u * (14 + (i % 3) * 26)} r={8 + u * 17} fill="#CBD5E1" opacity={u > 0 ? (1 - u) * 0.9 : 0} />; })}</svg>
        </div>}
        <Pop at={xui + 6} kieu="moc" style={{ left: 1520, top: 330, width: 290, height: DAT0 - 330 }}><div style={{ position: "absolute", left: 130, top: 200, width: 30, bottom: 0, background: "linear-gradient(90deg,#8A817A,#57504A)" }} /><div style={{ position: "absolute", left: 0, top: 0, width: 290, height: 290, borderRadius: 30, background: "#292524", boxShadow: "inset 0 -16px 0 rgba(255,255,255,.08)", textAlign: "center", transform: `rotate(${f > nhay ? Math.sin((f - nhay) / 2.4) * 5 * Math.max(0, 1 - (f - nhay) / 34) : 0}deg)` }}><div style={{ ...TO(66, "#D6D3D1"), marginTop: 18 }}>P99</div><div style={{ ...TO(138, "#FCA5A5"), lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, nhay - 4, nhay + 18, 62, 140))}</div></div></Pop>
        <Note top={862}>đơn vị: phút · số minh hoạ</Note>
      </Phase>
      {/* cầu treo giữa P50 và P90 */}
      <Phase from={t7} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>2. Đặt <Acc>P90 cạnh P50</Acc></>} steps={[[w(b, 8, "khách"), <>…khách càng <Acc c={C.bad}>hên xui</Acc></>], [t8, <>Cách nhau <Acc c={C.bad}>càng xa</Acc>…</>]]} />
        <Ng at={t7} x={100} size={320} shirt={ROSE} look="bun" mood="neutral" moc={[[w(b, 8, "khách"), "worried"]]} />
        <Co x={xl} at={t7} c={TIM} ten="P50" trai>25 phút</Co>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transform: `translateX(${xr}px)` }}><Co x={0} at={w(b, 7, "P90")} c={CAM} ten="P90">{Math.round(P90)} phút</Co></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 1, opacity: ti(f, w(b, 7, "P90") + 4) }}><path d={`M${xl} ${YB} Q${giua} ${YB + tr * 2} ${xr} ${YB}`} fill="none" stroke="#8A5527" strokeWidth={26} strokeLinecap="round" /><path d={`M${xl} ${YB - 5} Q${giua} ${YB - 5 + tr * 2} ${xr} ${YB - 5}`} fill="none" stroke="#D9A066" strokeWidth={14} strokeLinecap="round" strokeDasharray="30 7" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${giua - 140}px, ${YB + tr - 288}px) rotate(${lac}deg)`, transformOrigin: "140px 280px" }}><Ng at={w(b, 7, "P90") + 6} x={0} y={0} size={280} shirt={AMBER} look="short" mood="happy" moc={[[t8 + 8, "neutral"], [w(b, 8, "khách"), "worried"]]} /></div>
        {[[0, 3, 5, C.bad], [1, 6, 2, SKY]].map(([i, a, z, c]) => { const k = nay(f, hen + (i as number) * 5, 13); return f < hen + (i as number) * 5 ? null : <div key={i as number} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${(i ? 1250 : 800) + (i ? 1 : -1) * k * 110}px, ${DAT0 - 114 - k * 34}px) rotate(${k * (i ? 200 : -200)}deg)`, opacity: ti(f, hen + (i as number) * 5, 4) }}><XucXac size={120} n={k > 0.3 ? (a as number) : (z as number)} c={c as string} /></div>; })}
        <Note top={862}>khoảng cách hai cột vẽ đúng tỷ lệ phút · số minh hoạ</Note>
      </Phase>
      {/* đặt tô bún mà như cầm vé số chờ lồng quay */}
      <Phase from={t9} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Đặt <Acc c={CAM}>tô bún</Acc>…</>} steps={[[ve, <>…hồi hộp như <Acc c={C.bad}>dò vé số</Acc></>]]} />
        <Pop at={t9} kieu="moc" style={{ left: 110, top: 300 }}><div style={{ position: "relative", width: 330, height: DAT0 - 300, borderRadius: 48, background: "#292524", boxShadow: "inset -10px 0 0 rgba(255,255,255,.12)" }}><div style={{ position: "absolute", inset: 16, borderRadius: 34, background: "#fff", overflow: "hidden" }}><div style={{ height: 260, background: "#FFE4E6", display: "grid", placeItems: "center" }}><To size={230} /></div><div style={{ textAlign: "center", ...TO(54), marginTop: 22 }}>1 tô bún</div><div style={{ margin: "26px 34px 0", height: 92, borderRadius: 26, background: "#047857", textAlign: "center", ...TO(52, "#fff"), lineHeight: "82px" }}>đã đặt</div></div></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 1, transform: `translate(${460 + vx * 460}px, ${DAT0 - 460 + vy * 460}px) rotate(${-7 + rungVe}deg)` }}><Pop at={t9 + 3} kieu="moc" style={{ left: -62, top: -196 }}><svg width={390} height={216} viewBox="0 0 390 216" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 9px 9px rgba(28,16,8,.22))" }}><rect width={390} height={216} rx={16} fill="#FEF3C7" /><path d="M0 16 Q0 0 16 0 H374 Q390 0 390 16 V74 H0Z" fill={ROSE} /><text x={195} y={56} textAnchor="middle" style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">VÉ SỐ</text><text x={195} y={160} textAnchor="middle" style={{ font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#451A03">? ? phút</text><path d="M80 188 H310" stroke="#D9A066" strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" /></svg></Pop></div>
        <Ng at={t9 + 1} x={460} size={460} shirt={AMBER} look="short" mood="neutral" moc={[[ve, "worried"]]} cam={1} camG={GV} z={2} />
        <LongCau at={t9 + 4} x={1390} f0={t9} ra={w(b, 9, "vé")} />
        <Note top={862}>số trên bóng là phút giao · số minh hoạ</Note>
      </Phase>
      {/* chồng đĩa theo giờ */}
      <Phase from={t10}>
        <div style={{ position: "absolute", left: 100, top: 215, width: 1720, height: 555, borderRadius: "30px 30px 0 0", background: "linear-gradient(#BAE6FD,#F0F9FF)", overflow: "hidden", opacity: ti(f, t10) }}><svg width={1720} height={555} style={{ overflow: "visible" }}><g transform={`translate(${sunX - 100} ${sunY - 215 + 60})`}>{Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -58 V-72" stroke="#FBBF24" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 36 + f * 0.6})`} />)}<circle r={46} fill="#FBBF24" /><circle cx={-12} cy={-14} r={15} fill="#fff" opacity={0.4} /></g></svg></div>
        <Dau0 at={t10} size={84} base={<>3. Tách <Acc>theo giờ</Acc></>} steps={[[w(b, 12, "như"), <>…như <Acc c={C.bad}>giờ cơm trưa</Acc></>], [t12, <>Dồn vô <Acc c={C.bad}>một khúc</Acc></>], [s(b, 11), <>Đơn chậm ít khi <Acc>rải đều</Acc></>]]} />
        <Dat y={770} />
        {GIO.map((_, i) => <Chu key={i} at={t10 + i} x={200 + i * 152} y={782} w={150} size={48} c={(i === 4 || i === 5) && f >= don + 20 ? C.bad : C.ink2}>{i + 7}h</Chu>)}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{DIA.map(({ d, t, thu }, j) => { const a = don - 4 + thu * 0.55, k = thu < 0 ? 0 : muot(f, a, a + 20, 0, 1), r = muot(f, t10 + 2 + d[1] * 2, t10 + 14 + d[1] * 2, 0, 1), x0 = 200 + d[0] * 152, y0 = 770 - (d[1] + 1) * 13.6, x1 = 200 + t[0] * 152, y1 = 770 - (t[1] + 1) * 13.6, nong = t[0] === 4 || t[0] === 5 ? muot(f, don + 14 + t[1] * 0.4, don + 26 + t[1] * 0.4, 0, 1) : 0, R = Math.sin(((f - s(b, 11)) / 2.4)) * 2.5 * (f > s(b, 11) ? Math.max(0, 1 - (f - s(b, 11)) / 30) : 0); return <g key={j} opacity={r} transform={`translate(${x0 + (x1 - x0) * k + R} ${y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 90 - (1 - r) * 40})`}><path d="M-60 0 H60 Q52 12 26 12.6 H-26 Q-52 12 -60 0Z" fill="#fff" /><path d="M-60 0 H60 Q52 12 26 12.6 H-26 Q-52 12 -60 0Z" fill={pha2(nong, "#8B7BD8", C.bad)} /><rect x={-60} y={0} width={120} height={4} rx={2} fill="#fff" opacity={0.55} /></g>; })}</svg>
        <Note top={862}>mỗi chiếc đĩa là một đơn chậm hơn 55 phút, xếp theo giờ đặt · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), xM = (v: number) => (v / 120) * 1130, BIN = Array.from({ length: 12 }, (_, i) => V.filter((v) => v >= i * 10 && v < i * 10 + 10).length);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 40, height: 650, boxSizing: "border-box" }}>
          <Pop at={w(b, 0, "thời")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Thời gian giao tháng này: trung bình, P50, P90</UserBubble></Pop>
          <div style={{ display: "flex", gap: 24, marginTop: 34 }}>{([["trung bình", "30", C.ink], ["P50", "25", "#7C3AED"], ["P90", "55", "#C2410C"]] as [string, string, string][]).map(([t, v, c], i) => <Pop key={t} at={s(b, 1) + i * 5} style={{ position: "relative", flex: 1, border: `1px solid ${C.line}`, borderRadius: 22, padding: "26px 34px" }}><div style={{ font: `600 36px ${FONT}`, color: C.ink3 }}>{t}</div><div style={{ font: `800 110px/1.1 ${DISPLAY}`, letterSpacing: "-.05em", color: c }}>{v}<span style={{ font: `600 36px ${FONT}`, letterSpacing: 0, color: C.ink3 }}> phút</span></div></Pop>)}</div>
          <Pop at={s(b, 2)} style={{ position: "relative", marginTop: 30, background: "#1C1917", borderRadius: 18, padding: "22px 30px", font: `500 28px/1.5 monospace`, color: "#E7E5E4" }}><span style={{ color: "#C4B5FD" }}>SELECT AVG</span>(phut), <span style={{ color: "#C4B5FD" }}>quantile</span>(0.5)(phut), <span style={{ color: "#C4B5FD" }}>quantile</span>(0.9)(phut)<br /><span style={{ color: "#C4B5FD" }}>FROM</span> don_giao <span style={{ color: "#FCD34D" }}>WHERE ngay_dat &gt;= '2026-11-01'</span></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={835}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Dashboard"><div style={{ height: 650, position: "relative" }}><div style={{ position: "absolute", left: 60, top: 30, font: `700 38px ${FONT}` }}>Số đơn theo phút giao</div>
          {BIN.map((n, i) => { const H = n * 8.2 * lerp(f, t3 + i, t3 + i + 12, 0, 1); return <div key={i} style={{ position: "absolute", left: 70 + xM(i * 10), top: 560 - H, width: xM(10) - 8, height: H, background: i > 5 ? "#FB923C" : "#C4B5FD", borderRadius: "8px 8px 0 0" }} />; })}<div style={{ position: "absolute", left: 60, right: 40, top: 560, height: 4, background: "#A8A29E" }} />{[0, 30, 60, 90].map((v) => <div key={v} style={{ position: "absolute", left: 40 + xM(v), top: 574, width: 60, textAlign: "center", font: `600 28px ${FONT}`, color: C.ink3 }}>{v}</div>)}
          {([["trung vị 25", 25, "#7C3AED", w(b, 3, "vị") - 6, 130, true], ["trung bình 30", 30, C.bad, w(b, 3, "bình") - 6, 130, false]] as [string, number, string, number, number, boolean][]).map(([t, v, c, at, y, L]) => <Pop key={t} at={at} style={{ left: 70 + xM(v) - 3, top: y }}><div style={{ width: 6, height: 430, background: c }} /><div style={{ position: "absolute", top: -4, left: L ? undefined : 18, right: L ? 18 : undefined, font: `700 36px ${FONT}`, color: c, whiteSpace: "nowrap" }}>{t}</div></Pop>)}
          <Pop at={s(b, 4)} style={{ left: 790, top: 330 }}><Tag color="#C2410C" bg="#FFEDD5" size={44}>cái đuôi</Tag></Pop></div></AppWindow></Pop>
        <Note left={330} top={835}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}>
        <Pop at={t5} style={{ left: 330, top: 200, width: 1260 }}><Card style={{ padding: 0, overflow: "hidden" }}>{[["đơn", "giờ đặt", "giờ giao tới"], ["DH-2041", "11:32", ""], ["DH-2042", "11:35", ""], ["DH-2043", "11:41", ""]].map((r, i) => <div key={i} style={{ display: "flex", height: 108, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, background: i ? undefined : "#F5F5F4", font: `${i ? 700 : 600} ${i ? 42 : 36}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: 420, paddingLeft: 44, boxSizing: "border-box" }}>{i && k === 2 ? <span style={{ display: "inline-block", width: 250, height: 58, border: `4px dashed ${C.bad}`, borderRadius: 14 }} /> : v}</span>)}</div>)}</Card></Pop><Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 690, textAlign: "center" }}><Tag size={52}>ghi lại đã, rồi hãy hỏi</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Đèn rọi người cuối hàng, hàng 100 khách buổi tối, rồi mở lại app đếm sao ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), chin = w(b, 3, "thứ"), roi = muot(f, t1, w(b, 1, "cuối") + 6, 0, 1);
  const dem = w(b, 5, "đếm"), buoc = [0, 1, 2, 3].reduce((a, i) => a + muot(f, dem + 9 + i * 9, dem + 17 + i * 9, 0, 1), 0);
  const O = 66, vt = (i: number): [number, number] => { const h = Math.floor(i / 20), c = i % 20; return [512 + (h % 2 ? 19 - c : c) * O, 818 - h * 91]; };
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Trung bình kể <Acc>cả đám đông</Acc></>} steps={[[t1, <>Phân vị kể <Acc c={C.bad}>người cuối hàng</Acc></>]]} />
        <div style={{ position: "absolute", inset: 0, opacity: 1 - roi * 0.68 }}><Pop at={0} kieu="moc" style={{ left: 80, top: DAT0 - 372 }}><QuanBun size={480} /></Pop>
          {[0, 1, 2, 3, 4, 5].map((i) => <Ng key={i} at={2 + i * 2} x={500 + i * 142} size={236} shirt={AO[i]} look={LK[(i + 3) % 6]} mood="happy" />)}</div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: roi }}><path d="M1540 250 H1620 L1830 836 H1330Z" fill="#FDE68A" opacity={0.55} /><ellipse cx={1580} cy={836} rx={250} ry={12} fill="#FBBF24" opacity={0.7} /><path d="M1580 214 V236" stroke="#57504A" strokeWidth={14} /><path d="M1524 262 L1546 222 H1614 L1636 262Z" fill="#44403C" /><ellipse cx={1580} cy={262} rx={56} ry={9} fill="#FEF3C7" /></svg>
        <Ng at={16} x={1390} size={380} shirt={C.bad} look="curly" mood="neutral" moc={[[t1 + 4, "worried"]]} z={2} />
        <Khi den={t1 + 10}><Bong at={w(b, 0, "kể")} x={760} y={400} size={90} c={TIM}>30 phút</Bong></Khi>
        <Note top={862} />
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <div style={{ position: "absolute", left: 100, top: 215, width: 1720, height: 630, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#1E1B4B,#4338CA)" }}><svg width={1720} height={630}>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 271) % 1700} cy={(i * 83) % 300 + 14} r={2.5 + (i % 3)} fill="#fff" opacity={0.35 + 0.3 * Math.sin(f / 12 + i)} />)}<circle cx={190} cy={110} r={62} fill="#FEF3C7" /><circle cx={218} cy={92} r={54} fill="#25205C" /><rect y={606} width={1720} height={24} fill="#1E1B4B" /></svg></div>
        <Dau0 at={t2} size={84} base={<>Tối nay <Acc>xếp hàng thử đi</Acc></>} steps={[[chin, <>Người thứ 90 <Acc c={CAM}>đợi bao lâu?</Acc></>], [t3, <>Trong <Acc>100 khách</Acc>…</>]]} />
        <Pop at={t2} kieu="moc" style={{ left: 120, top: 818 - 279 }}><QuanBun size={360} /></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 100 }, (_, i) => { const [x, y] = vt(i), a = t2 + 2 + i * 0.32, k = muot(f, a, a + 9, 0, 1), la = i === 89, g = la ? muot(f, chin, chin + 14, 0, 1) : 0, qua = muot(f, t3 + i * 0.25, t3 + i * 0.25 + 8, 0, 1), sc = (1.18 + g * 0.5) * k; return <g key={i} transform={`translate(${x} ${y - Math.abs(Math.sin(f / 9 + i)) * 2}) scale(${sc})`} fill={la ? pha2(g, "#C7D2FE", "#FB923C") : pha2(qua * (i < 89 ? 1 : 0), "#8E9BF0", "#C7D2FE")}><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></g>; })}</svg>
        <Bong at={w(b, 3, "đang")} x={vt(89)[0] - 34} y={232} size={56} c={CAM}>đợi bao lâu?</Bong>
        <Note top={862}>mỗi hình là một khách</Note>
      </Phase>
      {/* quay lại màn hình của beat 00: khoan mừng, mở app đếm sao */}
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Khách nhắn vậy…</>} steps={[[w(b, 4, "khoan"), <>…thì <Acc c={C.bad}>khoan mừng</Acc></>]]} />
        <Ng at={t4} x={70} size={520} shirt={ROSE} look="bun" mood="happy" moc={[[w(b, 4, "khoan"), "worried"]]} />
        <ManHinh at={t4} x={660} y={262} w={1160}><DauChat cao={118}><To size={100} />Khách đặt bún bò</DauChat><Tin at={w(b, 4, "nói")} y={250} size={84}>Dạ, không sao đâu ạ</Tin></ManHinh>
        <Note top={862} />
      </Phase>
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Mở app, <Acc c={C.bad}>đếm coi mấy sao</Acc></>} />
        <Ng at={t5} x={70} size={520} shirt={ROSE} look="bun" mood="worried" moc={[[dem + 10, "blank"]]} />
        <ManHinh at={t5} x={660} y={262} w={1160}><div style={{ textAlign: "center", paddingTop: 34, ...TO(70) }}>Đánh giá mới</div></ManHinh>
        <Sao5 at={t5 + 3} x={762} y={600} sang={dem + 4} />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, dem - 6), transform: `translate(${762 + 84 - 47.5 + buoc * 208}px, ${426 - Math.abs(Math.sin(buoc * Math.PI)) * 26}px)` }}><MuiChi /></div>
        <Note top={862} />
      </Phase>
      <Phase from={t6}><OutroCard at={t6} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Xếp hàng" },
  "02": { S: B02, tag: "Hoà tan" },
  "03": { S: B03, tag: "Ba chỗ, một trung bình" },
  "04": { S: B04, tag: "Ba điều nhớ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_PHANVI = LV.total;
export const LongPhanVi = LV.Video;
