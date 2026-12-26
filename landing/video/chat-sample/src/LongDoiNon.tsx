import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, ROSE, EMERALD, Phase, Pop, Acc, Tag, Mid, Note, Strike,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Noi } from "./LongMoHinh";
import TJ from "../../videos/de-dup-khach-hang-truoc-khi-tinh-ltv/timings.json";
import BJ from "../../videos/de-dup-khach-hang-truoc-khi-tinh-ltv/beats.json";
import { ti, Moc } from "./mem";

/* BẢN DÀI "Chị Lan đổi nón" (slug de-dup-khach-hang-truoc-khi-tinh-ltv). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: 24 triệu / 5 hồ sơ = 4,8; 3 tỷ / 1.000 hồ sơ = 3 triệu, / 600 người = 5 triệu. Số điện thoại che bớt, không phải số thật. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "de-dup-khach-hang-truoc-khi-tinh-ltv");
([["hai mươi bốn triệu.", "24 triệu."], ["Một nghìn hồ sơ,", "1.000 hồ sơ,"], ["sáu trăm người.", "600 người."], ["một nghìn khách", "1.000 khách"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const AOL = "#DB2777";
/** nón vẽ trên cùng hệ toạ độ 100x100 với Person: 0 nón lá, 1 lưỡi trai, 2 len, 3 rộng vành, 4 khăn */
const Non: React.FC<{ k: number; size: number }> = ({ k, size }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{[
  <><path d="M14 27 L50 1 L86 27 Q50 36 14 27Z" fill="#EAD7A0" /><path d="M23 24 Q50 31 77 24 M32 17 Q50 22 68 17 M41 10 Q50 13 59 10" fill="none" stroke="#C9A95B" strokeWidth={1.6} /></>,
  <><path d="M32 27 Q31 8 50 8 Q69 8 68 27 Q50 22 32 27Z" fill={C.bad} /><path d="M58 24 Q82 21 88 29 Q74 32 58 28Z" fill="#991B1B" /><circle cx={50} cy={8.5} r={2} fill="#991B1B" /></>,
  <><circle cx={50} cy={5} r={6} fill="#A7F3D0" /><path d="M31 26 Q29 7 50 7 Q71 7 69 26Z" fill={EMERALD} /><path d="M30 21 H70 V29 Q50 25 30 29Z" fill="#047857" /></>,
  <><ellipse cx={50} cy={24} rx={36} ry={7.5} fill="#F59E0B" /><path d="M33 23 Q33 5 50 5 Q67 5 67 23 Q50 28 33 23Z" fill="#FBBF24" /><path d="M33 19 Q50 25 67 19 V23 Q50 29 33 23Z" fill="#B45309" /></>,
  <><path d="M31 30 Q28 8 50 8 Q72 8 69 30 Q60 18 50 18 Q40 18 31 30Z" fill={SKY} /><path d="M40 13 l3 3 M52 11 l3 3 M60 16 l3 3 M46 15.5 l-2 -3" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /></>,
][k]}</svg>;
const Lan: React.FC<{ size?: number; k?: number; mood?: React.ComponentProps<typeof Person>["mood"]; walk?: number }> = ({ size = 260, k = -1, mood = "happy", walk }) => <div style={{ position: "relative", width: size, height: size }}><Person size={size} look="long" shirt={AOL} mood={mood} walk={walk} />{k >= 0 && <Non k={k} size={size} />}</div>;
const KENH: [string, string, number][] = [["Shopee", "0901 xxx 567", 0], ["TikTok", "0987 xxx 210", 1], ["Quầy", "0912 xxx 884", 2]];
const HS: [string, string, string, number][] = [["Nguyễn Thị Lan", "0901 xxx 567", "Shopee", 0], ["Lan Nguyen", "0987 xxx 210", "TikTok", 1], ["nguyen thi lna", "0912 xxx 884", "Quầy", 2], ["Lan", "(chỉ có email)", "Zalo", 3], ["Lan N.", "+84 901 xxx 567", "Web", 4]];

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t3 = s(b, 3), t6 = s(b, 6), g = (a: number) => lerp(f, a, a + 18, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Mid at={0} top={95} size={54}>Số khách <Acc>tăng đẹp</Acc></Mid>{([["quý trước", 800, "800", "#C4B5FD", 4], ["quý này", 1000, "1.000", C.acc, w(b, 0, "một")]] as [string, number, string, string, number][]).map(([n, v, l, c, at], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 420 + i * 340, top: 730 - v * 0.42 * g(at), width: 260, height: v * 0.42 * g(at), background: c, borderRadius: "18px 18px 0 0" }} /><Pop at={at + 8} style={{ left: 400 + i * 340, top: 730 - v * 0.42 - 100, width: 300, textAlign: "center", font: `800 80px ${DISPLAY}`, letterSpacing: "-.04em" }}>{l}</Pop><Pop at={at} style={{ left: 400 + i * 340, top: 745, width: 300, textAlign: "center", font: `600 42px ${FONT}`, color: C.ink2 }}>{n}</Pop></React.Fragment>)}<div style={{ position: "absolute", left: 370, top: 730, width: 700, height: 5, background: "#A8A29E" }} /><Pop at={s(b, 1)} style={{ left: 1230, top: 320 }}><Person size={320} look="glasses" shirt={C.acc} mood="happy" /></Pop><Pop at={w(b, 1, "tính")} style={{ left: 1150, top: 680 }}><Tag size={42}>rót thêm quảng cáo?</Tag></Pop><Note left={370} top={835} /></Phase>
      <Phase from={t2} to={t3 - 2}><Pop at={t2} style={{ left: 260, top: 330 }}><Person size={420} look="short" shirt={AMBER} /></Pop><Pop at={t2 + 4} style={{ left: 700, top: 240 }}><Noi c="#B45309" size={56}>Chị Lan mua hoài mà?</Noi></Pop><Pop at={w(b, 2, "sao")} style={{ left: 740, top: 420 }}><Noi c="#B45309" size={64}>Sao có tới 5 tài khoản?</Noi></Pop><Pop at={t2} style={{ left: 260, top: 770, width: 420, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink3 }}>bạn kho</Pop></Phase>
      <Phase from={t3} to={t6 - 2}>
        <Pop at={t3} style={{ left: 260, top: 100, width: 1000 }}><AppWindow title="Khách hàng" plain><div style={{ padding: 30 }}><div style={{ height: 76, borderRadius: 16, border: `3px solid ${C.acc}`, display: "flex", alignItems: "center", padding: "0 26px", gap: 18, font: `700 42px ${FONT}` }}><svg width={40} height={40} viewBox="0 0 40 40"><circle cx={16} cy={16} r={12} fill="none" stroke={C.ink3} strokeWidth={5} /><path d="M26 26 L37 37" stroke={C.ink3} strokeWidth={6} strokeLinecap="round" /></svg>Lan</div>{HS.map(([n, p, k, h], i) => <Pop key={i} at={s(b, 4) + i * 4} style={{ position: "relative", height: 98, display: "flex", alignItems: "center", gap: 26, borderBottom: i < 4 ? `1px solid ${C.line}` : undefined }}><div style={{ width: 78, height: 78, borderRadius: 39, background: "#F5F5F4", overflow: "hidden", display: "grid", placeItems: "center" }}><Lan size={70} k={h} mood="neutral" /></div><span style={{ width: 340, font: `700 38px ${FONT}` }}>{n}</span><span style={{ width: 330, font: `600 34px ${FONT}`, color: C.ink2 }}>{p}</span><span style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>{k}</span></Pop>)}</div></AppWindow></Pop>
        <Pop at={s(b, 5)} style={{ left: 1330, top: 260 }}><Lan size={360} /></Pop><Pop at={s(b, 5) + 6} style={{ left: 1300, top: 640, width: 420, textAlign: "center" }}><Tag size={48} color={C.bad} bg="#FEF2F2">cùng một người</Tag></Pop><Note left={260} top={815} />
      </Phase>
      <Phase from={t6}><Pop at={t6} style={{ left: 0, right: 0, top: 250, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em", color: C.ink3 }}>1.000 khách kia</Pop><Pop at={w(b, 6, "thật")} style={{ left: 0, right: 0, top: 420, textAlign: "center", font: `800 150px ${DISPLAY}`, letterSpacing: "-.05em" }}>thật ra là <Acc>mấy người?</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const Cua: React.FC<{ n: number }> = ({ n }) => <svg width={420} height={620} viewBox="0 0 420 620"><path d="M20 620 V146 a16 16 0 0 1 16 -16 H384 a16 16 0 0 1 16 16 V620Z" fill="#8A5A34" /><path d="M31 610 V152 a11 11 0 0 1 11 -11 H376" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /><rect x={48} y={158} width={324} height={462} fill="#C9ECFB" /><path d="M48 158 H372 V182 H48Z" fill="#1C1008" opacity={0.12} /><path d="M62 560 L148 190 H186 L100 560Z M230 560 L316 190 H338 L252 560Z" fill="#fff" opacity={0.5} /><path d="M48 560 H372 V620 H48Z" fill="#A8703C" /><path d="M210 158 V620" stroke="#8A5A34" strokeWidth={14} /><rect x={184} y={380} width={10} height={70} rx={5} fill="#FBBF24" /><rect x={226} y={380} width={10} height={70} rx={5} fill="#FBBF24" /><path d="M130 112 V132 M290 112 V132" stroke="#475569" strokeWidth={12} /><rect x={90} y={0} width={240} height={116} rx={20} fill="#475569" /><rect x={100} y={9} width={220} height={98} rx={13} fill="#14121F" /><text x={210} y={86} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={84} fill="#4ADE80">{n}</text><circle cx={118} cy={27} r={7} fill={C.bad} /></svg>;
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t8 = s(b, 8), c1 = w(b, 1, "máy"), v2 = w(b, 2, "quay");
  const di = (a: number, z: number) => lerp(f, a, z, 220, 1010);
  const x = f < t2 ? di(t1 - 6, c1 + 4) : f < v2 ? lerp(f, t2, v2 - 4, 1010, 220) : di(v2, t3 + 14), an = f < t2 && f > c1 + 8 ? lerp(f, c1 + 8, c1 + 14, 1, 0) : f > t3 + 16 ? lerp(f, t3 + 16, t3 + 22, 1, 0) : 1, n = (f >= c1 + 4 ? 1 : 0) + (f >= t3 + 14 ? 1 : 0), doi = lerp(f, t2, v2, 0, 1) > 0.6;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={80} size={52}><Swap at={0} base={<>Cái <Acc>máy đếm</Acc> ở cửa</>} steps={[[t2, <>Đổi nón, <Acc>đếm thêm một</Acc></>]]} /></Mid>
        <Pop at={0} style={{ left: 1060, top: 170 }}><Cua n={n} /></Pop><Moc tu={t1 - 6}><div style={{ position: "absolute", left: x, top: 450, opacity: an }}><Lan size={340} k={doi ? 1 : 0} walk={f} /></div></Moc><div style={{ position: "absolute", left: 160, top: 790, width: 1600, height: 8, background: "#D6D3D1", borderRadius: 4 }} />
        {[c1 + 4, t3 + 14].map((a) => f >= a && f < a + 34 && <div key={a} style={{ position: "absolute", left: 1430, top: 190 - lerp(f, a, a + 30, 0, 50), opacity: lerp(f, a + 14, a + 34, 1, 0), font: `800 90px ${DISPLAY}`, color: C.ok }}>+1</div>)}
      </Phase>
      <Phase from={t4} to={t8 - 2}><Mid at={t4} top={100} size={54}>Cái nón = <Acc>số điện thoại</Acc></Mid>{KENH.map(([n1, p, k], i) => <Pop key={n1} at={s(b, 5 + i)} style={{ left: 190 + i * 525, top: 220, width: 500 }}><Card style={{ height: 520, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 34, boxSizing: "border-box" }}><Lan size={270} k={k} /><div style={{ font: `800 50px ${DISPLAY}`, marginTop: 20 }}>{n1}</div><div style={{ font: `700 46px/1.5 ${FONT}`, color: C.accInk }}>{p}</div><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>{["số của chị", "số của chồng", "số Zalo"][i]}</div></Card></Pop>)}<Note left={190} top={775}>tình huống minh hoạ, số đã che</Note></Phase>
      <Phase from={t8}><Mid at={t8} top={110} size={54}><Swap at={t8} base={<>Không ai gian gì hết</>} steps={[[s(b, 9), <>Máy nhận người <Acc>bằng cái nón</Acc></>]]} /></Mid>{[0, 1, 2].map((i) => <Pop key={i} at={t8 + i * 5} style={{ left: 330 + i * 430, top: 270 }}><div style={{ position: "relative", width: 380, height: 380 }}><div style={{ opacity: 1 - lerp(f, s(b, 9), s(b, 9) + 16, 0, 0.88) }}><Lan size={380} /></div><Non k={i} size={380} /></div></Pop>)}{[0, 1, 2].map((i) => <Pop key={i} at={s(b, 9) + 14 + i * 5} style={{ left: 330 + i * 430, top: 680, width: 380, textAlign: "center" }}><Tag size={44} color={C.bad} bg="#FEF2F2">khách {i + 1}</Tag></Pop>)}</Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t5 = s(b, 5), xe = s(b, 2), p = lerp(f, xe, xe + 20, 0, 1), T = [[1, s(b, 6)], [4, s(b, 7)], [8, s(b, 8)]], mx = (m: number) => 470 + (m - 1) * 104, may = s(b, 10), H = 24 * 17;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Mid at={0} top={95} size={54}><Swap at={0} base={<>Chưa phải chỗ <Acc>đau nhất</Acc></>} steps={[[s(b, 4), <>Máy thấy <Acc c={C.bad}>5 khách thường</Acc></>], [s(b, 1), <>Chị Lan chi <Acc>24 triệu</Acc></>]]} /></Mid>
        <Pop at={0} style={{ left: 200, top: 330 }}><Lan size={340} /></Pop><Pop at={s(b, 3)} style={{ left: 215, top: 690, width: 310, textAlign: "center" }}><Tag size={46} color="#B45309" bg="#FEF3C7">khách quý</Tag></Pop>
        {f >= s(b, 1) && Array.from({ length: 5 }, (_, i) => { const h = H / 5, g = lerp(f, s(b, 1), s(b, 1) + 16, 0, 1), x0 = 700, y0 = 730 - (i + 1) * h, x1 = 700 + i * 210, y1 = 730 - h; return <React.Fragment key={i}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x0 + (x1 - x0) * p}px, ${y0 + (y1 - y0) * p + (1 - g) * 40}px)`, width: 180, height: h - 3, background: p > 0.5 ? ["#D6A84B", C.bad, EMERALD, AMBER, SKY][i] : C.acc, borderRadius: 10, opacity: g }} />{p >= 1 && <Pop at={xe + 22 + i * 3} style={{ left: x1, top: y1 - 190, width: 180, textAlign: "center" }}><div style={{ display: "grid", placeItems: "center" }}><Lan size={120} k={i} mood="neutral" /></div><div style={{ font: `800 50px ${DISPLAY}` }}>4,8</div></Pop>}</React.Fragment>; })}
        {p < 0.4 && <Pop at={s(b, 1) + 8} style={{ left: 920, top: 480, font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>24 triệu</Pop>}<div style={{ position: "absolute", left: 670, top: 732, width: 1080, height: 5, background: "#A8A29E" }} /><Note left={670} top={760}>triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={t5}>
        <Mid at={t5} top={95} size={54}><Swap at={t5} base={<>Một năm của <Acc>chị Lan</Acc></>} steps={[[s(b, 12), <>Khách <Acc>có quay lại</Acc></>], [may, <>Máy ghi <Acc c={C.bad}>ba khách mới, rồi mất</Acc></>]]} /></Mid>
        <div style={{ position: "absolute", left: 420, top: 215 }}>{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ position: "absolute", left: mx(i + 1) - 420 - 40, width: 80, textAlign: "center", font: `600 36px ${FONT}`, color: C.ink3 }}>T{i + 1}</span>)}</div>
        <Pop at={t5} style={{ left: 160, top: 270, width: 1600 }}><Card style={{ height: 180, outline: f >= s(b, 12) ? `6px solid ${C.ok}` : undefined }}><div style={{ position: "absolute", left: 40, top: 24 }}><Lan size={130} /></div></Card></Pop><Moc tu={s(b, 7)}><div style={{ position: "absolute", left: mx(1), top: 356, width: (f >= s(b, 8) ? lerp(f, s(b, 8), s(b, 8) + 14, 312, 728) : lerp(f, s(b, 7), s(b, 7) + 14, 0, 312)), height: 10, background: C.ok, borderRadius: 5 }} /></Moc>{T.map(([m, at], i) => <Pop key={i} at={at} style={{ left: mx(m) - 42, top: 318 }}><div style={{ width: 84, height: 84, borderRadius: 42, background: AOL, display: "grid", placeItems: "center" }}><Icon name="box" size={52} color="#fff" /></div></Pop>)}
        {T.map(([m], i) => <Pop key={i} at={may + i * 6} style={{ left: 160, top: 480 + i * 112, width: 1600 }}><div style={{ height: 100, borderRadius: 20, background: "#F5F5F4", position: "relative" }}><div style={{ position: "absolute", left: 60, top: 6 }}><Lan size={88} k={i} mood="neutral" /></div><span style={{ position: "absolute", left: mx(m) - 160 - 28, top: 22, width: 56, height: 56, borderRadius: 28, background: "#78716C" }} /><Pop at={w(b, 10, "mất") + i * 4} style={{ left: mx(m) - 160 + 50, top: 24, font: `700 38px ${FONT}`, color: C.bad, whiteSpace: "nowrap" }}>mất</Pop></div></Pop>)}<Note left={160} top={835} />
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t8 = s(b, 8), t10 = s(b, 10), gm = s(b, 7), q = lerp(f, t8, t8 + 26, 0, 1);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Mid at={0} top={110} size={54}><Swap at={0} base={<>Gộp lại, <Acc>ba bước</Acc></>} steps={[[s(b, 1), <>1. Chọn thứ để <Acc>nhận người</Acc></>]]} /></Mid>
        {([["1", "số điện thoại", EMERALD, w(b, 2, "Số")], ["2", "email", SKY, w(b, 2, "email")], ["✕", "tên", C.bad, s(b, 3)]] as [string, string, string, number][]).map(([k, n, c, at], i) => <Pop key={n} at={at} style={{ left: 420, top: 230 + i * 165, width: 1080 }}><Card style={{ height: 145, display: "flex", alignItems: "center", gap: 40, padding: "0 44px", boxSizing: "border-box" }}><span style={{ width: 84, height: 84, borderRadius: 42, background: c, color: "#fff", display: "grid", placeItems: "center", font: `800 48px ${DISPLAY}` }}>{k}</span><span style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>{i === 2 ? <Strike at={s(b, 3) + 10}>tên</Strike> : n}</span>{i === 2 && <Pop at={s(b, 4)} style={{ position: "relative", font: `600 42px ${FONT}`, color: C.ink3, marginLeft: 20 }}>bao nhiêu Nguyễn Văn Hùng?</Pop>}</Card></Pop>)}
      </Phase>
      <Phase from={t5} to={t8 - 2}>
        <Mid at={t5} top={110} size={54}>2. Viết lại <Acc>cùng một kiểu</Acc></Mid>
        {([["0901 xxx 567", w(b, 6, "Có")], ["+84901xxx567", w(b, 6, "cộng")], ["0901xxx567", w(b, 6, "số")]] as [string, number][]).map(([n, at], i) => <Pop key={n} at={at} style={{ left: 230, top: 250 + i * 170, width: 620 }}><Card style={{ height: 145, display: "grid", placeItems: "center", font: `700 62px ${FONT}`, whiteSpace: "pre" }}><span>{i === 1 ? <><span style={{ color: C.bad }}>+84</span>901xxx567</> : i === 0 ? <>0901<span style={{ background: "#FECACA" }}> </span>xxx<span style={{ background: "#FECACA" }}> </span>567</> : <><span style={{ color: C.bad }}>0</span>901xxx567</>}</span></Card></Pop>)}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>{[322, 492, 662].map((y, i) => <path key={i} d={`M860 ${y} C960 ${y} 960 492 1060 492`} fill="none" stroke={C.acc} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={lerp(f, gm, gm + 18, 1, 0)} opacity={0 + (1 - 0) * ti(f, gm)} />)}</svg><Pop at={gm + 14} style={{ left: 1070, top: 400, width: 620 }}><Card style={{ height: 185, display: "grid", placeItems: "center", font: `800 72px ${FONT}`, outline: `6px solid ${C.acc}` }}>0901xxx567</Card></Pop><Note left={230} top={780}>số đã che bớt</Note>
      </Phase>
      <Phase from={t8} to={t10 - 2}><Mid at={t8} top={110} size={54}>Hồ sơ <Acc>tự dính vô nhau</Acc></Mid>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: (i ? 1180 : 240) + (i ? -1 : 1) * q * 470, top: 260, width: 500, transform: `rotate(${(i ? 1 : -1) * (1 - q) * 4}deg)` }}><Card style={{ height: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", outline: q >= 1 ? `6px solid ${C.ok}` : undefined }}><Lan size={220} k={q >= 1 ? -1 : i ? 4 : 0} /><div style={{ font: `700 46px/1.6 ${FONT}` }}>0901xxx567</div><div style={{ font: `600 36px ${FONT}`, color: C.ink3 }}>{q >= 1 ? "Shopee + Web" : i ? "Web" : "Shopee"}</div></Card></div>)}<Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 720, textAlign: "center" }}><Tag size={48} color={C.ok} bg="#ECFDF5">trùng khít, khỏi đoán</Tag></Pop></Phase>
      <Phase from={t10}><Mid at={t10} top={110} size={54}>3. Không chắc thì <Acc>để riêng</Acc></Mid>{[["nguyen thi lan", "0901xxx567", 0], ["nguyen thi lna", "0912xxx884", 2]].map(([n, p, k], i) => <Pop key={i} at={t10 + 4 + i * 6} style={{ left: 230 + i * 470, top: 250, width: 450 }}><Card style={{ height: 390, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><Lan size={190} k={k as number} mood="neutral" /><div style={{ font: `700 44px/1.5 ${FONT}` }}>{n}</div><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>{p}</div></Card></Pop>)}<Pop at={t10 + 16} style={{ left: 620, top: 370, width: 140, textAlign: "center", font: `800 130px ${DISPLAY}`, color: AMBER, textShadow: "0 0 14px #fff, 0 0 14px #fff" }}>?</Pop><Pop at={s(b, 11)} style={{ left: 1240, top: 300 }}><Person size={330} look="glasses" shirt={C.acc} /></Pop><Pop at={s(b, 11) + 6} style={{ left: 1190, top: 650 }}><Tag size={46}>người ngồi duyệt</Tag></Pop><Note left={230} top={680} /></Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t6 = s(b, 6), t9 = s(b, 9), t12 = s(b, 12), g = (a: number) => lerp(f, a, a + 18, 0, 1), k = 0.42;
  return (
    <>
      <Phase from={0} to={t6 - 2}><Mid at={0} top={100} size={54}><Swap at={0} base={<>Cho máy <Acc>gộp luôn?</Acc></>} steps={[[s(b, 1), <>Gộp nhầm <Acc c={C.bad}>đau hơn</Acc> gộp sót</>]]} /></Mid>
        <Pop at={s(b, 2)} style={{ left: 200, top: 210, width: 740 }}><Card style={{ height: 540, padding: "30px 44px", boxSizing: "border-box" }}><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }}>gộp sót</div><div style={{ display: "flex", gap: 30, marginTop: 34 }}><Lan size={220} k={0} /><Lan size={220} k={1} /></div><div style={{ font: `600 42px ${FONT}`, color: C.ink2, marginTop: 24 }}>phồng lên chút</div><Pop at={s(b, 3)} style={{ position: "relative", marginTop: 14 }}><Tag size={40} color={C.ok} bg="#ECFDF5">mai gộp tiếp</Tag></Pop></Card></Pop>
        <Pop at={s(b, 4)} style={{ left: 980, top: 210, width: 740 }}><Card style={{ height: 540, padding: "30px 44px", boxSizing: "border-box", outline: `6px solid ${C.bad}` }}><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }}>gộp nhầm</div><div style={{ position: "relative", height: 220, marginTop: 34 }}>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: (i ? 300 : 0) + (i ? -1 : 1) * 115 * g(s(b, 4) + 14), top: 0, opacity: 0.85 }}>{i ? <Person size={220} look="bob" shirt={SKY} mood="worried" /> : <Person size={220} look="bun" shirt={AMBER} mood="worried" />}</div>)}{["DH-101", "DH-102", "DH-103", "DH-104"].map((d, i) => <Pop key={d} at={w(b, 4, "lẫn") + i * 3} style={{ left: 440 + (i % 2) * 18, top: 10 + i * 52 }}><span style={{ font: `700 32px ${FONT}`, background: i % 2 ? "#E0F2FE" : "#FEF3C7", borderRadius: 10, padding: "4px 16px" }}>{d}</span></Pop>)}</div><div style={{ font: `600 42px ${FONT}`, color: C.ink2, marginTop: 24 }}>đơn hai người lẫn vô nhau</div><Pop at={s(b, 5)} style={{ position: "relative", marginTop: 14 }}><Tag size={40} color={C.bad} bg="#FEF2F2">không giữ bản gốc: khỏi gỡ</Tag></Pop></Card></Pop><Note left={200} top={785} /></Phase>
      <Phase from={t6} to={t9 - 2}><Mid at={t6} top={110} size={54}><Swap at={t6} base={<>Hai vợ chồng, <Acc>một số máy</Acc></>} steps={[[s(b, 8), <>Chốt một cách, <Acc>rồi ghi lại</Acc></>]]} /></Mid><Pop at={t6} style={{ left: 330, top: 240 }}><Lan size={320} /></Pop><Pop at={t6 + 4} style={{ left: 590, top: 240 }}><Person size={320} look="short" shirt={SKY} mood="happy" /></Pop><Pop at={t6 + 10} style={{ left: 400, top: 590, width: 440, textAlign: "center" }}><Tag size={46}>0987 xxx 210</Tag></Pop>{([["đếm người", "2", w(b, 7, "đếm")], ["đếm nhà", "1", w(b, 7, "hay")]] as [string, string, number][]).map(([n, v, at], i) => <Pop key={n} at={at} style={{ left: 1040, top: 240 + i * 230, width: 560 }}><Card style={{ height: 205, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 54px", boxSizing: "border-box", outline: i === 0 && f >= s(b, 8) ? `6px solid ${C.acc}` : undefined }}><span style={{ font: `700 54px ${FONT}` }}>{n}</span><span style={{ font: `800 130px ${DISPLAY}`, color: C.acc }}>{v}</span></Card></Pop>)}</Phase>
      <Phase from={t9} to={t12 - 2}><Mid at={t9} top={95} size={54}>Gộp xong, <Acc>đếm lại</Acc></Mid>
        {([["hồ sơ", 1000, "1.000", "#C4B5FD", t9 + 4], ["người thật", 600, "600", C.acc, w(b, 10, "còn")]] as [string, number, string, string, number][]).map(([n, v, l, c, at], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 270 + i * 300, top: 730 - v * k * g(at), width: 230, height: v * k * g(at), background: c, borderRadius: "18px 18px 0 0" }} /><Pop at={at + 8} style={{ left: 250 + i * 300, top: 730 - v * k - 92, width: 270, textAlign: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.04em" }}>{l}</Pop><Pop at={at} style={{ left: 250 + i * 300, top: 745, width: 270, textAlign: "center", font: `600 42px ${FONT}`, color: C.ink2 }}>{n}</Pop></React.Fragment>)}<div style={{ position: "absolute", left: 230, top: 730, width: 610, height: 5, background: "#A8A29E" }} />
        <Pop at={s(b, 11)} style={{ left: 980, top: 270, width: 740 }}><Card style={{ height: 400, padding: "44px 54px", boxSizing: "border-box" }}><div style={{ font: `600 44px ${FONT}`, color: C.ink3 }}>mỗi người chi (3 tỷ chia ra)</div><div style={{ font: `800 150px/1.3 ${DISPLAY}`, letterSpacing: "-.05em" }}><span style={{ color: "#C4B5FD" }}>3</span> → <Acc>5</Acc> <span style={{ fontSize: 70, letterSpacing: "-.02em" }}>triệu</span></div></Card></Pop><Note left={230} top={830}>số minh hoạ</Note></Phase>
      <Phase from={t12}><Mid at={t12} top={120} size={56}>Quý trước <Acc>cũng đếm lại</Acc></Mid>{([["quý trước", "800", "?", t12 + 6], ["quý này", "1.000", "600", t12 + 14]] as [string, string, string, number][]).map(([n, a, v, at], i) => <Pop key={n} at={at} style={{ left: 280 + i * 700, top: 260, width: 660 }}><Card style={{ height: 380, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><div style={{ font: `600 46px ${FONT}`, color: C.ink3 }}>{n}</div><div style={{ font: `800 112px/1.4 ${DISPLAY}`, letterSpacing: "-.05em", whiteSpace: "nowrap" }}><span style={{ color: "#C4B5FD" }}>{a}</span> → <Acc c={i ? C.acc : C.bad}>{v}</Acc></div></Card></Pop>)}<Pop at={s(b, 13)} style={{ left: 0, right: 0, top: 710, textAlign: "center" }}><Tag size={48}>rồi mới biết có tăng thật không</Tag></Pop></Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t4 = s(b, 4), t6 = s(b, 6);
  const R = [["Shopee", "0901 xxx 567", "0901xxx567"], ["Web", "+84901xxx567", "0901xxx567"], ["TikTok", "0987 xxx 210", "0987xxx210"], ["Quầy", "0912.xxx.884", "0912xxx884"]];
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 260, top: 110, width: 1400 }}><AppWindow title="Data Model · Khách hàng"><div style={{ padding: 34 }}>{[["kênh", "số điện thoại", "số đã viết lại"], ...R].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 108 : 72, alignItems: "center", borderTop: i > 1 ? `1px solid ${C.line}` : undefined, background: i ? undefined : "#F5F5F4", borderRadius: i ? 0 : 14, font: `${i ? 700 : 600} ${i ? 46 : 34}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: [310, 510, 510][k], paddingLeft: 32, boxSizing: "border-box" }}>{k === 2 ? <Pop at={w(b, 0, "số") + i * 6} style={{ position: "relative", display: "inline-block", color: i ? C.acc : undefined }}>{v}</Pop> : v}</span>)}</div>)}</div></AppWindow></Pop><Note left={260} top={760}>màn hình minh hoạ, số đã che</Note></Phase>
      <Phase from={t1} to={t4 - 2}><Mid at={t1} top={110} size={54}><Swap at={t1} base={<>Khai rõ: <Acc>đếm khách</Acc> là gì</>} steps={[[s(b, 2), <>Khai <Acc>một lần</Acc></>]]} /></Mid><Pop at={t1 + 4} style={{ left: 330, top: 220, width: 1260 }}><Card style={{ height: 210, padding: "30px 48px", boxSizing: "border-box", outline: `6px solid ${C.acc}` }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>Số khách</div><div style={{ font: `800 58px/1.5 ${DISPLAY}`, letterSpacing: "-.03em" }}>đếm các <Acc>số đã viết lại</Acc> khác nhau</div></Card></Pop>{[SKY, ROSE, AMBER].map((c, i) => <Pop key={c} at={s(b, 3) + i * 7} style={{ left: 400 + i * 400, top: 490, width: 320, textAlign: "center" }}><Person size={200} shirt={c} mood="happy" /><div style={{ font: `800 84px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>600</div></Pop>)}<Note left={330} top={835}>số minh hoạ</Note></Phase>
      <Phase from={t4} to={t6 - 2}><Mid at={t4} top={110} size={54}><Swap at={t4} base={<>Gộp đúng <Acc>theo cột bạn khai</Acc></>} steps={[[s(b, 5), <>Hai số khác hẳn: <Acc c={C.bad}>nó không tự biết</Acc></>]]} /></Mid>{([["0901xxx567", "0901xxx567", "gộp", C.ok, t4 + 6], ["0901xxx567", "0987xxx210", "hai khách", C.bad, s(b, 5)]] as [string, string, string, string, number][]).map(([x, y, r, c, at], i) => <Pop key={r} at={at} style={{ left: 230, top: 240 + i * 255, width: 1460 }}><Card style={{ height: 230, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 50px", boxSizing: "border-box" }}><Lan size={150} k={0} mood="neutral" /><span style={{ font: `700 48px ${FONT}` }}>{x}</span><span style={{ font: `800 70px ${DISPLAY}`, color: c }}>{i ? "≠" : "="}</span><span style={{ font: `700 48px ${FONT}` }}>{y}</span><Lan size={150} k={i ? 1 : 4} mood="neutral" /><Tag size={44} color={c} bg={i ? "#FEF2F2" : "#ECFDF5"}>{r}</Tag></Card></Pop>)}</Phase>
      <Phase from={t6}><Mid at={t6} top={110} size={54}>Danh sách <Acc>chờ người duyệt</Acc></Mid><Pop at={t6 + 4} style={{ left: 230, top: 230, width: 980 }}><Card style={{ padding: 0, overflow: "hidden" }}>{[["Nguyễn Thị Lan", "nguyen thi lna"], ["Lan Nguyen", "Lan N."], ["Trần Văn Hùng", "Tran V. Hung"]].map(([x, y], i) => <div key={x} style={{ height: 160, borderTop: i ? `1px solid ${C.line}` : undefined, display: "flex", alignItems: "center", padding: "0 44px", font: `700 44px ${FONT}` }}><span style={{ width: 390 }}>{x}</span><span style={{ width: 380, color: C.ink2 }}>{y}</span><span style={{ font: `800 80px ${DISPLAY}`, color: AMBER }}>?</span></div>)}</Card></Pop><Pop at={w(b, 6, "người")} style={{ left: 1290, top: 310 }}><Person size={380} look="glasses" shirt={C.acc} /></Pop><Note left={230} top={740}>tên minh hoạ</Note></Phase>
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
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Mỗi dòng này</Pop><Pop at={w(b, 0, "có")} style={{ left: 0, right: 0, top: 390, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>có chắc là <Acc>một người?</Acc></Pop></Phase>
      <Phase from={t1} to={t2 - 2}><Mid at={t1} top={110} size={60}>Vẫn là <Acc>chị Lan</Acc> thôi</Mid><Pop at={t1} style={{ left: 700, top: 230 }}><Lan size={520} k={Math.floor((f - t1) / 14) % 5} /></Pop></Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đổi nón" },
  "02": { S: B02, tag: "Xé một thành năm" },
  "03": { S: B03, tag: "Ba bước gộp" },
  "04": { S: B04, tag: "Gộp nhầm" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DOINON = LV.total;
export const LongDoiNon = LV.Video;
