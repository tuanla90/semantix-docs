import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
  muot, swing, nay,
} from "./longkit";
import { Icon, namTay, nhac, Person } from "./illus";
const GP: [number, number] = [-30, -92], PHAN0 = namTay(1, GP), CAN = namTay(1).map((v, i) => (i ? 396 : 110) + v * 440);
import { XeTai } from "./hinh";
import { It, Gio, Xu, Quan, Bien, Bong, Cua, Dat, Dau, Lac, Lup, Roi, Ten, Thung } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, GiayMau, Lich, Mac, ToTien } from "./canh";
import TJ from "../../videos/gio-hang-bo-quen/timings.json";
import BJ from "../../videos/gio-hang-bo-quen/beats.json";
import { Khi, pha, ti } from "./mem";

/* BẢN DÀI "Giỏ hàng bỏ quên: hòn đá trước nút thanh toán" (slug gio-hang-bo-quen). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Phễu 10.000 6.000 4.000 1.800 1.500; MB + PC cộng lại đúng bằng phễu. Nguồn docs beat 04b trong content.py.
   Ẩn dụ chung: con đường tới quầy thanh toán, giữa đường có hòn đá phí ship. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "gio-hang-bo-quen");
([["Mười nghìn", "10.000"], ["Sáu nghìn", "6.000"], ["Bốn nghìn", "4.000"], ["một nghìn tám", "1.800"], ["một nghìn rưỡi", "1.500"], ["mười phần trăm", "10%"], ["Một trăm người", "100 người"], ["một trăm người", "100 người"], ["mười hai người", "12 người"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const nf = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ".");

/* ---------- đồ dùng riêng của bài ---------- */
const CHU = "#44403C";
/** đặt một nhóm vật theo toạ độ, dời bằng transform */
const Dc: React.FC<{ x?: number; y?: number; r?: number; o?: number; z?: number; goc?: string; children: React.ReactNode }> = ({ x = 0, y = 0, r = 0, o = 1, z, goc, children }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px)${r ? ` rotate(${r}deg)` : ""}`, transformOrigin: goc }}>{children}</div>;
const nhun = (f: number, on: number) => -Math.abs(Math.sin(f / 4.4)) * 13 * on;
/** hòn đá, khắc chữ */
const Da: React.FC<{ size?: number; chu?: string }> = ({ size = 160, chu }) => <svg width={size} height={size * 0.62} viewBox="0 0 160 99" style={{ display: "block", overflow: "visible" }}><ellipse cx={80} cy={95} rx={80} ry={5} fill="#1C1008" opacity={0.16} /><path d="M8 94 Q2 62 28 50 Q36 18 74 14 Q112 4 130 38 Q158 52 152 94 Z" fill="#8B95A3" /><path d="M94 10 Q120 14 130 38 Q158 52 152 94 H84 Q128 66 94 10Z" fill="#1E293B" opacity={0.22} /><path d="M28 50 Q36 18 74 14 Q88 10 98 14 Q74 26 66 44 Q46 42 28 50Z" fill="#fff" opacity={0.32} />{chu ? <text x={79} y={78} textAnchor="middle" style={{ font: `800 27px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{chu}</text> : <path d="M66 50 L82 66 L78 88 M82 66 L104 60" fill="none" stroke="#5B6573" strokeWidth={4} strokeLinecap="round" />}<path d="M10 94 q4 -14 12 -2 M140 94 q5 -16 13 -2" stroke="#65A30D" strokeWidth={5} fill="none" strokeLinecap="round" /></svg>;
/** xe đẩy mua hàng; lan = quãng đường đã chạy; trai = tay đẩy ở bên phải */
const Xe: React.FC<{ w?: number; lan?: number; trai?: boolean; children?: React.ReactNode }> = ({ w: W = 280, lan = 0, trai, children }) => { const k = W / 280, lat: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible", transform: trai ? "scaleX(-1)" : undefined }, goc = (lan / (22 * k)) * 57.3 * (trai ? -1 : 1); return <div style={{ position: "relative", width: W, height: W * 0.93 }}>
  <svg width={W} height={W * 0.93} viewBox="0 0 280 260" style={lat}><ellipse cx={160} cy={255} rx={110} ry={6} fill="#1C1008" opacity={0.13} /><path d="M10 34 H46 L92 206 H232" stroke="#64748B" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M64 74 H270 L250 172 H86Z" fill="#5B21B6" /></svg>
  <div style={{ position: "absolute", left: W * (trai ? 0.08 : 0.28), top: W * 0.02, width: W * 0.62, height: W * 0.44, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: W * 0.02 }}>{children}</div>
  <svg width={W} height={W * 0.93} viewBox="0 0 280 260" style={lat}><path d="M58 96 H268 L250 176 H82Z" fill={C.acc} /><path d="M214 96 H268 L250 176 H196Z" fill="#1C1008" opacity={0.14} /><path d="M98 100 L112 174 M136 100 L142 174 M174 100 V174 M212 100 L204 174 M66 136 H260" stroke="#fff" strokeWidth={5} opacity={0.32} /><rect x={48} y={82} width={228} height={20} rx={10} fill="#6D28D9" /><path d="M60 88 H240" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} /><path d="M6 34 H34" stroke="#F43F5E" strokeWidth={17} strokeLinecap="round" />{[112, 218].map((x) => <g key={x}><circle cx={x} cy={232} r={22} fill="#292524" /><circle cx={x} cy={232} r={11} fill="#D6D3D1" /><path d="M-9 0 H9 M0 -9 V9" transform={`translate(${x} 232) rotate(${goc})`} stroke="#78716C" strokeWidth={4} /></g>)}</svg></div>; };
/** quầy thanh toán có biển trên đầu */
const Quay: React.FC<{ w?: number }> = ({ w: W = 380 }) => <svg width={W} height={W * 1.3} viewBox="0 0 380 494" style={{ display: "block", overflow: "visible" }}><path d="M44 60 V300 M336 60 V300" stroke="#8A5A34" strokeWidth={18} /><rect x={0} y={0} width={380} height={112} rx={22} fill={C.acc} /><path d="M0 84 H380 V90 a22 22 0 0 1 -22 22 H22 a22 22 0 0 1 -22 -22Z" fill="#1C1008" opacity={0.17} /><path d="M24 14 H330" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /><text x={190} y={74} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">Thanh toán</text>
  <path d="M196 214 H316 L328 292 H184Z" fill="#475569" /><path d="M286 214 H316 L328 292 H296Z" fill="#1C1008" opacity={0.2} /><rect x={206} y={176} width={96} height={48} rx={8} fill="#1E293B" /><rect x={214} y={184} width={80} height={30} rx={4} fill="#A7F3D0" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={206 + (i % 3) * 32} y={234 + Math.floor(i / 3) * 24} width={24} height={16} rx={4} fill="#E2E8F0" />)}
  <rect x={6} y={290} width={368} height={34} rx={10} fill="#C98B4B" /><path d="M16 298 H340" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} /><rect x={22} y={324} width={336} height={170} fill="#B7793C" /><rect x={22} y={324} width={336} height={16} fill="#1C1008" opacity={0.2} /><path d="M310 324 H358 V494 H310Z" fill="#1C1008" opacity={0.12} /><rect x={52} y={362} width={226} height={104} rx={10} fill="#1C1008" opacity={0.1} /></svg>;
/** thân điện thoại */
const Dt: React.FC<{ w?: number; h?: number; children?: React.ReactNode }> = ({ w: W = 400, h: H = 610, children }) => <div style={{ position: "relative", width: W, height: H, borderRadius: 54, background: "#292524", boxShadow: "inset -10px 0 0 rgba(255,255,255,.1)" }}><div style={{ position: "absolute", inset: 15, borderRadius: 40, background: "#fff", overflow: "hidden" }}>{children}</div><div style={{ position: "absolute", left: W / 2 - 46, top: 27, width: 92, height: 15, borderRadius: 9, background: "#292524" }} /></div>;
const NutTT: React.FC<{ t: string; c?: string; w?: number; size?: number }> = ({ t, c = C.acc, w: W = 320, size = 52 }) => <div style={{ width: W, boxSizing: "border-box", background: c, borderRadius: 26, padding: `${size * 0.42}px 0 ${size * 0.55}px`, textAlign: "center", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.18)", ...TO(size, "#fff"), whiteSpace: "nowrap" }}>{t}</div>;
/** loa phóng thanh quay về bên trái */
const Loa: React.FC<{ size?: number }> = ({ size = 260 }) => <svg width={size} height={size * 0.86} viewBox="0 0 260 224" style={{ display: "block", overflow: "visible" }}><path d="M150 140 L168 208 Q170 220 182 220 H198 Q210 220 207 206 L192 136Z" fill="#92400E" /><path d="M34 14 L190 66 V146 L34 198Z" fill={AMBER} /><path d="M34 134 L190 112 V146 L34 198Z" fill="#1C1008" opacity={0.15} /><path d="M56 36 L176 74" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.5} /><rect x={186} y={58} width={50} height={96} rx={18} fill="#B45309" /><ellipse cx={34} cy={106} rx={24} ry={96} fill="#FDE68A" /><ellipse cx={36} cy={106} rx={14} ry={72} fill="#7C2D12" opacity={0.75} /></svg>;
const Bup: React.FC<{ size?: number }> = ({ size = 150 }) => <svg width={size} height={size * 0.7} viewBox="0 0 150 105" style={{ display: "block", overflow: "visible" }}><rect x={3} y={3} width={144} height={99} rx={14} fill="#FBBF24" /><path d="M3 88 L56 48 H94 L147 88 V90 a12 12 0 0 1 -12 12 H15 a12 12 0 0 1 -12 -12Z" fill="#F59E0B" /><path d="M6 12 L68 60 Q75 65 82 60 L144 12 Q141 3 133 3 H17 Q9 3 6 12Z" fill="#FDE68A" stroke="#D97706" strokeWidth={4} strokeLinejoin="round" /></svg>;
/** người nhỏ trong đám đông */
const nguoi = <><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></>;

/** mọc từ mặt đất lên, chỉ lố chừng 3% để vật cao không chạm tiêu đề */
const Moc: React.FC<{ at: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), p = swing(f, at - 3, 13.5, 120), yen = f > at + 26; return <div style={{ position: "absolute", ...style, transform: yen ? undefined : `scale(${1 + (1 - p) * 0.08}, ${Math.max(0, p)})`, transformOrigin: "50% 100%", opacity: muot(f, at - 3, at + 7, 0, 1) }}>{children}</div>; };

/** con chó "dữ": bé xíu, run lẩy bẩy, gầm gừ; sua = khung bắt đầu sủa */
const ChoDu: React.FC<{ size?: number; sua: number }> = ({ size = 196, sua }) => { const f = useCurrentFrame(), r = f - sua, ha = r > 0 && r < 44 ? Math.max(0, Math.sin((r / 14.6) * Math.PI * 2 - 0.6)) : 0; return <svg width={size} height={size * 1.12} viewBox="0 0 180 202" style={{ display: "block", overflow: "visible" }}><ellipse cx={92} cy={198} rx={66} ry={6} fill="#1C1008" opacity={0.15} />
  <path d={`M136 164 Q172 ${148 + Math.sin(f / 2.2) * 8} 166 116`} stroke="#B7793C" strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M54 122 Q46 196 60 198 H128 Q146 190 134 122Z" fill="#D9A066" /><path d="M108 118 H134 Q146 190 128 198 H112 Q126 160 108 118Z" fill="#1C1008" opacity={0.14} /><path d="M72 140 Q70 186 78 198 M108 140 Q112 186 104 198" stroke="#B7793C" strokeWidth={5} fill="none" strokeLinecap="round" /><ellipse cx={74} cy={194} rx={15} ry={8} fill="#F3D3A8" /><ellipse cx={110} cy={194} rx={15} ry={8} fill="#F3D3A8" />
  <path d="M52 124 Q92 144 134 124 L132 138 Q92 156 54 138Z" fill={ROSE} /><circle cx={92} cy={148} r={9} fill="#FBBF24" />
  <g transform={`translate(0 ${-ha * 5})`}><path d="M46 58 Q2 34 8 -2 Q44 0 72 34Z" fill="#B7793C" /><path d="M138 58 Q180 34 174 -2 Q138 0 112 34Z" fill="#B7793C" /><path d="M44 48 Q20 30 20 10 Q42 14 60 34Z M140 48 Q162 30 162 10 Q140 14 124 34Z" fill="#F9B4B4" /><path d="M36 76 Q36 28 92 28 Q148 28 148 76 Q148 128 92 130 Q36 128 36 76Z" fill="#D9A066" /><path d="M116 32 Q148 40 148 76 Q148 128 92 130 Q138 104 116 32Z" fill="#1C1008" opacity={0.1} />
    <circle cx={64} cy={72} r={15} fill="#fff" /><circle cx={120} cy={72} r={15} fill="#fff" /><circle cx={67} cy={74} r={9} fill="#1C1917" /><circle cx={117} cy={74} r={9} fill="#1C1917" /><path d="M44 50 L80 64 M140 50 L104 64" stroke="#7C4A1E" strokeWidth={9} strokeLinecap="round" />
    <ellipse cx={92} cy={102} rx={28} ry={21} fill="#F3D3A8" /><ellipse cx={92} cy={91} rx={9} ry={6.5} fill="#1C1917" /><path d={`M70 104 H114 V${112 + ha * 12} Q92 ${120 + ha * 16} 70 ${112 + ha * 12}Z`} fill="#7F1D1D" /><path d="M72 104 l5 9 l5 -9 l5 9 l5 -9 l5 9 l5 -9 l5 9 l5 -9Z" fill="#fff" /></g>
  {[0, 1, 2].map((i) => <path key={i} d={["M-6 92 L-34 84", "M-8 110 H-40", "M-6 128 L-34 138"][i]} stroke={AMBER} strokeWidth={9} strokeLinecap="round" opacity={ha} />)}</svg>; };

/* ---------- 00. Hai người khách, một người bỏ lại xe hàng ---------- */
const HANG = ["kem", "tay", "sua", "bim", "mi", "tui", "tay", "kem", "bim", "sua"] as const;
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t2 = s(b, 2), t4 = s(b, 5), t5 = s(b, 6), t6 = s(b, 7), cho = w(b, 3, "chó"), nha = w(b, 3, "nhà"), thoat = w(b, 1, "thoát"), chon = w(b, 2, "chọn"), bo = w(b, 2, "bỏ"), go = w(b, 2, "gõ"), bien = w(b, 4, "biến"), nut = w(b, 4, "nút"), tien = w(b, 7, "tiền");
  const v1 = muot(f, 0, 26, -330, 0) + muot(f, thoat, thoat + 34, 0, -760), v2 = muot(f, 4, 32, 420, 0), doi = muot(f, t2 - 4, t2 + 18, 0, 1), di2 = muot(f, bien - 2, bien + 34, 0, 900), dt = 760 - 330 * doi, xeX = 1240 - 330 * doi, dc = "12 Lê Lợi, Đà Nẵng";
  const di = (f0: number, f1: number) => ti(f, f0, 6) * muot(f, f1 - 8, f1, 1, 0), cuon = muot(f, s(b, 1), thoat, 0, 470);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Hai khách vào <Acc>shop online</Acc></>} steps={[[bien, <>Rồi cũng <Acc c={C.bad}>biến mất</Acc></>], [t2, <>Chọn hàng, <Acc c="#047857">điền gần xong</Acc></>], [thoat - 2, <>Người thứ nhất: <Acc c={C.bad}>xem rồi đi</Acc></>]]} />
        <Dc x={v1} y={nhun(f, Math.max(muot(f, 14, 26, 1, 0), di(thoat, thoat + 34)))}><Ng at={0} x={190} size={430} shirt={SKY} look="short" mood="neutral" moc={[[thoat - 6, "blank"]]} /></Dc>
        {/* cái điện thoại là cửa hàng */}
        <Dc x={dt} y={DAT0 - 600}><Moc at={0} style={{ left: 0, top: 0 }}><Dt h={600}>
          <Khi den={go}><div style={{ position: "absolute", left: 18, right: 18, top: 92, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, transform: `translateY(${-cuon}px)` }}>{HANG.map((k, i) => <div key={i} style={{ height: 196, borderRadius: 24, background: ["#FCE7F3", "#E0F2FE", "#FEF3C7", "#DCFCE7"][(i * 3) % 4], display: "grid", placeItems: "center" }}><It k={k} size={112} /></div>)}</div></Khi>
          <Khi tu={go - 6}><div style={{ position: "absolute", left: 24, right: 24, top: 104, height: 192, borderRadius: 24, border: `6px solid ${C.acc}`, boxSizing: "border-box", padding: "22px 24px", ...TO(54), lineHeight: "70px" }}>{dc.slice(0, Math.max(0, Math.floor((f - go) * 0.62))).split(", ").map((x, i) => <div key={i} style={{ whiteSpace: "nowrap" }}>{x}{!i && x.length === 9 ? "," : ""}</div>)}</div>
            <Khi tu={s(b, 3)}><div style={{ position: "absolute", left: 24, right: 24, top: 308, height: 116, borderRadius: 22, background: "#FEF3C7", padding: "10px 0 0 20px", boxSizing: "border-box", ...TO(42, "#92400E"), lineHeight: "48px", whiteSpace: "nowrap" }}>Ghi chú:<br /><span style={{ color: C.ink }}>{"nhà có chó dữ".slice(0, Math.max(0, Math.floor((f - nha + 4) * 0.55)))}</span></div></Khi>
            <div style={{ position: "absolute", left: 24, top: 446 }}><div style={{ transform: `scale(${1 + 0.035 * Math.sin(f / 5) * ti(f, nut - 6)})` }}><NutTT t="Thanh toán" w={322} size={50} /></div></div></Khi>
        </Dt></Moc>
          <Pop at={2} kieu="treo" style={{ left: -46, top: -14 }}><svg width={492} height={124} viewBox="0 0 492 124" style={{ display: "block", overflow: "visible" }}><rect x={8} y={0} width={476} height={48} rx={14} fill={C.acc} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 82} 40 h82 v40 a41 38 0 0 1 -82 0Z`} fill={i % 2 ? "#fff" : C.acc} />)}<path d="M0 40 H492 V54 H0Z" fill="#1C1008" opacity={0.16} />{[1, 3, 5].map((i) => <path key={i} d={`M${i * 82} 74 v6 a41 38 0 0 0 82 0 v-6 a41 32 0 0 1 -82 0Z`} fill="#1C1008" opacity={0.12} />)}</svg></Pop></Dc>
        {/* xe hàng ở lại, người thì đi */}
        <Dc x={v2 - 210 * doi + di2} y={nhun(f, Math.max(muot(f, 20, 32, 1, 0), di(bien, bien + 34)))}><Ng at={0} x={1430} size={430} shirt={ROSE} look="long" mood="neutral" moc={[[chon, "happy"], [w(b, 4, "rồi"), "worried"]]} />
          <Moc at={cho - 2} style={{ left: 1836, top: DAT0 - 218 }}><div style={{ transform: `translateX(${Math.sin(f * 1.9) * 1.6}px)` }}><ChoDu size={196} sua={cho + 8} /></div></Moc></Dc>
        <Dc x={xeX + v2 * 1.1} y={DAT0 - 262} z={3}><Moc at={0} style={{ left: 0, top: 0 }}><Xe w={282} trai lan={v2 * 1.1} /></Moc></Dc>
        {([["kem", chon, 0], ["tay", bo - 4, 1]] as ["kem" | "tay", number, number][]).map(([k, at, i]) => { const u = muot(f, at, at + 18, 0, 1), x0 = dt + 70 + i * 170, y0 = DAT0 - 420 + i * 120, x1 = xeX + 40 + i * 86, y1 = DAT0 - 262 + 8; return f < at ? null : <Dc key={k} z={u >= 1 ? 2 : 4} x={x0 + (x1 - x0) * u} y={y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 130} r={Math.sin(u * Math.PI) * 24} o={ti(f, at, 4)}><It k={k} size={92} /></Dc>; })}
        <Chu at={nut} x={1510} y={400} w={560} size={76}>ngay trước<br /><Acc c={C.bad}>nút cuối cùng</Acc></Chu>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* tiếc người thứ hai, mà loa quảng cáo thì chĩa về người thứ nhất */}
      <Phase from={t4}>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t5, 12) * muot(f, tien - 8, tien + 10, 1, 0.35) }}><path d={`M1500 96 H1600 L1830 ${DAT0} H1130Z`} fill="#FDE68A" opacity={0.75} /></svg>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Bạn <Acc>tiếc ai</Acc> hơn?</>} steps={[[tien - 6, <>Tiền quảng cáo đổ về <Acc c={C.bad}>người thứ nhất</Acc></>], [t5, <>Ai cũng tiếc <Acc c="#047857">người thứ hai</Acc></>]]} />
        <Ng at={t4} x={130} size={400} shirt={SKY} look="short" mood="neutral" moc={[[tien + 14, "blank"]]} />
        <Ng at={t4 + 3} x={800} size={400} shirt={CHU} tie mood="neutral" moc={[[t5, "worried"], [tien, "happy"]]} />
        <Ng at={t4 + 6} x={1430} size={400} shirt={ROSE} look="long" mood="neutral" moc={[[t5 + 4, "happy"], [tien + 20, "worried"]]} />
        <Moc at={t4 + 9} style={{ left: 1200, top: DAT0 - 242, zIndex: 3 }}><Xe w={260} trai><It k="kem" size={82} /><It k="tay" size={82} /></Xe></Moc>
        <Khi tu={tien - 8} style={{ zIndex: 4 }}><Dc x={640 + Math.sin(f / 2) * 3} y={556}><Loa size={300} /></Dc></Khi>
        {Array.from({ length: 22 }, (_, i) => { const at = tien + 2 + i * 3.1, T = 20, u = Math.min(1, Math.max(0, (f - at) / T)), hang = i < 9 ? 0 : i < 16 ? 1 : 2, vt = i < 9 ? i : i < 16 ? i - 9 : i - 16, x1 = 104 + hang * 27 + vt * 54, y1 = DAT0 - 62 - hang * 42; return f < at ? null : <Dc key={i} z={5} o={ti(f, at, 3)} x={640 + (x1 - 640) * u} y={646 + (y1 - 646) * u * u - Math.sin(u * Math.PI) * 16} r={-300 * u} goc="32px 32px"><Xu size={64} /></Dc>; })}
      </Phase>
    </>
  );
};

/* ---------- 01. Đường tới quầy, hòn đá, đếm từng chặng ---------- */
const FUN: [string, number][] = [["vào giỏ", 100], ["thanh toán", 60], ["địa chỉ", 40], ["qua phí ship", 18], ["đặt đơn", 15]];
const CX = [105, 415, 725, 1235, 1545], O1 = 27, Y1 = 640;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t10 = s(b, 10), hot = s(b, 11), t12 = s(b, 12), vap = w(b, 2, "vấp");
  const at = [s(b, 4), s(b, 5), s(b, 6), s(b, 8), s(b, 9)], RT = ["60%", "67%", "45%", "83%"], ship = s(b, 7);
  const gx = muot(f, 14, vap, 0, 555), nga = swing(f, vap, 9, 120), chay = muot(f, 14, 24, 0, 1) * muot(f, vap - 8, vap, 1, 0), lup = muot(f, t3 + 4, at[0] - 6, 60, 1500);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Bỏ giỏ là người <Acc c="#047857">gần mua nhất</Acc></>} steps={[[t2, <>Chỉ vấp <Acc c={C.bad}>một hòn đá</Acc></>]]} />
        {([["biết shop", "biết", 330, 320, SKY], ["thích món đó", "thích", 700, 384, EMERALD], ["rút ví", "định", 1040, 260, AMBER]] as [string, string, number, number, string][]).map(([t, k, x, W, c]) => <Moc key={t} at={w(b, 1, k) - 2} style={{ left: x - W / 2, top: DAT0 - 556 }}><Bien chu={t} c={c} w={W} cao={556} size={48} /></Moc>)}
        <Moc at={0} style={{ left: 1430, top: DAT0 - 494 }}><Quay w={380} /></Moc>
        <Moc at={t2 - 8} style={{ left: 1184, top: DAT0 - 150, zIndex: 2 }}><Lac at={vap} goc={5}><Da size={242} /></Lac></Moc>
        <Dc x={gx} y={nhun(f, chay)} r={nga * 9} goc="500px 836px" z={3}><Ng at={0} x={90} size={410} shirt={ROSE} look="long" mood="happy" moc={[[vap, "worried"]]} /></Dc>
        <Dc x={gx + 376} y={DAT0 - 256} z={4}><Dc r={nga * 24} goc="218px 232px"><Moc at={2} style={{ left: 0, top: 0 }}><Xe w={275} lan={gx} /></Moc></Dc></Dc>
        {/* hàng nằm trong xe, vấp thì văng ra */}
        {(["kem", "tay"] as const).map((k, i) => { const r = Math.max(0, f - vap - 1), T = 20, u = Math.min(1, r / T), x0 = gx + 376 + 88 + i * 84, y0 = DAT0 - 256 - 10, x1 = [1230, 1370][i], y1 = [DAT0 - 246, DAT0 - 110][i]; return <Dc key={k} z={r > 0 ? 5 : 3} o={ti(f, 6)} x={x0 + (x1 - x0) * u} y={y0 + (y1 - y0) * u * u - Math.sin(u * Math.PI) * 170 + (u >= 1 ? -Math.max(0, Math.sin(Math.min(1, (r - T) / 9) * Math.PI)) * 24 : 0)} r={u * [-64, 90][i]} goc="50px 60px"><It k={k} size={98} /></Dc>; })}
      </Phase>
      {/* đếm người ở từng chặng: mỗi hình 100 người */}
      <Phase from={t3}>
        <Dau0 at={t3} size={80} base={<>Hòn đá nằm đâu? <Acc>Đếm từng bước</Acc></>} steps={[[t12, <>Hòn đá <Acc c={C.bad}>nằm ở đó</Acc></>], [hot, <>Riêng phí ship: <Acc c={C.bad}>chưa tới 5</Acc></>], [t10, <>Cứ 10 người, <Acc c="#047857">6 tới 8 đi tiếp</Acc></>], [ship, <>…rồi <Acc c={C.bad}>phí ship hiện ra</Acc></>]]} />
        <Pop at={t3} kieu="quet" style={{ left: 60, top: Y1, width: 1800, height: DAT0 - Y1 + 6 }}><div style={{ width: 1800, height: DAT0 - Y1 + 6, borderRadius: 18, background: "#57504A", boxShadow: "inset 0 12px 0 #8A817A" }} /></Pop>
        {FUN.map(([t, n], i) => { const hang = Math.ceil(n / 10); return <React.Fragment key={t}>
          <Chu at={t3 + 4 + i * 7} x={CX[i] + 135} y={672} w={300} size={50} c={i === 3 ? "#FCA5A5" : "#fff"}>{t}</Chu>
          <Khi tu={t3 + 6 + i * 7} den={at[i] + 4}><div style={{ position: "absolute", left: CX[i], top: Y1 - 150, width: 270, textAlign: "center", ...TO(130, "#C7C2BC") }}>?</div></Khi>
          <svg width={270} height={270} style={{ position: "absolute", left: CX[i], top: Y1 - 268, overflow: "visible", zIndex: 3 }}>{Array.from({ length: n }, (_, k) => { const a = at[i] + (k % 10) * 0.7 + Math.floor(k / 10) * 1.1, u = muot(f, a, a + 15, 0, 1), dx = i ? CX[i - 1] - CX[i] : -190, sau = i < 4 ? FUN[i + 1][1] : n; if (f < a) return null; return <g key={k} opacity={i ? 1 : ti(f, a, 5)} transform={`translate(${(k % 10) * O1 + O1 / 2 + dx * (1 - u)} ${268 - Math.floor(k / 10) * O1 - Math.sin(u * Math.PI) * (i === 3 ? 170 : 26)}) scale(${O1 / 46})`} fill={i === 4 ? EMERALD : k < sau ? C.acc : pha(f, at[i + 1] + 4, C.acc, "#CFCAC4", 14)}>{nguoi}</g>; })}</svg>
          <Chu at={at[i] + 8} x={CX[i] + 135} y={Y1 - hang * O1 - 88} w={320} size={70} c={i === 4 ? "#047857" : C.ink}>{nf(n * 100)}</Chu>
          {i > 0 && <Chu at={i === 3 ? hot : t10 + 10 + i * 12} x={(CX[i - 1] + 270 + CX[i]) / 2} y={746} w={300} size={i === 3 ? 76 : 56} c={i === 3 ? "#FCA5A5" : "#A7F3D0"}>{RT[i - 1]}</Chu>}
        </React.Fragment>; })}
        <Khi den={at[0] + 4} style={{ zIndex: 5 }}><Dc x={lup} y={400 + Math.sin(f / 9) * 14}><Lup size={330} /></Dc></Khi>
        {/* tấm biển phí ship cắm sau hòn đá */}
        <Moc at={ship + 4} style={{ left: 960, top: 286 }}><svg width={310} height={260} style={{ display: "block", overflow: "visible" }}><path d="M155 140 V256" stroke="#A8703A" strokeWidth={22} /><rect width={310} height={150} rx={24} fill={C.bad} /><path d="M0 116 H310 V126 a24 24 0 0 1 -24 24 H24 a24 24 0 0 1 -24 -24Z" fill="#1C1008" opacity={0.16} /><text x={155} y={62} textAnchor="middle" style={{ font: `700 46px ${DISPLAY}` }} fill="#fff">phí ship</text><text x={155} y={122} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">+35.000đ</text></svg></Moc>
        <Roi at={ship - 2} x={1000} y={Y1 - 143} cao={200} z={2}><Lac at={hot} goc={5}><Lac at={t12} goc={7}><Da size={230} /></Lac></Lac></Roi>
        {/* thu gọn về mười người cho dễ thấy */}
        <svg width={500} height={210} style={{ position: "absolute", left: 1300, top: 250, overflow: "visible" }}>{Array.from({ length: 10 }, (_, i) => { const a = t10 + 2 + i * 1.6, c1 = i < 6 ? "#10B981" : i < 8 ? "#6EE7B7" : "#CFCAC4", c = pha(f, hot + i, c1, i < 4 ? C.bad : "#CFCAC4", 12); return f < a ? null : <g key={i} transform={`translate(${50 + (i % 5) * 100} ${98 + Math.floor(i / 5) * 106}) scale(${1.95 * muot(f, a, a + 9, 0.2, 1)})`} opacity={ti(f, a, 5)} fill={c}>{nguoi}{i === 4 && <g fill={C.bad} opacity={ti(f, hot + 4, 12)} style={{ clipPath: "inset(0 50% 0 0)" }}>{nguoi}</g>}</g>; })}</svg>
        <Note top={862}>số minh hoạ · mỗi hình người là 100 khách</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Mỗi bệnh một thuốc ---------- */
const DtMat: React.FC<{ c: string; ok: number }> = ({ c, ok }) => <svg width={210} height={360} viewBox="0 0 210 360" style={{ display: "block", overflow: "visible" }}><ellipse cx={105} cy={357} rx={96} ry={7} fill="#1C1008" opacity={0.13} /><rect width={210} height={354} rx={34} fill="#292524" /><rect x={12} y={12} width={186} height={330} rx={24} fill={c} /><path d="M12 36 a24 24 0 0 1 24 -24 H150 L60 342 H36 a24 24 0 0 1 -24 -24Z" fill="#fff" opacity={0.22} /><rect x={76} y={22} width={58} height={11} rx={6} fill="#292524" />
  {[72, 138].map((x) => <ellipse key={x} cx={x} cy={140} rx={12} ry={15} fill="#1C1917" />)}<g opacity={1 - ok}><path d="M54 116 L84 106 M156 116 L126 106" stroke="#1C1917" strokeWidth={8} strokeLinecap="round" /><path d="M72 202 Q105 176 138 202" stroke="#1C1917" strokeWidth={9} strokeLinecap="round" fill="none" /></g><path d="M70 184 Q105 218 140 184" stroke="#1C1917" strokeWidth={9} strokeLinecap="round" fill="none" opacity={ok} /><g transform="rotate(-28 160 60)"><rect x={116} y={44} width={92} height={32} rx={12} fill="#FDE1C8" /><rect x={146} y={44} width={32} height={32} fill="#EDBE97" /></g></svg>;
const VienThuoc: React.FC<{ c: string }> = ({ c }) => <svg width={130} height={64} viewBox="0 0 130 64" style={{ display: "block", overflow: "visible" }}><rect width={130} height={64} rx={32} fill="#fff" /><path d="M65 0 H98 a32 32 0 0 1 0 64 H65Z" fill={c} /><path d="M0 40 Q65 54 130 40 A32 32 0 0 1 98 64 H32 A32 32 0 0 1 0 40Z" fill="#1C1008" opacity={0.14} /><path d="M28 14 H96" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} /></svg>;
const QR: React.FC<{ size?: number }> = ({ size = 130 }) => <svg width={size} height={size} viewBox="0 0 130 130"><rect width={130} height={130} rx={14} fill="#fff" />{[[14, 14], [82, 14], [14, 82]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width={34} height={34} rx={5} fill="#1C1917" /><rect x={x + 9} y={y + 9} width={16} height={16} fill="#fff" /></g>)}{[[58, 16], [58, 38], [60, 60], [16, 60], [38, 62], [82, 60], [104, 62], [60, 84], [82, 84], [104, 104], [82, 106], [60, 106]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={13} height={13} fill="#1C1917" />)}</svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), T = [s(b, 1), s(b, 3), s(b, 6), s(b, 8)], F = [s(b, 2), s(b, 5), s(b, 7), s(b, 9)], thuoc = w(b, 0, "thuốc"), hu = s(b, 10), tuan = s(b, 11), op = s(b, 4), khai = w(b, 4, "khai"), can = w(b, 4, "căn");
  const ra = muot(f, khai - 6, can + 4, 0, 1) * muot(f, F[1] - 2, F[1] + 12, 1, 0), phong = muot(f, can - 14, can, 0, 1) * muot(f, F[1] - 2, F[1] + 12, 1, 0), nhay = muot(f, can + 5, can + 9, 0, 1) * muot(f, can + 11, can + 24, 1, 0);
  const bay = muot(f, F[0] + 2, F[0] + 32, 0, 1), di1 = muot(f, F[0] + 34, F[0] + 74, 0, 1), gat = swing(f, F[1] + 2, 12, 70), di2 = muot(f, F[1] + 14, F[1] + 52, 0, 1);
  const an = [F[3] + 14, F[3] + 27, F[3] + 40].reduce((a, t) => a + muot(f, t - 5, t, 0, 1) - muot(f, t + 2, t + 8, 0, 1), 0), rot = swing(f, hu + 8, 7, 90), LO = 1010;
  return (
    <>
      <Phase from={0} to={T[0] - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Mỗi chỗ rớt, <Acc c={C.bad}>một bệnh khác</Acc></>} steps={[[thuoc - 4, <>Bệnh khác, <Acc c="#047857">thuốc cũng khác</Acc></>]]} />
        <Ng at={0} x={110} size={450} shirt={CHU} tie mood="neutral" moc={[[thuoc, "happy"]]} />
        <Pop at={3} kieu="xoay" style={{ left: 380, top: 580, zIndex: 2 }}><Icon name="stethoscope" size={250} /></Pop>
        {[["#FDA4AF", ROSE], ["#93C5FD", SKY], ["#FCD34D", AMBER], ["#C4B5FD", C.acc]].map(([c, d], i) => { const l = f + i * 11, a = thuoc + i * 3; return <React.Fragment key={i}><Moc at={2 + i * 4} style={{ left: 700 + i * 284, top: DAT0 - 460 }}><div style={{ transform: `rotate(${Math.sin(l / 9) * 2.4 * (1 - ti(f, a + 10))}deg)`, transformOrigin: "50% 100%", paddingTop: 100 }}><DtMat c={c} ok={ti(f, a + 12)} /></div></Moc><Moc at={a} style={{ left: 740 + i * 284, top: DAT0 - 70, zIndex: 3 }}><VienThuoc c={d} /></Moc></React.Fragment>; })}
      </Phase>
      {/* phí ship nằm cuối đường → dời lên ngay món hàng */}
      <Phase from={T[0]} to={T[1] - 2}>
        <Dat y={DAT0} />
        <Dau0 at={T[0]} size={84} base={<>Rớt lúc <Acc c={C.bad}>thấy phí ship?</Acc></>} steps={[[F[0], <>Cho thấy phí <Acc c="#047857">sớm hơn</Acc></>]]} />
        <Moc at={T[0]} style={{ left: 120, top: DAT0 - 560 }}><div style={{ width: 380, height: 560, position: "relative" }}><div style={{ position: "absolute", left: 72, top: 0 }}><It k="kem" size={236} /></div><svg width={380} height={280} style={{ position: "absolute", left: 0, top: 280 }}><rect x={20} y={22} width={340} height={258} fill="#B7793C" /><rect x={290} y={22} width={70} height={258} fill="#1C1008" opacity={0.13} /><rect width={380} height={36} rx={12} fill="#C98B4B" /><rect x={20} y={36} width={340} height={12} fill="#1C1008" opacity={0.18} /></svg><div style={{ position: "absolute", left: 40, top: 334, width: 300, textAlign: "center", ...TO(76, "#fff") }}>180k</div></div></Moc>
        <Moc at={T[0]} style={{ left: 1430, top: DAT0 - 494 }}><Quay w={380} /></Moc>
        <div style={{ position: "absolute", left: 1100, top: 560, width: 330, height: DAT0 - 560, overflow: "hidden" }}><Dc y={muot(f, F[0] + 4, F[0] + 26, 0, 200)}><Moc at={T[0]} style={{ left: 30, top: DAT0 - 560 - 174 }}><Da size={280} /></Moc></Dc></div>
        <Dc x={di1 * 330} y={nhun(f, muot(f, F[0] + 34, F[0] + 42, 0, 1) * muot(f, F[0] + 66, F[0] + 74, 1, 0))} z={3}><Ng at={T[0]} x={640} size={440} shirt={ROSE} look="long" mood="neutral" moc={[[w(b, 1, "phí") + 2, "worried"], [F[0] + 26, "happy"]]} /></Dc>
        {/* nhãn phí ship nhảy từ cuối đường về bệ hàng */}
        <Dc z={5} o={ti(f, T[0] + 6)} x={1120 + (157 - 1120) * bay} y={600 + (713 - 600) * bay - Math.sin(bay * Math.PI) * 430} r={-10 * (1 - bay)}><div style={{ width: 306, boxSizing: "border-box", background: C.bad, borderRadius: 20, padding: "12px 0 18px", textAlign: "center", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.16)", whiteSpace: "nowrap", ...TO(58, "#fff") }}>ship 35k</div></Dc>
        <Note top={862}>giá minh hoạ</Note>
      </Phase>
      {/* thanh chắn bắt đăng ký */}
      <Phase from={T[1]} to={T[2] - 2}>
        <Dat y={DAT0} />
        <Dau0 at={T[1]} size={84} base={<>Rớt ở <Acc c={C.bad}>màn bắt đăng ký?</Acc></>} steps={[[F[1], <>Mua luôn, <Acc c="#047857">đăng ký sau</Acc></>]]} />
        <Moc at={T[1]} style={{ left: 1430, top: DAT0 - 494 }}><Quay w={380} /></Moc>
        <Moc at={T[1]} style={{ left: 940, top: DAT0 - 560 }}><svg width={400} height={560} style={{ display: "block", overflow: "visible" }}><path d="M200 120 V340" stroke="#78716C" strokeWidth={20} /><rect x={90} y={300} width={220} height={260} rx={16} fill="#94A3B8" /><rect x={250} y={300} width={60} height={260} rx={16} fill="#1C1008" opacity={0.15} /><rect x={118} y={330} width={128} height={90} rx={12} fill="#1E293B" /><path d="M134 350 L168 408" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.25} /><rect width={400} height={124} rx={24} fill={pha(f, F[1] + 2, C.bad, EMERALD, 14)} /><path d="M0 92 H400 V100 a24 24 0 0 1 -24 24 H24 a24 24 0 0 1 -24 -24Z" fill="#1C1008" opacity={0.16} /></svg>{["Đăng ký!", "đăng ký sau"].map((t, i) => <div key={t} style={{ position: "absolute", left: 0, top: 18, width: 400, textAlign: "center", ...TO(62, "#fff"), opacity: i ? ti(f, F[1] + 4) : muot(f, F[1] - 2, F[1] + 6, 1, 0) }}>{t}</div>)}</Moc>
        <Pop at={T[1] + 6} kieu="quet" style={{ left: 0, top: 0, zIndex: 4 }}><svg width={1920} height={850} style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${gat * 56} 1050 650)`}><rect x={630} y={632} width={420} height={36} rx={12} fill="#fff" stroke="#D6D3D1" strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${652 + i * 100} 634 h44 l-18 32 h-44Z`} fill={C.bad} />)}</g><circle cx={1050} cy={650} r={30} fill="#44403C" /><circle cx={1050} cy={650} r={12} fill="#A8A29E" /></svg></Pop>
        <Dc x={di2 * 720} y={nhun(f, muot(f, F[1] + 14, F[1] + 22, 0, 1) * muot(f, F[1] + 44, F[1] + 52, 1, 0))} z={5}><Ng at={T[1]} x={170} size={450} shirt={ROSE} look="long" mood="neutral" moc={[[w(b, 3, "bắt"), "worried"], [can - 4, "blank"], [F[1] + 6, "happy"]]} /></Dc>
        {/* chỉ mua cái ốp lưng, mà máy nhả tờ khai dài thượt rồi bắt chụp ảnh thẻ phông xanh */}
        <Khi tu={op} den={F[1] + 6}><Pop at={op + 2} kieu="xoay" style={{ left: 640, top: 226 }}><svg width={222} height={210} viewBox="0 0 250 236" style={{ display: "block", overflow: "visible" }}><path d="M34 0 H216 a34 34 0 0 1 34 34 V166 a34 34 0 0 1 -34 34 H72 L8 236 L36 200 a34 34 0 0 1 -36 -34 V34 a34 34 0 0 1 34 -34Z" fill="#fff" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" /><g transform="rotate(9 125 100)"><rect x={78} y={16} width={94} height={168} rx={20} fill="#F472B6" /><path d="M148 16 H152 a20 20 0 0 1 20 20 V164 a20 20 0 0 1 -20 20 H140Z" fill="#1C1008" opacity={0.13} /><rect x={88} y={26} width={40} height={42} rx={12} fill="#1C1917" /><circle cx={100} cy={38} r={7} fill="#64748B" /><circle cx={116} cy={54} r={7} fill="#64748B" /><path d="M125 150 Q92 126 104 106 Q116 94 125 110 Q134 94 146 106 Q158 126 125 150Z" fill="#fff" /></g></svg></Pop></Khi>
        <div style={{ position: "absolute", left: 178, top: 372, width: 434, height: (DAT0 - 372) * phong, overflow: "hidden", borderRadius: 14, background: "#3B82F6", boxShadow: "inset -26px 0 0 rgba(28,16,8,.1)", zIndex: 1 }} />
        <div style={{ position: "absolute", left: 160, top: 354, width: 470, height: 30, borderRadius: 15, background: "#475569", opacity: ti(f, can - 18) * muot(f, F[1] + 6, F[1] + 14, 1, 0), zIndex: 1 }} />
        <div style={{ position: "absolute", left: 946, top: 426, width: 390, height: DAT0 - 426, overflow: "hidden", zIndex: 5 }}><div style={{ position: "absolute", left: 14, top: 0, width: 362, height: DAT0 - 426, boxSizing: "border-box", background: "#FFFDF5", borderLeft: "5px solid #E7DFC9", borderRight: "5px solid #E7DFC9", transform: `translateY(${-(1 - ra) * 420}px)`, padding: "14px 0 0 24px" }}>{["Họ và tên", "Quê quán", "Nhóm máu", "Vân tay"].map((x) => <div key={x} style={{ ...TO(46), height: 94, whiteSpace: "nowrap" }}>{x}<div style={{ width: 300, height: 5, marginTop: 18, borderRadius: 3, background: "#D6CDB6" }} /></div>)}
          <svg width={74} height={84} viewBox="0 0 74 84" style={{ position: "absolute", left: 250, top: 296 }}><g fill="none" stroke={C.bad} strokeWidth={5} strokeLinecap="round"><path d="M8 52 V38 a29 29 0 0 1 58 0 V52" /><path d="M20 64 V40 a17 17 0 0 1 34 0 V62" /><path d="M37 38 V70" /></g></svg></div></div>
        <svg width={420} height={40} style={{ position: "absolute", left: 930, top: 408, zIndex: 5, opacity: ti(f, khai - 12) * muot(f, F[1] + 8, F[1] + 16, 1, 0) }}><rect width={420} height={34} rx={14} fill="#44403C" /><rect x={18} y={12} width={384} height={12} rx={6} fill="#1C1917" /></svg>
        <svg width={260} height={260} style={{ position: "absolute", left: 760, top: 516, overflow: "visible", zIndex: 6, opacity: ti(f, can - 16) * muot(f, F[1], F[1] + 10, 1, 0) }}><g transform="translate(64 0)"><path d="M64 90 V320" stroke="#57534E" strokeWidth={14} /><path d="M64 250 L14 320 M64 250 L114 320" stroke="#57534E" strokeWidth={12} strokeLinecap="round" /><rect x={0} y={14} width={128} height={90} rx={16} fill="#292524" /><rect x={34} y={0} width={56} height={26} rx={8} fill="#292524" /><circle cx={26} cy={62} r={34} fill="#64748B" /><circle cx={26} cy={62} r={20} fill="#0F172A" /><circle cx={18} cy={54} r={6} fill="#fff" opacity={0.7} /></g>{Array.from({ length: 9 }, (_, i) => { const a = (Math.PI * 2 * i) / 9; return <path key={i} d={`M${84 + Math.cos(a) * 52} ${12 + Math.sin(a) * 52} l${Math.cos(a) * 46} ${Math.sin(a) * 46}`} stroke="#FBBF24" strokeWidth={13} strokeLinecap="round" opacity={nhay} />; })}<circle cx={84} cy={12} r={36} fill="#FEF3C7" opacity={nhay} /></svg>
        <Khi tu={F[1] + 50}><Pop at={F[1] + 50} kieu="xoay" style={{ left: 230, top: 470 }}><Dau at={F[1] + 50} x={0} y={0} size={96} c={C.ok} goc={-8}>MUA LUÔN</Dau></Pop></Khi>
      </Phase>
      {/* cửa trả tiền */}
      <Phase from={T[2]} to={T[3] - 2}>
        <Dat y={DAT0} />
        <Dau0 at={T[2]} size={84} base={<>Rớt ở <Acc c={C.bad}>cách trả tiền?</Acc></>} steps={[[w(b, 7, "trả") - 2, <>Mở thêm <Acc c="#047857">cửa trả tiền</Acc></>]]} />
        <Ng at={T[2]} x={110} size={440} shirt={ROSE} look="long" mood="worried" moc={[[w(b, 7, "nhận") + 4, "happy"]]} />
        <Pop at={T[2] + 6} kieu="xoay" style={{ left: 380, top: 650, zIndex: 3 }}><Icon name="money" size={210} /></Pop>
        {([["thẻ", T[2] + 6, SKY, <svg key="t" width={150} height={100}><rect width={150} height={100} rx={14} fill="#38BDF8" /><rect y={20} width={150} height={20} fill="#0C4A6E" /><rect x={14} y={62} width={50} height={16} rx={5} fill="#fff" opacity={0.8} /></svg>], ["khi nhận hàng", w(b, 7, "trả"), AMBER, <Icon key="b" name="box" size={160} />], ["quét mã", w(b, 7, "quét"), EMERALD, <QR key="q" size={140} />]] as [string, number, string, React.ReactNode][]).map(([t, a, c, v], i) => { const mo = muot(f, a + 2, a + 20, 0, 1), x = 690 + i * 390; return <React.Fragment key={t}>
          <Moc at={T[2] + 2 + i * 4} style={{ left: x, top: DAT0 - 448 }}><div style={{ position: "relative" }}><Cua size={280} c={c} mo={mo * 0.86} trong={v} />{i > 0 && <div style={{ position: "absolute", inset: 0, opacity: 1 - ti(f, a - 4, 12) }}><div style={{ position: "absolute", inset: 0 }}><Cua size={280} c="#A8A29E" mo={0} /></div><div style={{ position: "absolute", left: 70, top: 160 }}><Icon name="lock" size={140} /></div></div>}</div></Moc>
          <Chu at={i ? a : T[2] + 8} x={x + 140} y={DAT0 - 526} w={380} size={54}>{t}</Chu>
        </React.Fragment>; })}
      </Phase>
      {/* một ô thủng: ai tới cũng rớt */}
      <Phase from={T[3]} to={F[3] - 2}>
        <Dau0 at={T[3]} size={84} base={<>Rớt sạch, <Acc c={C.bad}>ở đúng một ô?</Acc></>} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, T[3]) }}><rect x={60} y={560} width={1800} height={282} rx={20} fill="#B98350" /><rect x={LO} y={560} width={300} height={282} fill="#2A1B10" /><path d={`M${LO} 560 h300 v60 q-150 34 -300 0Z`} fill="#000" opacity={0.35} /></svg>
        {[SKY, AMBER, EMERALD, C.acc, ROSE, SLATE, "#0D9488"].map((c, i) => { const a = T[3] + i * 9 - 8, T1 = 34, u = Math.min(1, Math.max(0, (f - a) / T1)), r = Math.max(0, f - a - T1), y = 0.9 * r * r; return f < a || y > 420 ? null : <div key={i} style={{ position: "absolute", left: -200, top: 200, width: 2320, height: 642, overflow: "hidden", zIndex: 2 }}><Dc x={200 + -170 + (LO + 10 + 170) * u + Math.min(r, 6) * 6} y={360 - 260 + nhun(f + i * 5, u < 1 ? 1 : 0) + y} r={r * 3} goc="130px 130px"><Person size={260} shirt={c} mood={r > 0 ? "worried" : "neutral"} look={(["short", "curly", "long", "glasses", "bun", "bob", "short"] as const)[i]} /></Dc></div>; })}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, T[3]) }}>{[0, 1, 2, 4, 5].map((i) => { const x = 62 + i * 316 + (i > 3 ? 0 : 0); return x + 312 > 1860 ? <rect key={i} x={x} y={552} width={1860 - x} height={44} rx={10} fill="#D6D0C8" /> : <rect key={i} x={x} y={552} width={310} height={44} rx={10} fill="#D6D0C8" />; })}<path d={`M${LO} 596 V842 M${LO + 300} 596 V842`} stroke="#8A5A34" strokeWidth={10} /></svg>
        <Chu at={T[3] + 10} x={1580} y={300} w={460} size={130} c={C.bad}>0</Chu><Chu at={T[3] + 10} x={1580} y={446} w={460} size={58}>người qua được</Chu>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, w(b, 8, "đúng")) * (0.72 + 0.28 * Math.sin(f / 4)) }}><path d={`M${LO} 600 V842 M${LO + 300} 600 V842`} stroke={C.bad} strokeWidth={16} strokeLinecap="round" /></svg>
      </Phase>
      {/* bấm thử mới biết nút hư */}
      <Phase from={F[3]}>
        <Dat y={DAT0} />
        <Dau0 at={F[3]} size={84} base={<>Lấy điện thoại ra <Acc>bấm thử</Acc></>} steps={[[hu, <>Khả năng cao: <Acc c={C.bad}>nút hư</Acc></>]]} />
        <Dc x={11 * an} z={6}><Ng at={F[3]} x={148} size={460} z={6} shirt={CHU} tie chi={nhac(f, F[3] + 2, hu + 6)} mood="neutral" moc={[[F[3] + 34, "blank"], [hu + 8, "worried"], [tuan + 4, "blank"]]} /></Dc>
        <Moc at={F[3] + 2} style={{ left: 740, top: DAT0 - 610 }}><Dt w={440} h={610}><div style={{ position: "absolute", left: 34, right: 34, top: 84 }}><div style={{ height: 82, borderRadius: 20, background: "#EDE9FE" }} /><div style={{ height: 82, borderRadius: 20, background: "#EDE9FE", marginTop: 34 }} /></div><svg width={410} height={200} style={{ position: "absolute", left: 0, top: 393, opacity: ti(f, hu + 8) }}><rect x={36} y={6} width={338} height={112} rx={28} fill="#292524" /><path d={`M70 60 q14 -18 26 0 t26 0 t26 0 L${150 + rot * 20} ${60 + rot * 34}`} stroke="#94A3B8" strokeWidth={9} fill="none" strokeLinecap="round" /></svg></Dt></Moc>
        <Dc x={740 + 15 + 36} y={DAT0 - 610 + 15 + 399 + 10 * an} z={4} r={rot * 11} goc="20px 20px"><Moc at={F[3] + 4} style={{ left: 0, top: 0 }}><NutTT t="Tiếp tục" w={338} size={60} c={pha(f, hu + 6, C.acc, C.bad, 12)} /></Moc></Dc>
        {/* nút hư lâu tới mức nhện đã giăng tơ */}
        <svg width={440} height={610} viewBox="0 0 440 610" style={{ position: "absolute", left: 740, top: DAT0 - 610, overflow: "visible", zIndex: 6 }}><g fill="none" stroke="#8A817A" strokeWidth={4.5} strokeLinecap="round">{[92, 112, 133, 156, 178].map((d, i) => { const a = (d * Math.PI) / 180; return <path key={d} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - muot(f, tuan - 2 + i * 2, tuan + 9 + i * 2, 0, 1)} opacity={ti(f, tuan - 2 + i * 2, 4)} d={`M424 18 L${424 + Math.cos(a) * 236} ${18 + Math.sin(a) * 236}`} />; })}{[62, 112, 164, 214].map((r, k) => <path key={r} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - muot(f, tuan + 5 + k * 3, tuan + 17 + k * 3, 0, 1)} opacity={ti(f, tuan + 5 + k * 3, 4)} d={[92, 112, 133, 156, 178].map((d, i, A) => { const q = (x: number, R: number) => `${424 + Math.cos((x * Math.PI) / 180) * R} ${18 + Math.sin((x * Math.PI) / 180) * R}`; return i ? `Q${q((A[i - 1] + d) / 2, r * 0.86)} ${q(d, r)}` : `M${q(d, r)}`; }).join(" ")} />)}</g>
          <g transform={`rotate(${Math.sin(f / 13) * 3} 214 20)`} opacity={ti(f, tuan + 2)}><path d={`M214 20 V${20 + 278 * muot(f, tuan + 2, tuan + 26, 0, 1)}`} stroke="#8A817A" strokeWidth={4} /><g transform={`translate(214 ${46 + 278 * muot(f, tuan + 2, tuan + 26, 0, 1)})`}><g stroke="#292524" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none">{[-1, 1].map((k) => [[-14, -32], [-2, -14], [10, 10], [22, 34]].map(([y, z], i) => <path key={`${k}${i}`} d={`M${k * 20} ${y * 0.6} L${k * 46} ${z - 10} L${k * (56 + (i % 2) * 4)} ${z + 14 + Math.sin(f / 5 + i) * 3}`} />))}</g><circle r={31} fill="#44403C" /><path d="M-20 -12 Q-12 -24 4 -24" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.35} /><circle cx={-11} cy={6} r={9} fill="#fff" /><circle cx={11} cy={6} r={9} fill="#fff" /><circle cx={-10} cy={8} r={4.5} fill="#1C1917" /><circle cx={10} cy={8} r={4.5} fill="#1C1917" /></g></g></svg>
        <Ng at={F[3] + 4} x={1380} size={440} shirt={ROSE} look="long" mood="blank" moc={[[hu + 8, "worried"]]} />
      </Phase>
    </>
  );
};

/* ---------- 03. Mã giảm giá: mồi câu, rồi thành lớp học bỏ giỏ ---------- */
const PHAN = "#ECFDF5";
/** lò vi sóng trên kệ, đĩa quay là mã giảm giá; on 0..1 = đang nóng */
const LoVS: React.FC<{ w?: number; on: number; lan: number }> = ({ w: W = 560, on, lan }) => <svg width={W} height={W * 0.757} viewBox="0 0 560 424" style={{ display: "block", overflow: "visible" }}><path d="M50 300 V424 M510 300 V424" stroke="#8A5A34" strokeWidth={26} /><rect x={6} y={284} width={548} height={34} rx={10} fill="#C98B4B" /><path d="M20 292 H520" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} /><rect x={36} y={318} width={488} height={12} fill="#1C1008" opacity={0.18} />
  <rect x={40} y={8} width={480} height={276} rx={24} fill="#CBD5E1" /><path d="M40 252 H520 V260 a24 24 0 0 1 -24 24 H64 a24 24 0 0 1 -24 -24Z" fill="#1C1008" opacity={0.14} /><path d="M66 20 H488" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.65} /><rect x={62} y={36} width={330} height={214} rx={18} fill="#1E293B" /><rect x={76} y={50} width={302} height={186} rx={10} fill="#FDBA4D" opacity={0.08 + on * 0.92} /><path d="M80 54 H374 L330 120 H124Z" fill="#FEF3C7" opacity={on * 0.55} />
  <ellipse cx={227} cy={214} rx={112} ry={14} fill="#94A3B8" /><ellipse cx={227} cy={210} rx={112} ry={14} fill="#E2E8F0" /><g opacity={on} transform={`translate(${227 + Math.sin(lan / 7) * 18} 206) rotate(${Math.sin(lan / 7) * 5})`}><path d="M-92 -52 L-62 -100 H80 a12 12 0 0 1 12 12 V-14 a12 12 0 0 1 -12 12 H-62Z" fill={C.bad} /><circle cx={-62} cy={-52} r={9} fill="#fff" /><text x={18} y={-32} textAnchor="middle" style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">−10%</text></g>
  <path d="M110 64 L84 222 M146 58 L128 130" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.18} /><rect x={400} y={44} width={12} height={198} rx={6} fill="#64748B" /><rect x={426} y={44} width={78} height={44} rx={8} fill="#0F172A" /><circle cx={447} cy={66} r={9} fill="#F87171" opacity={0.25 + on * 0.75} /><circle cx={483} cy={66} r={9} fill="#7DD3FC" opacity={1 - on * 0.75} />{[122, 190].map((y, i) => <g key={y}><circle cx={465} cy={y} r={26} fill="#64748B" /><path d="M0 -4 V-20" stroke="#fff" strokeWidth={7} strokeLinecap="round" transform={`translate(465 ${y}) rotate(${i ? 40 : -60 + on * 150})`} /></g>)}
  <g stroke={AMBER} strokeWidth={10} fill="none" strokeLinecap="round" opacity={on}>{[0, 1].map((i) => <path key={i} d={`M${536 + i * 26} ${92 - i * 14} q${14 + Math.sin(lan / 3) * 5} ${30 + i * 10} 0 ${60 + i * 28} q${-14 - Math.sin(lan / 3) * 5} ${30 + i * 6} 0 ${50 + i * 14}`} />)}</g></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 11), t10 = s(b, 12), gui = w(b, 1, "gửi"), dep = w(b, 11, "dẹp"), q0 = s(b, 9), q1 = w(b, 9, "hết"), q2 = s(b, 10), vay = w(b, 10, "vầy");
  const chin = muot(f, q0 + 2, q0 + 10, 0, 1) * muot(f, q1, q1 + 8, 1, 0) + muot(f, vay - 22, vay - 14, 0, 1) * muot(f, vay + 8, vay + 16, 1, 0);
  const di = muot(f, 6, gui - 6, 0, 420) - muot(f, gui + 14, gui + 44, 0, 110), dd = Math.sin(f / 11) * 5 + swing(f, gui + 12, 5, 60) * 3, tyle = Math.round(muot(f, t3 + 8, w(b, 3, "nhiều") + 22, 60, 75));
  const B: [string, number][] = [["bỏ vào giỏ", w(b, 5, "bỏ")], ["thoát ra", w(b, 5, "thoát")], ["chờ chút", w(b, 5, "chờ")], ["có mã", w(b, 5, "có")]], doc = muot(f, t7 - 4, t7 + 26, 0, 1);
  const vung = muot(f, dep - 14, dep - 5, 0, -16) + muot(f, dep - 4, dep + 3, 0, 100), vo = dep + 3, SX = 1100, GB: [number, number] = [-24 + vung * 0.3, -66 + vung * 0.45], bua = namTay(1, GB), cx = muot(f, vo + 10, vo + 44, 0, 330), dau = 1 + 0.13 * Math.sin(f / 3.4), chay = (a: number, c: number) => ti(f, a, 5) * muot(f, c - 6, c, 1, 0);
  return (
    <>
      {/* thả mồi −10% */}
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Nhiều shop chọn <Acc>cách nhanh</Acc></>} steps={[[gui - 4, <>Ai bỏ giỏ, <Acc c="#B45309">gửi mã −10%</Acc></>]]} />
        <Ng at={0} x={110} size={440} shirt={CHU} tie cam={1} mood="neutral" moc={[[gui + 6, "happy"]]} z={4} />
        <Moc at={2} style={{ left: 700, top: DAT0 - 280 }}><Gio size={326} items={[{ k: "kem", at: 0 }, { k: "tay", at: 0 }]} /></Moc>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 3 }}><g opacity={ti(f, 4)}><path d={`M${CAN[0] - 34} ${CAN[1] + 62} Q${CAN[0] + 130} ${CAN[1] - 240} 1130 262`} stroke="#8A5A34" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${CAN[0] - 40} ${CAN[1] + 74} L${CAN[0] + 24} ${CAN[1] - 44}`} stroke="#292524" strokeWidth={26} strokeLinecap="round" /><circle cx={CAN[0] + 44} cy={CAN[1] - 42} r={22} fill="#64748B" /><circle cx={CAN[0] + 44} cy={CAN[1] - 42} r={8} fill="#E2E8F0" /></g></svg>
        <Dc x={1130} y={262} r={dd} goc="0 0" z={4}><svg width={10} height={200} style={{ position: "absolute", left: -5, top: 0, opacity: ti(f, 4) }}><path d="M5 0 V200" stroke="#78716C" strokeWidth={5} /></svg><Pop at={gui} kieu="xoay" style={{ left: -150, top: 176 }}><Mac size={300} chu="−10% " c={AMBER} /></Pop></Dc>
        <Dc x={di} y={nhun(f, muot(f, 6, 14, 0, 1) * muot(f, gui - 12, gui - 6, 1, 0))}><Ng at={0} x={960} size={430} shirt={ROSE} look="long" mood="blank" moc={[[gui + 8, "happy"]]} /></Dc>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* đơn tăng, rồi giỏ bỏ lại chất đống */}
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Tuần đầu, <Acc c="#047857">đơn tăng thật</Acc></>} steps={[[t3, <>Vài tuần sau, <Acc c={C.bad}>bỏ giỏ nhiều hơn</Acc></>]]} />
        <Ng at={t2} x={100} size={400} shirt={CHU} tie mood="happy" moc={[[w(b, 3, "người"), "worried"]]} />
        {Array.from({ length: 6 }, (_, i) => <Roi key={i} at={i < 4 ? t2 + 2 + i * 2 : w(b, 2, "tăng") + (i - 4) * 5} x={500 + (i % 2) * 186} y={DAT0 - 143 * (Math.floor(i / 2) + 1)} cao={i < 4 ? 240 : 90}><Thung size={178} c={i < 4 ? "#D9A066" : "#34D399"} /></Roi>)}
        <Chu at={w(b, 2, "tăng") + 8} x={685} y={DAT0 - 143 * 3 - 96} w={360} size={76} c="#047857">+ đơn</Chu>
        {Array.from({ length: 15 }, (_, i) => { const moi = i > 11, a = moi ? w(b, 3, "bỏ") + (i - 12) * 7 : t2 + 4 + i * 1.4, x = 970 + (i % 5) * 170, y = DAT0 - 134 - Math.floor(i / 5) * 134; return f < a ? null : <Dc key={i} z={3 - Math.floor(i / 5)} x={x + (moi ? nay(f, a, 12) * 400 : 0)} y={y} o={ti(f, a, 6)}><Gio size={158} />{moi && <svg width={158} height={134} viewBox="0 0 460 391" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M30 216 H430 L392 372 Q390 384 376 384 H84 Q70 384 68 372Z" fill={C.bad} /><rect x={16} y={196} width={428} height={34} rx={17} fill="#991B1B" /><path d="M42 270 H418 M54 322 H406" stroke="#fff" strokeWidth={5} opacity={0.35} /></svg>}</Dc>; })}
        <div style={{ position: "absolute", left: 970, top: 236, width: 840, textAlign: "center", opacity: ti(f, t2 + 6), ...TO(64), fontVariantNumeric: "tabular-nums" }}>bỏ giỏ <span style={{ fontSize: 150, lineHeight: 1, color: pha(f, w(b, 3, "người"), C.ink, C.bad, 14) }}>{tyle}%</span></div>
        <Note top={862}>số minh hoạ · mỗi giỏ là 5 trong 100 khách</Note>
      </Phase>
      {/* lớp học: bài hôm nay là bỏ giỏ */}
      <Phase from={t4} to={q0 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Khách <Acc>học rất lẹ</Acc></>} steps={[[t8, <>Bạn đang <Acc c={C.bad}>dạy khách bỏ giỏ</Acc></>], [t7, <>Không <Acc>cứu giỏ hàng</Acc> nữa</>], [t6, <>Mua thẳng là <Acc c={C.bad}>mua hớ</Acc></>]]} />
        <Dc x={doc * 215}><Pop at={t4} kieu="treo" style={{ left: 230, top: 226 }}><div style={{ position: "relative", width: 1370, height: 366, boxSizing: "border-box", borderRadius: 22, border: "18px solid #B7793C", background: "#1F5C46", boxShadow: "inset 0 0 0 5px rgba(28,16,8,.2)" }}>
          {B.map(([t, a], i) => <React.Fragment key={t}><Pop at={a - 2} kieu="quet" style={{ left: 10 + i * 332, top: 26, width: 320, height: 200, display: "grid", placeItems: "center" }}><svg width={210} height={190} viewBox="0 0 210 190" style={{ overflow: "visible" }}><g fill="none" stroke={PHAN} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round">{i === 0 && <><path d="M22 84 H188 L168 176 H42Z M56 84 Q60 14 105 14 Q150 14 154 84 M50 122 H176" /></>}{i === 1 && <><path d="M36 178 V14 H126 V178 M20 178 H140 M104 98 v6" /><path d="M118 98 H196 M170 72 L198 98 L170 124" stroke="#FCD34D" /></>}{i === 2 && <><circle cx={105} cy={98} r={80} /><path d="M105 98 V48 M105 98 L138 118" stroke="#FCD34D" /></>}{i === 3 && <path d="M14 98 L58 34 H196 V162 H58Z" stroke="#FCD34D" />}</g>{i === 3 && <text x={122} y={116} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}` }} fill="#FCD34D">−10%</text>}</svg></Pop>
            <Pop at={a} kieu="quet" style={{ left: 4 + i * 332, top: 240, width: 332, textAlign: "center", ...TO(54, "#fff") }}>{t}</Pop>
            {i > 0 && <Pop at={a - 6} kieu="quet" style={{ left: -26 + i * 332, top: 98 }}><svg width={58} height={50}><path d="M4 25 H50 M32 7 L52 25 L32 43" stroke="#A7F3D0" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>}</React.Fragment>)}
        </div></Pop></Dc>
        {/* thầy giáo lộ mặt, tay cầm thước */}
        <Dc x={muot(f, t7 - 4, t7 + 28, -460, 0)} y={nhun(f, muot(f, t7 - 4, t7 + 4, 0, 1) * muot(f, t7 + 20, t7 + 28, 1, 0))} z={4}><svg width={10} height={10} style={{ position: "absolute", left: 70 + PHAN0[0] * 450, top: DAT0 - 450 + PHAN0[1] * 450, overflow: "visible", opacity: ti(f, t7 - 2) }}><path d="M-14 34 L64 -156" stroke="#8A5A34" strokeWidth={15} strokeLinecap="round" /><path d="M56 -136 L64 -156" stroke="#FDE68A" strokeWidth={15} strokeLinecap="round" /></svg><Ng at={t7 - 6} x={70} size={450} shirt={CHU} tie cam={1} camG={GP} mood="happy" moc={[[t8 + 6, "worried"]]} /></Dc>
        {([[ROSE, "long"], [SKY, "bob"], [EMERALD, "curly"], [AMBER, "short"]] as const).map(([c, l], i) => { const X = 250 + i * 340; return <Dc key={c} x={doc * (330 - i * 34)} z={3}><Ng at={t4 + 3 + i * 4} x={X} size={300} shirt={c} look={l} mood="neutral" moc={i === 3 ? [[t6 + 8, "worried"], [t8 + 6, "happy"]] : [[B[i][1], "happy"]]} raise={false} />
          {i < 3 && <Pop at={B[3][1] + 10 + i * 5} kieu="xoay" style={{ left: X + 65, top: DAT0 - 104, zIndex: 4 }}><Mac size={176} chu="−10% " c={AMBER} /></Pop>}
          {i === 3 && <Khi tu={t6 + 4} den={t8 + 6}><Pop at={t6 + 4} kieu="xoay" style={{ left: X + 22, top: DAT0 - 100 }}><div style={{ width: 256, borderRadius: 18, background: C.bad, textAlign: "center", padding: "10px 0 14px", boxShadow: "inset 0 -9px 0 rgba(28,16,8,.16)", ...TO(54, "#fff") }}>giá gốc</div></Pop></Khi>}
          {i === 3 && <Pop at={t8 + 8} kieu="xoay" style={{ left: X + 65, top: DAT0 - 104 }}><Mac size={176} chu="−10% " c={AMBER} /></Pop>}</Dc>; })}
      </Phase>
      {/* yêu kiểu lò vi sóng: có mã thì nóng, hết mã thì nguội */}
      <Phase from={q0} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={q0} size={84} base={<>Có mã thì <Acc c="#047857">quay lại</Acc></>} steps={[[q1, <>Hết mã thì <Acc c={C.bad}>chia tay</Acc></>]]} />
        <Ng at={q0} x={110} size={440} shirt={CHU} tie mood="happy" moc={[[q1 + 8, "blank"], [q2, "worried"]]} z={2} />
        <Moc at={q0} style={{ left: 640, top: DAT0 - 424 }}><LoVS w={560} on={chin} lan={f} /></Moc>
        <Dc x={muot(f, q0 + 4, q0 + 24, 620, 0) + muot(f, q1 + 6, q1 + 28, 0, 640) - muot(f, vay - 18, vay - 2, 0, 350) + muot(f, vay + 12, vay + 28, 0, 350)} y={nhun(f, Math.max(chay(q0 + 4, q0 + 24), chay(q1 + 6, q1 + 28), chay(vay - 18, vay - 2), chay(vay + 12, vay + 28)))}><Ng at={q0 - 12} x={1300} size={430} shirt={ROSE} look="long" mood="happy" moc={[[q1 + 2, "blank"], [vay - 20, "happy"], [vay + 8, "blank"]]} /></Dc>
        <Bong at={q2 + 2} x={430} y={222} size={54}>Quen nhau kiểu lò vi sóng<br />vầy hoài sao?</Bong>
      </Phase>
      {/* đập hòn đá */}
      <Phase from={t9} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Người ta <Acc c={C.bad}>vấp phí ship</Acc></>} steps={[[dep, <>…thì <Acc>dẹp hòn đá đó</Acc></>]]} />
        <Moc at={t9} style={{ left: 1440, top: DAT0 - 494 }}><Quay w={380} /></Moc>
        <Dc x={cx} y={nhun(f, muot(f, vo + 10, vo + 16, 0, 1) * muot(f, vo + 38, vo + 44, 1, 0))} z={4}><Ng at={t9} x={110} size={430} shirt={ROSE} look="long" mood="worried" moc={[[vo + 4, "happy"]]} /></Dc>
        <div style={{ position: "absolute", left: SX, top: DAT0 - 430, width: 430, height: 430, transform: "scaleX(-1)", zIndex: 6 }}><Ng at={t9 + 2} x={0} y={0} size={430} shirt={CHU} tie cam={1} camG={GB} mood="neutral" moc={[[vo + 6, "happy"]]} /></div>
        {f < vo && <Moc at={t9 + 2} style={{ left: 600, top: DAT0 - 224 }}><Da size={362} chu="phí ship" /></Moc>}
        {Array.from({ length: 9 }, (_, i) => { const r = f - vo; if (r < 0) return null; const vx = (i - 4) * 2.3, y0 = 700 - (i % 3) * 40, h = DAT0 - 46 - y0, v0 = -13 - (i % 4) * 3, tt = (-v0 + Math.sqrt(v0 * v0 + 2 * 1.5 * h)) / 1.5, k = Math.min(r, tt); return <Dc key={i} z={1} o={muot(f, vo + 26, vo + 40, 1, 0)} x={650 + i * 27 + vx * k} y={y0 + v0 * k + 0.75 * k * k} r={k * (i % 2 ? 9 : -7)} goc="40px 30px"><svg width={96} height={72} viewBox="0 0 80 60" style={{ overflow: "visible" }}><path d={["M6 54 L14 14 L46 4 L74 26 L66 56Z", "M4 40 L26 6 L64 10 L76 44 L40 58Z", "M10 52 L20 10 L58 8 L72 50Z"][i % 3]} fill="#8B95A3" /><path d="M46 4 L74 26 L66 56 L44 56Z" fill="#1E293B" opacity={0.22} /></svg></Dc>; })}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 5, overflow: "visible", opacity: ti(f, t9 + 4) }}><g transform={`translate(${SX + (1 - bua[0]) * 430} ${DAT0 - 430 + bua[1] * 430}) rotate(${8 - vung})`}><path d="M0 20 V-250" stroke="#A8703A" strokeWidth={22} strokeLinecap="round" /><rect x={-84} y={-300} width={168} height={92} rx={16} fill="#64748B" /><rect x={-84} y={-300} width={168} height={22} rx={11} fill="#fff" opacity={0.35} /><path d="M54 -300 H68 a16 16 0 0 1 16 16 V-224 a16 16 0 0 1 -16 16 H54Z" fill="#1C1008" opacity={0.2} /></g>{f >= vo && <g opacity={muot(f, vo, vo + 12, 1, 0)}>{Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1 + i / 8), r0 = 70 + (f - vo) * 12; return <path key={i} d={`M${780 + Math.cos(a) * r0} ${700 + Math.sin(a) * r0} l${Math.cos(a) * 54} ${Math.sin(a) * 54}`} stroke={AMBER} strokeWidth={13} strokeLinecap="round" />; })}</g>}</svg>
      </Phase>
      {/* đau ngón chân mà dán tiền lên gối */}
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={84} base={<>Đừng ném tiền vào <Acc c={C.bad}>chỗ không đau</Acc></>} />
        <Ng at={t10} x={110} size={440} shirt={CHU} tie mood="neutral" moc={[[w(b, 12, "không"), "worried"]]} raise />
        <Pop at={t10} kieu="xoay" style={{ left: 640, top: 226 }}><div style={{ position: "relative", width: 1180, height: DAT0 - 226, borderRadius: "30px 30px 0 0", background: "#FDEBD3", overflow: "hidden" }}><svg width={1180} height={610}><path d="M250 -10 H500 L486 330 H276Z" fill="#334155" /><path d="M410 -10 H500 L486 330 H424Z" fill="#1C1008" opacity={0.2} /><rect x={262} y={314} width={238} height={44} rx={16} fill="#475569" /><path d="M296 356 H470 V452 Q560 476 660 520 Q716 540 716 580 Q716 606 690 606 H300 Q276 606 282 560Z" fill="#F2C6A4" /><path d="M296 356 H470 V384 H296Z" fill="#1C1008" opacity={0.13} /><path d="M560 606 q6 -30 34 -34 M610 606 q6 -34 34 -36" stroke="#DDA67F" strokeWidth={7} fill="none" strokeLinecap="round" /><g transform={`translate(690 566) scale(${dau})`}><circle r={52} fill="#EF4444" /><path d="M-26 -22 Q-12 -38 10 -36" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6} /></g>{[-150, -115, -80, -45].map((a, i) => { const q = (a * Math.PI) / 180, r = 80 + 8 * Math.sin(f / 3.4); return <path key={i} d={`M${690 + Math.cos(q) * r} ${556 + Math.sin(q) * r} l${Math.cos(q) * 36} ${Math.sin(q) * 36}`} stroke={C.bad} strokeWidth={12} strokeLinecap="round" />; })}</svg><div style={{ position: "absolute", left: 790, top: 610 - 192 }}><Da size={310} chu="phí ship" /></div></div></Pop>
        {[0, 1, 2].map((i) => { const a = w(b, 12, "ném") + i * 7, u = muot(f, a, a + 15, 0, 1); return f < a ? null : <Dc key={i} z={5} o={ti(f, a, 4)} x={470 + (900 + (i % 2) * 24 - 470) * u} y={430 + (470 - i * 72 - 430) * u - Math.sin(u * Math.PI) * 110} r={-24 * (1 - u) + [-7, 6, -4][i] * u}><ToTien w={236} /></Dc>; })}
        <Chu at={w(b, 12, "không") + 2} x={1480} y={330} w={560} size={76} c={C.bad}>đau ở đây</Chu><Ten at={w(b, 12, "không") + 4} d="M1420 424 Q1400 500 1390 660" c={C.bad} net={14} />
      </Phase>
    </>
  );
};

/* ---------- 04. Giỏ là sổ ghi nhớ · nhắc nhẹ · đo có đối chứng ---------- */
const Cup: React.FC<{ size?: number }> = ({ size = 240 }) => <svg width={size} height={size * 1.1} viewBox="0 0 200 220" style={{ display: "block", overflow: "visible" }}><path d="M50 40 H16 Q14 104 66 110 M150 40 H184 Q186 104 134 110" stroke="#D97706" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M42 14 H158 Q160 130 100 140 Q40 130 42 14Z" fill="#FBBF24" /><path d="M124 14 H158 Q160 130 100 140 Q134 96 124 14Z" fill="#1C1008" opacity={0.14} /><path d="M62 32 Q62 80 78 104" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.6} /><rect x={34} y={6} width={132} height={18} rx={9} fill="#FDE68A" /><path d="M86 136 H114 L120 178 H80Z" fill="#D97706" /><rect x={50} y={176} width={100} height={40} rx={8} fill="#7C2D12" /></svg>;
const NhomTram: React.FC<{ at: number; x: number; n: number; a2: number; c: string }> = ({ at, x, n, a2, c }) => { const f = useCurrentFrame(), o = 46; return <svg width={460} height={460} style={{ position: "absolute", left: x, top: DAT0 - 462, overflow: "visible", zIndex: 2 }}>{Array.from({ length: 100 }, (_, i) => { const a = at + (i % 10) * 0.8 + (9 - Math.floor(i / 10)) * 0.8, k = muot(f, a, a + 8, 0, 1), hang = (i * 37 + 11) % 100, ve = hang < n, r = ve ? f - a2 - hang * 1.5 : -1, nhay = r > 0 ? -Math.max(0, Math.sin(Math.min(1, r / 12) * Math.PI)) * 24 : 0; return k <= 0 ? null : <g key={i} transform={`translate(${(i % 10) * o + o / 2} ${Math.floor(i / 10) * o + o * 0.97 + nhay}) scale(${(o / 54) * k * (ve ? 1 + 0.12 * ti(f, a2 + hang * 1.5) : 1)})`} fill={ve ? pha(f, a2 + hang * 1.5, "#BDB6AF", c, 8) : "#BDB6AF"}>{nguoi}</g>; })}</svg>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), sua = s(b, 10), t10 = s(b, 11), a12 = w(b, 6, "12"), bon = w(b, 11, "bốn"), luong = w(b, 2, "lãnh");
  const so = muot(f, w(b, 1, "xài"), w(b, 1, "xài") + 24, 0, 1), bay = muot(f, w(b, 3, "nhắc"), t4 - 2, 0, 1), tach = (i: number) => muot(f, t10 + 20 + i * 2, t10 + 42 + i * 2, 0, 1);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Bỏ giỏ <Acc>chưa chắc là mất</Acc></>} steps={[[t2, <>Để đó, <Acc c="#047857">lãnh lương quay lại</Acc></>], [t1, <>Xài giỏ như <Acc>sổ ghi nhớ</Acc></>]]} />
        <Ng at={0} x={110} size={450} shirt={EMERALD} look="bun" mood="neutral" moc={[[t1 + 6, "happy"]]} />
        {/* trang sổ mọc lên từ trong giỏ */}
        <div style={{ position: "absolute", left: 600, top: 200, width: 460, height: DAT0 - 200 - 150, overflow: "hidden", opacity: ti(f, w(b, 1, "xài")) }}><div style={{ position: "absolute", left: 30, top: 46, width: 400, height: 470, boxSizing: "border-box", borderRadius: 18, background: "#FEF9C3", border: "5px solid #EAD27A", transform: `translateY(${(1 - so) * 460}px)` }}><svg width={390} height={40} style={{ position: "absolute", left: 0, top: -26, overflow: "visible" }}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${38 + i * 62} 6 v36`} stroke="#8A817A" strokeWidth={11} strokeLinecap="round" />)}</svg><div style={{ textAlign: "center", marginTop: 26, ...TO(64, "#92400E") }}>mua sau</div>{(["kem", "tay"] as const).map((k, i) => <div key={k} style={{ position: "absolute", left: 60 + i * 156, top: 118 }}><It k={k} size={116} /></div>)}</div></div>
        <Moc at={2} style={{ left: 600, top: DAT0 - 390 }}><div style={{ position: "relative" }}><Gio size={460} items={so > 0.02 ? [] : [{ k: "kem", at: -20 }, { k: "tay", at: -20 }]} /></div></Moc>
        <Pop at={t2} kieu="treo" style={{ left: 1160, top: 262 }}><Lich w={640} ten="Tháng này" c={SKY} sang={(i) => (i === 29 ? ti(f, luong) : i < 17 ? 0.0 : 0)}><div style={{ position: "absolute", left: 206, top: 385, whiteSpace: "nowrap", opacity: ti(f, luong), ...TO(56, "#047857") }}>lãnh lương!</div></Lich></Pop>
        <Moc at={luong + 6} style={{ left: 1420, top: DAT0 - 112 }}><Icon name="money" size={150} /></Moc>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Nhắc nhẹ <Acc c="#047857">một câu là đủ</Acc></>} />
        <Moc at={t3} style={{ left: 100, top: DAT0 - 592 }}><Quan size={740} /></Moc>
        <Moc at={t3 + 5} style={{ left: 640, top: DAT0 - 238, zIndex: 2 }}><Gio size={280} items={[{ k: "kem", at: 0 }, { k: "tay", at: 0 }]} /></Moc>
        <Ng at={t3} x={1360} size={450} shirt={EMERALD} look="bun" mood="neutral" moc={[[t4 - 4, "happy"]]} />
        <Dc z={5} o={ti(f, w(b, 3, "nhắc"), 5) * muot(f, t4 + 2, t4 + 12, 1, 0)} x={760 + 530 * bay} y={560 - 40 * bay - Math.sin(bay * Math.PI) * 150} r={-16 + 40 * bay}><svg width={180} height={130} viewBox="0 0 180 130" style={{ overflow: "visible" }}><path d="M2 58 L176 4 L112 122 L82 80Z" fill="#fff" stroke="#C4B5FD" strokeWidth={5} strokeLinejoin="round" /><path d="M176 4 L82 80 L78 122 L104 104" fill="#C4B5FD" stroke="#C4B5FD" strokeWidth={5} strokeLinejoin="round" /><path d="M176 4 L2 58 L82 80Z" fill="#EDE9FE" /></svg></Dc>
        <Bong at={t4 - 2} x={880} y={262} size={64} c={C.acc}>Giỏ hàng của bạn<br />vẫn còn đây</Bong>
      </Phase>
      {/* hai nhóm 100 người */}
      <Phase from={t5} to={sua - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Nhắc xong, <Acc>đo cho đúng</Acc></>} steps={[[t9, <>Không nhắc <Acc c="#0369A1">cũng có 8 người</Acc></>], [t8, <>Để riêng <Acc>100 người không nhắc</Acc></>], [t7, <><Acc c={C.bad}>Khoan</Acc> nhận công</>]]} />
        <NhomTram at={t5} x={120} n={12} a2={a12} c={EMERALD} />
        <Chu at={t5 + 4} x={350} y={270} w={520} size={62} c="#047857">100 được nhắc</Chu>
        <Roi at={t5 + 8} x={640} y={DAT0 - 180} cao={260}><Bup size={250} /></Roi>
        <Chu at={a12} x={765} y={360} w={360} size={220} c="#047857">12</Chu>
        <Khi den={t8 + 4} d={10}><Ng at={t5 + 5} x={1330} size={450} shirt={CHU} tie mood="neutral" moc={[[a12 + 8, "happy"], [t7 + 6, "worried"]]} /><Dc x={1090} y={DAT0 - 275} r={muot(f, t7, t7 + 14, 0, -5)} goc="130px 260px"><Moc at={a12 + 16} style={{ left: 0, top: 0 }}><Cup size={250} /></Moc></Dc><Dau at={t7 + 2} x={1000} y={390} size={88} goc={-8}>KHOAN!</Dau></Khi>
        <Khi tu={t8}><NhomTram at={t8 + 2} x={1010} n={8} a2={t9 + 4} c={SKY} /></Khi>
        <Chu at={t8 + 6} x={1240} y={270} w={560} size={62} c="#0369A1">100 không nhắc</Chu>
        <Chu at={t9} x={1640} y={360} w={360} size={220} c="#0369A1">8</Chu><Chu at={t9 + 6} x={1640} y={620} w={360} size={58}>tự quay lại</Chu>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* bạn marketing lẳng lặng xoá số 12, cúp tụt xuống sau bàn */}
      <Phase from={sua} to={t10 - 2}>
        <Dat y={DAT0} />
        <Moc at={sua - 4} style={{ left: 760, top: 150 }}><svg width={1000} height={560} viewBox="0 0 1000 560" style={{ display: "block", overflow: "visible" }}><path d="M500 -10 V20" stroke="#78716C" strokeWidth={14} /><rect width={1000} height={36} rx={18} fill="#475569" /><rect x={26} y={30} width={948} height={490} fill="#fff" /><rect x={26} y={30} width={948} height={120} fill={C.acc} /><rect x={14} y={512} width={972} height={22} rx={11} fill="#475569" /><text x={70} y={112} style={{ font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">Nhờ nhắc giỏ hàng</text><text x={560} y={420} style={{ font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={C.ink}>đơn</text>
          {["1", "2"].map((x, i) => <text key={x} x={330 + i * 104} y={424} textAnchor="middle" style={{ font: `800 210px ${DISPLAY}` }} fill="#047857" opacity={muot(f, sua + (i ? 17 : 30), sua + (i ? 22 : 35), 1, 0)}>{x}</text>)}<rect x={496 - 104 * muot(f, sua + 19, sua + 22, 0, 1) - 118 * muot(f, sua + 32, sua + 35, 0, 1)} y={262} width={12} height={184} rx={6} fill={C.acc} opacity={0.35 + 0.65 * Math.abs(Math.cos(f / 9))} /></svg></Moc>
        <div style={{ position: "absolute", left: 560, top: 380, width: 300, height: 300, overflow: "hidden" }}><Dc x={40} y={50 + muot(f, sua + 10, sua + 44, 0, 300)}><Moc at={sua - 6} style={{ left: 0, top: 0 }}><Cup size={210} /></Moc></Dc></div>
        <Ng at={sua - 6} x={120} y={246} size={440} shirt={CHU} tie mood="worried" moc={[[sua + 36, "blank"]]} />
        <Moc at={sua - 8} style={{ left: 100, top: 656 }}><svg width={1720} height={184} style={{ display: "block", overflow: "visible" }}><path d="M118 -128 H362 a16 16 0 0 1 16 16 V0 H102 V-112 a16 16 0 0 1 16 -16Z" fill="#64748B" /><path d="M118 -128 H362 a16 16 0 0 1 16 16 V-98 H102 V-112 a16 16 0 0 1 16 -16Z" fill="#fff" opacity={0.25} /><circle cx={240} cy={-60} r={17} fill="#CBD5E1" /><rect x={80} y={-10} width={320} height={14} rx={7} fill="#475569" /><rect width={1720} height={36} rx={12} fill="#C98B4B" /><path d="M20 9 H1690" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} /><rect x={30} y={36} width={1660} height={148} fill="#B7793C" /><rect x={30} y={36} width={1660} height={14} fill="#1C1008" opacity={0.2} /><path d="M1560 36 H1690 V184 H1560Z" fill="#1C1008" opacity={0.1} /></svg></Moc>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* 12 đơn, tách ra 8 đơn vốn tự về */}
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={84} base={<>Tin nhắn mang về mấy đơn?</>} steps={[[bon, <>Tin nhắn mang về <Acc c="#047857">4 đơn</Acc>, không phải 12</>]]} />
        {Array.from({ length: 12 }, (_, i) => { const x0 = 616 + (i % 4) * 176, y0 = DAT0 - 141 * (Math.floor(i / 4) + 1), tu = i >= 4, k = tu ? i - 4 : i, u = tu ? tach(i) : muot(f, t10 + 44, t10 + 62, 0, 1), x1 = tu ? 116 + (k % 4) * 176 : 1080 + (k % 2) * 176, y1 = DAT0 - 141 * (Math.floor(k / (tu ? 4 : 2)) + 1); return <Dc key={i} z={tu ? 3 : 2} x={x0 + (x1 - x0) * u} y={y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * (tu ? 60 : 40)}><Moc at={t10 + (i % 4)} style={{ left: 0, top: 0 }}><Thung size={172} c={tu ? pha(f, t10 + 26 + i * 2, "#34D399", "#BDB6AF", 14) : "#34D399"} /></Moc></Dc>; })}
        <Chu at={t10 + 48} x={466} y={DAT0 - 282 - 200} w={720} size={120} c="#57534E">8 <span style={{ fontSize: 62 }}>đơn tự về</span></Chu>
        <Chu at={bon - 2} x={1256} y={DAT0 - 282 - 250} w={420} size={200} c="#047857">4</Chu>
        <Roi at={bon + 4} x={1160} y={DAT0 - 190} cao={160} z={4}><Bup size={190} /></Roi>
        <Ng at={t10 + 4} x={1450} size={380} shirt={CHU} tie mood="neutral" moc={[[bon, "happy"]]} />
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const MB = [7000, 4000, 2520, 1000, 820], PC = [3000, 2000, 1480, 800, 680];
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4);
  const EV = ["add_to_cart", "checkout_start", "address_done", "shipping_seen", "purchase"];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 330, top: 170, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 44, height: 460, boxSizing: "border-box" }}><Pop at={w(b, 1, "khách")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Khách rớt nhiều nhất ở bước nào? Tách điện thoại với máy tính</UserBubble></Pop></div></AppWindow></Pop>
        <Pop at={w(b, 0, "SME")} style={{ left: 330, top: 730 }}><Tag size={36}>từ gói SME Growth</Tag></Pop>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Pop at={t2} style={{ left: 230, top: 110, width: 1460 }}><AppWindow title="Funnel" style={{ position: "relative" }}><div style={{ padding: "30px 44px", height: 660, boxSizing: "border-box", display: "flex", gap: 60 }}>{([["Điện thoại", MB, "#A78BFA"], ["Máy tính", PC, "#7DD3FC"]] as [string, number[], string][]).map(([t, d, c], g) => <div key={t} style={{ flex: 1 }}><div style={{ font: `800 40px ${DISPLAY}`, marginBottom: 18 }}>{t}</div>{d.map((n, i) => { const r = i ? Math.round(n / d[i - 1] * 100) : 100, hot = i === 3 && f >= s(b, 3); return <div key={i} style={{ marginBottom: 14 }}><div style={{ display: "flex", justifyContent: "space-between", font: `600 27px ${FONT}`, color: C.ink2 }}><span>{["Bỏ vào giỏ", "Mở trang thanh toán", "Gõ địa chỉ", "Qua phí ship", "Đặt đơn"][i]}</span><span><b style={{ color: C.ink }}>{nf(n)}</b>{i > 0 && <b style={{ color: hot ? C.bad : C.ink3, marginLeft: 18 }}>còn {r}%</b>}</span></div><div style={{ height: 46, marginTop: 6, width: `${n / d[0] * 100 * lerp(f, t2 + 4 + i * 5 + g * 3, t2 + 18 + i * 5 + g * 3, 0, 1)}%`, background: hot ? (g ? "#FCA5A5" : C.bad) : c, borderRadius: 10 }} /></div>; })}</div>)}</div></AppWindow></Pop>
        <Note left={230} top={840}>màn hình & số minh hoạ · thanh tính theo % của từng thiết bị</Note>
      </Phase>
      <Phase from={t4}>
        <Mid at={t4} top={120} size={50}>Điều kiện: web phải <Acc>ghi lại từng bước</Acc></Mid>
        <Pop at={w(b, 4, "ghi")} style={{ left: 260, top: 230, width: 700 }}><Card style={{ padding: "26px 44px", height: 480, boxSizing: "border-box" }}><div style={{ font: `800 40px ${DISPLAY}`, color: C.ok, marginBottom: 10 }}>Nhật ký từng bước</div>{EV.map((e, i) => <Pop key={e} at={w(b, 4, "ghi") + i * 4} style={{ position: "relative", display: "flex", justifyContent: "space-between", font: `600 32px ${FONT}`, padding: "15px 0", borderTop: `1px solid ${C.line}` }}><span>khách 0412</span><span style={{ color: C.accInk }}>{e}</span></Pop>)}</Card></Pop>
        <Pop at={s(b, 5)} style={{ left: 1010, top: 230, width: 650 }}><Card style={{ padding: "26px 44px", height: 480, boxSizing: "border-box" }}><div style={{ font: `800 40px ${DISPLAY}`, color: C.bad, marginBottom: 10 }}>Chỉ có danh sách đơn</div>{["đơn 1187", "đơn 1188", "đơn 1189"].map((e) => <div key={e} style={{ font: `600 32px ${FONT}`, padding: "15px 0", borderTop: `1px solid ${C.line}` }}>{e}</div>)}<Pop at={w(b, 5, "người")} style={{ position: "relative", marginTop: 26, border: "3px dashed #FCA5A5", borderRadius: 18, padding: "20px 24px", font: `700 34px ${FONT}`, color: C.bad }}>người bỏ giỏ: không thấy</Pop></Card></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Bỏ ống nhòm xuống, nhìn mấy cái giỏ trước cửa ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), nhin = w(b, 0, "nhìn"), may = w(b, 0, "mấy"), dep = w(b, 2, "dẹp");
  const ha = muot(f, nhin - 4, nhin + 14, 0, 1), vao = muot(f, t1 + 6, t2 - 2, 620, 0), keo = f < dep + 4 ? 0 : muot(f, dep + 4, dep + 52, 0, 860), XT = 1530 + vao + keo, XD = 1190 + keo;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Khi den={t1 + 4} d={14}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 2) }}><path d={`M1270 ${DAT0} Q1500 520 1700 560 Q1790 580 1820 640 V${DAT0}Z`} fill="#CFE8D6" /><path d={`M1480 ${DAT0} Q1660 640 1820 690 V${DAT0}Z`} fill="#B4D9C0" /><g fill="#9AA6B2">{Array.from({ length: 11 }, (_, i) => <g key={i} transform={`translate(${1500 + i * 28} ${[566, 556, 552, 552, 555, 558, 562, 568, 576, 588, 606][i] + Math.sin(f / 8 + i) * 2}) scale(1.25)`}>{nguoi}</g>)}</g></svg><Chu at={4} x={1620} y={400} w={460} size={62} c="#64748B">khách lạ</Chu></Khi>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Đừng vội <Acc>tìm khách lạ</Acc></>} steps={[[t2, <><Acc>Dẹp hòn đá đó</Acc> trước</>], [t1, <>Họ vấp ở <Acc c={C.bad}>bước nào?</Acc></>], [nhin, <>Nhìn mấy cái giỏ <Acc>trước cửa</Acc></>]]} />
        <Moc at={0} style={{ left: 520, top: DAT0 - 560 }}><Quan size={700} /></Moc>
        {[0, 1, 2].map((i) => <Moc key={i} at={3 + i * 4} style={{ left: 505 + i * 226, top: DAT0 - 200, zIndex: 2 }}><Lac at={may + i * 5} goc={9}><Gio size={236} items={i === 1 ? [{ k: "kem", at: 0 }] : i ? [{ k: "sua", at: 0 }, { k: "bim", at: 0 }] : [{ k: "kem", at: 0 }, { k: "tay", at: 0 }]} /></Lac></Moc>)}
        <Ng at={0} x={90} size={440} shirt={CHU} tie mood="neutral" moc={[[nhin + 8, "worried"], [dep + 24, "happy"]]} z={3} />
        {/* ống nhòm: đang ngắm xa, hạ xuống đất */}
        <Dc z={4} x={330} y={526 + ha * 120} r={-9 + ha * 32} goc="20px 40px" o={ti(f, 3) * muot(f, t1 - 2, t1 + 10, 1, 0)}><svg width={300} height={84} viewBox="0 0 300 84" style={{ display: "block", overflow: "visible" }}><rect x={0} y={22} width={84} height={40} rx={9} fill="#92400E" /><rect x={74} y={12} width={104} height={60} rx={10} fill="#B45309" /><rect x={168} y={2} width={122} height={80} rx={13} fill="#D97706" /><rect x={274} y={0} width={22} height={84} rx={9} fill="#FBBF24" /><path d="M8 30 H70 M84 22 H164 M180 14 H262" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /></svg></Dc>
        {/* xe tải tới kéo hòn đá đi */}
        <Dc x={XD} y={DAT0 - 174} z={2}><Moc at={t1} style={{ left: 0, top: 0 }}><Da size={280} chu={"phí ship"} /></Moc></Dc>
        <Khi tu={t1 + 4}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${XD + 240} ${DAT0 - 70} Q${(XD + 240 + XT + 20) / 2} ${DAT0 - 70 + 46 * muot(f, dep, dep + 10, 1, 0)} ${XT + 20} ${DAT0 - 80}`} stroke="#92400E" strokeWidth={11} fill="none" strokeLinecap="round" opacity={ti(f, t2 - 8)} /></svg><Dc x={XT} y={DAT0 - 284}><XeTai size={560} lan={vao + keo} /></Dc></Khi>
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đếm từng bước" },
  "02": { S: B02, tag: "Mỗi bệnh một thuốc" },
  "03": { S: B03, tag: "Bẫy mã giảm" },
  "04": { S: B04, tag: "Đo cho đúng" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_BOGIO = LV.total;
export const LongBoGio = LV.Video;
