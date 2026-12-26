import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, EMERALD, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon } from "./illus";
import { Quan } from "./LongTrongSo";
import TJ from "../../videos/mua-vu-tet-seasonality/timings.json";
import BJ from "../../videos/mua-vu-tet-seasonality/beats.json";
import { Moc } from "./mem";

/* BẢN DÀI "Con dốc mùa vụ" (slug mua-vu-tet-seasonality). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ (triệu): cả năm 1.200, tháng trung bình 100; cột và đường vẽ đúng tỷ lệ. Ngày Tết là ngày thật. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "mua-vu-tet-seasonality");
([["hai trăm sáu mươi triệu.", "260 triệu."], ["một trăm triệu.", "100 triệu."], ["sáu mươi sáu triệu.", "66 triệu."], ["hai trăm tám mươi sáu triệu.", "286 triệu."], ["hai mươi chín tháng một.", "29 tháng 1."], ["mười bảy tháng hai.", "17 tháng 2."], ["không phẩy sáu.", "0,6."], ["hai phẩy sáu.", "2,6."]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const NAM = [130, 260, 60, 70, 70, 65, 65, 85, 95, 80, 100, 120];
if (NAM.reduce((a, b) => a + b, 0) !== 1200) throw new Error("tổng năm phải là 1.200");
const vn = (x: number) => x.toFixed(x % 1 && Math.round(x * 100) % 10 ? 2 : 1).replace(".", ",");
const XAM = "#A8A29E";

/* ---- xe đạp: đường thung lũng, trái đi xuống, phải đi lên ---- */
const GW = 1920;
const yD = (x: number) => 330 - 190 * Math.cos((x / GW) * Math.PI * 2);
const gocD = (x: number) => Math.atan((190 * Math.PI * 2) / GW * Math.sin((x / GW) * Math.PI * 2));
/** khớp gối: từ hông h tới bàn đạp p, hai đoạn dài l */
const goi = (h: number[], p: number[], l: number) => { const dx = p[0] - h[0], dy = p[1] - h[1], d = Math.min(Math.hypot(dx, dy), 2 * l - 0.1), k = Math.sqrt(l * l - (d * d) / 4), n = Math.hypot(dx, dy); return [(h[0] + p[0]) / 2 + (dy / n) * k, (h[1] + p[1]) / 2 - (dx / n) * k]; };
const XeDap: React.FC<{ lan: number; dap: number; met?: boolean; vui?: boolean }> = ({ lan, dap, met, vui }) => {
  const bb = [-4, -42], hip = [-24, -118], chan = (a: number) => [bb[0] + 17 * Math.cos(a), bb[1] + 17 * Math.sin(a)], P = [chan(dap), chan(dap + Math.PI)], vai = [18, -178], Banh = ({ x }: { x: number }) => <g transform={`translate(${x} -40) rotate(${(lan * 180) / Math.PI})`}><circle r={37} fill="none" stroke="#334155" strokeWidth={8} /><circle r={31} fill="none" stroke="#CBD5E1" strokeWidth={3} /><path d="M-34 0 H34 M0 -34 V34 M-24 -24 L24 24 M24 -24 L-24 24" stroke={XAM} strokeWidth={2} /><circle r={5} fill="#292524" /></g>;
  const Chan = ({ i, c }: { i: number; c: string }) => { const k = goi(hip, P[i], 49); return <><path d={`M${hip} L${k} L${P[i]}`} fill="none" stroke={c} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${P[i][0] - 7} ${P[i][1] + 4} h20`} stroke="#292524" strokeWidth={10} strokeLinecap="round" /></>; };
  return <g><Banh x={-64} /><Banh x={66} /><Chan i={1} c="#1E3A5F" /><path d={`M-64 -40 L${bb} L46 -98 L-20 -98 L-64 -40 M${bb} L-26 -108 M44 -112 L66 -40`} fill="none" stroke={C.bad} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" /><path d="M-40 -110 H-12" stroke="#292524" strokeWidth={9} strokeLinecap="round" /><path d="M43 -114 L60 -122" stroke="#292524" strokeWidth={7} strokeLinecap="round" /><circle cx={bb[0]} cy={bb[1]} r={11} fill="none" stroke="#57534E" strokeWidth={4} /><Chan i={0} c="#2B5A8C" />
    <path d={`M${hip} L${vai}`} stroke={C.acc} strokeWidth={36} strokeLinecap="round" /><path d={`M20 -172 L40 -140 L58 -122`} fill="none" stroke="#F2C5A0" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /><path d="M20 -172 L34 -150" stroke="#5B21B6" strokeWidth={15} strokeLinecap="round" />
    <g transform="translate(34 -218)"><circle r={23} fill="#F2C5A0" /><path d="M-25 -2 Q-26 -28 0 -28 Q26 -28 26 -4Z" fill={AMBER} /><path d="M-8 -27 V-5 M8 -27 V-5" stroke="#B45309" strokeWidth={3} /><circle cx={10} cy={3} r={3} fill="#292524" />{met ? <path d="M8 13 q5 -5 10 0" fill="none" stroke="#9A3412" strokeWidth={3} strokeLinecap="round" /> : <path d="M6 10 q6 7 12 0" fill="none" stroke="#9A3412" strokeWidth={3} strokeLinecap="round" />}{met && <path d="M-30 -12 q-8 10 0 13 q8 -3 0 -13Z M-42 -30 q-7 8 0 11 q7 -3 0 -11Z" fill="#38BDF8" />}{vui && <path d="M-40 0 h-34 M-40 16 h-50 M-40 32 h-30" stroke={XAM} strokeWidth={5} strokeLinecap="round" />}</g></g>;
};
const Doc: React.FC<{ x: number; dap: number; met?: boolean; vui?: boolean; top?: number; nhan?: boolean }> = ({ x, dap, met, vui, top = 230, nhan = true }) => <svg width={GW} height={1080 - top} style={{ position: "absolute", left: 0, top, overflow: "visible" }}><path d={`M-60 ${yD(-60)} ` + Array.from({ length: 103 }, (_, i) => `L${i * 20 - 60} ${yD(i * 20 - 60).toFixed(1)}`).join(" ") + ` V${1140 - top} H-60Z`} fill="#BEE58A" /><path d={`M-60 ${yD(-60) + 70} ` + Array.from({ length: 103 }, (_, i) => `L${i * 20 - 60} ${(yD(i * 20 - 60) + 70 + Math.sin(i / 7) * 16).toFixed(1)}`).join(" ") + ` V${1140 - top} H-60Z`} fill="#A5D66F" />{[90, 250, 520, 690, 1010, 1180, 1390, 1730, 1860].map((x, i) => <g key={x} transform={`translate(${x} ${yD(x) + 34 + (i % 3) * 30})`}><path d="M-13 0 Q-11 -12 -16 -19 M0 0 V-25 M13 0 Q11 -12 16 -19" fill="none" stroke="#5E9A2F" strokeWidth={5} strokeLinecap="round" />{i % 2 ? <><circle cx={34} cy={-10} r={8} fill="#fff" /><circle cx={34} cy={-10} r={3.6} fill="#F59E0B" /></> : null}</g>)}<path d={Array.from({ length: 103 }, (_, i) => `${i ? "L" : "M"}${i * 20 - 60} ${yD(i * 20 - 60).toFixed(1)}`).join(" ")} fill="none" stroke="#6BAA3A" strokeWidth={14} strokeLinecap="round" />{nhan && <><text x={360} y={yD(360) + 150} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={54} fill="#3F6212">tháng Tết</text><text x={1560} y={yD(1560) + 150} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={54} fill="#3F6212">tháng ba</text></>}<g transform={`translate(${x} ${yD(x) - 5}) rotate(${(gocD(x) * 180) / Math.PI})`}><XeDap lan={x / 40} dap={dap} met={met} vui={vui} /></g></svg>;

const VIEN = Array.from({ length: 12 }, (_, i) => `${(Math.cos(i * 0.5236) * 6).toFixed(1)}px ${(Math.sin(i * 0.5236) * 6).toFixed(1)}px 0 #FAFAF9`).join(", ");
const Cot12: React.FC<{ at: number; W?: number; H: number; hs?: number; nen?: number; mau?: (v: number) => string }> = ({ at, W = 1500, H, hs, nen, mau }) => { const f = useCurrentFrame(), cw = W / 12, k = H / 280; return <div style={{ position: "relative", width: W, height: H + 70 }}>{NAM.map((v, i) => { const g = lerp(f, at + i * 2, at + i * 2 + 14, 0, 1); return <React.Fragment key={i}><div style={{ position: "absolute", left: i * cw + 12, top: H - v * k * g, width: cw - 24, height: v * k * g, borderRadius: "10px 10px 0 0", background: mau ? mau(v) : i === 1 ? C.bad : "#C4B5FD" }} />{i === 11 && nen !== undefined && <div style={{ position: "absolute", left: 0, top: H - 100 * k - 2, width: W * lerp(f, nen, nen + 18, 0, 1), borderTop: `5px dashed ${C.ink}`, zIndex: 0 }} />}<div style={{ position: "absolute", left: i * cw, top: H + 14, width: cw, textAlign: "center", font: `600 36px ${FONT}`, color: C.ink3 }}>T{i + 1}</div>{hs !== undefined && f >= hs + i * 3 ? <Pop at={hs + i * 3} style={{ zIndex: 1, left: i * cw - 10, top: H - v * k - 66, width: cw + 20, textAlign: "center", font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em", textShadow: VIEN }}>{vn(v / 100)}</Pop> : <Pop at={at + 12 + i * 2} style={{ zIndex: 1, left: i * cw, top: H - v * k - 54, width: cw, textAlign: "center", font: `700 38px ${FONT}`, color: C.ink2, textShadow: VIEN }}>{v}</Pop>}</React.Fragment>; })}<div style={{ position: "absolute", left: 0, top: H, width: W, height: 5, background: XAM }} /></div>; };

/* ---------- 00 ---------- */
const Ke: React.FC<{ day: boolean; at: number }> = ({ day, at }) => <div style={{ width: 620 }}>{[0, 1, 2].map((r) => <div key={r} style={{ height: 150, borderBottom: "16px solid #C68A4E", boxShadow: "0 7px 0 -1px #96602F", display: "flex", alignItems: "flex-end", gap: 14, padding: "0 16px" }}>{day && Array.from({ length: 6 }, (_, i) => <Pop key={i} at={at + (17 - r * 6 - i) * 1.5} style={{ position: "relative" }}><svg width={84} height={116} viewBox="0 0 84 116"><rect x={6} y={22} width={72} height={92} rx={15} fill="#E8F4FB" /><path d="M6 42 H78 V99 a15 15 0 0 1 -15 15 H21 a15 15 0 0 1 -15 -15Z" fill={["#F0566B", "#F9B32F", "#6FBF4B"][(i + r) % 3]} /><path d="M62 24 a15 15 0 0 1 16 14 V99 a15 15 0 0 1 -15 15 H58 Q70 70 62 24Z" fill="#1C1008" opacity={0.15} /><path d="M15 38 V96" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.55} /><rect x={12} y={3} width={60} height={22} rx={6} fill="#C0392B" /><path d="M20 9 H58" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" opacity={0.5} /><path d="M12 18 H72" stroke="#1C1008" strokeWidth={3} opacity={0.22} /><rect x={17} y={54} width={50} height={33} rx={6} fill="#FFFBF2" /><text x={42} y={77} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={22} fill="#92400E">mứt</text></svg></Pop>)}</div>)}</div>;
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t8 = s(b, 8), k = 1.75, C3: [string, number, string, number][] = [["bán tháng Tết", 260, C.acc, s(b, 1)], ["nhập tháng sau", 260, AMBER, s(b, 2)], ["bán tháng sau", 60, C.acc, s(b, 3)]];
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Mid at={0} top={90} size={54}><Swap at={0} base={<>Shop <Acc>bánh mứt</Acc></>} steps={[[s(b, 4), <>Ôm <Acc c={C.bad}>nguyên kho</Acc></>]]} /></Mid><Pop at={0} style={{ left: 170, top: 330 }}><Quan c={C.bad} size={420} /></Pop>
        {C3.map(([n, v, c, at], i) => { const g = lerp(f, at, at + 18, 0, 1); return <React.Fragment key={n}><div style={{ position: "absolute", left: 760 + i * 330, top: 720 - v * k * g, width: 230, height: v * k * g, background: c, borderRadius: "18px 18px 0 0" }} /><Pop at={at + 8} style={{ left: 740 + i * 330, top: 720 - v * k - 92, width: 270, textAlign: "center", font: `800 76px ${DISPLAY}`, letterSpacing: "-.04em" }}>{v}</Pop><Pop at={at} style={{ left: 720 + i * 330, top: 735, width: 310, textAlign: "center", font: `600 38px ${FONT}`, color: C.ink2 }}>{n}</Pop></React.Fragment>; })}<div style={{ position: "absolute", left: 720, top: 720, width: 980, height: 5, background: XAM }} />
        <Pop at={s(b, 4)} style={{ left: 1420, top: 265 }}><div style={{ width: 230, height: 200 * k, border: `5px dashed ${C.bad}`, borderBottom: "none", borderRadius: "18px 18px 0 0", boxSizing: "border-box", display: "grid", placeItems: "center", textAlign: "center", font: `800 52px/1.1 ${DISPLAY}`, color: C.bad }}><span style={{ marginTop: 40 }}>dư<br />200</span></div></Pop><Note left={720} top={810}>triệu đồng · tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t8 - 2}><Mid at={t5} top={90} size={54}><Swap at={t5} base={<>Tết năm sau: <Acc>nhập dè dặt</Acc></>} steps={[[s(b, 7), <>Chưa tới giao thừa, <Acc c={C.bad}>trống trơn</Acc></>]]} /></Mid><Pop at={t5} style={{ left: 650, top: 200 }}><Ke day={f < w(b, 7, "kệ")} at={t5 + 4} /></Pop><Pop at={w(b, 7, "trống")} style={{ left: 0, right: 0, top: 730, textAlign: "center" }}><Tag size={50} color={C.bad} bg="#FEF2F2">hết hàng</Tag></Pop><Note left={650} top={820} /></Phase>
      <Phase from={t8}>{f < s(b, 10) ? <><Pop at={t8} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em" }}>Vừa <Acc c="#B45309">ôm hàng</Acc>, vừa <Acc c={C.bad}>cháy hàng</Acc></Pop><Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 430, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em", color: C.ink3 }}>Lỗi tại ai?</Pop></> : <><Mid at={s(b, 10)} top={110} size={64}>Tại <Acc>con dốc</Acc></Mid><Doc x={300 + (f - s(b, 10)) * 9} dap={0.6} vui nhan={false} /></>}</Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7);
  const x = f < t1 ? 180 + f * 0.8 : f < t3 ? lerp(f, t1, t3, 180 + t1 * 0.8, 960) : f < t5 ? lerp(f, t3, t5, 960, 1420) : lerp(f, t5, t5 + 200, 1420, 1500), len = x > 970;
  return (
    <>
      <Mid at={0} top={80} size={54}><Swap at={0} base={<>Bán hàng như <Acc>đạp xe</Acc></>} steps={[[s(b, 8), <>Con dốc thì <Acc>đo được</Acc></>], [t7, <>Muốn biết chân khoẻ, <Acc>trừ con dốc ra</Acc></>], [t6, <>Chậm, <Acc>đâu phải chân yếu</Acc></>], [t5, <>Nhanh, <Acc>đâu phải chân khoẻ</Acc></>], [t3, <>Tháng ba: <Acc c={C.bad}>lên dốc</Acc></>], [t1, <>Tháng Tết: <Acc c={C.ok}>xuống dốc</Acc></>]]} /></Mid>
      <Doc x={x} dap={len ? f / 5 : 0.6} met={len && f >= s(b, 4)} vui={f >= t1 && !len} />
      <Pop at={t7 + 6} style={{ left: 660, top: 230, width: 600 }}><Card style={{ textAlign: "center", padding: "26px 20px", font: `800 54px/1.35 ${DISPLAY}`, letterSpacing: "-.03em" }}>doanh thu <span style={{ color: C.ink3 }}>÷</span> <Acc c="#4D7C0F">con dốc</Acc><br />= <Acc>chân của mình</Acc></Card></Pop>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t8 = s(b, 8), t9 = s(b, 9);
  return (
    <>
      <Mid at={0} top={80} size={52}><Swap at={0} base={<>Cả năm ngoái: <Acc>1.200 triệu</Acc></>} steps={[[t9, <>Dưới 1: <Acc c={C.bad}>lên dốc</Acc></>], [t8, <>Trên 1: <Acc c={C.ok}>xuống dốc</Acc></>], [s(b, 5), <>Gọi là <Acc>hệ số mùa</Acc></>], [s(b, 4), <>Tháng ba: 60 ÷ 100 = <Acc>0,6</Acc></>], [s(b, 3), <>Tháng Tết: 260 ÷ 100 = <Acc>2,6</Acc></>], [t2, <>Lấy từng tháng, <Acc>chia cho 100</Acc></>], [s(b, 1), <>Tháng trung bình: <Acc>100</Acc></>]]} /></Mid>
      <div style={{ position: "absolute", left: 180, top: 230 }}><Cot12 at={4} H={500} nen={s(b, 1)} hs={s(b, 5)} mau={(v) => (f >= t9 ? (v < 100 ? C.bad : "#D6D3D1") : f >= t8 ? (v > 100 ? C.ok : "#D6D3D1") : f >= s(b, 4) && f < s(b, 5) ? (v === 60 ? C.acc : "#DDD6FE") : f >= s(b, 3) && f < s(b, 4) ? (v === 260 ? C.acc : "#DDD6FE") : C.acc)} /></div>
      <Pop at={s(b, 1) + 12} style={{ left: 1690, top: 526 }}><Tag size={38} color={C.ink} bg="#F5F5F4">100</Tag></Pop><Note left={180} top={830}>triệu đồng mỗi tháng · số minh hoạ</Note>
    </>
  );
};

/* ---------- 03 ---------- */
const PhepTinh: React.FC<{ it: [string, string, string, number][] }> = ({ it }) => <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", alignItems: "flex-start", gap: 34 }}>{it.map(([v, l, c, at], i) => <Pop key={i} at={at} style={{ position: "relative" }}>{l ? <Card style={{ width: 420, height: 270, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, outline: i === it.length - 1 ? `6px solid ${c}` : undefined }}><div style={{ font: `800 130px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: c }}>{v}</div><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>{l}</div></Card> : <div style={{ font: `800 100px/270px ${DISPLAY}`, color: C.ink3 }}>{v}</div>}</Pop>)}</div>;
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t5 = s(b, 5), t8 = s(b, 8), t11 = s(b, 11), g = (a: number) => lerp(f, a, a + 18, 0, 1), k = 1.6;
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 330, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em" }}>Có hệ số, <Acc>làm hai chuyện</Acc></Pop></Phase>
      <Phase from={t1} to={t5 - 2}><Mid at={t1} top={120} size={54}>1. <Acc>Chân mình</Acc> khoẻ không?</Mid><PhepTinh it={[["66", "tháng ba năm nay", C.ink, s(b, 2)], ["÷", "", "", s(b, 4)], ["0,6", "hệ số tháng ba", "#4D7C0F", s(b, 4) + 4], ["=", "", "", w(b, 4, "ra")], ["110", "nền năm nay", C.acc, w(b, 4, "ra") + 4]]} /><Phase from={s(b, 3)} to={s(b, 4)}><Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 590, textAlign: "center" }}><Tag size={46} color={C.bad} bg="#FEF2F2">nghe thảm</Tag></Pop></Phase><Note left={260} top={760}>triệu đồng · số minh hoạ</Note></Phase>
      <Phase from={t5} to={t8 - 2}><Mid at={t5} top={110} size={54}><Swap at={t5} base={<>So <Acc>cái nền</Acc> với cái nền</>} steps={[[s(b, 6), <>Đang <Acc c={C.ok}>khoẻ lên 10%</Acc></>]]} /></Mid>{([["năm ngoái", 100, "#C4B5FD", t5 + 2], ["năm nay", 110, C.acc, s(b, 6)]] as [string, number, string, number][]).map(([n, v, c, at], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 420 + i * 330, top: 730 - v * 3.8 * g(at), width: 250, height: v * 3.8 * g(at), background: c, borderRadius: "18px 18px 0 0" }} /><Pop at={at + 8} style={{ left: 400 + i * 330, top: 730 - v * 3.8 - 94, width: 290, textAlign: "center", font: `800 78px ${DISPLAY}`, letterSpacing: "-.04em" }}>{v}</Pop><Pop at={at} style={{ left: 400 + i * 330, top: 745, width: 290, textAlign: "center", font: `600 42px ${FONT}`, color: C.ink2 }}>{n}</Pop></React.Fragment>)}<div style={{ position: "absolute", left: 380, top: 730, width: 660, height: 5, background: XAM }} /><Pop at={s(b, 7)} style={{ left: 1150, top: 440 }}><Tag size={56} color={C.ok} bg="#ECFDF5">khỏi cắt ai hết</Tag></Pop><Note left={380} top={830}>nền = doanh thu ÷ hệ số · số minh hoạ</Note></Phase>
      <Phase from={t8} to={t11 - 2}><Mid at={t8} top={120} size={54}>2. <Acc>Nhập hàng</Acc> cho tháng tới</Mid><PhepTinh it={[["110", "nền năm nay", C.ink, w(b, 9, "nền")], ["×", "", "", w(b, 9, "nhân")], ["2,6", "hệ số tháng Tết", "#4D7C0F", w(b, 9, "nhân") + 4], ["=", "", "", s(b, 10)], ["286", "tháng Tết tới", C.acc, s(b, 10) + 4]]} /><Note left={260} top={760}>triệu đồng · số minh hoạ</Note></Phase>
      <Phase from={t11}><Mid at={t11} top={95} size={54}><Swap at={t11} base={<>Nhập <Acc>theo con dốc</Acc></>} steps={[[s(b, 13), <>Đừng nhập <Acc c={C.bad}>theo tháng vừa rồi</Acc></>]]} /></Mid>{([["tháng Tết", 286, "110 × 2,6", t11 - 10], ["tháng sau", 66, "110 × 0,6", t11 + 8]] as [string, number, string, number][]).map(([n, v, l, at], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 420 + i * 420, top: 730 - v * k * g(at), width: 280, height: v * k * g(at), background: C.acc, borderRadius: "18px 18px 0 0" }} /><Pop at={at + 8} style={{ left: 380 + i * 420, top: 730 - v * k - 92, width: 360, textAlign: "center", font: `800 78px ${DISPLAY}`, letterSpacing: "-.04em" }}>{v}</Pop><Pop at={at} style={{ left: 380 + i * 420, top: 745, width: 360, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink2 }}>{n}<br />{l}</Pop></React.Fragment>)}<div style={{ position: "absolute", left: 360, top: 730, width: 830, height: 5, background: XAM }} /><Pop at={s(b, 13)} style={{ left: 840, top: 730 - 286 * k }}><div style={{ width: 280, height: 220 * k - 110, border: `5px dashed ${C.bad}`, borderBottom: "none", borderRadius: "18px 18px 0 0", boxSizing: "border-box", display: "grid", placeItems: "center", textAlign: "center", font: `700 42px/1.25 ${FONT}`, color: C.bad }}>nhập y vậy<br />là ôm 220</div></Pop><Note left={360} top={860}>triệu đồng · số minh hoạ</Note></Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t6 = s(b, 6), t9 = s(b, 9), PX = 24, L = 330, gop = s(b, 5);
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 330, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>Ba chỗ</Acc> dễ vấp</Pop></Phase>
      <Phase from={t1} to={t6 - 2}>
        <Mid at={t1} top={100} size={54}><Swap at={t1} base={<>1. <Acc>Tết biết chạy</Acc></>} steps={[[gop, <>Gộp tháng 1 + 2 <Acc>thành một cụm</Acc></>]]} /></Mid>
        <Pop at={t1 + 4} style={{ left: L, top: 225, width: 59 * PX, display: "flex", font: `700 44px ${FONT}`, color: C.ink3 }}><span style={{ width: 31 * PX, textAlign: "center" }}>tháng 1</span><span style={{ width: 28 * PX, textAlign: "center" }}>tháng 2</span></Pop>
        {([["2025", 29, "29/1", s(b, 2)], ["2026", 48, "17/2", s(b, 3)]] as [string, number, string, number][]).map(([y, d, n, at], i) => <React.Fragment key={y}><Pop at={at} style={{ left: 150, top: 340 + i * 200, font: `800 60px ${DISPLAY}` }}>{y}</Pop><Pop at={at} style={{ left: L, top: 310 + i * 200 }}><div style={{ width: 59 * PX, height: 130, borderRadius: 20, overflow: "hidden", display: "flex", boxShadow: `inset 0 0 0 2px ${C.line}` }}>{Array.from({ length: 59 }, (_, k) => { const truoc = k + 1 <= d && k + 1 > d - 14; return <div key={k} style={{ width: PX, borderRight: "1px solid #fff", background: k + 1 === d ? C.bad : truoc ? "#FCA5A5" : k < 31 ? "#EDE9FE" : "#E0F2FE" }} />; })}</div></Pop><Pop at={at + 8} style={{ left: L + (d - 0.5) * PX - 90, top: 262 + i * 200 + 183, width: 180, textAlign: "center", font: `800 42px ${FONT}`, color: C.bad }}>Tết {n}</Pop></React.Fragment>)}
        <Phase from={s(b, 4)} to={gop}><Pop at={s(b, 4)} style={{ left: L, top: 730 }}><Tag size={44} color={C.bad} bg="#FEF2F2">hệ số tháng 2 năm này, gắn qua năm kia là trật</Tag></Pop></Phase><Moc tu={gop}><div style={{ position: "absolute", left: L - 14, top: 296, width: (59 * PX + 28) * lerp(f, gop, gop + 18, 0, 1), height: 400, border: `7px solid ${C.acc}`, borderRadius: 28, boxSizing: "border-box" }} /></Moc><Pop at={gop + 10} style={{ left: L, top: 730 }}><Tag size={44}>một cụm “mùa Tết”</Tag></Pop><Note left={L} top={830}>đỏ nhạt: hai tuần trước Tết</Note>
      </Phase>
      <Phase from={t6} to={t9 - 2}><Mid at={t6} top={110} size={54}>2. Một năm <Acc>chưa đủ</Acc></Mid>{([["năm 1", "1,8", t6 + 6], ["năm 2", "2,1", s(b, 8)], ["năm 3", "1,95", s(b, 8) + 8]] as [string, string, number][]).map(([n, v, at], i) => <Pop key={n} at={at} style={{ left: 200 + i * 300, top: 270, width: 280 }}><Card style={{ height: 280, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>{n}</div><div style={{ font: `800 104px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: f < s(b, 8) && f >= s(b, 7) ? C.bad : C.ink }}>{v}</div></Card></Pop>)}<Phase from={s(b, 7)} to={s(b, 8)}><Pop at={s(b, 7)} style={{ left: 200, top: 580 }}><Tag size={44} color={C.bad} bg="#FEF2F2">lỡ năm đó hên?</Tag></Pop></Phase><Pop at={w(b, 8, "chia")} style={{ left: 1110, top: 350, font: `800 100px ${DISPLAY}`, color: C.ink3 }}>→</Pop><Pop at={w(b, 8, "chia") + 6} style={{ left: 1260, top: 270, width: 440 }}><Card style={{ height: 280, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, outline: `6px solid ${C.acc}` }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>chia đều</div><div style={{ font: `800 130px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.acc }}>1,95</div></Card></Pop><Note left={200} top={680}>hệ số cụm Tết · số minh hoạ</Note></Phase>
      <Phase from={t9}><Mid at={t9} top={110} size={54}>3. Nó không biết <Acc>chuyện mới</Acc></Mid>{([["mở thêm quán", w(b, 10, "mở")], ["đổi giá", w(b, 10, "đổi")]] as [string, number][]).map(([n, at], i) => <Pop key={n} at={at} style={{ left: 330 + i * 640, top: 240, width: 620 }}><Card style={{ height: 380, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}>{i ? <Icon name="money" size={170} color={EMERALD} /> : <div style={{ display: "flex", gap: 14 }}><Quan c={C.bad} size={200} /><Quan c={SKY} size={200} /></div>}<div style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div></Card></Pop>)}<Pop at={w(b, 10, "thì")} style={{ left: 0, right: 0, top: 690, textAlign: "center" }}><Tag size={50}>chỗ này bạn tự chỉnh</Tag></Pop></Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const N3: [string, number[], string][] = [["2024", [104, 208, 56, 62, 63, 58, 59, 76, 84, 73, 90, 108], "#C4B5FD"], ["2025", [272, 140, 58, 66, 65, 62, 61, 80, 90, 76, 95, 113], SKY], ["2026", NAM, C.acc]];
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5), X = (i: number) => 30 + i * 108, Y = (v: number) => 440 - v * 1.55;
  const cum = N3.map(([y, v]) => { const m = v.reduce((a, c) => a + c, 0) / 12; return [y, (v[0] + v[1]) / 2 / m, v[2] / m, v[10] / m] as [string, number, number, number]; });
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 260, top: 95, width: 1400 }}><AppWindow title="Chat"><div style={{ height: 690, padding: 34, boxSizing: "border-box" }}><Pop at={w(b, 0, "doanh")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu từng tháng, 3 năm gần đây, mỗi năm một đường</UserBubble></Pop><Pop at={w(b, 0, "mỗi")} style={{ position: "relative", marginTop: 22 }}><div style={{ display: "flex", gap: 50, font: `700 38px ${FONT}` }}>{N3.map(([n, , c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 44, height: 12, borderRadius: 6, background: c }} />{n}</span>)}</div>
          <svg width={1330} height={500}>{N3.map(([n, v, c], k) => <path key={n} d={v.map((y, i) => `${i ? "L" : "M"}${X(i)} ${Y(y)}`).join(" ")} fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={lerp(f, w(b, 0, "mỗi") + k * 8, w(b, 0, "mỗi") + 40 + k * 8, 1, 0)} />)}<path d="M0 442 H1260" stroke={XAM} strokeWidth={4} />{NAM.map((_, i) => <text key={i} x={X(i)} y={488} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={32} fill={C.ink3}>T{i + 1}</text>)}<Moc tu={s(b, 1)}><rect x={2} y={20} width={164} height={424} rx={20} fill="none" stroke={C.bad} strokeWidth={6} /></Moc></svg></Pop><Pop at={s(b, 1) + 6} style={{ left: 240, top: 250 }}><Tag size={40} color={C.bad} bg="#FEF2F2">năm nào cũng có</Tag></Pop></div></AppWindow></Pop><Note left={260} top={855}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        <Pop at={t2} style={{ left: 260, top: 95, width: 1400 }}><AppWindow title="Chat"><div style={{ height: 690, padding: 34, boxSizing: "border-box" }}><Pop at={w(b, 2, "mỗi")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Mỗi tháng gấp mấy lần tháng trung bình của năm đó?</UserBubble></Pop><Pop at={s(b, 3)} style={{ position: "relative", display: "flex", justifyContent: "flex-end", marginTop: 20 }}><UserBubble>Gộp tháng 1 với tháng 2 thành mùa Tết</UserBubble></Pop>
          <Pop at={w(b, 3, "gộp")} style={{ position: "relative", marginTop: 30, border: `1px solid ${C.line}`, borderRadius: 20, overflow: "hidden" }}>{[["năm", "mùa Tết (T1+T2)", "tháng 3", "tháng 11"], ...cum.map(([y, a, c, d]) => [y, vn(+a.toFixed(2)), vn(+c.toFixed(2)), vn(+d.toFixed(2))])].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 96 : 66, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, background: i ? undefined : "#F5F5F4", font: `${i ? 700 : 600} ${i ? 46 : 34}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: [260, 430, 320, 300][k], paddingLeft: 36, boxSizing: "border-box", color: i && k === 1 ? C.acc : undefined }}>{v}</span>)}</div>)}</Pop></div></AppWindow></Pop><Note left={260} top={855}>lần so với tháng trung bình · màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Pop at={t5} style={{ left: 0, right: 0, top: 340, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em" }}>Nhập bao nhiêu, <Acc>bạn quyết</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t3 = s(b, 3), x = f < t1 ? lerp(f, 0, t1, 260, 960) : lerp(f, t1, t3, 960, 1500), len = x > 970;
  return (
    <>
      <Phase from={0} to={t3 - 2}><Mid at={0} top={90} size={58}><Swap at={0} base={<>Nhanh? <Acc>Coi chừng xuống dốc</Acc></>} steps={[[s(b, 2), <>Nhìn <Acc>con dốc</Acc> trước đã</>], [t1, <>Chậm? <Acc>Có khi đang lên dốc</Acc></>]]} /></Mid><Doc x={x} dap={len ? f / 5 : 0.6} met={len} vui={!len} nhan={false} /></Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đạp xe" },
  "02": { S: B02, tag: "Đo con dốc" },
  "03": { S: B03, tag: "Dùng hệ số" },
  "04": { S: B04, tag: "Ba chỗ vấp" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CONDOC = LV.total;
export const LongConDoc = LV.Video;
