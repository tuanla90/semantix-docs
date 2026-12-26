import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Person } from "./illus";
import TJ from "../../videos/correlation-regression/timings.json";
import BJ from "../../videos/correlation-regression/beats.json";

/* BẢN DÀI "Tương quan & hồi quy" (slug correlation-regression). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Mọi con số là minh hoạ. Beat 04b: vi/dashboards/charts.md §8 (Scatter: X, Y, Color By)
   + vi/studio/metrics.md. Không hứa tính hồi quy/R² trong sản phẩm. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "correlation-regression");
/* phụ đề: số đọc bằng chữ → chữ số */
for (const [p, to] of [
  [["R", "bình", "phương"], "R²"], [["không", "phẩy", "tám", "lăm"], "0,85"], [["không", "phẩy", "chín"], "0,9"],
  [["không", "phẩy", "hai"], "0,2"], [["Không", "phẩy", "hai"], "0,2"], [["một", "phẩy", "tám"], "1,8"],
  [["trừ", "một"], "−1"], [["cộng", "một"], "+1"], [["mười", "hai", "tháng"], "12 tháng"],
  [["mười", "tới", "ba", "mươi", "triệu"], "10–30 triệu"], [["một", "trăm", "triệu"], "100 triệu"], [["tám", "mươi", "lăm", "phần", "trăm"], "85%"],
] as [string[], string][]) joinPhrase(TM, p, to);

const MONO = "'DejaVu Sans Mono', monospace";
const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Note: React.FC<{ at: number; left: number; top: number; children: React.ReactNode }> = ({ at, left, top, children }) => (
  <Pop at={at} style={{ left, top, font: `500 22px ${FONT}`, color: C.ink3 }}>{children}</Pop>
);

/* ---------- biểu đồ phân tán dùng chung ---------- */
const rnd = (i: number, k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
type Shape = "up" | "down" | "loose" | "curve";
const pts = (n: number, shape: Shape, noise: number, seed = 1) => Array.from({ length: n }, (_, i) => {
  const x = 0.06 + 0.88 * (i + rnd(i, seed) * 0.6) / n;
  const base = shape === "down" ? 0.9 - 0.75 * x : shape === "curve" ? 0.12 + 0.75 * (1 - Math.exp(-4.2 * x)) : 0.12 + 0.72 * x;
  return [x, Math.min(0.97, Math.max(0.03, base + (rnd(i, seed + 7) - 0.5) * 2 * noise))];
});
const Scatter: React.FC<{
  at: number; W?: number; H?: number; data: number[][]; color?: string; fitAt?: number; fit?: [number, number];
  resAt?: number; xLabel?: string; yLabel?: string; colors?: string[]; xMax?: number; extendAt?: number;
}> = ({ at, W = 640, H = 420, data, color = C.acc, fitAt, fit = [0.12, 0.72], resAt, xLabel, yLabel, colors, xMax = 1, extendAt }) => {
  const f = useCurrentFrame();
  const X = (x: number) => 50 + (x / xMax) * (W - 70), Y = (y: number) => H - 40 - y * (H - 60);
  const fk = fitAt === undefined ? 0 : lerp(f, fitAt, fitAt + 18, 0, 1);
  const ek = extendAt === undefined ? 0 : lerp(f, extendAt, extendAt + 20, 0, 1);
  return (
    <svg width={W} height={H} style={{ overflow: "visible" }}>
      <line x1={50} y1={H - 40} x2={W} y2={H - 40} stroke={C.line} strokeWidth={2} />
      <line x1={50} y1={H - 40} x2={50} y2={10} stroke={C.line} strokeWidth={2} />
      {xLabel && <text x={W} y={H - 6} textAnchor="end" style={{ font: `600 20px ${FONT}`, fill: C.ink3 }}>{xLabel} →</text>}
      {yLabel && <text x={58} y={24} style={{ font: `600 20px ${FONT}`, fill: C.ink3 }}>↑ {yLabel}</text>}
      {resAt !== undefined && f >= resAt && data.map(([x, y], i) => (
        <line key={`r${i}`} x1={X(x)} y1={Y(y)} x2={X(x)} y2={Y(fit[0] + fit[1] * x)} stroke={ROSE} strokeWidth={2.5} strokeDasharray="4 4" opacity={lerp(f, resAt + i, resAt + i + 6, 0, 0.9)} />
      ))}
      {data.map(([x, y], i) => {
        const k = lerp(f, at + i * 1.2, at + i * 1.2 + 8, 0, 1);
        return <circle key={i} cx={X(x)} cy={Y(y)} r={9 * k} fill={colors ? colors[i % colors.length] : color} opacity={0.85} />;
      })}
      {fk > 0 && <line x1={X(0)} y1={Y(fit[0])} x2={X(0) + (X(1) - X(0)) * fk} y2={Y(fit[0] + fit[1] * fk)} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />}
      {ek > 0 && <line x1={X(1)} y1={Y(fit[0] + fit[1])} x2={X(1) + (X(xMax) - X(1)) * ek} y2={Y(fit[0] + fit[1] * (1 + (xMax - 1) * ek))} stroke={C.ink} strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round" />}
    </svg>
  );
};

/* ---------- 00. Có liên quan không? → hai câu đáng tiền ---------- */
const MONTHS: [string, number, number][] = [["T1", 12, 210], ["T2", 18, 245], ["T3", 10, 190], ["T4", 25, 300], ["T5", 22, 280], ["T6", 15, 230]];
const B00: React.FC = () => {
  const b = "00";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 300, top: 180, width: 640 }}>
          <Card style={{ padding: 28 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr 1.3fr", font: `700 26px ${FONT}`, color: C.ink3, paddingBottom: 10, borderBottom: `1px solid ${C.line}` }}><span>Tháng</span><span>Chi QC</span><span>Doanh thu</span></div>
            {MONTHS.map(([m, a, r], i) => (
              <Pop key={m} at={s(b, 0, 0.5 + i * 0.2)} style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1.3fr 1.3fr", font: `600 30px ${FONT}`, padding: "10px 0", borderBottom: `1px solid ${C.line}` }}>
                <span style={{ color: C.ink3 }}>{m}</span><span style={{ color: SKY }}>{a} tr</span><span style={{ color: EMERALD }}>{r} tr</span>
              </Pop>
            ))}
          </Card>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 1000, top: 200 }}><Scatter at={s(b, 1)} W={560} H={380} data={MONTHS.map(([, a, r]) => [(a - 5) / 25, (r - 150) / 170])} xLabel="chi QC" yLabel="doanh thu" /></Pop>
        <Pop at={s(b, 2)} style={{ left: 1040, top: 620 }}><UserBubble>Hai số này có liên quan không?</UserBubble></Pop>
        <Pop at={s(b, 3)} style={{ left: 1500, top: 600, display: "flex", alignItems: "center", gap: 10 }}><Person size={110} mood="happy" shirt={SKY} /><span style={{ font: `800 50px ${FONT}`, color: C.ok }}>✓</span></Pop>
        <Note at={0} left={300} top={680}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={160} size={40} color={C.ink2}>“Có liên quan không?” · con mắt đã trả lời từ lâu</Mid>
        <Mid at={s(b, 5)} top={240} size={48}>Câu <Acc>đáng tiền</Acc> là hai câu khác</Mid>
        <Pop at={s(b, 6)} style={{ left: 240, top: 360, width: 680 }}>
          <Card style={{ padding: 36, textAlign: "center" }}>
            <div style={{ font: `800 40px ${DISPLAY}` }}>① Đi cùng nhau <Acc>chặt cỡ nào</Acc>?</div>
            <Pop at={s(b, 8)} style={{ position: "relative", marginTop: 24 }}><Tag color="#fff" bg={SKY} size={34}>Tương quan</Tag></Pop>
          </Card>
        </Pop>
        <Pop at={s(b, 7)} style={{ left: 1000, top: 360, width: 680 }}>
          <Card style={{ padding: 36, textAlign: "center" }}>
            <div style={{ font: `800 40px ${DISPLAY}` }}>② +1 triệu quảng cáo → <Acc>+? doanh thu</Acc></div>
            <Pop at={s(b, 9)} style={{ position: "relative", marginTop: 24 }}><Tag color="#fff" bg={EMERALD} size={34}>Hồi quy</Tag></Pop>
          </Card>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Hệ số r ---------- */
const RScale: React.FC<{ at: number; r: number; left: number; top: number; W?: number }> = ({ at, r, left, top, W = 1200 }) => {
  const f = useCurrentFrame();
  const x = lerp(f, at, at + 24, 0, r);
  return (
    <Pop at={at} style={{ left, top }}>
      <svg width={W} height={120} style={{ overflow: "visible" }}>
        <defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stopColor={ROSE} /><stop offset="0.5" stopColor="#E7E5E4" /><stop offset="1" stopColor={EMERALD} /></linearGradient></defs>
        <rect x={0} y={40} width={W} height={22} rx={11} fill="url(#rg)" />
        {[-1, -0.5, 0, 0.5, 1].map((v) => <text key={v} x={(v + 1) / 2 * W} y={100} textAnchor="middle" style={{ font: `700 24px ${FONT}`, fill: C.ink2 }}>{(v > 0 ? `+${v}` : `${v}`).replace(".", ",").replace("-", "−")}</text>)}
        <g transform={`translate(${(x + 1) / 2 * W} 0)`}><path d="M-14 0 H14 L0 34 Z" fill={C.ink} /><text y={-10} textAnchor="middle" style={{ font: `800 30px ${FONT}`, fill: C.ink }}>r = {x.toFixed(1).replace(".", ",")}</text></g>
      </svg>
    </Pop>
  );
};
const Panel: React.FC<{ at: number; x: number; top?: number; title: React.ReactNode; sub?: React.ReactNode; data: number[][]; color: string; w?: number }> = ({ at, x, top = 300, title, sub, data, color, w: W = 520 }) => (
  <Pop at={at} style={{ left: x, top, width: W + 60 }}>
    <Card style={{ padding: 24 }}>
      <div style={{ font: `800 36px ${DISPLAY}`, color }}>{title}</div>
      {sub && <div style={{ font: `600 24px ${FONT}`, color: C.ink2 }}>{sub}</div>}
      <Scatter at={at + 4} W={W} H={300} data={data} color={color} />
    </Card>
  </Pop>
);
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={140} size={44}>Hệ số tương quan <Acc>r</Acc>: từ −1 tới +1</Mid>
        <RScale at={s(b, 0, 1.5)} r={0.9} left={360} top={240} />
        <Panel at={s(b, 2)} x={300} top={420} title="Dấu dương" sub="cùng lên cùng xuống" data={pts(14, "up", 0.07, 2)} color={EMERALD} w={480} />
        <Panel at={s(b, 3)} x={1060} top={420} title="Dấu âm" sub="giá ↑ thì số đơn ↓" data={pts(14, "down", 0.07, 3)} color={ROSE} w={480} />
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 8) - 2}>
        <Mid at={s(b, 4)} top={140} size={44}>Độ lớn = <Acc>độ chặt</Acc></Mid>
        <Panel at={s(b, 5)} x={240} top={250} title="r = 0,9" sub="gần như nằm trên một đường thẳng" data={pts(18, "up", 0.04, 4)} color={EMERALD} />
        <Panel at={s(b, 6)} x={1020} top={250} title="r = 0,2" sub="biết cái này, chẳng đoán được cái kia" data={pts(18, "up", 0.36, 5)} color={AMBER} />
        <Pop at={s(b, 7)} style={{ left: 240, top: 750 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>→ đủ chặt để dựa vào</Tag></Pop>
        <Pop at={w(b, 7, "hai") + 10} style={{ left: 1020, top: 750 }}><Tag color="#92400E" bg="#FFFBEB" size={28}>→ lỏng, gần như trùng hợp</Tag></Pop>
        <Note at={s(b, 5)} left={1500} top={200}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 8)}>
        <Mid at={s(b, 8)} top={140} size={44}>r chỉ đo quan hệ <Acc>thẳng</Acc></Mid>
        <Panel at={s(b, 9)} x={340} top={240} title="Chi quá tay → doanh thu đi ngang" data={pts(18, "curve", 0.03, 6)} color={SKY} w={640} />
        <Pop at={w(b, 9, "r")} style={{ left: 1120, top: 330, width: 520 }}>
          <Card style={{ padding: 26 }}><div style={{ font: `800 50px ${DISPLAY}`, color: AMBER }}>r thấp</div><div style={{ font: `700 32px ${FONT}`, color: C.ok }}>…mà vẫn liên quan rõ</div></Card>
        </Pop>
        <Pop at={s(b, 10)} style={{ left: 1120, top: 540 }}><Tag size={32}>Nhìn biểu đồ trước khi tin con số</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Hồi quy: đường khớp, a, b ---------- */
const DATA2 = pts(16, "up", 0.08, 9);
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const sl = f >= s(b, 4);
  return (
    <>
      <Pop at={0} style={{ left: 200, top: 200 }}>
        <div style={{ position: "relative" }}>
          <Scatter at={2} W={760} H={520} data={DATA2} fitAt={s(b, 0, 1)} resAt={s(b, 8)} xLabel="chi quảng cáo" yLabel="doanh thu" />
          {f >= s(b, 3) && <div style={{ position: "absolute", left: 32, top: 520 - 40 - 0.12 * 460 - 18, width: 36, height: 36, borderRadius: 99, border: `5px solid ${AMBER}` }} />}
          {sl && <svg width={760} height={520} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d={`M ${50 + 0.4 * 690} ${480 - (0.12 + 0.72 * 0.4) * 460} h ${0.2 * 690} v ${-0.72 * 0.2 * 460}`} fill="none" stroke={EMERALD} strokeWidth={5} />
            <text x={50 + 0.6 * 690 + 12} y={480 - (0.12 + 0.72 * 0.5) * 460} style={{ font: `800 30px ${FONT}`, fill: EMERALD }}>b</text>
          </svg>}
        </div>
      </Pop>
      <Pop at={s(b, 2)} style={{ left: 1040, top: 220, width: 700 }}>
        <Card style={{ padding: 30, background: "#1C1917", color: "#F5F5F4" }}>
          <div style={{ font: `700 38px/1.5 ${FONT}` }}>doanh thu = <span style={{ color: "#FCD34D" }}>a</span> + <span style={{ color: "#6EE7B7" }}>b</span> × chi QC</div>
        </Card>
      </Pop>
      <Pop at={s(b, 3)} style={{ left: 1040, top: 360 }}><Tag color="#92400E" bg="#FFFBEB" size={28}>a · doanh thu nền khi chi 0đ</Tag></Pop>
      <Pop at={s(b, 4)} style={{ left: 1040, top: 440 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>b · độ dốc · con số đắt giá nhất</Tag></Pop>
      <Pop at={s(b, 5)} style={{ left: 1040, top: 530, width: 700 }}>
        <Card style={{ padding: 26, borderColor: EMERALD, borderWidth: 3, borderStyle: "solid" }}>
          <div style={{ font: `800 50px ${DISPLAY}`, color: C.ok }}>b = 1,8</div>
          <div style={{ font: `700 32px ${FONT}` }}>+1 tr quảng cáo ≈ +1,8 tr doanh thu</div>
          <Pop at={s(b, 6)} style={{ position: "relative", font: `600 26px ${FONT}`, color: C.ink3, marginTop: 8 }}>→ con số để cân ngân sách</Pop>
        </Card>
      </Pop>
      <Pop at={s(b, 8)} style={{ left: 1040, top: 760 }}><Tag color={C.bad} bg="#FEF2F2" size={28}>phần lệch còn lại → đo bằng gì?</Tag></Pop>
      <Note at={s(b, 2)} left={200} top={740}>số minh hoạ</Note>
    </>
  );
};

/* ---------- 03. R² ---------- */
const R2Card: React.FC<{ at: number; x: number; r2: number; noise: number; seed: number; c: string; verdict: string }> = ({ at, x, r2, noise, seed, c, verdict }) => {
  const f = useCurrentFrame();
  const k = lerp(f, at + 20, at + 44, 0, r2);
  return (
    <Pop at={at} style={{ left: x, top: 240, width: 700 }}>
      <Card style={{ padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ font: `800 50px ${DISPLAY}`, color: c }}>R² = {r2.toString().replace(".", ",")}</div>
          <div style={{ font: `700 30px ${FONT}`, color: c }}>{Math.round(k * 100)}% giải thích được</div>
        </div>
        <Scatter at={at + 4} W={640} H={300} data={pts(18, "up", noise, seed)} color={c} fitAt={at + 14} resAt={at + 30} />
        <div style={{ height: 22, borderRadius: 11, background: C.bg2, marginTop: 10, overflow: "hidden" }}><div style={{ width: `${k * 100}%`, height: "100%", background: c }} /></div>
        <div style={{ font: `600 28px ${FONT}`, color: C.ink2, marginTop: 12 }}>{verdict}</div>
      </Card>
    </Pop>
  );
};
const B03: React.FC = () => {
  const b = "03";
  return (
    <>
      <Mid at={0} top={130} size={42}><Acc>R²</Acc>: đường khớp giải thích được bao nhiêu % lý do doanh thu lên xuống?</Mid>
      <R2Card at={s(b, 1)} x={200} r2={0.85} noise={0.06} seed={11} c={EMERALD} verdict="Khá tốt" />
      <R2Card at={s(b, 3)} x={1020} r2={0.2} noise={0.34} seed={12} c={AMBER} verdict="Gần như vô dụng để dự đoán" />
      <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 800, textAlign: "center", font: `700 38px ${FONT}` }}>R² thấp <Strike at={w(b, 5, "sai")}>là sai</Strike> → <Acc>đi tìm nhân tố chính khác</Acc></Pop>
    </>
  );
};

/* ---------- 04. Hai cái bẫy ---------- */
const Node: React.FC<{ at: number; x: number; y: number; c: string; children: React.ReactNode }> = ({ at, x, y, c, children }) => (
  <Pop at={at} style={{ left: x, top: y }}><div style={{ padding: "22px 34px", borderRadius: 20, background: "#fff", border: `3px solid ${c}`, font: `800 38px ${FONT}`, color: c, whiteSpace: "nowrap" }}>{children}</div></Pop>
);
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 140, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Bẫy 1 · dốc lên + R² cao ≠ nhân quả</Tag></Pop>
        <Node at={s(b, 2)} x={790} y={260} c={AMBER}>🧧 Mùa Tết</Node>
        <Node at={w(b, 2, "tăng")} x={380} y={560} c={SKY}>Chi QC ↑</Node>
        <Node at={w(b, 2, "kéo")} x={1240} y={560} c={EMERALD}>Doanh thu ↑</Node>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
          {f >= w(b, 2, "tăng") && <line x1={880} y1={360} x2={560} y2={550} stroke={AMBER} strokeWidth={6} markerEnd="url(#ah)" />}
          {f >= w(b, 2, "kéo") && <line x1={1060} y1={360} x2={1380} y2={550} stroke={AMBER} strokeWidth={6} markerEnd="url(#ah)" />}
          {f >= s(b, 3) && <line x1={690} y1={610} x2={1220} y2={610} stroke={C.ink3} strokeWidth={5} strokeDasharray="14 10" markerEnd="url(#ah2)" />}
          <defs>
            <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={AMBER} /></marker>
            <marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={C.ink3} /></marker>
          </defs>
        </svg>
        <Pop at={s(b, 3)} style={{ left: 720, top: 640, width: 480, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={26}>hồi quy gán hết công cho QC</Tag></Pop>
        <Pop at={w(b, 3, "rót")} style={{ left: 0, right: 0, top: 790, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={30}>…rồi rót thêm tiền vào mùa ế</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 140, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>Bẫy 2 · ngoại suy</Tag></Pop>
        <Pop at={s(b, 5)} style={{ left: 220, top: 240 }}>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 50 + 0.06 / 4 * 1130, top: 10, width: 0.88 / 4 * 1130, height: 470, background: "#F0F9FF", border: `2px dashed ${SKY}`, borderRadius: 8 }} />
            <div style={{ position: "relative" }}><Scatter at={s(b, 5)} W={1200} H={520} xMax={4} data={pts(14, "up", 0.06, 13).map(([x, y]) => [x, y * 0.45])} fit={[0.054, 0.324]} fitAt={s(b, 5, 1)} extendAt={s(b, 6)} xLabel="chi quảng cáo" yLabel="doanh thu" /></div>
            {f >= s(b, 7) && <svg width={1200} height={520} style={{ position: "absolute", left: 0, top: 0 }}>
              <path d={`M ${50 + 1130 / 4} ${480 - (0.054 + 0.324) * 460} C ${50 + 1130 * 0.45} ${480 - 0.48 * 460}, ${50 + 1130 * 0.7} ${480 - 0.5 * 460}, ${1180} ${480 - 0.51 * 460}`} fill="none" stroke={ROSE} strokeWidth={5} strokeDasharray="6 8" opacity={lerp(f, s(b, 7), s(b, 7) + 15, 0, 1)} />
            </svg>}
          </div>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 250, top: 750 }}><Tag color="#fff" bg={SKY} size={26}>dữ liệu thật: 10–30 tr</Tag></Pop>
        <Pop at={w(b, 6, "trăm")} style={{ left: 1260, top: 270 }}><Tag color={C.ink} bg={C.bg2} size={30}>100 tr → ?</Tag></Pop>
        <Pop at={w(b, 7, "cong")} style={{ left: 1260, top: 480 }}><Tag color={C.bad} bg="#FEF2F2" size={26}>có khi đã cong, đi ngang từ lâu</Tag></Pop>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 830, textAlign: "center", font: `700 36px ${FONT}` }}>Chỉ tin đường khớp <Acc>trong vùng nó từng thấy</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio: biểu đồ phân tán từ một câu hỏi ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const byCh = f >= s(b, 3);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "đưa")} style={{ position: "relative" }}><Tag size={34}>Hai chỉ số · một biểu đồ phân tán</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)}>
        <Pop at={s(b, 1)} style={{ left: 260, top: 150, width: 1400 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vẽ biểu đồ phân tán chi quảng cáo và doanh thu theo từng tháng, 12 tháng qua{byCh ? ", tô màu theo kênh" : ""}</UserBubble></div>
              <Pop at={s(b, 1, 3)} style={{ position: "relative", display: "flex", gap: 30, marginTop: 20, alignItems: "flex-start" }}>
                <Scatter key={byCh ? "c" : "a"} at={byCh ? s(b, 3) : s(b, 1, 3)} W={760} H={380} data={pts(12, "up", 0.1, 21)} colors={byCh ? [SKY, ROSE, AMBER] : undefined} xLabel="chi quảng cáo" yLabel="doanh thu" />
                <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
                  <Pop at={s(b, 2)} style={{ position: "relative" }}><Card style={{ padding: 20 }}><div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>Trục X · Metric</div><div style={{ font: `700 28px ${FONT}` }}>Chi quảng cáo</div><div style={{ font: `500 22px ${FONT}`, color: C.ink3, marginTop: 10 }}>Trục Y · Metric</div><div style={{ font: `700 28px ${FONT}` }}>Doanh thu</div></Card></Pop>
                  {byCh && <Pop at={s(b, 3)} style={{ position: "relative", display: "flex", gap: 10 }}><Tag color="#fff" bg={SKY} size={22}>Facebook</Tag><Tag color="#fff" bg={ROSE} size={22}>TikTok</Tag><Tag color="#fff" bg={AMBER} size={22}>Google</Tag></Pop>}
                  <Pop at={s(b, 4)} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={22}>chặt hay lỏng · thẳng hay cong · điểm lạ</Tag></Pop>
                </div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 260, top: 790 }}><Tag color={C.ink2} bg={C.bg2} size={26}>Hồi quy chuẩn (b, R², kiểm định) → công cụ thống kê</Tag></Pop>
        <Pop at={s(b, 1, 3)} style={{ left: 1480, top: 790 }}><Tag color={C.ink3} bg={C.bg2} size={24}>số minh hoạ</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Ba câu sắc hơn + outro ---------- */
const B05: React.FC = () => {
  const b = "05";
  const qs = ["Chặt cỡ nào? · r", "Đổi 1 đơn vị → đổi bao nhiêu? · b", "Đáng tin tới đâu? · R², vùng dữ liệu"];
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={s(b, 1)} top={180} size={44}>Hai số đi cùng nhau = <Acc>điểm xuất phát</Acc>, không phải điểm dừng</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          {qs.map((q, i) => <Pop key={q} at={s(b, 2, 2 + i * 1.2)} style={{ position: "relative" }}><Tag color={C.ink} bg="#F5F3FF" size={36}>{i + 1}. {q}</Tag></Pop>)}
        </div>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 690, textAlign: "center", font: `800 50px ${DISPLAY}`, color: C.bad }}>…không câu nào chứng minh <Strike at={s(b, 3, 1.5)}>nhân quả</Strike></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <OutroCard at={s(b, 4)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Tương quan · r" },
  "02": { S: B02, tag: "Hồi quy · độ dốc" },
  "03": { S: B03, tag: "R bình phương" },
  "04": { S: B04, tag: "Hai cái bẫy" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CORRREG = LV.total;
export const LongCorrReg = LV.Video;
