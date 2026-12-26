import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note, Strike, Arrow,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Noi } from "./LongMoHinh";
import TJ from "../../videos/doc-tang-truong-mom-yoy/timings.json";
import BJ from "../../videos/doc-tang-truong-mom-yoy/beats.json";
import { Moc } from "./mem";

/* BẢN DÀI "MoM, YoY: con nước và mực biển" (slug doc-tang-truong-mom-yoy). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Mọi cột, đường vẽ đúng tỷ lệ. Số minh hoạ. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "doc-tang-truong-mom-yoy");
([["ba mươi phần trăm", "30%"], ["sáu trăm ba mươi sáu triệu", "636 triệu"], ["Năm trăm tám mươi lăm triệu", "585 triệu"], ["năm trăm tám mươi lăm", "585"], ["tám phần trăm", "8%"], ["một nghìn ba trăm triệu", "1.300 triệu"], ["bốn trăm năm mươi", "450"], ["sáu mươi lăm phần trăm", "65%"], ["sáu mươi bốn phần trăm", "64%"], ["tám mươi phần trăm", "80%"], ["mười phần trăm", "10%"], ["ba trăm mười bốn", "314"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const XAM = "#A8A29E";

/** mặt biển: level = độ cao nước (px tính từ đáy khung), tide = biên cho sóng nhấp nhô */
const Bien: React.FC<{ W: number; H: number; level: number; mean?: number; id: string; coc?: boolean }> = ({ W, H, level, mean, id, coc = true }) => {
  const f = useCurrentFrame(), song = (ph: number, a: number, L: number) => { let d = `M0 ${H - level}`; for (let x = 0; x <= W; x += 20) d += ` L${x} ${(H - level + Math.sin(x / L + f / 18 + ph) * a).toFixed(1)}`; return `${d} V${H} H0Z`; };
  return <svg width={W} height={H} style={{ display: "block", borderRadius: 28 }}><defs><linearGradient id={`t${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E0F2FE" /><stop offset="1" stopColor="#F0F9FF" /></linearGradient><linearGradient id={`n${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38BDF8" /><stop offset="1" stopColor="#0369A1" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#t${id})`} /><circle cx={W - 110} cy={90} r={46} fill="#FCD34D" /><path d={`M${W * 0.12} 96 a26 26 0 0 1 50 -10 a30 30 0 0 1 54 10 a20 20 0 0 1 4 38 h-110 a20 20 0 0 1 2 -38Z`} fill="#fff" />
    <path d={song(2, 9, 70)} fill="#7DD3FC" transform="translate(0 -12)" />
    {coc && <g><rect x={W * 0.5 - 24} y={H * 0.2} width={48} height={H * 0.8} rx={8} fill="#fff" stroke="#78716C" strokeWidth={4} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={W * 0.5 - 22} y={H * 0.2 + 16 + i * 34} width={i % 2 ? 18 : 30} height={6} fill={C.bad} />)}</g>}
    <path d={song(0, 7, 55)} fill={`url(#n${id})`} opacity={0.88} />
    {mean !== undefined && <path d={`M0 ${H - mean} H${W}`} stroke={C.acc} strokeWidth={7} strokeDasharray="22 14" />}</svg>;
};

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t6 = s(b, 6), t8 = s(b, 8), H = 0.75;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 240, top: 220 }}><Card style={{ width: 760, height: 480, padding: "40px 50px", boxSizing: "border-box" }}><div style={{ font: `600 42px ${FONT}`, color: C.ink3 }}>Doanh thu tháng 3</div><div style={{ font: `800 130px/1.15 ${DISPLAY}`, letterSpacing: "-.05em" }}>585 <span style={{ font: `600 50px ${FONT}`, letterSpacing: 0, color: C.ink3 }}>triệu</span></div><Pop at={w(b, 0, "tăng")} style={{ position: "relative", marginTop: 26, display: "flex", alignItems: "center", gap: 24 }}><svg width={90} height={90} viewBox="0 0 90 90"><circle cx={45} cy={45} r={45} fill={C.ok} /><path d="M45 68 V24 M25 44 L45 22 L65 44" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></svg><span style={{ font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ok }}>30%</span><span style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>so với tháng 2</span></Pop></Card></Pop>
        <Pop at={s(b, 1)} style={{ left: 1200, top: 370 }}><Person size={460} look="short" shirt={C.acc} mood="happy" raise /></Pop><Pop at={w(b, 1, "bùng")} style={{ left: 1090, top: 210 }}><Noi c={C.acc} size={54}>Bùng nổ rồi anh em!</Noi></Pop>
        <Note left={240} top={835} />
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        <Mid at={t2} top={95} size={52}>Cũng <Acc>tháng 3</Acc>, đặt cạnh năm ngoái</Mid>
        {([["năm ngoái", 636, XAM, s(b, 3)], ["năm nay", 585, C.acc, s(b, 4)]] as [string, number, string, number][]).map(([n, v, c, at], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 540 + i * 340, top: 770 - v * H * lerp(f, at, at + 18, 0, 1), width: 260, height: v * H * lerp(f, at, at + 18, 0, 1), background: c, borderRadius: "18px 18px 0 0" }} /><Pop at={at + 10} style={{ left: 540 + i * 340, top: 770 - v * H - 96, width: 260, textAlign: "center", font: `800 78px ${DISPLAY}`, letterSpacing: "-.04em" }}>{v}</Pop><Pop at={at} style={{ left: 540 + i * 340, top: 785, width: 260, textAlign: "center", font: `600 42px ${FONT}`, color: C.ink2 }}>{n}</Pop></React.Fragment>)}<div style={{ position: "absolute", left: 480, top: 770, width: 720, height: 6, background: XAM }} />
        <Pop at={s(b, 5)} style={{ left: 1300, top: 370, font: `800 180px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>−8%</Pop><Note left={1300} top={790}>triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        {([["+30%", "so với tháng 2", C.ok, t6, 0], ["−8%", "so với tháng 3 năm ngoái", C.bad, w(b, 6, "giảm"), 1]] as [string, string, string, number, number][]).map(([v, l, c, at, i]) => <Pop key={v} at={at} style={{ left: 230 + i * 750, top: 220, width: 710 }}><Card style={{ height: 380, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><div style={{ font: `800 190px/1.1 ${DISPLAY}`, letterSpacing: "-.06em", color: c }}>{v}</div><div style={{ font: `600 46px ${FONT}`, color: C.ink2 }}>{l}</div></Card></Pop>)}<Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 680, textAlign: "center" }}><Tag size={56}>cả hai đều đúng</Tag></Pop>
      </Phase>
      <Phase from={t8}><Pop at={t8} style={{ left: 380, top: 200 }}><Person size={480} look="short" shirt={C.acc} mood="happy" /></Pop><Pop at={w(b, 8, "hay")} style={{ left: 1060, top: 200 }}><Person size={480} look="short" shirt={C.acc} mood="worried" /></Pop><Pop at={w(b, 8, "mừng")} style={{ left: 380, top: 700, width: 480, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ok }}>mừng?</Pop><Pop at={w(b, 8, "hay")} style={{ left: 1060, top: 700, width: 480, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad }}>lo?</Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const To: React.FC<{ m: string; y: string; c: string }> = ({ m, y, c }) => <div style={{ width: 260, height: 260, borderRadius: 26, background: "#fff", border: `1px solid ${C.line}`, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.07)", textAlign: "center" }}><div style={{ background: c, color: "#fff", font: `700 34px/68px ${FONT}` }}>{y}</div><div style={{ font: `600 36px ${FONT}`, color: C.ink3, marginTop: 14 }}>tháng</div><div style={{ font: `800 104px/1 ${DISPLAY}` }}>{m}</div></div>;
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6), k = lerp(f, s(b, 5), s(b, 5) + 60, 0, 1), up = k * k * (3 - 2 * k), tr = Math.cos((f - s(b, 7)) / 16), wob = f >= s(b, 7) && f < s(b, 8) ? 60 * (tr - 1) / 2 : 0, back = f >= s(b, 8) ? 0 : wob;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={100} size={54}><Swap at={0} base={<>Tăng trưởng là <Acc>so với một cái mốc</Acc></>} steps={[[s(b, 1), <>Đổi mốc, <Acc>số đổi</Acc></>]]} /></Mid>
        {([["MoM", "so với tháng liền trước", "2", "năm nay", s(b, 2), SKY, "+30%", C.ok], ["YoY", "so với cùng tháng năm ngoái", "3", "năm ngoái", s(b, 3), XAM, "−8%", C.bad]] as [string, string, string, string, number, string, string, string][]).map(([n, t, m, y, at, c, v, vc], i) => <Pop key={n} at={at} style={{ left: 200, top: 210 + i * 310, width: 1520, height: 290 }}><div style={{ position: "absolute", left: 0, top: 14 }}><To m={m} y={y} c={c} /></div><Arrow at={at + 14} x={300} y={150} w={160} /><div style={{ position: "absolute", left: 490, top: 14 }}><To m="3" y="năm nay" c={C.acc} /></div><Pop at={w(b, 2 + i, n)} style={{ left: 830, top: 40, font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>{n} <span style={{ color: vc, fontSize: 80 }}>{v}</span></Pop><div style={{ position: "absolute", left: 836, top: 184, font: `600 44px ${FONT}`, color: C.ink2, whiteSpace: "nowrap" }}>{t}</div></Pop>)}
        <Note left={200} top={840}>số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Pop at={t4} style={{ left: 260, top: 110 }}><Bien W={1400} H={640} level={190 + 170 * up} id="a" /></Pop>
        <Pop at={s(b, 5) + 20} style={{ left: 1070, top: 330 }}><svg width={90} height={190} viewBox="0 0 90 190"><path d="M45 180 V24 M14 58 L45 20 L76 58" fill="none" stroke="#0369A1" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop><Pop at={s(b, 5) + 20} style={{ left: 1180, top: 390, font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em", color: "#075985" }}>nước lên</Pop><Pop at={w(b, 5, "đâu")} style={{ left: 0, right: 0, top: 775, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={44}>chưa chắc biển dâng</Tag></Pop>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={95} size={52}><Swap at={t6} base={<>So đúng <Acc>cùng con nước</Acc></>} steps={[[s(b, 8), <><Acc>YoY</Acc> nhìn thấy mực biển</>], [s(b, 7), <><Acc c="#0369A1">MoM</Acc> nhìn thấy con nước</>]]} /></Mid>
        {([["năm ngoái", 300, "b"], ["năm nay", 270, "c"]] as [string, number, string][]).map(([n, L, id], i) => <Pop key={n} at={t6 + i * 8} style={{ left: 200 + i * 780, top: 200 }}><Bien W={740} H={510} level={L + back} mean={f >= s(b, 8) ? L : undefined} id={id} /><div style={{ textAlign: "center", font: `700 46px ${FONT}`, marginTop: 18 }}>{n}</div></Pop>)}
        <Pop at={s(b, 8) + 14} style={{ left: 1300, top: 790, width: 0 }}><span /></Pop><Note left={200} top={815}>hình minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const NAY = [1300, 450, 585], NGOAI = [1350, 480, 636];
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const K = 0.4, Y = 760, t6 = s(b, 6), t12 = s(b, 12), at = [s(b, 1), s(b, 2), s(b, 10)], gx = (i: number) => 330 + i * 460;
  const head = f >= s(b, 13) ? <>Tháng nào cũng <Acc c={C.bad}>thấp hơn một chút</Acc></> : f >= t12 ? <>Đặt <Acc>hai năm chồng lên nhau</Acc></> : f >= s(b, 11) ? <>Năm ngoái còn <Acc>nảy hơn</Acc></> : f >= s(b, 10) ? <>Tháng 3 nảy lên, <Acc c="#0369A1">cũng là con nước</Acc></> : f >= s(b, 8) ? <>Đó là <Acc c="#0369A1">con nước</Acc></> : f >= t6 ? <>Mở <Acc>năm ngoái</Acc> ra</> : f >= s(b, 4) ? <Acc c={C.bad}>Hoảng chưa?</Acc> : <>Một shop <Acc>bánh kẹo</Acc></>;
  return (
    <>
      <Mid at={0} top={95} size={52}>{head}</Mid>
      <div style={{ position: "absolute", left: 230, top: Y, width: 1460, height: 6, background: XAM }} />
      {["tháng Tết", "tháng 2", "tháng 3"].map((t, i) => <Pop key={t} at={4 + i * 4} style={{ left: gx(i) - 60, top: Y + 16, width: 420, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink2 }}>{t}</Pop>)}
      {NAY.map((v, i) => { const g = lerp(f, at[i], at[i] + 18, 0, 1), a2 = i === 2 ? s(b, 11) : t6 + 6 + i * 8, g2 = lerp(f, a2, a2 + 18, 0, 1), u = NGOAI[i]; return <React.Fragment key={i}>
        <div style={{ position: "absolute", left: gx(i), top: Y - u * K * g2, width: 140, height: u * K * g2, background: "#D6D3D1", borderRadius: "14px 14px 0 0" }} /><Pop at={a2 + 10} style={{ left: gx(i) - 20, top: Y - u * K - 60, width: 180, textAlign: "center", font: `700 44px ${DISPLAY}`, color: C.ink3 }}>{u.toLocaleString("vi-VN")}</Pop>
        <div style={{ position: "absolute", left: gx(i) + 160, top: Y - v * K * g, width: 140, height: v * K * g, background: C.acc, borderRadius: "14px 14px 0 0" }} /><Pop at={at[i] + 10} style={{ left: gx(i) + 140, top: Y - v * K - 60, width: 180, textAlign: "center", font: `800 48px ${DISPLAY}`, color: C.accInk }}>{v.toLocaleString("vi-VN")}</Pop>
        <Pop at={s(b, 13) + i * 6} style={{ left: gx(i) + 160, top: Y - 78, width: 140, textAlign: "center", font: `800 46px ${DISPLAY}`, color: "#fff" }}>{["−4%", "−6%", "−8%"][i]}</Pop></React.Fragment>; })}
      <Phase from={s(b, 3)} to={t12 - 2}><Pop at={s(b, 3)} style={{ left: 790, top: 330 }}><Tag color={C.bad} bg="#FEF2F2" size={46}>năm nay: rớt 65%</Tag></Pop><Pop at={s(b, 7)} style={{ left: 790, top: 235 }}><Tag color={C.ink2} bg="#F5F5F4" size={46}>năm ngoái: rớt 64%</Tag></Pop></Phase>
      <Phase from={s(b, 10)} to={t12 - 2}><Pop at={s(b, 10) + 8} style={{ left: 1310, top: 330 }}><Tag color="#0369A1" bg="#E0F2FE" size={46}>năm nay: +30%</Tag></Pop><Pop at={s(b, 11) + 8} style={{ left: 1310, top: 235 }}><Tag color={C.ink2} bg="#F5F5F4" size={46}>năm ngoái: +32,5%</Tag></Pop></Phase>
      <Phase from={t12}><Pop at={t12} style={{ left: 1060, top: 240, display: "flex", gap: 40, font: `600 42px ${FONT}` }}>{[["năm ngoái", "#D6D3D1"], ["năm nay", C.acc]].map(([n, c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 16 }}><span style={{ width: 40, height: 40, borderRadius: 8, background: c }} />{n}</span>)}</Pop></Phase>
      <Note left={230} top={840}>triệu đồng · số minh hoạ</Note>
    </>
  );
};

/* ---------- 03 ---------- */
const DAY = [780, 1300, 450, 585, 700, 760, 810];
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t4 = s(b, 4), t7 = s(b, 7), t9 = s(b, 9), X = (i: number) => 260 + i * 230, Yv = (v: number) => 760 - v * 0.36, pts = DAY.map((v, i) => `${X(i)} ${Yv(v)}`).join(" L"), dr = lerp(f, t4, t4 + 40, 1, 0);
  const G = Array.from({ length: 13 }, (_, i) => 100 * 1.1 ** i), gk = lerp(f, s(b, 10), s(b, 11) + 40, 0, 12);
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 330, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>So cùng kỳ, <Acc c={C.bad}>vẫn có bẫy</Acc></Pop></Phase>
      <Phase from={t1} to={t4 - 2}>
        <Mid at={t1} top={100} size={54}>1. <Acc>Tết biết chạy</Acc></Mid>
        {([["2025", 0, "29", s(b, 2)], ["2026", 1, "17", w(b, 2, "tháng") + 34]] as [string, number, string, number][]).map(([y, m, d, at], r) => <Pop key={y} at={at} style={{ left: 330, top: 220 + r * 230, width: 1260, height: 200 }}><div style={{ position: "absolute", left: 0, top: 58, font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em" }}>{y}</div>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 260 + i * 510, top: 0, width: 480, height: 190, borderRadius: 24, background: "#fff", border: `1px solid ${C.line}`, boxSizing: "border-box", padding: "24px 30px", font: `600 40px ${FONT}`, color: C.ink3 }}>tháng {i + 1}{i === m && <Pop at={at + 10} style={{ right: 24, top: 24 }}><div style={{ width: 200, height: 142, borderRadius: 20, background: C.bad, color: "#FEF3C7", textAlign: "center", font: `800 46px/1.2 ${DISPLAY}`, paddingTop: 14, boxSizing: "border-box" }}>Tết<div style={{ fontSize: 44 }}>{d}/{i + 1}</div></div></Pop>}</div>)}</Pop>)}
        <Pop at={s(b, 3)} style={{ left: 574, top: 204, width: 1028, height: 452, border: `6px dashed ${C.acc}`, borderRadius: 34, boxSizing: "border-box" }}><span /></Pop><Pop at={s(b, 3)} style={{ left: 574, top: 690, width: 1028, textAlign: "center" }}><Tag size={48}>gộp hai tháng, rồi hãy so</Tag></Pop>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Mid at={t4} top={100} size={54}>2. <Acc>Chọn mốc</Acc> để khoe</Mid>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><path d="M200 760 H1720" stroke="#D6D3D1" strokeWidth={5} /><path d={`M${pts}`} fill="none" stroke={C.acc} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={dr} /><Moc tu={s(b, 5)}><path d={`M${X(2)} ${Yv(450)} H${X(6)} V${Yv(810)}`} fill="none" stroke={C.ok} strokeWidth={5} strokeDasharray="14 10" /></Moc><Moc tu={s(b, 6)}><path d={`M${X(0)} ${Yv(780)} H${X(6)}`} stroke={XAM} strokeWidth={5} strokeDasharray="14 10" /></Moc>{[2, 6].map((i) => f >= s(b, 5) && <circle key={i} cx={X(i)} cy={Yv(DAY[i])} r={17} fill={i === 2 ? C.bad : C.ok} />)}</svg>
        <Pop at={s(b, 5)} style={{ left: X(2) - 120, top: Yv(450) + 28, width: 240, textAlign: "center", font: `700 42px ${FONT}`, color: C.bad }}>đáy: 450</Pop><Pop at={s(b, 5)} style={{ left: X(6) - 230, top: Yv(810) - 150, width: 400, textAlign: "center", font: `800 104px/1.2 ${DISPLAY}`, letterSpacing: "-.05em", color: C.ok }}>+80%</Pop><Pop at={s(b, 6)} style={{ left: X(3) - 40, top: Yv(780) - 86 }}><Tag color={C.ink2} bg="#F5F5F4" size={42}>so với đầu kỳ: chỉ +4%</Tag></Pop><Note left={200} top={835}>780 lên 810 triệu · số minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={100} size={54}>3. <Acc>Cộng phần trăm</Acc> với nhau</Mid>
        <Phase from={t7} to={t9 + 12}><Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 360, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em" }}><Strike at={t9}>10% × 12 = 120%?</Strike></Pop></Phase>
        <Phase from={t9 + 12}>
          {G.map((v, i) => { const g = Math.max(0, Math.min(1, gk - i + 1)), H = v * 1.6 * g; return <React.Fragment key={i}><div style={{ position: "absolute", left: 230 + i * 110, top: 770 - H, width: 84, height: H, background: i === 12 ? C.accInk : "#A78BFA", borderRadius: "10px 10px 0 0" }} />{(i === 0 || i === 12) && <Pop at={i ? w(b, 11, "314") : s(b, 10)} style={{ left: 170 + i * 110, top: 770 - v * 1.6 - (i ? 92 : 64), width: 204, textAlign: "center", font: `800 ${i ? 80 : 50}px ${DISPLAY}`, letterSpacing: "-.03em" }}>{Math.round(v)}</Pop>}</React.Fragment>; })}<div style={{ position: "absolute", left: 200, top: 770, width: 1480, height: 5, background: XAM }} />
          <Pop at={s(b, 11)} style={{ left: 200, top: 770 - 352 }}><svg width={1480} height={6}><path d="M0 3 H1480" stroke={C.bad} strokeWidth={6} strokeDasharray="18 12" /></svg></Pop><Pop at={s(b, 11)} style={{ left: 210, top: 340, font: `700 42px ${FONT}`, color: C.bad }}>cộng dồn: tưởng là 220</Pop><Note left={200} top={795}>mỗi cột một tháng, tăng đều 10% · vẽ đúng tỷ lệ</Note>
        </Phase>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t7 = s(b, 7), D: [string, string, string, "stopwatch" | "odometer", string, number, number][] = [["MoM", "có gì hư không?", "nhạy, kêu sớm", "stopwatch", SKY, s(b, 2), s(b, 3)], ["YoY", "có khá hơn không?", "chậm mà chắc", "odometer", C.acc, s(b, 4), s(b, 4) + 40]];
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Mid at={0} top={110} size={54}><Swap at={0} base={<>Xài <Acc>cái nào</Acc>?</>} steps={[[s(b, 1), <>Cả hai, <Acc>mỗi cái một việc</Acc></>]]} /></Mid>
        {D.map(([n, q, h, ic, c, at, at2], i) => <Pop key={n} at={s(b, 1) + i * 6} style={{ left: 200 + i * 780, top: 230, width: 740 }}><Card style={{ height: 530, borderTop: `14px solid ${c}`, padding: "40px 50px", boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>{n}</span><Icon name={ic} size={170} color={c} style={{ transform: i === 0 && f > at2 && f < at2 + 40 ? `rotate(${Math.sin((f - at2) * 0.8) * 7 * (1 - (f - at2) / 40)}deg)` : undefined }} /></div><Pop at={at} style={{ position: "relative", font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 44, whiteSpace: "nowrap" }}>{q}</Pop><Pop at={at2} style={{ position: "relative", marginTop: 34 }}><Tag size={42} color={i ? C.accInk : "#0369A1"} bg={i ? C.accSoft : "#E0F2FE"}>{h}</Tag></Pop></Card></Pop>)}
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Mid at={t5} top={110} size={54}>Kênh mới: <Acc>chưa có năm ngoái</Acc></Mid>
        <Pop at={w(b, 5, "nhìn")} style={{ left: 280, top: 250, width: 620 }}><Card style={{ height: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><div style={{ font: `800 170px/1.1 ${DISPLAY}`, letterSpacing: "-.06em", color: C.ok }}>+100%</div><div style={{ font: `600 44px ${FONT}`, color: C.ink3 }}>đơn từ kênh mới</div></Card></Pop><Arrow at={s(b, 6)} x={925} y={460} w={80} />
        <Pop at={s(b, 6)} style={{ left: 1030, top: 250, width: 620 }}><Card style={{ height: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30, outline: `6px solid ${C.acc}` }}><div style={{ display: "flex", gap: 14 }}>{[0, 1, 2, 3].map((i) => <Pop key={i} at={i < 2 ? w(b, 6, "từ") : w(b, 6, "lên") + i * 3} style={{ position: "relative" }}><Icon name="receipt" size={110} color={i < 2 ? XAM : C.acc} /></Pop>)}</div><div style={{ font: `800 80px ${DISPLAY}`, letterSpacing: "-.04em" }}>từ 2 lên 4 đơn</div></Card></Pop><Note left={280} top={720}>số minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={110} size={54}>Viết <Acc>đủ một dòng</Acc></Mid>
        <Pop at={t7 + 6} style={{ left: 260, top: 230, width: 1400 }}><Card style={{ padding: "20px 70px", height: 520, boxSizing: "border-box" }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3, marginTop: 14 }}>Báo cáo tháng 3</div><Pop at={s(b, 8)} style={{ position: "relative", font: `800 130px/1.25 ${DISPLAY}`, letterSpacing: "-.05em" }}>585 triệu</Pop>{([["+30%", "so với tháng 2 (450)", C.ok, s(b, 9)], ["−8%", "so với tháng 3 năm ngoái (636)", C.bad, s(b, 10)]] as [string, string, string, number][]).map(([v, t, c, at]) => <Pop key={v} at={at} style={{ position: "relative", display: "flex", alignItems: "center", height: 110, borderTop: `1px solid ${C.line}` }}><span style={{ width: 270, font: `800 76px ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{v}</span><span style={{ font: `600 48px ${FONT}` }}>{t}</span></Pop>)}</Card></Pop><Note left={260} top={790}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const N6 = [555, 570, 600, 1300, 450, 585], O6 = [560, 580, 620, 1350, 480, 636], T6 = ["T10", "T11", "T12", "T1", "T2", "T3"];
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t3 = s(b, 3), t5 = s(b, 5), X = (i: number) => 110 + i * 205, Y = (v: number) => 560 - v * 0.33, P = (a: number[]) => "M" + a.map((v, i) => `${X(i)} ${Y(v)}`).join(" L"), d2 = s(b, 2) + 20;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 40, height: 600, boxSizing: "border-box" }}><Pop at={w(b, 0, "doanh")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng 3, so với tháng 2, và so với tháng 3 năm ngoái</UserBubble></Pop><Pop at={w(b, 0, "doanh") + 30} style={{ position: "relative", marginTop: 40 }}><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>Tháng 3</div><div style={{ font: `800 120px/1.15 ${DISPLAY}`, letterSpacing: "-.05em" }}>585 <span style={{ font: `600 46px ${FONT}`, letterSpacing: 0, color: C.ink3 }}>triệu</span></div></Pop><div style={{ display: "flex", gap: 24, marginTop: 24 }}>{([["+30%", "tháng 2: 450", C.ok], ["−8%", "tháng 3 năm ngoái: 636", C.bad]] as [string, string, string][]).map(([v, t, c], i) => <Pop key={v} at={w(b, 0, "doanh") + 42 + i * 14} style={{ position: "relative", flex: 1, border: `1px solid ${C.line}`, borderRadius: 22, padding: "20px 34px" }}><div style={{ font: `800 80px/1.15 ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{v}</div><div style={{ font: `600 36px ${FONT}`, color: C.ink3 }}>{t}</div></Pop>)}</div></div></AppWindow></Pop><Note left={330} top={800}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t1} to={t3 - 2}>
        <Pop at={t1} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Dashboard"><div style={{ position: "relative", height: 640 }}><svg width={1260} height={640} style={{ position: "absolute", left: 0, top: 0 }}><path d="M70 560 H1200" stroke="#D6D3D1" strokeWidth={4} /><path d={P(N6)} fill="none" stroke={C.acc} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={lerp(f, t1 + 6, t1 + 40, 1, 0)} /><g style={{ clipPath: `inset(0 ${lerp(f, d2 - 10, d2 + 24, 100, 0)}% 0 0)` }}><path d={P(O6)} fill="none" stroke="#78716C" strokeWidth={6} strokeDasharray="16 12" strokeLinejoin="round" /></g></svg>{T6.map((t, i) => <div key={t} style={{ position: "absolute", left: X(i) - 60, top: 576, width: 120, textAlign: "center", font: `600 32px ${FONT}`, color: C.ink3 }}>{t}</div>)}<div style={{ position: "absolute", left: 70, top: 36, font: `700 38px ${FONT}` }}><Pop at={s(b, 2)} style={{ position: "relative", color: C.accInk }}>━ năm nay</Pop><Pop at={d2} style={{ position: "relative", color: "#57534E", marginTop: 10 }}>╍ năm ngoái</Pop></div></div></AppWindow></Pop><Note left={330} top={835}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chẩn đoán chỉ số"><div style={{ padding: "36px 50px", height: 600, boxSizing: "border-box", position: "relative" }}><div style={{ font: `700 44px ${FONT}` }}>Tháng 3 thụt 51 triệu so với năm ngoái</div>{([["Hộp quà", 140, 90], ["Bánh", 310, 305], ["Kẹo", 186, 190]] as [string, number, number][]).map(([n, a, c], i) => { const d = c - a, at = s(b, 4) + i * 7, W = Math.abs(d) * 11 * lerp(f, at, at + 16, 0, 1); return <Pop key={n} at={at} style={{ left: 50, top: 150 + i * 140, width: 1160, height: 110 }}><div style={{ position: "absolute", left: 0, top: 26, font: `700 46px ${FONT}` }}>{n}</div><div style={{ position: "absolute", left: d < 0 ? 860 - W : 860, top: 18, width: W, height: 70, borderRadius: 10, background: d < 0 ? C.bad : C.ok }} /><div style={{ position: "absolute", left: 1000, top: 18, width: 150, textAlign: "right", font: `800 56px/70px ${DISPLAY}`, color: d < 0 ? C.bad : C.ok }}>{d < 0 ? "−" : "+"}{Math.abs(d)}</div></Pop>; })}<div style={{ position: "absolute", left: 908, top: 150, width: 4, height: 400, background: XAM }} /></div></AppWindow></Pop><Note left={330} top={800}>triệu đồng · màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}>
        <Mid at={t5} top={120} size={54}><Swap at={t5} base={<>Năm ngoái phải <Acc>có ghi sổ</Acc></>} steps={[[s(b, 6), <>Bắt đầu ghi <Acc>từ tháng này</Acc></>]]} /></Mid>
        {[0, 1].map((k) => <Pop key={k} at={t5 + 6 + k * 8} style={{ left: 330 + k * 660, top: 240, width: 600 }}><Card style={{ padding: 0, overflow: "hidden" }}><div style={{ background: k ? C.acc : XAM, color: "#fff", font: `700 44px/90px ${FONT}`, textAlign: "center" }}>{k ? "năm nay" : "năm ngoái"}</div>{["tháng 1", "tháng 2", "tháng 3"].map((t, i) => <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 40px", height: 120, borderTop: `1px solid ${C.line}`, font: `600 44px ${FONT}` }}><span style={{ color: C.ink3 }}>{t}</span>{k ? <Pop at={s(b, 6) + i * 8} style={{ position: "relative", font: `800 50px ${DISPLAY}` }}>{NAY[i].toLocaleString("vi-VN")}</Pop> : <span style={{ width: 200, height: 60, border: `4px dashed ${C.bad}`, borderRadius: 14, boxSizing: "border-box" }} />}</div>)}</Card></Pop>)}<Note left={330} top={730}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t2 = s(b, 2);
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 330, top: 380 }}><Person size={430} look="short" shirt={EMERALD} mood="happy" raise /></Pop><Pop at={w(b, 0, "tăng")} style={{ left: 400, top: 220 }}><Noi c={C.ok} size={70}>+30%!</Noi></Pop><Pop at={w(b, 0, "hỏi")} style={{ left: 1130, top: 380 }}><Person size={430} look="glasses" shirt={ROSE} mood="neutral" /></Pop><Pop at={w(b, 0, "so")} style={{ left: 1050, top: 220 }}><Noi c={C.acc} size={64}>So với lúc nào?</Noi></Pop></Phase>
      <Phase from={t1} to={t2 - 2}><Pop at={t1} style={{ left: 260, top: 110 }}><Bien W={1400} H={600} level={280 + Math.sin((f - t1) / 24) * 60} mean={280} id="z" /></Pop><Pop at={t1 + 6} style={{ left: 0, right: 0, top: 740, textAlign: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.04em" }}>Biển dâng, <Acc>hay con nước?</Acc></Pop></Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Hai cái mốc" },
  "02": { S: B02, tag: "Con nước" },
  "03": { S: B03, tag: "Ba cái bẫy" },
  "04": { S: B04, tag: "Xài cái nào" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_MOMYOY = LV.total;
export const LongMomYoy = LV.Video;
