import React from "react";
import { nhac } from "./illus";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note, muot, swing,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon } from "./illus";
import { Xu } from "./dochung";
import { Chu, DAT0, Dau0, Ng, TO, ToTien } from "./canh";
import { Bong, CanDia, Dat, Dau, Lup, Roi, Ten, Vang } from "./vat";
import TJ from "../../videos/do-tin-cay-p-value/timings.json";
import BJ from "../../videos/do-tin-cay-p-value/beats.json";
import { Khi, pha, ti } from "./mem";

/* BẢN DÀI "p-value: đồng xu chín lần ngửa" (slug do-tin-cay-p-value). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   11/1.000 là xác suất thật của đồng xu cân (11/1024). Số còn lại minh hoạ. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "do-tin-cay-p-value");
([["không phẩy không ba", "0,03"], ["không phẩy không năm", "0,05"], ["chín mươi bảy phần trăm", "97%"], ["chín mươi chín phần trăm", "99%"], ["mười tám phẩy bốn phần trăm", "18,4%"], ["một nghìn người", "1.000 người"], ["hai trăm nghìn lượt", "200.000 lượt"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/* ---------- đồ dùng riêng của bài ---------- */
const KQ = [1, 1, 1, 1, 0, 1, 1, 1, 1, 1], VANG = "#FBBF24", DO = "#DC2626";
/** đồng xu tung lên, lật vài vòng rồi rơi về chỗ */
const Tung: React.FC<{ at: number; x: number; y: number; size: number; ngua?: boolean; cao?: number; d?: number }> = ({ at, x, y, size, ngua = true, cao = 120, d = 18 }) => { const f = useCurrentFrame(), p = Math.min(1, Math.max(0, (f - at) / d)); return f < at ? null : <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, at, 4), transform: `translate(${x}px, ${y - 4 * p * (1 - p) * cao}px)` }}><Xu size={size} ngua={ngua} flip={1 - p} /></div>; };
/** chữ p thành nhân vật: mặt nằm trong vòng tròn; noi 0..1 mở miệng */
const ChuP: React.FC<{ size?: number; noi?: number; bi?: number }> = ({ size = 400, noi = 0, bi = 0 }) => <svg width={size * 0.75} height={size} viewBox="0 0 300 400" style={{ display: "block", overflow: "visible" }}><ellipse cx={62} cy={396} rx={70} ry={7} fill="#1C1008" opacity={0.14} /><rect x={22} y={10} width={76} height={384} rx={26} fill={C.acc} /><circle cx={164} cy={136} r={126} fill={C.acc} /><path d="M164 10 A126 126 0 0 1 164 262 Q250 180 164 10Z" fill="#1C1008" opacity={0.16} /><path d="M74 10 H72 Q98 12 98 36 V368 Q98 394 72 394 H66 Q84 200 74 10Z" fill="#1C1008" opacity={0.16} /><path d="M40 34 V210" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.35} /><path d="M112 44 Q136 30 164 30" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.4} /><circle cx={164} cy={138} r={76} fill="#FFFBF2" /><circle cx={140} cy={122} r={11} fill="#292524" /><circle cx={190} cy={122} r={11} fill="#292524" /><circle cx={144} cy={118} r={3.6} fill="#fff" /><circle cx={194} cy={118} r={3.6} fill="#fff" /><path d="M138 164 H192" stroke="#292524" strokeWidth={7} strokeLinecap="round" opacity={1 - noi} /><ellipse cx={165} cy={164} rx={20} ry={14} fill="#9A3412" opacity={noi} /><path d="M132 100 l18 -8 M198 100 l-18 -8" stroke="#292524" strokeWidth={6} strokeLinecap="round" opacity={bi} /></svg>;
/** cái ví da; mo 0..1 hé miệng */
const Vi: React.FC<{ w?: number }> = ({ w: W = 620 }) => <svg width={W} height={W * 0.66} viewBox="0 0 620 410" style={{ display: "block", overflow: "visible" }}><path d="M40 70 Q40 34 80 30 L520 6 Q560 6 562 44 V120 H40Z" fill="#7C3F1D" /><rect x={14} y={66} width={592} height={338} rx={44} fill="#A65A2A" /><path d="M500 66 H562 a44 44 0 0 1 44 44 V360 a44 44 0 0 1 -44 44 H470 Q560 240 500 66Z" fill="#1C1008" opacity={0.15} /><rect x={38} y={90} width={544} height={290} rx={30} fill="none" stroke="#F0C08A" strokeWidth={5} strokeDasharray="20 13" opacity={0.75} /><path d="M50 108 Q56 84 84 84 H300" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.3} /><path d="M606 186 H470 a48 48 0 0 0 0 98 H606Z" fill="#8A4720" /><circle cx={480} cy={235} r={21} fill={VANG} /><circle cx={474} cy={229} r={7} fill="#fff" opacity={0.6} /></svg>;
const ToBac: React.FC<{ w?: number }> = ({ w: W = 210 }) => <svg width={W} height={W * 0.5} viewBox="0 0 210 105" style={{ display: "block", overflow: "visible" }}><rect width={210} height={105} rx={12} fill="#22C55E" /><path d="M0 80 H210 V93 a12 12 0 0 1 -12 12 H12 a12 12 0 0 1 -12 -12Z" fill="#1C1008" opacity={0.17} /><rect x={12} y={12} width={186} height={81} rx={7} fill="none" stroke="#BBF7D0" strokeWidth={4} /><circle cx={105} cy={52} r={29} fill="#BBF7D0" /><text x={105} y={67} textAnchor="middle" style={{ font: `800 42px ${DISPLAY}` }} fill="#15803D">đ</text></svg>;
/** quần jean, đồng xu thò ra khỏi túi */
const QuanJean: React.FC<{ h: number }> = ({ h: H }) => <svg width={H * 0.909} height={H} viewBox="0 0 300 330" style={{ display: "block", overflow: "visible" }}><path d="M42 30 H258 L282 318 H174 L152 146 H148 L126 318 H18Z" fill="#2563EB" /><path d="M222 30 H258 L282 318 H240 Q250 160 222 30Z M126 318 L148 146 H152 L134 318Z M86 318 Q112 200 118 112 L148 146 L126 318Z" fill="#172554" opacity={0.2} /><path d="M66 150 L50 300 M202 150 L214 300" stroke="#93C5FD" strokeWidth={9} strokeLinecap="round" opacity={0.35} /><rect x={36} y={10} width={228} height={34} rx={7} fill="#1D4ED8" /><path d="M44 17 H250" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.35} />{[66, 112, 188, 234].map((x) => <rect key={x} x={x - 6} y={5} width={12} height={44} rx={4} fill="#1E40AF" />)}<circle cx={150} cy={27} r={9} fill={VANG} /><path d="M46 52 Q52 104 108 108 M254 52 Q248 104 192 108" fill="none" stroke="#FCD34D" strokeWidth={3.4} strokeDasharray="9 6" strokeLinecap="round" /><path d="M150 46 V142 M138 50 V108 Q140 130 150 138" fill="none" stroke="#1E3A8A" strokeWidth={4} /><path d="M23 300 H128 M172 300 H277" stroke="#FCD34D" strokeWidth={3} strokeDasharray="9 6" /></svg>;
/** mũ ảo thuật đội lên đầu */
const MuAo: React.FC<{ w: number }> = ({ w: W }) => <svg width={W} height={W * 0.72} viewBox="0 0 220 158" style={{ display: "block", overflow: "visible" }}><path d="M46 8 Q110 -6 174 8 L164 132 H56Z" fill="#312E45" /><path d="M146 2 Q162 4 174 8 L164 132 H136 Q152 60 146 2Z" fill="#000" opacity={0.28} /><path d="M54 98 Q110 112 167 98 L164 132 Q110 142 56 132Z" fill={DO} /><ellipse cx={110} cy={136} rx={106} ry={18} fill="#1E1B2E" /><path d="M12 132 Q60 146 120 146" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.22} /><path d="M66 22 L72 84" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.22} /></svg>;
const Sao: React.FC<{ x: number; y: number; r: number; pha0?: number }> = ({ x, y, r, pha0 = 0 }) => { const f = useCurrentFrame(), k = r * (0.75 + 0.25 * Math.sin(f / 5 + pha0)); return <path d={`M${x} ${y - k * 1.6} Q${x} ${y} ${x + k * 1.6} ${y} Q${x} ${y} ${x} ${y + k * 1.6} Q${x} ${y} ${x - k * 1.6} ${y} Q${x} ${y} ${x} ${y - k * 1.6}Z`} fill={VANG} />; };
const VONG: React.CSSProperties = { borderRadius: 24, textAlign: "center", boxShadow: "0 12px 28px -12px rgba(28,16,8,.45)", background: "#fff" };

/* ---------- 00. Phòng họp gật gù trước con số 0,03 ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), noi = w(b, 3, "vậy");
  const gat = (i: number) => (f < t4 - 2 ? 0 : Math.max(0, Math.sin((f - t4 + 2 - i * 1.5) / 3.6)) * 20 * ti(f, t4 - 2)), lac = f > t7 ? Math.sin((f - w(b, 7, "không")) / 3.4) * 9 * ti(f, w(b, 7, "không")) * muot(f, w(b, 7, "không") + 36, w(b, 7, "không") + 60, 1, 0) : 0, sai = s(b, 6);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dau0 at={0} size={84} base={<>Phòng họp</>} steps={[[t4, <>Cả phòng <Acc>gật</Acc></>], [noi, <>“<Acc c={C.bad}>97% chắc ăn</Acc> rồi”</>], [t2, <>Màn hình ghi: <Acc>p = 0,03</Acc></>], [t1, <>Bản mới <Acc>thắng bản cũ</Acc></>]]} />
        {/* màn hình phòng họp */}
        <Pop at={0} kieu="cuon" style={{ left: 120, top: 222 }}><div style={{ position: "relative", width: 1010, height: 300, boxSizing: "border-box", background: "#fff", border: "16px solid #44403C", borderRadius: 22, boxShadow: "0 14px 30px -14px rgba(28,16,8,.5)" }}>
          <div style={{ position: "absolute", left: 40, right: 40, bottom: 12, height: 5, borderRadius: 3, background: "#A8A29E" }} />
          {([["bản cũ", 18, "#A8A29E", 6], ["bản mới", 21, C.acc, t1]] as [string, number, string, number][]).map(([n, v, c, at], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 70 + i * 225, bottom: 16, width: 200, height: v * 11, borderRadius: "14px 14px 0 0", background: c, boxShadow: "inset -24px 0 0 rgba(28,16,8,.12)", transform: `scaleY(${Math.max(0, swing(f, at, 11, 120))})`, transformOrigin: "50% 100%" }} /><div style={{ position: "absolute", left: 60 + i * 225, bottom: 98, width: 210, textAlign: "center", ...TO(50, "#fff"), opacity: ti(f, at) }}>{n}</div></React.Fragment>)}
          <Pop at={w(b, 2, "p")} kieu="xoay" style={{ left: 525, top: 66, width: 430, textAlign: "center", ...TO(104) }}>p = <span style={{ color: C.acc }}>0,03</span></Pop>
        </div></Pop>
        {([["bob", SKY, 150], ["glasses", EMERALD, 480], ["bun", ROSE, 810], ["short", "#44403C", 1330]] as const).map(([l, c, x], i) => <div key={l} style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transform: `translateY(${gat(i)}px)` }}><Ng at={2 + i * 3} x={x} y={(i === 3 ? 370 : 508)} size={i === 3 ? 410 : 270} shirt={c} look={l} tie={i === 3} mood="neutral" moc={i === 3 ? [[noi, "happy"]] : [[t4, "happy"]]} raise={i === 3 ? nhac(f, noi, t4) : 0} /></div>)}
        <Pop at={0} kieu="moc" style={{ left: 60, top: 758, zIndex: 3 }}><svg width={1800} height={82}><rect width={1800} height={44} rx={16} fill="#B7793C" /><rect y={28} width={1800} height={16} rx={8} fill="#1C1008" opacity={0.2} /><path d="M130 44 H190 V82 H130Z M1610 44 H1670 V82 H1610Z" fill="#8A5527" /></svg></Pop>
        <Bong at={noi} x={1190} y={242} size={58} c={C.acc}>97% chắc ăn!</Bong>
        <Note top={862} />
      </Phase>
      {/* bảng phấn: nghe rất khoa học, mà sai */}
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Nghe rất <Acc>khoa học</Acc></>} steps={[[t6, <>Mà <Acc c={C.bad}>sai</Acc></>]]} />
        <Pop at={t5} kieu="moc" style={{ left: 460, top: 232 }}><svg width={960} height={DAT0 - 232} style={{ display: "block", overflow: "visible" }}><path d="M130 430 L70 604 M830 430 L890 604" stroke="#8A5527" strokeWidth={24} strokeLinecap="round" /><rect width={960} height={470} rx={18} fill="#A66A33" /><rect x={26} y={26} width={908} height={418} rx={8} fill="#1F5F4A" /><path d="M60 60 L300 50 M700 420 L880 410" stroke="#fff" strokeWidth={16} opacity={0.06} strokeLinecap="round" /><text x={480} y={200} textAnchor="middle" style={{ font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">p = 0,03</text><text x={480} y={360} textAnchor="middle" style={{ font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#FDE68A">nên 97% đúng</text></svg></Pop>
        <Ng at={t5 + 2} x={1390} size={430} shirt="#44403C" tie look="short" mood="happy" moc={[[t6 + 2, "worried"]]} />
        <Pop at={t5 + 4} kieu="moc" style={{ left: 110, top: DAT0 - 380 }}><svg width={320} height={380} viewBox="0 0 320 380" style={{ display: "block", overflow: "visible" }}><path d="M126 20 H194 V150 L300 330 Q316 374 270 374 H50 Q4 374 20 330 L126 150Z" fill="#E4F3FB" /><path d="M86 222 H234 L300 330 Q316 374 270 374 H50 Q4 374 20 330Z" fill="#A855F7" /><path d="M210 222 H234 L300 330 Q316 374 270 374 H200 Q260 320 210 222Z" fill="#1C1008" opacity={0.16} />{[0, 1, 2, 3, 4].map((i) => { const u = ((f / 34 + i * 0.21) % 1 + 1) % 1; return <circle key={i} cx={100 + i * 30 + Math.sin(u * 6 + i) * 8} cy={350 - u * 120} r={8 + (i % 3) * 4} fill="#fff" opacity={0.5 * Math.min(1, u * 5, (1 - u) * 5)} />; })}<path d="M126 20 H194 V150 L300 330 Q316 374 270 374 H50 Q4 374 20 330 L126 150Z" fill="none" stroke="#9CC7DD" strokeWidth={9} strokeLinejoin="round" /><rect x={112} y={6} width={96} height={26} rx={13} fill="#9CC7DD" /></svg></Pop>
        <Dau at={sai} x={700} y={330} size={210} goc={-9}>SAI</Dau>
      </Phase>
      {/* chữ p lắc đầu */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>p <Acc c={C.bad}>không hề nói</Acc> bạn đúng bao nhiêu</>} steps={[[t8, <>Vậy nó nói <Acc>cái gì?</Acc></>]]} />
        <Ng at={t7} x={160} size={440} shirt={SKY} look="bob" mood="neutral" moc={[[t8, "blank"]]} />
        <Bong at={w(b, 7, "bạn")} x={440} y={262} size={62}>Tôi đúng mấy %?</Bong>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `rotate(${lac + Math.sin(f / 15) * 1.2}deg)`, transformOrigin: `1290px ${DAT0}px` }}><Pop at={t7 + 2} kieu="moc" style={{ left: 1200, top: DAT0 - 560 }}><ChuP size={560} bi={ti(f, w(b, 7, "không"))} /></Pop></div>
        {[0, 1, 2].map((i) => <Pop key={i} at={t8 + 6 + i * 6} kieu="moc" style={{ left: [960, 1660, 1070][i], top: [420, 330, 610][i], ...TO([190, 210, 130][i], [AMBER, C.acc, ROSE][i]) }}>?</Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 01. Mười lần tung, chín ngửa ---------- */
const PHOI = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1];
const TRUNG = new Set([37, 118, 204, 291, 366, 455, 548, 633, 719, 842, 958]);
/** cỏ ba lá, bốn lá */
const Co: React.FC<{ size: number; la: 3 | 4; c?: string; gio?: number }> = ({ size, la, c = "#4CAF50", gio = 0 }) => <svg width={size} height={size * 1.5} viewBox="0 0 100 150" style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${gio} 50 148)`}><path d="M50 56 Q56 104 48 148" stroke="#2F7D3A" strokeWidth={6} fill="none" strokeLinecap="round" />{Array.from({ length: la }, (_, i) => <g key={i} transform={`translate(50 50) rotate(${(360 / la) * i + (la === 4 ? 45 : 0)})`}><path d="M0 0 C-30 -12 -30 -46 -12 -46 Q-3 -46 0 -36 Q3 -46 12 -46 C30 -46 30 -12 0 0Z" fill={c} /><path d="M0 0 C30 -12 30 -46 12 -46 Q3 -46 0 -36Z" fill="#1C1008" opacity={0.12} /><path d="M0 -4 V-26" stroke="#fff" strokeWidth={3} opacity={0.4} strokeLinecap="round" /></g>)}</g></svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13);
  const lup = muot(f, t2 - 6, t2 + 12, 0, 1) - muot(f, t3 + 2, t3 + 18, 0, 1), dao = muot(f, t4, t4 + 22, 0, 1), KC = 1.62, laC = w(b, 12, "chuyện"), quet = muot(f, t12 + 14, laC + 6, 0, 1);
  const nho = muot(f, w(b, 13, "nhỏ") - 6, w(b, 13, "khó") + 16, 0, 1), pv = 0.5 - 0.49 * nho;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Lấy <Acc c="#B45309">một đồng xu</Acc></>} steps={[[t4, <>Hỏi <Acc>ngược lại</Acc> đã</>], [t3, <>Khoan nghi</>], [t2, <>Nghi không?</>], [w(b, 1, "chín"), <>10 lần tung, <Acc c="#B45309">9 lần ngửa</Acc></>], [t1, <>Tung <Acc>10 lần</Acc></>]]} />
        <Ng at={0} x={110} size={450} shirt={SKY} look="bob" mood="happy" moc={[[t2, "blank"], [t3 + 4, "neutral"]]} raise={nhac(f, -99, t2)} />
        <Pop at={2} kieu="moc" style={{ left: 640, top: 246 }}><svg width={1170} height={DAT0 - 246}><rect width={1170} height={DAT0 - 246} rx={34} fill="#B7793C" /><rect x={24} y={24} width={1122} height={DAT0 - 294} rx={22} fill="#155E4B" /><rect x={24} y={24} width={1122} height={18} rx={9} fill="#1C1008" opacity={0.25} /></svg></Pop>
        {/* đồng xu đầu tiên, to, lật giữa khay */}
        <Khi den={t1 + 6}><div style={{ position: "absolute", left: 1050, top: 350, transform: `translateY(${-Math.abs(Math.sin(f / 7)) * 60}px)` }}><Xu size={350} flip={(f / 60) % 1} /></div></Khi>
        {KQ.map((k, i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${dao * 0}px, 0)` }}><Tung at={t1 + 2 + i * 3.6} x={694 + (i % 5) * 216} y={i < 5 ? 306 : 556} size={200} ngua={!!k} cao={i < 5 ? 40 : 150} /></div>)}
        {/* kính lúp soi rồi cất */}
        {lup > 0 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: Math.min(1, lup * 3), transform: `translate(${1900 - 760 * lup + Math.sin(f / 7) * 60 * lup}px, ${420}px)` }}><Lup size={420} /></div>}
        <Khi tu={t4}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 5 }}><path d="M1560 700 Q1680 720 1680 560 Q1680 400 1500 420 L980 420" fill="none" stroke="#fff" strokeWidth={44} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - dao} /><path d="M1040 340 L950 420 L1040 500" fill="none" stroke="#fff" strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" opacity={muot(dao, 0.8, 1, 0, 1)} /></svg></Khi>
      </Phase>
      {/* đồng xu cân cho ra bao nhiêu ngửa: phân phối thật của 1.024 lượt */}
      <Phase from={t5} to={t8 - 2}>
        <Dau0 at={t5} size={80} base={<>Nếu đồng xu <Acc>bình thường</Acc>…</>} steps={[[t7, <>Có. Mà <Acc c={C.bad}>hiếm</Acc></>], [t6, <><Acc c="#047857">Có</Acc></>], [w(b, 5, "thì"), <>…có khi nào ra 9 ngửa không?</>]]} />
        <Ng at={t5} x={90} y={782 - 330} size={330} shirt={SKY} look="bob" mood="neutral" moc={[[t6, "happy"], [t7, "blank"]]} />
        <Dat y={782} />
        {PHOI.map((n, i) => { const x = 440 + i * 124, H = n * KC, nong = i > 8, g = muot(f, t5 + 8, w(b, 5, "ra") + 8, 0, 1); return <React.Fragment key={i}><div style={{ position: "absolute", left: x, top: 782 - H, width: 108, height: H, borderRadius: H > 20 ? "12px 12px 0 0" : 2, background: `repeating-linear-gradient(0deg, rgba(120,53,15,.28) 0 3px, transparent 3px 17px), linear-gradient(90deg, transparent 80%, rgba(28,16,8,.14) 80%), ${nong ? pha(f, t6, VANG, DO) : pha(f, t6, VANG, "#E5D5AE")}`, transform: `scaleY(${g})`, transformOrigin: "50% 100%" }} /><div style={{ position: "absolute", left: x - 10, top: 788, width: 128, textAlign: "center", ...TO(46, nong ? pha(f, t6, "#78716C", DO) : "#78716C"), opacity: ti(f, t5 + 2 + i) }}>{i}</div>
          {n > 40 && [0, 1, 2].map((j) => { const T = 26, at = t5 + 8 + ((i * 11 + j * 29) % 40), r = f - at, u = Math.min(1, r / T), dinh = 782 - H * g - 50; return r < 0 || r > T || g >= 1 ? null : <div key={j} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: Math.min(1, u * 5, (1 - u) * 6), transform: `translate(${x + 24}px, ${226 + (Math.max(236, dinh) - 226) * u * u}px)` }}><Xu size={60} flip={u} /></div>; })}</React.Fragment>; })}
        <Pop at={t6 + 2} kieu="xoay" style={{ left: 1490, top: 420, width: 330, zIndex: 4 }}><div style={{ ...VONG, padding: "8px 0 16px", ...TO(68, DO) }}>9 ngửa<br />trở lên</div></Pop><Ten at={t6 + 8} d="M1650 610 V735" c={DO} net={14} />
        <Note top={862}>cột: số lần ngửa trong 10 lần tung, đồng xu cân · tính đúng theo xác suất</Note>
      </Phase>
      {/* một nghìn người cùng tung */}
      <Phase from={t8} to={t12 - 2}>
        <Dau0 at={t8} size={80} base={<><Acc>1.000 người</Acc>, mỗi người tung 10 lần</>} steps={[[t11, <>Đó, <Acc>chính là p</Acc></>], [t10, <><Acc c={C.bad}>11</Acc> trên 1.000</>], [t9, <>Chừng <Acc c={C.bad}>11 người</Acc> ra 9 ngửa trở lên</>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 1000 }, (_, i) => { const cot = i % 50, h = Math.floor(i / 50), x = 116 + cot * 34.4, y = 262 + h * 30, at = t8 + cot * 0.35 + h * 0.5, hot = TRUNG.has(i), kh = ti(f, t9 + 4, 14), o = ti(f, at, 6), r = ((f + (i * 37) % 60) % 60) / 14, nem = r < 1 ? 4 * r * (1 - r) : 0; return o <= 0 ? null : <g key={i} opacity={o * (hot ? 1 : 1 - 0.72 * kh)} transform={`translate(${x} ${y})`} fill={hot ? pha(f, t9 + 4, "#94A3B8", DO) : ["#94A3B8", "#A8B4C4", "#8593A8"][i % 3]}><circle cy={-13} r={5.4 + (hot ? 2.4 * kh : 0)} /><path d={hot ? `M-9 6 C-9 -6 -6 -8 0 -8 C6 -8 9 -6 9 6Z` : "M-8 6 C-8 -5 -5 -7 0 -7 C5 -7 8 -5 8 6Z"} />{nem > 0 && kh < 1 && <circle cx={6} cy={-14 - nem * 15} r={4} fill={VANG} opacity={1 - kh} />}</g>; })}</svg>
        {[...TRUNG].map((_, i) => <Ng key={i} at={t9 + 20 + i * 3} x={100 + i * 156} size={168} shirt={[SKY, ROSE, AMBER, EMERALD, C.acc][i % 5]} look={(["short", "bob", "long", "glasses", "bun", "curly"] as const)[i % 6]} mood="happy" />)}
        <Pop at={t10} kieu="xoay" style={{ left: 480, top: 300, width: 960, zIndex: 4 }}><div style={{ ...VONG, padding: "20px 0 34px", ...TO(170) }}><span style={{ color: DO }}>11</span> / 1.000<div style={{ ...TO(96, C.acc), opacity: ti(f, t11), marginTop: 6 }}>p = 0,011</div></div></Pop>
        <Note top={862}>11/1.000 là xác suất thật của đồng xu cân, đã làm tròn</Note>
      </Phase>
      {/* bãi cỏ ba lá, dễ gặp cỏ bốn lá tới đâu */}
      <Phase from={t12} to={t13 - 2}>
        <Dau0 at={t12} size={80} base={<>Nếu <Acc>chẳng có gì lạ</Acc>…</>} steps={[[laC, <>…chuyện lạ cỡ này <Acc c="#B45309">dễ gặp tới đâu?</Acc></>]]} />
        <Pop at={t12} kieu="moc" style={{ left: 100, top: 230 }}><div style={{ width: 1720, height: DAT0 - 230, borderRadius: 30, background: "linear-gradient(#DDF3C4,#A9D977)" }} /></Pop>
        {Array.from({ length: 33 }, (_, i) => { const h = Math.floor(i / 11), c = i % 11, la4 = i === 18, S0 = [112, 128, 142][h] * (la4 ? 1 + 0.45 * ti(f, laC + 4, 16) : 1); return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: la4 ? 2 : 1 }}><Pop at={t12 + 2 + c * 1.2 + h * 3} kieu="moc" style={{ left: 134 + c * 154 + (h % 2) * 34 - 10 - (la4 ? 29 * ti(f, laC + 4, 16) : 0), top: 236 + h * 190 }}><Co size={S0} la={la4 ? 4 : 3} c={la4 ? pha(f, laC + 4, "#4CAF50", "#F59E0B") : ["#4CAF50", "#5DB85F", "#43A047"][i % 3]} gio={Math.sin(f / 16 + i) * 4} /></Pop></div>; })}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t12 + 12), transform: `translate(${190 + 930 * quet}px, ${300 + Math.sin(quet * Math.PI * 2.5) * 110 * (1 - quet) + 14 * quet}px)` }}><Lup size={440} /></div>
      </Phase>
      {/* cái ô "hên xui" co lại theo p */}
      <Phase from={t13}>
        <Dat y={DAT0} />
        <Dau0 at={t13} size={84} base={<>p nhỏ: khó <Acc c={C.bad}>đổ cho hên xui</Acc></>} />
        <svg width={1000} height={620} style={{ position: "absolute", left: 100, top: 218 }}>{Array.from({ length: 64 }, (_, i) => { const x = 30 + ((i * 131) % 907), y = (f * 13 + i * i * 53) % 640, che = Math.abs(x - 470) < 330 - 235 * nho && y > 190; return <path key={i} d={`M${x} ${y} l-8 30`} stroke="#60A5FA" strokeWidth={7} strokeLinecap="round" opacity={che ? 0 : 0.7 * Math.min(1, y / 60, (610 - y) / 60)} />; })}</svg>
        <Ng at={t13} x={370} size={400} shirt={ROSE} look="glasses" mood="happy" moc={[[w(b, 13, "khó"), "worried"]]} />
        <Pop at={t13} kieu="moc" style={{ left: 200, top: 226, zIndex: 3 }}><svg width={740} height={620} viewBox="0 0 740 620" style={{ display: "block", overflow: "visible" }}><path d="M370 210 V520" stroke="none" /><g transform={`translate(370 ${214 + 34 * nho}) scale(${1 - 0.7 * nho})`}><path d="M-6 0 H6 V60 H-6Z" fill="#57504A" /><path d="M-340 20 Q-320 -190 0 -196 Q320 -190 340 20 Q286 -16 226 20 Q170 -16 113 20 Q56 -16 0 20 Q-56 -16 -113 20 Q-170 -16 -226 20 Q-286 -16 -340 20Z" fill={C.acc} /><path d="M0 -196 Q320 -190 340 20 Q286 -16 226 20 Q220 -130 0 -196Z" fill="#1C1008" opacity={0.15} /><path d="M-290 -50 Q-250 -140 -120 -166" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.4} /><text y={-50} textAnchor="middle" style={{ font: `800 92px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">hên xui</text></g></svg></Pop>
        <Chu at={t13 + 2} x={1420} y={330} w={760} size={84}>p =</Chu><div style={{ position: "absolute", left: 1040, top: 430, width: 760, textAlign: "center", opacity: ti(f, t13 + 2), ...TO(250, nho > 0.6 ? DO : C.acc), color: pha(nho * 100, 40, C.acc, DO, 40), fontVariantNumeric: "tabular-nums" }}>{pv.toFixed(2).replace(".", ",")}</div>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Cùng chín ngửa: túi quần bạn hay tay ông ảo thuật ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), mo = muot(f, t1 + 2, t1 + 22, 0, 1), tr = 440 * (1 - muot(f, t3 - 24, t3 - 3, 0, 1)), xu = muot(f, w(b, 2, "móc"), w(b, 2, "ra") + 6, 0, 1);
  const gian = w(b, 8, "gian"), lac = Math.sin((f - t8) / 3.4) * 8 * ti(f, t8) * muot(f, t8 + 36, t8 + 58, 1, 0), gat = f > w(b, 7, "hiếm") ? Math.max(0, Math.sin((f - w(b, 7, "hiếm")) / 3.6)) * 20 * muot(f, w(b, 7, "hiếm") + 16, w(b, 7, "hiếm") + 30, 1, 0) : 0;
  return (
    <>
      {/* đồng xu bị nhốt oan */}
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Vậy là <Acc c={C.bad}>99% đồng xu gian?</Acc></>} steps={[[t1, <><Acc c="#047857">Không!</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 560, top: 226 }}><div style={{ position: "relative", width: 800, height: DAT0 - 226, borderRadius: "26px 26px 0 0", background: "#57504A", overflow: "hidden" }}><div style={{ position: "absolute", left: 34, right: 34, top: 34, bottom: 0, borderRadius: "14px 14px 0 0", background: "#D6CFC6" }} /><div style={{ position: "absolute", left: 34, right: 34, bottom: 0, height: 60, background: "#B8AFA3" }} />
          <div style={{ position: "absolute", left: 200, top: 140 - Math.abs(Math.sin(f / 5)) * 26 * mo }}><Xu size={400} /><svg width={400} height={400} viewBox="0 0 120 120" style={{ position: "absolute", left: 0, top: 0 }}><circle cx={60} cy={56} r={38} fill={VANG} /><circle cx={46} cy={50} r={5} fill="#292524" /><circle cx={74} cy={50} r={5} fill="#292524" /><path d="M48 74 Q60 64 72 74" fill="none" stroke="#7C2D12" strokeWidth={4.5} strokeLinecap="round" opacity={1 - mo} /><path d="M46 68 Q60 84 74 68" fill="none" stroke="#7C2D12" strokeWidth={4.5} strokeLinecap="round" opacity={mo} /><path d="M38 38 l12 5 M82 38 l-12 5" stroke="#7C2D12" strokeWidth={4} strokeLinecap="round" opacity={1 - mo} /></svg></div>
          <svg width={800} height={620} style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-600 * mo}px)` }}>{Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={62 + i * 107} y={0} width={32} height={612} rx={10} fill="#44403C" /><rect x={68 + i * 107} y={0} width={8} height={612} rx={4} fill="#fff" opacity={0.25} /></g>)}<rect x={34} y={110} width={732} height={30} fill="#44403C" /><rect x={34} y={550} width={732} height={30} fill="#44403C" /></svg></div></Pop>
        <Ng at={3} x={120} size={400} shirt="#44403C" tie look="short" mood="blank" moc={[[t1, "neutral"]]} />
        <Ng at={6} x={1410} size={390} shirt={SKY} look="bob" mood="worried" moc={[[t1 + 2, "happy"]]} raise={nhac(f, t1 + 8)} />
      </Phase>
      <Phase from={t2} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Từ <Acc c="#047857">túi quần bạn</Acc></>} steps={[[t6, <>Mà <Acc>tin khác hẳn nhau</Acc></>], [t5, <>Cùng <Acc>một số p</Acc></>], [t4, <>Cùng <Acc c="#B45309">chín lần ngửa</Acc></>], [t3, <>Từ tay <Acc c={C.bad}>ông ảo thuật</Acc></>]]} />
        {/* bên trái: quần jean */}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${tr}px)` }}>
          <Ng at={t2} x={110} size={360} shirt={SKY} look="bob" mood="neutral" moc={[[w(b, 2, "chắc"), "happy"]]} />
          
          <Pop at={t2 + 2} kieu="moc" style={{ left: 460, top: DAT0 - 400 }}><QuanJean h={400} /><svg width={364} height={400} viewBox="0 0 300 330" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><defs><clipPath id="pvtui"><path d="M-90 -200 H300 V108 H108 Q52 104 46 52 H-90Z" /></clipPath></defs><g clipPath="url(#pvtui)"><g transform={`translate(${36 - 16 * xu} ${70 - 74 * xu}) rotate(${-14 * xu} 54 54)`}><Xu size={108} /></g></g></svg></Pop>
          <Bong at={w(b, 2, "chắc")} x={140} y={318} size={58} c="#047857">Hên thôi!</Bong>
        </div>
        {/* bên phải: ông ảo thuật */}
        <Pop at={t3 - 4} kieu="cuon" style={{ left: 980, top: 226 }}><svg width={830} height={DAT0 - 226}><rect width={830} height={DAT0 - 226} rx={26} fill="#7F1D1D" />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 78} 0 H${i * 78 + 40} V${DAT0 - 226} H${i * 78}Z`} fill="#fff" opacity={0.06} />)}<rect width={830} height={30} rx={15} fill={VANG} /></svg></Pop>
        <Ng at={t3} x={1030} size={400} shirt="#1E1B2E" tie look="short" mood="neutral" moc={[[w(b, 3, "nghi"), "happy"]]} /><Pop at={t3 + 6} kieu="roi" dist={60} style={{ left: 1118, top: 342, zIndex: 3 }}><MuAo w={226} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t3 + 10), transform: `translate(1490px, ${590 + Math.sin(f / 9) * 16}px)` }}><Xu size={150} flip={(f / 90) % 1} /></div><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t3 + 10) }}>{[[1450, 580, 14], [1690, 610, 18], [1660, 780, 12], [1460, 760, 10]].map(([x, y, r], i) => <Sao key={i} x={x} y={y} r={r} pha0={i * 1.7} />)}</svg>
        <Bong at={w(b, 3, "nghi")} x={1390} y={284} size={58} c={DO}>Đáng nghi!</Bong>
        {/* cùng một hàng xu, cùng một p */}
        {[0, 1].map((i) => <React.Fragment key={i}><Pop at={t4 + i * 4} kieu="moc" style={{ left: 130 + i * 880, top: 690, zIndex: 5 }}><div style={{ ...VONG, width: 770, height: 132, position: "relative" }}>{KQ.map((k, j) => <div key={j} style={{ position: "absolute", left: 22 + j * 73, top: 32, opacity: muot(f, t5 - 5, t5 + 4, 1, 0) }}><Xu size={68} ngua={!!k} /></div>)}<div style={{ position: "absolute", left: 0, right: 0, top: 6, ...TO(100, C.acc), opacity: ti(f, t5) }}>p = 0,011</div></div></Pop></React.Fragment>)}
        <Pop at={t6} kieu="xoay" style={{ left: 866, top: 430, zIndex: 6 }}><svg width={190} height={190}><circle cx={95} cy={95} r={92} fill="#fff" /><circle cx={95} cy={95} r={84} fill={C.acc} /><path d="M48 74 H142 M48 116 H142 M118 42 L72 148" stroke="#fff" strokeWidth={17} strokeLinecap="round" /></svg></Pop>
      </Phase>
      {/* p chỉ trả lời một câu */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>p chỉ trả lời <Acc>một câu</Acc></>} steps={[[t8, <>Câu này nó <Acc c={C.bad}>không trả lời</Acc></>]]} />
        <Ng at={t7} x={1330} size={440} shirt={EMERALD} look="glasses" mood="neutral" moc={[[w(b, 7, "hiếm") + 14, "happy"], [gian + 10, "blank"]]} />
        <Khi tu={w(b, 7, "hiếm") - 6} den={t8 + 2}><Bong at={w(b, 7, "hiếm") - 6} x={1040} y={270} size={70} duoi="phai">Hiếm không?</Bong><Bong at={w(b, 7, "hiếm") + 8} x={560} y={400} size={82} c="#047857">Hiếm!</Bong></Khi>
        <Khi tu={gian - 4}><Bong at={gian - 4} x={1060} y={270} size={70} duoi="phai" c={DO}>Gian không?</Bong><Bong at={gian + 12} x={600} y={400} size={82} c="#78716C">…</Bong></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${gat}px) rotate(${lac}deg)`, transformOrigin: `300px ${DAT0}px` }}><Pop at={t7} kieu="moc" style={{ left: 190, top: DAT0 - 560 }}><ChuP size={560} noi={(ti(f, w(b, 7, "hiếm") + 8) - ti(f, t8)) * (0.6 + 0.4 * Math.sin(f / 2.5))} bi={ti(f, t8)} /></Pop></div>
      </Phase>
    </>
  );
};

/* ---------- 03. Bấm thử 20 nút thì kiểu gì cũng có một nút hên ---------- */
const MAU = ["#EF4444", "#F97316", "#D97706", "#65A30D", "#059669", "#0D9488", "#0EA5E9", "#3B82F6", "#6366F1", "#8B5CF6"];
const PNUT = ["0,62", "0,31", "0,88", "0,17", "0,45", "0,73", "0,09", "0,54", "0,96", "0,28", "0,40", "0,67", "0,22", "0,03", "0,81", "0,36", "0,12", "0,59", "0,48", "0,75"];
const Bia: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size} viewBox="0 0 300 300" style={{ display: "block", overflow: "visible" }}>{[[146, DO], [112, "#fff"], [80, DO], [48, "#fff"], [20, DO]].map(([r, c]) => <circle key={r} cx={150} cy={150} r={r as number} fill={c as string} />)}<path d="M150 4 A146 146 0 0 1 150 296 A190 190 0 0 0 150 4Z" fill="#1C1008" opacity={0.13} /></svg>;
const MuiTen: React.FC = () => <svg width={300} height={50} viewBox="0 0 300 50" style={{ display: "block", overflow: "visible" }}><path d="M30 25 H282" stroke="#8A5527" strokeWidth={11} strokeLinecap="round" /><path d="M300 25 L268 9 V41Z" fill="#57504A" /><path d="M4 4 H52 L72 25 H24Z M4 46 H52 L72 25 H24Z" fill={AMBER} /><path d="M4 46 H52 L72 25 H24Z" fill="#1C1008" opacity={0.14} /></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), W = 13;
  const xep = w(b, 7, "tháng"), kx = muot(f, xep, xep + 26, 0, 1), nhu = muot(f, w(b, 3, "nút"), w(b, 3, "nút") + 14, 0, 1) - muot(f, t4 - 8, t4 + 4, 0, 1), ban1 = w(b, 8, "đo") - 4, lai = w(b, 9, "đo"), u1 = muot(f, ban1, ban1 + 12, 0, 1), u2 = muot(f, lai, lai + 12, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Chỗ này hay <Acc c={C.bad}>mất tiền</Acc></>} steps={[[t1, <>Thử <Acc c={C.bad}>nhiều quá</Acc></>]]} />
        <Ng at={0} x={120} size={460} shirt={AMBER} look="short" mood="worried" />
        {Array.from({ length: 9 }, (_, i) => { const at = 8 + i * 7, u = Math.min(1, Math.max(0, (f - at) / 34)); return f < at ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: u < 0.3 ? 1 : 4, opacity: ti(f, at, 5) * Math.min(1, (1 - u) * 5), transform: `translate(${860 + (640 + (i % 3) * 90) * u}px, ${430 - Math.sin(u * Math.PI * 0.62) * (150 + (i % 2) * 40) + u * u * 260}px) rotate(${(i % 2 ? -1 : 1) * u * 40}deg)` }}><ToBac w={220} /></div>; })}
        <Pop at={2} kieu="moc" style={{ left: 660, top: DAT0 - 416, zIndex: 2 }}><Vi w={630} /></Pop>
      </Phase>
      {/* bàn thử 20 nút */}
      <Phase from={t2} to={t7 - 2}>
        <Dau0 at={t2} size={80} base={<>20 nút mua hàng, <Acc>đủ màu</Acc></>} steps={[[t6, <>Tự nhiên <Acc c={C.bad}>một nút thắng</Acc></>], [t5, <>20 lần thử, <Acc>hên trúng 1</Acc></>], [t4, <>So từng cái, mốc <Acc>p &lt; 0,05</Acc></>], [t3, <>Thật ra <Acc>nút nào cũng như nhau</Acc></>]]} />
        <Pop at={t2} kieu="moc" style={{ left: 100, top: 222 }}><div style={{ width: 1720, height: DAT0 - 222, borderRadius: 34, background: "#334155", boxShadow: "inset 0 12px 0 rgba(255,255,255,.14), inset 0 -18px 0 rgba(28,16,8,.25)" }} /></Pop>
        {Array.from({ length: 20 }, (_, i) => { const x = 138 + (i % 5) * 332, y = 246 + Math.floor(i / 5) * 143, at = t4 + 10 + i * 6, nhan = Math.max(0, 1 - Math.abs(f - at) / 5), hot = i === W, mo = hot ? 0 : 0.62 * ti(f, t6, 12), nhay = hot ? Math.abs(Math.sin((f - t6) / 6)) * 9 * ti(f, t6) : 0; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: hot ? 4 : 2 }}><Pop at={t2 + 4 + i * 1.6} kieu="moc" style={{ left: x, top: y }}><div style={{ position: "relative", width: 314, height: 132, opacity: 1 - mo }}>
          <div style={{ position: "absolute", left: 0, top: 10, width: 314, height: 70, borderRadius: 22, background: MAU[i % 10], filter: "brightness(.62)" }} />
          <div style={{ position: "absolute", left: 0, top: 0, width: 314, height: 70, borderRadius: 22, background: MAU[i % 10], transform: `translateY(${nhan * 9 - nhay}px)`, boxShadow: "inset 0 9px 0 rgba(255,255,255,.28)", textAlign: "center", ...TO(48, "#fff"), lineHeight: "68px" }}><div style={{ position: "absolute", inset: 0, borderRadius: 22, background: "#94A3B8", opacity: nhu, boxShadow: "inset 0 9px 0 rgba(255,255,255,.28)" }} /><span style={{ position: "relative" }}>Mua</span></div>
          <div style={{ position: "absolute", left: 77, top: 84, width: 160, height: 48, borderRadius: 12, background: hot ? pha(f, t6, "#0F172A", DO) : "#0F172A", textAlign: "center", ...TO(44, "#FDE68A"), lineHeight: "46px" }}><span style={{ opacity: ti(f, at) }}>{PNUT[i]}</span></div>
        </div></Pop></div>; })}
        <Khi tu={t6}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 5 }}><rect x={138 + (W % 5) * 332 - 11} y={246 + Math.floor(W / 5) * 143 - 18} width={336} height={160} rx={30} fill="none" stroke={VANG} strokeWidth={11} /><g transform={`translate(${138 + (W % 5) * 332 + 262} ${246 + Math.floor(W / 5) * 143 - 58})`}><path d="M4 68 L0 18 L26 40 L46 4 L66 40 L92 18 L88 68Z" fill={VANG} stroke="#B45309" strokeWidth={5} strokeLinejoin="round" /></g></svg></Khi>
        <Note top={862}>số minh hoạ · giả sử 20 nút thật ra giống hệt nhau</Note>
      </Phase>
      {/* đem khoe rồi xẹp như bong bóng xì hơi */}
      <Phase from={t7} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Đem đi <Acc>khoe</Acc>…</>} steps={[[xep, <>…tháng sau <Acc c={C.bad}>xẹp</Acc></>]]} />
        <Ng at={t7} x={130} size={440} shirt={AMBER} look="short" mood="happy" moc={[[xep + 8, "worried"]]} raise={nhac(f, -99, xep)} />
        {[[SKY, "long", 1490], [EMERALD, "glasses", 1640]].map(([c, l, x], i) => <Ng key={i} at={t7 + 2 + i * 3} x={(x as number) - 70} size={250} shirt={c as string} look={l as "long"} mood="happy" moc={[[xep + 12, "blank"]]} />)}
        <Pop at={t7} kieu="moc" style={{ left: 640, top: 260 }}><svg width={820} height={DAT0 - 260} viewBox={`0 0 820 ${DAT0 - 260}`} style={{ display: "block", overflow: "visible" }}><rect x={330} y={536} width={160} height={40} rx={10} fill="#57504A" /><g transform={`translate(410 540) rotate(${Math.sin(f / 3) * 5 * Math.sin(kx * Math.PI)}) scale(${1 + 0.12 * Math.sin(kx * Math.PI)} ${1 - 0.8 * kx})`}><path d="M-300 -470 Q0 -540 300 -470 Q400 -430 392 -270 Q396 -110 300 -70 Q120 -30 24 -26 L34 0 H-34 L-24 -26 Q-120 -30 -300 -70 Q-396 -110 -392 -270 Q-400 -430 -300 -470Z" fill={MAU[3]} /><path d="M300 -470 Q400 -430 392 -270 Q396 -110 300 -70 Q120 -30 24 -26 Q380 -160 300 -470Z" fill="#1C1008" opacity={0.15} /><path d="M-330 -330 Q-320 -420 -200 -440" stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.5} /><text y={-215} textAnchor="middle" style={{ font: `800 190px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">Mua</text></g>{kx > 0 && kx < 1 && [0, 1, 2].map((i) => <path key={i} d={`M${500 + i * 50} ${520 - i * 26} q50 -10 90 ${-24 + i * 10}`} stroke="#A8A29E" strokeWidth={10} strokeLinecap="round" fill="none" opacity={Math.sin(kx * Math.PI)} />)}</svg></Pop>
      </Phase>
      {/* vẽ bia trước rồi mới bắn; trúng rồi thì bắn lại */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Chọn trước <Acc>mình đo cái gì</Acc></>} steps={[[w(b, 9, "rồi"), <>…rồi <Acc c="#047857">hãy tin</Acc></>], [lai - 4, <>…thì <Acc>đo lại lần nữa</Acc></>], [t9, <>Lỡ thấy <Acc c="#B45309">cái lạ</Acc>…</>]]} />
        <Ng at={t8} x={120} size={430} shirt={EMERALD} look="glasses" mood="neutral" moc={[[ban1 + 14, "happy"], [t9, "neutral"], [w(b, 9, "tin"), "happy"]]} />
        <Pop at={t8} kieu="moc" style={{ left: 1210, top: 250 }}><svg width={520} height={DAT0 - 250} style={{ display: "block", overflow: "visible" }}><path d="M190 420 L110 580 M330 420 L410 580 M260 440 V570" stroke="#8A5527" strokeWidth={26} strokeLinecap="round" /></svg><div style={{ position: "absolute", left: 10, top: 0 }}><Bia size={500} /></div></Pop>
        <Pop at={t8 + 6} kieu="moc" style={{ left: 470, top: DAT0 - 380 }}><svg width={150} height={380} viewBox="0 0 150 380" style={{ display: "block", overflow: "visible" }}><path d="M30 10 Q140 190 30 370" fill="none" stroke="#8A5527" strokeWidth={20} strokeLinecap="round" /><path d="M30 10 L30 370" stroke="#A8A29E" strokeWidth={5} /></svg></Pop>
        {([[ban1, u1, 500, 0], [lai, u2, 478, 1]] as [number, number, number, number][]).map(([at, u, yd, i]) => <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 4 + i, opacity: ti(f, i ? t9 + 8 : t8 + 8), transform: `translate(${430 + (1176 + i * 26 - 430) * u}px, ${622 + (yd + i * 50 - 622) * u - Math.sin(u * Math.PI) * 60}px) rotate(${-10 * (1 - u) + 8 * u + (u >= 1 ? Math.sin((f - at - 12) * 1.4) * 5 * Math.max(0, 1 - (f - at - 12) / 14) : 0)}deg)`, transformOrigin: "290px 25px" }}><MuiTen /></div>)}
        <Pop at={w(b, 9, "tin")} kieu="xoay" style={{ left: 1600, top: 590, zIndex: 6 }}><svg width={210} height={210}><circle cx={105} cy={105} r={102} fill={EMERALD} /><path d="M58 108 L92 142 L154 74" stroke="#fff" strokeWidth={25} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Ba ổ khoá trên cái ví: hơn bao nhiêu, cái khoảng, rồi mới tới p ---------- */
/** con chó lạp xưởng dài đúng bằng cái khoảng: chân sau ở x0, chân trước ở x1, bụng cách đất */
const Cho: React.FC<{ x0: number; x1: number; y: number; c: string; lo?: number; f: number }> = ({ x0, x1, y, c, lo = 0, f }) => { const TOI = "#1C1008", duoi = Math.sin(f / (lo > 0.5 ? 12 : 3.4)) * (lo > 0.5 ? 4 : 13); return <g><ellipse cx={(x0 + x1) / 2} cy={y + 4} rx={(x1 - x0) / 2 + 60} ry={10} fill={TOI} opacity={0.14} />{[x0 + 34, x1 - 34].map((x, i) => <path key={i} d={`M${x} ${y - 90} V${y - 12} h14`} stroke={c} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}{[x0 + 34, x1 - 34].map((x, i) => <path key={i} d={`M${x} ${y - 90} V${y - 12} h14`} stroke={TOI} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.2} />)}
  <g transform={`rotate(${duoi} ${x0 - 20} ${y - 170})`}><path d={`M${x0 - 14} ${y - 160} Q${x0 - 74} ${y - 190} ${x0 - 80} ${y - 250 + 80 * lo}`} stroke={c} strokeWidth={20} strokeLinecap="round" fill="none" /></g>
  <rect x={x0 - 34} y={y - 206} width={x1 - x0 + 68} height={134} rx={67} fill={c} /><path d={`M${x0 - 30} ${y - 124} Q${x0} ${y - 100} ${x0 + 50} ${y - 100} H${x1 - 40} Q${x1 + 20} ${y - 100} ${x1 + 32} ${y - 128} Q${x1 + 24} ${y - 72} ${x1 - 32} ${y - 72} H${x0 + 32} Q${x0 - 24} ${y - 72} ${x0 - 30} ${y - 124}Z`} fill={TOI} opacity={0.17} /><path d={`M${x0 + 10} ${y - 186} H${x0 + 130}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.4} />
  {[x0 + 2, x1 - 2].map((x, i) => <path key={i} d={`M${x} ${y - 100} V${y - 12} h18`} stroke={c} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
  <g transform={`translate(${x1 + 26} ${y - 236}) rotate(${10 * lo})`}><path d="M-46 60 L-6 10" stroke={c} strokeWidth={76} strokeLinecap="round" /><circle r={56} fill={c} /><path d="M20 -26 H78 Q112 -22 112 4 Q110 32 70 34 H10Z" fill={c} /><path d="M10 14 Q60 26 110 8 Q106 32 70 34 H10Z" fill={TOI} opacity={0.13} /><ellipse cx={108} cy={-10} rx={15} ry={12} fill="#292524" /><circle cx={24} cy={-16} r={8.5} fill="#292524" /><circle cx={27} cy={-19} r={2.8} fill="#fff" /><path d="M58 22 Q76 32 92 20" stroke="#292524" strokeWidth={5} fill="none" strokeLinecap="round" opacity={1 - lo} /><path d="M60 26 Q76 16 90 25" stroke="#292524" strokeWidth={5} fill="none" strokeLinecap="round" opacity={lo} /><path d="M-30 -42 Q-78 -34 -70 28 Q-60 62 -32 46 Q-8 18 -8 -34Z" fill={c} /><path d="M-30 -42 Q-78 -34 -70 28 Q-60 62 -32 46 Q-8 18 -8 -34Z" fill={TOI} opacity={0.32} /></g></g>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13), t14 = s(b, 14), t15 = s(b, 15), t16 = s(b, 16);
  const muoi = w(b, 2, "lên"), K = 21, nghieng = 0.02 + 0.95 * swing(f, w(b, 5, "cả") + 4, 9, 60) - 0.0;
  const X = (v: number) => 480 + v * 134, Y0 = 730, dai1 = muot(f, w(b, 7, "từ") - 4, w(b, 7, "năm") + 8, 0, 1), dai2 = muot(f, w(b, 10, "từ") - 6, w(b, 10, "tám") + 8, 0, 1), lo = ti(f, t11, 14);
  const quet = f < t15 ? Math.sin((f - t13) / 13) * 190 * muot(f, t15 - 26, t15 - 2, 1, 0) : 0, keu = ti(f, t15, 5), dao = w(b, 16, "phải"), kd = muot(f, dao, dao + 14, 0, 1), DT = 560, HX = 1010;
  const cho = (x0: number, x1: number, c: string, l: number) => <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Cho x0={x0} x1={x1} y={Y0} c={c} lo={l} f={f} /></svg>;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Trước khi <Acc c={C.bad}>móc ví</Acc>…</>} steps={[[w(b, 0, "nhìn"), <>…nhìn đủ <Acc>ba thứ</Acc></>]]} />
        <Ng at={0} x={110} size={420} shirt={AMBER} look="short" mood="neutral" />
        <Pop at={0} kieu="moc" style={{ left: 620, top: DAT0 - 560 }}><Vi w={850} /></Pop>
        <Pop at={8} kieu="quet" style={{ left: 600, top: 470 }}><svg width={900} height={90}>{Array.from({ length: 11 }, (_, i) => <rect key={i} x={6 + i * 81} y={24} width={88} height={40} rx={20} fill="none" stroke={i % 2 ? "#94A3B8" : "#64748B"} strokeWidth={15} />)}</svg></Pop>
        {[1, 2, 3].map((n) => <Roi key={n} at={w(b, 0, "đủ") + (n - 1) * 6} x={690 + (n - 1) * 250} y={440} cao={90} z={4}><div style={{ position: "relative" }}><Icon name="lock" size={250} color={[SKY, AMBER, C.acc][n - 1]} /><div style={{ position: "absolute", left: 0, top: 118, width: 250, textAlign: "center", ...TO(104, "#fff") }}><span style={{ display: "inline-block", width: 116, height: 116, lineHeight: "108px", borderRadius: 58, background: "#292524" }}>{n}</span></div></div></Roi>)}
      </Phase>
      {/* hơn bao nhiêu: hai ống nghiệm */}
      <Phase from={t1} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Một, <Acc>hơn bao nhiêu</Acc></>} steps={[[t4, <><Acc c="#047857">Có thật</Acc></>], [t3, <>Đo trên <Acc>200.000 lượt</Acc></>], [muoi, <>Từ 18% lên <Acc>18,4%</Acc></>]]} />
        {([["bản cũ", 18, "18%", "#A8A29E", t2 - 4, 150], ["bản mới", 18.4, "18,4%", C.acc, muoi, 470]] as [string, number, string, string, number, number][]).map(([n, v, so, c, at, x], i) => { const g = Math.max(0, swing(f, at, 12, 90)); return <React.Fragment key={n}><Pop at={t1 + i * 4} kieu="moc" style={{ left: x, top: 330 }}><svg width={260} height={DAT0 - 330} viewBox={`0 0 260 ${DAT0 - 330}`} style={{ display: "block", overflow: "visible" }}><path d={`M10 10 V${DAT0 - 372} a42 42 0 0 0 42 42 H208 a42 42 0 0 0 42 -42 V10Z`} fill="#EAF6FC" /><clipPath id={`pvo${i}`}><path d={`M10 0 V${DAT0 - 372} a42 42 0 0 0 42 42 H208 a42 42 0 0 0 42 -42 V0Z`} /></clipPath><g clipPath={`url(#pvo${i})`}><rect x={10} y={DAT0 - 330 - v * K * g} width={240} height={v * K * g + 40} fill={c} /><rect x={196} y={DAT0 - 330 - v * K * g} width={54} height={v * K * g + 40} fill="#1C1008" opacity={0.13} /></g><path d={`M10 10 V${DAT0 - 372} a42 42 0 0 0 42 42 H208 a42 42 0 0 0 42 -42 V10`} fill="none" stroke="#9CC7DD" strokeWidth={9} /><rect x={-6} y={0} width={272} height={22} rx={11} fill="#9CC7DD" /><path d="M42 60 V360" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.55} /></svg></Pop><Chu at={at + 4} x={x + 130} y={222} w={340} size={96} c={i ? C.acc : "#57534E"}>{so}</Chu><Chu at={t1 + 6 + i * 4} x={x + 130} y={730} w={260} size={56} c={pha(f, at + 2, "#57534E", "#FFFFFF")}>{n}</Chu></React.Fragment>; })}
        <Khi tu={muoi + 10}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M120 ${DAT0 - 18 * K} H760`} stroke={C.ink} strokeWidth={5} strokeDasharray="16 12" /></svg></Khi>
        <Ng at={t1 + 4} x={860} size={330} shirt={SKY} look="bob" mood="neutral" moc={[[t4, "happy"]]} /><Khi tu={muoi + 14} den={t3 + 2}><Chu at={muoi + 14} x={1420} y={380} w={640} size={150} c={C.acc}>+0,4</Chu><Chu at={muoi + 18} x={1420} y={556} w={640} size={76}>điểm</Chu></Khi>
        {/* đám đông 200.000 lượt */}
        <Khi tu={t3 - 2}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 200 }, (_, i) => { const c = i % 20, h = Math.floor(i / 20), k = ti(f, t3 + c * 0.7 + h * 1.4, 7); return k <= 0 ? null : <g key={i} transform={`translate(${1216 + c * 31} ${560 + h * 30}) scale(${1.15 * k})`} fill={i % 2 ? C.acc : "#A8A29E"}><circle cy={-13} r={6} /><path d="M-9 7 C-9 -5 -6 -7 0 -7 C6 -7 9 -5 9 7Z" /></g>; })}</svg></Khi>
        <Pop at={w(b, 3, "p")} kieu="xoay" style={{ left: 1220, top: 250, width: 570 }}><div style={{ ...VONG, padding: "10px 0 22px", ...TO(120) }}>p = <span style={{ color: C.acc }}>0,02</span></div></Pop>
        <Dau at={t4} x={1250} y={620} size={96} c={C.ok} goc={-6}>CÓ THẬT</Dau>
        <Note top={862}>số minh hoạ · mỗi hình người là 1.000 lượt · ống vẽ đúng tỷ lệ từ 0</Note>
      </Phase>
      {/* cân: 0,4 điểm nhẹ hều, đổi quy trình nặng trịch */}
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Đổi cả quy trình vì chừng đó?</>} steps={[[w(b, 5, "có"), <>…<Acc c={C.bad}>có bõ không?</Acc></>]]} />
        <div style={{ position: "absolute", left: 380, top: 290 }}><CanDia w={1180} nghieng={nghieng} trai={<div style={{ textAlign: "center", ...TO(76, C.acc) }}><div style={{ display: "grid", placeItems: "center" }}><Xu size={80} /></div>+0,4</div>} phai={<svg width={300} height={270} viewBox="0 0 300 270" style={{ display: "block", overflow: "visible" }}><rect x={10} y={90} width={280} height={180} rx={18} fill="#64748B" /><rect x={236} y={90} width={54} height={180} rx={18} fill="#1C1008" opacity={0.17} /><path d="M50 90 V20 H100 V90 M130 90 V44 H176 V90" fill="#475569" /><g transform={`rotate(${f * 2} 224 62)`}>{[0, 45, 90, 135].map((a) => <rect key={a} x={214} y={12} width={20} height={100} rx={5} fill={AMBER} transform={`rotate(${a} 224 62)`} />)}<circle cx={224} cy={62} r={36} fill={AMBER} /><circle cx={224} cy={62} r={14} fill="#fff" /></g><text x={146} y={168} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">cả quy</text><text x={146} y={232} textAnchor="middle" style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">trình</text></svg>} /></div>
        <Ng at={t5} x={90} size={340} shirt={AMBER} look="short" mood="neutral" moc={[[w(b, 5, "có"), "worried"]]} />
      </Phase>
      {/* cái khoảng là con chó lạp xưởng: chân nào đứng bên bùn thì lo */}
      <Phase from={t6} to={t13 - 2}>
        <Dau0 at={t6} size={84} base={<>Hai, <Acc>cái khoảng</Acc></>} steps={[[t12, <>Vậy thì <Acc c="#B45309">đo thêm đã</Acc></>], [t11, <>Có khi còn <Acc c={C.bad}>tệ hơn</Acc></>], [w(b, 10, "mà"), <>…mà khoảng <Acc c="#B45309">từ −2 tới 8</Acc></>], [t10, <>Cũng hơn 3 điểm…</>], [t9, <>Cả khoảng đều hơn: <Acc c="#047857">làm!</Acc></>], [t8, <><Acc c="#047857">Cả khoảng đều hơn</Acc></>], [t7, <>Hơn 3 điểm, <Acc>từ 1 tới 5</Acc></>]]} />
        <Pop at={t6} kieu="moc" style={{ left: 100, top: 250 }}><svg width={1720} height={DAT0 - 250} style={{ display: "block" }}><defs><clipPath id="pvdat"><rect width={1720} height={DAT0 - 250} rx={30} /></clipPath></defs><g clipPath="url(#pvdat)"><rect width={1720} height={600} fill="#EAF5FC" /><rect x={0} y={Y0 - 250} width={X(0) - 100} height={200} fill="#C9917E" /><rect x={0} y={Y0 - 250} width={X(0) - 100} height={20} fill="#E3B3A3" />{[0, 1, 2].map((i) => <ellipse key={i} cx={60 + i * 130} cy={Y0 - 250 + 60 + (i % 2) * 24} rx={34} ry={7} fill="#8E5B4A" opacity={0.4} />)}<rect x={X(0) - 100} y={Y0 - 250} width={1500} height={200} fill="#A5D66F" /><rect x={X(0) - 100} y={Y0 - 250} width={1500} height={20} fill="#6BAA3A" /></g></svg></Pop>
        {[-2, 1, 3, 5, 8].map((v) => <Chu key={v} at={t6 + 4} x={X(v)} y={Y0 + 26} w={130} size={58} c={v < 0 ? "#7F1D1D" : "#2F4F12"}>{v < 0 ? "−2" : `+${v}`}</Chu>)}
        <Pop at={t6 + 2} kieu="moc" style={{ left: X(0) - 90, top: 366 }}><svg width={180} height={DAT0 - 366}><rect x={82} y={60} width={16} height={384} fill="#57504A" /><rect width={180} height={92} rx={18} fill="#57504A" /><text x={90} y={68} textAnchor="middle" style={{ font: `800 66px ${DISPLAY}` }} fill="#fff">0</text></svg></Pop>
        <Chu at={t6 + 8} x={260} y={300} w={300} size={64} c="#991B1B">tệ hơn</Chu><Chu at={t6 + 8} x={1560} y={300} w={420} size={64} c="#3F6212">tốt hơn</Chu>
        <Khi den={t10 + 4} d={9}><Pop at={t6 + 6} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: Y0 }}>{cho(X(3) - 70 - (X(2) - X(0) - 70) * dai1, X(3) + 70 + (X(2) - X(0) - 70) * dai1, pha(f, t8, "#D08A4A", "#34B27B"), 0)}</Pop><Dau at={t9} x={1390} y={416} size={110} c={C.ok} goc={-6}>LÀM</Dau></Khi>
        <Khi tu={t10 + 4} d={9}>{cho(X(3) - 70 - (X(5) - X(0) - 70) * dai2, X(3) + 70 + (X(5) - X(0) - 70) * dai2, "#D08A4A", lo)}</Khi>
        <Khi tu={t11 + 2}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><ellipse cx={X(-2) + 10} cy={Y0 - 50} rx={92} ry={86} fill="none" stroke={DO} strokeWidth={12} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - muot(f, t11 + 2, t11 + 18, 0, 1)} /></svg></Khi>
        <Dau at={t12} x={800} y={322} size={100} c="#B45309" goc={-5}>ĐO THÊM</Dau>
        <Note top={862}>điểm phần trăm · số minh hoạ</Note>
      </Phase>
      {/* máy dò kim loại */}
      <Phase from={t13}>
        <div style={{ position: "absolute", left: 100, top: 100, width: 1720, height: DAT0 - 100, borderRadius: 30, overflow: "hidden", background: "linear-gradient(#CFE8FA,#FBF6EA 62%)", opacity: ti(f, t13) }}><svg width={1720} height={DAT0 - 100}><path d={`M0 ${DT - 100} H1720 V740 H0Z`} fill="#D9A866" /><path d={`M0 ${DT - 100} H1720 V${DT - 74} H0Z`} fill="#EBC88C" /><path d={`M0 ${DT + 60} H1720 V740 H0Z`} fill="#1C1008" opacity={0.1} />{Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={(i * 211) % 1700 + 10} cy={DT - 40 + ((i * 67) % 190)} rx={9 + (i % 3) * 5} ry={5 + (i % 2) * 3} fill="#8A5A2B" opacity={0.4} />)}</svg></div>
        <Dau0 at={t13} size={84} top={122} base={<>Ba, rồi mới tới <Acc>p</Acc></>} steps={[[t16, <>Vàng hay nắp chai? <Acc c="#B45309">Phải đào</Acc></>], [t15, <><Acc c={C.bad}>Bíp!</Acc> Dưới đó có gì đó</>], [t14, <>p như <Acc>máy dò kim loại</Acc></>]]} />
        {/* vật chôn dưới đất và hố đào */}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${HX - 190 * kd} ${DT} Q${HX - 150 * kd} ${DT + 252 * kd} ${HX} ${DT + 252 * kd} Q${HX + 150 * kd} ${DT + 252 * kd} ${HX + 190 * kd} ${DT}Z`} fill="#7A4A22" /></svg>
        <div style={{ position: "absolute", left: HX - 105, top: DT + 44, opacity: keu * (1 - ti(f, t16 - 2)) }}><svg width={210} height={180}><ellipse cx={105} cy={92} rx={92} ry={78} fill="#7A4A22" opacity={0.55} /><text x={105} y={136} textAnchor="middle" style={{ font: `800 130px ${DISPLAY}` }} fill="#fff">?</text></svg></div>
        <Roi at={t16} x={HX - 190} y={DT + 84} cao={0} z={2}><Vang size={170} /></Roi><Roi at={w(b, 16, "nắp")} x={HX + 30} y={DT + 72} cao={0} z={2}><svg width={160} height={160} viewBox="0 0 160 160"><g fill="#94A3B8">{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={80 + Math.cos(i * 0.3927) * 64} cy={80 + Math.sin(i * 0.3927) * 64} r={14} />)}<circle cx={80} cy={80} r={66} /></g><circle cx={80} cy={80} r={52} fill={DO} /><path d="M80 28 A52 52 0 0 1 80 132 A70 70 0 0 0 80 28Z" fill="#1C1008" opacity={0.15} /><path d="M46 62 Q56 42 78 40" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6} /></svg></Roi>
        <Khi tu={w(b, 16, "vàng")}><Chu at={w(b, 16, "vàng")} x={620} y={DT + 120} w={320} size={76} c="#7C2D12">vàng?</Chu></Khi><Chu at={w(b, 16, "nắp")} x={1470} y={DT + 120} w={400} size={76} c="#7C2D12">nắp chai?</Chu>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transform: `translateX(${quet}px)` }}><Ng at={t13} x={290} y={DT - 330} size={330} shirt={AMBER} look="short" mood="neutral" moc={[[t15 + 4, "happy"], [t16, "blank"]]} /></div>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t13), transform: `translate(${quet}px, 0) translate(${-0}px, ${-60 * kd}px)` }}><svg width={1920} height={850} style={{ display: "block" }}><path d={`M640 ${DT - 210} L${HX - 20} ${DT - 26}`} stroke="#57504A" strokeWidth={19} strokeLinecap="round" /><path d={`M600 ${DT - 230} L660 ${DT - 200}`} stroke="#292524" strokeWidth={32} strokeLinecap="round" /><path d={`M566 ${DT - 34 + 60 * kd} Q640 ${DT - 70 + 40 * kd} 636 ${DT - 176}`} stroke={AMBER} strokeWidth={50} strokeLinecap="round" fill="none" /><circle cx={634} cy={DT - 206} r={29} fill="#F6CBA8" /><g transform={`rotate(26 760 ${DT - 156})`}><rect x={690} y={DT - 236} width={150} height={108} rx={20} fill={C.acc} /><rect x={690} y={DT - 156} width={150} height={28} rx={14} fill="#1C1008" opacity={0.17} /><text x={765} y={DT - 156} textAnchor="middle" style={{ font: `800 92px ${DISPLAY}` }} fill="#fff">p</text></g><ellipse cx={HX} cy={DT - 14} rx={150} ry={26} fill="#292524" /><ellipse cx={HX} cy={DT - 20} rx={120} ry={16} fill="#57504A" />{[0, 1, 2].map((i) => { const u = (((f - t15) / 30 + i / 3) % 1 + 1) % 1; return <ellipse key={i} cx={HX} cy={DT - 14} rx={150 + u * 130} ry={26 + u * 46} fill="none" stroke={DO} strokeWidth={9} opacity={keu * (1 - u) * (1 - kd)} />; })}</svg></div>
        <Khi tu={t15} den={dao}><Bong at={t15} x={1200} y={290} size={100} c={DO}>bíp bíp!</Bong></Khi>
        {/* xẻng */}
        {f >= dao - 6 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, dao - 6), transform: `translate(${1210}px, ${250 + Math.abs(Math.sin((f - dao) / 6)) * 46}px) rotate(18deg)` }}><svg width={130} height={420} viewBox="0 0 130 420"><path d="M65 40 V260" stroke="#A66A33" strokeWidth={24} strokeLinecap="round" /><path d="M28 24 H102" stroke="#57504A" strokeWidth={26} strokeLinecap="round" /><path d="M14 244 H116 V330 Q112 390 65 414 Q18 390 14 330Z" fill="#94A3B8" /><path d="M84 244 H116 V330 Q112 390 65 414 Q96 340 84 244Z" fill="#1C1008" opacity={0.17} /></svg></div>}
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t5 = s(b, 5);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Pop at={0} style={{ left: 330, top: 100, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 38, height: 670, boxSizing: "border-box" }}>
          <Pop at={w(b, 0, "so")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>So tỷ lệ chốt hai bản quảng cáo, kèm số lượt mỗi bên</UserBubble></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative", border: `1px solid ${C.line}`, borderRadius: 20, overflow: "hidden", marginTop: 28 }}>{[["", "tỷ lệ chốt", "số lượt"], ["Bản cũ", "18,0%", "4.012"], ["Bản mới", "21,1%", "3.988"]].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 92 : 64, alignItems: "center", background: i ? undefined : "#F5F5F4", borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} ${i ? 44 : 32}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: 390, paddingLeft: 36, boxSizing: "border-box", color: k === 2 && i && f >= s(b, 2) ? C.accInk : undefined }}>{v}</span>)}</div>)}</Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", display: "flex", justifyContent: "flex-end", marginTop: 28 }}><UserBubble>/validate-analysis</UserBubble></Pop>
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 20 }}>{["Cỡ mẫu: hai bên gần bằng nhau", "Cách đo: cùng một định nghĩa chốt"].map((t, i) => <Pop key={t} at={s(b, 4) + i * 9} style={{ position: "relative", display: "flex", gap: 20, alignItems: "center", font: `600 38px ${FONT}`, height: 60 }}><svg width={42} height={42}><circle cx={21} cy={21} r={21} fill={C.ok} /><path d="M12 22 l7 7 l12 -14" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></svg>{t}</Pop>)}</Pop>
        </div></AppWindow></Pop><Note left={330} top={845}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}>
        <Mid at={t5} top={110} size={54}>Khoảng tin cậy và p: <Acc>dùng máy tính A/B</Acc></Mid>
        <Pop at={t5 + 8} style={{ left: 480, top: 230, width: 960 }}><Card style={{ padding: "26px 54px", height: 480, boxSizing: "border-box" }}>{([["Bản cũ", "18,0%", "4.012"], ["Bản mới", "21,1%", "3.988"]] as string[][]).map((r, i) => <Pop key={i} at={w(b, 5, "bỏ") + i * 10} style={{ position: "relative", display: "flex", alignItems: "center", gap: 26, height: 110, font: `700 42px ${FONT}` }}><span style={{ width: 230 }}>{r[0]}</span>{[r[1], r[2]].map((v) => <span key={v} style={{ width: 250, height: 76, border: `3px solid ${C.line}`, borderRadius: 16, font: `700 42px/72px ${FONT}`, textAlign: "center", boxSizing: "border-box" }}>{v}</span>)}</Pop>)}<Pop at={w(b, 5, "test")} style={{ position: "relative", borderTop: `1px solid ${C.line}`, marginTop: 14, paddingTop: 20, font: `800 56px/1.4 ${DISPLAY}`, letterSpacing: "-.03em" }}>hơn <Acc>3,1 điểm</Acc><br />khoảng <Acc>1,4 tới 4,8</Acc> · p &lt; 0,001</Pop></Card></Pop><Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 750, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={44}>đừng bắt AI đoán</Tag></Pop><Note left={480} top={835}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 05. Hỏi lại hai câu ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), co = w(b, 0, "có"), loa = f > co ? Math.sin((f - co) / 2.4) * 3 * muot(f, co + 40, co + 60, 1, 0) : 0;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Lần tới, nghe ai nói câu này…</>} steps={[[w(b, 0, "hỏi"), <>…hỏi lại <Acc>hai câu</Acc></>]]} />
        <Ng at={0} x={110} size={440} shirt="#44403C" tie look="short" mood="happy" />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `rotate(${loa}deg)`, transformOrigin: "440px 590px" }}><Pop at={3} kieu="xoay" style={{ left: 408, top: 478 }}><svg width={320} height={250} viewBox="0 0 320 250" style={{ display: "block", overflow: "visible" }}><path d="M70 150 H112 L126 236 H84Z" fill="#57504A" /><circle cx={102} cy={204} r={31} fill="#F6CBA8" /><path d="M20 84 H90 L270 8 V212 L90 152 H20 Q4 152 4 136 V100 Q4 84 20 84Z" fill={AMBER} /><path d="M4 124 H90 L270 150 V212 L90 152 H20 Q4 152 4 136Z" fill="#1C1008" opacity={0.15} /><ellipse cx={270} cy={110} rx={26} ry={104} fill="#B45309" /><ellipse cx={272} cy={110} rx={15} ry={76} fill="#7C2D12" /></svg></Pop></div>
        <Bong at={co} x={300} y={250} size={58}>Có ý nghĩa thống kê!</Bong>
        <Ng at={5} x={1370} size={440} shirt={C.acc} look="bob" mood="neutral" moc={[[co + 10, "blank"], [t1, "neutral"]]} />
        <Bong at={t1} x={1110} y={246} size={62} duoi="phai" c={C.acc}>Hơn bao nhiêu?</Bong>
        <Bong at={t2} x={930} y={412} size={62} duoi="phai" c="#B45309">Khoảng nào?</Bong>
      </Phase>
      {/* hạt vàng có thật, nhưng bé tí bên cạnh đống tiền phải bỏ ra */}
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<><Acc c="#047857">Có thật</Acc> là một chuyện</>} steps={[[t4, <><Acc c={C.bad}>Đáng tiền không</Acc> là chuyện khác</>]]} />
        <Pop at={t3} kieu="moc" style={{ left: 170, top: 610 }}><svg width={420} height={DAT0 - 610}><rect x={50} y={30} width={320} height={200} fill="#A8A29E" /><rect x={300} y={30} width={70} height={200} fill="#1C1008" opacity={0.14} /><rect width={420} height={44} rx={12} fill="#C9C4BE" /><rect y={30} width={420} height={14} rx={7} fill="#1C1008" opacity={0.12} /></svg></Pop>
        <Pop at={t3 + 3} kieu="moc" style={{ left: 335, top: 540 }}><Vang size={90} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t3 + 2), transform: `translate(${224 + muot(f, t3 + 2, t3 + 18, 120, 0)}px, ${416}px)` }}><Lup size={380} /></div>
        <Dau at={w(b, 3, "thật")} x={190} y={270} size={84} c={C.ok} goc={-6}>CÓ THẬT</Dau>
        <Ng at={t3 + 4} x={690} size={420} shirt={C.acc} look="bob" mood="happy" moc={[[t4 + 4, "worried"]]} />
        {Array.from({ length: 22 }, (_, i) => { const h = Math.floor(i / 2); return <Roi key={i} at={t4 - 4 + i * 1.3} x={1160 + (i % 2) * 320} y={DAT0 - 52 - h * 50} cao={60} d={9}><ToTien w={306} /></Roi>; })}
        <Pop at={w(b, 4, "tiền")} kieu="xoay" style={{ left: 1240, top: 480, width: 480, zIndex: 4 }}><div style={{ ...VONG, padding: "10px 0 20px", ...TO(100, DO) }}>chi phí</div></Pop>
        <Note top={862}>hình minh hoạ</Note>
      </Phase>
      <Phase from={t5}><OutroCard at={t5} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đồng xu" },
  "02": { S: B02, tag: "Hiếm hay gian" },
  "03": { S: B03, tag: "Thử nhiều quá" },
  "04": { S: B04, tag: "Ba thứ phải nhìn" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_PVALUE = LV.total;
export const LongPValue = LV.Video;
