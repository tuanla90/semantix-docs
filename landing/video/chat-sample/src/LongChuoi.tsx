import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/time-series-forecast/timings.json";
import BJ from "../../videos/time-series-forecast/beats.json";
import { Moc } from "./mem";

/* BẢN DÀI "Chuỗi thời gian" (slug time-series-forecast). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Chuỗi 24 tháng minh hoạ = TREND + SEASON + NOISE; tháng cuối 5,6 / tháng trước 5,0 / năm ngoái 5,49 tỷ.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "time-series-forecast");
([["mười hai phần trăm", "12%"], ["hai phần trăm", "2%"], ["năm phẩy bốn chín", "5,49"], ["năm phẩy sáu", "5,6"], ["sáu phẩy chín", "6,9"], ["bảy phẩy sáu", "7,6"], ["bảy phẩy ba", "7,3"], ["ba mươi", "30"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const SZ = [-0.5, -0.22, 0, 0.06, -0.06, 0.1, -0.1, 0, 0.05, 0.1, 0.15, 0.7];
const NZ = [0.05, -0.09, 0.12, -0.06, 0.03, -0.11, 0.09, 0.02, -0.1, 0.13, -0.03, -0.0425, 0.08, -0.05, -0.12, 0.1, 0.05, -0.08, 0.11, -0.07, 0.04, -0.1, -0.065, -0.0225];
const TREND = Array.from({ length: 24 }, (_, i) => 4.75 + 0.0075 * i), SEAS = TREND.map((_, i) => SZ[i % 12]);
const Y = TREND.map((t, i) => t + SEAS[i] + NZ[i]);
const path = (v: number[], x: (i: number) => number, y: (v: number) => number) => v.map((q, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(q).toFixed(1)}`).join(" ");
const Draw: React.FC<{ d: string; c: string; at: number; dur?: number; sw?: number; o?: number; dash?: string }> = ({ d, c, at, dur = 40, sw = 7, o = 1 }) => { const f = useCurrentFrame(); return <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={1} strokeDashoffset={lerp(f, at, at + dur, 1, 0)} opacity={f < at ? 0 : o} />; };

/** Cành mai nhỏ báo Tết */
const Mai: React.FC<{ size?: number }> = ({ size = 90 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={50} cy={24} rx={17} ry={23} fill="#FACC15" stroke="#EAB308" strokeWidth={2} transform={`rotate(${a} 50 50)`} />)}<circle cx={50} cy={50} r={11} fill="#F97316" />{[0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1={50} y1={50} x2={50} y2={32} stroke="#EA580C" strokeWidth={2.4} transform={`rotate(${a} 50 50)`} />)}</svg>;

/* ---------- 00. +12% ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t2 = s(b, 2), X = (i: number) => 250 + i * 61, YY = (v: number) => 640 - (v - 4.1) * 230;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 200, top: 210, width: 680 }}><Card style={{ padding: 46, height: 500, boxSizing: "border-box" }}><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>Doanh thu tháng này</div><div style={{ font: `800 170px ${DISPLAY}`, letterSpacing: "-.05em", color: "#047857" }}>+{Math.round(lerp(f, 8, w(b, 0, "12%") + 8, 0, 12))}%</div><div style={{ display: "flex", alignItems: "flex-end", gap: 26, height: 150 }}>{[5.0, 5.6].map((v, i) => <div key={v} style={{ width: 170, height: v * 26 * lerp(f, 6 + i * 8, 24 + i * 8, 0, 1), borderRadius: 14, background: i ? EMERALD : "#D6D3D1", display: "grid", placeItems: "center", font: `800 38px ${DISPLAY}`, color: i ? "#fff" : C.ink2 }}>{v.toFixed(1).replace(".", ",")} tỷ</div>)}</div></Card></Pop>
        {[["#0EA5E9", "short"], [ROSE, "long"], [AMBER, "curly"]].map(([c, l], i) => <Pop key={c} at={s(b, 1) + i * 4} style={{ left: 980 + i * 245, top: 250 }}><Person size={230} shirt={c} look={l as "short"} mood="happy" raise={i !== 1} /></Pop>)}
        <Pop at={w(b, 1, "nhập")} style={{ left: 1000, top: 560, display: "flex", gap: 16, alignItems: "center", font: `700 38px ${FONT}` }}><Icon name="box" size={96} color={AMBER} />nhập thêm hàng</Pop>
        <Pop at={w(b, 1, "thuê")} style={{ left: 1420, top: 560, display: "flex", gap: 16, alignItems: "center", font: `700 38px ${FONT}` }}><Icon name="hand" size={96} color={SKY} />thuê thêm</Pop>
        <Note left={200} top={760} />
      </Phase>
      <Phase from={t2}>
        <Pop at={t2} style={{ left: 0, top: 0 }}><svg width={1920} height={860} style={{ overflow: "visible" }}>
          <line x1={220} x2={1720} y1={700} y2={700} stroke="#D6D3D1" strokeWidth={4} />
          <Draw d={path(Y, X, YY)} c={C.acc} at={t2} dur={34} sw={8} />
          {[11, 23].map((i) => f >= s(b, i === 23 ? 3 : 4) && <g key={i}><circle cx={X(i)} cy={YY(Y[i])} r={15} fill={C.bad} stroke="#fff" strokeWidth={5} /></g>)}
          {f >= s(b, 5) && [12].map((i) => <path key={i} d={`M${X(i - 1) + 14} ${YY(Y[i - 1]) + 10} L${X(i)} ${YY(Y[i])}`} stroke={C.bad} strokeWidth={10} strokeLinecap="round" />)}
        </svg></Pop>
        <Pop at={s(b, 3)} style={{ left: X(23) - 55, top: YY(Y[23]) - 170, textAlign: "center" }}><Mai size={110} /></Pop>
        <Pop at={s(b, 4)} style={{ left: X(11) - 55, top: YY(Y[11]) - 170 }}><Mai size={110} /></Pop>
        <Pop at={s(b, 3)} style={{ left: X(23) - 130, top: 720, width: 260, textAlign: "center", font: `700 34px ${FONT}` }}>giáp Tết này</Pop>
        <Pop at={s(b, 4)} style={{ left: X(11) - 150, top: 720, width: 300, textAlign: "center", font: `700 34px ${FONT}` }}>giáp Tết trước</Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 780, textAlign: "center", font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }}>Lớn thật, hay <Acc c={C.bad}>chỉ là Tết về?</Acc></Pop>
        <Note left={240} top={140}>chuỗi số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Ba câu chuyện chồng lên nhau ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const X = (i: number) => 700 + i * 44;
  const L: [string, string, string, number[], (v: number) => number, number][] = [
    ["Xu hướng", "đang lớn hay teo?", C.acc, TREND, (v) => 235 - (v - 4.83) * 240, s(b, 1)],
    ["Mùa vụ", "tới hẹn lại lên", AMBER, SEAS, (v) => 440 - v * 95, s(b, 3)],
    ["Nhiễu", "không lặp, không có nghĩa", "#94A3B8", NZ, (v) => 660 - v * 330, s(b, 5)],
  ];
  const t8 = s(b, 8), split = f < s(b, 1) ? 0 : 1;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Mid at={0} top={130} size={50}>Một đường, <Acc>ba câu chuyện chồng nhau</Acc></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><Draw d={path(Y, (i) => 250 + i * 61, (v) => 640 - (v - 4.1) * 230)} c={C.ink} at={0} dur={30} sw={8} />
          {L.map(([t, , c, v], i) => <Draw key={t} d={path(v, (q) => 250 + q * 61, (q) => i === 0 ? 640 - (q - 4.1) * 230 : i === 1 ? 640 - (4.83 + q - 4.1) * 230 : 640 - (4.83 + q - 4.1) * 230)} c={c} at={w(b, 0, "ba") + i * 7} dur={20} sw={6} o={0.75} />)}</svg>
      </Phase>
      <Phase from={s(b, 1)} to={t8 - 2}>
        {split === 1 && L.map(([t, d, c, v, y, at], i) => (
          <Pop key={t} at={at} style={{ left: 160, top: 0, width: 1600, height: 1 }}>
            <div style={{ position: "absolute", left: 0, top: 130 + i * 218, width: 1600, height: 200, borderRadius: 26, background: "#fff", border: `2px solid ${C.line}`, boxSizing: "border-box" }} />
            <div style={{ position: "absolute", left: 44, top: 172 + i * 218, width: 480 }}><div style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em", color: c === "#94A3B8" ? C.ink2 : c === AMBER ? "#B45309" : c }}>{t}</div><div style={{ font: `600 30px ${FONT}`, color: C.ink3, marginTop: 6 }}>{d}</div></div>
            <svg width={1600} height={860} style={{ position: "absolute", left: -160, top: 0, overflow: "visible" }}><Draw d={path(v, X, y)} c={c} at={at + 6} dur={34} sw={7} />
              {i === 2 && <Moc tu={w(b, 6, "một")}><circle cx={X(9)} cy={y(NZ[9])} r={13} fill={ROSE} /></Moc>}{i === 2 && <Moc tu={w(b, 6, "hôm")}><circle cx={X(14)} cy={y(NZ[14])} r={13} fill={SKY} /></Moc>}</svg>
            {i === 1 && <><Pop at={w(b, 4, "tết")} style={{ left: X(11) - 195, top: 330 }}><Mai size={62} /></Pop><Pop at={w(b, 4, "tết")} style={{ left: X(23) - 195, top: 330 }}><Mai size={62} /></Pop></>}
          </Pop>
        ))}
        <Pop at={w(b, 6, "một")} style={{ left: X(9) - 60, top: 566 }}><Tag color="#BE123C" bg="#FFE4E6" size={24}>khách sỉ</Tag></Pop>
        <Pop at={w(b, 6, "hôm")} style={{ left: X(14) - 40, top: 722 }}><Tag color="#0369A1" bg="#E0F2FE" size={24}>hôm mưa</Tag></Pop>
        <Note left={160} top={810}>chuỗi số minh hoạ</Note>
      </Phase>
      <Phase from={t8}>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={path(Y, (i) => 250 + i * 61, (v) => 560 - (v - 4.1) * 200)} fill="none" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" opacity={lerp(f, s(b, 9), s(b, 9) + 14, 1, 0.15)} />
          {L.map(([t, , c, v], i) => { const g = lerp(f, s(b, 9), s(b, 9) + 24, 0, 1); return <path key={t} d={path(v, (q) => 250 + q * 61, (q) => (i === 0 ? 400 - (q - 4.83) * 200 : 410 - q * (i === 1 ? 130 : 240)) + g * (i - 1) * 190)} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" opacity={g} />; })}
        </svg>
        <Mid at={t8} top={110} size={48}><Swap at={t8} base={"Nhìn chung một đường: loạn xạ"} steps={[[s(b, 9), <>Tách ra, <Acc>mỗi lớp nói một chuyện</Acc></>]]} /></Mid>
      </Phase>
    </>
  );
};

/* ---------- 02. So cùng kỳ, trung bình trượt ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t7 = s(b, 7), t9 = s(b, 9);
  const MA = Y.map((_, i) => { const a = Y.slice(Math.max(0, i - 11), i + 1); return a.reduce((x, y) => x + y, 0) / a.length; });
  const Bar: React.FC<{ x: number; at: number; v: string; h: number; c: string; t: string; tet?: boolean }> = ({ x, at, v, h, c, t, tet }) => <Pop at={at} style={{ left: x, top: 230, width: 280, height: 520 }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 60, height: h * lerp(f, at, at + 18, 0, 1), borderRadius: 20, background: c }} />{tet && <div style={{ position: "absolute", left: 100, bottom: 60 + h - 110 }}><Mai size={80} /></div>}<div style={{ position: "absolute", left: 0, right: 0, bottom: 74 + h, textAlign: "center", font: `800 52px ${DISPLAY}` }}>{v}</div><div style={{ position: "absolute", left: -20, right: -20, bottom: 0, textAlign: "center", font: `700 32px ${FONT}`, whiteSpace: "nowrap" }}>{t}</div></Pop>;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Mid at={0} top={120} size={48}><Swap at={0} base={<Strike at={w(b, 0, "đừng")}>So với tháng trước</Strike>} steps={[[s(b, 1), <>So với <Acc>đúng tháng này năm ngoái</Acc></>]]} /></Mid>
        <Phase from={0} to={s(b, 1) - 2}><Bar x={640} at={0} v="5,0" h={290} c="#D6D3D1" t="tháng trước" /><Bar x={1000} at={4} v="5,6" h={325} c={EMERALD} t="tháng này" tet /></Phase>
        <Phase from={s(b, 1)}><Bar x={500} at={s(b, 3)} v="5,49 tỷ" h={318} c="#FCD34D" t="giáp Tết năm ngoái" tet /><Bar x={900} at={s(b, 2)} v="5,6 tỷ" h={325} c={EMERALD} t="giáp Tết năm nay" tet /><Pop at={s(b, 4)} style={{ left: 1290, top: 380, font: `800 170px ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>+2%</Acc></Pop></Phase>
        <Note left={200} top={820}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={t7 - 2}>
        <Pop at={s(b, 5)} style={{ left: 260, top: 280, width: 660, textAlign: "center" }}><div style={{ font: `800 220px ${DISPLAY}`, letterSpacing: "-.05em", color: C.ink3 }}>12%</div><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>so tháng trước: có Tết trong đó</div></Pop>
        <Pop at={w(b, 5, "hai")} style={{ left: 1000, top: 280, width: 660, textAlign: "center" }}><div style={{ font: `800 220px ${DISPLAY}`, letterSpacing: "-.05em", color: C.acc }}>2%</div><div style={{ font: `600 38px ${FONT}`, color: C.ink2 }}>so cùng kỳ: đã trừ Tết</div></Pop>
      </Phase>
      <Phase from={t7} to={t9 - 2}>
        <Mid at={t7} top={120} size={48}>Tết chạy theo <Acc>lịch âm</Acc></Mid>
        {([["2025", 29, "29 tháng 1"], ["2026", 48, "17 tháng 2"]] as [string, number, string][]).map(([y, d, t], i) => { const at = i ? w(b, 7, "hai") : w(b, 7, "một"), x = (q: number) => 420 + q * 20; return <Pop key={y} at={at} style={{ left: 0, top: 250 + i * 230, width: 1920, height: 200 }}><svg width={1920} height={200} style={{ overflow: "visible" }}><text x={250} y={88} style={{ font: `800 50px ${DISPLAY}` }} fill={C.ink}>{y}</text><rect x={x(0)} y={50} width={31 * 20 - 4} height={54} rx={12} fill="#E7E5E4" /><rect x={x(31)} y={50} width={28 * 20 - 4} height={54} rx={12} fill="#F5F5F4" /><text x={x(4)} y={88} style={{ font: `600 28px ${FONT}` }} fill={C.ink3}>tháng 1</text><text x={x(52)} y={88} style={{ font: `600 28px ${FONT}` }} fill={C.ink3}>tháng 2</text>
          <Moc tu={s(b, 8)}><rect x={x(d - 1 - 30 < 0 ? 0 : d - 31)} y={50} width={(d - 1 - Math.max(0, d - 31)) * 20 * lerp(f, s(b, 8), s(b, 8) + 16, 0, 1)} height={54} rx={12} fill={C.acc} opacity={0.35} /></Moc>
          <text x={x(d - 0.5)} y={148} textAnchor="middle" style={{ font: `700 30px ${FONT}` }} fill="#B45309">mùng 1: {t}</text></svg><div style={{ position: "absolute", left: x(d - 0.5) - 38, top: 38 }}><Mai size={76} /></div></Pop>; })}
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 730, textAlign: "center" }}><Tag size={40}>so theo số ngày trước Tết</Tag></Pop>
      </Phase>
      <Phase from={t9}>
        <Mid at={t9} top={120} size={48}>Trung bình trượt: <Acc>phẳng răng cưa</Acc></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={path(Y, (i) => 250 + i * 61, (v) => 700 - (v - 4.1) * 240)} fill="none" stroke="#D6D3D1" strokeWidth={6} strokeLinejoin="round" />
          {(() => { const k = Math.min(23, Math.max(11, Math.floor(lerp(f, w(b, 9, "trung"), s(b, 10) + 10, 11, 23.9)))); return <><rect x={250 + (k - 11) * 61 - 20} y={230} width={11 * 61 + 40} height={500} rx={20} fill={C.acc} opacity={0.1} /><path d={path(MA.slice(11, k + 1), (i) => 250 + (i + 11) * 61, (v) => 700 - (v - 4.1) * 240)} fill="none" stroke={C.acc} strokeWidth={11} strokeLinecap="round" /></>; })()}
        </svg>
        <Note left={250} top={780}>trung bình 12 tháng gần nhất · chuỗi số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Dự báo có khoảng ---------- */
const FC = [0, 1, 2, 3, 4, 5].map((i) => 4.75 + 0.0075 * (24 + i) + SZ[i]);
const Fan: React.FC<{ at: number; cone: number; H?: number }> = ({ at, cone }) => {
  const f = useCurrentFrame();
  const X = (i: number) => 250 + i * 78, YY = (v: number) => 660 - (v - 4.1) * 200, H12 = Y.slice(11), n = H12.length - 1;
  const g = lerp(f, cone, cone + 34, 0, 1), pts = [H12[n], ...FC], half = (i: number) => i * 0.1;
  const m = 1 + Math.floor(g * (pts.length - 1) + 0.001);
  const up = pts.slice(0, m).map((v, i) => `${X(n + i)} ${YY(v + half(i))}`), dn = pts.slice(0, m).map((v, i) => `${X(n + i)} ${YY(v - half(i))}`).reverse();
  return <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><line x1={X(n)} x2={X(n)} y1={250} y2={690} stroke="#D6D3D1" strokeWidth={4} strokeDasharray="8 10" /><text x={X(n) - 16} y={684} textAnchor="end" style={{ font: `600 28px ${FONT}` }} fill={C.ink3}>hôm nay</text>{m > 1 && <Moc tu={cone}><path d={`M${[...up, ...dn].join(" L")} Z`} fill={C.acc} opacity={0.2} /></Moc>}<Draw d={path(H12, X, YY)} c={C.ink} at={at} dur={26} sw={8} /><Moc tu={cone}><path d={path(pts.slice(0, m), (i) => X(n + i), YY)} fill="none" stroke={C.acc} strokeWidth={8} strokeDasharray="18 14" strokeLinecap="round" /></Moc></svg>;
};
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6);
  const px = (v: number) => 460 + (v - 6.5) * 770;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Mid at={0} top={120} size={50}><Swap at={0} base={"Dự báo"} steps={[[s(b, 1), <><Strike at={s(b, 1)}>Bói</Strike> &nbsp;Kéo dài <Acc>xu hướng + mùa vụ</Acc></>]]} /></Mid>
        <Fan at={0} cone={s(b, 2)} />
        <Note left={250} top={780}>chuỗi số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 0, right: 0, top: 190, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em" }}>{f >= s(b, 4) ? <Strike at={s(b, 4)}>“Tháng sau 7 tỷ”</Strike> : "“Tháng sau 7 tỷ”"}</Pop>
        <Phase from={t3} to={s(b, 4) - 2}><Pop at={w(b, 3, "chắc")} style={{ left: 0, right: 0, top: 400, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={52}>chắc tới đâu?</Tag></Pop></Phase>
        <Phase from={s(b, 4)}><svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={px(6.5)} x2={px(7.9)} y1={560} y2={560} stroke="#D6D3D1" strokeWidth={6} strokeLinecap="round" />
          <Moc tu={w(b, 4, "6,9")}><rect x={px(6.9)} y={526} width={(px(7.6) - px(6.9)) * lerp(f, w(b, 4, "6,9"), w(b, 4, "7,6"), 0, 1)} height={68} rx={34} fill={C.acc} opacity={0.3} /></Moc>
          <Moc tu={w(b, 4, "6,9")}><text x={px(6.9)} y={668} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}` }} fill={C.ink}>6,9</text></Moc>
          <Moc tu={w(b, 4, "7,6")}><text x={px(7.6)} y={668} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}` }} fill={C.ink}>7,6</text></Moc>
          {f >= w(b, 4, "7,3") && <><circle cx={px(7.3)} cy={560} r={26} fill={C.acc} stroke="#fff" strokeWidth={6} /><text x={px(7.3)} y={490} textAnchor="middle" style={{ font: `800 84px ${DISPLAY}` }} fill={C.acc}>7,3</text></>}
        </svg></Phase>
        <Note left={460} top={780}>số minh hoạ · tỷ đồng</Note>
      </Phase>
      <Phase from={t5} to={t6 - 2}><Mid at={t5} top={120} size={50}>Càng xa, <Acc>càng loe ra</Acc></Mid><Fan at={t5 - 40} cone={t5 + 4} /></Phase>
      <Phase from={t6}>
        <Mid at={t6} top={110} size={50}><Swap at={t6} base={"Giống dự báo bão"} steps={[[s(b, 8), <>Vẽ hẹp mãi mới <Acc c={C.bad}>đáng ngờ</Acc></>]]} /></Mid>
        <Pop at={t6} style={{ left: 260, top: 210 }}><svg width={1400} height={570} style={{ overflow: "visible" }}>
          <defs><clipPath id="bao"><rect width={1400} height={570} rx={30} /></clipPath></defs>
          <g clipPath="url(#bao)"><rect width={1400} height={570} fill="#BAE6FD" />{[90, 200, 310, 420, 520].map((y, i) => <path key={y} d={`M${-200 + ((f * 0.6 + i * 40) % 120)} ${y} ${Array.from({ length: 15 }, () => "q30 -14 60 0 t60 0").join(" ")}`} fill="none" stroke="#7DD3FC" strokeWidth={4} />)}
            <path d="M0 0 H330 C300 80 380 130 330 210 C290 290 230 300 260 390 C280 470 220 520 240 570 H0 Z" fill="#BBF7D0" stroke="#4ADE80" strokeWidth={5} />
            {(() => { const g = lerp(f, s(b, 7), s(b, 7) + 50, 0.08, 1), x0 = 1190, x1 = x0 - 960 * g, h = 16 + 175 * g; return <><path d={`M${x0} 300 L${x1} ${290 - h} A${h * 0.5} ${h} 0 0 0 ${x1} ${290 + h} Z`} fill="#fff" opacity={0.62} /><path d={`M${x0} 300 L${x1} 290`} stroke={C.bad} strokeWidth={6} strokeDasharray="16 12" /></>; })()}
            <g transform={`translate(1190 300) rotate(${-f * 5})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 -24 C40 -60 84 -34 92 10 C70 -14 40 -14 20 8 Z" fill={C.bad} transform={`rotate(${a})`} />)}<circle r={26} fill={C.bad} /><circle r={10} fill="#fff" /></g>
          </g></svg></Pop>
        <Pop at={s(b, 7)} style={{ left: 1200, top: 620 }}><Tag color={C.ink} bg="#fff" size={32}>ngày mai: hẹp</Tag></Pop>
        <Pop at={w(b, 7, "năm")} style={{ left: 540, top: 700 }}><Tag color={C.ink} bg="#fff" size={32}>5 ngày nữa: rộng</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Dùng khoảng để quyết ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6);
  const One: React.FC<{ x: number; at: number; up?: boolean; t: string; d: string; a: number }> = ({ x, at, up, t, d, a }) => <Pop at={at} style={{ left: x, top: 220, width: 730 }}><Card style={{ padding: "36px 40px", height: 560, boxSizing: "border-box" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 26 }}>{up ? <Icon name="serum" size={110} color={C.acc} /> : <svg width={110} height={110} viewBox="0 0 110 110"><path d="M14 74 C14 40 96 40 96 74 Z" fill="#F59E0B" /><path d="M22 58 q8 -8 14 0 M46 52 q8 -8 14 0 M70 56 q8 -8 14 0" stroke="#B45309" strokeWidth={5} fill="none" strokeLinecap="round" /><rect x={10} y={74} width={90} height={16} rx={8} fill="#FDE68A" /></svg>}<div><div style={{ font: `800 40px ${DISPLAY}` }}>{t}</div><div style={{ font: `600 30px ${FONT}`, color: C.ink3, marginTop: 4 }}>{d}</div></div></div>
    <svg width={650} height={320} style={{ marginTop: 24 }}><path d="M20 160 L620 40 V280 Z" fill={C.acc} opacity={0.16} /><path d="M20 160 H620" stroke={C.acc} strokeWidth={5} strokeDasharray="14 12" opacity={0.6} />{f >= a && <><path d={`M20 160 L${20 + 600 * lerp(f, a, a + 18, 0, 1)} ${160 + (up ? -120 : 120) * lerp(f, a, a + 18, 0, 1)}`} stroke={up ? EMERALD : C.bad} strokeWidth={11} strokeLinecap="round" /><text x={330} y={up ? 60 : 296} textAnchor="middle" style={{ font: `800 40px ${DISPLAY}` }} fill={up ? "#047857" : C.bad}>{up ? "mép trên" : "mép dưới"}</text></>}</svg></Card></Pop>;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={120} size={50}>Có khoảng rồi, <Acc>quyết thế nào?</Acc></Mid>
        <One x={200} at={s(b, 2)} up t="Để lâu không hỏng" d="hết hàng là mất khách" a={w(b, 2, "nhập")} />
        <One x={990} at={s(b, 3)} t="Mau hỏng" d="thừa là bỏ" a={w(b, 3, "nhập")} />
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        {([["Thuê dài hạn", "nhìn xu hướng", C.acc, t4, "short", SKY], ["Làm thêm mùa Tết", "nhìn mùa vụ", "#B45309", s(b, 5), "bun", ROSE]] as [string, string, string, number, "short" | "bun", string][]).map(([t, d, c, at, l, sh], i) => <Pop key={t} at={at} style={{ left: 200 + i * 790, top: 200, width: 730 }}><Card style={{ padding: 40, height: 580, boxSizing: "border-box", textAlign: "center" }}><div style={{ display: "grid", placeItems: "center" }}><Person size={260} look={l} shirt={sh} mood="happy" /></div><div style={{ font: `700 42px ${FONT}`, marginTop: 14 }}>{t}</div><svg width={500} height={100} style={{ marginTop: 10 }}>{i ? <path d="M10 80 H120 C150 80 155 16 180 16 S210 80 240 80 H350 C380 80 385 16 410 16 S440 80 470 80" fill="none" stroke={AMBER} strokeWidth={9} strokeLinecap="round" /> : <path d="M20 84 L480 20" stroke={C.acc} strokeWidth={9} strokeLinecap="round" />}</svg><div style={{ font: `800 44px ${DISPLAY}`, color: c }}>{d}</div></Card></Pop>)}
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={130} size={50}>Một cú nhảy lạ: <Swap at={t6} base={"đừng vội"} steps={[[s(b, 7), <Acc>chờ xem có lặp lại</Acc>]]} /></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 21 }, (_, i) => { const j = i === 10, h = j ? 380 : 150 + ((i * 37) % 50); const later = i > 10, k = later ? lerp(f, s(b, 7) + (i - 10) * 3, s(b, 7) + 8 + (i - 10) * 3, 0, 1) : lerp(f, t6 + i, t6 + 10 + i, 0, 1); return <rect key={i} x={270 + i * 67} y={700 - h * k} width={48} height={h * k} rx={10} fill={j ? ROSE : "#D6D3D1"} />; })}<line x1={240} x2={1690} y1={702} y2={702} stroke="#A8A29E" strokeWidth={4} /></svg>
        <Note left={270} top={760}>doanh thu theo ngày · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4);
  const day = (k: number) => Array.from({ length: 30 }, (_, i) => 60 + i * 2.6 + (i > 16 ? (i - 16) * 5 : 0) - (i > 27 ? 40 : 0) + Math.sin(i * 1.9 + k * 2) * 9 + k * 5);
  const X = (i: number) => 40 + i * 37, YY = (v: number) => 300 - v * 1.25;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 660, boxSizing: "border-box" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu 30 ngày trước Tết, so với 30 ngày trước Tết năm ngoái</UserBubble></div>
          <Pop at={s(b, 1)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "22px 30px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 34, font: `600 28px ${FONT}` }}><span style={{ color: C.acc }}>━ năm nay</span><span style={{ color: C.ink3 }}>━ năm ngoái</span><Pop at={w(b, 1, "ghi")} style={{ position: "relative", marginLeft: "auto" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>5,6 so với 5,49 tỷ · +2%</Tag></Pop></div>
            <svg width={1140} height={350} style={{ marginTop: 10 }}><line x1={30} x2={1125} y1={306} y2={306} stroke="#E7E5E4" strokeWidth={3} /><Draw d={path(day(0), X, YY)} c="#A8A29E" at={s(b, 1) + 6} dur={26} sw={6} /><Draw d={path(day(1), X, YY)} c={C.acc} at={s(b, 1) + 16} dur={30} sw={7} /><text x={40} y={342} style={{ font: `600 24px ${FONT}` }} fill={C.ink3}>30 ngày trước Tết</text><text x={1113} y={342} textAnchor="end" style={{ font: `600 24px ${FONT}` }} fill={C.ink3}>giao thừa</text></svg>
          </Pop></div></AppWindow></Pop>
        <Note left={330} top={830}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Pop at={t2} style={{ left: 460, top: 190, width: 1000 }}><AppWindow title="Dashboard" style={{ position: "relative" }}><div style={{ padding: 40, display: "flex", gap: 30 }}><Card style={{ flex: 1.3, padding: "34px 40px" }}><div style={{ font: `600 30px ${FONT}`, color: C.ink3 }}>Doanh thu trước Tết</div><div style={{ font: `800 120px ${DISPLAY}`, letterSpacing: "-.04em" }}>5,6 tỷ</div><Pop at={w(b, 2, "mốc")} style={{ position: "relative" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>▲ 2% so với cùng kỳ Tết trước</Tag></Pop></Card><Card style={{ flex: 0.7, padding: 30 }}><svg width={230} height={230}>{[0.6, 0.75, 0.68, 1].map((h, i) => <rect key={i} x={i * 58} y={230 - h * 210} width={42} height={h * 210} rx={9} fill={i === 3 ? C.acc : "#E7E5E4"} />)}</svg></Card></div></AppWindow></Pop>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 680, textAlign: "center", font: `700 46px ${FONT}` }}><Strike at={s(b, 3) + 14}>+12%, mừng hụt</Strike></Pop>
      </Phase>
      <Phase from={t4}>
        <Pop at={t4} style={{ left: 330, top: 130, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 470, boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vì sao chỉ tăng 2%?</UserBubble></div><Pop at={s(b, 5)} style={{ position: "relative", marginTop: 22, display: "flex", gap: 26 }}>{([["Theo kênh", [["Sàn", 9], ["Web", 4], ["Cửa hàng", -8]]], ["Theo mặt hàng", [["Hộp quà", 7], ["Mứt", 1], ["Bánh", -4]]]] as [string, [string, number][]][]).map(([t, r], j) => <div key={t} style={{ flex: 1, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "20px 28px" }}><div style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>{t}</div>{r.map(([n, v], i) => <div key={n} style={{ display: "flex", alignItems: "center", height: 66, font: `700 30px ${FONT}` }}><span style={{ width: 170 }}>{n}</span><div style={{ position: "relative", flex: 1, height: 30 }}><div style={{ position: "absolute", height: 30, borderRadius: 7, background: v > 0 ? EMERALD : C.bad, left: v > 0 ? "45%" : `${45 + v * 4.6}%`, width: `${Math.abs(v) * 4.6 * lerp(f, s(b, 5) + 6 + (i + j * 3) * 3, s(b, 5) + 18 + (i + j * 3) * 3, 0, 1)}%` }} /></div><span style={{ width: 80, textAlign: "right", color: v > 0 ? "#047857" : C.bad }}>{v > 0 ? "+" : "−"}{Math.abs(v)}%</span></div>)}</div>)}</Pop></div></AppWindow></Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 710, textAlign: "center", font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }}>Nhập thêm hay không: <Acc>bạn quyết</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const k = lerp(f, w(b, 1, "trừ"), w(b, 1, "trừ") + 24, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0 }}><rect x={360} y={690 - 70} width={330} height={70} rx={16} fill={C.acc} /><g transform={`translate(${k * 60} ${-k * 40}) rotate(${k * 7} 525 440)`} opacity={1 - k * 0.65}><rect x={360} y={260} width={330} height={352} rx={16} fill="#FCD34D" /></g><line x1={300} x2={750} y1={694} y2={694} stroke="#A8A29E" strokeWidth={5} /></svg>
        <Pop at={4} style={{ left: 470 + k * 60, top: 360 - k * 40 }}><Mai size={110} /></Pop>
        <Pop at={0} style={{ left: 880, top: 250, font: `800 140px ${DISPLAY}`, letterSpacing: "-.05em", color: C.ink3 }}>+12%</Pop>
        <Pop at={s(b, 1)} style={{ left: 880, top: 430, font: `700 52px ${FONT}` }}>trừ mùa vụ đi, còn lại…</Pop>
        <Pop at={s(b, 2)} style={{ left: 880, top: 520, font: `800 170px ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>+2%</Acc></Pop>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Ba lớp" },
  "02": { S: B02, tag: "Trừ mùa vụ" },
  "03": { S: B03, tag: "Dự báo có khoảng" },
  "04": { S: B04, tag: "Dùng để quyết" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_CHUOI = LV.total;
export const LongChuoi = LV.Video;
