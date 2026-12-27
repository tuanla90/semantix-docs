import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing, nay,
} from "./longkit";
import { Icon, Person, Car, nhac } from "./illus";
import { Bang, Bong, Dat, Dau, ThungRac, Cua } from "./vat";
import { Gio } from "./dochung";
import { DAT0, TO, Chu, Dau0, Ng, Ro, GiayMau, Vo } from "./canh";
import TJ from "../../videos/du-lieu-ban-giet-model/timings.json";
import BJ from "../../videos/du-lieu-ban-giet-model/beats.json";
import { ti, pha, Khi } from "./mem";

/* BẢN DÀI "Dữ liệu bẩn giết mô hình: sửa sách trước, khoan đổi học trò" (slug du-lieu-ban-giet-model). Kịch bản mới viết từ blog,
   CHƯA thu voice: timings ước lượng. Số trong hình là minh hoạ; đường đua, hai thước dây (4.200.000 và 4.200) vẽ đúng tỷ lệ.
   Ẩn dụ: máy là học trò đeo khăn quàng, dữ liệu là cuốn sách giải in sai; "chính xác" là miếng phô mai trên bẫy; máy lười là cứu hộ ngủ gật. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "du-lieu-ban-giet-model");
([["chín mươi bốn phần trăm", "94%"], ["một nghìn hai trăm dòng", "1.200 dòng"], ["Một trăm khách", "100 khách"], ["chín mươi bảy trên một trăm", "97 trên 100"], ["một nghìn lần", "1.000 lần"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DO = C.bad, XANH = "#047857", TOI = "#1C1008", CU = SLATE, XIN = "#F59E0B";
const kep = (v: number) => Math.min(1, Math.max(0, v));

/* ---------- đồ dùng riêng của bài ---------- */
/** lớp SVG phủ cả khung */
const Lop: React.FC<{ z?: number; o?: number; children: React.ReactNode }> = ({ z, o, children }) => <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: z, opacity: o }}>{children}</svg>;
/** đặt ở (x,y) bằng transform */
const Tai: React.FC<{ x: number; y: number; z?: number; o?: number; them?: string; goc0?: string; children: React.ReactNode }> = ({ x, y, z, o, them = "", goc0, children }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px) ${them}`, transformOrigin: goc0 ?? "0 0" }}>{children}</div>;
/** khăn quàng học trò, đeo ở cổ máy cỡ size */
const Khan: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M58 153 Q100 168 142 153 L138 166 Q100 178 62 166Z" fill="#EF4444" /><path d="M96 164 L78 194 L92 190 L99 198 L106 168Z" fill="#DC2626" /><path d="M104 164 L124 192 L110 190 L104 198 L98 168Z" fill="#EF4444" /><rect x={92} y={159} width={17} height={14} rx={5} fill="#B91C1C" /></svg>;
const Mu: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M58 32 V52 Q100 66 142 52 V32Z" fill="#312E81" /><path d="M100 4 L176 28 L100 52 L24 28Z" fill="#4338CA" /><path d="M100 28 L176 28 L100 52 L24 28Z" fill={TOI} opacity={0.16} /><path d="M100 28 L160 36 V62" stroke="#FBBF24" strokeWidth={4} fill="none" /><rect x={154} y={60} width={12} height={20} rx={4} fill="#FBBF24" /></svg>;
/** mọt sách */
const Mot: React.FC<{ size?: number; f: number }> = ({ size = 150, f }) => <svg width={size} height={size} viewBox="0 0 150 150" style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${Math.sin(f / 9) * 6} 60 150)`}><path d="M52 160 Q30 118 56 92 Q74 74 74 52" stroke="#65A30D" strokeWidth={40} strokeLinecap="round" fill="none" /><path d="M38 128 Q56 122 74 132 M44 100 Q60 98 78 112" stroke="#3F6212" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.5} /><circle cx={80} cy={44} r={34} fill="#84CC16" /><path d="M104 20 A34 34 0 0 1 62 73 Q98 66 104 20Z" fill={TOI} opacity={0.15} /><circle cx={70} cy={42} r={13} fill="#fff" stroke="#292524" strokeWidth={4} /><circle cx={98} cy={42} r={13} fill="#fff" stroke="#292524" strokeWidth={4} /><circle cx={73} cy={43} r={4.5} fill="#292524" /><circle cx={100} cy={43} r={4.5} fill="#292524" /><path d="M74 62 Q86 70 96 61" stroke="#3F6212" strokeWidth={5} fill="none" strokeLinecap="round" /></g></svg>;
/** sách mở dựng đứng, gáy ở giữa; mo 0 = còn đóng (nằm gọn bên phải gáy) → 1 = mở hết. trai/phai: nội dung hai trang, ô 1000x640 */
const SachMo: React.FC<{ x: number; w?: number; h?: number; mo?: number; trai?: React.ReactNode; phai?: React.ReactNode; bia?: string }> = ({ x, w: W = 960, h, mo = 1, trai, phai, bia = "Sách giải" }) => {
  const H = h ?? W * 0.64, k = -Math.cos(kep(mo) * Math.PI), dong = k < 0;
  const nua = (d: 1 | -1) => <><path d={d < 0 ? "M8 34 Q250 -8 500 40 V628 Q250 580 8 626Z" : "M992 34 Q750 -8 500 40 V628 Q750 580 992 626Z"} fill="#92400E" /><path d={d < 0 ? "M30 22 Q262 -14 500 44 V606 Q262 552 30 594Z" : "M970 22 Q738 -14 500 44 V606 Q738 552 970 594Z"} fill="#FFFBEB" /><path d={d < 0 ? "M30 580 Q262 538 500 592 V606 Q262 552 30 594Z" : "M970 580 Q738 538 500 592 V606 Q738 552 970 594Z"} fill="#E7D3AE" /><path d={d < 0 ? "M500 44 V606 Q462 594 400 582 V24 Q462 34 500 44Z" : "M500 44 V606 Q538 594 600 582 V24 Q538 34 500 44Z"} fill={`url(#gay${d < 0 ? "t" : "p"})`} /></>;
  return <div style={{ position: "absolute", left: x, top: DAT0 - H, width: W, height: H, transform: mo < 1 ? `translateX(${-0.125 * W * (1 - k)}px)` : undefined }}>
    <svg width={W} height={H} viewBox="0 0 1000 640" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><defs>{(["t", "p"] as const).map((k) => <linearGradient key={k} id={`gay${k}`} x1={k === "t" ? 1 : 0} x2={k === "t" ? 0 : 1} y1={0} y2={0}><stop offset="0" stopColor="#8A5527" stopOpacity={0.34} /><stop offset="1" stopColor="#8A5527" stopOpacity={0} /></linearGradient>)}</defs><ellipse cx={500 + 250 * (1 - Math.max(0, k))} cy={632} rx={260 + 230 * Math.max(0, k)} ry={9} fill={TOI} opacity={0.14} />{nua(1)}</svg>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 640, transform: `scale(${W / 1000}, ${H / 640})`, transformOrigin: "0 0" }}><div style={{ position: "absolute", left: 540, top: 0, width: 400, height: 640 }}>{phai}</div></div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 640, transform: `scale(${W / 1000}, ${H / 640}) translateX(500px) scaleX(${k}) translateX(-500px)`, transformOrigin: "0 0" }}>
      <svg width={1000} height={640} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{dong ? <><path d="M8 34 Q250 -8 500 40 V628 Q250 580 8 626Z" fill="#B45309" /><path d="M500 40 V628 Q470 620 440 614 V28 Q470 33 500 40Z" fill={TOI} opacity={0.25} /><path d="M40 60 Q240 26 410 48 V590 Q240 562 40 590Z" fill="none" stroke="#FDE68A" strokeWidth={7} opacity={0.8} /></> : nua(-1)}</svg>
      {dong ? <div style={{ position: "absolute", left: 40, top: 200, width: 370, textAlign: "center", transform: "scaleX(-1)", ...TO(108, "#FEF3C7"), lineHeight: 1.05 }}>{bia}</div> : <div style={{ position: "absolute", left: 60, top: 0, width: 400, height: 640 }}>{trai}</div>}
    </div>
  </div>;
};
/** kính lúp mặt trong, không làm mờ chữ dưới kính; tâm kính ở 41% bề ngang */
const Kinh: React.FC<{ size?: number }> = ({ size = 420 }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><path d="M124 124 L140 140" stroke="#94A3B8" strokeWidth={16} /><path d="M140 140 L182 182" stroke="#7C2D12" strokeWidth={27} strokeLinecap="round" /><path d="M137 146 L174 183" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /><circle cx={82} cy={82} r={62} fill="#BAE6FD" opacity={0.14} /><circle cx={82} cy={82} r={65} fill="none" stroke="#475569" strokeWidth={14} /><path d="M20 82 A62 62 0 0 1 82 20" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} /><path d="M34 62 Q42 40 64 32" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.85} /></svg>;
/** một phép tính trên trang sách; sai = khung lộ chữ sai, sua = khung sửa lại */
const Tinh: React.FC<{ y: number; q: string; a: string; r?: string; sai?: number; sua?: number; size?: number }> = ({ y, q, a, r, sai = 1e9, sua = 1e9, size = 82 }) => {
  const f = useCurrentFrame(), k = r ? ti(f, sai) : 0, d = r ? muot(f, sua, sua + 14, 0, 1) : 0, moi = d > 0.5;
  return <div style={{ position: "absolute", left: 0, top: y, width: 400, whiteSpace: "nowrap", ...TO(size), letterSpacing: "-.03em" }}>{q} <span style={{ position: "relative", display: "inline-block", transform: `scaleY(${Math.abs(Math.cos(d * Math.PI)).toFixed(3)})`, color: moi ? XANH : k ? pha(f, sai, C.ink, DO) : C.ink }}><span style={{ position: "absolute", left: -10, right: -10, top: 6, bottom: 2, borderRadius: 18, background: moi ? "#BBF7D0" : "#FECACA", opacity: moi ? 1 : k, zIndex: -1 }} />{moi ? r : a}</span></div>;
};
const SachGiai: React.FC<{ x: number; w?: number; mo?: number; sai?: number; sua?: [number, number]; dung?: boolean }> = ({ x, w: W, mo, sai, sua = [1e9, 1e9], dung }) => <SachMo x={x} w={W} mo={mo}
  trai={<div style={{ position: "relative", zIndex: 0 }}><Tinh y={130} q="6 × 7 =" a="42" /><Tinh y={340} q="7 × 8 =" a={dung ? "56" : "54"} r="56" sai={sai} sua={sua[0]} /></div>} phai={<div style={{ position: "relative", zIndex: 0 }}><Tinh y={130} q="8 × 4 =" a="32" /><Tinh y={340} q="9 × 6 =" a={dung ? "54" : "56"} r="54" sai={sai === undefined ? undefined : sai + 8} sua={sua[1]} /></div>} />;
/** dấu tích tròn */
const Tich: React.FC<{ size?: number; ok?: boolean }> = ({ size = 110, ok = true }) => <svg width={size} height={size} viewBox="0 0 110 110" style={{ display: "block", overflow: "visible" }}><circle cx={55} cy={55} r={52} fill={ok ? EMERALD : DO} /><path d="M96 24 A52 52 0 0 1 24 97 Q86 90 96 24Z" fill={TOI} opacity={0.15} />{ok ? <path d="M30 57 L48 75 L81 37" stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : <path d="M36 36 L74 74 M74 36 L36 74" stroke="#fff" strokeWidth={13} strokeLinecap="round" />}</svg>;
/** biển gỗ chữ to */
const BienGo: React.FC<{ w: number; h?: number; children: React.ReactNode; size?: number; c?: string }> = ({ w: W, h: H = 130, children, size = 72, c = "#fff" }) => <div style={{ width: W, height: H, borderRadius: 20, background: "#A9713A", boxShadow: "inset 0 9px 0 rgba(255,255,255,.25), inset 0 -11px 0 rgba(28,16,8,.16), 0 12px 24px -14px rgba(28,16,8,.6)", display: "grid", placeItems: "center", whiteSpace: "nowrap", ...TO(size, c) }}>{children}</div>;

/* ---------- 00. Quả cầu đoán khách · bắn bia · đổi máy trên băng chuyền · xe đua sa lầy · soi máy rồi soi sách ---------- */
const Ten3: React.FC<{ c: string }> = ({ c }) => <svg width={130} height={36} viewBox="0 0 130 36" style={{ display: "block", overflow: "visible" }}><path d="M20 18 H112" stroke="#8A5527" strokeWidth={8} strokeLinecap="round" /><path d="M108 6 L130 18 L108 30Z" fill="#475569" /><path d="M0 2 L30 12 V18 H8Z M0 34 L30 24 V18 H8Z" fill={c} /></svg>;
const BIA = { x: 1290, y: 540, r: 280 };
/** 20 mũi tên: 11 trúng bia, 9 cắm xuống đất */
const TRUNG: [number, number][] = [[-10, 14], [70, -60], [-90, 70], [120, 40], [-60, -120], [20, 140], [-150, -20], [150, -110], [-120, 150], [60, 60], [-20, -200]];
const TRAT = [742, 830, 914, 986, 1606, 1660, 1716, 1764, 1798];
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), so = w(b, 1, "94"), doi = w(b, 5, "đổi"), nhich = w(b, 6, "nhích"), dung = w(b, 6, "đứng");
  const di = muot(f, w(b, 0, "sắp") - 4, t1, 0, 1), xanh = ti(f, t1, 12);
  const bang = muot(f, doi - 2, doi + 36, 0, 1) * 920, X = (p: number) => 130 + 16.4 * p, p = 55 + 3 * muot(f, nhich, nhich + 24, 0, 1), quay = f < nhich ? 0 : (f - nhich) * 22, run = f > nhich ? Math.sin(f * 1.7) * 2.5 : 0;
  const kinh = muot(f, t8 - 8, t8 + 14, 0, 1);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Dạy máy <Acc>đoán ai sắp bỏ đi</Acc></>} steps={[[t2 - 2, <>Cả phòng <Acc>vỗ tay</Acc></>], [t1, <>Chạy thử: <Acc c={XANH}>đúng 94%</Acc></>]]} />
        <Ng at={0} x={92} size={340} shirt={EMERALD} look="glasses" moc={[[so, "happy"]]} raise={nhac(f, t2)} />
        <Ro at={3} x={430} size={450} />
        {/* quả cầu tiên tri */}
        <Pop at={5} kieu="moc" style={{ left: 900, top: 262, width: 500, height: 600 - 26 }}><svg width={500} height={600} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><defs><clipPath id="cau00"><circle cx={250} cy={235} r={226} /></clipPath></defs><path d="M110 430 H390 L436 564 Q438 574 426 574 H74 Q62 574 64 564Z" fill="#5B21B6" /><path d="M320 430 H390 L436 564 Q438 574 426 574 H350Z" fill={TOI} opacity={0.2} /><path d="M92 500 H408" stroke="#FBBF24" strokeWidth={12} /><circle cx={250} cy={235} r={235} fill="#C4B5FD" /><circle cx={250} cy={235} r={222} fill="#F5F3FF" /><circle cx={250} cy={235} r={222} fill={EMERALD} opacity={0.92 * xanh} /></svg>
          <div style={{ position: "absolute", left: 28, top: 13, width: 444, height: 444, borderRadius: "50%", overflow: "hidden", opacity: 1 - xanh }}><div style={{ position: "absolute", left: 268, top: 130 }}><Cua size={150} c={ROSE} mo={0.75} /></div><div style={{ position: "absolute", left: 20, top: 150, opacity: ti(f, w(b, 0, "khách") - 6), transform: `translateX(${110 * di}px)` }}><Person size={260} shirt={AMBER} look="bob" /></div><div style={{ position: "absolute", left: 0, right: 0, top: 370, height: 80, background: "#C4B5FD" }} /></div>
          <div style={{ position: "absolute", left: 0, top: 150, width: 500, textAlign: "center", opacity: xanh, ...TO(178, "#fff"), fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, t1 + 4, so + 12, 0, 94))}%</div>
          <svg width={500} height={480} style={{ position: "absolute", left: 0, top: 0 }}><path d="M70 190 Q92 92 184 58" stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.75} /><path d="M430 130 A222 222 0 0 1 120 416 Q360 400 430 130Z" fill={TOI} opacity={0.08} /></svg></Pop>
        <Ng at={7} x={1395} size={300} shirt={ROSE} look="bun" moc={[[so + 4, "happy"]]} raise={nhac(f, t2 + 3)} />
        <Ng at={10} x={1545} size={270} shirt={SKY} look="curly" moc={[[so + 8, "happy"]]} raise={nhac(f, t2 + 6)} />
        <GiayMau tu={t2 - 2} tat={t3 - 14} />
        <Note top={862} />
      </Phase>
      {/* bắn bia thật: trật gần một nửa */}
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Đem ra <Acc>chạy thật</Acc></>} steps={[[t4, <><Acc c={DO}>Trật</Acc> gần một nửa</>]]} />
        <Pop at={t3 + 2} kieu="treo" style={{ left: 200, top: 232 }}><div style={{ width: 210, height: 188, borderRadius: 22, background: "#fff", boxShadow: "0 14px 26px -14px rgba(28,16,8,.5), inset 0 0 0 4px #E7E5E4", overflow: "hidden", textAlign: "center" }}><div style={{ height: 58, background: ROSE, ...TO(42, "#fff"), lineHeight: "56px" }}>ngày</div><div style={{ ...TO(112), lineHeight: "124px", fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, t3 + 6, t4 + 10, 1, 30))}</div></div></Pop>
        <Pop at={t3} kieu="moc" style={{ left: BIA.x - 330, top: BIA.y - 290, width: 660, height: DAT0 - BIA.y + 290 }}><svg width={660} height={590} style={{ overflow: "visible" }}><path d="M180 440 L110 586 M480 440 L550 586 M330 480 V586" stroke="#8A5527" strokeWidth={26} strokeLinecap="round" />{[280, 224, 168, 112, 56].map((r, i) => <circle key={r} cx={330} cy={290} r={r} fill={i % 2 ? "#FFF7ED" : "#EF4444"} />)}<path d="M600 210 A280 280 0 0 1 90 432 Q520 430 600 210Z" fill={TOI} opacity={0.12} /></svg></Pop>
        <Ro at={t3} x={96} size={400} moc={[[t4 + 4, "sad"]]} />
        <Lop z={2}>{(() => { const g = (f - t3 - 8) / 2.4, giat = g > 0 && g < 20 ? 12 * (1 - (g % 1)) : 0; return <g opacity={ti(f, t3 + 1)}><path d="M560 690 L500 834 M560 690 L626 834" stroke="#57504A" strokeWidth={18} strokeLinecap="round" /><g transform={`translate(${-giat} 0) rotate(-6 560 660)`}><rect x={470} y={618} width={210} height={84} rx={26} fill="#334155" /><rect x={664} y={606} width={34} height={108} rx={12} fill="#475569" /><path d="M490 634 H650" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35} /></g></g>; })()}</Lop>
        {Array.from({ length: 20 }, (_, i) => { const hit = (i * 7) % 20 >= 9, idx = Array.from({ length: i }, (_, j) => (j * 7) % 20 >= 9).filter((v) => v === hit).length, at = t3 + 8 + i * 2.4, u = kep((f - at) / 13), [x1, y1] = hit ? [BIA.x + TRUNG[idx][0] - 118, BIA.y + TRUNG[idx][1] - 18] : [TRAT[idx] - 92, DAT0 - 104], y = 624 + (y1 - 624) * (hit ? u : u * u) - Math.sin(u * Math.PI) * (hit ? 40 : 150), goc = hit ? -10 + 14 * u : -24 + 88 * u; return f < at ? null : <Tai key={i} x={690 + (x1 - 690) * u} y={y} z={3} them={`rotate(${goc}deg)`} goc0="65px 18px" o={ti(f, at, 3)}><Ten3 c={hit ? EMERALD : DO} /></Tai>; })}
        <Chu at={t4 + 10} x={770} y={262} w={460} size={120} c={DO}>9<span style={{ fontSize: 72 }}> / 20 trật</span></Chu>
        <Note at={t3} top={862}>mỗi mũi tên một khách · số minh hoạ</Note>
      </Phase>
      {/* băng chuyền: máy cũ đi ra, máy xịn đi vào */}
      <Phase from={t5} to={t6 - 2}>
        <Dau0 at={t5} size={88} base={<>Phản xạ <Acc>đầu tiên</Acc></>} steps={[[doi - 3, <>…đổi <Acc>máy xịn hơn</Acc></>]]} />
        <Dat y={DAT0} x={1000} w={820} />
        <Ng at={t5} x={1440} size={390} shirt="#44403C" tie mood="blank" moc={[[doi + 14, "happy"]]} />
        <div style={{ position: "absolute", left: -80, top: 740, opacity: ti(f, t5 - 1) }}><Bang w={1240} di={-bang} /></div>
        <Tai x={-bang} y={0}><Ro at={t5} x={440} y={750 - 460 * 0.95} size={460} c={CU} mood="sad" /></Tai>
        <div style={{ position: "absolute", left: -100, top: 0, width: 1140, height: 850, overflow: "hidden", opacity: ti(f, t5) }}><Tai x={-bang} y={0}><div style={{ position: "absolute", left: 1450, top: 750 - 460 * 0.95 }}><Ro at={-60} x={0} y={0} size={460} c={XIN} /></div></Tai></div>
        <Pop at={t5} kieu="moc" style={{ left: 1010, top: 256, width: 420, height: 580, zIndex: 3 }}><svg width={420} height={580} style={{ position: "absolute", left: 0, top: 0 }}><rect width={420} height={580} rx={26} fill="#6D28D9" /><path d="M360 0 H394 a26 26 0 0 1 26 26 V580 H360Z" fill={TOI} opacity={0.18} /><rect y={0} width={420} height={16} rx={8} fill="#fff" opacity={0.25} /><path d="M0 60 V500 L46 480 V80Z" fill="#292524" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={70 + i * 70} width={46} height={60} fill="#57504A" opacity={0.7} />)}</svg><div style={{ position: "absolute", left: 50, top: 170, width: 310, textAlign: "center", ...TO(92, "#fff"), lineHeight: 1.1 }}>máy<br />xịn</div></Pop>
        {[0, 1, 2].map((i) => <Lop key={i} z={4} o={ti(f, doi + 30 + i * 4) * (0.6 + 0.4 * Math.sin(f / 5 + i * 2))}><path transform={`translate(${[400, 870, 800][i]} ${[360, 300, 470][i]}) scale(${[1, 1.2, 0.7][i]})`} d="M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8Z" fill="#FBBF24" /></Lop>)}
      </Phase>
      {/* đường đua chia vạch phần trăm: nhích 3 vạch rồi sa lầy */}
      <Phase from={t6} to={t7 - 2}>
        <Dau0 at={t6} size={88} base={<>Hai tuần sau…</>} steps={[[dung - 2, <>…rồi <Acc c={DO}>đứng im</Acc></>], [nhich - 2, <>…nhích <Acc>được chút xíu</Acc></>]]} />
        <Pop at={t6 + 2} kieu="moc" style={{ left: X(94) - 14, top: 250, width: 200, height: 520 }}><svg width={200} height={520} style={{ overflow: "visible" }}><rect x={0} y={0} width={18} height={520} rx={6} fill="#57504A" />{Array.from({ length: 24 }, (_, i) => <rect key={i} x={18 + (i % 6) * 26} y={6 + Math.floor(i / 6) * 26} width={26} height={26} fill={(i + Math.floor(i / 6)) % 2 ? "#292524" : "#fff"} />)}<rect x={18} y={6} width={156} height={104} fill="none" stroke="#292524" strokeWidth={3} /></svg><div style={{ position: "absolute", left: 24, top: 124, ...TO(80, XANH) }}>94%</div></Pop>
        <Lop><rect x={60} y={766} width={1800} height={80} rx={14} fill="#44403C" />{Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${X(i * 5)} 766 v${i % 2 ? 14 : 24}`} stroke="#FDE68A" strokeWidth={5} />)}{[0, 25, 50, 75, 100].map((v) => <text key={v} x={X(v) + (v === 0 ? 14 : v === 100 ? -16 : 0)} y={836} textAnchor="middle" style={{ font: `800 44px ${DISPLAY}` }} fill="#FDE68A">{v}%</text>)}
          <ellipse cx={X(58) - 124} cy={772} rx={170 * ti(f, nhich, 20)} ry={13} fill="#7C4A1E" /></Lop>
        <Tai x={X(p) - 545 + run * 0.5} y={run * 0.6} o={ti(f, t6)}><div style={{ position: "absolute", left: 170, top: 340 }}><Ro at={t6 - 40} x={0} y={0} size={300} c={XIN} moc={[[dung, "sad"]]} /></div><div style={{ position: "absolute", left: 0, top: 776 - 545 * 0.503 }}><Car w={560} color={DO} lan={quay} /></div></Tai>
        {f > nhich && Array.from({ length: 12 }, (_, i) => { const r = ((f - nhich) + i * 3) % 24, u = r / 24, x = X(p) - 420 - 150 * u - (i % 4) * 26 * u; return <Lop key={i} z={3} o={Math.min(1, (1 - u) * 3) * ti(f, nhich + i)}><circle cx={x} cy={762 - Math.sin(u * Math.PI) * (60 + (i % 5) * 26)} r={8 + (i % 3) * 5} fill="#7C4A1E" /></Lop>; })}
        <Lop z={4} o={ti(f, t6 + 4)}><path d={`M${X(p)} 764 V420`} stroke={C.acc} strokeWidth={8} strokeDasharray="16 12" /></Lop>
        <Tai x={X(p) - 20} y={300} z={4} o={ti(f, t6 + 4)}><div style={{ ...TO(140, C.acc), fontVariantNumeric: "tabular-nums" }}>{Math.round(p)}%</div></Tai>
        <Note at={t6} top={862}>tỷ lệ đoán trúng · số minh hoạ, đường đua chia đúng tỷ lệ</Note>
      </Phase>
      {/* soi máy: ổn. soi sách: hư */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Không hư ở <Acc>cái máy</Acc></>} steps={[[t8, <>Hư ở <Acc c={DO}>thứ đem ra dạy</Acc></>]]} />
        <Ro at={t7} x={130} size={520} c={XIN} />
        <Pop at={w(b, 7, "cái") + 4} kieu="xoay" style={{ left: 560, top: 300, zIndex: 3 }}><Tich size={130} /></Pop>
        <Pop at={t7 + 2} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><SachGiai x={820} w={980} sai={w(b, 8, "thứ") + 4} /></Pop>
        <Tai x={1650} y={330 - 212 * swing(f, w(b, 8, "đem"), 13, 120)} z={-1} o={ti(f, w(b, 8, "đem"))}><Mot f={f} size={210} /></Tai>
        <Tai x={193 + 780 * kinh + Math.sin(f / 11) * 12} y={390 - 4 * kinh + Math.cos(f / 13) * 9} z={5} o={ti(f, t7 + 4)}><Kinh size={480} /></Tai>
      </Phase>
    </>
  );
};

/* ---------- 01. Học trò ôn sách giải in sai · đứa giỏi chép cái sai nhanh hơn · bút chì sửa sách · máy xay rác ---------- */
const BangDen: React.FC<{ x: number; w?: number; at: number; dong: [number, number][] }> = ({ x, w: W = 500, at, dong }) => <Pop at={at} kieu="moc" style={{ left: x, top: 226, width: W, height: 610 }}><svg width={W} height={610} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M70 480 L36 606 M${W - 70} 480 L${W - 36} 606`} stroke="#8A5527" strokeWidth={24} strokeLinecap="round" /><rect width={W} height={500} rx={20} fill="#B7793C" /><rect x={18} y={18} width={W - 36} height={464} rx={10} fill="#1F4B3F" /><path d={`M${W * 0.5} 18 H${W * 0.72} L${W * 0.34} 482 H${W * 0.12}Z`} fill="#fff" opacity={0.05} /><rect x={W * 0.3} y={490} width={W * 0.4} height={18} rx={6} fill="#8A5527" /><rect x={W * 0.36} y={480} width={60} height={12} rx={5} fill="#fff" /></svg>{dong.map(([a, z], i) => <div key={i} style={{ position: "absolute", left: 0, width: W, textAlign: "center", top: 30 + i * 89, whiteSpace: "nowrap", ...TO(76, "#FEF9C3"), lineHeight: "89px" }}><Go2 at={a} toi={z}>7 × 8 = 54</Go2></div>)}</Pop>;
const Go2: React.FC<{ at: number; toi: number; children: string }> = ({ at, toi, children }) => { const f = useCurrentFrame(), k = kep((f - at) / (toi - at)); return <span style={{ display: "inline-block", clipPath: `inset(-10px ${100 - 104 * k}% -10px -4px)`, opacity: k > 0 ? 1 : 0 }}>{children}</span>; };
/** rác: 0 vỏ chuối, 1 lon, 2 xương cá, 3 lõi táo, 4 giấy vo */
const Rac: React.FC<{ i: number; size?: number }> = ({ i, size = 130 }) => { const k = i % 5; return k === 4 ? <Vo size={size * 0.95} /> : <svg width={size} height={size} viewBox="0 0 130 130" style={{ display: "block", overflow: "visible" }}>
  {k === 0 && <><path d="M58 20 Q66 14 74 20 L78 52 Q112 66 118 110 Q92 92 74 70 Q74 100 60 122 Q46 98 52 70 Q36 92 10 104 Q18 66 54 52Z" fill="#FBBF24" /><path d="M78 52 Q112 66 118 110 Q92 92 74 70Z M58 20 Q66 14 74 20 L75 32 H57Z" fill="#B45309" opacity={0.55} /></>}
  {k === 1 && <><path d="M30 26 L100 26 L94 58 L104 110 H28 L38 62Z" fill="#EF4444" /><path d="M82 26 H100 L94 58 L104 110 H84 L76 60Z" fill={TOI} opacity={0.18} /><ellipse cx={65} cy={26} rx={35} ry={10} fill="#CBD5E1" /><ellipse cx={66} cy={110} rx={38} ry={9} fill="#94A3B8" /><path d="M42 44 L48 62 L40 94" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /></>}
  {k === 2 && <><path d="M36 66 H100" stroke="#CBD5E1" strokeWidth={9} strokeLinecap="round" /><path d="M54 44 L60 66 L54 88 M72 46 L78 66 L72 86 M88 50 L94 66 L88 82" stroke="#CBD5E1" strokeWidth={8} strokeLinecap="round" fill="none" /><path d="M42 42 Q6 48 4 66 Q6 84 42 90Z" fill="#94A3B8" /><circle cx={24} cy={60} r={6} fill="#292524" /><path d="M98 66 L126 42 L118 66 L126 90Z" fill="#94A3B8" /></>}
  {k === 3 && <><path d="M36 28 Q65 44 94 28 Q104 44 82 52 Q72 66 82 82 Q104 92 92 108 Q66 96 38 108 Q26 92 48 82 Q58 66 48 52 Q26 44 36 28Z" fill="#FEF3C7" /><path d="M36 28 Q65 44 94 28 Q100 36 94 42 Q65 56 36 42 Q30 36 36 28Z M38 108 Q66 96 92 108 Q98 100 92 94 Q66 82 38 94 Q32 100 38 108Z" fill="#DC2626" /><path d="M66 36 Q66 18 78 10" stroke="#78350F" strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={62} cy={66} rx={4} ry={8} fill="#78350F" /></>}
</svg>; };
/** sách đóng đứng thẳng, bìa trước; dau = số dấu trang đã thò ra */
const SachDung: React.FC<{ w?: number; h?: number; dau?: (i: number) => number }> = ({ w: W = 460, h: H = 600, dau }) => <div style={{ position: "relative", width: W, height: H }}>
  {dau && [ROSE, SKY, AMBER, EMERALD].map((c, i) => <div key={i} style={{ position: "absolute", left: W - 190, top: 46 + i * 126, width: 330, height: 104, transform: `translateX(${-150 * (1 - Math.min(1.1, dau(i)))}px)`, opacity: kep(dau(i) * 6) }}><svg width={330} height={104}><path d="M0 0 H330 L296 52 L330 104 H0Z" fill={c} /><path d="M0 74 H310 L330 104 H0Z" fill={TOI} opacity={0.15} /></svg><div style={{ position: "absolute", left: 190, top: 0, width: 100, textAlign: "center", ...TO(76, "#fff"), lineHeight: "100px" }}>{i + 1}</div></div>)}
  <svg width={W} height={H} viewBox="0 0 460 600" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M20 24 H444 V590 H20Z" fill="#E7D3AE" /><path d="M432 30 V580 M422 30 V580" stroke="#C9B083" strokeWidth={3} /><path d="M0 26 Q0 0 26 0 H430 V566 H26 Q0 566 0 592Z" fill="#B45309" /><path d="M0 592 Q0 566 26 566 H430 V576 H34 Q20 576 20 588 Q20 600 34 600 H26 Q0 600 0 592Z" fill="#92400E" /><path d="M0 26 Q0 0 26 0 H52 V566 H26 Q0 566 0 592Z" fill={TOI} opacity={0.22} /><rect x={82} y={34} width={318} height={498} rx={14} fill="none" stroke="#FDE68A" strokeWidth={7} opacity={0.85} /></svg>
  <div style={{ position: "absolute", left: W * 0.17, top: H * 0.26, width: W * 0.72, textAlign: "center", ...TO(W * 0.235, "#FEF3C7"), lineHeight: 1.05 }}>Sách<br />giải</div></div>;
const ButChi: React.FC = () => <svg width={420} height={90} viewBox="0 0 420 90" style={{ display: "block", overflow: "visible" }}><path d="M0 45 L70 14 V76Z" fill="#F6D7A8" /><path d="M0 45 L26 33.4 V56.6Z" fill="#292524" /><rect x={70} y={14} width={270} height={62} fill="#FBBF24" /><rect x={70} y={55} width={270} height={21} fill={TOI} opacity={0.16} /><rect x={70} y={22} width={270} height={10} fill="#fff" opacity={0.45} /><rect x={340} y={12} width={30} height={66} fill="#94A3B8" /><path d="M370 14 H398 Q420 14 420 45 Q420 76 398 76 H370Z" fill="#FB7185" /></svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), sach = w(b, 0, "sách"), gioi = w(b, 3, "giỏi"), sua = w(b, 5, "sửa"), rac = w(b, 6, "rác"), ra = w(b, 6, "ra");
  const c1 = t5 + 19, c2 = c1 + 17, bx = 505 + 470 * muot(f, c1 + 12, c2, 0, 1), rung = (f > c1 - 2 && f < c1 + 13) || (f > c2 - 1 && f < c2 + 14) ? Math.sin(f * 1.6) * 12 : 0;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Cái máy là <Acc>đứa học trò</Acc></>} steps={[[t2, <>Càng chăm, <Acc c={DO}>càng thuộc câu sai</Acc></>], [t1, <>Sách <Acc c={DO}>in sai vài câu</Acc></>], [w(b, 0, "ôn"), <>Ôn thi bằng <Acc>sách giải</Acc></>]]} />
        <Ro at={0} x={110} size={500} moc={[[t2 + 6, "ok"]]}><Khan size={500} /></Ro>
        <Pop at={3} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><SachGiai x={840} w={960} mo={muot(f, sach - 10, sach + 16, 0, 1)} sai={w(b, 1, "sai")} /></Pop>
        <Bong at={w(b, 2, "thuộc") - 6} x={130} y={222} size={76} c={DO}>7 × 8 = 54!</Bong>
      </Phase>
      {/* hai đứa thi nhau chép câu sai lên bảng */}
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Đổi qua <Acc>đứa giỏi hơn?</Acc></>} steps={[[t4, <>Nó thuộc cái sai <Acc c={DO}>nhanh hơn</Acc></>]]} />
        <Ro at={t3} x={92} size={360}><Khan size={360} /></Ro><BangDen x={440} w={480} at={t3 + 2} dong={[[t3 + 10, t3 + 56], [t4 + 24, t4 + 76]]} />
        <Ro at={gioi - 8} x={980} size={360} c={XIN}><Khan size={360} /></Ro><BangDen x={1330} w={480} at={gioi - 4} dong={[0, 1, 2, 3, 4].map((i) => [t4 + i * 12, t4 + 11 + i * 12] as [number, number])} />
      </Phase>
      {/* sửa sách */}
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Muốn điểm lên…</>} steps={[[sua, <>…<Acc>sửa sách</Acc> trước</>]]} />
        <Pop at={t5} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><SachGiai x={90} w={980} sai={-20} sua={[c1, c2]} /></Pop>
        <Tai x={bx + rung + 260 * (1 - ti(f, c1 - 12, 11))} y={620 - 200 * (1 - ti(f, c1 - 12, 11)) - 70 * Math.sin(kep((f - c1 - 12) / 8) * Math.PI) - 60 * ti(f, c2 + 16)} z={5} o={ti(f, c1 - 12)} them="rotate(-28deg)" goc0="0 45px"><ButChi /></Tai>
        <Ro at={t5} x={1320} size={490} mood="sad" moc={[[c2 + 8, "ok"]]}><Khan size={490} /></Ro>
      </Phase>
      {/* máy xay: rác vào, rác ra */}
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Dân kỹ thuật <Acc>có câu cũ</Acc></>} steps={[[ra - 8, <>Rác vào, <Acc c={DO}>rác ra</Acc></>], [rac, <><Acc>Rác vào</Acc>…</>]]} />
        <Pop at={t6} kieu="moc" style={{ left: 120, top: DAT0 - 414 }}><ThungRac size={360} mo={ti(f, t6 + 8, 12)} /></Pop>
        {Array.from({ length: 10 }, (_, i) => { const at = rac - 18 + i * 5, u = kep((f - at) / 20); return f < at || u >= 1 ? null : <Tai key={i} x={250 + (830 - 250) * u} y={470 - 90 * u - Math.sin(u * Math.PI) * 150 + 60 * u * u} z={1} them={`rotate(${u * 260 + i * 50}deg)`} goc0="65px 65px" o={ti(f, at, 3) * (u > 0.94 ? (1 - u) / 0.06 : 1)}><Rac i={i} /></Tai>; })}
        <Pop at={t6 + 2} kieu="moc" style={{ left: 620, top: 330, width: 640, height: 506, zIndex: 2 }}><div style={{ transform: `translateX(${f > rac && f < t7 - 10 ? Math.sin(f * 1.9) * 2.5 : 0}px)` }}><svg width={640} height={506} style={{ display: "block", overflow: "visible" }}><path d="M560 300 H640 Q700 300 716 356 L734 420 H640 L624 380 H560Z" fill="#475569" /><path d="M80 0 H480 L420 130 H140Z" fill="#94A3B8" /><path d="M390 0 H480 L420 130 H350Z" fill={TOI} opacity={0.16} /><rect x={66} y={-12} width={428} height={26} rx={13} fill="#64748B" /><path d="M40 506 V478 H110 V506Z M470 506 V478 H540 V506Z" fill="#292524" /><rect x={0} y={122} width={580} height={364} rx={40} fill={CU} /><path d="M500 122 H540 a40 40 0 0 1 40 40 V446 a40 40 0 0 1 -40 40 H500Z" fill={TOI} opacity={0.17} /><path d="M40 142 H440" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /><rect x={70} y={178} width={400} height={236} rx={34} fill="#1E1B2E" />{[190, 350].map((x) => <ellipse key={x} cx={x} cy={270} rx={24} ry={f > rac ? 24 + Math.sin(f / 3) * 5 : 27} fill="#A7F3D0" />)}<path d={`M190 340 Q270 ${370 + (f > rac ? Math.sin(f / 2.4) * 16 : 10)} 350 340`} stroke="#A7F3D0" strokeWidth={13} strokeLinecap="round" fill="none" />{[0, 1, 2].map((i) => <circle key={i} cx={130 + i * 60} cy={450} r={15} fill={[EMERALD, AMBER, ROSE][i]} />)}</svg><div style={{ position: "absolute", left: 80, top: 24, width: 400, textAlign: "center", ...TO(66, "#fff") }}>vào</div></div></Pop>
        {[[1400, 0], [1530, 0], [1660, 0], [1462, 1], [1596, 1], [1530, 2]].map(([x, h], i) => { const at = ra - 10 + i * 3.4, u = kep((f - at) / 14), y1 = DAT0 - 122 - h * 104; return f < at ? null : <Tai key={i} x={1290 + (x - 1290) * u} y={730 + (y1 - 730) * u - Math.sin(u * Math.PI) * (110 + h * 60)} z={1} them={`rotate(${(1 - u) * -220 + i * 17 - 30}deg)`} goc0="65px 65px" o={ti(f, at, 3)}><Rac i={i + 2} /></Tai>; })}
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Sách của mình <Acc>hay hư ở đâu?</Acc></>} steps={[[t8, <>Có <Acc c={DO}>bốn chỗ</Acc></>]]} />
        <Ng at={t7} x={130} size={480} shirt={EMERALD} look="glasses" mood="blank" moc={[[t8 + 6, "worried"]]} />
        <Pop at={t7 + 1} kieu="moc" style={{ left: 740, top: DAT0 - 600 }}><SachDung dau={(i) => swing(f, t8 - 4 + i * 5, 12, 150)} /></Pop>
        <Ro at={t7 + 3} x={1390} size={420} mood="blank"><Khan size={420} /></Ro>
      </Phase>
    </>
  );
};

/* ---------- 02. Phong bì đề thi hở · cột ngày huỷ treo trên đầu khách · ống nước rò · cổng soát từng cột ---------- */
type Kh = { look: "short" | "bob" | "long" | "glasses" | "bun" | "curly"; c: string; ngay: string };
const KA: Kh[] = [{ look: "bob", c: SKY, ngay: "15/08" }, { look: "short", c: AMBER, ngay: "" }, { look: "bun", c: ROSE, ngay: "20/07" }, { look: "curly", c: EMERALD, ngay: "" }, { look: "long", c: C.acc, ngay: "01/09" }];
const KB: Kh[] = [{ look: "glasses", c: "#0F766E", ngay: "" }, { look: "long", c: ROSE, ngay: "" }, { look: "curly", c: SKY, ngay: "" }, { look: "bob", c: AMBER, ngay: "" }, { look: "bun", c: C.acc, ngay: "" }];
/** hàng khách, trên đầu treo cột "ngày huỷ" */
const HangKhach: React.FC<{ ds: Kh[]; at: number; cot: number; doan?: number }> = ({ ds, at, cot, doan }) => {
  const f = useCurrentFrame(), X = (i: number) => 700 + i * 246;
  return <>
    <Pop at={cot} kieu="treo" style={{ left: 586, top: 222, width: 1224 }}><BienGo w={1224} h={84} size={60}>ngày huỷ</BienGo></Pop>
    {ds.map((k, i) => { const a = cot + 5 + i * 3, soi = doan !== undefined ? doan + i * 13 : 1e9, q = ti(f, soi, 5) * (1 - ti(f, soi + 12, 8)); return <React.Fragment key={i}>
      <Pop at={a} kieu="treo" style={{ left: X(i) - 105, top: 300, width: 210 }}><div style={{ transform: `rotate(${Math.sin(f / 15 + i) * 1.6}deg) scale(${1 + 0.1 * q})`, transformOrigin: "50% 0" }}><svg width={210} height={46} style={{ display: "block" }}><path d="M50 0 V46 M160 0 V46" stroke="#A3917B" strokeWidth={7} /></svg><div style={{ height: 156, borderRadius: 20, background: "#fff", overflow: "hidden", boxShadow: `0 12px 24px -12px rgba(28,16,8,.5), 0 0 0 ${8 * q}px ${AMBER}`, border: k.ngay ? undefined : "4px dashed #C7C2BC", boxSizing: "border-box" }}><div style={{ height: 42, background: k.ngay ? ROSE : "#E7E5E4" }} /><div style={{ textAlign: "center", ...TO(k.ngay ? 70 : 56, k.ngay ? C.ink : "#A8A29E"), lineHeight: "104px" }}>{k.ngay || "trống"}</div></div></div></Pop>
      <Ng at={at + i * 3} x={X(i) - 135} size={290} shirt={k.c} look={k.look} />
      {doan !== undefined && <Pop at={soi + 4} kieu="xoay" style={{ left: X(i) - 96, top: DAT0 - 78, width: 210 }}><div style={{ width: 192, height: 74, borderRadius: 18, background: k.ngay ? DO : "#059669", boxShadow: "0 10px 18px -10px rgba(28,16,8,.6), inset 0 6px 0 rgba(255,255,255,.22)", textAlign: "center", ...TO(52, "#fff"), lineHeight: "70px" }}>{k.ngay ? "huỷ" : "ở lại"}</div></Pop>}
    </React.Fragment>; })}
  </>;
};
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const ro = muot(f, w(b, 0, "lộ") - 4, w(b, 0, "lộ") + 16, 0, 1), cao = 244 * swing(f, t5 - 2, 13, 90), ha = 130 * muot(f, w(b, 6, "trống") - 4, w(b, 6, "trống") + 12, 0, 1), bang = ti(f, t7 + 2, 14);
  const nuoc = 0.16 + 0.45 * muot(f, t8 + 6, t9 + 20, 0, 1), YN = 830 - 400 * nuoc;
  const T = [t10 + 34, t10 + 66, t10 + 98], chay = Math.min(f, T[2]) - t10, den = (i: number) => ti(f, T[i] - 2, 5) * (i < 2 ? 1 - ti(f, T[i] + 16, 6) : 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Chỗ thứ nhất: <Acc c={DO}>lộ đề</Acc></>} steps={[[t1, <>Nguy nhất: <Acc c={DO}>điểm đẹp lên</Acc></>]]} />
        <Ro at={0} x={96} size={470}><Khan size={470} /></Ro>
        <Pop at={1} kieu="moc" style={{ left: 610, top: 236, width: 640, height: 600 }}>
          <svg width={640} height={600} style={{ position: "absolute", left: 0, top: 0 }}><path d="M0 230 H640 V600 H0Z" fill="#C98B4E" /></svg>
          <div style={{ position: "absolute", left: 70, top: 250 - 238 * ro, width: 500, height: 420, borderRadius: 16, background: "#fff", boxShadow: "0 10px 26px -12px rgba(28,16,8,.5), inset 0 0 0 4px #E7E5E4", textAlign: "center", transform: `rotate(${-2 * ro}deg)` }}><div style={{ ...TO(60, C.acc), marginTop: 26 }}>đáp án</div><div style={{ ...TO(88), marginTop: 8 }}>7 × 8 = 56</div></div>
          <svg width={640} height={600} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M0 230 L320 430 L640 230 V576 Q640 600 616 600 H24 Q0 600 0 576Z" fill="#E2B077" /><path d="M0 590 L250 386 M640 590 L390 386" stroke={TOI} strokeWidth={5} opacity={0.13} /><path d="M0 230 L320 430 L640 230" stroke="#fff" strokeWidth={7} opacity={0.4} fill="none" /><path d="M0 556 H640 V576 Q640 600 616 600 H24 Q0 600 0 576Z" fill={TOI} opacity={0.12} /></svg>
          <div style={{ position: "absolute", left: 120, top: 460, width: 400, textAlign: "center", ...TO(92, "#7C2D12") }}>ĐỀ THI</div></Pop>
        <Pop at={t1 - 2} kieu="roi" style={{ left: 1330, top: 262, zIndex: 3 }}><div style={{ position: "relative", width: 450, height: 574, borderRadius: 18, background: "#fff", boxShadow: "0 18px 34px -16px rgba(28,16,8,.5), inset 0 0 0 4px #E7E5E4", textAlign: "center" }}><div style={{ ...TO(62), paddingTop: 34 }}>bài chạy thử</div>{[0, 1, 2].map((i) => <div key={i} style={{ height: 13, borderRadius: 7, background: "#ECE9E5", width: [330, 280, 310][i], margin: "24px 0 0 60px" }} />)}<svg width={450} height={300} style={{ position: "absolute", left: 0, top: 262 }}><ellipse cx={225} cy={140} rx={190} ry={112} fill="none" stroke={DO} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, w(b, 1, "điểm"), w(b, 1, "điểm") + 16, 0, 1)} transform="rotate(-6 225 140)" /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 320, ...TO(158, DO), fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, t1 + 8, w(b, 1, "đẹp") + 4, 0, 94))}%</div></div></Pop>
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Đoán xem <Acc>ai sắp huỷ</Acc></>} steps={[[t5 - 2, <>Điểm <Acc>cao chót vót</Acc></>], [t4, <>Có ngày là <Acc c={DO}>người đó huỷ</Acc></>], [t3, <>Lỡ để <Acc c={DO}>cột ngày huỷ</Acc></>]]} />
        <div style={{ position: "absolute", left: 116, top: DAT0 - 250, width: 410, height: 250, borderRadius: "22px 22px 0 0", background: C.acc, boxShadow: "inset -30px 0 0 rgba(28,16,8,.15), inset 0 12px 0 rgba(255,255,255,.28)", transform: `scaleY(${cao / 250})`, transformOrigin: "50% 100%", textAlign: "center", opacity: cao > 0.5 ? 1 : 0, ...TO(170, "#fff"), lineHeight: "250px" }}>94%</div>
        <Tai x={0} y={-cao}><Ro at={t2} x={138} size={366} /></Tai>
        <HangKhach ds={KA} at={t2 + 2} cot={w(b, 3, "cột") - 3} doan={w(b, 4, "ô") - 4} />
        <Note at={t2} top={862}>khách & số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Tới lúc <Acc>chạy thật</Acc></>} steps={[[t7, <>Máy <Acc c={DO}>đứng hình</Acc></>], [w(b, 6, "cột"), <>Cột đó <Acc c={DO}>trống trơn</Acc></>]]} />
        <div style={{ position: "absolute", left: 116, top: DAT0 - 130, width: 410, height: 130, borderRadius: "22px 22px 0 0", background: C.acc, boxShadow: "inset -30px 0 0 rgba(28,16,8,.15), inset 0 12px 0 rgba(255,255,255,.28)", transform: `scaleY(${(130 - ha) / 130})`, transformOrigin: "50% 100%", opacity: ti(f, t6) * (ha > 129.4 ? 0 : 1) }} />
        <Tai x={0} y={ha - 130}><Ro at={t6} x={121} size={400} moc={[[w(b, 6, "trống"), "blank"]]} /></Tai>
        <Lop z={3} o={bang}><path d="M84 818 L96 430 Q100 398 150 396 L470 388 Q528 390 534 430 L552 820 Q552 842 520 842 H112 Q84 842 84 818Z" fill="#BAE6FD" opacity={0.62} /><path d="M470 388 Q528 390 534 430 L552 820 Q552 842 520 842 H470Z" fill="#0369A1" opacity={0.18} /><path d="M126 470 L200 420 M126 540 L270 440 M430 800 L510 740" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.85} />{[130, 210, 300, 396, 486].map((x, i) => <path key={x} d={`M${x - 20} 394 H${x + 20} L${x} ${394 + [70, 44, 60, 38, 74][i]}Z`} fill="#E0F2FE" />)}</Lop>
        <HangKhach ds={KB} at={t6 + 1} cot={w(b, 6, "cột") - 4} />
        <Note at={t6} top={862}>khách minh hoạ</Note>
      </Phase>
      {/* đáp án rò vào bể, phao điểm nổi lên */}
      <Phase from={t8} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Tên gọi: <Acc>data leakage</Acc></>} steps={[[w(b, 9, "khoan"), <>Điểm đẹp quá? <Acc c={DO}>Khoan vỗ tay</Acc></>]]} />
        <Pop at={t8} kieu="moc" style={{ left: 100, top: 226, width: 440, height: 610 }}><svg width={440} height={610} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M60 400 V606 M350 400 V606 M60 520 L350 420" stroke="#57504A" strokeWidth={24} strokeLinecap="round" /><rect x={10} y={0} width={400} height={420} rx={46} fill={SKY} /><path d="M340 0 H364 a46 46 0 0 1 46 46 V374 a46 46 0 0 1 -46 46 H340Z" fill={TOI} opacity={0.17} /><path d="M10 100 H410 M10 320 H410" stroke="#0369A1" strokeWidth={14} opacity={0.6} /><path d="M48 40 V80 M48 130 V290" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.5} /></svg><div style={{ position: "absolute", left: 10, top: 156, width: 400, textAlign: "center", ...TO(100, "#fff") }}>đáp án</div></Pop>
        <Pop at={t8 + 2} kieu="quet" style={{ left: 500, top: 270, width: 620, height: 130 }}><svg width={620} height={130} style={{ overflow: "visible" }}><rect x={0} y={20} width={600} height={74} rx={12} fill="#94A3B8" /><rect x={0} y={72} width={600} height={22} rx={10} fill={TOI} opacity={0.18} /><path d="M20 34 H560" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /><rect x={570} y={8} width={40} height={98} rx={10} fill="#64748B" /><path d="M286 94 L306 60 L322 78 L344 48 L352 94Z" fill="#292524" /></svg></Pop>
        <Lop z={1}><g opacity={ti(f, t8 + 5)}><path d={`M796 364 Q${820 + Math.sin(f / 3) * 3} 480 ${812 + Math.sin(f / 4) * 4} ${YN + 10} H${842 + Math.sin(f / 4) * 4} Q${852 + Math.sin(f / 3) * 3} 480 850 364Z`} fill="#38BDF8" />{[0, 1, 2, 3].map((i) => { const u = ((f + i * 5) % 18) / 18; return <circle key={i} cx={828 + (i % 2 ? 1 : -1) * (14 + 70 * u)} cy={YN - Math.sin(u * Math.PI) * 44} r={8} fill="#7DD3FC" opacity={1 - u} />; })}</g></Lop>
        <Pop at={t8} kieu="moc" style={{ left: 610, top: 420, width: 620, height: 416 }}><svg width={620} height={416} style={{ overflow: "visible" }}><path d="M0 0 H620 V392 Q620 416 596 416 H24 Q0 416 0 392Z" fill="#E0F2FE" opacity={0.55} /></svg></Pop>
        <Tai x={962} y={YN - 196 + Math.sin(f / 9) * 5} z={1} o={ti(f, t8 + 3)} them={`rotate(${Math.sin(f / 13) * 3}deg)`} goc0="120px 200px"><div style={{ width: 240, height: 130, borderRadius: 20, background: DO, boxShadow: "inset 0 9px 0 rgba(255,255,255,.25), inset 0 -10px 0 rgba(28,16,8,.16)", textAlign: "center", ...TO(104, "#fff"), lineHeight: "126px" }}>94%</div><svg width={240} height={90} style={{ display: "block", overflow: "visible" }}><rect x={108} y={0} width={24} height={40} fill="#8A5527" /><ellipse cx={120} cy={56} rx={104} ry={26} fill="#fff" /><path d="M16 56 A104 26 0 0 0 60 78 L74 60Z M224 56 A104 26 0 0 1 180 78 L166 60Z M88 80 H152 L144 62 H96Z" fill={ROSE} /></svg></Tai>
        <Lop z={2} o={ti(f, t8 + 3)}><path d={`M616 ${YN} ${Array.from({ length: 25 }, (_, i) => `L${616 + i * 25.3} ${(YN + Math.sin(i * 0.7 + f / 7) * 5).toFixed(1)}`).join(" ")} V806 Q1224 830 1200 830 H640 Q616 830 616 806Z`} fill="#38BDF8" opacity={0.72} /><path d="M610 420 V812 Q610 836 634 836 H1206 Q1230 836 1230 812 V420" fill="none" stroke="#7C93AD" strokeWidth={12} /><path d="M644 450 V760" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} /></Lop>
        <Ng at={t8 + 2} x={1330} size={460} shirt="#44403C" tie mood="happy" moc={[[t9 + 6, "worried"]]} raise={nhac(f, w(b, 9, "khoan") - 4)} />
        <Bong at={w(b, 9, "khoan") + 2} x={1330} y={236} size={76} c={DO}>Khoan!</Bong>
        <Note at={t8} top={862}>số minh hoạ</Note>
      </Phase>
      {/* cổng soát từng cột */}
      <Phase from={t10}>
        <Dau0 at={t10} size={84} base={<>Hỏi <Acc>từng cột một</Acc></>} steps={[[w(b, 10, "vào"), <>Lúc đoán, <Acc>đã có số này chưa?</Acc></>]]} />
        <Ng at={t10} x={1290} y={236} size={470} shirt={EMERALD} look="glasses" moc={[[T[2], "worried"]]} raise={nhac(f, T[2] - 4)} />
        <div style={{ position: "absolute", left: 60, top: 740, opacity: ti(f, t10 - 1) }}><Bang w={1800} di={chay * 11.4} /></div>
        <Pop at={t10} kieu="moc" style={{ left: 730, top: 226, width: 420, height: 524 }}><svg width={420} height={524}><rect x={20} y={60} width={380} height={464} fill="#CFE8FA" /></svg></Pop>
        {["đơn\u00a090\u00a0ngày", "mua\u00a0gần\u00a0nhất", "ngày\u00a0huỷ"].map((n, i) => { const x = 940 + (chay + t10 - T[i]) * 11.4 - 160, qua = f > T[i]; return <Tai key={n} x={x} y={748 - 268} z={1} o={ti(f, t10 - 1)}><div style={{ position: "relative", width: 320, height: 268 }}><svg width={320} height={268}><rect width={320} height={268} rx={18} fill={i === 2 ? "#E8837A" : "#D9A066"} /><path d="M264 0 H302 a18 18 0 0 1 18 18 V250 a18 18 0 0 1 -18 18 H264Z" fill={TOI} opacity={0.14} /><rect width={320} height={18} rx={9} fill="#fff" opacity={0.3} /><rect x={22} y={52} width={276} height={164} rx={14} fill="#FFFDF6" /></svg><div style={{ position: "absolute", left: 30, top: 52, width: 260, height: 164, display: "grid", placeItems: "center", textAlign: "center", ...TO(64) }}><span>{n.split("\u00a0").slice(0, 1)}<br />{n.split("\u00a0").slice(1).join(" ")}</span></div>{qua && <Pop at={T[i] + 4} kieu="xoay" style={{ left: 226, top: -52, zIndex: 3 }}><Tich size={124} ok={i < 2} /></Pop>}</div></Tai>; })}
        <Pop at={t10} kieu="moc" style={{ left: 730, top: 226, width: 420, height: 610, zIndex: 2 }}><svg width={420} height={610} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M0 60 a40 40 0 0 1 40 -40 H380 a40 40 0 0 1 40 40 V610 H372 V120 H48 V610 H0Z" fill="#5B21B6" /><path d="M396 26 a40 40 0 0 1 24 34 V610 H396Z" fill={TOI} opacity={0.2} /><path d="M40 34 H360" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35} />{[EMERALD, EMERALD, "#EF4444"].map((c, i) => <rect key={i} x={48} y={120} width={324} height={404} fill={c} opacity={0.3 * den(i)} />)}</svg><div style={{ position: "absolute", left: 0, top: 34, width: 420, textAlign: "center", ...TO(62, "#fff") }}>soát cột</div></Pop>
        <Dau at={T[2] + 8} x={640} y={420} size={92}>BỎ RA</Dau>
        <Note at={t10} top={862}>tên cột minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Hai túi hồ sơ gộp lại ra cặp sinh đôi · con vẹt · khách bị đóng dấu nhầm · hai cuộn thước dây ---------- */
const TuiHs: React.FC<{ ten: string; c: string }> = ({ ten, c }) => <svg width={640} height={330} style={{ display: "block", overflow: "visible" }}><path d="M0 40 Q0 0 34 0 H220 L262 50 H606 Q640 50 640 84 V296 Q640 330 606 330 H34 Q0 330 0 296Z" fill={c} /><path d="M0 270 H640 V296 Q640 330 606 330 H34 Q0 330 0 296Z" fill={TOI} opacity={0.15} /><path d="M20 24 H200" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} /><text x={320} y={212} textAnchor="middle" style={{ font: `800 116px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{ten}</text></svg>;
const Vet: React.FC<{ size?: number; ha: number }> = ({ size = 400, ha }) => <svg width={size} height={size * 1.3} viewBox="0 0 300 390" style={{ display: "block", overflow: "visible" }}>
  <path d="M120 270 L84 386 L128 372 L150 280Z" fill="#1D4ED8" /><path d="M150 270 L126 388 L164 376 L176 280Z" fill="#EF4444" /><path d="M70 150 Q60 40 156 36 Q236 40 232 140 Q236 250 186 300 Q130 330 96 270 Q74 220 70 150Z" fill="#EF4444" /><path d="M186 44 Q236 66 232 140 Q236 250 186 300 Q160 314 138 306 Q210 220 186 44Z" fill={TOI} opacity={0.12} />
  <path d="M74 160 Q34 230 74 300 Q112 290 134 226 Q142 176 112 150 Q90 142 74 160Z" fill="#1D4ED8" /><path d="M72 168 Q56 220 72 262 Q104 244 120 200 Q122 166 104 156 Q84 150 72 168Z" fill="#FBBF24" /><path d="M66 236 Q88 236 110 214 M62 266 Q86 268 114 244" stroke={TOI} strokeWidth={5} opacity={0.2} fill="none" />
  <path d="M170 70 Q230 70 226 122 Q214 150 178 146 Q150 134 150 104 Q152 78 170 70Z" fill="#fff" /><circle cx={186} cy={98} r={13} fill="#292524" /><circle cx={190} cy={94} r={4.5} fill="#fff" />
  <g transform={`rotate(${ha * 20} 214 138)`}><path d="M206 140 Q236 146 238 166 Q222 172 206 160Z" fill="#292524" /></g><path d="M208 90 Q270 84 272 152 Q272 170 260 182 Q256 150 214 144 Q200 118 208 90Z" fill="#44403C" /><path d="M222 98 Q254 98 262 136" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.45} />
  <path d="M130 40 Q120 10 140 4 Q146 20 156 36 M150 38 Q152 8 172 8 Q170 24 170 40" fill="#FBBF24" /><path d="M130 304 q4 26 20 22 M168 300 q4 26 20 20" stroke="#78716C" strokeWidth={13} strokeLinecap="round" fill="none" /></svg>;
/** thước dây: hộp + dải thước kéo dài L px */
const Thuoc: React.FC<{ L: number; chu?: string }> = ({ L, chu }) => <div style={{ position: "relative", width: 190, height: 170 }}><svg width={190} height={170} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={182} y={66} width={L} height={92} fill="#FDE047" />{L > 20 && <><rect x={182} y={140} width={L} height={18} fill={TOI} opacity={0.12} />{Array.from({ length: Math.floor(L / 29) }, (_, i) => <path key={i} d={`M${182 + (i + 1) * 29} 66 v${(i + 1) % 5 ? 18 : 32}`} stroke="#292524" strokeWidth={4} />)}<rect x={182 + L - 12} y={58} width={14} height={112} rx={4} fill="#94A3B8" /></>}
  <path d="M0 40 Q0 0 40 0 H130 Q190 6 190 70 V170 H26 Q0 170 0 144Z" fill="#EF4444" /><path d="M146 4 Q190 16 190 70 V170 H146Z" fill={TOI} opacity={0.16} /><circle cx={84} cy={84} r={52} fill="#292524" /><circle cx={84} cy={84} r={34} fill="#FDE047" /><path d="M20 34 Q24 16 44 14 H100" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.5} /></svg>{chu && <div style={{ position: "absolute", left: 182 + L / 2 - 300, top: 78, width: 600, textAlign: "center", ...TO(74), lineHeight: "74px", opacity: kep((L - 700) / 300) }}><span style={{ background: "#FDE047", padding: "0 20px" }}>{chu}</span></div>}</div>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), gop = w(b, 1, "Gộp"), lap = w(b, 1, "1.200"), nam = w(b, 2, "nằm"), hoc = w(b, 3, "học"), bi = w(b, 5, "bị");
  const mg = muot(f, gop, gop + 26, 0, 1), dong = w(b, 9, "đồng"), ng = w(b, 9, "nghìn"), keo = muot(f, w(b, 11, "thấy") - 6, w(b, 11, "thấy") + 34, 0, 1450);
  const tui = (d: 1 | -1) => <Tai x={d < 0 ? 100 + 220 * mg : 1180 - 220 * mg} y={0} o={ti(f, 0)}>
    <Ng at={d < 0 ? 3 : 6} x={d < 0 ? 40 : 330} y={300} size={290} shirt={d < 0 ? EMERALD : AMBER} look={d < 0 ? "curly" : "glasses"} />
    <Ng at={d < 0 ? 6 : 9} x={d < 0 ? 330 : 20} y={300} size={290} shirt={ROSE} look="bob" moc={[[lap - 6, "worried"]]} />
    <div style={{ position: "absolute", left: 0, top: DAT0 - 330 }}><TuiHs ten={d < 0 ? "file 1" : "file 2"} c={d < 0 ? SKY : C.acc} /></div></Tai>;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Chỗ thứ hai: <Acc>câu trùng</Acc></>} steps={[[lap - 3, <><Acc c={DO}>1.200 dòng</Acc> bị lặp</>], [t1, <>Gộp <Acc>hai file</Acc> làm một</>]]} />
        {tui(-1)}{tui(1)}
        <Lop z={2} o={ti(f, lap - 2)}><rect x={650} y={258} width={626} height={250} rx={34} fill="none" stroke={DO} strokeWidth={11} strokeDasharray="30 18" strokeDashoffset={-f} /></Lop>
        <Dau at={lap + 8} x={800} y={520} size={92}>TRÙNG</Dau>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Câu đem ra thi…</>} steps={[[hoc - 3, <>Điểm cao, mà là <Acc c={DO}>học vẹt</Acc></>], [nam - 4, <>…<Acc c={DO}>nằm sẵn</Acc> trong sách ôn</>]]} />
        <Pop at={t2} kieu="moc" style={{ left: 110, top: 250, width: 420, height: 586 }}><div style={{ position: "relative", width: 420, height: 586, borderRadius: "18px 18px 0 0", background: "#fff", boxShadow: "0 12px 28px -12px rgba(28,16,8,.45), inset 0 0 0 4px #E7E5E4", textAlign: "center" }}><div style={{ background: C.acc, borderRadius: "18px 18px 0 0", ...TO(76, "#fff"), lineHeight: "116px" }}>Đề thi</div><div style={{ margin: "70px 26px 0", borderRadius: 20, background: `rgba(254,202,202,${ti(f, nam)})`, ...TO(84), lineHeight: "120px" }}>7 × 8 = ?</div>{[0, 1].map((i) => <div key={i} style={{ height: 14, borderRadius: 7, background: "#ECE9E5", margin: "40px 0 0 50px", width: [310, 220][i] }} />)}</div></Pop>
        <Pop at={t2 + 4} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><SachMo x={580} w={840} trai={<div style={{ position: "relative", zIndex: 0 }}><Tinh y={130} q="6 × 7 =" a="42" /><Tinh y={340} q="7 × 8 =" a="56" /></div>} phai={<div><Tinh y={130} q="8 × 4 =" a="32" /><Tinh y={340} q="9 × 6 =" a="54" /></div>} /></Pop>
        <Lop z={3} o={ti(f, nam)}><rect x={618} y={576} width={362} height={104} rx={26} fill="none" stroke={DO} strokeWidth={11} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, nam, nam + 16, 0, 1)} /><path d="M470 556 Q476 640 596 632" fill="none" stroke={DO} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, nam - 2, nam + 14, 0, 1)} /><path d="M566 604 L602 631 L570 664" fill="none" stroke={DO} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={ti(f, nam + 12)} /></Lop>
        <Tai x={1450 + 420 * (1 - muot(f, t3 - 8, t3 + 14, 0, 1))} y={330 - 60 * Math.sin(kep((f - t3 + 8) / 22) * Math.PI)} z={4} o={ti(f, t3 - 8)}><Vet size={350} ha={f > hoc ? Math.abs(Math.sin(f / 3)) : 0} /></Tai>
        <Pop at={t2 + 6} kieu="moc" style={{ left: 1430, top: 690, width: 390, height: 146, zIndex: 3 }}><svg width={390} height={146} style={{ overflow: "visible" }}><path d="M195 16 V140" stroke="#8A5527" strokeWidth={26} /><rect x={20} y={0} width={350} height={28} rx={14} fill="#B7793C" /><path d="M110 146 Q195 110 280 146Z" fill="#8A5527" /></svg></Pop>
        <Bong at={hoc} x={1330} y={222} size={64} duoi="phai">7 × 8 = 56!</Bong>
      </Phase>
      {/* khách vẫn mua mà bị ghi "đã đi" */}
      <Phase from={t4} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Chỗ thứ ba: <Acc>đáp án sai</Acc></>} steps={[[t7, <>…nó học <Acc c={DO}>y như vậy</Acc></>], [t6, <>Máy <Acc c={DO}>đâu biết cãi</Acc></>], [bi - 2, <>…bị đánh dấu là <Acc c={DO}>đã đi</Acc></>], [t5, <>Khách <Acc c={XANH}>vẫn đang mua</Acc></>]]} />
        <Ng at={t4} x={96} size={450} shirt={ROSE} look="long" mood="neutral" moc={[[t5 + 4, "happy"], [bi + 12, "worried"]]} />
        <Pop at={t4 + 3} kieu="moc" style={{ left: 500, top: DAT0 - 442 }}><Gio size={520} items={[{ k: "bim", at: t5 + 2 }, { k: "sua", at: t5 + 10 }]} /></Pop>
        <Dau at={bi} x={548} y={684} size={92} goc={-7}>ĐÃ ĐI</Dau>
        <Ro at={t4 + 5} x={1290} size={490} moc={[[t6, "blank"], [t7, "ok"]]}><Khan size={490} /></Ro>
        <Bong at={w(b, 7, "học")} x={1050} y={226} size={68} duoi="phai">Dạ, khách này đã đi</Bong>
        <Note at={t4} top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t8} to={t11 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Chỗ thứ tư: <Acc>lẫn đơn vị</Acc></>} steps={[[t10, <>Mắt người <Acc c={XANH}>nhìn là hiểu</Acc></>], [t9, <>Cùng <Acc>một đơn hàng</Acc></>]]} />
        <Ng at={t8} x={96} size={450} shirt={SKY} look="glasses" moc={[[t10, "happy"]]} />
        <Pop at={t8 + 2} kieu="moc" style={{ left: 950, top: DAT0 - 326 }}><Icon name="box" size={420} style={{ display: "block", marginTop: -34 }} /></Pop>
        {([[590, "4.200.000", "đồng", dong, -1], [1240, "4.200", "nghìn đồng", ng, 1]] as [number, string, string, number, number][]).map(([x, so, dv, at, d]) => <Pop key={so} at={t8 + 6 + (d > 0 ? 4 : 0)} kieu="treo" style={{ left: x, top: 252, width: 570, height: 230, zIndex: 3 }}><div style={{ transform: `rotate(${d * 2 + Math.sin(f / 16 + d) * 1.2}deg)`, transformOrigin: "50% 0" }}><svg width={570} height={230} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M${d < 0 ? 530 : 40} 112 Q${d < 0 ? 580 : -10} 220 ${d < 0 ? 560 : 10} 300`} stroke="#A3917B" strokeWidth={8} fill="none" /><path d={d < 0 ? "M24 0 H500 L570 112 L500 224 H24 Q0 224 0 200 V24 Q0 0 24 0Z" : "M546 0 H70 L0 112 L70 224 H546 Q570 224 570 200 V24 Q570 0 546 0Z"} fill={d < 0 ? C.acc : "#C2410C"} /><path d={d < 0 ? "M0 170 H534 L500 224 H24 Q0 224 0 200Z" : "M570 170 H36 L70 224 H546 Q570 224 570 200Z"} fill={TOI} opacity={0.15} /><circle cx={d < 0 ? 520 : 50} cy={112} r={17} fill="#fff" /></svg><div style={{ position: "absolute", left: d < 0 ? 4 : 80, top: 14, width: 480, textAlign: "center", ...TO(98, "#fff"), lineHeight: "118px", opacity: ti(f, at - 4) }}>{so}</div><div style={{ position: "absolute", left: d < 0 ? 10 : 80, top: 134, width: 480, textAlign: "center", ...TO(64, "#fff"), lineHeight: "70px" }}>{dv}</div></div></Pop>)}
        <Bong at={t10 + 4} x={120} y={238} size={62} w={440}>Cùng một đơn mà!</Bong>
        <Note at={t8} top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t11}>
        <Dat y={DAT0} />
        <Dau0 at={t11} size={88} base={<>Máy thì thấy <Acc c={DO}>hai số</Acc></>} steps={[[w(b, 11, "cách"), <>…cách nhau <Acc c={DO}>1.000 lần</Acc></>]]} />
        <Pop at={t11} kieu="quet" style={{ left: 100, top: 424, width: 1720, height: 60 }}><div style={{ height: 26, borderRadius: 10, background: "#B7793C", boxShadow: "inset 0 -8px 0 rgba(28,16,8,.18)" }} />{[120, 1540].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 26, width: 26, height: 34, background: "#8A5527" }} />)}</Pop>
        <Pop at={t11 + 1} kieu="moc" style={{ left: 130, top: 254 }}><Thuoc L={Math.max(1.45, keo)} chu="4.200.000" /></Pop>
        <Pop at={t11 + 3} kieu="moc" style={{ left: 130, top: DAT0 - 170 }}><Thuoc L={Math.max(0, keo / 1000)} /></Pop>
        <Tai x={202 + 300 * (1 - muot(f, w(b, 11, "cách") - 4, w(b, 11, "cách") + 14, 0, 1))} y={588} z={4} o={ti(f, w(b, 11, "cách") - 4)}><svg width={270} height={270} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 11, "cách") + 12) }}><circle cx={111} cy={159} r={84} fill="#EAF6FC" /><rect x={27} y={120} width={78} height={78} fill="#B91C1C" style={{ clipPath: "circle(84px at 111px 159px)" }} /><rect x={105} y={122} width={11.6} height={74} fill="#FACC15" /><rect x={116.6} y={112} width={9} height={94} rx={3} fill="#94A3B8" /></svg><div style={{ transform: "translateY(270px) scaleY(-1)", transformOrigin: "0 0" }}><Kinh size={270} /></div></Tai>
        <Chu at={w(b, 11, "cách") + 4} x={520} y={690} w={500} size={112} trai c={DO}>4.200</Chu>
        <Ro at={t11 + 2} x={1330} size={370} moc={[[w(b, 11, "cách"), "blank"]]}><Khan size={370} /></Ro>
        <Note at={t11} top={862}>hai dải thước vẽ đúng tỷ lệ 1.000 lần</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Miếng phô mai "chính xác" trên bẫy · cứu hộ lười ngủ gật · hai cái phao, hai câu hỏi ---------- */
const DI = [27, 53, 92];
const Phao: React.FC<{ size?: number; c?: string; so?: string }> = ({ size = 200, c = "#EF4444", so }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><circle cx={100} cy={100} r={72} fill="none" stroke="#fff" strokeWidth={50} /><circle cx={100} cy={100} r={72} fill="none" stroke={c} strokeWidth={50} strokeDasharray="56.5 56.5" strokeDashoffset={28} /><path d="M100 3 A97 97 0 0 1 100 197 A97 97 0 0 0 176 60Z" fill={TOI} opacity={0.12} /><circle cx={100} cy={100} r={97} fill="none" stroke="#D6D0C8" strokeWidth={3} /><circle cx={100} cy={100} r={47} fill={so ? "#fff" : "none"} stroke="#D6D0C8" strokeWidth={3} />{so && <text x={100} y={128} textAnchor="middle" style={{ font: `800 78px ${DISPLAY}` }} fill={C.ink}>{so}</text>}</svg>;
/** nền biển có bãi cát bên trái */
const Bai: React.FC<{ chan: number; song: number; cat?: number }> = ({ chan, song, cat = 500 }) => <Lop><defs><clipPath id="bai04"><rect x={100} y={214} width={1720} height={622} rx={34} /></clipPath></defs><g clipPath="url(#bai04)"><rect x={100} y={214} width={1720} height={622} fill="#E0F2FE" /><circle cx={1700} cy={300} r={0} fill="#FCD34D" /><rect x={100} y={chan} width={1720} height={440} fill="#38BDF8" />{[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M100 ${chan + 34 + r * 76} ${Array.from({ length: 44 }, (_, i) => `q10 ${i % 2 ? 9 : -9} 40 0`).join(" ")}`} stroke="#fff" strokeWidth={5} opacity={0.28} fill="none" transform={`translate(${Math.sin(song / 22 + r) * 16} 0)`} />)}<path d={`M100 ${chan + 40} Q${cat - 60} ${chan + 60} ${cat} 846 H100Z`} fill="#FDE68A" /><path d={`M100 ${chan + 40} Q${cat - 60} ${chan + 60} ${cat} 846 H${cat + 30} Q${cat - 30} ${chan + 40} 100 ${chan + 12}Z`} fill="#fff" opacity={0.55} /></g></Lop>;
const GheCuu: React.FC = () => <svg width={400} height={330} style={{ display: "block", overflow: "visible" }}><path d="M70 60 L20 326 M330 60 L380 326 M56 150 H344 M40 236 H362" stroke="#C2410C" strokeWidth={24} strokeLinecap="round" /><rect x={10} y={20} width={380} height={52} rx={16} fill="#EA580C" /><rect x={10} y={54} width={380} height={18} rx={9} fill={TOI} opacity={0.18} /><rect x={110} y={100} width={180} height={76} rx={12} fill="#fff" /><path d="M200 112 V164 M174 138 H226" stroke="#EF4444" strokeWidth={18} strokeLinecap="round" /></svg>;
/** hai chữ cùng chỗ, tan vào nhau ở mốc at */
const Hai: React.FC<{ at: number; a: string; b: string }> = ({ at, a, b }) => { const f = useCurrentFrame(), k = ti(f, at); return <span style={{ display: "grid", placeItems: "center" }}><span style={{ gridArea: "1/1", opacity: 1 - k }}>{a}</span><span style={{ gridArea: "1/1", opacity: k }}>{b}</span></span>; };
const Zzz: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => { const f = useCurrentFrame(); return <>{[0, 1, 2].map((i) => { const u = (((f - at) + i * 18) % 54) / 54; return <Tai key={i} x={x + u * 70 + Math.sin(u * 7) * 9} y={y - u * 110} z={4} o={ti(f, at) * Math.min(1, u * 5, (1 - u) * 4)}><div style={TO(46 + u * 36, "#475569")}>z</div></Tai>; })}</>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), ba = w(b, 2, "ba"), o = w(b, 3, "ở");
  const sap = f < t1 + 34 ? 0 : 1 - nay(f, t1 + 34, 7), dem1 = w(b, 9, "bắt"), dem2 = w(b, 10, "trúng"), sang = muot(f, t10 - 6, t10 + 12, 0, 1);
  const Nuoc: React.FC<{ y: number; z?: number }> = ({ y, z }) => <Lop z={z}><path d={`M${470} ${y} ${Array.from({ length: 46 }, (_, i) => `L${470 + i * 30} ${(y + Math.sin(i * 0.8 + f / 9) * 6).toFixed(1)}`).join(" ")} V836 H470Z`} fill="#38BDF8" style={{ clipPath: "url(#bai04n)" }} /></Lop>;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Dọn hết rồi, <Acc c={DO}>vẫn còn bẫy</Acc></>} steps={[[t1, <>Nằm ngay trong chữ <Acc>chính xác</Acc></>]]} />
        <Ro at={0} x={100} size={500} moc={[[t1 + 36, "sad"]]}><Khan size={500} /></Ro>
        <Pop at={2} kieu="moc" style={{ left: 690, top: 620, width: 1130, height: 216 }}><svg width={1130} height={216} style={{ overflow: "visible" }}><path d="M110 90 H1020 L1130 180 H0Z" fill="#D9A066" /><path d="M0 180 H1130 V204 Q1130 216 1118 216 H12 Q0 216 0 204Z" fill="#A9713A" /><path d="M160 118 H900 M90 150 H980" stroke="#8A5527" strokeWidth={5} opacity={0.35} /><rect x={150} y={78} width={760} height={26} rx={13} fill="#64748B" />{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={470 + i * 34} cy={90} rx={15} ry={27} fill="none" stroke="#94A3B8" strokeWidth={11} />)}</svg></Pop>
        {/* thanh bẫy bật xuống */}
        <Lop z={3} o={ti(f, 6)}><g transform={`translate(1240 ${710}) scale(1 ${-1 + 1.19 * sap}) `}><path d="M-380 0 L-330 360 H330 L380 0" stroke="#475569" strokeWidth={24} strokeLinejoin="round" strokeLinecap="round" fill="none" /><path d="M-374 -6 L-326 352" stroke="#fff" strokeWidth={6} opacity={0.4} /></g></Lop>
        <Tai x={945} y={474 - 330 * 0 } z={2} o={ti(f, t1 - 2)} them={`translateX(${900 * (1 - muot(f, t1 - 4, t1 + 16, 0, 1))}px)`}><svg width={590} height={260} style={{ display: "block", overflow: "visible" }}><path d="M0 120 L430 0 Q560 20 590 110 V250 H0Z" fill="#FBBF24" /><path d="M0 120 L430 0 Q560 20 590 110Z" fill="#FDE68A" /><path d="M0 216 H590 V250 H0Z" fill={TOI} opacity={0.13} />{[[340, 58, 26, 13], [470, 74, 34, 15], [236, 90, 20, 9]].map(([x, y, rx, ry]) => <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} fill="#D97706" opacity={0.6} />)}<text x={295} y={208} textAnchor="middle" style={{ font: `800 112px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#7C2D12">chính xác</text></svg></Tai>
      </Phase>
      {/* bãi biển 100 khách, cứu hộ lười */}
      <Phase from={t2} to={t7 - 2}>
        <Bai chan={430} song={f} />
        <Dau0 at={t2} size={84} base={<>100 khách đang bơi</>} steps={[[t6, <>Ba người cần cứu: <Acc c={DO}>sót sạch</Acc></>], [t5, <>Nghe giỏi…</>], [t4, <>Đúng <Acc c={XANH}>97 trên 100</Acc></>], [t3, <>Gặp <Acc>cái máy lười</Acc></>], [ba, <><Acc c={DO}>Ba người</Acc> sắp đi</>]]} />
        {Array.from({ length: 100 }, (_, i) => { const r = Math.floor(i / 20), c = i % 20, xau = DI.includes(i), x = 566 + c * 61 + (r % 2) * 22, y = 492 + r * 69, at = t2 + 2 + c * 0.7 + r * 1.5, k = ti(f, at, 8), nh = Math.sin(f / 10 + i * 1.7) * 4, do1 = xau ? ti(f, ba + DI.indexOf(i) * 4) : 0, xanh = ti(f, o + c * 1.2, 6) * (xau ? 1 - ti(f, t6, 8) : 1), chim = xau ? muot(f, t6 + 10, t7 - 10, 0, 1) : 0; return <Lop key={i} o={k}><g transform={`translate(${x} ${y + nh + (1 - k) * 20}) scale(${1.12 + 0.6 * do1})`}><g style={{ clipPath: "inset(-200px -200px 0 -200px)" }}><g transform={`translate(0 ${chim * 22})`}>{xau && do1 > 0 && <path d={`M17 0 L${28 + Math.sin(f / 3) * 5} ${-30 * do1}`} stroke="#F2C6A4" strokeWidth={9} strokeLinecap="round" />}<circle cx={0} cy={-6} r={19} fill="#F2C6A4" /><path d="M-19.5 -8 A19.5 19.5 0 0 1 19.5 -8Z" fill={pha(f, xau ? ba + DI.indexOf(i) * 4 : 1e9, "#64748B", DO)} /></g><rect x={-40} y={9} width={80} height={24} fill="#38BDF8" /></g><path d="M-26 10 Q0 18 26 10" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.85} /><circle cx={0} cy={-6} r={27} fill="none" stroke="#059669" strokeWidth={6} opacity={xanh} /></g></Lop>; })}
        <Pop at={t2} kieu="moc" style={{ left: 120, top: 510 }}><GheCuu /></Pop>
        <Tai x={320} y={536} o={1} them={`rotate(${-7 * ti(f, t3 + 14)}deg)`}><Ro at={t3} x={-170} y={-326} size={340} c="#A8A29E" moc={[]} /></Tai>
        <Khi den={o + 2}><Zzz at={t3 + 8} x={440} y={330} /></Khi>
        <Bong at={o - 3} x={470} y={236} size={56}>Ở lại hết!</Bong>
        <Pop at={t2 + 3} kieu="treo" style={{ left: 850, top: 240, width: 450, zIndex: 3 }}><BienGo w={450} size={70}><Hai at={t4 - 2} a="100 khách" b="đúng 97/100" /></BienGo></Pop>
        <Pop at={ba} kieu="treo" style={{ left: 1330, top: 240, width: 460, zIndex: 3 }}><div style={{ width: 460, height: 130, borderRadius: 20, background: DO, boxShadow: "inset 0 9px 0 rgba(255,255,255,.25), inset 0 -11px 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", ...TO(64, "#fff") }}><Hai at={t6} a="3 sắp đi" b="cứu được 0/3" /></div></Pop>
        <Note at={t2} top={862}>mỗi cái đầu một khách, mũ đỏ là người sắp đi · số minh hoạ</Note>
      </Phase>
      {/* cúp 97% bị đẩy đi, hai cái phao lăn vào */}
      <Phase from={t7} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Đừng chỉ hỏi <Acc c={DO}>đúng bao nhiêu %</Acc></>} steps={[[t8, <>Hỏi <Acc>hai câu này</Acc></>]]} />
        <Ng at={t7} x={110} size={500} shirt={EMERALD} look="glasses" mood="blank" moc={[[t8, "happy"]]} />
        <Tai x={900 * muot(f, t8 - 8, t8 + 16, 0, 1) ** 2} y={0} o={ti(f, t7) * (1 - ti(f, t8 + 4, 12))}><svg width={600} height={600} style={{ position: "absolute", left: 890, top: 236, overflow: "visible" }}><path d="M110 60 Q-20 70 20 190 Q50 270 150 270 M490 60 Q620 70 580 190 Q550 270 450 270" stroke="#D97706" strokeWidth={34} fill="none" /><path d="M90 0 H510 Q510 330 300 350 Q90 330 90 0Z" fill="#FBBF24" /><path d="M420 0 H510 Q510 330 300 350 Q420 270 420 0Z" fill={TOI} opacity={0.13} /><rect x={74} y={-12} width={452} height={34} rx={17} fill="#FDE68A" /><path d="M264 340 H336 L352 470 H248Z" fill="#D97706" /><rect x={160} y={466} width={280} height={60} rx={12} fill="#92400E" /><rect x={120} y={520} width={360} height={80} rx={14} fill="#78350F" /><path d="M130 50 Q134 190 200 262" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.6} /></svg><div style={{ position: "absolute", left: 890, top: 280, width: 600, textAlign: "center", ...TO(168, "#7C2D12") }}>97%</div><div style={{ position: "absolute", left: 1010, top: 764, width: 360, textAlign: "center", ...TO(48, "#FDE68A") }}>chính xác</div></Tai>
        {[0, 1].map((i) => { const at = t8 - 2 + i * 4, u = muot(f, at, at + 20, 0, 1); return f < at ? null : <Tai key={i} x={2000 - (2000 - 760 - i * 540) * u} y={DAT0 - 474} o={ti(f, at, 4)}><div style={{ transform: `rotate(${(1 - u) * 260}deg)` }}><Phao size={474} so={String(i + 1)} c={i ? SKY : "#EF4444"} /></div></Tai>; })}
      </Phase>
      {/* câu 1: trong 3 người sắp đi · câu 2: trong 10 người gọi tên */}
      <Phase from={t9}>
        <Bai chan={400} song={f} cat={470} />
        <svg width={0} height={0}><defs><clipPath id="bai04n"><path d="M520 0 H1820 V802 Q1820 836 1786 836 H520Z" /></clipPath></defs></svg>
        <Dau0 at={t9} size={84} base={<>Ba người sắp đi, <Acc>bắt được mấy?</Acc></>} steps={[[t10, <>Gọi tên mười người, <Acc>trúng mấy?</Acc></>]]} />
        <Ro at={t9} x={116} y={474} size={350}><Khan size={350} /></Ro>
        <Pop at={dem1 - 4} kieu="treo" style={{ left: 124, top: 236, width: 360 }}><BienGo w={360} h={200} size={150}><span style={{ display: "grid", placeItems: "center", fontVariantNumeric: "tabular-nums" }}><span style={{ gridArea: "1/1", opacity: 1 - ti(f, t10) }}>{Math.min(2, Math.max(0, Math.floor((f - dem1 + 6) / 10)))}/3</span><span style={{ gridArea: "1/1", opacity: ti(f, t10) }}>{Math.min(2, Math.max(0, Math.floor((f - dem2 + 4) / 8)))}/10</span></span></BienGo></Pop>
        {/* câu 1 */}
        {sang < 1 && <div style={{ position: "absolute", inset: 0, opacity: 1 - sang }}>{[0, 1, 2].map((i) => { const cuu = i < 2, at = dem1 - 2 + i * 10, X = 545 + i * 392, nh = Math.sin(f / 12 + i * 2) * 8, u = muot(f, at - 14, at, 0, 1); return <React.Fragment key={i}><Tai x={X} y={nh + (cuu ? 0 : 64 * ti(f, dem1 + 20, 30))}><Ng at={t9 + i * 4} x={0} y={300} size={390} shirt={DO} look={(["short", "bun", "curly"] as const)[i]} mood="worried" moc={cuu ? [[at + 2, "happy"]] : []} raise={cuu ? 0 : nhac(f, t9 + 14)} /></Tai>
          {cuu && <Tai x={X - 25 + (1 - u) * -200} y={nh + 584 - Math.sin(u * Math.PI) * 170} z={2} o={ti(f, at - 14, 4)}><svg width={440} height={150} style={{ overflow: "visible" }}><ellipse cx={220} cy={70} rx={176} ry={46} fill="none" stroke="#fff" strokeWidth={56} /><ellipse cx={220} cy={70} rx={176} ry={46} fill="none" stroke="#EF4444" strokeWidth={56} strokeDasharray="95 95" strokeDashoffset={40} /><path d="M20 92 Q80 146 220 146 Q360 146 420 92" stroke={TOI} strokeWidth={14} opacity={0.12} fill="none" /></svg></Tai>}</React.Fragment>; })}<Nuoc y={690} z={3} /></div>}
        {/* câu 2 */}
        {sang > 0 && <div style={{ position: "absolute", inset: 0, opacity: sang }}>{[0, 1].map((r) => <React.Fragment key={r}>{[0, 1, 2, 3, 4].map((c) => { const i = r * 5 + c, tr = i === 1 || i === 8, at = t10 + 2 + i * 4, X = 548 + c * 250 + r * 16, nh = Math.sin(f / 12 + i) * 5, th = r * 246; return <React.Fragment key={i}><Tai x={X} y={nh}><Ng at={at} x={0} y={246 + th} size={236} shirt={tr ? DO : "#94A3B8"} look={(["bob", "short", "long", "glasses", "curly", "bun", "long", "bob", "bun", "short"] as const)[i]} mood="neutral" moc={[[dem2 + (tr ? (i === 1 ? 4 : 12) : 16), tr ? "happy" : "blank"]]} /></Tai>
          <Tai x={X - 14} y={nh + 424 + th - 60 * (1 - ti(f, at + 2, 8))} z={2 + r * 2} o={ti(f, at + 2, 6)}><svg width={264} height={90} style={{ overflow: "visible" }}><ellipse cx={132} cy={36} rx={108} ry={26} fill="none" stroke="#fff" strokeWidth={34} /><ellipse cx={132} cy={36} rx={108} ry={26} fill="none" stroke={SKY} strokeWidth={34} strokeDasharray="57 57" strokeDashoffset={20} /></svg></Tai>
          {tr && <Pop at={dem2 + (i === 1 ? 4 : 12)} kieu="xoay" style={{ left: X + 168, top: 250 + th, zIndex: 6 }}><Tich size={84} /></Pop>}</React.Fragment>; })}</React.Fragment>)}</div>}
        <Note at={t9} top={862}>số minh hoạ · câu một gọi là recall, câu hai gọi là precision</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const Sql: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ background: "#1C1917", borderRadius: 18, padding: "20px 30px", font: `500 28px/1.5 monospace`, color: "#E7E5E4" }}>{children}</div>;
const Kw: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#C4B5FD" }}>{children}</span>;
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 290, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>không tự dọn sạch giùm bạn</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 430, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em" }}>nhưng <Acc>soi rất nhanh</Acc></Pop></Phase>
      <Phase from={t2} to={t5 - 2}>
        <Pop at={t2} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 40, height: 650, boxSizing: "border-box" }}>
          <Pop at={t2} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Mã đơn nào xuất hiện hơn một lần?</UserBubble></Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 24, border: `1px solid ${C.line}`, borderRadius: 20, padding: "4px 40px" }}>{[["mã đơn", "số lần"], ["DH-10482", "3"], ["DH-10517", "2"], ["DH-10533", "2"]].map(([m, n], i) => <div key={m} style={{ display: "flex", height: i ? 78 : 64, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} ${i ? 40 : 32}px ${FONT}`, color: i ? C.ink : C.ink3 }}><span style={{ width: 560 }}>{m}</span><span style={{ color: i ? C.bad : undefined }}>{n}</span></div>)}</Pop>
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 24 }}><Sql><Kw>SELECT</Kw> ma_don, <Kw>COUNT</Kw>(*) <Kw>AS</Kw> so_lan <Kw>FROM</Kw> don_hang<br /><Kw>GROUP BY</Kw> ma_don <Kw>HAVING</Kw> <span style={{ color: "#FCD34D" }}>COUNT(*) &gt; 1</span></Sql></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={835}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Pop at={t5} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Data Model · Cột ảo"><div style={{ padding: 40, height: 650, boxSizing: "border-box" }}>
          <div style={{ border: `1px solid ${C.line}`, borderRadius: 20, overflow: "hidden", position: "relative" }}>{[["so_tien", "so_tien_dong"], ["4.200.000", "4.200.000"], ["4.200", "4.200.000"], ["850", "850.000"]].map(([a, v], i) => <div key={i} style={{ display: "flex", height: i ? 88 : 80, alignItems: "stretch", borderTop: i ? `1px solid ${C.line}` : undefined, font: i ? `700 42px ${FONT}` : `600 32px monospace` }}><span style={{ width: 590, padding: "0 40px", display: "flex", alignItems: "center", color: i ? (i > 1 ? C.bad : C.ink) : C.ink3 }}>{a}</span><div style={{ flex: 1, background: f >= w(b, 5, "cột") ? C.accSoft : undefined, padding: "0 40px", display: "flex", alignItems: "center", gap: 24 }}><Pop at={i ? w(b, 5, "quy") + i * 4 : w(b, 5, "cột")} style={{ position: "relative", color: C.accInk, display: "flex", alignItems: "center", gap: 20 }}>{v}{!i && <Tag size={26}>cột ảo</Tag>}</Pop></div></div>)}</div>
          <Pop at={w(b, 5, "quy")} style={{ position: "relative", marginTop: 26 }}><Sql><Kw>CASE WHEN</Kw> so_tien &lt; 10000 <Kw>THEN</Kw> so_tien * 1000<br /><Kw>ELSE</Kw> so_tien <Kw>END</Kw></Sql></Pop>
          <Pop at={s(b, 6)} style={{ position: "relative", marginTop: 26 }}><Tag color={C.ok} bg="#ECFDF5" size={38}>bảng gốc vẫn y nguyên</Tag></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={835}>màn hình & số minh hoạ · ngưỡng 10.000 tuỳ shop</Note>
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 330, top: 250 }}><Person size={420} shirt={AMBER} look="bun" mood="neutral" /></Pop>{([["Chị Lan", "đã đi", true], ["Anh Phúc", "đã đi", false], ["Cô Mai", "ở lại", true]] as [string, string, boolean][]).map(([n, l, ok], i) => <Pop key={n} at={t7 + 8 + i * 8} style={{ left: 880, top: 210 + i * 130, width: 760 }}><Card style={{ padding: "0 36px", height: 110, display: "flex", alignItems: "center", justifyContent: "space-between", font: `700 42px ${FONT}` }}><span style={{ width: 260 }}>{n}</span><span style={{ width: 220, color: C.ink3 }}>{l}</span><Pop at={w(b, 7, "phải") + i * 5} style={{ position: "relative", width: 140 }}><Tag color="#fff" bg={ok ? EMERALD : C.bad} size={34}>{ok ? "đúng" : "sai"}</Tag></Pop></Card></Pop>)}<Pop at={w(b, 7, "người")} style={{ left: 880, top: 640, font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>Người hiểu khách <Acc>ngồi xem</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05. Khoan đổi máy, mở sách, soi bốn chỗ, học trò cũ đội mũ tốt nghiệp ---------- */
const BON: [string, string][] = [["lộ đề", "huy"], ["câu trùng", "trung"], ["đáp án", "nhan"], ["đơn vị", "donvi"]];
/** hình nhỏ cho bốn chỗ hư: phong bì hở, hai tờ giống nhau, con dấu, thước dây */
const HinhBon: React.FC<{ i: number }> = ({ i }) => <svg width={230} height={170} viewBox="0 0 230 170" style={{ display: "block", overflow: "visible" }}>
  {i === 0 && <><rect x={50} y={4} width={130} height={100} rx={8} fill="#fff" stroke="#D6D0C8" strokeWidth={4} /><path d="M70 30 H160 M70 52 H140" stroke={C.acc} strokeWidth={9} strokeLinecap="round" /><path d="M20 60 L115 118 L210 60 V152 Q210 164 198 164 H32 Q20 164 20 152Z" fill="#E2B077" /><path d="M20 158 L92 104 M210 158 L138 104" stroke={TOI} strokeWidth={4} opacity={0.18} /></>}
  {i === 1 && [0, 1].map((k) => <g key={k} transform={`translate(${28 + k * 62} ${k * 22})`}><rect width={118} height={140} rx={10} fill={k ? "#FFE4E6" : "#fff"} stroke={ROSE} strokeWidth={5} /><circle cx={36} cy={38} r={16} fill={ROSE} /><path d="M64 32 H98 M64 50 H92 M22 80 H98 M22 104 H80" stroke="#FDA4AF" strokeWidth={9} strokeLinecap="round" /></g>)}
  {i === 2 && <><rect x={30} y={128} width={170} height={34} rx={10} fill="#7C2D12" /><path d="M58 128 L82 88 H148 L172 128Z" fill="#B45309" /><path d="M94 90 Q84 50 96 34 Q115 6 134 34 Q146 50 136 90Z" fill="#D97706" /><path d="M104 40 Q112 26 122 30" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} /></>}
  {i === 3 && <><rect x={106} y={86} width={112} height={56} fill="#FDE047" /><path d="M136 86 v18 M160 86 v18 M184 86 v18" stroke="#292524" strokeWidth={5} /><rect x={208} y={78} width={12} height={74} rx={4} fill="#94A3B8" /><path d="M6 50 Q6 14 42 14 H84 Q130 18 130 70 V156 H24 Q6 156 6 138Z" fill="#EF4444" /><circle cx={66} cy={86} r={36} fill="#292524" /><circle cx={66} cy={86} r={22} fill="#FDE047" /></>}
</svg>;
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t6 = s(b, 6), t7 = s(b, 7), khoan = w(b, 0, "khoan"), dua = w(b, 6, "đứa"), M = [0, 1, 2, 3].map((i) => s(b, 2 + i));
  const LX = [289, 289, 865, 865], LY = [232, 470, 232, 470], di = (V: number[]) => M.slice(1).reduce((a, m, i) => a + (V[i + 1] - V[i]) * muot(f, m - 6, m + 9, 0, 1), V[0]);
  const lui = 170 * muot(f, 8, khoan - 1, 0, 1);
  const o = (i: number) => <div key={i} style={{ position: "absolute", left: 0, top: i % 2 ? 330 : 84, width: 400, height: 240, textAlign: "center" }}><div style={{ position: "absolute", left: 85, top: 0, opacity: 0.35 + 0.65 * ti(f, M[i] - 4) }}><HinhBon i={i} /></div><div style={{ position: "absolute", left: 0, top: 164, width: 400, ...TO(62, C.ink) }}>{BON[i][0]}</div>{f > M[i] + 12 && <Pop at={M[i] + 14} kieu="xoay" style={{ left: 304, top: -6, zIndex: 3 }}><Tich size={92} /></Pop>}</div>;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} x={560} w={1260} />
        <Dau0 at={0} size={88} base={<>Lần tới máy <Acc c={DO}>đoán trật</Acc></>} steps={[[t1, <>Mở <Acc>cuốn sách</Acc> ra trước</>], [khoan, <>Khoan <Acc>đổi máy</Acc></>]]} />
        <div style={{ position: "absolute", left: -80, top: 740, opacity: ti(f, 0) }}><Bang w={640} di={-lui} /></div>
        <Tai x={-lui} y={0}><Ro at={0} x={276} y={750 - 420 * 0.95} size={420} mood="sad" moc={[[t1 + 10, "ok"]]}><Khan size={420} /></Ro></Tai>
        <Pop at={3} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><SachGiai x={570} w={880} mo={muot(f, t1, t1 + 26, 0, 1)} sai={-20} /></Pop>
        <Ng at={2} x={1440} size={380} shirt={EMERALD} look="glasses" moc={[[t1 + 6, "happy"]]} raise={nhac(f, khoan - 5, t1 + 4)} />
        <Khi den={t1 + 6}><Bong at={khoan - 2} x={1390} y={290} size={76} c={DO}>Khoan!</Bong></Khi>
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Có <Acc>lộ đề</Acc> không?</>} steps={[[M[3], <><Acc>Đơn vị</Acc> có lẫn không?</>], [M[2], <><Acc>Đáp án</Acc> đúng chưa?</>], [M[1], <>Có <Acc>câu trùng</Acc> không?</>]]} />
        <SachMo x={100} w={1200} h={620} trai={<>{o(0)}{o(1)}</>} phai={<>{o(2)}{o(3)}</>} />
        <Tai x={di(LX)} y={di(LY)} z={5} o={ti(f, t2 + 3)}><Kinh size={300} /></Tai>
        <Ro at={t2} x={1350} size={470} mood="blank" moc={[[M[3] + 20, "ok"]]}><Khan size={470} /></Ro>
      </Phase>
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<><Acc>Sửa sách</Acc> xong…</>} steps={[[dua, <>…học trò cũ <Acc c={XANH}>đủ giỏi rồi</Acc></>]]} />
        <Pop at={t6} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><SachGiai x={90} w={760} sai={-20} sua={[t6 + 8, t6 + 20]} /></Pop>
        <Ro at={t6 + 2} x={870} size={480} mood="blank" moc={[[dua, "ok"]]}><Khan size={480} /><div style={{ position: "absolute", left: 0, top: -340 * nay(f, dua - 4, 14), opacity: ti(f, dua - 4, 5) }}><Mu size={480} /></div></Ro>
        <Pop at={t6 + 5} kieu="moc" style={{ left: 1420, top: DAT0 - 420, width: 390, height: 420 }}><svg width={390} height={420} style={{ overflow: "visible" }}><rect y={30} width={390} height={390} rx={18} fill="#D9A066" /><path d="M320 30 H372 a18 18 0 0 1 18 18 V402 a18 18 0 0 1 -18 18 H320Z" fill={TOI} opacity={0.14} /><rect y={30} width={390} height={24} rx={12} fill="#fff" opacity={0.3} /><rect x={165} y={30} width={56} height={110} fill="#F6E3C4" /><rect x={36} y={160} width={318} height={190} rx={18} fill="#FFFDF6" /></svg><div style={{ position: "absolute", left: 36, top: 164, width: 318, textAlign: "center", ...TO(74, C.ink), lineHeight: 1.16 }}>máy xịn<br /><span style={{ color: "#8A837D" }}>để dành</span></div></Pop>
        <Bong at={dua + 16} x={1230} y={226} size={72} c={EMERALD}>7 × 8 = 56!</Bong>
        <GiayMau tu={w(b, 6, "đủ")} tat={t7 - 22} n={30} />
      </Phase>
      <Phase from={t7}><OutroCard at={t7} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Sách giải" },
  "02": { S: B02, tag: "Lộ đề" },
  "03": { S: B03, tag: "Bốn chỗ hư" },
  "04": { S: B04, tag: "Bẫy chữ chính xác" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_MOHINH = LV.total;
export const LongMoHinh = LV.Video;
