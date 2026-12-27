import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap, muot,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/do-lech-chuan/timings.json";
import BJ from "../../videos/do-lech-chuan/beats.json";
import { pha, Moc } from "./mem";

/* BẢN DÀI "Độ lệch chuẩn: quán ngủ ngon, quán mất ngủ" (slug do-lech-chuan). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Quán A lệch chuẩn 0,2; quán B 2,55 (đã tính từ dãy DA, DB). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "do-lech-chuan");
([["bốn triệu tám", "4,8 triệu"], ["năm triệu mốt", "5,1 triệu"], ["bốn triệu chín", "4,9 triệu"], ["Ngày triệu rưỡi", "Ngày 1,5 triệu"], ["mai triệu rưỡi", "mai 1,5 triệu"], ["hai triệu rưỡi", "2,5 triệu"], ["hai trăm nghìn", "200 nghìn"], ["năm triệu", "5 triệu"], ["Cùng năm triệu", "Cùng 5 triệu"], ["chín triệu", "9 triệu"], ["sáu triệu", "6 triệu"], ["hai triệu", "2 triệu"], ["ba mươi phút", "30 phút"], ["mười lăm phút", "15 phút"], ["mười bảy phút", "17 phút"], ["Chín mươi chín", "99"], ["Một trăm", "100"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DA = [4.8, 5.1, 4.9, 5.2, 5.0, 5.3, 4.7], DB = [9, 1.5, 6, 2, 7.5, 4, 5], DAY = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const vn = (n: number) => n.toFixed(1).replace(".", ",");

/** quán cà phê mang đi */
const Quan: React.FC<{ c: string; n: string; size?: number; night?: boolean; sleep?: boolean }> = ({ c, n, size = 420, night, sleep }) => {
  const f = useCurrentFrame();
  return <svg width={size} height={size * 0.95} viewBox="0 0 420 400" style={{ display: "block", overflow: "visible" }}>
    {night && <><rect x={-10} y={-10} width={440} height={400} rx={30} fill="#1E1B4B" /><circle cx={352} cy={48} r={26} fill="#FDE68A" /><circle cx={340} cy={42} r={22} fill="#1E1B4B" />{[[40, 40], [120, 22], [230, 34], [290, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 9 + i)} />)}</>}
    <rect x={40} y={130} width={340} height={250} fill="#FBF3E6" /><rect x={40} y={352} width={340} height={28} fill="#D9BE9A" /><path d="M40 160 H380 V188 H40Z" fill="#1C1008" opacity={0.1} />
    <rect x={34} y={88} width={352} height={22} rx={6} fill={c} /><path d="M28 104 H392 L406 156 H14 Z" fill={c} />{[1, 3, 5].map((i) => <path key={i} d={`M${28 + i * 52} 104 h52 L${70 + i * 56} 156 h-56Z`} fill="#fff" />)}<path d="M44 95 H376" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${14 + i * 56} 156 a28 26 0 0 0 56 0 Z`} fill={i % 2 ? "#fff" : c} />)}<path d="M28 104 H392 L394 116 H25Z" fill="#1C1008" opacity={0.13} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${14 + i * 56} 156 a28 26 0 0 0 56 0 a28 20 0 0 1 -56 0Z`} fill="#1C1008" opacity={0.13} />)}
    <rect x={130} y={48} width={160} height={58} rx={14} fill="#334155" /><path d="M146 57 H262" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.25} /><text x={210} y={89} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }} fill="#fff">Quán {n}</text>
    <rect x={60} y={196} width={210} height={112} rx={8} fill="#B98350" /><rect x={70} y={206} width={190} height={96} rx={3} fill={night && !sleep ? "#FDE68A" : night ? "#312E81" : "#BAE6FD"} /><path d="M80 296 L128 210 H156 L108 296Z" fill="#fff" opacity={night ? 0.12 : 0.42} /><rect x={52} y={302} width={226} height={17} rx={6} fill="#8A5A34" /><path d="M60 306 H266" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.35} /><rect x={292} y={200} width={72} height={180} rx={6} fill="#8A5A34" /><rect x={302} y={211} width={52} height={78} rx={4} fill={night && !sleep ? "#FDE68A" : night ? "#312E81" : "#BDE7FB"} /><path d="M306 284 L334 214 H348 L318 286Z" fill="#fff" opacity={night ? 0.12 : 0.42} /><rect x={302} y={304} width={52} height={62} rx={4} fill="#1C1008" opacity={0.16} /><circle cx={350} cy={298} r={5.5} fill="#FBBF24" />
    {!night && <g><path d="M98 252 H130 L126 296 H102 Z" fill="#fff" /><rect x={94} y={244} width={40} height={10} rx={4} fill="#78350F" /><path d="M108 236 q-6 -10 0 -18 M120 236 q-6 -10 0 -18" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>}
    {sleep && [0, 1, 2].map((i) => <text key={i} x={262 + i * 24} y={196 - i * 34 - (f % 40) * 0.3} style={{ font: `800 ${30 + i * 9}px ${DISPLAY}` }} fill="#C4B5FD" opacity={0.5 + i * 0.2}>z</text>)}
    <rect x={6} y={378} width={408} height={11} rx={5.5} fill="#94A3B8" />
  </svg>;
};
/** chấm từng ngày quanh đường trung bình */
const Dots: React.FC<{ d: number[]; c: string; x: number; W: number; top: number; H: number; at: (i: number) => number; mean?: number; gap?: number; lab?: boolean }> = ({ d, c, x, W, top, H, at, mean = 0, gap, lab = true }) => {
  const f = useCurrentFrame(), X = (i: number) => x + 50 + i * ((W - 100) / 6), Y = (v: number) => top + H - v * H / 10;
  return <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
    <line x1={x} x2={x + W} y1={Y(0)} y2={Y(0)} stroke="#D6D3D1" strokeWidth={4} />
    <Moc tu={mean}><line x1={x} x2={x + W * lerp(f, mean, mean + 16, 0, 1)} y1={Y(5)} y2={Y(5)} stroke={C.ink3} strokeWidth={4} strokeDasharray="12 10" /></Moc>
    {gap !== undefined && f >= gap && d.map((v, i) => <line key={i} x1={X(i)} x2={X(i)} y1={Y(5)} y2={Y(5) + (Y(v) - Y(5)) * lerp(f, gap + i * 3, gap + 14 + i * 3, 0, 1)} stroke={c} strokeWidth={14} opacity={0.35} />)}
    {d.map((v, i) => { const a = at(i), k = lerp(f, a, a + 7, 0, 1); return <g key={i} opacity={k}>{i > 0 && <line x1={X(i - 1)} y1={Y(d[i - 1])} x2={X(i - 1) + (X(i) - X(i - 1)) * k} y2={Y(d[i - 1]) + (Y(v) - Y(d[i - 1])) * k} stroke={c} strokeWidth={5} opacity={0.5} />}<circle cx={X(i)} cy={Y(v)} r={17} fill={c} stroke="#fff" strokeWidth={5} />{lab && <text x={X(i)} y={Y(v) + (v >= 5 ? -32 : 54)} textAnchor="middle" style={{ font: `800 32px ${DISPLAY}` }} fill={C.ink}>{vn(v)}</text>}<text x={X(i)} y={Y(0) + 40} textAnchor="middle" style={{ font: `600 26px ${FONT}` }} fill={C.ink3}>{DAY[i]}</text></g>; })}
  </svg>;
};

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const t3 = s(b, 3), t5 = s(b, 5);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        {([["A", EMERALD, 330], ["B", ROSE, 1130]] as [string, string, number][]).map(([n, c, x], i) => <React.Fragment key={n}><Pop at={i * 6} style={{ left: x, top: 160 }}><Quan c={c} n={n} size={460} /></Pop><Pop at={w(b, 1, "trung") + i * 5} style={{ left: x - 20, top: 640, width: 500, textAlign: "center" }}><div style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em" }}>5 triệu</div><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>trung bình mỗi ngày</div></Pop></React.Fragment>)}
        <Pop at={s(b, 2)} style={{ left: 880, top: 400, width: 160, textAlign: "center", font: `800 130px ${DISPLAY}`, color: C.ink3 }}>=</Pop>
        <Note left={330} top={810} />
      </Phase>
      <Phase from={t3}>
        <Pop at={t3} style={{ left: 330, top: 170 }}><Quan c={EMERALD} n="A" size={460} night sleep /></Pop><Pop at={s(b, 4)} style={{ left: 1130, top: 170 }}><Quan c={ROSE} n="B" size={460} night /></Pop>
        <Pop at={s(b, 3)} style={{ left: 330, top: 640, width: 460, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={42}>ngủ ngon</Tag></Pop><Pop at={s(b, 4)} style={{ left: 1130, top: 640, width: 460, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={42}>thức tính tiền</Tag></Pop>
        <Pop at={t5} style={{ left: 0, right: 0, top: 750, textAlign: "center", font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>Cùng <Acc>5 triệu</Acc>. Sao khác nhau vậy?</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const aA = [w(b, 1, "4,8"), w(b, 1, "5,1"), w(b, 1, "4,9"), s(b, 2), s(b, 2, 0.4), s(b, 2, 0.8), s(b, 2, 1.2)];
  const aB = [w(b, 3, "9"), w(b, 3, "1,5"), w(b, 3, "6"), w(b, 3, "2"), s(b, 4), s(b, 4, 0.3), s(b, 4, 0.6)];
  const flat = lerp(f, s(b, 5), s(b, 5) + 26, 0, 1) - lerp(f, s(b, 6), s(b, 6) + 16, 0, 1);
  const mix = (d: number[]) => d.map((v) => v + (5 - v) * flat);
  return (
    <>
      <Mid at={0} top={100} size={48}><Swap at={0} base={"Mở sổ từng ngày"} steps={[[s(b, 7), <>Nhưng <Acc>văng xa cỡ nào</Acc>?</>], [s(b, 6), "Trung bình chỉ nói cái tâm"], [s(b, 5), <>Trung bình <Acc>san phẳng hết</Acc></>]]} /></Mid>
      {([["Quán A", DA, EMERALD, aA, 200], ["Quán B", DB, ROSE, aB, 990]] as [string, number[], string, number[], number][]).map(([t, d, c, a, x], i) => <React.Fragment key={t}><Pop at={i ? s(b, 3) : 4} style={{ left: x, top: 190, width: 730, height: 580, background: "#fff", border: `2px solid ${C.line}`, borderRadius: 28 }}><div style={{ position: "absolute", right: 34, top: 24, font: `800 40px ${DISPLAY}`, color: c }}>{t}</div></Pop><Phase from={i ? s(b, 3) : 4}><Dots d={mix(d)} c={c} x={x + 30} W={670} top={260} H={440} at={(k) => a[k]} mean={s(b, 4)} lab={flat < 0.05} /></Phase></React.Fragment>)}
      <Pop at={w(b, 4, "5")} style={{ left: 860, top: 440 }}><Tag color="#fff" bg={C.ink} size={36}>đều là 5</Tag></Pop>
      <Note left={200} top={790}>triệu đồng mỗi ngày · số minh hoạ</Note>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6), t8 = s(b, 8);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={100} size={48}>Mỗi ngày cách <Acc>5 triệu</Acc> bao xa?</Mid>
        <Dots d={DB} c={ROSE} x={300} W={1320} top={210} H={520} at={() => 0} gap={s(b, 1)} />
        <Pop at={w(b, 2, "cách")} style={{ left: 400, top: 330 }}><Tag color="#BE123C" bg="#FFE4E6" size={38}>cách 4</Tag></Pop><Pop at={w(b, 3, "cách")} style={{ left: 600, top: 500 }}><Tag color="#BE123C" bg="#FFE4E6" size={38}>cách 3,5</Tag></Pop>
        <Note left={300} top={795}>quán B · triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        {DB.map((v, i) => { const k = lerp(f, t4 + i * 3, t4 + 30 + i * 3, 0, 1), h = Math.abs(v - 5) * 60 + 8; return f >= s(b, 5) ? null : <div key={i} style={{ position: "absolute", left: 420 + i * 170 + (900 - 420 - i * 170) * k, top: 330, width: 60, height: h, borderRadius: 14, background: ROSE, opacity: 0.55 * (1 - k * 0.7) }} />; })}
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 330, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>Độ lệch chuẩn</Acc></Pop>
        <Pop at={s(b, 5) + 8} style={{ left: 0, right: 0, top: 540, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink2 }}>ngày thường xê dịch cỡ đó quanh trung bình</Pop>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Pop at={t6} style={{ left: 330, top: 240, width: 1260 }}><Card style={{ padding: 50, display: "flex", alignItems: "center", justifyContent: "space-between" }}>{[["khoảng cách", 0], ["bình phương", w(b, 6, "bình")], ["trung bình", w(b, 6, "bình") + 12], ["lấy căn", w(b, 6, "lấy")]].map(([t, at], i) => <Pop key={t} at={Math.max(t6, at as number)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 26 }}>{i > 0 && <span style={{ font: `800 46px ${FONT}`, color: C.ink3 }}>→</span>}<Tag size={36} color={C.accInk} bg={C.accSoft}>{t}</Tag></Pop>)}</Card></Pop>
        <Pop at={w(b, 6, "để")} style={{ left: 330, top: 450, font: `600 40px ${FONT}`, color: C.ink2 }}>+4 và −3,5 không bù trừ cho nhau</Pop>
        <Pop at={s(b, 7)} style={{ left: 700, top: 560, display: "flex", alignItems: "center", gap: 30, font: `700 46px ${FONT}` }}><Icon name="laptop" size={170} color={SKY} />máy tính làm hết</Pop>
      </Phase>
      <Phase from={t8}>
        {([["Quán A", 0.2, "0,2 triệu", EMERALD, t8], ["Quán B", 2.55, "hơn 2,5 triệu", ROSE, s(b, 9)]] as [string, number, string, string, number][]).map(([t, v, l, c, at], i) => <React.Fragment key={t}><Pop at={at} style={{ left: 240, top: 270 + i * 200, width: 260, textAlign: "right", font: `800 56px ${DISPLAY}` }}>{t}</Pop><div style={{ position: "absolute", left: 540, top: 256 + i * 200, height: 110, width: v * 300 * lerp(f, at, at + 18, 0, 1), borderRadius: 18, background: c }} /><Pop at={at + 6} style={{ left: 570 + v * 300, top: 270 + i * 200, font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }}>{l}</Pop></React.Fragment>)}
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 690, textAlign: "center" }}><Tag size={48}>gấp hơn 10 lần</Tag></Pop>
        <Note left={540} top={800}>độ lệch chuẩn doanh thu ngày · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const Milk: React.FC<{ k: number; size?: number }> = ({ k, size = 150 }) => <svg width={size} height={size * 1.4} viewBox="0 0 100 140"><ellipse cx={50} cy={134} rx={38} ry={4} fill="#1C1008" opacity={0.13} /><rect x={30} y={4} width={40} height={12} rx={4} fill="#0369A1" /><path d="M32 16 H68 L82 42 H18Z" fill="#E0F2FE" /><path d="M56 16 H68 L82 42 H62Z" fill="#0C4A6E" opacity={0.14} /><path d="M18 42 H82 V126 a7 7 0 0 1 -7 7 H25 a7 7 0 0 1 -7 -7Z" fill="#F0F9FF" /><path d={`M18 ${132 - 88 * k} H82 V126 a7 7 0 0 1 -7 7 H25 a7 7 0 0 1 -7 -7Z`} fill="#38BDF8" /><path d={`M18 ${132 - 88 * k} H82`} stroke="#7DD3FC" strokeWidth={5} /><path d="M66 42 H82 V126 a7 7 0 0 1 -7 7 H66Z" fill="#0C4A6E" opacity={0.16} /><path d="M26 50 V122" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.65} /><rect x={25} y={72} width={50} height={32} rx={6} fill="#fff" /><text x={50} y={96} textAnchor="middle" style={{ font: `800 21px ${DISPLAY}` }} fill="#075985">SỮA</text></svg>;
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t6 = s(b, 6), t7 = s(b, 7);
  const Gio: React.FC<{ x: number; at: number; sd: number; c: string; l: string; mood: "happy" | "worried" }> = ({ x, at, sd, c, l, mood }) => <Pop at={at} style={{ left: x, top: 210, width: 740 }}><Card style={{ padding: 36, height: 560, boxSizing: "border-box", textAlign: "center" }}><div style={{ display: "grid", placeItems: "center" }}><Person size={220} shirt={c} look={mood === "happy" ? "bob" : "short"} mood={mood} /></div><svg width={660} height={170} style={{ marginTop: 14 }}><line x1={20} x2={640} y1={110} y2={110} stroke="#D6D3D1" strokeWidth={5} strokeLinecap="round" /><rect x={330 - sd * 10 * lerp(f, at + 8, at + 26, 0, 1)} y={88} width={sd * 20 * lerp(f, at + 8, at + 26, 0, 1)} height={44} rx={22} fill={c} opacity={0.4} /><circle cx={330} cy={110} r={15} fill={C.ink} /><text x={330} y={66} textAnchor="middle" style={{ font: `800 44px ${DISPLAY}` }}>30 phút</text></svg><Tag color={mood === "happy" ? C.ok : C.bad} bg={mood === "happy" ? "#ECFDF5" : "#FEF2F2"} size={42}>{l}</Tag></Card></Pop>;
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Mid at={0} top={100} size={48}>Để biết <Acc>phải chừa bao nhiêu</Acc></Mid>
        {([["A", EMERALD, s(b, 2), 220], ["B", ROSE, s(b, 3), 990]] as [string, string, number, number][]).map(([n, c, at, x], i) => <Pop key={n} at={at} style={{ left: x, top: 200, width: 710 }}><Card style={{ padding: 36, height: 570, boxSizing: "border-box" }}><div style={{ font: `800 44px ${DISPLAY}`, color: c }}>Quán {n}</div><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>nhập sữa cho 5 triệu</div>
          {i === 0 ? <div style={{ display: "flex", justifyContent: "center", gap: 30, marginTop: 40 }}>{[0, 1, 2].map((k) => <Milk key={k} k={lerp(f, at + 14 + k * 6, at + 30 + k * 6, 1, 0.06)} />)}</div> : <div style={{ display: "flex", justifyContent: "space-around", marginTop: 40 }}>{[["9 triệu", 0, s(b, 4), "hết giữa buổi"], ["1,5 triệu", 0.7, s(b, 5), "đổ bỏ"]].map(([t, k, a, l]) => <Pop key={t} at={a as number} style={{ position: "relative", textAlign: "center" }}><Milk k={lerp(f, a as number, (a as number) + 16, 1, k as number)} /><div style={{ font: `700 32px ${FONT}` }}>ngày {t}</div><div style={{ marginTop: 10 }}><Tag color={C.bad} bg="#FEF2F2" size={32}>{l}</Tag></div></Pop>)}</div>}
          {i === 0 && <Pop at={w(b, 2, "ngày")} style={{ position: "relative", textAlign: "center", marginTop: 34 }}><Tag color={C.ok} bg="#ECFDF5" size={38}>ngày nào cũng vừa</Tag></Pop>}</Card></Pop>)}
        <Note left={220} top={790}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t7 - 2}>
        <Mid at={t6} top={120} size={50}>Quán B cần <Acc>khoảng đệm</Acc> lớn hơn</Mid>
        <Pop at={w(b, 6, "để")} style={{ left: 280, top: 270, width: 640 }}><Card style={{ padding: 50, height: 380, boxSizing: "border-box", textAlign: "center" }}><Icon name="money" size={170} color={EMERALD} /><div style={{ font: `700 44px ${FONT}`, marginTop: 24 }}>nhiều tiền mặt hơn</div></Card></Pop>
        <Pop at={w(b, 6, "gọi")} style={{ left: 1000, top: 270, width: 640 }}><Card style={{ padding: 50, height: 380, boxSizing: "border-box", textAlign: "center" }}><Icon name="clock" size={170} color={AMBER} /><div style={{ font: `700 44px ${FONT}`, marginTop: 24 }}>người làm theo ca</div></Card></Pop>
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={110} size={48}>Giao hàng cũng vậy</Mid>
        <Gio x={200} at={s(b, 8)} sd={3} c={EMERALD} l="lệch 3 phút: yên tâm" mood="happy" /><Gio x={980} at={s(b, 9)} sd={15} c={ROSE} l="lệch 15 phút: đứng ngóng" mood="worried" />
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t7 = s(b, 7), t8 = s(b, 8);
  const X = (m: number) => 280 + m * 7.4;
  const Plot = (a: number) => <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><line x1={250} x2={1680} y1={640} y2={640} stroke="#A8A29E" strokeWidth={4} />{Array.from({ length: 99 }, (_, i) => { const c = i % 9, r = Math.floor(i / 9); return <circle key={i} cx={X(5) - 60 + c * 15} cy={626 - r * 15} r={6} fill={SKY} opacity={lerp(f, a + i * 0.3, a + 6 + i * 0.3, 0, 1)} />; })}<Moc tu={s(b, 3)}><circle cx={X(180)} cy={622} r={16} fill={C.bad} /></Moc>{[[5, "5 phút"], [60, "1 giờ"], [120, "2 giờ"], [180, "3 giờ"]].map(([m, t]) => <text key={t} x={X(m as number)} y={690} textAnchor="middle" style={{ font: `600 30px ${FONT}` }} fill={C.ink3}>{t}</text>)}</svg>;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={110} size={48}>Con số này <Acc c={C.bad}>cũng bị kéo</Acc></Mid>
        <Phase from={s(b, 1)}>{Plot(s(b, 2))}</Phase>
        <Pop at={s(b, 2)} style={{ left: 260, top: 380 }}><Tag color="#0369A1" bg="#E0F2FE" size={36}>99 đơn</Tag></Pop><Pop at={s(b, 3)} style={{ left: 1410, top: 520 }}><Tag color={C.bad} bg="#FEF2F2" size={36}>1 đơn lạc đường</Tag></Pop>
        <Note left={260} top={750}>thời gian giao · mỗi chấm một đơn · số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Pop at={t4} style={{ left: 0, right: 0, top: 200, textAlign: "center", font: `600 44px ${FONT}`, color: C.ink3 }}>độ lệch chuẩn</Pop>
        <Pop at={t4} style={{ left: 0, right: 0, top: 270, textAlign: "center", font: `800 250px/1.1 ${DISPLAY}`, letterSpacing: "-.05em", color: pha(f, w(b, 4, "nhảy"), C.ink, C.bad) }}><span style={{ display: "inline-block", width: 290, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, w(b, 4, "nhảy"), w(b, 4, "nhảy") + 36, 1, 17))}</span> phút</Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag size={46}>chỉ tại một đơn</Tag></Pop>
      </Phase>
      <Phase from={t7} to={t8 - 2}>
        <Mid at={t7} top={110} size={48}><Acc>Vẽ ra nhìn</Acc> trước khi tin</Mid>{Plot(t7)}
        <Pop at={t7 + 20} style={{ left: X(180) - 75, top: 547 }}><svg width={150} height={150}><circle cx={75} cy={75} r={62} fill="none" stroke={C.bad} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={lerp(f, t7 + 20, t7 + 38, 1, 0)} /></svg></Pop>
      </Phase>
      <Phase from={t8}>
        <Mid at={t8} top={110} size={48}>Lệch nhiều <Acc>chưa chắc là xấu</Acc></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>{[30, 32, 28, 34, 95, 100, 36, 30, 33, 29, 92, 98].map((v, i) => { const a = s(b, 9) + i * 2, h = v * 4.2 * lerp(f, a, a + 12, 0, 1); return <rect key={i} x={360 + i * 102} y={690 - h} width={72} height={h} rx={14} fill={v > 60 ? AMBER : "#D6D3D1"} />; })}<line x1={330} x2={1590} y1={694} y2={694} stroke="#A8A29E" strokeWidth={4} /></svg>
        <Pop at={w(b, 9, "lễ")} style={{ left: 750, top: 205 }}><Tag color="#92400E" bg="#FEF3C7" size={34}>mùa lễ hội</Tag></Pop>
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 740, textAlign: "center", font: `700 46px ${FONT}` }}>Quan trọng là <Acc>biết trước</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const t3 = s(b, 3), t5 = s(b, 5);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={0} style={{ left: 330, top: 130, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 40, height: 600, boxSizing: "border-box" }}>
          <Pop at={w(b, 0, "doanh")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu trung bình mỗi ngày của từng quán, kèm độ lệch chuẩn</UserBubble></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative", marginTop: 34, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, padding: "10px 40px" }}>{[["quán", "trung bình", "độ lệch chuẩn"], ["Quán A", "5,0 triệu", "0,2 triệu"], ["Quán B", "5,0 triệu", "2,55 triệu"]].map((r, i) => <div key={i} style={{ display: "flex", alignItems: "center", height: 104, borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} 38px ${FONT}`, color: i ? C.ink : C.ink3 }}><span style={{ width: 300 }}>{r[0]}</span><span style={{ width: 340 }}>{r[1]}</span><span style={{ width: 270, color: i === 2 ? C.bad : undefined }}>{r[2]}</span>{i > 0 && <Pop at={s(b, 2) + i * 8} style={{ position: "relative" }}><Tag color={i === 1 ? C.ok : C.bad} bg={i === 1 ? "#ECFDF5" : "#FEF2F2"} size={34}>{i === 1 ? "êm" : "xóc"}</Tag></Pop>}</div>)}</Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={810}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 660, boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vẽ doanh thu từng ngày của quán B</UserBubble></div></div></AppWindow></Pop>
        <Phase from={t3 + 10}><Dots d={DB} c={C.acc} x={420} W={1080} top={320} H={400} at={(i) => t3 + 12 + i * 3} mean={w(b, 4, "đường")} /></Phase>
        <Pop at={w(b, 4, "đường")} style={{ left: 1370, top: 548 }}><Tag color={C.ink2} bg={C.bg2} size={28}>trung bình 5</Tag></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Pop at={t5} style={{ left: 420, top: 260 }}><Person size={420} shirt={ROSE} look="curly" mood="happy" /></Pop><Pop at={t5 + 6} style={{ left: 930, top: 270, width: 780, background: C.accSoft, color: C.accInk, borderRadius: 26, padding: "30px 40px", boxSizing: "border-box", font: `700 46px/1.35 ${FONT}` }}>“Hôm đó cúp điện mà anh.”</Pop><Pop at={s(b, 6)} style={{ left: 930, top: 460, width: 800, font: `800 64px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Con số chỉ đường,<br /><Acc>hỏi thăm là việc của mình</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Trung bình 5 triệu</Pop>
        <Pop at={w(b, 0, "nó")} style={{ left: 0, right: 0, top: 280, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em" }}>Nó <Acc>xê dịch cỡ nào</Acc>?</Pop>
        <Pop at={s(b, 1)} style={{ left: 520, top: 470 }}><Quan c={EMERALD} n="A" size={340} night sleep /></Pop><Pop at={w(b, 1, "mất")} style={{ left: 1060, top: 470 }}><Quan c={ROSE} n="B" size={340} night /></Pop>
      </Phase>
      <Phase from={s(b, 2)}><OutroCard at={s(b, 2)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Từng ngày" },
  "02": { S: B02, tag: "Đo độ văng" },
  "03": { S: B03, tag: "Để làm gì" },
  "04": { S: B04, tag: "Coi chừng" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_LECH = LV.total;
export const LongLech = LV.Video;
