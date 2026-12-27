import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, ROSE, EMERALD, SLATE, Phase, Pop, Acc, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
  muot, swing,
} from "./longkit";
import { Icon, Person, nhac } from "./illus";
import { Roi, Bong, Dau, Dat, KeKho, Lup, Cua, Thung } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, Khien } from "./canh";
import TJ from "../../videos/thien-kien-trong-doc-so/timings.json";
import BJ from "../../videos/thien-kien-trong-doc-so/beats.json";
import { ti, pha, Khi } from "./mem";

/* BẢN DÀI "Cây đèn pin" (slug thien-kien-trong-doc-so). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: mẫu A 6 ngày x 20 + 24 ngày x 2 = 168, mẫu B 30 ngày x 9 = 270; cột vẽ đúng tỷ lệ.
   Ẩn dụ: dữ liệu là kho tối, câu hỏi là đèn pin; con số đầu tiên là mỏ neo giữ cả thuyền. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "thien-kien-trong-doc-so");
([["mười hai tỷ", "12 tỷ"], ["ba mươi ngày.", "30 ngày."], ["một trăm khách.", "100 khách."]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const cao = (d: number) => d >= 12 && d < 18; // 6 ngày bán chạy
const TOI = "#1C1917", DEM = "#1A1533", BONG = "#1C1008", XANH = "#047857", CHI = { look: "bob" as const, shirt: ROSE };
const kep = (v: number) => Math.min(1, Math.max(0, v));

const Ao: React.FC<{ size?: number; c?: string; t?: string }> = ({ size = 100, c = C.acc, t }) => <svg width={size} height={size} viewBox="0 0 100 100"><path d="M33 9 L8 24 Q4 27 6 31 L14 45 Q16 48 20 46 L27 42 V88 Q27 93 32 93 H68 Q73 93 73 88 V42 L80 46 Q84 48 86 45 L94 31 Q96 27 92 24 L67 9 Q50 25 33 9Z" fill={c} /><path d="M62 14 L67 9 L92 24 Q96 27 94 31 L86 45 Q84 48 80 46 L73 42 V88 Q73 93 68 93 H58 Q68 50 62 14Z M20 46 L27 42 V58 L23 46Z" fill="#1C1008" opacity={0.16} /><path d="M33 9 Q50 25 67 9 L62.5 7.6 Q50 18 37.5 7.6Z" fill="#1C1008" opacity={0.32} /><path d="M35 40 V82 M16 28 L20 36" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} /><path d="M30 87 H70" stroke="#fff" strokeWidth={1.8} strokeDasharray="4 3" opacity={0.5} />{t && <text x={50} y={68} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={32} fill="#fff">{t}</text>}</svg>;
const Den: React.FC<{ size?: number }> = ({ size = 220 }) => <svg width={size} height={size * 0.5} viewBox="0 0 220 110"><rect x={4} y={34} width={132} height={42} rx={12} fill="#E0554A" /><path d="M4 60 H136 V64 a12 12 0 0 1 -12 12 H16 a12 12 0 0 1 -12 -12Z" fill="#450A0A" opacity={0.28} /><path d="M16 42 H118" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} /><path d="M130 34 L170 14 H200 V96 H170 L130 76Z" fill="#475569" /><path d="M130 62 L170 74 H200 V96 H170 L130 76Z" fill="#0F172A" opacity={0.35} /><path d="M140 38 L172 22 H192" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} /><rect x={197} y={12} width={16} height={86} rx={7} fill="#FDE68A" /><rect x={64} y={25} width={32} height={13} rx={6} fill="#334155" /><path d="M18 36 V74 M30 36 V74 M42 36 V74" stroke="#7F1D1D" strokeWidth={4.4} opacity={0.6} /></svg>;
/** kho tối: nội dung sáng ở dưới, lớp đen có lỗ sáng tại (x,y) bán kính r; sang=1 là bật hết đèn */
const Toi: React.FC<{ w: number; h: number; x: number; y: number; r: number; sang?: number; den?: boolean; children: React.ReactNode }> = ({ w: W, h, x, y, r, sang = 0, den = true, children }) => { const lx = W / 2, ly = h + 60, a = Math.atan2(y - ly, x - lx), n = a + Math.PI / 2; return <div style={{ position: "relative", width: W, height: h, borderRadius: 30, background: "#fff", border: `1px solid ${C.line}`, boxSizing: "border-box" }}><div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 30 }}>{children}<div style={{ position: "absolute", inset: 0, opacity: 1 - sang, background: `radial-gradient(circle ${r}px at ${x}px ${y}px, rgba(253,230,138,.12) 0, rgba(253,230,138,.16) 88%, ${TOI} 100%)` }} />{den && <svg width={W} height={h} style={{ position: "absolute", inset: 0, opacity: (1 - sang) * 0.22 }}><mask id="lo"><rect width={W} height={h} fill="#fff" /><circle cx={x} cy={y} r={r * 0.97} fill="#000" /></mask><path mask="url(#lo)" d={`M${lx} ${ly} L${x + Math.cos(n) * r} ${y + Math.sin(n) * r} L${x - Math.cos(n) * r} ${y - Math.sin(n) * r}Z`} fill="#FDE68A" /></svg>}</div>{den && <div style={{ position: "absolute", left: lx - 110, top: ly - 60, transform: `rotate(${(a * 180) / Math.PI}deg)`, opacity: 1 - sang }}><Den /></div>}</div>; };

/* ---------- đồ dùng riêng của bài ---------- */
const PW = 1720, PH = 620;
/** phòng tối có đèn pin: đèn xoay quanh (sx,sy), rọi vào vòng tròn (tx,ty,r); sang: bật hết đèn trần. Toạ độ tính trong khung 1720x620 */
const Phong: React.FC<{ sx: number; sy: number; tx: number; ty: number; r: number; on?: number; sang?: number; co?: number; dem?: number; id: string; nen?: string; children: React.ReactNode; truoc?: React.ReactNode }> = ({ sx, sy, tx, ty, r, on = 1, sang = 0, co = 1.7, dem = 0.93, id, nen = "#F6EEDF", children, truoc }) => {
  const a = Math.atan2(ty - sy, tx - sx), lx = sx + Math.cos(a) * 95 * co, ly = sy + Math.sin(a) * 95 * co, dx = tx - lx, dy = ty - ly, D = Math.max(r + 4, Math.hypot(dx, dy)), g = Math.acos(r / D), q = Math.atan2(-dy, -dx), n = a + Math.PI / 2, m = 40 * co;
  const p1 = [tx + Math.cos(q + g) * r, ty + Math.sin(q + g) * r], p2 = [tx + Math.cos(q - g) * r, ty + Math.sin(q - g) * r], l1 = [lx + Math.cos(n) * m, ly + Math.sin(n) * m], l2 = [lx - Math.cos(n) * m, ly - Math.sin(n) * m], non = `M${l1} L${p2} L${p1} L${l2}Z`, non2 = `M${l1} L${p1} L${p2} L${l2}Z`;
  const cheo = (p1[0] - l1[0]) ** 2 + (p1[1] - l1[1]) ** 2 < (p2[0] - l1[0]) ** 2 + (p2[1] - l1[1]) ** 2, C0 = cheo ? non2 : non;
  return <div style={{ position: "absolute", left: 100, top: 216, width: PW, height: PH }}><div style={{ position: "absolute", inset: 0, borderRadius: 34, overflow: "hidden", background: nen }}>{children}
    <svg width={PW} height={PH} style={{ position: "absolute", left: 0, top: 0 }}><defs><filter id={`b${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={9} /></filter><mask id={`m${id}`} maskUnits="userSpaceOnUse" x={0} y={0} width={PW} height={PH}><rect width={PW} height={PH} fill="#fff" /><g filter={`url(#b${id})`} opacity={on}><circle cx={tx} cy={ty} r={r} fill="#000" /><path d={C0} fill="#000" opacity={0.45} /></g></mask></defs>
      <rect width={PW} height={PH} fill={DEM} opacity={dem * (1 - sang)} mask={`url(#m${id})`} /><g opacity={0.26 * on * (1 - sang)}><path d={C0} fill="#FDE68A" /><circle cx={tx} cy={ty} r={r} fill="#FDE68A" /></g></svg></div>
    {truoc}
    <div style={{ position: "absolute", left: 0, top: -40, width: PW, height: PH + 40, overflow: "hidden", borderRadius: 34, zIndex: 3 }}><div style={{ position: "absolute", left: sx - 100 * co, top: sy - 55 * co + 40, transform: `rotate(${(a * 180) / Math.PI}deg)`, transformOrigin: `${100 * co}px ${55 * co}px` }}><Den size={220 * co} /></div></div>
  </div>;
};
/** con số có mặt mũi: gat = đang gật đầu, lac = đang lắc đầu */
const SoMat: React.FC<{ so: React.ReactNode; h: number; w?: number; c?: string; buon?: boolean; dong?: number; lech?: number; size?: number }> = ({ so, h: HH, w: W = 176, c = C.acc, buon, dong = 0, lech = 0, size = 92 }) => {
  const f = useCurrentFrame(), v = Math.sin((f + lech) / 3.6) * dong, gx = buon ? v * 15 : 0, gy = buon ? 0 : v * 13 + 5 * dong;
  return <div style={{ position: "relative", width: W, height: HH, borderRadius: "30px 30px 0 0", background: c, boxShadow: "inset -20px 0 0 rgba(28,16,8,.15), inset 9px 11px 0 rgba(255,255,255,.26)", transform: buon ? undefined : `scaleY(${1 - 0.035 * (1 + v) * dong})`, transformOrigin: "50% 100%" }}>
    <svg width={W} height={130} viewBox="0 0 176 130" style={{ position: "absolute", left: 0, top: 10, transform: `translate(${gx}px, ${gy}px)`, overflow: "visible" }}><ellipse cx={58} cy={52} rx={16} ry={18} fill="#fff" /><ellipse cx={118} cy={52} rx={16} ry={18} fill="#fff" /><circle cx={58 + gx * 0.2} cy={56 + gy * 0.25} r={8.5} fill="#1C1917" /><circle cx={118 + gx * 0.2} cy={56 + gy * 0.25} r={8.5} fill="#1C1917" /><path d={buon ? "M66 102 Q88 82 110 102" : "M62 84 Q88 112 114 84"} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" />{buon && <path d="M40 30 L70 38 M136 30 L106 38" stroke="#fff" strokeWidth={7} strokeLinecap="round" />}</svg>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: Math.min(60, HH * 0.09), textAlign: "center", ...TO(size, "#fff") }}>{so}</div>
  </div>;
};
const Moc0: React.FC<{ w?: number }> = ({ w: W = 120 }) => <svg width={W} height={W * 0.5} viewBox="0 0 120 60" style={{ display: "block", overflow: "visible" }}><path d="M60 30 V18 Q60 4 72 6 Q82 10 74 20" stroke="#8A817A" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M8 58 Q30 34 60 30 Q90 34 112 58" stroke="#B7793C" strokeWidth={10} fill="none" strokeLinecap="round" /></svg>;
const BA = 268, BB = 560, KC = 12, X0 = 372, CW = 33.4;
/** hai dãy cột 30 ngày, đứng trên hai kệ gỗ; cùng một tỷ lệ */
const HaiKe: React.FC<{ mA: (d: number) => number; mB: number }> = ({ mA, mB }) => <svg width={PW} height={PH} style={{ position: "absolute", left: 0, top: 0 }}>
  {Array.from({ length: 7 }, (_, r) => <path key={r} d={`M0 ${r * 92 + 30} H${PW}`} stroke="#E8DCC5" strokeWidth={5} />)}
  {[BA, BB].map((y, k) => <g key={y}><rect x={X0 - 22} y={y} width={CW * 30 + 44} height={20} rx={6} fill="#B7793C" /><rect x={X0 - 22} y={y + 12} width={CW * 30 + 44} height={8} rx={4} fill={BONG} opacity={0.2} />{Array.from({ length: 30 }, (_, d) => { const v = k ? 9 : cao(d) ? 20 : 2; return <g key={d} opacity={k ? mB : mA(d)}><rect x={X0 + d * CW + 3} y={y - v * KC} width={CW - 6} height={v * KC} rx={5} fill={k ? SKY : C.acc} /><rect x={X0 + d * CW + CW - 11} y={y - v * KC} width={8} height={v * KC} rx={3} fill={BONG} opacity={0.15} /></g>; })}</g>)}
</svg>;

/* ---------- 00. Số nào cũng gật, kho đầy mẫu A, màn hình tối trừ một góc ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), het = w(b, 5, "hết"), toi = muot(f, t7 - 4, t7 + 14, 0, 1);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Tin chắc: <Acc>khách mê mẫu A</Acc></>} steps={[[t2 - 2, <>Số nào <Acc c={XANH}>cũng gật</Acc></>], [t1, <>Chỉ lọc <Acc>ngày A bán chạy</Acc></>]]} />
        <Ng at={0} x={96} size={450} {...CHI} mood="neutral" moc={[[10, "happy"]]} raise={nhac(f, 2, t1 - 12)} />
        <Khi den={t1 + 10}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, t1 - 4, t1 + 12, 0, 1100)}px)` }}>
          <Pop at={2} kieu="treo" style={{ left: 760, top: 250 }}><div style={{ width: 960, height: 20, borderRadius: 10, background: "#8A817A" }} /></Pop>{[0, 1].map((i) => <Pop key={i} at={2} kieu="cuon" style={{ left: 780 + i * 900, top: 256 }}><div style={{ width: 22, height: DAT0 - 256, background: "#8A817A", borderRadius: 8 }} /></Pop>)}
          {[0, 1, 2].map((i) => <Pop key={i} at={5 + i * 4} kieu="treo" style={{ left: 826 + i * 276, top: 252 }}><div style={{ transform: `rotate(${Math.sin(f / 13 + i) * 2.4}deg)`, transformOrigin: "50% 0" }}><div style={{ marginLeft: 82 }}><Moc0 w={120} /></div><div style={{ marginTop: -36 }}><Ao size={286} t="A" /></div></div></Pop>)}
          {[0, 1, 2].map((i) => { const u = ((f + i * 17) % 50) / 50; return <div key={i} style={{ position: "absolute", left: 890 + i * 276, top: 690 - u * 90, opacity: Math.sin(u * Math.PI) * ti(f, 16) }}><Icon name="heart" size={96} color={ROSE} /></div>; })}
        </div></Khi>
        {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: 632 + i * 197, top: DAT0 - 66 - 460, width: 192, height: 460, overflow: "hidden" }}><div style={{ position: "absolute", left: 8, top: 20, transform: `translateY(${450 * (1 - muot(f, t1 + 8 + i * 6, t1 + 26 + i * 6, 0, 1))}px)` }}><SoMat so={20} h={440} dong={ti(f, t2 - 4, 10)} lech={i * 1.4} /></div></div>)}
        {Array.from({ length: 6 }, (_, i) => <Pop key={i} at={t1 + 2 + i * 3} kieu="moc" style={{ left: 632 + i * 197, top: DAT0 - 66, width: 192 }}><div style={{ height: 66, background: "#57504A", borderRadius: "10px 10px 0 0", textAlign: "center", ...TO(44, "#fff"), lineHeight: "62px" }}>ngày {13 + i}</div></Pop>)}
        <Khi tu={t2 - 2}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: "absolute", left: 690 + i * 197, top: 246 + Math.sin((f + i * 5) / 5) * 6 }}><svg width={76} height={64}><path d="M8 34 L30 56 L68 10" stroke={EMERALD} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></div>)}</Khi>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      {/* kho: kệ A phình ra, kệ B cạn dần */}
      <Phase from={t3} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Chị <Acc>nhập thêm mẫu A</Acc></>} steps={[[t5, <>…mà mẫu B <Acc c={C.bad}>hết từ lâu</Acc></>], [t4, <>Ba tháng sau: <Acc c={C.bad}>đầy kho A</Acc></>]]} />
        <Pop at={t3} kieu="cuon" style={{ left: 104, top: 236 }}><KeKho cot={4} hang={3} o={206} cao={190} c="#A8703A" /></Pop>
        {Array.from({ length: 21 }, (_, i) => { const hop = i < 12, r = hop ? 2 - Math.floor(i / 4) : 2 - Math.floor((i - 12) / 3), q = hop ? i % 4 : (i - 12) % 3, x = 104 + 14 + q * 206 + (hop ? 14 : 116), y = 236 + (r + 1) * 190 - 184 + (hop ? 0 : 8); return <Di2 key={i} at={i < 5 ? t3 + 2 + i * 2 : t3 + 12 + (i - 5) * 4.4} x={x} y={y} z={hop ? 1 : 2}><Ao size={184} t="A" c={hop ? C.acc : "#8B4FD6"} /></Di2>; })}
        <Pop at={t3 + 2} kieu="cuon" style={{ left: 1376, top: 236 }}><KeKho cot={2} hang={3} o={208} cao={190} c="#A8703A" /></Pop>
        {Array.from({ length: 6 }, (_, i) => { const di = t3 + 26 + i * 15, u = kep((f - di) / 16); return u >= 1 ? null : <Pop key={i} at={t3 + 4 + i} kieu="moc" style={{ left: 1376 + 24 + (i % 2) * 208, top: 236 + (Math.floor(i / 2) + 1) * 190 - 184 }}><div style={{ transform: `translate(${u * u * 420}px, 0)`, opacity: 1 - u }}><Ao size={184} c={SKY} t="B" /></div></Pop>; })}
        <Khi tu={t5 + 2}><svg width={440} height={600} style={{ position: "absolute", left: 1376, top: 236 }}><path d="M14 0 L120 0 M14 0 L14 120 M14 0 L92 92 M58 0 Q52 40 14 52 M92 0 Q86 72 14 88" stroke="#A8A29E" strokeWidth={4} fill="none" /></svg></Khi>
        <Dau at={het} x={1398} y={470} size={74} goc={-9}>HẾT HÀNG</Dau>
        <Ng at={t3} x={952} size={410} {...CHI} mood="happy" moc={[[t4 + 26, "blank"], [het, "worried"]]} />
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* số có đủ trong máy, mắt chỉ nhìn một góc */}
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Số nằm sẵn <Acc>trong máy hết</Acc></>} steps={[[t7, <>Vậy sao <Acc c={C.bad}>không thấy?</Acc></>]]} />
        <Ng at={t6} x={96} size={470} {...CHI} mood="blank" moc={[[t7, "worried"]]} />
        <Pop at={t6} kieu="cuon" style={{ left: 660, top: 226, width: 1140, height: 610 }}>
          <svg width={1140} height={610} style={{ position: "absolute", left: 0, top: 0 }}><path d="M480 520 H660 L690 596 H450Z" fill="#94A3B8" /><path d="M570 520 H660 L690 596 H570Z" fill={BONG} opacity={0.14} /><rect x={380} y={586} width={380} height={24} rx={12} fill="#64748B" /><rect width={1140} height={536} rx={32} fill="#292524" /><rect x={26} y={26} width={1088} height={484} rx={16} fill="#fff" />
            {[250, 470].map((y, k) => <g key={y}>{Array.from({ length: 30 }, (_, d) => { const v = (k ? 9 : cao(d) ? 20 : 2) * 9.4; return <rect key={d} x={210 + d * 29} y={y - v} width={23} height={v * ti(f, t6 + 6 + d * 0.5, 10)} rx={4} fill={k ? SKY : C.acc} />; })}<path d={`M204 ${y + 3} H1086`} stroke="#A8A29E" strokeWidth={5} strokeLinecap="round" /></g>)}</svg>
          <div style={{ position: "absolute", left: 60, top: 130 }}><Ao size={126} t="A" /></div><div style={{ position: "absolute", left: 60, top: 350 }}><Ao size={126} c={SKY} t="B" /></div>
          <svg width={1140} height={536} style={{ position: "absolute", left: 0, top: 0 }}><defs><mask id="mh"><rect width={1140} height={536} fill="#fff" /><circle cx={644} cy={158} r={150 + 500 * (1 - toi)} fill="#000" /></mask></defs><rect x={26} y={26} width={1088} height={484} rx={16} fill={DEM} opacity={0.93 * toi} mask="url(#mh)" /></svg>
          {[[300, 380], [900, 380], [980, 130]].map(([x, y], i) => <Pop key={i} at={t7 + 12 + i * 5} kieu="moc" style={{ left: x, top: y - 80, ...TO(130, "#FDE68A") }}>?</Pop>)}
        </Pop>
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};
/** áo ném từ bên phải vào kệ */
const Di2: React.FC<{ at: number; x: number; y: number; z?: number; children: React.ReactNode }> = ({ at, x, y, z, children }) => { const f = useCurrentFrame(), k = kep((f - at) / 12), u = 1 - (1 - k) ** 2; return f < at ? null : <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: ti(f, at, 5), transform: `translate(${x + (1 - u) * 260}px, ${y - Math.sin(u * Math.PI) * 34}px) rotate(${(1 - u) * 24}deg)` }}>{children}</div>; };

/* ---------- 01. Kho tối và cây đèn pin; nam châm chỉ hút số vừa ý ---------- */
const NamCham: React.FC<{ w?: number; rung?: number }> = ({ w: W = 420, rung = 0 }) => <svg width={W} height={W * 0.86} viewBox="0 0 420 361" style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${rung} 200 180)`}><path d="M330 20 H170 A160 160 0 0 0 170 341 H330 V241 H170 A60 60 0 0 1 170 120 H330Z" fill="#DC2626" /><path d="M330 241 H170 A60 60 0 0 1 110 180 H10 A160 160 0 0 0 170 341 H330Z" fill={BONG} opacity={0.15} /><path d="M330 20 H400 V120 H330Z M330 241 H400 V341 H330Z" fill="#E2E8F0" /><path d="M330 92 H400 V120 H330Z M330 313 H400 V341 H330Z" fill={BONG} opacity={0.15} /><path d="M42 146 Q66 52 170 42 H310" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.45} /></g></svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11);
  const sang = muot(f, t5, t5 + 26, 0, 1), on = muot(f, t1 + 4, t1 + 12, 0, 1), q = muot(f, t2 - 14, t3 - 4, 0, 1), ve = muot(f, t3 + 2, t3 + 26, 0, 1), XH = X0 + CW * 15;
  const lx = 640 + Math.sin(q * Math.PI * 1.7) * 330 + q * 260, ly = 440 - Math.sin(q * Math.PI * 2.2) * 170, tx = lx + (XH - lx) * ve, ty = ly + (150 - ly) * ve;
  const mo = (d: number) => cao(d) ? 1 - 0.72 * ti(f, t7) + 0.72 * ti(f, t8) : 1 - 0.72 * ti(f, t6) + 0.72 * ti(f, t7), mB = 1 - 0.72 * ti(f, t6) + 0.72 * ti(f, t8), hut = w(b, 11, "tìm") - 16;
  return (
    <>
      <Phase from={0} to={t10 - 2}>
        <Dau0 at={0} size={84} base={<>Dữ liệu là <Acc>cái kho tối</Acc></>} steps={[[t9, <>B hơn A <Acc c="#0369A1">cả trăm cái</Acc></>], [t8, <>Mẫu B: <Acc c="#0369A1">ngày nào cũng 9 cái</Acc></>], [t7, <>24 ngày còn lại: <Acc c={C.bad}>2 cái</Acc></>], [t6, <>Mẫu A: 6 ngày <Acc>20 cái</Acc></>], [t5, <>Bật đèn, coi <Acc>đủ 30 ngày</Acc></>], [t4, <>…máy đưa <Acc>đúng mấy ngày đó</Acc></>], [t2, <>Rọi chỗ nào, <Acc>thấy chỗ đó</Acc></>], [t1, <>Câu hỏi là <Acc c="#B45309">cây đèn pin</Acc></>]]} />
        <Phong id="kho" sx={240} sy={536} co={1.15} tx={tx} ty={ty} r={150} on={on} sang={sang} truoc={<>
          <Ng at={0} x={20} y={PH - 330} size={330} {...CHI} mood="neutral" moc={[[t4, "happy"], [t7, "blank"], [t9, "worried"]]} />
          <Khi den={t1 + 10}>{[[560, 130], [900, 330], [1330, 120]].map(([x, y], i) => <Pop key={i} at={4 + i * 6} kieu="moc" style={{ left: x, top: y, ...TO(200, "#6D5FA8") }}>?</Pop>)}</Khi>
          <Khi tu={t3} den={t5 + 6}><Bong at={t3} x={30} y={24} size={46} w={360}>Cho coi mấy ngày A bán chạy!</Bong></Khi>
          <Chu at={t6 + 2} x={XH - 250} y={34} w={260} size={60} c={C.acc}>20 cái</Chu><Chu at={t7 + 2} x={X0 + CW * 24} y={150} w={360} size={60} c={C.bad}>2 cái</Chu><Chu at={t8 + 2} x={X0 + CW * 15} y={356} w={700} size={60} c="#0369A1">đều đều 9 cái</Chu>
          {[["A", C.acc, 168, 70], ["B", SKY, 270, 368]].map(([n, c, v, y], i) => <React.Fragment key={i}><div style={{ position: "absolute", left: 1402, top: (y as number) + 6, opacity: sang }}><Ao size={130} c={c as string} t={n as string} /></div><div style={{ position: "absolute", left: 1526, top: (y as number) + 20, width: 184, textAlign: "center", opacity: ti(f, t9 + i * 6), ...TO(i ? 86 : 74, i ? "#0369A1" : C.acc), fontVariantNumeric: "tabular-nums" }}>{Math.round(muot(f, t9 + i * 6, t9 + i * 6 + 22, 0, v as number))}</div></React.Fragment>)}
        </>}><HaiKe mA={mo} mB={mB} /></Phong>
        <Note top={862} at={t5 + 10}>số cái bán mỗi ngày · số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={84} base={<>Đây là <Acc>thiên kiến xác nhận</Acc></>} steps={[[t11, <>Tin trước, <Acc c={C.bad}>tìm số sau</Acc></>]]} />
        <Ng at={t10} x={90} size={430} {...CHI} mood="happy" />
        <Pop at={t10 + 3} kieu="moc" style={{ left: 440, top: 410 }}><NamCham w={450} rung={Math.sin(f / 2) * 1.6 * ti(f, hut) * muot(f, hut + 30, hut + 50, 1, 0)} /></Pop>
        <Pop at={t11 - 2} kieu="xoay" style={{ left: 478, top: 268, width: 400 }}><div style={{ height: 112, borderRadius: 24, background: "#DC2626", textAlign: "center", boxShadow: "inset 0 8px 0 rgba(255,255,255,.25), inset 0 -11px 0 rgba(28,16,8,.15)", ...TO(62, "#fff"), lineHeight: "106px" }}>tin mẫu A</div></Pop>
        {([[20, 0, 1163, 161], [2, 1, 1070, 0], [20, 0, 1349, 161], [9, 1, 1256, 0], [20, 0, 1535, 161], [2, 1, 1442, 0], [9, 1, 1628, 0]] as const).map(([n, x, X, Y], i) => { const g = x === 0, k = g ? muot(f, hut + i * 4, hut + i * 4 + 20, 0, 1) ** 2 : 0, i3 = i / 2, X1 = 866 + (i3 === 1 ? 124 : 0), Y1 = i3 === 1 ? 500 : i3 === 0 ? 390 : 626, x0 = X, y0 = DAT0 - 190 - Y; return <Pop key={i} at={t10 + 4 + (g ? 12 : 0) + i * 2} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0, zIndex: g ? 3 : 1 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x0 + (X1 - x0) * k}px, ${y0 + (Y1 - y0) * k}px) scale(${1 - 0.18 * k})`, transformOrigin: "0 50%" }}><Cau so={n} c={g ? EMERALD : "#94A3B8"} buon={!g} /></div></Pop>; })}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};
const Cau: React.FC<{ so: number; c: string; buon?: boolean }> = ({ so, c, buon }) => <div style={{ position: "relative", width: 190, height: 190 }}><svg width={190} height={190} viewBox="0 0 190 190" style={{ position: "absolute", left: 0, top: 0 }}><circle cx={95} cy={95} r={92} fill={c} /><path d="M150 22 A92 92 0 0 1 95 187 A92 92 0 0 1 20 148 Q120 170 150 22Z" fill={BONG} opacity={0.14} /><path d="M32 74 Q44 34 84 24" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.5} /><circle cx={68} cy={52} r={9} fill="#fff" /><circle cx={122} cy={52} r={9} fill="#fff" /><path d={buon ? "M76 82 Q95 68 114 82" : "M74 70 Q95 90 116 70"} stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 82, textAlign: "center", ...TO(76, "#fff") }}>{so}</div></div>;

/* ---------- 02. Đèn rọi thiếu người; quán chỉ còn người khen; 100 khách tách làm hai ---------- */
const NGUOI = [["short", SKY], ["bob", "#EC4899"], ["long", EMERALD], ["glasses", C.acc], ["curly", AMBER], ["bun", "#0D9488"], ["short", "#F97316"], ["long", SLATE], ["curly", "#8B5CF6"], ["glasses", "#0284C7"]] as const;
/** người tí hon: c = màu áo, mat 0 thường · 1 cười · −1 mếu */
const TiHon: React.FC<{ c: string; mat: number }> = ({ c, mat }) => <g><path d="M-23 40 Q-23 4 0 4 Q23 4 23 40Z" fill={c} /><path d="M6 5 Q23 8 23 40 H10 Q14 18 6 5Z" fill={BONG} opacity={0.13} /><circle cy={-13} r={17} fill={c} /><circle cy={-13} r={17} fill="#fff" opacity={0.72} /><circle cx={-6} cy={-16} r={2.4} fill="#292524" /><circle cx={6} cy={-16} r={2.4} fill="#292524" /><path d={mat > 0 ? "M-7 -9 Q0 -1 7 -9" : mat < 0 ? "M-7 -4 Q0 -12 7 -4" : "M-5 -6 H5"} stroke="#292524" strokeWidth={2.8} strokeLinecap="round" fill="none" /></g>;
const LOAI = Array.from({ length: 100 }, (_, i) => { const v = (i * 37 + 13) % 100; return v < 60 ? 0 : v < 96 ? 1 : 2; }), THU = LOAI.map((k, i) => LOAI.slice(0, i).filter((x) => (k === 0 ? x === 0 : x !== 0)).length);
const ChoTrong: React.FC<{ size?: number; c?: string }> = ({ size = 260, c = "#A8A29E" }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><path d="M34 34 a16 19 0 0 1 32 0 a16 22 0 0 1 -32 0Z M9 98 C9.6 80 17.5 73.4 38 68 C44 72.6 56 72.6 62 68 C82.5 73.4 90.4 80 91 98" fill="#fff" fillOpacity={0.5} stroke={c} strokeWidth={2.6} strokeDasharray="6 5" strokeLinecap="round" /><text x={50} y={46} textAnchor="middle" style={{ font: `800 26px ${DISPLAY}` }} fill={c}>?</text></svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), di = t7 + 4, khen = w(b, 8, "ba"), ho = muot(f, t5 - 4, t5 + 10, 0, 1);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dau0 at={0} size={84} base={<>Cây đèn thứ hai: <Acc c="#B45309">rọi thiếu người</Acc></>} />
        <Phong id="hang" sx={210} sy={330} tx={820 - 60 * (1 - muot(f, 0, 24, 0, 1))} ty={400} r={260} co={2} nen="#EFE3CC"><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60, background: "#C9A877" }} />{NGUOI.slice(0, 6).map(([l, c], i) => <Pop key={i} at={i * 2} kieu="moc" style={{ left: 560 + i * 190, top: 260 + (i % 2) * 20 }}><Person size={310} look={l} shirt={c} mood={i < 3 ? "happy" : "worried"} /></Pop>)}</Phong>
      </Phase>
      <Phase from={t1} to={t6 - 2}>
        <Dau0 at={t1} size={84} base={<>Quán hỏi khách <Acc>đang ngồi ăn</Acc></>} steps={[[t5, <>Người chê <Acc c={C.bad}>đâu còn ngồi đó</Acc></>], [s(b, 4), <>Khoan…</>], [t3, <>Vậy là <Acc>quán ngon?</Acc></>], [t2, <>10 người, <Acc c={XANH}>9 người khen</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 216, width: 1720, height: 620, borderRadius: 34, overflow: "hidden", background: "#FDE7C7" }}>
          {Array.from({ length: 5 }, (_, i) => <React.Fragment key={i}><div style={{ position: "absolute", left: 118 + i * 230, top: 0, width: 6, height: 34, background: "#78350F" }} /><div style={{ position: "absolute", left: 92 + i * 230, top: 30, width: 58, height: 26, borderRadius: "30px 30px 6px 6px", background: "#DC2626" }} /></React.Fragment>)}
          {[0, 1].map((r) => <React.Fragment key={r}>{NGUOI.slice(r * 5, r * 5 + 5).map(([l, c], i) => { const n = r * 5 + i, che = n === 7; return <Pop key={n} at={t1 + n * 1.5} kieu="moc" style={{ left: 22 + i * 232 + r * 26, top: 82 + r * 256 }}><Tuoi at={t2 + 4 + n * 3} che={che} look={l} shirt={c} /></Pop>; })}<div style={{ position: "absolute", left: 0, top: 292 + r * 256, width: 1220, height: r ? 72 : 30, background: r ? "#B45309" : "#C2702B", boxShadow: "inset 0 8px 0 rgba(255,255,255,.2)" }} />{Array.from({ length: 5 }, (_, i) => <svg key={i} width={96} height={50} viewBox="0 0 96 50" style={{ position: "absolute", left: 90 + i * 232 + r * 26, top: 254 + r * 256 }}><path d="M4 14 H92 Q88 46 64 48 H32 Q8 46 4 14Z" fill={["#DC2626", "#0EA5E9", "#fff", "#F59E0B", "#10B981"][(i + r * 2) % 5]} /><ellipse cx={48} cy={14} rx={44} ry={8} fill="#FDE68A" /></svg>)}</React.Fragment>)}
          {/* ngoài phố: tối, tới khi nhớ ra người đã bỏ đi */}
          <div style={{ position: "absolute", left: 1220, top: 0, width: 500, height: 620, background: "#3B3566", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 72, background: "#231F40" }} /><svg width={500} height={620} style={{ position: "absolute", left: 0, top: 0 }}><circle cx={410} cy={84} r={42} fill="#FDE68A" opacity={0.4 + 0.6 * ho} /><circle cx={428} cy={72} r={36} fill="#3B3566" /><path d="M70 120 H124 M97 120 V548" stroke="#8A817A" strokeWidth={14} strokeLinecap="round" /><path d="M60 120 H134 L150 176 H44Z" fill="#FBBF24" opacity={0.35 + 0.65 * ho} /><path d="M44 176 H150 L320 548 H-120Z" fill="#FDE68A" opacity={0.25 * ho} /></svg>
            {([["curly", "#64748B", 40], ["bob", "#78716C", 200], ["short", "#7C8CA0", 356]] as const).map(([l, c, x], i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t5 - 2 + i * 5, 10), transform: `translate(${x + muot(f, t5, t6 + 20, -60, 70)}px, ${560 - 250 - Math.abs(Math.sin((f + i * 6) / 6)) * 9}px)` }}><Person size={250} look={l} shirt={c} mood="worried" /></div>)}
            <Khi tu={t2} den={t5 + 4}><div style={{ position: "absolute", left: 0, width: 500, top: 210, textAlign: "center", ...TO(220, "#7C72B8") }}>?</div></Khi></div>
          <div style={{ position: "absolute", left: 1206, top: 0, width: 28, height: 620, background: "#8A5527" }} />
        </div>
        <Note top={862}>tình huống & số minh hoạ</Note>
      </Phase>
      {/* 100 khách: 60 ra về, 40 ở lại */}
      <Phase from={t6} to={t11 - 2}>
        <Dau0 at={t6} size={84} base={<>Giả sử có <Acc>100 khách</Acc></>} steps={[[t10, <>Hỏi đủ 100: <Acc c={C.bad}>36% khen</Acc></>], [t9, <>Hỏi trong quán: <Acc c={XANH}>90% khen</Acc></>], [t8, <>40 người <Acc>ở lại</Acc></>], [t7, <>60 người chê, <Acc c={C.bad}>đi rồi</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 216, width: 960, height: 620, borderRadius: 34, background: "#FDE7C7", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 78, background: "#B45309", textAlign: "center", ...TO(50, "#fff"), lineHeight: "74px" }}>trong quán</div></div>
        <div style={{ position: "absolute", left: 1080, top: 216, width: 740, height: 620, borderRadius: 34, background: pha(f, t10, "#3B3566", "#FBD5D5", 14), overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 78, background: pha(f, t10, "#231F40", "#B91C1C", 14), textAlign: "center", ...TO(50, "#fff"), lineHeight: "74px" }}>đã bỏ đi</div></div>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{LOAI.map((k, i) => { const n = THU[i], x0 = 142 + (i % 20) * 46, y0 = 396 + Math.floor(i / 20) * 76, a = k === 0 ? di + n * 0.55 : t8 + 2, u = k === 0 ? muot(f, a, a + 26, 0, 1) : muot(f, a, a + 20, 0, 1), x1 = k === 0 ? 1124 + (n % 12) * 59.5 : 158 + (n % 10) * 94, y1 = k === 0 ? 396 + Math.floor(n / 12) * 76 : 396 + Math.floor(n / 10) * 100, hien = ti(f, t6 + (i % 20) * 0.7, 6), S = (k === 0 ? 0.95 : 0.95 + 0.3 * u) * hien, xanh = ti(f, khen + (n % 10) * 1.2), doi = ti(f, a, 8); return <g key={i} transform={`translate(${x0 + (x1 - x0) * u} ${y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * (k ? 0 : 26)}) scale(${S})`}><TiHon c={k === 0 ? pha(doi, 0, "#94A3B8", "#EF4444", 1) : k === 1 ? pha(xanh, 0, "#94A3B8", EMERALD, 1) : "#94A3B8"} mat={k === 0 ? (doi > 0.5 ? -1 : 0) : k === 1 && xanh > 0.5 ? 1 : 0} /></g>; })}</svg>
        <div style={{ position: "absolute", left: 100, top: 226, width: 960, textAlign: "center", ...TO(98) }}><Swap at={t6 + 4} base={<>100 khách</>} steps={[[t10, <><Acc c={C.bad}>36/100</Acc></>], [t9, <><Acc c={XANH}>36/40</Acc></>], [khen, <>40 người, <Acc c={XANH}>36 khen</Acc></>], [t8, <>40 người</>]]} /></div>
        <Khi tu={w(b, 7, "Sáu")}><div style={{ position: "absolute", left: 1080, top: 226, width: 740, textAlign: "center", ...TO(98, pha(f, t10, "#FCA5A5", "#B91C1C", 14)) }}>60 chê</div></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      {/* micro chỉ với tới người còn ngồi */}
      <Phase from={t11}>
        <Dat y={DAT0} />
        <Dau0 at={t11} size={84} base={<>Đây là <Acc>thiên kiến kẻ sống sót</Acc></>} steps={[[t12, <>Chỉ hỏi được <Acc c={C.bad}>người còn ở lại</Acc></>]]} />
        <Ng at={t11} x={96} size={420} shirt="#44403C" look="bun" mood="neutral" />
        <Pop at={t11 + 5} kieu="moc" style={{ left: 440, top: 560, zIndex: 4 }}><svg width={270} height={210} viewBox="0 0 270 210" style={{ overflow: "visible" }}><path d="M24 196 L176 66" stroke="#44403C" strokeWidth={30} strokeLinecap="round" /><path d="M24 188 L170 62" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.25} /><circle cx={204} cy={44} r={46} fill="#94A3B8" /><path d="M172 14 L236 76 M164 36 L214 86 M194 0 L248 52 M238 14 L174 78 M248 36 L198 88 M214 0 L160 52" stroke="#64748B" strokeWidth={5} /><path d="M222 2 A46 46 0 0 1 204 90 A60 60 0 0 0 222 2Z" fill={BONG} opacity={0.2} /></svg></Pop>
        <Ng at={t11 + 3} x={690} size={380} shirt={SKY} look="curly" mood="happy" />
        <Bong at={t11 + 10} x={880} y={262} size={66} c={EMERALD}>Ngon lắm!</Bong>
        {[0, 1, 2].map((i) => <Pop key={i} at={t11 + 8 + i * 6} kieu="moc" style={{ left: 1140 + i * 228, top: DAT0 - 380 }}><div style={{ position: "relative", width: 230, height: 380 }}><div style={{ position: "absolute", left: 0, top: 24 }}><ChoTrong size={226} c={DOI(f, t12)} /></div><svg width={230} height={150} style={{ position: "absolute", left: 0, top: 230 }}><rect x={20} y={14} width={190} height={30} rx={10} fill="#B7793C" /><rect x={20} y={34} width={190} height={10} rx={5} fill={BONG} opacity={0.2} /><path d="M42 44 V150 M188 44 V150" stroke="#8A5527" strokeWidth={20} /></svg></div></Pop>)}
      </Phase>
    </>
  );
};
const DOI = (f: number, at: number) => pha(f, at, "#A8A29E", "#DC2626", 12);
/** khách trong quán: khen thì cười, có tim bay lên */
const Tuoi: React.FC<{ at: number; che: boolean; look: "short" | "bob" | "long" | "glasses" | "curly" | "bun"; shirt: string }> = ({ at, che, look, shirt }) => { const f = useCurrentFrame(), k = ti(f, at); return <div style={{ position: "relative", width: 216, height: 216 }}>{k < 1 && <Person size={216} look={look} shirt={shirt} mood="neutral" style={{ position: "absolute" }} />}<Person size={216} look={look} shirt={shirt} mood={che ? "blank" : "happy"} style={{ position: "absolute", opacity: k }} />{!che && <Pop at={at} kieu="moc" style={{ left: 156, top: 2, zIndex: 3 }}><Icon name="heart" size={74} color={ROSE} /></Pop>}</div>; };

/* ---------- 03. Phòng họp, thước mục tiêu, mỏ neo, lật phiếu cùng lúc ---------- */
const HOP = [["short", SKY, 8.5, "8,5"], ["long", EMERALD, 11, "11"], ["glasses", C.acc, 14, "14"], ["bun", AMBER, 9.5, "9,5"]] as const;
const TX = (v: number) => 340 + (v - 8) * 206;
/** thước ngang 8 tới 14 tỷ treo trên tường */
const Thuoc: React.FC<{ at: number }> = ({ at }) => <Pop at={at} kieu="quet" style={{ left: 240, top: 314, width: 1440, height: 76 }}><div style={{ height: 76, borderRadius: 16, background: "#FCD34D", boxShadow: "inset 0 8px 0 rgba(255,255,255,.4), inset 0 -10px 0 rgba(28,16,8,.13)" }} /><svg width={1440} height={76} style={{ position: "absolute", left: 0, top: 0 }}>{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${100 + i * 103} 0 V${i % 2 ? 18 : 28}`} stroke="#78350F" strokeWidth={5} />)}</svg>{Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", left: 40 + i * 206, top: 22, width: 120, textAlign: "center", ...TO(44, "#78350F") }}>{8 + i}</div>)}</Pop>;
const Ghim: React.FC<{ v: number; chu: React.ReactNode; c: string; w?: number }> = ({ v, chu, c, w: W = 160 }) => <div style={{ position: "absolute", left: TX(v) - W / 2, top: 221, width: W, height: 100 }}><svg width={W} height={100} style={{ position: "absolute" }}><path d={`M16 0 H${W - 16} Q${W} 0 ${W} 16 V62 Q${W} 78 ${W - 16} 78 H${W / 2 + 16} L${W / 2} 98 L${W / 2 - 16} 78 H16 Q0 78 0 62 V16 Q0 0 16 0Z`} fill={c} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 0, textAlign: "center", ...TO(58, "#fff"), lineHeight: "76px" }}>{chu}</div></div>;
const Neo: React.FC<{ size?: number }> = ({ size = 160 }) => <svg width={size} height={size * 1.1} viewBox="0 0 200 220" style={{ display: "block", overflow: "visible" }}><circle cx={100} cy={26} r={18} fill="none" stroke="#475569" strokeWidth={13} /><rect x={48} y={58} width={104} height={20} rx={10} fill="#475569" /><path d="M88 44 H112 V190 H88Z" fill="#475569" /><path d="M14 122 Q22 206 100 212 Q178 206 186 122 L160 142 Q148 182 100 184 Q52 182 40 142Z" fill="#475569" /><path d="M0 150 L14 104 L52 140Z M200 150 L186 104 L148 140Z" fill="#334155" /><path d="M103 44 H112 V184 Q150 180 160 142 L186 122 Q178 206 103 212Z" fill={BONG} opacity={0.22} /><path d="M94 50 V178" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} /></svg>;
const Bien2 = (f: number, k: number) => `M-20 ${k} ` + Array.from({ length: 46 }, (_, i) => `L${i * 40} ${(k + Math.sin(i / 1.8 + f / 15 + k) * 9).toFixed(1)}`).join(" ") + " V640 H-20Z";
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), lat = w(b, 9, "lật"), t10 = s(b, 10), t11 = s(b, 11), nem = w(b, 2, "mười"), k11 = w(b, 3, "kéo"), k13 = w(b, 3, "đẩy"), viet = w(b, 8, "tự");
  const keo = swing(f, k11, 11, 90), day = swing(f, k13, 11, 90), rung = f > nem + 13 ? Math.sin((f - nem - 13) * 1.4) * 7 * Math.max(0, 1 - (f - nem - 13) / 16) : 0;
  const nhac = muot(f, t7 - 2, t8 - 2, 0, 1), roiN = muot(f, t5 + 8, t5 + 30, 0, 1) ** 1.6, bx = 860 + Math.sin((f - t5) / 24) * 168 * muot(f, t5 + 26, t5 + 60, 0, 1) * (1 - nhac) + 165 * nhac * nhac, by = Math.sin(f / 15) * 7, ny = 338 + (398 - 338) * 0 + (74 * roiN) * (1 - nhac) + (roiN < 1 ? -60 * (1 - roiN) : 0) - 90 * nhac, nx = 860 + (bx - 860) * nhac;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dau0 at={0} size={84} base={<>Cái thứ ba: <Acc>trong phòng họp</Acc></>} steps={[[t4, <>12 <Acc c={C.bad}>ở đâu ra?</Acc></>], [t3, <>Ai cũng xoay <Acc>quanh số 12</Acc></>], [t1, <>Đặt <Acc>mục tiêu năm</Acc></>]]} />
        <Thuoc at={t1 - 4} />
        <Khi tu={nem - 1}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{([[11, keo, k11], [13, day, k13]] as const).map(([v, k, a]) => f >= a && <path key={v} d={`M${TX(12)} 260 H${TX(12) + (TX(v) - TX(12)) * k}`} stroke="#F87171" strokeWidth={12} strokeLinecap="round" strokeDasharray="2 20" />)}</svg>
          {f >= k11 && <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, k11), transform: `translateX(${206 * (1 - keo)}px)` }}><Ghim v={11} chu="11" c={EMERALD} w={130} /></div>}{f >= k13 && <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, k13), transform: `translateX(${-206 * (1 - day)}px)` }}><Ghim v={13} chu="13" c={C.acc} w={130} /></div>}
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${(1 - kep((f - nem) / 13) ** 2) * 60}px) rotate(${rung / 6}deg)`, transformOrigin: `${TX(12)}px 310px` }}><Ghim v={12} chu={f >= t4 + 4 ? "12?" : "12"} c={C.bad} w={170} /></div></Khi>
        {HOP.map(([l, c], i) => <Ng key={i} at={i * 3} x={130 + i * 432} y={DAT0 - 86 - 330} size={340} look={l} shirt={c} mood="neutral" moc={i === 0 ? [[nem - 4, "happy"], [t4 + 6, "worried"]] : [[t4 + i * 3, "blank"]]} />)}
        <Khi den={t3 + 4}><Bong at={w(b, 2, "miệng")} x={378} y={424} size={50}>12 tỷ nhé!</Bong></Khi>
        <Khi den={t4 + 2}><Bong at={k11 - 2} x={818} y={424} size={50} c={EMERALD}>11 thôi!</Bong><Bong at={k13 - 2} x={1244} y={424} size={50} c={C.acc}>13 đi!</Bong></Khi>
        <Pop at={0} kieu="cuon" style={{ left: 100, top: DAT0 - 96, width: 1720, zIndex: 3 }}><div style={{ height: 96, borderRadius: "20px 20px 0 0", background: "#B7793C", boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset 0 -20px 0 rgba(28,16,8,.13)" }} />{[260, 692, 1124, 1530].map((x, i) => <div key={i} style={{ position: "absolute", left: x, top: -20, width: 150, height: 34, borderRadius: 6, background: "#fff", boxShadow: "0 5px 0 rgba(28,16,8,.12)", transform: "skewX(-14deg)" }} />)}</Pop>
        <Note top={862}>tình huống & số minh hoạ · đơn vị tỷ đồng</Note>
      </Phase>
      {/* mỏ neo 12 tỷ giữ cả thuyền */}
      <Phase from={t5} to={t8 - 2}>
        <Dau0 at={t5} size={84} base={<>Con số đầu tiên: <Acc>cái mỏ neo</Acc></>} steps={[[t7, <>Gỡ ra <Acc c={XANH}>dễ lắm</Acc></>], [t6, <>Cả thuyền <Acc>quanh quẩn chỗ đó</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 216, width: PW, height: PH, borderRadius: 34, overflow: "hidden", background: "linear-gradient(#DDF2FD,#F6FBFF)" }}>
          <svg width={PW} height={PH} style={{ position: "absolute", left: 0, top: 0 }}><circle cx={1560} cy={96} r={50} fill="#FBBF24" /><g transform={`translate(${f * 0.3} 0)`} fill="#fff"><ellipse cx={210} cy={86} rx={92} ry={26} /><ellipse cx={250} cy={66} rx={52} ry={30} /></g><path d={Bien2(f, 306)} fill="#7DD3FC" /></svg>
          {[[11, 74], [13, 1486]].map(([v, x], i) => <Khi key={v} tu={t6 - 2 + i * 6}><div style={{ position: "absolute", left: x, top: 190 + Math.sin(f / 13 + i * 2) * 8 }}><svg width={160} height={190} viewBox="0 0 160 190"><path d="M80 0 V50" stroke="#78716C" strokeWidth={8} /><circle cx={80} cy={10} r={12} fill="#FBBF24" /><path d="M46 48 H114 L146 150 Q80 178 14 150Z" fill={i ? C.acc : EMERALD} /><path d="M98 48 H114 L146 150 Q124 162 100 164Z" fill={BONG} opacity={0.16} /></svg><div style={{ position: "absolute", left: 0, width: 160, top: 74, textAlign: "center", ...TO(66, "#fff") }}>{v}</div></div></Khi>)}
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${bx - 440}px, ${by}px) rotate(${Math.sin(f / 19) * 1.6}deg)`, transformOrigin: "440px 330px" }}>
            {HOP.map(([l, c], i) => <Pop key={i} at={t5 + i * 2} kieu="moc" style={{ left: 88 + i * 176, top: 34 }}><Person size={226} look={l} shirt={c} mood={f > t7 + 4 ? "happy" : "neutral"} /></Pop>)}
            <svg width={880} height={170} viewBox="0 0 880 170" style={{ position: "absolute", left: 0, top: 210, overflow: "visible" }}><path d="M0 14 H880 Q860 120 770 160 H110 Q20 120 0 14Z" fill="#B7793C" /><path d="M24 96 H856 Q832 134 770 160 H110 Q48 134 24 96Z" fill="#DC2626" /><path d="M0 14 H880 L874 42 H6Z" fill="#8A5527" /><path d="M700 14 H880 Q860 120 770 160 H640 Q700 100 700 14Z" fill={BONG} opacity={0.13} /><path d="M46 66 H600" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.35} /></svg>
          </div>
          <svg width={PW} height={PH} style={{ position: "absolute", left: 0, top: 0 }}><path d={Bien2(f, 346)} fill="#38BDF8" opacity={0.78} /><path d={Bien2(f + 30, 470)} fill="#0EA5E9" opacity={0.45} /><path d="M-10 620 V574 Q300 548 620 572 T1240 566 T1730 574 V620Z" fill="#E8CF9A" /><path d={`M${bx} 366 Q${(bx + nx) / 2 + (nx - bx) * 0.2} ${(366 + ny) / 2 + 20} ${nx} ${ny + 16}`} stroke="#334155" strokeWidth={13} strokeDasharray="18 9" fill="none" strokeLinecap="round" /></svg>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${nx - 84}px, ${ny}px) rotate(${(1 - roiN) * 12 + nhac * Math.sin(f / 4) * 5}deg)` }}><Neo size={168} /></div>
          <div style={{ position: "absolute", left: nx + 104, top: 428, opacity: ti(f, t5 + 26) * (1 - nhac), ...TO(120, "#fff") }}>12 tỷ</div>
        </div>
      </Phase>
      {/* tự viết rồi lật cùng lúc: số trải đều cả thước */}
      <Phase from={t8}>
        <Dau0 at={t8} size={84} base={<>Mỗi người <Acc>tự tính, viết ra giấy</Acc></>} steps={[[t11, <>Thấy ngay <Acc c={C.bad}>chỗ cần cãi</Acc></>], [t10, <>Lệch nhau <Acc c={XANH}>càng tốt</Acc></>], [lat - 2, <>Rồi <Acc>lật cùng lúc</Acc></>]]} />
        <Thuoc at={t8 + 1} />
        {HOP.map(([l, c, v, t], i) => { const p = muot(f, lat, lat + 16, 0, 1), mo = p > 0.5, cai = i === 0 || i === 2, nhun = cai && f > t11 ? Math.sin((f - t11) / 3.4) * 9 * muot(f, t11 + 20, t11 + 50, 1, 0) : 0; return <React.Fragment key={i}>
          <div style={{ opacity: cai ? 1 : 1 - 0.55 * ti(f, t11, 12) }}><Ng at={t8 + i * 2} x={120 + i * 432} y={DAT0 - 86 - 330} size={340} look={l} shirt={c} mood="neutral" moc={[[t10, "happy"], ...(cai ? [[t11 + 4, "worried"] as [number, "worried"]] : [])]} /></div>
          <Pop at={viet - 8 + i * 4} kieu="moc" style={{ left: 176 + i * 432, top: DAT0 - 236, zIndex: 4 }}><div style={{ width: 230, height: 190, borderRadius: 22, transform: `translateY(${nhun}px) scaleX(${Math.max(0.02, Math.abs(Math.cos(p * Math.PI))).toFixed(3)})`, background: mo ? "#fff" : c, boxShadow: `inset 0 0 0 9px ${c}, 0 16px 26px -12px rgba(28,16,8,.5)`, display: "grid", placeItems: "center", ...TO(mo ? 110 : 120, mo ? C.ink : "#fff") }}>{mo ? t : "?"}</div></Pop>
          <Khi tu={viet + i * 4} den={lat - 6}><div style={{ position: "absolute", left: 330 + i * 432 + Math.sin(f / 2.2 + i) * 16, top: DAT0 - 250 + Math.cos(f / 3 + i) * 7, zIndex: 5, transform: "rotate(-42deg)", transformOrigin: "0 100%" }}><svg width={150} height={34} viewBox="0 0 150 34"><path d="M0 17 L30 3 V31Z" fill="#F6DDB9" /><path d="M0 17 L11 12 V22Z" fill="#292524" /><rect x={30} y={3} width={94} height={28} fill="#FBBF24" /><rect x={30} y={22} width={94} height={9} fill={BONG} opacity={0.18} /><rect x={124} y={3} width={24} height={28} rx={6} fill="#FB7185" /></svg></div></Khi>
          <Khi tu={lat + 14 + i * 2}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-20 * (1 - swing(f, lat + 14 + i * 2, 11, 130))}px)` }}><Ghim v={v} chu={t} c={c} w={130} /></div></Khi>
        </React.Fragment>; })}
        <Khi tu={t11}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${TX(8.5)} 398 V418 H${TX(8.5) + (TX(14) - TX(8.5)) * muot(f, t11, t11 + 20, 0, 1)} V398`} stroke={C.bad} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></Khi>
        <Pop at={t8} kieu="cuon" style={{ left: 100, top: DAT0 - 96, width: 1720, zIndex: 3 }}><div style={{ height: 96, borderRadius: "20px 20px 0 0", background: "#B7793C", boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset 0 -20px 0 rgba(28,16,8,.13)" }} /></Pop>
        <Note top={862}>số minh hoạ · đơn vị tỷ đồng</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Xoay đèn sang chỗ khác: viết ngược, ai vắng mặt, tự ước trước ---------- */
const KhoHang: React.FC<{ w?: number }> = ({ w: W = 460 }) => <svg width={W} height={W * 0.72} viewBox="0 0 460 331" style={{ display: "block", overflow: "visible" }}><path d="M30 120 L230 14 L430 120 V328 H30Z" fill="#CBD5E1" /><path d="M360 83 L430 120 V328 H360Z" fill={BONG} opacity={0.12} /><path d="M8 128 L230 8 L452 128 L438 146 L230 36 L22 146Z" fill="#DC2626" /><rect x={96} y={166} width={268} height={162} fill="#44403C" />{[[110, 256], [186, 256], [262, 256], [148, 190], [224, 190]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={70} height={64} rx={5} fill="#D9A066" /><rect x={x + 28} y={y} width={14} height={64} fill="#F6E3C4" opacity={0.75} /><rect x={x + 54} y={y} width={16} height={64} fill={BONG} opacity={0.12} /></g>)}<path d="M96 166 H364 V184 H96Z" fill="#94A3B8" /></svg>;
const Phao: React.FC<{ size?: number; truoc?: boolean }> = ({ size = 700, truoc }) => { const A = "M20 90 A330 70 0 0 1 680 90", B = "M20 90 A330 70 0 0 0 680 90"; return <svg width={size} height={size * 0.27} viewBox="0 0 700 190" style={{ display: "block", overflow: "visible" }}><path d={truoc ? B : A} stroke="#F8FAFC" strokeWidth={62} fill="none" strokeLinecap="round" /><path d={truoc ? B : A} stroke="#DC2626" strokeWidth={62} fill="none" strokeDasharray="120 150" strokeDashoffset={-60} />{truoc && <path d="M30 116 A330 70 0 0 0 670 116" stroke={BONG} strokeWidth={14} fill="none" opacity={0.14} />}</svg>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), lat = w(b, 4, "đổi"), p = muot(f, lat, lat + 18, 0, 1), ng = p > 0.5, roi = w(b, 2, "rọi"), g = muot(f, roi - 4, roi + 30, 0, 1), goc = (207 + 126 * g) * Math.PI / 180, tat = [w(b, 0, "không"), w(b, 0, "được")], on = 1 - tat.reduce((a, t) => a + 0.6 * (muot(f, t - 3, t + 4, 0, 1) - muot(f, t + 4, t + 13, 0, 1)), 0);
  const quet = muot(f, t5, t6 - 4, 0, 1), ten = w(b, 9, "tự"), nghe = w(b, 9, "nghe"), vang = w(b, 8, "không");
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dau0 at={0} size={84} base={<>Mấy cái này <Acc c={C.bad}>không tắt được</Acc></>} steps={[[t2, <>Chỉ có cách <Acc>rọi qua chỗ khác</Acc></>], [t1, <>Ai <Acc>cũng dính</Acc></>]]} />
        <Phong id="xoay" sx={860} sy={450} tx={860 + Math.cos(goc) * 560} ty={530 + Math.sin(goc) * 500} r={215} on={on} co={1.6} nen="#EFE3CC" truoc={<>
          <Pop at={2} kieu="moc" style={{ left: 760, top: 450, zIndex: 2 }}><svg width={200} height={170}><path d="M100 10 L30 170 M100 10 L170 170 M100 10 V170" stroke="#94A3B8" strokeWidth={16} strokeLinecap="round" /></svg></Pop>
          <Ng at={1} x={1000} y={PH - 300} size={300} {...CHI} mood="worried" moc={[[t2, "neutral"], [roi + 14, "happy"]]} />
          <Khi tu={t1 - 2} den={t2 + 6}><Ng at={t1} x={1230} y={PH - 270} size={270} look="glasses" shirt={EMERALD} mood="worried" /><Ng at={t1 + 5} x={1440} y={PH - 270} size={270} look="short" shirt={SKY} mood="worried" /></Khi></>}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 50, background: "#C9A877" }} />
          {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: 140 + k * 990, top: 60 }}><div style={{ width: 430, height: 18, borderRadius: 9, background: "#8A817A" }} /><div style={{ marginLeft: 158, marginTop: -6 }}><Moc0 w={120} /></div><div style={{ marginLeft: 50, marginTop: -42, transform: `rotate(${Math.sin(f / 15 + k) * 1.8}deg)`, transformOrigin: "50% 0" }}><Ao size={330} c={k ? SKY : C.acc} t={k ? "B" : "A"} /></div></div>)}
        </Phong>
      </Phase>
      {/* tấm biển lật mặt, rồi soi từng thùng tìm số cho câu ngược */}
      <Phase from={t3} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Một: <Acc>viết ngược</Acc> điều mình tin</>} steps={[[t5, <>Tìm số cho <Acc c={C.bad}>câu ngược</Acc></>]]} />
        <Ng at={t3} x={96} size={430} {...CHI} mood="neutral" moc={[[lat + 10, "blank"], [t5, "neutral"]]} />
        <Pop at={t3 + 2} kieu="treo" style={{ left: 600, top: 226, width: 1200 }}><svg width={1200} height={60} style={{ position: "absolute", left: 0, top: -16 }}><path d="M180 0 V60 M1020 0 V60" stroke="#8A817A" strokeWidth={12} /></svg><div style={{ position: "relative", marginTop: 30, height: 196, borderRadius: 30, transform: `scaleY(${Math.max(0.02, Math.abs(Math.cos(p * Math.PI))).toFixed(3)})`, background: ng ? "#DC2626" : C.acc, boxShadow: "inset 0 12px 0 rgba(255,255,255,.22), inset 0 -18px 0 rgba(28,16,8,.16), 0 20px 30px -18px rgba(28,16,8,.5)", display: "grid", placeItems: "center", ...TO(ng ? 92 : 104, "#fff"), whiteSpace: "nowrap" }}><span>Khách {ng && <span style={{ color: "#FDE68A" }}>không </span>}mê mẫu A</span></div></Pop>
        {[0, 1, 2, 3].map((i) => { const x = 600 + i * 306, moN = muot(quet * 4.4, i + 0.2, i + 0.8, 0, 1); return <Pop key={i} at={t3 + 8 + i * 3} kieu="moc" style={{ left: x, top: DAT0 - 231 }}><Thung size={284} c={["#D9A066", "#CB9154", "#D9A066", "#CB9154"][i]} mo={moN} nhan={<span style={{ font: `800 50px ${DISPLAY}` }}>số</span>} /></Pop>; })}
        <Khi tu={t5 - 4}><div style={{ position: "absolute", left: 580 + quet * 960, top: 478 + Math.sin(f / 8) * 12, zIndex: 4 }}><Lup size={320} /></div></Khi>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Dau0 at={t6} size={84} base={<>Không ra: <Acc c={XANH}>tin chắc hơn</Acc></>} steps={[[t7, <>Tìm ra: <Acc>cứu một kho hàng</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 216, width: 850, height: 620, borderRadius: 34, overflow: "hidden", background: "#DDF5E8" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 78, background: "#059669", textAlign: "center", ...TO(52, "#fff"), lineHeight: "74px" }}>tìm không ra</div><Ng at={t6} x={60} y={542 - 420} size={420} {...CHI} mood="happy" /><Pop at={t6 + 5} kieu="moc" style={{ left: 470, top: 130 }}><div style={{ position: "relative" }}><Khien size={340} /></div></Pop></div>
        <div style={{ position: "absolute", left: 970, top: 216, width: 850, height: 620, borderRadius: 34, overflow: "hidden", background: "#E3F3FD" }}>
          <svg width={850} height={620} style={{ position: "absolute", left: 0, top: 0 }}><path d={Bien2(f, 380)} fill="#7DD3FC" /></svg>
          <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${Math.sin(f / 15) * 7 + 110 * (1 - muot(f, t7 + 2, t7 + 30, 0, 1))}px) rotate(${Math.sin(f / 21) * 1.5 + 7 * (1 - muot(f, t7 + 2, t7 + 30, 0, 1))}deg)`, transformOrigin: "425px 400px" }}><div style={{ position: "absolute", left: 75, top: 316, opacity: ti(f, t7 + 2) }}><Phao size={700} /></div><div style={{ position: "absolute", left: 175, top: 60 }}><KhoHang w={500} /></div><div style={{ position: "absolute", left: 75, top: 316, opacity: ti(f, t7 + 2) }}><Phao size={700} truoc /></div></div>
          <svg width={850} height={620} style={{ position: "absolute", left: 0, top: 0 }}><path d={Bien2(f + 20, 496)} fill="#0EA5E9" opacity={0.6} /></svg>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 78, background: "#0369A1", textAlign: "center", ...TO(52, "#fff"), lineHeight: "74px" }}>tìm ra</div>
        </div>
      </Phase>
      <Phase from={t8} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Hai: ai <Acc c={C.bad}>không có mặt?</Acc></>} />
        <Ng at={t8} x={96} size={430} {...CHI} mood="neutral" moc={[[vang + 6, "blank"]]} />
        <Pop at={t8 + 2} kieu="cuon" style={{ left: 580, top: 226, width: 1230, height: 610 }}><div style={{ position: "absolute", left: 150, top: 540, width: 30, height: 70, background: "#8A5527" }} /><div style={{ position: "absolute", right: 150, top: 540, width: 30, height: 70, background: "#8A5527" }} /><div style={{ position: "absolute", left: 0, top: 0, width: 1230, height: 560, borderRadius: 26, background: "#B7793C", boxShadow: "inset 0 9px 0 rgba(255,255,255,.25), inset -14px -14px 0 rgba(28,16,8,.13)" }} /><div style={{ position: "absolute", left: 32, top: 32, width: 1166, height: 496, borderRadius: 12, background: "#EAF4FB", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 100, background: SLATE, textAlign: "center", ...TO(58, "#fff"), lineHeight: "94px" }}>bảng khách hàng</div><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 50, background: "#CBDDE9" }} />
          {[0, 1, 2, 3].map((i) => { const x = 10 + i * 288; return i % 2 ? <Pop key={i} at={vang + i * 3} kieu="moc" style={{ left: x, top: 496 - 330 }}><ChoTrong size={284} c="#DC2626" /></Pop> : <div key={i} style={{ position: "absolute", left: x, top: 496 - 330 }}><Person size={284} look={i ? "long" : "curly"} shirt={i ? EMERALD : SKY} mood="happy" /></div>; })}</div></Pop>
        {["đã bỏ đi", "chưa từng mua"].map((t, i) => <Pop key={t} at={vang + 10 + i * 8} kieu="xoay" style={{ left: 612 + 10 + (i ? 3 : 1) * 288 - 30, top: 746 - 48, width: 344, zIndex: 3 }}><div style={{ height: 78, borderRadius: 18, background: "#DC2626", textAlign: "center", boxShadow: "0 10px 16px -9px rgba(28,16,8,.5), inset 0 6px 0 rgba(255,255,255,.22)", ...TO(48, "#fff"), lineHeight: "74px" }}>{t}</div></Pop>)}
      </Phase>
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Ba: <Acc>tự ước trước</Acc></>} steps={[[w(b, 9, "rồi"), <>…rồi mới <Acc>nghe số người khác</Acc></>]]} />
        <Ng at={t9} x={150} size={520} {...CHI} mood="neutral" moc={[[nghe + 6, "happy"]]} />
        <Pop at={ten - 4} kieu="moc" style={{ left: 640, top: DAT0 - 380 }}><div style={{ width: 400, height: 380, borderRadius: "26px 26px 0 0", background: "#fff", boxShadow: `inset 0 0 0 12px ${ROSE}, 0 18px 30px -14px rgba(28,16,8,.4)` }}><div style={{ textAlign: "center", paddingTop: 44, ...TO(56, C.ink2) }}>mình ước</div><div style={{ textAlign: "center", clipPath: `inset(-20px ${100 - 100 * muot(f, ten + 4, ten + 22, 0, 1)}% -20px 0)`, ...TO(142) }}>9,5 tỷ</div></div></Pop>
        <Pop at={t9 + 2} kieu="cuon" style={{ left: 1390, top: DAT0 - 576 }}><Cua size={360} c={SKY} mo={muot(f, nghe - 10, nghe + 8, 0, 1)} trong={<div style={{ marginTop: 236, marginLeft: 44 }}><Person size={324} look="short" shirt={AMBER} mood="happy" /></div>} /></Pop>
        <Bong at={nghe + 2} x={1060} y={232} size={76} c="#0369A1" duoi="phai">12 tỷ!</Bong>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Mid at={0} top={130} size={56}>Câu hỏi ngược hay bị <Acc>bỏ qua</Acc></Mid>{([["sheet", "lọc lại bảng", w(b, 1, "lọc")], ["clock", "nhờ người kéo số", w(b, 1, "nhờ")]] as ["sheet" | "clock", string, number][]).map(([ic, t, at], i) => <Pop key={t} at={at} style={{ left: 330 + i * 640, top: 280, width: 620 }}><Card style={{ height: 360, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}><Icon name={ic} size={150} color={i ? AMBER : EMERALD} /><div style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></Card></Pop>)}</Phase>
      <Phase from={t2} to={t5 - 2}>
        <Pop at={t2} style={{ left: 260, top: 95, width: 1400 }}><AppWindow title="Chat"><div style={{ height: 690, padding: 36, boxSizing: "border-box" }}><Pop at={w(b, 2, "những")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Những ngày mẫu A bán dưới trung bình, mẫu B bán ra sao?</UserBubble></Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 34 }}><div style={{ display: "flex", gap: 60, font: `700 42px ${FONT}` }}>{[["mẫu A: 2 cái/ngày", C.acc], ["mẫu B: 9 cái/ngày", SKY]].map(([n, c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 16 }}><span style={{ width: 38, height: 38, borderRadius: 8, background: c }} />{n}</span>)}</div>
            <svg width={1320} height={370} style={{ marginTop: 26 }}>{Array.from({ length: 24 }, (_, i) => { const g = lerp(f, s(b, 3) + 8 + i, s(b, 3) + 22 + i, 0, 1); return <g key={i}><rect x={i * 55 + 4} y={330 - 2 * 34 * g} width={22} height={2 * 34 * g} rx={4} fill={C.acc} /><rect x={i * 55 + 27} y={330 - 9 * 34 * g} width={22} height={9 * 34 * g} rx={4} fill={SKY} /></g>; })}<path d="M0 332 H1320" stroke="#A8A29E" strokeWidth={4} /></svg><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>24 ngày mẫu A bán dưới 5,6 cái (trung bình của nó)</div></Pop></div></AppWindow></Pop><Note left={260} top={855}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Mid at={t5} top={95} size={54}><Swap at={t5} base={<>Nó trả lời <Acc>đúng câu bạn hỏi</Acc></>} steps={[[s(b, 7), <>Câu ngược, <Acc>bạn phải tự hỏi</Acc></>]]} /></Mid><div style={{ position: "absolute", left: 240, top: 200 }}><Toi w={1440} h={500} x={lerp(f, s(b, 7), s(b, 7) + 24, 380, 1060)} y={230} r={200}><div style={{ position: "absolute", left: 160, top: 170, width: 440, textAlign: "center", font: `800 76px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc }}>số mình<br />thích</div><div style={{ position: "absolute", left: 840, top: 170, width: 440, textAlign: "center", font: `800 76px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.bad }}>số mình<br />né</div></Toi></div></Phase>
    </>
  );
};

/* ---------- 05. Xoay đèn qua góc kia ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), g = muot(f, t1 + 2, t1 + 30, 0, 1), goc = (206 + 128 * g) * Math.PI / 180, kh = w(b, 0, "khoan");
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dau0 at={0} size={84} base={<>Số nào <Acc c={XANH}>cũng gật?</Acc></>} steps={[[t1, <>Rọi đèn <Acc>qua góc kia</Acc></>], [kh, <><Acc c={C.bad}>Khoan mừng</Acc></>]]} />
        <Phong id="cuoi" sx={860} sy={552} tx={860 + Math.cos(goc) * 570} ty={530 + Math.sin(goc) * 420} r={290} co={1.25} nen="#EFE3CC" dem={0.9} truoc={<Ng at={0} x={640} y={PH - 440} size={440} {...CHI} mood="happy" moc={[[kh, "blank"], [t1 + 26, "worried"]]} />}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60, background: "#C9A877" }} />
          {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 80 + i * 186, top: 200 }}><SoMat so={20} h={360} dong={1 - g} lech={i * 1.5} /></div>)}
          {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 1088 + i * 186, top: 250 }}><SoMat so={2} h={310} c="#DC2626" buon dong={g} lech={i * 1.5} /></div>)}
        </Phong>
      </Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Cây đèn pin" },
  "02": { S: B02, tag: "Kẻ sống sót" },
  "03": { S: B03, tag: "Mỏ neo" },
  "04": { S: B04, tag: "Rọi chỗ khác" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DENPIN = LV.total;
export const LongDenPin = LV.Video;
