import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Big, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/churn-prediction/timings.json";
import BJ from "../../videos/churn-prediction/beats.json";
import { Moc } from "./mem";

/* BẢN DÀI "Churn prediction" (slug churn-prediction). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Chị Hà và mọi con số là minh hoạ. Hình xuyên suốt: nhịp mua vẽ như điện tâm đồ.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "churn-prediction");
([["một trăm hai mươi", "120"], ["sáu mươi hai", "62"], ["sáu mươi", "60"], ["bốn mươi bảy", "47"], ["ba mươi tám", "38"], ["hai mươi", "20"], ["ba mươi", "30"], ["một phẩy ba", "1,3"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const YELLOW = "#EAB308";

/* ---- Chuông ---- */
const Bell: React.FC<{ size?: number; ring?: boolean; c?: string }> = ({ size = 300, ring, c = AMBER }) => {
  const f = useCurrentFrame();
  const a = ring ? Math.sin(f * 0.75) * 13 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible", display: "block" }}>
      {ring && [0, 1].map((i) => <g key={i} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" opacity={0.35 + 0.35 * Math.sin(f / 3 + i)}><path d={`M${26 - i * 20} ${50 - i * 8} Q${10 - i * 22} 86 ${26 - i * 20} ${120 + i * 8}`} /><path d={`M${174 + i * 20} ${50 - i * 8} Q${190 + i * 22} 86 ${174 + i * 20} ${120 + i * 8}`} /></g>)}
      <g transform={`rotate(${a} 100 24)`}><circle cx={100} cy={24} r={11} fill="none" stroke="#92400E" strokeWidth={8} /><circle cx={100 + a * 0.6} cy={164} r={15} fill="#92400E" /><path d="M100 34 C62 34 52 66 50 100 C49 124 42 134 32 148 H168 C158 134 151 124 150 100 C148 66 138 34 100 34 Z" fill={c} /><path d="M100 34 C62 34 52 66 50 100 C49 124 42 134 32 148 H60 C70 120 64 60 100 34 Z" fill="#fff" opacity={0.22} /><rect x={26} y={146} width={148} height={13} rx={6} fill="#B45309" /></g>
    </svg>
  );
};
const Cat: React.FC<{ size?: number }> = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" style={{ display: "block", overflow: "visible" }}>
    <path d="M24 26 L36 4 L54 20 Z M96 26 L84 4 L66 20 Z" fill="#F59E0B" /><path d="M31 21 L37 11 L46 19 Z M89 21 L83 11 L74 19 Z" fill="#FBCFE8" />
    <ellipse cx={60} cy={92} rx={36} ry={26} fill="#F59E0B" /><circle cx={60} cy={46} r={37} fill="#FBBF24" /><path d="M60 10 v14 M46 13 l4 12 M74 13 l-4 12" stroke="#D97706" strokeWidth={5} strokeLinecap="round" />
    <ellipse cx={46} cy={44} rx={5} ry={6.5} fill="#1C1917" /><ellipse cx={74} cy={44} rx={5} ry={6.5} fill="#1C1917" /><circle cx={48} cy={42} r={1.8} fill="#fff" /><circle cx={76} cy={42} r={1.8} fill="#fff" />
    <path d="M56 55 h8 l-4 5 Z" fill="#F472B6" /><path d="M60 60 q-5 7 -11 3 M60 60 q5 7 11 3" fill="none" stroke="#92400E" strokeWidth={2.6} strokeLinecap="round" /><path d="M28 54 h-16 M29 60 l-15 5 M92 54 h16 M91 60 l15 5" stroke="#92400E" strokeWidth={2.2} strokeLinecap="round" />
  </svg>
);

/* ---- Điện tâm đồ nhịp mua: mỗi lần mua là một nhịp ---- */
const BUY = [0, 30, 60, 90, 128, 175];
const PX = 5.9;
const Ecg: React.FC<{ upto: number; now?: number; H?: number; gaps?: boolean }> = ({ upto, now, H = 300, gaps = true }) => {
  const W = 252 * PX, y0 = H * 0.62;
  let d = `M0 ${y0}`;
  BUY.forEach((b, i) => { const x = b * PX + 40, a = i < 4 ? 130 : i === 4 ? 104 : 78; d += ` L${x - 18} ${y0} L${x - 9} ${y0 + 20} L${x} ${y0 - a} L${x + 11} ${y0 + 30} L${x + 20} ${y0}`; });
  d += ` L${W} ${y0}`;
  const id = React.useId().replace(/:/g, "");
  return (
    <svg width={W + 60} height={H + 70} style={{ overflow: "visible", display: "block" }}>
      <defs><clipPath id={id}><rect x={-10} y={-20} width={upto * PX + 40 + 24} height={H + 60} /></clipPath></defs>
      <rect x={0} y={0} width={W} height={H} rx={24} fill="#fff" stroke={C.line} strokeWidth={3} />
      {Array.from({ length: 24 }, (_, i) => <line key={i} x1={i * 62 + 30} x2={i * 62 + 30} y1={8} y2={H - 8} stroke="#F5F5F4" strokeWidth={2} />)}
      <g clipPath={`url(#${id})`}><path d={d} fill="none" stroke={C.acc} strokeWidth={6} strokeLinejoin="round" /></g>
      <circle cx={Math.min(upto * PX + 64, W)} cy={y0} r={11} fill={C.acc} />
      {gaps && BUY.slice(1).map((b, i) => upto >= b ? <text key={b} x={((b + BUY[i]) / 2) * PX + 40} y={H + 44} textAnchor="middle" style={{ font: `800 38px ${DISPLAY}` }} fill={i < 3 ? C.ink3 : i === 3 ? "#A16207" : C.bad}>{b - BUY[i]}</text> : null)}
      {now !== undefined && now > 0 && <g><line x1={175 * PX + 64} x2={175 * PX + 64 + now * PX} y1={y0} y2={y0} stroke={C.bad} strokeWidth={8} strokeDasharray="4 14" strokeLinecap="round" /><text x={175 * PX + 64 + (now * PX) / 2} y={H + 44} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}` }} fill={C.bad}>{Math.round(now)}</text></g>}
    </svg>
  );
};

/* ---------- 00. Danh sách người đã đi ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 230, top: 190, width: 760 }}><Card style={{ padding: 44, height: 590, boxSizing: "border-box" }}><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Báo cáo cuối tháng</div><div style={{ font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em", marginTop: 10 }}>120 khách</div><div style={{ font: `600 38px ${FONT}`, color: C.bad }}>6 tháng không mua</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>{Array.from({ length: 30 }, (_, i) => <svg key={i} width={54} height={54} viewBox="0 0 54 54" opacity={lerp(f, s(b, 3) + i * 0.6, s(b, 3) + 10 + i * 0.6, 1, 0.22)}><circle cx={27} cy={17} r={12} fill="#A8A29E" /><path d="M5 50 C5 32 49 32 49 50 Z" fill="#A8A29E" /></svg>)}</div></Card></Pop>
        <Pop at={s(b, 1)} style={{ left: 1130, top: 290 }}><Person size={360} shirt={EMERALD} look="bob" mood={f >= s(b, 2) ? "worried" : "neutral"} /></Pop>
        <Pop at={s(b, 3)} style={{ left: 1080, top: 700, width: 460, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={38}>họ đi từ lâu rồi</Tag></Pop>
        <Note left={230} top={820} />
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 5) - 6} style={{ left: 330, top: 270 }}><Bell size={430} ring={f >= w(b, 5, "kêu")} /></Pop>
        <Pop at={s(b, 4)} style={{ left: 930, top: 270, font: `700 48px ${FONT}`, color: C.ink3 }}><Strike at={s(b, 4, 1.4)}>danh sách người đã đi</Strike></Pop>
        <Pop at={w(b, 5, "kêu")} style={{ left: 930, top: 370, width: 860, font: `800 76px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>Kêu lúc họ <Acc>mới dợm bước</Acc></Pop>
        <Pop at={w(b, 6, "churn")} style={{ left: 930, top: 610 }}><Tag size={44}>churn prediction</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Họ thưa dần ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t2 = s(b, 2), a3 = s(b, 3), a4 = s(b, 4);
  const up = f < a3 ? lerp(f, w(b, 2, "đều"), a3 - 6, 0, 90) : f < a4 ? lerp(f, a3, a3 + 30, 90, 128) : lerp(f, a4, a4 + 30, 128, 175);
  const fade = lerp(f, 6, t2 - 4, 1, 0.12);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Big at={0} top={280} size={100}>Khách hiếm khi đi <Strike at={24}>cái rụp</Strike></Big>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 470, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em" }}>{"Họ thưa dần".split("").map((ch, i) => <span key={i} style={{ marginRight: i * i * 0.75, opacity: 1 - (i / 11) * (1 - fade) }}>{ch === " " ? "\u00a0" : ch}</span>)}</Pop>
      </Phase>
      <Phase from={t2} to={s(b, 7) - 2}>
        <Pop at={t2} style={{ left: 200, top: 130, display: "flex", alignItems: "flex-end", gap: 24 }}><Person size={200} shirt={ROSE} look="long" mood={f >= a4 ? "neutral" : "happy"} /><Pop at={w(b, 2, "mèo")} style={{ position: "relative" }}><Cat size={130} /></Pop><div style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em", marginBottom: 60, marginLeft: 10 }}>Chị Hà<div style={{ font: `600 32px ${FONT}`, color: C.ink3, letterSpacing: 0 }}>30 ngày mua một lần</div></div></Pop>
        <Pop at={w(b, 2, "đều")} style={{ left: 200, top: 370 }}><Ecg upto={up} /></Pop>
        <Pop at={s(b, 5)} style={{ left: 200, top: 770 }}><Tag color="#92400E" bg="#FEF3C7" size={34}>đơn nhỏ lại</Tag></Pop>
        <Pop at={s(b, 6)} style={{ left: 450, top: 770 }}><Tag color="#92400E" bg="#FEF3C7" size={34}>không mở tin nhắn</Tag></Pop>
        <Note left={1330} top={790}>ngày giữa hai lần mua · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={130} size={48}><Swap at={s(b, 7)} base={"Từng chuyện một thì chẳng có gì"} steps={[[s(b, 8), <>Gộp lại: <Acc c={C.bad}>một con dốc</Acc></>]]} /></Mid>
        <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M260 330 C700 340 1000 460 1660 760 H260 Z" fill="#FEE2E2" opacity={lerp(f, s(b, 8), s(b, 8) + 16, 0, 1)} />
          <path d="M260 330 C700 340 1000 460 1660 760" fill="none" stroke={C.bad} strokeWidth={9} strokeLinecap="round" strokeDasharray={1520} strokeDashoffset={lerp(f, s(b, 8), s(b, 8) + 26, 1520, 0)} />
        </svg>
        {([["trễ 8 ngày", 330, 218], ["trễ 17 ngày", 690, 262], ["đơn nhỏ lại", 1050, 372], ["bỏ qua tin nhắn", 1380, 518]] as [string, number, number][]).map(([t, x, y], i) => <Pop key={t} at={s(b, 7) + 6 + i * 6} style={{ left: x, top: y }}><div style={{ background: "#fff", border: `2px solid ${C.line}`, borderRadius: 18, padding: "18px 28px", font: `700 34px ${FONT}` }}>{t}</div></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 02. Đặt chuông theo nhịp ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t5 = s(b, 5), val = lerp(f, s(b, 6), s(b, 6, 2.2), 0, 62), X = (r: number) => 260 + r * 540;
  const band: [number, number, string, string, number][] = [[0, 1.3, EMERALD, "xanh", w(b, 2, "xanh")], [1.3, 2, YELLOW, "vàng", w(b, 3, "vàng")], [2, 2.6, C.bad, "đỏ", w(b, 4, "đỏ")]];
  return (
    <>
      <Phase from={0} to={s(b, 9) - 2}>
        <Mid at={0} top={120} size={50}><Swap at={0} base={<>Đặt chuông theo <Acc>nhịp của chính họ</Acc></>} steps={[[t5, <>Chị Hà: nhịp <Acc>30 ngày</Acc></>]]} /></Mid>
        <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0 }}>
          {band.map(([a, z, c, t, at], i) => { const k = lerp(f, at, at + 12, 0, 1); return <g key={t}><rect x={X(a) + (i ? 4 : 0)} y={430} width={X(z) - X(a) - 4} height={110} rx={20} fill={c} opacity={0.16 + 0.84 * k} /><text x={(X(a) + X(z)) / 2} y={502} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}` }} fill="#fff" opacity={k}>{t}</text></g>; })}
          {([[1, "nhịp quen", 0], [1.3, "1,3 lần", w(b, 2, "1,3")], [2, "2 lần", w(b, 3, "hai")]] as [number, string, number][]).map(([r, t, at]) => <g key={t} opacity={lerp(f, at, at + 10, 0, 1)}><line x1={X(r)} x2={X(r)} y1={550} y2={584} stroke={C.ink2} strokeWidth={5} /><text x={X(r)} y={628} textAnchor={r === 1 ? "end" : "middle"} style={{ font: `700 32px ${FONT}` }} fill={C.ink2}>{f >= t5 ? `${Math.round(r * 30)} ngày` : t}</text></g>)}
          <Moc tu={s(b, 6)}><g transform={`translate(${X(val / 30)} 0)`}><path d="M0 420 L-26 376 H26 Z" fill={C.ink} /><rect x={-108} y={286} width={216} height={92} rx={22} fill={C.ink} /><text x={0} y={350} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}` }} fill="#fff">{Math.round(val)} ngày</text></g></Moc>
        </svg>
        <Pop at={s(b, 7)} style={{ left: 1500, top: 620 }}><Bell size={210} ring c={C.bad} /></Pop>
        <Pop at={s(b, 7)} style={{ left: 260, top: 700 }}><Tag color={C.bad} bg="#FEF2F2" size={42}>62 : 30 = hơn 2 lần</Tag></Pop>
        <Note left={260} top={820}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 9)}>
        <Mid at={s(b, 9)} top={120} size={48}><Swap at={s(b, 9)} base={<><Strike at={s(b, 9, 0.8)}>Máy học</Strike> &nbsp;Một phép chia</>} steps={[[s(b, 11), <>1,3 và 2: <Acc>chỉ để bắt đầu</Acc></>]]} /></Mid>
        <Pop at={s(b, 10)} style={{ left: 260, top: 240, width: 1400 }}><Card style={{ padding: "10px 44px 20px" }}>
          {[["Khách", "Im bao lâu", "Nhịp quen", "Chia ra"], ["Chị Hà", "62 ngày", "30", "2,1"], ["Anh Bình", "26 ngày", "28", "0,9"], ["Chị Oanh", "33 ngày", "21", "1,6"], ["Anh Lộc", "95 ngày", "90", "1,1"]].map((r, i) => { const v = parseFloat(r[3].replace(",", ".")), c = v > 2 ? C.bad : v > 1.3 ? YELLOW : EMERALD, at = i ? w(b, 10, "chia") + i * 4 : 0; return <div key={i} style={{ display: "flex", alignItems: "center", height: i ? 92 : 80, borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} ${i ? 38 : 32}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((x, j) => <span key={j} style={{ flex: 1, textAlign: j ? "right" : "left" }}>{i && j === 3 ? <span style={{ background: c, color: "#fff", padding: "8px 26px", borderRadius: 40, opacity: lerp(f, at, at + 8, 0, 1) }}>{x}</span> : x}</span>)}</div>; })}</Card></Pop>
        <Pop at={s(b, 12)} style={{ left: 0, right: 0, top: 780, textAlign: "center" }}><Tag size={38}>dùng rồi chỉnh theo shop mình</Tag></Pop>
        <Note left={260} top={730}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Đừng mượn ngưỡng ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={120} size={50}><Swap at={0} base={<>Đừng mượn <Acc c={C.bad}>ngưỡng của người khác</Acc></>} steps={[[s(b, 1), <>Cùng im <Acc>60 ngày</Acc></>]]} /></Mid>
        <Pop at={s(b, 2)} style={{ left: 200, top: 240, width: 730 }}><Card style={{ padding: 40, height: 540, boxSizing: "border-box", textAlign: "center", border: f >= w(b, 2, "đi") ? `4px solid ${C.bad}` : undefined }}><Icon name="cup" size={200} color={AMBER} /><div style={{ font: `800 46px ${DISPLAY}`, marginTop: 18 }}>Quán cà phê</div><div style={{ font: `600 32px ${FONT}`, color: C.ink3, marginTop: 6 }}>sáng nào cũng ghé</div><Pop at={w(b, 2, "đi")} style={{ position: "relative", marginTop: 34 }}><Tag color="#fff" bg={C.bad} size={44}>đi hẳn rồi</Tag></Pop></Card></Pop>
        <Pop at={s(b, 3)} style={{ left: 990, top: 240, width: 730 }}><Card style={{ padding: 40, height: 540, boxSizing: "border-box", textAlign: "center", border: f >= w(b, 3, "hoàn") ? `4px solid ${EMERALD}` : undefined }}>
          <svg width={290} height={200} viewBox="0 0 290 200"><rect x={40} y={30} width={210} height={100} rx={30} fill="#0EA5E9" /><rect x={10} y={76} width={60} height={86} rx={24} fill="#0284C7" /><rect x={220} y={76} width={60} height={86} rx={24} fill="#0284C7" /><rect x={62} y={100} width={82} height={50} rx={14} fill="#38BDF8" /><rect x={148} y={100} width={82} height={50} rx={14} fill="#38BDF8" /><rect x={50} y={142} width={190} height={26} rx={8} fill="#0369A1" /><path d="M36 162 v22 M254 162 v22" stroke="#78350F" strokeWidth={12} strokeLinecap="round" /></svg>
          <div style={{ font: `800 46px ${DISPLAY}`, marginTop: 18 }}>Tiệm nội thất</div><div style={{ font: `600 32px ${FONT}`, color: C.ink3, marginTop: 6 }}>vài năm mua một lần</div><Pop at={w(b, 3, "hoàn")} style={{ position: "relative", marginTop: 34 }}><Tag color="#fff" bg={EMERALD} size={44}>bình thường</Tag></Pop></Card></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={250} size={46} color={C.ink3}>Chốt trước khi đo</Mid>
        <Big at={w(b, 4, "với")} top={370} size={92}>Với shop mình,<br />thế nào là <Acc>“rời”?</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 04. Làm gì với danh sách đỏ ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6);
  const rows: [string, string, string, "phoneLive" | "doc" | "scissors", number, number][] = [["Mua đều, chi nhiều", "gọi điện hỏi thăm", EMERALD, "phoneLive", s(b, 1), w(b, 1, "gọi")], ["Khách nhỏ", "tin nhắn tự động", SKY, "doc", s(b, 2), w(b, 2, "tin")], ["Săn mã một lần", "để họ đi", "#A8A29E", "scissors", s(b, 3), w(b, 3, "để")]];
  const Voucher = <svg width={420} height={220} viewBox="0 0 420 220"><path d="M10 20 H410 V84 A26 26 0 0 0 410 136 V200 H10 V136 A26 26 0 0 0 10 84 Z" fill={ROSE} /><path d="M130 30 V190" stroke="#fff" strokeWidth={5} strokeDasharray="12 10" /><text x={270} y={135} textAnchor="middle" style={{ font: `800 80px ${DISPLAY}` }} fill="#fff">−20%</text><circle cx={70} cy={110} r={26} fill="#fff" opacity={0.85} /></svg>;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={120} size={48}>Có danh sách đỏ rồi, <Acc>đừng nhắn hết một lượt</Acc></Mid>
        {rows.map(([a, t, c, ic, at, a2], i) => <Pop key={a} at={at} style={{ left: 240, top: 250 + i * 185, width: 1440 }}><Card style={{ height: 160, boxSizing: "border-box", padding: "0 50px", display: "flex", alignItems: "center", gap: 40 }}><Icon name={ic} size={96} color={c} /><span style={{ font: `700 42px ${FONT}`, flex: 1 }}>{a}</span><Pop at={a2} style={{ position: "relative" }}><Tag color="#fff" bg={c} size={40}>{t}</Tag></Pop></Card></Pop>)}
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Pop at={t4} style={{ left: 280, top: 300 }}><div style={{ transform: `translateX(${lerp(f, s(b, 5), s(b, 5) + 24, 0, 300)}px) rotate(-6deg)` }}>{Voucher}</div></Pop>
        <Pop at={s(b, 5)} style={{ left: 1050, top: 250 }}><Person size={330} shirt={SKY} look="curly" mood="happy" /></Pop>
        <Pop at={s(b, 5) + 8} style={{ left: 1390, top: 270 }}><div style={{ background: "#fff", border: `2px solid ${C.line}`, borderRadius: 26, padding: "20px 30px", font: `700 36px ${FONT}` }}>“Tôi có định đi đâu đâu?”</div></Pop>
        <Pop at={w(b, 5, "mất")} style={{ left: 420, top: 660 }}><Tag color={C.bad} bg="#FEF2F2" size={42}>mất tiền</Tag></Pop>
        <Pop at={w(b, 5, "dạy")} style={{ left: 720, top: 660 }}><Tag color={C.bad} bg="#FEF2F2" size={42}>dạy họ ngồi chờ giảm giá</Tag></Pop>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={120} size={48}>Giữ khách <Acc>có ăn thua không?</Acc></Mid>
        {([["Có nhắn", 80, 18, C.acc, t6 + 10], ["Chừa lại, không nhắn", 20, 2, "#A8A29E", w(b, 6, "chừa")]] as [string, number, number, string, number][]).map(([t, n, back, c, at], i) => (
          <Pop key={t} at={at} style={{ left: i ? 1090 : 230, top: 240, width: i ? 600 : 800 }}><Card style={{ padding: 40, height: 520, boxSizing: "border-box" }}><div style={{ font: `700 38px ${FONT}` }}>{t}</div><div style={{ font: `600 28px ${FONT}`, color: C.ink3, marginTop: 4 }}>{n} khách</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20, height: 250, alignContent: "flex-start", width: i ? 340 : 720 }}>{Array.from({ length: n }, (_, q) => { const hit = f >= s(b, 7) + 6 && q < back; return <svg key={q} width={37} height={42} viewBox="0 0 40 44"><circle cx={20} cy={13} r={10} fill={hit ? EMERALD : "#D6D3D1"} /><path d="M3 42 C3 26 37 26 37 42 Z" fill={hit ? EMERALD : "#D6D3D1"} /></svg>; })}</div>
            <Pop at={s(b, 7) + 10} style={{ position: "relative", marginTop: 14 }}><span style={{ font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em", color: c === C.acc ? "#047857" : C.ink2 }}>{((back / n) * 100).toFixed(1).replace(".0", "").replace(".", ",")}%</span><span style={{ font: `600 32px ${FONT}`, color: C.ink3, marginLeft: 18 }}>quay lại</span></Pop></Card></Pop>
        ))}
        <Note left={230} top={810}>số minh hoạ · nhóm càng đông, so càng chắc</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const cmd = "/churn-risk khách hàng, ngày mua", n = Math.floor(lerp(f, w(b, 1, "churn"), w(b, 1, "churn") + 50, 0, cmd.length));
  const sorted = f >= w(b, 3, "xếp") + 10;
  const R: [string, string, string, string][] = [["Chị Hà", "30 ngày", "62 ngày", "1,2 triệu"], ["Anh Quân", "14 ngày", "41 ngày", "4,8 triệu"], ["Chị Liên", "21 ngày", "55 ngày", "2,6 triệu"], ["Anh Đạt", "45 ngày", "97 ngày", "0,9 triệu"]];
  const order = sorted ? [2, 0, 1, 3] : [0, 1, 2, 3];
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}><Pop at={2} style={{ left: 0, right: 0, top: 360, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={120} /></Pop></Phase>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Pop at={s(b, 1)} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 670, boxSizing: "border-box" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble><span style={{ fontWeight: 700 }}>{cmd.slice(0, n)}</span>{n < cmd.length && <span style={{ color: C.acc }}>|</span>}</UserBubble></div>
          <Pop at={s(b, 2)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "8px 34px 14px" }}>
            <div style={{ display: "flex", height: 62, alignItems: "center", font: `600 27px ${FONT}`, color: C.ink3 }}>{["Khách", "Nhịp quen", "Đang im", "Đang treo"].map((h, j) => <span key={h} style={{ flex: 1, textAlign: j ? "right" : "left" }}>{h}</span>)}</div>
            <div style={{ position: "relative", height: 4 * 76 }}>{R.map((r, i) => <div key={r[0]} style={{ position: "absolute", left: 0, right: 0, top: order[i] * 76, height: 76, display: "flex", alignItems: "center", borderTop: `1px solid ${C.line}`, font: `700 33px ${FONT}`, opacity: lerp(f, s(b, 2) + 10 + i * 6, s(b, 2) + 18 + i * 6, 0, 1) }}>{r.map((x, j) => <span key={j} style={{ flex: 1, textAlign: j ? "right" : "left", color: j === 2 ? C.bad : j === 3 && f >= w(b, 2, "kèm") ? C.accInk : j === 1 ? C.ink3 : C.ink }}>{x}</span>)}</div>)}</div>
          </Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 24, display: "flex", justifyContent: "flex-end" }}><UserBubble>Xếp theo giá trị, lấy 20 người đầu</UserBubble></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={840}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)}>
        <Big at={s(b, 4)} top={210} size={84}>Máy lập danh sách</Big>
        <Pop at={s(b, 5)} style={{ left: 330, top: 370 }}><Person size={360} shirt={EMERALD} look="bob" mood="happy" /></Pop>
        <Pop at={s(b, 5) + 6} style={{ left: 750, top: 450 }}><div style={{ background: C.accSoft, color: C.accInk, borderRadius: 30, padding: "28px 40px", whiteSpace: "nowrap", font: `700 46px ${FONT}` }}>“Mèo nhà chị dạo này ăn khoẻ không?”</div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 200, top: 190 }}><Ecg upto={lerp(f, 0, s(b, 1, 1), 60, 175)} now={lerp(f, s(b, 1, 1), s(b, 2), 0, 62)} gaps={false} /></Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 580, textAlign: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }}>Ai đang trễ <Acc c={C.bad}>gấp đôi nhịp</Acc> của chính họ?</Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 710, textAlign: "center" }}><Tag color="#fff" bg={EMERALD} size={44}>gọi cho người đầu tiên</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}><OutroCard at={s(b, 4)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Họ thưa dần" },
  "02": { S: B02, tag: "Luật nhịp mua" },
  "03": { S: B03, tag: "Thế nào là rời" },
  "04": { S: B04, tag: "Giữ ai, giữ thế nào" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CHURN = LV.total;
export const LongChurn = LV.Video;
