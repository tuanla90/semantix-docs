import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person, Car } from "./illus";
import TJ from "../../videos/outlier-rac-hay-mo-vang/timings.json";
import BJ from "../../videos/outlier-rac-hay-mo-vang/beats.json";

/* BẢN DÀI "Outlier: rác hay mỏ vàng" (slug outlier-rac-hay-mo-vang). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ: 76 đơn TB 1,2tr + 1 đơn 200tr → TB ≈ 3,8tr, trung vị ≈ 1tr.
   Beat 04b: vi/dashboards/charts.md (Reference Lines Average/Median), vi/ai-chat/metric-diagnostics.md
   (chế độ Tập Trung Tỷ Trọng), vi/ai-chat/skills-overview.md (/data-quality-profile). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "outlier-rac-hay-mo-vang");
const J: [string[], string][] = [
  [["một", "phẩy", "hai", "triệu"], "1,2 triệu"],
  [["ba", "phẩy", "tám", "triệu."], "3,8 triệu."],
  [["hai", "trăm", "triệu"], "200 triệu"],
  [["năm", "mươi", "phần", "trăm"], "50%"],
];
J.forEach(([p, t]) => joinPhrase(TM, p, t));

const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);

/* ---- 76 đơn nhỏ (triệu đồng) + 1 đơn 200tr ---- */
const VALS = (() => {
  let seed = 11; const r = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  return Array.from({ length: 76 }, () => { const z = (r() + r() + r() - 1.5) * 1.6; return Math.min(4.6, Math.max(0.25, Math.exp(z * 0.55) * 1.0)); }).sort((a, b) => a - b);
})();
const W = 1100, X0 = 0, XMAX = 6;
const xOf = (v: number) => X0 + (v / XMAX) * W;
/** dải chấm: trục 0–6tr, ngắt trục rồi 1 chấm 200tr; meanAt: vị trí đường TB (triệu); showMed */
const Strip: React.FC<{ outlier: boolean; mean?: number; med?: boolean; flag?: boolean; dim?: boolean }> = ({ outlier, mean, med, flag, dim }) => {
  const rows: number[] = [];
  return (
    <svg width={W + 300} height={360} style={{ overflow: "visible" }}>
      <line x1={0} y1={260} x2={W} y2={260} stroke="#A8A29E" strokeWidth={3} />
      {[0, 1, 2, 3, 4, 5, 6].map((t) => <g key={t}><line x1={xOf(t)} y1={260} x2={xOf(t)} y2={270} stroke="#A8A29E" strokeWidth={2} /><text x={xOf(t)} y={300} textAnchor="middle" style={{ font: `500 22px ${FONT}` }} fill={C.ink3}>{t}tr</text></g>)}
      {VALS.map((v, i) => {
        const bin = Math.round(v * 8); rows[bin] = (rows[bin] || 0) + 1;
        return <circle key={i} cx={xOf(bin / 8)} cy={250 - (rows[bin] - 1) * 14} r={6} fill={SKY} opacity={dim ? 0.35 : 0.85} />;
      })}
      <text x={W + 40} y={268} style={{ font: `700 30px ${FONT}` }} fill="#A8A29E">//</text>
      {outlier && <g>
        <circle cx={W + 200} cy={248} r={18} fill={flag ? AMBER : C.bad} />
        {flag && <circle cx={W + 200} cy={248} r={30} fill="none" stroke={AMBER} strokeWidth={4} strokeDasharray="6 6" />}
        <text x={W + 200} y={300} textAnchor="middle" style={{ font: `800 26px ${FONT}` }} fill={flag ? "#B45309" : C.bad}>200tr</text>
      </g>}
      {mean !== undefined && <g>
        <line x1={xOf(mean)} y1={20} x2={xOf(mean)} y2={260} stroke={C.bad} strokeWidth={4} strokeDasharray="10 8" />
        <text x={xOf(mean) + 10} y={40} style={{ font: `700 24px ${FONT}` }} fill={C.bad}>TB {String(mean.toFixed(1)).replace(".", ",")}tr</text>
      </g>}
      {med && <g>
        <line x1={xOf(1.0)} y1={30} x2={xOf(1.0)} y2={260} stroke={EMERALD} strokeWidth={4} />
        <text x={xOf(1.0) - 10} y={22} textAnchor="end" style={{ font: `700 24px ${FONT}` }} fill={EMERALD}>trung vị 1,0tr</text>
      </g>}
    </svg>
  );
};

/* ---------- 00. TB vọt 1,2 → 3,8 vì một đơn 200tr ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const mean = lerp(f, s(b, 1, 0.5), s(b, 1, 2.5), 1.2, 3.8);
  const showOut = f >= s(b, 3);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 160, top: 130, font: `600 30px ${FONT}`, color: C.ink3 }}>Báo cáo tháng · giá trị trung bình mỗi đơn</Pop>
        <Pop at={s(b, 1)} style={{ left: 160, top: 180, font: `800 110px ${DISPLAY}`, color: f >= s(b, 2) ? C.ok : C.ink }}>{mean.toFixed(1).replace(".", ",")} triệu</Pop>
        <Pop at={s(b, 3)} style={{ left: 160, top: 400 }}><Strip outlier={showOut} mean={mean} /></Pop>
        <Pop at={s(b, 4)} style={{ left: 1260, top: 180, display: "flex", alignItems: "center", gap: 16 }}>
          <Person size={130} shirt={AMBER} mood="neutral" /><Tag color="#fff" bg={C.bad} size={30}>Xoá cho đẹp số?</Tag>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 160, top: 860, font: `500 22px ${FONT}`, color: C.ink3 }}>tình huống & số minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 70 }}>
          <Pop at={s(b, 5)} style={{ position: "relative", width: 560 }}>
            <Card style={{ padding: 30, textAlign: "center" }}>
              <Icon name="money" size={100} color={EMERALD} />
              <div style={{ font: `800 36px ${DISPLAY}`, marginTop: 10 }}>Xoá khách giá trị nhất?</div>
            </Card>
          </Pop>
          <Pop at={s(b, 6)} style={{ position: "relative", width: 560 }}>
            <Card style={{ padding: 30, textAlign: "center" }}>
              <Icon name="mask" size={100} color={C.bad} />
              <div style={{ font: `800 36px ${DISPLAY}`, marginTop: 10 }}>Bỏ qua một vụ gian lận?</div>
            </Card>
          </Pop>
        </div>
        <Mid at={s(b, 7)} top={580} size={40}>Điểm ngoại lệ không tự nói nó là <Acc c="#78716C">rác</Acc> hay <Acc c={AMBER}>vàng</Acc></Mid>
        <Big at={s(b, 8)} top={680} size={56}>Việc của bạn: <Acc>hỏi</Acc>, không phải <Strike at={w(b, 8, "xoá")}>xoá</Strike></Big>
      </Phase>
    </>
  );
};

/* ---------- 01. Xoá = vặn to nhạc ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 160, top: 160 }}><Strip outlier={f < s(b, 0, 1.5)} mean={f < s(b, 0, 1.5) ? 3.8 : 1.2} /></Pop>
        <div style={{ position: "absolute", left: 160, top: 560, display: "flex", gap: 16 }}>
          {["bảng gọn", "trung bình mượt", "slide chuyên nghiệp"].map((t, i) => <Pop key={t} at={s(b, 1, i * 0.6)} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={28}>✓ {t}</Tag></Pop>)}
        </div>
        <Pop at={s(b, 2)} style={{ left: 160, top: 680, font: `700 36px ${FONT}` }}>…nhưng bạn vừa <Acc c={C.bad}>quyết định phân tích</Acc> trước khi hiểu nó là gì</Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 640, top: 180 }}><Car w={640} color={SKY} /></Pop>
        <Pop at={s(b, 3, 0.8)} style={{ left: 1260, top: 220, font: `800 40px ${DISPLAY}`, color: C.bad }}>cạch… cạch…</Pop>
        <Pop at={w(b, 4, "vặn")} style={{ left: 260, top: 560, width: 640 }}>
          <Card style={{ padding: 26, textAlign: "center" }}><Icon name="ear" size={80} color={C.bad} /><div style={{ font: `700 32px ${FONT}` }}>vặn to nhạc cho khỏi nghe</div></Card>
        </Pop>
        <Pop at={w(b, 4, "mở")} style={{ left: 1020, top: 560, width: 640 }}>
          <Card style={{ padding: 26, textAlign: "center", borderColor: C.ok, borderWidth: 3, borderStyle: "solid" }}><Icon name="wrench" size={80} color={C.ok} /><div style={{ font: `700 32px ${FONT}` }}>mở nắp ca-pô ra xem</div></Card>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 260, top: 790, width: 640, textAlign: "center" }}><Tag color="#fff" bg={C.bad} size={26}>= xoá ngoại lệ chưa điều tra</Tag></Pop>
        <Mid at={s(b, 7)} top={860} size={32} color={C.ink2}>Cái lệch ra mới mang <Acc>tin mới</Acc></Mid>
      </Phase>
    </>
  );
};

/* ---------- 02. Hai nhóm ---------- */
const Item: React.FC<{ at: number; icon: React.ComponentProps<typeof Icon>["name"]; t: string; c: string }> = ({ at, icon, t, c }) => (
  <Pop at={at} style={{ position: "relative", display: "flex", alignItems: "center", gap: 16, padding: "10px 0" }}><Icon name={icon} size={56} color={c} /><span style={{ font: `600 28px ${FONT}` }}>{t}</span></Pop>
);
const B02: React.FC = () => {
  const b = "02";
  return (
    <>
      <Mid at={0} top={120} size={40}>Hai nhóm · nhầm nhóm là <Acc c={C.bad}>nhầm tất cả</Acc></Mid>
      <Pop at={s(b, 1)} style={{ left: 180, top: 210, width: 740 }}>
        <Card style={{ padding: 30, minHeight: 470 }}>
          <div style={{ font: `800 40px ${DISPLAY}`, color: "#78716C" }}>① Do lỗi · rác</div>
          <Item at={s(b, 2)} icon="receipt" t="200.000.000 thay vì 200.000 (thừa 3 số 0)" c="#78716C" />
          <Item at={w(b, 2, "xuất")} icon="sheet" t="đơn bị xuất trùng" c="#78716C" />
          <Item at={w(b, 2, "thử")} icon="laptop" t="đơn thử của kỹ thuật lọt vào" c="#78716C" />
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 14 }}><Tag color={C.ink} bg={C.bg2} size={26}>sửa được thì sửa · không thì bỏ · ghi lý do</Tag></Pop>
        </Card>
      </Pop>
      <Pop at={s(b, 5)} style={{ left: 1000, top: 210, width: 740 }}>
        <Card style={{ padding: 30, minHeight: 470, borderColor: AMBER, borderWidth: 3, borderStyle: "solid" }}>
          <div style={{ font: `800 40px ${DISPLAY}`, color: "#B45309" }}>② Có thật · tín hiệu</div>
          <Item at={s(b, 6)} icon="box" t="khách sỉ đặt 200 triệu thật" c={AMBER} />
          <Item at={s(b, 7)} icon="phoneLive" t="một mã hàng bỗng viral" c={AMBER} />
          <Item at={s(b, 8)} icon="mask" t="tài khoản đặt rồi huỷ liên tục" c={AMBER} />
          <Pop at={s(b, 10)} style={{ position: "relative", marginTop: 14 }}><Tag color="#fff" bg={AMBER} size={26}>giữ lại · điều tra</Tag></Pop>
        </Card>
      </Pop>
      <Pop at={s(b, 11)} style={{ left: 0, right: 0, top: 730, textAlign: "center", font: `700 36px ${FONT}` }}>Cùng một điểm 200 triệu → <span style={{ color: "#78716C" }}>bỏ</span> hay <span style={{ color: "#B45309" }}>quý nhất bảng</span></Pop>
      <Mid at={s(b, 13)} top={810} size={32} color={C.ink2}>Không quy tắc tự động nào phân biệt giúp bạn</Mid>
    </>
  );
};

/* ---------- 03. Trung vị · IQR ---------- */
const Q1 = 0.7, Q3 = 1.5, IQR = Q3 - Q1;
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 160, top: 130, font: `800 40px ${DISPLAY}` }}>Phát hiện cho khách quan</Pop>
        <Pop at={s(b, 1)} style={{ left: 160, top: 200 }}><Strip outlier mean={3.8} med={f >= s(b, 2)} /></Pop>
        <Pop at={s(b, 1)} style={{ left: 160, top: 600 }}><Tag color={C.bad} bg="#FEF2F2" size={28}>trung bình: bị chính điểm lệch kéo đi</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 160, top: 680 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>trung vị: gần như không nhúc nhích</Tag></Pop>
        <Pop at={s(b, 4)} style={{ left: 900, top: 640, font: `700 34px ${FONT}` }}>khoảng hở 1,0 ↔ 3,8 = <Acc c={C.bad}>có gì lệch ở đây</Acc></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 160, top: 150 }}>
          <svg width={1600} height={360} style={{ overflow: "visible" }}>
            <line x1={0} y1={200} x2={1100} y2={200} stroke="#A8A29E" strokeWidth={3} />
            {[0, 1, 2, 3, 4, 5, 6].map((t) => <text key={t} x={xOf(t)} y={240} textAnchor="middle" style={{ font: `500 22px ${FONT}` }} fill={C.ink3}>{t}tr</text>)}
            <rect x={xOf(Q1)} y={110} width={xOf(Q3) - xOf(Q1)} height={70} rx={8} fill="#E0F2FE" stroke={SKY} strokeWidth={4} />
            <line x1={xOf(1.0)} y1={110} x2={xOf(1.0)} y2={180} stroke={EMERALD} strokeWidth={5} />
            <text x={xOf(Q1)} y={95} textAnchor="middle" style={{ font: `700 22px ${FONT}` }} fill={SKY}>Q1</text>
            <text x={xOf(Q3)} y={95} textAnchor="middle" style={{ font: `700 22px ${FONT}` }} fill={SKY}>Q3</text>
            <text x={(xOf(Q1) + xOf(Q3)) / 2} y={60} textAnchor="middle" style={{ font: `800 26px ${FONT}` }} fill={SKY}>IQR · 50% ở giữa</text>
            {f >= s(b, 6) && <g>
              <line x1={xOf(Q3)} y1={145} x2={xOf(Q3 + 1.5 * IQR)} y2={145} stroke={C.ink3} strokeWidth={3} />
              <line x1={xOf(Q3 + 1.5 * IQR)} y1={120} x2={xOf(Q3 + 1.5 * IQR)} y2={170} stroke={C.ink3} strokeWidth={3} />
              <text x={xOf(Q3 + 1.5 * IQR)} y={95} textAnchor="middle" style={{ font: `700 22px ${FONT}` }} fill={C.ink3}>Q3 + 1,5×IQR</text>
              <rect x={xOf(Q3 + 1.5 * IQR)} y={100} width={1100 - xOf(Q3 + 1.5 * IQR)} height={90} fill="#FEF3C7" opacity={0.5} />
            </g>}
            <text x={1140} y={208} style={{ font: `700 30px ${FONT}` }} fill="#A8A29E">//</text>
            <circle cx={1300} cy={145} r={18} fill={f >= s(b, 6) ? AMBER : C.bad} />
            {f >= s(b, 6, 1) && <g><circle cx={1300} cy={145} r={32} fill="none" stroke={AMBER} strokeWidth={4} strokeDasharray="6 6" /><text x={1300} y={240} textAnchor="middle" style={{ font: `800 26px ${FONT}` }} fill="#B45309">gắn cờ</text></g>}
          </svg>
        </Pop>
        <Big at={s(b, 7)} top={600} size={60}><Acc c={AMBER}>Gắn cờ</Acc>, không phải <Strike at={s(b, 7, 0.8)}>xoá</Strike></Big>
        <Mid at={s(b, 8)} top={720} size={36} color={C.ink2}>“Nhìn kỹ điểm này.”</Mid>
      </Phase>
    </>
  );
};

/* ---------- 04. Bốn câu hỏi ---------- */
const STEPS: [string, string, React.ComponentProps<typeof Icon>["name"]][] = [
  ["Có khả thi không?", "quán cà phê lẻ: phi lý · nhà phân phối sỉ: bình thường", "cup"],
  ["Đối chiếu nguồn", "hoá đơn · khách · lịch sử giao hàng", "receipt"],
  ["Hỏi người làm nghiệp vụ", "“à, đơn công ty kia đặt cho sự kiện”", "ear"],
  ["Nếu thật, dạy mình điều gì?", "khách sỉ → nhóm chăm sóc riêng", "brain"],
];
const B04: React.FC = () => {
  const b = "04";
  const starts = [s(b, 1), s(b, 4), s(b, 7), s(b, 9)];
  const subs = [s(b, 2), s(b, 5), s(b, 8), s(b, 9, 1.2)];
  return (
    <>
      <Phase from={0} to={s(b, 10) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 120, textAlign: "center", font: `800 42px ${DISPLAY}` }}>Bị gắn cờ → <Acc>bốn câu hỏi</Acc></Pop>
        <div style={{ position: "absolute", left: 300, top: 230, display: "flex", flexDirection: "column", gap: 24 }}>
          {STEPS.map(([t, sub, ic], i) => (
            <Pop key={t} at={starts[i]} style={{ position: "relative", display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: C.acc, color: "#fff", display: "grid", placeItems: "center", font: `800 34px ${DISPLAY}` }}>{i + 1}</div>
              <Icon name={ic} size={70} color={C.acc} />
              <div>
                <div style={{ font: `800 36px ${DISPLAY}` }}>{t}</div>
                <Pop at={subs[i]} style={{ position: "relative", font: `500 26px ${FONT}`, color: C.ink2 }}>{sub}</Pop>
              </div>
            </Pop>
          ))}
        </div>
      </Phase>
      <Phase from={s(b, 10)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 80, alignItems: "flex-end" }}>
          <Pop at={s(b, 10)} style={{ position: "relative", textAlign: "center" }}>
            <svg width={520} height={260}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 64} y={i === 4 ? 20 : 180} width={44} height={i === 4 ? 220 : 60} rx={6} fill={i === 4 ? AMBER : "#D6D3D1"} />)}</svg>
            <div style={{ font: `700 30px ${FONT}`, marginTop: 10 }}>lệch một lần = <Acc c={AMBER}>một câu hỏi</Acc></div>
          </Pop>
          <Pop at={s(b, 11)} style={{ position: "relative", textAlign: "center" }}>
            <svg width={520} height={260}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 64} y={i % 2 ? 20 : 180} width={44} height={i % 2 ? 220 : 60} rx={6} fill={i % 2 ? C.bad : "#D6D3D1"} />)}</svg>
            <div style={{ font: `700 30px ${FONT}`, marginTop: 10 }}>lệch lặp lại = <Acc c={C.bad}>một câu trả lời</Acc></div>
          </Pop>
        </div>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "không")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}><Strike at={w(b, 0, "không") + 8}>tự cắt ngoại lệ cho đẹp số</Strike></Tag></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative" }}><Tag color="#fff" bg={C.acc} size={32}>phơi ra để bạn điều tra</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Pop at={s(b, 2)} style={{ left: 200, top: 170, width: 1520 }}>
          <AppWindow title="Widget · Reference Lines" style={{ position: "relative" }}>
            <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 10 }}>
              <Strip outlier mean={3.8} med />
              <div style={{ display: "flex", gap: 12 }}>
                <Tag color={C.bad} bg="#FEF2F2" size={22}>Calculate: Average</Tag>
                <Tag color={C.ok} bg="#ECFDF5" size={22}>Calculate: Median</Tag>
              </div>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 160, top: 190, width: 820 }}>
          <AppWindow title="Chat · /metric-diagnostics" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vì sao giá trị TB mỗi đơn tháng này vọt lên?</UserBubble></div>
              <Pop at={s(b, 3, 2)} style={{ position: "relative", marginTop: 16, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 22px", font: `500 26px/1.5 ${FONT}` }}>
                <Tag color={C.acc} bg="#F5F3FF" size={20}>Tập trung tỷ trọng</Tag>
                <div style={{ marginTop: 8 }}>1 đơn của <b>một khách</b> chiếm <b>~69%</b> doanh thu tháng.</div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 1040, top: 190, width: 720 }}>
          <AppWindow title="/data-quality-profile · fct_orders" style={{ position: "relative" }}>
            <div style={{ padding: 26, font: `600 26px ${FONT}` }}>
              {[["Tỷ lệ NULL", "0,2%"], ["Độ duy nhất order_id", "100%"], ["Giá trị ngoại lai · amount", "1 dòng"]].map(([k, v], i) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${C.line}`, color: i === 2 ? "#B45309" : C.ink }}><span>{k}</span><span>{v}</span></div>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 3, 2)} style={{ left: 160, top: 640, font: `500 22px ${FONT}`, color: C.ink3 }}>số minh hoạ</Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
          <Person size={170} shirt={C.acc} mood="neutral" />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}><Tag color={C.ink} bg={C.bg2} size={32}>giữ?</Tag><Tag color={C.ink} bg={C.bg2} size={32}>bỏ?</Tag></div>
          <span style={{ font: `800 50px ${DISPLAY}` }}>→ quyết định của <Acc>bạn</Acc></span>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Chốt ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 180, textAlign: "center", font: `600 38px ${FONT}`, color: C.ink3 }}>Điểm ngoại lệ <Strike at={s(b, 1, 1)}>= lỗi của biểu đồ</Strike></Pop>
        <Big at={s(b, 2)} top={270} size={60}>= <Acc>câu hỏi</Acc> biểu đồ đặt cho bạn</Big>
        <Mid at={s(b, 3)} top={440} size={38}>Trả lời trước · rồi mới quyết giữ hay bỏ</Mid>
        <Big at={s(b, 4)} top={560} size={50}>Xoá trước khi hiểu = <Acc c={C.bad}>xoá luôn câu trả lời</Acc></Big>
      </Phase>
      <Phase from={s(b, 5)}>
        <OutroCard at={s(b, 5)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Vặn to nhạc" },
  "02": { S: B02, tag: "Hai nhóm" },
  "03": { S: B03, tag: "Trung vị · IQR" },
  "04": { S: B04, tag: "Bốn câu hỏi" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_OUTLIER = LV.total;
export const LongOutlier = LV.Video;
