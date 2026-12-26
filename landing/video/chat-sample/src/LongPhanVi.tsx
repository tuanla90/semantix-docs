import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note, Strike,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/phan-vi-percentile/timings.json";
import BJ from "../../videos/phan-vi-percentile/beats.json";
import { ti } from "./mem";

/** 100 chấm = 1.000 đơn (mỗi chấm 10 đơn), đã xếp nhanh tới chậm. Tổng 3.000 nên trung bình đúng 30; vị trí 50/90/99 = 25/55/105 phút. */
const V = [9, 9, 10, 10, 10, 11, 11, 12, 12, 12, 13, 13, 13, 14, 14, 14, 15, 15, 15, 16, 16, 16, 17, 17, 17, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 21, 21, 21, 22, 22, 22, 23, 23, 23, 23, 24, 24, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 28, 28, 29, 29, 30, 31, 31, 32, 33, 34, 35, 36, 37, 38, 40, 41, 43, 44, 46, 47, 49, 51, 53, 55, 56, 60, 64, 69, 75, 81, 88, 96, 105, 112];
/* BẢN DÀI "Phân vị: người đứng cuối hàng" (slug phan-vi-percentile). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Cột vẽ đúng tỷ lệ từ V. Số minh hoạ. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "phan-vi-percentile");
([["ba mươi phút", "30 phút"], ["Lấy một nghìn đơn", "Lấy 1.000 đơn"], ["hai mươi lăm phút", "25 phút"], ["chín trăm chín mươi", "990"], ["chín trăm", "900"], ["Năm mươi lăm phút", "55 phút"], ["năm mươi lăm phút", "55 phút"], ["Một trăm lẻ năm phút", "105 phút"], ["bảy mươi lăm phút", "75 phút"], ["chín mươi lăm phần trăm", "95%"], ["không phẩy chín", "0,9"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const mau = (i: number) => (i >= 98 ? C.bad : i >= 89 ? "#FB923C" : i >= 50 ? "#A78BFA" : "#C4B5FD");
/** hàng 100 cột; hạng = tới đâu thì sáng */
const Hang: React.FC<{ at: number; lit?: number; h?: number; W?: number }> = ({ at, lit = 100, h = 460, W = 1500 }) => { const f = useCurrentFrame(); return <svg width={W} height={h + 8} style={{ overflow: "visible" }}>{V.map((v, i) => { const H = (v / 112) * h * lerp(f, at + i * 0.25, at + i * 0.25 + 10, 0, 1); return <rect key={i} x={i * (W / 100)} y={h - H} width={W / 100 - 4} height={H} rx={3} fill={i < lit ? mau(i) : "#E7E5E4"} />; })}<path d={`M-10 ${h + 3} H${W + 10}`} stroke="#A8A29E" strokeWidth={5} /></svg>; };
const Sao: React.FC<{ n?: number; size?: number }> = ({ n = 1, size = 44 }) => <span style={{ display: "inline-flex", gap: 4 }}>{[0, 1, 2, 3, 4].map((i) => <svg key={i} width={size} height={size} viewBox="0 0 24 24"><path d="M12 1.8 L15.1 8.4 L22.3 9.3 L17 14.2 L18.4 21.4 L12 17.8 L5.6 21.4 L7 14.2 L1.7 9.3 L8.9 8.4Z" fill={i < n ? AMBER : "#E7E5E4"} /></svg>)}</span>;
const To: React.FC<{ size?: number }> = ({ size = 300 }) => { const f = useCurrentFrame(); return <svg width={size} height={size * 0.8} viewBox="0 0 300 240">{[0, 1, 2].map((i) => <path key={i} d={`M${105 + i * 45} 80 q${Math.sin(f / 9 + i) * 14} -22 0 -40 q${-Math.sin(f / 9 + i) * 14} -18 0 -32`} fill="none" stroke="#D6D3D1" strokeWidth={8} strokeLinecap="round" />)}<ellipse cx={150} cy={108} rx={132} ry={30} fill="#C2410C" /><ellipse cx={150} cy={106} rx={116} ry={22} fill="#EA580C" /><path d="M60 106 Q90 92 120 106 T180 106 T240 104" fill="none" stroke="#FEF3C7" strokeWidth={9} strokeLinecap="round" /><path d="M72 112 Q110 122 150 112 T226 112" fill="none" stroke="#FEF3C7" strokeWidth={8} strokeLinecap="round" /><ellipse cx={120} cy={101} rx={24} ry={8} fill="#7C2D12" /><ellipse cx={182} cy={104} rx={22} ry={8} fill="#7C2D12" /><circle cx={150} cy={96} r={6} fill="#16A34A" /><circle cx={208} cy={98} r={5} fill="#16A34A" /><path d="M18 112 Q24 208 104 218 H196 Q276 208 282 112 Q230 140 150 140 Q70 140 18 112Z" fill="#fff" stroke="none" /><path d="M224 134 Q256 126 282 112 Q276 208 196 218 H168 Q216 190 224 134Z" fill="#0F172A" opacity={0.12} /><path d="M40 140 Q50 178 84 198" fill="none" stroke="#E2E8F0" strokeWidth={8} strokeLinecap="round" /><path d="M32 158 Q150 196 268 158 M40 172 Q150 208 260 172" fill="none" stroke={SKY} strokeWidth={5} /><rect x={104} y={216} width={92} height={16} rx={5} fill="#CBD5E1" /></svg>; };

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), t8 = s(b, 8);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 300, top: 220 }}><To size={600} /></Pop><Pop at={w(b, 0, "giao")} style={{ left: 1000, top: 210 }}><div style={{ width: 640, background: C.acc, color: "#fff", borderRadius: 32, padding: "44px 50px", boxSizing: "border-box", transform: `rotate(${-3 * ti(f, s(b, 2))}deg)` }}><div style={{ font: `700 44px ${FONT}`, opacity: 0.85 }}>Giao tận nơi, trung bình</div><div style={{ font: `800 160px/1.1 ${DISPLAY}`, letterSpacing: "-.05em" }}>30 phút</div></div></Pop><Pop at={s(b, 1)} style={{ left: 1000, top: 590 }}><Tag color={C.ok} bg="#ECFDF5" size={46}>nghe ổn</Tag></Pop>
        <Note left={300} top={790}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Mid at={t3} top={105} size={52}>Tháng đó: <Acc c={C.bad}>sáu cái một sao</Acc></Mid>
        {["Đợi gần 2 tiếng, nguội ngắt", "Gần 2 tiếng. Thôi khỏi ăn", "Bún nở hết, đợi 110 phút", "2 tiếng!!!", "Trưa đặt, chiều mới ăn", "Nguội ngắt, đợi quá lâu"].map((t, i) => <Pop key={t} at={t3 + 8 + i * 5} style={{ left: 200 + (i % 2) * 780, top: 200 + Math.floor(i / 2) * 200, width: 740 }}><Card style={{ padding: "24px 34px", height: 172, boxSizing: "border-box" }}><Sao /><div style={{ font: `700 42px ${FONT}`, marginTop: 12 }}>{t}</div></Card></Pop>)}
      </Phase>
      <Phase from={t5} to={t8 - 2}>
        <Pop at={t5} style={{ left: 330, top: 250 }}><Person size={460} shirt={ROSE} look="bun" mood="worried" /></Pop><Pop at={t5} style={{ left: 930, top: 190, width: 660 }}><Card style={{ padding: "30px 48px" }}>{[["số đơn", "1.000"], ["tổng phút", "30.000"], ["trung bình", "30 phút"]].map(([a, v], i) => <Pop key={a} at={i < 2 ? t5 + 6 + i * 8 : s(b, 6)} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", height: 130, borderTop: i ? `1px solid ${C.line}` : undefined, font: `700 50px ${FONT}` }}><span style={{ color: C.ink3 }}>{a}</span><span style={{ color: i === 2 ? C.accInk : C.ink }}>{v}</span></Pop>)}</Card></Pop><Pop at={s(b, 7)} style={{ left: 930, top: 680 }}><Tag color={C.ok} bg="#ECFDF5" size={46}>không ai tính sai</Tag></Pop>
      </Phase>
      <Phase from={t8}><Pop at={t8} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `800 260px/1 ${DISPLAY}`, letterSpacing: "-.06em", color: C.ink3 }}>30</Pop><Pop at={w(b, 8, "họ")} style={{ left: 0, right: 0, top: 480, textAlign: "center", font: `800 92px/1.2 ${DISPLAY}`, letterSpacing: "-.04em" }}>Người đợi hai tiếng<br /><Acc c={C.bad}>nằm ở đâu trong này?</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t11 = s(b, 11), X = 210, STEP = 15, Y = 760;
  const lit = f < t2 ? 100 : f < s(b, 4) ? 50 : f < s(b, 8) ? lerp(f, s(b, 4), s(b, 4) + 24, 50, 90) : lerp(f, s(b, 8), s(b, 8) + 16, 90, 99);
  const M: [string, number, number, number, string][] = [["P50", 50, 25, t2, "#7C3AED"], ["P90", 90, 55, s(b, 4) + 22, "#C2410C"], ["P99", 99, 105, s(b, 8) + 14, C.bad]];
  const NAME = [s(b, 3), s(b, 6), s(b, 10)], PH = [w(b, 2, "25"), s(b, 5), s(b, 9)];
  return (
    <>
      <Phase from={0} to={t11 - 2}>
        <Mid at={0} top={100} size={50}><Swap at={0} base={<>1.000 đơn, <Acc>xếp thành một hàng</Acc></>} steps={[[s(b, 8), <>1.000 đơn, <Acc>xếp thành một hàng</Acc></>], [s(b, 7), <>Cứ 10 người, <Acc c="#C2410C">một người đợi từ 55 phút</Acc></>]]} /></Mid>
        <div style={{ position: "absolute", left: X, top: Y - 460 }}><Hang at={0} lit={lit} /></div>
        <Pop at={s(b, 1)} style={{ left: X, top: 776, font: `600 32px ${FONT}`, color: C.ink3 }}>nhanh nhất</Pop><Pop at={s(b, 1)} style={{ left: X + 1310, top: 776, width: 190, textAlign: "right", font: `600 32px ${FONT}`, color: C.ink3 }}>chậm nhất</Pop>
        {M.map(([n, k, p, at, c], i) => { const x = X + (k - 1) * STEP + 5, top = Y - (p / 112) * 460; return <React.Fragment key={n}><Pop at={at} style={{ left: x - 200, top: top - 130, width: 220, textAlign: "right" }}><Pop at={PH[i]} style={{ position: "relative", font: `800 60px/1 ${DISPLAY}`, letterSpacing: "-.03em", color: c, whiteSpace: "nowrap" }}>{p} phút</Pop><Pop at={NAME[i]} style={{ position: "relative", font: `800 40px/1.2 ${DISPLAY}`, color: C.ink }}>{n}</Pop></Pop><Pop at={at} style={{ left: x - 11, top: top - 34 }}><svg width={24} height={28}><path d="M2 2 H22 L12 26Z" fill={c} /></svg></Pop></React.Fragment>; })}
        <Note left={X} top={835}>mỗi cột 10 đơn, cao là lâu · số minh hoạ</Note>
      </Phase>
      <Phase from={t11}>
        <Pop at={t11} style={{ left: 0, right: 0, top: 210, textAlign: "center", font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}><Strike at={t11 + 12}>cộng</Strike> &nbsp; <Strike at={t11 + 20}>chia</Strike></Pop><Pop at={s(b, 12)} style={{ left: 0, right: 0, top: 350, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em" }}>Xếp hàng, <Acc>chỉ tay</Acc></Pop><Pop at={s(b, 13)} style={{ left: 0, right: 0, top: 590, textAlign: "center" }}><Tag size={56}>phân vị · percentile</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t7 = s(b, 7), LK = ["short", "bob", "long", "glasses", "bun", "curly", "short", "bob", "bun", "long"] as const;
  const drop = w(b, 7, "đổ"), k = lerp(f, drop, drop + 24, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 270, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Sao trung bình không thấy họ?</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 410, textAlign: "center", font: `800 170px ${DISPLAY}`, letterSpacing: "-.05em" }}>Nó <Acc>hoà tan</Acc></Pop></Phase>
      <Phase from={t2} to={t7 - 2}>
        <Mid at={t2} top={95} size={52}><Swap at={t2} base={<>Mười người đợi</>} steps={[[s(b, 6), <><Acc c={C.bad}>Không ai</Acc> đợi 30 phút cả</>], [s(b, 5), <>(9 × 20 + 120) ÷ 10 = <Acc>30</Acc></>]]} /></Mid>
        {LK.map((l, i) => { const last = i === 9, at = last ? s(b, 4) : s(b, 3) + i * 2, v = last ? 120 : 20, H = v * 3.4 * lerp(f, at, at + 14, 0, 1); return <React.Fragment key={i}><Pop at={t2 + i * 2} style={{ left: 185 + i * 156, top: 690 }}><Person size={140} shirt={last ? C.bad : "#A78BFA"} look={l} mood={last && f >= at ? "worried" : "neutral"} /></Pop><div style={{ position: "absolute", left: 205 + i * 156, top: 680 - H, width: 100, height: H, borderRadius: 12, background: last ? C.bad : "#A78BFA" }} /><Pop at={at + 6} style={{ left: 185 + i * 156, top: 680 - v * 3.4 + 8, width: 140, textAlign: "center", color: "#fff", font: `800 44px ${DISPLAY}` }}>{v}</Pop></React.Fragment>; })}
        <Pop at={s(b, 5)} style={{ left: 180, top: 680 - 30 * 3.4 - 3 }}><svg width={1590} height={6}><path d="M0 3 H1590" stroke={C.acc} strokeWidth={6} strokeDasharray="18 12" /></svg></Pop><Pop at={s(b, 5)} style={{ left: 190, top: 470 }}><Tag size={40}>trung bình 30 phút</Tag></Pop>
        <Note left={185} top={850}>phút · số minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Pop at={t7} style={{ left: 330, top: 380 }}><svg width={620} height={400} viewBox="0 0 620 400"><ellipse cx={310} cy={384} rx={250} ry={13} fill="#1C1008" opacity={0.15} /><path d="M62 118 H30 a14 14 0 0 0 -14 14 V152 a14 14 0 0 0 14 14 H62 M558 118 H590 a14 14 0 0 1 14 14 V152 a14 14 0 0 1 -14 14 H558" fill="none" stroke="#475569" strokeWidth={17} /><path d="M60 72 H560 V328 a52 52 0 0 1 -52 52 H112 a52 52 0 0 1 -52 -52Z" fill="#94A3B8" /><path d="M468 72 H560 V328 a52 52 0 0 1 -52 52 H430 Q490 220 468 72Z" fill="#0F172A" opacity={0.17} /><path d="M98 140 V312" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.5} /><ellipse cx={310} cy={72} rx={262} ry={40} fill="#64748B" /><ellipse cx={310} cy={71} rx={240} ry={31} fill="#334155" /><ellipse cx={310} cy={72} rx={226} ry={26} fill={k > 0.9 ? "#B794F4" : "#A78BFA"} />{k > 0.6 && [0, 1, 2].map((i) => <ellipse key={i} cx={310} cy={72} rx={30 + ((f - drop + i * 14) % 42) * 4} ry={4 + ((f - drop + i * 14) % 42) * 0.45} fill="none" stroke={C.bad} strokeWidth={4} opacity={Math.max(0, (1 - ((f - drop + i * 14) % 42) / 42) * (1 - lerp(f, drop + 40, drop + 70, 0, 1)))} />)}</svg></Pop>
        <div style={{ position: "absolute", left: 600, top: 130 + k * 290, width: 90, height: 90, borderRadius: "50% 50% 50% 50% / 62% 62% 40% 40%", background: C.bad, opacity: 1 - lerp(f, drop + 18, drop + 26, 0, 1), display: "grid", placeItems: "center", font: `800 34px ${DISPLAY}`, color: "#fff" }}>120</div>
        <Pop at={w(b, 7, "tan")} style={{ left: 1060, top: 240, font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>đợi 2 tiếng: tan</Pop>
        <Pop at={s(b, 8)} style={{ left: 1060, top: 440, width: 560 }}><Card style={{ padding: "34px 44px" }}><Sao size={74} /><div style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 18, color: C.bad }}>không tan</div></Card></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t10 = s(b, 10), p9 = s(b, 4);
  const R: [string, "receipt" | "clock" | "phoneLive", number, string, number, number][] = [["Giao đồ ăn", "receipt", 55, "55 phút", s(b, 1), s(b, 5)], ["Chờ bàn tối thứ bảy", "clock", 75, "75 phút", s(b, 2), s(b, 6)], ["Trả lời tin nhắn", "phoneLive", 240, "4 tiếng", s(b, 3), s(b, 7)]];
  return (
    <>
      <Phase from={0} to={t10 - 2}>
        <Mid at={0} top={100} size={52}><Swap at={0} base={<>Trung bình đều <Acc>30 phút</Acc></>} steps={[[s(b, 9), <>Chữa <Acc c={C.bad}>tin nhắn</Acc> trước</>], [p9, <>Nhìn <Acc c="#C2410C">P90</Acc></>]]} /></Mid>
        {R.map(([t, ic, p, l, at, a2], i) => <Pop key={t} at={at} style={{ left: 170, top: 200 + i * 205, width: 1580 }}><Card style={{ padding: "0 40px", height: 185, position: "relative", outline: i === 2 && f >= s(b, 9) ? `6px solid ${C.bad}` : undefined }}><div style={{ position: "absolute", left: 36, top: 40 }}><Icon name={ic} size={104} color={[C.acc, SKY, ROSE][i]} /></div><div style={{ position: "absolute", left: 170, top: 66, width: 380, font: `700 40px ${FONT}` }}>{t}</div>
          <div style={{ position: "absolute", left: 590, top: 34, width: 30 * 3, height: 48, borderRadius: 10, background: "#A78BFA" }} /><div style={{ position: "absolute", left: 700, top: 34, font: `700 36px/48px ${FONT}`, color: C.ink3 }}>trung bình 30 phút</div>
          <div style={{ position: "absolute", left: 590, top: 100, width: p * 3 * lerp(f, a2, a2 + 16, 0, 1), height: 48, borderRadius: 10, background: i === 2 ? C.bad : "#FB923C" }} /><Pop at={a2 + 8} style={{ left: 610 + p * 3, top: 100, font: `800 46px/48px ${DISPLAY}`, whiteSpace: "nowrap" }}>{l}</Pop></Card></Pop>)}
        <Note left={170} top={825}>số minh hoạ · thanh vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t10}>
        <Pop at={t10} style={{ left: 260, top: 230, width: 1400 }}><Card style={{ padding: "0 60px", height: 190, display: "flex", alignItems: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink3 }}><Strike at={w(b, 10, "trung")}>“Trung bình 2 ngày”</Strike></Card></Pop>
        <Pop at={s(b, 11)} style={{ left: 260, top: 470, width: 1400 }}><Card style={{ padding: "0 60px", height: 260, display: "flex", alignItems: "center", justifyContent: "space-between", outline: `6px solid ${C.acc}` }}><span style={{ font: `800 88px ${DISPLAY}`, letterSpacing: "-.04em" }}>“<Acc>95% đơn</Acc> tới trong 2 ngày”</span><Tag size={46}>P95</Tag></Card></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t7 = s(b, 7), t9 = s(b, 9), cong = "=PERCENTILE(C2:C1001; 0,9)", rain = s(b, 6);
  const G = [3, 3, 4, 9, 24, 31, 12, 5, 4, 3, 2];
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Mid at={0} top={110} size={54}>Tự tính <Acc>thì dễ</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 330, top: 230, width: 1260 }}><Card style={{ padding: 0, overflow: "hidden" }}><div style={{ height: 120, background: "#F5F5F4", display: "flex", alignItems: "center", gap: 28, padding: "0 40px", font: `700 46px monospace` }}><span style={{ color: C.ink3, font: `italic 700 46px serif` }}>fx</span>{cong.slice(0, Math.max(0, Math.floor((f - s(b, 1)) * 0.75)))}</div><div style={{ height: 330, display: "grid", placeItems: "center" }}><Pop at={w(b, 2, "ra")} style={{ position: "relative", font: `800 200px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>55</Acc><span style={{ font: `700 60px ${FONT}`, letterSpacing: 0, color: C.ink3 }}> phút</span></Pop></div></Card></Pop>
      </Phase>
      <Phase from={t3} to={t7 - 2}>
        <Mid at={t3} top={110} size={54}><Swap at={t3} base={<>Nhớ <Acc>ba điều</Acc></>} steps={[[s(b, 4), <>1. Ít đơn, <Acc c={C.bad}>đừng xem P99</Acc></>]]} /></Mid>
        <div style={{ position: "absolute", left: 260, top: 240, display: "grid", gridTemplateColumns: "repeat(10,1fr)", gap: 24, width: 900 }}>{Array.from({ length: 50 }, (_, i) => <span key={i} style={{ width: 66, height: 66, borderRadius: 40, background: i === 49 && f >= w(b, 5, "một") ? C.bad : "#D6D3D1", opacity: 0 + (1 - 0) * ti(f, s(b, 4) + i * 0.5), boxShadow: i === 49 && f >= w(b, 5, "một") ? `0 0 0 ${10 + Math.sin(f / 5) * 5}px #FECACA` : undefined }} />)}</div>
        <Pop at={s(b, 5)} style={{ left: 260, top: 700 }}><Tag size={42}>50 đơn</Tag></Pop>
        <Pop at={w(b, 5, "một")} style={{ left: 1260, top: 250, font: `600 44px ${FONT}`, color: C.ink3 }}>P99</Pop><Pop at={w(b, 5, "một")} style={{ left: 1260, top: 300, font: `800 170px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>{Math.round(lerp(f, rain, rain + 20, 62, 140))}</Pop>
        <Pop at={rain} style={{ left: 1270, top: 510 }}><svg width={260} height={220} viewBox="0 0 260 220"><path d="M60 120 a46 46 0 0 1 8 -90 a62 62 0 0 1 116 14 a40 40 0 0 1 6 76 Z" fill="#A8A29E" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${66 + i * 32} ${134 + ((f * 5 + i * 17) % 60)} l-9 24`} stroke={SKY} strokeWidth={7} strokeLinecap="round" />)}</svg></Pop>
        <Note left={260} top={815}>số minh hoạ</Note>
      </Phase>
      <Phase from={t7} to={t9 - 2}>
        <Mid at={t7} top={110} size={54}>2. Đặt <Acc>P90 cạnh P50</Acc></Mid>
        {([["Quán đều tay", 25, 32, EMERALD, t7 + 6], ["Quán hên xui", 25, 75, C.bad, s(b, 8)]] as [string, number, number, string, number][]).map(([t, a, p, c, at], i) => { const g = lerp(f, at, at + 18, 0, 1); return <Pop key={t} at={at} style={{ left: 200, top: 250 + i * 270, width: 1520 }}><div style={{ font: `700 46px ${FONT}`, marginBottom: 80 }}>{t}</div><div style={{ position: "relative", height: 14, background: "#E7E5E4", borderRadius: 8 }}><div style={{ position: "absolute", left: a * 18, width: (p - a) * 18 * g, height: 14, background: c }} />{[[a, "P50"], [p, "P90"]].map(([v, n], k) => <div key={n} style={{ position: "absolute", left: (k ? a + (p - a) * g : a) * 18 - 22, top: -15 }}><div style={{ width: 44, height: 44, borderRadius: 30, background: k ? c : C.ink }} /><div style={{ position: "absolute", left: k ? -10 : -190, top: -64, width: 230, textAlign: k ? "left" : "right", font: `800 40px ${DISPLAY}`, whiteSpace: "nowrap" }}>{n}: {v}</div></div>)}</div></Pop>; })}
        <Note left={200} top={815}>phút · số minh hoạ</Note>
      </Phase>
      <Phase from={t9}>
        <Mid at={t9} top={110} size={54}>3. Tách <Acc>theo giờ</Acc></Mid>
        {G.map((v, i) => { const at = s(b, 10) - 14 + i * 2, H = v * 14 * lerp(f, at, at + 12, 0, 1), hot = i === 4 || i === 5; return <React.Fragment key={i}><div style={{ position: "absolute", left: 250 + i * 130, top: 720 - H, width: 96, height: H, borderRadius: 12, background: hot && f >= s(b, 11) ? C.bad : "#D6D3D1" }} /><div style={{ position: "absolute", left: 230 + i * 130, top: 732, width: 136, textAlign: "center", font: `600 32px ${FONT}`, color: hot ? C.ink : C.ink3 }}>{i + 7}h</div></React.Fragment>; })}<div style={{ position: "absolute", left: 230, top: 720, width: 1450, height: 5, background: "#A8A29E" }} />
        <Pop at={w(b, 11, "giờ")} style={{ left: 1060, top: 300 }}><Tag color={C.bad} bg="#FEF2F2" size={46}>giờ cơm trưa</Tag></Pop><Note left={230} top={800}>số đơn chậm hơn 55 phút theo giờ đặt · số minh hoạ</Note>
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

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), LK = ["short", "bob", "long", "glasses", "bun", "curly", "short"] as const;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Mid at={0} top={130} size={56}><Swap at={0} base={<>Trung bình: <Acc>cả đám đông</Acc></>} steps={[[s(b, 2), <>Một sao, <Acc c={C.bad}>viết từ cuối hàng</Acc></>], [s(b, 1), <>Phân vị: <Acc>người cuối hàng</Acc></>]]} /></Mid>
        {LK.map((l, i) => { const last = i === 6, dim = f >= s(b, 1) && !last; return <Pop key={i} at={i * 3} style={{ left: 190 + i * 215 + (last ? 60 : 0), top: 400 }}><div style={{ opacity: dim ? 0.3 : 1 }}><Person size={last ? 260 : 210} shirt={last && f >= s(b, 1) ? C.bad : "#A78BFA"} look={l} mood={last && f >= s(b, 1) ? "worried" : "neutral"} /></div></Pop>; })}<Pop at={s(b, 2)} style={{ left: 1510, top: 310 }}><Sao size={48} /></Pop>
      </Phase>
      <Phase from={t3} to={t5 - 2}><Mid at={t3} top={130} size={56}>Người thứ <Acc c="#C2410C">90</Acc> đợi bao lâu?</Mid><div style={{ position: "absolute", left: 210, top: 260 }}><Hang at={t3} lit={f >= w(b, 4, "chín") ? 90 : 0} /></div><Pop at={w(b, 4, "chín")} style={{ left: 1440, top: 390, font: `800 110px/1 ${DISPLAY}`, color: "#C2410C" }}>?</Pop></Phase>
      <Phase from={t5}><OutroCard at={t5} /></Phase>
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
