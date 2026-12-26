import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Big, Mid, Note, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { pha, ti } from "./mem";
import TJ from "../../videos/trinh-bay-so-cho-sep/timings.json";
import BJ from "../../videos/trinh-bay-so-cho-sep/beats.json";

/* BẢN DÀI "Trình bày số cho sếp" (slug trinh-bay-so-cho-sep). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 5.000 đơn × 400k = 2 tỷ → 5.000 × 328k = 1,64 tỷ (−18%).
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "trinh-bay-so-cho-sep");
const J: [string, string][] = [
  ["ba trăm hai mươi tám", "328 nghìn"], ["bốn trăm nghìn", "400 nghìn"], ["hai mươi lăm phút", "25 phút"], ["mười tám phần trăm", "18%"], ["hai mươi", "20"],
];
J.forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const CH: [string, number, string][] = [["Cửa hàng", 3.1, SKY], ["Shopee", 2.6, "#F97316"], ["TikTok Shop", 1.64, C.acc], ["Website", 1.2, EMERALD], ["Zalo", 0.8, AMBER]];
/** cột theo kênh. focus 0..1: làm xám các cột khác, tô đậm TikTok Shop */
const Bars: React.FC<{ W?: number; H?: number; k?: number; focus?: number; note?: number; label?: boolean }> = ({ W = 900, H = 300, k = 1, focus = 0, note, label = true }) => {
  const f = useCurrentFrame();
  const bw = W / 5;
  return (
    <svg width={W} height={H + (label ? 44 : 0)} style={{ overflow: "visible", display: "block" }}>
      {CH.map(([n, v, c], i) => {
        const h = (v / 3.3) * H * Math.min(1, Math.max(0, k * 1.6 - i * 0.15)), hot = i === 2;
        return (
          <g key={n}>
            <rect x={i * bw + bw * 0.17} y={H - h} width={bw * 0.66} height={h} rx={10} fill={hot ? C.acc : c} opacity={hot ? 1 : 1 - focus} />
            {!hot && focus > 0 && <rect x={i * bw + bw * 0.17} y={H - h} width={bw * 0.66} height={h} rx={10} fill="#D6D3D1" opacity={focus} />}
            {label && <text x={i * bw + bw / 2} y={H + 34} textAnchor="middle" style={{ font: `${hot && focus > 0.5 ? 800 : 600} ${Math.min(26, bw / 6.4)}px ${FONT}` }} fill={focus > 0.5 && !hot ? "#A8A29E" : C.ink2}>{n}</text>}
          </g>
        );
      })}
      <line x1={0} x2={W} y1={H} y2={H} stroke="#A8A29E" strokeWidth={3} />
      {note !== undefined && f >= note && <g opacity={lerp(f, note, note + 10, 0, 1)}>
        <path d={`M${bw * 2.5} ${H - (1.64 / 3.3) * H - 14} V${H * 0.16}`} stroke={C.acc} strokeWidth={4} />
        <rect x={bw * 2.5 - 14} y={-H * 0.12} width={262} height={92} rx={18} fill={C.acc} />
        <text x={bw * 2.5 + 10} y={-H * 0.12 + 38} style={{ font: `700 28px ${FONT}` }} fill="#fff">Giá trị mỗi đơn</text>
        <text x={bw * 2.5 + 10} y={-H * 0.12 + 74} style={{ font: `800 32px ${FONT}` }} fill="#fff">400k → 328k</text>
      </g>}
    </svg>
  );
};
/** ruột slide nhỏ, 6 kiểu biểu đồ */
const Mini: React.FC<{ t: number }> = ({ t }) => {
  const c = [SKY, EMERALD, AMBER, ROSE, C.acc, "#F97316"];
  if (t % 5 === 0) return <svg viewBox="0 0 100 50" width="100%">{[30, 42, 20, 36, 26].map((h, i) => <rect key={i} x={8 + i * 18} y={48 - h} width={12} height={h} rx={2} fill={c[(i + t) % 6]} />)}</svg>;
  if (t % 5 === 1) return <svg viewBox="0 0 100 50" width="100%"><polyline points="5,40 25,28 45,34 65,16 95,8" fill="none" stroke={c[t % 6]} strokeWidth={4} strokeLinejoin="round" /><polyline points="5,24 25,30 45,20 65,30 95,26" fill="none" stroke={c[(t + 2) % 6]} strokeWidth={4} strokeLinejoin="round" /></svg>;
  if (t % 5 === 2) return <svg viewBox="0 0 100 50" width="100%"><circle cx={50} cy={25} r={15} fill="none" stroke={c[0]} strokeWidth={12} /><circle cx={50} cy={25} r={15} fill="none" stroke={c[3]} strokeWidth={12} strokeDasharray="34 100" /><circle cx={50} cy={25} r={15} fill="none" stroke={c[2]} strokeWidth={12} strokeDasharray="18 100" strokeDashoffset={-34} /></svg>;
  if (t % 5 === 3) return <svg viewBox="0 0 100 50" width="100%">{[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((q) => <rect key={`${r}${q}`} x={6 + q * 23} y={4 + r * 12} width={19} height={7} rx={2} fill={r ? "#E7E5E4" : "#A8A29E"} />))}</svg>;
  return <svg viewBox="0 0 100 50" width="100%">{[84, 62, 48, 30].map((l, i) => <rect key={i} x={6} y={4 + i * 12} width={l} height={8} rx={2} fill={c[(t + i) % 6]} />)}</svg>;
};
const Thumb: React.FC<{ i: number; size?: number; style?: React.CSSProperties }> = ({ i, size = 200, style }) => (
  <div style={{ width: size, height: size * 0.62, boxSizing: "border-box", background: "#fff", border: `1px solid ${C.line}`, borderRadius: size * 0.05, padding: size * 0.06, boxShadow: "0 6px 18px rgba(0,0,0,.07)", ...style }}>
    <div style={{ height: size * 0.045, width: "55%", borderRadius: 4, background: "#D6D3D1", marginBottom: size * 0.04 }} /><Mini t={i} />
  </div>
);
/** một trang slide to, tiêu đề + nội dung */
const Slide: React.FC<{ title: React.ReactNode; W?: number; H?: number; children?: React.ReactNode; tc?: string }> = ({ title, W = 1160, H = 620, children, tc = C.ink }) => (
  <div style={{ width: W, height: H, boxSizing: "border-box", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 24, padding: "40px 56px", boxShadow: "0 18px 50px rgba(0,0,0,.09)" }}>
    <div style={{ font: `800 44px/1.25 ${DISPLAY}`, letterSpacing: "-.02em", color: tc, minHeight: 112 }}>{title}</div>{children}
  </div>
);

/* ---------- 00. 20 slide, "vậy nên làm gì?" ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t0 = w(b, 1, "dựng"), n = Math.round(lerp(f, t0, s(b, 2) - 20, 0, 20));
  const deu = Math.min(1, Math.max(0, (f - s(b, 2)) / (s(b, 3) - s(b, 2)))), slideNo = Math.min(20, 1 + Math.floor(deu * 20));
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 150, top: 180, width: 480, height: 610, borderRadius: 32, background: "#1E1B4B", overflow: "hidden" }}>
          <svg width={480} height={300} style={{ position: "absolute" }}><circle cx={380} cy={90} r={44} fill="#FDE68A" /><circle cx={362} cy={78} r={40} fill="#1E1B4B" />{[[60, 60], [150, 120], [230, 50], [300, 170], [90, 190], [430, 210]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 12 + i)} />)}</svg>
          <div style={{ position: "absolute", left: 110, bottom: -10 }}><Person size={260} shirt={SKY} mood="blank" /></div>
          <div style={{ position: "absolute", left: 40, top: 40, font: `800 60px ${DISPLAY}`, color: "#fff" }}>23:58</div>
        </Pop>
        {([["sheet", "Sàn", EMERALD], ["receipt", "Cửa hàng", SKY], ["doc", "Quảng cáo", ROSE]] as ["sheet" | "receipt" | "doc", string, string][]).map(([ic, t, c], i) => <Pop key={t} at={s(b, 1, i * 0.35)} style={{ left: 710 + i * 230, top: 170, textAlign: "center", width: 200, font: `600 26px ${FONT}`, color: C.ink2 }}><Icon name={ic} size={90} color={c} /><div>{t}</div></Pop>)}
        <div style={{ position: "absolute", left: 700, top: 340, width: 1100, display: "grid", gridTemplateColumns: "repeat(5, 200px)", gap: 14 }}>{Array.from({ length: n }, (_, i) => <Thumb key={i} i={i} size={186} />)}</div>
        <Pop at={t0} style={{ left: 1480, top: 200, font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n} slide</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Pop at={s(b, 2)} style={{ left: 210, top: 150 }}>
          <div style={{ width: 760, height: 480, borderRadius: 20, background: "#fff", border: "14px solid #44403C", boxSizing: "border-box", padding: 40 }}><div style={{ display: "flex", justifyContent: "space-between", font: `600 26px ${FONT}`, color: C.ink3, marginBottom: 20 }}><span>Báo cáo quý II</span><span>{slideNo}/20</span></div><div style={{ width: 560, height: 280, margin: "0 auto", position: "relative", isolation: "isolate" }}>{[5, 6, 7, 9].map((k, i, A) => { const g = (j: number) => ti(f, s(b, 2) + ((s(b, 3) - s(b, 2)) * j) / A.length, 8); return <div key={k} style={{ position: "absolute", inset: 0, mixBlendMode: "plus-lighter", opacity: (i ? g(i) : 1) - (i < A.length - 1 ? g(i + 1) : 0) }}><Mini t={k} /></div>; })}</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>{Array.from({ length: 20 }, (_, i) => <div key={i} style={{ width: 22, height: 14, borderRadius: 4, background: pha(f, s(b, 2) + ((s(b, 3) - s(b, 2)) * i) / 20, C.line, C.acc, 6) }} />)}</div></div>
        </Pop>
        <Pop at={s(b, 2, 0.4)} style={{ left: 310, top: 650, font: `700 34px ${FONT}`, color: C.ink2, width: 560, textAlign: "center" }}>{Math.round(1 + 24 * deu)} phút</Pop>
        <Pop at={s(b, 2, 0.6)} style={{ left: 1220, top: 440 }}><Person size={340} tie shirt="#334155" mood={f >= w(b, 3, "rồi") ? "neutral" : "blank"} /></Pop>
        <Pop at={w(b, 3, "ờ")} style={{ left: 1060, top: 230, width: 660 }}><div style={{ background: "#fff", border: `3px solid ${C.ink}`, borderRadius: 32, padding: "34px 40px", font: `800 58px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", textAlign: "center" }}>“Ờ, vậy nên làm gì?”</div></Pop>
        <Note />
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={40}>{f >= s(b, 5) ? <Strike at={s(b, 5)}>Thiếu số, thêm slide</Strike> : "Thiếu số, thêm slide"}</Tag></Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 250, textAlign: "center", font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>20 mảnh ghép, <Acc c={C.bad}>không có bức tranh</Acc></Pop>
        <svg width={1200} height={420} style={{ position: "absolute", left: 360, top: 390, overflow: "visible" }}>
          {Array.from({ length: 20 }, (_, i) => {
            const cx = (i % 7) * 170 + 80 + Math.sin(i * 7) * 24, cy = Math.floor(i / 7) * 140 + 60 + Math.cos(i * 5) * 18, k = lerp(f, s(b, 6) + i * 2, s(b, 6) + i * 2 + 12, 0, 1);
            return <g key={i} opacity={k} transform={`translate(${cx} ${cy - (1 - k) * 40}) rotate(${Math.sin(i * 3.1) * 40}) scale(1.05)`}><path d="M-40 -40 H-12 C-20 -62 20 -62 12 -40 H40 V-12 C62 -20 62 20 40 12 V40 H12 C20 18 -20 18 -12 40 H-40 V12 C-18 20 -18 -20 -40 -12 Z" fill={[SKY, EMERALD, AMBER, ROSE, C.acc, "#F97316"][i % 6]} /></g>;
          })}
        </svg>
      </Phase>
    </>
  );
};

/* ---------- 01. Khoe đã làm / giúp quyết định ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const kept = [2, 9];
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={130} size={46}>Hai loại báo cáo</Mid>
        <Pop at={s(b, 1)} style={{ left: 200, top: 240, width: 740 }}>
          <Card style={{ padding: 40, height: 560, boxSizing: "border-box" }}>
            <Tag color={C.bad} bg="#FEF2F2" size={30}>Khoe đã làm</Tag>
            <div style={{ font: `700 38px/1.3 ${FONT}`, margin: "20px 0 26px" }}>“Tháng qua tôi bận thế nào?”</div>
            <div style={{ position: "relative", height: 300 }}>{Array.from({ length: 12 }, (_, i) => <Pop key={i} at={s(b, 2) + i * 5} style={{ left: (i % 4) * 160, top: Math.floor(i / 4) * 98 }}><Thumb i={i} size={148} /></Pop>)}</div>
          </Card>
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 980, top: 240, width: 740 }}>
          <Card style={{ padding: 40, height: 560, boxSizing: "border-box", border: `3px solid ${EMERALD}` }}>
            <Tag color={C.ok} bg="#ECFDF5" size={30}>Giúp quyết định</Tag>
            <div style={{ font: `700 38px/1.3 ${FONT}`, margin: "20px 0 40px" }}>“Sếp cần biết gì để quyết cho đúng?”</div>
            <Pop at={w(b, 3, "quyết")} style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}><Thumb i={0} size={280} /><span style={{ font: `800 70px ${DISPLAY}`, color: EMERALD }}>→</span><Icon name="target" size={170} color={EMERALD} /></Pop>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Mid at={s(b, 4)} top={130} size={46}>Con số này có <Acc>đổi việc sếp sắp làm</Acc> không?</Mid>
        <div style={{ position: "absolute", left: 270, top: 240, width: 1380, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "20px 0", justifyItems: "center" }}>
          {Array.from({ length: 15 }, (_, i) => { const t = w(b, 5, "thì") + i * 3, k = lerp(f, t, t + 14, 0, 1), keep = kept.includes(i); return <Pop key={i} at={s(b, 4) + i * 2} style={{ position: "relative" }}><Thumb i={i} size={250} style={{ opacity: keep ? 1 : 1 - k * 0.88, transform: keep ? `scale(${1 + k * 0.05})` : `scale(${1 - k * 0.1})`, border: keep && k > 0.5 ? `4px solid ${EMERALD}` : `1px solid ${C.line}` }} /></Pop>; })}
        </div>
        <Pop at={w(b, 5, "không", )} style={{ left: 0, right: 0, top: 790, textAlign: "center" }}><Tag size={34}>Không đổi gì → bỏ khỏi slide</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Một slide một ý, tiêu đề là kết luận ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const sw = s(b, 4), focus = lerp(f, s(b, 7), s(b, 7, 0.9), 0, 1);
  const T2 = <>Doanh thu TikTok Shop <Acc c={C.bad}>giảm 18%</Acc>, vì <Acc>giá trị mỗi đơn</Acc>, không phải số đơn</>;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Big at={0} top={250} size={80}>Mỗi slide <Acc>một ý</Acc></Big>
        <Big at={w(b, 0, "và")} top={390} size={80}>nằm ngay trên <Acc>tiêu đề</Acc></Big>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 8) - 2}>
        <Pop at={s(b, 1)} style={{ left: 380, top: 130 }}>
          <Slide H={690} title={f >= sw ? <Pop at={sw} style={{ position: "relative" }}>{T2}</Pop> : f >= s(b, 2) ? <Pop at={s(b, 2)} style={{ position: "relative", color: C.ink3 }}>Doanh thu theo kênh, quý II</Pop> : ""}>
            <div style={{ marginTop: 70 }}><Bars W={1040} H={340} k={lerp(f, s(b, 1), s(b, 1, 1.2), 0, 1)} focus={focus} note={w(b, 7, "ghi")} /></div>
          </Slide>
        </Pop>
        <Phase from={s(b, 3)} to={sw - 2}><Pop at={s(b, 3)} style={{ left: 70, top: 400, width: 290, textAlign: "center" }}><Person size={240} tie shirt="#334155" mood="blank" /><div style={{ marginTop: 14 }}><Tag color={C.ink2} bg={C.bg2} size={32}>“Ờ, thì sao?”</Tag></div></Pop></Phase>
        <Phase from={s(b, 5)} to={s(b, 8) - 2}><Pop at={s(b, 5)} style={{ left: 70, top: 400, width: 290, textAlign: "center" }}><Person size={240} tie shirt="#334155" mood="happy" /><div style={{ marginTop: 14 }}><Tag color={C.ok} bg="#ECFDF5" size={32}>“À, hiểu rồi”</Tag></div></Pop></Phase>
        <Note left={1560} top={840}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 8)}>
        <Mid at={s(b, 8)} top={120} size={46}>Che biểu đồ, <Acc>chỉ đọc tiêu đề</Acc></Mid>
        {([["Thành câu chuyện", s(b, 9), EMERALD, ["Quý II đạt kế hoạch", "Nhưng TikTok Shop giảm 18%", "Đặt lại giá ba combo"]], ["Thành mục lục", s(b, 10), C.bad, ["Doanh thu theo kênh", "Doanh thu theo vùng", "Chi phí quảng cáo"]]] as [string, number, string, string[]][]).map(([t, at, c, ls], j) => (
          <Pop key={t} at={w(b, 8, "chỉ") + j * 8} style={{ left: 220 + j * 760, top: 230, width: 720 }}>
            {ls.map((l, i) => <div key={l} style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "24px 32px", marginBottom: 18, font: `700 36px ${FONT}` }}>{l}<div style={{ height: 52, marginTop: 14, borderRadius: 10, background: "repeating-linear-gradient(135deg,#E7E5E4 0 14px,#F5F5F4 14px 28px)" }} /></div>)}
            <Pop at={at} style={{ position: "relative", textAlign: "center", marginTop: 6 }}><Tag color="#fff" bg={c} size={34}>{j ? "✕" : "✓"} {t}</Tag></Pop>
          </Pop>
        ))}
      </Phase>
    </>
  );
};

/* ---------- 03. Ba hồi: đường kể chuyện + slide ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const ats = [s(b, 1), s(b, 4), s(b, 7)];
  const act = f >= ats[2] ? 2 : f >= ats[1] ? 1 : f >= ats[0] ? 0 : -1;
  const k = act < 0 ? 0 : act === 0 ? lerp(f, ats[0], ats[0] + 30, 0, 0.24) : act === 1 ? lerp(f, ats[1], ats[1] + 40, 0.24, 0.56) : lerp(f, ats[2], ats[2] + 40, 0.56, 1);
  const pts = Array.from({ length: 61 }, (_, i) => { const x = i / 60; return [x, x < 0.28 ? 0 : x < 0.58 ? Math.sin(((x - 0.28) / 0.3) * (Math.PI / 2)) : Math.cos(((x - 0.58) / 0.42) * (Math.PI / 2)) * 0.8 + 0.2]; });
  const vis = pts.filter(([x]) => x <= k + 0.001), last = vis[vis.length - 1] ?? [0, 0];
  const px = (x: number) => 40 + x * 1300, py = (y: number) => 170 - y * 130;
  const names = ["Bối cảnh", "Cái lệch", "Đề xuất"], cols = [SKY, C.bad, EMERALD];
  return (
    <>
      <svg width={1400} height={250} style={{ position: "absolute", left: 260, top: 110, overflow: "visible" }}>
        <polyline points={pts.map(([x, y]) => `${px(x)},${py(y)}`).join(" ")} fill="none" stroke="#E7E5E4" strokeWidth={8} strokeLinecap="round" />
        {k > 0 && <polyline points={vis.map(([x, y]) => `${px(x)},${py(y)}`).join(" ")} fill="none" stroke={C.acc} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
        {k > 0 && <circle cx={px(last[0])} cy={py(last[1])} r={16} fill={C.acc} stroke="#fff" strokeWidth={5} />}
        {names.map((n, i) => <text key={n} x={[px(0.12), px(0.5), px(0.92)][i]} y={228} textAnchor="middle" style={{ font: `800 34px ${FONT}` }} fill={act >= i ? cols[i] : "#D6D3D1"}>{i + 1}. {n}</text>)}
      </svg>
      <Phase from={ats[0]} to={ats[1] - 2}>
        <Pop at={ats[0]} style={{ left: 510, top: 390 }}><Slide W={900} H={420} title={<>Quý II đạt <Acc c="#047857">100% kế hoạch</Acc></>}>
          <Pop at={s(b, 2)} style={{ position: "relative", height: 60, borderRadius: 18, background: C.bg2, marginTop: 6 }}><div style={{ height: 60, borderRadius: 18, background: SKY, width: `${lerp(f, s(b, 2), s(b, 2, 1), 0, 100)}%` }} /></Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", display: "flex", gap: 18, marginTop: 22 }}>{[AMBER, EMERALD, C.acc, ROSE].map((c) => <Person key={c} size={110} shirt={c} />)}</Pop>
        </Slide></Pop>
      </Phase>
      <Phase from={ats[1]} to={ats[2] - 2}>
        <Pop at={ats[1]} style={{ left: 360, top: 390 }}><Slide W={900} H={420} title={<>Nhưng TikTok Shop <Acc c={C.bad}>giảm 18%</Acc></>}>
          <div style={{ display: "flex", gap: 60, marginTop: -30 }}>
            {([["Số đơn", "5.000", "5.000", C.ink2, 1], ["Giá trị mỗi đơn", "400k", "328k", C.bad, 0.82]] as [string, string, string, string, number][]).map(([t, a, z, c, r], i) => { const at = i ? w(b, 5, "400") : s(b, 5); return (
              <Pop key={t} at={at} style={{ position: "relative", flex: 1 }}><div style={{ font: `600 28px ${FONT}`, color: C.ink2 }}>{t}</div>
                {[[a, 1, "#D6D3D1"], [z, r, i ? C.bad : "#A8A29E"]].map(([v, l, bg], q) => <div key={q} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}><div style={{ height: 54, borderRadius: 12, background: bg as string, width: 230 * (l as number) * lerp(f, at + q * 14, at + q * 14 + 16, 0, 1) }} /><span style={{ font: `800 36px ${DISPLAY}`, color: q ? c : C.ink3 }}>{v}</span></div>)}
              </Pop>); })}
          </div>
        </Slide></Pop>
        <Pop at={ats[1] + 8} style={{ left: 1340, top: lerp(f, s(b, 6), s(b, 6) + 8, 520, 470) }}><Person size={260} tie shirt="#334155" mood={f >= s(b, 6) ? "worried" : "blank"} /></Pop>
        <Pop at={s(b, 6)} style={{ left: 1310, top: 760, width: 340, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>ngồi thẳng dậy</Tag></Pop>
      </Phase>
      <Phase from={ats[2]}>
        <Pop at={ats[2]} style={{ left: 420, top: 390 }}><Slide W={1080} H={420} title={<>Đặt lại giá <Acc c="#047857">ba combo bán chạy nhất</Acc></>}>
          <div style={{ display: "flex", gap: 24, marginTop: -10 }}>
            {([["Việc", "Đặt lại giá 3 combo", "box", AMBER, "đặt"], ["Ai", "Marketing", "hand", C.acc, "marketing"], ["Khi nào", "Trước thứ Sáu", "clock", ROSE, "duyệt"]] as [string, string, "box" | "hand" | "clock", string, string][]).map(([t, v, ic, c, k2]) => <Pop key={t} at={w(b, 8, k2)} style={{ position: "relative", flex: 1, background: C.bg2, borderRadius: 20, padding: "22px 20px", textAlign: "center" }}><Icon name={ic} size={84} color={c} /><div style={{ font: `600 24px ${FONT}`, color: C.ink3, marginTop: 6 }}>{t}</div><div style={{ font: `700 28px ${FONT}` }}>{v}</div></Pop>)}
          </div>
        </Slide></Pop>
      </Phase>
      <Note left={260} top={850}>tình huống & số minh hoạ</Note>
    </>
  );
};

/* ---------- 04. Đề xuất thật / lời chúc / cắt ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const cut = s(b, 8);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 260, top: 160, width: 1400 }}><Card style={{ padding: "44px 54px", border: `3px solid ${EMERALD}` }}>
          <div style={{ font: `800 50px/1.5 ${DISPLAY}`, letterSpacing: "-.02em" }}>
            {([["Đặt lại giá ba combo", "việc", "#D1FAE5"], ["marketing phụ trách", "người", "#EDE9FE"], ["duyệt trước thứ Sáu", "hạn", "#FEF3C7"]] as string[][]).map(([t, k, bg], i) => <span key={t}><span style={{ background: f >= w(b, 1, k) ? bg : "transparent", borderRadius: 12, padding: "2px 10px" }}>{t}</span>{i < 2 ? ", " : "."}</span>)}
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 24 }}>{[["việc cụ thể", "việc"], ["người làm", "người"], ["hạn chót", "hạn"]].map(([t, k]) => <Pop key={t} at={w(b, 1, k)} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>✓ {t}</Tag></Pop>)}</div>
        </Card></Pop>
        <Pop at={s(b, 2)} style={{ left: 260, top: 560, width: 1400 }}><Card style={{ padding: "44px 54px" }}><div style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink3 }}>“Chúng ta nên cân nhắc tối ưu giá.”</div><div style={{ height: 50, marginTop: 24 }}><Pop at={s(b, 3)} style={{ position: "relative" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>✕ lời chúc, không phải đề xuất</Tag></Pop></div></Card></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Mid at={s(b, 4)} top={150} size={48}>Gắn vào thứ <Acc>điều khiển được hôm nay</Acc></Mid>
        <Pop at={s(b, 5)} style={{ left: 270, top: 290, width: 660 }}><Card style={{ padding: 50, height: 460, boxSizing: "border-box", textAlign: "center" }}><div style={{ opacity: 0.55, filter: "grayscale(.7)" }}><Icon name="rearview" size={170} color="#A8A29E" /></div><div style={{ font: `700 42px ${FONT}`, marginTop: 24, color: C.ink3 }}>Doanh thu quý trước</div><div style={{ font: `600 34px ${FONT}`, color: C.ink3, marginTop: 10 }}>đã rồi</div></Card></Pop>
        <Pop at={s(b, 6)} style={{ left: 990, top: 290, width: 660 }}><Card style={{ padding: 50, height: 460, boxSizing: "border-box", textAlign: "center", border: `3px solid ${EMERALD}` }}><Icon name="wrench" size={170} color={EMERALD} /><div style={{ font: `700 42px ${FONT}`, marginTop: 24 }}>Giá combo</div><div style={{ font: `600 34px ${FONT}`, color: "#047857", marginTop: 10 }}>sửa được chiều nay</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={120} size={46}><Swap at={s(b, 7)} base={"Mười mấy slide còn lại?"} steps={[[s(b, 10), <>Khó nhất là <Acc>dám cắt</Acc></>]]} /></Mid>
        <div style={{ position: "absolute", left: 1190, top: 560, width: 460, height: 220 }}>
          <svg width={460} height={220} style={{ position: "absolute", overflow: "visible" }}><path d="M0 30 H150 L180 60 H460 V210 Q460 220 450 220 H10 Q0 220 0 210 Z" fill="#F5C06A" /><path d="M0 84 H460 V206 Q460 220 446 220 H14 Q0 220 0 206 Z" fill="#FBD38D" /></svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 126, textAlign: "center", font: `800 40px ${FONT}`, color: "#92400E" }}>Phụ lục</div>
        </div>
        {Array.from({ length: 20 }, (_, i) => {
          const keep = [0, 7, 14].includes(i), j = [0, 7, 14].indexOf(i), t = cut + i * 2, k = lerp(f, t, t + 20, 0, 1);
          const x0 = 230 + (i % 5) * 180, y0 = 230 + Math.floor(i / 5) * 128, x1 = keep ? 230 + j * 300 : 1340, y1 = keep ? 400 : 620, z = keep ? 170 + k * 110 : 170 * (1 - k * 0.6);
          return k >= 1 && !keep ? null : <div key={i} style={{ position: "absolute", zIndex: keep ? 2 : 1, left: 0, top: 0, transform: `translate(${x0 + (x1 - x0) * k}px, ${y0 + (y1 - y0) * k}px)`, opacity: lerp(f, s(b, 7) + i, s(b, 7) + i + 8, 0, 1) }}><Thumb i={i} size={z} style={keep && k > 0.8 ? { border: `4px solid ${EMERALD}` } : undefined} /></div>;
        })}
        <Pop at={s(b, 9)} style={{ left: 1190, top: 440, width: 460, textAlign: "center" }}><Tag size={32}>ai hỏi thì mở</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const edit = s(b, 4), typed = "TikTok Shop giảm 18% vì giá trị mỗi đơn";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Mid at={0} top={170} size={46}>Một đêm trước buổi họp</Mid>
        <div style={{ position: "absolute", left: 260, top: 330, width: 1400, height: 130, borderRadius: 26, overflow: "hidden", display: "flex", font: `700 38px ${FONT}` }}>
          <div style={{ width: `${lerp(f, 8, w(b, 0, "kiệt"), 0, 86)}%`, background: "#78716C", color: "#fff", display: "grid", placeItems: "center", whiteSpace: "nowrap" }}>gộp số, ráp lại, kiểm tra khớp</div>
          <div style={{ flex: 1, background: C.accSoft }} />
        </div>
        <Pop at={w(b, 0, "kiệt")} style={{ left: 1300, top: 490, width: 420, textAlign: "center", font: `700 34px ${FONT}`, color: C.accInk }}>còn chút xíu để kể chuyện</Pop>
        <Pop at={6} style={{ left: 260, top: 520 }}><Person size={240} shirt={SKY} mood="worried" /></Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 2) - 2}><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 380, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={120} /></Pop></Phase>
      <Phase from={s(b, 2)} to={edit - 2}>
        <Pop at={s(b, 2)} style={{ left: 330, top: 130, width: 1260 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 32 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu TikTok Shop quý này so với quý trước, tách theo số đơn và giá trị mỗi đơn</UserBubble></div>
              <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "26px 32px" }}>
                <div style={{ display: "flex", gap: 24 }}>
                  {([["Doanh thu", "1,64 tỷ", "▼ 18%", C.bad, 0.82], ["Số đơn", "5.000", "0%", C.ink3, 1], ["Giá trị mỗi đơn", "328k", "▼ 18%", C.bad, 0.82]] as [string, string, string, string, number][]).map(([t, v, d, c, r], i) => (
                    <div key={t} style={{ flex: 1 }}><div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>{t}</div><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em", margin: "4px 0" }}>{v}</div><div style={{ font: `700 28px ${FONT}`, color: c }}>{d}</div>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 190, marginTop: 18 }}>{[1, r].map((h, q) => <div key={q} style={{ width: 90, borderRadius: 10, background: q ? (r < 1 ? C.acc : "#A8A29E") : "#D6D3D1", height: 185 * h * lerp(f, s(b, 3) + 8 + i * 6 + q * 6, s(b, 3) + 28 + i * 6 + q * 6, 0, 1) }} />)}</div>
                      <div style={{ display: "flex", gap: 16, font: `500 22px ${FONT}`, color: C.ink3, marginTop: 8 }}><span style={{ width: 90, textAlign: "center" }}>Quý I</span><span style={{ width: 90, textAlign: "center" }}>Quý II</span></div></div>
                  ))}
                </div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={edit} to={s(b, 5) - 2}>
        <Pop at={edit} style={{ left: 180, top: 190, width: 920 }}>
          <AppWindow title="Widget" style={{ position: "relative" }}>
            <div style={{ padding: 36 }}>
              <div style={{ border: `3px solid ${C.acc}`, borderRadius: 14, padding: "0 22px", font: `700 36px/78px ${FONT}`, height: 78, whiteSpace: "nowrap" }}>{typed.slice(0, Math.floor(lerp(f, edit + 6, edit + 60, 0, typed.length)))}<span style={{ opacity: f % 24 < 12 ? 1 : 0, color: C.acc }}>|</span></div>
              <div style={{ marginTop: 34 }}><Bars W={840} H={310} focus={1} /></div>
            </div>
          </AppWindow>
        </Pop>
        <Arrow at={w(b, 4, "rồi")} x={1130} y={470} w={130} color={C.acc} />
        <Pop at={w(b, 4, "xuất")} style={{ left: 1300, top: 330, width: 440, textAlign: "center" }}><Card style={{ padding: 40 }}><Icon name="monitor" size={180} color="#EA580C" /><div style={{ font: `800 44px ${FONT}`, marginTop: 14 }}>PowerPoint</div><div style={{ font: `500 24px ${FONT}`, color: C.ink3, marginTop: 6 }}>.pptx · gói SME Growth trở lên</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        {([["Máy", "lấy số", "monitor", s(b, 5)], ["Bạn", "nghĩ xem nên nói gì với sếp", "", s(b, 6)]] as [string, string, string, number][]).map(([a, t, ic, at], i) => (
          <Pop key={a} at={at} style={{ left: 360, top: 240 + i * 270, width: 1200 }}><Card style={{ padding: "36px 50px", display: "flex", alignItems: "center", gap: 44, border: i ? `3px solid ${C.acc}` : undefined }}>{ic ? <Icon name="monitor" size={150} color="#78716C" /> : <Person size={150} shirt={SKY} mood="happy" />}<div><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>{a}</div><div style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></div></Card></Pop>
        ))}
      </Phase>
    </>
  );
};

/* ---------- 05. Kết ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Mid at={0} top={140} size={44} color={C.ink2}>Trước khi trình, đọc to các tiêu đề</Mid>
        {([["Quý II đạt kế hoạch", SKY, w(b, 0, "che")], ["Nhưng TikTok Shop giảm 18%, vì giá trị mỗi đơn", C.bad, w(b, 0, "đọc")], ["Đặt lại giá ba combo, trước thứ Sáu", EMERALD, w(b, 1, "kết")]] as [string, string, number][]).map(([t, c, at], i) => (
          <Pop key={t} at={at} style={{ left: 380, top: 240 + i * 150, width: 1160 }}><Card style={{ padding: "32px 40px", borderLeft: `12px solid ${c}`, font: `700 42px ${FONT}` }}>{t}</Card></Pop>
        ))}
        <Pop at={w(b, 1, "bạn")} style={{ left: 0, right: 0, top: 720, textAlign: "center" }}><Tag color="#fff" bg={EMERALD} size={40}>✓ sẵn sàng</Tag></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Big at={s(b, 2)} top={270} size={76} color={C.ink3}><Strike at={s(b, 2, 0.7)}>Trình dữ liệu</Strike></Big>
        <Big at={s(b, 3)} top={410} size={110}>Trình một <Acc>quyết định</Acc></Big>
        <Mid at={w(b, 3, "có")} top={570} size={44} color={C.ink2}>có dữ liệu đỡ lưng</Mid>
      </Phase>
      <Phase from={s(b, 4)}><OutroCard at={s(b, 4)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Hai loại báo cáo" },
  "02": { S: B02, tag: "Một slide, một ý" },
  "03": { S: B03, tag: "Ba hồi" },
  "04": { S: B04, tag: "Vậy nên làm gì" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TRINHBAY = LV.total;
export const LongTrinhBay = LV.Video;
