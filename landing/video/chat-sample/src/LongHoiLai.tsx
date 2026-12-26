import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Big, Mid, Note, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/ai-biet-hoi-lai/timings.json";
import BJ from "../../videos/ai-biet-hoi-lai/beats.json";
import { pha } from "./mem";

/* BẢN DÀI "AI tốt là AI biết hỏi lại" (slug ai-biet-hoi-lai). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ: 1,84 tỷ -22% = 1,44 tỷ; -18% = 1,18 tỷ.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "ai-biet-hoi-lai");
([["một phẩy tám tư", "1,84"], ["một phẩy mười tám", "1,18"], ["một phẩy bốn tư", "1,44"], ["hai mươi hai phần trăm", "22%"], ["sáu trăm triệu", "600 triệu"], ["năm trăm nghìn", "500.000đ"], ["một triệu rưỡi", "1.500.000đ"], ["ngày ba mươi", "ngày 30"], ["ngày mùng ba", "ngày 3"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const Doctor: React.FC<{ size?: number; mood?: "neutral" | "happy" | "blank" }> = ({ size = 360, mood = "neutral" }) => (
  <div style={{ position: "relative", width: size, height: size }}>
    <Person size={size} look="glasses" shirt="#F1F5F9" mood={mood} />
    <svg width={size} height={size} viewBox="0 0 120 120" style={{ position: "absolute", left: 0, top: 0 }}><path d="M46 84 C44 100 52 106 58 106 C66 106 72 98 71 84" fill="none" stroke="#0F172A" strokeWidth={2.4} strokeLinecap="round" /><circle cx={58} cy={109} r={4.6} fill="#94A3B8" stroke="#0F172A" strokeWidth={1.6} /></svg>
  </div>
);
const Say: React.FC<{ at: number; x: number; y: number; w?: number; c?: string; bg?: string; size?: number; flip?: boolean; children: React.ReactNode }> = ({ at, x, y, w: W, c = C.ink, bg = "#fff", size = 40, flip, children }) => (
  <Pop at={at} style={{ left: x, top: y, width: W }}><div style={{ background: bg, color: c, border: `2px solid ${bg === "#fff" ? C.line : bg}`, borderRadius: 30, [flip ? "borderBottomRightRadius" : "borderBottomLeftRadius"]: 6, padding: "20px 32px", font: `700 ${size}px/1.35 ${FONT}`, display: "inline-block", boxShadow: "0 8px 24px rgba(0,0,0,.05)" }}>{children}</div></Pop>
);

/* ---------- 00. Trả lời ngay = đoán ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const open = s(b, 4), qs: [string, number][] = [["trừ đơn hoàn, huỷ chưa?", s(b, 5)], ["trước hay sau phí sàn?", s(b, 6)], ["ngày đặt hay ngày giao?", s(b, 7)]];
  const roll = f >= s(b, 10);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 380, top: 200, width: 1160 }}><AppWindow title="Chat" plain style={{ position: "relative" }}><div style={{ padding: 44, height: 470, boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng này bao nhiêu?</UserBubble></div>
          {f < w(b, 1, "một") && f >= s(b, 1) - 10 && <div style={{ marginTop: 40, display: "flex", gap: 12 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 18, height: 18, borderRadius: 9, background: C.ink3, opacity: 0.3 + 0.7 * Math.abs(Math.sin(f / 5 + i)) }} />)}</div>}
          <Pop at={w(b, 1, "1,84")} style={{ position: "relative", marginTop: 30 }}><div style={{ font: `800 150px ${DISPLAY}`, letterSpacing: "-.04em" }}>1,84 tỷ</div><Pop at={s(b, 2)} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={34}>✓ xong sau 2 giây</Tag></Pop></Pop></div></AppWindow></Pop>
        <Note left={380} top={800} />
      </Phase>
      <Phase from={s(b, 3)} to={open - 2}><Pop at={s(b, 3)} style={{ left: 480, top: 300 }}><Person size={400} shirt={EMERALD} mood="happy" raise /></Pop><Pop at={s(b, 3) + 6} style={{ left: 980, top: 330, width: 460 }}><Card style={{ padding: 40, textAlign: "center" }}><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Báo cáo tháng</div><div style={{ font: `800 92px ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 12 }}>1,84 tỷ</div></Card></Pop></Phase>
      <Phase from={open} to={s(b, 8) - 2}>
        <Pop at={open} style={{ left: 200, top: 340, width: 640, textAlign: "center" }}><div style={{ font: `800 160px ${DISPLAY}`, letterSpacing: "-.04em" }}>1,84 tỷ</div><div style={{ font: `800 100px ${DISPLAY}`, color: C.bad }}>?</div></Pop>
        {qs.map(([t, at], i) => <Pop key={t} at={at} style={{ left: 960, top: 260 + i * 160, width: 760 }}><Card style={{ padding: "32px 40px", font: `700 44px ${FONT}`, borderLeft: `10px solid ${[ROSE, AMBER, SKY][i]}` }}>{t}</Card></Pop>)}
      </Phase>
      <Phase from={s(b, 8)}>
        <Pop at={s(b, 8)} style={{ left: 330, top: 240 }}>
          <svg width={440} height={460} viewBox="0 0 440 460" style={{ overflow: "visible" }}><g transform={`translate(220 230) rotate(${roll ? lerp(f, s(b, 10), s(b, 10) + 26, 0, 720) - 8 : -8})`}><rect x={-150} y={-150} width={300} height={300} rx={56} fill={C.acc} /><rect x={-150} y={-150} width={300} height={130} rx={56} fill="#fff" opacity={0.1} />{(roll && f > s(b, 10) + 26 ? [[-75, -75], [75, 75], [75, -75], [-75, 75], [0, 0]] : [[-75, -75], [0, 0], [75, 75]]).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={27} fill="#fff" />)}</g><ellipse cx={220} cy={430} rx={150} ry={14} fill="#000" opacity={0.08} /></svg>
        </Pop>
        <Pop at={s(b, 8)} style={{ left: 900, top: 270, font: `700 56px/1.5 ${FONT}`, color: C.ink2 }}>Nó không biết.</Pop>
        <Pop at={s(b, 9)} style={{ left: 900, top: 360, font: `700 56px/1.5 ${FONT}`, color: C.ink2 }}>Cũng không hỏi.</Pop>
        <Pop at={s(b, 10)} style={{ left: 900, top: 470, font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em" }}>Nó <Acc c={C.bad}>đoán</Acc>.</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Bác sĩ ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 200, top: 400 }}><Person size={380} look="curly" shirt={AMBER} mood="sick" /></Pop>
        <Say at={w(b, 0, "tôi")} x={420} y={250} size={48}>Tôi đau đầu.</Say>
        <Pop at={s(b, 1)} style={{ left: 1300, top: 400 }}><Doctor size={380} /></Pop>
        <Say at={w(b, 2, "đau")} x={960} y={200} bg={C.accSoft} c={C.accInk} flip>Đau bên nào?</Say>
        <Say at={s(b, 3)} x={840} y={320} bg={C.accSoft} c={C.accInk} flip>Từ bao giờ?</Say>
        <Say at={s(b, 4)} x={940} y={440} bg={C.accSoft} c={C.accInk} flip>Có sốt không?</Say>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Pop at={s(b, 5)} style={{ left: 300, top: 300 }}><Doctor size={400} mood="blank" /></Pop>
        <Pop at={w(b, 5, "kê")} style={{ left: 840, top: 250, width: 460 }}><Card style={{ padding: "36px 40px", height: 480, boxSizing: "border-box" }}><div style={{ font: `800 40px ${DISPLAY}` }}>Đơn thuốc</div><svg width={380} height={300} viewBox="0 0 380 300" style={{ marginTop: 20 }}>{[0, 1, 2].map((i) => <g key={i} opacity={lerp(f, w(b, 5, "kê") + 6 + i * 4, w(b, 5, "kê") + 12 + i * 4, 0, 1)} transform={`translate(0 ${i * 90})`}><rect x={0} y={10} width={80} height={36} rx={18} fill={[ROSE, SKY, AMBER][i]} /><path d="M40 10 H62 A18 18 0 0 1 62 46 H40 Z" fill="#fff" opacity={0.75} /><path d={`M110 28 C150 10 170 46 210 28 S270 12 ${300 + i * 20} 30`} fill="none" stroke={C.ink3} strokeWidth={5} strokeLinecap="round" /></g>)}</svg></Card></Pop>
        <Pop at={w(b, 5, "không")} style={{ left: 1390, top: 330, font: `800 84px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink3 }}><Strike at={w(b, 5, "không") + 8}>nhanh</Strike></Pop>
        <Pop at={s(b, 6)} style={{ left: 1390, top: 460, font: `800 150px ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad }}>ẩu</Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={180} size={48} color={C.ink2}>Với AI cũng vậy</Mid>
        <Big at={s(b, 8)} top={330} size={96}>Trả lời ngay ≠ giỏi</Big>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 530, textAlign: "center" }}><Tag color="#fff" bg={C.bad} size={52}>có khi chỉ là đoán mượt</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Ba con số cùng tên ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const at = [s(b, 1), s(b, 2), s(b, 3)], V = [1.84, 1.44, 1.18], K = 250, base = 730;
  const cs = ["#A8A29E", SKY, EMERALD], ls = ["Khách đặt", "Trừ hoàn, huỷ", "Trừ tiếp phí"];
  return (
    <>
      <Phase from={0} to={at[0] - 2}><Mid at={0} top={300} size={64}>“Doanh thu” giấu <Acc>bao nhiêu ngã rẽ?</Acc></Mid>
        <svg width={1920} height={400} style={{ position: "absolute", left: 0, top: 420 }}>{[-1, 0, 1].map((d) => { const L = 560; return <path key={d} d={`M960 0 C960 120 ${960 + d * 330} 120 ${960 + d * 330} 260`} fill="none" stroke={cs[d + 1]} strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={lerp(f, 14, 44, L, 0)} />; })}</svg></Phase>
      <Phase from={at[0]} to={s(b, 6) - 2}>
        <Mid at={s(b, 4)} top={100} size={48}>Cả ba đều được gọi là <Acc>doanh thu</Acc></Mid>
        <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={260} y1={base} x2={1660} y2={base} stroke="#D6D3D1" strokeWidth={4} />
          {V.map((v, i) => { const x = 330 + i * 460, k = lerp(f, at[i] + (i ? 6 : 10), at[i] + 34, 0, 1), from = i ? V[i - 1] : 0, h = (from + (v - from) * k) * K; return f < at[i] ? null : (
            <g key={i}>
              {i > 0 && <rect x={x} y={base - V[i - 1] * K} width={300} height={(V[i - 1] - v) * K} rx={14} fill="none" stroke={C.bad} strokeWidth={4} strokeDasharray="12 9" opacity={k} />}
              {i > 0 && <line x1={x - 160} x2={x} y1={base - V[i - 1] * K} y2={base - V[i - 1] * K} stroke="#A8A29E" strokeWidth={3} strokeDasharray="8 8" />}
              <rect x={x} y={base - h} width={300} height={h} rx={18} fill={cs[i]} />
              <text x={x + 150} y={base - v * K + 74} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}` }} fill="#fff" opacity={k}>{String(v).replace(".", ",")} tỷ</text>
              <text x={x + 150} y={base + 56} textAnchor="middle" style={{ font: `700 36px ${FONT}` }} fill={C.ink}>{ls[i]}</text>
            </g>); })}
        </svg>
        <Pop at={w(b, 2, "22%")} style={{ left: 790, top: 200, width: 300, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>−22%</Tag></Pop>
        <Pop at={w(b, 3, "phí")} style={{ left: 1210, top: 270, width: 380, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={28}>phí sàn, thanh toán, voucher</Tag></Pop>
        <Pop at={s(b, 5)} style={{ left: 1590, top: 440, width: 260 }}><div style={{ font: `800 60px/1.1 ${DISPLAY}`, color: C.bad, letterSpacing: "-.03em" }}>lệch 660 triệu</div></Pop>
        <Note left={330} top={820}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 6)}>
        <Pop at={s(b, 6)} style={{ left: 320, top: 290 }}><Person size={390} shirt={EMERALD} mood="worried" /></Pop>
        <Say at={s(b, 6) + 8} x={820} y={320} size={52}>Tăng tiền quảng cáo?</Say>
        <Pop at={w(b, 6, "là")} style={{ left: 830, top: 480, display: "flex", gap: 30, alignItems: "center", font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em" }}><span style={{ color: C.ink3 }}>tưởng 1,84</span><span style={{ color: C.bad }}>thật 1,18</span></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Ngày và đơn vị đếm ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const Cal: React.FC<{ x: number; at: number; m: string; d: string; c: string; t: string }> = ({ x, at, m, d, c, t }) => <Pop at={at} style={{ left: x, top: 260, width: 380, textAlign: "center" }}><svg width={380} height={360} viewBox="0 0 380 360"><rect x={10} y={30} width={360} height={320} rx={34} fill="#fff" stroke="#D6D3D1" strokeWidth={5} /><path d="M10 64 A34 34 0 0 1 44 30 H336 A34 34 0 0 1 370 64 V118 H10 Z" fill={c} /><path d="M80 8 V52 M300 8 V52" stroke="#57534E" strokeWidth={14} strokeLinecap="round" /><text x={190} y={92} textAnchor="middle" style={{ font: `700 38px ${FONT}` }} fill="#fff">{m}</text><text x={190} y={290} textAnchor="middle" style={{ font: `800 170px ${DISPLAY}` }} fill={C.ink}>{d}</text></svg><div style={{ font: `700 40px ${FONT}`, marginTop: 16 }}>{t}</div></Pop>;
  const one = f >= s(b, 8);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={130} size={48}><Swap at={0} base={"Còn hai chỗ hay bị bỏ qua"} steps={[[s(b, 1), <>1. Tính theo <Acc>ngày nào?</Acc></>]]} /></Mid>
        <Cal x={330} at={w(b, 2, "đơn")} m="Tháng này" d="30" c={ROSE} t="ngày đặt" />
        <Arrow at={w(b, 2, "giao")} x={760} y={450} w={400} color={C.ink3} />
        <div style={{ position: "absolute", left: 760 + lerp(f, w(b, 2, "giao"), w(b, 2, "giao") + 30, 0, 280), top: 330, opacity: lerp(f, w(b, 2, "giao"), w(b, 2, "giao") + 4, 0, 1) }}><Icon name="box" size={110} color={AMBER} /></div>
        <Cal x={1210} at={w(b, 2, "giao")} m="Tháng sau" d="3" c={SKY} t="ngày giao" />
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 730, textAlign: "center" }}><Tag color={C.accInk} bg={C.accSoft} size={40}>thuộc tháng nào?</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={120} size={48}>2. Đếm <Acc>cái gì?</Acc></Mid>
        <Pop at={s(b, 5)} style={{ left: 260, top: 300, width: 360, textAlign: "center" }}><Person size={330} look="bun" shirt={ROSE} mood="happy" /><div style={{ font: `700 36px ${FONT}`, marginTop: 14 }}>một chị khách</div></Pop>
        {["app", "web", "sđt chồng"].map((t, i) => <Pop key={t} at={w(b, 5, "bằng") + i * 5} style={{ left: 720, top: 260 + i * 160, width: 400 }}><Card style={{ padding: "24px 30px", height: 134, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 20 }}><Icon name="receipt" size={76} color={[SKY, AMBER, EMERALD][i]} /><div><div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>{t}</div><div style={{ font: `700 36px ${FONT}` }}>500.000đ</div></div></Card></Pop>)}
        <Pop at={s(b, 7)} style={{ left: 1220, top: 270, width: 500 }}><Card style={{ padding: "30px 38px", opacity: one ? 0.55 : 1 }}><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Đếm là 3 khách</div><div style={{ font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 6 }}>500.000đ</div><div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>mỗi khách</div></Card></Pop>
        <Pop at={s(b, 8)} style={{ left: 1220, top: 520, width: 500 }}><Card style={{ padding: "30px 38px", border: `3px solid ${C.acc}` }}><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Đếm là 1 khách</div><div style={{ font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 6 }}>1.500.000đ</div><div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>mỗi khách</div></Card></Pop>
        <Note left={260} top={820}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Hỏi một câu, rồi nhớ ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const pick = s(b, 3);
  const Opt: React.FC<{ t: string; at: number; on?: boolean }> = ({ t, at, on }) => <Pop at={at} style={{ position: "relative" }}><div style={{ padding: "20px 34px", borderRadius: 18, font: `700 34px ${FONT}`, border: `3px solid ${on && f >= pick ? C.acc : C.line}`, background: on && f >= pick ? C.acc : "#fff", color: on && f >= pick ? "#fff" : C.ink }}>{t}</div></Pop>;
  const wr = w(b, 7, "ghi");
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" plain style={{ position: "relative" }}><div style={{ padding: 40, height: 640, boxSizing: "border-box" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng này bao nhiêu?</UserBubble></div>
          <Pop at={s(b, 1)} style={{ position: "relative", marginTop: 26 }}><div style={{ background: C.accSoft, borderRadius: 24, padding: "28px 34px" }}><div style={{ font: `700 38px ${FONT}`, color: C.accInk }}>Bạn muốn con số nào?</div><div style={{ display: "flex", gap: 22, marginTop: 22, height: 90 }}><Opt t="Khách đặt" at={w(b, 2, "doanh")} /><Opt t="Thực nhận, đã trừ hoàn và phí" at={w(b, 2, "hay")} on /></div></div></Pop>
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 26, display: "flex", alignItems: "center", gap: 40 }}><div style={{ font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}>1,18 tỷ</div><Pop at={w(b, 4, "ghi")} style={{ position: "relative", font: `600 30px/1.45 ${FONT}`, color: C.ink2, borderLeft: `5px solid ${EMERALD}`, paddingLeft: 24 }}>Thực nhận, theo ngày giao<br />đã trừ hoàn, huỷ, phí sàn</Pop></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={830}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 9) - 2}>
        <Pop at={s(b, 6)} style={{ left: 220, top: 360 }}><Person size={370} look="short" shirt={SKY} mood="happy" /></Pop>
        <Mid at={s(b, 5)} top={120} size={48}><Swap at={s(b, 5)} base={"Hỏi hoài thì cũng bực"} steps={[[s(b, 6), <>Nhân viên mới <Acc>mà giỏi</Acc></>]]} /></Mid>
        <Say at={w(b, 6, "doanh")} x={330} y={220} size={36}>Doanh thu mình tính trước hay sau phí?</Say>
        <Pop at={wr - 6} style={{ left: 1010, top: 330 }}>
          <svg width={680} height={440} viewBox="0 0 680 440" style={{ overflow: "visible" }}><path d="M340 40 C260 6 110 6 20 30 V410 C110 386 260 386 340 420 C420 386 570 386 660 410 V30 C570 6 420 6 340 40 Z" fill="#FFFBEB" stroke="#D6B36A" strokeWidth={6} /><path d="M340 40 V420" stroke="#D6B36A" strokeWidth={4} />{[110, 170, 230, 290, 340].map((y) => <path key={y} d={`M60 ${y} H300 M380 ${y} H620`} stroke="#F3E3B8" strokeWidth={3} />)}</svg>
        </Pop>
        <Pop at={wr} style={{ left: 1070, top: 390, width: 260, font: `700 34px/1.75 ${FONT}`, color: "#78350F" }}>Doanh thu<br />= thực nhận<br />sau hoàn, phí</Pop>
        <Pop at={s(b, 8)} style={{ left: 1390, top: 450 }}><div style={{ transform: "rotate(-9deg)", border: `6px solid ${C.ok}`, color: C.ok, borderRadius: 16, padding: "14px 24px", font: `800 42px ${DISPLAY}` }}>ĐÃ CHỐT</div></Pop>
      </Phase>
      <Phase from={s(b, 9)}>
        <Big at={s(b, 9)} top={290} size={100}>Mơ hồ thì <Acc>hỏi</Acc></Big>
        <Big at={s(b, 10)} top={450} size={100}>Chốt rồi thì <Acc c="#047857">nhớ</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const dg = w(b, 2, "không"), line = "Khi không chắc về định nghĩa chỉ số, hỏi lại người dùng.";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 120, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={92} /></Pop>
        <Pop at={w(b, 0, "phần")} style={{ left: 430, top: 300, width: 1060 }}><AppWindow title="Data Models · Metrics" style={{ position: "relative" }}><div style={{ padding: "18px 44px 26px", font: `600 33px ${FONT}` }}>{([["Label", "Doanh thu thực nhận", s(b, 1)], ["Description", "sau hoàn, huỷ, phí sàn, voucher shop chịu", w(b, 1, "tính")], ["Synonyms", "tiền về, thực thu", w(b, 1, "chốt")]] as [string, string, number][]).map(([k, v, at]) => <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 104, borderBottom: `1px solid ${C.line}` }}><span style={{ color: C.ink3 }}>{k}</span><Pop at={at} style={{ position: "relative" }}>{v}</Pop></div>)}</div></AppWindow></Pop>
        <Pop at={w(b, 1, "cả")} style={{ left: 0, right: 0, top: 750, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={34}>cả công ty dùng chung</Tag></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Pop at={s(b, 2)} style={{ left: 380, top: 250, width: 1160 }}><AppWindow title="AI Assistants · Trợ lý kinh doanh" style={{ position: "relative" }}><div style={{ padding: "36px 46px 46px" }}><div style={{ font: `600 30px ${FONT}`, color: C.ink3 }}>Personality</div><div style={{ border: `3px solid ${C.acc}`, borderRadius: 18, padding: "28px 32px", height: 190, boxSizing: "border-box", marginTop: 16, font: `600 38px/1.5 ${FONT}` }}>{line.slice(0, Math.floor(lerp(f, dg, dg + 44, 0, line.length)))}<span style={{ color: C.acc, opacity: f % 20 < 11 ? 1 : 0 }}>|</span></div></div></AppWindow></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        {["ý tôi là doanh số", "doanh số, không phải tiền thu", "tính theo doanh số nhé"].map((t, i) => { const g = lerp(f, s(b, 4), s(b, 4) + 20, 0, 1); return <Pop key={t} at={s(b, 3, 0.6) + i * 14} style={{ left: 180 + g * 60, top: 230 + i * 150 + (1 - i) * g * 56, opacity: 1 }}><div style={{ background: C.bg2, borderRadius: 26, padding: "20px 32px", font: `600 34px ${FONT}`, whiteSpace: "nowrap" }}>“{t}”</div></Pop>; })}
        <Arrow at={s(b, 4)} x={850} y={440} w={120} color={C.acc} />
        <Pop at={s(b, 4)} style={{ left: 1010, top: 230, width: 720 }}><AppWindow title="Change Requests" style={{ position: "relative" }}><div style={{ padding: "32px 40px 38px" }}><Tag size={24}>đề xuất từ hội thoại</Tag><div style={{ font: `800 42px/1.3 ${DISPLAY}`, marginTop: 20, letterSpacing: "-.02em" }}>“doanh thu” hiểu là doanh số</div><div style={{ display: "flex", gap: 18, marginTop: 34 }}><div style={{ padding: "18px 38px", borderRadius: 16, font: `700 32px ${FONT}`, background: pha(f, w(b, 5, "duyệt"), C.bg2, EMERALD), color: pha(f, w(b, 5, "duyệt"), C.ink, "#fff") }}>{f >= w(b, 5, "duyệt") ? "✓ Approved" : "Approve"}</div><div style={{ padding: "18px 38px", borderRadius: 16, font: `700 32px ${FONT}`, background: C.bg2, color: C.ink3 }}>Reject</div></div></div></AppWindow></Pop>
        <Pop at={s(b, 5)} style={{ left: 1010, top: 660, display: "flex", alignItems: "center", gap: 20 }}><Person size={140} look="long" shirt={C.acc} mood="happy" /><span style={{ font: `700 36px ${FONT}` }}>người phụ trách duyệt</span></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Big at={s(b, 6)} top={290} size={92}>Máy hỏi và ghi</Big>
        <Big at={s(b, 7)} top={440} size={92}><Acc>Bạn chốt nghĩa</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 180, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>1,84 tỷ</Pop>
        <Pop at={w(b, 0, "số")} style={{ left: 0, right: 0, top: 370, textAlign: "center", font: `800 88px ${DISPLAY}`, letterSpacing: "-.03em" }}>“Số này <Acc>tính theo cách nào?</Acc>”</Pop>
        <Pop at={s(b, 1)} style={{ left: 400, top: 580, width: 520, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={40}>nói được → xem tiếp</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 980, top: 580, width: 560, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={40}>không nói được → đoán</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Bác sĩ hỏi trước" },
  "02": { S: B02, tag: "Ba con số, một tên" },
  "03": { S: B03, tag: "Ngày và cách đếm" },
  "04": { S: B04, tag: "Hỏi một câu, rồi nhớ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_HOILAI = LV.total;
export const LongHoiLai = LV.Video;
