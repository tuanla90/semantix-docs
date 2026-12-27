import React from "react";
import { interpolateColors, useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing,
} from "./longkit";
import { Person, nhac } from "./illus";
import { DAT0, TO, Chu, Dau0, Ng, Dong, ToTien } from "./canh";
import { Roi, Bong, Dau, Lup, Dat, ThungRac, CanDia, Cua, Bien } from "./vat";
import TJ from "../../videos/rfm-nang-cao/timings.json";
import BJ from "../../videos/rfm-nang-cao/beats.json";
import { ti, Khi } from "./mem";

/* BẢN DÀI "RFM nâng cao: con dao cắt trúng đâu, ra điểm đó" (slug rfm-nang-cao). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. 1.000 khách = 620 / 180 / 200, 5 khúc x 200 người. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "rfm-nang-cao");
([["một nghìn", "1.000"], ["Sáu trăm hai mươi", "620"], ["hai trăm người", "200 người"], ["Một trăm khách", "100 khách"], ["Bảy mươi tám", "78"], ["Mười hai", "12"], ["mười triệu", "10 triệu"], ["bốn triệu", "4 triệu"], ["hai trăm nghìn", "200 nghìn"], ["một triệu hai", "1,2 triệu"], ["Chín trăm", "900"], ["chín trăm", "900"], ["Một trăm tám mươi", "180"], ["một trăm tám mươi", "180"], ["chín triệu rưỡi", "9,5 triệu"], ["một tỷ", "1 tỷ"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/** vật rất to dâng lên từ mặt đất, không nảy */
const Len: React.FC<{ at: number; x: number; y: number; w: number; h: number; children: React.ReactNode }> = ({ at, x, y, w: W, h: H, children }) => { const f = useCurrentFrame(), k = muot(f, at - 1, at + 19, 0, 1); return <div style={{ position: "absolute", left: x, top: y, width: W, height: H, transform: `scaleY(${0.72 + 0.28 * k})`, transformOrigin: "50% 100%", opacity: muot(f, at - 1, at + 13, 0, 1) }}>{children}</div>; };

const pha2 = (k: number, a: string, z: string) => interpolateColors(Math.min(1, Math.max(0, k)), [0, 1], [a, z]);
const MOT = "#64748B", HAI = SKY, BA = C.acc, LK = ["short", "bob", "long", "glasses", "bun", "curly"] as const, AO = ["#0F766E", "#6366F1", AMBER, EMERALD, C.acc, "#EC4899"];
type VB = { size?: number; c?: string };
/** túi mua hàng */
const TuiGiay: React.FC<VB> = ({ size = 160, c = AMBER }) => <svg width={size} height={size * 1.2} viewBox="0 0 160 192" style={{ display: "block", overflow: "visible" }}><path d="M50 60 V36 Q50 8 80 8 Q110 8 110 36 V60" fill="none" stroke="#8A5527" strokeWidth={9} strokeLinecap="round" /><path d="M10 48 H150 L158 182 Q158 190 150 190 H10 Q2 190 2 182Z" fill={c} /><path d="M118 48 H150 L158 182 Q158 190 150 190 H124 Q132 110 118 48Z" fill="#1C1008" opacity={0.16} /><path d="M10 48 H150 L151 62 H9Z" fill="#fff" opacity={0.35} /><path d="M24 80 L20 168" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.45} /><path d="M80 150 Q48 128 50 108 Q56 92 72 98 Q78 100 80 108 Q82 100 88 98 Q104 92 110 108 Q112 128 80 150Z" fill="#fff" opacity={0.85} /></svg>;
/** dao phay: cán ở trên, lưỡi ở đáy khung 150x340 */
const Phay: React.FC<{ h?: number }> = ({ h = 340 }) => <svg width={(h * 150) / 340} height={h} viewBox="0 0 150 340" style={{ display: "block", overflow: "visible" }}><rect x={56} y={0} width={38} height={136} rx={15} fill="#7C2D12" /><path d="M78 0 H79 a15 15 0 0 1 15 15 V136 H78Z" fill="#1C1008" opacity={0.25} /><circle cx={75} cy={34} r={6} fill="#FCD34D" /><circle cx={75} cy={96} r={6} fill="#FCD34D" /><path d="M8 134 Q8 122 20 122 H130 Q142 122 142 134 V322 Q75 346 8 322Z" fill="#CBD5E1" /><path d="M96 122 H130 Q142 122 142 134 V322 Q120 331 96 334Z" fill="#1C1008" opacity={0.13} /><path d="M8 296 Q75 318 142 296 V322 Q75 346 8 322Z" fill="#F8FAFC" /><path d="M26 142 V276" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.75} /></svg>;
/** bảng điểm cầm tay: đĩa tròn trên cán, cán đi qua giữa khung */
const BangDiem: React.FC<{ d: number; c: string; h?: number }> = ({ d, c, h = 420 }) => <svg width={200} height={h} viewBox={`0 0 200 ${h}`} style={{ display: "block", overflow: "visible" }}><rect x={90} y={150} width={20} height={h - 150} rx={8} fill="#B7793C" /><rect x={101} y={150} width={9} height={h - 150} rx={4} fill="#1C1008" opacity={0.2} /><circle cx={100} cy={102} r={100} fill={c} /><path d="M100 2 A100 100 0 0 1 100 202 A130 130 0 0 0 100 2Z" fill="#1C1008" opacity={0.14} /><circle cx={100} cy={102} r={78} fill="#fff" /><text x={100} y={132} textAnchor="middle" style={{ font: `800 108px ${DISPLAY}`, letterSpacing: "-.04em" }} fill={c}>{d}</text><text x={100} y={162} textAnchor="middle" style={{ font: `800 27px ${DISPLAY}` }} fill={c}>điểm</text></svg>;
/** một người nhỏ, chân ở (0,0) */
const Nho: React.FC<{ x: number; y: number; k?: number; c: string; o?: number }> = ({ x, y, k = 1, c, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`} fill={c} opacity={o}><circle cy={-38} r={10.5} /><path d="M-19 0 C-19 -19 -12 -25 0 -25 C12 -25 19 -19 19 0Z" /></g>;
const BanNho: React.FC<{ x: number; y: number; w: number; day?: number }> = ({ x, y, w: W, day = DAT0 }) => <div style={{ position: "absolute", left: x, top: y, width: W, height: day - y, background: "#B7793C", borderRadius: "12px 12px 0 0", boxShadow: "inset 0 14px 0 rgba(255,255,255,.25), inset -30px 0 0 rgba(28,16,8,.12)" }} />;

/* ---------- 00. Hai khách mua y như nhau, điểm lại khác ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t3 = s(b, 3), t4 = s(b, 4), t7 = s(b, 7), t8 = s(b, 8), thoi = w(b, 3, "còn"), mo = muot(f, t4 + 10, t4 + 34, 0, 1), a1 = s(b, 1), a2 = s(b, 2);
  const khach = (t: string, x: number, y: number) => <Chu at={4} x={x} y={y} w={300} size={52} c="#fff">{t}</Chu>;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Hai <Acc>khách hàng</Acc></>} steps={[[thoi, <>…còn chị Lan <Acc c={C.bad}>thì thôi</Acc></>], [t3, <>Shop gọi chăm <Acc c="#BE123C">chị Hoa</Acc></>], [a2, <>Chị Hoa, <Acc c="#BE123C">3 điểm</Acc></>], [a1, <>Chị Lan, <Acc c="#0369A1">1 điểm</Acc></>]]} />
        {([[90, "bob", SKY, 1, a1, "Lan"], [1170, "long", ROSE, 3, a2, "Hoa"]] as const).map(([x, l, c, d, a, t], i) => <div key={t} style={{ position: "absolute", inset: 0, opacity: i ? 1 : 1 - 0.55 * ti(f, thoi + 4, 14) }}>
          <div style={{ position: "absolute", left: x + 368, top: 292, transform: `translateY(${(1 - swing(f, a, 12, 130)) * 330}px)`, opacity: ti(f, a, 5) }}><BangDiem d={d} c={i ? "#BE123C" : "#0369A1"} h={470} /></div>
          <Ng at={i * 5} x={x} size={400} shirt={c} look={l} mood="neutral" moc={i ? [[t3 + 10, "happy"]] : [[thoi + 4, "worried"]]} cam={muot(f, a - 10, a + 2, 0, 1)} />{khach(`chị ${t}`, x + 200, 760)}</div>)}
        <Ng at={t3} x={700} size={330} shirt="#0F766E" look="glasses" mood="happy" goi={nhac(f, t3 + 4)} z={2} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t3 + 14) * (1 - ti(f, thoi + 26)) }}>{[0, 1, 2].map((i) => { const u = ((f + i * 14) % 42) / 42; return <path key={i} d="M0 -34 Q30 0 0 34" transform={`translate(${1030 + u * 210} 640) scale(${0.8 + u * 0.7})`} fill="none" stroke={EMERALD} strokeWidth={11} strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />; })}</svg>
        <Note top={862} />
      </Phase>
      {/* sổ lò xo lật bìa */}
      <Phase from={t4} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Mở sổ <Acc>ra coi</Acc></>} steps={[[s(b, 6), <>Chị Hoa: <Acc c="#BE123C">cũng 1 lần</Acc></>], [s(b, 5), <>Chị Lan: <Acc c="#0369A1">đúng 1 lần</Acc></>]]} />
        <Ng at={t4} x={90} size={420} shirt={SKY} look="bob" mood="neutral" /><Ng at={t4 + 3} x={1400} size={420} shirt={ROSE} look="long" mood="neutral" />{khach("chị Lan", 300, 756)}{khach("chị Hoa", 1610, 756)}
        <Len at={t4} x={540} y={250} w={830} h={DAT0 - 250}><div style={{ position: "absolute", inset: 0, borderRadius: 24, background: "#FFFDF6", border: "6px solid #D9C8A8", boxSizing: "border-box" }} /><div style={{ position: "absolute", left: 40, right: 40, top: 306, height: 6, background: "#E9DFCB" }} />
          {([["Lan", SKY, s(b, 5), 46, "#0369A1"], ["Hoa", ROSE, s(b, 6), 330, "#BE123C"]] as const).map(([t, c, a, y, m]) => <React.Fragment key={t}><Chu at={t === "Lan" ? t4 + 29 : t4 + 20} x={60} y={y + 76} w={260} size={84} c={m} trai>{t}</Chu><Pop at={a} kieu="moc" style={{ left: 320, top: y }}><TuiGiay size={190} c={c} /></Pop><Chu at={a + 8} x={650} y={y + 58} w={280} size={104} c={m}>1 lần</Chu></React.Fragment>)}
          <div style={{ position: "absolute", left: 0, top: 0, width: 830, height: DAT0 - 250, borderRadius: 24, background: "#7C2D12", boxShadow: "inset 0 -20px 0 rgba(28,16,8,.2)", transform: `scaleY(${Math.max(0, 1 - mo)})`, transformOrigin: "50% 0", opacity: 1 - muot(mo, 0.9, 1, 0, 1) }}><div style={{ position: "absolute", left: 130, right: 130, top: 190, height: 190, borderRadius: 18, background: "#FEF3C7", textAlign: "center", ...TO(100, "#7C2D12"), lineHeight: "180px" }}>sổ khách</div></div>
          {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: 60 + i * 86, top: -18, width: 18, height: 50, borderRadius: 9, background: "linear-gradient(90deg,#CBD5E1,#64748B)" }} />)}</Len>
        <Note top={862} />
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Mua <Acc c="#047857">y như nhau</Acc></>} steps={[[t8, <>2 điểm chênh, <Acc c={C.bad}>ở đâu ra?</Acc></>]]} />
        <Pop at={t7} kieu="moc" style={{ left: 440, top: DAT0 - 522, width: 1040, height: 522 }}><CanDia w={1040} nghieng={Math.sin((f - t7) / 6) * 0.35 * Math.max(0, 1 - (f - t7) / 46)} trai={<TuiGiay size={170} c={SKY} />} phai={<TuiGiay size={170} c={ROSE} />} /></Pop>
        <Ng at={t7} x={60} size={370} shirt={SKY} look="bob" mood="neutral" moc={[[t8, "worried"]]} /><Ng at={t7 + 3} x={1490} size={370} shirt={ROSE} look="long" mood="neutral" />
        <Bong at={t8} x={130} y={270} size={72} c="#0369A1">1 điểm</Bong><Bong at={t8 + 5} x={1480} y={270} size={72} c="#BE123C" duoi="phai">3 điểm</Bong>
        <Pop at={w(b, 8, "đâu")} kieu="xoay" style={{ left: 845, top: 420, zIndex: 5 }}><div style={{ width: 230, height: 230, boxSizing: "border-box", borderRadius: 120, background: "#fff", border: `12px solid ${C.bad}`, textAlign: "center", ...TO(170, C.bad), lineHeight: "200px" }}>?</div></Pop>
        <Note top={862} />
      </Phase>
    </>
  );
};

/* ---------- 01. Thớt và dao: xếp hàng, cắt năm khúc ---------- */
/** 100 người (mỗi hình 10 khách) trên thớt gồm năm khúc, xếp theo cột; ho = độ hở giữa các khúc */
const OX = 78, OY = 82, TX = 112, TY = 296;
const Thot: React.FC<{ at: number; ho: number; mau: (i: number) => string; xam?: (g: number) => number }> = ({ at, ho, mau, xam = () => 0 }) => { const f = useCurrentFrame(), W = OX * 4; return <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, at) }}>{[0, 1, 2, 3, 4].map((g) => { const x = TX + 64 + g * W + (g - 2) * 34 * ho; return <g key={g} transform={`translate(${x} ${TY})`}><path d={`M${g ? 0 : 26} 0 H${W - (g === 4 ? 26 : 0)} ${g === 4 ? "a26 26 0 0 1 26 26" : ""} V${OY * 5 + 18 - (g === 4 ? 26 : 0)} ${g === 4 ? "a26 26 0 0 1 -26 26" : ""} H${g ? 0 : 26} ${g ? "" : "a26 26 0 0 1 -26 -26"} V${g ? 0 : 26} ${g ? "" : "a26 26 0 0 1 26 -26"}Z`} fill="#F0D3A4" /><path d={`M0 ${OY * 5 - 4} H${W} V${OY * 5 + 4} H0Z`} fill="#B7793C" opacity={0.35} /><path d={`M${g ? 0 : 20} 90 H${W} M0 236 H${W - 16} M${g ? 0 : 16} 350 H${W}`} stroke="#B7793C" strokeWidth={4} opacity={0.22} /><rect width={W} height={OY * 5 + 18} rx={g === 0 || g === 4 ? 26 : 0} fill={C.bad} opacity={xam(g) * 0.16} />{Array.from({ length: 20 }, (_, j) => { const i = g * 20 + j, k = muot(f, at + i * 0.35, at + 9 + i * 0.35, 0, 1); return <Nho key={j} x={OX * (Math.floor(j / 5) + 0.5)} y={16 + OY * ((j % 5) + 0.78)} k={1.42 * k} c={mau(i)} />; })}</g>; })}</svg>; };
const xKhuc = (g: number, ho: number) => TX + 64 + (g + 0.5) * OX * 4 + (g - 2) * 34 * ho;
/** dao chặt lần lượt các mốc: mỗi nhát hạ xuống rồi nhấc lên */
const NhatDao: React.FC<{ nhat: [number, number][]; y0: number; y1: number; h?: number; d?: number }> = ({ nhat, y0, y1, h = 300, d = 12 }) => { const f = useCurrentFrame(), a = nhat[0][0], z = nhat[nhat.length - 1][0]; if (f < a - 14 || f > z + 26) return null; let x = nhat[0][1], y = y0; nhat.forEach(([t, tx], i) => { if (i) x += (tx - nhat[i - 1][1]) * muot(f, nhat[i - 1][0] + d * 0.4, t - d * 0.3, 0, 1); y += (y1 - y0) * (muot(f, t - d * 0.4, t, 0, 1) - muot(f, t + 1, t + d * 0.6, 0, 1)); }); return <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, a - 14, 8) * (1 - ti(f, z + 14, 11)), transform: `translate(${x - (h * 75) / 340}px, ${y}px)` }}><Phay h={h} /></div>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t10 = s(b, 10), t11 = s(b, 11), cat = w(b, 2, "cắt"), cham = w(b, 2, "chấm");
  const ho = muot(f, cat, cat + 34, 0, 1) - muot(f, t4 - 4, t4 + 12, 0, 1) + muot(f, t6, t6 + 30, 0, 1), diem = (g: number) => ti(f, cham + g * 4) * (1 - ti(f, t4 - 4)) + ti(f, t6 + 30 + g * 3);
  const mau = (i: number) => pha2(ti(f, t5 + i * 0.25), "#A8703A", i < 62 ? MOT : i < 80 ? HAI : BA);
  const nhat2 = w(b, 11, "cắt"), g1 = muot(f, nhat2 - 8, nhat2 + 4, 0, 1), g2 = muot(f, nhat2 + 12, nhat2 + 24, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Cách chấm này: <Acc>RFM</Acc></>} steps={[[w(b, 1, "chi"), <>M: <Acc c="#047857">chi bao nhiêu?</Acc></>], [w(b, 1, "mấy") - 6, <>F: <Acc c="#B45309">mua mấy lần?</Acc></>], [w(b, 1, "mua"), <>R: <Acc c="#0369A1">mua gần đây không?</Acc></>], [s(b, 1), <>Chỉ <Acc>ba câu hỏi</Acc></>]]} />
        {([["R", SKY, "gần đây", w(b, 1, "mua")], ["F", AMBER, "mấy lần", w(b, 1, "mấy") - 6], ["M", EMERALD, "bao nhiêu", w(b, 1, "chi")]] as const).map(([t, c, l, a], i) => <React.Fragment key={t}><Pop at={i * 5} kieu="moc" style={{ left: 140 + i * 570, top: DAT0 - 330, width: 500, height: 330 }}><div style={{ height: 330, borderRadius: "28px 28px 0 0", background: c, boxShadow: "inset 0 16px 0 rgba(255,255,255,.28), inset -44px 0 0 rgba(28,16,8,.13)", textAlign: "center" }}><div style={{ ...TO(230, "#fff"), lineHeight: "242px" }}>{t}</div><div style={{ ...TO(62, "#fff"), lineHeight: "60px", opacity: ti(f, a) }}>{l}</div></div></Pop>
          {i === 0 ? <Pop at={a} kieu="moc" style={{ left: 260, top: 232, width: 260, height: 274 }}><div style={{ height: 274, borderRadius: 24, background: "#fff", boxShadow: "0 12px 26px -12px rgba(0,0,0,.4)", overflow: "hidden", textAlign: "center" }}><div style={{ height: 78, background: C.bad, ...TO(46, "#fff"), lineHeight: "76px" }}>hôm qua</div><div style={{ ...TO(150), lineHeight: "186px" }}>26</div></div></Pop>
            : i === 1 ? [0, 1, 2].map((j) => <Pop key={j} at={a + j * 6} kieu="moc" style={{ left: 720 + j * 162, top: 506 - 188 }}><TuiGiay size={156} c={[ROSE, C.acc, SKY][j]} /></Pop>)
            : [0, 1, 2, 3, 4].map((j) => <Roi key={j} at={a + j * 4} x={1382 + (j % 2) * 14} y={506 - 52 * (j + 1)} cao={60}><ToTien w={300} /></Roi>)}</React.Fragment>)}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t10 - 2}>
        <Dau0 at={t2} size={84} base={<>Xếp khách <Acc>thành hàng</Acc></>} steps={[[s(b, 9), <>Khúc ba, <Acc c={C.bad}>cũng vậy luôn</Acc></>], [s(b, 8), <>Khúc hai, <Acc c={C.bad}>cũng vậy</Acc></>], [t7, <>Khúc một, <Acc c={C.bad}>toàn mua 1 lần</Acc></>], [t6, <>Mỗi khúc <Acc>200 người</Acc></>], [t5, <><Acc c="#475569">620 người</Acc> chỉ mua một lần</>], [t4, <>Thử với <Acc>1.000 khách</Acc></>], [t3, <>Nghe <Acc c="#047857">hợp lý</Acc></>], [cham, <>Chấm từ <Acc>1 tới 5 điểm</Acc></>], [cat - 4, <>Cắt <Acc>năm khúc bằng nhau</Acc></>]]} />
        <Thot at={t2} ho={ho} mau={mau} xam={(g) => (g < 3 ? ti(f, s(b, 7 + g)) : 0)} />
        <NhatDao nhat={[0, 1, 2, 3].map((g) => [cat + g * 11, xKhuc(g, 1) + OX * 2 + 17] as [number, number])} y0={214} y1={420} />
        <NhatDao nhat={[0, 1, 2, 3].map((g) => [t6 + 2 + g * 10, xKhuc(g, 1) + OX * 2 + 17] as [number, number])} y0={214} y1={420} />
        {[0, 1, 2, 3, 4].map((g) => { const x = xKhuc(g, ho); return <div key={g} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${x}px)` }}><div style={{ position: "absolute", left: -48, top: 740, width: 96, height: 96, borderRadius: 60, background: g < 3 ? pha2(ti(f, s(b, 7 + g)), AMBER, C.bad) : AMBER, boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(64, "#fff"), lineHeight: "90px", opacity: diem(g) * (g < 3 ? 1 - ti(f, s(b, 7 + g), 12) : 1), transform: `scale(${0.7 + 0.3 * diem(g)})` }}>{g + 1}</div>
          {g < 3 && <Pop at={s(b, 7 + g)} kieu="moc" style={{ left: -146, top: 744, width: 292, height: 90 }}><div style={{ height: 90, borderRadius: 22, background: C.bad, boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(54, "#fff"), lineHeight: "82px" }}>{g + 1}: mua 1 lần</div></Pop>}</div>; })}
        <Khi den={t4 + 4} style={{ zIndex: 6 }}><Dau at={t3} x={690} y={430} size={120} c={C.ok} goc={-8}>HỢP LÝ</Dau></Khi>
        <div style={{ position: "absolute", left: 180, top: 746, display: "flex", gap: 60, opacity: ti(f, t5 + 8) * (1 - ti(f, t6 + 18)) }}>{[[MOT, "mua 1 lần"], [HAI, "2 lần"], [BA, "3 lần trở lên"]].map(([c, t]) => <span key={t} style={{ display: "flex", alignItems: "center", gap: 18, ...TO(56, c) }}><svg width={62} height={76} viewBox="-20 -50 40 50"><Nho x={0} y={0} c={c} /></svg>{t}</span>)}</div>
        <Note top={862}>mỗi hình 10 khách · số minh hoạ</Note>
      </Phase>
      <Phase from={t10}>
        <Dau0 at={t10} size={84} base={<>Chỉ khác <Acc>chỗ đứng trong hàng</Acc></>} steps={[[w(b, 11, "thì"), <>…ra <Acc c={C.bad}>điểm đó</Acc></>], [t11, <>Dao cắt <Acc c={C.bad}>trúng đâu</Acc>…</>]]} />
        {[[0, 2, 0], [2, 2, 1], [4, 2, 2]].map(([tu, n, g]) => { const dx = [-60 * g1, 60 * g1 - 60 * g2, 60 * g2][g], X = 180 + tu * 260 + dx; return <div key={g} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${X}px)` }}>
          <div style={{ position: "absolute", left: 0, top: 706, width: n * 260, height: 38, borderRadius: g === 0 ? "14px 0 0 14px" : g === 2 ? "0 14px 14px 0" : 0, background: "#B7793C", boxShadow: "inset 0 10px 0 rgba(255,255,255,.25), inset 0 -10px 0 rgba(28,16,8,.16)", opacity: ti(f, t10) }} />
          {Array.from({ length: n }, (_, j) => { const i = tu + j, lan = i === 1, hoa = i === 4; return <React.Fragment key={i}><Ng at={t10 + i * 2} x={j * 260 - 14} y={706 - 288} size={288} shirt={lan ? SKY : hoa ? ROSE : "#A8A29E"} look={lan ? "bob" : hoa ? "long" : LK[[0, 0, 3, 4, 5, 0, 3][i]]} mood="neutral" moc={lan ? [[nhat2 + 34, "worried"]] : hoa ? [[nhat2 + 34, "happy"]] : []} />{(lan || hoa) && <Chu at={w(b, 10, lan ? "Lan" : "Hoa")} x={j * 260 + (lan ? 106 : 130)} y={330} w={300} size={72} c={lan ? "#0369A1" : "#BE123C"}>{lan ? "chị Lan" : "chị Hoa"}</Chu>}</React.Fragment>; })}
          <Pop at={nhat2 + 34 + g * 4} kieu="moc" style={{ left: n * 130 - 130, top: 752, width: 260, height: 84 }}><div style={{ height: 84, borderRadius: 22, background: AMBER, boxShadow: "inset 0 -10px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(58, "#fff"), lineHeight: "76px" }}>{g + 1} điểm</div></Pop></div>; })}
        <NhatDao nhat={[[nhat2, 180 + 520], [nhat2 + 20, 180 + 1040]]} y0={220} y1={424} h={320} d={18} />
        <Note top={862} />
      </Phase>
    </>
  );
};

/* ---------- 02. Nhìn hàng trước, một con sông, rồi cột cây số ---------- */
/** cột cây số: đầu đỏ ghi điểm, thân trắng ghi mốc */
const CotSo: React.FC<{ d: number; t: string; c?: string }> = ({ d, t, c = C.bad }) => <svg width={236} height={400} viewBox="0 0 236 400" style={{ display: "block", overflow: "visible" }}><ellipse cx={118} cy={396} rx={122} ry={8} fill="#1C1008" opacity={0.16} /><path d="M10 118 A108 112 0 0 1 226 118 V396 H10Z" fill="#fff" stroke="#D6D3D1" strokeWidth={5} /><path d="M10 118 A108 112 0 0 1 226 118 V172 H10Z" fill={c} /><path d="M160 14 A108 112 0 0 1 226 118 V396 H178 Q196 180 160 14Z" fill="#1C1008" opacity={0.11} /><path d="M34 108 Q42 56 84 36" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.5} /><text x={118} y={142} textAnchor="middle" style={{ font: `800 104px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">{d}</text><text x={118} y={284} textAnchor="middle" style={{ font: `800 ${t.length > 3 ? 74 : 96}px ${DISPLAY}`, letterSpacing: "-.05em" }} fill={C.ink}>{t}</text><text x={118} y={350} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}` }} fill="#78716C">lần</text></svg>;
const VuongMien: React.FC<VB> = ({ size = 160 }) => <svg width={size} height={size * 0.68} viewBox="0 0 160 109" style={{ display: "block", overflow: "visible" }}><path d="M14 92 L4 26 L46 56 L80 8 L114 56 L156 26 L146 92Z" fill="#FBBF24" /><path d="M80 8 L114 56 L156 26 L146 92 H100Z" fill="#D97706" opacity={0.4} /><rect x={12} y={84} width={136} height={22} rx={8} fill="#D97706" />{[[4, 24, ROSE], [80, 8, SKY], [156, 24, EMERALD]].map(([x, y, c]) => <circle key={x} cx={x as number} cy={y as number} r={10} fill={c as string} />)}</svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t6 = s(b, 6), t7 = s(b, 7), nhin = w(b, 1, "nhìn"), t10 = s(b, 10), cat = w(b, 2, "tách");
  const doi = muot(f, t1 + 6, t1 + 20, 0, 1), song = muot(f, cat - 4, cat + 22, 0, 1), lac = Math.sin((f - nhin) / 13) * 9 * ti(f, nhin, 14);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Sửa <Acc>sao?</Acc></>} steps={[[nhin, <>…nhìn cái hàng <Acc>một cái đã</Acc></>], [t1, <><Acc c={C.bad}>Khoan cắt!</Acc></>]]} />
        <div style={{ position: "absolute", left: 615 - 75 * 1.12, top: 629 - 66 * 1.12, zIndex: 1, opacity: ti(f, 5) * (1 - doi), transform: `rotate(${180 + 8 * Math.sin(f / 8) + doi * 70}deg)`, transformOrigin: `${75 * 1.12}px ${66 * 1.12}px` }}><Phay h={381} /></div>
        <div style={{ position: "absolute", left: 615 - 75, top: 629 - 365, zIndex: 1, opacity: doi, transform: `rotate(${lac - 4}deg)`, transformOrigin: "75px 365px" }}><div style={{ transform: "scaleX(-1)" }}><Lup size={440} /></div></div>
        <Ng at={0} x={100} size={440} shirt="#0F766E" look="glasses" mood="neutral" moc={[[nhin + 16, "happy"]]} cam={1} z={2} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 100 }, (_, i) => { const c = Math.floor(i / 7), r = i % 7, k = muot(f, i * 0.2, 9 + i * 0.2, 0, 1), so = ti(f, nhin + 4 + c * 2.4); return <Nho key={i} x={818 + c * 68} y={DAT0 - 6 - (6 - r) * 86} k={1.42 * k} c={pha2(so, "#C4BDB6", i < 62 ? MOT : i < 80 ? HAI : BA)} />; })}</svg>
        <Note top={862}>mỗi hình 10 khách · số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dau0 at={t2} size={84} base={<>Lát cắt <Acc>đầu tiên</Acc></>} steps={[[t3, <>Ranh giới <Acc c={C.bad}>quan trọng nhất</Acc></>], [w(b, 2, "tách"), <>Có <Acc>quay lại</Acc> không?</>]]} />
        <div style={{ position: "absolute", left: 100, top: 215, width: 1720, height: 630, borderRadius: 34, overflow: "hidden", background: "#D1EBC9", opacity: ti(f, t2) }}><svg width={1720} height={630}>{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${(i * 197) % 1700} ${40 + (i * 113) % 560} q5 -14 9 0 q5 -18 10 0`} stroke="#7DBB74" strokeWidth={5} fill="none" strokeLinecap="round" />)}<g transform={`translate(1080 0) scale(${song} 1)`}>{[[96, "#CBB28A"], [78, "#38BDF8"]].map(([r, c]) => <path key={c} d={`M${-r} -10 Q${-(r as number) - 34} 160 ${-r} 315 T${-r} 640 H${r} Q${(r as number) + 34} 470 ${r} 315 T${r} -10Z`} fill={c as string} />)}{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-46 + (i % 2) * 34} ${((i * 96 + f * 2.6) % 680) - 30} q14 -12 28 0 t28 0`} stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.7} />)}</g></svg></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 100 }, (_, i) => { const mot = i < 62, j = mot ? i : i - 62, x0 = 236 + (i % 20) * 76, y0 = 460 + Math.floor(i / 20) * 86, x1 = mot ? 168 + (j % 13) * 67 : 1366 + (j % 8) * 57, y1 = 452 + Math.floor(j / (mot ? 13 : 8)) * 90, k = muot(f, cat - 6 + (i % 9), cat + 20 + (i % 9), 0, 1); return <Nho key={i} x={x0 + (x1 - x0) * k} y={y0 + (y1 - y0) * k - Math.abs(Math.sin(k * Math.PI * 4)) * 9} k={1.36 * muot(f, t2 + i * 0.15, t2 + 8 + i * 0.15, 0, 1)} c={mot ? MOT : i < 80 ? HAI : BA} />; })}</svg>
        {([[150, 830, "620 mua 1 lần", MOT, w(b, 2, "một")], [1330, 470, "380 quay lại", C.acc, w(b, 2, "quay")]] as const).map(([x, W, t, c, a]) => <Pop key={x} at={a} kieu="moc" style={{ left: x, top: 256, width: W, height: 116 }}><div style={{ height: 116, borderRadius: 26, background: c, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(W > 500 ? 84 : 66, "#fff"), lineHeight: "104px" }}>{t}</div></Pop>)}
        <Pop at={t3} kieu="moc" style={{ left: 1132, top: 440, width: 20, height: 330 }}><div style={{ height: 330, borderRadius: 8, background: "linear-gradient(90deg,#fff,#A8A29E)" }} /><svg width={190} height={140} style={{ position: "absolute", left: 18, top: 0, overflow: "visible" }}><path d={`M0 0 Q40 ${14 + Math.sin(f / 8) * 7} 80 0 T160 0 V116 Q120 ${130 + Math.sin(f / 8) * 7} 80 116 T0 116Z`} fill={C.bad} /><path d="M54 58 L74 78 L112 34" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
        <Note top={862}>mỗi hình 10 khách · số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Dau0 at={t4} size={84} base={<>Tự <Acc>đặt mốc</Acc> số lần mua</>} steps={[[t6, <>Mua như nhau, <Acc c="#047857">điểm như nhau</Acc></>]]} />
        <div style={{ position: "absolute", left: 60, top: DAT0 - 40, width: 1800, height: 50, borderRadius: 12, background: "#57534E", opacity: ti(f, t4) }}>{Array.from({ length: 13 }, (_, i) => <div key={i} style={{ position: "absolute", left: 40 + i * 140, top: 22, width: 70, height: 7, borderRadius: 4, background: "#FDE68A" }} />)}</div>
        {[106, 778, 1040, 1302, 1564].map((x, i) => <Khi key={x} den={w(b, 5, ["Một", "hai", "ba", "sáu", "trên"][i]) + 14}><Pop at={t4 + 3 + i * 3} kieu="moc" style={{ left: x, top: DAT0 - 426 }}><svg width={236} height={400} viewBox="0 0 236 400" style={{ display: "block", overflow: "visible" }}><path d="M10 118 A108 112 0 0 1 226 118 V396 H10Z" fill="#E7E3DE" /><path d="M10 118 A108 112 0 0 1 226 118 V172 H10Z" fill="#CFC9C2" /><text x={118} y={142} textAnchor="middle" style={{ font: `800 104px ${DISPLAY}` }} fill="#fff">?</text></svg></Pop></Khi>)}
        <Khi den={t6 - 4}><Ng at={t4} x={380} y={DAT0 - 410} size={370} shirt="#0F766E" look="glasses" mood="happy" /></Khi>
        {([["1", w(b, 5, "Một")], ["2", w(b, 5, "hai")], ["3–5", w(b, 5, "ba")], ["6–10", w(b, 5, "sáu")], [">10", w(b, 5, "trên")]] as const).map(([t, a], i) => <Roi key={t} at={a} x={[106, 778, 1040, 1302, 1564][i]} y={DAT0 - 426} cao={140} d={10}><CotSo d={i + 1} t={t} c={["#DC2626", "#EA580C", "#D97706", "#059669", "#7C3AED"][i]} /></Roi>)}
        {([[352, SKY, "bob", "Lan", 0], [566, ROSE, "long", "Hoa", 5]] as const).map(([x, c, l, t, d]) => <div key={t} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t6 + d), transform: `translate(${muot(f, t6 + d, t6 + d + 18, 120, 0)}px, ${-Math.abs(Math.sin(muot(f, t6 + d, t6 + d + 18, 0, 3) * Math.PI)) * 14}px)` }}><Person size={222} shirt={c} look={l} mood="happy" style={{ position: "absolute", left: x, top: DAT0 - 252 }} /><div style={{ position: "absolute", left: x, width: 222, top: 746, textAlign: "center", ...TO(44, "#fff") }}>{t}</div></div>)}
        <Chu at={t6 + 20} x={560} y={400} w={440} size={78} c={C.bad}>cùng 1 điểm</Chu>
        <Note top={862}>mốc minh hoạ, tuỳ ngành</Note>
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Thử tính bằng <Acc c="#047857">tiền lời</Acc></>} steps={[[t10, <>Ai mới là <Acc c="#B45309">khách quý?</Acc></>], [s(b, 9), <>Chi 4 triệu, lời <Acc c="#047857">1,2 triệu</Acc></>], [w(b, 8, "lời"), <>…lời có <Acc c={C.bad}>200 nghìn</Acc></>], [s(b, 8), <>Chi <Acc>10 triệu</Acc></>]]} />
        <Ng at={t7} x={76} size={360} shirt="#6366F1" look="short" mood="neutral" moc={[[t10 + 6, "worried"]]} /><Ng at={t7 + 4} x={960} size={360} shirt="#EC4899" look="bun" mood="neutral" moc={[[t10 + 6, "happy"]]} />
        {([[446, 10, 2, "10 triệu", "200 nghìn", s(b, 8), w(b, 8, "lời"), C.bad], [1330, 4, 12, "4 triệu", "1,2 triệu", s(b, 9), w(b, 9, "lời"), "#047857"]] as const).map(([x, n, l, dt, lt, a, al, c]) => <React.Fragment key={x}>
          {Array.from({ length: n }, (_, i) => <Roi key={i} at={a + 6 + i * 2} x={x + (i % 2) * 6} y={DAT0 - 41 * (i + 1)} cao={40}><ToTien w={244} /></Roi>)}
          <Chu at={a + 14} x={x + 125} y={DAT0 - 41 * n - 82} w={320} size={60}>{dt}</Chu>
          {Array.from({ length: l }, (_, i) => <Roi key={i} at={al + i * 2} x={x + 280} y={DAT0 - 56 - i * 25} cao={50}><Dong w={136} /></Roi>)}
          <Chu at={al + 12} x={x + 350} y={DAT0 - 56 - (l - 1) * 25 - 136} w={260} size={60} c={c}>{l === 2 ? <>200<br />nghìn</> : <>1,2<br />triệu</>}</Chu></React.Fragment>)}
        <Pop at={w(b, 8, "xả")} kieu="xoay" style={{ left: 432, top: 560, zIndex: 5 }}><div style={{ transform: "rotate(-9deg)" }}><svg width={290} height={118} style={{ display: "block", overflow: "visible" }}><path d="M4 59 L44 8 Q48 4 54 4 H276 Q286 4 286 14 V104 Q286 114 276 114 H54 Q48 114 44 110Z" fill={AMBER} /><path d="M6 64 H286 V104 Q286 114 276 114 H54 Q48 114 44 110Z" fill="#1C1008" opacity={0.12} /><circle cx={44} cy={59} r={11} fill="#fff" /><text x={170} y={80} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">xả kho</text></svg></div></Pop>
        <Roi at={t10 + 6} x={1048} y={DAT0 - 360 - 78} cao={60}><VuongMien size={184} /></Roi>
        <Note top={862}>mỗi cọc tiền 1 triệu, mỗi đồng xu 100 nghìn tiền lời · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Một tấm ảnh thì không đủ, phải có hai ---------- */
const BUOC = 280, CAO = (i: number) => 500 - i * 66;
/** ảnh bậc thang 1400x580: hai người ở bậc a, b; ma = độ hiện vết đi */
const Bac: React.FC<{ a: number; b: number; hien?: number; ma?: [number, number]; ten?: boolean; hoi?: number; cungBac?: boolean }> = ({ a, b, hien = 1, ma = [0, 0], ten = true, hoi = 0, cungBac = true }) => { const lech = cungBac ? 62 : 0, vt = (i: number, d: number) => ({ left: i * BUOC + 28 + d, top: CAO(i) - 224 }); return <div style={{ position: "relative", width: 1400, height: 580, background: "linear-gradient(#DBEAFE,#F5F3FF)", overflow: "hidden" }}><svg width={1400} height={580} style={{ position: "absolute", left: 0, top: 0 }}>{["mất", "sắp rời", "khá", "thân", "ruột"].map((t, i) => <g key={t}><rect x={i * BUOC} y={CAO(i)} width={BUOC} height={400} fill={["#A8A29E", "#F59E0B", "#A78BFA", "#8B5CF6", "#6D28D9"][i]} /><rect x={i * BUOC} y={CAO(i)} width={BUOC} height={14} fill="#fff" opacity={0.35} /><rect x={i * BUOC + BUOC - 16} y={CAO(i)} width={16} height={400} fill="#1C1008" opacity={0.12} />{ten && <text x={(i + 0.5) * BUOC - 6} y={560} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#fff">{t}</text>}</g>)}</svg>
  {ma[0] > 0 && <div style={{ position: "absolute", ...vt(1, 0), opacity: 0.38 * ma[0] }}><Person size={224} shirt={SKY} look="glasses" mood="neutral" /></div>}{ma[1] > 0 && <div style={{ position: "absolute", ...vt(4, 0), opacity: 0.38 * ma[1] }}><Person size={224} shirt={ROSE} look="curly" mood="neutral" /></div>}
  <div style={{ position: "absolute", ...vt(a, -lech), opacity: hien }}><Person size={224} shirt={SKY} look="glasses" mood={ma[0] > 0.5 ? "happy" : "neutral"} /></div><div style={{ position: "absolute", ...vt(b, lech), opacity: hien }}><Person size={224} shirt={ROSE} look="curly" mood={ma[1] > 0.5 ? "worried" : "neutral"} /></div>
  <svg width={1400} height={580} style={{ position: "absolute", left: 0, top: 0 }}>{([[ma[0], "M400 206 Q470 96 594 128", "#059669", "594 128", 14], [ma[1], "M1180 40 Q960 -6 830 118", C.bad, "830 118", 136]] as const).map(([k, d, c, p, r]) => k > 0 && <g key={d}><path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} fill="none" stroke={c} strokeWidth={20} strokeLinecap="round" /><path d="M-26 -34 L30 0 L-26 34Z" transform={`translate(${p}) rotate(${r})`} fill={c} stroke={c} strokeWidth={10} strokeLinejoin="round" opacity={muot(k, 0.82, 1, 0, 1)} /></g>)}</svg>
  <div style={{ position: "absolute", inset: 0, background: "#A8A29E", mixBlendMode: "saturation", opacity: hoi }} /><div style={{ position: "absolute", left: 590, width: 220, top: 14, textAlign: "center", opacity: hoi, ...TO(150, C.bad) }}>?</div></div>; };
const MayAnh: React.FC = () => <svg width={230} height={470} viewBox="0 0 230 470" style={{ display: "block", overflow: "visible" }}><path d="M112 150 L30 466 M118 150 V466 M124 150 L206 466" stroke="#57534E" strokeWidth={17} strokeLinecap="round" /><rect x={6} y={34} width={218} height={136} rx={22} fill="#292524" /><path d="M70 34 L84 8 H146 L160 34Z" fill="#44403C" /><rect x={6} y={56} width={218} height={26} fill="#78716C" /><circle cx={115} cy={106} r={54} fill="#57534E" /><circle cx={115} cy={106} r={40} fill="#1E3A8A" /><circle cx={115} cy={106} r={24} fill="#0EA5E9" /><circle cx={102} cy={92} r={10} fill="#fff" opacity={0.8} /><rect x={22} y={44} width={36} height={18} rx={5} fill="#FDE68A" /></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t10 = s(b, 10), len = w(b, 2, "có"), rot = w(b, 2, "vừa"), so = w(b, 4, "so"), t11 = s(b, 11);
  const chop = muot(f, 12, 15, 0, 1) * (1 - muot(f, 15, 30, 0, 1));
  const G = [0, 78, 90, 98], MOC = [s(b, 6), s(b, 7), s(b, 8), s(b, 9)], DICH = (g: number, j: number): [number, number] => (g === 1 ? [990 + (j % 4) * 66, 726 - Math.floor(j / 4) * 72] : g === 2 ? [1318 + (j % 4) * 62, 830 - Math.floor(j / 4) * 74] : [1732 + j * 60, 830]);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Bạn có <Acc>một tấm ảnh</Acc></>} steps={[[t3, <>Nhìn ảnh, <Acc c={C.bad}>không phân biệt được</Acc></>], [rot - 4, <>Người <Acc c={C.bad}>vừa rớt xuống</Acc></>], [len - 4, <>Người <Acc c="#047857">đang đi lên</Acc></>], [s(b, 2), <>Cùng đứng <Acc>bậc giữa</Acc></>], [t1, <>Hôm nay <Acc>ai đứng ở đâu</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 104, top: DAT0 - 470 }}><MayAnh /></Pop>
        <Pop at={4} kieu="moc" style={{ left: 376, top: 218, width: 1440, height: 622 }}><div style={{ width: 1440, height: 620, boxSizing: "border-box", border: "20px solid #fff", borderRadius: 14, boxShadow: "0 18px 40px -14px rgba(0,0,0,.38)" }}><Bac a={2} b={2} hien={ti(f, t1)} ma={[muot(f, len, len + 18, 0, 1) * (1 - ti(f, t3)), muot(f, rot, rot + 18, 0, 1) * (1 - ti(f, t3))]} hoi={ti(f, t3 + 4)} /></div></Pop>
        <div style={{ position: "absolute", left: 60, top: 300, width: 320, height: 320, borderRadius: 200, background: "radial-gradient(#fff 10%, rgba(253,230,138,.85) 40%, rgba(253,230,138,0) 70%)", opacity: chop, zIndex: 5 }} />
        <Note top={862} />
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Dau0 at={t4} size={84} base={<>Nên <Acc>chấm hai lần</Acc></>} steps={[[so - 4, <>…rồi <Acc>so</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t4) }}><path d="M60 250 Q960 320 1860 250" stroke="#78716C" strokeWidth={9} fill="none" /></svg>
        {([["kỳ trước", 130, 1, 4, w(b, 4, "trước"), 0], ["kỳ này", 990, 2, 2, w(b, 4, "này"), 1]] as const).map(([t, x, a, z, at, i]) => <div key={t} style={{ position: "absolute", left: x, top: 270, transform: `rotate(${Math.sin((f + i * 30) / 19) * 0.9 + (i ? 1 : -1)}deg)`, transformOrigin: "50% 0" }}><Pop at={i ? t4 + 12 : t4 + 4} kieu="treo" style={{ left: 0, top: 0, width: 800 }}><div style={{ width: 800, height: 536, background: "#fff", borderRadius: 14, boxShadow: "0 18px 40px -14px rgba(0,0,0,.4)" }}><div style={{ position: "absolute", left: 30, top: 34, width: 740, height: 306, overflow: "hidden" }}><div style={{ transform: `scale(${740 / 1400})`, transformOrigin: "0 0", width: 1400, height: 580 }}><Bac a={a} b={z} ten={false} cungBac={i === 1} ma={i ? [muot(f, so, so + 16, 0, 1), muot(f, so + 10, so + 26, 0, 1)] : [0, 0]} /></div>{i === 1 && <div style={{ position: "absolute", inset: 0, background: "#A8A29E", opacity: 1 - ti(f, at - 4, 14) }} />}</div><div style={{ position: "absolute", left: 0, right: 0, top: 372, textAlign: "center", ...TO(100, i ? C.acc : "#78716C"), opacity: ti(f, at - 2) }}>{t}</div></div></Pop>{[120, 640].map((q) => <div key={q} style={{ position: "absolute", left: q, top: -28, width: 26, height: 70, borderRadius: 7, background: "linear-gradient(90deg,#FBBF24,#D97706)", opacity: ti(f, i ? t4 + 14 : t4 + 6), zIndex: 3 }} />)}</div>)}
        <Note top={862} />
      </Phase>
      <Phase from={t5} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<><Acc>100 khách ruột</Acc> kỳ trước</>} steps={[[MOC[3], <>2 người <Acc c={C.bad}>mất hẳn</Acc></>], [MOC[2], <>8 người <Acc c="#B45309">sắp rời</Acc></>], [MOC[1], <>12 người <Acc c="#0369A1">tụt một bậc</Acc></>], [MOC[0], <>78 người <Acc c="#047857">còn đó</Acc></>]]} />
        <Pop at={t5} kieu="moc" style={{ left: 110, top: 650, width: 830, height: DAT0 - 650 }}><div style={{ height: DAT0 - 650, borderRadius: "20px 0 0 0", background: "#6D28D9", boxShadow: "inset 0 14px 0 rgba(255,255,255,.25)", textAlign: "center", ...TO(100, "#fff"), lineHeight: "184px" }}><span style={{ position: "absolute", left: 0, right: 0, opacity: 1 - ti(f, MOC[0]) }}>khách ruột</span><span style={{ position: "absolute", left: 0, right: 0, opacity: ti(f, MOC[0]) }}>78 còn đó</span></div></Pop>
        <Pop at={t5 + 3} kieu="moc" style={{ left: 940, top: 736, width: 300, height: 100 }}><div style={{ height: 100, background: "#8B5CF6", boxShadow: "inset 0 14px 0 rgba(255,255,255,.25), inset -14px 0 0 rgba(28,16,8,.12)" }} /></Pop>
        <Pop at={t5 + 5} kieu="moc" style={{ left: 1556, top: DAT0 - 330, width: 90, height: 330 }}><div style={{ position: "absolute", inset: 0, background: "#3B322C", border: "14px solid #B98350", borderBottom: 0, boxSizing: "border-box" }} /><div style={{ position: "absolute", left: 70, top: 6, width: 62, height: 324, background: SKY, clipPath: "polygon(0 0,100% 9%,100% 100%,0 98%)" }} /></Pop>
        <Khi den={MOC[1] - 4}><Ng at={t5 + 4} x={1226} size={320} shirt="#0F766E" look="glasses" mood="neutral" moc={[[MOC[0] + 6, "happy"]]} /></Khi>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}>{Array.from({ length: 100 }, (_, i) => { const x0 = 142 + (i % 15) * 55, y0 = 646 - Math.floor(i / 15) * 60, g = i < 78 ? 0 : i < 90 ? 1 : i < 98 ? 2 : 3, j = i - G[g], a = MOC[g] + (g ? j * 1.6 : 0), k = g ? muot(f, a, a + 26, 0, 1) : ti(f, MOC[0] + j * 0.12), [x1, y1] = g ? DICH(g, j) : [x0, y0], h = muot(f, t5 + 3 + i * 0.12, t5 + 12 + i * 0.12, 0, 1); return <Nho key={i} x={x0 + (x1 - x0) * k} y={y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * (g ? 70 : 0)} k={(1.16 + (g ? 0.16 * k : 0)) * h} c={pha2(k, "#8B5CF6", ["#059669", "#0284C7", "#F59E0B", "#A8A29E"][g])} />; })}</svg>
        {([[1, 940, 300, "12", "#0369A1", 312], [2, 1270, 290, "8", "#B45309", 500], [3, 1672, 180, "2", C.bad, 560]] as const).map(([g, x, W, t, c, y]) => <Chu key={g} at={MOC[g] + 12} x={x + W / 2} y={y} w={W + 60} size={170} c={c}>{t}</Chu>)}
        <Note top={862}>mỗi hình một khách · số minh hoạ</Note>
      </Phase>
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={88} base={<>Tám người đó, <Acc>gọi hôm nay</Acc></>} steps={[[t11, <>Vừa quay lưng, <Acc c="#047857">còn nghe máy</Acc></>]]} />
        <Pop at={t10} kieu="moc" style={{ left: 690, top: 566, width: 1130, height: DAT0 - 566 }}><div style={{ height: DAT0 - 566, borderRadius: "20px 20px 0 0", background: "#FCD34D", boxShadow: "inset 0 14px 0 rgba(255,255,255,.35), inset -20px 0 0 rgba(28,16,8,.1)" }} /></Pop>
        {Array.from({ length: 8 }, (_, i) => { const tren = i < 4, c = i % 4, a = t11 + 8 + ((i * 3) % 8) * 6; return <Ng key={i} at={t10 + 2 + i * 2} x={706 + c * 282} y={(tren ? 566 : DAT0) - 250} size={250} shirt={AO[(i * 5 + 2) % 6]} look={LK[(i * 5 + 1) % 6]} mood="neutral" moc={[[a + 4, "happy"]]} goi={nhac(f, a)} z={tren ? 1 : 2} />; })}
        <Ng at={t10} x={84} size={420} shirt="#0F766E" look="glasses" mood="neutral" moc={[[t11 + 14, "happy"]]} goi={nhac(f, w(b, 10, "gọi") - 6)} z={3} />
        <Note top={862} />
      </Phase>
    </>
  );
};

/* ---------- 04. Gấu ngủ đông và người xách va li ---------- */
/** gấu nằm cuộn ngủ, khung 460x250, bụng sát đáy */
const Gau: React.FC<{ w?: number; thuc?: number }> = ({ w: W = 460, thuc = 0 }) => { const f = useCurrentFrame(), th = Math.sin(f / 16) * 3; return <svg width={W} height={(W * 250) / 460} viewBox="0 0 460 250" style={{ display: "block", overflow: "visible" }}><ellipse cx={230} cy={247} rx={220} ry={7} fill="#1C1008" opacity={0.16} /><path d={`M96 248 Q70 ${70 - th} 240 ${48 - th * 1.6} Q440 ${52 - th} 448 200 Q450 248 416 248Z`} fill="#8A5A34" /><path d={`M330 ${66 - th} Q440 90 448 200 Q450 248 416 248 H330 Q400 170 330 ${66 - th}Z`} fill="#1C1008" opacity={0.16} /><ellipse cx={400} cy={224} rx={44} ry={24} fill="#75492A" /><circle cx={440} cy={176} r={17} fill="#9A683F" /><circle cx={62} cy={104} r={27} fill="#8A5A34" /><circle cx={62} cy={104} r={14} fill="#D9A97C" /><circle cx={184} cy={96} r={27} fill="#8A5A34" /><circle cx={184} cy={96} r={14} fill="#D9A97C" /><path d="M20 176 Q20 92 122 92 Q224 92 224 176 Q224 246 122 246 Q20 246 20 176Z" fill="#9A683F" /><ellipse cx={116} cy={204} rx={54} ry={37} fill="#E9C79F" /><ellipse cx={116} cy={184} rx={18} ry={12} fill="#292524" /><path d="M116 196 V208 M116 208 q-12 12 -22 2 M116 208 q12 12 22 2" stroke="#292524" strokeWidth={6} fill="none" strokeLinecap="round" />{[70, 164].map((x) => <g key={x}><path d={`M${x - 15} 156 q15 13 30 0`} stroke="#292524" strokeWidth={8} strokeLinecap="round" fill="none" opacity={1 - thuc} /><g opacity={thuc}><circle cx={x} cy={156} r={12} fill="#fff" /><circle cx={x} cy={158} r={7} fill="#292524" /><path d={`M${x - 16} 150 h32`} stroke="#9A683F" strokeWidth={14} /></g></g>)}<path d="M196 248 Q190 208 236 208 Q286 212 284 248Z" fill="#9A683F" /></svg>; };
const Zz: React.FC<{ x: number; y: number }> = ({ x, y }) => { const f = useCurrentFrame(); return <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>{[0, 1, 2].map((i) => { const u = ((f + i * 26) % 78) / 78; return <text key={i} x={x + u * 70 + Math.sin(u * 7) * 10} y={y - u * 120} style={{ font: `800 ${44 + u * 44}px ${DISPLAY}` }} fill={C.acc} opacity={Math.sin(u * Math.PI) * 0.9}>z</text>; })}</svg>; };
const VaLi: React.FC<{ size?: number }> = ({ size = 170 }) => <svg width={size} height={size * 1.35} viewBox="0 0 170 230" style={{ display: "block", overflow: "visible" }}><path d="M58 66 V14 H112 V66" fill="none" stroke="#78716C" strokeWidth={12} strokeLinejoin="round" /><rect x={8} y={60} width={154} height={156} rx={20} fill={AMBER} /><path d="M124 60 H142 a20 20 0 0 1 20 20 V196 a20 20 0 0 1 -20 20 H124Z" fill="#1C1008" opacity={0.16} /><path d="M44 62 V214 M124 62 V214" stroke="#92400E" strokeWidth={9} opacity={0.55} /><path d="M24 82 V176" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /><circle cx={36} cy={220} r={10} fill="#292524" /><circle cx={134} cy={220} r={10} fill="#292524" /></svg>;
const Hang2: React.FC = () => <svg width={760} height={420} viewBox="0 0 760 420" style={{ display: "block", overflow: "visible" }}><path d="M0 420 Q-6 210 110 120 Q220 -4 400 8 Q600 10 690 150 Q764 260 760 420Z" fill="#94A3B8" /><path d="M520 26 Q640 60 690 150 Q764 260 760 420 H640 Q690 180 520 26Z" fill="#1C1008" opacity={0.14} /><path d="M70 420 Q60 130 370 122 Q690 126 690 420Z" fill="#334155" /><path d="M110 120 Q220 -4 400 8 Q600 10 690 150 Q640 130 610 160 Q570 96 510 124 Q450 60 390 100 Q320 50 270 110 Q200 84 170 140 Q130 120 84 160 Q92 134 110 120Z" fill="#fff" /></svg>;
/** ô điện thoại, mỗi ô 10 cuộc gọi */
const OGoi: React.FC<{ n: number; cot: number; at: number; c: string; o?: number; dai?: number }> = ({ n, cot, at, c, o = 54, dai = 40 }) => { const f = useCurrentFrame(); return <svg width={cot * o} height={Math.ceil(n / cot) * o} style={{ display: "block", overflow: "visible" }}>{Array.from({ length: n }, (_, i) => { const a = at + (i / n) * dai, k = muot(f, a, a + 8, 0, 1); return k <= 0 ? null : <g key={i} transform={`translate(${(i % cot + 0.5) * o} ${(Math.floor(i / cot) + 0.5) * o}) scale(${k * o / 54})`}><rect x={-23} y={-23} width={46} height={46} rx={13} fill={c} /><path d="M-12 -13 q4 -4 7 0 l3 6 q1 3 -3 5 q3 6 8 8 q3 -4 6 -2 l5 4 q4 3 0 7 q-5 5 -14 -1 q-12 -9 -15 -19 q-1 -5 3 -8Z" fill="#fff" /></g>; })}</svg>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), quen = w(b, 5, "quên"), nho = w(b, 8, "nhờ"), tu = w(b, 8, "tự");
  const di = muot(f, t3, t3 + 40, 0, 1), can = f < t4 ? 0 : Math.sin((f - t4) / 7) * 0.5 * Math.max(0, 1 - (f - t4) / 60) + 0.12 * muot(f, t4 + 30, t4 + 70, 0, 1), mat = muot(f, t8, t8 + 18, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Mà <Acc>gọi ai trước?</Acc></>} steps={[[t1, <>Nhiều shop chọn <Acc c={C.bad}>nhóm đông nhất</Acc></>]]} />
        <Ng at={0} x={90} size={450} shirt="#0F766E" look="glasses" mood="neutral" moc={[[t1 + 8, "happy"]]} chi={nhac(f, w(b, 1, "chọn"))} z={3} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 90 }, (_, i) => { const c = i % 13, r = Math.floor(i / 13), k = muot(f, i * 0.2, 9 + i * 0.2, 0, 1), nh = -Math.abs(Math.sin((f - i * 1.3) / 5)) * 10 * ti(f, w(b, 1, "đông") - 6) * (1 - muot(f, t2 - 14, t2 - 4, 0, 1)); return <Nho key={i} x={830 + c * 58} y={DAT0 - 4 - r * 82 + nh} k={1.3 * k} c={pha2(ti(f, w(b, 1, "đông") - 6), "#A8A29E", C.bad)} />; })}{Array.from({ length: 18 }, (_, i) => <Nho key={i} x={1650 + (i % 3) * 60} y={DAT0 - 4 - Math.floor(i / 3) * 82} k={1.3 * muot(f, 10 + i, 19 + i, 0, 1)} c={AMBER} o={1 - 0.6 * ti(f, w(b, 1, "đông") - 6)} />)}</svg>
        <Note top={862}>mỗi hình 10 khách · số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dau0 at={t2} size={84} base={<>900 khách <Acc>ngủ đông</Acc></>} steps={[[t3, <>180 khách <Acc c="#B45309">sắp rời</Acc></>]]} />
        <Dat y={DAT0} />
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${470 * (1 - muot(f, t3 - 16, t3 + 4, 0, 1))}px)` }}><Pop at={t2} kieu="moc" style={{ left: 110, top: DAT0 - 420 }}><Hang2 /></Pop><Pop at={t2 + 4} kieu="moc" style={{ left: 250, top: DAT0 - 272 }}><Gau w={500} /></Pop><Zz x={330} y={600} />
        <Pop at={w(b, 2, "một") - 4} kieu="moc" style={{ left: 200, top: 226, width: 600, height: 128, zIndex: 4 }}><div style={{ height: 128, borderRadius: 28, background: C.acc, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(80, "#fff"), lineHeight: "114px" }}>1,2 triệu/người</div></Pop></div>
        <Pop at={t3 - 4} kieu="moc" style={{ left: 1470, top: DAT0 - 520 }}><Cua size={325} c="#0F766E" mo={0.75} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, t3), transform: `translate(${-120 * (1 - di)}px, ${-Math.abs(Math.sin(di * Math.PI * 4)) * 12}px)` }}><Person size={380} shirt={AMBER} look="long" mood="worried" style={{ position: "absolute", left: 1040, top: DAT0 - 380 }} /><div style={{ position: "absolute", left: 1392, top: DAT0 - 226 }}><VaLi size={166} /></div></div>
        <Pop at={w(b, 3, "chín") - 4} kieu="moc" style={{ left: 866, top: 226, width: 560, height: 128, zIndex: 4 }}><div style={{ height: 128, borderRadius: 28, background: "#B45309", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(76, "#fff"), lineHeight: "114px", whiteSpace: "nowrap" }}>9,5 triệu/người</div></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Tiền đang treo: <Acc>gần bằng nhau</Acc></>} steps={[[w(b, 4, "đều") - 4, <>Đều cỡ <Acc c="#047857">1 tỷ</Acc></>]]} />
        <Pop at={t4} kieu="moc" style={{ left: 260, top: DAT0 - 590, width: 1400, height: 590 }}><div style={{ transform: "scale(1.13)", transformOrigin: "50% 100%", position: "absolute", left: 80, top: 66 }}><CanDia w={1240} nghieng={can} trai={<Gau w={300} />} phai={<div style={{ position: "relative", width: 330, height: 220 }}><Person size={220} shirt={AMBER} look="long" mood="neutral" style={{ position: "absolute", left: 6, top: 0 }} /><div style={{ position: "absolute", left: 212, top: 78 }}><VaLi size={105} /></div></div>} /></div></Pop>
        {([[447, "918 triệu", C.acc, w(b, 4, "bằng") - 6], [1470, "1,03 tỷ", "#B45309", w(b, 4, "bằng")]] as const).map(([x, t, c, a]) => <Chu key={t} at={a} x={x} y={650} w={560} size={116} c={c}>{t}</Chu>)}
        <Note top={862}>tiền treo = số khách × giá trị × khả năng rời (85% và 60%) · số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Bên này: <Acc c={C.bad}>900 cuộc gọi</Acc></>} steps={[[t6, <>Bên kia: <Acc c="#047857">180 cuộc</Acc></>], [quen - 6, <>…mà họ <Acc c={C.bad}>quên mình rồi</Acc></>]]} />
        <div style={{ position: "absolute", left: 110, top: 236 }}><OGoi n={90} cot={18} at={t5 + 8} c={C.bad} o={48} dai={46} /></div>
        <Pop at={t5} kieu="moc" style={{ left: 110, top: DAT0 - 236 }}><Gau w={434} thuc={ti(f, quen - 4) * (1 - ti(f, t6))} /></Pop>
        <Chu at={t5 + 30} x={760} y={690} w={420} size={128} c={C.bad}>900</Chu>
        <Khi tu={quen} den={t6 + 8}><Bong at={quen} x={290} y={484} size={62} c={C.bad}>Ai vậy?</Bong></Khi>
        <Ng at={t5 + 3} x={1130} size={400} shirt={AMBER} look="long" mood="neutral" moc={[[t6 + 14, "happy"]]} goi={nhac(f, t6 + 4)} />
        <div style={{ position: "absolute", left: 1230, top: 236 }}><OGoi n={18} cot={9} at={t6} c="#059669" o={48} dai={20} /></div>
        <Chu at={t6 + 14} x={1670} y={690} w={300} size={128} c="#047857">180</Chu>
        <Bong at={t6 + 18} x={1440} y={366} size={54} c="#059669">Alo, shop hả?</Bong>
        <Note top={862}>mỗi ô 10 cuộc gọi · số minh hoạ</Note>
      </Phase>
      {/* chừa một nhóm nhỏ không gọi */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={84} base={<>Chừa một nhóm nhỏ <Acc>không gọi</Acc></>} steps={[[nho - 6, <>…nhờ mình, <Acc c={C.bad}>hay tự về?</Acc></>], [t8, <>Không có họ <Acc c={C.bad}>để so</Acc>…</>]]} />
        <Pop at={t7} kieu="moc" style={{ left: 110, top: 590, width: 1090, height: DAT0 - 590 }}><div style={{ height: DAT0 - 590, borderRadius: "20px 20px 0 0", background: "#A7F3D0", boxShadow: "inset 0 14px 0 rgba(255,255,255,.4), inset -20px 0 0 rgba(28,16,8,.08)" }} /></Pop>
        {Array.from({ length: 9 }, (_, i) => { const tren = i < 4, a = t7 + 12 + i * 3; return <Ng key={i} at={t7 + i * 2} x={tren ? 210 + i * 226 : 106 + (i - 4) * 214} y={(tren ? 590 : DAT0) - 224} size={224} shirt={AO[(i * 5 + 1) % 6]} look={LK[(i * 5 + 2) % 6]} mood="neutral" moc={[[a + 6, "happy"]]} goi={nhac(f, a, nho - 10)} z={tren ? 1 : 2} />; })}
        <Chu at={w(b, 7, "chừa")} x={660} y={228} w={700} size={92} c="#047857">có gọi: 162</Chu>
        {[1240, 1790].map((x) => <Pop key={x} at={t7 + 6} kieu="moc" style={{ left: x, top: DAT0 - 230, width: 24, height: 230, zIndex: 4 }}><div style={{ height: 230, borderRadius: 10, background: "linear-gradient(90deg,#FBBF24,#B45309)" }} /><div style={{ position: "absolute", left: -8, top: -20, width: 40, height: 40, borderRadius: 30, background: "#D97706" }} /></Pop>)}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, t7 + 12) }}><path d="M1256 690 Q1526 800 1800 690" stroke="#BE123C" strokeWidth={20} fill="none" strokeLinecap="round" /></svg>
        <div style={{ position: "absolute", inset: 0, opacity: 1 - mat, transform: `translateX(${mat * 160}px)` }}><Ng at={w(b, 7, "nhóm") - 4} x={1330} size={390} shirt="#94A3B8" look="short" mood="neutral" /><Chu at={w(b, 7, "không")} x={1526} y={310} w={680} size={80} c="#475569">không gọi: 18</Chu></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: mat * (1 - ti(f, nho - 4)) }}><Nho x={1526} y={DAT0} k={8.4} c="#D6D3D1" /><text x={1526} y={572} textAnchor="middle" style={{ font: `800 160px ${DISPLAY}` }} fill={C.bad}>?</text></svg>
        <Pop at={nho} kieu="moc" style={{ left: 1300, top: 240, width: 450, height: DAT0 - 240 }}><div style={{ position: "absolute", left: 212, top: 20, width: 26, bottom: 0, borderRadius: 6, background: "linear-gradient(90deg,#D9A066,#A8703A)" }} /><div style={{ position: "absolute", left: 10, top: 30 }}><Bien chu="nhờ mình?" c="#059669" w={440} cao={110} size={62} /></div></Pop>
        <Pop at={tu} kieu="xoay" style={{ left: 1290, top: 420 }}><Bien chu="tự về?" c="#0284C7" w={440} cao={110} size={68} trai /></Pop>
        <Note top={862}>mỗi người đại diện 18 khách · số minh hoạ</Note>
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

/** đồng hồ báo thức, chân sát đáy khung 300x330 */
const BaoThuc: React.FC<{ reng: number }> = ({ reng }) => { const f = useCurrentFrame(); return <svg width={300} height={330} viewBox="0 0 300 330" style={{ display: "block", overflow: "visible", transform: `rotate(${Math.sin(f * 1.1) * 2.6 * reng}deg)`, transformOrigin: "50% 100%" }}><path d="M78 284 L52 328 M222 284 L248 328" stroke="#7F1D1D" strokeWidth={20} strokeLinecap="round" /><path d="M34 92 A54 54 0 0 1 122 40Z M266 92 A54 54 0 0 0 178 40Z" fill="#FBBF24" /><rect x={141} y={18} width={18} height={40} rx={8} fill="#7F1D1D" /><circle cx={150} cy={178} r={128} fill={C.bad} /><path d="M196 58 A128 128 0 0 1 196 298 A170 170 0 0 0 196 58Z" fill="#1C1008" opacity={0.16} /><circle cx={150} cy={178} r={100} fill="#fff" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={146} y={86} width={8} height={i % 3 ? 12 : 22} rx={4} fill="#78716C" transform={`rotate(${i * 30} 150 178)`} />)}<path d="M150 178 L112 200" stroke={C.ink} strokeWidth={15} strokeLinecap="round" /><path d="M150 178 V104" stroke={C.ink} strokeWidth={10} strokeLinecap="round" /><circle cx={150} cy={178} r={11} fill={C.bad} /></svg>; };
/* ---------- 05. Gỡ nhãn khỏi khách, sáng mai có người để gọi ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), dan = w(b, 0, "dán"), mai = w(b, 1, "sáng"), khoi = w(b, 2, "khỏi");
  const NH: [number, "bob" | "long" | "curly" | "short", string, number, string][] = [[110, "bob", SKY, 1, "#0369A1"], [540, "long", ROSE, 3, "#BE123C"], [970, "curly", EMERALD, 2, "#047857"], [1400, "short", "#6366F1", 5, "#4338CA"]];
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Điểm số không phải để <Acc c={C.bad}>dán nhãn</Acc></>} />
        {NH.map(([x, l, c, d, m], i) => { const a = dan + 6 + i * 4, r = Math.max(0, f - a); return <React.Fragment key={x}><Ng at={i * 3} x={x} size={420} shirt={c} look={l} mood="worried" moc={[[a + 4, "happy"]]} /><div style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${x + 210 - 88 + r * 5}px, ${716 + Math.min(0, -r * 5 + 0.5 * r * r)}px) rotate(${-6 + r * 3.5}deg)`, opacity: ti(f, 5 + i * 3) * (1 - muot(f, a + 12, a + 24, 0, 1)) }}><div style={{ width: 176, height: 108, borderRadius: 12, background: "#FEF08A", boxShadow: "0 8px 14px -6px rgba(0,0,0,.35)", textAlign: "center", ...TO(56, m), lineHeight: "104px", whiteSpace: "nowrap" }}>{d} điểm</div></div></React.Fragment>; })}
        <Note top={862} />
      </Phase>
      <Phase from={t1} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Nó để biết <Acc>sáng mai gọi ai</Acc></>} steps={[[khoi - 4, <>…thì <Acc c={C.bad}>khỏi chấm!</Acc></>], [t2, <>Chấm xong mà <Acc c={C.bad}>không làm gì?</Acc></>]]} />
        <Pop at={t1} kieu="moc" style={{ left: 110, top: 240, width: 400, height: 330 }}><div style={{ width: 400, height: 330, borderRadius: 20, overflow: "hidden", background: "linear-gradient(#FDBA74,#FEF3C7)", border: "16px solid #B98350", boxSizing: "border-box" }}><svg width={368} height={298}><circle cx={184} cy={230 - 110 * muot(f, mai - 10, mai + 30, 0, 1)} r={56} fill="#F59E0B" /><path d="M0 210 Q90 160 190 206 T368 190 V298 H0Z" fill="#6EE7B7" /><path d="M184 0 V298" stroke="#B98350" strokeWidth={13} /></svg></div></Pop>
        <Ng at={t1} x={290} size={450} shirt="#0F766E" look="glasses" mood="neutral" moc={[[mai, "happy"], [t2, "blank"]]} goi={nhac(f, w(b, 1, "gọi") - 6, t2 - 4)} z={2} />
        <Len at={t1 + 2} x={890} y={226} w={520} h={DAT0 - 226}><div style={{ position: "absolute", inset: 0, borderRadius: 26, background: "#92400E", boxShadow: "inset -16px 0 0 rgba(28,16,8,.18)" }} /><div style={{ position: "absolute", left: 26, right: 26, top: 50, bottom: 26, borderRadius: 12, background: "#FFFDF6" }} /><div style={{ position: "absolute", left: 160, top: -10, width: 200, height: 76, borderRadius: 18, background: "linear-gradient(#CBD5E1,#64748B)" }} />
          {([["bob", SKY, "chị Lan"], ["long", ROSE, "chị Hoa"], ["curly", EMERALD, "anh Tú"]] as const).map(([l, c, t], i) => { const a = mai + i * 7; return <div key={t} style={{ position: "absolute", left: 50, top: 84 + i * 162, width: 430, height: 150, borderBottom: i < 2 ? "5px solid #E9DFCB" : undefined }}><Pop at={t1 + 6 + i * 3} kieu="moc" style={{ left: 0, top: 4 }}><Person size={140} shirt={c} look={l} mood="neutral" /></Pop><Chu at={t1 + 8 + i * 3} x={152} y={44} w={240} size={54} trai>{t}</Chu><svg width={74} height={74} viewBox="-27 -27 54 54" style={{ position: "absolute", left: 368, top: 38, opacity: ti(f, a), overflow: "visible" }}><circle r={27} fill="#059669" /><path d="M-12 1 L-3 10 L13 -9" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>; })}</Len>
        <Khi den={t2 - 2}><Pop at={t1 + 4} kieu="moc" style={{ left: 1476, top: 640, width: 330, height: DAT0 - 640 }}><BanNho x={0} y={0} w={330} day={DAT0 - 640} /><div style={{ position: "absolute", left: 15, top: -330 }}><BaoThuc reng={muot(f, mai - 6, mai, 0, 1) * (1 - muot(f, mai + 24, mai + 34, 0, 1))} /></div></Pop></Khi>
        {/* phiếu điểm bỏ không thì vô sọt rác */}
        <Pop at={t2} kieu="moc" style={{ left: 1466, top: DAT0 - 396 }}><ThungRac size={344} mo={ti(f, t2 + 4, 14)} /></Pop>
        {[0, 1, 2, 3, 4].map((i) => { const a = w(b, 2, "không") + i * 9, k = muot(f, a, a + 26, 0, 1); return f < a ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, a, 5) * (1 - muot(k, 0.88, 1, 0, 1)), transform: `translate(${1240 + 316 * k}px, ${430 + 150 * k - Math.sin(k * Math.PI) * 190}px) rotate(${(i % 2 ? 1 : -1) * 90 * k}deg) scale(${1 - 0.25 * k})` }}><div style={{ width: 170, height: 104, borderRadius: 12, background: "#FEF08A", boxShadow: "0 8px 14px -6px rgba(0,0,0,.35)", textAlign: "center", ...TO(54, "#92400E"), lineHeight: "100px" }}>{[3, 1, 5, 2, 4][i]} điểm</div></div>; })}
        <Note top={862} />
      </Phase>
      <Phase from={t3}><OutroCard at={t3} /></Phase>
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
