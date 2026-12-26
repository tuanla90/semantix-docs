import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Title, Acc, Tag, Swap, muot, swing,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, Note,
} from "./longkit";
import { Icon, Person, Coin } from "./illus";
import { Dat, Dau, Sach, Ten, Thung } from "./vat";
import { Khi, pha, Tan, ti } from "./mem";
import TJ from "../../videos/pareto-80-20/timings.json";
import BJ from "../../videos/pareto-80-20/beats.json";

/* BẢN DÀI "Pareto 80/20" (slug pareto-80-20). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Shop mỹ phẩm là tình huống minh hoạ, mọi con số là minh hoạ. Beat 04b: vi/ai-chat/skills-overview.md
   (/pareto-contribution: chiều phân tích + metric giá trị) + vi/studio/metrics.md (Metric định nghĩa một lần). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "pareto-80-20");

/** biểu đồ Pareto: cột giảm dần + đường tích luỹ + vạch 80% */
const REV = [38, 24, 12, 6, 4, 3, 3, 2, 2, 2, 1, 1, 1, 0.5, 0.5]; // 4/15 mã chạm 80%
const ParetoChart: React.FC<{ vals: number[]; at: number; W?: number; H?: number; head?: number; color?: string; tail?: string; labels?: string[]; line80At?: number }> =
  ({ vals, at, W = 1000, H = 420, head = 3, color = C.acc, tail = "#DDD6FE", labels, line80At }) => {
  const f = useCurrentFrame();
  const tot = vals.reduce((a, b) => a + b, 0);
  const bw = W / vals.length, max = vals[0];
  const y = (p: number) => H - 30 - p * (H - 60);
  let cum = 0;
  const pts = vals.map((v, i) => { cum += v; return [i * bw + bw / 2, y(cum / tot)]; });
  const nLine = lerp(f, at + vals.length * 2, at + vals.length * 2 + 30, 0, vals.length);
  return (
    <svg width={W + 90} height={H + (labels ? 60 : 10)} style={{ overflow: "visible" }}>
      <line x1={0} y1={H - 30} x2={W} y2={H - 30} stroke={C.line} strokeWidth={2} />
      {vals.map((v, i) => {
        const k = lerp(f, at + i * 2, at + i * 2 + 10, 0, 1);
        const h = (v / max) * (H - 90) * k;
        return <rect key={i} x={i * bw + bw * 0.14} y={H - 30 - h} width={bw * 0.72} height={h} rx={4} fill={i < head ? color : tail} />;
      })}
      {labels && labels.map((l, i) => <text key={l} x={i * bw + bw / 2} y={H} textAnchor="middle" style={{ font: `600 20px ${FONT}`, fill: C.ink2 }}>{l}</text>)}
      {line80At !== undefined && f >= line80At && <>
        <line x1={0} y1={y(0.8)} x2={W} y2={y(0.8)} stroke={EMERALD} strokeWidth={3} strokeDasharray="10 8" opacity={lerp(f, line80At, line80At + 10, 0, 1)} />
        <text x={W + 14} y={y(0.8) + 8} style={{ font: `800 26px ${FONT}`, fill: EMERALD }}>80%</text>
      </>}
      <polyline points={pts.slice(0, Math.ceil(nLine)).map((p) => p.join(",")).join(" ")} fill="none" stroke={EMERALD} strokeWidth={5} strokeLinejoin="round" />
      {pts.slice(0, Math.ceil(nLine)).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={EMERALD} />)}
    </svg>
  );
};

/* ---------- đồ dùng riêng của bài ---------- */
/** nội dung mờ dần rồi tắt hẳn ở mốc den */
const An: React.FC<{ den: number; dai?: number; children: React.ReactNode }> = ({ den, dai = 12, children }) => { const f = useCurrentFrame(); return f > den ? null : <div style={{ opacity: muot(f, den - dai, den, 1, 0) }}>{children}</div>; };
/** chữ trong cảnh: x là tâm (hoặc mép trái nếu trai) */
const Chu: React.FC<{ at: number; x: number; y: number; w?: number; size?: number; c?: string; dam?: number; trai?: boolean; children: React.ReactNode }> = ({ at, x, y, w: W = 700, size = 48, c = C.ink, dam = 800, trai, children }) => <Pop at={at} style={{ left: trai ? x : x - W / 2, top: y, width: W, textAlign: trai ? "left" : "center", font: `${dam} ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: c, zIndex: 4 }}>{children}</Pop>;
type Mat0 = NonNullable<React.ComponentProps<typeof Person>["mood"]>;
/** người đổi nét mặt mềm: moc = [[khung, nét mặt], …]; mặt mới tan vào mặt cũ */
const Mat: React.FC<React.ComponentProps<typeof Person> & { moc?: [number, Mat0][] }> = ({ moc = [], mood = "neutral", size = 300, ...p }) => { const f = useCurrentFrame(), i = moc.filter(([a]) => f >= a).length, cu = i > 1 ? moc[i - 2][1] : mood, moi = i ? moc[i - 1][1] : mood, k = i ? ti(f, moc[i - 1][0]) : 1; return <div style={{ position: "relative", width: size, height: size }}>{k < 1 && <Person {...p} size={size} mood={cu} style={{ position: "absolute", left: 0, top: 0 }} />}<Person {...p} size={size} mood={moi} style={{ position: "absolute", left: 0, top: 0, opacity: k }} /></div>; };
/** như Nguoi nhưng đổi được nét mặt */
const Ng: React.FC<React.ComponentProps<typeof Mat> & { at: number; x: number; y: number; ten?: React.ReactNode }> = ({ at, x, y, ten, size = 300, ...p }) => <Pop at={at} kieu="moc" style={{ left: x, top: y, width: size, textAlign: "center" }}><Mat size={size} {...p} />{ten && <div style={{ font: `700 40px ${DISPLAY}`, color: C.ink, marginTop: 6, whiteSpace: "nowrap" }}>{ten}</div>}</Pop>;
/** vật lớn (nhà, thùng to) mọc lên chậm và đằm hơn Pop "moc" */
const Moc: React.FC<{ at: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = swing(f, at, 13, 62); return f < at ? null : <div style={{ position: "absolute", ...style, transform: `scaleY(${k})`, transformOrigin: "50% 100%", opacity: ti(f, at, 8) }}>{children}</div>; };

const DAT0 = 836;
const TO = (size: number, c: string = C.ink): React.CSSProperties => ({ font: `800 ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.04em", color: c });
const Tit: React.FC<{ y?: number; size?: number; children: React.ReactNode }> = ({ y = 112, size = 80, children }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", zIndex: 5, ...TO(size) }}>{children}</div>;
/** 50 mã: 11 mã đầu (22%) = 79 điểm phần trăm doanh thu, 39 mã sau = 21 */
const MA = [16, 12, 10, 8, 7, 6, 5.5, 4.5, 4, 3.2, 2.8, ...Array.from({ length: 39 }, (_, i) => 1 - (i * 0.923) / 38)];
const SON = [ROSE, "#E11D48", "#DB2777", "#F97316", "#C026D3"];
/** món mỹ phẩm trên kệ: 0 thỏi son, 1 lọ serum, 2 hũ kem, 3 tuýp */
const Mon: React.FC<{ k: number; c: string; size?: number }> = ({ k, c, size = 100 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>{k === 0 ? <><path d="M36 44 V20 L64 6 V44Z" fill={c} /><rect x={32} y={42} width={36} height={18} fill="#FBBF24" /><rect x={27} y={58} width={46} height={42} rx={5} fill="#3F3A37" /><rect x={60} y={58} width={13} height={42} rx={5} fill="#1C1008" opacity={0.35} /></> : k === 1 ? <><rect x={42} y={0} width={16} height={18} rx={7} fill="#57504A" /><rect x={36} y={16} width={28} height={14} rx={4} fill="#A8A29E" /><rect x={24} y={29} width={52} height={71} rx={13} fill={c} /><rect x={62} y={29} width={14} height={71} rx={10} fill="#1C1008" opacity={0.16} /><rect x={32} y={54} width={36} height={27} rx={4} fill="#fff" opacity={0.85} /></> : k === 2 ? <><rect x={14} y={38} width={72} height={20} rx={7} fill="#F5F5F4" /><rect x={14} y={50} width={72} height={8} fill="#1C1008" opacity={0.12} /><rect x={18} y={57} width={64} height={43} rx={11} fill={c} /><rect x={66} y={57} width={16} height={43} rx={11} fill="#1C1008" opacity={0.16} /></> : <><path d="M30 6 H70 L74 78 H26Z" fill={c} /><path d="M58 6 H70 L74 78 H62Z" fill="#1C1008" opacity={0.15} /><rect x={34} y={78} width={32} height={22} rx={5} fill="#57504A" /><path d="M30 6 h40 v8 h-40Z" fill="#1C1008" opacity={0.18} /></>}</svg>;
const SAO50 = [3, 8, 11, 17, 22, 26, 31, 35, 40, 44, 49];
/** nửa số còn lại bị cắt: 24 mã */
const CAT = Array.from({ length: 50 }, (_, i) => i).filter((i) => !SAO50.includes(i)).filter((_, j) => (j * 7) % 13 < 8).slice(0, 24);

/* ---------- 00. Thỏi son là cột doanh thu, rồi chị cắt nửa kệ ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), PX = 34, day = 790, cot = (i: number) => 104 + i * 34.4, tut = muot(f, t4 + 30, w(b, 4, "tụt") + 16, 0, 1), cua = Math.sin(f / 5);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={day} h={8} />
        {MA.map((v, i) => { const h = Math.max(3, v * PX), sao = i < 11, at = 34 + i * 1.6, k = swing(f, at, 13, 110); return f < at ? null : <div key={i} style={{ position: "absolute", left: cot(i), top: day - h, width: 31, height: h, transform: `scaleY(${k})`, transformOrigin: "50% 100%", background: sao ? pha(f, w(b, 1, "hai"), "#D8B4C4", SON[i % 5]) : "#D8CFC9", clipPath: h > 40 ? `polygon(0 15px, 100% 0, 100% 100%, 0 100%)` : undefined }}>{h > 90 && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: Math.min(72, h * 0.34), background: "#57504A", borderTop: "10px solid #FBBF24" }} />}</div>; })}
        <Khi den={t1 + 2}><Ng at={2} x={1040} y={150} size={420} shirt={C.acc} look="bun" mood="happy" /><Pop at={w(b, 0, "tám")} kieu="roi" style={{ left: 1400, top: 260, zIndex: 3 }}><Sach size={290} c={C.acc} ten={"80/20"} chu={56} /></Pop></Khi>
        {/* 22% mã = 79% doanh thu */}
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 1, "hai")) }}><path d={`M104 ${day + 18} V${day + 34} H${cot(11) - 4} V${day + 18}`} stroke={ROSE} strokeWidth={9} fill="none" strokeLinejoin="round" /></svg>
        <Chu trai at={w(b, 1, "hai")} x={520} y={day + 4} w={800} size={48} c={C.bad}>22% mã hàng</Chu>
        <Pop at={w(b, 1, "bảy")} style={{ left: 620, top: 160, width: 1160 }}><div style={{ ...TO(300, C.bad), lineHeight: 1 }}>79%</div></Pop><Chu trai at={w(b, 1, "doanh")} x={640} y={470} w={900} size={92}>doanh thu</Chu>
        <Note top={862}>số minh hoạ · 50 mã hàng, chiều cao thỏi son = doanh thu, đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        {/* kệ 50 mã; chỉ ngôi sao được giữ */}
        <Moc at={t2} style={{ left: 100, top: 112 }}><div style={{ position: "relative", width: 1190, height: 728, borderRadius: 26, background: "#E9D9C6", border: "14px solid #A9793F", boxSizing: "border-box" }}>{[0, 1, 2, 3, 4].map((r) => <div key={r} style={{ position: "absolute", left: 0, right: 0, top: 122 + r * 140, height: 16, background: "#A9793F", boxShadow: "0 8px 0 rgba(28,16,8,.12)" }} />)}</div></Moc>
        {Array.from({ length: 50 }, (_, i) => { const sao = SAO50.includes(i), c0 = CAT.indexOf(i), di = t3 + 8 + Math.max(0, c0) * 1.4, k = c0 >= 0 ? Math.max(0, f - di) : 0, x = 126 + (i % 10) * 116, y = 137 + Math.floor(i / 10) * 140, at = t2 + 4 + (i % 10) + Math.floor(i / 10) * 2, y1 = Math.min(900, (k * k) / 1.9); return c0 >= 0 && k > 40 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: k ? 4 : 2, opacity: ti(f, at) * muot(k, 18, 34, 1, 0) * (sao ? 1 : 1 - 0.45 * ti(f, w(b, 2, "ngôi"))), transform: `translate(${x + k * ((i % 3) - 1) * 3}px, ${y + y1}px) rotate(${k * ((i % 5) - 2) * 3}deg)` }}><Mon k={(i * 3 + (i >> 2)) % 4} c={sao ? [ROSE, "#DB2777", "#F97316"][i % 3] : "#BFA9A0"} />{sao && <svg width={52} height={52} viewBox="0 0 24 24" style={{ position: "absolute", right: -12, top: -16, opacity: ti(f, w(b, 2, "ngôi")) * (1 - 0.65 * tut) }}><path d="M12 1.5 L15 8.6 L22.6 9.2 L16.8 14.2 L18.6 21.6 L12 17.6 L5.4 21.6 L7.2 14.2 L1.4 9.2 L9 8.6Z" fill="#FBBF24" /></svg>}</div>; })}
        <Khi den={t4 + 2}><Ng at={t2 + 4} x={1350} y={DAT0 - 440} size={440} shirt={C.acc} look="bun" mood="happy" /><Chu at={w(b, 2, "dồn")} x={1570} y={122} w={520} size={72}>Dồn cho<br /><Acc c="#B45309">ngôi sao</Acc></Chu><Pop at={w(b, 2, "dẹp")} style={{ left: 1310, top: 610, zIndex: 5 }}><div style={{ transform: `rotate(${-20 + (f > t3 ? Math.sin(f / 2.6) * 12 * ti(f, t3) : 0)}deg)` }}><Icon name="scissors" size={250} /></div></Pop></Khi>
        {/* ba tháng sau: chính doanh thu nhóm ngôi sao tụt */}
        <Khi tu={t4}><Chu at={t4} x={1570} y={112} w={520} size={68}>3 tháng sau</Chu><Dat y={DAT0 - 96} x={1340} w={460} /><div style={{ position: "absolute", left: 1450, top: DAT0 - 96 - 520, width: 240, height: 520, transform: `translateY(${150 * tut}px)`, clipPath: `inset(0 0 ${150 * tut}px 0)`, opacity: ti(f, t4 + 4) }}><div style={{ position: "absolute", inset: 0, background: ROSE, clipPath: "polygon(0 90px, 100% 0, 100% 100%, 0 100%)" }} /><div style={{ position: "absolute", left: 180, top: 0, bottom: 0, width: 60, background: "#1C1008", opacity: 0.13, clipPath: "polygon(0 22px, 100% 0, 100% 100%, 0 100%)" }} /></div><div style={{ position: "absolute", left: 1420, top: DAT0 - 296, width: 300, height: 200, background: "#57504A", borderTop: "34px solid #FBBF24", boxSizing: "border-box", borderRadius: "10px 10px 0 0", opacity: ti(f, t4 + 4) }} /><Chu at={t4 + 8} x={1570} y={DAT0 - 84} w={520} size={42} c={C.ink2}>doanh thu ngôi sao</Chu><svg width={100} height={200} style={{ position: "absolute", left: 1730, top: 250, opacity: ti(f, w(b, 4, "cũng")) }}><path d="M50 10 V170 M12 128 L50 172 L88 128" stroke={C.bad} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Khi>
        <Note top={862}>tình huống & hình minh hoạ</Note>
      </Phase>
      <Phase from={t5}>
        {/* cưa đúng cành mình đang ngồi */}
        <Dat y={DAT0} h={8} />
        <Pop at={0} style={{ left: 0, top: 0 }} kieu="xoay"><svg width={1920} height={850} style={{ overflow: "visible" }}><path d="M210 836 Q250 560 232 240 H390 Q372 560 420 836Z" fill="#92592B" /><path d="M330 240 H390 Q372 560 420 836 H356 Q316 540 330 240Z" fill="#1C1008" opacity={0.18} /><g transform={`rotate(${3.2 * muot(f, w(b, 6, "nguy"), w(b, 6, "nguy") + 30, 0, 1) + Math.sin(f / 6) * 0.35} 380 560)`}><path d="M360 520 Q700 500 1120 560 Q1300 586 1420 566 L1424 582 Q1300 616 1110 600 Q720 580 360 620Z" fill="#92592B" /><path d="M360 588 Q720 552 1110 584 Q1300 600 1424 574 L1424 582 Q1300 616 1110 600 Q720 580 360 620Z" fill="#1C1008" opacity={0.2} />{[[1380, 540, 60], [1290, 560, 46], [1450, 580, 50], [1180, 540, 34]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#4CB077" : "#2F8F5B"} />)}<path d={`M640 516 l0 ${20 + 52 * muot(f, t5 + 20, w(b, 6, "nguy") + 30, 0, 1)}`} stroke="#3B2412" strokeWidth={14} /><g transform={`translate(${cua * 52} 0) rotate(-3 640 520)`}><path d="M470 474 H820 V500 L806 514 L792 500 L778 514 L764 500 L750 514 L736 500 L722 514 L708 500 L694 514 L680 500 L666 514 L652 500 L638 514 L624 500 L610 514 L596 500 L582 514 L568 500 L554 514 L540 500 L526 514 L512 500 L498 514 L484 500 L470 508Z" fill="#CBD5E1" /><rect x={806} y={440} width={86} height={74} rx={20} fill="#DC2626" /><rect x={828} y={460} width={42} height={32} rx={12} fill="#FAFAF9" /></g></g>{[[230, 250, 130], [390, 236, 122], [150, 330, 84], [470, 310, 80]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#4CB077" : "#2F8F5B"} />)}</svg></Pop>
        <div style={{ position: "absolute", left: 850, top: 560 - 350, opacity: ti(f, t5 + 4), transform: `rotate(${3.2 * muot(f, w(b, 6, "nguy"), w(b, 6, "nguy") + 30, 0, 1)}deg)`, transformOrigin: "-470px 350px" }}><Mat size={350} shirt={C.acc} look="bun" mood="happy" moc={[[w(b, 6, "nguy"), "worried"]]} /></div>
        <Chu at={t5} x={1430} y={124} w={780} size={72}><Tan moc={[s(b, 6) - 2]} style={{ justifyItems: "center" }}><span>Biết 80/20: <Acc c={C.ok}>dễ</Acc></span><span>Làm gì với nó: <Acc c={C.bad}>khó</Acc></span></Tan></Chu>
        <Khi tu={w(b, 6, "nguy") - 4}><Dau at={w(b, 6, "nguy")} x={1280} y={670} size={92} goc={-5}>nguy hiểm</Dau></Khi>
      </Phase>
    </>
  );
};

/* ---------- 01. Mười vòi nước, mười người khiêng ---------- */
/** mười người đội khối: cao[i] = phần mỗi người gánh (điểm %), đúng tỷ lệ */
const Khieng: React.FC<{ at: number; x: number; cao: number[]; c: string; n: number }> = ({ at, x, cao, c, n }) => { const f = useCurrentFrame(); return <>{cao.map((v, i) => { const h = v * 4, dau = i < n, k = swing(f, at + 8 + i * 2, 12, 100), run = dau ? Math.sin(f / 3 + i) * (h > 200 ? 1.6 : 0.6) : 0; return f < at + i ? null : <React.Fragment key={i}><div style={{ position: "absolute", left: x + i * 80 + 2 + run, top: 612 - h, width: 74, height: h, borderRadius: Math.min(10, h / 2), background: dau ? c : "#CFC7BF", boxShadow: h > 30 ? "inset -16px 0 0 rgba(28,16,8,.14), inset 0 8px 0 rgba(255,255,255,.28)" : undefined, transform: `scaleY(${k})`, transformOrigin: "50% 100%" }} /><div style={{ position: "absolute", left: x + i * 80 - 2, top: 606, opacity: ti(f, at + i) }}><svg width={82} height={160} viewBox="0 0 82 160"><path d="M14 52 L8 4 M68 52 L74 4" stroke={dau ? c : "#B8AFA6"} strokeWidth={13} strokeLinecap="round" /><circle cx={41} cy={30} r={19} fill={dau ? c : "#B8AFA6"} /><path d="M14 122 V74 Q14 54 41 54 Q68 54 68 74 V122Z" fill={dau ? c : "#B8AFA6"} /><path d="M26 118 V158 M56 118 V158" stroke={dau ? c : "#B8AFA6"} strokeWidth={17} strokeLinecap="round" /></svg></div></React.Fragment>; })}</>; };
const CHIN = [90, ...Array(9).fill(10 / 9)], SAU = [15, 15, 15, 15, ...Array(6).fill(40 / 6)];
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), kn = w(b, 1, "khiếu") - 4, muc = muot(f, 24, t2 - 20, 0.08, 0.86), nut = muot(f, w(b, 2, "không"), w(b, 2, "không") + 14, 0, 1), thuoc = muot(f, t6, t6 + 26, 0, 1), cam = w(b, 8, "không");
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        {/* 10 vòi: 2 vòi xả mạnh, 8 vòi nhỏ giọt */}
        <Tit y={98} size={70}><Swap at={2} base={<>Quy luật <Acc>Pareto</Acc></>} steps={[[kn, <>Vài <Acc c={C.bad}>loại lỗi</Acc>: phần lớn khiếu nại</>], [t1, <>Vài <Acc>sản phẩm</Acc>: phần lớn doanh thu</>]]} /></Tit>
        <svg width={1720} height={620} viewBox="0 0 1720 620" style={{ position: "absolute", left: 100, top: 222, overflow: "visible" }}><rect x={0} y={0} width={1720} height={44} rx={22} fill="#78716C" /><rect x={0} y={6} width={1720} height={9} rx={5} fill="#fff" opacity={0.28} />
          <path d={`M40 ${600 - 330 * muc} ${Array.from({ length: 41 }, (_, i) => `L${40 + i * 41} ${600 - 330 * muc + Math.sin(f / 7 + i * 0.8) * 5}`).join(" ")} V600 H40Z`} fill={pha(f, kn, "#7DD3FC", "#FDA4AF")} />
          {Array.from({ length: 10 }, (_, i) => { const x = 110 + i * 166, to = i === 2 || i === 6, mat = 600 - 330 * muc, k = ti(f, 6 + i * 2); return <g key={i}><path d={`M${x - 30} 40 h60 v34 q0 14 14 14 h6 v30 h-52 q-28 0 -28 -30Z`} fill={to ? "#F59E0B" : "#A8A29E"} /><rect x={x - 44} y={-26} width={88} height={18} rx={9} fill={to ? "#B45309" : "#78716C"} /><rect x={x - 8} y={-14} width={16} height={20} fill="#57504A" />{to ? <g opacity={k}><path d={`M${x + 2} 118 Q${x - 6} ${(118 + mat) / 2} ${x - 8 + Math.sin(f / 3) * 3} ${mat + 8} H${x + 52 + Math.sin(f / 3 + 1) * 3} Q${x + 50} ${(118 + mat) / 2} ${x + 46} 118Z`} fill={pha(f, kn, SKY, ROSE)} opacity={0.85} /><path d={`M${x + 14} 124 V${mat - 6}`} stroke="#fff" strokeWidth={6} strokeDasharray="34 26" strokeDashoffset={-f * 14} opacity={0.6} /></g> : (() => { const u = ((f + i * 17) % 46) / 46, y = 122 + u * u * (mat - 122); return <path d={`M${x + 24} ${y - 14} q11 16 0 24 q-11 -8 0 -24Z`} fill={pha(f, kn, SKY, ROSE)} opacity={k * Math.min(1, u * 8, (1 - u) * 8)} />; })()}</g>; })}
          <path d="M16 270 V592 Q16 618 42 618 H1678 Q1704 618 1704 592 V270" fill="none" stroke="#57504A" strokeWidth={22} strokeLinecap="round" /></svg>
        <Chu at={t1} x={960} y={700} w={1200} size={84} c="#fff"><Tan moc={[kn]} style={{ justifyItems: "center" }}><span>doanh thu</span><span>khiếu nại</span></Tan></Chu>
      </Phase>
      <Phase from={t2} to={t3 - 2}>
        {/* bia đá "80/20" nứt đôi */}
        <Dat y={DAT0} h={8} />
        <div style={{ position: "absolute", left: 610, top: 0, width: 700, height: 850 }}>{[0, 1].map((k) => <Moc key={k} at={t2} style={{ left: 0, top: 118 }}><div style={{ width: 700, height: 718, clipPath: k ? "polygon(52% 0,100% 0,100% 100%,47% 100%,55% 70%,44% 48%,56% 24%)" : "polygon(0 0,52% 0,56% 24%,44% 48%,55% 70%,47% 100%,0 100%)", transform: `translateX(${(k ? 1 : -1) * 46 * nut}px) rotate(${(k ? 1 : -1) * 4 * nut}deg)`, transformOrigin: k ? "100% 100%" : "0 100%" }}><svg width={700} height={718} viewBox="0 0 700 718"><path d="M30 718 V200 Q30 10 350 10 Q670 10 670 200 V718Z" fill="#A8A29E" /><path d="M560 40 Q670 90 670 200 V718 H590 V200 Q590 90 560 40Z" fill="#1C1008" opacity={0.17} /><path d="M64 210 Q70 60 300 44" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.45} /><rect x={0} y={650} width={700} height={68} rx={8} fill="#78716C" /><text x={350} y={420} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={210} letterSpacing={-10} fill="#292524">80/20</text></svg></div></Moc>)}</div>
        {[250, 1500].map((x, i) => <Pop key={x} at={t2 + 4} kieu="moc" style={{ left: x, top: 500 }}><svg width={170} height={336}><rect x={45} y={90} width={80} height={210} rx={10} fill="#DC2626" /><rect x={105} y={90} width={20} height={210} rx={8} fill="#1C1008" opacity={0.18} /><rect x={10} y={296} width={150} height={40} rx={12} fill="#B45309" /><path d={`M85 ${8 + Math.sin(f / 4 + i) * 6} Q116 52 85 84 Q54 52 85 ${8 + Math.sin(f / 4 + i) * 6}Z`} fill="#FBBF24" opacity={1 - nut} /></svg></Pop>)}
      </Phase>
      <Phase from={t3} to={t7 - 2}>
        <Dat y={768} h={8} w={820} /><Dat y={768} h={8} x={1000} w={820} />
        <Pop at={w(b, 3, "chín")} style={{ left: 100, width: 820, top: 106, textAlign: "center" }}><span style={TO(130, C.acc)}>90/10</span></Pop><Khieng at={w(b, 3, "chín")} x={112} cao={CHIN} c={C.acc} n={1} />
        <Khi tu={t4}><Pop at={t4} style={{ left: 1000, width: 820, top: 106, textAlign: "center" }}><span style={TO(130, EMERALD)}>60/40</span></Pop><Khieng at={t4} x={1012} cao={SAU} c={EMERALD} n={4} /></Khi>
        <Khi den={t5}><Chu at={w(b, 3, "sống")} x={600} y={390} w={620} size={62}>sống nhờ<br />vài mã</Chu></Khi>
        <Khi tu={t4} den={t5}><Chu at={w(b, 4, "chưa")} x={1520} y={330} w={620} size={62}>chưa có<br />mã chủ lực</Chu></Khi>
        <Khi tu={t5} den={t6 + 2}><Pop at={t5 + 4} kieu="quet" style={{ left: 260, top: 300 }}><div style={{ background: C.acc, borderRadius: 26, padding: "22px 40px", ...TO(64, "#fff"), textAlign: "center" }}>Giữ chặt vài mã đó</div></Pop><Pop at={t5 + 16} kieu="quet" style={{ left: 1130, top: 300 }}><div style={{ background: "#047857", borderRadius: 26, padding: "22px 40px", ...TO(64, "#fff"), textAlign: "center" }}>Đi tìm mã chủ lực</div></Pop></Khi>
        {/* thước dây kéo ngang */}
        <Khi tu={t6 - 2}><div style={{ position: "absolute", left: 240, top: 292, width: 1400, height: 130, zIndex: 5 }}><div style={{ position: "absolute", left: 90, top: 22, width: 1290 * thuoc, height: 86, background: "#FDE047", overflow: "hidden", borderRadius: "0 8px 8px 0" }}><svg width={1290} height={86}>{Array.from({ length: 44 }, (_, i) => <path key={i} d={`M${i * 30 + 14} 0 V${i % 5 ? 22 : 38}`} stroke="#292524" strokeWidth={5} />)}</svg></div><div style={{ position: "absolute", left: 0, top: -14, width: 160, height: 158, borderRadius: 36, background: C.bad, boxShadow: "inset -26px 0 0 rgba(28,16,8,.16)" }} /><div style={{ position: "absolute", left: 38, top: 24, width: 84, height: 84, borderRadius: 42, background: "#fff" }} /></div><Pop at={w(b, 6, "đo")} style={{ left: 0, right: 0, width: 1920, top: 326, textAlign: "center", zIndex: 6 }}><span style={TO(66)}>Phải đo, đừng mặc định</span></Pop></Khi>
        <Note top={862}>10 hình = 100% mã hàng · khối trên đầu = phần doanh thu, đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Moc at={t7} style={{ left: 170, top: 250 }}><svg width={620} height={586} viewBox="0 0 620 586"><path d="M310 330 L180 586 M310 330 L440 586 M310 330 V586" stroke="#57504A" strokeWidth={26} strokeLinecap="round" /><g transform={`rotate(${-14 + Math.sin(f / 26) * 5} 310 300)`}><rect x={90} y={230} width={360} height={130} rx={22} fill={C.acc} /><rect x={430} y={206} width={150} height={178} rx={22} fill="#5B21B6" /><rect x={40} y={256} width={60} height={78} rx={14} fill="#292524" /><rect x={96} y={244} width={330} height={22} rx={11} fill="#fff" opacity={0.3} /><rect x={572} y={218} width={18} height={154} rx={9} fill="#BAE6FD" /></g></svg></Moc>
        <Chu at={w(b, 7, "quan")} x={480} y={128} w={760} size={92} c={C.ok}>Quan sát</Chu>
        <Pop at={w(b, 7, "không")} style={{ left: 1040, top: 330 }}><div style={{ opacity: 1 - 0.45 * ti(f, cam) }}><svg width={700} height={420} viewBox="0 0 700 420" style={{ overflow: "visible" }}><g transform={`rotate(${Math.sin(f / 4) * 2.5} 250 220)`}><path d="M150 150 L500 20 V400 L150 280Z" fill="#F59E0B" /><path d="M150 230 L500 260 V400 L150 280Z" fill="#1C1008" opacity={0.15} /><rect x={50} y={140} width={120} height={150} rx={30} fill="#B45309" /><path d="M150 286 L190 400 H250 L226 306Z" fill="#78350F" /><ellipse cx={500} cy={210} rx={36} ry={192} fill="#92400E" /></g>{[0, 1, 2].map((i) => <path key={i} d={`M${574 + i * 48} ${140 - i * 34} Q${620 + i * 52} 210 ${574 + i * 48} ${280 + i * 34}`} stroke="#F59E0B" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.25 + 0.6 * Math.abs(Math.sin(f / 6 - i))} />)}</svg></div></Pop>
        <Chu at={w(b, 7, "mệnh")} x={1390} y={128} w={800} size={92} c={C.bad}>Mệnh lệnh</Chu><Khi tu={cam - 6}><Dau at={cam} x={1010} y={480} size={92} goc={-7}>không bảo “bỏ”</Dau></Khi>
      </Phase>
    </>
  );
};

/* ---------- 02. Búp bê lồng nhau, và con bò sữa thầm lặng ---------- */
const BupBe: React.FC<{ w: number; c: string; mo?: number; a: string; b: string }> = ({ w: W, c, mo = 0, a, b }) => { const than = (nua: 0 | 1) => <svg width={W} height={W * 1.5} viewBox="0 0 300 450" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", clipPath: nua ? "inset(51% -10% -5% -10%)" : "inset(-5% -10% 49% -10%)" }}><path d="M150 6 C214 6 236 60 232 104 C230 130 226 142 240 166 C276 214 292 270 286 330 C280 410 236 444 150 444 C64 444 20 410 14 330 C8 270 24 214 60 166 C74 142 70 130 68 104 C64 60 86 6 150 6Z" fill={c} /><path d="M196 18 C226 38 234 74 232 104 C230 130 226 142 240 166 C276 214 292 270 286 330 C280 410 236 444 150 444 C230 420 246 350 236 280 C228 220 200 190 200 130Z" fill="#1C1008" opacity={0.15} /><circle cx={150} cy={96} r={58} fill="#FBE3CF" /><path d="M94 86 Q104 36 150 38 Q196 36 206 86 Q176 74 150 52 Q126 74 94 86Z" fill="#4A2C1A" /><circle cx={130} cy={98} r={6} fill="#292524" /><circle cx={170} cy={98} r={6} fill="#292524" /><path d="M138 120 q12 10 24 0" stroke="#B4483C" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={114} cy={114} r={9} fill="#F9A8B8" /><circle cx={186} cy={114} r={9} fill="#F9A8B8" /><ellipse cx={150} cy={312} rx={98} ry={92} fill="#fff" opacity={0.92} /><text x={150} y={306} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={64} letterSpacing={-3} fill={C.ink}>{a}</text><text x={150} y={352} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={34} letterSpacing={-1} fill={C.ink2}>{b}</text></svg>; return <div style={{ position: "relative", width: W, height: W * 1.5 }}><div style={{ position: "absolute", inset: 0, transform: `translateY(${-mo * W * 0.36}px) rotate(${-mo * 14}deg)` }}>{than(0)}</div>{than(1)}</div>; };
const Bo: React.FC<{ w: number }> = ({ w: W }) => { const f = useCurrentFrame(), d = Math.sin(f / 14) * 3; return <svg width={W} height={W * 0.66} viewBox="0 0 700 462" style={{ overflow: "visible" }}><path d={`M96 150 Q40 190 ${50 + d * 5} 300`} stroke="#F5F5F4" strokeWidth={18} fill="none" strokeLinecap="round" /><circle cx={50 + d * 5} cy={312} r={18} fill="#44403C" />{[150, 220, 440, 506].map((x) => <g key={x}><rect x={x} y={300} width={46} height={150} fill={x === 220 || x === 440 ? "#E0DCD7" : "#F5F5F4"} /><rect x={x - 3} y={424} width={52} height={36} rx={8} fill="#44403C" /></g>)}<path d="M90 190 Q90 110 180 108 H520 Q590 116 584 210 Q580 330 500 336 H170 Q92 326 90 190Z" fill="#FAFAF9" /><path d="M90 230 Q96 326 170 336 H500 Q580 330 584 230 Q560 292 490 294 H180 Q110 288 90 230Z" fill="#1C1008" opacity={0.1} /><path d="M190 108 H330 Q350 190 270 214 Q180 210 190 108Z M420 336 Q400 240 480 226 Q556 236 560 300 Q540 334 500 336Z" fill="#44403C" /><path d="M300 330 Q300 376 344 376 Q390 376 390 330Z" fill="#F9A8B8" /><path d="M322 370 v22 M366 370 v22" stroke="#F472B6" strokeWidth={13} strokeLinecap="round" /><g transform={`translate(0 ${d})`}><path d="M526 60 Q520 20 548 12 Q548 44 566 62Z M650 60 Q658 20 630 12 Q630 44 612 62Z" fill="#FDE68A" /><path d="M510 92 Q464 74 456 106 Q480 130 520 122Z" fill="#44403C" /><path d="M666 92 Q712 74 720 106 Q696 130 656 122Z" fill="#E0DCD7" /><path d="M514 80 Q520 48 588 48 Q658 48 662 80 Q668 160 644 190 H532 Q508 160 514 80Z" fill="#FAFAF9" /><path d="M514 80 Q520 48 580 48 Q570 130 528 140 Q510 110 514 80Z" fill="#44403C" /><ellipse cx={588} cy={198} rx={70} ry={42} fill="#F9A8B8" /><ellipse cx={562} cy={198} rx={8} ry={11} fill="#BE5A74" /><ellipse cx={614} cy={198} rx={8} ry={11} fill="#BE5A74" /><circle cx={552} cy={116} r={11} fill="#fff" /><circle cx={553} cy={117} r={6} fill="#1C1917" /><circle cx={626} cy={116} r={9} fill="#1C1917" /></g></svg>; };
const HANG = [["Son đỏ A", 0, 4, ROSE], ["Kem nền", 1, 2, SKY], ["Nước hoa hồng", 2, 3, "#94A3B8"], ["Serum B", 3, 0, EMERALD], ["Mặt nạ", 4, 1, AMBER]] as const;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), mo = muot(f, t2 + 4, t2 + 28, 0, 1), U = 8.2, noi = muot(f, w(b, 4, "khác"), w(b, 4, "khác") + 30, 0, 1), gat = muot(f, w(b, 7, "lợi") - 6, w(b, 7, "lợi") + 10, 0, 1);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} h={8} />
        <Khi den={t1 + 2}><Chu at={2} x={1230} y={330} w={1100} size={120}><Acc>Hai sự thật</Acc><br />ít người để ý</Chu></Khi>
        <Moc at={0} style={{ left: 140, top: DAT0 - 555, zIndex: 2 }}><BupBe w={370} c={C.acc} mo={mo} a="20%" b="mã hàng" /></Moc>
        <Khi tu={t2 + 6}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${210 + muot(f, t2 + 28, t2 + 52, 0, 340)}px, ${DAT0 - 345 - Math.sin(muot(f, t2 + 28, t2 + 52, 0, Math.PI)) * 150}px)` }}><BupBe w={230} c={ROSE} a="4%" b="mã hàng" /></div></Khi>
        <Khi tu={t1}><Chu at={t1} x={1330} y={118} w={960} size={86}>Pareto <Acc>tự nhân lên</Acc></Chu>
          <Chu trai at={t1 + 10} x={920} y={260} w={500} size={52}>Mã hàng</Chu><Chu trai at={t1 + 14} x={920} y={516} w={500} size={52}>Doanh thu</Chu>
          {[330, 586].map((y, i) => <React.Fragment key={y}><div style={{ position: "absolute", left: 920, top: y, width: 100 * U, height: 120, borderRadius: 16, background: "#EAE5E0", opacity: ti(f, t1 + 8) }} /><div style={{ position: "absolute", left: 920, top: y, width: (i ? 80 : 20) * U * muot(f, t1 + 16, t1 + 36, 0, 1), height: 120, borderRadius: 16, background: "#C4B5F0" }} /><div style={{ position: "absolute", left: 920, top: y, width: (i ? 64 : 4) * U * muot(f, i ? w(b, 2, "sáu") : w(b, 2, "bốn"), (i ? w(b, 2, "sáu") : w(b, 2, "bốn")) + 18, 0, 1), height: 120, borderRadius: i ? 16 : 10, background: ROSE }} /></React.Fragment>)}
          <Chu trai at={t1 + 24} x={920 + 20 * U + 18} y={360} w={260} size={54} c={C.acc}>20%</Chu><Chu trai at={t1 + 28} x={920 + 80 * U + 14} y={616} w={200} size={54} c={C.acc}>80%</Chu>
          <Pop at={w(b, 2, "bốn")} style={{ left: 770, width: 136, top: 354, textAlign: "right" }}><span style={TO(64, C.bad)}>4%</span></Pop><Pop at={w(b, 2, "sáu") + 6} style={{ left: 1090, top: 604 }}><span style={TO(72, "#fff")}>64%</span></Pop></Khi>
        <Khi tu={t3}><Chu at={t3} x={1330} y={738} w={900} size={56} c={C.bad}>nhỏ hơn bạn tưởng</Chu></Khi>
        <Note top={862}>thanh vẽ đúng tỷ lệ · 20% của 20% = 4%, 80% của 80% = 64%</Note>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        {/* cùng năm mã, hai bảng xếp hạng: dây nối bắt chéo */}
        <Chu at={w(b, 4, "danh")} x={440} y={116} w={680} size={66}>Theo <Acc c={SKY}>doanh thu</Acc></Chu><Chu at={w(b, 4, "lợi")} x={1480} y={116} w={680} size={66}>Theo <Acc c={C.ok}>lợi nhuận</Acc></Chu>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{HANG.map(([t, a, c, m]) => <path key={t} d={`M742 ${278 + a * 126} C960 ${278 + a * 126} 960 ${278 + c * 126} 1178 ${278 + c * 126}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - noi} opacity={noi > 0 ? 1 : 0} stroke={m} strokeWidth={18} fill="none" strokeLinecap="round" />)}</svg>
        {HANG.map(([t, a, c, m], i) => <React.Fragment key={t}>{[0, 1].map((p) => <Pop key={p} at={p ? w(b, 4, "khác") + 14 + i * 3 : w(b, 4, "danh") + i * 3} kieu="quet" style={{ left: p ? 1160 : 120, top: 222 + (p ? c : a) * 126 }}><div style={{ width: 640, height: 112, borderRadius: 24, background: "#fff", borderLeft: `22px solid ${m}`, boxSizing: "border-box", boxShadow: "0 6px 0 rgba(28,16,8,.08)", display: "flex", alignItems: "center", gap: 26, paddingLeft: 26 }}><span style={TO(70, C.ink3)}>{(p ? c : a) + 1}</span><span style={TO(54)}>{t}</span></div></Pop>)}</React.Fragment>)}
        <Note top={862}>thứ hạng minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t6 - 2}>
        {/* số 1 doanh thu, mà ngăn kéo tiền thủng đáy */}
        <Dat y={DAT0} h={8} />
        <Pop at={t5} kieu="moc" style={{ left: 130, top: 560 }}><div style={{ width: 640, height: 276, borderRadius: "20px 20px 0 0", background: SKY, boxShadow: "inset -50px 0 0 rgba(28,16,8,.13), inset 0 16px 0 rgba(255,255,255,.3)", textAlign: "center", paddingTop: 58, boxSizing: "border-box", ...TO(72, "#fff"), lineHeight: 1.15 }}>Số 1<br />doanh thu</div></Pop>
        <Pop at={t5 + 6} kieu="roi" style={{ left: 260, top: 190 }}><Mon k={0} c={ROSE} size={376} /></Pop>
        <Pop at={w(b, 5, "đại")} kieu="treo" style={{ left: 560, top: 180, zIndex: 3 }}><svg width={260} height={250} viewBox="0 0 260 250"><path d="M130 4 L160 40 L206 24 L212 72 L256 90 L230 130 L252 172 L206 182 L196 228 L152 212 L118 246 L94 206 L46 214 L48 166 L6 142 L38 106 L20 62 L68 58 L82 14Z" fill="#FACC15" /><text x={132} y={118} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={50} letterSpacing={-2} fill="#7F1D1D">đại</text><text x={132} y={166} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={50} letterSpacing={-2} fill="#7F1D1D">hạ giá</text></svg></Pop>
        <Moc at={t5 + 20} style={{ left: 1010, top: 330 }}><svg width={760} height={506} viewBox="0 0 760 506" style={{ overflow: "visible" }}><path d="M30 60 H730 V300 H480 L450 270 L420 312 H330 L300 274 L268 300 H30Z" fill="#B45309" /><path d="M30 60 H730 V100 H30Z" fill="#fff" opacity={0.18} /><rect x={0} y={30} width={760} height={48} rx={14} fill="#92400E" /></svg></Moc>
        {Array.from({ length: 12 }, (_, i) => { const u = ((f - t5 + i * 9) % 108) / 108, vao = u < 0.42, k = vao ? u / 0.42 : (u - 0.42) / 0.58, x = 1330 + ((i * 53) % 110), y = vao ? 150 + k * k * 290 : 590 + k * k * 210; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: vao ? 3 : 1, opacity: ti(f, t5 + 28) * Math.min(1, u * 12, (1 - u) * 12) * (vao ? 1 - muot(k, 0.86, 1, 0, 1) : ti(f, w(b, 5, "có")) * muot(k, 0, 0.1, 0, 1)), transform: `translate(${x}px, ${y}px)` }}><Coin at={0} size={86} /></div>; })}
        <Chu at={w(b, 5, "đứng")} x={1390} y={450} w={680} size={64} c="#fff">tiền vào nhiều</Chu><Khi tu={w(b, 5, "có") - 4}><Dau at={w(b, 5, "lỗ")} x={1110} y={660} size={104} goc={-6}>mà lỗ</Dau></Khi>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t7 - 2}>
        <div style={{ position: "absolute", left: 100, top: 230, width: 1720, height: 610, borderRadius: 40, background: "#CDEBFB", overflow: "hidden", opacity: ti(f, t6) }}><svg width={1720} height={610}><path d="M0 420 Q430 360 900 410 T1720 390 V610 H0Z" fill="#A7D9B5" /><path d="M0 520 Q500 480 1000 520 T1720 505 V610 H0Z" fill="#7DC492" /></svg></div>
        <Moc at={t6} style={{ left: 170, top: DAT0 - 620 }}><Bo w={940} /></Moc>
        <Pop at={w(b, 6, "một")} kieu="treo" style={{ left: 420, top: 470, zIndex: 3 }}><div style={{ background: EMERALD, borderRadius: 20, padding: "12px 34px", ...TO(60, "#fff") }}>Serum B</div></Pop>
        <Pop at={w(b, 6, "biên")} kieu="moc" style={{ left: 1290, top: 420 }}><svg width={440} height={416} viewBox="0 0 440 416"><path d="M20 60 H420 L370 400 Q368 414 350 414 H90 Q72 414 70 400Z" fill="#94A3B8" /><path d="M330 60 H420 L370 400 Q368 414 350 414 H290Z" fill="#1C1008" opacity={0.15} /><path d={`M${28 + 40 * 0.4} ${414 - 0.6 * 340} H${412 - 40 * 0.4} L370 400 Q368 414 350 414 H90 Q72 414 70 400Z`} fill="#FBBF24" /><rect x={6} y={40} width={428} height={34} rx={17} fill="#64748B" /></svg></Pop>
        <Pop at={w(b, 6, "sáu")} style={{ left: 1290, width: 440, top: 624, textAlign: "center" }}><span style={TO(130, "#78350F")}>60%</span></Pop><Chu at={w(b, 6, "lời")} x={1510} y={300} w={600} size={70}>biên lời</Chu>
        <Khi tu={w(b, 6, "con") - 4}><Tit size={82}>Con <Acc c={C.ok}>bò sữa</Acc> thầm lặng</Tit></Khi>
        <Note top={862}>số minh hoạ · mức trong xô = 60% chiều cao</Note>
      </Phase>
      <Phase from={t7}>
        <Dat y={700} x={860} w={960} h={8} />
        <Tit size={84}>Chạy Pareto trên <Acc c={C.ok}>lợi nhuận gộp</Acc></Tit>
        {/* công tắc hai nấc */}
        <Moc at={t7} style={{ left: 130, top: 270 }}><div style={{ position: "relative", width: 620, height: 566, borderRadius: 50, background: "#57504A", boxShadow: "inset 0 16px 0 rgba(255,255,255,.12)" }}><div style={{ position: "absolute", left: 50, top: 50, width: 160, height: 466, borderRadius: 80, background: "#1C1917" }} /><div style={{ position: "absolute", left: 64, top: 64, width: 132, height: 132, borderRadius: 66, background: pha(f, w(b, 7, "lợi") - 2, SKY, EMERALD), boxShadow: "inset 0 12px 0 rgba(255,255,255,.35)", transform: `translateY(${306 * gat}px)` }} /><div style={{ position: "absolute", left: 244, top: 88, ...TO(66, "#fff"), opacity: 1 - 0.6 * gat }}>Doanh thu</div><div style={{ position: "absolute", left: 244, top: 354, ...TO(66, "#fff"), opacity: 0.4 + 0.6 * gat }}>Lợi nhuận<br />gộp</div></div></Moc>
        {(() => { const hA = 330 + (-60 - 330) * gat, hB = 90 + (300 - 90) * gat; return <div style={{ opacity: ti(f, t7 + 4) }}><div style={{ position: "absolute", left: 960, top: hA > 0 ? 700 - hA : 704, width: 300, height: Math.abs(hA), background: ROSE, borderRadius: hA > 0 ? "18px 18px 0 0" : "0 0 18px 18px" }} /><div style={{ position: "absolute", left: 1430, top: 700 - hB, width: 300, height: hB, background: EMERALD, borderRadius: "18px 18px 0 0" }} /><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(1040px, ${700 - Math.max(0, hA) - 150}px)` }}><Mon k={0} c={ROSE} size={140} /></div><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(1510px, ${700 - hB - 150}px)` }}><Mon k={1} c={EMERALD} size={140} /></div></div>; })()}
        <Chu at={t7 + 6} x={1110} y={770} w={440} size={52}>Son đỏ A</Chu><Chu at={t7 + 6} x={1580} y={770} w={440} size={52}>Serum B</Chu>
        <Note top={862}>hình minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Con diều bị cắt đuôi ---------- */
const DUOI = [0, 1, 2, 3, 4, 5];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), cat = w(b, 1, "cắt") + 8, roi = Math.max(0, f - cat - 8), lao = muot(f, cat + 8, cat + 46, 0, 1), dx = Math.sin(f / 17) * 26 + 300 * lao, dy = Math.sin(f / 11) * 16 + 330 * lao * lao, gocD = -14 + Math.sin(f / 13) * 5 + lao * 158 + Math.sin(f / 3) * 9 * lao * (1 - lao) * 4;
  const mo = muot(f, w(b, 2, "không") - 4, w(b, 2, "không") + 22, 0, 1), di = muot(f, t3 + 14, w(b, 3, "lý") + 26, -60, 610);
  const dc = (i: number) => { const u = i / 5; return { x: 1010 - u * 520 + Math.sin(f / 9 - i * 0.9) * 26 + Math.sin(f / 17) * 26 * (1 - u), y: 470 + Math.sin(u * 2.6) * 190 + u * 90 + Math.cos(f / 10 - i) * 12 }; };
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <div style={{ position: "absolute", left: 100, top: 112, width: 1720, height: 728, borderRadius: 40, background: "#BAE6FD", overflow: "hidden" }}><svg width={1720} height={728}>{[[180, 120, 1], [1240, 90, 1.3], [760, 210, 0.7]].map(([x, y, k], i) => <g key={i} transform={`translate(${((x + f * (0.5 + i * 0.2)) % 2000) - 140} ${y}) scale(${k})`} fill="#fff" opacity={0.85}><ellipse cx={0} cy={30} rx={110} ry={34} /><circle cx={-40} cy={8} r={42} /><circle cx={26} cy={-6} r={54} /></g>)}<path d="M0 650 Q430 570 860 640 T1720 620 V728 H0Z" fill="#8CCB9C" /></svg></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><g transform={`translate(${roi * 2.4 * -1} ${Math.min(420, (roi * roi) / 7)})`} opacity={1 - muot(roi, 18, 34, 0, 1)}><path d={`M${dc(0).x} ${dc(0).y} ${DUOI.slice(1).map((i) => `L${dc(i).x} ${dc(i).y}`).join(" ")}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinejoin="round" /></g><path d={`M${1220 + dx} ${405 + dy * 0.86} Q900 ${560 + dy * 0.3} 560 780`} stroke="#fff" strokeWidth={5} fill="none" /></svg>
        {DUOI.map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 4 + i * 2) * (1 - muot(roi, 18, 34, 0, 1)), transform: `translate(${dc(i).x - 58 - roi * 2.4}px, ${dc(i).y - 58 + Math.min(420, (roi * roi) / 7)}px) rotate(${Math.sin(f / 9 - i) * 14}deg)` }}><Mon k={(i * 3 + 1) % 4} c={["#94A3B8", "#BFA9A0", SKY, "#A3A3A3", AMBER, "#BFA9A0"][i]} size={116} /></div>)}
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 1), transform: `translate(${1070 + dx}px, ${215 + dy * 0.86}px) rotate(${gocD}deg)`, transformOrigin: "150px 190px" }}><svg width={300} height={380} viewBox="0 0 300 380"><path d="M150 0 L300 150 L150 380 L0 150Z" fill={ROSE} /><path d="M150 0 L300 150 L150 380Z" fill="#1C1008" opacity={0.14} /><path d="M150 0 V380 M0 150 H300" stroke="#fff" strokeWidth={7} opacity={0.5} /><path d="M150 84 L170 132 L222 136 L182 170 L195 220 L150 192 L105 220 L118 170 L78 136 L130 132Z" fill="#FDE047" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t1 + 4) * (1 - ti(f, cat + 26, 12)), transform: `translate(${820 - 200 * (1 - muot(f, t1 + 4, cat, 0, 1))}px, ${640 - 250 * muot(f, t1 + 4, cat, 0, 1) + 40}px) rotate(${-70 + 16 * muot(f, cat, cat + 8, 0, 1)}deg)` }}><Icon name="scissors" size={250} /></div>
        <Tit size={84}><Swap at={0} base={<>Shop mỹ phẩm: <Acc c="#BE123C">ngôi sao</Acc> và cái đuôi</>} steps={[[w(b, 1, "sụp") - 8, <>Cắt đuôi, <Acc c="#BE123C">sụp cái đầu</Acc></>]]} /></Tit>
      </Phase>
      <Phase from={t2} to={t3 - 2}>
        {/* mạch nuôi nằm khuất sau tờ báo cáo */}
        <Dat y={DAT0} h={8} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2 + 10) }}>{[0, 1, 2, 3, 4, 5].map((i) => <React.Fragment key={i}><path d={`M340 ${206 + i * 108} H${820 + i * 26} Q960 ${206 + i * 108} 1000 470 H1320`} stroke="#FDA4AF" strokeWidth={26} fill="none" /><path d={`M340 ${206 + i * 108} H${820 + i * 26} Q960 ${206 + i * 108} 1000 470 H1320`} stroke={C.bad} strokeWidth={13} fill="none" strokeDasharray="2 46" strokeDashoffset={-f * 4.5 + i * 11} strokeLinecap="round" /></React.Fragment>)}</svg>
        {[0, 1, 2, 3, 4, 5].map((i) => <Pop key={i} at={t2 + 2 + i * 2} kieu="roi" style={{ left: 236, top: 150 + i * 108 }}><Mon k={(i * 3 + 1) % 4} c={["#94A3B8", "#BFA9A0", SKY, "#A3A3A3", AMBER, "#BFA9A0"][i]} size={106} /></Pop>)}
        <Pop at={t2 + 4} style={{ left: 1290, top: 220 }}><div style={{ transform: `scale(${1 + 0.02 * Math.sin(f / 5) * mo})` }}><Mon k={0} c={ROSE} size={520} /></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t2 + 2), transform: `translate(${460 + 40 * mo}px, 116px) rotate(${-2.5 * mo}deg)`, transformOrigin: "0 100%", clipPath: `inset(0 0 ${74 * mo}% 0)` }}><div style={{ width: 760, height: 700, boxSizing: "border-box", background: "#FFFDF6", border: "5px solid #D9C8A8", borderRadius: 20, padding: "24px 40px" }}><div style={TO(56)}>Báo cáo từng mã</div>{["Mã 31", "Mã 35", "Mã 38", "Mã 42", "Mã 47"].map((t, i) => <div key={t} style={{ display: "flex", justifyContent: "space-between", borderTop: "4px solid #EDE3D0", marginTop: 20, paddingTop: 16, ...TO(50, C.ink2) }}><span>{t}</span><span>{["0,5%", "0,4%", "0,3%", "0,2%", "0,1%"][i]}</span></div>)}</div></div>
        <Khi tu={w(b, 2, "không") + 10}><Chu at={w(b, 2, "không") + 12} x={1550} y={758} w={700} size={56} c={C.bad}>đuôi đang nuôi đầu</Chu></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} h={8} />
        <Moc at={t3} style={{ left: 560, top: 130 }}><svg width={1260} height={706} viewBox="0 0 1260 706"><rect x={30} y={120} width={1200} height={586} fill="#FBCFE8" /><rect x={30} y={640} width={1200} height={66} fill="#1C1008" opacity={0.12} /><rect x={400} y={200} width={790} height={420} rx={16} fill="#E0F2FE" /><rect x={400} y={560} width={790} height={60} fill="#B45309" /><path d="M440 520 L640 220 M500 540 L690 230" stroke="#fff" strokeWidth={20} opacity={0.6} strokeLinecap="round" /><rect x={90} y={220} width={250} height={486} rx={12} fill="#9D174D" /><rect x={120} y={250} width={190} height={230} rx={8} fill="#BAE6FD" /><circle cx={312} cy={500} r={13} fill="#FDE68A" /><rect x={0} y={0} width={1260} height={130} rx={20} fill="#BE185D" /><text x={630} y={92} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={76} letterSpacing={-3} fill="#fff">Shop mỹ phẩm</text></svg></Moc>
        <Khi den={t4 + 2}><Pop at={w(b, 3, "serum")} kieu="roi" style={{ left: 1040, top: 420 }}><Mon k={1} c="#14B8A6" size={272} /></Pop><Pop at={w(b, 3, "son")} kieu="roi" style={{ left: 1390, top: 420 }}><Mon k={0} c="#7C3AED" size={272} /></Pop><Chu at={w(b, 3, "hiếm")} x={1176} y={340} w={420} size={52}>serum hiếm</Chu><Chu at={w(b, 3, "lạ")} x={1526} y={340} w={420} size={52}>màu son lạ</Chu></Khi>
        <Khi tu={t4}><Pop at={w(b, 4, "mua")} kieu="roi" style={{ left: 1130, top: 560, zIndex: 4 }}><svg width={480} height={280} viewBox="0 0 480 280"><path d="M100 90 Q240 -80 380 90" stroke="#92400E" strokeWidth={18} fill="none" /><path d="M20 90 H460 L420 260 Q416 276 400 276 H80 Q64 276 60 260Z" fill="#D9A066" /><path d="M380 90 H460 L420 260 Q416 276 400 276 H350Z" fill="#1C1008" opacity={0.14} /><path d="M36 140 H444 M48 200 H432" stroke="#B9824A" strokeWidth={9} /><rect x={6} y={76} width={468} height={30} rx={12} fill="#B9824A" /></svg></Pop>{[0, 1, 2, 3].map((i) => <Pop key={i} at={w(b, 4, "mấy") + i * 5} kieu="roi" style={{ left: 1170 + i * 98, top: 456, zIndex: 3 }}><Mon k={[1, 0, 2, 3][i]} c={i ? [ROSE, "#DB2777", "#F97316"][i - 1] : "#14B8A6"} size={150} /></Pop>)}<Chu at={w(b, 4, "món")} x={1370} y={336} w={760} size={62}>mua kèm món bán chạy</Chu></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, t3 + 12), transform: `translate(${di}px, ${DAT0 - 400}px)` }}><Mat size={400} shirt={SKY} look="long" mood="neutral" moc={[[w(b, 3, "lý"), "happy"]]} walk={di < 600 ? f : undefined} /></div>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        {/* hai hoá đơn: giá trị một khách, khối xếp chồng */}
        <Dat y={DAT0} h={8} />
        <Tit size={78}><Swap at={t5} base={<>Hai khách, hai <Acc>giỏ hàng</Acc></>} steps={[[t6, <>Nhìn theo <Acc c={C.ok}>khách</Acc>, đừng nhìn theo <Acc c={C.bad}>mã</Acc></>]]} /></Tit>
        <Ng at={t5 + 2} x={120} y={DAT0 - 380} size={380} shirt={SKY} look="long" mood="happy" /><Ng at={s(b, 5, 2.6)} x={1040} y={DAT0 - 380} size={380} shirt={AMBER} look="short" mood="neutral" />
        {[540, 1450].map((x, k) => <Pop key={x} at={k ? w(b, 5, "đúng") : w(b, 5, "ngôi")} kieu="roi" style={{ left: x, top: DAT0 - 210 }}><div style={{ width: 340, height: 206, borderRadius: 14, background: ROSE, boxShadow: "inset -30px 0 0 rgba(28,16,8,.13), inset 0 12px 0 rgba(255,255,255,.3)", display: "flex", alignItems: "center", justifyContent: "center", gap: 4, paddingRight: 30, boxSizing: "border-box", ...TO(46, "#fff") }}><Mon k={0} c="#FDE68A" size={104} />ngôi sao</div></Pop>)}
        {[0, 1, 2, 3].map((i) => <Pop key={i} at={w(b, 5, "bốn") + i * 6} kieu="roi" style={{ left: 540, top: DAT0 - 210 - (i + 1) * 98 }}><div style={{ width: 340, height: 94, borderRadius: 12, background: ["#14B8A6", AMBER, SKY, "#8B5CF6"][i], boxShadow: "inset -30px 0 0 rgba(28,16,8,.13), inset 0 10px 0 rgba(255,255,255,.3)", display: "flex", alignItems: "center", justifyContent: "center", gap: 18, ...TO(42, "#fff") }}><Mon k={(i + 1) % 4} c="#FFF7ED" size={68} />món đuôi</div></Pop>)}
        <Khi tu={w(b, 5, "đáng") - 4}><Chu at={w(b, 5, "đáng")} x={1360} y={258} w={760} size={78} c={C.ok}>đáng giá hơn</Chu><Ten at={w(b, 5, "đáng") + 6} d="M1120 312 Q1010 312 920 390" c={C.ok} net={13} /></Khi>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        {/* hai phím to: phím ưu tiên bấm được, phím xoá bị khoá */}
        <Moc at={t7} style={{ left: 100, top: 250 }}><div style={{ width: 1720, height: 588, borderRadius: 50, background: "#3F3A37", boxShadow: "inset 0 16px 0 rgba(255,255,255,.12)" }} /></Moc>
        {([[170, C.ok, "Ưu tiên", w(b, 7, "ưu")], [990, "#78716C", "Xoá", w(b, 8, "xoá") - 12]] as const).map(([x, c, t, at], i) => { const an = i ? 0 : muot(f, at + 4, at + 12, 0, 1) - 0.6 * muot(f, at + 16, at + 28, 0, 1); return <div key={t} style={{ position: "absolute", left: x, top: 316, width: 760, height: 456, opacity: ti(f, t7 + 6 + i * 4) }}><div style={{ position: "absolute", inset: "40px 0 0 0", borderRadius: 50, background: "#1C1917" }} /><div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 410, borderRadius: 50, background: i ? c : pha(f, at + 2, "#78716C", "#10B981"), transform: `translateY(${32 * an}px)`, boxShadow: "inset 0 18px 0 rgba(255,255,255,.25)", display: "grid", placeItems: "center", paddingRight: i ? 280 : 0, boxSizing: "border-box", ...TO(130, "#fff") }}>{t}</div></div>; })}
        <Khi tu={t8 - 2}><Pop at={w(b, 8, "không")} kieu="roi" style={{ left: 1385, top: 346, zIndex: 4 }}><Icon name="lock" size={330} /></Pop></Khi>
        <Tit size={84}><Swap at={t7} base={<>Pareto chỉ <Acc c={C.ok}>ưu tiên cái gì</Acc></>} steps={[[t8, <>Không chỉ <Acc c={C.bad}>xoá cái gì</Acc></>]]} /></Tit>
      </Phase>
    </>
  );
};

/* ---------- 04. Pareto ngược: chồng thư khiếu nại ---------- */
const ERR = [41, 27, 9, 7, 5, 4, 3, 2, 2]; // 4/9 loại chạm 80%
const PROFIT = [52, 29, 6, 3, 2, 2, 1, 1, 1, 1, 1, 1]; // 2/12 mã chạm 80%
const THU = [46, 34, 5, 4, 3, 2, 2, 2, 1, 1]; // 10 loại lỗi, 100 thư: 2 loại đầu = 80
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), day = 760, X = (i: number) => 112 + i * 172, sua = w(b, 3, "sửa"), xep = muot(f, w(b, 3, "xếp"), w(b, 3, "xếp") + 20, 0, 1); let dem = 0;
  return (
    <>
      <Phase from={0}>
        <Dat y={day} h={8} />
        <Tit size={78}><Swap at={2} base={<>Soi <Acc c={C.bad}>cái xấu</Acc> cũng y vậy</>} steps={[[sua - 4, <>Sửa <Acc c={C.ok}>hai cột này</Acc> trước</>], [t2, <>Vài lý do, phần lớn <Acc c={C.bad}>đơn hoàn</Acc></>], [t1, <><Acc c={C.bad}>20%</Acc> loại lỗi, <Acc c={C.bad}>80%</Acc> khiếu nại</>]]} /></Tit>
        {THU.map((n, i) => Array.from({ length: n }, (_, j) => { const k = dem++, at = 6 + ((k * 61) % 100) * 0.62, r = 1 - muot(f, at, at + 14, 0, 1), y = day - 10 * (j + 1); return f < at ? null : <div key={`${i}-${j}`} style={{ position: "absolute", left: X(i), top: y, width: 148, height: 9, borderRadius: 3, background: i < 2 ? pha(f, t1 + 4, "#C7B8B0", j % 2 ? "#EF4444" : "#DC2626") : j % 2 ? "#C7B8B0" : "#B5A59C", transform: `translate(${((k * 37) % 90 - 45) * r}px, ${-r * r * 420}px) rotate(${r * 26 * (k % 2 ? 1 : -1)}deg)`, opacity: Math.min(1, (1 - r) * 3) }} />; }))}
        {["giao trễ", "vỡ hàng", "sai màu", "thiếu món", "sai size", "hết hạn", "sai giá", "quà tặng", "đóng gói", "khác"].map((t, i) => <Chu key={t} at={4 + i * 2} x={X(i) + 74} y={day + 16} w={178} size={38} c={i < 2 ? "#B91C1C" : C.ink2} dam={700}>{t.split(" ")[0]}<br />{t.split(" ")[1] ?? ""}</Chu>)}
        <Khi tu={t1} den={t3}><Pop at={w(b, 1, "tám")} style={{ left: 560, top: 260 }}><div style={{ ...TO(230, C.bad), lineHeight: 1 }}>80%</div></Pop><Chu trai at={w(b, 1, "khiếu")} x={576} y={500} w={900} size={72}>khiếu nại</Chu>
          <Pop at={w(b, 2, "đơn")} kieu="roi" style={{ left: 1300, top: 300 }}><div style={{ transform: `rotate(${Math.sin(f / 9) * 3}deg)`, transformOrigin: "50% 100%" }}><Thung size={330} nhan={<span style={{ fontSize: 40 }}>hoàn</span>} /></div></Pop></Khi>
        <Khi tu={t3}><Ng at={t3 + 2} x={1330} y={day - 440} size={440} shirt={SKY} look="glasses" mood="neutral" moc={[[sua, "happy"]]} /><Pop at={t3 + 6} style={{ left: 1160, top: 500, zIndex: 3 }}><div style={{ transform: `rotate(${Math.sin(f / 6) * 14}deg)` }}><Icon name="wrench" size={220} /></div></Pop>
          {[0, 1].map((i) => <Pop key={i} at={sua + i * 10} kieu="roi" style={{ left: X(i) + 12, top: day - 10 * THU[i] - 144 }}><div style={{ width: 124, height: 124, borderRadius: 62, background: C.ok, display: "grid", placeItems: "center", ...TO(84, "#fff"), lineHeight: 1 }}>{i + 1}</div></Pop>)}<svg width={700} height={40} style={{ position: "absolute", left: 480, top: 590 }}><path d={`M10 20 H${10 + 560 * xep}`} stroke="#A8A29E" strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" /></svg><Khi tu={w(b, 3, "thay")}><Chu at={w(b, 3, "thay")} x={800} y={480} w={620} size={52} c={C.ink3}>đuôi: để sau</Chu></Khi></Khi>
        <Note top={862}>số minh hoạ · 100 thư khiếu nại, mỗi lá là một vạch</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: /pareto-contribution trên lợi nhuận gộp ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const byRev = f >= s(b, 3) && f < s(b, 4);
  const byErr = f >= s(b, 4);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "lợi")} style={{ position: "relative" }}><Tag size={34}>Metric “Lợi nhuận gộp”: định nghĩa một lần</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)}>
        <Pop at={s(b, 1)} style={{ left: 260, top: 150, width: 1400 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>/pareto-contribution chiều: {byErr ? "loại lỗi" : "sản phẩm"} · chỉ số: {byErr ? "số khiếu nại" : byRev ? "doanh thu" : "lợi nhuận gộp"}</UserBubble></div>
              <Pop at={s(b, 2)} style={{ position: "relative", display: "flex", gap: 30, marginTop: 22, alignItems: "center" }}>
                <ParetoChart key={byErr ? "e" : byRev ? "r" : "p"} vals={byErr ? ERR : byRev ? REV : PROFIT} at={byErr ? s(b, 4) : byRev ? s(b, 3) : s(b, 2)} W={760} H={330} head={byErr ? 4 : byRev ? 4 : 2} color={byErr ? ROSE : byRev ? SKY : EMERALD} tail="#E7E5E4" line80At={s(b, 2, 1)} />
                <Card style={{ padding: 26, flex: 1 }}>
                  <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>{byErr ? "Loại lỗi" : "Mã hàng"} tạo 80% {byErr ? "khiếu nại" : byRev ? "doanh thu" : "lợi nhuận"}</div>
                  <div style={{ font: `800 80px ${DISPLAY}`, color: byErr ? C.bad : byRev ? SKY : C.ok }}>{byErr ? "4 / 9" : byRev ? "27%" : "17%"}</div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
                    <Tag color={!byRev && !byErr ? "#fff" : C.ink} bg={!byRev && !byErr ? EMERALD : C.bg2} size={22}>Lợi nhuận gộp</Tag>
                    <Tag color={byRev ? "#fff" : C.ink} bg={byRev ? SKY : C.bg2} size={22}>Doanh thu</Tag>
                    <Tag color={byErr ? "#fff" : C.ink} bg={byErr ? ROSE : C.bg2} size={22}>Loại lỗi</Tag>
                  </div>
                </Card>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 260, top: 790 }}><Tag color={C.ink3} bg={C.bg2} size={24}>số minh hoạ</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Bộ rễ nuôi quả + outro ---------- */
const RE = ["M960 640 Q820 690 640 690 T330 780", "M960 640 Q900 740 760 760 T560 822", "M960 640 Q950 740 900 830", "M960 640 Q1000 740 1060 826", "M960 640 Q1040 730 1180 760 T1380 820", "M960 640 Q1110 690 1280 686 T1600 776"];
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), chan = w(b, 2, "đừng"), riu = muot(f, w(b, 1, "xoá") - 10, w(b, 1, "xoá") + 12, 0, 1), lui = muot(f, chan, chan + 22, 0, 1), soi = ti(f, w(b, 1, "ưu"), 14), qua = [[700, 300], [960, 226], [1210, 310]];
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <div style={{ position: "absolute", left: 100, top: 628, width: 1720, height: 212, borderRadius: "10px 10px 40px 40px", background: "#A9793F", boxShadow: "inset 0 14px 0 #7DB98F" }} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{RE.map((d, i) => <React.Fragment key={i}><path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, 2 + i * 2, 26 + i * 2, 0, 1)} stroke="#F3DFC1" strokeWidth={20} fill="none" strokeLinecap="round" /><path d={d} stroke={C.bad} strokeWidth={11} fill="none" strokeLinecap="round" strokeDasharray="2 44" strokeDashoffset={f * 3.4 + i * 9} opacity={ti(f, w(b, 2, "dòng"), 14)} /></React.Fragment>)}
          <path d="M904 650 Q930 520 916 380 H1004 Q990 520 1016 650Z" fill="#92592B" /><path d="M970 380 H1004 Q990 520 1016 650 H980 Q960 520 970 380Z" fill="#1C1008" opacity={0.18} />{[[760, 330, 150], [960, 266, 152], [1170, 330, 150], [860, 400, 110], [1080, 400, 110]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * swing(f, 4 + i * 2, 13, 100)} fill={i % 2 ? "#4CB077" : "#2F8F5B"} />)}
          {qua.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${swing(f, 14 + i * 4, 10, 130)}) rotate(${Math.sin(f / 13 + i) * 5})`}><circle r={74 + 10 * soi} fill="#FDE047" opacity={0.45 * soi} /><circle r={58} fill={ROSE} /><path d="M20 -54 A58 58 0 0 1 20 54 A64 64 0 0 0 20 -54Z" fill="#1C1008" opacity={0.16} /><path d="M0 -30 L8 -9 L31 -8 L13 6 L20 29 L0 16 L-20 29 L-13 6 L-31 -8 L-8 -9Z" fill="#FDE047" /></g>)}</svg>
        {/* rìu nhắm vào rễ, rồi bị chặn lại */}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: riu * (1 - 0.65 * lui), transform: `translate(${1330 + 150 * lui}px, ${400 - 60 * lui}px) rotate(${-38 + 30 * riu + Math.sin(f / 7) * 7 * (1 - lui) - 26 * lui}deg)`, transformOrigin: "90% 90%" }}><svg width={360} height={330} viewBox="0 0 360 330"><path d="M70 90 L300 300" stroke="#B45309" strokeWidth={28} strokeLinecap="round" /><path d="M20 150 Q-10 90 34 30 Q60 70 120 72 L142 96 L92 146 Q40 130 20 150Z" fill="#94A3B8" /><path d="M20 150 Q-10 90 34 30 Q26 90 40 138Z" fill="#E2E8F0" /></svg></div>
        <Khi den={t1 + 2}><Tit size={96}>Nhớ thế này</Tit></Khi>
        <Khi tu={t1} den={t2 + 2}><Chu at={w(b, 1, "ưu")} x={360} y={190} w={560} size={80} c={C.ok}>để ưu tiên:<br />tuyệt vời</Chu><Chu at={w(b, 1, "nguy")} x={1560} y={190} w={560} size={80} c={C.bad}>để xoá:<br />nguy hiểm</Chu></Khi>
        <Khi tu={t2}><Chu at={w(b, 2, "dồn")} x={350} y={190} w={560} size={72}>Dồn lực cho<br /><Acc c="#BE123C">vài quả to</Acc></Chu><Chu at={chan} x={1560} y={190} w={560} size={72}>Đừng chặt<br /><Acc c={C.bad}>rễ nuôi nó</Acc></Chu></Khi>
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Quy luật 80/20" },
  "02": { S: B02, tag: "64/4 · lợi nhuận" },
  "03": { S: B03, tag: "Cái đuôi dài" },
  "04": { S: B04, tag: "Pareto ngược" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_PARETO = LV.total;
export const LongPareto = LV.Video;
