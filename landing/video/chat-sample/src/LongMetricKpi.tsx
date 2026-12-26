import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, useSpring, fadeUp, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Icon, Person } from "./illus";
import { Bang, Bong, Cot, Dat, Dau, Dem, Giay, Lup, Nguoi, Roi, Thung } from "./vat";
import { Khi, Tan, pha, ti } from "./mem";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Big, Swap, Note, Num, Strike, muot,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap,
} from "./longkit";
import TJ from "../../videos/metric-dimension-kpi/timings.json";
import BJ from "../../videos/metric-dimension-kpi/beats.json";
import EST05b from "./est/metric-dimension-kpi-05b.json";

/* BẢN DÀI "Metric, Dimension, KPI" (slug metric-dimension-kpi), dựng theo voice thật.
   Kiến thức (00–05, 06) mang dấu kênh; sản phẩm chỉ ở beat 05b (lời mới, chưa thu voice → timings ước lượng).
   Con số theo lời thoại: 4,2 / 3,8 tỷ, mục tiêu 4 tỷ, đạt 95%. Số khác là minh hoạ. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "metric-dimension-kpi", [{ est: EST05b as Est, after: "05" }]);

const Bubble: React.FC<{ at: number; style: React.CSSProperties; color?: string; children: React.ReactNode }> = ({ at, style, color = C.line, children }) => (
  <Pop at={at} style={style}>
    <span style={{ display: "inline-block", font: `600 30px/1.3 ${FONT}`, background: "#fff", border: `2px solid ${color}`, borderRadius: 22, padding: "14px 22px", boxShadow: "0 8px 24px -10px rgba(0,0,0,.2)", maxWidth: 520 }}>{children}</span>
  </Pop>
);

const MiniBars: React.FC<{ at: number; labels: string[]; vals: number[]; target?: number; targetAt?: number }> = ({ at, labels, vals, target, targetAt }) => {
  const f = useCurrentFrame();
  const max = Math.max(...vals, target ?? 0) * 1.15;
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "flex-end", gap: 14, height: 220, borderBottom: `2px solid ${C.line}` }}>
      {vals.map((v, i) => {
        const g = lerp(f, at + i * 4, at + i * 4 + 12, 0, 1);
        return (
          <div key={i} style={{ flex: 1, height: `${(v / max) * 100 * g}%`, background: i === vals.length - 1 ? C.acc : "#E9E3F3", borderRadius: "8px 8px 0 0", position: "relative" }}>
            <span style={{ position: "absolute", bottom: -34, left: -10, right: -10, textAlign: "center", font: `500 18px ${FONT}`, color: C.ink3 }}>{labels[i]}</span>
          </div>
        );
      })}
      {target !== undefined && <div style={{ position: "absolute", left: 0, right: 0, bottom: `${(target / max) * 100}%`, borderTop: `3px dashed ${C.bad}`, opacity: lerp(f, targetAt ?? at + 14, (targetAt ?? at + 14) + 6, 0, 1) }}><span style={{ position: "absolute", right: 0, top: -30, font: `600 18px ${FONT}`, color: C.bad }}>mục tiêu</span></div>}
    </div>
  );
};
/* ---------- 00. Phòng họp ---------- */
/** bàn họp ba người, dùng lại ở 00 và 05 */
const Hop: React.FC<{ at: number; go?: number; sep?: "neutral" | "worried"; children?: React.ReactNode }> = ({ at, go = 9999, sep = "neutral", children }) => {
  const f = useCurrentFrame(), r = f < go || f > go + 26 ? 0 : Math.abs(Math.sin((f - go) / 2.7)) * 10 * (1 - (f - go) / 26);
  return <>
    <Nguoi at={at} x={250} y={300} size={350} shirt={SKY} look="short" tie /><Nguoi at={at + 4} x={785} y={270} size={350} shirt={C.ink2} look="glasses" tie mood={sep} /><Nguoi at={at + 8} x={1320} y={300} size={350} shirt={EMERALD} look="bun" />
    <div style={{ transform: `translateY(${-r}px)`, position: "absolute", inset: 0 }}><div style={{ position: "absolute", left: 110, top: 610, width: 1700, height: 236, background: "#C2813F", borderRadius: 18, boxShadow: "inset 0 22px 0 #A8662A" }} />{children}</div>
  </>;
};
const Bien2: React.FC<{ at: number; x: number; ten: string; c: string; so: React.ReactNode; ok?: number }> = ({ at, x, ten, c, so, ok }) => (
  <Pop at={at} kieu="moc" style={{ left: x, top: 656, width: 430 }}><div style={{ background: "#fff", borderRadius: 16, borderTop: `12px solid ${c}`, padding: "10px 0 14px", textAlign: "center" }}><div style={{ font: `700 32px ${FONT}`, color: C.ink2 }}>{ten}</div><div style={{ font: `800 92px/1 ${DISPLAY}`, letterSpacing: "-.04em" }}>{so}</div></div>{ok !== undefined && <Pop at={ok} style={{ right: -34, top: -34 }}><Dung /></Pop>}</Pop>
);
const Dung: React.FC<{ size?: number }> = ({ size = 92 }) => <svg width={size} height={size} viewBox="0 0 100 100"><circle cx={50} cy={50} r={46} fill={EMERALD} stroke="#fff" strokeWidth={7} /><path d="M28 52 L44 68 L73 35" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame();
  return (
    <Phase from={0}>
      <Hop at={0} go={w(b, 1, "gõ")} sep={f > s(b, 8) && f < s(b, 10) ? "worried" : "neutral"}>
        <Bien2 at={w(b, 4, "bốn")} x={210} ten="Sales" c={SKY} so="4,2 tỷ" ok={s(b, 10, 1.2)} />
        <Bien2 at={w(b, 6, "ba")} x={1280} ten="Kế toán" c={EMERALD} so="3,8 tỷ" ok={s(b, 10, 1.4)} />
        <Pop at={s(b, 7, 3)} style={{ left: 700, top: 700, width: 520, textAlign: "center" }}><span style={{ display: "inline-block", background: C.bad, color: "#fff", borderRadius: 18, padding: "14px 34px", font: `800 56px ${DISPLAY}`, letterSpacing: "-.02em" }}>lệch 0,4 tỷ</span></Pop>
      </Hop>
      <Khi den={s(b, 8)}><Bong at={s(b, 2)} x={560} y={112} size={56} duoi="duoi">Doanh thu tháng này bao nhiêu?</Bong></Khi>
      <Khi den={s(b, 10)}><Bong at={s(b, 9)} x={690} y={112} size={62} c={C.bad} duoi="duoi">Đứa nào tính sai?</Bong></Khi>
      <Big at={s(b, 10)} top={130} size={84} color={EMERALD}>Chẳng ai tính sai</Big>
      <Note top={860}>tình huống & số minh hoạ</Note>
    </Phase>
  );
};

/* ---------- 01. Ba từ ---------- */
const TX = 260, TW = 1330;
/** ba sợi rối, gỡ dần ra thành ba đường thẳng (roi 1 → 0) */
const Soi: React.FC<{ roi: number }> = ({ roi }) => <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>{[SKY, C.acc, ROSE].map((c, i) => { const y0 = 300 + i * 190; const d = Array.from({ length: 121 }, (_, n) => { const u = n / 120, tay = Math.sin(u * Math.PI); const y = y0 + (490 - y0) * roi * tay + roi * tay * (150 * Math.sin(u * 19 + i * 2.1) + 90 * Math.sin(u * 37 + i * 4)); const x = 190 + u * 760 + roi * tay * 120 * Math.sin(u * 28 + i * 1.7); return `${n ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(""); return <path key={i} d={d} fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />; })}</svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const roi = f < s(b, 5) ? muot(f, s(b, 3) + 8, s(b, 4) + 6, 1, 0) : muot(f, s(b, 5) + 6, s(b, 5) + 56, 0, 0.75);
  const k1 = w(b, 7, "kênh") - 4, k2 = w(b, 7, "vùng") - 4;
  // lớp sau hiện đè lên lớp trước, lớp trước giữ nguyên cho tới khi bị che hết nên không lộ nền
  const hienKieu = (n: number) => n === 0 ? (f < k1 + 12 ? 1 : 0) : n === 1 ? (f < k2 + 12 ? muot(f, k1, k1 + 12, 0, 1) : 0) : muot(f, k2, k2 + 12, 0, 1);
  const CHIA = [[1.2, 0.8, 0.9, 0.9], [1.5, 1.1, 0.7, 0.5], [1.7, 1.3, 0.8]], TEN = [["tuần 1", "tuần 2", "tuần 3", "tuần 4"], ["TikTok", "Shopee", "Web", "cửa hàng"], ["miền Nam", "miền Bắc", "miền Trung"]], MAU = [C.acc, SKY, EMERALD, AMBER];
  const cat = w(b, 7, "cắt"), lien = muot(f, cat - 6, cat + 4, 0, 1) * muot(f, s(b, 8) + 12, s(b, 8) + 24, 1, 0), ho = muot(f, cat + 2, cat + 20, 0, 1) * muot(f, s(b, 8), s(b, 8) + 14, 1, 0);
  const co = muot(f, s(b, 6), s(b, 6) + 26, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Title top={130} size={76}>Hầu như <Acc>không phải</Acc> cộng sai</Title>
        <div style={{ position: "absolute", left: 270, top: 320 }}>{[0, 1, 2].map((i) => <Pop key={i} at={s(b, 1) + i * 4} kieu="roi" style={{ left: i * 130, top: i % 2 ? 20 : 0 }}><Icon name="receipt" size={260} /></Pop>)}</div>
        <div style={{ position: "absolute", left: 1130, top: 330 }}>{[0, 1, 2].map((i) => <Pop key={i} at={s(b, 1, 1.2) + i * 4} kieu="roi" style={{ left: i * 110, top: i * 26 }}><Icon name="money" size={270} /></Pop>)}</div>
        <Pop at={s(b, 1) + 8} style={{ left: 200, top: 625, width: 660, textAlign: "center", font: `700 48px ${FONT}`, color: C.ink2 }}>đơn đã chốt</Pop>
        <Pop at={s(b, 1, 1.2) + 8} style={{ left: 1060, top: 625, width: 660, textAlign: "center", font: `700 48px ${FONT}`, color: C.ink2 }}>tiền đã về</Pop>
        {[300, 1160].map((l) => <Pop key={l} at={s(b, 2)} kieu="roi" style={{ left: l, top: 700, width: 460, textAlign: "center" }}><span style={{ display: "inline-block", background: C.acc, color: "#fff", borderRadius: 20, padding: "16px 40px", font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }}>doanh thu</span></Pop>)}
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Soi roi={roi} />
        {[["metric", "Metric", SKY], ["dimension", "Dimension", C.acc], ["kpi", "KPI", ROSE]].map(([k, t, c], i) => <div key={k} style={{ opacity: muot(f, s(b, 5) + 10, s(b, 5) + 40, 1, 0.28) }}><Pop at={w(b, 4, k)} style={{ left: 1010, top: 228 + i * 190, font: `800 118px ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{t}</Pop></div>)}
        <Khi den={s(b, 5)}><Pop at={s(b, 3) + 4} style={{ left: 0, right: 0, top: 118, textAlign: "center", font: `700 52px ${DISPLAY}`, color: C.ink2 }}>Gỡ rối bằng ba từ</Pop></Khi>
        {f >= s(b, 5) && <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 118, textAlign: "center", font: `700 52px ${DISPLAY}`, color: C.bad }}>Lẫn ba từ này là rối lại ngay</Pop>}
      </Phase>
      <Phase from={s(b, 6)}>
        <div style={{ position: "absolute", left: 0, width: 1920, top: 130, display: "grid", justifyItems: "center" }}><Swap at={s(b, 6)} base={<Dong c={SKY} a="Metric" d="con số đo được" />} steps={[[s(b, 7), <Dong c={C.acc} a="Dimension" d="cái trục để cắt" />], [s(b, 8), <Dong c={ROSE} a="KPI" d="con số có đích" />]]} /></div>
        <div style={{ position: "absolute", left: TX, top: 430, height: 190, width: 1500 }}>
          {/* thanh liền nằm dưới; các khúc màu hiện đè lên rồi mới tách ra */}
          <div style={{ position: "absolute", left: 0, top: 0, width: TW * co, height: 190, background: C.acc, borderRadius: 18, opacity: 1 - lien }}><div style={{ position: "absolute", left: 44, top: 38, font: `800 100px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff", opacity: muot(f, s(b, 6) + 14, s(b, 6) + 22, 0, 1), whiteSpace: "nowrap" }}>3,8 tỷ doanh thu</div></div>
          {lien > 0 && CHIA.map((V, n) => { const o = hienKieu(n); if (o <= 0) return null; let x = 0; return <div key={n} style={{ position: "absolute", inset: 0, opacity: lien * o }}>{V.map((v, i) => { const l = x; x += (v / 3.8) * TW; return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${l + i * 26 * ho - 39 * ho}px)`, width: (v / 3.8) * TW, height: 190, background: MAU[i], borderRadius: 18 * ho + 2, display: "grid", placeItems: "center", textAlign: "center", font: `800 ${v < 0.6 ? 36 : 48}px/1.05 ${DISPLAY}`, letterSpacing: "-.02em", color: "#fff" }}><span style={{ opacity: ho }}>{TEN[n][i]}</span></div>; })}</div>; })}
        </div>
        <Dat y={628} x={TX - 60} w={1580} />
        <Pop at={w(b, 8, "đích")} kieu="roi" style={{ left: TX + (4 / 3.8) * TW - 4, top: 330 }}><Co /></Pop>
        <Pop at={w(b, 8, "đích") + 10} style={{ left: TX + (4 / 3.8) * TW - 200, top: 650, width: 400, textAlign: "center", font: `800 60px ${DISPLAY}`, color: ROSE }}>đích: 4 tỷ</Pop>
        <Khi den={s(b, 8)}><Pop at={w(b, 7, "thời")} style={{ left: 0, right: 0, top: 680, textAlign: "center", font: `700 56px ${DISPLAY}`, color: C.ink }}><Tan moc={[k1, k2]}>{["thời gian", "kênh bán", "vùng miền"].map((n) => <span key={n}>theo <Acc>{n}</Acc></span>)}</Tan></Pop></Khi>
        <Note top={860}>số minh hoạ · thanh vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};
const Dong: React.FC<{ a: string; d: string; c: string }> = ({ a, d, c }) => <div style={{ textAlign: "center", font: `800 100px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}><span style={{ color: c }}>{a}</span> <span style={{ font: `600 56px ${DISPLAY}`, color: C.ink2, letterSpacing: "-.02em" }}>{d}</span></div>;
const Co: React.FC<{ h?: number }> = ({ h = 300 }) => <svg width={170} height={h} viewBox={`0 0 170 ${h}`}><path d={`M8 4 V${h}`} stroke="#44403C" strokeWidth={11} strokeLinecap="round" /><path d="M13 12 L160 52 L13 94Z" fill={ROSE} /></svg>;

/* ---------- 02. Metric: mỗi người một phách ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const PX = 132, day = 800;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Title at={2} top={130} size={80}><Acc>Metric</Acc>: thứ đếm được thành số</Title>
        {([["doanh", "money", 3800, " triệu", "doanh thu"], ["số", "box", 1240, "", "đơn hàng"], ["lượng", "hand", 86, "", "khách mới"]] as const).map(([k, ic, n, sau, ten], i) => { const at = w(b, 1, k); return <div key={k} style={{ position: "absolute", left: 130 + i * 570, top: 300, width: 520, textAlign: "center" }}>
          <Pop at={at} kieu="roi" style={{ left: 130, top: 0, width: 260 }}>{ic === "hand" ? <Person size={260} shirt={AMBER} look="curly" raise /> : <Icon name={ic} size={250} />}</Pop>
          <Pop at={at + 4} kieu="quet" style={{ left: 0, right: 0, top: 290, font: `800 108px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.acc, whiteSpace: "nowrap" }}><Dem at={at + 4} toi={n} />{sau && <span style={{ fontSize: 48, letterSpacing: "-.02em" }}>{sau}</span>}</Pop>
          <Pop at={at + 6} style={{ left: 0, right: 0, top: 410, font: `700 46px ${FONT}`, color: C.ink2 }}>{ten}</Pop></div>; })}
        <Dau at={s(b, 4)} x={610} y={700} size={92} goc={-4}>Dễ? Chưa chắc</Dau>
        <Note top={860}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 10) - 2}>
        <Title at={s(b, 5)} top={124} size={70}>“Doanh thu tính <Acc>thế nào</Acc>?”</Title>
        {([[SKY, "short"], [EMERALD, "bun"], [AMBER, "bob"], [ROSE, "long"], [SLATE, "glasses"]] as const).map(([c, l], i) => <Nguoi key={i} at={w(b, 5, "năm") + i * 4} x={120 + i * 350} y={545} size={290} shirt={c} look={l} mood={i === 4 ? "worried" : "neutral"} />)}
        <Bong at={s(b, 7)} x={90} y={400} size={46} c={SKY}>chốt là tính!</Bong>
        <Bong at={s(b, 8)} x={430} y={250} size={46} c={EMERALD}>tiền về mới tính!</Bong>
        <Bong at={w(b, 9, "trừ")} x={800} y={400} size={46} c={AMBER}>trừ hoàn không?</Bong>
        <Bong at={w(b, 9, "cộng")} x={1150} y={250} size={46} c={ROSE}>cộng ship không?</Bong>
        <Bong at={w(b, 9, "cộng") + 22} x={1560} y={400} size={60} c={SLATE}>???</Bong>
      </Phase>
      <Phase from={s(b, 10)}>
        <Dat y={day} x={330} w={1260} />
        <Cot at={w(b, 10, "chốt")} x={520} day={day} w={260} h={3.8 * PX} c={SKY} />
        <Pop at={w(b, 10, "ship")} kieu="roi" style={{ left: 520, top: day - 4.2 * PX }}><div style={{ width: 260, height: 0.4 * PX - 5, background: AMBER, borderRadius: 8 }} /></Pop>
        <Pop at={w(b, 10, "ship") + 6} style={{ left: 60, top: day - 4.2 * PX - 22, width: 420, textAlign: "right", font: `700 44px/1.15 ${FONT}`, color: "#B45309" }}>cả ship,<br />cả đơn hoàn</Pop>
        <Pop at={w(b, 10, "bốn")} style={{ left: 400, width: 500, top: day - 4.2 * PX - 128, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em" }}>4,2 tỷ</Pop>
        <div style={{ position: "absolute", left: 520, width: 260, top: day - 300, textAlign: "center", font: `800 54px/1.1 ${DISPLAY}`, color: "#fff", opacity: muot(f, w(b, 10, "chốt") + 12, w(b, 10, "chốt") + 20, 0, 1) }}>đơn<br />đã chốt</div>
        <Cot at={w(b, 11, "tiền")} x={1140} day={day} w={260} h={3.8 * PX} c={EMERALD} />
        <Pop at={w(b, 11, "ba")} style={{ left: 1020, width: 500, top: day - 3.8 * PX - 128, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em" }}>3,8 tỷ</Pop>
        <div style={{ position: "absolute", left: 1140, width: 260, top: day - 300, textAlign: "center", font: `800 54px/1.1 ${DISPLAY}`, color: "#fff", opacity: muot(f, w(b, 11, "tiền") + 12, w(b, 11, "tiền") + 20, 0, 1) }}>tiền<br />đã về</div>
        <Pop at={s(b, 12)} style={{ left: 735, top: day - 170 }}><Dung size={110} /></Pop><Pop at={s(b, 12) + 5} style={{ left: 1355, top: day - 170 }}><Dung size={110} /></Pop>
        {[450, 1070].map((l) => <Pop key={l} at={w(b, 13, "gọi")} kieu="roi" style={{ left: l, top: day - 110, width: 400, textAlign: "center", zIndex: 4 }}><span style={{ display: "inline-block", background: "#fff", border: `5px solid ${C.acc}`, color: C.acc, borderRadius: 18, padding: "8px 28px", font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }}>doanh thu</span></Pop>)}
        <Note top={860}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Dimension thời gian: một đơn, ba tháng ---------- */
const TX3 = [330, 960, 1590];
const Lich: React.FC<{ x: number; t: string; at: number; c: string }> = ({ x, t, at, c }) => <Pop at={at} style={{ left: x - 230, top: 260 }} kieu="treo"><div style={{ width: 460, height: 330, background: "#fff", border: "4px solid #D6D3D1", borderRadius: 24, boxSizing: "border-box", overflow: "hidden" }}><div style={{ background: c, color: "#fff", font: `800 58px/90px ${DISPLAY}`, textAlign: "center" }}>{t}</div></div></Pop>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame();
  const roi = f < s(b, 2) ? 0 : Math.pow((f - s(b, 2)) / 14, 2) * 420, lo = muot(f, s(b, 2) - 4, s(b, 2) + 8, 0, 1);
  const m5 = w(b, 5, "rơi"), m6 = w(b, 6, "nhảy"), m7 = w(b, 7, "lùi"), bx = f < m6 ? TX3[0] : f < m7 ? muot(f, m6, m6 + 18, TX3[0], TX3[1]) : muot(f, m7, m7 + 18, TX3[1], TX3[2]);
  const vong = f < m6 ? 0 : f < m7 ? Math.sin(muot(f, m6, m6 + 18, 0, Math.PI)) : Math.sin(muot(f, m7, m7 + 18, 0, Math.PI));
  const cx = f < w(b, 10, "giao") ? muot(f, w(b, 10, "thu"), w(b, 10, "thu") + 12, 0, 1) : muot(f, w(b, 10, "giao"), w(b, 10, "giao") + 12, 1, 2);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Nguoi at={0} x={280} y={304} size={380} shirt={SKY} look="short" tie mood={f < s(b, 2) + 6 ? "happy" : "worried"} /><Nguoi at={3} x={1260} y={304} size={380} shirt={EMERALD} look="bun" mood={f < s(b, 2) ? "happy" : "worried"} />
        <Dat y={690} x={160} w={620} h={14} c="#A8662A" /><Dat y={690} x={1140} w={620} h={14} c="#A8662A" />
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: i ? 960 : 780, top: 690, width: 180, height: 14, background: "#8A5220", borderRadius: 4, transformOrigin: i ? "100% 0" : "0 0", transform: `rotate(${(i ? -1 : 1) * 78 * lo}deg)` }} />)}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 850, overflow: "hidden", clipPath: "inset(0 0 0 0)" }}><Pop at={w(b, 0, "ba")} kieu="roi" style={{ left: 760, top: 474, width: 400 }}><div style={{ transform: `translateY(${Math.min(roi, 900)}px)`, opacity: muot(roi, 180, 330, 1, 0), height: 210, boxSizing: "border-box", background: "#fff", border: `8px solid ${EMERALD}`, borderRadius: 24, display: "grid", placeItems: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em" }}>3,8 tỷ</div></Pop></div>
        <Khi den={s(b, 2)}><Big at={s(b, 1)} top={130} size={92}>Tưởng xong rồi?</Big></Khi><Khi tu={s(b, 2)}><Big at={s(b, 2)} top={124} size={110} color={C.bad}>Chưa đâu!</Big></Khi>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 9) - 2}>
        <Title at={s(b, 4)} top={124} size={72}>Một đơn hàng, ghi vào <Acc>tháng nào</Acc>?</Title>
        {["Tháng 5", "Tháng 6", "Tháng 7"].map((t, i) => <Lich key={t} x={TX3[i]} t={t} at={s(b, 4) + 6 + i * 4} c={[SKY, EMERALD, AMBER][i]} />)}
        {TX3.slice(0, 2).map((x, i) => <Khi key={x} tu={s(b, 8) + i * 4}><div style={{ position: "absolute", left: x - 100, top: 392 }}><Thung size={200} nhan="#1024" /></div></Khi>)}{ <Roi at={m5} x={0} y={0} cao={420}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${bx - 100}px, ${392 - vong * 190}px)` }}><Thung size={200} nhan="#1024" /></div></Roi>}
        {([[5, "short", "Kinh doanh", "ngày chốt đơn", SKY], [6, "bun", "Kế toán", "ngày trả tiền", EMERALD], [7, "curly", "Vận hành", "ngày giao xong", AMBER]] as const).map(([n, l, ten, ngay, c], i) => <React.Fragment key={n}><Nguoi at={s(b, n)} x={TX3[i] - 240} y={640} size={190} shirt={c} look={l} /><Pop at={s(b, n) + 6} style={{ left: TX3[i] - 40, top: 668, font: `700 38px/1.35 ${FONT}`, color: C.ink2, whiteSpace: "nowrap" }}><b style={{ font: `800 50px ${DISPLAY}`, color: C.ink }}>{ten}</b><br />{ngay}</Pop></React.Fragment>)}
      </Phase>
      <Phase from={s(b, 9)}>
        <Title at={s(b, 9)} top={124} size={72}>Cột ngày bạn chọn: <Acc>Dimension thời gian</Acc></Title>
        <Pop at={s(b, 9) + 8} style={{ left: 180, top: 270, width: 1560 }}><div style={{ background: "#fff", border: "3px solid #D6D3D1", borderRadius: 24, display: "flex", overflow: "hidden" }}>{[["chốt đơn", "28/5", SKY], ["thu tiền", "3/6", EMERALD], ["giao hàng", "1/7", AMBER]].map(([a, v, c], i) => <div key={a} style={{ flex: 1, textAlign: "center", padding: "24px 0 26px", borderLeft: i ? "3px solid #E7E5E4" : 0, opacity: 1 - 0.55 * ti(f, s(b, 10)) * Math.min(1, Math.abs(cx - i)) }}><div style={{ font: `700 44px ${FONT}`, color: c }}>ngày {a}</div><div style={{ font: `800 110px/1.15 ${DISPLAY}`, letterSpacing: "-.04em" }}>{v}</div></div>)}</div></Pop>
        {f >= s(b, 10) && <div style={{ position: "absolute", left: 172, transform: `translateX(${cx * 520}px)`, top: 262, width: 520, height: 236, border: `10px solid ${C.acc}`, borderRadius: 28, boxSizing: "border-box", opacity: muot(f, s(b, 10), s(b, 10) + 8, 0, 1) }} />}
        {f >= s(b, 11) && <><Pop at={s(b, 11)} style={{ left: 180, top: 640, font: `800 60px/1.15 ${DISPLAY}`, letterSpacing: "-.03em" }}>Doanh thu<br />tháng 6</Pop><Dat y={830} x={620} w={1120} />{([[SKY, 210, "theo ngày chốt"], [EMERALD, 270, "theo ngày thu"], [AMBER, 160, "theo ngày giao"]] as const).map(([c, h, t], i) => <React.Fragment key={c}><Cot at={s(b, 11, 1.4) + i * 14} x={700 + i * 370} day={830} w={220} h={h} c={c} /><div style={{ position: "absolute", left: 620 + i * 370, width: 380, top: 830 - 62, textAlign: "center", font: `700 32px ${FONT}`, color: "#fff", opacity: muot(f, s(b, 11, 1.4) + i * 14 + 10, s(b, 11, 1.4) + i * 14 + 18, 0, 1), whiteSpace: "nowrap" }}>{t.replace("theo ", "")}</div></React.Fragment>)}</>}
        <Note top={860}>đơn & số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. KPI: phải có cái đích ---------- */
const DO = ["receipt", "clock", "cup", "heart", "box", "phoneLive", "money", "doc"] as const;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame();
  const di = f * 7, PX = 142, day = 820, nuoc = muot(f, s(b, 3) + 4, s(b, 3) + 34, 0, 3.8 * PX), co = w(b, 5, "mục");
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Title top={130} size={84}>Số nào đo được <Acc>cũng gọi là KPI</Acc>?</Title>
        {DO.map((n, i) => { const x = -1250 + i * 330 + di; return x < -260 || x > 1960 ? null : <div key={n} style={{ position: "absolute", left: 0, top: 480, transform: `translateX(${x}px)` }}><Icon name={n} size={210} />{x > 860 && <div style={{ position: "absolute", left: 18, top: 60, transform: "rotate(-12deg)", font: `800 66px ${DISPLAY}`, color: C.bad, border: `7px solid ${C.bad}`, borderRadius: 14, background: "rgba(255,255,255,.88)", padding: "0 16px" }}>KPI</div>}</div>; })}
        <div style={{ position: "absolute", left: 920, top: 250, transform: `translateY(${(() => { const kk = (((di - 390 + 1250 - 860) % 330) + 330) % 330; return kk < 60 ? 110 * (1 - Math.abs(kk - 30) / 30) : 0; })()}px)` }}><svg width={200} height={180} viewBox="0 0 200 180"><rect x={82} y={0} width={36} height={100} rx={14} fill="#78716C" /><path d="M46 96 H154 L170 140 H30Z" fill="#44403C" /><rect x={22} y={140} width={156} height={26} rx={8} fill={C.bad} /></svg></div>
        <div style={{ position: "absolute", left: -80, top: 690 }}><Bang w={2080} di={di} /></div>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 7) - 2}>
        <div style={{ position: "absolute", left: 420, top: day - 4.5 * PX, width: 330, height: 4.5 * PX, border: "10px solid #A8A29E", borderTop: 0, borderRadius: "0 0 36px 36px", boxSizing: "border-box", background: "#fff", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: nuoc, background: C.acc }} /></div>
        <Pop at={s(b, 3) + 24} style={{ left: 420, width: 330, top: day - 340, textAlign: "center", font: `800 92px ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff" }}>3,8 tỷ</Pop>
        <Khi den={s(b, 4)}><Nguoi at={s(b, 3) + 6} x={1080} y={430} size={390} shirt={AMBER} look="bob" mood="blank" /><Bong at={s(b, 3, 1.6)} x={1180} y={230} size={60}>Tốt hay tệ?</Bong></Khi><Khi tu={s(b, 4)}>
          <Pop at={s(b, 4)} style={{ left: 900, top: 160, width: 900, font: `800 92px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>Metric + cái đích<br />= <Acc c={ROSE}>KPI</Acc></Pop>
          <Pop at={co} kieu="quet" style={{ left: 390, top: day - 4 * PX - 6, width: 480 }}><div style={{ height: 12, background: ROSE, borderRadius: 6 }} /></Pop>
          <Pop at={co + 4} kieu="roi" style={{ left: 770, top: day - 4 * PX - 180 }}><Co h={180} /></Pop>
          <Pop at={co + 8} style={{ left: 900, top: 420, font: `700 56px ${FONT}`, color: C.ink2 }}>đích tháng này: <b style={{ color: ROSE }}>4 tỷ</b></Pop>
          <Pop at={w(b, 5, "chín")} style={{ left: 900, top: 480, font: `800 230px/1.1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.acc }}><Dem at={w(b, 5, "chín")} tu={60} toi={95} dai={34} sau="%" /></Pop>
          <Pop at={s(b, 6)} style={{ left: 900, top: 745, font: `700 50px ${FONT}`, color: EMERALD }}>có thước, biết tốt hay tệ</Pop></Khi>
        <Note top={860}>số minh hoạ · bình vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <div style={{ position: "absolute", left: 130, top: 130, display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 14, width: 1660 }}>{Array.from({ length: 36 }, (_, i) => { const k = muot(f, s(b, 7) + i * 1.2, s(b, 7) + i * 1.2 + 8, 0, 1), red = (i * 7) % 3 === 0, giu = i === 13, m = muot(f, s(b, 8, 0.8), s(b, 8, 1.6), 0, 1); return <div key={i} style={{ height: 86, borderRadius: 14, background: red ? "#FCA5A5" : "#86EFAC", opacity: k * (giu ? 1 : 1 - 0.86 * m), outline: giu ? `${10 * m}px solid ${C.acc}` : undefined, display: "grid", placeItems: "center", font: `800 38px ${DISPLAY}`, color: red ? "#991B1B" : "#166534" }}>{giu && m > 0.5 ? "95%" : "KPI"}</div>; })}</div>
        <Nguoi at={s(b, 7, 3.2)} x={800} y={530} size={320} shirt={SKY} look="glasses" mood={f < s(b, 8, 1.2) ? "sick" : "neutral"} />
        <Khi den={s(b, 8)}><Bong at={s(b, 7, 4.6)} x={1090} y={570} size={54}>Nhìn cái nào trước?</Bong></Khi><Pop at={s(b, 8, 1)} style={{ left: 1150, top: 590, width: 660, font: `800 62px/1.15 ${DISPLAY}`, letterSpacing: "-.03em" }}>Then chốt thì<br />chỉ <Acc>vài cái</Acc> thôi</Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Soi lại phòng họp bằng ba từ ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), sang = f >= s(b, 5);
  const D = [["Metric", "gồm ship không?", 1, "metric", "metric nào?"], ["Dimension", "cột ngày nào?", 2, "dimension", "cắt theo gì?"], ["KPI", "đích bao nhiêu?", 3, "kpi", "so với đích nào?"]] as const;
  return (
    <Phase from={0}>
      <Hop at={0} sep={sang ? "neutral" : "worried"} go={s(b, 4)}>
        <Khi den={s(b, 5)}><Dau at={w(b, 4, "mười")} x={560} y={668} size={92} goc={-4}>15 phút cãi vã</Dau></Khi>
        {sang && <Pop at={s(b, 5, 0.6)} style={{ left: 200, top: 676, width: 1520, textAlign: "center", font: `800 92px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff" }}>Chỉ cần hỏi đúng một câu</Pop>}
      </Hop>
      {D.map(([ten, hoi, n, k, dap], i) => { const on = sang ? muot(f, w(b, 6, k) - 3, w(b, 6, k) + 11, 0, 1) : 0, x = 175 + i * 535; return <React.Fragment key={ten}>
        <Pop at={s(b, n)} kieu="treo" style={{ left: x, top: 0, width: 500 }}><div style={{ width: 8, height: 110, background: "#78716C", margin: "0 auto" }} /><div style={{ background: pha(on, 0, "#ffffff", C.acc, 1), border: `6px solid ${pha(on, 0, "#A8A29E", C.acc, 1)}`, borderRadius: 26, padding: "14px 0 18px", textAlign: "center" }}><div style={{ font: `800 68px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: pha(on, 0, C.acc, "#ffffff", 1) }}>{ten}</div><div style={{ display: "grid", font: `700 42px ${FONT}` }}><span style={{ gridArea: "1 / 1", color: C.bad, opacity: Math.max(0, 1 - on * 2) }}>{hoi}</span><span style={{ gridArea: "1 / 1", color: "#fff", opacity: Math.max(0, on * 2 - 1) }}>{dap}</span></div></div></Pop>
      </React.Fragment>; })}
    </Phase>
  );
};

/* ---------- 05b. Ở Semanio (lời mới, chưa thu voice) ---------- */
const Field: React.FC<{ at: number; k: string; v: string }> = ({ at, k, v }) => {
  const p = useSpring(at);
  return (
    <div style={{ display: "flex", gap: 24, padding: "16px 0", borderTop: `1px solid ${C.line}`, font: `400 28px/1.35 ${FONT}`, ...fadeUp(p, 12) }}>
      <span style={{ width: 230, flex: "none", color: C.ink3, fontWeight: 500 }}>{k}</span><span>{v}</span>
    </div>
  );
};
const B05b: React.FC = () => {
  const b = "05b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "khai")} style={{ position: "relative" }}><Tag size={36}>Khai báo ba từ một lần, cho cả công ty</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 160, width: 1000 }}>
          <AppWindow title="Metric">
            <div style={{ padding: "22px 40px 26px" }}>
              <div style={{ font: `700 40px ${FONT}`, color: C.accInk, marginBottom: 10 }}>◆ Doanh thu</div>
              <Field at={w(b, 1, "tên")} k="Tên" v="Doanh thu" />
              <Field at={w(b, 1, "công")} k="Công thức" v="SUM(tiền thu)" />
              <Field at={w(b, 1, "điều")} k="Điều kiện lọc" v="Đơn đã thu tiền, đã trừ hoàn" />
              <Field at={w(b, 1, "ghi")} k="Ghi chú" v="Tính theo ngày thu tiền" />
              <Field at={s(b, 2)} k="Tên gọi khác" v="doanh số · tiền thu" />
            </div>
          </AppWindow>
        </Pop>
        <Bubble at={w(b, 2, "doanh")} color={SKY} style={{ left: 1300, top: 380 }}>“doanh số tháng 6?”</Bubble>
        <Bubble at={w(b, 2, "tiền")} color={EMERALD} style={{ left: 1300, top: 500 }}>“tiền thu tháng 6?”</Bubble>
        <Pop at={w(b, 2, "hiểu")} style={{ left: 1300, top: 640, width: 460 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>→ cùng metric Doanh thu</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 150, top: 170, width: 780 }}>
          <AppWindow title="Chat">
            <div style={{ padding: "26px 34px", display: "flex", flexDirection: "column", gap: 18 }}>
              <UserBubble delay={s(b, 3) + 4}>Doanh thu tháng 6?</UserBubble>
              <div style={{ font: `500 30px ${FONT}` }}>Doanh thu tháng 6 là <b>3,8 tỷ</b>.</div>
              <div><Tag size={22}>◆ Định nghĩa đã dùng: Doanh thu</Tag></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "dashboard")} style={{ left: 990, top: 170, width: 780 }}>
          <AppWindow title="Dashboard">
            <div style={{ padding: "26px 34px 50px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <span style={{ font: `700 30px ${FONT}` }}>Doanh thu theo tháng</span><Tag size={20}>◆ Doanh thu</Tag>
              </div>
              <MiniBars at={w(b, 3, "dashboard") + 6} labels={["T3", "T4", "T5", "T6"]} vals={[3.1, 3.4, 3.6, 3.8]} target={4} targetAt={w(b, 4, "mục")} />
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "chung")} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag size={32}>Chat hay dashboard · chung một định nghĩa</Tag></Pop>
        <Pop at={w(b, 4, "mục")} style={{ left: 0, right: 0, top: 730, textAlign: "center", font: `600 34px ${FONT}` }}>KPI: <Acc>đường mục tiêu 4 tỷ</Acc> ngay trên biểu đồ · đạt 95%</Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 170, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={30}>Sáng thứ Hai</Tag></Pop>
        <Num at={w(b, 5, "sales")} team="Sales" color={SKY} v={3.8} style={{ left: 380, top: 290, width: 520 }} big={100} />
        <Num at={w(b, 5, "kế")} team="Kế toán" color={EMERALD} v={3.8} style={{ left: 1020, top: 290, width: 520 }} big={100} />
        <Pop at={w(b, 5, "cùng")} style={{ left: 0, right: 0, top: 680, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={36}>✓ Cùng một con số</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 06. Câu hỏi mang về + outro ---------- */
const B06: React.FC = () => {
  const b = "06", f = useCurrentFrame(), mk = s(b, 3, 1.4);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        {[150, 1310].map((l, i) => <Pop key={l} at={i * 5} kieu="roi" style={{ left: l, top: 210 }}><Giay w={460} h={560}><div style={{ font: `700 42px ${FONT}`, color: C.ink2, textAlign: "center" }}>{i ? "Kế toán" : "Sales"}</div><div style={{ margin: "56px 0", textAlign: "center", font: `800 120px/1.2 ${DISPLAY}`, letterSpacing: "-.05em", color: pha(f, mk, C.ink, EMERALD) }}><Tan moc={i ? [] : [mk]} style={{ display: "inline-grid" }}>{(i ? ["3,8"] : ["4,2", "3,8"]).map((n) => <span key={n}>{n}</span>)}</Tan><span style={{ fontSize: 56 }}> tỷ</span></div>{[1, 0.7].map((q) => <div key={q} style={{ height: 16, borderRadius: 8, background: "#E7E5E4", width: `${q * 100}%`, marginBottom: 26 }} />)}</Giay></Pop>)}
        <Khi den={s(b, 1)}><Pop at={s(b, 0, 1.6)} style={{ left: 820, top: 330 }}><Lup size={280} /></Pop><Pop at={s(b, 0, 2)} style={{ left: 660, width: 600, top: 640, textAlign: "center", font: `700 54px ${DISPLAY}`, color: C.bad }}><Strike at={s(b, 0, 2.4)}>tìm lỗi cộng trừ</Strike></Pop></Khi>{[["metric", "Metric nào?", SKY], ["dimension", "Dimension nào?", C.acc], ["kpi", "KPI nào?", ROSE]].map(([k, t, c], i) => <Pop key={k} at={w(b, 2, k)} style={{ left: 650, top: 265 + i * 160, width: 620 }} kieu="roi"><div style={{ background: c, color: "#fff", borderRadius: 24, textAlign: "center", font: `800 66px/128px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></Pop>)}
        <Pop at={s(b, 3, 1.4)} style={{ left: 895, top: 720 }}><Dung size={130} /></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Nguoi at={s(b, 4)} x={200} y={420} size={420} shirt={SKY} look="short" tie mood="worried" ten="Sales" /><Nguoi at={s(b, 4) + 5} x={1300} y={420} size={420} shirt={EMERALD} look="bun" mood="worried" ten="Kế toán" />
        <Title at={s(b, 4, 1)} top={150} size={84}>Công ty bạn <Acc>có hay cãi nhau</Acc> vụ này?</Title>
        <Pop at={s(b, 5)} style={{ left: 660, top: 560, width: 600, textAlign: "center", font: `800 64px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color: C.acc }}>Kể mình nghe<br />ở bình luận</Pop>
      </Phase>
      <Phase from={s(b, 6)}><OutroCard at={s(b, 6)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00, tag: "Số liệu minh hoạ" },
  "01": { S: B01, tag: "Metric · Dimension · KPI" },
  "02": { S: B02, tag: "Metric" },
  "03": { S: B03, tag: "Dimension" },
  "04": { S: B04, tag: "KPI" },
  "05": { S: B05 },
  "05b": { S: B05b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "06": { S: B06 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_METRIC = LV.total;
export const LongMetricKpi = LV.Video;
