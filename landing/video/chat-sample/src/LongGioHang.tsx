import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Mid, Note, Swap,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
  muot, swing, nay,
} from "./longkit";
import { Person, nhac } from "./illus";
import { It, Gio, type K } from "./dochung";
import { Bang, Bong, CanDia, Dat, Dau, Lup, Quan, Roi } from "./vat";
import { Khi, pha, ti } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng, Mac, comma } from "./canh";
import TJ from "../../videos/market-basket-ban-kem/timings.json";
import BJ from "../../videos/market-basket-ban-kem/beats.json";

/* BẢN DÀI "Bán kèm: hơn người khác" (slug market-basket-ban-kem). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 1.000 đơn, 200 kem, 125 tẩy trang, 80 cả hai -> 40% / 12,5% = 3,2.
   Beat 04b: docs không có kỹ năng market basket riêng; xem ghi chú nguồn trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "market-basket-ban-kem");
([["mười hai phẩy năm phần trăm", "12,5%"], ["mười hai phẩy năm", "12,5"], ["chín mươi lăm phần trăm", "95%"], ["bốn mươi phần trăm", "40%"], ["ba phẩy hai", "3,2"], ["một phẩy ba", "1,3"], ["tám phần trăm", "8%"], ["một nghìn", "1.000"], ["Hai trăm", "200"], ["hai trăm", "200"], ["Tám mươi", "80"], ["tám mươi", "80"], ["Bốn mươi", "40"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/* ---------- đồ dùng riêng của bài ---------- */
const HONG = "#EC4899", CAM = "#FB923C", DAY = "#C98A4B", DAY2 = "#8A5527", GOK = "#C98F55";
/** đặt vật tự do */
const O: React.FC<{ x?: number; y?: number; z?: number; o?: number; t?: string; goc?: string; children: React.ReactNode }> = ({ x = 0, y = 0, z, o, t, goc, children }) => <div style={{ position: "absolute", left: x, top: y, zIndex: z, opacity: o, transform: t, transformOrigin: goc }}>{children}</div>;
/** đỉnh của món hàng khi đứng trên mặt y */
const dinh = (y: number, size: number) => y - size * 1.16;
/** món hàng đứng trên mặt `day`, x là tâm */
const Mon: React.FC<{ k: K; x: number; day?: number; size: number; at?: number; cao?: number; z?: number }> = ({ k, x, day = DAT0, size, at, cao = 200, z }) => at === undefined ? <O x={x - size / 2} y={dinh(day, size)} z={z}><It k={k} size={size} /></O> : <Roi at={at} x={x - size / 2} y={dinh(day, size)} cao={cao} z={z}><It k={k} size={size} /></Roi>;
/** sợi dây thừng theo đường d */
const Thung0: React.FC<{ d: string; w?: number; k?: number; o?: number }> = ({ d, w: W = 13, k = 1, o = 1 }) => <g opacity={o} fill="none" strokeLinecap="round"><path d={d} stroke={DAY2} strokeWidth={W + 4} pathLength={1} strokeDasharray={k < 1 ? 1 : undefined} strokeDashoffset={k < 1 ? 1 - k : undefined} /><path d={d} stroke={DAY} strokeWidth={W - 1} pathLength={1} strokeDasharray={k < 1 ? 1 : undefined} strokeDashoffset={k < 1 ? 1 - k : undefined} />{k >= 1 && <path d={d} stroke="#F0CB98" strokeWidth={W * 0.34} strokeDasharray="9 13" />}</g>;
const Khung: React.FC<{ z?: number; children: React.ReactNode }> = ({ z, children }) => <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: z }}>{children}</svg>;
/** hai món buộc chung một sợi dây có nơ; k 0..1 = dây quấn xong */
const Doi: React.FC<{ a: K; b: K; size: number; k?: number; the?: string }> = ({ a, b, size, k = 1, the }) => { const W = size * 1.86, y = size * 0.78; return <div style={{ position: "relative", width: W, height: size * 1.16 }}><O x={0}><It k={a} size={size} /></O><O x={W - size}><It k={b} size={size} /></O>
  <svg width={W} height={size * 1.2} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Thung0 w={size * 0.06} k={k} d={`M${size * 0.02} ${y - size * 0.05} Q${W / 2} ${y + size * 0.16} ${W - size * 0.02} ${y - size * 0.05}`} />{k > 0.9 && <g transform={`translate(${W / 2} ${y + size * 0.05}) scale(${size / 100 * ((k - 0.9) * 10)})`} ><path d="M0 0 Q-26 -24 -30 -4 Q-28 14 0 0 Q26 -24 30 -4 Q28 14 0 0Z" fill={DAY} stroke={DAY2} strokeWidth={2.4} strokeLinejoin="round" /><path d="M-2 3 Q-14 18 -18 30 M2 3 Q14 18 18 30" stroke={DAY} strokeWidth={5.4} strokeLinecap="round" fill="none" /><circle r={6.4} fill={DAY2} /></g>}</svg>
  {the && k >= 1 && <div style={{ position: "absolute", left: 0, width: W, top: size * 1.02, textAlign: "center" }}><span style={{ background: ROSE, borderRadius: 14, padding: "2px 24px 5px", ...TO(size * 0.22, "#fff") }}>{the}</span></div>}</div>; };
/** xe đẩy siêu thị, khung 460x440; món hàng đặt trong children theo toạ độ của khung, đáy giỏ ở y = 290. lat = tay cầm bên phải */
const XeDay: React.FC<{ w?: number; lan?: number; lat?: boolean; children?: React.ReactNode }> = ({ w: W = 520, lan = 0, lat, children }) => { const st: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible", transform: lat ? "scaleX(-1)" : undefined, transformOrigin: "230px 0" }; return <div style={{ width: W, height: W * 440 / 460, position: "relative" }}><div style={{ position: "absolute", left: 0, top: 0, width: 460, height: 440, transform: `scale(${W / 460})`, transformOrigin: "0 0" }}>
  <svg width={460} height={440} style={st}><ellipse cx={250} cy={432} rx={190} ry={7} fill="#1C1008" opacity={0.13} /><path d="M48 62 L96 316 H414 M92 312 L76 372 H424" fill="none" stroke="#94A3B8" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /><path d="M62 118 H446 L410 304 H98Z" fill="#E4D8F7" /><path d="M10 60 H54" stroke={C.acc} strokeWidth={22} strokeLinecap="round" /><path d="M10 55 H50" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} /></svg>
  {children}
  <svg width={460} height={440} style={st}><path d="M62 118 H446 L410 304 H98Z" fill={C.acc} opacity={0.07} /><g stroke={C.acc} strokeWidth={6} opacity={0.6} fill="none">{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${106 + i * 50} 118 L${132 + i * 41} 304`} />)}<path d="M74 180 H434 M86 242 H422" /></g><path d="M58 118 H450" stroke="#5B2A94" strokeWidth={18} strokeLinecap="round" /><path d="M62 113 H430" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /><path d="M98 304 H410" stroke="#5B2A94" strokeWidth={12} strokeLinecap="round" />
    {[118, 388].map((x) => <g key={x}><path d={`M${x} 368 V392`} stroke="#64748B" strokeWidth={14} /><circle cx={x} cy={404} r={29} fill="#292524" /><circle cx={x} cy={404} r={14} fill="#CBD5E1" /><g transform={`rotate(${((lat ? -1 : 1) * lan / 29) * 57.3} ${x} 404)`}><path d={`M${x - 23} 404 H${x + 23}`} stroke="#78716C" strokeWidth={6} /></g></g>)}</svg>
</div></div>; };
/** món rơi vào xe: x tâm, đáy 290 (toạ độ khung xe) */
const Trong: React.FC<{ k: K; x: number; size?: number; at: number; cao?: number }> = ({ k, x, size = 170, at, cao = 175 }) => <Roi at={at} x={x - size / 2} y={dinh(292, size)} cao={cao}><It k={k} size={size} /></Roi>;
/** quầy có màn hình gợi ý: on = sáng dần, nut = nút nào được bấm (−1 tắt, 1 thêm), kn = bấm sâu tới đâu, tat = màn tắt */
const Quay: React.FC<{ w?: number; on: number; k: K; chu: React.ReactNode; nut?: number; kn?: number; tat?: number; an?: boolean }> = ({ w: W = 600, on, k, chu, nut = 0, kn = 0, tat = 0, an }) => <div style={{ position: "relative", width: W, height: 610 }}>
  <svg width={W} height={610} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><ellipse cx={W / 2} cy={606} rx={190} ry={8} fill="#1C1008" opacity={0.13} /><path d={`M${W / 2 - 34} 400 H${W / 2 + 34} L${W / 2 + 46} 590 H${W / 2 - 46}Z`} fill="#94A3B8" /><path d={`M${W / 2 + 8} 400 H${W / 2 + 34} L${W / 2 + 46} 590 H${W / 2 + 14}Z`} fill="#1C1008" opacity={0.18} /><rect x={W / 2 - 160} y={576} width={320} height={34} rx={14} fill="#64748B" /><rect x={0} y={0} width={W} height={440} rx={34} fill="#292524" /><path d={`M20 34 Q22 14 44 13 H${W * 0.6}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.25} /></svg>
  <div style={{ position: "absolute", left: 22, top: 22, width: W - 44, height: 396, borderRadius: 18, overflow: "hidden", background: "#1E1B2E" }}><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", ...TO(84, "#A78BFA"), opacity: (1 - on) * 0.8 }}>Xin chào!</div><div style={{ position: "absolute", inset: 0, background: "#FAF7FF", opacity: on, transform: `scaleY(${Math.max(0.012, 1 - tat)}) scaleX(${1 - 0.5 * Math.max(0, tat * 2 - 1)})` }}>
    <div style={{ position: "absolute", left: 28, top: 42, opacity: an ? 0.18 : 1 }}><It k={k} size={164} /></div><div style={{ position: "absolute", left: 212, right: 14, top: 0, height: 268, display: "flex", alignItems: "center", ...TO(56) }}><div>{chu}</div></div>
    {(["Thêm", "Tắt"] as const).map((t, i) => { const h = nut === (i ? -1 : 1) ? kn : 0; return <div key={t} style={{ position: "absolute", left: 28 + i * ((W - 44 - 56) / 2 + 10), width: (W - 44 - 76) / 2, top: 282, height: 88, borderRadius: 22, background: i ? pha(h, 0, "#E7E5E4", C.bad, 1) : pha(h, 0, "#D1FAE5", EMERALD, 1), transform: `translateY(${h * 6}px)`, boxShadow: `inset 0 ${-10 * (1 - h)}px 0 rgba(28,16,8,.14)`, textAlign: "center", lineHeight: "80px", font: `800 50px/80px ${DISPLAY}`, color: h > 0.5 ? "#fff" : C.ink2 }}>{t}</div>; })}
  </div></div>
</div>;
/** bong bóng nghĩ, chấm tròn dẫn xuống đầu người; phai = chấm nằm bên phải */
const Nghi: React.FC<{ at: number; x: number; y: number; cham?: number; size?: number; children: React.ReactNode }> = ({ at, x, y, cham = 120, size = 52, children }) => <Pop at={at} kieu="xoay" style={{ left: x, top: y, zIndex: 5 }}><div style={{ position: "relative", background: "#EDE9FE", borderRadius: 60, padding: "20px 40px 24px", whiteSpace: "nowrap", ...TO(size) }}>{children}<div style={{ position: "absolute", left: cham, bottom: -28, width: 34, height: 26, borderRadius: "50%", background: "#EDE9FE" }} /><div style={{ position: "absolute", left: cham + 22, bottom: -56, width: 20, height: 16, borderRadius: "50%", background: "#EDE9FE" }} /></div></Pop>;
/** tờ hoá đơn nhỏ */
const HoaDon: React.FC<{ w?: number; c?: string }> = ({ w: W = 120, c = C.acc }) => <svg width={W} height={W * 1.35} viewBox="0 0 100 135" style={{ display: "block", overflow: "visible" }}><path d="M4 2 H96 V128 l-9.2 -8 -9.2 8 -9.2 -8 -9.2 8 -9.2 -8 -9.2 8 -9.2 -8 -9.2 8 -9.2 -8 -9.2 8Z" fill="#fff" stroke="#D9D2C7" strokeWidth={2.4} strokeLinejoin="round" /><rect x={4} y={2} width={92} height={18} fill={c} /><path d="M16 38 H56 M16 54 H48 M16 70 H60" stroke="#C7C2BD" strokeWidth={6} strokeLinecap="round" /><path d="M72 38 H84 M70 54 H84 M74 70 H84" stroke="#A8A29E" strokeWidth={6} strokeLinecap="round" /><path d="M14 86 H86" stroke="#D6D3D1" strokeWidth={3} /><path d="M54 102 H84" stroke="#44403C" strokeWidth={8} strokeLinecap="round" /></svg>;
/** nền kệ hàng mờ phía sau, cho ra không khí siêu thị */
const Ke0: React.FC<{ x: number; w: number; y?: number; hang?: K[] }> = ({ x, w: W, y = 250, hang = ["mi", "sua", "bim", "kem", "mi", "tay", "sua", "bim"] }) => { const n = Math.floor((W - 40) / 128); return <O x={x} y={y}><div style={{ position: "relative", width: W, height: DAT0 - y, borderRadius: "26px 26px 0 0", background: "#F4ECE1" }}>{[0, 1, 2].map((r) => { const Y = (r + 1) * (DAT0 - y - 14) / 3; return <React.Fragment key={r}><div style={{ position: "absolute", left: 0, right: 0, top: Y, height: 14, background: "#E0CDB4" }} />{Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: 30 + i * ((W - 60) / n), top: Y - 116, opacity: 0.2 }}><It k={hang[(i * 3 + r * 5) % hang.length]} size={100} /></div>)}</React.Fragment>; })}</div></O>; };

/** vật to mọc lên từ chân, êm, không nảy quá đầu */
const Len: React.FC<{ at: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = muot(f, at - 2, at + 15, 0, 1); return f < at - 1 ? null : <div style={{ position: "absolute", ...style, opacity: ti(f, at - 2, 5), transform: k < 1 ? `scaleY(${k})` : undefined, transformOrigin: "50% 100%" }}>{children}</div>; };

/* ---------- 00. Hai màn hình gợi ý: một cái tắt phụt, một cái nhảy vào xe ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), viec = w(b, 8, "được") - 4;
  const bay = muot(f, t6 + 6, t6 + 26, 0, 1), goc = f / 9, vo = Math.sin(f * 1.7), mx = 420 + Math.cos(goc) * 200, my = 372 - Math.sin(goc * 2) * 46, ha = muot(f, viec, viec + 24, 0, 1);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Ke0 x={100} w={1000} y={360} /><Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Bạn vừa bỏ <Acc>bịch bỉm</Acc> vào giỏ</>} steps={[[t3 - 2, <Acc c={C.bad}>Tắt!</Acc>], [t1, <>Màn hình <Acc>gợi ý ngay</Acc></>]]} />
        <Ng at={0} x={106} size={430} shirt={SKY} look="bob" mood="happy" moc={[[t1 + 12, "neutral"], [s(b, 2), "blank"]]} />
        <Pop at={0} kieu="moc" style={{ left: 520, top: DAT0 - 536 }}><XeDay w={560}><Trong k="bim" x={250} size={190} at={w(b, 0, "bịch") - 4} cao={150} /></XeDay></Pop>
        <Len at={6} style={{ left: 1190, top: DAT0 - 610 }}><Quay on={ti(f, t1 - 4, 10)} k="sua" chu={<>Mua thêm<br /><Acc>sữa bột</Acc> nhé?</>} nut={-1} kn={ti(f, t3 - 2, 7)} tat={muot(f, t3 + 4, t3 + 14, 0, 1)} /></Len>
        <Nghi at={s(b, 2)} x={104} y={232} cham={170}>Đang định mua mà…</Nghi>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Ke0 x={820} w={1000} y={360} hang={["kem", "tay", "mi", "kem", "sua", "tay", "bim", "mi"]} /><Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Lần sau, mua <Acc c="#C2570C">kem chống nắng</Acc></>} steps={[[t6 - 2, <>Ừ đúng, <Acc c="#047857">suýt quên!</Acc></>], [t5, <>Lại hiện lên <Acc>một gợi ý</Acc></>]]} />
        <Len at={t4} style={{ left: 130, top: DAT0 - 610 }}><Quay on={ti(f, t5 - 4, 10)} k="tay" chu={<>Có cần<br /><Acc c="#BE185D">tẩy trang</Acc> không?</>} nut={1} kn={ti(f, t6 - 2, 7)} an={f >= t6 + 6} /></Len>
        <Ng at={t4} x={1390} size={430} shirt={SKY} look="bob" mood="neutral" moc={[[t6, "happy"]]} />
        <Pop at={t4} kieu="moc" style={{ left: 820, top: DAT0 - 536 }}><XeDay w={560} lat><Trong k="kem" x={300} size={176} at={w(b, 4, "kem") - 4} cao={150} />{f >= t6 + 6 && <div style={{ position: "absolute", left: 160 - 88, top: dinh(292, 176), transform: `translate(${(1 - bay) * -540}px, ${(1 - bay) * 30 - Math.sin(bay * Math.PI) * 120}px) rotate(${Math.sin(bay * Math.PI) * -26}deg)` }}><It k="tay" size={176} /></div>}</XeDay></Pop>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* hộp sữa mọc cánh vo ve như muỗi · chai tẩy trang khoác áo choàng đáp xuống đúng lúc */}
      <Phase from={t7}>
        <div style={{ position: "absolute", left: 100, top: 226, width: 850, height: DAT0 - 226, borderRadius: "34px 34px 0 0", background: "#FDEBEA", opacity: ti(f, t7) }} /><div style={{ position: "absolute", left: 970, top: 226, width: 850, height: DAT0 - 226, borderRadius: "34px 34px 0 0", background: "#DFF6EC", opacity: ti(f, t7) }} />
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Cùng là <Acc>gợi ý mua kèm</Acc></>} steps={[[t9, <>Khác nhau <Acc>ở đâu?</Acc></>]]} />
        <Ng at={t7} x={220} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[t8, "worried"]]} />
        <Khung><path d={`M${Array.from({ length: 26 }, (_, i) => { const g = goc - i * 0.045; return `${420 + Math.cos(g) * 200} ${372 - Math.sin(g * 2) * 46}`; }).join(" L")}`} fill="none" stroke="#F87171" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" opacity={0.8 * ti(f, t7 + 8)} /></Khung>
        <O x={mx - 62} y={my - 74} z={3} o={ti(f, t7 + 2)} t={`rotate(${Math.sin(f / 5) * 7}deg)`}><svg width={124} height={150} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{[-1, 1].map((d) => <g key={d} transform={`translate(${62 + d * 48} 46) rotate(${d * (32 + vo * 20)})`}><ellipse cx={d * 44} cy={-10} rx={56} ry={23} fill="#BFE3F7" opacity={0.9} /><path d={`M${d * 6} -8 H${d * 80}`} stroke="#7DB8D8" strokeWidth={4} strokeLinecap="round" /></g>)}</svg><div style={{ position: "relative" }}><It k="sua" size={124} /></div></O>
        <Ng at={t7 + 4} x={1050} size={400} shirt={SKY} look="bob" mood="neutral" moc={[[viec + 16, "happy"]]} />
        <Pop at={t7 + 6} kieu="moc" style={{ left: 1462, top: DAT0 - 120 }}><svg width={310} height={120}><rect width={310} height={120} rx={14} fill={EMERALD} /><rect y={84} width={310} height={36} rx={14} fill="#1C1008" opacity={0.15} /><path d="M20 14 H220" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.45} /></svg></Pop>
        <O x={1510 + (1 - ha) * 30} y={dinh(DAT0 - 120, 210) - (1 - ha) * 200 + (1 - ha) * Math.sin(f / 8) * 12} z={3} o={ti(f, t7 + 6)}><svg width={210} height={250} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M56 84 Q${130 + Math.sin(f / 5) * 6} 70 156 84 L${226 + (1 - ha) * 90 + Math.sin(f / 5) * 10} ${236 - (1 - ha) * 70} Q${170 + (1 - ha) * 40} ${214 + Math.sin(f / 5 + 1) * 8} ${130 + (1 - ha) * 30} 238 Q90 220 ${20 + (1 - ha) * 60} ${240}Z`} fill="#DC2626" /><path d={`M130 82 L156 84 L${226 + (1 - ha) * 90 + Math.sin(f / 5) * 10} ${236 - (1 - ha) * 70} Q${170 + (1 - ha) * 40} ${214} ${150 + (1 - ha) * 30} 232Z`} fill="#1C1008" opacity={0.18} /></svg><div style={{ position: "relative" }}><It k="tay" size={210} /></div></O>
        <Chu at={t8 + 6} x={782} y={724} w={330} size={66} c={C.bad}>làm phiền</Chu><Chu at={viec + 8} x={1617} y={736} w={420} size={62} c="#fff">được việc</Chu>
        <Pop at={t9} kieu="xoay" style={{ left: 835, top: 400, width: 250, height: 250, zIndex: 5 }}><div style={{ width: 250, height: 250, borderRadius: 125, background: C.acc, boxShadow: "inset 0 -20px 0 rgba(28,16,8,.16)", textAlign: "center", font: `800 180px/236px ${DISPLAY}`, color: "#fff" }}>?</div></Pop>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Núi hoá đơn thành mười chồng · mười khách có bốn · barie chặn combo ---------- */
const NUI = Array.from({ length: 78 }, (_, i) => { const r = (n: number) => { const x = Math.sin(i * 91.7 + n * 47.3) * 9301; return x - Math.floor(x); }; const h = 1 - Math.pow(i / 77, 0.72); return { x: 1230 + (r(1) - 0.5) * 1060 * (1 - h * 0.86), y: DAT0 - 90 - h * 430 - r(2) * 24, g: (r(3) - 0.5) * 96, c: [C.acc, SKY, AMBER, EMERALD, ROSE][i % 5] }; });
const LOOK10 = ["long", "bob", "short", "bun", "glasses", "curly", "long", "short", "bob", "bun"] as const, AO10 = [EMERALD, SKY, AMBER, ROSE, C.acc, "#A8A29E", "#C4B5FD", SLATE, "#14B8A6", "#F97316"];
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), k80 = w(b, 3, "80") - 4;
  const di = muot(f, t6 - 2, t6 + 26, 0, 1), dem = Math.min(1000, Math.round(muot(f, t1, t2 - 14, 0, 1000) / 5) * 5), khoan = w(b, 9, "khoan"), xe = muot(f, t8 - 10, khoan + 8, -560, 0), ha = swing(f, khoan - 8, 11, 120);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Nằm trong đống <Acc>hoá đơn cũ</Acc></>} />
        {NUI.map((n, i) => <Roi key={i} at={-6 + (i % 13) * 1.4} x={n.x - 62} y={n.y - 78} cao={130}><div style={{ transform: `rotate(${n.g}deg)` }}><HoaDon w={124} c={n.c} /></div></Roi>)}
        <O x={611} y={283} z={3} o={ti(f, 0)} t={`rotate(${Math.sin(f / 13) * 9 + 4}deg)`} goc="84px 346px"><div style={{ transform: "scaleX(-1)" }}><Lup size={430} /></div></O>
        <Ng at={0} x={180} size={440} shirt={C.acc} look="glasses" mood="neutral" cam={1} z={4} />
      </Phase>
      <Phase from={t1} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Lấy <Acc>1.000 đơn</Acc> ra đếm</>} steps={[[t6, <>80 trên 200 <Acc c="#BE185D">= 40%</Acc></>], [t4, <>80 trên 1.000 <Acc c="#BE185D">= 8%</Acc></>], [k80, <><Acc c="#BE185D">80 đơn</Acc> có cả tẩy trang</>], [t2, <><Acc c="#C2570C">200 đơn</Acc> có kem chống nắng</>]]} />
        <Ng at={t1} x={104} size={320} shirt={C.acc} look="glasses" mood="neutral" moc={[[t5, "happy"]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{Array.from({ length: 200 }, (_, i) => { const c = Math.floor(i / 20), r = i % 20, a = t1 + 2 + r * 1.35 + c * 0.9, cam = c < 2, hong = c === 0 && r < 16; if (f < a) return null;
          const m0 = cam ? pha(f, t2 + 4 + c * 6 + r * 0.6, "#EDE7DD", CAM, 8) : "#EDE7DD", m = hong ? pha(f, k80 + r * 0.8, m0, HONG, 8) : m0, dx = cam ? di * (c ? 390 : 300) : di * 1500;
          return <g key={i} transform={`translate(${460 + c * 136 + dx} ${DAT0 - (r + 1) * 20 - nay(f, a, 8) * 120})`} opacity={ti(f, a, 4) * (cam ? 1 : 1 - di)}><rect width={118 + (cam ? di * 74 : 0)} height={18.5} rx={4} fill={m} /><rect y={12} width={118 + (cam ? di * 74 : 0)} height={6.5} rx={3} fill="#1C1008" opacity={0.13} /><rect x={10} y={5} width={34} height={4} rx={2} fill={m0 === "#EDE7DD" ? "#A8A29E" : "#fff"} opacity={0.65} /></g>; })}</svg>
        {/* chai đứng trên hai chồng cam */}
        <O x={di * 427 + 68 * muot(f, k80 - 6, k80 + 8, 0, 1)} y={0}><Mon k="kem" x={587} day={DAT0 - 400} size={150} at={t2 + 8} cao={50} /></O>
        <O x={di * 337} y={0}><Mon k="tay" x={519} day={DAT0 - 400} size={150} at={k80 + 6} cao={50} /></O>

        <Khi den={t6 + 4}><div style={{ position: "absolute", left: 760, top: 218, width: 1060, textAlign: "center", ...TO(170, f < t2 ? C.acc : f < k80 ? "#C2570C" : "#BE185D"), fontVariantNumeric: "tabular-nums", opacity: ti(f, t1) }}><Swap at={t1} base={<span>{dem === 1000 ? "1.000" : dem}</span>} steps={[[t4 + 6, <>8%</>], [k80, <>80</>], [t2, <>200</>]]} /></div></Khi>

        <Chu at={t6 + 14} x={1510} y={400} w={620} size={230} c="#BE185D">40%</Chu>
        <Note top={862}>số minh hoạ · mỗi lớp giấy là 5 đơn, mỗi chồng 100 đơn</Note>
      </Phase>
      {/* mười người mua kem, bốn người có thêm tẩy trang */}
      <Phase from={t7} to={t8 - 2}>
        <Dau0 at={t7} size={84} base={<>Cứ <Acc c="#C2570C">10 người</Acc> mua kem…</>} steps={[[w(b, 7, "bốn") - 2, <>…có <Acc c="#BE185D">4 người</Acc> lấy thêm tẩy trang</>]]} />
        {[1, 0].map((hg) => <React.Fragment key={hg}>{Array.from({ length: 5 }, (_, j) => { const i = (1 - hg) * 5 + j, co = i < 4, at = w(b, 7, "bốn") + 2 + i * 7, y = hg ? 520 : DAT0, x = 118 + j * 340; return <React.Fragment key={i}><Ng at={t7 + i * 1.5} x={x} y={y - 290} size={230} shirt={AO10[i]} look={LOOK10[i]} mood="neutral" moc={co ? [[at, "happy"]] : []} /></React.Fragment>; })}
          <div style={{ position: "absolute", left: 100, top: (hg ? 520 : DAT0) - 66, width: 1720, height: hg ? 40 : 66, background: GOK, borderRadius: 12, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16)", opacity: ti(f, t7) }} />
          {Array.from({ length: 5 }, (_, j) => { const i = (1 - hg) * 5 + j, co = i < 4, at = w(b, 7, "bốn") + 2 + i * 7, y = (hg ? 520 : DAT0) - 64, x = 118 + j * 340; return <React.Fragment key={i}><Mon k="kem" x={x + 226} day={y} size={92} at={t7 + 4 + i * 1.5} cao={60} />{co && <Mon k="tay" x={x + 300} day={y} size={92} at={at} cao={70} />}</React.Fragment>; })}</React.Fragment>)}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* xe chở combo lao tới, barie hạ xuống */}
      <Phase from={t8}>
        <div style={{ position: "absolute", left: 100, top: DAT0 - 12, width: 1720, height: 26, borderRadius: 8, background: "#57504A" }} />
        <Dau0 at={t8} size={92} base={<>Nghe <Acc c="#047857">hay rồi…</Acc></>} steps={[[khoan - 4, <><Acc c={C.bad}>Khoan</Acc> làm combo vội!</>]]} />
        <O x={130 + xe} y={0} o={ti(f, t8)} t={`rotate(${f > khoan ? -Math.sin((f - khoan - 4) / 3) * 3 * Math.max(0, 1 - (f - khoan) / 26) : 0}deg)`} goc="560px 800px"><O x={62} y={DAT0 - 142 - 324}><Doi a="kem" b="tay" size={280} /></O><svg width={700} height={130} style={{ position: "absolute", left: 0, top: DAT0 - 110, overflow: "visible" }}><rect x={6} y={-32} width={650} height={88} rx={18} fill={C.acc} /><rect x={6} y={38} width={650} height={18} rx={9} fill="#1C1008" opacity={0.18} /><path d="M28 -21 H400" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /><text x={331} y={32} textAnchor="middle" style={{ font: `800 66px ${DISPLAY}`, letterSpacing: ".04em" }} fill="#fff">COMBO</text>{[130, 530].map((x) => <g key={x} transform={`translate(${x} 64)`}><circle r={36} fill="#292524" /><circle r={17} fill="#CBD5E1" /><g transform={`rotate(${(xe / 36) * 57.3})`}><path d="M-30 0 H30 M0 -30 V30" stroke="#78716C" strokeWidth={6} /></g></g>)}</svg></O>
        <Ng at={t8 + 4} x={1470} size={350} shirt="#1D4ED8" look="short" beard mood="neutral" moc={[[khoan, "worried"]]} raise={nhac(f, khoan - 6)} />
        <Khung z={4}><g transform={`rotate(${33 * (1 - Math.max(0, ha))} 1400 566)`}><path d="M1400 566 H900" stroke="#E7E5E4" strokeWidth={46} strokeLinecap="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${912 + i * 120} 589 l30 -46 h56 l-30 46Z`} fill={C.bad} />)}<path d="M906 583 H1400" stroke="#1C1008" strokeWidth={10} opacity={0.13} /></g><rect x={1360} y={520} width={80} height={DAT0 - 520} rx={14} fill="#FBBF24" /><rect x={1412} y={520} width={28} height={DAT0 - 520} rx={12} fill="#1C1008" opacity={0.17} /><circle cx={1400} cy={566} r={24} fill="#44403C" /></Khung>
      </Phase>
    </>
  );
};

/* ---------- 02. Túi nilon: cột cao nhất, mà ai cũng lấy ---------- */
const TuiCoMi: React.FC<{ k: number; size: number }> = ({ k, size }) => <div style={{ position: "relative", width: size, height: size * 1.16 }}><O x={size * 0.13} y={size * 0.24}><It k="mi" size={size * 0.74} /></O>{k > 0 && <O x={0} y={-(1 - k) * 26} o={0.5 * k}><It k="tui" size={size} /></O>}</div>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), p95 = w(b, 2, "95%");
  const cao = 4.5, bo = muot(f, t1 - 4, t1 + 14, 0, 1), di = (f - t4) * 8, can = f < t6 + 6 ? -0.75 : -0.75 * (1 - swing(f, t6 + 6, 6, 70)), vo = muot(f, t8 + 16, t8 + 40, 0, 1);
  const NEO: [K, number][] = [["bim", 230], ["sua", 460], ["mi", 690], ["kem", 1400], ["tay", 1650]];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Có một món <Acc c={C.bad}>còn cao hơn nhiều</Acc></>} steps={[[t1, <>Túi nilon</>]]} />
        <Ng at={0} x={110} size={400} shirt={C.acc} look="glasses" mood="neutral" />
        {([[40, 610, HONG, 0], [95, 1180, SLATE, 5]] as const).map(([v, x, c, a]) => <Pop key={v} at={a} kieu="moc" style={{ left: x, top: DAT0 - v * cao }}><div style={{ width: 400, height: v * cao, background: c, borderRadius: "20px 20px 0 0", boxShadow: "inset -46px 0 0 rgba(28,16,8,.13), inset 0 10px 0 rgba(255,255,255,.28)", textAlign: "center", ...TO(150, "#fff"), lineHeight: `${Math.min(v * cao, 240)}px`, textIndent: -20 }}>{v}%</div></Pop>)}
        <O x={666} y={DAT0 - 40 * cao - 180} o={ti(f, 6)}><Doi a="kem" b="tay" size={155} /></O>
        <Khi tu={6} style={{}}><Mon k="tui" x={1380} day={DAT0 - 95 * cao} size={158} /></Khi>
        <O x={1250 + bo * 420} y={DAT0 - 95 * cao - 206 + bo * bo * 420} o={ti(f, 6) * (1 - muot(f, t1 + 6, t1 + 16, 0, 1))} t={`rotate(${bo * 40}deg)`} z={4}><svg width={260} height={210} viewBox="0 0 260 210"><path d="M70 22 Q130 0 190 22 Q214 60 224 120 Q236 170 252 200 Q220 214 196 198 Q170 212 140 200 Q108 212 80 198 Q44 214 8 200 Q28 160 38 116 Q48 56 70 22Z" fill={C.acc} /><path d="M150 14 Q180 14 190 22 Q214 60 224 120 Q236 170 252 200 Q220 214 196 198 Q180 120 150 14Z" fill="#1C1008" opacity={0.18} /><path d="M84 40 Q64 100 52 180 M130 30 Q124 100 112 190" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.3} /><text x={132} y={140} textAnchor="middle" style={{ font: `800 104px ${DISPLAY}` }} fill="#fff">?</text></svg></O>
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* 20 gói mì, 19 gói nằm trong túi */}
      <Phase from={t2} to={t5 + 6}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Mua <Acc c={C.bad}>mì gói</Acc>, lấy cả <Acc c="#475569">túi nilon</Acc></>} steps={[[t4 - 2, <Acc c={C.bad}>Không!</Acc>], [t3, <>Vậy làm <Acc>combo mì với túi</Acc>?</>]]} />
        <Ng at={t2} x={110} size={430} shirt="#44403C" tie mood="neutral" moc={[[t3, "happy"], [t4, "worried"]]} />
        <Len at={t2} style={{ left: 620, top: 222 }}><div style={{ position: "relative", width: 860, height: DAT0 - 222, borderRadius: "22px 22px 0 0", background: "#F4ECE1" }}>{Array.from({ length: 4 }, (_, r) => <div key={r} style={{ position: "absolute", left: 0, right: 0, top: (r + 1) * 153 - 12, height: 14, background: GOK, borderRadius: 4 }} />)}{Array.from({ length: 20 }, (_, i) => <div key={i} style={{ position: "absolute", left: 30 + (i % 5) * 166, top: Math.floor(i / 5) * 153 + 3 }}><TuiCoMi size={118} k={i === 13 ? 0 : ti(f, p95 - 12 + i * 1.6, 8)} /></div>)}</div></Len>
        <Chu at={p95 + 4} x={1658} y={330} w={340} size={132} c="#475569">95%</Chu><Chu at={p95 + 10} x={1658} y={486} w={330} size={50} c="#475569">19 trên 20<br />có túi</Chu>
        <Bong at={t3} x={116} y={236} size={50}>Bán kèm luôn?</Bong>
        <Dau at={t4 - 3} x={730} y={430} size={150} goc={-9}>KHÔNG</Dau>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* băng chuyền thu ngân: món nào đi qua cũng chụp vào một cái túi */}
      <Phase from={t5 + 7} to={t6 - 2}>
        <Dau0 at={t5 + 7} size={88} base={<>Ai mua gì <Acc c={C.bad}>cũng lấy túi</Acc></>} />
        <Pop at={t5} kieu="quet" style={{ left: 100, top: DAT0 - 96 }}><Bang w={1720} di={di} /></Pop>
        {(["kem", "bim", "sua", "tay", "mi", "kem", "sua"] as K[]).map((k, i) => { const x = 1560 - i * 300 + (di - 24), u = muot(x, 560, 760, 0, 1), an = ti(f, t5) * muot(x, 1640, 1760, 1, 0) * muot(x, 110, 200, 0, 1); return an <= 0 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${x - 110}px)`, opacity: an }}><O x={36} y={dinh(DAT0 - 90, 150)}><It k={k} size={150} /></O>{u > 0 && <O x={0} y={dinh(DAT0 - 88, 222) - (1 - u * u) * 170} o={0.58 * Math.min(1, u * 3)}><It k="tui" size={222} /></O>}</div>; })}
        <Pop at={t5} kieu="moc" style={{ left: 470, top: 240 }}><svg width={360} height={196} style={{ display: "block", overflow: "visible" }}><rect width={360} height={150} rx={26} fill={SLATE} /><path d="M290 0 H334 a26 26 0 0 1 26 26 V124 a26 26 0 0 1 -26 26 H290Z" fill="#1C1008" opacity={0.17} /><path d="M26 22 H240" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.4} /><path d="M60 150 H300 L280 190 H80Z" fill="#334155" /><text x={180} y={104} textAnchor="middle" style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">Túi</text></svg></Pop>
      </Phase>
      {/* cân thăng bằng: 95% cũng chỉ bằng mọi đơn */}
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Tính trên <Acc>mọi đơn</Acc></>} steps={[[w(b, 6, "cũng") - 2, <>…cũng <Acc c={C.bad}>95%</Acc>, bằng nhau!</>]]} />
        <O x={330} y={DAT0 - 524} o={ti(f, t6)}><CanDia w={1260} nghieng={can} trai={<div style={{ display: "flex", alignItems: "flex-end" }}><It k="mi" size={150} /><It k="tui" size={150} /></div>} phai={f >= t6 + 4 ? <Roi at={t6 + 4} x={-22} y={147} cao={60}><div style={{ display: "flex", alignItems: "flex-end" }}>{(["bim", "kem", "sua", "tay"] as K[]).map((k) => <div key={k} style={{ marginRight: -24 }}><It k={k} size={104} /></div>)}</div></Roi> : null} /></O>
        {([[482, "đơn có mì", t6 + 2], [1438, "mọi đơn", t6 + 10]] as const).map(([x, t, at], i) => <React.Fragment key={t}><Chu at={i ? w(b, 6, "95%") - 4 : at} x={x} y={640} w={520} size={128} c="#475569">95%</Chu><Chu at={at} x={x} y={772} w={520} size={52}>{t}</Chu></React.Fragment>)}
        <Note left={860} top={862}>số minh hoạ</Note>
      </Phase>
      {/* cái túi buộc dây với tất cả */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Cao vì <Acc c={C.bad}>ai cũng mua</Acc></>} steps={[[t8, <>…chứ hai món <Acc c={C.bad}>đâu có hợp nhau</Acc></>]]} />
        <Khung>{NEO.map(([k, x], i) => <Thung0 key={k} w={15} k={ti(f, t7 + 8 + i * 6, 16)} o={k === "mi" ? 1 : 1 - 0.72 * ti(f, t8, 14)} d={`M1040 470 Q${(x + 1040) / 2} ${300 - Math.abs(x - 1040) * 0.06} ${x} ${dinh(DAT0, 210) + 10}`} />)}</Khung>
        {NEO.map(([k, x], i) => <Pop key={k} at={t7 + 2 + i * 4} kieu="moc" style={{ left: x - 105, top: dinh(DAT0, 210), opacity: 1 }}><div style={{ opacity: k === "mi" ? 1 : 1 - 0.6 * ti(f, t8, 14) }}><It k={k} size={210} /></div></Pop>)}
        <Pop at={t7} kieu="moc" style={{ left: 860, top: dinh(DAT0, 360) }}><It k="tui" size={360} /></Pop>
        {/* trái tim nứt đôi */}
        <Khi tu={t8 + 4}><Khung z={4}>{[-1, 1].map((d) => <g key={d} transform={`translate(${845 + d * vo * 34} ${320 + vo * vo * 26}) rotate(${d * vo * 24} 0 60) scale(1.9)`}><path d={d < 0 ? "M0 -22 C-10 -46 -52 -42 -50 -8 C-48 18 -18 36 0 52 L-9 34 L7 18 L-8 2 L4 -10Z" : "M0 -22 C10 -46 52 -42 50 -8 C48 18 18 36 0 52 L-9 34 L7 18 L-8 2 L4 -10Z"} fill={ROSE} />{d > 0 && <path d="M30 -36 C52 -32 52 -10 48 6 C40 28 16 40 0 52 C24 30 40 4 30 -36Z" fill="#1C1008" opacity={0.16} />}{d < 0 && <ellipse cx={-30} cy={-16} rx={8} ry={11} fill="#fff" opacity={0.45} transform="rotate(28 -30 -16)" />}</g>)}</Khung></Khi>
      </Phase>
    </>
  );
};

/* ---------- 03. Ống đong 12,5 với 40 · thang máy lift ---------- */
const OngDong: React.FC<{ v: number; ten: string; mon?: K; vach?: boolean; children?: React.ReactNode }> = ({ v, ten, mon, vach, children }) => { const f = useCurrentFrame(), U = 9.2, H = 50 * U, y = 500 - v * U, s1 = Math.sin(f / 11) * 3; return <div style={{ position: "relative", width: 300, height: 610 }}><svg width={300} height={610} style={{ position: "absolute", overflow: "visible" }}><path d="M46 14 H254 V500 H46Z" fill="#EAF6FC" /><path d={`M46 ${y} Q98 ${y - s1} 150 ${y} T254 ${y} V500 H46Z`} fill="#F472B6" /><path d={`M210 ${y} H254 V500 H210Z`} fill="#831843" opacity={0.13} /><ellipse cx={150} cy={y} rx={104} ry={9} fill="#FBCFE8" />{children}
  {vach !== false && [10, 20, 30, 40, 50].map((t) => <g key={t}><path d={`M46 ${500 - t * U} h34`} stroke="#5B8CA6" strokeWidth={6} strokeLinecap="round" /></g>)}<path d="M46 8 V500 H254 V8" fill="none" stroke="#9CC7DD" strokeWidth={9} strokeLinejoin="round" /><path d="M30 8 Q150 26 270 8" fill="none" stroke="#9CC7DD" strokeWidth={12} strokeLinecap="round" /><path d="M68 60 V250" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.75} /><rect x={-10} y={500} width={320} height={110} rx={18} fill={mon ? CAM : SLATE} /><rect x={-10} y={584} width={320} height={26} rx={13} fill="#1C1008" opacity={0.16} /></svg><div style={{ position: "absolute", left: -10, width: 320, top: 504, height: 84, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, ...TO(50, "#fff") }}>{mon && <It k={mon} size={58} />}{ten}</div></div>; };
const TuiVai: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{ display: "block", overflow: "visible" }}><path d="M30 42 V22 Q30 6 50 6 Q70 6 70 22 V42" fill="none" stroke="#B7793C" strokeWidth={7} strokeLinecap="round" /><path d="M12 36 H88 L92 110 Q92 116 86 116 H14 Q8 116 8 110Z" fill="#E9CFA3" /><path d="M70 36 H88 L92 110 Q92 116 86 116 H72 Q78 76 70 36Z" fill="#1C1008" opacity={0.13} /><path d="M10 46 H90" stroke="#B7793C" strokeWidth={2.4} strokeDasharray="5 4" /><path d="M50 98 Q30 84 34 68 Q42 60 50 70 Q58 60 66 68 Q70 84 50 98Z" fill={EMERALD} /></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), gap = w(b, 4, "gấp"), u12 = 12.5 * 9.2, YA = DAT0 - 610 + 500;
  const lan = [t4 + 4, t4 + 22, t4 + 40, gap - 6];
  // thang máy: v = tầng; cửa mở 0..1
  const v = 1 + 2.2 * muot(f, t8 + 10, t8 + 44, 0, 1) - 2.75 * muot(f, t9 + 8, t9 + 40, 0, 1), YS = (x: number) => DAT0 - 32 - x * 99, yc = YS(v);
  const cua = muot(f, t6 - 4, t6 + 10, 0, 1) - muot(f, t8 - 2, t8 + 8, 0, 1) + muot(f, t8 + 42, t8 + 54, 0, 1) - muot(f, t9 - 6, t9 + 5, 0, 1) + muot(f, t9 + 38, t9 + 50, 0, 1), keo = swing(f, w(b, 8, "kéo") - 4, 9, 80), tach = muot(f, w(b, 9, "thôi") - 6, w(b, 9, "thôi") + 16, 0, 1);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Phải <Acc>so thêm một bước</Acc></>} steps={[[gap, <>Gấp <Acc c="#BE185D">3,2 lần</Acc></>], [t4, <>40 chia 12,5…</>], [t3, <>Đơn có kem: <Acc c="#BE185D">40%</Acc></>], [t2, <>Mọi đơn: chỉ <Acc c="#BE185D">12,5%</Acc> có tẩy trang</>], [t1, <>So với <Acc>lúc bình thường</Acc></>]]} />
        <Ng at={0} x={110} size={400} shirt={C.acc} look="glasses" mood="neutral" moc={[[gap, "happy"]]} />
        <Pop at={0} kieu="moc" style={{ left: 1090, top: DAT0 - 610 }}><OngDong v={40 * (0.35 * muot(f, 2, 22, 0, 1) + 0.65 * muot(f, 6, 34, 0, 1))} ten="đơn có kem" mon={undefined}>{lan.map((a, i) => { const k = ti(f, a + 12, 8), h = i < 3 ? u12 : 2.5 * 9.2; return k <= 0 ? null : <g key={i} opacity={k}><rect x={50} y={500 - i * u12 - h} width={200} height={h} fill={i % 2 ? "#DB2777" : "#F472B6"} /><path d={`M50 ${500 - i * u12 - h} H250`} stroke="#fff" strokeWidth={5} />{i < 3 && <text x={150} y={500 - i * u12 - h / 2 + 24} textAnchor="middle" style={{ font: `800 68px ${DISPLAY}` }} fill="#fff">{i + 1}</text>}</g>; })}</OngDong></Pop>
        <Len at={t1} style={{ left: 610, top: DAT0 - 610 }}><OngDong v={12.5 * muot(f, w(b, 2, "12,5%") - 20, w(b, 2, "12,5%") + 14, 0, 1)} ten="mọi đơn" /></Len>
        {/* giọt rót vào ống trái */}
        <Khi tu={w(b, 2, "12,5%") - 26} den={w(b, 2, "12,5%") + 14}><Khung>{[0, 1, 2, 3, 4].map((i) => { const p = ((f / 11 + i / 5) % 1); return <path key={i} d={`M760 ${250 + p * p * 420} q14 22 0 32 q-14 -10 0 -32Z`} fill="#EC4899" />; })}</Khung></Khi>
        <Chu at={w(b, 2, "12,5%")} x={760} y={YA - u12 - 98} w={280} size={66} c="#BE185D">12,5%</Chu>
        <Khi den={gap + 60}><Chu at={t3 + 6} x={1240} y={YA - 368 - 112} w={280} size={90} c="#BE185D">40%</Chu></Khi>
        {/* khúc 12,5 nhân bản bay sang chồng lên nhau */}
        {lan.map((a, i) => { const p = muot(f, a, a + 14, 0, 1), h = i < 3 ? u12 : 23; return f < a || f > a + 21 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 200, height: h, background: i % 2 ? "#DB2777" : "#F472B6", border: "4px solid #fff", boxSizing: "border-box", borderRadius: 8, opacity: ti(f, a, 4) * (1 - ti(f, a + 14, 7)), transform: `translate(${660 + 480 * p}px, ${YA - u12 + (u12 - i * u12 - h) * p - Math.sin(p * Math.PI) * 60}px)`, zIndex: 4 }} />; })}
        <Chu at={gap} x={1622} y={330} w={400} size={64}>gấp</Chu><Chu at={gap + 4} x={1622} y={396} w={420} size={190} c="#BE185D">3,2</Chu><Chu at={gap + 8} x={1622} y={608} w={400} size={64}>lần</Chu>
        <Note top={862}>125 trên 1.000 đơn, 80 trên 200 đơn · số minh hoạ · mực vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t5}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Con số này gọi là <Acc>lift</Acc></>} steps={[[t9 + 4, <><Acc c={C.bad}>Dưới 1:</Acc> có này thì thôi kia</>], [t8 + 4, <><Acc c="#047857">Lớn hơn 1 nhiều:</Acc> kéo nhau thật</>], [t6, <><Acc c="#475569">Bằng 1:</Acc> chẳng liên quan</>]]} />
        {/* hố thang + cột số */}
        <div style={{ position: "absolute", left: 520, top: 214, width: 740, height: DAT0 - 214, background: "#E9E4DD", borderRadius: "24px 24px 0 0", boxShadow: "inset 26px 0 0 #CFC7BC, inset -26px 0 0 #B9B0A4", opacity: ti(f, t5) }} />
        <Khung><path d={`M890 214 V${yc - 252}`} stroke="#57504A" strokeWidth={10} opacity={ti(f, t5)} /></Khung>
        {[0, 1, 2, 3].map((n) => <Pop key={n} at={t5 + 2 + n * 3} style={{ left: 290, top: YS(n) - 40, width: 220, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 16 }} kieu="quet"><span style={{ ...TO(n === 1 ? 84 : 60, n === 1 ? C.ink : "#A8A29E"), lineHeight: "80px" }}>{n}</span><div style={{ width: n === 1 ? 74 : 44, height: 9, borderRadius: 5, background: n === 1 ? C.ink : "#A8A29E" }} /></Pop>)}
        {/* buồng thang */}
        <O x={556} y={0} t={`translateY(${yc - 256}px)`} o={ti(f, t5)} z={2}><div style={{ position: "relative", width: 668, height: 270, borderRadius: 16, background: "#FFF9ED", overflow: "hidden", boxShadow: "0 0 0 12px #64748B" }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 16, background: "#B9A78E" }} />
          <Khi den={t8 + 12} d={2}><O x={96} y={dinh(256, 190)}><It k="mi" size={190} /></O><O x={382} y={dinh(256, 190)}><It k="tui" size={190} /></O></Khi>
          <Khi tu={t8 + 12} den={t9 + 10} d={2}><O x={96 + 60 * keo} y={dinh(256, 190)}><It k="kem" size={190} /></O><O x={382 - 60 * keo} y={dinh(256, 190)}><It k="tay" size={190} /></O><svg width={668} height={270} style={{ position: "absolute", left: 0, top: 0 }}><Thung0 w={13} d={`M${240 + 60 * keo} 150 Q334 ${196 - 30 * keo} ${428 - 60 * keo} 150`} /></svg></Khi>
          <Khi tu={t9 + 10} d={2}><O x={186 - 120 * tach} y={dinh(256, 180)}><TuiVai size={180} /></O><O x={308 + 130 * tach} y={dinh(256, 180)} o={1 - 0.62 * tach}><It k="tui" size={180} /></O></Khi>
          {[0, 1].map((d) => <div key={d} style={{ position: "absolute", left: d ? 334 : 0, top: 0, width: 334, height: 270, background: d ? "#A9B6C6" : "#B8C4D2", transform: `translateX(${(d ? 1 : -1) * cua * 322}px)`, boxShadow: `inset ${d ? 8 : -8}px 0 0 rgba(28,16,8,.16)` }}><div style={{ position: "absolute", left: 36, right: 36, top: 26, bottom: 30, borderRadius: 14, border: "5px solid rgba(255,255,255,.45)" }} /></div>)}
          <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", ...TO(120, C.accInk), opacity: 1 - ti(f, t6 - 6, 6) }}>lift</div>
        </div></O>
        {/* kim chỉ tầng */}
        <O x={1282} y={0} t={`translateY(${yc - 64}px)`} o={ti(f, t5 + 4)} z={3}><svg width={210} height={128} viewBox="0 0 210 128"><path d="M4 64 L48 12 H190 Q206 12 206 28 V100 Q206 116 190 116 H48Z" fill={pha(f, t9 + 8, pha(f, t8 + 10, "#475569", "#047857", 30), C.bad, 28)} /><text x={126} y={88} textAnchor="middle" style={{ font: `800 74px ${DISPLAY}`, letterSpacing: "-.03em", fontVariantNumeric: "tabular-nums" }} fill="#fff">{f >= t9 + 8 ? (v < 1 ? "<1" : comma(v, 1)) : comma(v, 1)}</text></svg></O>
        <Ng at={t5 + 4} x={1500} size={320} shirt={C.acc} look="glasses" mood="neutral" moc={[[t7, "blank"], [t8 + 40, "happy"], [t9 + 36, "worried"]]} />
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Đồng hồ kéo · chạy theo xe · hai lối thử · kệ hàng · tháp ba tờ ---------- */
const NonLa: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size * 0.62} viewBox="0 0 200 124" style={{ display: "block", overflow: "visible" }}><path d="M100 6 L194 100 Q100 130 6 100Z" fill="#E9D3A0" /><path d="M100 6 L194 100 Q150 116 110 118 Q128 60 100 6Z" fill="#1C1008" opacity={0.13} /><path d="M76 32 Q100 40 124 32 M52 56 Q100 72 148 56 M28 80 Q100 102 172 80" fill="none" stroke="#B7934F" strokeWidth={4} opacity={0.7} /><path d="M46 110 Q100 168 154 110" fill="none" stroke={ROSE} strokeWidth={6} strokeLinecap="round" /></svg>;
const Pin: React.FC<{ size: number }> = ({ size }) => <svg width={size * 0.5} height={size} viewBox="0 0 60 120" style={{ display: "block", overflow: "visible" }}><rect x={20} y={2} width={20} height={14} rx={3} fill="#94A3B8" /><rect x={6} y={12} width={48} height={106} rx={8} fill="#292524" /><path d="M6 20 a8 8 0 0 1 8 -8 H46 a8 8 0 0 1 8 8 V46 H6Z" fill="#F59E0B" /><path d="M42 12 H46 a8 8 0 0 1 8 8 V110 a8 8 0 0 1 -8 8 H42Z" fill="#1C1008" opacity={0.22} /><path d="M14 22 V108" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} /><text x={30} y={40} textAnchor="middle" style={{ font: `800 26px ${DISPLAY}` }} fill="#451A03">+</text></svg>;
const Loa: React.FC<{ keu: number }> = ({ keu }) => <svg width={330} height={420} viewBox="0 0 330 420" style={{ display: "block", overflow: "visible" }}><path d="M190 190 L120 414 M190 190 L260 414 M190 190 V400" stroke="#64748B" strokeWidth={14} strokeLinecap="round" /><path d="M150 116 L30 40 Q6 130 30 226 L150 160Z" fill={AMBER} /><path d="M30 134 L150 138 V160 L30 226 Q18 180 18 134Z" fill="#1C1008" opacity={0.14} /><ellipse cx={30} cy={133} rx={20} ry={94} fill="#B45309" /><ellipse cx={26} cy={133} rx={10} ry={50} fill="#FDE68A" /><rect x={146} y={98} width={120} height={80} rx={20} fill="#F43F5E" /><rect x={146} y={150} width={120} height={28} rx={14} fill="#1C1008" opacity={0.16} />{[0, 1, 2].map((i) => <path key={i} d={`M${-16 - i * 28} ${84 - i * 14} Q${-36 - i * 34} 133 ${-16 - i * 28} ${182 + i * 14}`} fill="none" stroke={ROSE} strokeWidth={10} strokeLinecap="round" opacity={keu * (0.4 + 0.6 * Math.abs(Math.sin(keu * 9 + i)))} />)}</svg>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11);
  const kim = 1.3 * swing(f, t1 + 6, 7, 60), G = (v: number) => -210 + v * 60, keo = swing(f, t2, 8, 60) * 26;
  const xeL = muot(f, t5, t6 + 6, 0, 190), quen = w(b, 5, "món"), chay = muot(f, quen - 6, quen + 22, 0, 1), nhay = muot(f, quen + 20, quen + 40, 0, 1), xeX = 560 + xeL;
  const go = muot(f, w(b, 9, "cạnh") - 8, w(b, 9, "cạnh") + 18, 0, 1), lay = w(b, 9, "khách"), roiM = muot(f, t9 - 6, t9 + 12, 0, 1);
  const nga = f < t11 ? Math.sin(f / 9) * 2.2 * ti(f, t10 + 18, 20) : 0, do0 = Math.min(1, Math.max(0, (f - w(b, 11, "tình") + 14) / 22)), DO = do0 * do0 * 83 - (do0 >= 1 ? Math.abs(Math.sin((f - w(b, 11, "tình") - 8) / 4)) * 4 * Math.max(0, 1 - (f - w(b, 11, "tình") - 8) / 16) : 0);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Vậy <Acc>bỉm với sữa</Acc> thì sao?</>} steps={[[t2, <>Có kéo nhau <Acc c="#B45309">chút đỉnh</Acc></>], [t1, <>Lift chỉ <Acc c="#B45309">1,3</Acc></>]]} />
        <Khung><Thung0 w={17} d={`M${430 + keo} 640 Q610 ${700 - keo * 2} 780 560`} /><Thung0 w={17} d={`M1140 560 Q1310 ${700 - keo * 2} ${1490 - keo} 640`} /></Khung>
        <O x={150 + keo} y={dinh(DAT0, 370)} o={ti(f, 0, 4)}><It k="bim" size={370} /></O><O x={1400 - keo} y={dinh(DAT0, 370)} o={ti(f, 2, 4)}><It k="sua" size={370} /></O>
        <Pop at={2} kieu="moc" style={{ left: 740, top: 290 }}><svg width={440} height={546} viewBox="0 0 440 546" style={{ overflow: "visible", display: "block" }}><path d="M194 420 H246 L260 540 H180Z" fill="#94A3B8" /><path d="M224 420 H246 L260 540 H228Z" fill="#1C1008" opacity={0.16} /><rect x={110} y={516} width={220} height={30} rx={14} fill="#64748B" /><circle cx={220} cy={220} r={214} fill="#44403C" /><circle cx={220} cy={220} r={186} fill="#fff" /><path d="M220 34 A186 186 0 0 1 220 406 A210 210 0 0 0 220 34Z" fill="#1C1008" opacity={0.05} />
          {([[0, 1, "#FCA5A5"], [1, 2, "#FDE68A"], [2, 4, "#6EE7B7"]] as const).map(([p, q, c]) => { const P = (v: number) => { const a = (G(v) * Math.PI) / 180; return `${220 + Math.cos(a) * 158} ${220 + Math.sin(a) * 158}`; }; return <path key={p} d={`M${P(p)} A158 158 0 0 1 ${P(q)}`} fill="none" stroke={c} strokeWidth={30} />; })}
          {[0, 1, 2, 3, 4].map((v) => { const a = (G(v) * Math.PI) / 180; return <text key={v} x={220 + Math.cos(a) * 112} y={220 + Math.sin(a) * 112 + 16} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}` }} fill={v === 1 ? C.ink : "#A8A29E"}>{v}</text>; })}
          <g transform={`rotate(${G(kim)} 220 220)`}><path d="M200 208 L372 217 V223 L200 232Z" fill={C.bad} /></g><circle cx={220} cy={220} r={20} fill="#292524" /><text x={220} y={352} textAnchor="middle" style={{ font: `800 88px ${DISPLAY}`, letterSpacing: "-.04em", fontVariantNumeric: "tabular-nums" }} fill={C.ink}>{comma(Math.max(0, kim), 1)}</text></svg></Pop>
        <Note top={862}>62% đơn có bỉm mua sữa, so với 48% mọi đơn · số minh hoạ</Note>
      </Phase>
      {/* loa réo mua sữa, ba mẹ đã ghi sẵn trong danh sách */}
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Ba mẹ <Acc>đằng nào cũng mua sữa</Acc></>} steps={[[t4, <>Nhắc thì <Acc c={C.bad}>cũng vậy</Acc></>]]} />
        <Ng at={t3} x={100} size={400} shirt={EMERALD} look="long" mood="happy" moc={[[t4, "blank"]]} /><Ng at={t3 + 4} x={400} size={420} shirt="#44403C" look="short" beard mood="happy" moc={[[t4, "blank"]]} />
        <Len at={t3 + 4} style={{ left: 850, top: 240 }}><div style={{ position: "relative", width: 480, height: DAT0 - 240, boxSizing: "border-box", background: "#FFFDF6", border: "5px solid #D9C8A8", borderRadius: "22px 22px 6px 6px", paddingTop: 26 }}><div style={{ textAlign: "center", ...TO(56, "#92400E") }}>Cần mua</div>{(["bim", "sua"] as K[]).map((k, i) => <div key={k} style={{ display: "flex", alignItems: "center", gap: 22, height: 210, margin: "0 30px", borderTop: "4px dashed #E9DFCB", ...TO(72) }}><It k={k} size={128} />{i ? "sữa" : "bỉm"}<svg width={84} height={84} viewBox="0 0 80 80" style={{ marginLeft: "auto" }}><path d="M14 42 L34 62 L68 18" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ti(f, (i ? w(b, 3, "sữa") : t3 + 14) - 4, 10)} fill="none" stroke={EMERALD} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={f >= (i ? w(b, 3, "sữa") : t3 + 14) - 4 ? 1 : 0} /></svg></div>)}</div></Len>
        <Pop at={t3 + 8} kieu="moc" style={{ left: 1500, top: DAT0 - 420 }}><div style={{ transform: `rotate(${ti(f, t4) * Math.sin(f / 2.4) * 1.8}deg)` }}><Loa keu={ti(f, t4)} /></div></Pop>
        <Bong at={t4} x={1384} y={236} size={50} c={ROSE} duoi="duoi">Mua sữa nhé!</Bong>
      </Phase>
      {/* chai tẩy trang chạy theo xe */}
      <Phase from={t5} to={t6 - 2}>
        <Ke0 x={1350} w={470} y={250} hang={["kem", "tay", "tay", "kem"]} /><Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Gợi ý <Acc c="#047857">đáng tiền</Acc></>} steps={[[quen - 2, <>…là món khách <Acc c="#BE185D">suýt quên</Acc></>]]} />
        <O x={xeL}><Ng at={t5} x={110} size={430} shirt={SKY} look="bob" mood="neutral" moc={[[quen + 34, "happy"]]} /></O>
        <O x={xeX} y={DAT0 - 536} z={3} o={ti(f, t5)}><XeDay w={560} lan={xeL}><O x={96} y={dinh(292, 170)}><It k="kem" size={170} /></O>{nhay >= 1 && <O x={262} y={dinh(292, 170)}><It k="tay" size={170} /></O>}</XeDay></O>
        {nhay < 1 && (() => { const X0 = 1620, X1 = 1330, XE = xeX + 262 * 1.217, YE = DAT0 - 536 + dinh(292, 170) * 1.217, x = X0 + (X1 - X0) * chay + (XE - X1) * nhay, y0 = DAT0 - 34 - 240 - Math.abs(Math.sin(f / 2.6)) * 18 * (chay > 0 && chay < 1 ? 1 : 0), y = y0 + (YE - y0) * nhay - Math.sin(nhay * Math.PI) * 190, ch = Math.sin(f / 2.6) * 20 * (chay > 0 && chay < 1 ? 1 : 0); return <O x={0} y={0} z={nhay > 0.55 ? 2 : 4} o={ti(f, t5)} t={`translate(${x}px, ${y}px) rotate(${-8 * chay * (1 - nhay)}deg)`}><svg width={207} height={280} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M78 226 L${76 + ch} 270 h-22 M128 226 L${130 - ch} 270 h-22`} fill="none" stroke="#831843" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={1 - ti(nhay, 0.5, 0.3)} /></svg><It k="tay" size={207} /></O>; })()}
        <Khi tu={quen - 4} den={quen + 26}><Bong at={quen - 4} x={1330} y={260} size={52} c="#BE185D" duoi="phai">Còn em nữa!</Bong></Khi>
      </Phase>
      {/* hai lối vào: một bên có màn hình gợi ý, một bên không; đo hai xe */}
      <Phase from={t6} to={t8 - 2}>
        <Dau0 at={t6} size={84} base={<>Muốn biết chắc thì <Acc>thử</Acc></>} steps={[[t7, <>Giỏ có <Acc>to lên thật</Acc> không?</>], [w(b, 6, "nửa"), <>Nửa thấy gợi ý, <Acc>nửa không</Acc></>]]} />
        {[0, 1].map((i) => { const at = i ? s(b, 6, 2.4) : w(b, 6, "nửa"), x = 100 + i * 870; return <React.Fragment key={i}><div style={{ position: "absolute", left: x, top: 222, width: 850, height: DAT0 - 222, borderRadius: "30px 30px 0 0", background: i ? "#EFEDEA" : "#EDE4FA", opacity: ti(f, t6) }} />
          {/* biển ở đầu lối */}
          <Pop at={at - 4} kieu="treo" style={{ left: x + 30, top: 238 }}><div style={{ width: 790, height: 104, borderRadius: 24, background: i ? "#78716C" : C.acc, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(62, "#fff"), lineHeight: "94px" }}>{i ? "không gợi ý" : "thấy gợi ý"}</div></Pop>
          {[0, 1, 2].map((j) => <Ng key={j} at={t6 + 2 + j * 3} x={x + 16 + j * 108} size={250} shirt={AO10[(i * 3 + j) % 10]} look={LOOK10[(i * 3 + j + 1) % 10]} mood="neutral" z={j} moc={!i && f > at ? [[at + 6, "happy"]] : []} />)}
          <Pop at={t6 + 8} kieu="moc" style={{ left: x + 380, top: DAT0 - 430, zIndex: 3 }}><XeDay w={449}><O x={90} y={dinh(292, 160)}><It k="kem" size={160} /></O></XeDay></Pop></React.Fragment>; })}
        <Dat y={DAT0} />
        {/* thước dây đo bề ngang hai xe */}
        {[0, 1].map((i) => { const k = muot(f, t7 - 2 + i * 8, t7 + 16 + i * 8, 0, 1), x = 512 + i * 870; return k <= 0 ? null : <React.Fragment key={i}><O x={x} y={446} z={5}><div style={{ width: 400 * k, height: 58, overflow: "hidden", background: "#FBBF24", borderRadius: 8, boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)" }}><svg width={400} height={58}>{Array.from({ length: 20 }, (_, j) => <path key={j} d={`M${10 + j * 20} 0 V${j % 5 ? 18 : 32}`} stroke="#451A03" strokeWidth={4} />)}</svg></div></O><Chu at={t7 + 12 + i * 8} x={x - 250} y={360} w={200} size={150} c={i ? "#78716C" : C.acc}>?</Chu></React.Fragment>; })}
      </Phase>
      {/* kệ hàng: bỏ tấm giảm giá, đẩy hai món đứng cạnh nhau */}
      <Phase from={t8} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Đừng chỉ nghĩ tới <Acc c={C.bad}>giảm giá</Acc></>} steps={[[w(b, 9, "khỏi") - 2, <>…khỏi tốn <Acc c="#047857">đồng nào</Acc></>], [t9, <>Đặt hai món <Acc>cạnh nhau</Acc></>]]} />
        <Len at={t8} style={{ left: 760, top: 224 }}><svg width={1060} height={DAT0 - 224} style={{ display: "block" }}><rect width={1060} height={DAT0 - 224} rx={20} fill={GOK} /><rect x={24} y={24} width={1012} height={254} rx={8} fill="#FBF1E2" /><rect x={24} y={312} width={1012} height={254} rx={8} fill="#FBF1E2" /><path d="M24 24 H1036 V44 H24Z M24 312 H1036 V332 H24Z" fill="#1C1008" opacity={0.1} /><rect y={278} width={1060} height={12} fill="#fff" opacity={0.3} /><rect y={566} width={1060} height={46} fill="#1C1008" opacity={0.14} /></svg></Len>
        {(["mi", "bim", "bim", "sua", "sua"] as K[]).map((k, i) => <Khi key={i} tu={t8 + 5 + i}><Mon k={k} x={890 + i * 200} day={500} size={176} /></Khi>)}
        {[0, 1].map((i) => <Khi key={i} tu={t8 + 7}>{!(i === 1 && f >= lay) && <Mon k="kem" x={880 + i * 170} day={788} size={176} />}</Khi>)}
        {[0, 1].map((i) => <Khi key={i} tu={t8 + 8}>{!(i === 0 && f >= lay + 7) && <O x={(1 - go) * 320}><Mon k="tay" x={1220 + i * 160} day={788} size={176} /></O>}</Khi>)}
        {/* tấm giảm giá rơi khỏi kệ */}
        <O x={1080 + roiM * 200} y={328 + roiM * roiM * 150} z={5} t={`rotate(${-8 + Math.sin(f / 10) * 2 + roiM * 34}deg)`} o={ti(f, t8 + 6) * (1 - muot(f, t9, t9 + 11, 0, 1))}><Mac size={420} chu="−%" /></O>
        <Ng at={t8} x={110} size={420} shirt={ROSE} look="bun" mood="neutral" moc={[[lay, "happy"]]} />
        <Pop at={t8 + 4} kieu="moc" style={{ left: 440, top: DAT0 - 262, zIndex: 3 }}><Gio size={310} /></Pop>
        {/* khách tự lấy: hai chai rời kệ, chui vào giỏ (nằm sau thành giỏ) */}
        {([["kem", lay, 1050, 520], ["tay", lay + 7, 1220, 620]] as [K, number, number, number][]).map(([k, a, x0, x1]) => { const u = muot(f, a, a + 22, 0, 1); return f < a ? null : <div key={k} style={{ position: "absolute", left: 0, top: 0, zIndex: u < 0.5 ? 4 : 2, transform: `translate(${x0 - 88 + (x1 - x0) * u}px, ${dinh(788, 176) + (DAT0 - 230 - dinh(788, 176)) * u - Math.sin(u * Math.PI) * 190}px) scale(${1 - 0.36 * u})`, transformOrigin: "50% 0" }}><It k={k} size={176} /></div>; })}
        <Dau at={w(b, 9, "khỏi")} x={1170} y={360} size={130} c={C.ok} goc={-7}>0 ĐỒNG</Dau>
      </Phase>
      {/* tháp cao dựng trên ba tờ hoá đơn */}
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={84} base={<>Coi chừng cặp <Acc c={C.bad}>chỉ có ba bốn đơn</Acc></>} steps={[[t11, <>Lift cao mấy cũng có thể <Acc c={C.bad}>tình cờ</Acc></>]]} />
        <Pop at={t10} kieu="moc" style={{ left: 130, top: DAT0 - 160 }}><div style={{ width: 460, height: 160, borderRadius: 14, background: "#D9C8A8", position: "relative", overflow: "hidden" }}>{Array.from({ length: 80 }, (_, i) => <div key={i} style={{ position: "absolute", left: 5 + (i % 16) * 28.2, top: 5 + Math.floor(i / 16) * 30.6, width: 25, height: 27, borderRadius: 4, background: "#fff", boxShadow: "inset 0 7px 0 #C4A6EA" }} />)}</div></Pop>
        <O x={190} y={DAT0 - 160 - 212} o={ti(f, t10 + 4)}><Doi a="kem" b="tay" size={182} /></O>
        <Chu at={t10 + 8} x={360} y={344} w={560} size={64} c="#047857">80 đơn, lift 3,2</Chu>
        <O x={0} y={0} t={`rotate(${nga + DO}deg)`} goc={`${890}px ${DAT0}px`} z={3} o={ti(f, t10 + 6)}>
          {[0, 1, 2].map((i) => <Roi key={i} at={t10 + 6 + i * 5} x={758} y={DAT0 - 150 * (i + 1)} cao={120}><div style={{ width: 132, height: 150, overflow: "hidden" }}><HoaDon w={132} c={ROSE} /></div></Roi>)}
          <Roi at={t10 + 22} x={704} y={DAT0 - 464} cao={90}><div style={{ width: 240, height: 16, borderRadius: 8, background: GOK }} /></Roi>
          <Roi at={t10 + 26} x={700} y={DAT0 - 464 - 112} cao={60}><NonLa size={170} /></Roi><Roi at={t10 + 30} x={874} y={DAT0 - 464 - 120} cao={60}><Pin size={120} /></Roi>
        </O>
        <Chu at={t10 + 34} x={1230} y={324} w={520} size={64} c={C.bad}><span style={{ opacity: 1 - ti(f, w(b, 11, "tình") - 24, 10) }}>3 đơn, lift 9,0</span></Chu>
        <Ng at={t10 + 4} x={1516} size={300} shirt={C.acc} look="glasses" mood="neutral" moc={[[t11, "worried"]]} z={1} />
        <Dau at={w(b, 11, "tình") + 8} x={920} y={400} size={104} goc={-6}>TÌNH CỜ?</Dau>
        <Note top={862}>số minh hoạ · độ cao vẽ đúng theo lift</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Mid at={0} top={130} size={50}>Hai câu hỏi, <Acc>một bảng chi tiết đơn</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 500, top: 250, width: 920 }}><Card style={{ padding: "8px 50px" }}>{[["mã đơn", "món"], ["1001", "kem chống nắng"], ["1001", "tẩy trang"], ["1002", "mì gói"], ["1002", "túi nilon"]].map((r, i) => <div key={i} style={{ display: "flex", alignItems: "center", height: 92, borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} 38px ${FONT}`, color: i ? C.ink : C.ink3 }}><span style={{ width: 320, color: i > 0 && i < 3 ? "#EA580C" : i > 2 ? "#2563EB" : undefined }}>{r[0]}</span><span>{r[1]}</span></div>)}</Card></Pop>
        <Note left={500} top={750}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t7 - 2}>
        <Pop at={t2} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 660, boxSizing: "border-box" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Trong các đơn có kem chống nắng, bao nhiêu % có tẩy trang?</UserBubble></div>
          <Pop at={s(b, 2, 3.4)} style={{ position: "relative", marginTop: 14, font: `600 36px ${FONT}` }}><b style={{ font: `800 64px ${DISPLAY}`, color: "#DB2777" }}>40%</b> &nbsp;80 trên 200 đơn</Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 16, display: "flex", justifyContent: "flex-end" }}><UserBubble>Còn trong tất cả các đơn?</UserBubble></Pop>
          <Pop at={s(b, 3, 1.6)} style={{ position: "relative", marginTop: 14, font: `600 36px ${FONT}` }}><b style={{ font: `800 64px ${DISPLAY}`, color: C.ink2 }}>12,5%</b> &nbsp;125 trên 1.000 đơn</Pop>
          <Pop at={s(b, 6)} style={{ position: "relative", marginTop: 20, background: "#1C1917", color: "#E7E5E4", borderRadius: 16, padding: "18px 26px", font: `500 26px/1.5 ui-monospace, Menlo, monospace` }}><span style={{ color: "#A78BFA" }}>View SQL</span> &nbsp;SELECT COUNT(DISTINCT ma_don) … WHERE mon = 'tẩy trang'</Pop>
        </div></AppWindow></Pop>
        <Pop at={s(b, 4)} style={{ left: 1330, top: 500 }}><Tag color="#fff" bg={EMERALD} size={40}>gấp 3,2</Tag></Pop>
        {f >= t5 && <Pop at={t5} style={{ left: 370, top: 685, display: "flex", gap: 22, alignItems: "center", font: `600 32px ${FONT}`, color: C.ink3 }}>hỏi tiếp{(["bim", "mi", "sua"] as K[]).map((k) => <It key={k} k={k} size={70} />)}</Pop>}
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 420, top: 260 }}><Person size={420} shirt={EMERALD} look="bun" mood="happy" /></Pop><Pop at={t7 + 6} style={{ left: 930, top: 330, width: 800, font: `800 76px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Bày kệ thế nào:<br /><Acc>bạn rành hơn nó</Acc></Pop></Phase>
    </>
  );
};


/* ---------- 05. Tối nay hỏi một câu ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), hon = w(b, 0, "người"), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), CHU: [string, string][] = [["hơn", C.acc], ["người", "#0284C7"], ["khác", "#DB2777"]];
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 94, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#1E1B4B,#3B2A78)" }}>{Array.from({ length: 30 }, (_, i) => <div key={i} style={{ position: "absolute", left: (i * 337) % 1700, top: (i * 131) % 420, width: 6, height: 6, borderRadius: 3, background: "#fff", opacity: 0.35 + 0.35 * Math.sin(f / 12 + i) }} />)}<svg width={150} height={150} style={{ position: "absolute", left: 60, top: 26 }}><path d="M96 14 A62 62 0 1 0 136 96 A52 52 0 0 1 96 14Z" fill="#FDE68A" /></svg><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 40, background: "#292548" }} /></div>
        <Dau0 at={0} size={84} top={132} base={<span style={{ color: "#fff" }}>Tối nay, hỏi một câu</span>} />
        <Pop at={0} kieu="moc" style={{ left: 150, top: DAT0 - 34 - 512 }}><Quan size={640} c={C.acc} /></Pop>
        <Pop at={w(b, 0, "món") - 4} kieu="moc" style={{ left: 806, top: DAT0 - 154 }}><svg width={330} height={120}><rect width={330} height={120} rx={14} fill={AMBER} /><rect y={90} width={330} height={30} rx={14} fill="#1C1008" opacity={0.16} /><text x={165} y={76} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#451A03">bán chạy</text></svg></Pop>
        <Mon k="kem" x={971} day={DAT0 - 154} size={250} at={w(b, 0, "món") + 2} cao={80} />
        <Ng at={4} x={1330} y={DAT0 - 34 - 400} size={400} shirt={ROSE} look="bun" mood="neutral" moc={[[hon, "happy"]]} />
        <Bong at={hon} x={1066} y={250} size={50} duoi="phai">Người mua nó hay mua thêm gì<br />{f >= w(b, 0, "hơn") ? <Acc>hơn người khác?</Acc> : <span style={{ opacity: 0 }}>hơn người khác?</span>}</Bong>
      </Phase>
      {/* ba chiếc túi giấy, ba chữ */}
      <Phase from={t1} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Hơn người khác</>} steps={[[t2, <>Ba chữ đó là <Acc>cả bài hôm nay</Acc></>]]} />
        <Khung z={3}><Thung0 w={16} k={ti(f, t2 + 6, 26)} d="M330 330 Q640 240 960 330 Q1280 240 1590 330" /></Khung>
        {CHU.map(([t, c], i) => <O key={t} x={140 + i * 565} y={DAT0 - 512 - 70 * (1 - muot(f, t1 + i * 6 - 2, t1 + i * 6 + 13, 0, 1))} o={ti(f, t1 + i * 6 - 2, 11)}><svg width={510} height={512} viewBox="0 0 510 512" style={{ display: "block", overflow: "visible" }}><path d="M170 110 V60 Q170 8 255 8 Q340 8 340 60 V110" fill="none" stroke="#8A5527" strokeWidth={16} strokeLinecap="round" /><path d="M30 104 H480 L494 498 Q494 510 480 510 H30 Q16 510 16 498Z" fill={c} /><path d="M410 104 H480 L494 498 Q494 510 480 510 H420 Q436 300 410 104Z" fill="#1C1008" opacity={0.17} /><path d="M58 132 L48 470" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.35} /><text x={250} y={356} textAnchor="middle" style={{ font: `800 146px ${DISPLAY}`, letterSpacing: "-.045em" }} fill="#fff">{t}</text></svg></O>)}
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đếm hoá đơn" },
  "02": { S: B02, tag: "Cặp giả" },
  "03": { S: B03, tag: "Lift" },
  "04": { S: B04, tag: "Dùng cho đúng" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_GIOHANG = LV.total;
export const LongGioHang = LV.Video;
