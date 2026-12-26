import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note, Strike,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
  muot } from "./longkit";
import { Person } from "./illus";
import { May, Noi } from "./LongMoHinh";
import TJ from "../../videos/dual-agent-debate/timings.json";
import BJ from "../../videos/dual-agent-debate/beats.json";
import { ti, Khi, pha } from "./mem";

/* BẢN DÀI "Hai AI cãi nhau: ai cãi lại con số này chưa?" (slug dual-agent-debate). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ (triệu): quý trước 360 + 380 + 360 = 1.100; quý này 390 + 410 = 800.
   800/1.100 = -27%; 800/740 = +8%. Cột vẽ đúng tỷ lệ từ 0. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "dual-agent-debate");
([["hai mươi bảy phần trăm", "27%"], ["hai mươi bảy", "27%"], ["bảy trăm bốn mươi triệu", "740 triệu"], ["ba nghìn hai trăm khách", "3.200 khách"], ["tám phần trăm", "8%"], ["mười hai phần trăm", "12%"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const B1 = "#7C3AED", B2 = "#C2410C";
/** AI soi lỗi: cái máy màu cam, cầm bút đỏ */
const Soi: React.FC<{ size?: number; mood?: "ok" | "sad" | "blank" }> = ({ size = 300, mood = "sad" }) => <div style={{ position: "relative", width: size, height: size }}><May size={size} c={B2} mood={mood} /><svg width={size * 0.42} height={size * 0.42} viewBox="0 0 100 100" style={{ position: "absolute", right: -size * 0.16, top: size * 0.36 }}><g transform="rotate(38 50 50)"><rect x={40} y={4} width={20} height={64} rx={5} fill={C.bad} /><path d="M40 68 H60 L50 92Z" fill="#FDE68A" /><path d="M46 82 H54 L50 92Z" fill={C.bad} /><rect x={40} y={14} width={20} height={8} fill="#fff" opacity={0.6} /></g></svg></div>;
const QT = [360, 380, 360], QN = [390, 410], KY = 0.38;
/** hai chồng cột tháng: quý trước, quý này; cut 0..1 làm mờ tháng thứ ba */
const HaiQuy: React.FC<{ at: number; cut?: number; x?: number }> = ({ at, cut = 0, x = 0 }) => {
  const f = useCurrentFrame();
  const g = lerp(f, at, at + 18, 0, 1);
  const Stack: React.FC<{ v: number[]; col: string; n: string; tot: string; cutTot?: string; left: number }> = ({ v, col, n, tot, cutTot, left }) => { let y = 0; return <>{v.map((q, i) => { const h = q * KY * g, b = y; y += h; const dim = v.length === 3 && i === 2; return <div key={i} style={{ position: "absolute", left, bottom: b, width: 220, height: h - 4, background: dim && cut > 0.5 ? "#F5F5F4" : col, border: dim && cut > 0.5 ? "3px dashed #A8A29E" : undefined, boxSizing: "border-box", borderRadius: 12, display: "grid", placeItems: "center", font: `700 32px ${FONT}`, color: dim && cut > 0.5 ? C.ink3 : "#fff" }}>{g > 0.8 && !(dim && cut > 0.5) ? `tháng ${i + 1}` : ""}</div>; })}
    <div style={{ position: "absolute", left: left - 60, width: 340, textAlign: "center", bottom: (v.length === 3 && cut > 0.5 ? 740 : v.reduce((a, q) => a + q, 0)) * KY * g + (v.length === 3 && cut > 0.5 ? 32 : 12), font: `800 56px ${DISPLAY}`, opacity: g }}>{cutTot && cut > 0.5 ? cutTot : tot}</div>
    <div style={{ position: "absolute", left: left - 60, width: 340, textAlign: "center", bottom: -62, font: `700 38px ${FONT}` }}>{n}</div></>; };
  return <div style={{ position: "absolute", left: x, bottom: 0, width: 760, height: 520 }}><Stack v={QT} col="#A8A29E" n="quý trước" tot="1.100" cutTot="740" left={90} /><Stack v={QN} col={B1} n="quý này" tot="800" left={460} /><div style={{ position: "absolute", left: 40, width: 700, bottom: -6, height: 5, background: "#A8A29E" }} /></div>;
};
const Khung: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 230 }) => <div style={{ position: "absolute", left: 0, top, width: 1920, height: 520 }}>{children}</div>;

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t4 = s(b, 4), t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 330, top: 120, width: 1260 }}><AppWindow plain title="Trợ lý AI"><div style={{ padding: 44, height: 600, boxSizing: "border-box" }}>
          <Pop at={4} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu quý này so với quý trước ra sao?</UserBubble></Pop>
          <div style={{ display: "flex", gap: 36, marginTop: 40, alignItems: "flex-start" }}><Pop at={s(b, 1)} style={{ position: "relative" }}><May size={190} c={B1} /></Pop><Pop at={w(b, 1, "giảm")} style={{ position: "relative", flex: 1 }}><div style={{ font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>Giảm 27%</div><Pop at={w(b, 1, "nên")} style={{ position: "relative", font: `600 46px ${FONT}`, marginTop: 26, color: C.ink2 }}>Nên cắt bớt ngân sách quảng cáo.</Pop></Pop></div>
          <Pop at={w(b, 2, "giọng")} style={{ position: "relative", marginTop: 40 }}><Tag size={40}>giọng chắc nịch</Tag></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={805}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Pop at={t3} style={{ left: 660, top: 130 }}><div style={{ width: 600, height: 320, background: "#fff", border: "12px solid #44403C", borderRadius: 20, display: "grid", placeItems: "center", font: `800 104px ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad, boxSizing: "border-box" }}>−27%</div></Pop>
        <Pop at={t3} style={{ left: 250, top: 210 }}><Person size={330} shirt={SKY} look="bob" mood="happy" raise /></Pop>
        <Pop at={w(b, 3, "đem")} style={{ left: 0, right: 0, top: 590, display: "flex", justifyContent: "center", gap: 50 }}>{([["#44403C", "short"], [ROSE, "bun"], [EMERALD, "glasses"], [AMBER, "curly"]] as [string, "short" | "bun" | "glasses" | "curly"][]).map(([c, l]) => <Person key={l} size={230} shirt={c} look={l} mood="neutral" />)}</Pop>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Mid at={t4} top={110} size={54}><Swap at={t4} base={<>Quý này <Acc>mới chạy hai tháng</Acc></>} steps={[[s(b, 5), <>Hai tháng, so với <Acc c={C.bad}>ba tháng</Acc></>]]} /></Mid>
        <Khung><HaiQuy at={t4} x={580} /></Khung><Note left={620} top={835}>triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        <Pop at={t6} style={{ left: 0, right: 0, top: 210, textAlign: "center", font: `800 96px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Số không bịa</Pop><Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 340, textAlign: "center", font: `800 150px ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc c={C.bad}>Phép so thì sai</Acc></Pop><Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 580, textAlign: "center" }}><Tag size={50}>và không ai hỏi lại</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t8 = s(b, 8);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 1290, top: 150 }}><Noi>“Kiểm tra lại giúp”</Noi></Pop><Pop at={0} style={{ left: 1390, top: 290 }}><Person size={400} shirt={SKY} look="bob" mood={f >= w(b, 1, "đúng") ? "happy" : "neutral"} /></Pop>
        <Pop at={0} style={{ left: 330, top: 270 }}><div style={{ transform: `rotate(${f >= w(b, 1, "đúng") ? Math.sin((f - w(b, 1, "đúng")) / 4) * 3 : 0}deg)`, transformOrigin: "50% 100%" }}><May size={440} c={B1} /></div></Pop><Pop at={w(b, 1, "đúng")} style={{ left: 370, top: 150 }}><Noi c={B1}>“Đúng rồi đó!”</Noi></Pop>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Mid at={t2} top={110} size={54}>Học trò <Acc>tự chấm bài</Acc></Mid>
        <Pop at={t2} style={{ left: 330, top: 320 }}><Person size={460} shirt={EMERALD} look="short" mood="happy" /></Pop>
        <Pop at={t2 + 6} style={{ left: 960, top: 230 }}><div style={{ width: 600, background: "#fff", border: `3px solid ${C.line}`, borderRadius: 20, padding: "36px 50px", boxSizing: "border-box", boxShadow: "0 14px 40px rgba(0,0,0,.08)" }}><div style={{ font: `800 40px ${DISPLAY}`, color: C.ink3 }}>Bài làm</div>{([["6 × 7 = 42", 1], ["7 × 8 = 54", 0], ["9 × 6 = 56", 0]] as [string, number][]).map(([q, ok], i) => <div key={q} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 110, borderBottom: `2px solid ${C.line}`, font: `700 56px ${DISPLAY}`, color: !ok && f >= s(b, 3) ? C.bad : C.ink }}><span>{q}</span><Pop at={t2 + 22 + i * 7} style={{ position: "relative", color: C.ok }}>✓</Pop></div>)}</div></Pop>
        <Pop at={w(b, 3, "chấm")} style={{ left: 960, top: 690 }}><Tag color={C.bad} bg="#FEF2F2" size={44}>nghĩ sai, chấm cũng sai</Tag></Pop>
      </Phase>
      <Phase from={t4} to={t8 - 2}>
        <Mid at={t4} top={110} size={54}><Swap at={t4} base={<>Ngoài đời, <Acc>hai người</Acc></>} steps={[[s(b, 7), <>Được trả công <Acc>để nghi</Acc></>]]} /></Mid>
        {([["kế toán", "lập sổ", SKY, "bun", w(b, 5, "Kế")], ["kiểm toán", "cầm bút đỏ", "#44403C", "glasses", w(b, 5, "kiểm")]] as [string, string, string, "bun" | "glasses", number][]).map(([t, d, c, l, at], i) => <Pop key={t} at={at} style={{ left: i ? 1270 : 200, top: 290 }}><Person size={380} shirt={c} look={l} mood={i ? "neutral" : "happy"} /><div style={{ textAlign: "center", font: `800 50px ${DISPLAY}`, marginTop: 14 }}>{t}</div><div style={{ textAlign: "center", font: `600 38px ${FONT}`, color: C.ink3 }}>{d}</div></Pop>)}
        <Pop at={w(b, 5, "lập")} style={{ left: 660, top: 290 }}><div style={{ width: 540, height: 430, background: "#FFFBEB", border: "4px solid #D6D3D1", borderRadius: 18, padding: "30px 40px", boxSizing: "border-box", position: "relative" }}>{["1.250", "860", "2.400", "315", "980"].map((v, i) => <div key={v} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 74, borderBottom: "2px solid #E7E5E4", font: `700 38px ${FONT}` }}><span style={{ width: [210, 160, 230, 190, 170][i], height: 18, borderRadius: 9, background: "#D6D3D1" }} /><span>{v}</span></div>)}<svg width={540} height={430} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M372 218 C370 176 512 172 516 214 C518 256 376 262 372 218" fill="none" stroke={C.bad} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${lerp(f, w(b, 5, "bút"), w(b, 5, "bút") + 16, 0, 1)} 1`} opacity={0 + (1 - 0) * ti(f, w(b, 5, "bút"))} /></svg><Pop at={w(b, 5, "bút") + 14} style={{ left: 545, top: 150, font: `800 100px ${DISPLAY}`, color: C.bad }}>?</Pop></div></Pop>
      </Phase>
      <Phase from={t8}>
        <Pop at={w(b, 9, "một")} style={{ left: 330, top: 220 }}><May size={400} c={B1} /><div style={{ textAlign: "center", font: `800 54px ${DISPLAY}`, marginTop: 16 }}>trả lời</div></Pop>
        <Pop at={w(b, 9, "chuyên")} style={{ left: 1190, top: 220 }}><Soi size={400} /><div style={{ textAlign: "center", font: `800 54px ${DISPLAY}`, marginTop: 16, color: B2 }}>tìm chỗ sai</div></Pop>
        <Mid at={t8} top={110} size={54}><Swap at={t8} base={<>Với AI <Acc>cũng vậy</Acc></>} steps={[[s(b, 10), <>Tiếng Anh: <Acc>dual agent debate</Acc></>]]} /></Mid>
        {[0, 1, 2].map((i) => <Pop key={i} at={w(b, 9, "chuyên") + 8 + i * 5} style={{ left: 820 + i * 100, top: 400 + (i % 2) * 40 }}><div style={{ width: 70, height: 50, borderRadius: 18, background: i % 2 ? "#FFEDD5" : C.accSoft, transform: `translateY(${Math.sin(f / 6 + i) * 8}px)` }} /></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t6 = s(b, 6), t9 = s(b, 9), t12 = s(b, 12), cut = lerp(f, s(b, 3), s(b, 3) + 10, 0, 1);
  const off = lerp(f, s(b, 8), s(b, 8) + 20, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 360, top: 230 }}><Soi size={460} /></Pop><Pop at={0} style={{ left: 990, top: 320, font: `800 140px/1.1 ${DISPLAY}`, letterSpacing: "-.05em" }}>Hỏi <Acc>ba câu</Acc></Pop></Phase>
      <Phase from={t2} to={t6 - 2}>
        <Mid at={t2} top={110} size={54}>1. So có <Acc>cùng kỳ</Acc> không?</Mid>
        <Khung><HaiQuy at={t2} cut={cut} x={150} /></Khung>
        <Pop at={t2} style={{ left: 1420, top: 190 }}><Soi size={260} /></Pop>
        <Pop at={w(b, 5, "giảm")} style={{ left: 1040, top: 480, font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}><Strike at={w(b, 5, "giảm") + 14}>giảm 27%</Strike></Pop>
        <Pop at={w(b, 5, "tăng")} style={{ left: 1040, top: 590, font: `800 160px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.ok }}>tăng 8%</Pop>
        <Note left={190} top={835}>triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t9 - 2}>
        <Mid at={t6} top={110} size={54}>2. Lọc có <Acc>đúng</Acc> không?</Mid>
        <div style={{ position: "absolute", left: 230, top: 250, display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 20, width: 840 }}>{Array.from({ length: 32 }, (_, i) => { const dead = i >= 23, x = dead ? muot(off, (i - 23) * 0.06, (i - 23) * 0.06 + 0.45, 0, 1) : 0; return <div key={i} style={{ height: 116, borderRadius: 22, background: pha(x, 0, C.accSoft, "#F5F5F4", 1), border: `3px dashed ${pha(x, 0, C.accSoft, "#D6D3D1", 1)}`, boxSizing: "border-box", display: "grid", placeItems: "center", opacity: muot(f, s(b, 7) + i * 0.7 - 1, s(b, 7) + i * 0.7 + 6, 0, 1) }}><svg width={64} height={72} viewBox="0 0 64 72"><circle cx={32} cy={20} r={16} fill={pha(x, 0, B1, "#D6D3D1", 1)} /><path d="M4 70 Q4 42 32 42 Q60 42 60 70Z" fill={pha(x, 0, B1, "#D6D3D1", 1)} /></svg></div>; })}</div>
        <Pop at={w(b, 7, "3.200")} style={{ left: 1200, top: 250, font: `800 130px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: pha(off, 0, C.ink, C.ink3, 0.6) }}>3.200</Pop>
        <Pop at={w(b, 8, "chín")} style={{ left: 1200, top: 410, font: `700 46px/1.3 ${FONT}`, color: C.bad }}>− 900 chỉ còn tài khoản</Pop>
        <Pop at={w(b, 8, "không")} style={{ left: 1200, top: 510, font: `800 190px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>2.300</Acc></Pop>
        <Note left={230} top={815}>mỗi hình 100 khách · số minh hoạ</Note>
      </Phase>
      <Phase from={t9} to={t12 - 2}>
        <Mid at={t9} top={110} size={54}>3. <Acc>Chia cho cái gì?</Acc></Mid>
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 210, textAlign: "center", font: `800 150px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>12%</Pop>
        {([["lượt ghé", w(b, 11, "lượt")], ["người đã bỏ giỏ", w(b, 11, "người")]] as [string, number][]).map(([t, at], i) => <Pop key={t} at={at} style={{ left: 300 + i * 700, top: 420, width: 620 }}><Card style={{ padding: 40, height: 340, boxSizing: "border-box", display: "grid", placeItems: "center", textAlign: "center" }}><div style={{ width: 480 }}><div style={{ font: `800 60px ${DISPLAY}` }}>số đơn</div><div style={{ height: 8, borderRadius: 5, background: C.ink, margin: "22px 0" }} /><div style={{ font: `800 60px ${DISPLAY}`, color: i ? B2 : B1 }}>{t}</div></div></Card></Pop>)}
        <Pop at={w(b, 11, "hay")} style={{ left: 925, top: 550, font: `800 50px ${DISPLAY}`, color: C.ink3 }}>hay</Pop>
      </Phase>
      <Phase from={t12}>
        <Pop at={t12} style={{ left: 260, top: 200, width: 800 }}><div style={{ background: "#1C1917", borderRadius: 24, padding: 44, font: `500 38px/1.6 monospace`, color: "#E7E5E4" }}><span style={{ color: "#6EE7B7" }}>✓ chạy xong, 0 lỗi</span><br />2 dòng · 0,4 giây</div></Pop>
        <Pop at={w(b, 13, "bảng")} style={{ left: 260, top: 450, width: 800 }}><Card style={{ padding: "8px 44px" }}>{[["quý trước", "1.100"], ["quý này", "800"]].map(([a, v], i) => <div key={a} style={{ display: "flex", justifyContent: "space-between", height: 104, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, font: `700 46px ${FONT}` }}><span>{a}</span><span>{v}</span></div>)}</Card></Pop>
        <Pop at={s(b, 14)} style={{ left: 1250, top: 310 }}><Soi size={400} /></Pop><Pop at={s(b, 14)} style={{ left: 1170, top: 190 }}><Noi c={C.bad}>“Khoan, mấy tháng?”</Noi></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const DN: [string, string][] = [["Doanh thu", "tiền hàng, trừ giảm giá, trừ đơn hoàn"], ["Khách hoạt động", "có ít nhất một đơn trong 30 ngày"], ["So quý", "so cùng số tháng"]];
const Luat: React.FC<{ at: number[]; W?: number }> = ({ at, W = 900 }) => <div style={{ width: W, background: "#FFFBEB", border: "5px solid #92400E", borderRadius: 24, padding: "28px 48px", boxSizing: "border-box" }}><div style={{ font: `800 44px ${DISPLAY}`, color: "#92400E", marginBottom: 6 }}>Định nghĩa</div>{DN.map(([a, d], i) => <Pop key={a} at={at[i]} style={{ position: "relative", borderTop: "3px solid #FDE68A", padding: "18px 0" }}><div style={{ font: `800 40px ${DISPLAY}` }}>{a}</div><div style={{ font: `600 36px ${FONT}`, color: C.ink2, marginTop: 4 }}>{d}</div></Pop>)}</div>;
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5), hop = w(b, 1, "bắt");
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Mid at={0} top={110} size={54}>Cãi nhau <Acc c={C.bad}>không phải đũa thần</Acc></Mid>
        <Pop at={0} style={{ left: 350 + lerp(f, hop, hop + 20, 0, 160), top: 390 }}><May size={380} c={B1} mood={f >= hop ? "ok" : "sad"} /></Pop><Pop at={0} style={{ left: 1190 - lerp(f, hop, hop + 20, 0, 160), top: 390 }}><Soi size={380} mood={f >= hop ? "ok" : "sad"} /></Pop>
        <Khi den={hop}><Pop at={s(b, 1)} style={{ left: 410, top: 250 }}><Noi c={B1}>“Chắc là 30%”</Noi></Pop><Pop at={w(b, 1, "cãi")} style={{ left: 1190, top: 250 }}><Noi c={B2}>“Tôi đoán 20%”</Noi></Pop></Khi>
        <Pop at={hop} style={{ left: 0, right: 0, top: 240, textAlign: "center" }}><Noi>“Vậy thống nhất 25%!”</Noi></Pop><Pop at={w(b, 1, "sai")} style={{ left: 0, right: 0, top: 795, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={46}>vẫn sai, chỉ là dõng dạc hơn</Tag></Pop>
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        <Mid at={t2} top={105} size={54}><Swap at={t2} base={<>Cãi được là <Acc>nhờ có luật</Acc></>} steps={[[s(b, 3), <>Luật của dữ liệu: <Acc>định nghĩa</Acc></>]]} /></Mid>
        <Pop at={t2} style={{ left: 130, top: 330 }}><May size={300} c={B1} /></Pop><Pop at={t2} style={{ left: 1440, top: 330 }}><Soi size={300} mood="ok" /></Pop>
        <Pop at={w(b, 2, "luật")} style={{ left: 510, top: 210 }}><Luat W={860} at={[w(b, 4, "Doanh"), w(b, 4, "khách"), w(b, 4, "viết")]} /></Pop>
      </Phase>
      <Phase from={t5}>
        {([["Có định nghĩa", "đối chiếu", EMERALD, t5], ["Không có", "to tiếng", C.bad, s(b, 6)]] as [string, string, string, number][]).map(([a, r, c, at], i) => <Pop key={a} at={at} style={{ left: 240 + i * 740, top: 190, width: 700 }}><Card style={{ padding: 44, height: 560, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `700 50px ${FONT}`, color: C.ink2 }}>{a}</div><div style={{ display: "flex", justifyContent: "center", gap: 60, margin: "50px 0 44px", transform: i ? `translateX(${Math.sin(f * 0.8) * 4}px)` : undefined }}><May size={210} c={B1} mood={i ? "sad" : "ok"} /><Soi size={210} mood={i ? "sad" : "ok"} /></div><div style={{ font: `800 92px ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{r}</div></Card></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const Cua: React.FC<{ w: number; h: number; dim?: boolean; children: React.ReactNode; t: string }> = ({ w: W, h, dim, children, t }) => <div style={{ width: W, opacity: dim ? 0.45 : 1 }}><AppWindow plain title={t}><div style={{ padding: 34, height: h, boxSizing: "border-box" }}>{children}</div></AppWindow></div>;
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t3 = s(b, 3), t6 = s(b, 6), t8 = s(b, 8);
  const Ans = <div style={{ background: "#F5F5F4", borderRadius: 22, padding: "24px 30px", font: `600 38px/1.35 ${FONT}` }}>Doanh thu quý này giảm 27%…</div>;
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 360, top: 260 }}><Person size={460} shirt={SKY} look="bob" mood="happy" /></Pop><Pop at={0} style={{ left: 950, top: 320, width: 820, font: `800 110px/1.15 ${DISPLAY}`, letterSpacing: "-.04em" }}>Làm được <Acc>liền</Acc>, chatbot nào cũng được</Pop></Phase>
      <Phase from={t1} to={t3 - 2}>
        <Mid at={t1} top={110} size={54}>1. Mở <Acc>cửa sổ chat mới</Acc></Mid>
        <Pop at={t1} style={{ left: 200, top: 230 }}><Cua w={720} h={430} t="Cuộc trò chuyện cũ" dim={f >= s(b, 2)}>{Ans}<Pop at={s(b, 2)} style={{ position: "relative", marginTop: 30, font: `700 42px ${FONT}`, color: C.bad }}>đang lỡ theo hướng đó</Pop></Cua></Pop>
        <Pop at={w(b, 1, "mở")} style={{ left: 1000, top: 230 }}><Cua w={720} h={430} t="Cuộc trò chuyện mới">{f >= w(b, 1, "mở") + 16 && <Pop at={w(b, 1, "mở") + 16} style={{ position: "relative" }}>{Ans}</Pop>}</Cua></Pop>
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Mid at={t3} top={110} size={54}>2. <Acc>Giao việc</Acc>, đừng xin gật</Mid>
        <Pop at={t3} style={{ left: 260, top: 230, width: 1400, display: "flex", alignItems: "center", gap: 40 }}><Noi c={C.ink3}>“Đúng chưa?”</Noi><Pop at={s(b, 4)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 24, font: `700 46px ${FONT}`, color: C.bad }}><May size={150} c={B1} /> “Dạ đúng rồi ạ!”</Pop></Pop>
        <Pop at={s(b, 5)} style={{ left: 260, top: 440, width: 1400 }}><div style={{ background: "#fff", border: `6px solid ${C.acc}`, borderRadius: 34, padding: "50px 56px", font: `800 76px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>“Tìm cho tôi <Acc>ba chỗ có thể sai</Acc>.”</div></Pop>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Mid at={t6} top={110} size={54}>3. Dán <Acc>định nghĩa</Acc> vô</Mid>
        <Pop at={t6} style={{ left: 360, top: 220 }}><Cua w={1200} h={500} t="Cuộc trò chuyện mới">{Ans}{([["Doanh thu", "tiền hàng, trừ giảm giá, trừ đơn hoàn", w(b, 7, "Doanh")], ["Một quý", "đủ ba tháng. Chưa đủ thì so cùng số tháng", w(b, 7, "một")]] as [string, string, number][]).map(([a, d, at]) => <Pop key={a} at={at} style={{ position: "relative", marginTop: 26, background: C.accSoft, borderRadius: 22, padding: "24px 30px", font: `600 38px/1.35 ${FONT}`, color: C.accInk }}><b>{a}:</b> {d}</Pop>)}</Cua></Pop>
      </Phase>
      <Phase from={t8}>
        {([["bắt trúng", "sửa", EMERALD, t8], ["bắt trật", "mất một phút", AMBER, s(b, 9)]] as [string, string, string, number][]).map(([a, r, c, at], i) => <Pop key={a} at={at} style={{ left: 300, top: 220 + i * 260, width: 1320 }}><Card style={{ padding: "0 60px", height: 220, display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ font: `700 64px ${FONT}` }}>{a}</span><span style={{ font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{r}</span></Card></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), cmd = "/validate-analysis", a1 = w(b, 1, "validate");
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 40, height: 650, boxSizing: "border-box" }}>
          <Pop at={s(b, 1)} style={{ position: "relative", background: "#F5F5F4", borderRadius: 22, padding: "24px 32px", font: `600 40px ${FONT}` }}>Quý này <b>800 triệu</b>, quý trước <b>1.100 triệu</b></Pop>
          <Pop at={a1 - 6} style={{ position: "relative", marginTop: 28, display: "flex", justifyContent: "flex-end" }}><div style={{ background: C.accSoft, color: C.accInk, borderRadius: 24, padding: "22px 34px", font: `700 40px monospace`, minHeight: 48 }}>{cmd.slice(0, Math.max(1, Math.floor((f - a1) * 0.9)))}</div></Pop>
          {([["Số đo có chuẩn không?", "quý này mới có 2 tháng", w(b, 2, "số"), false], ["Mẫu có đủ không?", "đủ đơn của mọi kênh", w(b, 2, "mẫu"), true], ["Mẫu số có bị trôi không?", "hai kỳ dài khác nhau", w(b, 2, "trôi") - 14, false]] as [string, string, number, boolean][]).map(([q, d, at, ok]) => <Pop key={q} at={at} style={{ position: "relative", marginTop: 20, border: `1px solid ${C.line}`, borderRadius: 20, height: 104, padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", font: `700 38px ${FONT}` }}><span>{q}</span><Tag color={ok ? C.ok : "#92400E"} bg={ok ? "#ECFDF5" : "#FEF3C7"} size={32}>{d}</Tag></Pop>)}
        </div></AppWindow></Pop>
        <Note left={330} top={835}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Metrics"><div style={{ padding: 44, height: 560, boxSizing: "border-box" }}><div style={{ font: `800 60px ${DISPLAY}` }}>Doanh thu</div><Pop at={w(b, 3, "ghi")} style={{ position: "relative", marginTop: 24, border: `2px solid ${C.line}`, borderRadius: 20, padding: "26px 32px", font: `600 40px ${FONT}` }}>Tiền hàng, trừ giảm giá, trừ đơn hoàn</Pop><Pop at={w(b, 4, "mở")} style={{ position: "relative", marginTop: 34, background: "#1C1917", borderRadius: 20, padding: "28px 36px", font: `500 32px/1.5 monospace`, color: "#E7E5E4" }}><span style={{ color: "#C4B5FD" }}>SELECT</span> quy, <span style={{ color: "#C4B5FD" }}>SUM</span>(tien_hang - giam_gia)<br /><span style={{ color: "#C4B5FD" }}>FROM</span> don_hang <span style={{ color: "#FCD34D" }}>WHERE hoan = 0</span> <span style={{ color: "#C4B5FD" }}>GROUP BY</span> quy</Pop></div></AppWindow></Pop>
        <Note left={330} top={755}>màn hình minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Pop at={t5} style={{ left: 330, top: 260 }}><Person size={440} shirt={SKY} look="bob" mood="neutral" /></Pop><Pop at={t5} style={{ left: 950, top: 220 }}><div style={{ width: 620, height: 540, background: "#fff", border: `3px solid ${C.line}`, borderRadius: 24, padding: 48, boxSizing: "border-box", boxShadow: "0 14px 40px rgba(0,0,0,.08)" }}><div style={{ font: `800 50px ${DISPLAY}`, marginBottom: 30 }}>Báo cáo quý</div>{[480, 420, 500, 300].map((q, i) => <div key={i} style={{ width: q, height: 22, borderRadius: 11, background: "#E7E5E4", marginBottom: 24 }} />)}<div style={{ borderTop: `3px solid ${C.ink}`, marginTop: 70, paddingTop: 12, font: `600 34px ${FONT}`, color: C.ink3 }}>người ký</div><svg width={320} height={110} style={{ position: "absolute", left: 60, top: 285 }}><path d="M10 80 C40 10 70 10 60 70 C56 100 100 30 120 50 C140 74 150 80 180 48 C200 26 210 90 300 40" fill="none" stroke={C.acc} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${lerp(f, s(b, 6), s(b, 6) + 26, 0, 1)} 1`} opacity={0 + (1 - 0) * ti(f, s(b, 6))} /></svg></div></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const t1 = s(b, 1), t3 = s(b, 3);
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 350, top: 230 }}><May size={460} c={B1} /></Pop><Pop at={8} style={{ left: 950, top: 300 }}><Noi c={B1} size={90}>“Giảm 27%!”</Noi></Pop><Pop at={w(b, 0, "khoan")} style={{ left: 955, top: 510 }}><Tag color={C.bad} bg="#FEF2F2" size={56}>khoan chép</Tag></Pop></Phase>
      <Phase from={t1} to={t3 - 2}><Pop at={t1} style={{ left: 0, right: 0, top: 190, textAlign: "center", font: `800 120px/1.15 ${DISPLAY}`, letterSpacing: "-.05em" }}>Đã có ai <Acc>cãi lại</Acc><br />con số này chưa?</Pop><Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 510, display: "flex", justifyContent: "center", alignItems: "center", gap: 40, font: `800 70px ${DISPLAY}` }}><Person size={300} shirt={SKY} look="bob" mood="happy" raise /> Vậy thì bạn cãi</Pop></Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Tự chấm bài" },
  "02": { S: B02, tag: "Ba câu hỏi" },
  "03": { S: B03, tag: "Cãi phải có luật" },
  "04": { S: B04, tag: "Tự làm liền" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CAINHAU = LV.total;
export const LongCaiNhau = LV.Video;
