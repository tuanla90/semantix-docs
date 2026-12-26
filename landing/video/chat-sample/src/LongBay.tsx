import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/sai-lam-khi-phan-tich-du-lieu/timings.json";
import BJ from "../../videos/sai-lam-khi-phan-tich-du-lieu/beats.json";

/* BẢN DÀI "Năm cái bẫy đọc số" (slug sai-lam-khi-phan-tich-du-lieu). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ đã kiểm: 83,1tr/100 đơn = 831k; Simpson 50%→92% tỷ trọng Shopee.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "sai-lam-khi-phan-tich-du-lieu");
([["Chín mươi bảy", "97"], ["chín mươi hai phần trăm", "92%"], ["hai mươi mốt phần trăm", "21%"], ["hai mươi bốn", "24%"], ["hai mươi hai", "22%"], ["mười tám triệu", "18 triệu"], ["mười tám", "18%"], ["mười hai", "12%"], ["mười", "10%"], ["ba trăm nghìn", "300 nghìn"], ["Ba trăm nghìn", "300 nghìn"], ["tám trăm ba mươi nghìn", "830 nghìn"], ["Năm triệu", "5 triệu"], ["Bốn mươi", "40"], ["Bốn nghìn", "4.000"], ["Một trăm", "100"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/** Bẫy sập: hàm răng khép theo k 0..1 */
const Trap: React.FC<{ size?: number; k?: number }> = ({ size = 220, k = 0 }) => {
  const a = 8 + k * 52, teeth = [0, 1, 2, 3, 4, 5];
  const Jaw = <><path d="M20 120 A80 80 0 0 1 180 120" fill="none" stroke="#57534E" strokeWidth={14} />{teeth.map((i) => { const t = Math.PI * (0.12 + i * 0.152), x = 100 - 74 * Math.cos(t), y = 120 - 74 * Math.sin(t), ix = 100 - 50 * Math.cos(t), iy = 120 - 50 * Math.sin(t); const dx = Math.sin(t) * 9, dy = -Math.cos(t) * 9; return <path key={i} d={`M${x - dx} ${y - dy} L${ix} ${iy} L${x + dx} ${y + dy} Z`} fill="#78716C" />; })}</>;
  return <svg width={size} height={size * 0.8} viewBox="0 0 200 160" style={{ display: "block", overflow: "visible" }}><g transform={`translate(0 0) rotate(${-a * 0.12} 20 120)`}><g transform={`translate(0 ${120 * (1 - k) * 0.55}) scale(1 ${0.45 + 0.55 * k})`}>{Jaw}</g></g><ellipse cx={100} cy={126} rx={88} ry={16} fill="#44403C" /><ellipse cx={100} cy={122} rx={34} ry={9} fill={C.bad} /></svg>;
};
/** nhãn bẫy ở góc trên */
const No: React.FC<{ n: number; at: number; t: string }> = ({ n, at, t }) => <Pop at={at} style={{ left: 0, right: 0, top: 104, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}><span style={{ width: 72, height: 72, borderRadius: 40, background: C.bad, color: "#fff", display: "grid", placeItems: "center", font: `800 42px ${DISPLAY}` }}>{n}</span><span style={{ font: `700 50px ${FONT}` }}>{t}</span></Pop>;

/* ---------- 00. Số đúng, quyết sai ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={0} style={{ left: 260, top: 210, width: 640 }}><Card style={{ padding: "34px 44px", height: 560, boxSizing: "border-box" }}><div style={{ font: `700 34px ${FONT}`, color: C.ink3 }}>Báo cáo tháng</div>{["Doanh thu", "Số đơn", "Chi quảng cáo", "Tỷ lệ chốt"].map((t, i) => <div key={t} style={{ display: "flex", alignItems: "center", height: 108, borderTop: i ? `1px solid ${C.line}` : undefined, font: `600 38px ${FONT}` }}><span style={{ flex: 1 }}>{t}</span><Pop at={8 + i * 7} style={{ position: "relative" }}><span style={{ font: `800 46px ${FONT}`, color: EMERALD }}>✓</span></Pop></div>)}</Card></Pop>
        <Pop at={s(b, 2)} style={{ left: 1090, top: 230, width: 560, textAlign: "center" }}><div style={{ display: "grid", placeItems: "center" }}><Person size={360} shirt={SKY} look="short" tie mood="worried" /></div><div style={{ marginTop: 26 }}><Tag color="#fff" bg={C.bad} size={46}>quyết định sai</Tag></div></Pop>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Mid at={t4} top={110} size={50}>Con số là <Acc>nhân chứng</Acc>, không phải quan toà</Mid>
        <Pop at={t4} style={{ left: 330, top: 260, width: 520, height: 520 }}><svg width={520} height={500} viewBox="0 0 520 500"><rect x={70} y={230} width={380} height={250} rx={16} fill="#B45309" /><rect x={50} y={210} width={420} height={36} rx={12} fill="#92400E" /><rect x={110} y={280} width={300} height={160} rx={10} fill="none" stroke="#92400E" strokeWidth={8} /><rect x={170} y={60} width={180} height={150} rx={30} fill={C.acc} /><text x={260} y={152} textAnchor="middle" style={{ font: `800 74px ${DISPLAY}` }} fill="#fff">18%</text></svg></Pop>
        <Pop at={s(b, 5)} style={{ left: 700, top: 250 }}><Tag color={C.ok} bg="#ECFDF5" size={38}>kể thật cái nó thấy</Tag></Pop>
        <Pop at={s(b, 6)} style={{ left: 1100, top: 340 }}><Person size={380} shirt={AMBER} look="glasses" mood="neutral" /></Pop>
        <Pop at={s(b, 6)} style={{ left: 1090, top: 740 }}><Tag color="#92400E" bg="#FEF3C7" size={38}>suy ra gì: do người nghe</Tag></Pop>
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={170} size={60}>Năm cái bẫy, <Acc>một cái shop</Acc></Mid>
        {[0, 1, 2, 3, 4].map((i) => { const a = t7 + 10 + i * 9; return <Pop key={i} at={a} style={{ left: 190 + i * 312, top: 400, width: 290, textAlign: "center" }}><Trap size={270} k={lerp(f, a + 20, a + 27, 0, 1)} /><div style={{ font: `800 70px ${DISPLAY}`, marginTop: 20, color: C.ink2 }}>{i + 1}</div></Pop>; })}
      </Phase>
    </>
  );
};

/* ---------- 01. Tết đứng sau ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t4 = s(b, 4), AD = [30, 34, 32, 78, 36], RV = [42, 45, 44, 92, 46];
  const grow = lerp(f, s(b, 2), s(b, 2) + 14, 0, 1);
  return (
    <>
      <No n={1} at={0} t="Cùng lên, tưởng kéo nhau" />
      <Phase from={0} to={t4 - 2}>
        {([["Tiền quảng cáo", AD, AMBER], ["Doanh thu", RV, EMERALD]] as [string, number[], string][]).map(([t, v, c], j) => <Pop key={t} at={j * 6} style={{ left: 230 + j * 760, top: 220, width: 700 }}><Card style={{ padding: 40, height: 540, boxSizing: "border-box" }}><div style={{ font: `700 40px ${FONT}` }}>{t}</div><svg width={620} height={400}>{v.map((h, i) => { const last = i === 4, k = lerp(f, s(b, 0) + 10 + i * 5, s(b, 0) + 24 + i * 5, 0, 1), H = (h + (last && j === 0 ? 34 * grow : 0)) * 3.4 * k; return <rect key={i} x={10 + i * 122} y={380 - H} width={92} height={H} rx={14} fill={i === 3 || (last && f >= s(b, 2)) ? c : "#E7E5E4"} />; })}</svg></Card></Pop>)}
        <Pop at={s(b, 2) + 8} style={{ left: 590, top: 330 }}><Tag color="#92400E" bg="#FEF3C7" size={34}>tăng ngân sách</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 1500, top: 455 }}><Tag color={C.bad} bg="#FEF2F2" size={34}>đứng im</Tag></Pop>
        <Note left={230} top={790}>số minh hoạ</Note>
      </Phase>
      <Phase from={t4}>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>{[[840, 440, 560, 600, w(b, 5, "làm")], [1080, 440, 1360, 600, s(b, 5, 1.6)]].map(([x1, y1, x2, y2, a], i) => { const k = lerp(f, a, a + 14, 0, 1); return f < a ? null : <g key={i}><path d={`M${x1} ${y1} L${x1 + (x2 - x1) * k} ${y1 + (y2 - y1) * k}`} stroke={C.bad} strokeWidth={10} strokeLinecap="round" /></g>; })}</svg>
        <Pop at={t4} style={{ left: 760, top: 215, width: 400, height: 260, background: "#DC2626", borderRadius: 36, textAlign: "center" }}><svg width={90} height={90} viewBox="0 0 100 100" style={{ marginTop: 26 }}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={50} cy={24} rx={17} ry={23} fill="#FACC15" transform={`rotate(${a} 50 50)`} />)}<circle cx={50} cy={50} r={11} fill="#F97316" /></svg><div style={{ font: `800 100px/1 ${DISPLAY}`, color: "#fff" }}>Tết</div></Pop>
        <Pop at={w(b, 5, "làm")} style={{ left: 300, top: 610, width: 480 }}><Card style={{ padding: 34, textAlign: "center", font: `700 42px ${FONT}` }}>mình chi nhiều hơn</Card></Pop>
        <Pop at={s(b, 5, 1.6)} style={{ left: 1120, top: 610, width: 520 }}><Card style={{ padding: 34, textAlign: "center", font: `700 42px ${FONT}` }}>khách mua nhiều hơn</Card></Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 770, textAlign: "center" }}><Tag size={42}>Ai đứng sau?</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Trung bình ---------- */
const Bag: React.FC<{ c: string; s?: number }> = ({ c, s: z = 40 }) => <svg width={z} height={z} viewBox="0 0 40 40" style={{ display: "block" }}><path d="M13 16 V11 A7 7 0 0 1 27 11 V16" fill="none" stroke={c} strokeWidth={3} /><path d="M13 16 V11 A7 7 0 0 1 27 11 V16" fill="none" stroke="#1C1008" strokeWidth={3} opacity={0.22} /><path d="M6 13 H34 L36.4 35.4 Q36.6 38 34 38 H6 Q3.4 38 3.6 35.4Z" fill={c} /><path d="M27 13 H34 L36.4 35.4 Q36.6 38 34 38 H27 Q31 26 27 13Z M6 13 H34 L34.4 17 H5.6Z" fill="#1C1008" opacity={0.13} /><path d="M9 20 L8 33" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.6} /></svg>;
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6), X = (v: number) => 300 + v * 72;
  return (
    <>
      <No n={2} at={0} t="Tin con số trung bình" />
      <Phase from={0} to={t4 - 2}>
        <div style={{ position: "absolute", left: 230, top: 250, width: 940, display: "flex", flexWrap: "wrap", gap: 12 }}>{Array.from({ length: 97 }, (_, i) => <div key={i} style={{ opacity: lerp(f, s(b, 1) + i * 0.3, s(b, 1) + 6 + i * 0.3, 0, 1) }}><Bag c={f >= s(b, 2) ? "#5EEAD4" : "#D6D3D1"} s={48} /></div>)}</div>
        <Pop at={s(b, 2)} style={{ left: 230, top: 720 }}><Tag color="#0F766E" bg="#CCFBF1" size={40}>97 đơn × 300 nghìn</Tag></Pop>
        {[0, 1, 2].map((i) => <Pop key={i} at={s(b, 3) + i * 5} style={{ left: 1230 + i * 150, top: 400 + (i % 2) * 20 }}><Bag c={AMBER} s={190} /></Pop>)}
        <Pop at={s(b, 3)} style={{ left: 1260, top: 720 }}><Tag color="#92400E" bg="#FEF3C7" size={40}>3 đơn × 18 triệu</Tag></Pop>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={250} x2={1670} y1={660} y2={660} stroke="#A8A29E" strokeWidth={5} />
          {[...Array(10)].map((_, r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={X(0.3) - 32 + c * 34} y={626 - r * 32} width={30} height={26} rx={5} fill="#5EEAD4" />))}
          {[0, 1, 2].map((i) => <rect key={i} x={X(18) - 16} y={626 - i * 32} width={30} height={26} rx={5} fill={AMBER} />)}
          <path d={`M${X(0.83) + 60} 240 V660`} stroke={C.bad} strokeWidth={8} strokeDasharray="16 12" />
        </svg>
        <Pop at={t4} style={{ left: X(0.83) + 90, top: 240 }}><div style={{ font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad }}>830 nghìn</div><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>trung bình</div></Pop>
        <Pop at={s(b, 5)} style={{ left: X(0.83) + 90, top: 450 }}><Tag color={C.bad} bg="#FEF2F2" size={42}>không có đơn nào ở đây</Tag></Pop>
        <Pop at={t4 + 6} style={{ left: 230, top: 690, font: `600 32px ${FONT}`, color: C.ink2 }}>97 đơn</Pop><Pop at={t4 + 6} style={{ left: 1550, top: 690, font: `600 32px ${FONT}`, color: C.ink2 }}>3 đơn sỉ</Pop>
        <Note left={740} top={696}>số minh hoạ · cột 97 đơn vẽ tượng trưng</Note>
      </Phase>
      <Phase from={t6}>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 21 }, (_, i) => { const big = i === 20, mid = i === 10, h = big ? 340 : 100 + i * 1.5, on = lerp(f, t6 + i, t6 + 8 + i, 0, 1); return <g key={i} opacity={on}><rect x={270 + i * 65} y={650 - h} width={46} height={h} rx={12} fill={mid && f >= s(b, 6, 1.7) ? C.acc : big ? AMBER : "#CBD5E1"} /></g>; })}<line x1={250} x2={1650} y1={654} y2={654} stroke="#A8A29E" strokeWidth={5} /></svg>
        <Pop at={s(b, 7)} style={{ left: 560, top: 300, width: 800, textAlign: "center" }}><div style={{ font: `800 120px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>300 nghìn</Acc></div></Pop>
        <Pop at={s(b, 8)} style={{ left: 560, top: 450, width: 800, textAlign: "center", font: `600 36px ${FONT}`, color: C.ink2 }}>người đứng giữa: khách quen của shop</Pop>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 730, textAlign: "center" }}><Tag color="#92400E" bg="#FEF3C7" size={42}>830 cách xa 300: có đơn khổng lồ kéo lệch</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Số đẹp, người vắng mặt ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t6 = s(b, 6), t10 = s(b, 10);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <No n={3} at={0} t="Mê số đẹp" />
        <Pop at={s(b, 1)} style={{ left: 260, top: 240, width: 660 }}><Card style={{ padding: 44, height: 430, boxSizing: "border-box", textAlign: "center" }}><Icon name="play" size={120} color={ROSE} /><div style={{ font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>{(Math.round(lerp(f, s(b, 1), s(b, 1) + 20, 0, 50)) / 10).toString().replace(".", ",")} triệu</div><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>lượt xem</div></Card></Pop>
        <Pop at={s(b, 2)} style={{ left: 1000, top: 240, width: 660 }}><Card style={{ padding: 44, height: 430, boxSizing: "border-box", textAlign: "center" }}><Icon name="box" size={120} color={AMBER} /><div style={{ font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>{f >= s(b, 3) ? "40" : "?"}</div><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>người mua tháng này</div></Card></Pop>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 720, textAlign: "center" }}><Tag size={42}>Gấp đôi thì mình làm gì khác?</Tag></Pop>
        <Note left={260} top={810}>số minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        <No n={4} at={t6} t="Chỉ hỏi người còn ở lại" />
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><rect x={220} y={230} width={760} height={520} rx={36} fill="#fff" stroke={C.line} strokeWidth={4} /><path d="M1000 260 V730" stroke="#D6D3D1" strokeWidth={5} strokeDasharray="14 14" /></svg>
        {[0, 1, 2, 3, 4, 5].map((i) => <Pop key={i} at={t6 + 6 + i * 3} style={{ left: 280 + (i % 3) * 220, top: 270 + Math.floor(i / 3) * 190 }}><Person size={170} shirt={[SKY, ROSE, EMERALD, AMBER, C.acc, "#64748B"][i]} look={(["short", "long", "glasses", "bun", "bob", "curly"] as const)[i]} mood={f >= s(b, 7) ? "happy" : "neutral"} /></Pop>)}
        <Pop at={w(b, 7, "92%")} style={{ left: 420, top: 660 }}><Tag color="#fff" bg={EMERALD} size={44}>92% hài lòng</Tag></Pop>
        {[0, 1, 2, 3, 4, 5].map((i) => { const a = s(b, 9) + i * 5; return f < a ? null : <div key={i} style={{ position: "absolute", left: 1060 + (i % 3) * 200, transform: `translateX(${lerp(f, a, a + 40, -60, 0)}px)`, top: 270 + Math.floor(i / 3) * 190, opacity: lerp(f, a, a + 14, 0, 1) * (f >= t10 ? 0.55 : 0.4), filter: "grayscale(1)" }}><Person size={170} shirt="#94A3B8" look={(["curly", "bob", "short", "long", "bun", "glasses"] as const)[i]} mood="sick" /></div>; })}
        <Pop at={t10} style={{ left: 1080, top: 660 }}><Tag color="#fff" bg={C.bad} size={44}>4.000 người đã đi</Tag></Pop>
        <Pop at={s(b, 11)} style={{ left: 0, right: 0, top: 775, textAlign: "center", font: `700 40px ${FONT}` }}>Họ mới biết <Acc>vì sao người ta bỏ mình</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Simpson ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t8 = s(b, 8), t10 = s(b, 10);
  const Row: React.FC<{ y: number; at: number; t: string; a: number; z: number; good?: boolean }> = ({ y, at, t, a, z, good }) => <Pop at={at} style={{ left: 280, top: y, width: 1360 }}><Card style={{ padding: "0 50px", height: 170, display: "flex", alignItems: "center", boxSizing: "border-box" }}><span style={{ font: `700 46px ${FONT}`, width: 420 }}>{t}</span><span style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3, width: 250 }}>{a}%</span><svg width={170} height={90}><path d={good ? "M10 70 L150 20 M112 14 L152 18 L136 54" : "M10 20 L150 70 M112 76 L152 72 L136 36"} fill="none" stroke={good ? EMERALD : C.bad} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></svg><span style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em", color: good ? "#047857" : C.bad, marginLeft: 70 }}>{z}%</span></Card></Pop>;
  const k = lerp(f, w(b, 8, "dồn"), w(b, 8, "dồn") + 30, 0, 1), sh = 0.5 + 0.42 * k;
  return (
    <>
      <No n={5} at={0} t="Chỉ nhìn số tổng" />
      <Phase from={0} to={t8 - 2}>
        <Row y={220} at={s(b, 1)} t="Cả shop" a={18} z={21} good />
        <Row y={420} at={s(b, 4)} t="Shopee" a={24} z={22} /><Row y={610} at={s(b, 5)} t="TikTok" a={12} z={10} />
        <Pop at={t3} style={{ left: 175, top: 430 }}><svg width={90} height={330}><path d="M20 0 V260 M20 75 H86 M20 260 H86" fill="none" stroke={C.ink3} strokeWidth={7} strokeLinecap="round" /></svg></Pop>
        <Note left={280} top={800}>tỷ lệ chốt đơn, tháng trước và tháng này · số minh hoạ</Note>
      </Phase>
      <Phase from={t8} to={t10 - 2}>
        <Mid at={t8} top={215} size={42} color={C.ink2}>Khách vào từ đâu?</Mid>
        <Pop at={t8} style={{ left: 260, top: 310, width: 1400, height: 200, display: "flex", borderRadius: 30, overflow: "hidden" }}><div style={{ width: `${sh * 100}%`, background: "#F97316", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 40, boxSizing: "border-box" }}><span style={{ font: `700 42px ${FONT}` }}>Shopee</span><span style={{ font: `800 74px ${DISPLAY}` }}>{Math.round(sh * 100)}%</span></div><div style={{ flex: 1, background: "#292524", color: "#fff", display: "grid", placeItems: "center", font: `700 ${k > 0.6 ? 30 : 42}px ${FONT}`, whiteSpace: "nowrap" }}>{k > 0.6 ? "8%" : "TikTok"}</div></Pop>
        <Pop at={t8 + 10} style={{ left: 260, top: 540, font: `600 36px ${FONT}`, color: C.ink2 }}>Shopee chốt 22% · TikTok chốt 10%</Pop>
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 650, textAlign: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }}>Tổng tăng vì <Acc>đổi chỗ</Acc>, không phải bán giỏi</Pop>
      </Phase>
      <Phase from={t10}>
        <Pop at={t10} style={{ left: 0, right: 0, top: 280, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}>Nghịch lý <Acc>Simpson</Acc></Pop>
        <Pop at={s(b, 11)} style={{ left: 0, right: 0, top: 500, textAlign: "center" }}><Tag size={50}>thấy số tổng, tách ra xem lại</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const t3 = s(b, 3), t4 = s(b, 4);
  const it: [string, string, number][] = [["Đo có nhầm không", "ok", w(b, 2, "đo")], ["Mẫu có quá ít không", "ok", w(b, 2, "mẫu")], ["Mẫu số có đổi không", "Shopee 50% → 92%", s(b, 2, 4.3)], ["Nghịch lý Simpson", "tách kênh: cả hai đều giảm", w(b, 2, "nghịch")]];
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 36, height: 660, boxSizing: "border-box" }}>
          <div style={{ font: `600 34px/1.5 ${FONT}` }}>Tỷ lệ chốt tháng này: <b>21%</b>, tháng trước 18%.</div>
          <Pop at={w(b, 1, "số")} style={{ position: "relative", marginTop: 20, display: "flex", justifyContent: "flex-end" }}><UserBubble>Số này có đúng không?</UserBubble></Pop>
          <Pop at={s(b, 2)} style={{ position: "relative", marginTop: 22, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, padding: "10px 34px" }}>{it.map(([t, d, a], i) => <Pop key={t} at={a} style={{ position: "relative", display: "flex", alignItems: "center", height: 94, borderTop: i ? `1px solid ${C.line}` : undefined, font: `600 34px ${FONT}` }}><span style={{ width: 60, color: i > 1 ? AMBER : EMERALD, font: `800 40px ${FONT}` }}>{i > 1 ? "!" : "✓"}</span><span style={{ flex: 1 }}>{t}</span><span style={{ color: i > 1 ? "#B45309" : C.ink3, font: `700 30px ${FONT}` }}>{d}</span></Pop>)}</Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Pop at={t3} style={{ left: 420, top: 270 }}><Person size={420} shirt={SKY} look="short" mood="happy" /></Pop>
        <Pop at={t3 + 6} style={{ left: 930, top: 250, width: 560 }}><Card style={{ padding: 44, height: 460, boxSizing: "border-box" }}><div style={{ font: `700 38px ${FONT}` }}>Báo cáo gửi sếp</div>{[1, 0.8, 0.92, 0.6].map((q, i) => <div key={i} style={{ height: 22, borderRadius: 11, width: `${q * 100}%`, background: C.bg2, marginTop: 28 }} />)}<div style={{ marginTop: 40 }}><Tag color={C.ok} bg="#ECFDF5" size={36}>đã đọc lại</Tag></div></Card></Pop>
      </Phase>
      <Phase from={t4}>
        <Mid at={t4} top={130} size={50}>Nó chỉ thấy <Acc>cái có trong dữ liệu</Acc></Mid>
        <Pop at={s(b, 5)} style={{ left: 330, top: 270, width: 580 }}><Card style={{ padding: 40, height: 430, boxSizing: "border-box", textAlign: "center" }}><div style={{ display: "grid", placeItems: "center", filter: "grayscale(1)", opacity: 0.6 }}><Person size={260} shirt="#94A3B8" look="bob" mood="sick" /></div><div style={{ font: `700 42px ${FONT}`, marginTop: 24 }}>người đã bỏ đi</div></Card></Pop>
        <Pop at={w(b, 5, "tết")} style={{ left: 1000, top: 270, width: 580 }}><Card style={{ padding: 40, height: 430, boxSizing: "border-box", textAlign: "center" }}><div style={{ height: 260, width: 300, margin: "0 auto", background: "#DC2626", borderRadius: 34, display: "grid", placeItems: "center", font: `800 110px ${DISPLAY}`, color: "#FDE047" }}>Tết</div><div style={{ font: `700 42px ${FONT}`, marginTop: 24 }}>cái đứng sau</div></Card></Pop>
        <Pop at={s(b, 5, 2)} style={{ left: 0, right: 0, top: 750, textAlign: "center" }}><Tag size={42}>phần này là của bạn</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const Q = ["Ai đứng sau?", "Người ở giữa là bao nhiêu?", "Gấp đôi thì làm gì?", "Ai không có mặt?", "Tách ra còn đúng không?"];
  return (
    <>
      <Phase from={0} to={s(b, 7) - 2}>
        <Pop at={0} style={{ left: 460, top: 150, width: 1000 }}><Card style={{ padding: "26px 56px" }}>{Q.map((t, i) => <div key={t} style={{ display: "flex", alignItems: "center", height: 118, borderTop: i ? `1px solid ${C.line}` : undefined }}><span style={{ font: `800 50px ${DISPLAY}`, color: C.ink3, width: 90 }}>{i + 1}</span><Pop at={s(b, 1 + i)} style={{ position: "relative", font: `700 48px ${FONT}` }}>{t}</Pop></div>)}</Card></Pop>
        <Pop at={w(b, 6, "hỏi")} style={{ left: 0, right: 0, top: 815, textAlign: "center" }}><Tag size={36}>đủ năm câu rồi hãy chốt</Tag></Pop>
      </Phase>
      <Phase from={s(b, 7)}><OutroCard at={s(b, 7)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Bẫy 1" },
  "02": { S: B02, tag: "Bẫy 2" },
  "03": { S: B03, tag: "Bẫy 3 và 4" },
  "04": { S: B04, tag: "Bẫy 5" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_BAY = LV.total;
export const LongBay = LV.Video;
