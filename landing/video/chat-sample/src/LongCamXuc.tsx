import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Big, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/sentiment-analysis/timings.json";
import BJ from "../../videos/sentiment-analysis/beats.json";
import { Moc } from "./mem";

/* BẢN DÀI "Sentiment analysis" (slug sentiment-analysis). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ: chê 12/13/13/18%; tháng tư 54/300 lời chê, 38 giao chậm, 6 về kem.
   Beat 04b: Semanio không chấm cảm xúc; xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "sentiment-analysis");
([["mười tám phần trăm", "18%"], ["mười hai phần trăm", "12%"], ["mười lăm phần trăm", "15%"], ["năm mươi tư", "54"], ["ba mươi tám", "38"], ["ba trăm", "300"], ["bốn phẩy bảy", "4,7"], ["năm mươi", "50"], ["mười tám", "18"], ["mười ba", "13"], ["mười ngày", "10 ngày"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
joinPhrase(TM, ["Ba", "trăm"], "300"); joinPhrase(TM, ["Bốn", "phẩy", "bảy"], "4,7"); joinPhrase(TM, ["Ba", "mươi", "tám"], "38");
const G = "#94A3B8", RED = "#DC2626";

const Star: React.FC<{ on?: number; size?: number }> = ({ on = 1, size = 34 }) => { const id = React.useId().replace(/:/g, ""); return <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: "inline-block" }}><defs><linearGradient id={id}><stop offset={on} stopColor="#FBBF24" /><stop offset={on} stopColor="#E7E5E4" /></linearGradient></defs><path d="M20 3 l5.2 11 12 1.6 -8.8 8.4 2.2 12 L20 30.200 9.400 36 l2.200 -12 L2.800 15.600 l12 -1.600 Z" fill={`url(#${id})`} /></svg>; };
const Stars: React.FC<{ n: number; size?: number }> = ({ n, size }) => <span style={{ display: "inline-flex", gap: 4 }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} on={Math.max(0, Math.min(1, n - i))} />)}</span>;
/** mặt cảm xúc vẽ bằng SVG */
const Face: React.FC<{ m: 0 | 1 | 2; size?: number }> = ({ m, size = 110 }) => { const c = [EMERALD, G, RED][m]; return <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={46} fill={c} /><ellipse cx={35} cy={42} rx={6} ry={8} fill="#fff" /><ellipse cx={65} cy={42} rx={6} ry={8} fill="#fff" /><path d={["M28 60 Q50 84 72 60", "M32 68 H68", "M30 74 Q50 54 70 74"][m]} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />{m === 2 && <path d="M24 28 L42 34 M76 28 L58 34" stroke="#fff" strokeWidth={5} strokeLinecap="round" />}</svg>; };
/** cái rổ đan */
const Basket: React.FC<{ c: string; w?: number }> = ({ c, w: W = 360 }) => <svg width={W} height={W * 0.55} viewBox="0 0 360 198" style={{ display: "block", overflow: "visible" }}><ellipse cx={180} cy={196} rx={140} ry={7} fill="#1C1008" opacity={0.14} /><path d="M14 26 H346 L312 182 Q310 194 296 194 H64 Q50 194 48 182 Z" fill={c} /><path d="M282 26 H346 L312 182 Q310 194 296 194 H262 Q288 110 282 26Z M40 150 H320 L312 182 Q310 194 296 194 H64 Q50 194 48 182Z" fill="#1C1008" opacity={0.14} /><path d="M18 40 H342 L340 54 H20Z" fill="#1C1008" opacity={0.18} /><g fill="#1C1008" opacity={0.24}>{[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((i) => <rect key={`${r}${i}`} x={52 + r * 6 + i * (45 - r * 2)} y={64 + r * 40} width={30 - r * 1.5} height={24} rx={8} />))}</g><g stroke="#fff" strokeWidth={3} opacity={0.4} strokeLinecap="round">{[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((i) => <path key={`${r}${i}`} d={`M${60 + r * 6 + i * (45 - r * 2)} ${90 + r * 40} h${15 - r}`} />))}</g><rect x={2} y={8} width={356} height={28} rx={14} fill={c} /><rect x={2} y={8} width={356} height={28} rx={14} fill="#fff" opacity={0.22} /><path d="M20 16 H320" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.55} /></svg>;
const Rv: React.FC<{ t: string; n: number; c?: string; W?: number; tag?: React.ReactNode }> = ({ t, n, W = 520, tag }) => <div style={{ width: W, boxSizing: "border-box", background: "#fff", border: `2px solid ${C.line}`, borderRadius: 18, padding: "18px 24px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Stars n={n} size={26} />{tag}</div><div style={{ font: `600 31px/1.35 ${FONT}`, marginTop: 8 }}>{t}</div></div>;
const RVS: [string, number, 0 | 1 | 2][] = [["Gói đẹp, tặng kèm mẫu thử", 5, 0], ["Giao chậm quá, đợi cả tuần", 2, 2], ["Dùng cũng được", 4, 1], ["Chất kem mịn, sẽ mua lại", 5, 0], ["Nhắn tin không ai trả lời", 1, 2], ["Tạm ổn so với giá", 4, 1]];

/* ---------- 00. 300 đánh giá ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const scroll = lerp(f, s(b, 2), s(b, 4) + 10, 0, 330) + lerp(f, s(b, 4) + 10, s(b, 5) - 4, 0, 1500);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 220, top: 280 }}><Person size={420} shirt={ROSE} look="long" mood={f >= s(b, 4) ? "blank" : "neutral"} /></Pop>
        <Pop at={4} style={{ left: 880, top: 130 }}><div style={{ width: 640, height: 700, borderRadius: 34, border: `10px solid #292524`, background: C.bg2, overflow: "hidden", position: "relative" }}><div style={{ position: "absolute", left: 50, top: 110 - scroll }}>{Array.from({ length: 18 }, (_, i) => <div key={i} style={{ marginBottom: 20 }}><Rv t={RVS[i % 6][0]} n={RVS[i % 6][1]} /></div>)}</div><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 84, background: "#fff", borderBottom: `2px solid ${C.line}`, font: `700 32px/84px ${FONT}`, paddingLeft: 50 }}>Đánh giá tháng này{f >= s(b, 1) && <Acc> · 300</Acc>}</div></div></Pop>
        <Pop at={w(b, 4, "lướt")} style={{ left: 1570, top: 420 }}><svg width={90} height={190} viewBox="0 0 90 190"><path d={`M45 10 V150 M12 116 L45 152 L78 116`} fill="none" stroke={C.ink3} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${(f % 16) * 1.6})`} /></svg></Pop>
        <Note left={220} top={820} />
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 230, textAlign: "center" }}><div style={{ font: `800 230px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>4,7</div><div style={{ marginTop: 24 }}><Stars n={4.7} size={90} /></div></Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 650, textAlign: "center", font: `700 52px ${FONT}`, color: C.ink3 }}>“Chắc là ổn.”</Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        {([["Tốt hơn hay tệ hơn tháng trước?", s(b, 7), C.ink], ["Vì cái gì?", s(b, 8), C.ink]] as [string, number, string][]).map(([t, at], i) => <Pop key={t} at={at} style={{ left: 0, right: 0, top: 240 + i * 140, textAlign: "center", font: `800 84px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</Pop>)}
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 580, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={48}>không có con số nào</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Ba cái rổ ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t7 = s(b, 7), N = ["Khách vui", "Bình thường", "Khách bực"], cs = [EMERALD, G, RED];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 260, top: 280, width: 620 }}><Card style={{ padding: 50, height: 380, boxSizing: "border-box" }}><div style={{ font: `800 74px/1.4 ${DISPLAY}`, letterSpacing: "-.02em", textAlign: "right" }}>1.200.000<br />+ 850.000<div style={{ borderTop: `5px solid ${C.ink}`, marginTop: 8, color: "#047857" }}>2.050.000</div></div></Card></Pop>
        <Pop at={s(b, 1)} style={{ left: 1040, top: 280, width: 620 }}><Card style={{ padding: 50, height: 380, boxSizing: "border-box", border: `3px solid ${C.bad}` }}><div style={{ font: `700 46px/1.7 ${FONT}`, textAlign: "right" }}>“Gói đẹp”<br />+ “Giao chậm”<div style={{ borderTop: `5px solid ${C.ink}`, marginTop: 8, color: C.bad, font: `800 90px/1.3 ${DISPLAY}` }}>?</div></div></Card></Pop>
      </Phase>
      <Phase from={t2} to={t7 - 2}>
        <Mid at={t2} top={110} size={48}><Swap at={t2} base={<>Đọc từng cái, <Acc>bỏ vào ba cái rổ</Acc></>} steps={[[s(b, 6), <Acc>sentiment analysis</Acc>]]} /></Mid>
        {RVS.map(([t, n, m], i) => { const a = t2 + 14 + i * 16, k = lerp(f, a, a + 20, 0, 1), x = 700 + (210 + m * 540 + 0 - 700) * k, y = 210 + 260 * k * k; return f < a - 10 || k >= 1 ? null : <div key={t} style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - k * 0.45})`, transformOrigin: "50% 100%", opacity: lerp(f, a - 10, a - 4, 0, 1) }}><Rv t={t} n={n} /></div>; })}
        {N.map((t, m) => <React.Fragment key={t}>
          <Pop at={s(b, 3 + m)} style={{ left: 240 + m * 540 + 115, top: 300 }}><Face m={m as 0 | 1 | 2} size={130} /></Pop>
          <Pop at={t2 + 4} style={{ left: 240 + m * 540, top: 510 }}><Basket c={cs[m]} /></Pop>
          <Pop at={s(b, 3 + m)} style={{ left: 240 + m * 540, top: 735, width: 360, textAlign: "center", font: `700 42px ${FONT}` }}>{t}</Pop></React.Fragment>)}
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={110} size={46}><Swap at={t7} base={"Ít: đọc tay"} steps={[[s(b, 8), <>Nhiều: <Acc>AI đọc, dán nhãn</Acc></>]]} /></Mid>
        <Pop at={t7} style={{ left: 260, top: 220, width: 1400 }}><Card style={{ padding: "10px 44px 16px" }}>{RVS.slice(0, 5).map(([t, , m], i) => { const at = s(b, 8) + 8 + i * 7; return <div key={t} style={{ display: "flex", alignItems: "center", height: 100, borderTop: i ? `1px solid ${C.line}` : undefined, font: `600 36px ${FONT}` }}><span style={{ flex: 1 }}>{t}</span><Pop at={at} style={{ position: "relative" }}><span style={{ display: "inline-flex", alignItems: "center", gap: 14, background: cs[m], color: "#fff", borderRadius: 40, padding: "8px 28px 8px 10px", font: `700 32px ${FONT}` }}><Face m={m} size={46} />{["vui", "thường", "bực"][m]}</span></Pop></div>; })}</Card></Pop>
        <Pop at={w(b, 9, "đếm")} style={{ left: 0, right: 0, top: 780, textAlign: "center" }}><Tag size={40}>một cột mới: đếm được</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Đỏ đầy trước, doanh thu rớt sau ---------- */
const NEG = [12, 13, 13, 18], POS = [66, 65, 66, 60];
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const at = [s(b, 2), s(b, 3), s(b, 3, 0.8), s(b, 4)], t6 = s(b, 6);
  const X = (i: number) => 470 + i * 300, REV = [300, 270, 285, 255];
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Mid at={0} top={100} size={46}><Swap at={0} base={<>Một nhãn chẳng nói gì. <Acc>Đếm theo tháng</Acc></>} steps={[[s(b, 5), <>Mà doanh thu <Acc c="#047857">vẫn đẹp</Acc></>]]} /></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
          {NEG.map((n, i) => { const k = lerp(f, at[i], at[i] + 16, 0, 1), H = 500 * k, y0 = 720, hn = H * n / 100, hp = H * POS[i] / 100, hg = H - hn - hp; return <g key={i} opacity={k}><rect x={X(i)} y={y0 - hn} width={180} height={hn} fill={RED} /><rect x={X(i)} y={y0 - hn - hg} width={180} height={hg} fill="#CBD5E1" /><rect x={X(i)} y={y0 - H} width={180} height={hp} fill="#6EE7B7" /><text x={X(i) + 90} y={y0 - hn / 2 + 15} textAnchor="middle" style={{ font: `800 ${i === 3 ? 56 : 42}px ${DISPLAY}` }} fill="#fff">{n}%</text><text x={X(i) + 90} y={y0 + 48} textAnchor="middle" style={{ font: `700 32px ${FONT}` }} fill={C.ink}>Tháng {i + 1}</text></g>; })}
          {f >= s(b, 5) && <path d={REV.map((y, i) => `${i ? "L" : "M"}${X(i) + 90} ${y}`).join(" ")} pathLength={1} fill="none" stroke={C.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={lerp(f, s(b, 5), s(b, 5) + 24, 1, 0)} />}
        </svg>
        <Pop at={s(b, 5) + 16} style={{ left: 1590, top: 225 }}><Tag color="#fff" bg={C.ink} size={30}>doanh thu</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 200, top: 665, width: 240, textAlign: "right", font: `700 34px ${FONT}`, color: RED }}>lời chê</Pop>
        <Note left={470} top={790}>số minh hoạ · % trên tổng đánh giá trong tháng</Note>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={110} size={48}><Swap at={t6} base={<>Bực thì <Acc c={C.bad}>viết ngay</Acc>, bỏ thì vài tuần sau</>} steps={[[s(b, 9), <>Đỏ tăng thì <Acc>phải hỏi vì sao</Acc></>]]} /></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><line x1={250} x2={1670} y1={560} y2={560} stroke="#D6D3D1" strokeWidth={8} strokeLinecap="round" /><line x1={250} x2={250 + 1420 * lerp(f, t6, s(b, 8, 1), 0, 1)} y1={560} y2={560} stroke={C.acc} strokeWidth={8} strokeLinecap="round" />{["tuần này", "tuần sau", "3 tuần", "1 tháng"].map((t, i) => <g key={t}><circle cx={300 + i * 440} cy={560} r={14} fill="#fff" stroke={C.ink3} strokeWidth={6} /><text x={300 + i * 440} y={626} textAnchor="middle" style={{ font: `600 32px ${FONT}` }} fill={C.ink3}>{t}</text></g>)}</svg>
        <Pop at={t6} style={{ left: 200, top: 270, display: "flex", alignItems: "center", gap: 24 }}><Face m={2} size={130} /><Rv t="Giao chậm quá" n={1} W={360} /></Pop>
        <Pop at={s(b, 7)} style={{ left: 1290, top: 250, textAlign: "center" }}><svg width={420} height={250} viewBox="0 0 420 250"><path d="M20 40 L170 60 L260 90 L390 220" fill="none" stroke={C.bad} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /><path d="M348 222 L392 222 L390 176" fill="none" stroke={C.bad} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
        <Pop at={s(b, 8)} style={{ left: 200, top: 700 }}><Tag color="#fff" bg={RED} size={38}>rổ đỏ đầy trước</Tag></Pop>
        <Pop at={w(b, 8, "doanh")} style={{ left: 1330, top: 700 }}><Tag color="#fff" bg={C.ink} size={38}>doanh thu rớt sau</Tag></Pop>
        <Pop at={s(b, 9)} style={{ left: 690, top: 706 }}><Tag color={C.ink2} bg={C.bg2} size={32}>thường vậy, không phải luôn luôn</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Chê cái gì ---------- */
const TP: [string, number, string][] = [["Giao chậm", 38, RED], ["Kem", 6, "#F9A8D4"], ["Trả lời tin nhắn", 6, G], ["Khác", 4, "#CBD5E1"]];
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t7 = s(b, 7);
  const Truck = <svg width={330} height={190} viewBox="0 0 330 190"><rect x={6} y={30} width={200} height={116} rx={12} fill={RED} /><path d="M206 66 H264 L312 108 V146 H206 Z" fill="#F87171" /><path d="M226 80 H258 L284 106 H226 Z" fill="#E0F2FE" />{[66, 256].map((x) => <g key={x}><circle cx={x} cy={150} r={27} fill="#292524" /><circle cx={x} cy={150} r={11} fill="#D6D3D1" /></g>)}</svg>;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Phase from={0} to={s(b, 2) - 2}><Big at={0} top={250} size={90}>Đỏ đang tăng: <span style={{ color: C.ink3 }}>một nửa</span></Big><Big at={s(b, 1)} top={410} size={90}>Họ <Acc>chê cái gì?</Acc></Big></Phase>
        <Pop at={s(b, 2)} style={{ left: 330, top: 300 }}><Person size={400} shirt={ROSE} look="long" mood="worried" /></Pop>
        <Pop at={w(b, 2, "chắc")} style={{ left: 840, top: 270, display: "flex", alignItems: "center", gap: 40 }}><Icon name="serum" size={210} color={ROSE} /><div style={{ font: `800 64px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>“Chắc tại<br />lô kem mới”</div></Pop>
        <Pop at={s(b, 3)} style={{ left: 860, top: 580 }}><Tag color="#92400E" bg="#FEF3C7" size={42}>tính đổi nhà cung cấp</Tag></Pop>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Mid at={t4} top={110} size={48}>54 lời chê, <Acc>xếp theo chủ đề</Acc></Mid>
        {TP.map(([t, n, c], r) => { const at = r === 0 ? s(b, 5) : r === 1 ? s(b, 6) : t4 + 20 + r * 6, fill = t4 + 10; return <React.Fragment key={t}><Pop at={t4 + r * 4} style={{ left: 200, top: 235 + r * 142, width: 330, textAlign: "right", font: `700 38px ${FONT}` }}>{t}</Pop>
          <div style={{ position: "absolute", left: 570, top: 220 + r * 142, width: 900, display: "flex", flexWrap: "wrap", gap: 8 }}>{Array.from({ length: n }, (_, i) => <svg key={i} width={38} height={36} viewBox="0 0 38 36" opacity={lerp(f, fill + i * 0.8, fill + i * 0.8 + 6, 0, 1)}><path d="M8 2 H30 A6 6 0 0 1 36 8 V20 A6 6 0 0 1 30 26 H18 L9 34 V26 H8 A6 6 0 0 1 2 20 V8 A6 6 0 0 1 8 2 Z" fill={c} /></svg>)}</div>
          <Pop at={at} style={{ left: 1500, top: 210 + r * 142, font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em", color: r ? C.ink3 : RED }}>{n}</Pop></React.Fragment>; })}
        <Note left={570} top={800}>số minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Pop at={t7} style={{ left: 240, top: 250, width: 660 }}><Card style={{ padding: 40, height: 420, boxSizing: "border-box", textAlign: "center" }}><Icon name="serum" size={190} color={ROSE} /><div style={{ marginTop: 34 }}><Tag color={C.ok} bg="#ECFDF5" size={44}>kem không có lỗi</Tag></div></Card></Pop>
        <Pop at={s(b, 8)} style={{ left: 1000, top: 250, width: 680 }}><Card style={{ padding: 40, height: 420, boxSizing: "border-box", textAlign: "center", border: `4px solid ${RED}` }}><div style={{ display: "grid", placeItems: "center", height: 190, transform: `translateX(${Math.sin(f / 9) * 5}px)` }}>{Truck}</div><div style={{ marginTop: 38 }}><Tag color="#fff" bg={RED} size={44}>lỗi ở khâu giao</Tag></div></Card></Pop>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 730, textAlign: "center", font: `700 48px ${FONT}`, color: C.ink2 }}>Suýt nữa thì đổi nhầm.</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Máy hay nhầm ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t7 = s(b, 7), t9 = s(b, 9);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={130} size={48}><Swap at={0} base={"Đừng tin máy tuyệt đối"} steps={[[s(b, 1), <>Tiếng Việt <Acc>khó lắm</Acc></>]]} /></Mid>
        <Pop at={s(b, 2)} style={{ left: 310, top: 270, width: 1300 }}><Card style={{ padding: "50px 60px" }}><Stars n={1} size={46} /><div style={{ font: `800 76px ${DISPLAY}`, whiteSpace: "nowrap", letterSpacing: "-.03em", marginTop: 20 }}>“Giao đúng 10 ngày, <span style={{ background: f >= s(b, 3) ? "#FDE68A" : "transparent", borderRadius: 12, padding: "0 10px" }}>nhanh</span> ghê”</div></Card></Pop>
        <Pop at={s(b, 3)} style={{ left: 460, top: 610, display: "flex", alignItems: "center", gap: 24, font: `700 42px ${FONT}` }}><Face m={0} size={110} />máy: khen</Pop>
        <Pop at={w(b, 3, "tưởng")} style={{ left: 1040, top: 610, display: "flex", alignItems: "center", gap: 24, font: `700 42px ${FONT}` }}><Face m={2} size={110} />người: mỉa đấy</Pop>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Big at={t4} top={110} size={100}>“Cay quá!”</Big>
        <Pop at={s(b, 5)} style={{ left: 240, top: 290, width: 680 }}><Card style={{ padding: 40, height: 460, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}><svg width={280} height={210} viewBox="0 0 280 210"><g fill="none" stroke="#D6D3D1" strokeWidth={7} strokeLinecap="round">{[100, 140, 180].map((x, i) => <path key={x} d={`M${x} 56 q-12 -16 0 -28 t0 -26`} opacity={0.5 + 0.5 * Math.sin(f / 7 + i)} />)}</g><path d="M22 96 H258 C258 160 214 196 140 196 C66 196 22 160 22 96 Z" fill={RED} /><ellipse cx={140} cy={96} rx={118} ry={26} fill="#FB923C" /><path d="M60 94 q20 -16 40 0 t40 0 t40 0 t40 0 M76 106 q18 -12 36 0 t36 0 t36 0" fill="none" stroke="#FEF3C7" strokeWidth={8} strokeLinecap="round" /><path d="M150 84 L232 20 M166 90 L250 34" stroke="#78350F" strokeWidth={8} strokeLinecap="round" /></svg><div style={{ font: `700 44px ${FONT}` }}>Quán mì cay</div><Tag color="#fff" bg={EMERALD} size={42}>khen</Tag></Card></Pop>
        <Pop at={s(b, 6)} style={{ left: 1000, top: 290, width: 680 }}><Card style={{ padding: 40, height: 460, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}><Icon name="serum" size={210} color={ROSE} /><div style={{ font: `700 44px ${FONT}` }}>Kem dưỡng da</div><Tag color="#fff" bg={RED} size={42}>nguy</Tag></Card></Pop>
      </Phase>
      <Phase from={t7} to={t9 - 2}>
        <Mid at={t7} top={120} size={48}><Swap at={t7} base={"Con số thì có thể lệch"} steps={[[s(b, 8), <>Tin vào <Acc>chiều đi</Acc>, cùng một cách đo</>]]} /></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
          {([[13, 620], [18, 1180]] as [number, number][]).map(([v, x], i) => { const y = 760 - (v - 6) * 38, k = i ? 1 : lerp(f, w(b, 8, "13"), w(b, 8, "13") + 10, 0, 1); return <g key={v} opacity={k}><line x1={x} x2={x} y1={y - 76} y2={y + 76} stroke={G} strokeWidth={8} strokeLinecap="round" /><path d={`M${x - 26} ${y - 76} H${x + 26} M${x - 26} ${y + 76} H${x + 26}`} stroke={G} strokeWidth={8} strokeLinecap="round" /><circle cx={x} cy={y} r={24} fill={RED} stroke="#fff" strokeWidth={5} /><text x={x + (i ? 60 : -60)} y={y + 24} textAnchor={i ? "start" : "end"} style={{ font: `800 76px ${DISPLAY}` }} fill={C.ink}>{v}%</text></g>; })}
          <Moc tu={w(b, 8, "18")}><path d={`M660 480 L${660 + 470 * lerp(f, w(b, 8, "18"), w(b, 8, "18") + 16, 0, 1)} ${480 - 160 * lerp(f, w(b, 8, "18"), w(b, 8, "18") + 16, 0, 1)}`} stroke={C.acc} strokeWidth={12} strokeLinecap="round" /></Moc>
        </svg>
        <Pop at={w(b, 7, "lệch")} style={{ left: 1250, top: 400, font: `600 32px ${FONT}`, color: C.ink3 }}>± vài điểm</Pop>
        <Note left={620} top={780}>số minh hoạ</Note>
      </Phase>
      <Phase from={t9}>
        <Mid at={t9} top={120} size={48}>Mỗi tháng, <Acc>bốc 20–30 cái ra tự đọc</Acc></Mid>
        {RVS.slice(0, 6).map(([t, n, m], i) => { const wrong = i === 2, at = t9 + 8 + i * 6, ck = at + 26; return <Pop key={t} at={at} style={{ left: 230 + (i % 2) * 750, top: 240 + Math.floor(i / 2) * 180 }}><Rv t={t} n={n} W={700} tag={<span style={{ display: "flex", alignItems: "center", gap: 12 }}><Face m={m} size={40} /><span style={{ font: `800 40px ${FONT}`, width: 40, color: wrong ? RED : EMERALD, opacity: lerp(f, ck, ck + 6, 0, 1) }}>{wrong ? "✗" : "✓"}</span></span>} /></Pop>; })}
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={92} /></Pop>
        <Pop at={w(b, 0, "không")} style={{ left: 0, right: 0, top: 310, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={42}>không chấm cảm xúc</Tag></Pop>
        <Pop at={s(b, 1)} style={{ left: 330, top: 440, width: 600 }}><Card style={{ padding: 34, textAlign: "center" }}><Icon name="brain" size={130} color={ROSE} /><div style={{ font: `700 36px ${FONT}`, marginTop: 14 }}>công cụ AI khác dán nhãn</div></Card></Pop>
        <Pop at={w(b, 1, "hoặc")} style={{ left: 990, top: 440, width: 600 }}><Card style={{ padding: 34, textAlign: "center" }}><Icon name="hand" size={130} color={AMBER} /><div style={{ font: `700 36px ${FONT}`, marginTop: 14 }}>hoặc người đọc tay</div></Card></Pop>
      </Phase>
      <Phase from={t2} to={t3 - 2}>
        <Pop at={t2} style={{ left: 360, top: 170, width: 1200 }}><Card style={{ padding: 0, overflow: "hidden" }}><div style={{ background: "#ECFDF5", padding: "18px 34px", font: `700 32px ${FONT}`, color: "#047857", display: "flex", alignItems: "center", gap: 16 }}><Icon name="sheet" size={50} color={EMERALD} />Google Sheets · danh_gia</div>{[["ngày", "nội dung", "chủ đề", "nhãn"], ["02/04", "Giao chậm quá", "giao hàng", "bực"], ["03/04", "Chất kem mịn", "kem", "vui"], ["03/04", "Dùng cũng được", "kem", "thường"], ["05/04", "Đợi cả tuần", "giao hàng", "bực"]].map((r, i) => <div key={i} style={{ display: "flex", height: 88, alignItems: "center", borderTop: `1px solid ${C.line}`, font: `${i ? 600 : 700} 32px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((x, j) => <span key={j} style={{ width: [180, 460, 280, 280][j], paddingLeft: 34, boxSizing: "border-box", height: "100%", display: "flex", alignItems: "center", background: j === 3 && f >= w(b, 2, "cột") ? C.accSoft : undefined, color: i && j === 3 ? (x === "bực" ? RED : x === "vui" ? "#047857" : C.ink2) : undefined }}>{x}</span>)}</div>)}</Card></Pop>
        <Note left={360} top={760}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title={f >= s(b, 4) ? "Chat" : "Data Models · Metrics"} style={{ position: "relative" }}><div style={{ padding: 36, height: 640, boxSizing: "border-box" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 26, background: C.accSoft, borderRadius: 18, padding: "20px 30px", font: `700 34px ${FONT}`, color: C.accInk }}>Tỷ lệ chê <span style={{ fontWeight: 600, color: C.ink2 }}>= số đánh giá “bực” ÷ tổng số đánh giá</span></div>
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 22, display: "flex", justifyContent: "flex-end" }}><UserBubble>Tỷ lệ chê theo tháng, tách theo chủ đề</UserBubble></Pop>
          <Pop at={s(b, 4, 0.8)} style={{ position: "relative", marginTop: 18 }}><svg width={1180} height={350}><line x1={60} x2={860} y1={300} y2={300} stroke="#D6D3D1" strokeWidth={3} />{[[6, 3, 3], [7, 3, 3], [6, 4, 3], [12.7, 2, 3.3]].map((r, i) => { let y = 300; const k = lerp(f, s(b, 4, 0.8) + i * 5, s(b, 4, 0.8) + 16 + i * 5, 0, 1); return <g key={i}>{r.map((v, j) => { const h = v * 14.500 * k; y -= h; return <rect key={j} x={100 + i * 195} y={y} width={120} height={h} fill={[RED, "#F9A8D4", "#CBD5E1"][j]} />; })}<text x={160 + i * 195} y={y - 14} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }} fill={i === 3 ? RED : C.ink2} opacity={k}>{NEG[i]}%</text><text x={160 + i * 195} y={338} textAnchor="middle" style={{ font: `600 26px ${FONT}` }} fill={C.ink3}>T{i + 1}</text></g>; })}{["giao hàng", "kem", "khác"].map((t, j) => <g key={t}><rect x={920} y={110 + j * 56} width={30} height={30} rx={7} fill={[RED, "#F9A8D4", "#CBD5E1"][j]} /><text x={966} y={135 + j * 56} style={{ font: `600 30px ${FONT}` }} fill={C.ink2}>{t}</text></g>)}</svg></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={830}>số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Pop at={t5} style={{ left: 300, top: 220, width: 620 }}><Card style={{ padding: 44, height: 460, boxSizing: "border-box" }}><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>Mức báo</div><div style={{ font: `800 64px/1.25 ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 14 }}>Tỷ lệ chê<br />&gt; 15%</div><svg width={530} height={130} style={{ marginTop: 20 }}><rect y={40} width={530} height={44} rx={22} fill={C.bg2} /><rect y={40} width={530 * lerp(f, t5 + 8, s(b, 6, 0.8), 0.52, 0.72)} height={44} rx={22} fill={RED} /><line x1={318} x2={318} y1={22} y2={102} stroke={C.ink} strokeWidth={6} /></svg></Card></Pop>
        <Pop at={w(b, 6, "nhắn")} style={{ left: 1000, top: 260, width: 640 }}><div style={{ background: "#E0F2FE", borderRadius: 30, padding: "34px 40px" }}><div style={{ font: `700 30px ${FONT}`, color: "#0369A1" }}>Nhóm Telegram của shop</div><div style={{ background: "#fff", borderRadius: 22, padding: "26px 30px", marginTop: 20, font: `600 36px/1.45 ${FONT}` }}>Tỷ lệ chê tháng 4: <b style={{ color: RED }}>18%</b><br />Nhiều nhất: giao hàng</div></div></Pop>
        <Note left={300} top={760}>cảnh báo Telegram có từ gói SME Growth · số minh hoạ</Note>
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 420, top: 270 }}><Person size={400} shirt={ROSE} look="long" mood="happy" /></Pop><Pop at={t7 + 6} style={{ left: 900, top: 320, width: 800, font: `800 76px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Hỏi khách vì sao:<br /><Acc>việc của mình</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const cs = [EMERALD, G, RED];
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Mid at={0} top={120} size={52}><Swap at={0} base={"Bao nhiêu đánh giá chưa đếm bao giờ?"} steps={[[s(b, 1), <><Acc>50 cái mới nhất</Acc>, chia ba rổ</>]]} /></Mid>
        {[0, 1, 2].map((m) => <React.Fragment key={m}><Pop at={s(b, 1) + m * 6} style={{ left: 425 + m * 470, top: 290 }}><Face m={m as 0 | 1 | 2} size={130} /></Pop><Pop at={4 + m * 4} style={{ left: 335 + m * 470, top: 480, opacity: 1 }}><div style={{ transform: `scale(${m === 2 && f >= s(b, 2) ? 1.12 : 1})` }}><Basket c={cs[m]} w={310} /></div></Pop></React.Fragment>)}
        <Pop at={s(b, 2)} style={{ left: 1215, top: 700, width: 430, textAlign: "center" }}><Tag color="#fff" bg={RED} size={40}>nói gì nhiều nhất?</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Ba cái rổ" },
  "02": { S: B02, tag: "Đếm theo tháng" },
  "03": { S: B03, tag: "Chê cái gì" },
  "04": { S: B04, tag: "Máy hay nhầm" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CAMXUC = LV.total;
export const LongCamXuc = LV.Video;
