import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
  muot } from "./longkit";
import { Person } from "./illus";
import TJ from "../../videos/chon-dung-bieu-do/timings.json";
import BJ from "../../videos/chon-dung-bieu-do/beats.json";
import { ti, Moc, Khi, pha } from "./mem";

/* BẢN DÀI "Chọn đúng biểu đồ" (slug chon-dung-bieu-do). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Sáu kênh 26/23/18/14/11/8 = 100% (minh hoạ). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "chon-dung-bieu-do");
([["hai mươi sáu phần trăm", "26%"], ["hai mươi ba", "23%"], ["bảy mươi phần trăm", "70%"], ["Chín mươi tám", "98"], ["chín mươi bảy", "97"], ["một trăm", "100"], ["mười hai tháng", "12 tháng"], ["Mười hai tháng", "12 tháng"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const CH: [string, number, string][] = [["Shopee", 26, "#7C3AED"], ["TikTok", 23, SKY], ["Cửa hàng", 18, EMERALD], ["Website", 14, AMBER], ["Zalo", 11, ROSE], ["Khác", 8, "#94A3B8"]];
/** bánh tròn vẽ dần theo k */
const Pie: React.FC<{ d: [string, number, string][]; size?: number; k?: number; dim?: number; mo?: number; lab?: boolean }> = ({ d, size = 480, k = 1, dim, mo = 1, lab }) => {
  let a = -Math.PI / 2; const tot = d.reduce((x, y) => x + y[1], 0);
  return <svg width={size} height={size} viewBox="-110 -110 220 220" style={{ display: "block", overflow: "visible" }}>{d.map(([t, v, c], i) => { const da = v / tot * Math.PI * 2 * k, a1 = a, a2 = a + da; a = a2; const L = da > Math.PI ? 1 : 0, m = (a1 + a2) / 2; if (da < 0.001) return null; return <g key={t} opacity={dim !== undefined && i >= dim ? 1 - 0.82 * mo : 1}><path d={`M0 0 L${100 * Math.cos(a1)} ${100 * Math.sin(a1)} A100 100 0 ${L} 1 ${100 * Math.cos(a2)} ${100 * Math.sin(a2)} Z`} fill={c} stroke="#fff" strokeWidth={2} />{lab && <text x={62 * Math.cos(m)} y={62 * Math.sin(m) + 5} textAnchor="middle" style={{ font: `800 15px ${DISPLAY}` }} fill="#fff">{v}%</text>}</g>; })}</svg>;
};
const Q: React.FC<{ at: number; n: number; children: React.ReactNode; a?: React.ReactNode }> = ({ at, n, children, a }) => <Pop at={at} style={{ left: 0, right: 0, top: 100, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}><span style={{ width: 68, height: 68, borderRadius: 40, background: C.acc, color: "#fff", display: "grid", placeItems: "center", font: `800 38px ${DISPLAY}` }}>{n}</span><span style={{ font: `700 48px ${FONT}` }}>{children}</span>{a}</Pop>;
const M12 = [3.1, 2.9, 3.3, 3.4, 3.7, 3.6, 3.9, 4.2, 4.1, 4.5, 4.8, 5.4];
const Line12: React.FC<{ at: number; x: number; y: number; W: number; H: number; c?: string }> = ({ at, x, y, W, H, c = C.acc }) => { const f = useCurrentFrame(), X = (i: number) => x + i * W / 11, Y = (v: number) => y + H - v / 6 * H; return <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><line x1={x - 20} x2={x + W + 20} y1={y + H} y2={y + H} stroke="#D6D3D1" strokeWidth={4} /><path d={M12.map((v, i) => `${i ? "L" : "M"}${X(i)} ${Y(v)}`).join(" ")} pathLength={1} fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={lerp(f, at, at + 34, 1, 0)} opacity={0 + (1 - 0) * ti(f, at)} />{M12.map((_, i) => <text key={i} x={X(i)} y={y + H + 42} textAnchor="middle" style={{ font: `600 26px ${FONT}` }} fill={C.ink3}>T{i + 1}</text>)}</svg>; };

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Pop at={0} style={{ left: 260, top: 180 }}><Pie d={CH} size={540} k={lerp(f, s(b, 1), s(b, 1) + 26, 0.02, 1)} dim={2} mo={ti(f, t4)} /></Pop>
        <Phase from={0} to={s(b, 2) - 2}><Pop at={2} style={{ left: 960, top: 210 }}>{CH.map(([t, , c], i) => <Pop key={t} at={4 + i * 3} style={{ position: "relative", display: "flex", alignItems: "center", gap: 22, height: 82, font: `700 42px ${FONT}` }}><span style={{ width: 38, height: 38, borderRadius: 10, background: c }} />{t}</Pop>)}</Pop></Phase>
        <Phase from={s(b, 2)} to={t4 - 2}><Pop at={s(b, 2)} style={{ left: 1130, top: 380 }}><Person size={400} shirt="#334155" look="short" tie mood="happy" /></Pop><Pop at={s(b, 2)} style={{ left: 930, top: 170, width: 800, background: "#fff", border: `2px solid ${C.line}`, borderRadius: 28, padding: "26px 36px", boxSizing: "border-box", font: `700 44px/1.35 ${FONT}` }}>“Hai kênh đầu ngang nhau ha.{f >= s(b, 3) && <Acc> Chia đôi ngân sách đi.</Acc>}”</Pop></Phase>
        <Phase from={t4}>{([["Shopee", "26%", "#7C3AED", w(b, 4, "26%")], ["TikTok", "23%", SKY, w(b, 5, "23%")]] as [string, string, string, number][]).map(([t, v, c, at], i) => <Pop key={t} at={at} style={{ left: 960, top: 220 + i * 230 }}><div style={{ font: `700 42px ${FONT}` }}>{t}</div><div style={{ font: `800 150px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: c }}>{v}</div></Pop>)}</Phase>
        <Note left={260} top={780} />
      </Phase>
      <Phase from={t6}>
        <Pop at={t6} style={{ left: 0, right: 0, top: 280, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={52}>số đúng</Tag></Pop>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 420, textAlign: "center", font: `800 96px ${DISPLAY}`, letterSpacing: "-.04em" }}>vẽ sai kiểu, <Acc c={C.bad}>đọc ra chuyện khác</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t5 = s(b, 5), sec = Math.max(0, 3 - Math.floor((f - w(b, 6, "ba")) / 10));
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Mid at={0} top={110} size={48}><Swap at={0} base={<>Mắt so <Acc c={C.bad}>góc</Acc>: dở</>} steps={[[s(b, 3), <>Mắt so <Acc>chiều cao</Acc>: giỏi</>]]} /></Mid>
        <Pop at={0} style={{ left: 260, top: 230 }}><Pie d={CH} size={500} dim={2} mo={ti(f, s(b, 1))} /></Pop>
        <Pop at={s(b, 2)} style={{ left: 390, top: 750 }}><Tag color={C.bad} bg="#FEF2F2" size={38}>miếng nào to hơn?</Tag></Pop>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><Moc tu={s(b, 3)}><line x1={1040} x2={1640} y1={730} y2={730} stroke="#A8A29E" strokeWidth={5} /></Moc>{CH.slice(0, 2).map(([t, v, c], i) => { const h = v * 18 * lerp(f, s(b, 4) + i * 6, s(b, 4) + 18 + i * 6, 0, 1); return <rect key={t} x={1100 + i * 260} y={727 - h} width={200} height={h} rx={16} fill={c} />; })}{f >= s(b, 4, 1.8) && <><path d="M1300 259 H1600" stroke={C.bad} strokeWidth={5} strokeDasharray="12 10" /><path d="M1590 262 V310 M1574 296 L1590 312 L1606 296 M1574 276 L1590 260 L1606 276" stroke={C.bad} strokeWidth={6} fill="none" strokeLinecap="round" /></>}</svg>
        <Pop at={s(b, 4, 1.8)} style={{ left: 1620, top: 258 }}><Tag color="#fff" bg={C.bad} size={32}>thấy liền</Tag></Pop>
      </Phase>
      <Phase from={t5}>
        <Pop at={t5} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em" }}>{f >= s(b, 6) ? <Strike at={s(b, 6)}>Biểu đồ nào đẹp?</Strike> : "Biểu đồ nào đẹp?"}</Pop>
        <Pop at={s(b, 6)} style={{ left: 200, top: 310, width: 1100, font: `800 84px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Người xem cần đọc ra <Acc>điều gì trong 3 giây?</Acc></Pop>
        <Pop at={w(b, 6, "ba")} style={{ left: 1390, top: 310 }}><svg width={260} height={260} viewBox="0 0 260 260"><circle cx={130} cy={130} r={112} fill="#fff" stroke="#E7E5E4" strokeWidth={18} /><circle cx={130} cy={130} r={112} fill="none" stroke={C.acc} strokeWidth={18} pathLength={1} strokeDasharray={1} strokeDashoffset={lerp(f, w(b, 6, "ba"), w(b, 6, "ba") + 40, 0, 1)} transform="rotate(-90 130 130)" /><text x={130} y={170} textAnchor="middle" style={{ font: `800 120px ${DISPLAY}` }} fill={C.ink}>{sec}</text></svg></Pop>
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 680, display: "flex", justifyContent: "center", gap: 34, alignItems: "center" }}><Tag size={46}>câu hỏi</Tag><span style={{ font: `800 50px ${FONT}`, color: C.ink3 }}>→</span><Pop at={s(b, 8)} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2} size={46}>biểu đồ</Tag></Pop></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t6 = s(b, 6), t9 = s(b, 9);
  const mess = [3, 0, 5, 2, 4, 1], srt = lerp(f, s(b, 2), s(b, 2) + 18, 0, 1);
  const LONG: [string, number][] = [["Combo quà Tết cao cấp", 96], ["Áo thun cotton form rộng", 82], ["Bình giữ nhiệt khắc tên", 64], ["Khăn choàng len dệt tay", 51], ["Sổ tay bìa da thủ công", 37]];
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Q at={0} n={1} a={<Pop at={s(b, 1)} style={{ position: "relative" }}><Tag size={42}>cột</Tag></Pop>}>Cái nào hơn cái nào?</Q>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><line x1={300} x2={1620} y1={720} y2={720} stroke="#A8A29E" strokeWidth={5} />{CH.map(([t, v, c], i) => { const p0 = mess.indexOf(i), x = 350 + (p0 + (i - p0) * srt) * 210, a = s(b, 1) + p0 * 3, h = v * 17.5 * lerp(f, a, a + 14, 0, 1); return <g key={t} opacity={0 + (1 - 0) * ti(f, a)}><rect x={x} y={717 - h} width={150} height={h} rx={14} fill={c} /><text x={x + 75} y={700 - h} textAnchor="middle" style={{ font: `800 40px ${DISPLAY}` }} fill={C.ink}>{v}%</text><text x={x + 75} y={764} textAnchor="middle" style={{ font: `700 30px ${FONT}` }} fill={C.ink}>{t}</text></g>; })}</svg>
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Mid at={t3} top={105} size={48}><Swap at={t3} base={"Tên dài thì sao?"} steps={[[s(b, 4), <>Tên dài: <Acc>xoay ngang</Acc></>]]} /></Mid>
        <Phase from={t3} to={s(b, 4) - 2}><svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><line x1={420} x2={1560} y1={560} y2={560} stroke="#A8A29E" strokeWidth={5} />{LONG.map(([t, v], i) => <g key={t}><rect x={480 + i * 220} y={557 - v * 3.3} width={130} height={v * 3.3} rx={12} fill={SKY} /><text transform={`translate(${565 + i * 220} 590) rotate(-42)`} textAnchor="end" style={{ font: `600 28px ${FONT}` }} fill={C.ink2}>{t}</text></g>)}</svg></Phase>
        <Phase from={s(b, 4)}>{LONG.map(([t, v], i) => <React.Fragment key={t}><Pop at={s(b, 4) + i * 3} style={{ left: 220, top: 232 + i * 108, width: 520, textAlign: "right", font: `700 38px ${FONT}` }}>{t}</Pop><div style={{ position: "absolute", left: 780, top: 220 + i * 108, height: 76, borderRadius: 14, background: i ? "#7DD3FC" : SKY, width: v * 7.6 * lerp(f, s(b, 4) + i * 3, s(b, 4) + 16 + i * 3, 0, 1) }} /><Pop at={s(b, 4) + 12 + i * 3} style={{ left: 800 + v * 7.6, top: 230 + i * 108, font: `800 42px ${DISPLAY}` }}>{v}</Pop></React.Fragment>)}</Phase>
        <Khi tu={s(b, 4)}><Note left={780} top={800}>số đơn minh hoạ</Note></Khi>
      </Phase>
      <Phase from={t6} to={t9 - 2}>
        <Q at={t6} n={2} a={<Pop at={s(b, 7)} style={{ position: "relative" }}><Tag size={42}>đường</Tag></Pop>}>Đang lên hay đang xuống?</Q>
        <Line12 at={s(b, 7)} x={330} y={220} W={1260} H={480} />
        <Pop at={w(b, 8, "nhìn")} style={{ left: 760, top: 300 }}><Tag color={C.ok} bg="#ECFDF5" size={42}>đang lên</Tag></Pop>
        <Note left={330} top={790}>doanh thu minh hoạ</Note>
      </Phase>
      <Phase from={t9}>
        <Mid at={t9} top={105} size={48}>Đường: chỉ cho thứ <Acc>có trước có sau</Acc></Mid>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><line x1={400} x2={1520} y1={660} y2={660} stroke="#D6D3D1" strokeWidth={5} />{f >= s(b, 10) && <path d="M520 340 L960 420 L1400 520" pathLength={1} fill="none" stroke={C.bad} strokeWidth={9} strokeDasharray={1} strokeDashoffset={lerp(f, s(b, 10), s(b, 10) + 20, 1, 0)} />}{([["Shopee", 340, "#7C3AED"], ["TikTok", 420, SKY], ["Cửa hàng", 520, EMERALD]] as [string, number, string][]).map(([t, y, c], i) => <g key={t} opacity={lerp(f, t9 + 6 + i * 5, t9 + 12 + i * 5, 0, 1)}><circle cx={520 + i * 440} cy={y} r={22} fill={c} /><text x={520 + i * 440} y={712} textAnchor="middle" style={{ font: `700 38px ${FONT}` }}>{t}</text></g>)}</svg>
        <Pop at={w(b, 10, "chẳng")} style={{ left: 0, right: 0, top: 760, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={40}>đường này chẳng nói gì</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const PT = Array.from({ length: 34 }, (_, i) => { const x = ((i * 37) % 100) / 100, n = ((i * 61 + 13) % 100) / 100, m = ((i * 53 + 29) % 100) / 100; return [x, 0.14 + x * 0.62 + (n - 0.5) * 0.2, 0.08 + m * 0.84]; });
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t8 = s(b, 8);
  const Sc: React.FC<{ x: number; W: number; at: number; k: 1 | 2; c: string; band?: number }> = ({ x, W, at, k, c, band }) => { const X = (v: number) => x + 30 + v * (W - 60), Y = (v: number) => 700 - v * 430; return <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${x} 250 V700 H${x + W}`} fill="none" stroke="#A8A29E" strokeWidth={5} />{band && <Moc tu={band}><path d={`M${X(0)} ${Y(0.14)} L${X(1)} ${Y(0.76)}`} stroke={c} strokeWidth={96} opacity={0.15 * lerp(f, band, band + 14, 0, 1)} strokeLinecap="round" /></Moc>}{PT.map((p, i) => <circle key={i} cx={X(p[0])} cy={Y(p[k])} r={13} fill={c} opacity={0.85 * lerp(f, at + i, at + 6 + i, 0, 1)} />)}</svg>; };
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Q at={0} n={3} a={<Pop at={s(b, 4)} style={{ position: "relative" }}><Tag size={42}>scatter</Tag></Pop>}>Hai thứ này có dính nhau không?</Q>
        <Phase from={0} to={s(b, 2) - 2}><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}><Tag color="#92400E" bg="#FEF3C7" size={56}>giảm giá sâu</Tag><span style={{ font: `800 90px ${DISPLAY}`, color: C.ink3 }}>?</span><Tag color={C.ok} bg="#ECFDF5" size={56}>bán nhiều hơn</Tag></Pop></Phase>
        <Phase from={s(b, 2)}><Sc x={480} W={960} at={s(b, 2)} k={1} c={C.acc} /></Phase>
        <Pop at={s(b, 3)} style={{ left: 480, top: 725, width: 960, textAlign: "center", font: `700 36px ${FONT}` }}>mức giảm giá →</Pop><Pop at={w(b, 3, "dọc")} style={{ left: 290, top: 270, font: `700 36px ${FONT}` }}>số đơn ↑</Pop>
        <Note left={480} top={790}>mỗi chấm một sản phẩm · số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t8 - 2}>
        <Mid at={t5} top={110} size={48}><Swap at={t5} base={"Nhìn hình dạng đám chấm"} steps={[[s(b, 7), <>Dính nhau, <Acc>chưa chắc cái này gây ra cái kia</Acc></>]]} /></Mid>
        <Sc x={220} W={680} at={t5} k={1} c={EMERALD} band={t5 + 24} /><Phase from={s(b, 6)}><Sc x={1020} W={680} at={s(b, 6)} k={2} c="#94A3B8" /></Phase>
        <Pop at={t5 + 20} style={{ left: 220, top: 730, width: 680, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={40}>có dính</Tag></Pop><Pop at={s(b, 6) + 20} style={{ left: 1020, top: 730, width: 680, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={40}>chưa thấy gì</Tag></Pop>
      </Phase>
      <Phase from={t8}>
        <Q at={t8} n={4} a={<Pop at={s(b, 10)} style={{ position: "relative" }}><Tag size={42}>bảng</Tag></Pop>}>Chính xác là bao nhiêu?</Q>
        <Pop at={s(b, 9)} style={{ left: 250, top: 330 }}><Person size={400} shirt={SKY} look="glasses" mood="neutral" /></Pop>
        <Pop at={s(b, 10)} style={{ left: 800, top: 240, width: 860 }}><Card style={{ padding: "8px 44px" }}>{[["Kênh", "Doanh thu"], ["Shopee", "1.071.200.000"], ["TikTok", "947.600.000"], ["Cửa hàng", "741.600.000"], ["Website", "576.800.000"]].map((r, i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 98, borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} 40px ${FONT}`, color: i ? C.ink : C.ink3, fontVariantNumeric: "tabular-nums" }}><span>{r[0]}</span><span>{r[1]}</span></div>)}</Card></Pop>
        <Note left={800} top={770}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t10 = s(b, 10);
  const z = lerp(f, s(b, 9), s(b, 9) + 26, 0, 1), lo = 97 * (1 - z), H = (v: number) => (v - lo) / (100 - lo) * 430;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Mid at={0} top={110} size={48}><Swap at={0} base={"Bỏ hẳn bánh tròn?"} steps={[[s(b, 2), <>Bánh tròn: <Acc>2–3 miếng, nói “đa số”</Acc></>]]} /></Mid>
        <Pop at={s(b, 2)} style={{ left: 380, top: 230 }}><Pie d={[["Khách cũ", 70, C.acc], ["Khách mới", 30, "#D6D3D1"]]} size={520} k={lerp(f, s(b, 2), s(b, 2) + 24, 0.02, 1)} /></Pop>
        <Pop at={w(b, 3, "70%")} style={{ left: 1030, top: 310 }}><div style={{ font: `800 210px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>70%</Acc></div><div style={{ font: `700 44px ${FONT}`, marginTop: 16 }}>từ khách cũ</div></Pop>
        <Note left={380} top={790}>số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t10 - 2}>
        <Mid at={t5} top={110} size={48}><Swap at={t5} base={"Một cái bẫy nữa"} steps={[[s(b, 6), <>Trục cột phải <Acc>bắt đầu từ 0</Acc></>]]} /></Mid>
        <Phase from={s(b, 7)}><svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M560 230 V710 H1400" fill="none" stroke="#A8A29E" strokeWidth={5} /><text x={536} y={722} textAnchor="end" style={{ font: `800 44px ${DISPLAY}` }} fill={z > 0.5 ? C.ok : C.bad}>{Math.round(lo)}</text><text x={536} y={292} textAnchor="end" style={{ font: `700 34px ${FONT}` }} fill={C.ink3}>100</text>{([[98, SKY, 690], [100, C.acc, 1030]] as [number, string, number][]).map(([v, c, x], i) => { const h = H(v) * lerp(f, s(b, 7) + i * 6, s(b, 7) + 16 + i * 6, 0, 1); return <g key={v}><rect x={x} y={707 - h} width={230} height={h} rx={12} fill={c} /><text x={x + 115} y={690 - h} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}` }} fill={C.ink}>{v}</text></g>; })}</svg></Phase>
        <Phase from={w(b, 8, "cột")} to={s(b, 9) - 2}><Pop at={w(b, 8, "cột")} style={{ left: 1430, top: 400 }}><Tag color="#fff" bg={C.bad} size={42}>cao gấp 3?</Tag></Pop></Phase>
        <Pop at={s(b, 9) + 20} style={{ left: 1430, top: 400 }}><Tag color="#fff" bg={EMERALD} size={42}>gần bằng nhau</Tag></Pop>
      </Phase>
      <Phase from={t10}>
        <Mid at={t10} top={150} size={56}>Mỗi hình, <Acc>một câu hỏi</Acc></Mid>
        {["Kênh nào hơn?", "Lên hay xuống?", "Có dính nhau không?"].map((t, i) => <Pop key={t} at={s(b, 11) + i * 7} style={{ left: 210 + i * 510, top: 300, width: 480 }}><Card style={{ padding: 34, height: 400, boxSizing: "border-box", textAlign: "center" }}><svg width={400} height={240}><path d="M20 10 V226 H390" fill="none" stroke="#D6D3D1" strokeWidth={5} />{i === 0 && [190, 150, 100, 70].map((h, k) => <rect key={k} x={50 + k * 84} y={223 - h} width={60} height={h} rx={9} fill={k ? "#C4B5FD" : C.acc} />)}{i === 1 && <path d="M40 180 L110 160 L180 170 L250 110 L320 90 L380 40" fill="none" stroke={C.acc} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />}{i === 2 && PT.slice(0, 20).map((p, k) => <circle key={k} cx={45 + p[0] * 320} cy={215 - p[1] * 210} r={9} fill={C.acc} />)}</svg><div style={{ font: `700 38px ${FONT}`, marginTop: 24 }}>{t}</div></Card></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6);
  // cột đứng xoay thành cột ngang: từng cột chạy thẳng tới chỗ mới, không đổi phụt
  const Bars: React.FC<{ at: number; hor?: number }> = ({ at, hor = 0 }) => { const u = (a: number, z: number) => a + (z - a) * hor; return <svg width={1160} height={430} style={{ marginTop: 20 }}>{CH.map(([t, v, c], i) => { const k = lerp(f, at + i * 3, at + 14 + i * 3, 0, 1), an = 1 - Math.sin(hor * Math.PI); return <g key={t}><rect x={u(60 + i * 180, 210)} y={u(370 - v * 12 * k, 18 + i * 70)} width={u(130, v * 32)} height={u(v * 12 * k, 50)} rx={12} fill={c} /><text x={hor > 0.5 ? 226 + v * 32 : 125 + i * 180} y={hor > 0.5 ? 54 + i * 70 : 356 - v * 12 * k} textAnchor={hor > 0.5 ? "start" : "middle"} style={{ font: `800 32px ${DISPLAY}` }} opacity={k * an}>{v}%</text><text x={hor > 0.5 ? 190 : 125 + i * 180} y={hor > 0.5 ? 52 + i * 70 : 410} textAnchor={hor > 0.5 ? "end" : "middle"} style={{ font: `${hor > 0.5 ? 700 : 600} ${hor > 0.5 ? 30 : 28}px ${FONT}` }} fill={hor > 0.5 ? C.ink : C.ink2} opacity={k * an}>{t}</text></g>; })}</svg>; };
  const turn = muot(f, t5 + 30, t5 + 52, 0, 1);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ position: "relative", height: 660 }}>
          <Khi den={t3 - 1} style={{ padding: 40 }}><Pop at={s(b, 1)} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu từng kênh tháng này</UserBubble></Pop><Bars at={s(b, 2) - 6} /></Khi>
          <Khi tu={t3} den={t5 - 1} style={{ padding: 40 }}><Pop at={t3} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu 12 tháng qua</UserBubble></Pop></Khi>
          <Khi tu={t5} style={{ padding: 40 }}><Pop at={t5} style={{ position: "relative", display: "flex", gap: 18 }}>{["Bar", "Bar ngang", "Line", "Table"].map((t, i) => <span key={t} style={{ padding: "14px 28px", borderRadius: 16, font: `700 30px ${FONT}`, background: i < 2 ? pha(i ? turn : 1 - turn, 0, C.bg2, C.acc, 1) : C.bg2, color: i < 2 ? pha(i ? turn : 1 - turn, 0, C.ink2, "#fff", 1) : C.ink2 }}>{t}</span>)}</Pop><Bars at={t5} hor={turn} /></Khi>
        </div></AppWindow></Pop>
        <Phase from={s(b, 4) - 6} to={t5 - 1}><Line12 at={s(b, 4) - 6} x={430} y={330} W={1060} H={360} /></Phase>
        <Phase from={s(b, 2)} to={t3 - 2}><Pop at={s(b, 2)} style={{ left: 370, top: 205 }}><Tag size={36}>nó chọn cột</Tag></Pop></Phase><Phase from={s(b, 4)} to={t5 - 2}><Pop at={s(b, 4)} style={{ left: 370, top: 205 }}><Tag size={36}>nó chọn đường</Tag></Pop></Phase>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t6}><Pop at={t6} style={{ left: 420, top: 260 }}><Person size={420} shirt={SKY} look="bob" mood="happy" /></Pop><Pop at={t6 + 6} style={{ left: 930, top: 310, width: 800, font: `800 74px/1.3 ${DISPLAY}`, letterSpacing: "-.03em" }}>Máy chọn hình,<br /><Moc tu={s(b, 7)}><span><Acc>bạn chọn câu hỏi</Acc></span></Moc></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const R: [string, string][] = [["Cái nào hơn?", "cột"], ["Lên hay xuống?", "đường"], ["Có dính nhau không?", "chấm"], ["Chính xác bao nhiêu?", "bảng"]];
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Pop at={0} style={{ left: 460, top: 170, width: 1000 }}><Card style={{ padding: "22px 60px" }}>{R.map(([q, a], i) => <div key={q} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 132, borderTop: i ? `1px solid ${C.line}` : undefined }}><Pop at={s(b, 1 + i)} style={{ position: "relative", font: `700 50px ${FONT}` }}>{q}</Pop><Pop at={s(b, 5) + i * 6} style={{ position: "relative" }}><Tag size={42}>{a}</Tag></Pop></div>)}</Card></Pop>
      </Phase>
      <Phase from={s(b, 6)}><OutroCard at={s(b, 6)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Mắt người" },
  "02": { S: B02, tag: "So sánh, xu hướng" },
  "03": { S: B03, tag: "Quan hệ, tra cứu" },
  "04": { S: B04, tag: "Hai cái bẫy" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_BIEUDO = LV.total;
export const LongBieuDo = LV.Video;
