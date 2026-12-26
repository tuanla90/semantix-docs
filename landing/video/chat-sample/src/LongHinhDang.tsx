import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Quan } from "./LongTrongSo";
import TJ from "../../videos/doc-hinh-dang-phan-phoi/timings.json";
import BJ from "../../videos/doc-hinh-dang-phan-phoi/beats.json";
import { ti } from "./mem";

/* BẢN DÀI "Cái dáng của dữ liệu" (slug doc-hinh-dang-phan-phoi). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: mỗi quán 40 đơn, [giá nghìn đồng, số đơn], tổng đúng 10.000 nên trung bình đúng 250. Nguồn docs beat 04b trong content.py. */
type D = [number, number][];
const Q1: D = [[150, 3], [200, 9], [250, 16], [300, 9], [350, 3]];
const Q2: D = [[100, 5], [150, 10], [200, 12], [250, 4], [300, 3], [400, 3], [600, 1], [800, 1], [1100, 1]];
const Q3: D = [[50, 15], [100, 24], [6850, 1]];
const Q4: D = [[50, 7], [100, 14], [150, 7], [550, 3], [600, 6], [650, 3]];
[Q1, Q2, Q3, Q4].forEach((q, i) => { const n = q.reduce((a, [, k]) => a + k, 0), t = q.reduce((a, [v, k]) => a + v * k, 0); if (n !== 40 || t !== 10000) throw new Error(`quán ${i + 1}: ${n} đơn, tổng ${t}`); });
const MAU = [C.acc, SKY, AMBER, ROSE];
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "doc-hinh-dang-phan-phoi");
([["hai trăm năm mươi nghìn", "250.000"], ["tám mươi mốt nghìn", "81.000"], ["bốn mươi đơn", "40 đơn"], ["Ba mươi chín đơn", "39 đơn"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/** gạch xếp theo ô 50 nghìn, trục 0..1.150. seq = gạch rơi từng viên (khung/viên) */
const Dang: React.FC<{ q: D; at: number; c: string | ((v: number) => string); W?: number; bh?: number; seq?: number; ticks?: number[]; fs?: number }> = ({ q, at, c, W = 1400, bh = 21, seq = 0.7, ticks = [50, 250, 500, 750, 1000], fs = 32 }) => {
  const f = useCurrentFrame(), cw = W / 23, H = bh * 24, X = (v: number) => (v / 50 - 0.5) * cw; let n = 0;
  return <svg width={W} height={H + fs * 1.7} style={{ overflow: "visible", display: "block" }}>{q.filter(([v]) => v <= 1150).map(([v, k]) => Array.from({ length: k }, (_, j) => { const a = at + (n++) * seq, p = lerp(f, a, a + 9, 0, 1); return p > 0 && <rect key={`${v}-${j}`} x={X(v) - cw / 2 + 2} y={H - (j + 1) * bh + 1.5 - (1 - p * p) * 260} width={cw - 4} height={bh - 3} rx={Math.min(5, bh / 5)} fill={typeof c === "string" ? c : c(v)} opacity={Math.min(1, p * 3)} />; }))}<path d={`M-6 ${H + 2} H${W + 6}`} stroke="#A8A29E" strokeWidth={Math.max(3, bh / 5)} />{ticks.map((v) => <text key={v} x={X(v)} y={H + fs * 1.35} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={fs} fill={C.ink3}>{v === 1000 ? "1 triệu" : `${v}k`}</text>)}</svg>;
};
const xV = (v: number, W = 1400) => (v / 50 - 0.5) * (W / 23);
const Vach: React.FC<{ at: number; x: number; top: number; h: number; c: string; t: string; left?: boolean }> = ({ at, x, top, h, c, t, left }) => <Pop at={at} style={{ left: x - 3, top }}><div style={{ width: 6, height: h, background: c }} /><div style={{ position: "absolute", top: -6, [left ? "right" : "left"]: 20, font: `700 40px ${FONT}`, color: c, whiteSpace: "nowrap" }}>{t}</div></Pop>;

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Mid at={0} top={110} size={54}><Swap at={0} base={<>Bốn quán gửi <Acc>báo cáo</Acc></>} steps={[[s(b, 4), <>Một tháng sau</>], [s(b, 2), <>Khách <Acc>y như nhau</Acc>?</>]]} /></Mid>
        {MAU.map((c, i) => <Pop key={i} at={4 + i * 6} style={{ left: 160 + i * 410, top: 220, width: 380 }}><Card style={{ height: 540, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 34, boxSizing: "border-box" }}><Quan c={c} size={270} /><div style={{ font: `600 34px ${FONT}`, color: C.ink3, marginTop: 14 }}>đơn trung bình</div><Pop at={w(b, 1, "250") + i * 4} style={{ position: "relative", font: `800 100px/1.1 ${DISPLAY}`, letterSpacing: "-.05em" }}>250k</Pop><div style={{ height: 80, marginTop: 14 }}>{(i === 0 || i === 2) && <Pop at={i ? s(b, 5) : s(b, 4) + 24} style={{ position: "relative" }}><Tag size={34} color={i ? C.bad : C.ok} bg={i ? "#FEF2F2" : "#ECFDF5"}>{i ? "hàng còn nguyên" : "bán hết"}</Tag></Pop>}</div></Card></Pop>)}
        <Note left={160} top={820} />
      </Phase>
      <Phase from={t6}><Pop at={t6} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>250k không sai</Pop><Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 350, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em" }}>nó chỉ giấu mất</Pop><Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 490, textAlign: "center", font: `800 190px ${DISPLAY}`, letterSpacing: "-.06em" }}><Acc>cái dáng</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Mid at={0} top={150} size={56}>Như <Acc>xếp gạch</Acc></Mid><Pop at={s(b, 1)} style={{ left: 560, top: 370, width: 300 }}><Card style={{ height: 240, padding: "28px 36px", boxSizing: "border-box" }}><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>đơn DH-107</div><div style={{ font: `800 84px/1.3 ${DISPLAY}`, letterSpacing: "-.04em" }}>150k</div></Card></Pop><Pop at={s(b, 1) + 10} style={{ left: 910, top: 440, font: `800 90px ${DISPLAY}`, color: C.ink3 }}>=</Pop><Pop at={s(b, 1) + 14} style={{ left: 1040, top: 430 }}><div style={{ width: 320, height: 120, borderRadius: 16, background: SKY, boxShadow: "inset 0 -14px 0 rgba(0,0,0,.14), inset 0 10px 0 rgba(255,255,255,.25)" }} /></Pop></Phase>
      <Phase from={t2}>
        <Mid at={t2} top={95} size={52}><Swap at={t2} base={<>Kẻ ô <Acc>theo giá</Acc></>} steps={[[t7, <>Khách tụ ở đâu, <Acc>ai đứng lạc</Acc></>], [s(b, 6), <Acc>histogram</Acc>], [t4, <>Giá nào, <Acc>thả vô ô đó</Acc></>]]} /></Mid>
        <div style={{ position: "absolute", left: 260, top: 230 }}>{Array.from({ length: 23 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * (1400 / 23) + 2, top: 504 - 40, width: 1400 / 23 - 4, height: 40, border: `3px dashed ${i < 3 && f >= s(b, 3) && f < t4 ? C.acc : "#D6D3D1"}`, borderBottom: "none", boxSizing: "border-box", opacity: 0 + (1 - 0) * ti(f, t2 + i) }} />)}<Dang q={Q2} at={t4 + 8} c={SKY} seq={2.2} ticks={[50, 150, 250, 500, 750, 1000]} /></div>
        <Pop at={w(b, 7, "khách")} style={{ left: 420, top: 400 }}><Tag color="#0369A1" bg="#E0F2FE" size={44}>tụ ở đây</Tag></Pop><Pop at={w(b, 7, "ai")} style={{ left: 1420, top: 600 }}><Tag color={C.bad} bg="#FEF2F2" size={44}>lạc ngoài này</Tag></Pop><Note left={260} top={830}>40 đơn, mỗi viên một đơn · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t5 = s(b, 5), L = 260, T = 230;
  return (
    <>
      <Phase from={0} to={t5 - 2}><Mid at={0} top={95} size={52}><Swap at={0} base={<>Quán một</>} steps={[[s(b, 1), <>Quán một: <Acc>cái chuông</Acc></>]]} /></Mid><div style={{ position: "absolute", left: L, top: T }}><Dang q={Q1} at={2} c={C.acc} /></div><Vach at={w(b, 3, "hai")} x={L + xV(250)} top={T + 60} h={444} c={C.ink} t="trung bình 250k" /><Pop at={s(b, 4)} style={{ left: 1000, top: 440 }}><Tag color={C.ok} bg="#ECFDF5" size={50}>cứ theo đó mà nhập</Tag></Pop><Note left={L} top={830}>40 đơn · số minh hoạ</Note></Phase>
      <Phase from={t5}><Mid at={t5} top={95} size={52}><Swap at={t5} base={<>Quán hai</>} steps={[[s(b, 6), <>Quán hai: <Acc c="#0369A1">bị lệch</Acc></>]]} /></Mid><div style={{ position: "absolute", left: L, top: T }}><Dang q={Q2} at={t5 + 2} c={(v) => (f >= s(b, 7) && f < s(b, 8) ? (v === 150 || v === 200 ? SKY : "#BAE6FD") : f >= s(b, 8) && f < s(b, 9) ? (v > 350 ? SKY : "#BAE6FD") : SKY)} /></div>
        <Pop at={w(b, 8, "kéo")} style={{ left: L + xV(420), top: T + 380 }}><svg width={720} height={50}><path d="M10 25 H690 M664 6 L692 25 L664 44" fill="none" stroke={C.ink3} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
        <Vach at={w(b, 9, "hai")} x={L + xV(200)} top={T + 60} h={444} c="#0369A1" t="trung vị 200k" left /><Vach at={s(b, 10)} x={L + xV(250)} top={T + 60} h={444} c={C.bad} t="trung bình 250k: hơi cao" /><Note left={L} top={830}>40 đơn · số minh hoạ</Note></Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t6 = s(b, 6), L = 260, T = 230, t3 = s(b, 3), z = lerp(f, t3, t3 + 30, 0, 1), zz = z * z * (3 - 2 * z), sc = 1 - zz * 0.84, Wn = 1400 * 0.16, far = L + xV(6850, Wn);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Mid at={0} top={95} size={52}><Swap at={0} base={<>Quán ba: <Acc c="#B45309">39 đơn</Acc> quanh 100k</>} steps={[[s(b, 5), <>Bỏ một đơn, trung bình còn <Acc>81k</Acc></>], [s(b, 4), <>Một đơn <Acc c={C.bad}>gần 7 triệu</Acc></>], [s(b, 2), <>Còn <Acc c={C.bad}>viên cuối</Acc> đâu?</>]]} /></Mid>
        <div style={{ position: "absolute", left: L, top: T, transform: `scale(${sc}, 1)`, transformOrigin: "left top" }}><Dang q={Q3} at={4} c={AMBER} ticks={z > 0 ? [] : undefined} /></div>
        {z > 0 && <><div style={{ position: "absolute", left: L, top: T + 504, width: 1460, height: 5, background: "#A8A29E" }} />{[1, 2, 3, 4, 5, 6, 7].map((m) => <div key={m} style={{ position: "absolute", left: L + xV(m * 1000, Wn) - 80, top: T + 518, width: 160, textAlign: "center", font: `600 32px ${FONT}`, color: C.ink3, opacity: zz }}>{m} triệu</div>)}
          <Pop at={t3 + 24} style={{ left: far - 7, top: T + 480 }}><div style={{ width: 14, height: 22, borderRadius: 3, background: C.bad, opacity: 1 + (0.2 - 1) * ti(f, s(b, 5)) }} /></Pop><Pop at={s(b, 4)} style={{ left: far - 300, top: T + 330, width: 340, textAlign: "right" }}><Tag color={C.bad} bg="#FEF2F2" size={44}>6,85 triệu</Tag><div style={{ height: 60, position: "relative" }}><svg width={40} height={70} style={{ position: "absolute", right: 20, top: 6 }}><path d="M20 4 V62 M6 46 L20 64 L34 46" fill="none" stroke={C.bad} strokeWidth={6} strokeLinecap="round" /></svg></div></Pop></>}
        <Pop at={w(b, 5, "trung")} style={{ left: 700, top: 330, font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em" }}><span style={{ color: C.ink3 }}>250k</span> → <Acc>81k</Acc></Pop><Note left={L} top={830}>40 đơn · số minh hoạ · trục đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={95} size={52}><Swap at={t6} base={<>Quán bốn</>} steps={[[s(b, 13), <>Hai nhóm khách <Acc>bị trộn chung</Acc></>], [s(b, 10), <>Trung bình rơi <Acc c={C.bad}>đúng chỗ trống</Acc></>], [s(b, 7), <>Quán bốn: <Acc c="#BE123C">hai cái bướu</Acc></>]]} /></Mid>
        <div style={{ position: "absolute", left: L, top: T }}><Dang q={Q4} at={t6 + 2} c={(v) => (f >= s(b, 14) ? (v < 300 ? SKY : C.acc) : ROSE)} /></div>
        <Vach at={s(b, 10)} x={L + xV(250)} top={T + 60} h={444} c={C.ink} t="250k: không một ai" />
        <Phase from={s(b, 8)} to={s(b, 14) - 2}><Pop at={s(b, 8)} style={{ left: L - 30, top: T + 120, width: 260, textAlign: "center", font: `800 50px ${DISPLAY}` }}>~100k</Pop><Pop at={s(b, 9)} style={{ left: L + xV(600) - 130, top: T + 290, width: 260, textAlign: "center", font: `800 50px ${DISPLAY}` }}>~600k</Pop></Phase>
        <Pop at={s(b, 14)} style={{ left: L - 30, top: T + 110, width: 260, textAlign: "center" }}><Tag color="#0369A1" bg="#E0F2FE" size={42}>khách lẻ</Tag></Pop><Pop at={w(b, 14, "khách", )+12} style={{ left: L + xV(600) - 130, top: T + 280, width: 260, textAlign: "center" }}><Tag size={42}>khách sỉ</Tag></Pop><Note left={L} top={830}>40 đơn · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const RAW = Q4.flatMap(([v, k]) => Array.from({ length: k }, (_, j) => v + (((j * 37 + v) % 11) - 5) * 4));
const Bin: React.FC<{ bin: number; at: number; c: string; hmax: number }> = ({ bin, at, c, hmax }) => { const f = useCurrentFrame(), n = Math.ceil(800 / bin), k = Array.from({ length: n }, (_, i) => RAW.filter((v) => v >= i * bin && v < (i + 1) * bin).length), m = Math.max(...k), g = lerp(f, at, at + 16, 0, 1); return <svg width={480} height={hmax + 8}>{k.map((v, i) => <rect key={i} x={(i * 480) / n + 1} width={480 / n - 2} y={hmax - (v / m) * hmax * g} height={(v / m) * hmax * g} rx={n > 40 ? 1 : 5} fill={c} />)}<path d={`M0 ${hmax + 2} H480`} stroke="#A8A29E" strokeWidth={5} /></svg>; };
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t6 = s(b, 6), A: [string, string, D, number][] = [["cái chuông", "xài trung bình", Q1, s(b, 2)], ["bị lệch", "xài trung vị", Q2, s(b, 3)], ["đuôi dài", "tách đơn khổng lồ", Q3, s(b, 4)], ["hai bướu", "tách hai nhóm", Q4, s(b, 5)]];
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Mid at={0} top={90} size={52}>Thấy dáng rồi, <Acc>làm gì?</Acc></Mid>
        {A.map(([n, d, q, at], i) => <Pop key={n} at={i * 4} style={{ left: 180 + (i % 2) * 790, top: 180 + Math.floor(i / 2) * 325, width: 770 }}><Card style={{ height: 305, padding: "26px 34px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 34, outline: f >= at && (i === 3 || f < A[i + 1][3]) ? `6px solid ${MAU[i]}` : undefined }}><div style={{ position: "relative" }}><Dang q={q} at={4 + i * 4} c={MAU[i]} W={330} bh={9} seq={0.2} ticks={[]} />{i === 2 && <div style={{ position: "absolute", left: 322, top: 205, width: 14, height: 9, background: C.bad }} />}</div><div><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>{n}</div><Pop at={at} style={{ position: "relative", font: `800 44px/1.25 ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{d}</Pop></div></Card></Pop>)}
        <Note left={180} top={835}>hình minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={110} size={54}><Swap at={t6} base={<>Cùng 40 đơn, <Acc>đổi cỡ ô</Acc></>} steps={[[s(b, 10), <>Bướu thật, <Acc>đổi cỡ vẫn còn</Acc></>], [s(b, 9), <>Thử <Acc>vài cỡ ô</Acc></>]]} /></Mid>
        {([["ô 800k", "một cục", 800, s(b, 7), "#A8A29E"], ["ô 50k", "hai bướu", 50, s(b, 9), ROSE], ["ô 10k", "lởm chởm", 10, s(b, 8), "#A8A29E"]] as [string, string, number, number, string][]).map(([t, d, bn, at, c], i) => <Pop key={t} at={at} style={{ left: 150 + i * 545, top: 220, width: 530 }}><Card style={{ height: 520, padding: "30px 25px", boxSizing: "border-box", outline: i === 1 ? `6px solid ${ROSE}` : undefined }}><div style={{ display: "flex", justifyContent: "space-between", font: `700 40px ${FONT}`, marginBottom: 34 }}><span>{t}</span><span style={{ color: i === 1 ? "#BE123C" : C.ink3 }}>{d}</span></div><Bin bin={bn} at={at} c={c} hmax={350} /></Card></Pop>)}<Note left={150} top={790}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t5 = s(b, 5), split = f >= s(b, 4);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Pop at={0} style={{ left: 260, top: 95, width: 1400 }}><AppWindow title="Chat"><div style={{ height: 690, position: "relative" }}>
          <Phase from={0} to={s(b, 3) - 2}><Pop at={w(b, 0, "đếm")} style={{ right: 36, top: 28 }}><UserBubble>Đếm số đơn tháng này theo từng khoảng 50 nghìn, vẽ cột</UserBubble></Pop></Phase><Phase from={s(b, 3)}><Pop at={w(b, 3, "tách")} style={{ right: 36, top: 28 }}><UserBubble>Tách khách lẻ, khách sỉ</UserBubble></Pop></Phase>
          <div style={{ position: "absolute", left: 70, top: 130 }}><Dang q={Q4} at={s(b, 1)} c={(v) => (split && v < 300 ? SKY : C.acc)} W={1260} bh={20} seq={0.3} /></div><Vach at={w(b, 2, "đường")} x={70 + xV(250, 1260)} top={170} h={440} c={C.bad} t="trung bình 250k" />
          <Pop at={s(b, 4)} style={{ left: 900, top: 210 }}>{[["khách lẻ: 28 đơn", SKY], ["khách sỉ: 12 đơn", C.acc]].map(([t, c]) => <div key={t} style={{ display: "flex", gap: 18, alignItems: "center", font: `700 40px/64px ${FONT}` }}><span style={{ width: 40, height: 40, borderRadius: 8, background: c }} />{t}</div>)}</Pop></div></AppWindow></Pop><Note left={260} top={855}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Mid at={t5} top={120} size={54}>Lúc bán phải <Acc>có ghi</Acc></Mid><Pop at={t5 + 6} style={{ left: 380, top: 240, width: 1160 }}><Card style={{ padding: 0, overflow: "hidden" }}>{[["đơn", "giá", "loại khách"], ["DH-101", "100k", "lẻ"], ["DH-102", "600k", "sỉ"], ["DH-103", "150k", ""]].map((r, i) => <div key={i} style={{ display: "flex", height: 112, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, background: i ? undefined : "#F5F5F4", font: `700 ${i ? 46 : 38}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: 386, paddingLeft: 44, boxSizing: "border-box" }}>{k === 2 && i ? (v ? <Pop at={w(b, 5, "ai") + i * 8} style={{ position: "relative", display: "inline-block" }}><Tag size={38} color={v === "lẻ" ? "#0369A1" : C.accInk} bg={v === "lẻ" ? "#E0F2FE" : C.accSoft}>{v}</Tag></Pop> : <span style={{ display: "inline-block", width: 220, height: 60, border: `4px dashed ${C.bad}`, borderRadius: 14, verticalAlign: "middle" }} />) : v}</span>)}</div>)}</Card></Pop><Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 740, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={46}>máy không đoán giùm</Tag></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const NguoiDung: React.FC<{ h: number; fat: number; c: string }> = ({ h, fat, c }) => <svg width={300} height={560} viewBox="0 0 300 560"><rect x={50} y={500} width={200} height={50} rx={14} fill="#44403C" /><rect x={112} y={510} width={76} height={30} rx={6} fill="#D9F99D" /><text x={150} y={533} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={23} fill="#1A2E05">60 kg</text><g transform={`translate(150 500)`}><path d={`M${-fat * 0.3} ${-h * 0.45} V0 M${fat * 0.3} ${-h * 0.45} V0`} stroke="#292524" strokeWidth={fat * 0.42} /><rect x={-fat * 0.66} y={-h * 0.8} width={fat * 1.32} height={h * 0.42} rx={fat * 0.4} fill={c} /><path d={`M${-fat * 0.6} ${-h * 0.73} L${-fat * 0.95} ${-h * 0.42} M${fat * 0.6} ${-h * 0.73} L${fat * 0.95} ${-h * 0.42}`} stroke={c} strokeWidth={fat * 0.3} strokeLinecap="round" /><rect x={-13} y={-h * 0.85} width={26} height={h * 0.08} fill="#E8B48F" /><circle cy={-h * 0.9} r={36} fill="#F2C5A0" /><path d={`M-37 ${-h * 0.9} a37 37 0 0 1 74 0 q-20 -18 -44 -16 q-20 2 -30 16Z`} fill="#292524" /><circle cx={-12} cy={-h * 0.9 + 4} r={3.6} fill="#292524" /><circle cx={12} cy={-h * 0.9 + 4} r={3.6} fill="#292524" /><path d={`M-10 ${-h * 0.9 + 16} q10 9 20 0`} fill="none" stroke="#9A3412" strokeWidth={3.5} strokeLinecap="round" /></g></svg>;
const B05: React.FC = () => {
  const b = "05";
  const t3 = s(b, 3), t4 = s(b, 4);
  return (
    <>
      <Phase from={0} to={t3 - 2}><Mid at={0} top={110} size={54}>Cùng <Acc>60 ký</Acc></Mid><Pop at={s(b, 1)} style={{ left: 520, top: 220 }}><NguoiDung h={470} fat={56} c={C.acc} /></Pop><Pop at={s(b, 1) + 8} style={{ left: 1100, top: 220 }}><NguoiDung h={330} fat={88} c={SKY} /></Pop><Pop at={s(b, 2)} style={{ left: 860, top: 420, width: 200, textAlign: "center", font: `800 170px ${DISPLAY}`, color: C.acc }}>?</Pop></Phase>
      <Phase from={t3} to={t4 - 2}><Pop at={t3} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.05em" }}>“Cho tôi xem <Acc>cái dáng</Acc>”</Pop>{[Q1, Q2, Q3, Q4].map((q, i) => <Pop key={i} at={t3 + 14 + i * 5} style={{ left: 160 + i * 410, top: 370, width: 370 }}><Card style={{ padding: "30px 20px 12px" }}><Dang q={q} at={t3 + 20 + i * 5} c={MAU[i]} W={326} bh={11} seq={0.5} ticks={[]} /><div style={{ textAlign: "center", font: `800 48px ${DISPLAY}`, marginTop: -4 }}>250k</div></Card></Pop>)}</Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Xếp gạch" },
  "02": { S: B02, tag: "Chuông và lệch" },
  "03": { S: B03, tag: "Đuôi dài, hai bướu" },
  "04": { S: B04, tag: "Làm gì tiếp" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_HINHDANG = LV.total;
export const LongHinhDang = LV.Video;

