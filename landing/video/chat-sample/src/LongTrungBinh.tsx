import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Icon, Person } from "./illus";
import { Bong, CanDia, Coi, Cot, Dat, Dau, Dem, Di, Giay, KeKho, Lac, Roi, Thung, ThungRac } from "./vat";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Title, Big, Swap, Acc, Tag, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap, joinPhrase, Note,
} from "./longkit";
import { Khi, Tan, pha, ti } from "./mem";
import TJ from "../../videos/trung-binh-noi-doi/timings.json";
import BJ from "../../videos/trung-binh-noi-doi/beats.json";
import EST05b from "./est/trung-binh-noi-doi-05b.json";

/* BẢN DÀI "Trung bình nói dối" (slug trung-binh-noi-doi), dựng theo voice thật.
   Chị chủ shop = tình huống minh hoạ (ghi rõ trên hình). Số theo lời thoại: 500k, 600k, 150k, đơn sỉ 10tr, +300%.
   Bảng Simpson là số minh hoạ tự dựng cho đúng nghịch lý.
   Claim 05b: vi/dashboards/charts.md §13 (Reference Lines Average/Median), vi/ai-chat/metric-diagnostics.md. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "trung-binh-noi-doi", [{ est: EST05b as Est, after: "05" }]);

joinPhrase(TM, ["mê", "đi", "ừn"], "median");
joinPhrase(TM, ["xim", "sần"], "Simpson");

/** biểu đồ cột phân phối giá trị đơn, có vạch mean (và median nếu có) */
const HIST = [6, 22, 30, 18, 9, 5, 3, 2, 1, 1, 1, 2];
const Hist: React.FC<{ at: number; left: number; top: number; meanAt?: number; medAt?: number; w?: number }> = ({ at, left, top, meanAt, medAt, w: W = 1000 }) => {
  const f = useCurrentFrame();
  const bw = W / HIST.length;
  return (
    <div style={{ position: "absolute", left, top, width: W, height: 360 }}>
      {HIST.map((v, i) => {
        const k = lerp(f, at + i * 2, at + i * 2 + 14, 0, 1);
        return <div key={i} style={{ position: "absolute", left: i * bw + 4, bottom: 40, width: bw - 8, height: v * 9 * k, background: i <= 3 ? C.acc : C.accSoft, borderRadius: "6px 6px 0 0" }} />;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 38, borderTop: `2px solid ${C.line}` }} />
      {["0", "250k", "500k", "750k", "1tr", "5tr+"].map((t, i) => <div key={t} style={{ position: "absolute", bottom: 0, left: (i / 5) * W - 30, width: 60, textAlign: "center", font: `500 20px ${FONT}`, color: C.ink3 }}>{t}</div>)}
      {meanAt !== undefined && f >= meanAt && (
        <div style={{ position: "absolute", left: 0.4 * W, top: -20, bottom: 40, borderLeft: `4px dashed ${C.bad}` }}>
          <span style={{ position: "absolute", left: 10, top: -10, font: `700 26px ${FONT}`, color: C.bad, whiteSpace: "nowrap" }}>Trung bình 500k</span>
        </div>
      )}
      {medAt !== undefined && f >= medAt && (
        <div style={{ position: "absolute", left: 0.12 * W, top: 40, bottom: 40, borderLeft: `4px solid ${C.ok}` }}>
          <span style={{ position: "absolute", left: 10, top: -10, font: `700 26px ${FONT}`, color: C.ok, whiteSpace: "nowrap" }}>Trung vị 150k</span>
        </div>
      )}
    </div>
  );
};
/* ---------- đồ nghề của bài ---------- */
const O: React.FC<{ x: number; y: number; w?: number; o?: number; z?: number; t?: string; g?: string; children?: React.ReactNode }> = ({ x, y, w: W, o = 1, z, t, g, children }) => <div style={{ position: "absolute", left: x, top: y, width: W, opacity: o, zIndex: z, transform: t, transformOrigin: g }}>{children}</div>;
const chu = (size: number, color: string = C.ink, more: React.CSSProperties = {}): React.CSSProperties => ({ font: `800 ${size}px/1.1 ${DISPLAY}`, letterSpacing: "-.035em", color, whiteSpace: "nowrap", ...more });
/** xấp tiền: chiều cao = số tiền */
const Tien: React.FC<{ w: number; h: number; c?: string; c2?: string }> = ({ w: W, h, c = "#22A55B", c2 = "#15803D" }) => <div style={{ width: W, height: h, borderRadius: Math.min(6, h / 2), backgroundImage: `linear-gradient(90deg, transparent 72%, rgba(28,16,8,.16) 72%), repeating-linear-gradient(0deg, ${c} 0 13px, ${c2} 13px 16px)`, backgroundPosition: "0 100%" }} />;
/** một người trong đám đông, chân đặt ở (0,0) */
const Ng: React.FC<{ x: number; y: number; s?: number; c: string; o?: number }> = ({ x, y, s: S = 1, c, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${S})`} opacity={o}><circle cy={-38} r={10.5} fill={c} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" fill={c} /><path d="M4 -24.6 C14 -23 19 -17 19 0 H9 C9 -12 8 -20 4 -24.6Z" fill="#1C1008" opacity={0.14} /></g>;
/** 50 đơn lẻ (trung bình đúng 150k) + 3 đơn sỉ 5, 6, 8 triệu = 26,5 triệu / 53 đơn = 500k */
const LE = [[100, 8], [125, 10], [150, 14], [175, 10], [200, 8]].flatMap(([v, n]) => Array.from({ length: n }, (_, i) => ({ v, i })));
/** cọc biển: chân ở (x, day) */
const Coc: React.FC<{ at: number; x: number; day: number; cao: number; c: string; children: React.ReactNode; w?: number }> = ({ at, x, day, cao, c, children, w: W = 420 }) => <Pop at={at} kieu="roi" style={{ left: x - W / 2, top: day - cao, width: W, height: cao, zIndex: 4 }}><div style={{ position: "absolute", left: W / 2 - 8, top: 40, bottom: 0, width: 16, borderRadius: 8, background: "linear-gradient(90deg,#78716C 55%,#57534E 55%)" }} /><div style={{ position: "relative", background: c, color: "#fff", borderRadius: 22, padding: "14px 0 18px", textAlign: "center", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.14)" }}>{children}</div></Pop>;
const Tich: React.FC<{ size?: number }> = ({ size = 92 }) => <svg width={size} height={size} viewBox="0 0 100 100"><circle cx={50} cy={50} r={46} fill={EMERALD} stroke="#fff" strokeWidth={7} /><path d="M28 52 L44 68 L73 35" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;

type Mat = "neutral" | "blank" | "sick" | "happy" | "worried";
/** người đổi nét mặt mềm: doi = [[khung, nét mặt], …], mặt mới tan đè lên mặt cũ trong 8 khung */
const PersonD: React.FC<React.ComponentProps<typeof Person> & { doi?: [number, Mat][] }> = ({ doi = [], mood = "neutral", size = 300, ...p }) => {
  const f = useCurrentFrame(), L: [number, Mat][] = [[-99, mood], ...doi];
  return <div style={{ position: "relative", width: size, height: size }}>{L.map(([a, m], i) => { const sau = L[i + 1]?.[0]; return f < a || (sau !== undefined && f > sau + 9) ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: i ? ti(f, a, 8) : 1 }}><Person size={size} mood={m} {...p} /></div>; })}</div>;
};
const Nguoi: React.FC<React.ComponentProps<typeof PersonD> & { at: number; x: number; y: number }> = ({ at, x, y, size = 300, ...p }) => <Pop at={at} kieu="moc" style={{ left: x, top: y, width: size }}><PersonD size={size} {...p} /></Pop>;

/* ---------- 00. 500 nghìn mỗi đơn: lô hàng nằm đắp chiếu ---------- */
/** tấm chiếu cói phủ lên kệ */
const Chieu: React.FC<{ w: number; h: number }> = ({ w: W, h: H }) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}><path d={`M10 14 Q${W / 2} -14 ${W - 10} 14 L${W + 16} ${H - 16} Q${W * 0.75} ${H + 20} ${W / 2} ${H - 6} T-16 ${H - 14}Z`} fill="#E3C27A" /><g opacity={0.55}>{Array.from({ length: Math.floor(H / 22) }, (_, i) => <path key={i} d={`M${6 - i * 1.6} ${28 + i * 22} Q${W / 2} ${8 + i * 22} ${W - 6 + i * 1.6} ${28 + i * 22}`} fill="none" stroke="#B98E3E" strokeWidth={3} />)}</g>{[0.12, 0.37, 0.63, 0.88].map((k) => <path key={k} d={`M${W * k} 6 L${W * (k + (k - 0.5) * 0.04)} ${H - 8}`} stroke="#B4442E" strokeWidth={13} opacity={0.75} />)}<path d={`M${W * 0.8} 4 L${W - 10} 14 L${W + 16} ${H - 16} Q${W * 0.92} ${H + 8} ${W * 0.82} ${H + 2}Z`} fill="#1C1008" opacity={0.12} /></svg>;
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), nhap = w(b, 4, "nhập"), X = (v: number) => 200 + v * 2.4, day = 770;
  const phu = muot(f, s(b, 5) + 10, s(b, 5) + 40, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Pop at={0} kieu="xoay" style={{ left: 110, top: 120 }}><Giay w={810} h={310}><div style={{ marginTop: -46, font: `700 40px ${FONT}`, color: C.ink2, whiteSpace: "nowrap" }}>Khách chi trung bình</div><div style={chu(150, C.acc)}>500.000đ</div><div style={{ font: `700 40px/1.3 ${FONT}`, color: C.ink2 }}>một đơn</div></Giay></Pop>
        <Nguoi at={8} x={110} y={440} size={400} shirt={ROSE} look="bun" doi={[[w(b, 1, "mừng"), "happy"], [s(b, 5) + 6, "worried"]]} />
        <Khi den={s(b, 5) + 4}><Bong at={s(b, 3)} x={490} y={500} size={54} c={ROSE}>Khách sộp thật!</Bong></Khi><Bong at={s(b, 5, 1.2)} x={500} y={500} size={54} c={C.ink2}>Ế cả lô…</Bong>
        <O x={1000} y={120}><KeKho cot={5} hang={3} o={154} cao={228} co={(i) => i < 5 ? <Pop at={s(b, 1) - 10 + i * 6} kieu="roi" style={{ position: "relative" }}><Icon name={i % 2 ? "serum" : "lipstick"} size={150} /></Pop> : <Pop at={nhap + (i - 5) * 6} kieu="roi" style={{ position: "relative" }}><Thung size={146} nhan={<>combo<br />600k</>} /></Pop>} /></O>
        {f >= w(b, 4, "gom") && f < nhap + 40 && [0, 1, 2, 3, 4].map((i) => { const a = w(b, 4, "gom") + i * 7, k = muot(f, a, a + 26, 0, 1); return <O key={i} x={0} y={0} z={7} o={Math.min(muot(f, a, a + 5, 0, 1), muot(f, a + 20, a + 28, 1, 0))} t={`translate(${360 + 740 * k}px, ${600 - 60 * k - Math.sin(k * Math.PI) * 170}px) rotate(${k * 24 - 12}deg)`}><Icon name="money" size={170} /></O>; })}
        <O x={980} y={330} z={5} o={muot(f, s(b, 5) + 8, s(b, 5) + 16, 0, 1)} t={`translateY(${-300 * (1 - phu)}px) scaleY(${0.35 + 0.65 * phu})`} g="50% 0"><Chieu w={834} h={492} /><Pop at={s(b, 5) + 36} style={{ left: 150, top: 170, width: 534, textAlign: "center" }}><span style={chu(66, "#7C2D12", { background: "#FFFBEB", borderRadius: 20, padding: "14px 30px" })}>1 tháng sau</span></Pop></O>
      </Phase>
      <Phase from={s(b, 6)}>
        <Dat y={day} x={140} w={1640} />
        <svg width={1920} height={860} style={{ position: "absolute" }}>{LE.map(({ v, i }, n) => { const a = s(b, 6) + 4 + ((n * 17) % 50) * 0.9; return <g key={n} transform={`translate(0 ${-nay(f, a, 11) * 620})`} opacity={muot(f, a, a + 4, 0, 1)}><Ng x={X(v)} y={day - i * 40} s={1.32} c={v === 150 ? C.acc : "#A78BFA"} /></g>; })}</svg>
        {[0, 150, 300, 500].map((v) => <O key={v} x={X(v) - 100} y={day + 14} w={200}><div style={{ textAlign: "center", font: `700 40px ${DISPLAY}`, color: v === 150 ? C.acc : v === 500 ? C.bad : C.ink3 }}>{v ? `${v}k` : "0"}</div></O>)}
        <Pop at={w(b, 6, "quanh")} style={{ left: 760, top: 200, ...chu(72) }}>Hầu hết chi<br />quanh <Acc>150k</Acc></Pop>
        <Coc at={w(b, 7, "năm")} x={X(500)} day={day} cao={300} c={C.bad} w={370}><div style={{ font: `700 38px ${FONT}` }}>trung bình</div><div style={chu(100, "#fff")}>500k</div></Coc>
        <Pop at={w(b, 7, "không")} style={{ left: 1540, top: day - 350, zIndex: 6 }}><Tich size={110} /></Pop>
        <Pop at={s(b, 8, 0.7)} style={{ left: 1150, width: 500, top: 290, textAlign: "center", ...chu(72, C.bad) }}><span>đúng, mà lừa</span></Pop>
        <Nguoi at={s(b, 8)} x={760} y={500} size={275} shirt={ROSE} look="bun" mood="worried" />
        <Bong at={s(b, 8, 0.4)} x={880} y={385} size={46} c={ROSE}>có ai đâu?</Bong>
        <Note top={858}>số minh hoạ: 50 đơn lẻ, thêm 3 đơn sỉ 5, 6 và 8 triệu</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Mean dễ bị bắt nạt: mặt bằng nghiêng, bình thông nhau, tháp tiền ---------- */
const MUC = [60, 100, 130, 190, 270];
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const ngh = swing(f, w(b, 2, "kéo"), 8, 60) * 8.5, rungDat = f > w(b, 2, "mấy") ? 0 : 0;
  const chia = muot(f, w(b, 4, "chia"), w(b, 4, "chia") + 30, 0, 1), song = f > s(b, 5) ? Math.sin((f - s(b, 5)) / 3) * 16 * Math.max(0, 1 - (f - s(b, 5)) / 60) : 0;
  const day = 690, P = 56, phinh = muot(f, w(b, 6, "phình"), w(b, 6, "phình") + 38, 0, 1), mean = 0.15 + (1.135 - 0.15) * phinh, thap = muot(f, w(b, 6, "mười"), w(b, 6, "mười") + 26, 0, 10);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Big at={0} top={125} size={100}><Swap at={0} base={<>500k ở <Acc>đâu ra</Acc>?</>} steps={[[s(b, 1), <>Từ <Acc c="#B45309">vài đơn sỉ</Acc></>]]} /></Big>
        <svg width={260} height={200} viewBox="0 0 260 200" style={{ position: "absolute", left: 830, top: 645 }}><path d="M130 0 L232 180 H28Z" fill="#78716C" /><path d="M130 0 L232 180 H150Z" fill="#1C1008" opacity={0.2} /><rect x={0} y={178} width={260} height={20} rx={8} fill="#57534E" /></svg>
        <O x={130} y={630} w={1660} t={`translateY(${rungDat}px) rotate(${ngh}deg)`} g="50% 50%">
          <div style={{ height: 34, borderRadius: 10, background: "#C2813F", boxShadow: "inset 0 -11px 0 #A8662A" }} />
          {[0, 1, 2, 3, 4, 5].map((i) => <O key={i} x={5 + i * 163} y={-172}><Nguoi at={i * 2} x={0} y={0} size={175} shirt={[SKY, EMERALD, AMBER, "#94A3B8", "#C4B5FD", ROSE, "#A8A29E"][i]} look={(["bob", "long", "curly", "short", "bun", "long", "glasses"] as const)[i]} doi={[[w(b, 2, "kéo"), "worried"]]} /></O>)}
          {[0, 1, 2].map((i) => <Roi key={i} at={s(b, 1) + 4 + i * 12} x={1010 + i * 215} y={-204} cao={560}><div style={{ position: "relative" }}><Person size={204} shirt="#B45309" look={(["bun", "bob", "long"] as const)[i]} mood="happy" /></div></Roi>)}
          {[0, 1, 2].map((i) => <Roi key={i} at={w(b, 2, "ôm") + i * 6} x={1030 + i * 215} y={-330} cao={210}><Thung size={164} nhan={["5 triệu", "6 triệu", "8 triệu"][i]} /></Roi>)}
        </O>
        <Pop at={w(b, 2, "kéo") + 6} style={{ left: 150, top: 742, ...chu(64, C.bad) }}>lệch cả mặt bằng</Pop>
        <Note at={s(b, 1)} left={1420} top={858}>đơn sỉ: số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Title at={s(b, 3)} top={118} size={84}><Swap at={s(b, 3)} base={<>Chỗ hay nhầm</>} steps={[[s(b, 5), <>Mean <Acc c={C.bad}>dễ bị bắt nạt</Acc> lắm</>], [w(b, 4, "cộng"), <><Acc>Mean</Acc>: cộng hết, chia đều</>], [s(b, 4), <>“Trung bình” là <Acc>mean</Acc></>]]} /></Title>
        {MUC.map((m, i) => { const h = (m + (150 - m) * chia) * 1.55 + song * Math.cos(i * 1.3), k = muot(f, s(b, 3) + 4 + i * 4, s(b, 3) + 24 + i * 4, 0, 1); return <O key={i} x={150 + i * 250} y={270}><Pop at={s(b, 3) + i * 3} kieu="moc" style={{ position: "relative" }}><div style={{ position: "relative", width: 170, height: 500 }}><div style={{ position: "absolute", left: 10, right: 10, bottom: 10, height: h * k, background: C.acc, borderRadius: "4px 4px 22px 22px" }} /><div style={{ position: "absolute", left: 10, right: 10, bottom: 10 + h * k - 12, height: 12, background: "#A78BFA", borderRadius: 6 }} /><div style={{ position: "absolute", inset: 0, border: "10px solid #A8A29E", borderTop: 0, borderRadius: "0 0 32px 32px" }} /><div style={{ position: "absolute", left: 24, top: 20, bottom: 40, width: 12, borderRadius: 6, background: "#fff", opacity: 0.45 }} /></div></Pop>
          {i < 4 && <div style={{ position: "absolute", left: 160, top: 420, width: 100, height: 44, zIndex: 3, background: "#A8A29E", opacity: muot(f, s(b, 3) + 10, s(b, 3) + 20, 0, 1) }}><div style={{ position: "absolute", left: -12, right: -12, top: 9, bottom: 9, background: C.acc, transform: `scaleX(${muot(f, w(b, 4, "cộng"), w(b, 4, "cộng") + 14, 0, 1)})` }} /></div>}
          <div style={{ position: "absolute", left: 0, width: 170, bottom: -58, textAlign: "center", ...chu(44, C.ink2), opacity: k }}>{Math.round(m + (150 - m) * chia)}k</div></O>; })}
        {f >= w(b, 4, "chia") + 20 && <div style={{ position: "absolute", left: 120, top: 270 + 490 - 150 * 1.55 - 4, width: 1240 * muot(f, w(b, 4, "chia") + 20, w(b, 4, "chia") + 40, 0, 1), borderTop: `8px dashed ${C.bad}`, zIndex: 5 }} />}
        <Khi den={s(b, 5) - 6}><Pop at={w(b, 4, "chia") + 26} style={{ left: 1390, top: 450, ...chu(64, C.bad) }}><div style={{ opacity: muot(f, s(b, 5) - 14, s(b, 5) - 6, 1, 0) }}>mean<br /><span style={{ fontSize: 130 }}>150k</span></div></Pop></Khi>
        <Di a={s(b, 5) - 2} b={s(b, 5) + 14} x0={1980} y0={330} x1={1330} y1={330}><Person size={510} shirt="#B45309" beard mood="happy" /></Di>
        <Note at={s(b, 3)} left={160} top={858}>số minh hoạ · mực nước vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={s(b, 6)}>
        <Dat y={day} x={120} w={1690} />
        {Array.from({ length: 10 }, (_, i) => { const si = i === 9, x = 130 + i * 168, at = si ? w(b, 6, "một") : w(b, 6, "chín") + i * 3 - 30; return <React.Fragment key={i}>
          <Nguoi at={at} x={x} y={day + 10} size={140} shirt={si ? "#B45309" : [SKY, EMERALD, AMBER, "#94A3B8", "#C4B5FD", ROSE, "#A8A29E", SKY, EMERALD][i]} beard={si} look={si ? undefined : (["bob", "long", "curly", "short", "bun", "long", "glasses", "short", "bun"] as const)[i]} mood={si ? "happy" : "neutral"} doi={si ? [] : [[s(b, 7), "blank"]]} />
          {si ? <O x={x + 10} y={day - thap * P}><Tien w={120} h={Math.max(0, thap * P)} /></O> : <O x={x + 10} y={day - 0.15 * P} o={muot(f, at, at + 8, 0, 1)}><Tien w={120} h={0.15 * P} /></O>}
          {!si && <Pop at={at + 6} style={{ left: x, top: day - 74, width: 140, textAlign: "center", font: `700 38px ${DISPLAY}`, color: C.ink2 }}><span style={{ opacity: muot(f, w(b, 6, "phình") - 6, w(b, 6, "phình") + 4, 1, 0) }}>150k</span></Pop>}
        </React.Fragment>; })}
        <Pop at={w(b, 6, "mười") + 22} style={{ left: 1300, width: 330, top: 128, textAlign: "right", ...chu(70, "#15803D") }}>10 triệu</Pop>
        <div style={{ position: "absolute", left: 120, top: 0, width: 1690, borderTop: `8px dashed ${C.bad}`, transform: `translateY(${day - mean * P - 4}px)`, opacity: muot(f, w(b, 6, "phình") - 12, w(b, 6, "phình"), 0, 1), zIndex: 3 }} />
        <Pop at={w(b, 6, "phình") - 8} style={{ left: 150, top: 150, ...chu(56, C.bad) }}>mean của 10 đơn<br /><span style={{ fontSize: 170, fontVariantNumeric: "tabular-nums" }}>{(Math.round(mean * 1000) * 1000).toLocaleString("vi-VN")}đ</span></Pop>
        <Pop at={s(b, 7)} style={{ left: 130, top: 470, width: 1490, zIndex: 4 }} kieu="cuon"><div style={chu(62, C.ink, { textAlign: "center" })}><Acc>9/10 khách</Acc> chẳng dính gì tới số này</div><svg width={1490} height={44}><path d="M8 40 V20 Q8 8 24 8 H1466 Q1482 8 1482 20 V40" fill="none" stroke={C.acc} strokeWidth={8} strokeLinecap="round" /></svg></Pop>
        <Dau at={w(b, 8, "đại")} x={950} y={300} size={72} goc={-7}>đại diện cả tệp?</Dau>
        <Note at={s(b, 6)} top={858}>chồng tiền vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Median: la bàn, hàng người, máy phát hiện nói dối ---------- */
const LaBan: React.FC<{ size: number; goc: number }> = ({ size, goc }) => <svg width={size} height={size} viewBox="0 0 400 400" style={{ overflow: "visible" }}><ellipse cx={200} cy={392} rx={150} ry={12} fill="#1C1008" opacity={0.12} /><rect x={176} y={-14} width={48} height={40} rx={14} fill="none" stroke="#B45309" strokeWidth={14} /><circle cx={200} cy={206} r={184} fill="#D97706" /><path d="M200 22 A184 184 0 0 1 200 390 A210 184 0 0 0 200 22Z" fill="#1C1008" opacity={0.16} /><circle cx={200} cy={206} r={152} fill="#FFFBEB" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M200 ${64} V${i % 6 ? 76 : 88}`} stroke="#78716C" strokeWidth={i % 6 ? 4 : 8} strokeLinecap="round" transform={`rotate(${i * 15} 200 206)`} />)}<text x={200} y={122} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }} fill={C.ok}>giữa</text><g transform={`rotate(${goc} 200 206)`}><path d="M200 136 L224 206 H176Z" fill={C.bad} /><path d="M200 136 L224 206 H200Z" fill="#1C1008" opacity={0.18} /><path d="M200 314 L224 206 H176Z" fill="#94A3B8" /><path d="M200 314 L224 206 H200Z" fill="#1C1008" opacity={0.18} /></g><circle cx={200} cy={206} r={15} fill="#44403C" /><path d="M88 150 Q110 90 170 74" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} /></svg>;
/** [tiền (nghìn), chỗ đứng lúc đầu]: đã xếp theo thứ tự sau khi sắp */
const HANG: [number, number][] = [[90, 6], [110, 2], [120, 9], [130, 0], [140, 7], [150, 3], [160, 10], [170, 1], [180, 5], [200, 8], [10000, 4]];
const LK = ["short", "bob", "long", "glasses", "bun", "curly"] as const, AO = [SKY, AMBER, EMERALD, "#94A3B8", ROSE, "#C4B5FD"];
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const goc = -60 * Math.exp(-f / 24) * Math.cos(f / 6), to = muot(f, w(b, 1, "hay"), w(b, 1, "trăm") + 6, 10, 100);
  const giua = muot(f, w(b, 3, "chính"), w(b, 3, "chính") + 12, 0, 1), day = 690;
  const tram = muot(f, s(b, 4, 0.4), s(b, 4, 1.4), 0, 1);
  const net = (noi: boolean) => Array.from({ length: 130 }, (_, i) => { const t = f - (129 - i) * 0.55, dc = noi && t > s(b, 8) ? Math.min(1, (t - s(b, 8)) / 12) : 0; const y = 60 + Math.sin(t * 0.32) * 5 + dc * (Math.sin(t * 1.15) * 30 + Math.sin(t * 2.1) * 18); return `${i ? "L" : "M"}${10 + i * 4.8} ${y.toFixed(1)}`; }).join("");
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} kieu="roi" style={{ left: 170, top: 170 }}><LaBan size={620} goc={goc} /></Pop>
        {f < s(b, 1) - 1 && <O x={900} y={300} o={muot(f, s(b, 1) - 10, s(b, 1) - 2, 1, 0)}><Pop at={w(b, 0, "mê")} style={{ position: "relative", ...chu(210, C.ok) }}>median</Pop><Pop at={w(b, 0, "trung")} style={{ position: "relative", ...chu(110, C.ink) }}>trung vị</Pop></O>}
        <Nguoi at={s(b, 1)} x={940} y={400} size={420} shirt="#B45309" beard doi={[[w(b, 1, "trăm"), "happy"]]} />
        <O x={1430} y={820 - to * 5.6}>{f >= s(b, 1) && <div style={{ opacity: muot(f, w(b, 1, "mười") - 4, w(b, 1, "mười") + 6, 0, 1) }}><Tien w={250} h={to * 5.6} /></div>}</O>
        <Pop at={w(b, 1, "mười")} style={{ left: 1300, width: 510, top: 0, textAlign: "center", ...chu(76, "#15803D") }}><div style={{ transform: `translateY(${820 - to * 5.6 - 100}px)` }}>{Math.round(to)} triệu</div></Pop>
        <Pop at={w(b, 1, "mười") + 12} style={{ left: 860, top: 200, ...chu(58, C.ok) }}>kim vẫn đứng yên</Pop>
        <Pop at={s(b, 1)} kieu="quet" style={{ left: 880, top: 820 }}><div style={{ width: 920, height: 6, background: "#A8A29E", borderRadius: 4 }} /></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 6) - 2}>
        <O x={100} y={122} w={1500}><div style={{ textAlign: "center", ...chu(72) }}><Swap at={s(b, 2)} base={<>Chỉ hỏi <Acc c={C.ok}>một câu</Acc>:</>} steps={[[s(b, 5), <>Median ở shop này: <Acc c={C.ok}>150k</Acc></>], [s(b, 4), <><Acc c="#B45309">Ông ngoại lai</Acc> to mấy cũng vậy</>], [w(b, 3, "người"), <>ai đứng <Acc c={C.ok}>chính giữa</Acc>?</>], [s(b, 3), <>xếp từ thấp lên cao,</>]]} /></div></O>
        <div style={{ position: "absolute", left: 130 + 5 * 150, top: 230, width: 150, height: 600, background: `linear-gradient(180deg, rgba(16,185,129,0) 0%, rgba(16,185,129,.26) 60%)`, borderRadius: 24, opacity: giua, transform: `scaleX(${0.6 + 0.4 * giua})` }} />
        <Dat y={day} x={110} w={1700} />
        {HANG.map(([v, d], i) => { const xep = muot(f, w(b, 3, "xếp") + i * 3, w(b, 3, "xếp") + i * 3 + 26, 0, 1), x = 130 + (d + (i - d) * xep) * 150, nh = Math.sin(xep * Math.PI) * (i % 2 ? 26 : -18), mid = i === 5, si = i === 10, h = si ? 690 : v * 1.3, at = s(b, 2) + d * 2; return <O key={i} x={0} y={0} t={`translate(${x}px, ${nh}px)`} o={1 - (mid ? 0 : 0.35 * giua * (si ? 0 : 1))}>
          <Pop at={at} kieu="moc" style={{ left: 0, top: 0, width: 150, height: day }}><div style={{ position: "absolute", left: 25, bottom: 0 }}>{mid && giua > 0 ? <div style={{ position: "relative" }}><Tien w={100} h={h} /><div style={{ position: "absolute", inset: 0, opacity: giua, background: C.ok, borderRadius: 6 }} /></div> : si ? <Tien w={100} h={h} c="#D97706" c2="#B45309" /> : <Tien w={100} h={h} />}</div></Pop>
          {si ? <><div style={{ position: "absolute", left: 75, top: 520, ...chu(64, "#fff"), transform: "translate(-50%,-50%) rotate(-90deg)", opacity: muot(f, at + 8, at + 16, 0, 1) * (1 - tram) }}>10 triệu</div><div style={{ position: "absolute", left: 75, top: 520 - 60 * tram, ...chu(72, "#fff"), transform: "translate(-50%,-50%) rotate(-90deg)", opacity: tram }}>100 triệu</div></> : <Pop at={at + 6} style={{ left: -20, width: 190, top: day - h - 56, textAlign: "center", ...chu(42, mid ? pha(f, w(b, 3, "chính"), C.ink2, C.ok) : C.ink2) }}><span style={{ opacity: 1 - Math.pow(Math.sin(xep * Math.PI), 0.5) }}>{v}k</span></Pop>}
          <O x={0} y={0}><Nguoi at={at} x={5} y={day + 8} size={140} shirt={si ? "#B45309" : AO[i % 6]} beard={si} look={si ? undefined : LK[(i * 5) % 6]} doi={mid ? [[w(b, 3, "chính") + 6, "happy"]] : []} /></O></O>; })}
        <Coc at={s(b, 5) + 6} x={130 + 5 * 150 + 75} day={day - 150 * 1.3 - 64} cao={190} c={C.ok} w={330}><div style={chu(100, "#fff")}>150k</div></Coc>
        <Note at={s(b, 2)} top={858}>số minh hoạ · cột vẽ đúng tỷ lệ, cột 10 triệu cao vượt màn hình</Note>
      </Phase>
      <Phase from={s(b, 6)}>
        {([["Mean", "tổng chia đều", "500k", C.bad, 6, 110], ["Median", "người ở giữa", "150k", C.ok, 7, 1000]] as const).map(([t, d, v, c, n, x], i) => <React.Fragment key={t}>
          <Nguoi at={s(b, n)} x={x + 20} y={260} size={370} shirt={i ? EMERALD : C.ink2} look={i ? "long" : "glasses"} tie={!i} doi={[[s(b, 8), i ? "happy" : "worried"]]} />
          <Pop at={s(b, n) + 4} style={{ left: x + 420, top: 300, ...chu(92, c) }}>{t}<div style={{ font: `700 44px/1.3 ${FONT}`, color: C.ink2, letterSpacing: "-.01em" }}>{d}</div><div style={{ fontSize: 120, color: C.ink, lineHeight: 1.15 }}>{v}</div></Pop>
          <Pop at={s(b, n) + 8} kieu="cuon" style={{ left: x, top: 628 }}><svg width={810} height={210} viewBox="0 0 810 210"><rect x={0} y={0} width={810} height={196} rx={24} fill="#57534E" /><rect x={0} y={170} width={810} height={26} rx={13} fill="#1C1008" opacity={0.25} /><rect x={24} y={24} width={650} height={128} rx={10} fill="#FFFBEB" />{Array.from({ length: 12 }, (_, j) => <path key={j} d={`M${50 + ((j * 54 - f * 8.7 * 0.55 * 0) % 648)} 24 V152`} stroke="#E7D8B5" strokeWidth={3} />)}<g transform="translate(24 28)"><path d={net(!i)} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" /></g><circle cx={742} cy={88} r={38} fill={pha(f, s(b, 8) + 4, "#A8A29E", c)} /><path d="M722 76 Q728 60 746 58" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} /></svg></Pop>
        </React.Fragment>)}
        <Title at={s(b, 6)} top={120} size={72}><Swap at={s(b, 6)} base="Ai đang kể thật?" steps={[[s(b, 8), <>Dữ liệu lệch: <Acc c={C.ok}>median nói thật</Acc></>]]} /></Title>
        <Note at={s(b, 6)} top={858}>máy đo nói dối: hình ví von</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Cân mean với median; tên lửa phần trăm ---------- */
const QuaCan: React.FC<{ c: string; ten: string; so: React.ReactNode }> = ({ c, ten, so }) => <div style={{ position: "relative", width: 230, height: 200 }}><svg width={230} height={200} viewBox="0 0 230 200"><path d="M92 40 a23 23 0 1 1 46 0" fill="none" stroke={c} strokeWidth={14} /><path d="M46 44 H184 L222 186 Q224 198 210 198 H20 Q6 198 8 186Z" fill={c} /><path d="M160 44 H184 L222 186 Q224 198 210 198 H180Z" fill="#1C1008" opacity={0.18} /><path d="M58 58 L36 150" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 62, textAlign: "center", color: "#fff", font: `700 40px/1 ${FONT}` }}>{ten}<div style={chu(66, "#fff")}>{so}</div></div></div>;
const TenLua: React.FC<{ lua: number }> = ({ lua }) => { const f = useCurrentFrame(); return <svg width={300} height={560} viewBox="0 0 300 560" style={{ overflow: "visible" }}><g opacity={lua}><path d={`M110 420 Q150 ${640 + Math.sin(f / 1.7) * 26} 190 420Z`} fill="#F59E0B" /><path d={`M126 420 Q150 ${560 + Math.cos(f / 1.4) * 18} 174 420Z`} fill="#FEF08A" /></g><path d="M80 260 L20 380 V430 L90 390Z M220 260 L280 380 V430 L210 390Z" fill="#DC2626" /><path d="M150 0 C220 70 232 180 222 400 H78 C68 180 80 70 150 0Z" fill="#F5F5F4" /><path d="M150 0 C220 70 232 180 222 400 H176 C190 200 186 80 150 0Z" fill="#1C1008" opacity={0.14} /><path d="M150 0 C184 34 204 76 214 126 H86 C96 76 116 34 150 0Z" fill="#DC2626" /><circle cx={150} cy={196} r={40} fill="#57534E" /><circle cx={150} cy={196} r={29} fill="#7DD3FC" /><path d="M134 190 Q138 178 150 176" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" /><rect x={100} y={396} width={100} height={26} rx={8} fill="#57534E" /></svg>; };
const Lenh: React.FC<{ at: number; x: number; goc: number; ten: React.ReactNode; tenAt: number }> = ({ at, x, goc, ten, tenAt }) => <Pop at={at} kieu="roi" style={{ left: x, top: 130 }}><div style={{ transform: `rotate(${goc}deg)`, width: 640, height: 690, background: "#F5E6C4", border: "4px solid #D8BE86", borderRadius: 10, boxSizing: "border-box", textAlign: "center", paddingTop: 30, boxShadow: "0 18px 40px -18px rgba(0,0,0,.4)", position: "relative" }}><div style={{ position: "absolute", left: 302, top: -14, width: 34, height: 34, borderRadius: 20, background: C.bad, boxShadow: "inset -7px -7px 0 rgba(28,16,8,.22)" }} /><div style={chu(76, "#7C2D12")}>Kẻ nói dối</div><div style={{ margin: "22px auto 10px" }}><Icon name="mask" size={320} color={C.acc} /></div><Pop at={tenAt} style={{ position: "relative", ...chu(70, C.ink, { lineHeight: 1.1 }) }}>{ten}</Pop></div></Pop>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), lech = w(b, 4, "lệch"), keo = w(b, 5, "ông");
  const ng = f < s(b, 2) ? -swing(f, s(b, 1), 9, 70) * 0.9 : f < lech ? -0.9 + 0.86 * swing(f, w(b, 2, "mê"), 8, 60) : -0.04 - 0.9 * swing(f, lech + 6, 7, 60) - (f > keo ? Math.sin((f - keo) / 7) * 0.05 * muot(f, keo, keo + 10, 0, 1) : 0);
  const a = ng * 11 * Math.PI / 180, px = 960 - Math.cos(a) * 456, py = 340 - Math.sin(a) * 456 + 236;
  const len = muot(f, s(b, 10), s(b, 10) + 30, 0, 1), roi = f >= s(b, 11, 0.9) ? 1 - nay(f, s(b, 11, 0.9), 16) : 0, ty = 250 - 420 * (1 - Math.pow(1 - len, 2)) * (1 - roi) * 0.6;
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Title at={0} top={112} size={72}><Swap at={0} base={<>Mẹo <Acc>dùng được ngay</Acc></>} steps={[[w(b, 5, "có"), <><Acc c={C.bad}>Ông ngoại lai</Acc> đang kéo</>], [lech, <><Acc c={C.bad}>Lệch xa</Acc>: còi báo động</>], [s(b, 3), <>Sát nhau: <Acc c={C.ok}>dữ liệu cân</Acc></>], [s(b, 2), <>Đặt cạnh <Acc>median</Acc></>], [s(b, 1), <>Đừng nhìn mean <Acc c={C.bad}>một mình</Acc></>]]} /></Title>
        <O x={360} y={270}><CanDia w={1200} nghieng={ng} trai={<Pop at={s(b, 1) - 6} kieu="roi" style={{ position: "relative" }}><QuaCan c={C.acc} ten="mean" so={<Tan moc={[s(b, 3), lech + 4]}>{["?", "480k", "1 triệu"]}</Tan>} /></Pop>} phai={<Pop at={w(b, 2, "mê")} kieu="roi" style={{ position: "relative" }}><QuaCan c={EMERALD} ten="median" so={<Tan moc={[s(b, 3), lech + 4]}>{["?", "470k", "150k"]}</Tan>} /></Pop>} /></O>
        {f >= w(b, 4, "còi") - 2 && <Pop at={w(b, 4, "còi") - 2} kieu="roi" style={{ left: 875, top: 196, zIndex: 5 }}><Lac at={w(b, 4, "còi") + 8} goc={5} dai={60}><Coi size={170} sang f={f} /></Lac></Pop>}
        {f >= keo && <svg width={1920} height={860} style={{ position: "absolute", opacity: muot(f, keo, keo + 8, 0, 1), zIndex: 6 }}><path d={`M${px - 90} ${py + 12} Q${px - 170} ${py + 60} 262 742`} fill="none" stroke="#92400E" strokeWidth={12} strokeLinecap="round" /></svg>}
        <Nguoi at={keo - 4} x={104} y={560} size={280} shirt="#B45309" beard mood="happy" />
        <Note at={s(b, 3)} top={858}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 9) - 2}>
        <Lenh at={s(b, 6)} x={220} goc={-3} ten="Trung bình" tenAt={s(b, 6) + 8} />
        <Lenh at={s(b, 7)} x={1050} goc={2.5} ten={<><Acc>Phần trăm</Acc><br />trên nền nhỏ</>} tenAt={s(b, 8)} />
      </Phase>
      <Phase from={s(b, 9)}>
        <Dat y={775} x={110} w={1700} />
        <Roi at={w(b, 9, "một")} x={150} y={615}><Thung size={200} nhan="đơn 1" /></Roi>
        {[0, 1, 2, 3].map((i) => <Roi key={i} at={w(b, 9, "bốn") + i * 5} x={510 + (i % 2) * 220} y={615 - Math.floor(i / 2) * 142}><div style={{ position: "relative" }}><Thung size={200} nhan={`đơn ${i + 1}`} c={i ? "#D9A066" : undefined} />{i > 0 && <div style={{ position: "absolute", inset: "22px -4px -4px", border: `9px solid ${C.ok}`, borderRadius: 14, opacity: muot(f, w(b, 11, "thêm") + i * 5, w(b, 11, "thêm") + i * 5 + 10, 0, 1) }} />}</div></Roi>)}
        <Pop at={w(b, 9, "một")} style={{ left: 100, width: 300, top: 790, textAlign: "center", font: `700 42px ${FONT}`, color: C.ink2 }}>tháng trước</Pop><Pop at={w(b, 9, "bốn")} style={{ left: 510, width: 420, top: 790, textAlign: "center", font: `700 42px ${FONT}`, color: C.ink2 }}>tháng này</Pop>
        <Pop at={s(b, 9) + 6} kieu="moc" style={{ left: 1420, top: 0 }}><div style={{ transform: `translateY(${345 + (ty - 250)}px)` }}><TenLua lua={len > 0 ? muot(f, s(b, 10) - 2, s(b, 10) + 8, 0, 1) * muot(f, s(b, 11, 0.5), s(b, 11, 1), 1, 0) : 0} /></div></Pop>
        <Pop at={w(b, 10, "ba") - 4} style={{ left: 130, top: 150, ...chu(230, C.bad), zIndex: 5 }}><div style={{ opacity: 1 - 0.7 * muot(f, w(b, 11, "thêm") - 6, w(b, 11, "thêm") + 8, 0, 1) }}>+<Dem at={w(b, 10, "ba") - 4} toi={300} dai={22} />%</div></Pop>
        <Pop at={w(b, 11, "thêm")} style={{ left: 990, top: 520, ...chu(88, C.ok), zIndex: 5 }}>thêm đúng<br />3 cái đơn</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Số tuyệt đối đứng sau; nghịch lý Simpson ---------- */
/** thùng sơn; day = mức sơn 0..1 */
const XoSon: React.FC<{ size?: number; c: string; day?: number }> = ({ size = 240, c, day = 1 }) => <svg width={size} height={size} viewBox="0 0 240 240" style={{ overflow: "visible" }}><path d="M26 54 Q120 -60 214 54" fill="none" stroke="#78716C" strokeWidth={8} /><path d="M20 50 H220 L204 222 Q202 236 188 236 H52 Q38 236 36 222Z" fill="#D6D3D1" /><path d="M34 110 H206 L198 200 H42Z" fill={c} /><path d="M176 50 H220 L204 222 Q202 236 188 236 H160Z" fill="#1C1008" opacity={0.15} /><path d="M46 70 L56 210" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.55} /><ellipse cx={120} cy={50} rx={100} ry={21} fill="#A8A29E" /><ellipse cx={120} cy={51} rx={88 * Math.max(0.2, day)} ry={16 * Math.max(0.2, day)} fill={day > 0.05 ? c : "#78716C"} /></svg>;
/** kẹp bẫy: khep 0 mở → 1 sập */
const Bay: React.FC<{ khep: number }> = ({ khep }) => { const r = 78 * (1 - khep) + 4; const Ham = ({ s: sg }: { s: number }) => <g transform={`rotate(${sg * r} 300 330)`}><path d="M60 330 A240 240 0 0 1 540 330" fill="none" stroke="#78716C" strokeWidth={26} />{Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (Math.PI * (i + 1)) / 10; return <path key={i} d="M-16 0 L0 40 L16 0Z" fill="#A8A29E" transform={`translate(${300 + Math.cos(a) * 230} ${330 + Math.sin(a) * 230}) rotate(${(a * 180) / Math.PI + 90})`} />; })}</g>; return <svg width={600} height={420} viewBox="0 0 600 420" style={{ overflow: "visible" }}><g transform={`translate(0 330) scale(1 ${0.28 + 0.72 * khep}) translate(0 -330)`}><Ham s={0} /></g><g transform={`translate(0 330) scale(1 ${-0.28 + 1.2 * khep}) translate(0 -330)`}><Ham s={0} /></g><rect x={30} y={318} width={540} height={36} rx={16} fill="#57534E" /><rect x={30} y={318} width={540} height={11} rx={5} fill="#fff" opacity={0.25} /><circle cx={60} cy={336} r={24} fill="#44403C" /><circle cx={540} cy={336} r={24} fill="#44403C" /></svg>; };
const SIM = [["Khách mới", 10, "10/100", 8, "4/50"], ["Khách cũ", 60, "30/50", 56, "140/250"], ["Gộp chung", 40 / 1.5, "40/150", 48, "144/300"]] as const;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame();
  const nga = nay(f, w(b, 0, "tuyệt") - 4, 14), khep = f < s(b, 3) - 6 ? 0 : 1 - nay(f, s(b, 3) - 6, 10), P = 7.6, day = 770;
  const rot = muot(f, s(b, 8, 2), s(b, 8, 2.7), 0, 1), chay = Math.min(muot(f, s(b, 8, 2.5), s(b, 8, 2.8), 0, 1), muot(f, s(b, 8, 4), s(b, 8, 4.3), 1, 0)), can = muot(f, s(b, 8, 2.6), s(b, 8, 4.2), 0, 1), tra = rot * muot(f, s(b, 8, 4.3), s(b, 8, 4.9), 1, 0);
  const gon = muot(f, s(b, 5) + 2, s(b, 5) + 24, 0, 1), tron = muot(f, s(b, 8, 3), s(b, 8, 4.6), 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Dat y={800} x={110} w={1700} />
        {[0, 1, 2].map((i) => <O key={i} x={600 + i * 380} y={552} o={muot(f, w(b, 0, "tuyệt") - 12, w(b, 0, "tuyệt") - 4, 0, 1)}><Thung size={310} nhan="+1 đơn" /></O>)}
        <O x={330} y={150} z={3} o={muot(1 - nga, 0.75, 1, 1, 0)} t={`perspective(1800px) rotateX(${(1 - nga) * 86}deg)`} g="50% 100%"><div style={{ position: "relative" }}><div style={{ width: 1260, height: 646, borderRadius: 30, background: C.bad, boxShadow: "inset 0 -26px 0 rgba(28,16,8,.16), inset -90px 0 0 rgba(28,16,8,.08)", display: "grid", placeItems: "center", ...chu(330, "#fff") }}>+300%</div></div></O>
        <Nguoi at={s(b, 0, 0.8)} x={110} y={460} size={340} shirt={SKY} look="glasses" mood="neutral" />
        <Bong at={w(b, 1, "tăng")} x={330} y={180} size={62} c={SKY}>Tăng bao nhiêu đơn?</Bong>
        <Bong at={w(b, 1, "trên")} x={840} y={340} size={62} c={SKY} duoi="khong">Trên bao nhiêu khách?</Bong>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Pop at={s(b, 2)} kieu="roi" style={{ left: 660, top: 350 }}><div style={{ transform: "scale(1.6)", transformOrigin: "50% 100%" }}><Bay khep={khep} /></div></Pop>
        <Pop at={s(b, 2) + 12} kieu="roi" style={{ left: 820, top: 350, zIndex: 2 }}><div style={{ opacity: 1 - khep }}><Icon name="sheet" size={290} /></div></Pop>
        <div style={{ opacity: muot(f, s(b, 3) - 10, s(b, 3) - 2, 1, 0) }}><Title at={s(b, 2)} top={118} size={84}>Cái bẫy cuối, <Acc>tinh vi nhất</Acc></Title></div>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 560, textAlign: "center", zIndex: 6 }}><span style={chu(124, C.bad, { background: "#fff", borderRadius: 30, padding: "14px 46px 22px", boxShadow: "0 18px 50px -20px rgba(0,0,0,.45)" })}>Nghịch lý Simpson</span></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 8) - 2}>
        <Title at={s(b, 4)} top={118} size={76}><Swap at={s(b, 4)} base={<>Hai kênh quảng cáo, <Acc c="#0369A1">ai chốt tốt hơn</Acc>?</>} steps={[[w(b, 7, "gộp"), <>Gộp lại, <Acc c={C.bad}>A bỗng thua</Acc></>], [s(b, 6), <><Acc c="#0369A1">A thắng</Acc> cả hai nhóm</>]]} /></Title>
        <Dat y={day} x={110} w={1700} />
        {SIM.map(([g, a, ta, c, tc], i) => { const at = i === 0 ? w(b, 5, "mới") - 14 : i === 1 ? w(b, 5, "cũ") - 14 : w(b, 7, "gộp") - 4, x = 140 + i * 580, thang = i < 2; return <React.Fragment key={g}>
          {i === 2 && <Pop at={at - 6} kieu="cuon" style={{ left: x - 28, top: 240, width: 560, height: 610 }}><div style={{ height: "100%", background: "#FEF2F2", borderRadius: 30 }} /></Pop>}
          <Cot at={at} x={x} day={day} w={220} h={a * P} c={SKY} so={`${Math.round(a)}%`} size={72} /><Cot at={at + 5} x={x + 270} day={day} w={220} h={c * P} c={AMBER} so={`${c}%`} size={72} />
          {[ta, tc].map((t, j) => <O key={t} x={x + j * 270} y={day - 58} w={220} o={muot(f, at + 14, at + 22, 0, 1)}><div style={{ textAlign: "center", font: `700 38px ${FONT}`, color: "#fff", textShadow: "0 1px 0 rgba(28,16,8,.3)" }}>{t}</div></O>)}
          <Pop at={at} style={{ left: x - 20, top: day + 14, width: 530, textAlign: "center", ...chu(46, C.ink2) }}>{g}</Pop>
          <Pop at={(i === 2 ? w(b, 7, "thua") : at + 18)} kieu="roi" style={{ left: thang ? x + 199 : x + 215, top: thang ? day - a * P - 100 : day - 26.7 * P - 170, zIndex: 4 }}>{thang ? <Tich size={96} /> : null}</Pop></React.Fragment>; })}
        {[["Kênh A", "#0369A1", SKY, 0], ["Kênh B", "#B45309", AMBER, 1]].map(([t, c, m, i]) => <Pop key={t as string} at={w(b, 4, "hai") + (i as number) * 6} style={{ left: 0, top: 0, zIndex: 3 }}><div style={{ transformOrigin: "0 0", transform: `translate(${150 + (90 + (i as number) * 510) * (1 - gon)}px, ${240 + (i as number) * 84 * gon + 200 * (1 - gon)}px) scale(${1 + 1 * (1 - gon)})`, display: "flex", alignItems: "center", gap: 18, ...chu(56, c as string) }}><span style={{ width: 56, height: 56, borderRadius: 14, background: m as string, boxShadow: "inset -12px 0 0 rgba(28,16,8,.14)" }} />{t}</div></Pop>)}
        <Dau at={w(b, 7, "thua")} x={1290} y={420} size={76} goc={-8}>A thua?</Dau>
        <Note at={s(b, 4)} top={858}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={s(b, 8)}>
        <Title at={s(b, 8)} top={118} size={76}><Swap at={s(b, 8)} base={<>Số gộp <Acc>giấu mất tỷ trọng</Acc></>} steps={[[w(b, 8, "chẳng"), <>Xô nào <Acc>màu gì</Acc>?</>]]} /></Title>
        <Dat y={830} x={110} w={1700} />
        {[0, 1].map((i) => { const h = [1, 0.52][i]; return <svg key={i} width={1920} height={860} style={{ position: "absolute", opacity: chay, zIndex: 2 }}><path d={i ? "M1188 372 Q1090 372 1060 520 V640" : "M732 372 Q830 372 860 520 V640"} fill="none" stroke={i ? "#FACC15" : "#0284C7"} strokeWidth={46 * (i ? h + 0.2 : 1)} strokeLinecap="round" /></svg>; })}
        {([["#0284C7", 380, 330, 1, 78], ["#FACC15", 1270, 330, -1, -78]] as const).map(([c, x, y, sg, g], i) => <Pop key={i} at={s(b, 8, 0.3) + i * 8} kieu="roi" style={{ left: x, top: 0, zIndex: 3 }}><div style={{ transform: `translate(${sg * 130 * tra}px, ${y + 220 - 280 * tra}px) rotate(${g * tra}deg)` }}><XoSon size={280} c={c} day={1 - rot} /></div></Pop>)}
        <Pop at={s(b, 8, 0.8)} kieu="moc" style={{ left: 700, top: 500, zIndex: 4 }}><div style={{ position: "relative", width: 520, height: 330, border: "14px solid #A8A29E", borderTop: 0, borderRadius: "0 0 60px 60px", boxSizing: "border-box", overflow: "hidden", background: "rgba(255,255,255,.55)" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 250 * can, background: "#0284C7" }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 250 * can, background: "linear-gradient(90deg,#0284C7 38%,#FACC15 62%)", opacity: 1 - tron }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 250 * can, background: "#5F9E57", opacity: tron }} />{can > 0.02 && <div style={{ position: "absolute", left: 0, right: 0, bottom: 250 * can - 14, height: 14, background: "#fff", opacity: 0.35 }} />}</div></Pop>
        <Pop at={w(b, 8, "chẳng")} style={{ left: 700, width: 520, top: 560, textAlign: "center", zIndex: 6, ...chu(220, "#fff") }}>?</Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Máy ép: nhiều lớp thành một con số phẳng; ảnh chụp từ trên cao ---------- */
const LOP: [string, string][] = [["khách lẻ", SKY], ["khách sỉ", "#B45309"], ["khách mới", EMERALD], ["khách cũ", ROSE], ["từng kênh", AMBER]];
/** 53 đơn: chỗ đứng ngẫu nhiên trong ảnh, và chỗ đứng trong biểu đồ phân phối */
const NG53 = [...LE.map((x) => ({ ...x, si: false })), { v: 5000, i: 0, si: true }, { v: 6000, i: 0, si: true }, { v: 8000, i: 0, si: true }].map((x, n) => { const o = (n * 23) % 54, h1 = (n * 37) % 17 / 17 - 0.5, h2 = (n * 29) % 13 / 13 - 0.5; return { ...x, rx: 382 + (o % 9) * 144 + h1 * 92, ry: 226 + Math.floor(o / 9) * 86 + h2 * 56, xoay: (n * 67) % 360, dx: x.si ? 1130 + (x.v - 5000) * 0.17 : 260 + (x.v - 100) * 5.4, dy: 760 - x.i * 42 }; });
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame();
  const ep = muot(f, w(b, 1, "co"), w(b, 1, "phẳng"), 0, 1), nhac = muot(f, w(b, 1, "phẳng") + 8, w(b, 1, "phẳng") + 30, 0, 1), H = 84 - 72 * ep, tong = H * 5, may = 640 - tong - 237 * nhac - muot(f, w(b, 1, "co") - 16, w(b, 1, "co") + 2, 60, 0);
  const chop = f < s(b, 4, 1.2) ? 0 : muot(f, s(b, 4, 1.2) + 6, s(b, 4, 1.2) + 20, 1, 0) * muot(f, s(b, 4, 1.2), s(b, 4, 1.2) + 6, 0, 1), mau = muot(f, w(b, 8, "cho"), w(b, 8, "cho") + 14, 0, 1), xe = (n: number) => muot(f, w(b, 8, "cho") + (n % 13), w(b, 8, "cho") + 34 + (n % 13), 0, 1);
  const vut = f < s(b, 6, 1.4) ? 0 : muot(f, s(b, 6, 1.4), s(b, 6, 2.3), 0, 1) * muot(f, s(b, 7) - 6, s(b, 7) + 12, 1, 0), khung = muot(f, w(b, 8, "cho") - 4, w(b, 8, "cho") + 14, 1, 0);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Dat y={808} x={100} w={1720} /><Dat y={770} x={330} w={1260} h={40} c="#57534E" />
        <O x={350} y={110}><div style={{ width: 44, height: 660, background: "linear-gradient(90deg,#A8A29E 60%,#8A837D 60%)", borderRadius: 10 }} /></O><O x={1526} y={110}><div style={{ width: 44, height: 660, background: "linear-gradient(90deg,#A8A29E 60%,#8A837D 60%)", borderRadius: 10 }} /></O>
        <div style={{ position: "absolute", left: 0, top: 100, width: 1920, height: 760, overflow: "hidden" }}><O x={394} y={-460} w={1132} t={`translateY(${may}px)`}><div style={{ width: 120, height: 320, margin: "0 auto", background: "linear-gradient(90deg,#D6D3D1 60%,#B8B1AB 60%)" }} /><div style={{ height: 170, background: "#44403C", borderRadius: "22px 22px 8px 8px", boxShadow: "inset 0 -18px 0 rgba(0,0,0,.35)", display: "flex", justifyContent: "space-around", alignItems: "center", paddingBottom: 14, boxSizing: "border-box" }}>{["trung bình", "phần trăm", "số gộp"].map((t, i) => <Pop key={t} at={6 + i * 7} style={{ position: "relative", ...chu(60, "#FDE68A") }}>{t}</Pop>)}</div></O></div>
        {LOP.map(([t, c], i) => <Pop key={t} at={i * 2} kieu="moc" style={{ left: 560 - 110 * ep, top: 770 - H * (5 - i), width: 800 + 220 * ep, height: H }}><div style={{ height: "100%", background: c, borderRadius: 12 - 8 * ep, display: "grid", placeItems: "center", boxShadow: `inset 0 -${10 * (1 - ep)}px 0 rgba(28,16,8,.14)`, ...chu(54, "#fff"), overflow: "hidden" }}><span style={{ opacity: 1 - Math.min(1, ep * 2.4) }}>{t}</span></div></Pop>)}
        <Pop at={w(b, 1, "phẳng") + 16} style={{ left: 0, right: 0, top: 490, textAlign: "center", ...chu(196, C.ink) }}>500k</Pop>
        {[0, 1, 2, 3, 4, 5].map((i) => { const a = w(b, 1, "co") + 26 + i * 5, k = muot(f, a, a + 30, 0, 1), sg = i % 2 ? 1 : -1; return f < a ? null : <O key={i} x={0} y={0} o={muot(f, a, a + 5, 0, 1)} t={`translate(${960 + sg * (500 + 250 * k + (i > 3 ? 60 : 0))}px, ${720 - Math.sin(k * Math.PI) * 170 + 40 * k * k}px) rotate(${sg * k * (90 + i * 30)}deg)`}><div style={{ width: 84, height: 50, background: LOP[i % 5][1], borderRadius: 12, marginLeft: -42, boxShadow: "inset 0 -9px 0 rgba(28,16,8,.14)" }} /></O>; })}
        <Pop at={s(b, 3)} style={{ left: 5, width: 410, top: 630, textAlign: "center", ...chu(56, C.bad) }}>bị bỏ bớt</Pop><Pop at={s(b, 3) + 4} style={{ left: 1505, width: 410, top: 630, textAlign: "center", ...chu(56, C.bad) }}>bị bỏ bớt</Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <O x={0} y={0} t={`translate(${480 * vut}px, ${-110 * vut}px) rotate(${9 * vut}deg) scale(${1 - 0.55 * vut})`} g="960px 460px">
          <div style={{ position: "absolute", left: 260, top: 130, width: 1400, height: 700, background: "#fff", borderRadius: 18, boxShadow: "0 24px 60px -24px rgba(0,0,0,.45)", opacity: khung }}><div style={{ position: "absolute", inset: "30px 30px 100px", background: "#D9E2D3", borderRadius: 8 }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 20, textAlign: "center", ...chu(56, C.ink) }}><Swap at={s(b, 4)} base="trung bình: 500k" steps={[[s(b, 5, 1.4), "ai đứng ở đâu?"]]} /></div></div>
          <svg width={1920} height={860} style={{ position: "absolute", overflow: "visible" }}>{NG53.map((p, n) => { const k = xe(n), hd = muot(f, s(b, 4) + 4 + (n % 20) * 1.5, s(b, 4) + 14 + (n % 20) * 1.5, 0, 1), x = p.rx + (p.dx - p.rx) * k, y = p.ry + (p.dy - p.ry) * k - Math.sin(k * Math.PI) * 60; const c = p.si ? "#B45309" : C.acc; return <g key={n} opacity={hd}><g transform={`translate(${x} ${y})`}><g opacity={1 - k} transform={`rotate(${p.xoay})`}><ellipse cx={8} cy={10} rx={36} ry={20} fill="#1C1008" opacity={0.12} /><rect x={-38} y={-15} width={76} height={30} rx={15} fill={["#A7B0B8", "#B8A99A", "#9FB3A5", "#B5A6B8"][n % 4]} /><rect x={-12} y={-30} width={9} height={18} rx={4.5} fill="#B8A99A" /><circle r={15} fill={["#4A403B", "#6B5347", "#3B3533"][n % 3]} /><path d="M-8 -6 Q0 -13 8 -6" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.3} /></g><g opacity={mau * Math.min(1, k * 1.5)}><Ng x={0} y={0} s={p.si ? 2.5 : 1.35} c={c} /></g></g></g>; })}</svg>
        </O>
        {f >= s(b, 6) && f < w(b, 8, "cho") + 6 && <O x={0} y={0} z={5} o={Math.min(muot(f, s(b, 6, 1.2), s(b, 6, 1.6), 0, 1), muot(f, s(b, 7) - 6, s(b, 7) + 10, 1, 0))}><O x={1310} y={560}><ThungRac size={250} mo={muot(f, s(b, 6, 1.4), s(b, 6, 2), 0, 1)} /></O><Nguoi at={s(b, 6, 1.3)} x={180} y={430} size={410} shirt={ROSE} look="bun" mood="worried" /><Bong at={s(b, 6, 1.9)} x={560} y={420} size={62} c={ROSE}>Khoan, đừng vứt!</Bong></O>}
        <div style={{ position: "absolute", left: 230, top: 100, width: 1460, height: 760, borderRadius: 30, background: "#fff", opacity: 0.55 * chop, pointerEvents: "none" }} />
        <div style={{ opacity: muot(f, w(b, 8, "cho") + 24, w(b, 8, "cho") + 40, 0, 1) }}><Dat y={768} x={140} w={1660} />{[[150, "150k"], [5000, "5 triệu"], [6000, "6 triệu"], [8000, "8 triệu"]].map(([v, t]) => { const x = v === 150 ? 530 : 1130 + ((v as number) - 5000) * 0.17; return <O key={t as string} x={x - 120} y={784} w={240}><div style={{ textAlign: "center", ...chu(42, v === 150 ? C.acc : "#B45309") }}>{t}</div></O>; })}<svg width={60} height={60} style={{ position: "absolute", left: 960, top: 740 }}><path d="M8 56 L24 4 H52 L36 56Z" fill="#FAFAF9" /><path d="M8 56 L24 4 M36 56 L52 4" stroke="#A8A29E" strokeWidth={6} /></svg></div>
        <Pop at={w(b, 8, "phân") + 10} style={{ left: 880, top: 170, ...chu(92) }}>Xem <Acc>cả phân phối</Acc>,<br />xem <Acc>từng người</Acc></Pop>
        <Note at={w(b, 8, "cho") + 20} top={866} left={160}>số minh hoạ · trục ngắt giữa 200k và 5 triệu</Note>
      </Phase>
    </>
  );
};

/* ---------- 05b. Semanio (lời mới, chưa thu voice) ---------- */
const B05b: React.FC = () => {
  const b = "05b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Cài sẵn câu hỏi “cho xem phân phối” vào công cụ</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 360, top: 170, width: 1200 }}>
          <AppWindow title="Dashboard · Giá trị đơn" style={{ position: "relative" }}>
            <div style={{ position: "relative", height: 470 }}>
              <Hist at={s(b, 1, 0.5)} left={100} top={80} meanAt={w(b, 1, "trung")} medAt={w(b, 1, "vị")} />
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 380, top: 690 }}><Tag size={26}>Đường tham chiếu: Average + Median</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 1100, top: 690 }}><Tag color={C.bad} bg="#FEF2F2" size={26}>Lệch xa → có đuôi dài</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 410, top: 170, width: 1100 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>/metric-diagnostics doanh thu tháng 12 tăng vọt</UserBubble></div>
              <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 20 }}>
                <div style={{ font: `600 28px ${FONT}`, marginBottom: 12 }}>Chế độ: Tập trung tỷ trọng</div>
                <div style={{ font: `500 28px/1.6 ${FONT}`, color: C.ink2 }}>• Phần lớn mức tăng đến từ <b style={{ color: C.ink }}>3 khách sỉ</b></div>
                <div style={{ font: `500 28px/1.6 ${FONT}`, color: C.ink2 }}>• Tách riêng: dịch chuyển cơ cấu vs hiệu suất từng nhóm</div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag size={32}>Không dừng ở một con số phẳng: xem tiếp lớp bên dưới</Tag></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <OutroCard at={s(b, 6)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00, tag: "Tình huống minh hoạ" },
  "01": { S: B01, tag: "Mean" },
  "02": { S: B02, tag: "Median" },
  "03": { S: B03 },
  "04": { S: B04 },
  "05": { S: B05 },
  "05b": { S: B05b, brand: (f) => (f < s("05b", 6) ? "semanio" : "lab"), tag: "Dữ liệu minh hoạ" },
};
const LV = makeLongVideo(TM, BEATS, SCENES, { "min": "mean", "min,": "mean," });
export const TOTAL_TRUNGBINH = LV.total;
export const LongTrungBinh = LV.Video;

