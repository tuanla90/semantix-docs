import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Big, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
  muot,
} from "./longkit";
import { Icon, Person, Car } from "./illus";
import TJ from "../../videos/goodhart-guardrail-metrics/timings.json";
import BJ from "../../videos/goodhart-guardrail-metrics/beats.json";

/* BẢN DÀI "Định luật Goodhart" (slug goodhart-guardrail-metrics). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 1 tỷ×25%=250tr · 1,3 tỷ×17%=221tr · 1,24 tỷ×23%≈285tr.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "goodhart-guardrail-metrics");
const J: [string, string][] = [
  ["hai mươi lăm phần trăm", "25%"], ["hai mươi hai phần trăm", "22%"], ["hai mươi bốn phần trăm", "24%"], ["ba mươi phần trăm", "30%"],
  ["hai trăm tám mươi lăm triệu", "285 triệu"], ["hai trăm năm mươi triệu", "250 triệu"], ["hai trăm hai mươi mốt", "221"],
  ["một tỷ ba", "1,3 tỷ"], ["hai mươi ba", "23"], ["mười bảy", "17"], ["ba mươi", "30"],
];
J.forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const comma = (v: number, d = 2) => v.toFixed(d).replace(".", ",");

/* ---- Ròng rọc: hai chỉ số nối nhau bằng một sợi dây. d>0: bên trái lên, bên phải xuống ---- */
const Pulley: React.FC<{ d: number; l: [string, string]; r: [string, string]; W?: number }> = ({ d, l, r, W = 1000 }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 16) * 1.2;
  const yl = 250 - d * 110, yr = 250 + d * 110;
  const box = (x: number, y: number, c: string, [t, v]: [string, string]) => (
    <g transform={`rotate(${sway} ${x} 60)`}>
      <line x1={x} y1={64} x2={x} y2={y} stroke="#A8A29E" strokeWidth={5} />
      <path d={`M${x - 60} ${y + 34} L${x} ${y} L${x + 60} ${y + 34}`} fill="none" stroke="#A8A29E" strokeWidth={4} />
      <rect x={x - 150} y={y + 32} width={300} height={150} rx={20} fill={c} /><rect x={x - 150} y={y + 150} width={300} height={32} rx={16} fill="#000" opacity={0.1} />
      <text x={x} y={y + 78} textAnchor="middle" style={{ font: `600 28px ${FONT}` }} fill="#fff" opacity={0.9}>{t}</text>
      <text x={x} y={y + 140} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">{v}</text>
    </g>
  );
  const wheel = (x: number) => (
    <g><circle cx={x} cy={58} r={36} fill="#57534E" /><circle cx={x} cy={58} r={24} fill="#D6D3D1" />
      <g transform={`rotate(${d * 260} ${x} 58)`}>{[0, 60, 120].map((a) => <line key={a} x1={x - 24 * Math.cos((a * Math.PI) / 180)} y1={58 - 24 * Math.sin((a * Math.PI) / 180)} x2={x + 24 * Math.cos((a * Math.PI) / 180)} y2={58 + 24 * Math.sin((a * Math.PI) / 180)} stroke="#78716C" strokeWidth={5} />)}</g>
      <circle cx={x} cy={58} r={7} fill="#57534E" /></g>
  );
  return (
    <svg viewBox="0 0 1000 560" width={W} height={W * 0.56} style={{ overflow: "visible", display: "block" }}>
      <rect x={120} y={-10} width={760} height={22} rx={11} fill="#78716C" />
      <path d="M236 12 V58 M764 12 V58" stroke="#57534E" strokeWidth={10} />
      <path d="M236 22 H764" stroke="#A8A29E" strokeWidth={5} />
      {wheel(236)}{wheel(764)}
      {box(200, yl, EMERALD, l)}{box(800, yr, C.bad, r)}
    </svg>
  );
};

/* ---- Lan can đường (thanh tôn + cột) ---- */
const Rail: React.FC<{ w: number; k?: number; h?: number }> = ({ w: W, k = 1, h = 90 }) => (
  <svg width={W} height={h} viewBox={`0 0 ${W} ${h}`} style={{ overflow: "visible", display: "block" }}>
    {Array.from({ length: Math.floor(W / 130) + 1 }, (_, i) => { const p = Math.min(1, Math.max(0, k * (W / 130 + 1) - i)); return <rect key={i} x={i * 130 + 4} y={h - (h - 8) * p} width={16} height={(h - 8) * p} rx={3} fill="#78716C" />; })}
    <g style={{ clipPath: `inset(0 ${100 - k * 100}% 0 0)` }}>
      <rect y={16} width={W} height={34} rx={6} fill="#CBD5E1" /><rect y={26} width={W} height={8} fill="#94A3B8" /><rect y={16} width={W} height={6} rx={3} fill="#F1F5F9" />
      {Array.from({ length: Math.floor(W / 130) }, (_, i) => <rect key={i} x={i * 130 + 60} y={28} width={26} height={9} rx={3} fill={ROSE} />)}
    </g>
  </svg>
);

const Confetti: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const cs = [SKY, EMERALD, AMBER, ROSE, C.acc];
  return (
    <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i * 137.5 * Math.PI) / 180, v = 10 + (i % 7) * 3, side = i % 2 ? 1 : -1;
        const x = 960 + side * 40 + Math.cos(a) * v * f * 0.9, y = 480 - Math.abs(Math.sin(a)) * v * f * 1.1 + 0.32 * f * f;
        return <rect key={i} x={x} y={y} width={14} height={22} rx={3} fill={cs[i % 5]} transform={`rotate(${f * (6 + (i % 5) * 3)} ${x + 7} ${y + 11})`} opacity={lerp(f, 40, 70, 1, 0)} />;
      })}
    </svg>
  );
};

const TEAM = [AMBER, EMERALD, ROSE, C.acc];
const Rule: React.FC<{ at: number; top?: number; second?: number; w?: number }> = ({ at, top = 190, second, w: W = 760 }) => (
  <Pop at={at} style={{ left: 960 - W / 2, top, width: W }}>
    <Card style={{ padding: "34px 44px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, font: `600 30px ${FONT}`, color: C.ink3 }}><Icon name="target" size={54} color={C.acc} />Chỉ tiêu tháng này · đội sale</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 18 }}><span style={{ font: `700 44px ${FONT}` }}>Doanh số</span><span style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ok }}>+30%</span></div>
      {second !== undefined && <Pop at={second} style={{ position: "relative", marginTop: 14, paddingTop: 20, borderTop: `3px dashed ${AMBER}`, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span style={{ font: `700 44px ${FONT}` }}>Biên lãi</span><span style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.02em", color: "#B45309" }}>không dưới 22%</span></Pop>}
    </Card>
  </Pop>
);

/* ---------- 00. Đạt chỉ tiêu mà lãi giảm ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const party = f >= s(b, 2);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Rule at={0} top={150} />
        <Pop at={s(b, 1)} style={{ left: 580, top: 440, width: 760 }}>
          <div style={{ height: 40, borderRadius: 20, background: C.bg2 }}><div style={{ height: 40, borderRadius: 20, background: EMERALD, width: `${lerp(f, s(b, 1), s(b, 1, 1.4), 4, 100)}%` }} /></div>
        </Pop>
        <Pop at={s(b, 1, 1.4)} style={{ left: 1370, top: 428 }}><Tag color={C.ok} bg="#ECFDF5" size={34}>✓ đạt 30%</Tag></Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 50 }}>
          {TEAM.map((c, i) => <Pop key={c} at={10 + i * 5} style={{ position: "relative" }}><Person size={220} shirt={c} mood={party ? "happy" : "neutral"} raise={party && i % 2 === 0} /></Pop>)}
        </div>
        <Confetti at={s(b, 2)} />
        <Note />
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 260, top: 300 }}><Person size={300} shirt={SKY} mood="worried" /><div style={{ textAlign: "center", font: `600 32px ${FONT}`, color: C.ink2, marginTop: 10 }}>Kế toán · một tuần sau</div></Pop>
        <Pop at={s(b, 3, 0.6)} style={{ left: 760, top: 190, width: 880 }}>
          <Card style={{ padding: 44, height: 560, boxSizing: "border-box" }}>
            <div style={{ display: "flex", justifyContent: "space-around", height: 470 }}>
              {([["Doanh số", 210, 273, "▲ 30%", EMERALD, s(b, 4)], ["Lãi", 210, 150, "▼ giảm", C.bad, w(b, 4, "lãi")]] as [string, number, number, string, string, number][]).map(([t, h0, h1, note, c, at]) => (
                <div key={t} style={{ width: 340, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 26, height: 360 }}>
                    <div style={{ width: 110, height: h0, borderRadius: 14, background: "#D6D3D1" }} />
                    <div style={{ width: 110, height: lerp(f, at, at + 20, 0, h1), borderRadius: 14, background: c, position: "relative" }}><Pop at={at + 12} style={{ left: -60, right: -60, top: -56, textAlign: "center", font: `800 36px ${FONT}`, color: c }}>{note}</Pop></div>
                  </div>
                  <div style={{ textAlign: "center", font: `700 36px ${FONT}`, marginTop: 18 }}>{t}</div>
                </div>
              ))}
            </div>
          </Card>
        </Pop>
        <Note left={760} top={775}>xám: tháng trước · màu: tháng này · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 30 }}>
          <Pop at={s(b, 5)} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2} size={38}><Strike at={s(b, 5, 0.6)}>tính nhầm</Strike></Tag></Pop>
          <Pop at={w(b, 5, "cũng")} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2} size={38}><Strike at={w(b, 5, "phá")}>phá luật</Strike></Tag></Pop>
        </div>
        <Mid at={s(b, 6)} top={370} size={46} color={C.ink2}>Họ làm đúng cái luật sếp đặt ra</Mid>
        <Big at={w(b, 6, "ép")} top={460} size={96}>Ép doanh số lên, <Acc c={C.bad}>bằng mọi giá</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Goodhart: kéo một đầu, đầu kia nhúc nhích ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const tug = lerp(f, s(b, 3), s(b, 3, 1), 0, 0.45);
  const go = lerp(f, s(b, 5), s(b, 5, 2.4), 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Mid at={0} top={210} size={42} color={C.ink3}>Định luật <Acc>Goodhart</Acc></Mid>
        <Big at={s(b, 1)} top={310} size={84}>Khi một thước đo<br />trở thành <Acc>mục tiêu</Acc></Big>
        <Big at={w(b, 1, "nó")} top={560} size={64} color={C.ink2}>nó thôi là một thước đo tốt</Big>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 6) - 2}>
        <Pop at={s(b, 2)} style={{ left: 340, top: 170 }}><Pulley W={1240} d={tug + go * 0.45} l={["Doanh số", f >= s(b, 5) ? `${comma(1 + 0.3 * go, go > 0.99 ? 1 : 2)} tỷ` : "1 tỷ"]} r={["Biên lãi", `${Math.round(25 - 8 * go)}%`]} /></Pop>
        <div style={{ position: "absolute", left: 760, top: 330, width: 400, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          {([["giảm giá", "xả"], ["quà kẹp", "kẹp"], ["phí ship", "gánh"]] as [string, string][]).map(([t, k]) => <Pop key={t} at={w(b, 4, k)} style={{ position: "relative" }}><Tag color="#92400E" bg="#FFFBEB" size={36}>{t}</Tag></Pop>)}
        </div>
        <Note at={s(b, 5)}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 6)}>
        <Mid at={s(b, 6)} top={150} size={46}>Lãi = doanh số × biên lãi</Mid>
        {([["Tháng trước", "1 tỷ × 25%", 250, "#A8A29E", s(b, 6)], ["Tháng ép doanh số", "1,3 tỷ × 17%", 221, C.bad, w(b, 6, "221")]] as [string, string, number, string, number][]).map(([t, d, v, c, at], i) => (
          <Pop key={t} at={at} style={{ left: 300, top: 290 + i * 190, width: 1320 }}>
            <div style={{ font: `600 32px ${FONT}`, color: C.ink2, marginBottom: 12 }}>{t} · {d}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}><div style={{ height: 90, borderRadius: 16, background: c, width: lerp(f, at, at + 24, 0, v * 4) }} /><span style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em", color: i ? C.bad : C.ink }}>{v} triệu</span></div>
          </Pop>
        ))}
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 710, textAlign: "center" }}><Tag color={C.ink} bg="#FEF9C3" size={38}>Bán cực hơn, về ít tiền hơn</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Ba khuôn mặt ---------- */
const Face: React.FC<{ at: number; i: number; title: string; king: string; hid: string; dark: number; children: React.ReactNode }> = ({ at, i, title, king, hid, dark, children }) => {
  const f = useCurrentFrame();
  const k = lerp(f, dark, dark + 16, 0, 1);
  return (
    <Pop at={at} style={{ left: 130 + i * 565, top: 230, width: 530 }}>
      <Card style={{ padding: 32, height: 390, boxSizing: "border-box" }}>
        <div style={{ font: `700 36px ${FONT}` }}>{title}</div>
        <div style={{ position: "relative", height: 280, marginTop: 12 }}>{children}</div>
      </Card>
      <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
        <div style={{ flex: 1, borderRadius: 18, padding: "18px 0", textAlign: "center", background: "#ECFDF5", color: "#047857", font: `700 28px ${FONT}`, transform: `scale(${1 + k * 0.04})` }}>▲ {king}</div>
        <div style={{ flex: 1, borderRadius: 18, padding: "18px 0", textAlign: "center", background: k > 0 ? `rgba(28,25,23,${0.06 + k * 0.84})` : "#FEF2F2", color: k > 0.5 ? "#A8A29E" : C.bad, font: `700 28px ${FONT}` }}>▼ {hid}</div>
      </div>
    </Pop>
  );
};
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const dark = w(b, 6, "một"), dk = w(b, 6, "bị");
  const t3 = s(b, 4), sec = lerp(f, s(b, 2, 0.6), s(b, 2, 3), 119, 3);
  return (
    <>
      <Mid at={0} top={120} size={50}>Một cái bẫy, <Acc>nhiều khuôn mặt</Acc></Mid>
      <Face at={s(b, 1)} i={0} title="Thưởng theo số đơn" king="số đơn" hid="đơn giữ được" dark={dk}>
        {Array.from({ length: 8 }, (_, i) => {
          const a = s(b, 1, 0.7) + i * 7, bad = [1, 3, 4, 6].includes(i);
          return <Pop key={i} at={a} style={{ left: 10 + (i % 4) * 114, top: 8 + Math.floor(i / 4) * 136 }}><Icon name="receipt" size={106} color={bad && f >= w(b, 1, "hoàn") ? C.bad : EMERALD} />{bad && <Pop at={w(b, 1, "hoàn")} style={{ left: 8, top: 34, transform: "rotate(-14deg)", border: `4px solid ${C.bad}`, borderRadius: 8, color: C.bad, background: "#fff", padding: "2px 10px", font: `800 26px ${FONT}` }}>HOÀN</Pop>}</Pop>;
        })}
      </Face>
      <Face at={s(b, 2)} i={1} title="Trả lời trong 2 phút" king="tốc độ" hid="hài lòng" dark={dk}>
        <div style={{ position: "absolute", left: 0, top: 6, display: "flex", alignItems: "center", gap: 16 }}><Icon name="stopwatch" size={90} color={AMBER} /><span style={{ font: `800 52px ${DISPLAY}`, fontVariantNumeric: "tabular-nums" }}>{Math.floor(sec / 60)}:{String(Math.floor(sec % 60)).padStart(2, "0")}</span></div>
        <Pop at={s(b, 2, 0.8)} style={{ left: 0, top: 116, background: C.bg2, borderRadius: 16, padding: "12px 20px", font: `500 26px ${FONT}` }}>Áo giao sai size rồi shop ơi</Pop>
        <Pop at={w(b, 2, "họ")} style={{ right: 0, top: 180, background: C.accSoft, color: C.accInk, borderRadius: 16, padding: "12px 20px", font: `500 26px ${FONT}` }}>Dạ shop ghi nhận ạ</Pop>
        <Pop at={w(b, 2, "bấm")} style={{ right: 0, top: 240 }}><Tag color={C.ok} bg="#ECFDF5" size={24}>✓ đã xử lý</Tag></Pop>
      </Face>
      <Face at={s(b, 3)} i={2} title="Đòi lượt tải app" king="lượt tải" hid="người còn dùng" dark={dk}>
        <div style={{ position: "absolute", left: 0, top: 4, font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }}>{Math.round(lerp(f, s(b, 3, 0.5), s(b, 3, 2.4), 0, 50)) * 1000 === 0 ? "0" : `${Math.round(lerp(f, s(b, 3, 0.5), s(b, 3, 2.4), 0, 50))}.000`}<span style={{ font: `600 28px ${FONT}`, letterSpacing: 0, color: C.ink3 }}> lượt tải</span></div>
        {Array.from({ length: 14 }, (_, i) => {
          const gone = lerp(f, t3 + i * 2, t3 + i * 2 + 12, 0, 1), keep = i === 5;
          return <div key={i} style={{ position: "absolute", left: (i % 7) * 66, top: 110 + Math.floor(i / 7) * 86, width: 56, height: 72, borderRadius: 12, background: keep ? EMERALD : "#38BDF8", opacity: lerp(f, s(b, 3, 0.4) + i * 3, s(b, 3, 0.4) + i * 3 + 8, 0, 1) * (keep ? 1 : 1 - gone * 0.86), transform: keep ? "none" : `scale(${1 - gone * 0.25})` }}><div style={{ margin: "14px auto 0", width: 24, height: 24, borderRadius: 7, background: "#fff", opacity: 0.85 }} /></div>;
        })}
      </Face>
      <Pop at={dark} style={{ left: 0, right: 0, top: 790, textAlign: "center", font: `700 36px ${FONT}` }}>Một số <span style={{ color: "#047857" }}>làm vua</span>, một số <span style={{ color: C.ink3 }}>bị hi sinh trong bóng tối</span></Pop>
    </>
  );
};

/* ---------- 03. Lan can ---------- */
const PAIRS: [string, string, number][] = [["Doanh số", "Biên lãi", 7], ["Số đơn", "Tỷ lệ hoàn", 8], ["Tốc độ trả lời", "Mức hài lòng", 9], ["Lượt tải app", "Còn dùng sau 7 ngày", 10]];
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const pair = s(b, 3);
  const k = lerp(f, s(b, 5), s(b, 6, 2.6), 0, 1);
  const PX = 1000, pts = Array.from({ length: 41 }, (_, i) => [i / 40, 0.62 - 0.38 * Math.sin((i / 40) * 2.5) ** 2 * (0.7 + 0.3 * Math.sin(i * 1.9)) - 0.04 * Math.sin(i * 0.9)]);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 170, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={40}><Strike at={s(b, 1)}>Bỏ hết chỉ tiêu?</Strike></Tag></Pop>
        <Mid at={s(b, 2)} top={280} size={48}>Đừng để chỉ tiêu <Acc>đứng một mình</Acc></Mid>
        <Pop at={s(b, 2, 0.4)} style={{ left: lerp(f, pair, pair + 18, 710, 380), top: 420, width: 500 }}><Card style={{ padding: 44, textAlign: "center" }}><Icon name="target" size={120} color={EMERALD} /><div style={{ font: `700 38px ${FONT}`, marginTop: 14 }}>Số muốn đẩy lên</div></Card></Pop>
        <Pop at={pair + 14} style={{ left: 930, top: 540, font: `800 80px ${DISPLAY}`, color: C.ink3 }}>+</Pop>
        <Pop at={w(b, 3, "con")} style={{ left: 1040, top: 420, width: 500 }}><Card style={{ padding: 44, textAlign: "center", border: `3px solid ${AMBER}` }}><Icon name="lock" size={120} color={AMBER} /><div style={{ font: `700 38px ${FONT}`, marginTop: 14 }}>Số canh đi kèm</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 5) - 2}>
        <Big at={s(b, 4)} top={170} size={88}><Acc>guardrail</Acc> = lan can</Big>
        <div style={{ position: "absolute", left: -60, width: 2040, top: 640, height: 150, background: "#57534E" }}><div style={{ position: "absolute", left: 0, right: 0, top: 70, height: 8, background: `repeating-linear-gradient(90deg,#FAFAF9 0 70px,transparent 70px 130px)` }} /></div>
        <div style={{ position: "absolute", left: -60, top: 560 }}><Rail w={2040} h={86} k={lerp(f, w(b, 4, "tức"), w(b, 4, "tức") + 26, 0, 1)} /></div>
        <div style={{ position: "absolute", left: 0, top: 535, transform: `translateX(${muot(f, s(b, 4) - 20, s(b, 5) + 10, 60, 1330)}px)` }}><Car w={380} color={C.acc} lan={muot(f, s(b, 4) - 20, s(b, 5) + 10, 60, 1330)} /></div>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Mid at={s(b, 5)} top={130} size={46}>Không cần đẩy lên. Chỉ cần <Acc c="#B45309">không vượt vạch</Acc></Mid>
        <Pop at={s(b, 5)} style={{ left: 360, top: 240, width: 1200 }}>
          <Card style={{ padding: "40px 50px" }}>
            <div style={{ font: `600 30px ${FONT}`, color: C.ink2 }}>Biên lãi theo ngày</div>
            <svg width={1100} height={400} style={{ overflow: "visible" }}>
              <rect x={0} y={300} width={PX} height={90} fill="#FEF2F2" />
              <polyline points={pts.filter(([x]) => x <= k).map(([x, y]) => `${x * PX},${(1 - y) * 400 - 20}`).join(" ")} fill="none" stroke={EMERALD} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
              <text x={PX + 16} y={336} style={{ font: `800 34px ${FONT}` }} fill="#B45309" opacity={lerp(f, s(b, 6, 0.8), s(b, 6, 1.1), 0, 1)}>22%</text>
            </svg>
            <div style={{ position: "absolute", left: 50, top: 356 + 12 }}><Rail w={PX} h={64} k={lerp(f, s(b, 6), s(b, 6, 1), 0, 1)} /></div>
          </Card>
        </Pop>
        <Note left={360} top={800}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)} to={s(b, 11) - 2}>
        <div style={{ position: "absolute", left: 360, top: 140, width: 1200, display: "flex", justifyContent: "space-between", font: `700 32px ${FONT}` }}><span style={{ width: 540, textAlign: "center", color: "#047857" }}>muốn đẩy lên</span><span style={{ width: 540, textAlign: "center", color: "#B45309" }}>canh bằng</span></div>
        {PAIRS.map(([a, g, i], n) => (
          <Pop key={a} at={s(b, i)} style={{ left: 360, top: 200 + n * 148, width: 1200, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ width: 540, boxSizing: "border-box", padding: "32px 0", textAlign: "center", borderRadius: 22, background: "#ECFDF5", color: "#065F46", font: `700 40px ${FONT}` }}>{a}</div>
            <div style={{ width: 120, borderTop: `6px dotted ${C.ink3}` }} />
            <div style={{ width: 540, boxSizing: "border-box", padding: "29px 0", textAlign: "center", borderRadius: 22, background: "#fff", border: `3px solid ${AMBER}`, font: `700 40px ${FONT}` }}>{g}</div>
          </Pop>
        ))}
      </Phase>
      <Phase from={s(b, 11)}>
        <Mid at={s(b, 11)} top={180} size={42} color={C.ink3}>Chọn lan can bằng một câu</Mid>
        <Pop at={w(b, 11, "nếu")} style={{ left: 280, top: 280, width: 1360 }}>
          <Card style={{ padding: "56px 60px", display: "flex", alignItems: "center", gap: 50 }}>
            <Icon name="mask" size={190} color={C.acc} />
            <div style={{ font: `800 62px/1.3 ${DISPLAY}`, letterSpacing: "-.03em" }}>Nếu ai đó muốn <Acc c={C.bad}>gian</Acc> con số này, họ sẽ <Acc c={C.bad}>hi sinh cái gì?</Acc></div>
          </Card>
        </Pop>
        <Pop at={s(b, 12)} style={{ left: 0, right: 0, top: 660, textAlign: "center" }}><Tag color="#92400E" bg="#FEF3C7" size={46}>→ đó chính là lan can</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Shop đổi luật ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = w(b, 6, "nhưng"), t7 = w(b, 6, "lãi");
  const rows: [string, string[], number][] = [["Doanh số", ["1 tỷ", "1,3 tỷ", "1,24 tỷ"], t4], ["Biên lãi", ["25%", "17%", "23%"], t6]];
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Rule at={s(b, 0)} top={260} second={w(b, 1, "thêm")} w={900} />
        <div style={{ position: "absolute", left: 510, top: 560 + 70 }}>{f >= w(b, 1, "biên") && <Rail w={900} h={90} k={lerp(f, w(b, 1, "biên"), w(b, 1, "biên") + 30, 0, 1)} />}</div>
        <Note />
      </Phase>
      <Phase from={s(b, 2)} to={t4 - 2}>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 170, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={44}><Strike at={s(b, 2, 0.8)}>xả mã bừa</Strike></Tag></Pop>
        {([["Combo biên cao", "bán", "box", AMBER], ["Thêm phụ kiện", "mời", "lipstick", ROSE], ["Giữ giá mã hot", "giữ", "lock", EMERALD]] as [string, string, "box" | "lipstick" | "lock", string][]).map(([t, k, ic, c], i) => (
          <Pop key={t} at={w(b, 3, k)} style={{ left: 260 + i * 480, top: 330, width: 440 }}><Card style={{ padding: 44, textAlign: "center" }}><Icon name={ic} size={150} color={c} /><div style={{ font: `700 40px ${FONT}`, marginTop: 20 }}>{t}</div></Card></Pop>
        ))}
      </Phase>
      <Phase from={t4} to={s(b, 7) - 2}>
        <Pop at={t4} style={{ left: 220, top: 150, width: 1480 }}>
          <Card style={{ padding: "30px 50px 40px" }}>
            <div style={{ display: "flex", font: `700 32px ${FONT}`, color: C.ink3, paddingBottom: 18 }}><span style={{ width: 280 }} />{["Bình thường", "Ép một số", "Có lan can"].map((t, i) => <span key={t} style={{ flex: 1, textAlign: "center", color: i === 2 ? C.accInk : C.ink3 }}>{t}</span>)}</div>
            {rows.map(([t, vs, at]) => (
              <div key={t} style={{ display: "flex", alignItems: "center", borderTop: `1px solid ${C.line}`, padding: "20px 0", font: `700 34px ${FONT}` }}><span style={{ width: 280, color: C.ink2 }}>{t}</span>{vs.map((v, i) => <span key={i} style={{ flex: 1, textAlign: "center", height: 56 }}><Pop at={i === 2 ? at + 14 : at} style={{ position: "relative", font: `800 46px ${DISPLAY}`, letterSpacing: "-.02em", color: i === 1 && t === "Biên lãi" ? C.bad : C.ink }}>{v}</Pop></span>)}</div>
            ))}
            <div style={{ display: "flex", alignItems: "flex-end", borderTop: `1px solid ${C.line}`, paddingTop: 16, height: 270 }}><span style={{ width: 280, font: `700 34px ${FONT}`, color: C.ink2, alignSelf: "center" }}>Lãi</span>
              {[250, 221, 285].map((v, i) => { const at = t7 + i * 8; return <span key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}><Pop at={at} style={{ position: "relative", font: `800 40px ${DISPLAY}`, marginBottom: 8, color: i === 1 ? C.bad : i === 2 ? "#047857" : C.ink }}>{v} triệu</Pop><div style={{ width: 170, borderRadius: 14, height: lerp(f, at, at + 20, 0, v * 0.66), background: ["#A8A29E", C.bad, EMERALD][i] }} /></span>; })}
            </div>
          </Card>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 1190, top: 810 }}><Tag color="#92400E" bg="#FFFBEB" size={30}>+24% · không chạm chỉ tiêu 30%</Tag></Pop>
        <Note left={220} top={815}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Big at={s(b, 7)} top={300} size={92} color={C.ink3}>Con số kém đẹp hơn</Big>
        <Big at={w(b, 7, "lại")} top={440} size={110}>là con số <Acc c="#047857">khoẻ hơn</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={100} /></Pop>
        {([["Doanh số", "SUM(revenue)", "currency", "doanh số"], ["Biên lãi", "lãi gộp / doanh số", "percent", "biên"]] as string[][]).map(([l, fm, ft, k], i) => (
          <Pop key={l} at={i ? w(b, 0, "biên") : w(b, 0, "doanh")} style={{ left: 300 + i * 680, top: 360, width: 640 }}>
            <AppWindow title="Metrics" style={{ position: "relative" }}>
              <div style={{ padding: "26px 34px", font: `600 30px ${FONT}` }}>{[["Label", l], ["Công thức", fm], ["Format", ft], ["Synonyms", k === "biên" ? "tỷ suất lãi" : "doanh thu, tiền bán"]].map(([a, v]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", borderBottom: `1px solid ${C.line}` }}><span style={{ color: C.ink3 }}>{a}</span><span>{v}</span></div>)}</div>
            </AppWindow>
          </Pop>
        ))}
        <Pop at={w(b, 0, "cả")} style={{ left: 0, right: 0, top: 790, textAlign: "center" }}><Tag size={32}>định nghĩa một lần, dùng chung cả công ty</Tag></Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 330, top: 130, width: 1260 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 34 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh số tháng này theo từng nhân viên, kèm biên lãi</UserBubble></div>
              <Pop at={s(b, 1, 2)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 34px 22px" }}>
                <Row h c={["Nhân viên", "Doanh số", "Biên lãi"]} />
                <Row c={["Minh", "510 triệu", "16%"]} hot={s(b, 2)} /><Row c={["Lan", "420 triệu", "25%"]} /><Row c={["Hà", "310 triệu", "32%"]} />
                <Row c={["Tổng", "1,24 tỷ", "23%"]} h />
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 2, "bán")} style={{ left: 0, right: 0, top: 826, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={34}>Minh: bán nhiều nhất, mà mỏng nhất</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 200, top: 190, width: 760 }}>
          <AppWindow title="Alerts · New Alert" style={{ position: "relative" }}>
            <div style={{ padding: "20px 34px 30px", font: `600 30px ${FONT}` }}>
              {([["Metric", "Biên lãi", w(b, 3, "biên")], ["Condition", "is less than", w(b, 3, "dưới")], ["Threshold", "22%", w(b, 3, "22")], ["Channel", "Telegram", w(b, 3, "nhắn")]] as [string, string, number][]).map(([k, v, at]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${C.line}`, height: 84 }}><span style={{ color: C.ink3 }}>{k}</span><Pop at={at} style={{ position: "relative" }}>{v}</Pop></div>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "nhắn")} style={{ left: 1040, top: 210, width: 680 }}>
          <Card style={{ padding: 34, borderLeft: `8px solid ${AMBER}` }}><div style={{ display: "flex", justifyContent: "space-between", font: `600 26px ${FONT}`, color: C.ink3 }}><span>Cảnh báo</span><span>ngày 12</span></div><div style={{ font: `700 38px/1.35 ${FONT}`, marginTop: 14 }}>Biên lãi đang ở 21,4%, dưới lan can 22%.</div></Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 1040, top: 500, width: 680 }}><Card style={{ padding: "22px 34px", display: "flex", alignItems: "center", gap: 26 }}><Person size={110} shirt={SKY} mood="happy" /><div style={{ font: `700 36px ${FONT}` }}>Bạn chọn lan can</div></Card></Pop>
        <Pop at={s(b, 5)} style={{ left: 1040, top: 670, width: 680 }}><Card style={{ padding: "22px 34px", display: "flex", alignItems: "center", gap: 26 }}><span style={{ width: 110, textAlign: "center" }}><Icon name="monitor" size={90} color={C.acc} /></span><div style={{ font: `700 36px ${FONT}` }}>Máy canh mỗi ngày</div></Card></Pop>
      </Phase>
    </>
  );
};
const Row: React.FC<{ c: string[]; h?: boolean; hot?: number }> = ({ c, h, hot }) => {
  const f = useCurrentFrame();
  const on = hot !== undefined && f >= hot;
  return <div style={{ display: "flex", padding: "18px 14px", borderBottom: `1px solid ${C.line}`, font: `${h ? 700 : 600} 32px ${FONT}`, color: h ? C.ink2 : C.ink, background: on ? "#FEF2F2" : "transparent" }}>{c.map((t, i) => <span key={i} style={{ flex: 1, textAlign: i ? "right" : "left", color: on && i === 2 ? C.bad : undefined }}>{t}</span>)}</div>;
};

/* ---------- 05. Đạp ga mà tháo phanh ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const t0 = w(b, 0, "giống"), t1 = w(b, 1, "khúc"), EDGE = 1130;
  // chạy đều tới mép rồi lao ra với đúng tốc độ đó, không khựng lại ở mép
  const x = EDGE - 190 + (f - t1) * Math.max(13, (EDGE + 230) / (t1 - t0));
  const fall = Math.max(0, f - t1);
  const t2 = s(b, 2), rail = w(b, 2, "đặt"), go = w(b, 2, "rồi");
  const Cliff = (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M-60 640 H${EDGE} L${EDGE + 26} 700 L${EDGE - 10} 780 L${EDGE + 20} 860 L${EDGE - 6} 940 V1140 H-60 Z`} fill="#D6D3D1" /><rect x={-60} y={628} width={EDGE + 60} height={34} fill="#57534E" />
      <path d={`M-60 645 H${EDGE - 20}`} stroke="#FAFAF9" strokeWidth={5} strokeDasharray="50 36" />
    </svg>
  );
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Big at={0} top={150} size={66}>Chỉ tiêu <Acc c={C.bad}>không lan can</Acc></Big>
        <Mid at={t0} top={250} size={42} color={C.ink2}>đạp ga mà tháo phanh</Mid>
        <Pop at={2} style={{ left: 0, top: 0, width: 1920, height: 1080 }} kieu="quet">{Cliff}</Pop>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${470 + 0.5 * fall * fall * 0.7}px) rotate(${Math.min(80, fall * 2.4)}deg)`, transformOrigin: "70% 80%", opacity: f >= t0 ? lerp(f, t1 + 26, t1 + 36, 1, 0) : 0 }}><Car w={330} color={C.acc} lan={Math.min(x, 3000)} /></div>
      </Phase>
      <Phase from={t2} to={s(b, 3) - 2}>
        <Big at={rail} top={150} size={74}>Đặt <Acc c="#B45309">lan can</Acc> trước</Big>
        <Big at={go} top={260} size={74}>rồi hãy <Acc c="#047857">đạp ga</Acc></Big>
        {Cliff}
        <div style={{ position: "absolute", left: EDGE - 400, top: 548 }}><Rail w={396} h={84} k={lerp(f, rail, rail + 24, 0, 1)} /></div>
        <div style={{ position: "absolute", left: 0, top: 470, transform: `translateX(${lerp(f, go, go + 45, -420, 390)}px)` }}><Car w={330} color={C.acc} lan={lerp(f, go, go + 45, -420, 390)} /></div>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Định luật Goodhart" },
  "02": { S: B02, tag: "Ba khuôn mặt" },
  "03": { S: B03, tag: "Lan can" },
  "04": { S: B04, tag: "Đổi luật chơi" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_GOODHART = LV.total;
export const LongGoodhart = LV.Video;
