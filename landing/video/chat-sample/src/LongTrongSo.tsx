import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note, Strike, Arrow,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Noi } from "./LongMoHinh";
import TJ from "../../videos/trung-binh-co-trong-so/timings.json";
import BJ from "../../videos/trung-binh-co-trong-so/beats.json";
import { ti, Khi, Moc } from "./mem";

/* BẢN DÀI "Trung bình có trọng số" (slug trung-binh-co-trong-so). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ. Hai bao vẽ diện tích đúng tỷ lệ 500:20, điểm kê đúng vạch 4,73 (bỏ qua sức nặng cây thước). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "trung-binh-co-trong-so");
([["bốn phẩy bảy ba", "4,73"], ["Bốn phẩy bảy ba", "4,73"], ["bốn phẩy tám", "4,8"], ["ba phẩy chín", "3,9"], ["hai nghìn bốn trăm sao", "2.400 sao"], ["Hai nghìn bốn trăm sáu mươi sao", "2.460 sao"], ["năm trăm hai mươi lượt", "520 lượt"], ["sáu mươi sao", "60 sao"], ["năm mươi bảy nghìn rưỡi", "57.500"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const STAR = "M12 1.8 L15.1 8.4 L22.3 9.3 L17 14.2 L18.4 21.4 L12 17.8 L5.6 21.4 L7 14.2 L1.7 9.3 L8.9 8.4Z";
/** 5 sao, tô theo điểm lẻ */
const Sao: React.FC<{ v: number; size?: number }> = ({ v, size = 60 }) => <svg width={size * 5.4} height={size} viewBox="0 0 129.6 24">{[0, 1, 2, 3, 4].map((i) => { const k = Math.max(0, Math.min(1, v - i)); return <g key={i} transform={`translate(${i * 26} 0)`}><path d={STAR} fill="#E7E5E4" /><g style={{ clipPath: `inset(0 ${(1 - k) * 100}% 0 0)` }}><path d={STAR} fill={AMBER} /></g></g>; })}</svg>;
export const Quan: React.FC<{ c?: string; size?: number; moi?: boolean }> = ({ c = C.acc, size = 360, moi }) => <svg width={size} height={size * 0.8} viewBox="0 0 300 240"><ellipse cx={150} cy={232} rx={146} ry={6} fill="#1C1008" opacity={0.13} /><rect x={30} y={60} width={240} height={168} fill="#FBF3E6" /><path d="M30 78 H270 V100 H30Z" fill="#1C1008" opacity={0.1} /><rect x={30} y={206} width={240} height={22} fill="#D9BE9A" /><rect x={48} y={112} width={116} height={82} rx={5} fill="#B98350" /><rect x={55} y={119} width={102} height={68} rx={2} fill="#BDE7FB" /><path d="M55 160 H157 V187 H55Z" fill="#7C5230" opacity={0.28} />{[[66, "#F43F5E", 20], [88, "#F59E0B", 27], [110, "#10B981", 18], [132, "#0EA5E9", 24]].map(([x, m, h]) => <g key={x}><rect x={x as number} y={184 - (h as number)} width={15} height={h as number} rx={3} fill={m as string} /><rect x={(x as number) + 2.5} y={187 - (h as number)} width={3} height={(h as number) - 6} rx={1.5} fill="#fff" opacity={0.5} /></g>)}<path d="M58 172 L92 119 H112 L70 185 H58Z" fill="#fff" opacity={0.4} /><rect x={180} y={112} width={70} height={116} rx={5} fill="#8A5A34" /><rect x={188} y={120} width={54} height={62} rx={3} fill="#BDE7FB" /><path d="M190 172 L222 120 H236 L198 182 H190Z" fill="#fff" opacity={0.45} /><rect x={188} y={190} width={54} height={30} rx={3} fill="#1C1008" opacity={0.16} /><circle cx={240} cy={188} r={4.4} fill="#FBBF24" /><rect x={196} y={138} width={38} height={18} rx={3} fill="#fff" /><path d="M202 147 H228" stroke={c} strokeWidth={5} strokeLinecap="round" /><rect x={24} y={24} width={252} height={34} rx={7} fill={c} /><path d="M32 31 H262" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${24 + i * 42} 54 h42 v28 a21 18 0 0 1 -42 0Z`} fill={i % 2 ? "#fff" : c} />)}<path d="M24 54 H276 V64 H24Z" fill="#1C1008" opacity={0.14} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${24 + i * 42} 78 v4 a21 18 0 0 0 42 0 v-4 a21 16 0 0 1 -42 0Z`} fill="#1C1008" opacity={0.12} />)}{moi && <g><circle cx={262} cy={34} r={33} fill={ROSE} /><path d="M239 20 A27 27 0 0 1 262 7" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} /><text x={262} y={43} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={25} fill="#fff">mới</text></g>}</svg>;
const Bao: React.FC<{ kg: number; side: number; c: string }> = ({ kg, side, c }) => <svg width={side} height={side} viewBox="0 0 200 200" style={{ display: "block" }}><path d="M66 34 Q100 52 134 34 L142 6 Q100 20 58 6Z" fill={c} /><path d="M66 34 Q100 52 134 34 Q194 84 186 174 Q184 200 158 200 H42 Q16 200 14 174 Q6 84 66 34Z" fill={c} /><path d="M66 36 Q100 56 134 36" fill="none" stroke="#fff" strokeWidth={9} opacity={0.7} /><path d="M40 98 Q32 140 42 176" fill="none" stroke="#fff" strokeWidth={9} opacity={0.35} strokeLinecap="round" />{side > 120 && <text x={100} y={142} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={54} fill="#fff">{kg}</text>}</svg>;

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6), t9 = s(b, 9);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        {([[4.8, "4,8", C.acc, s(b, 1), "Quán cũ"], [3, "3,0", SKY, s(b, 2), "Quán mới"]] as [number, string, string, number, string][]).map(([v, l, c, at, n], i) => <React.Fragment key={n}><Pop at={i * 5} style={{ left: 310 + i * 760, top: 150 }}><Quan c={c} size={500} moi={i === 1} /></Pop><Pop at={at} style={{ left: 310 + i * 760, top: 580, width: 500, textAlign: "center" }}><Sao v={v} size={64} /><div style={{ font: `800 100px/1.15 ${DISPLAY}`, letterSpacing: "-.04em" }}>{l}</div></Pop></React.Fragment>)}
        <Pop at={s(b, 3)} style={{ left: 885, top: 610, font: `800 150px/1 ${DISPLAY}`, color: C.acc }}>?</Pop><Note left={310} top={835} />
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Pop at={t4} style={{ left: 420, top: 140 }}><div style={{ width: 520, height: 680, background: "#44403C", borderRadius: 44, padding: 36, boxSizing: "border-box" }}><div style={{ background: "#D9F99D", borderRadius: 20, height: 190, padding: "16px 26px", boxSizing: "border-box", textAlign: "right" }}><div style={{ font: `600 34px ${FONT}`, color: "#4D7C0F" }}>(4,8 + 3,0) ÷ 2</div><Pop at={w(b, 4, "3,9")} style={{ position: "relative", font: `800 110px/1.1 ${DISPLAY}`, color: "#1A2E05" }}>3,9</Pop></div><div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 26 }}>{"789÷456×123−0,=+".split("").map((k) => <span key={k} style={{ height: 84, borderRadius: 18, background: k === "=" ? C.acc : "÷×−+".includes(k) ? "#A8A29E" : "#78716C", color: "#fff", display: "grid", placeItems: "center", font: `700 40px ${FONT}` }}>{k}</span>)}</div></div></Pop>
        <Pop at={s(b, 5)} style={{ left: 1080, top: 210 }}><Person size={460} look="glasses" shirt={EMERALD} mood="worried" /></Pop><Pop at={s(b, 5)} style={{ left: 1130, top: 710 }}><Noi c={C.bad}>Ủa, sao tệ dữ?</Noi></Pop>
      </Phase>
      <Phase from={t6} to={t9 - 2}>
        {([["Quán cũ", 500, C.acc, 200, 25, s(b, 7)], ["Quán mới", 20, SKY, 1200, 5, s(b, 8)]] as [string, number, string, number, number, number][]).map(([n, k, c, x, cols, at]) => <Pop key={n} at={at} style={{ left: x, top: 130 }}><div style={{ font: `700 50px ${FONT}` }}>{n}</div><div style={{ font: `800 120px/1.1 ${DISPLAY}`, letterSpacing: "-.05em", color: c === SKY ? "#0369A1" : C.accInk }}>{k}<span style={{ font: `600 42px ${FONT}`, letterSpacing: 0, color: C.ink3 }}> lượt chấm</span></div><div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 24px)`, columnGap: 9, rowGap: 6, marginTop: 24 }}>{Array.from({ length: k }, (_, i) => <span key={i} style={{ width: 24, height: 24, borderRadius: 14, background: c, opacity: 0 + (1 - 0) * ti(f, at + 6 + i * (n === "Quán cũ" ? 0.07 : 0.6)) }} />)}</div></Pop>)}
        <Note left={1200} top={500}>mỗi chấm một lượt</Note>
      </Phase>
      <Phase from={t9}>
        <Pop at={t9} style={{ left: 0, right: 0, top: 130, textAlign: "center", font: `800 260px/1 ${DISPLAY}`, letterSpacing: "-.06em" }}><Acc>4,73</Acc></Pop><Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 440, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={42}>máy tính không sai</Tag></Pop>
        <Pop at={s(b, 11)} style={{ left: 0, right: 0, top: 590, textAlign: "center", font: `800 88px ${DISPLAY}`, letterSpacing: "-.04em" }}><Strike at={w(b, 11, "nặng") + 6}>20 người = 500 người</Strike></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const px = (v: number) => 300 + (v - 2.8) * 600;
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t5 = s(b, 5), t7 = s(b, 7), fall = w(b, 4, "đổ"), mv = w(b, 5, "nhích"), PY = 560;
  const m = lerp(f, mv, mv + 34, 0, 1), k = m * m * (3 - 2 * m), piv = 3.9 + (4.73 - 3.9) * k;
  const drop = lerp(f, fall, fall + 14, 0, 1), ang = 10 * drop * drop * (1 - k) + (k > 0 && k < 1 ? Math.sin(f / 3) * 0.6 : 0), kê = f >= s(b, 3);
  const a1 = w(b, 1, "đặt"), a2 = w(b, 2, "đặt"), R = f >= s(b, 6);
  return (
    <>
      <Phase from={0} to={t7 - 2}>
        <Mid at={0} top={95} size={50}><Swap at={0} base={<>Cây thước <Acc>số sao</Acc></>} steps={[[s(b, 6), <>Đứng yên ở vạch <Acc>4,73</Acc></>], [t5, <>Nhích <Acc>về bên nặng</Acc></>], [t4, <>Kê chính giữa: <Acc c={C.bad}>đổ</Acc></>], [s(b, 3), <>Kê chỗ nào thì <Acc>nằm ngang</Acc>?</>]]} /></Mid>
        <div style={{ position: "absolute", left: 200, right: 200, top: PY + 172, height: 8, borderRadius: 4, background: "#D6D3D1" }} />
        <Moc tu={t4}><svg width={170} height={134} viewBox="0 0 170 134" style={{ position: "absolute", left: px(piv) - 85, top: PY + 40 }}><path d="M85 0 L166 134 H4Z" fill={R ? C.acc : "#78716C"} /></svg></Moc>
        <Khi den={t4}>{[2.87, 4.9].map((v) => <div key={v} style={{ position: "absolute", left: px(v) - 25, top: PY + 40, width: 50, height: 132, background: "#D6D3D1", borderRadius: 8 }} />)}</Khi>
        <div style={{ position: "absolute", left: 0, top: PY, width: 1920, height: 40, transform: `rotate(${ang}deg)`, transformOrigin: `${px(piv)}px 40px` }}>
          <div style={{ position: "absolute", left: px(2.8), width: 1330, height: 40, background: "#FDE68A", border: "3px solid #B45309", borderRadius: 8, boxSizing: "border-box" }} />
          {Array.from({ length: 23 }, (_, i) => 2.8 + i * 0.1).map((v, i) => { const big = Math.abs(v * 2 - Math.round(v * 2)) < 0.01; return <React.Fragment key={i}><div style={{ position: "absolute", left: px(v) - 2, top: 0, width: 4, height: big ? 26 : 14, background: "#92400E" }} />{big && f < t4 && <div style={{ position: "absolute", left: px(v) - 50, top: 48, width: 100, textAlign: "center", font: `700 36px ${FONT}`, color: "#92400E" }}>{v.toFixed(1).replace(".", ",").replace(",0", "")}</div>}</React.Fragment>; })}
          <Pop at={a1} dist={-160} style={{ left: px(4.8) - 125, top: -246 }}><Bao kg={500} side={250} c={C.acc} /></Pop><Pop at={a2} dist={-160} style={{ left: px(3) - 25, top: -48 }}><Bao kg={20} side={50} c={SKY} /></Pop>
          <Pop at={a2 + 6} style={{ left: px(3) - 70, top: -114, width: 140, textAlign: "center", font: `800 44px ${DISPLAY}`, color: "#0369A1" }}>20</Pop>
        </div>
        <Pop at={s(b, 6)} style={{ left: px(4.73) - 420, top: PY + 74, width: 320, textAlign: "right", font: `800 90px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.accInk }}>4,73</Pop>
        <Note left={200} top={800}>bao to nhỏ vẽ đúng tỷ lệ 500 : 20 · bỏ qua sức nặng cây thước</Note>
      </Phase>
      <Phase from={t7}>
        <Pop at={t7} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em" }}>Trung bình <Acc>có trọng số</Acc></Pop><Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 310, textAlign: "center", font: `600 50px ${FONT}`, color: C.ink2 }}>trọng số = mỗi bên nặng bao nhiêu</Pop>
        <Pop at={s(b, 9)} style={{ left: 610, top: 450 }}><svg width={700} height={300} viewBox="0 0 700 300"><rect x={20} y={170} width={660} height={26} rx={8} fill="#FDE68A" stroke="#B45309" strokeWidth={3} /><path d="M350 196 L410 292 H290Z" fill={C.acc} /></svg><div style={{ position: "absolute", left: 50, top: 40 }}><Bao kg={100} side={130} c={C.acc} /></div><div style={{ position: "absolute", left: 520, top: 40 }}><Bao kg={100} side={130} c={SKY} /></div></Pop>
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 770, textAlign: "center" }}><Tag size={42}>ngoài đời, hiếm khi bằng</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const t2 = s(b, 2), cell: React.CSSProperties = { display: "inline-block", textAlign: "right" };
  const row = (at: number, n: string, a: string, l: string, r: string, c: string) => <Pop at={at} style={{ position: "relative", display: "flex", alignItems: "center", height: 140, borderTop: `1px solid ${C.line}`, font: `700 56px ${DISPLAY}` }}><span style={{ width: 330, font: `700 44px ${FONT}`, color: c }}>{n}</span><span style={{ ...cell, width: 150 }}>{a}</span><span style={{ width: 90, textAlign: "center", color: C.ink3 }}>×</span><span style={{ ...cell, width: 150 }}>{l}</span><span style={{ width: 110, textAlign: "center", color: C.ink3 }}>=</span><Pop at={at + 24} style={{ position: "relative", width: 330, textAlign: "right" }}>{r} <span style={{ font: `600 36px ${FONT}`, color: C.ink3 }}>sao</span></Pop></Pop>;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Mid at={0} top={150} size={56}>Khỏi nhớ công thức</Mid>
        {([["về số gốc", "sheet", w(b, 1, "về")], ["cộng hết", "box", w(b, 1, "cộng")], ["rồi mới chia", "scissors", w(b, 1, "rồi")]] as [string, "sheet" | "box" | "scissors", number][]).map(([t, ic, at], i) => <React.Fragment key={t}><Pop at={at} style={{ left: 200 + i * 540, top: 320, width: 440 }}><Card style={{ height: 360, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, outline: i === 2 ? `6px solid ${C.acc}` : undefined }}><Icon name={ic} size={150} color={[SKY, AMBER, C.acc][i]} /><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></Card></Pop>{i < 2 && <Arrow at={at + 14} x={652 + i * 540} y={500} w={74} />}</React.Fragment>)}
      </Phase>
      <Phase from={t2}>
        <Pop at={t2} style={{ left: 330, top: 130, width: 1260 }}><Card style={{ padding: "14px 50px 24px" }}>
          <div style={{ display: "flex", height: 70, alignItems: "center", font: `600 34px ${FONT}`, color: C.ink3 }}><span style={{ width: 330 }} /><span style={{ ...cell, width: 150 }}>điểm</span><span style={{ width: 90 }} /><span style={{ ...cell, width: 150 }}>lượt</span></div>
          {row(t2 + 4, "Quán cũ", "4,8", "500", "2.400", C.accInk)}{row(s(b, 3), "Quán mới", "3,0", "20", "60", "#0369A1")}
          <Pop at={s(b, 4)} style={{ position: "relative", display: "flex", alignItems: "center", height: 140, borderTop: `5px solid ${C.ink}`, font: `800 60px ${DISPLAY}` }}><span style={{ width: 330, font: `700 44px ${FONT}` }}>Cộng</span><span style={{ width: 240 }} /><span style={{ ...cell, width: 150 }}>520</span><span style={{ width: 110 }} /><span style={{ width: 330, textAlign: "right" }}>2.460 <span style={{ font: `600 36px ${FONT}`, color: C.ink3 }}>sao</span></span></Pop>
        </Card></Pop>
        <Pop at={s(b, 5)} style={{ left: 330, top: 690, width: 1260, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em" }}>2.460 ÷ 520 = <Pop at={s(b, 6)} style={{ position: "relative", display: "inline-block" }}><Acc>4,73</Acc></Pop></Pop>
        <Note left={330} top={835}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t10 = s(b, 10), t12 = s(b, 12), nX = (v: number) => 260 + (v - 40) * 60;
  const L: [number, number, string, number, string][] = [[1000, 60, "1.000 cái", s(b, 4), C.acc], [100, 50, "100 cái", s(b, 5), SKY], [100, 40, "100 cái", s(b, 6), AMBER]];
  return (
    <>
      <Phase from={0} to={t3 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 200, textAlign: "center", font: `800 80px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Sai điểm sao: quê</Pop><Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 330, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.05em" }}>Sai giá vốn: <Acc c={C.bad}>mất tiền thật</Acc></Pop><Pop at={s(b, 2)} style={{ left: 830, top: 530 }}><Icon name="money" size={260} color={EMERALD} /></Pop></Phase>
      <Phase from={t3} to={t12 - 2}>
        <Mid at={t3} top={95} size={50}><Swap at={t3} base={<>Cùng một loại ly, <Acc>ba đợt nhập</Acc></>} steps={[[t10, <>Tính lại <Acc>theo số lượng</Acc></>]]} /></Mid>
        {L.map(([n, p, l, at, c], i) => <Pop key={i} at={at} style={{ left: 200, top: 190 + i * 140, width: 1520, height: 120 }}><div style={{ position: "absolute", left: 0, top: 6 }}><Icon name="cup" size={108} color={c} /></div><div style={{ position: "absolute", left: 140, top: 28, width: 240, font: `700 46px ${FONT}` }}>{l}</div><div style={{ position: "absolute", left: 390, top: 26, width: n * 0.8 * lerp(f, at, at + 16, 0, 1), height: 68, borderRadius: 12, background: c }} /><div style={{ position: "absolute", left: 1220, top: 22, width: 300, textAlign: "right", font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>{p}.000</div></Pop>)}
        <Phase from={s(b, 7)} to={t10 - 2}><Pop at={s(b, 7)} style={{ left: 200, top: 650, width: 940 }}><Card style={{ padding: "0 40px", height: 170, display: "flex", alignItems: "center", font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>(60 + 50 + 40) ÷ 3 = <Acc>&nbsp;50.000</Acc></Card></Pop><Pop at={s(b, 8)} style={{ left: 1180, top: 650, width: 540 }}><Card style={{ padding: "0 40px", height: 170, display: "flex", flexDirection: "column", justifyContent: "center" }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>bán 55.000</div><div style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ok }}>lời 5.000?</div></Card></Pop></Phase>
        <Phase from={t10}><Pop at={t10} style={{ left: 200, top: 650, width: 1520 }}><Card style={{ padding: "0 44px", height: 170, display: "flex", alignItems: "center", justifyContent: "space-between" }}><span style={{ font: `700 44px ${FONT}`, color: C.ink2 }}>69 triệu tiền hàng ÷ 1.200 cái</span><Pop at={w(b, 11, "57")} style={{ position: "relative", font: `800 92px ${DISPLAY}`, letterSpacing: "-.04em" }}>= <Acc>57.500</Acc></Pop></Card></Pop></Phase>
        <Note left={200} top={840}>số minh hoạ</Note>
      </Phase>
      <Phase from={t12}>
        <Mid at={t12} top={95} size={54}>Bán 55.000 là <Acc c={C.bad}>lỗ 2.500 một cái</Acc></Mid>
        <Pop at={t12} style={{ left: 0, top: 0, width: 1920 }}><div style={{ position: "absolute", left: nX(40), top: 380, width: 1400, height: 10, borderRadius: 5, background: "#D6D3D1" }} /><div style={{ position: "absolute", left: nX(55), top: 376, width: 150 * lerp(f, t12 + 14, t12 + 30, 0, 1), height: 18, background: C.bad }} />{([[50, "tưởng vốn", "50.000", C.ink3, 1], [55, "giá bán", "55.000", C.ink, 0], [57.5, "vốn thật", "57.500", C.bad, 1]] as [number, string, string, string, number][]).map(([v, t, l, c, up]) => <React.Fragment key={t}><div style={{ position: "absolute", left: nX(v) - 20, top: 365, width: 40, height: 40, borderRadius: 30, background: c }} /><div style={{ position: "absolute", left: nX(v) - 150, top: up ? 220 : 420, width: 300, textAlign: "center", color: c }}><div style={{ font: `600 38px ${FONT}` }}>{t}</div><div style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>{l}</div></div></React.Fragment>)}</Pop>
        <Pop at={s(b, 13)} style={{ left: 260, top: 590, width: 680 }}><Card style={{ padding: "0 44px", height: 210, display: "flex", flexDirection: "column", justifyContent: "center", outline: `5px solid ${C.bad}` }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>bán hết 1.200 cái</div><div style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad }}>lỗ 3 triệu</div></Card></Pop>
        <Pop at={s(b, 14)} style={{ left: 980, top: 590, width: 680 }}><Card style={{ padding: "0 44px", height: 210, display: "flex", alignItems: "center", gap: 36 }}><Icon name="doc" size={120} color={EMERALD} /><div><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>trong sổ vẫn ghi</div><div style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ok }}>lời 6 triệu</div></div></Card></Pop>
        <Note left={260} top={835}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t6 = s(b, 6), t10 = s(b, 10);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Mid at={0} top={110} size={54}><Swap at={0} base={<>Khi nào phải <Acc>nghi</Acc>?</>} steps={[[s(b, 5), <>Mấy nhóm này <Acc>có bằng cỡ không?</Acc></>], [s(b, 1), <>Trung bình của <Acc c={C.bad}>trung bình, phần trăm</Acc></>]]} /></Mid>
        {([["Điểm sao từng quán", ["4,8", "3,0"], s(b, 2), [500, 20], "lượt"], ["Tỷ lệ chốt từng kênh", ["2%", "10%"], s(b, 3), [10000, 100], "lượt xem"], ["Giá trị đơn từng tháng", ["210k", "340k"], s(b, 4), [900, 150], "đơn"]] as [string, string[], number, number[], string][]).map(([t, v, at, n, u], i) => <Pop key={t} at={at} style={{ left: 180 + i * 530, top: 230, width: 500 }}><Card style={{ height: 530, padding: "36px 36px", boxSizing: "border-box" }}><div style={{ font: `700 40px ${FONT}`, whiteSpace: "nowrap" }}>{t}</div>{v.map((x, k) => { const q = s(b, 5) + 16 + i * 5; return <div key={x} style={{ marginTop: 28 }}><div style={{ font: `800 82px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>{x}</div><div style={{ height: 24, width: 420, marginTop: 6 }}><div style={{ height: 24, borderRadius: 8, width: Math.max(4, (420 * n[k]) / Math.max(...n)) * lerp(f, q, q + 14, 0, 1), background: k ? SKY : C.acc }} /></div><div style={{ font: `600 30px ${FONT}`, color: C.ink3, height: 40, opacity: 0 + (1 - 0) * ti(f, q) }}>{n[k].toLocaleString("vi-VN")} {u}</div></div>; })}</Card></Pop>)}
        <Note left={180} top={800}>số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t10 - 2}>
        <Mid at={t6} top={110} size={54}><Swap at={t6} base={<>Có lúc <Acc>cân đều mới đúng</Acc></>} steps={[[s(b, 8), <>Khác câu hỏi, <Acc>khác cách cân</Acc></>]]} /></Mid>
        {([["Khách chấm mình mấy sao?", "mỗi khách một phiếu", "4,73", s(b, 8), C.acc], ["Các quán có đều tay không?", "mỗi quán một phiếu", "3,9", s(b, 7), SKY]] as [string, string, string, number, string][]).map(([q, h, v, at, c], i) => <Pop key={q} at={at} style={{ left: 200 + i * 780, top: 230, width: 740 }}><Card style={{ height: 480, padding: "44px 50px", boxSizing: "border-box", borderTop: `14px solid ${c}` }}><div style={{ font: `700 48px ${FONT}`, whiteSpace: "nowrap" }}>{q}</div><div style={{ display: "flex", gap: 14, marginTop: 34, height: 110, alignItems: "flex-end" }}>{i ? [0, 1].map((k) => <Quan key={k} c={k ? SKY : C.acc} size={134} />) : Array.from({ length: 5 }, (_, k) => <Person key={k} size={100} look={(["short", "bob", "bun", "glasses", "long"] as const)[k]} shirt={C.acc} mood="neutral" />)}</div><div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 34 }}><Tag size={36}>{h}</Tag><span style={{ font: `800 110px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>{v}</span></div></Card></Pop>)}
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 750, textAlign: "center", font: `700 48px ${FONT}` }}>miễn là <Acc>nói rõ</Acc></Pop>
      </Phase>
      <Phase from={t10}>
        <Mid at={t10} top={110} size={54}><Swap at={t10} base={<>Nghe đẹp, mà <Acc c={C.bad}>đang giấu</Acc></>} steps={[[s(b, 11), <>Gộp xong, <Acc>nhìn lại từng quán</Acc></>]]} /></Mid>
        {([["Quán cũ", 4.8, "4,8", C.acc, 330], ["Quán mới", 3, "3,0", SKY, 1010]] as [string, number, string, string, number][]).map(([n, v, l, c, x], i) => <Pop key={n} at={i ? w(b, 10, "giấu") : s(b, 11)} style={{ left: x, top: 240, width: 580 }}><Card style={{ height: 500, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", outline: i ? `6px solid ${C.bad}` : undefined }}><Quan c={c} size={300} moi={i === 1} /><Sao v={v} size={50} /><div style={{ font: `800 100px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: i ? C.bad : C.ink }}>{l}</div></Card></Pop>)}
        <div style={{ position: "absolute", left: lerp(f, w(b, 10, "giấu") - 4, w(b, 10, "giấu") + 12, 670, 330), top: 240, width: 580, opacity: 1 - lerp(f, s(b, 11) - 6, s(b, 11) + 4, 0, 1) }}><Card style={{ height: 500, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><Sao v={4.73} size={74} /><div style={{ font: `800 180px/1.2 ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>4,73</Acc></div></Card></div>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Studio · Metric"><div style={{ padding: "34px 44px", height: 650, boxSizing: "border-box" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 30, font: `700 46px ${FONT}` }}><span>Điểm sao =</span><span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 10 }}><Pop at={w(b, 0, "tổng")} style={{ position: "relative" }}><Tag size={40}>tổng số sao</Tag></Pop><span style={{ width: 420, height: 5, background: C.ink }} /><Pop at={w(b, 0, "chia") + 30} style={{ position: "relative" }}><Tag size={40} color="#0369A1" bg="#E0F2FE">tổng lượt chấm</Tag></Pop></span></div>
          {([["Quán cũ", "2.400", "500", "4,8", s(b, 1)], ["Quán mới", "60", "20", "3,0", s(b, 1) + 8], ["Gộp lại", "2.460", "520", "4,73", s(b, 2)]] as [string, string, string, string, number][]).map(([n, a, l, v, at], i) => <Pop key={n} at={at} style={{ position: "relative", display: "flex", alignItems: "center", height: 104, marginTop: i ? 0 : 26, borderTop: i === 2 ? `5px solid ${C.ink}` : `1px solid ${C.line}`, font: `700 46px ${FONT}` }}><span style={{ width: 400 }}>{n}</span><span style={{ width: 460, color: C.ink3 }}>{a} ÷ {l}</span><span style={{ flex: 1, textAlign: "right", font: `800 ${i === 2 ? 72 : 56}px ${DISPLAY}`, color: i === 2 ? C.accInk : C.ink }}>{v}</span></Pop>)}
          <Pop at={s(b, 3)} style={{ position: "relative", textAlign: "right", marginTop: 6, font: `700 38px ${FONT}`, color: C.ink3 }}><Strike at={s(b, 3) + 12}>(4,8 + 3,0) ÷ 2</Strike></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={835}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Mid at={t4} top={130} size={54}>Lọc trước, <Acc>tính sau</Acc></Mid>
        {([["từng lượt chấm", "db", t4 + 4], ["lọc tháng 11", "scissors", s(b, 5)], ["cộng, rồi chia", "target", w(b, 5, "tính")]] as [string, "db" | "scissors" | "target", number][]).map(([t, ic, at], i) => <React.Fragment key={t}><Pop at={at} style={{ left: 200 + i * 540, top: 300, width: 440 }}><Card style={{ height: 370, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, outline: i === 2 ? `6px solid ${C.acc}` : undefined }}><Icon name={ic} size={150} color={[SKY, AMBER, C.acc][i]} /><div style={{ font: `700 48px ${FONT}`, whiteSpace: "nowrap" }}>{t}</div></Card></Pop>{i < 2 && <Arrow at={at + 14} x={652 + i * 540} y={485} w={74} />}</React.Fragment>)}
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={120} size={54}>Bảng gốc phải có <Acc>số lượt</Acc></Mid>
        <Pop at={t6 + 6} style={{ left: 380, top: 250, width: 1160 }}><Card style={{ padding: 0, overflow: "hidden" }}>{[["quán", "điểm trung bình", "số lượt"], ["Quán cũ", "4,8", ""], ["Quán mới", "3,0", ""]].map((r, i) => <div key={i} style={{ display: "flex", height: 130, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, background: i ? undefined : "#F5F5F4", font: `700 ${i ? 50 : 40}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: 386, paddingLeft: 44, boxSizing: "border-box" }}>{i && k === 2 ? <span style={{ display: "inline-block", width: 240, height: 66, border: `4px dashed ${C.bad}`, borderRadius: 14, verticalAlign: "middle", opacity: 0 + (1 - 0) * ti(f, s(b, 7)) }} /> : v}</span>)}</div>)}</Card></Pop>
        <Pop at={w(b, 7, "không")} style={{ left: 0, right: 0, top: 710, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={48}>không ai cân giùm được</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const t1 = s(b, 1), t3 = s(b, 3);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Pop at={0} style={{ left: 260, top: 380 }}><Person size={430} look="short" shirt={SKY} mood="neutral" /></Pop><Pop at={w(b, 0, "cộng")} style={{ left: 250, top: 230 }}><Noi c={C.ink3} size={56}>(a + b) ÷ 2</Noi></Pop>
        <Pop at={w(b, 0, "hỏi")} style={{ left: 1210, top: 380 }}><Person size={430} look="bob" shirt={C.acc} mood="happy" /></Pop><Pop at={w(b, 0, "hai", ) > w(b, 0, "nhẹ") ? w(b, 0, "hai") : w(b, 0, "nhẹ") + 12} style={{ left: 860, top: 230 }}><Noi c={C.acc} size={56}>Hai bên nặng bằng nhau không?</Noi></Pop>
      </Phase>
      <Phase from={t1} to={t3 - 2}>
        <Mid at={t1} top={130} size={58}>Tối nay: tính lại <Acc>giá vốn</Acc></Mid>
        <Pop at={t1 + 6} style={{ left: 480, top: 280, width: 960 }}><Card style={{ padding: "10px 50px" }}>{["Ly giấy", "Cà phê hạt", "Sữa đặc"].map((t, i) => <Pop key={t} at={t1 + 12 + i * 7} style={{ position: "relative", display: "flex", alignItems: "center", gap: 34, height: 130, borderTop: i ? `1px solid ${C.line}` : undefined, font: `700 50px ${FONT}` }}><Icon name={(["cup", "box", "receipt"] as const)[i]} size={84} color={[C.acc, AMBER, SKY][i]} /><span style={{ flex: 1 }}>{t}</span><span style={{ width: 60, height: 60, borderRadius: 14, border: `5px solid ${C.acc}`, boxSizing: "border-box" }} /></Pop>)}</Card></Pop><Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 740, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={46}>chỗ đau nhất</Tag></Pop>
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Cây thước" },
  "02": { S: B02, tag: "Cách tính" },
  "03": { S: B03, tag: "Giá vốn" },
  "04": { S: B04, tag: "Khi nào nghi" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TRONGSO = LV.total;
export const LongTrongSo = LV.Video;
