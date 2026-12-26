import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap,
} from "./longkit";
import TJ from "../../videos/tin-hieu-vs-nhieu/timings.json";
import BJ from "../../videos/tin-hieu-vs-nhieu/beats.json";
import EST04b from "./est/tin-hieu-vs-nhieu-04b.json";

/* BẢN DÀI "Tín hiệu vs nhiễu" (slug tin-hieu-vs-nhieu), dựng theo voice thật. Mọi chuỗi số là minh hoạ.
   Sản phẩm ở beat 04b (lời mới, chưa thu voice). Claim: vi/notifications/README.md (Anomaly Alert: vùng bình thường,
   mùa vụ, Sensitivity, Learning Period 30–90 ngày), vi/ai-chat/metric-diagnostics.md (Spike vs Period Change). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "tin-hieu-vs-nhieu", [{ est: EST04b as Est, after: "04" }]);

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Note: React.FC<{ at: number; left: number; top: number; children: React.ReactNode }> = ({ at, left, top, children }) => (
  <Pop at={at} style={{ left, top, font: `500 22px ${FONT}`, color: C.ink3 }}>{children}</Pop>
);

/** cột % thay đổi theo tuần quanh trục 0, có dải bình thường */
const WEEKS = [4, -6, 7, -3, 5, -7, 3, 9, -5, 6, -8];
const Bars: React.FC<{ vals: number[]; at: number; band?: number; stagger?: number; W?: number; H?: number; hi?: number; extra?: { v: number; at: number }; max?: number }> = ({ vals, at, band, stagger = 3, W = 1300, H = 420, hi, extra, max = 20 }) => {
  const f = useCurrentFrame();
  const all = extra ? [...vals, extra.v] : vals;
  const bw = W / all.length;
  const sc = H / 2 / max;
  return (
    <svg width={W} height={H} style={{ overflow: "visible" }}>
      {band !== undefined && f >= band && <rect x={0} y={H / 2 - 9 * sc} width={W} height={18 * sc} fill="#ECFDF5" stroke={EMERALD} strokeDasharray="8 6" opacity={lerp(f, band, band + 12, 0, 1)} />}
      {band !== undefined && f >= band && <text x={W + 14} y={H / 2 - 9 * sc + 24} style={{ font: `600 22px ${FONT}`, fill: EMERALD }}>dải bình thường</text>}
      <line x1={0} y1={H / 2} x2={W} y2={H / 2} stroke={C.line} strokeWidth={2} />
      {all.map((v, i) => {
        const a = extra && i === all.length - 1 ? extra.at : at + i * stagger;
        const k = lerp(f, a, a + 10, 0, 1);
        const h = Math.abs(v) * sc * k;
        const out = Math.abs(v) > 9;
        const c = out ? C.bad : i === hi ? AMBER : v >= 0 ? "#86EFAC" : "#FCA5A5";
        return (
          <g key={i} opacity={k > 0 ? 1 : 0}>
            <rect x={i * bw + bw * 0.18} y={v >= 0 ? H / 2 - h : H / 2} width={bw * 0.64} height={h} rx={4} fill={c} />
            <text x={i * bw + bw / 2} y={v >= 0 ? H / 2 - h - 10 : H / 2 + h + 28} textAnchor="middle" style={{ font: `700 22px ${FONT}`, fill: out ? C.bad : C.ink2 }}>{v > 0 ? `+${v}` : v}%</text>
          </g>
        );
      })}
    </svg>
  );
};

/* ---------- 00. Sáng thứ Hai, −8% ---------- */
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 560, top: 180, width: 800 }}>
          <Card style={{ padding: 36, textAlign: "center" }}>
            <div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>📊 Sáng thứ Hai · Doanh thu tuần rồi</div>
            <Pop at={s(b, 1)} style={{ position: "relative", font: `800 140px ${DISPLAY}`, color: C.bad, lineHeight: 1.1 }}>−8%</Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1400, top: 240, font: `400 90px ${FONT}` }}>💓</Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", gap: 24 }}>
          <Pop at={s(b, 3)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={32}>Họp khẩn đội sales?</Tag></Pop>
          <Pop at={s(b, 4)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={32}>Cắt luôn kênh quảng cáo?</Tag></Pop>
        </div>
        <Note at={0} left={560} top={480}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 10) - 2}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `800 56px ${DISPLAY}` }}>Khoan. ✋</Pop>
        <Pop at={s(b, 5)} style={{ left: 310, top: 280 }}>
          <Bars vals={WEEKS} at={s(b, 9)} band={s(b, 9, 1.5)} stagger={2} hi={10} />
        </Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 740, display: "flex", justifyContent: "center", gap: 20 }}>
          {[[6, "tuần trước: +6"], [7, "trước nữa: −5"], [8, "trước nữa: +9"]].map(([i, t]) => <Pop key={i as number} at={s(b, i as number)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}>{t}</Tag></Pop>)}
        </div>
      </Phase>
      <Phase from={s(b, 10)}>
        <Mid at={s(b, 9)} top={300} size={44} color={C.ink2}>Cái −8% đó chỉ là một nhịp thở bình thường.</Mid>
        <Big at={s(b, 10)} top={410} size={70}>Đừng phản ứng với <Acc>mọi dao động</Acc> của con số.</Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Nhiễu và tín hiệu ---------- */
const Wobble: React.FC<{ at: number; step?: number; W?: number; H?: number; color?: string }> = ({ at, step, W = 700, H = 260, color = SKY }) => {
  const f = useCurrentFrame();
  const N = 40;
  const n = lerp(f, at, at + 40, 2, N);
  const y = (i: number) => H / 2 + Math.sin(i * 1.7) * 26 + Math.sin(i * 0.63 + 1) * 18 + (step !== undefined && i > 22 ? step : 0);
  const pts = Array.from({ length: Math.ceil(n) }, (_, i) => `${(i / (N - 1)) * W},${y(i)}`).join(" ");
  return (
    <svg width={W} height={H} style={{ overflow: "visible" }}>
      <line x1={0} y1={H / 2} x2={W} y2={H / 2} stroke={C.ink3} strokeDasharray="8 8" strokeWidth={2} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
};
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={160} size={42}>Không có con số kinh doanh nào <Acc>đứng yên</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 610, top: 270 }}><Wobble at={s(b, 1)} /></Pop>
        <Pop at={s(b, 1, 2)} style={{ left: 1330, top: 380, font: `500 24px ${FONT}`, color: C.ink3 }}>mức trung bình</Pop>
        <Pop at={s(b, 1, 4)} style={{ left: 0, right: 0, top: 560, textAlign: "center", font: `600 30px ${FONT}`, color: C.ink2 }}>…kể cả khi bạn chẳng đổi gì</Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 650, display: "flex", justifyContent: "center", gap: 20 }}>
          {[["trời", "🌧 Trời mưa"], ["một", "🧾 Khách lớn tình cờ đặt nhiều"], ["đối", "🏷 Đối thủ chạy sale"]].map(([k, t]) => <Pop key={k} at={w(b, 3, k)} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}>{t}</Tag></Pop>)}
        </div>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 160, top: 220, width: 760 }}>
          <Card style={{ padding: 30 }}>
            <div style={{ font: `800 46px ${DISPLAY}`, color: SKY }}>Nhiễu</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink2, marginBottom: 16 }}>nhấp nhô, không mang tin</div>
            <Wobble at={s(b, 4)} W={680} H={220} />
          </Card>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 1000, top: 220, width: 760 }}>
          <Card style={{ padding: 30, borderColor: C.acc, borderWidth: 2, borderStyle: "solid" }}>
            <div style={{ font: `800 46px ${DISPLAY}`, color: C.acc }}>Tín hiệu</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink2, marginBottom: 16 }}>thay đổi thật, có nguyên nhân</div>
            <Wobble at={s(b, 5)} W={680} H={220} step={70} color={C.acc} />
          </Card>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Đặt cạnh dải bình thường ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const big = f >= s(b, 8);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={170} size={40} color={C.ink2}>Mẹo quan trọng nhất, mà cũng dễ nhất:</Mid>
        <Big at={s(b, 1)} top={250} size={62}>Đừng kết luận từ <Acc>một con số</Acc>.</Big>
        <Pop at={s(b, 2)} style={{ left: 760, top: 420, width: 400 }}><Card style={{ padding: 30, textAlign: "center" }}><div style={{ font: `800 90px ${DISPLAY}`, color: C.bad }}>−8%</div><div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>đứng một mình = vô nghĩa</div></Card></Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 690, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>Chỉ có nghĩa khi đặt cạnh một dải bình thường</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 140, textAlign: "center", font: `600 34px ${FONT}`, color: C.ink2 }}>Không cần thống kê · nhìn lại 8–12 tuần gần nhất</Pop>
        <Pop at={s(b, 5)} style={{ left: 280, top: 260 }}>
          <Bars vals={WEEKS} at={s(b, 5)} band={w(b, 5, "lấy")} stagger={4} W={1240} hi={big ? undefined : 10} extra={big ? { v: -18, at: s(b, 8) } : undefined} />
        </Pop>
        <Pop at={s(b, 7)} style={{ left: 280, top: 760 }}><Tag color={C.ink} bg={C.bg2} size={30}>−8% vẫn trong dải → kệ nó</Tag></Pop>
        <Pop at={w(b, 8, "vượt")} style={{ left: 1000, top: 760 }}><Tag color="#fff" bg={C.bad} size={30}>−18% vượt hẳn ra ngoài → ngẩng đầu lên</Tag></Pop>
        <Note at={s(b, 5)} left={280} top={230}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Chuỗi cùng chiều ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 7) - 2}>
        <Mid at={0} top={140} size={40}>Cách thứ hai: <Acc>một chuỗi nhiều điểm cùng chiều</Acc></Mid>
        <Pop at={s(b, 2)} style={{ left: 260, top: 260 }}><Bars vals={[-4]} at={s(b, 2)} W={160} H={320} max={5} /></Pop>
        <Pop at={s(b, 2)} style={{ left: 260, top: 600, font: `600 28px ${FONT}`, color: C.ink3 }}>1 tuần giảm = nhiễu</Pop>
        <Pop at={s(b, 3)} style={{ left: 620, top: 260 }}><Bars vals={[-2, -3, -3, -4]} at={s(b, 3)} W={560} H={320} stagger={6} max={5} /></Pop>
        <Pop at={s(b, 3)} style={{ left: 620, top: 600, font: `600 28px ${FONT}`, color: C.bad }}>4 tuần liền đều giảm = khó mà ngẫu nhiên</Pop>
        <Pop at={s(b, 4)} style={{ left: 1300, top: 300, width: 420 }}>
          <Card style={{ padding: 28, textAlign: "center" }}>
            <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>Tung đồng xu</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 14 }}>
              {[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 70, height: 70, borderRadius: 99, background: AMBER, color: "#fff", font: `800 30px ${FONT}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: f >= s(b, 4, i * 0.4) ? 1 : 0.15 }}>S</div>)}
            </div>
            <div style={{ font: `600 26px ${FONT}`, marginTop: 14 }}>sấp 4 lần liên tiếp</div>
          </Card>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", gap: 20 }}>
          <Tag color={C.ink} bg="#F5F3FF" size={30}>Thay đổi có hệ thống:</Tag>
          <Pop at={w(b, 6, "sản")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}>sản phẩm mất sức hút</Tag></Pop>
          <Pop at={w(b, 6, "một")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}>một kênh chết dần</Tag></Pop>
        </Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={160} size={40} color={C.ink2}>Trớ trêu là người ta hay làm ngược</Mid>
        <Pop at={s(b, 8)} style={{ left: 200, top: 260, width: 700 }}>
          <Card style={{ padding: 30 }}>
            <div style={{ font: `700 34px ${FONT}` }}>😱 Hoảng vì một cú sốc lẻ</div>
            <div style={{ marginTop: 14 }}><Bars vals={[2, -1, 1, -12, 1, 2]} at={s(b, 8)} W={600} H={240} stagger={2} max={18} /></div>
            <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>thường tự hồi sau một tuần</div>
          </Card>
        </Pop>
        <Pop at={s(b, 9)} style={{ left: 1020, top: 260, width: 700 }}>
          <Card style={{ padding: 30, borderColor: C.bad, borderWidth: 2, borderStyle: "solid" }}>
            <div style={{ font: `700 34px ${FONT}` }}>😌 Quen dần với đà giảm chậm</div>
            <div style={{ marginTop: 14 }}><Bars vals={[-2, -2, -3, -2, -3, -3]} at={s(b, 9)} W={600} H={240} stagger={3} max={5} /></div>
            <div style={{ font: `500 24px ${FONT}`, color: C.bad }}>…cho tới khi quá muộn</div>
          </Card>
        </Pop>
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 760, textAlign: "center", font: `600 36px ${FONT}` }}>🐸🍲 Con ếch trong nồi nước nóng dần lên</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Mùa vụ ---------- */
const B04: React.FC = () => {
  const b = "04";
  const days = [["T2", 60], ["T3", 58], ["T4", 62], ["T5", 64], ["T6", 72], ["T7", 92], ["CN", 96]] as const;
  const tet = [70, 78, 92, 100, 40, 30, 45, 55, 62, 68];
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Mid at={0} top={140} size={40}>Cái bẫy làm nhiễu thêm rối: <Acc>mùa vụ</Acc></Mid>
        <Pop at={s(b, 2)} style={{ left: 160, top: 250, width: 500 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ font: `700 28px ${FONT}` }}>Cuối tuần cao hơn giữa tuần</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 200, marginTop: 14 }}>
              {days.map(([d, v]) => <div key={d} style={{ flex: 1, textAlign: "center" }}><div style={{ height: v * 1.8, background: d === "T7" || d === "CN" ? SKY : "#BAE6FD", borderRadius: 4 }} /><div style={{ font: `600 18px ${FONT}`, color: C.ink3, marginTop: 4 }}>{d}</div></div>)}
            </div>
          </Card>
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 710, top: 250, width: 460 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ font: `700 28px ${FONT}` }}>Ngày đôi trên sàn vọt lên</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 200, marginTop: 14 }}>
              {[30, 32, 29, 31, 100, 35, 30].map((v, i) => <div key={i} style={{ flex: 1, height: v * 1.9, background: i === 4 ? ROSE : "#FECDD3", borderRadius: 4 }} />)}
            </div>
            <div style={{ font: `600 18px ${FONT}`, color: ROSE, textAlign: "center", marginTop: 4 }}>11/11</div>
          </Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 1220, top: 250, width: 540 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ font: `700 28px ${FONT}` }}>Tết bóp méo hết</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 200, marginTop: 14 }}>
              {tet.map((v, i) => <div key={i} style={{ flex: 1, height: v * 1.9, background: i < 4 ? EMERALD : i < 6 ? C.bad : AMBER, borderRadius: 4 }} />)}
            </div>
            <Pop at={w(b, 5, "trước")} style={{ position: "relative", display: "flex", justifyContent: "space-between", font: `600 18px ${FONT}`, color: C.ink3, marginTop: 4 }}><span>trước Tết</span><span>trong Tết</span><span>sau Tết</span></Pop>
          </Card>
        </Pop>
        <Note at={s(b, 2)} left={160} top={560}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 6)}>
        <Pop at={s(b, 6)} style={{ left: 260, right: 260, top: 180 }}>
          <Card style={{ padding: 30, textAlign: "center" }}>
            <div style={{ font: `600 30px ${FONT}` }}>Tuần cận Tết vs tuần trong Tết → “công ty đang sụp!”</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.bad, marginTop: 8 }}>nhầm mùa vụ thành tín hiệu</div>
          </Card>
        </Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center", gap: 50 }}>
          <Pop at={s(b, 7)} style={{ position: "relative" }}><Card style={{ padding: "28px 40px", textAlign: "center", width: 560 }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Đừng so</div><div style={{ font: `700 36px ${FONT}`, marginTop: 6 }}><Strike at={s(b, 7, 2)}>Tuần này vs tuần trước</Strike></div></Card></Pop>
          <Pop at={s(b, 8)} style={{ position: "relative" }}><Card style={{ padding: "28px 40px", textAlign: "center", width: 560, borderColor: C.ok, borderWidth: 2, borderStyle: "solid" }}><div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Hãy so</div><div style={{ font: `700 36px ${FONT}`, marginTop: 6, color: C.ok }}>Cùng kỳ năm ngoái</div></Card></Pop>
        </div>
        <Pop at={w(b, 8, "để")} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag size={32}>để mùa vụ tự triệt tiêu nhau</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: cảnh báo bất thường (lời mới, chưa thu voice) ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const N = 28, W = 820, H = 300;
  const base = (i: number) => 150 - (i % 7 >= 5 ? 60 : 0);
  const val = (i: number) => base(i) + Math.sin(i * 2.3) * 14 + (i === 24 ? 95 : 0);
  const n = lerp(f, s(b, 1), s(b, 1) + 50, 2, N);
  const x = (i: number) => (i / (N - 1)) * W;
  const up = Array.from({ length: N }, (_, i) => `${x(i)},${base(i) - 32}`);
  const lo = Array.from({ length: N }, (_, i) => `${x(i)},${base(i) + 32}`).reverse();
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Dải bình thường: không cần kẻ tay</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 5) - 2}>
        <Pop at={s(b, 1)} style={{ left: 140, top: 170, width: 960 }}>
          <AppWindow title="Cảnh báo bất thường · Anomaly Alert" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ font: `700 28px ${FONT}` }}>Doanh thu theo ngày</div>
              <svg width={W} height={H} style={{ marginTop: 14, overflow: "visible" }}>
                <polygon points={[...up, ...lo].join(" ")} fill="#ECFDF5" stroke={EMERALD} strokeDasharray="6 6" opacity={lerp(f, s(b, 1, 3), s(b, 1, 4), 0, 1)} />
                <polyline points={Array.from({ length: Math.ceil(n) }, (_, i) => `${x(i)},${val(i)}`).join(" ")} fill="none" stroke={SKY} strokeWidth={4} />
                {f >= s(b, 3) && <circle cx={x(24)} cy={val(24)} r={14} fill="none" stroke={C.bad} strokeWidth={5} />}
              </svg>
              <div style={{ display: "flex", justifyContent: "space-between", font: `500 22px ${FONT}`, color: C.ink3 }}><span>vùng xanh: AI học từ lịch sử · cuối tuần thấp/cao theo nhịp</span><span>số minh hoạ</span></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1180, top: 220 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>🔕 Rung trong vùng quen: im lặng</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 1180, top: 300 }}><Tag color="#fff" bg={C.bad} size={30}>🔔 Lệch hẳn ra ngoài: báo</Tag></Pop>
        <Pop at={s(b, 1, 5)} style={{ left: 1180, top: 410, width: 560 }}>
          <Card style={{ padding: 26 }}>
            <div style={{ display: "flex", justifyContent: "space-between", font: `500 26px ${FONT}` }}><span style={{ color: C.ink3 }}>Learning Period</span><b>30–90 ngày</b></div>
            <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 18 }}>
              <div style={{ font: `500 26px ${FONT}`, color: C.ink3 }}>Sensitivity</div>
              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>{["Low", "Medium", "High"].map((t) => <Tag key={t} color={t === "Medium" ? "#fff" : C.ink} bg={t === "Medium" ? C.acc : C.bg2} size={24}>{t}</Tag>)}</div>
            </Pop>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 410, top: 200, width: 1100 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>/metric-diagnostics Doanh thu tuần này giảm?</UserBubble></div>
              <Pop at={s(b, 5, 3)} style={{ position: "relative", display: "flex", gap: 20, marginTop: 22 }}>
                <Card style={{ padding: 22, flex: 1 }}><div style={{ font: `700 28px ${FONT}` }}>⚡ Cú sốc lẻ</div><div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>khởi phát · đỉnh · hồi phục</div></Card>
                <Card style={{ padding: 22, flex: 1 }}><div style={{ font: `700 28px ${FONT}` }}>📉 Đà giảm đều</div><div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>so kỳ này với kỳ trước</div></Card>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Kim đồng hồ + outro ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const rot = Math.sin(f * 0.9) * 4 + (f >= s(b, 3) && f < s(b, 4) ? lerp(f, s(b, 3), s(b, 3) + 20, 0, 30) : 0);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 220 }}>
          <svg width={500} height={320}>
            <path d="M 30 290 A 220 220 0 0 1 470 290" fill="none" stroke={C.line} strokeWidth={16} />
            <path d="M 160 105 A 220 220 0 0 1 340 105" fill="none" stroke="#86EFAC" strokeWidth={16} />
            <g transform={`rotate(${rot} 250 290)`}><line x1={250} y1={290} x2={250} y2={100} stroke={C.ink} strokeWidth={8} strokeLinecap="round" /></g>
            <circle cx={250} cy={290} r={16} fill={C.ink} />
          </svg>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 760, top: 230, font: `700 40px ${FONT}`, width: 1000 }}>Mỗi chỉ số là một cây kim, <span style={{ color: C.ink2 }}>lúc nào cũng rung nhẹ</span></Pop>
        <Pop at={s(b, 2)} style={{ left: 760, top: 350, font: `700 38px ${FONT}`, color: C.bad }}>Đừng chỉnh đồng hồ mỗi lần kim rung.</Pop>
        <Pop at={s(b, 3)} style={{ left: 760, top: 450, display: "flex", flexDirection: "column", gap: 14 }}>
          <Tag color={C.ink} bg="#F5F3FF" size={30}>Chỉ chỉnh khi lệch hẳn khỏi vùng rung quen</Tag>
          <Pop at={w(b, 3, "hoặc")} style={{ position: "relative" }}><Tag color={C.ink} bg="#F5F3FF" size={30}>…hoặc trôi đều một chiều qua nhiều nhịp</Tag></Pop>
        </Pop>
        <Big at={s(b, 4)} top={680} size={56}>Phần lớn dao động là <Acc c={C.ok}>hơi thở</Acc>, không phải <Acc c={C.bad}>triệu chứng</Acc>.</Big>
      </Phase>
      <Phase from={s(b, 5)}>
        <OutroCard at={s(b, 5)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Nhiễu · tín hiệu" },
  "02": { S: B02, tag: "Dải bình thường" },
  "03": { S: B03, tag: "Chuỗi cùng chiều" },
  "04": { S: B04, tag: "Mùa vụ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TINHIEU = LV.total;
export const LongTinHieu = LV.Video;
