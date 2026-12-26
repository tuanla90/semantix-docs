import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/rfm-nang-cao/timings.json";
import BJ from "../../videos/rfm-nang-cao/beats.json";
import { ti } from "./mem";

/* BẢN DÀI "RFM nâng cao: con dao cắt trúng đâu, ra điểm đó" (slug rfm-nang-cao). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. 1.000 khách = 620 / 180 / 200, 5 khúc x 200 người. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "rfm-nang-cao");
([["một nghìn", "1.000"], ["Sáu trăm hai mươi", "620"], ["hai trăm người", "200 người"], ["Một trăm khách", "100 khách"], ["Bảy mươi tám", "78"], ["Mười hai", "12"], ["mười triệu", "10 triệu"], ["bốn triệu", "4 triệu"], ["hai trăm nghìn", "200 nghìn"], ["một triệu hai", "1,2 triệu"], ["Chín trăm", "900"], ["chín trăm", "900"], ["Một trăm tám mươi", "180"], ["một trăm tám mươi", "180"], ["chín triệu rưỡi", "9,5 triệu"], ["một tỷ", "1 tỷ"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const ONE = "#A8A29E", TWO = SKY;
/** thẻ khách: mặt + tên + điểm */
const Khach: React.FC<{ n: string; look: "bob" | "long"; c: string; d: number; at: number; dim?: boolean }> = ({ n, look, c, d, at, dim }) => <Card style={{ padding: 40, width: 560, height: 560, boxSizing: "border-box", textAlign: "center", opacity: dim ? 0.5 : 1 }}><div style={{ display: "grid", placeItems: "center" }}><Person size={270} shirt={c} look={look} mood="neutral" /></div><div style={{ font: `800 52px ${DISPLAY}`, marginTop: 16 }}>{n}</div><Pop at={at} style={{ position: "relative", marginTop: 18, display: "flex", justifyContent: "center", gap: 12 }}>{[1, 2, 3, 4, 5].map((k) => <span key={k} style={{ width: 54, height: 54, borderRadius: 30, background: k <= d ? AMBER : "#EDEBE8" }} />)}</Pop><Pop at={at} style={{ position: "relative", marginTop: 14, font: `700 38px ${FONT}` }}>{d} điểm</Pop></Card>;
const HoaDon: React.FC<{ size?: number }> = ({ size = 130 }) => <Icon name="receipt" size={size} color={EMERALD} />;

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={0} style={{ left: 330, top: 190 }}><Khach n="Chị Lan" look="bob" c={SKY} d={1} at={s(b, 1)} dim={f >= w(b, 3, "còn")} /></Pop><Pop at={6} style={{ left: 1030, top: 190 }}><Khach n="Chị Hoa" look="long" c={ROSE} d={3} at={s(b, 2)} /></Pop>
        <Pop at={s(b, 3)} style={{ left: 1490, top: 150 }}><Tag color="#fff" bg={EMERALD} size={38}>được gọi chăm</Tag></Pop><Pop at={w(b, 3, "còn")} style={{ left: 250, top: 150 }}><Tag color={C.ink2} bg={C.bg2} size={38}>bỏ qua</Tag></Pop>
        <Note left={330} top={790} />
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Mid at={t4} top={130} size={50}>Mở sổ ra coi</Mid>
        {([["Chị Lan", "bob", SKY, s(b, 5), 330], ["Chị Hoa", "long", ROSE, s(b, 6), 1030]] as [string, "bob" | "long", string, number, number][]).map(([n, l, c, at, x]) => <Pop key={n} at={t4 + 4} style={{ left: x, top: 250, width: 560 }}><Card style={{ padding: 40, height: 460, boxSizing: "border-box" }}><div style={{ display: "flex", alignItems: "center", gap: 24 }}><Person size={130} shirt={c} look={l} mood="neutral" /><span style={{ font: `800 46px ${DISPLAY}` }}>{n}</span></div><Pop at={at} style={{ position: "relative", marginTop: 40, display: "flex", alignItems: "center", gap: 34 }}><HoaDon size={170} /><div><div style={{ font: `800 100px/1 ${DISPLAY}` }}>1</div><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>lần mua</div></div></Pop></Card></Pop>)}
        <Note left={330} top={740} />
      </Phase>
      <Phase from={t7}>
        <Pop at={t7} style={{ left: 0, right: 0, top: 240, textAlign: "center", font: `800 96px ${DISPLAY}`, letterSpacing: "-.04em" }}>Mua y như nhau</Pop>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 50, alignItems: "center", font: `800 180px ${DISPLAY}`, letterSpacing: "-.05em" }}><span style={{ color: SKY }}>1</span><span style={{ color: C.ink3 }}>≠</span><span style={{ color: ROSE }}>3</span><span style={{ font: `700 60px ${FONT}`, letterSpacing: 0 }}>điểm, ở đâu ra?</span></Pop>
      </Phase>
    </>
  );
};

/** hàng 1.000 khách = 100 người đứng xếp hàng, mỗi hình 10 khách; cắt khúc tại 20/40/60/80 */
const Hang: React.FC<{ at: number; color: number; cut?: (i: number) => number; split?: number; hi?: number }> = ({ at, color, cut, split, hi }) => {
  const f = useCurrentFrame();
  const X = (i: number) => 250 + Math.floor(i / 4) * 54 + (cut ? Math.floor(i / 20) * 24 * lerp(f, cut(0), cut(0) + 10, 0, 1) : 0) + (split && i >= 62 ? 60 * lerp(f, split, split + 14, 0, 1) : 0);
  return <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 100 }, (_, i) => { const y = 320 + (i % 4) * 76, k = lerp(f, at + i * 0.25, at + 6 + i * 0.25, 0, 1), c = f < color ? "#D6D3D1" : i < 62 ? ONE : i < 80 ? TWO : C.acc; const o = hi !== undefined && f >= hi && i >= 62 ? 0.25 : 1; return <g key={i} opacity={k * o} transform={`translate(${X(i)} ${y})`}><circle cx={18} cy={14} r={13} fill={c} /><path d="M0 60 a18 26 0 0 1 36 0 Z" fill={c} /></g>; })}{cut && [0, 1, 2, 3, 4].map((g) => { const x0 = 250 + g * 294; return f >= cut(g) ? <g key={g} opacity={lerp(f, cut(g), cut(g) + 7, 0, 1)}><rect x={x0 - 12} y={300} width={282} height={328} rx={18} fill="none" stroke={C.ink} strokeWidth={4} strokeDasharray="12 9" /><circle cx={x0 + 129} cy={680} r={34} fill={AMBER} /><text x={x0 + 129} y={694} textAnchor="middle" style={{ font: `800 40px ${DISPLAY}` }} fill="#fff">{g + 1}</text></g> : null; })}</svg>;
};
/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t6 = s(b, 6), t10 = s(b, 10);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        {([["R", "mua gần đây không?", "clock", SKY, w(b, 1, "mua")], ["F", "mua mấy lần?", "receipt", AMBER, w(b, 1, "mấy")], ["M", "chi bao nhiêu?", "money", EMERALD, w(b, 1, "chi")]] as [string, string, "clock" | "receipt" | "money", string, number][]).map(([l, t, ic, c, at], i) => <Pop key={l} at={i * 5} style={{ left: 210 + i * 510, top: 200, width: 480 }}><Card style={{ padding: 40, height: 520, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `800 170px/1 ${DISPLAY}`, color: c }}>{l}</div><Pop at={at} style={{ position: "relative", marginTop: 20 }}><Icon name={ic} size={150} color={c} /><div style={{ font: `700 40px ${FONT}`, marginTop: 14 }}>{t}</div></Pop></Card></Pop>)}
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Mid at={t2} top={120} size={50}>Sách dạy: cắt <Acc>năm khúc bằng nhau</Acc></Mid>
        <Hang at={t2} color={99999} cut={(g) => w(b, 2, "cắt") + g * 4} />
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 750, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={40}>nghe hợp lý</Tag></Pop>
      </Phase>
      <Phase from={t4} to={t10 - 2}>
        <Mid at={t4} top={120} size={50}><Swap at={t4} base={"1.000 khách, xếp theo số lần mua"} steps={[[s(b, 7), <>Ba khúc đầu: <Acc c={C.bad}>toàn khách mua 1 lần</Acc></>], [s(b, 5), <><Acc>620</Acc> người chỉ mua một lần</>]]} /></Mid>
        <Hang at={t4 - 40} color={s(b, 5)} cut={(g) => t6 + g * 3} />
        <Pop at={s(b, 5)} style={{ left: 250, top: 215, display: "flex", gap: 40, font: `700 34px ${FONT}` }}>{[[ONE, "mua 1 lần"], [TWO, "2 lần"], [C.acc, "3 lần trở lên"]].map(([c, t]) => <span key={t} style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 28, height: 28, borderRadius: 20, background: c }} />{t}</span>)}</Pop>
        {[7, 8, 9].map((i, k) => <Pop key={i} at={s(b, i)} style={{ left: 238 + k * 294, top: 735, width: 282, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>mua 1 lần</Tag></Pop>)}
        <Note left={250} top={810}>mỗi hình = 10 khách · số minh hoạ</Note>
      </Phase>
      <Phase from={t10}>
        <Mid at={t10} top={130} size={50}>Chỉ khác <Acc>chỗ đứng trong hàng</Acc></Mid>
        <div style={{ position: "absolute", left: 230, right: 230, top: 610, height: 8, borderRadius: 5, background: "#D6D3D1" }} />
        {Array.from({ length: 9 }, (_, i) => { const lan = i === 1, hoa = i === 7; return <Pop key={i} at={t10 + i * 2} style={{ left: 250 + i * 160, top: 455 }}><Person size={150} shirt={lan ? SKY : hoa ? ROSE : "#A8A29E"} look={lan ? "bob" : hoa ? "long" : i % 2 ? "short" : "bun"} mood="neutral" /></Pop>; })}
        <Pop at={w(b, 10, "Lan")} style={{ left: 400, top: 370 }}><Tag size={34} color="#0369A1" bg="#E0F2FE">chị Lan</Tag></Pop><Pop at={w(b, 10, "Hoa")} style={{ left: 1360, top: 370 }}><Tag size={34} color="#BE123C" bg="#FFE4E6">chị Hoa</Tag></Pop>
        {[2, 1].map((_, k) => { const at = s(b, 11) + k * 8; return f >= at ? <svg key={k} width={60} height={330} style={{ position: "absolute", left: 692 + k * 480, top: 330 }}><path d={`M30 0 V${320 * lerp(f, at, at + 8, 0, 1)}`} stroke={C.bad} strokeWidth={8} strokeDasharray="16 10" /></svg> : null; })}
        {["1 điểm", "2 điểm", "3 điểm"].map((t, i) => <Pop key={t} at={s(b, 11) + 12 + i * 4} style={{ left: [230, 722, 1202][i], top: 670, width: 480, textAlign: "center" }}><Tag color="#92400E" bg="#FEF3C7" size={44}>{t}</Tag></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={120} size={50}><Swap at={0} base={<>Nhìn cái hàng <Acc>trước khi cắt</Acc></>} steps={[[s(b, 2), <>Lát cắt đầu tiên: <Acc>có quay lại không?</Acc></>]]} /></Mid>
        <Hang at={0} color={0} split={s(b, 2) + 6} />
        <Pop at={w(b, 2, "một")} style={{ left: 250, top: 680, width: 860, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={42}>mua một lần: 620</Tag></Pop><Pop at={w(b, 2, "quay")} style={{ left: 1150, top: 680, width: 520, textAlign: "center" }}><Tag size={42}>có quay lại: 380</Tag></Pop>
        <Note left={250} top={790}>mỗi hình = 10 khách · số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Mid at={t4} top={120} size={50}>Tự đặt mốc <Acc>số lần mua</Acc></Mid>
        {([["1", 1, "Một"], ["2", 2, "hai"], ["3–5", 3, "ba"], ["6–10", 4, "sáu"], [">10", 5, "trên"]] as [string, number, string][]).map(([t, d, k], i) => <Pop key={t} at={w(b, 5, k)} style={{ left: 230 + i * 298, top: 270, width: 268 }}><Card style={{ padding: 28, height: 330, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `800 84px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>{t}</div><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>lần mua</div><div style={{ margin: "36px auto 0", width: 84, height: 84, borderRadius: 50, background: AMBER, color: "#fff", display: "grid", placeItems: "center", font: `800 46px ${DISPLAY}` }}>{d}</div></Card></Pop>)}
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 670, textAlign: "center" }}><Tag size={46}>mua như nhau → điểm như nhau</Tag></Pop>
        <Note left={230} top={790}>mốc minh hoạ, tuỳ ngành</Note>
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={120} size={50}>Tính bằng <Acc>tiền lời</Acc></Mid>
        {([["Khách này", 10, 0.2, "10 triệu", "200 nghìn", s(b, 8), "xả", w(b, 8, "lời"), SKY], ["Khách kia", 4, 1.2, "4 triệu", "1,2 triệu", s(b, 9), "", w(b, 9, "lời"), ROSE]] as [string, number, number, string, string, number, string, number, string][]).map(([n, d, l, dt, lt, at, xa, al, c], i) => <Pop key={n} at={at} style={{ left: 220, top: 220 + i * 290, width: 1480 }}><Card style={{ padding: "30px 40px", height: 262, boxSizing: "border-box", display: "flex", gap: 40, alignItems: "center" }}><Person size={190} shirt={c} look={i ? "bun" : "short"} mood={i && f >= s(b, 10) ? "happy" : "neutral"} /><div style={{ flex: 1 }}><div style={{ display: "flex", alignItems: "center", gap: 22, height: 80 }}><div style={{ height: 60, width: d * 80 * lerp(f, at, at + 16, 0, 1), borderRadius: 12, background: "#D6D3D1" }} /><span style={{ font: `800 40px ${DISPLAY}` }}>chi {dt}</span></div><div style={{ display: "flex", alignItems: "center", gap: 22, height: 80, opacity: 0 + (1 - 0) * ti(f, al) }}><div style={{ height: 60, width: l * 80 * lerp(f, al, al + 16, 0, 1), borderRadius: 12, background: EMERALD }} /><span style={{ font: `800 40px ${DISPLAY}`, color: "#047857" }}>lời {lt}</span></div></div>{xa && <Pop at={w(b, 8, "xả")} style={{ position: "absolute", right: 40, top: 160 }}><Tag color="#92400E" bg="#FEF3C7" size={32}>hàng xả kho</Tag></Pop>}</Card></Pop>)}
        <Pop at={s(b, 10)} style={{ left: 1440, top: 640 }}><Tag color="#fff" bg={EMERALD} size={38}>khách quý</Tag></Pop>
        <Note left={220} top={800}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t5 = s(b, 5), t10 = s(b, 10);
  const STEP = ["mất", "sắp rời", "khá", "thân", "ruột"];
  const mv = lerp(f, w(b, 2, "có"), w(b, 2, "có") + 18, 0, 1), mv2 = lerp(f, w(b, 2, "vừa"), w(b, 2, "vừa") + 18, 0, 1);
  const G: [string, number, string, number, string][] = [["còn đó", 78, EMERALD, s(b, 6), "ruột"], ["tụt một bậc", 12, SKY, s(b, 7), "thân"], ["sắp rời", 8, AMBER, s(b, 8), "sắp rời"], ["mất hẳn", 2, C.bad, s(b, 9), "mất"]];
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={110} size={50}><Swap at={0} base={<>Một <Acc>tấm ảnh</Acc> hôm nay</>} steps={[[s(b, 3), <>Nhìn ảnh thì <Acc c={C.bad}>không phân biệt được</Acc></>]]} /></Mid>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>{STEP.map((t, i) => <g key={t}><rect x={320 + i * 256} y={700 - i * 70} width={250} height={70 + i * 70} rx={12} fill={["#E7E5E4", "#FDE68A", "#DDD6FE", "#C4B5FD", "#A78BFA"][i]} /><text x={445 + i * 256} y={752} textAnchor="middle" style={{ font: `700 34px ${FONT}` }} fill={C.ink}>{t}</text></g>)}
          {f >= w(b, 2, "có") && <path d="M600 470 Q700 330 850 372" fill="none" stroke={EMERALD} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - mv} />}{f >= w(b, 2, "vừa") && <path d="M1440 226 Q1180 226 1080 360" fill="none" stroke={C.bad} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - mv2} />}</svg>
        <Pop at={s(b, 1)} style={{ left: 838, top: 400 }}><Person size={140} shirt={SKY} look="glasses" mood="neutral" /></Pop><Pop at={s(b, 1) + 5} style={{ left: 958, top: 400 }}><Person size={140} shirt={ROSE} look="curly" mood="neutral" /></Pop>
        <Pop at={w(b, 2, "có")} style={{ left: 430, top: 320 }}><Tag color={C.ok} bg="#ECFDF5" size={36}>đang đi lên</Tag></Pop><Pop at={w(b, 2, "vừa")} style={{ left: 1460, top: 200 }}><Tag color={C.bad} bg="#FEF2F2" size={36}>vừa rớt xuống</Tag></Pop>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Mid at={t4} top={130} size={50}>Chấm <Acc>hai lần</Acc>, rồi so</Mid>
        {["Kỳ trước", "Kỳ này"].map((t, i) => <Pop key={t} at={i ? w(b, 4, "này") : w(b, 4, "trước")} style={{ left: 330 + i * 720, top: 260, width: 540 }}><div style={{ background: "#fff", padding: "26px 26px 34px", borderRadius: 12, boxShadow: "0 18px 50px rgba(0,0,0,.12)", transform: `rotate(${i ? 2 : -2}deg)` }}><div style={{ height: 340, background: "#F5F3FF", borderRadius: 8, display: "flex", alignItems: "flex-end", gap: 12, padding: 24, boxSizing: "border-box" }}>{(i ? [70, 130, 150, 210, 250] : [60, 80, 160, 220, 290]).map((h, k) => <div key={k} style={{ flex: 1, height: h, borderRadius: 10, background: ["#A8A29E", AMBER, "#C4B5FD", "#A78BFA", C.acc][k] }} />)}</div><div style={{ textAlign: "center", font: `700 44px ${FONT}`, marginTop: 22 }}>{t}</div></div></Pop>)}
        <Pop at={w(b, 4, "so")} style={{ left: 880, top: 440, width: 180, textAlign: "center", font: `800 100px ${FONT}`, color: C.acc }}>→</Pop>
      </Phase>
      <Phase from={t5} to={t10 - 2}>
        <Mid at={t5} top={110} size={50}><Acc>100</Acc> khách ruột kỳ trước, giờ ở đâu?</Mid>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 100 }, (_, i) => { const g = i < 78 ? 0 : i < 90 ? 1 : i < 98 ? 2 : 3, a = G[g][3], k = lerp(f, a, a + 14, 0, 1); const x0 = 560 + (i % 20) * 42, y0 = 340 + Math.floor(i / 20) * 56; const j = i - [0, 78, 90, 98][g]; const x1 = [250, 960, 1240, 1520][g] + (j % [16, 5, 4, 2][g]) * 42, y1 = 340 + Math.floor(j / [16, 5, 4, 2][g]) * 56; return <circle key={i} cx={x0 + (x1 - x0) * k} cy={y0 + (y1 - y0) * k} r={17} fill={k > 0.5 ? G[g][2] : "#A78BFA"} opacity={0 + (1 - 0) * ti(f, t5 + i * 0.1)} />; })}</svg>
        {G.map(([t, n, c, at], i) => <Pop key={t} at={at} style={{ left: [225, 935, 1215, 1495][i], top: 640, width: i ? 260 : 640 }}><div style={{ font: `800 100px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{n}</div><div style={{ font: `700 36px ${FONT}`, marginTop: 6 }}>{t}</div></Pop>)}
        <Note left={225} top={820}>số minh hoạ</Note>
      </Phase>
      <Phase from={t10}>
        <Pop at={t10} style={{ left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 14 }}>{Array.from({ length: 8 }, (_, i) => <Pop key={i} at={t10 + i * 2} style={{ position: "relative" }}><Person size={170} shirt={[AMBER, SKY, ROSE, EMERALD][i % 4]} look={(["short", "bob", "curly", "long", "glasses", "bun", "short", "bob"] as const)[i]} mood="neutral" /></Pop>)}</Pop>
        <Pop at={w(b, 10, "gọi")} style={{ left: 0, right: 0, top: 440, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}>Gọi <Acc>hôm nay</Acc></Pop>
        <Pop at={s(b, 11)} style={{ left: 0, right: 0, top: 610, textAlign: "center", font: `600 46px ${FONT}`, color: C.ink2 }}>vừa mới quay lưng, còn nghe máy</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t7 = s(b, 7);
  const R: [string, number, string, number, string, string, number, number][] = [["Ngủ đông", 900, "1,2 triệu", 918, "918 triệu", "#A8A29E", s(b, 2), s(b, 5)], ["Sắp rời", 180, "9,5 triệu", 1026, "1,03 tỷ", AMBER, s(b, 3), s(b, 6)]];
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}>Gọi <Acc>ai trước</Acc>?</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 450, textAlign: "center", font: `700 56px ${FONT}`, color: C.ink3 }}><Strike at={s(b, 1, 1.1)}>nhóm đông nhất</Strike></Pop></Phase>
      <Phase from={t2} to={t7 - 2}>
        <Mid at={t2} top={110} size={48}><Swap at={t2} base={"Hai nhóm khách"} steps={[[s(b, 5), <>Tiền gần bằng, <Acc>khác số cuộc gọi</Acc></>], [t4, <>Tiền đang treo: <Acc>gần bằng nhau</Acc></>]]} /></Mid>
        {R.map(([t, n, v, m, ml, c, at, ac], i) => <Pop key={t} at={at} style={{ left: 200, top: 200 + i * 300, width: 1520 }}><Card style={{ padding: "26px 44px", height: 272, boxSizing: "border-box" }}><div style={{ display: "flex", alignItems: "baseline", gap: 40 }}><span style={{ font: `800 50px ${DISPLAY}`, width: 260 }}>{t}</span><span style={{ font: `700 42px ${FONT}` }}>{n} khách × {v}</span></div>
          <div style={{ height: 76, marginTop: 14, display: "flex", alignItems: "center", gap: 24, opacity: 0 + (1 - 0) * ti(f, t4) }}><div style={{ height: 54, width: m * 0.85 * lerp(f, t4 + i * 6, t4 + 18 + i * 6, 0, 1), borderRadius: 12, background: c }} /><span style={{ font: `800 42px ${DISPLAY}` }}>{ml}</span></div>
          <Pop at={ac} style={{ position: "relative", display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}><div style={{ display: "flex", flexWrap: "wrap", gap: 5, width: 1050 }}>{Array.from({ length: n / 10 }, (_, k) => <span key={k} style={{ width: 17, height: 17, borderRadius: 4, background: i ? EMERALD : C.bad, opacity: 0.75 }} />)}</div><Tag color={i ? C.ok : C.bad} bg={i ? "#ECFDF5" : "#FEF2F2"} size={34}>{n} cuộc gọi</Tag></Pop></Card></Pop>)}
        <Note left={200} top={795}>tiền treo = số khách × giá trị × khả năng rời (85% và 60%) · mỗi ô vuông 10 cuộc · số minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={120} size={50}>Chừa một nhóm <Acc>không gọi</Acc></Mid>
        {([["Có gọi", EMERALD, 162, 0], ["Không gọi", "#A8A29E", 18, 1]] as [string, string, number, number][]).map(([t, c, n, i]) => <Pop key={t} at={t7 + 4 + i * 8} style={{ left: i ? 1190 : 220, top: 250, width: i ? 510 : 930 }}><Card style={{ padding: 40, height: 370, boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "space-between", font: `800 46px ${DISPLAY}` }}><span>{t}</span><span style={{ color: C.ink3 }}>{n}</span></div><div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginTop: 34 }}>{Array.from({ length: n }, (_, k) => <span key={k} style={{ width: 22, height: 22, borderRadius: 14, background: c }} />)}</div></Card></Pop>)}
        <Pop at={w(b, 8, "nhờ")} style={{ left: 0, right: 0, top: 680, display: "flex", justifyContent: "center", gap: 34, alignItems: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={44}>nhờ mình?</Tag><Pop at={w(b, 8, "tự")} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2} size={44}>hay tự về?</Tag></Pop></Pop>
        <Note left={220} top={790}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const HEAT = [[8, 14, 22, 40, 62], [10, 18, 30, 46, 58], [9, 16, 26, 38, 44], [7, 13, 20, 30, 36], [5, 9, 15, 24, 28]];
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 430, top: 130, width: 1060 }}><AppWindow title="RFM" style={{ position: "relative" }}><div style={{ padding: 46, height: 560, boxSizing: "border-box" }}>{([["Khách hàng", "customer_id", 8], ["Cột ngày", "order_date", w(b, 1, "chọn")], ["Cột tiền", f >= w(b, 1, "lời") ? "gross_profit" : "total_amount", w(b, 1, "tiền,")], ["Kỳ phân tích", "365 ngày", w(b, 1, "tiền,") + 6]] as [string, string, number][]).map(([k, v, at], i) => <Pop key={k} at={at} style={{ position: "relative", display: "flex", alignItems: "center", height: 112, borderTop: i ? `1px solid ${C.line}` : undefined }}><span style={{ width: 380, font: `600 38px ${FONT}`, color: C.ink3 }}>{k}</span><span style={{ font: `700 38px ${FONT}`, padding: "12px 28px", borderRadius: 14, background: v === "gross_profit" ? C.accSoft : C.bg2, color: v === "gross_profit" ? C.accInk : C.ink }}>{v}</span></Pop>)}</div></AppWindow></Pop>
        <Pop at={w(b, 0, "SME")} style={{ left: 1180, top: 772 }}><Tag size={34}>từ gói SME Growth</Tag></Pop><Note left={430} top={770}>màn hình minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t5 - 2}>
        <Pop at={t2} style={{ left: 230, top: 120, width: 1460 }}><AppWindow title="RFM" style={{ position: "relative" }}><div style={{ padding: 40, height: 620, boxSizing: "border-box", display: "flex", gap: 60 }}>
          <div><div style={{ display: "flex", flexDirection: "column", gap: 10 }}>{HEAT.map((r, y) => <div key={y} style={{ display: "flex", gap: 10, alignItems: "center" }}><span style={{ width: 56, font: `700 28px ${FONT}`, color: C.ink3 }}>R{5 - y}</span>{r.map((v, x) => { const risk = (y === 2 || y === 3) && (x === 2 || x === 3); return <span key={x} style={{ width: 116, height: 88, borderRadius: 12, background: `rgba(124,58,237,${(0.08 + v / 72) * lerp(f, t2 + (x + y) * 2, t2 + 10 + (x + y) * 2, 0, 1)})`, outline: risk && f >= t3 ? `5px solid ${AMBER}` : undefined }} />; })}</div>)}</div><div style={{ display: "flex", gap: 10, marginLeft: 66, marginTop: 12 }}>{[1, 2, 3, 4, 5].map((x) => <span key={x} style={{ width: 116, textAlign: "center", font: `700 28px ${FONT}`, color: C.ink3 }}>F{x}</span>)}</div></div>
          <Pop at={t3} style={{ position: "relative", flex: 1 }}><div style={{ font: `700 38px ${FONT}` }}>Nhóm <Acc>sắp rời</Acc></div>{["KH-0412", "KH-1187", "KH-2039", "KH-2256"].map((t, i) => <Pop key={t} at={t3 + 6 + i * 4} style={{ position: "relative", display: "flex", justifyContent: "space-between", font: `600 34px ${FONT}`, padding: "16px 0", borderBottom: `1px solid ${C.line}` }}><span>{t}</span><span style={{ color: C.ink3 }}>R2 · F4</span></Pop>)}<Pop at={w(b, 3, "xuất")} style={{ position: "relative", marginTop: 34 }}><span style={{ background: C.acc, color: "#fff", borderRadius: 16, padding: "16px 34px", font: `700 34px ${FONT}` }}>Export CSV</span></Pop><Pop at={s(b, 4)} style={{ position: "relative", marginTop: 40 }}><Tag color={C.ok} bg="#ECFDF5" size={34}>tháng sau chạy lại</Tag></Pop></Pop>
        </div></AppWindow></Pop>
        <Note left={230} top={810}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Pop at={t5} style={{ left: 0, right: 0, top: 240, textAlign: "center", font: `700 52px ${FONT}`, color: C.ink3 }}>vẫn là chia khúc đều, nên nhớ hỏi thêm:</Pop><Pop at={s(b, 6)} style={{ left: 260, right: 260, top: 360, textAlign: "center", font: `800 92px/1.25 ${DISPLAY}`, letterSpacing: "-.04em" }}>Bao nhiêu khách mới mua <Acc>đúng một lần</Acc>?</Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 210, textAlign: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink3 }}><Strike at={w(b, 0, "dán")}>Dán nhãn khách</Strike></Pop>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 340, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}>Sáng mai <Acc>gọi ai</Acc>?</Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 560, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={44}>không làm gì khác đi → khỏi chấm</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Năm khúc bằng nhau" },
  "02": { S: B02, tag: "Cắt lại" },
  "03": { S: B03, tag: "Ảnh và phim" },
  "04": { S: B04, tag: "Gọi ai trước" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_RFM = LV.total;
export const LongRfm = LV.Video;
