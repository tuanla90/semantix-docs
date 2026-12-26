import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note, Strike, Arrow,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { It } from "./LongGioHang";
import TJ from "../../videos/du-lieu-ban-giet-model/timings.json";
import BJ from "../../videos/du-lieu-ban-giet-model/beats.json";
import { ti, pha, Moc } from "./mem";

/* BẢN DÀI "Dữ liệu bẩn giết mô hình: sửa sách trước, khoan đổi học trò" (slug du-lieu-ban-giet-model). Kịch bản mới viết từ blog,
   CHƯA thu voice: timings ước lượng. Số trong hình là minh hoạ; thanh 4.200.000 và 4.200 vẽ đúng tỷ lệ 1.000 lần. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "du-lieu-ban-giet-model");
([["chín mươi bốn phần trăm", "94%"], ["một nghìn hai trăm dòng", "1.200 dòng"], ["Một trăm khách", "100 khách"], ["chín mươi bảy trên một trăm", "97 trên 100"], ["một nghìn lần", "1.000 lần"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

type RM = "ok" | "sad" | "blank";
/** cái máy học: màn hình có mặt, hai ăng-ten */
export const May: React.FC<{ size?: number; mood?: RM; c?: string; big?: boolean }> = ({ size = 300, mood = "ok", c = C.acc, big }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <ellipse cx={100} cy={190} rx={70} ry={6} fill="#1C1008" opacity={0.13} />
    <path d="M100 44 V22" stroke="#94A3B8" strokeWidth={7} strokeLinecap="round" /><circle cx={100} cy={14} r={10} fill={mood === "ok" ? EMERALD : mood === "sad" ? ROSE : "#A8A29E"} /><circle cx={96.6} cy={10.6} r={3} fill="#fff" opacity={0.7} />
    {big && <><path d="M56 44 L44 24 M144 44 L156 24" stroke="#94A3B8" strokeWidth={6} strokeLinecap="round" /><circle cx={42} cy={20} r={7.5} fill={AMBER} /><circle cx={158} cy={20} r={7.5} fill={AMBER} /></>}
    {[10, 170].map((x) => <g key={x}><rect x={x} y={74} width={20} height={50} rx={9} fill="#94A3B8" /><rect x={x + 3} y={80} width={5} height={38} rx={2.5} fill="#fff" opacity={0.45} /></g>)}
    <path d="M70 150 H130 L136 174 H64Z" fill="#64748B" /><path d="M46 178 a14 14 0 0 1 14 -12 H140 a14 14 0 0 1 14 12 a8 8 0 0 1 -8 9 H54 a8 8 0 0 1 -8 -9Z" fill="#94A3B8" /><path d="M56 171 H138" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
    <rect x={26} y={38} width={148} height={118} rx={30} fill={c} /><path d="M150 40 A30 30 0 0 1 174 68 V126 a30 30 0 0 1 -30 30 H56 A30 30 0 0 1 28 136 Q88 150 128 138 T150 40Z" fill="#1C1008" opacity={0.17} /><path d="M40 62 Q44 46 62 45 H122" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
    <rect x={42} y={56} width={116} height={80} rx={19} fill="#1E1B2E" /><path d="M42 75 a19 19 0 0 1 19 -19 H104 L62 136 H61 a19 19 0 0 1 -19 -19Z" fill="#fff" opacity={0.07} />
    {mood === "blank" ? <text x={100} y={115} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}` }} fill="#CBD5E1">?</text> : <>{[76, 124].map((x) => <g key={x}><ellipse cx={x} cy={88} rx={9.5} ry={mood === "ok" ? 11 : 9} fill="#A7F3D0" /><circle cx={x + 3} cy={84} r={3} fill="#fff" /></g>)}{mood === "sad" && <path d="M64 80 L82 74 M136 80 L118 74" stroke="#A7F3D0" strokeWidth={5} strokeLinecap="round" />}<path d={mood === "ok" ? "M82 108 Q100 124 118 108" : "M82 119 Q100 105 118 119"} fill="none" stroke="#A7F3D0" strokeWidth={6} strokeLinecap="round" />{mood === "ok" && <><circle cx={62} cy={104} r={5} fill="#F472B6" opacity={0.55} /><circle cx={138} cy={104} r={5} fill="#F472B6" opacity={0.55} /></>}</>}
  </svg>
);
export const Noi: React.FC<{ children: React.ReactNode; c?: string; size?: number }> = ({ children, c = C.ink, size = 50 }) => <div style={{ display: "inline-block", background: "#fff", border: `4px solid ${c}`, borderRadius: 30, padding: "18px 34px", font: `800 ${size}px ${DISPLAY}`, color: c, whiteSpace: "nowrap" }}>{children}</div>;
/** sách giải: 4 câu, hai câu in sai; fix = frame sửa */
const Sach: React.FC<{ hot: number; fix?: number; w?: number }> = ({ hot, fix = 1e9, w: W = 640 }) => {
  const f = useCurrentFrame();
  return <div style={{ width: W, background: "#FFFBEB", borderRadius: "14px 26px 26px 14px", border: "4px solid #92400E", borderLeft: "30px solid #92400E", padding: "28px 44px", boxSizing: "border-box", boxShadow: "0 16px 40px rgba(0,0,0,.12)" }}><div style={{ font: `800 40px ${DISPLAY}`, color: "#92400E", marginBottom: 10 }}>Sách giải</div>{([["6 × 7 =", "42", ""], ["7 × 8 =", "54", "56"], ["8 × 4 =", "32", ""], ["9 × 6 =", "56", "54"]] as [string, string, string][]).map(([q, a, r], i) => { const bad = !!r && f >= hot, ok = !!r && f >= fix + i * 5; return <div key={q} style={{ display: "flex", gap: 20, alignItems: "center", borderBottom: "3px solid #FDE68A", height: 92, font: `700 54px ${DISPLAY}` }}><span style={{ width: 210 }}>{q}</span>{ok ? <><span style={{ color: C.ink3, textDecoration: "line-through" }}>{a}</span><span style={{ color: C.ok }}>{r}</span></> : <span style={{ color: bad ? C.bad : C.ink, background: bad ? "#FEE2E2" : undefined, borderRadius: 12, padding: "0 14px" }}>{a}</span>}</div>; })}</div>;
};
const Hs: [string, "huy" | "trung" | "nhan" | "donvi"][] = [["lộ đề", "huy"], ["câu trùng", "trung"], ["đáp án sai", "nhan"], ["lẫn đơn vị", "donvi"]];
const Lo: React.FC<{ k: string; size?: number }> = ({ k, size = 150 }) => <svg width={size} height={size} viewBox="0 0 150 150">
  {k === "huy" && <><rect x={24} y={16} width={84} height={112} rx={10} fill="#fff" stroke="#A8A29E" strokeWidth={5} /><path d="M40 44 H92 M40 64 H92 M40 84 H74" stroke="#D6D3D1" strokeWidth={7} strokeLinecap="round" /><path d="M66 102 Q98 66 134 102 Q98 138 66 102Z" fill="#FEE2E2" stroke={C.bad} strokeWidth={5} /><circle cx={100} cy={102} r={12} fill={C.bad} /></>}
  {k === "trung" && <>{[0, 1].map((i) => <g key={i} transform={`translate(${i * 26} ${i * 24})`}><rect x={18} y={14} width={86} height={96} rx={10} fill="#fff" stroke={i ? C.acc : "#A8A29E"} strokeWidth={5} /><path d="M34 40 H88 M34 60 H88 M34 80 H66" stroke={i ? "#C4B5FD" : "#D6D3D1"} strokeWidth={7} strokeLinecap="round" /></g>)}</>}
  {k === "nhan" && <><path d="M20 30 H88 L134 76 L88 122 H20 Z" fill="#FEF3C7" stroke={AMBER} strokeWidth={5} strokeLinejoin="round" /><circle cx={100} cy={76} r={8} fill="#fff" stroke={AMBER} strokeWidth={4} /><path d="M38 58 L74 94 M74 58 L38 94" stroke={C.bad} strokeWidth={9} strokeLinecap="round" /></>}
  {k === "donvi" && <><rect x={10} y={56} width={130} height={40} rx={8} fill="#BAE6FD" stroke={SKY} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${28 + i * 19} 58 v${i % 2 ? 12 : 20}`} stroke={SKY} strokeWidth={5} />)}<text x={34} y={42} style={{ font: `800 32px ${DISPLAY}` }} fill={C.ink}>đ</text><text x={84} y={130} style={{ font: `800 32px ${DISPLAY}` }} fill={C.ink}>kđ</text></>}
</svg>;

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), t7 = s(b, 7), n = Math.floor(lerp(f, t3 + 8, s(b, 4) + 10, 0, 20));
  const g = lerp(f, s(b, 6), s(b, 6) + 40, 0, 1);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 300, top: 180 }}><May size={480} /></Pop>
        <Pop at={w(b, 0, "khách")} style={{ left: 880, top: 180 }}><Noi>“Khách này sắp đi”</Noi></Pop>
        <Pop at={s(b, 1)} style={{ left: 880, top: 310, font: `800 210px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.ok }}>{Math.round(lerp(f, s(b, 1), w(b, 1, "94"), 0, 94))}%</Pop>
        <Pop at={s(b, 1)} style={{ left: 890, top: 530, font: `600 44px ${FONT}`, color: C.ink2 }}>đúng, lúc chạy thử</Pop>
        <Pop at={s(b, 2)} style={{ left: 880, top: 610, display: "flex", gap: 10 }}>{([[ROSE, "bob"], [SKY, "short"], [EMERALD, "glasses"], [AMBER, "bun"]] as [string, "bob" | "short" | "glasses" | "bun"][]).map(([c, l], i) => <div key={l} style={{ transform: `translateY(${-Math.abs(Math.sin((f + i * 5) / 5)) * 14}px)` }}><Person size={190} shirt={c} look={l} mood="happy" raise /></div>)}</Pop>
        <Note left={300} top={820}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Mid at={t3} top={110} size={52}>Chạy thật: <Acc c={C.bad}>trật gần một nửa</Acc></Mid>
        <Pop at={t3} style={{ left: 200, top: 270 }}><May size={400} mood={f >= s(b, 4) ? "sad" : "ok"} /></Pop>
        <div style={{ position: "absolute", left: 720, top: 230, display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 22, width: 980 }}>{Array.from({ length: 20 }, (_, i) => { const ok = (i * 7) % 20 >= 9; return <div key={i} style={{ height: 122, borderRadius: 22, background: i < n ? (ok ? "#ECFDF5" : "#FEE2E2") : "#F5F5F4", display: "grid", placeItems: "center", font: `800 62px ${DISPLAY}`, color: ok ? C.ok : C.bad }}>{i < n ? (ok ? "✓" : "✗") : ""}</div>; })}</div>
        <Note left={720} top={815}>mỗi ô một khách, máy đoán trúng hay trật · số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Pop at={t5} style={{ left: 190, top: 210 }}><May size={280} mood="sad" /></Pop><Arrow at={w(b, 5, "đổi")} x={490} y={360} w={110} /><Pop at={w(b, 5, "đổi")} style={{ left: 620, top: 150 }}><May size={400} c="#0F766E" big mood={f >= w(b, 6, "đứng") ? "sad" : "ok"} /></Pop>
        <Pop at={w(b, 5, "xịn")} style={{ left: 700, top: 570 }}><Tag size={42}>máy xịn hơn</Tag></Pop>
        <Pop at={s(b, 6)} style={{ left: 1110, top: 190 }}><svg width={680} height={520} style={{ overflow: "visible" }}><path d="M80 20 V440 H650" fill="none" stroke="#A8A29E" strokeWidth={5} />{[0, 50, 100].map((v) => <text key={v} x={64} y={452 - v * 4} textAnchor="end" style={{ font: `600 28px ${FONT}` }} fill={C.ink3}>{v}%</text>)}<path d="M100 220 C160 218 190 208 240 206 H640" fill="none" stroke={C.bad} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${g} 1`} /><text x={100} y={490} style={{ font: `600 30px ${FONT}` }} fill={C.ink3}>hôm đầu</text><text x={640} y={490} textAnchor="end" style={{ font: `600 30px ${FONT}` }} fill={C.ink3}>hai tuần sau</text></svg></Pop>
        <Pop at={w(b, 6, "đứng")} style={{ left: 1420, top: 290 }}><Tag color={C.bad} bg="#FEF2F2" size={42}>đứng im</Tag></Pop>
        <Note left={1190} top={730}>tỷ lệ đoán trúng · số minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Pop at={t7} style={{ left: 300, top: 190 }}><May size={380} mood="ok" /></Pop><Pop at={t7} style={{ left: 260, top: 600, width: 460, textAlign: "center", font: `700 46px ${FONT}`, color: C.ink3 }}><Strike at={w(b, 7, "cái")}>cái máy</Strike></Pop>
        <Pop at={s(b, 8)} style={{ left: 940, top: 150 }}><Sach hot={1e9} /></Pop><Pop at={w(b, 8, "thứ")} style={{ left: 940, top: 670, width: 640, textAlign: "center", font: `800 58px ${DISPLAY}` }}><Acc>thứ mình đem ra dạy</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 270, top: 190 }}><Sach hot={s(b, 1)} /></Pop>
        <Pop at={0} style={{ left: 1130, top: 330 }}><Person size={440} shirt={SKY} look="short" mood={f >= s(b, 2) ? "happy" : "neutral"} /></Pop>
        <Pop at={w(b, 1, "sai")} style={{ left: 270, top: 720 }}><Tag color={C.bad} bg="#FEF2F2" size={42}>in sai hai câu</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 1130, top: 190 }}><Noi c={C.bad}>7 × 8 = 54 !</Noi></Pop>
        <Pop at={w(b, 2, "thuộc")} style={{ left: 1160, top: 800 }}><Tag size={42}>càng chăm, càng thuộc</Tag></Pop>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Mid at={t3} top={105} size={52}>Đổi đứa giỏi hơn, <Acc c={C.bad}>vẫn cuốn sách đó</Acc></Mid>
        {([["học trò cũ", SKY, "short", "3 ngày", t3], ["đứa giỏi hơn", EMERALD, "glasses", "1 buổi", t3 + 8]] as [string, string, "short" | "glasses", string, number][]).map(([t, c, l, d, at], i) => <Pop key={t} at={at} style={{ left: 260 + i * 720, top: 210, width: 680 }}><Card style={{ padding: 34, height: 580, boxSizing: "border-box", textAlign: "center" }}><div style={{ height: 96 }}><Pop at={i ? s(b, 4) : t3} style={{ position: "relative" }}><Noi c={C.bad} size={46}>7 × 8 = 54 !</Noi></Pop></div><div style={{ display: "grid", placeItems: "center", marginTop: 14 }}><Person size={280} shirt={c} look={l} mood="happy" /></div><div style={{ font: `700 42px ${FONT}`, marginTop: 18 }}>{t}</div>{(!i || f >= s(b, 4)) && <div style={{ font: `600 34px ${FONT}`, color: C.ink3, marginTop: 6 }}>thuộc trong {d}</div>}</Card></Pop>)}
        <Note left={260} top={815}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t6 - 2}><Pop at={t5} style={{ left: 640, top: 180 }}><Sach hot={0} fix={w(b, 5, "sửa")} /></Pop><Mid at={w(b, 5, "sửa")} top={95} size={52}>Sửa <Acc>sách</Acc> trước</Mid></Phase>
      <Phase from={t6} to={t7 - 2}>
        <Pop at={w(b, 6, "rác")} style={{ left: 250, top: 390, font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>rác vào</Pop><Pop at={t6} style={{ left: 780, top: 260 }}><May size={380} mood="ok" /></Pop><Pop at={w(b, 6, "ra")} style={{ left: 1260, top: 390, font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad }}>rác ra</Pop>
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={130} size={56}>Sách hay hư ở <Acc><Swap at={t7} base={"đâu?"} steps={[[s(b, 8), "bốn chỗ"]]} /></Acc></Mid>
        {Hs.map(([t, k], i) => <Pop key={t} at={s(b, 8) + i * 5} style={{ left: 200 + i * 390, top: 270, width: 350 }}><Card style={{ padding: 30, height: 380, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-around" }}><Lo k={k} size={190} /><div style={{ font: `700 44px ${FONT}` }}>{t}</div></Card></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const KH: [string, string, string, string][] = [["Chị Lan", "1", "02/08", "15/08"], ["Anh Phúc", "6", "28/09", ""], ["Chị Hà", "0", "11/06", "20/07"], ["Anh Tú", "4", "19/09", ""], ["Cô Mai", "2", "05/08", "01/09"]];
const Bang: React.FC<{ real?: boolean; hot: number; doan: number; at: number }> = ({ real, hot, doan, at }) => {
  const f = useCurrentFrame();
  const W = [270, 250, 260, 270], H = ["khách", "đơn 90 ngày", "mua gần nhất", "ngày huỷ"];
  return <Pop at={at} style={{ left: 170, top: 210 }}><Card style={{ padding: 0, width: 1050, overflow: "hidden", position: "relative" }}>
    <Moc tu={hot}><div style={{ position: "absolute", left: 780, top: 0, width: 270, bottom: 0, background: "#FEE2E2" }} /></Moc>
    {[H, ...KH].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 88 : 76, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, position: "relative", font: `${i ? 700 : 600} ${i ? 38 : 32}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: W[k], paddingLeft: 34, boxSizing: "border-box", color: k === 3 && f >= hot ? C.bad : undefined }}>{i && real && k === 3 ? <span style={{ color: "#D6D3D1" }}>trống</span> : i && k === 3 && !v ? <span style={{ color: "#D6D3D1" }}>trống</span> : v}</span>)}</div>)}
  </Card><div style={{ position: "absolute", left: 1086, top: 0, width: 230 }}><Pop at={doan - 4} style={{ position: "relative", font: `600 32px/76px ${FONT}`, color: C.ink3 }}>máy đoán</Pop>{KH.map((r, i) => <Pop key={i} at={doan + i * 4} style={{ position: "relative", height: 89, display: "flex", alignItems: "center" }}><Tag color="#fff" bg={real ? "#A8A29E" : r[3] ? C.bad : EMERALD} size={36}>{real ? "?" : r[3] ? "huỷ" : "ở lại"}</Tag></Pop>)}</div></Pop>;
};
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t6 = s(b, 6), t8 = s(b, 8);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 420, top: 270 }}><Lo k="huy" size={380} /></Pop><Pop at={0} style={{ left: 900, top: 290, font: `800 150px ${DISPLAY}`, letterSpacing: "-.04em" }}>1. Lộ đề</Pop><Pop at={s(b, 1)} style={{ left: 910, top: 500 }}><Tag color={C.bad} bg="#FEF2F2" size={48}>nguy nhất: làm điểm đẹp lên</Tag></Pop></Phase>
      <Phase from={t2} to={t6 - 2}>
        <Mid at={t2} top={105} size={50}><Swap at={t2} base={<>Đoán ai <Acc>sắp huỷ</Acc></>} steps={[[s(b, 3), <>Lỡ để cột <Acc c={C.bad}>ngày huỷ</Acc></>]]} /></Mid>
        <Bang at={t2} hot={w(b, 3, "ngày")} doan={w(b, 4, "ô")} />
        <Pop at={s(b, 4)} style={{ left: 1480, top: 230 }}><May size={300} /></Pop><Pop at={s(b, 5)} style={{ left: 1470, top: 550, width: 320, textAlign: "center", font: `800 130px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.ok }}>94%</Pop>
        <Note left={170} top={760}>khách & số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Mid at={t6} top={105} size={50}>Chạy thật: <Acc c={C.bad}>cột đó trống trơn</Acc></Mid>
        <Bang at={t6} real hot={w(b, 6, "cột")} doan={s(b, 7)} /><Pop at={t6} style={{ left: 1480, top: 230 }}><May size={300} mood={f >= s(b, 7) ? "blank" : "ok"} /></Pop><Pop at={s(b, 7)} style={{ left: 1500, top: 560 }}><Tag color={C.bad} bg="#FEF2F2" size={44}>đứng hình</Tag></Pop>
        <Note left={170} top={760}>khách & số minh hoạ</Note>
      </Phase>
      <Phase from={t8}>
        <Pop at={t8} style={{ left: 0, right: 0, top: 110, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em" }}>data <Acc>leakage</Acc></Pop>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 250, textAlign: "center" }}><Tag color="#92400E" bg="#FEF3C7" size={42}>điểm đẹp quá: khoan vỗ tay</Tag></Pop>
        <Pop at={s(b, 10)} style={{ left: 460, top: 360, width: 1000 }}><Card style={{ padding: "16px 48px" }}><div style={{ font: `600 36px/84px ${FONT}`, color: C.ink3 }}>Lúc cần đoán, có số này chưa?</div>{[["đơn 90 ngày", true], ["mua gần nhất", true], ["ngày huỷ", false]].map(([t, ok], i) => <Pop key={String(t)} at={w(b, 10, "vào") + i * 14} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", height: 100, borderTop: `1px solid ${C.line}`, font: `700 44px ${FONT}` }}><span style={{ textDecoration: ok ? undefined : "line-through" }}>{t}</span><Tag color="#fff" bg={ok ? EMERALD : C.bad} size={36}>{ok ? "có rồi" : "chưa có, bỏ ra"}</Tag></Pop>)}</Card></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t8 = s(b, 8), mg = lerp(f, w(b, 1, "Gộp"), w(b, 1, "Gộp") + 26, 0, 1);
  const Dong: React.FC<{ t: string; hot?: boolean }> = ({ t, hot }) => <div style={{ height: 78, display: "flex", alignItems: "center", padding: "0 28px", borderTop: `1px solid ${C.line}`, font: `700 36px ${FONT}`, background: hot ? "#FEE2E2" : undefined, color: hot ? C.bad : C.ink }}>{t}</div>;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Mid at={0} top={105} size={52}>2. Câu <Acc>trùng</Acc></Mid>
        {[0, 1].map((i) => <Pop key={i} at={i * 6} style={{ left: 300 + i * 900 + (i ? -1 : 1) * mg * 300, top: 230 + i * mg * 44 }}><div style={{ width: 420, height: 470, background: "#fff", border: `4px solid ${i ? C.acc : "#A8A29E"}`, borderRadius: 24, padding: 30, boxSizing: "border-box", opacity: 0.94 }}><div style={{ font: `700 36px ${FONT}`, marginBottom: 20 }}>{i ? "khach_2.xlsx" : "khach_1.xlsx"}</div>{Array.from({ length: 7 }, (_, k) => <div key={k} style={{ height: 30, borderRadius: 8, marginBottom: 18, background: (i ? k < 3 : k > 3) && mg > 0.6 ? "#FCA5A5" : "#E7E5E4" }} />)}</div></Pop>)}
        <Pop at={w(b, 1, "1.200")} style={{ left: 1390, top: 400, font: `800 110px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad }}>1.200<div style={{ font: `700 46px ${FONT}`, letterSpacing: 0, marginTop: 14 }}>dòng bị lặp</div></Pop>
        <Note left={600} top={790}>số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Mid at={t2} top={105} size={52}>Câu thi <Acc c={C.bad}>nằm sẵn trong sách ôn</Acc></Mid>
        {([["Sách ôn", ["Anh Phúc · 6 đơn", "Chị Lan · 1 đơn", "Cô Mai · 2 đơn", "Anh Tú · 4 đơn"]], ["Đề thi", ["Chị Lan · 1 đơn", "Anh Bảo · 3 đơn"]]] as [string, string[]][]).map(([t, L], i) => <Pop key={t} at={i ? t2 : w(b, 2, "nằm")} style={{ left: i ? 230 : 880, top: 230, width: 540 }}><Card style={{ padding: 0, overflow: "hidden" }}><div style={{ font: `800 42px/92px ${DISPLAY}`, padding: "0 28px", color: i ? C.accInk : "#92400E", background: i ? C.accSoft : "#FFFBEB" }}>{t}</div>{L.map((x) => <Dong key={x} t={x} hot={x.startsWith("Chị Lan") && f >= w(b, 2, "nằm")} />)}</Card></Pop>)}
        <Pop at={s(b, 3)} style={{ left: 1500, top: 250 }}><May size={260} /></Pop><Pop at={s(b, 3)} style={{ left: 1520, top: 540 }}><Tag color={C.ok} bg="#ECFDF5" size={40}>điểm cao</Tag></Pop><Pop at={w(b, 3, "học")} style={{ left: 1500, top: 630, font: `800 64px ${DISPLAY}`, color: C.bad }}>học vẹt</Pop>
      </Phase>
      <Phase from={t4} to={t8 - 2}>
        <Mid at={t4} top={105} size={52}>3. <Acc>Đáp án</Acc> sai</Mid>
        <Pop at={t4} style={{ left: 330, top: 280 }}><Person size={420} shirt={EMERALD} look="bob" mood="happy" /></Pop><Pop at={s(b, 5)} style={{ left: 690, top: 460 }}><It k="tui" size={190} /></Pop><Pop at={s(b, 5)} style={{ left: 330, top: 200 }}><Tag color={C.ok} bg="#ECFDF5" size={40}>vẫn mua đều mỗi tháng</Tag></Pop>
        <Pop at={w(b, 5, "bị")} style={{ left: 350, top: 700 }}><div style={{ transform: "rotate(-5deg)", border: `7px solid ${C.bad}`, color: C.bad, borderRadius: 18, padding: "8px 34px", font: `800 64px ${DISPLAY}`, background: "#fff" }}>ĐÃ ĐI</div></Pop>
        <Pop at={s(b, 6)} style={{ left: 1160, top: 330 }}><May size={400} /></Pop><Pop at={s(b, 7)} style={{ left: 1090, top: 215 }}><Noi>“Dạ, khách này đã đi”</Noi></Pop>
      </Phase>
      <Phase from={t8}>
        <Mid at={t8} top={105} size={52}>4. Lẫn <Acc>đơn vị</Acc></Mid>
        {([["4.200.000", "đồng", w(b, 9, "đồng")], ["4.200", "nghìn đồng", w(b, 9, "nghìn")]] as [string, string, number][]).map(([n, u, at], i) => <Pop key={n} at={at} style={{ left: 260 + i * 720, top: 210, width: 680 }}><Card style={{ padding: "26px 40px", height: 220, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `800 92px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>{u}</div></Card></Pop>)}
        <Pop at={s(b, 10)} style={{ left: 250, top: 470, display: "flex", alignItems: "center", gap: 30 }}><Person size={170} shirt={SKY} look="long" mood="happy" /><span style={{ font: `700 46px ${FONT}` }}>“Cùng một đơn mà.”</span></Pop>
        <Pop at={s(b, 11)} style={{ left: 240, top: 660 }}><May size={180} /></Pop>
        {[1400, 1.4].map((W, i) => <div key={i} style={{ position: "absolute", left: 450, top: 690 + i * 70, width: Math.max(1.4, W * 0.86 * lerp(f, w(b, 11, "thấy"), w(b, 11, "thấy") + 20, 0, 1)), height: 52, background: C.bad, opacity: 0 + (1 - 0) * ti(f, w(b, 11, "thấy")) }} />)}<Pop at={w(b, 11, "cách")} style={{ left: 480, top: 762, font: `700 36px ${FONT}`, color: C.bad }}>← vạch này nhỏ hơn 1.000 lần</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const DI = [23, 58, 81];
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t7 = s(b, 7), t8 = s(b, 8), miss = s(b, 6);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 250, textAlign: "center", font: `700 56px ${FONT}`, color: C.ink3 }}>Còn một cái bẫy, trong chữ</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 370, textAlign: "center", font: `800 180px ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>chính xác</Acc></Pop></Phase>
      <Phase from={t2} to={t7 - 2}>
        <Pop at={t2} style={{ left: 200, top: 150 }}><div style={{ display: "grid", gridTemplateColumns: "repeat(10,1fr)", gap: 14, width: 700 }}>{Array.from({ length: 100 }, (_, i) => { const d = DI.includes(i), lazy = f >= w(b, 3, "ở") + (i % 10); return <span key={i} style={{ width: 50, height: 50, borderRadius: 30, background: d ? ROSE : "#D6D3D1", boxShadow: d && f >= miss ? `0 0 0 ${6 + Math.sin(f / 4) * 4}px #FECDD3` : lazy ? `inset 0 0 0 9px ${EMERALD}` : undefined }} />; })}</div></Pop>
        <Pop at={w(b, 2, "ba")} style={{ left: 200, top: 795, display: "flex", gap: 18, alignItems: "center", font: `600 34px ${FONT}` }}><span style={{ width: 34, height: 34, borderRadius: 20, background: ROSE }} />3 người sắp đi · số minh hoạ</Pop>
        <Pop at={s(b, 3)} style={{ left: 1060, top: 130 }}><May size={280} c="#78716C" /></Pop><Pop at={w(b, 3, "ở")} style={{ left: 1360, top: 220 }}><Noi c={EMERALD}>“Ở lại!”</Noi></Pop>
        <Pop at={s(b, 4)} style={{ left: 1060, top: 440, font: `800 150px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: pha(f, miss, C.ok, C.ink3) }}>97<span style={{ fontSize: 70, letterSpacing: "-.01em" }}> /100 đúng</span></Pop>
        <Pop at={miss} style={{ left: 1060, top: 630, font: `800 150px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>0<span style={{ fontSize: 70, letterSpacing: "-.01em" }}> /3 bắt được</span></Pop>
      </Phase>
      <Phase from={t7} to={t8 - 2}><Pop at={t7} style={{ left: 0, right: 0, top: 380, textAlign: "center", font: `800 92px ${DISPLAY}`, letterSpacing: "-.04em" }}><Strike at={t7 + 24}>Đúng bao nhiêu phần trăm?</Strike></Pop></Phase>
      <Phase from={t8}>
        <Mid at={t8} top={115} size={54}>Hỏi <Acc>hai câu</Acc> này</Mid>
        {([["3 người sắp đi", "bắt được mấy?", 3, 2, s(b, 9), "recall"], ["10 người nó gọi tên", "trúng mấy?", 10, 2, s(b, 10), "precision"]] as [string, string, number, number, number, string][]).map(([a, q, n, k, at, en], i) => <Pop key={a} at={at} style={{ left: 260 + i * 720, top: 220, width: 680 }}><Card style={{ padding: 40, height: 540, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `600 42px ${FONT}`, color: C.ink2 }}>{a}</div><div style={{ font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em", margin: "8px 0 26px" }}>{q}</div><div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center", alignContent: "center", height: 190 }}>{Array.from({ length: n }, (_, j) => <span key={j} style={{ width: i ? 84 : 120, height: i ? 84 : 120, borderRadius: 80, display: "grid", placeItems: "center", color: "#fff", font: `800 ${i ? 46 : 64}px ${DISPLAY}`, background: f >= at + 26 + j * 3 ? (j < k ? EMERALD : "#D6D3D1") : "#F5F5F4" }}>{f >= at + 26 + j * 3 ? (j < k ? "✓" : "✗") : ""}</span>)}</div><Pop at={at + 40} style={{ position: "relative", marginTop: 26, font: `600 34px ${FONT}`, color: C.ink3 }}>ví dụ {k}/{n} · tiếng Anh: {en}</Pop></Card></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const Sql: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ background: "#1C1917", borderRadius: 18, padding: "20px 30px", font: `500 28px/1.5 monospace`, color: "#E7E5E4" }}>{children}</div>;
const Kw: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#C4B5FD" }}>{children}</span>;
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 290, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>không tự dọn sạch giùm bạn</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 430, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em" }}>nhưng <Acc>soi rất nhanh</Acc></Pop></Phase>
      <Phase from={t2} to={t5 - 2}>
        <Pop at={t2} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 40, height: 650, boxSizing: "border-box" }}>
          <Pop at={t2} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Mã đơn nào xuất hiện hơn một lần?</UserBubble></Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 24, border: `1px solid ${C.line}`, borderRadius: 20, padding: "4px 40px" }}>{[["mã đơn", "số lần"], ["DH-10482", "3"], ["DH-10517", "2"], ["DH-10533", "2"]].map(([m, n], i) => <div key={m} style={{ display: "flex", height: i ? 78 : 64, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} ${i ? 40 : 32}px ${FONT}`, color: i ? C.ink : C.ink3 }}><span style={{ width: 560 }}>{m}</span><span style={{ color: i ? C.bad : undefined }}>{n}</span></div>)}</Pop>
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 24 }}><Sql><Kw>SELECT</Kw> ma_don, <Kw>COUNT</Kw>(*) <Kw>AS</Kw> so_lan <Kw>FROM</Kw> don_hang<br /><Kw>GROUP BY</Kw> ma_don <Kw>HAVING</Kw> <span style={{ color: "#FCD34D" }}>COUNT(*) &gt; 1</span></Sql></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={835}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Pop at={t5} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Data Model · Cột ảo"><div style={{ padding: 40, height: 650, boxSizing: "border-box" }}>
          <div style={{ border: `1px solid ${C.line}`, borderRadius: 20, overflow: "hidden", position: "relative" }}>{[["so_tien", "so_tien_dong"], ["4.200.000", "4.200.000"], ["4.200", "4.200.000"], ["850", "850.000"]].map(([a, v], i) => <div key={i} style={{ display: "flex", height: i ? 88 : 80, alignItems: "stretch", borderTop: i ? `1px solid ${C.line}` : undefined, font: i ? `700 42px ${FONT}` : `600 32px monospace` }}><span style={{ width: 590, padding: "0 40px", display: "flex", alignItems: "center", color: i ? (i > 1 ? C.bad : C.ink) : C.ink3 }}>{a}</span><div style={{ flex: 1, background: f >= w(b, 5, "cột") ? C.accSoft : undefined, padding: "0 40px", display: "flex", alignItems: "center", gap: 24 }}><Pop at={i ? w(b, 5, "quy") + i * 4 : w(b, 5, "cột")} style={{ position: "relative", color: C.accInk, display: "flex", alignItems: "center", gap: 20 }}>{v}{!i && <Tag size={26}>cột ảo</Tag>}</Pop></div></div>)}</div>
          <Pop at={w(b, 5, "quy")} style={{ position: "relative", marginTop: 26 }}><Sql><Kw>CASE WHEN</Kw> so_tien &lt; 10000 <Kw>THEN</Kw> so_tien * 1000<br /><Kw>ELSE</Kw> so_tien <Kw>END</Kw></Sql></Pop>
          <Pop at={s(b, 6)} style={{ position: "relative", marginTop: 26 }}><Tag color={C.ok} bg="#ECFDF5" size={38}>bảng gốc vẫn y nguyên</Tag></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={835}>màn hình & số minh hoạ · ngưỡng 10.000 tuỳ shop</Note>
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 330, top: 250 }}><Person size={420} shirt={AMBER} look="bun" mood="neutral" /></Pop>{([["Chị Lan", "đã đi", true], ["Anh Phúc", "đã đi", false], ["Cô Mai", "ở lại", true]] as [string, string, boolean][]).map(([n, l, ok], i) => <Pop key={n} at={t7 + 8 + i * 8} style={{ left: 880, top: 210 + i * 130, width: 760 }}><Card style={{ padding: "0 36px", height: 110, display: "flex", alignItems: "center", justifyContent: "space-between", font: `700 42px ${FONT}` }}><span style={{ width: 260 }}>{n}</span><span style={{ width: 220, color: C.ink3 }}>{l}</span><Pop at={w(b, 7, "phải") + i * 5} style={{ position: "relative", width: 140 }}><Tag color="#fff" bg={ok ? EMERALD : C.bad} size={34}>{ok ? "đúng" : "sai"}</Tag></Pop></Card></Pop>)}<Pop at={w(b, 7, "người")} style={{ left: 880, top: 640, font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>Người hiểu khách <Acc>ngồi xem</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const t2 = s(b, 2), t6 = s(b, 6), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 340, top: 270 }}><May size={400} mood="sad" /></Pop><Pop at={s(b, 1)} style={{ left: 930, top: 200 }}><Sach hot={s(b, 1) + 12} /></Pop></Phase>
      <Phase from={t2} to={t6 - 2}>{Hs.map(([, k], i) => <Pop key={k} at={s(b, 2 + i)} style={{ left: 480, top: 150 + i * 165, width: 960 }}><Card style={{ padding: "0 44px", height: 145, display: "flex", alignItems: "center", gap: 44 }}><Lo k={k} size={110} /><span style={{ font: `700 54px ${FONT}` }}>{["Có lộ đề không?", "Có câu trùng không?", "Đáp án đúng chưa?", "Đơn vị có lẫn không?"][i]}</span></Card></Pop>)}</Phase>
      <Phase from={t6} to={t7 - 2}><Pop at={t6} style={{ left: 270, top: 190 }}><Sach hot={0} fix={t6 + 4} /></Pop><Pop at={t6} style={{ left: 1130, top: 340 }}><Person size={440} shirt={SKY} look="short" mood="happy" /></Pop><Pop at={w(b, 6, "đứa")} style={{ left: 1130, top: 200 }}><Noi c={C.ok}>7 × 8 = 56</Noi></Pop></Phase>
      <Phase from={t7}><OutroCard at={t7} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Sách giải" },
  "02": { S: B02, tag: "Lộ đề" },
  "03": { S: B03, tag: "Bốn chỗ hư" },
  "04": { S: B04, tag: "Bẫy chữ chính xác" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_MOHINH = LV.total;
export const LongMoHinh = LV.Video;
