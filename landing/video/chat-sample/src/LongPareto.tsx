import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/pareto-80-20/timings.json";
import BJ from "../../videos/pareto-80-20/beats.json";

/* BẢN DÀI "Pareto 80/20" (slug pareto-80-20). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Shop mỹ phẩm là tình huống minh hoạ, mọi con số là minh hoạ. Beat 04b: vi/ai-chat/skills-overview.md
   (/pareto-contribution: chiều phân tích + metric giá trị) + vi/studio/metrics.md (Metric định nghĩa một lần). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "pareto-80-20");

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Note: React.FC<{ at: number; left: number; top: number; children: React.ReactNode }> = ({ at, left, top, children }) => (
  <Pop at={at} style={{ left, top, font: `500 22px ${FONT}`, color: C.ink3 }}>{children}</Pop>
);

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

/* ---------- 00. Shop mỹ phẩm cắt nửa danh mục ---------- */
const STAR = [0, 3, 6, 12];
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const cut = s(b, 3);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 200, top: 150 }}><Tag color={C.ink2} bg={C.bg2} size={26}>Shop mỹ phẩm · tình huống minh hoạ</Tag></Pop>
        <div style={{ position: "absolute", left: 200, top: 240, display: "grid", gridTemplateColumns: "repeat(6, 110px)", gap: 16 }}>
          {Array.from({ length: 18 }, (_, i) => {
            const star = STAR.includes(i);
            const gone = !star && i % 2 === 1 && f >= cut + (i % 7) * 2;
            return (
              <Pop key={i} at={s(b, 0, 0.5 + (i % 9) * 0.06)} style={{ position: "relative" }}>
                <div style={{ height: 110, borderRadius: 16, background: star && f >= s(b, 1) ? "#FFFBEB" : "#fff", border: `2px solid ${star && f >= s(b, 1) ? AMBER : C.line}`, display: "grid", placeItems: "center", opacity: gone ? 0.2 : 1, position: "relative" }}>
                  <Icon name={i % 3 === 0 ? "lipstick" : "serum"} size={64} color={i % 3 === 0 ? ROSE : ["#C4B5FD", SKY, "#FDA4AF"][i % 3]} />
                  {star && f >= s(b, 1) && <span style={{ position: "absolute", top: 4, right: 8, font: `800 26px ${FONT}`, color: AMBER }}>★</span>}
                  {gone && <span style={{ position: "absolute", font: `800 70px ${FONT}`, color: C.bad, opacity: 1 }}>✕</span>}
                </div>
              </Pop>
            );
          })}
        </div>
        <Pop at={s(b, 1)} style={{ left: 1100, top: 250, width: 620 }}>
          <Card style={{ padding: 30 }}>
            <div style={{ font: `800 70px ${DISPLAY}`, color: AMBER, letterSpacing: "-.03em" }}>22% mã hàng</div>
            <div style={{ font: `700 38px ${FONT}` }}>→ 79% doanh thu</div>
          </Card>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 1100, top: 470, display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ transform: `rotate(${f >= cut ? Math.sin(f / 2) * 12 : 0}deg)` }}><Icon name="scissors" size={110} color={ROSE} /></div>
          <span style={{ font: `700 34px ${FONT}` }}>“Dẹp phần còn lại cho gọn kho”</span>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 1100, top: 620, width: 620 }}>
          <Card style={{ padding: 24, borderColor: C.bad, borderWidth: 2, borderStyle: "solid" }}>
            <div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>3 tháng sau · doanh thu nhóm ★</div>
            <svg width={560} height={90}><polyline points="0,20 120,18 240,24 360,46 460,66 560,80" fill="none" stroke={C.bad} strokeWidth={6} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={lerp(f, s(b, 4), s(b, 4) + 30, 700, 0)} /></svg>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Big at={s(b, 5)} top={320} size={66} color={C.ink2}>Biết 80/20 là phần <Acc c={C.ok}>dễ</Acc>.</Big>
        <Big at={s(b, 6)} top={440} size={80}>Khó là biết <Acc>phải làm gì</Acc> với nó.</Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Không phải con số thiêng ---------- */
const Mini: React.FC<{ at: number; x: number; vals: number[]; title: string; sub: string; c: string }> = ({ at, x, vals, title, sub, c }) => (
  <Pop at={at} style={{ left: x, top: 250, width: 680 }}>
    <Card style={{ padding: 30 }}>
      <div style={{ font: `800 64px ${DISPLAY}`, color: c }}>{title}</div>
      <div style={{ font: `600 28px ${FONT}`, color: C.ink2, marginBottom: 14 }}>{sub}</div>
      <ParetoChart vals={vals} at={at + 6} W={560} H={240} head={2} color={c} tail="#E7E5E4" />
    </Card>
  </Pop>
);
const B01: React.FC = () => {
  const b = "01";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Mid at={0} top={140} size={42}>Phần lớn kết quả đến từ <Acc>một thiểu số</Acc> nguyên nhân</Mid>
        <Pop at={s(b, 0, 1)} style={{ left: 400, top: 250 }}><ParetoChart vals={REV} at={s(b, 0, 1)} head={4} line80At={s(b, 1)} /></Pop>
        <Note at={s(b, 1)} left={400} top={690}>cột: doanh thu từng mã, xếp giảm dần · đường: tích luỹ · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 7) - 2}>
        <Mid at={s(b, 2)} top={140} size={44}>80/20 <Acc c={C.bad}>không phải con số thiêng</Acc></Mid>
        <Mini at={s(b, 3)} x={220} vals={[60, 16, 5, 4, 3, 3, 3, 2, 2, 2]} title="90/10" sub="rất tập trung · sống nhờ vài mã" c={ROSE} />
        <Mini at={s(b, 4)} x={1020} vals={[14, 13, 12, 11, 10, 10, 9, 8, 7, 6]} title="60/40" sub="dàn trải · chưa có chủ lực" c={SKY} />
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 790, textAlign: "center" }}><Tag size={34}>Phải đo · đừng mặc định</Tag></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Big at={s(b, 7)} top={330} size={74}>Pareto là <Acc c={C.ok}>quan sát</Acc>,<br />không phải <Acc c={C.bad}>mệnh lệnh</Acc>.</Big>
        <Mid at={s(b, 8)} top={590} size={38} color={C.ink2}>Nó không hề bảo bạn bỏ phần còn lại.</Mid>
      </Phase>
    </>
  );
};

/* ---------- 02. 64/4 + doanh thu ≠ lợi nhuận ---------- */
const Rank: React.FC<{ at: number; x: number; title: string; c: string; rows: [string, string, string?][] }> = ({ at, x, title, c, rows }) => (
  <Pop at={at} style={{ left: x, top: 250, width: 660 }}>
    <Card style={{ padding: 30 }}>
      <div style={{ font: `800 36px ${DISPLAY}`, color: c, marginBottom: 14 }}>{title}</div>
      {rows.map(([n, v, hl], i) => (
        <div key={n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderRadius: 12, marginTop: 8, background: hl ?? C.bg2, font: `600 30px ${FONT}` }}>
          <span><span style={{ color: C.ink3, marginRight: 14 }}>#{i + 1}</span>{n}</span><b>{v}</b>
        </div>
      ))}
    </Card>
  </Pop>
);
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const k1 = lerp(f, w(b, 2, "bốn"), w(b, 2, "bốn") + 14, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={140} size={44}>Sự thật 1: <Acc>Pareto tự nhân lên</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 380, top: 250 }}>
          <svg width={500} height={500}>
            <rect x={0} y={0} width={500} height={500} rx={20} fill="#F5F5F4" />
            <rect x={0} y={0} width={224} height={224} rx={16} fill="#DDD6FE" />
            <rect x={0} y={0} width={100 * k1 + 1} height={100 * k1 + 1} rx={12} fill={C.acc} />
            <text x={250} y={380} textAnchor="middle" style={{ font: `600 30px ${FONT}`, fill: C.ink3 }}>toàn bộ sản phẩm</text>
            <text x={112} y={190} textAnchor="middle" style={{ font: `700 28px ${FONT}`, fill: C.accInk }}>20%</text>
            {k1 > 0.5 && <text x={50} y={62} textAnchor="middle" style={{ font: `800 26px ${FONT}`, fill: "#fff" }}>4%</text>}
          </svg>
        </Pop>
        <Pop at={s(b, 1, 1)} style={{ left: 980, top: 300, font: `700 40px ${FONT}`, color: C.accInk }}>20% → 80% doanh thu</Pop>
        <Pop at={w(b, 2, "bốn")} style={{ left: 980, top: 380, font: `800 72px ${DISPLAY}`, color: C.acc }}>4% → 64%</Pop>
        <Pop at={s(b, 3)} style={{ left: 980, top: 500 }}><Tag size={30}>Nhóm sống còn nhỏ hơn bạn tưởng</Tag></Pop>
        <Note at={s(b, 1)} left={980} top={580}>áp 80/20 hai lần · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={140} size={44}>Sự thật 2: ngôi sao theo <Acc c={SKY}>doanh thu</Acc> ≠ theo <Acc c={EMERALD}>lợi nhuận</Acc></Mid>
        <Rank at={s(b, 4, 1)} x={220} title="Xếp theo doanh thu" c={SKY} rows={[["Son đỏ (đại hạ giá)", "1,2 tỷ", f >= s(b, 5) ? "#FEF2F2" : undefined], ["Kem chống nắng", "800 tr"], ["Sữa rửa mặt", "650 tr"], ["Serum hiếm", "180 tr"]]} />
        <Rank at={s(b, 6)} x={1040} title="Xếp theo lợi nhuận gộp" c={EMERALD} rows={[["Serum hiếm · biên 60%", "108 tr", "#ECFDF5"], ["Kem chống nắng", "96 tr"], ["Sữa rửa mặt", "71 tr"], ["Son đỏ (đại hạ giá)", "−24 tr", "#FEF2F2"]]} />
        <Pop at={s(b, 5, 2)} style={{ left: 220, top: 680 }}><Tag color={C.bad} bg="#FEF2F2" size={26}>đứng đầu doanh thu… mà lỗ</Tag></Pop>
        <Pop at={w(b, 6, "bò")} style={{ left: 1040, top: 680 }}><Tag color={C.ok} bg="#ECFDF5" size={26}>🐄 con bò sữa thầm lặng</Tag></Pop>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 790, textAlign: "center", font: `700 38px ${FONT}` }}>Chạy Pareto trên <Acc c={C.ok}>lợi nhuận gộp</Acc>, không chỉ doanh thu</Pop>
        <Note at={s(b, 4, 1)} left={1500} top={200}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Cái đuôi nuôi cái đầu ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const k = lerp(f, s(b, 2), s(b, 2) + 30, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 7) - 2}>
        <Mid at={0} top={140} size={44}>Vì sao cắt <Acc c={AMBER}>cái đuôi</Acc> lại làm sụp <Acc>cái đầu</Acc>?</Mid>
        <Phase from={0} to={s(b, 5) - 2}>
          <Pop at={s(b, 2)} style={{ left: 240, top: 260 }}>
            <svg width={1000} height={420} style={{ overflow: "visible" }}>
              <path d="M0 20 C 80 160, 150 290, 260 330 L260 400 L0 400 Z" fill={C.acc} opacity={0.25 * k} />
              <path d="M260 330 C 480 370, 720 392, 1000 398 L1000 400 L260 400 Z" fill={AMBER} opacity={0.3 * k} />
              <path d="M0 20 C 80 160, 150 290, 260 330 C 480 370, 720 392, 1000 398" fill="none" stroke={C.acc} strokeWidth={6} strokeDasharray={1300} strokeDashoffset={1300 * (1 - k)} />
              <text x={70} y={260} style={{ font: `800 34px ${FONT}`, fill: C.accInk }}>Cái đầu ★</text>
              <text x={560} y={330} style={{ font: `800 34px ${FONT}`, fill: "#B45309" }}>Cái đuôi dài</text>
            </svg>
          </Pop>
          <Pop at={s(b, 3)} style={{ left: 820, top: 440, display: "flex", gap: 20 }}><Icon name="serum" size={110} color="#C4B5FD" /><Icon name="lipstick" size={110} color="#F97316" /></Pop>
          <Pop at={s(b, 3, 1)} style={{ left: 1100, top: 470 }}><Tag color="#92400E" bg="#FFFBEB" size={28}>lý do khách ghé shop</Tag></Pop>
          <Pop at={s(b, 4)} style={{ left: 420, top: 410 }}><Tag size={28}>…rồi mua kèm món bán chạy</Tag></Pop>
          <Note at={s(b, 2)} left={240} top={700}>sản phẩm xếp theo doanh thu →</Note>
        </Phase>
        <Phase from={s(b, 5)} to={s(b, 7) - 2}>
          <Pop at={s(b, 5)} style={{ left: 240, top: 260, width: 680 }}>
            <Card style={{ padding: 30, borderColor: EMERALD, borderWidth: 3, borderStyle: "solid" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}><Person size={110} mood="happy" shirt={EMERALD} /><div style={{ font: `700 32px ${FONT}` }}>Khách A</div></div>
              <div style={{ display: "flex", gap: 10, marginTop: 16, alignItems: "center" }}>
                <span style={{ font: `800 50px ${FONT}`, color: AMBER }}>★</span>
                {[0, 1, 2, 3].map((i) => <Icon key={i} name={i % 2 ? "lipstick" : "serum"} size={70} color={i % 2 ? ROSE : "#C4B5FD"} />)}
              </div>
              <div style={{ font: `700 30px ${FONT}`, color: C.ok, marginTop: 10 }}>1 ngôi sao + 4 món đuôi</div>
            </Card>
          </Pop>
          <Pop at={w(b, 5, "khách") + 20} style={{ left: 1000, top: 260, width: 680 }}>
            <Card style={{ padding: 30 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}><Person size={110} shirt="#A8A29E" /><div style={{ font: `700 32px ${FONT}` }}>Khách B</div></div>
              <div style={{ display: "flex", gap: 10, marginTop: 16, alignItems: "center", height: 70 }}><span style={{ font: `800 50px ${FONT}`, color: AMBER }}>★</span></div>
              <div style={{ font: `700 30px ${FONT}`, color: C.ink3, marginTop: 10 }}>chỉ đúng ngôi sao</div>
            </Card>
          </Pop>
          <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 700, textAlign: "center", font: `700 40px ${FONT}` }}>Nhìn theo <Acc c={C.ok}>khách</Acc>, không nhìn theo <Acc c={C.ink3}>mã hàng</Acc></Pop>
        </Phase>
      </Phase>
      <Phase from={s(b, 7)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center", gap: 120 }}>
          <Pop at={s(b, 7)} style={{ position: "relative", textAlign: "center" }}><Icon name="target" size={170} color={C.ok} /><div style={{ font: `800 50px ${DISPLAY}`, color: C.ok, marginTop: 10 }}>✓ Ưu tiên</div></Pop>
          <Pop at={s(b, 8)} style={{ position: "relative", textAlign: "center" }}><Icon name="scissors" size={170} color={C.bad} style={{ opacity: 0.5 }} /><div style={{ font: `800 50px ${DISPLAY}`, color: C.bad, marginTop: 10 }}>✕ Xoá</div></Pop>
        </div>
        <Mid at={s(b, 8)} top={640} size={40} color={C.ink2}>Pareto chỉ ra cái nên ưu tiên, không chỉ ra cái nên xoá.</Mid>
      </Phase>
    </>
  );
};

/* ---------- 04. Pareto ngược ---------- */
const ERR = [41, 27, 9, 7, 5, 4, 3, 2, 2]; // 4/9 loại chạm 80%
const PROFIT = [52, 29, 6, 3, 2, 2, 1, 1, 1, 1, 1, 1]; // 2/12 mã chạm 80%
const B04: React.FC = () => {
  const b = "04";
  return (
    <>
      <Mid at={0} top={140} size={44}>Pareto ngược: soi <Acc c={C.bad}>cái xấu</Acc></Mid>
      <Pop at={s(b, 1)} style={{ left: 260, top: 250 }}>
        <ParetoChart vals={ERR} at={s(b, 1)} W={900} H={420} head={2} color={ROSE} tail="#FECDD3" line80At={s(b, 1, 2)}
          labels={["Giao trễ", "Sai màu", "Vỡ", "Thiếu", "Hết hạn", "Sai mã", "Hộp", "Khác", "…"]} />
      </Pop>
      <Pop at={w(b, 1, "khiếu")} style={{ left: 1300, top: 280, width: 440 }}>
        <Card style={{ padding: 26 }}><div style={{ font: `800 56px ${DISPLAY}`, color: C.bad }}>2 loại lỗi</div><div style={{ font: `700 32px ${FONT}` }}>→ ~70% khiếu nại</div></Card>
      </Pop>
      <Pop at={s(b, 3)} style={{ left: 1300, top: 470 }}><Tag size={30}>Sửa cột đầu tiên trước</Tag></Pop>
      <Pop at={w(b, 3, "dàn")} style={{ left: 1300, top: 550 }}><Tag color={C.ink3} bg={C.bg2} size={26}><Strike at={w(b, 3, "mỏng")}>dàn lực mỏng khắp nơi</Strike></Tag></Pop>
      <Note at={s(b, 1)} left={260} top={760}>số minh hoạ</Note>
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

/* ---------- 05. Chốt + outro ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", gap: 90, alignItems: "center" }}>
          <Pop at={s(b, 1)} style={{ position: "relative", textAlign: "center" }}><Icon name="target" size={150} color={C.ok} /><div style={{ font: `800 44px ${DISPLAY}`, color: C.ok }}>tuyệt để ưu tiên</div></Pop>
          <Pop at={w(b, 1, "nguy")} style={{ position: "relative", textAlign: "center" }}><Icon name="scissors" size={150} color={C.bad} /><div style={{ font: `800 44px ${DISPLAY}`, color: C.bad }}>nguy hiểm để xoá</div></Pop>
        </div>
        <Big at={s(b, 2)} top={600} size={52}>Dồn lực vào thiểu số, <Acc>đừng chặt dòng máu nuôi chúng</Acc>.</Big>
      </Phase>
      <Phase from={s(b, 3)}>
        <OutroCard at={s(b, 3)} />
      </Phase>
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
