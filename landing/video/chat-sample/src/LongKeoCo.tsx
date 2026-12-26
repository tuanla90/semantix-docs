import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, EMERALD, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Noi } from "./LongMoHinh";
import TJ from "../../videos/why-analysis/timings.json";
import BJ from "../../videos/why-analysis/beats.json";
import { Moc, ti } from "./mem";

/* BẢN DÀI "Kéo co" (slug why-analysis). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: 1.000 khách x 2 món x 50k = 100 triệu; 800 x 2,25 x 45k = 81 triệu. Bóc lần lượt khách, món, giá: -20, +10, -9.
   Theo kênh: quầy 40 -> 42, TikTok 20 -> 20, Shopee 40 -> 19. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "why-analysis");
([
  ["mười chín phần trăm", "19%"], ["một trăm triệu", "100 triệu"], ["tám mươi mốt", "81"], ["Một nghìn người", "1.000 người"], ["còn tám trăm", "còn 800"],
  ["Hai mươi với chín, là hai mươi chín", "20 với 9, là 29"], ["mất mười chín", "mất 19"], ["hai mươi triệu", "20 triệu"], ["năm mươi nghìn, còn bốn mươi lăm", "50 nghìn, còn 45"], ["thêm chín triệu", "thêm 9 triệu"], ["Được mười triệu", "Được 10 triệu"],
  ["bốn mươi lên bốn mươi hai", "40 lên 42"], ["vẫn hai mươi", "vẫn 20"], ["bốn mươi, còn mười chín", "40, còn 19"],
] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DO = C.bad, XANH = EMERALD, NHAT = "#C4B5FD";
const grow = (f: number, a: number, d = 18) => lerp(f, a, a + d, 0, 1);

/* ---------- kéo co ---------- */
const NG: Record<"khach" | "gia" | "mon", { x: number; look: "short" | "bob" | "long"; shirt: string; lab: string; v: string; dir: -1 | 1 }> = {
  khach: { x: 620, look: "short", shirt: "#DC2626", lab: "số khách", v: "−20", dir: -1 },
  gia: { x: 350, look: "bob", shirt: "#EA580C", lab: "giá", v: "−9", dir: -1 },
  mon: { x: 1130, look: "long", shirt: "#059669", lab: "món mỗi khách", v: "+10", dir: 1 },
};
const NUT = 612;
/** sợi dây, cái nơ, vạch giữa. off = nơ lệch bao nhiêu px; ai = người đang nắm dây [ai, frame vào, frame hiện số] */
const KeoCo: React.FC<{ off: number; ai: [keyof typeof NG, number, number?][]; rem?: number }> = ({ off, ai, rem = 0 }) => {
  const f = useCurrentFrame();
  const rung = Math.sin(f / 4) * 2.5;
  return (
    <>
      <div style={{ position: "absolute", left: 120, top: 672, width: 1680, height: 10, borderRadius: 5, background: "#D6D3D1" }} />
      <div style={{ position: "absolute", left: 957, top: 470, height: 200, borderLeft: `6px dashed ${C.ink3}` }} />
      {ai.map(([k, at]) => { const n = NG[k]; return <Pop key={k} at={at} style={{ left: n.x + off + rung * n.dir, top: 415 }}><div style={{ transform: `rotate(${n.dir * 9}deg)`, transformOrigin: "50% 100%" }}><Person size={260} look={n.look} shirt={n.shirt} mood={n.dir > 0 ? "happy" : "worried"} /></div></Pop>; })}
      <div style={{ position: "absolute", left: 130, top: NUT - 9, width: 1660, height: 18, borderRadius: 9, background: "repeating-linear-gradient(115deg,#B45309 0 14px,#D97706 14px 28px)", backgroundPositionX: off }} />
      {ai.map(([k, at]) => { const n = NG[k]; return <Pop key={k} at={at} style={{ left: n.x + off + rung * n.dir, top: NUT - 26, width: 260, height: 52 }}>{[84, 146].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 2, width: 44, height: 48, borderRadius: 22, background: n.look === "bob" ? "#F8D5BC" : "#F2C6A4", border: "3px solid #DDA67F", boxSizing: "border-box" }} />)}</Pop>; })}
      <svg width={150} height={150} viewBox="0 0 150 150" style={{ position: "absolute", left: 885 + off + rung, top: NUT - 62 }}><path d="M75 62 L16 26 V98Z M75 62 L134 26 V98Z" fill={C.acc} strokeLinejoin="round" stroke={C.acc} strokeWidth={10} /><path d="M66 70 L50 128 L72 112 M84 70 L100 128 L78 112" fill="#6D28D9" /><rect x={58} y={44} width={34} height={36} rx={10} fill="#5B21B6" /></svg>
      {ai.map(([k, , at2]) => { const n = NG[k]; return at2 === undefined ? null : <React.Fragment key={k}><Pop at={at2} style={{ left: n.x + off - 20, top: 300, width: 300, textAlign: "center", font: `800 96px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: n.dir > 0 ? C.ok : DO }}>{n.v}</Pop></React.Fragment>; })}
      {ai.map(([k, at]) => { const n = NG[k]; return <Pop key={k} at={at} style={{ left: n.x + off - 60, top: 700, width: 380, textAlign: "center", font: `700 40px ${FONT}`, color: C.ink2 }}>{n.lab}</Pop>; })}
      {rem > 0 && [0, 1].map((i) => <div key={i} style={{ position: "absolute", top: 260, height: 520, width: i ? 740 : 540, left: i ? 1060 + (1 - rem) * 900 : 120 - (1 - rem) * 900, borderRadius: 30, background: "repeating-linear-gradient(90deg,#E7E5E4 0 46px,#F5F5F4 46px 92px)", border: `3px solid ${C.line}`, display: "grid", placeItems: "center", font: `800 220px ${DISPLAY}`, color: "#A8A29E" }}>?</div>)}
    </>
  );
};
/** một cặp cột tháng trước / tháng này */
const Cap: React.FC<{ x: number; a: number; b: number; k: number; at: number; base: number; wd?: number; name: string; c?: string; fs?: number; tx?: (n: number) => string }> = ({ x, a, b, k, at, base, wd = 120, name, c = C.acc, fs = 54, tx = (n) => String(n).replace(".", ",") }) => {
  const f = useCurrentFrame();
  return (
    <>
      {([[a, NHAT], [b, c]] as [number, string][]).map(([v, col], i) => <React.Fragment key={i}><div style={{ position: "absolute", left: x + i * (wd + 10), top: base - v * k * grow(f, at + i * 6), width: wd, height: v * k * grow(f, at + i * 6), background: col, borderRadius: "14px 14px 0 0" }} /><Pop at={at + 8 + i * 6} style={{ left: x + i * (wd + 10) - 20, width: wd + 40, top: base - v * k - fs * 1.25, textAlign: "center", font: `800 ${fs}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color: i ? C.ink : C.ink3 }}>{tx(v)}</Pop></React.Fragment>)}
      <Pop at={at} style={{ left: x - 60, width: wd * 2 + 130, top: base + 16, textAlign: "center", font: `700 ${Math.min(44, fs)}px ${FONT}`, color: C.ink2 }}>{name}</Pop>
    </>
  );
};
const Truc: React.FC<{ l: number; w: number; top: number }> = ({ l, w: W, top }) => <div style={{ position: "absolute", left: l, top, width: W, height: 5, background: "#A8A29E" }} />;
const ChuThich: React.FC<{ left: number; top: number }> = ({ left, top }) => <div style={{ position: "absolute", left, top, display: "flex", gap: 34, font: `600 32px ${FONT}`, color: C.ink2 }}>{([["tháng trước", NHAT], ["tháng này", C.acc]] as [string, string][]).map(([n, c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 30, height: 30, borderRadius: 8, background: c }} />{n}</span>)}</div>;

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 200, top: 150, width: 980 }}><Card style={{ height: 600, position: "relative", padding: 0 }}><div style={{ position: "absolute", left: 50, top: 36, font: `600 42px ${FONT}`, color: C.ink3 }}>Doanh thu</div><Pop at={w(b, 0, "giảm")} style={{ left: 480, top: 150, font: `800 170px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: DO }}>−19%</Pop><Cap x={90} a={100} b={81} k={3.7} at={2} base={515} wd={150} name="triệu đồng" /></Card></Pop>
        <Pop at={2} style={{ left: 1290, top: 330 }}><Person size={420} look="glasses" shirt="#1E293B" tie /></Pop><Pop at={s(b, 1)} style={{ left: 1320, top: 180 }}><Noi c={C.ink} size={74}>Vì sao?</Noi></Pop><Note left={200} top={780} />
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        {[SKY, AMBER, EMERALD, "#F43F5E"].map((c, i) => <Pop key={c} at={t2 + i * 4} style={{ left: 200 + i * 390, top: 400 }}><Person size={340} shirt={c} mood={i === 2 ? "neutral" : "worried"} /></Pop>)}
        <div style={{ position: "absolute", left: 140, top: 725, width: 1640, height: 60, borderRadius: 16, background: "#D6B48C" }} />
        <Pop at={w(b, 3, "dạ")} style={{ left: 760, top: 210 }}><Noi c="#047857" size={62}>Dạ, chắc do thị trường.</Noi></Pop>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Pop at={t4} style={{ left: 330, top: 130, width: 760 }}><Card style={{ height: 620, padding: "46px 60px", boxSizing: "border-box" }}><div style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>Biên bản họp</div><div style={{ font: `600 40px ${FONT}`, color: C.ink3, marginTop: 34 }}>Doanh thu −19%, lý do:</div><Pop at={w(b, 5, "biên")} style={{ position: "relative", font: `800 74px/1.4 ${DISPLAY}`, letterSpacing: "-.03em", color: C.accInk }}>do thị trường</Pop><div style={{ font: `600 40px ${FONT}`, color: C.ink3, marginTop: 34 }}>Việc cần làm:</div>{[0, 1].map((i) => <div key={i} style={{ borderBottom: `4px dotted ${C.line}`, height: 62 }} />)}</Card></Pop>
        <Pop at={t4 + 4} style={{ left: 1210, top: 300 }}><Person size={440} look="glasses" shirt="#1E293B" tie mood="happy" /></Pop>
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 0, right: 0, top: 240, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>“Do thị trường”</Pop><Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 400, textAlign: "center", font: `800 134px/1.15 ${DISPLAY}`, letterSpacing: "-.05em" }}>Sáng mai <Acc>sửa cái gì?</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), t7 = s(b, 7), n1 = w(b, 1, "nhích");
  return (
    <>
      <Phase from={0} to={t3 - 2}><Mid at={0} top={110} size={56}><Swap at={0} base={<>Con số = <Acc>cái nơ</Acc> trên sợi dây</>} steps={[[s(b, 2), <>Ai đang kéo? <Acc>Không thấy</Acc></>]]} /></Mid><KeoCo off={lerp(f, n1, n1 + 24, 0, -171)} ai={[]} /><Phase from={s(b, 2)}><KeoCo off={-171} ai={[]} rem={grow(f, s(b, 2), 14)} /></Phase></Phase>
      <Phase from={t3} to={t5 - 2}><Mid at={t3} top={100} size={56}>Shop mất <Acc c={DO}>19 triệu</Acc></Mid><Cap x={650} a={100} b={81} k={4.1} at={t3} base={740} wd={260} name="triệu đồng" fs={88} /><Truc l={600} w={630} top={740} /><Note left={600} top={810}>số minh hoạ</Note></Phase>
      <Phase from={t5} to={t7 - 2}>
        <Mid at={t5} top={130} size={56}>Doanh thu = <Acc>ba thứ nhân nhau</Acc></Mid>
        {([["số khách", <Person key="p" size={190} look="short" shirt="#DC2626" />, w(b, 6, "Số")], ["món mỗi khách", <Icon key="i" name="box" size={170} color="#059669" />, w(b, 6, "mỗi")], ["giá mỗi món", <span key="g" style={{ font: `800 120px ${DISPLAY}`, color: "#EA580C" }}>50k</span>, w(b, 6, "bao")]] as [string, React.ReactNode, number][]).map(([n, ic, at], i) => <React.Fragment key={n}>{i > 0 && <Pop at={at} style={{ left: 200 + i * 540 - 82, top: 420, width: 84, textAlign: "center", font: `800 90px ${DISPLAY}`, color: C.ink3 }}>×</Pop>}<Pop at={at} style={{ left: 200 + i * 540, top: 290, width: 440 }}><Card style={{ height: 390, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26 }}><div style={{ height: 200, display: "grid", placeItems: "center" }}>{ic}</div><div style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div></Card></Pop></React.Fragment>)}
      </Phase>
      <Phase from={t7}><Mid at={t7} top={110} size={56}>Ba người <Acc>nắm sợi dây</Acc></Mid><KeoCo off={-171} ai={[["khach", t7], ["gia", t7 + 5], ["mon", t7 + 10]]} /></Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const TN: [string, number, number, string, string][] = [["tháng trước", 0, 100, NHAT, "100"], ["số khách", 80, 100, DO, "−20"], ["món mỗi khách", 80, 90, XANH, "+10"], ["giá", 81, 90, DO, "−9"], ["tháng này", 0, 81, C.acc, "81"]];
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t6 = s(b, 6), t9 = s(b, 9), t12 = s(b, 12), t13 = s(b, 13), a = w(b, 2, "20"), g = w(b, 5, "9");
  const off = lerp(f, a, a + 18, 0, -180) + lerp(f, g, g + 18, 0, -81), len = w(b, 10, "nhiều");
  return (
    <>
      <Phase from={0} to={t6 - 2}><Mid at={0} top={110} size={60}><Swap at={0} base={<>Người thứ nhất: <Acc>số khách</Acc></>} steps={[[s(b, 4), <>Giá mỗi món: 50 → <Acc c={DO}>45 nghìn</Acc></>], [s(b, 3), <>Người thứ hai: <Acc>giá</Acc></>], [s(b, 1), <>Khách: 1.000 → <Acc c={DO}>800</Acc></>]]} /></Mid><KeoCo off={off} ai={[["khach", 0, a], ["gia", s(b, 3), g]]} /><Note left={130} top={800}>triệu đồng · số minh hoạ</Note></Phase>
      <Phase from={t6} to={t9 - 2}><Pop at={t6} style={{ left: 0, right: 0, top: 210, textAlign: "center", font: `800 150px ${DISPLAY}`, letterSpacing: "-.04em" }}><span style={{ color: DO }}>20 + 9</span> <span style={{ opacity: ti(f, w(b, 7, "20")) }}>= 29</span></Pop><Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 440, textAlign: "center", font: `800 150px ${DISPLAY}`, letterSpacing: "-.04em" }}>mà chỉ mất <Acc>19?</Acc></Pop></Phase>
      <Phase from={t9} to={t12 - 2}><Mid at={t9} top={110} size={60}><Swap at={t9} base={<>Có người <Acc c={C.ok}>kéo ngược lên</Acc></>} steps={[[s(b, 10), <>Mỗi khách: 2 → <Acc c={C.ok}>2,25 món</Acc></>]]} /></Mid><KeoCo off={lerp(f, len, len + 18, -261, -171)} ai={[["khach", t9 - 20, t9 - 20], ["gia", t9 - 20, t9 - 20], ["mon", t9, len]]} /><Note left={130} top={800}>triệu đồng · số minh hoạ</Note></Phase>
      <Phase from={t12} to={t13 - 2}>
        <Mid at={t12} top={80} size={56}>Tin vui <Acc c={C.ok}>bị che mất</Acc></Mid>
        {TN.map(([n, lo, hi, c, l], i) => { const at = t12 - 10 + i * 5, y = 740 - hi * 4.7, h = (hi - lo) * 4.7; return <React.Fragment key={n}><div style={{ position: "absolute", left: 230 + i * 300, top: y, width: 220, height: h * grow(f, at, 12), background: c, borderRadius: 12, outline: i === 2 && f >= w(b, 12, "tin") ? "8px solid #A7F3D0" : undefined }} /><Pop at={at + 6} style={{ left: 210 + i * 300, top: y - 84, width: 260, textAlign: "center", font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em", color: i === 2 ? C.ok : i === 1 || i === 3 ? DO : C.ink }}>{l}</Pop><Pop at={at} style={{ left: 200 + i * 300, top: 756, width: 280, textAlign: "center", font: `700 36px ${FONT}`, color: C.ink2 }}>{n}</Pop></React.Fragment>; })}
        <Truc l={200} w={1480} top={740} /><Note left={200} top={825}>triệu đồng · số minh hoạ · bóc lần lượt khách, món, giá</Note>
      </Phase>
      <Phase from={t13}><Mid at={t13} top={110} size={60}>Giảm giá thêm = <Acc c={DO}>tiếp sức phe kéo xuống</Acc></Mid><KeoCo off={lerp(f, w(b, 13, "tiếp"), w(b, 13, "tiếp") + 30, -171, -250)} ai={[["khach", t13 - 20], ["gia", t13 - 20], ["mon", t13 - 20]]} /><Pop at={w(b, 13, "giảm")} style={{ left: 200, top: 290 }}><Tag size={48} color={DO} bg="#FEF2F2">giảm giá nữa!</Tag></Pop></Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const KE: [string, number, number][] = [["Quầy", 40, 42], ["TikTok", 20, 20], ["Shopee", 40, 19]];
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t7 = s(b, 7), t9 = s(b, 9);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 330, top: 260 }}><Person size={480} look="short" shirt="#DC2626" mood="worried" /></Pop><Pop at={0} style={{ left: 890, top: 280, font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}>Mất 200 khách</Pop><Pop at={s(b, 1)} style={{ left: 890, top: 440, font: `800 150px ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>ở đâu?</Acc></Pop></Phase>
      <Phase from={t2} to={t7 - 2}>
        <Mid at={t2} top={90} size={56}><Swap at={t2} base={<>Cắt ra <Acc>theo kênh</Acc></>} steps={[[s(b, 6), <>Cú giảm <Acc c={DO}>nằm gọn một chỗ</Acc></>]]} /></Mid>
        <Moc tu={s(b, 6)}><div style={{ position: "absolute", left: 1258, top: 195, width: 434, height: 635, borderRadius: 40, border: `7px solid ${DO}`, background: "rgba(254,242,242,.7)" }} /></Moc>
        {KE.map(([n, x, y], i) => <Cap key={n} x={270 + i * 515} a={x} b={y} k={11} at={s(b, 3 + i)} base={745} wd={170} name={n} fs={70} c={i === 2 ? DO : C.acc} />)}<Truc l={200} w={1500} top={745} /><Note left={200} top={835}>triệu đồng, tháng trước và tháng này · số minh hoạ</Note>
      </Phase>
      <Phase from={t7} to={t9 - 2}>
        {([["Nếu do thị trường", [[40, 32.4], [20, 16.2], [40, 32.4]], t7, "xuống đều mỗi chỗ một ít"], ["Shop mình", [[40, 42], [20, 20], [40, 19]], s(b, 8), "một chỗ sập, hai chỗ đứng"]] as [string, number[][], number, string][]).map(([n, d, at, r], j) => <Pop key={n} at={at} style={{ left: 160 + j * 820, top: 120, width: 780 }}><Card style={{ height: 660, position: "relative", padding: 0, outline: j ? `6px solid ${C.acc}` : undefined }}><div style={{ position: "absolute", left: 0, right: 0, top: 32, textAlign: "center", font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div>{d.map(([x, y], i) => <Cap key={i} x={70 + i * 235} a={x} b={y} k={6.6} at={at + 4 + i * 3} base={500} wd={82} name={KE[i][0]} fs={36} c={y < x * 0.9 ? DO : C.acc} />)}<Truc l={50} w={680} top={500} /><div style={{ position: "absolute", left: 0, right: 0, top: 580, textAlign: "center", font: `600 40px ${FONT}`, color: j ? C.accInk : C.ink3 }}>{r}</div></Card></Pop>)}<Note left={160} top={810}>cả hai đều từ 100 còn 81 triệu · số minh hoạ</Note>
      </Phase>
      <Phase from={t9}><Mid at={t9} top={120} size={60}>Từ cả công ty, còn <Acc>một kênh</Acc></Mid>{KE.map(([n], i) => { const q = i === 2 ? 0 : grow(f, w(b, 9, "một"), 16); return <Pop key={n} at={t9 + i * 4} style={{ left: 250 + i * 490, top: 290, width: 440 }}><Card style={{ height: 380, opacity: 1 - q * 0.75, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, outline: i === 2 && f >= w(b, 9, "một") ? `8px solid ${C.acc}` : undefined }}><Icon name={(["receipt", "play", "box"] as const)[i]} size={180} color={i === 2 ? C.acc : C.ink3} /><div style={{ font: `800 60px ${DISPLAY}` }}>{n}</div></Card></Pop>; })}</Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t11 = s(b, 11), t13 = s(b, 13);
  const B: [string, number, number][] = [["khách Shopee giảm", s(b, 2), 0], ["tụt hạng tìm kiếm", s(b, 3), s(b, 2)], ["điểm đánh giá rớt", s(b, 5), s(b, 4)], ["giao hàng trễ", s(b, 7), s(b, 6)], ["đổi bên vận chuyển", s(b, 9), s(b, 8)]];
  const DON = Array.from({ length: 16 }, (_, i) => i), A = [8, 9, 11, 12, 14, 15], Z = [1, 3, 4, 6, 8, 10, 11, 14];
  return (
    <>
      <Phase from={0} to={t11 - 2}>
        <Mid at={0} top={80} size={56}><Swap at={0} base={<>Hỏi <Acc>vì sao</Acc>, hỏi tới luôn</>} steps={[[s(b, 10), <>Có việc để làm <Acc c={C.ok}>sáng mai</Acc></>]]} /></Mid>
        {B.map(([n, at, q], i) => { const end = i === 4 && f >= s(b, 10); return <React.Fragment key={n}><Pop at={at} style={{ left: 170 + i * 235, top: 190 + i * 122, width: 640 }}><div style={{ height: 106, borderRadius: 24, background: end ? C.ok : i === 4 ? C.acc : "#fff", color: i === 4 ? "#fff" : C.ink, border: `3px solid ${end ? C.ok : i === 4 ? C.acc : C.line}`, display: "grid", placeItems: "center", font: `800 52px ${DISPLAY}`, letterSpacing: "-.03em", boxShadow: "0 10px 30px -14px rgba(12,10,9,.3)" }}>{n}</div></Pop>{i > 0 && <Pop at={q} style={{ left: 170 + (i - 1) * 235 + 665, top: 190 + (i - 1) * 122 + 18 }}><Tag size={42}>vì sao?</Tag></Pop>}</React.Fragment>; })}
        <Note left={170} top={790}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t11} to={t13 - 2}><Mid at={t11} top={130} size={60}>Khoan <Acc>kết luận</Acc></Mid>{(["đổi vận chuyển", "giao hàng trễ"]).map((n, i) => <Pop key={n} at={s(b, 12) + i * 6} style={{ left: 260 + i * 780, top: 290, width: 620 }}><Card style={{ height: 210, display: "grid", placeItems: "center", font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</Card></Pop>)}<Pop at={s(b, 12) + 10} style={{ left: 880, top: 320, width: 160, textAlign: "center", font: `800 120px ${DISPLAY}`, color: AMBER }}>?</Pop><Pop at={w(b, 12, "manh")} style={{ left: 0, right: 0, top: 590, textAlign: "center" }}><Tag size={54} color="#B45309" bg="#FEF3C7">cùng lúc = manh mối, chưa phải bằng chứng</Tag></Pop></Phase>
      <Phase from={t13}>
        <Mid at={t13} top={80} size={56}>Coi đơn <Acc>trước và sau</Acc> ngày đổi</Mid>
        {([[A, s(b, 14), "chắc tay hơn", C.ok, "#ECFDF5"], [Z, s(b, 15), "tìm tiếp", "#B45309", "#FEF3C7"]] as [number[], number, string, string, string][]).map(([d, at, r, c, bg], j) => <Pop key={j} at={t13 + 4 + j * 6} style={{ left: 150, top: 240 + j * 260, width: 1620 }}><Card style={{ height: 220, position: "relative", padding: 0 }}>{DON.map((i) => <div key={i} style={{ position: "absolute", left: 40 + i * 74 + (i > 7 ? 46 : 0), top: 74, width: 58, height: 72, borderRadius: 12, display: "grid", placeItems: "center", background: d.includes(i) && f >= at ? DO : "#D6D3D1", font: `800 28px ${FONT}`, color: "#fff" }}>{d.includes(i) && f >= at ? "trễ" : ""}</div>)}<Pop at={at + 14} style={{ left: 1272, top: 70 }}><Tag size={44} color={c} bg={bg}>{r}</Tag></Pop></Card></Pop>)}
        <div style={{ position: "absolute", left: 794, top: 235, height: 495, borderLeft: `6px dashed ${C.acc}` }} /><Pop at={t13 + 8} style={{ left: 597, width: 400, textAlign: "center", top: 182, font: `700 38px ${FONT}`, color: C.accInk }}>ngày đổi</Pop><Note left={150} top={760}>mỗi ô một đơn · tình huống minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t3 = s(b, 3), t5 = s(b, 5), Q = "Doanh thu theo kênh, tháng rồi so với tháng trước đó", go = Math.floor(lerp(f, w(b, 0, "doanh"), t1 - 16, 0, Q.length));
  return (
    <>
      <Phase from={0} to={t3 - 2}><Pop at={0} style={{ left: 260, top: 80, width: 1400 }}><AppWindow title="Hỏi dữ liệu"><div style={{ height: 690, position: "relative" }}><div style={{ position: "absolute", left: 40, right: 40, top: 26, height: 88, borderRadius: 20, border: `3px solid ${C.acc}`, display: "flex", alignItems: "center", padding: "0 30px", font: `600 42px ${FONT}` }}>{Q.slice(0, go)}<span style={{ opacity: f % 30 < 15 && go < Q.length ? 1 : 0, color: C.acc }}>|</span></div>{f >= t1 - 8 && <><Pop at={t1 - 8} style={{ left: 44, top: 136, font: `600 32px ${FONT}`, color: C.ink3 }}>Đã hiểu là: <b style={{ color: C.accInk }}>Doanh thu</b> · theo <b style={{ color: C.accInk }}>Kênh</b> · so kỳ trước</Pop>{KE.map(([n, x, y], i) => <Cap key={n} x={170 + i * 390} a={x} b={y} k={7.2} at={t1 + i * 4} base={590} wd={130} name={n} fs={50} />)}<Truc l={110} w={1180} top={590} /><Moc tu={s(b, 2)}><div style={{ position: "absolute", left: 895, top: 192, width: 380, height: 484, borderRadius: 30, border: `6px solid ${DO}` }} /></Moc></>}</div></AppWindow></Pop><Note left={260} top={850}>màn hình minh hoạ · triệu đồng · cột nhạt là kỳ trước</Note></Phase>
      <Phase from={t3} to={t5 - 2}><Mid at={t3} top={110} size={56}><Swap at={t3} base={<>Hỏi tiếp <Acc>từng người kéo dây</Acc></>} steps={[[s(b, 4), <>Khai một lần, <Acc>cả nhà dùng chung</Acc></>]]} /></Mid>{([["Số khách", "đếm khách, không đếm trùng", w(b, 3, "số"), "1.000 → 800"], ["Giá mỗi món", "Doanh thu / Số món", w(b, 3, "giá"), "50 → 45 nghìn"]] as [string, string, number, string][]).map(([n, d, at, v], i) => <Pop key={n} at={at} style={{ left: 200 + i * 780, top: 270, width: 740 }}><Card style={{ height: 400, padding: "44px 54px", boxSizing: "border-box" }}><div style={{ font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div><div style={{ font: `800 84px/1.6 ${DISPLAY}`, letterSpacing: "-.04em", color: DO }}>{v}</div><Pop at={s(b, 4) + i * 6} style={{ position: "relative", marginTop: 10, font: `600 40px ${FONT}`, color: C.accInk, whiteSpace: "nowrap" }}>= {d}</Pop></Card></Pop>)}<Note left={200} top={710}>số minh hoạ</Note></Phase>
      <Phase from={t5}><Mid at={t5} top={110} size={56}><Swap at={t5} base={<>Không nằm <Acc c={DO}>trong bảng nào</Acc></>} steps={[[s(b, 6), <>Chỗ này, <Acc>đi hỏi người</Acc></>]]} /></Mid>{["đơn hàng", "khách", "sản phẩm"].map((n, i) => <Pop key={n} at={t5 + i * 4} style={{ left: 200, top: 250 + i * 160, width: 480 }}><Card style={{ height: 135, display: "flex", alignItems: "center", gap: 28, padding: "0 36px", boxSizing: "border-box", font: `700 46px ${FONT}`, color: C.ink2 }}><svg width={66} height={60} viewBox="0 0 66 60"><rect x={3} y={3} width={60} height={54} rx={8} fill="#fff" stroke={C.ink3} strokeWidth={5} /><path d="M3 21 H63 M3 39 H63 M25 21 V57" stroke={C.ink3} strokeWidth={5} /></svg>{n}</Card></Pop>)}<Pop at={s(b, 6)} style={{ left: 840, top: 370 }}><Person size={400} look="curly" shirt={AMBER} /></Pop><Pop at={s(b, 6) + 8} style={{ left: 1130, top: 240 }}><Noi c="#B45309" size={50}>Mình đổi vận chuyển mà!</Noi></Pop><Pop at={s(b, 6)} style={{ left: 840, top: 775, width: 400, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink3 }}>bạn kho</Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const t1 = s(b, 1), t2 = s(b, 2);
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Số tụt?</Pop><Pop at={w(b, 0, "khoan")} style={{ left: 0, right: 0, top: 400, textAlign: "center", font: `800 116px ${DISPLAY}`, letterSpacing: "-.05em" }}>Khoan đổ cho <Acc>thị trường</Acc></Pop></Phase>
      <Phase from={t1} to={t2 - 2}><Mid at={t1} top={110} size={64}>Ai kéo dây, <Acc>kéo ở đâu?</Acc></Mid><KeoCo off={-171} ai={[["khach", t1], ["gia", t1], ["mon", t1]]} /></Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Kéo co" },
  "02": { S: B02, tag: "Bóc từng người" },
  "03": { S: B03, tag: "Cắt theo kênh" },
  "04": { S: B04, tag: "Hỏi tới gốc" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_KEOCO = LV.total;
export const LongKeoCo = LV.Video;
