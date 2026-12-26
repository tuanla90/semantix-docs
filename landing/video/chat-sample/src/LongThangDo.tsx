import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, Chip, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Title, Swap, Acc, Tag, Center, muot, swing,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap, Note,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bong, Dat, Dau, Giay, Quan, Roi, Thung } from "./vat";
import { Khi, pha, ti } from "./mem";
import TJ from "../../videos/4-loai-thang-do-du-lieu/timings.json";
import BJ from "../../videos/4-loai-thang-do-du-lieu/beats.json";
import EST05b from "./est/4-loai-thang-do-du-lieu-05b.json";

/* BẢN DÀI "4 loại thang đo dữ liệu" (slug 4-loai-thang-do-du-lieu), dựng theo voice thật.
   Kiến thức 00–05 mang dấu kênh; sản phẩm ở beat 05b (lời mới, chưa thu voice → timings ước lượng) + outro.
   Số theo lời thoại: 3,4 sao, mã đơn TB 10.847, 4 tỷ = 2 × 2 tỷ. Số khác minh hoạ.
   Claim 05b: vi/studio/data-models.md (Data Type TEXT → lọc/nhóm/đếm; Description), vi/studio/metrics.md (SUM, COUNT_DISTINCT). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "4-loai-thang-do-du-lieu", [{ est: EST05b as Est, after: "05" }]);
const FIX = { "ếch": "Excel", "xeo,": "", "xeo": "", "ơ": "AVERAGE", "vơ": "", "rịt.": "", "rịt,": "", "rịt": "" };
const XL = "#107C41";
const LV_NAMES = ["Định danh", "Thứ bậc", "Khoảng", "Tỉ lệ"];
const LV_COL = [SKY, EMERALD, AMBER, C.acc];

const Op: React.FC<{ at: number; ok: boolean; children: React.ReactNode; size?: number }> = ({ at, ok, children, size = 36 }) => (
  <Pop at={at} style={{ position: "relative", font: `600 ${size}px/1.8 ${FONT}`, color: ok ? C.ink : C.ink3 }}>
    <span style={{ color: ok ? C.ok : C.bad, marginRight: 14 }}>{ok ? "✓" : "✕"}</span>{children}
  </Pop>
);
/* ---------- đồ nghề của bài ---------- */
const O: React.FC<{ x: number; y: number; w?: number; o?: number; z?: number; t?: string; g?: string; children?: React.ReactNode }> = ({ x, y, w: W, o = 1, z, t, g, children }) => <div style={{ position: "absolute", left: x, top: y, width: W, opacity: o, zIndex: z, transform: t, transformOrigin: g }}>{children}</div>;
const chu = (size: number, color: string = C.ink, more: React.CSSProperties = {}): React.CSSProperties => ({ font: `800 ${size}px/1.1 ${DISPLAY}`, letterSpacing: "-.035em", color, whiteSpace: "nowrap", ...more });
const Tich: React.FC<{ size?: number; sai?: boolean }> = ({ size = 92, sai }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={46} fill={sai ? C.bad : EMERALD} stroke="#fff" strokeWidth={7} /><path d={sai ? "M33 33 L67 67 M67 33 L33 67" : "M28 52 L44 68 L73 35"} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;
/** cọc biển: chân ở (x, day) */
const Coc: React.FC<{ at: number; x: number; day: number; cao: number; c: string; children: React.ReactNode; w?: number }> = ({ at, x, day, cao, c, children, w: W = 420 }) => <Pop at={at} kieu="roi" style={{ left: x - W / 2, top: day - cao, width: W, height: cao, zIndex: 4 }}><div style={{ position: "absolute", left: W / 2 - 8, top: 40, bottom: 0, width: 16, borderRadius: 8, background: "linear-gradient(90deg,#78716C 55%,#57534E 55%)" }} /><div style={{ position: "relative", background: c, color: "#fff", borderRadius: 22, padding: "14px 0 18px", textAlign: "center", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.14)" }}>{children}</div></Pop>;
type Mat = "neutral" | "blank" | "sick" | "happy" | "worried";
/** người đổi nét mặt mềm: doi = [[khung, nét mặt], …], mặt mới tan đè lên mặt cũ trong 8 khung */
const PersonD: React.FC<React.ComponentProps<typeof Person> & { doi?: [number, Mat][] }> = ({ doi = [], mood = "neutral", size = 300, ...p }) => {
  const f = useCurrentFrame(), L: [number, Mat][] = [[-99, mood], ...doi];
  return <div style={{ position: "relative", width: size, height: size }}>{L.map(([a, m], i) => { const sau = L[i + 1]?.[0]; return f < a || (sau !== undefined && f > sau + 9) ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: i ? ti(f, a, 8) : 1 }}><Person size={size} mood={m} {...p} /></div>; })}</div>;
};
const Nguoi: React.FC<React.ComponentProps<typeof PersonD> & { at: number; x: number; y: number }> = ({ at, x, y, size = 300, ...p }) => <Pop at={at} kieu="moc" style={{ left: x, top: y, width: size }}><PersonD size={size} {...p} /></Pop>;
/** khối số đứng: có bề dày bên phải và dưới */
const Khoi: React.FC<{ w: number; h: number; c?: string; size?: number; children?: React.ReactNode; fg?: string }> = ({ w: W, h, c = C.acc, size = 90, children, fg = "#fff" }) => <div style={{ width: W, height: h, background: c, borderRadius: 18, boxShadow: `inset 0 -${Math.min(18, h * 0.12)}px 0 rgba(28,16,8,.17), inset ${-W * 0.06}px 0 0 rgba(28,16,8,.09), inset 0 7px 0 rgba(255,255,255,.22)`, display: "grid", placeItems: "center", textAlign: "center", ...chu(size, fg) }}>{children}</div>;

/** cối xay trung bình: phễu trên, bánh răng quay, máng nhả bên phải. bit = 0→1 tấm vải che mắt */
const Xay: React.FC<{ size?: number; quay: number; bit?: number; man?: React.ReactNode; mieng?: number }> = ({ size = 560, quay, bit = 0, man, mieng = 0 }) => <div style={{ position: "relative", width: size, height: size }}>
  <svg width={size} height={size} viewBox="0 0 560 560" style={{ display: "block", overflow: "visible" }}>
    <path d="M400 420 H560 L590 500 H400Z" fill="#94A3B8" /><path d="M400 470 H579 L590 500 H400Z" fill="#1C1008" opacity={0.15} />
    <g transform={`translate(64 330) rotate(${quay})`}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-15} y={-86} width={30} height={40} rx={6} fill="#D97706" transform={`rotate(${i * 45})`} />)}<circle r={64} fill="#F59E0B" /><circle r={24} fill="#92400E" /></g>
    <path d="M60 0 H500 L400 160 H160Z" fill="#94A3B8" /><path d="M440 0 H500 L400 160 H356Z" fill="#1C1008" opacity={0.15} /><rect x={40} y={-14} width={480} height={34} rx={17} fill="#64748B" />
    <rect x={90} y={150} width={380} height={380} rx={44} fill={C.acc} /><path d="M410 150 H426 a44 44 0 0 1 44 44 V486 a44 44 0 0 1 -44 44 H410Z" fill="#1C1008" opacity={0.17} /><rect x={120} y={164} width={270} height={12} rx={6} fill="#fff" opacity={0.35} />
    <rect x={120} y={520} width={70} height={40} rx={8} fill="#44403C" /><rect x={370} y={520} width={70} height={40} rx={8} fill="#44403C" />
    <circle cx={200} cy={258} r={42} fill="#fff" /><circle cx={340} cy={258} r={42} fill="#fff" /><circle cx={206} cy={260} r={19} fill="#1C1917" /><circle cx={346} cy={260} r={19} fill="#1C1917" />
    <path d={`M205 338 Q270 ${372 + 20 * mieng} 335 338 Q270 ${372 - 18 * mieng} 205 338Z`} fill="#1C1917" stroke="#1C1917" strokeWidth={9} strokeLinejoin="round" />
    <g opacity={Math.min(1, bit * 3)} transform={`translate(0 ${-90 * (1 - bit)})`}><path d="M84 214 H476 V304 H84Z" fill={ROSE} /><path d="M476 230 L560 196 L548 262 L590 306 L476 292Z" fill={ROSE} /><path d="M84 286 H476 V304 H84Z" fill="#1C1008" opacity={0.15} /></g>
  </svg>
  {man && <div style={{ position: "absolute", left: size * 0.2, width: size * 0.6, top: size * 0.73, height: size * 0.17, background: "#ECFDF5", borderRadius: 14, display: "grid", placeItems: "center", ...chu(size * 0.085, XL) }}>{man}</div>}
</div>;
const SAO = [4, 5, 3, 2, 3], MA = [10823, 10851, 10839, 10872, 10850];
/** một cột bảng tính, vùng bôi xanh chạy từ trên xuống */
const CotXL: React.FC<{ ten: string; v: string[]; boi: number; an: number }> = ({ ten, v, boi, an }) => <div style={{ position: "relative", width: 400 }}>
  <div style={{ height: 92, background: XL, borderRadius: "16px 16px 0 0", display: "grid", placeItems: "center", ...chu(50, "#fff") }}>{ten}</div>
  <div style={{ position: "relative", background: "#fff", border: "4px solid #D6D3D1", borderTop: 0, boxSizing: "border-box", height: 5 * 100 + 4 }}><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 500, background: "#BBF7D0", transform: `scaleY(${boi})`, transformOrigin: "50% 0" }} />{v.map((t, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: i * 100, height: 100, borderBottom: i < 4 ? "3px solid #E7E5E4" : undefined, boxSizing: "border-box", display: "grid", placeItems: "center", ...chu(66) }}><span style={{ opacity: 1 - 0.72 * an }}>{t}</span></div>)}</div>
</div>;

/* ---------- 00. Cối xay trung bình: sao cũng xay, mã đơn cũng xay ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), g1 = w(b, 3, "gõ"), g2 = w(b, 6, "gõ"), doi = muot(f, s(b, 6) - 4, s(b, 6) + 20, 0, 1), quay = 420 * muot(f, g1, s(b, 4) + 10, 0, 1) + 420 * muot(f, g2, s(b, 8) + 10, 0, 1);
  const boi1 = muot(f, w(b, 3, "bôi"), w(b, 3, "bôi") + 40, 0, 1), boi2 = muot(f, w(b, 6, "bôi"), w(b, 6, "bôi") + 30, 0, 1), rung = (a: number, z: number) => (f > a && f < z ? Math.sin(f * 1.4) * 4 * Math.min(1, (f - a) / 8, (z - f) / 8) : 0);
  const bay = (at: number, i: number) => muot(f, at + 6 + i * 7, at + 30 + i * 7, 0, 1), an = muot(f, g1 + 6, g1 + 50, 0, 1), an2 = muot(f, g2 + 6, g2 + 50, 0, 1);
  const ra = (at: number) => muot(f, at - 4, at + 16, 0, 1), chay = f - s(b, 11);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Title at={0} top={112} size={80}><Swap at={0} base={<>Đừng tính trung bình <Acc>mã sản phẩm</Acc></>} steps={[[s(b, 2), <>Nhưng thử <Acc>cái này</Acc> xem</>], [s(b, 1), <>Hiển nhiên, <Acc>đúng không?</Acc></>]]} /></Title>
        <Dat y={800} x={110} w={1700} />
        <Roi at={3} x={110} y={800 - 304}><Thung size={380} nhan={<>mã<br />12</>} /></Roi><Pop at={6} style={{ left: 502, top: 540, ...chu(160, C.ink3) }}>+</Pop><Roi at={9} x={614} y={800 - 304}><Thung size={380} c="#93C5FD" nhan={<>mã<br />40</>} /></Roi>
        <Pop at={18} style={{ left: 1040, top: 540, ...chu(170, C.ink3) }}>=</Pop>
        <O x={1250} y={800 - 384} o={0.55 + 0.45 * ti(f, 24)}><Pop at={22} kieu="moc" style={{ position: "relative" }}><Thung size={480} c="#D6D3D1" nhan={<>mã 26<br />?</>} /></Pop></O>
        <Pop at={s(b, 1)} style={{ left: 1590, top: 330, zIndex: 5 }}><Tich size={190} sai /></Pop>
        <Note at={0} top={858}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 11) - 2}>
        <Dat y={820} x={110} w={1700} />
        <Pop at={s(b, 3) + 14} kieu="moc" style={{ left: 1250, top: 216 }}><Giay w={570} h={600} dong={0}> </Giay></Pop><Pop at={s(b, 3) + 20} style={{ left: 1310, top: 246, ...chu(64, C.ink2) }}>báo cáo</Pop>
        {[336, 566].map((y) => <Pop key={y} at={s(b, 3) + 24} style={{ left: 1290, top: y }}><div style={{ width: 490, height: 206, borderRadius: 18, border: "6px dashed #D6D3D1", boxSizing: "border-box" }} /></Pop>)}
        <O x={0} y={0} t={`translateX(${-620 * doi}px)`}><Pop at={s(b, 3)} kieu="moc" style={{ left: 130, top: 224 }}><CotXL ten="mức hài lòng" v={SAO.map((x) => `${x} ★`)} boi={boi1} an={an} /></Pop></O>
        <O x={0} y={0} t={`translateX(${-620 * (1 - doi)}px)`}><O x={130} y={224}><CotXL ten="mã đơn hàng" v={MA.map(String)} boi={boi2} an={an2} /></O></O>
        <O x={660} y={262} t={`translate(${rung(g1, s(b, 4) + 10) + rung(g2, s(b, 8) + 10)}px, 0px)`}><Pop at={s(b, 3) + 8} kieu="moc" style={{ position: "relative" }}><Xay size={558} quay={quay} mieng={ti(f, g1) * Math.abs(Math.sin(f / 5)) * (f < s(b, 6) ? muot(f, s(b, 4), s(b, 4) + 10, 1, 0) : ti(f, g2) * muot(f, s(b, 8), s(b, 8) + 10, 1, 0))} man={<span style={{ opacity: ti(f, g1) }}>AVERAGE</span>} /></Pop></O>
        {[...SAO.map((x, i) => [bay(g1, i), `${x} ★`, i] as const), ...MA.map((x, i) => [bay(g2, i), String(x), i] as const)].map(([k, t, i], j) => <O key={j} x={0} y={0} z={3} o={muot(k, 0, 0.12, 0, 1) * muot(k, 0.82, 1, 1, 0)} t={`translate(${260 + 610 * k}px, ${340 + i * 100 - (190 + i * 100) * k - Math.sin(k * Math.PI) * 110}px) scale(${1 - 0.3 * k})`}><div style={{ padding: "8px 22px", borderRadius: 16, background: "#FDE68A", ...chu(62) }}>{t}</div></O>)}
        <O x={0} y={0} z={3} o={muot(ra(s(b, 4)), 0, 0.3, 0, 1)} t={`translate(${1130 + 160 * ra(s(b, 4))}px, ${690 - 354 * muot(f, s(b, 4) + 6, s(b, 4) + 24, 0, 1)}px)`}><Khoi w={490} h={206} c={EMERALD} size={140}>3,4 ★</Khoi></O>
        <O x={0} y={0} z={3} o={muot(ra(s(b, 8)), 0, 0.3, 0, 1)} t={`translate(${1130 + 160 * ra(s(b, 8))}px, ${690 - 124 * muot(f, s(b, 8) + 6, s(b, 8) + 24, 0, 1)}px)`}><Khoi w={490} h={206} c={C.bad} size={136}>10.847</Khoi></O>
        <Dau at={s(b, 5)} x={1600} y={226} size={78} c={C.ok} goc={-7}>đẹp!</Dau>
        <Pop at={s(b, 9)} style={{ left: 1250, width: 570, top: 772, textAlign: "center", ...chu(40, C.bad) }}><Swap at={s(b, 9)} base={<>“mã đơn trung bình”?</>} steps={[[s(b, 10), <>vô nghĩa!</>]]} /></Pop>
        <Pop at={s(b, 3)} style={{ left: 130, top: 118, ...chu(80) }}><Swap at={s(b, 3)} base={<>Xay cột <Acc c={C.ok}>số sao</Acc></>} steps={[[s(b, 6), <>Xay cột <Acc c={C.bad}>mã đơn</Acc></>]]} /></Pop>
        <Note at={s(b, 3)} top={858}>dữ liệu cột là số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 11)}>
        <Title at={s(b, 11)} top={106} size={80}><Swap at={s(b, 11)} base={<>Với máy, hai cột <Acc>y hệt nhau</Acc></>} steps={[[s(b, 13), <>Cứ là số thì <Acc c={C.bad}>cộng chia tuốt</Acc></>], [s(b, 12), <>Máy <Acc c={C.bad}>không biết</Acc> cái nào có nghĩa</>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        {Array.from({ length: 10 }, (_, i) => { const nhip = 85, t = ((chay + i * (nhip / 10)) % nhip) / nhip, trai = i % 2 === 0, x = trai ? 130 + 700 * t : 1790 - 700 * t, y = 480 - 300 * Math.sin(Math.min(1, t * 1.06) * Math.PI * 0.62) + 190 * t * t; return t < 0 ? null : <O key={i} x={0} y={0} z={0} o={muot(t, 0, 0.12, 0, 1) * muot(t, 0.86, 1, 1, 0) * ti(f, s(b, 11) + 4, 14)} t={`translate(${x - 90}px, ${y + 60}px) rotate(${(trai ? 1 : -1) * t * 40}deg)`}><div style={{ width: 180, padding: "10px 0", textAlign: "center", borderRadius: 16, background: trai ? "#A7F3D0" : "#FECACA", ...chu(56) }}>{trai ? `${SAO[(i / 2) % 5]} ★` : MA[((i - 1) / 2) % 5]}</div></O>; })}
        <O x={680} y={276} z={2} t={`translateY(${Math.abs(Math.sin(f / 6)) * -8}px)`}><Pop at={s(b, 11)} kieu="moc" style={{ position: "relative" }}><Xay size={560} quay={chay * 5} bit={swing(f, s(b, 12), 14, 90)} mieng={Math.abs(Math.sin(f / 5))} man="AVERAGE" /></Pop></O>
        <Pop at={s(b, 11) + 8} style={{ left: 130, top: 700, ...chu(80, "#047857") }}>số sao</Pop><Pop at={s(b, 11) + 14} style={{ left: 1420, top: 700, ...chu(80, C.bad) }}>mã đơn</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Xay cả đồ vật; tảng băng; cái thang bốn nấc ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), an = (i: number) => muot(f, s(b, 1, 0.2) + i * 27, s(b, 1, 0.2) + i * 27 + 28, 0, 1), chim = muot(f, w(b, 3, "dữ") - 22, w(b, 3, "dữ") + 6, 0, 1), sg = (x: number) => 430 + 12 * Math.sin(x / 120 + f / 15);
  const nac = (i: number) => 700 - i * 148, leo = [1, 2, 3].reduce((a, i) => a + muot(f, w(b, 5, "leo") + (i - 1) * 32, w(b, 5, "leo") + (i - 1) * 32 + 22, 0, 1), 0), P5 = [["đếm", w(b, 5, "leo") - 14], ["so hơn kém", w(b, 5, "leo") + 20], ["cộng trừ", w(b, 5, "leo") + 52], ["gấp mấy lần", w(b, 5, "leo") + 84]] as const;
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title at={0} top={112} size={82}><Swap at={0} base={<>Cái bẫy <Acc c={C.bad}>ít người để ý</Acc></>} steps={[[w(b, 1, "kể"), <>Kể cả phép tính <Acc c={C.bad}>vô nghĩa</Acc></>], [s(b, 1), <>Máy <Acc>luôn tính được</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        {(["scissors", "cup", "clock"] as const).map((n, i) => { const k = an(i); return <O key={n} x={0} y={0} z={0} o={muot(k, 0.85, 1, 1, 0)} t={`translate(${120 + (i % 2) * 230 + (690 - (i % 2) * 230) * k}px, ${(i === 0 ? 600 : i === 1 ? 600 : 360) + ((i === 2 ? -80 : -320)) * k - Math.sin(k * Math.PI) * 150}px) rotate(${k * 200}deg)`} g="50% 50%"><Pop at={6 + i * 5} kieu="roi" style={{ position: "relative" }}><Icon name={n} size={220} /></Pop></O>; })}
        <O x={700} y={296} z={2} t={`translateX(${Math.sin(f * 1.3) * 4 * ti(f, s(b, 1)) * muot(f, w(b, 1, "vô"), w(b, 1, "vô") + 8, 1, 0)}px)`}><Pop at={2} kieu="moc" style={{ position: "relative" }}><Xay size={540} quay={f * 4} man="AVERAGE" mieng={Math.abs(Math.sin(f / 5))} /></Pop></O>
        <Bong at={w(b, 1, "kể")} x={1290} y={330} size={76} c={C.acc}>Xong, có số!</Bong>
        <Pop at={w(b, 1, "phép")} kieu="roi" style={{ left: 1330, top: 620 }}><Khoi w={330} h={200} c={C.bad} size={160}>7?</Khoi></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Title at={s(b, 2)} top={106} size={80}><Swap at={s(b, 2)} base={<>Có <Acc>đáng tin</Acc> không?</>} steps={[[s(b, 3), <>Mà ở <Acc>loại dữ liệu</Acc></>], [w(b, 2, "nằm"), <>Không nằm ở <Acc c={C.bad}>con số</Acc></>]]} /></Title>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M860 430 L900 262 L985 214 L1080 280 L1130 430Z" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth={6} /><path d="M985 214 L1080 280 L1130 430 H1030Z" fill="#BAE6FD" />
          <path d={`M-80 ${sg(-80)} ${Array.from({ length: 53 }, (_, i) => `L${i * 40 - 80} ${sg(i * 40 - 80)}`).join(" ")} V872 H-80Z`} fill="#0284C7" opacity={0.85} />
          <g opacity={0.12 + 0.88 * chim}><path d="M800 436 H1190 L1390 560 L1310 760 L1060 850 L760 820 L560 660 L640 520Z" fill="#E0F2FE" /><path d="M1190 436 L1390 560 L1310 760 L1060 850 L1120 620Z" fill="#7DD3FC" /></g></svg>
        <Pop at={s(b, 2) + 6} style={{ left: 860, width: 270, top: 320, textAlign: "center", ...chu(96, C.bad) }}>3,4</Pop>
        <Pop at={w(b, 3, "dữ")} style={{ left: 600, width: 740, top: 590, textAlign: "center", ...chu(120, C.acc) }}>loại dữ liệu</Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Title at={s(b, 4)} top={100} size={78}><Swap at={s(b, 4)} base={<>Mọi con số rơi vào <Acc>bốn thang đo</Acc></>} steps={[[s(b, 5), <>Lên một nấc, <Acc>thêm một phép tính</Acc></>]]} /></Title>
        <Dat y={846} x={110} w={1700} />
        <Pop at={s(b, 4)} kieu="moc" style={{ left: 640, top: 210 }}><div style={{ position: "relative", width: 640, height: 636 }}><div style={{ position: "absolute", left: 0, top: 0, width: 34, height: 636, borderRadius: 12, background: "#B45309" }} /><div style={{ position: "absolute", right: 0, top: 0, width: 34, height: 636, borderRadius: 12, background: "#92400E" }} /></div></Pop>
        {LV_NAMES.map((n, i) => <Pop key={n} at={s(b, 4) + 8 + i * 8} style={{ left: 660, top: nac(i) }}><Khoi w={600} h={112} c={LV_COL[i]} size={76}>{n}</Khoi></Pop>)}
        <O x={0} y={0} z={4} t={`translate(300px, ${nac(0) - 146 - (nac(0) - nac(1)) * leo - Math.sin((leo % 1) * Math.PI) * 24}px)`}><Pop at={s(b, 4) + 14} kieu="moc" style={{ position: "relative" }}><PersonD size={262} shirt={SKY} look="glasses" doi={[[w(b, 5, "leo") + 60, "happy"]]} /><div style={{ width: 350, height: 22, borderRadius: 11, background: "#78350F", marginLeft: 0 }} /></Pop></O>
        {([["10847", 1500, 600], ["3 ★", 1380, 690], ["30°", 1620, 710], ["2 tỷ", 1450, 480]] as const).map(([t, x, y], i) => { const k = muot(f, w(b, 4, "rơi") + i * 8, w(b, 4, "rơi") + i * 8 + 24, 0, 1); return <O key={t} x={0} y={0} z={3} o={muot(f, s(b, 5) - 4, s(b, 5) + 10, 1, 0)} t={`translate(${x + (1300 - x) * k}px, ${y + (nac(i) + 6 - y) * k - Math.sin(k * Math.PI) * 90}px) rotate(${(1 - k) * (i % 2 ? 9 : -7)}deg)`}><Pop at={s(b, 4) + 6 + i * 4} kieu="roi" style={{ position: "relative" }}><Khoi w={260} h={100} c="#FDE68A" fg="#78350F" size={66}>{t}</Khoi></Pop></O>; })}
        {P5.map(([t, at], i) => <Pop key={t} at={at} style={{ left: 1320, top: nac(i) + 18, ...chu(70, LV_COL[i]) }}>+ {t}</Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 02. Định danh: số áo cầu thủ, cái nhãn, hai số điện thoại, đếm nhóm máu ---------- */
const Giot: React.FC<{ size: number; c?: string; t?: string }> = ({ size, c = "#DC2626", t }) => <div style={{ position: "relative", width: size, height: size * 1.2 }}><svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{ display: "block" }}><path d="M50 2 C70 38 94 56 94 78 A44 42 0 0 1 6 78 C6 56 30 38 50 2Z" fill={c} /><path d="M24 74 A28 28 0 0 0 38 98" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} /></svg>{t && <div style={{ position: "absolute", left: 0, right: 0, top: size * 0.4, textAlign: "center", ...chu(size * 0.44, "#fff") }}>{t}</div>}</div>;
const MAU = [["O", 6], ["A", 3], ["B", 4], ["AB", 1]] as const;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), lac = Math.sin(f / 13) * 7;
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title at={0} top={112} size={82}><Swap at={0} base={<>Nấc một: <Acc c="#0369A1">định danh</Acc></>} steps={[[s(b, 1), <>Con số chỉ là <Acc c="#0369A1">cái tên</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        {([["7", 130, "curly", "#DC2626", 4], ["10", 690, "short", "#0284C7", 9], ["23", 1250, "bob", "#059669", 14]] as const).map(([n, x, l, c, at]) => <React.Fragment key={n}><Nguoi at={at} x={x} y={316} size={520} shirt={c} look={l} mood="happy" /><Pop at={at + 8} style={{ left: x, width: 520, top: 680, textAlign: "center", zIndex: 3, ...chu(150, "#fff") }}><span>{n}</span></Pop></React.Fragment>)}
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Title at={s(b, 2)} top={112} size={82}>Toàn là <Acc c="#0369A1">nhãn dán</Acc></Title>
        <Dat y={800} x={110} w={1700} />
        <Roi at={w(b, 2, "sản")} x={110} y={800 - 304}><Thung size={380} nhan={<>SP<br />88</>} /></Roi>
        <Pop at={w(b, 2, "kênh")} kieu="moc" style={{ left: 540, top: 470 }}><Quan c="#0284C7" size={420} /></Pop>
        <Pop at={w(b, 2, "tỉnh")} kieu="roi" style={{ left: 1010, top: 530 }}><div style={{ width: 400, height: 250, borderRadius: 24, background: "#fff", border: "14px solid #1D4ED8", boxSizing: "border-box", display: "grid", placeItems: "center", ...chu(170, "#1E3A8A") }}>79</div></Pop>
        <Pop at={w(b, 2, "máu")} kieu="roi" style={{ left: 1480, top: 420 }}><Giot size={310} t="O" /></Pop>
        {([["mã sản phẩm", 300, "sản"], ["kênh bán", 750, "kênh"], ["mã tỉnh", 1210, "tỉnh"], ["nhóm máu", 1635, "máu"]] as const).map(([t, x, k]) => <Pop key={t} at={w(b, 2, k) + 4} style={{ left: x - 200, width: 400, top: 812, textAlign: "center", ...chu(50, C.ink2) }}><span>{t}</span></Pop>)}
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Title at={s(b, 3)} top={112} size={82}><Swap at={s(b, 3)} base={<>Trông như số, <Acc c="#0369A1">thật ra là nhãn</Acc></>} steps={[[s(b, 4), <>Cộng vào thì <Acc c={C.bad}>ra ai?</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        <O x={0} y={0} o={muot(f, s(b, 4) - 8, s(b, 4) + 4, 1, 0)}>
          <Pop at={s(b, 3)} kieu="moc" style={{ left: 240, top: 356 }}><Thung size={600} /></Pop>
          <O x={900} y={330} t={`rotate(${lac}deg)`} g="60px 60px"><Pop at={w(b, 3, "nhưng") - 20} style={{ position: "relative" }}><svg width={800} height={330} viewBox="0 0 800 330" style={{ display: "block", overflow: "visible" }}><path d="M58 60 Q-100 -40 -190 120" fill="none" stroke="#78350F" strokeWidth={10} /><path d="M110 0 H770 a30 30 0 0 1 30 30 V300 a30 30 0 0 1 -30 30 H110 L0 165Z" fill="#FDE68A" /><path d="M110 330 L82 288 H800 V300 a30 30 0 0 1 -30 30Z" fill="#1C1008" opacity={0.13} /><circle cx={96} cy={165} r={24} fill="#fff" /></svg><div style={{ position: "absolute", left: 130, width: 650, top: 70, textAlign: "center", ...chu(200, "#78350F") }}>10847</div></Pop></O>
        </O>
        <O x={0} y={0} o={ti(f, s(b, 4) + 2, 10)}>
          {([[180, "0901…", s(b, 4) + 4], [740, "0988…", s(b, 4) + 14], [1300, "?", w(b, 4, "nghĩa")]] as const).map(([x, t, at], i) => <Pop key={i} at={at} kieu={i < 2 ? "moc" : "roi"} style={{ left: x, top: 270 }}><div style={{ transform: i === 2 ? `rotate(${Math.sin(f * 1.1) * 4}deg)` : undefined, width: 310, height: 560, borderRadius: 44, background: i === 2 ? C.bad : "#292524", padding: 20, boxSizing: "border-box" }}><div style={{ height: "100%", borderRadius: 28, background: i === 2 ? "#FEE2E2" : "#E0F2FE", display: "grid", placeItems: "center", ...chu(i === 2 ? 240 : 66, i === 2 ? C.bad : "#075985") }}>{t}</div></div></Pop>)}
          <Pop at={s(b, 4) + 14} style={{ left: 550, top: 450, ...chu(190, C.ink3) }}>+</Pop><Pop at={w(b, 4, "nghĩa") - 6} style={{ left: 1112, top: 450, ...chu(190, C.ink3) }}>=</Pop>
        </O>
      </Phase>
      <Phase from={s(b, 5)}>
        <Title at={s(b, 5)} top={106} size={82}><Swap at={s(b, 5)} base={<>Chỉ được <Acc c={C.ok}>đếm</Acc> mỗi nhóm</>} steps={[[s(b, 6), <>Trung bình thì <Acc c={C.bad}>không bao giờ</Acc></>], [w(b, 5, "tìm"), <>Và tìm <Acc c={C.ok}>nhóm đông nhất</Acc></>]]} /></Title>
        <Dat y={760} x={110} w={1040} />
        {MAU.map(([n, k], i) => <React.Fragment key={n}>{Array.from({ length: k }, (_, j) => <Roi key={j} at={s(b, 5, 0.3) + (i * 3 + j * 6)} x={150 + i * 260} y={760 - 84 * (j + 1)} cao={400}><Giot size={70} c={i === 0 ? pha(f, w(b, 5, "tìm"), "#F87171", "#DC2626") : "#F87171"} /></Roi>)}
          <Pop at={w(b, 5, "đếm") + 20 + i * 5} style={{ left: 232 + i * 260, top: 760 - 84 * k, ...chu(84, i ? C.ink2 : "#B91C1C") }}>{k}</Pop><Pop at={s(b, 5) + i * 4} style={{ left: 85 + i * 260, width: 200, top: 774, textAlign: "center", ...chu(70) }}><span>{n}</span></Pop></React.Fragment>)}
        <Pop at={w(b, 5, "xuất")} kieu="roi" style={{ left: 130, top: 176 }}><svg width={112} height={76} viewBox="0 0 112 76" style={{ display: "block" }}><path d="M6 14 L32 40 L56 4 L80 40 L106 14 L98 74 H14Z" fill="#F59E0B" /><rect x={12} y={60} width={88} height={14} fill="#D97706" /></svg></Pop>
        <Nguoi at={s(b, 5) + 10} x={1330} y={436} size={400} shirt={EMERALD} look="bun" doi={[[w(b, 5, "tìm"), "happy"], [s(b, 6), "worried"]]} /><Dat y={836} x={1200} w={610} />
        <Bong at={s(b, 6)} x={1250} y={250} size={54} c={C.bad}>Máu trung bình?!</Bong>
        <Note at={s(b, 5)} top={858}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Thứ bậc: mặt nạ 3,4 sao, bục thứ hạng, đá qua suối, phơi phiếu tìm số đứng giữa ---------- */
const DA0 = [0, 240, 640, 970, 1500];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), lat = muot(f, w(b, 1, "ba"), w(b, 1, "ba") + 28, 0, 1), deu = muot(f, w(b, 6, "coi"), w(b, 6, "coi") + 40, 0, 1), xd = (i: number) => 210 + DA0[i] * (1 - deu) + i * 375 * deu;
  const nh = [s(b, 5, 0.3), s(b, 5, 1.4), s(b, 5, 1.9), s(b, 5, 2.5)], vt = nh.reduce((a, t) => a + muot(f, t, t + 15, 0, 1), 0), i0 = Math.min(3, Math.floor(vt)), fr = vt - i0, px = xd(i0) * (1 - fr) + xd(i0 + 1) * fr;
  const TEN = ["rất ghét", "ghét", "bình thường", "hài lòng", "rất hài lòng"], PH = [1, 2, 3, 3, 4, 4, 5], roiP = (i: number) => { const d = Math.min(i, 6 - i); return d === 3 ? 0 : muot(f, w(b, 8, "tức") + d * 17 - 10, w(b, 8, "tức") + d * 17 + 12, 0, 1); }, giua = muot(f, w(b, 8, "giữa") - 6, w(b, 8, "giữa") + 14, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title at={0} top={112} size={82}><Swap at={0} base={<>Nấc hai: <Acc c="#047857">thứ bậc</Acc></>} steps={[[s(b, 1), <>3,4 sao <Acc c={C.bad}>bị lật tẩy</Acc></>]]} /></Title>
        <Dat y={820} x={110} w={1700} />
        {([[380, 200, 2], [770, 300, 1], [1160, 130, 3]] as const).map(([x, h, n], i) => <Pop key={n} at={2 + i * 4} kieu="moc" style={{ left: x, top: 820 - h }}><Khoi w={384} h={h} c={["#6EE7B7", EMERALD, "#A7F3D0"][i]} fg={i === 1 ? "#fff" : "#065F46"} size={100}>{n}</Khoi></Pop>)}
        <Pop at={8} kieu="roi" style={{ left: 762, top: 250 }}><Khoi w={400} h={270} c={pha(f, w(b, 1, "ba") + 8, "#F59E0B", "#FECACA", 20)} fg={pha(f, w(b, 1, "ba") + 8, "#FFFFFF", "#B91C1C", 20)} size={150}>3,4 ★</Khoi></Pop>
        <O x={0} y={0} z={4} o={muot(lat, 0.6, 1, 1, 0)} t={`translate(${812 + 420 * lat}px, ${238 - 60 * Math.sin(lat * Math.PI) + 120 * lat}px) rotate(${50 * lat}deg)`}><Pop at={14} kieu="roi" style={{ position: "relative" }}><Icon name="mask" size={300} color="#44403C" /></Pop></O>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Title at={s(b, 2)} top={106} size={80}><Swap at={s(b, 2)} base={<>Có <Acc c={C.ok}>thứ tự</Acc> rõ ràng</>} steps={[[s(b, 3), <>5 sao <Acc c={C.ok}>hơn</Acc> 4 sao, ai cũng biết</>]]} /></Title>
        <Dat y={820} x={110} w={1700} />
        {[1, 2, 3, 4, 5].map((n, i) => <O key={n} x={0} y={0} t={`translateY(${n === 5 && f > s(b, 3) ? -Math.abs(Math.sin((f - s(b, 3)) / 6)) * 26 * muot(f, s(b, 3) + 30, s(b, 3) + 60, 1, 0) : 0}px)`}><Pop at={s(b, 2, 0.2) + i * 7} kieu="moc" style={{ left: 120 + i * 166, top: 820 - n * 100 }}><Khoi w={156} h={n * 100} c={["#FDE68A", "#FCD34D", "#FBBF24", "#F59E0B", "#D97706"][i]} fg="#78350F" size={74}>{n}★</Khoi></Pop></O>)}
        {([["đồng", "#C2703D", "đồng"], ["bạc", "#94A3B8", "bạc"], ["vàng", "#F59E0B", "vàng"], ["kim cương", "#22D3EE", "kim"]] as const).map(([t, c, k], i) => <Pop key={t} at={w(b, 2, k)} kieu="roi" style={{ left: 1030 + (i % 2) * 400, top: i > 1 ? 210 : 520 }}><svg width={380} height={280} viewBox="0 0 380 280" style={{ display: "block" }}><path d="M130 0 H180 L205 80 H165Z M250 0 H200 L175 80 H215Z" fill="#DC2626" />{i === 3 ? <><path d="M120 90 H260 L300 134 L190 236 L80 134Z" fill={c} /><path d="M190 90 H260 L300 134 L190 236Z" fill="#1C1008" opacity={0.12} /><path d="M120 90 L150 134 H80Z M190 90 L230 134 H150Z" fill="#fff" opacity={0.45} /></> : <><circle cx={190} cy={146} r={82} fill={c} /><path d="M190 64 A82 82 0 0 1 190 228 A110 110 0 0 0 190 64Z" fill="#1C1008" opacity={0.14} /><text x={190} y={172} textAnchor="middle" style={{ font: `800 80px ${DISPLAY}`, fill: "#fff" }}>★</text></>}</svg><div style={{ marginTop: -44, textAlign: "center", ...chu(52, C.ink2) }}>{t}</div></Pop>)}
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Title at={s(b, 4)} top={106} size={80}><Swap at={s(b, 4)} base={<>Nhưng các bước <Acc c={C.bad}>không đều</Acc></>} steps={[[w(b, 6, "coi"), <>Chia là ép <Acc c={C.bad}>mọi bước bằng nhau</Acc></>], [s(b, 6), <>Cộng hết lại <Acc>rồi chia</Acc></>], [s(b, 5), <>Bước <Acc>trong đầu ông khách</Acc></>]]} /></Title>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M-80 660 ${Array.from({ length: 53 }, (_, i) => `L${i * 40 - 80} ${650 + 9 * Math.sin(i * 0.9 + f / 11)}`).join(" ")} V852 H-80Z`} fill="#7DD3FC" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d="M0 0 q30 -16 60 0 t60 0" transform={`translate(${((i * 350 + f * 1.6) % 2000) - 60} ${784 + (i % 3) * 26})`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
          {[0, 1, 2, 3].map((i) => { const a = xd(i) + 74, z = xd(i + 1) - 74, m = nh[i] - 4, hi = i === 0 || i === 3; return <g key={i} opacity={ti(f, m)}><path d={`M${a} 596 Q${(a + z) / 2} ${596 - (z - a) * 0.42 - 30} ${z} 596`} fill="none" stroke={pha(f, w(b, 6, "coi"), hi ? (i ? "#059669" : "#DC2626") : "#A8A29E", "#DC2626", 24)} strokeWidth={14} strokeDasharray="26 18" strokeLinecap="round" /></g>; })}</svg>
        {TEN.map((t, i) => <O key={t} x={0} y={0} t={`translateX(${xd(i)}px)`}><Pop at={s(b, 4) + 2 + i * 4} kieu="moc" style={{ left: -96, top: 616, width: 192 }}><svg width={192} height={100} viewBox="0 0 192 100" style={{ display: "block" }}><path d="M10 40 Q20 4 96 4 Q172 4 182 40 Q190 96 96 96 Q2 96 10 40Z" fill="#78716C" /><path d="M24 34 Q40 14 96 14 Q152 14 168 34 Q96 50 24 34Z" fill="#fff" opacity={0.3} /></svg></Pop><Pop at={s(b, 4) + 8 + i * 4} style={{ left: -170, width: 340, top: i === 0 || i === 2 || i === 4 ? 722 : 780, textAlign: "center", ...chu(50, "#0C4A6E") }}><span>{t}</span></Pop></O>)}
        <O x={0} y={0} z={4} t={`translate(${px - 125}px, ${392 - Math.sin(fr * Math.PI) * 120 + Math.sin(f * 0.9) * 5 * deu * (deu < 1 ? 1 : 0)}px)`}><Pop at={s(b, 4) + 10} style={{ position: "relative" }}><PersonD size={250} shirt={AMBER} look="short" tie doi={[[nh[3] + 10, "happy"], [w(b, 6, "coi"), "worried"]]} /></Pop></O>
        <Note at={s(b, 4)} top={858}>độ dài bước là minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={106} size={82}><Swap at={s(b, 7)} base={<Acc c={C.bad}>Sai từ gốc</Acc>} steps={[[w(b, 8, "tức"), <>Trung vị: <Acc c={C.ok}>giá trị đứng giữa</Acc></>], [s(b, 8), <>Đo bằng <Acc c={C.ok}>trung vị</Acc></>]]} /></Title>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M110 300 Q960 370 1810 300" fill="none" stroke="#78716C" strokeWidth={10} /><rect x={96} y={236} width={28} height={600} rx={10} fill="#92400E" /><rect x={1796} y={236} width={28} height={600} rx={10} fill="#92400E" /></svg><Dat y={836} x={80} w={1760} />
        {PH.map((v, i) => { const x = 172 + i * 230, k = roiP(i), yy = 300 + 35 * (1 - ((x + 100 - 960) / 850) ** 2); return <O key={i} x={0} y={0} z={i === 3 ? 3 : 1} o={muot(k, 0.55, 1, 1, 0)} t={`translate(${x}px, ${yy + 330 * k * k}px) rotate(${Math.sin(f / 14 + i) * 2.4 * (1 - k) + k * (i < 3 ? -40 : 40)}deg) scale(${i === 3 ? 1 + 0.42 * giua : 1})`} g="100px 0px"><Pop at={s(b, 7) + 4 + i * 4} kieu="treo" style={{ position: "relative" }}><div style={{ width: 200, height: 290, borderRadius: 14, background: i === 3 ? pha(f, w(b, 8, "giữa"), "#FEF3C7", "#10B981", 14) : "#FEF3C7", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.1)", display: "grid", placeItems: "center", ...chu(110, i === 3 ? pha(f, w(b, 8, "giữa"), "#78350F", "#FFFFFF", 14) : "#78350F") }}>{v}★</div><div style={{ position: "absolute", left: 84, top: -22, width: 32, height: 66, borderRadius: 8, background: "#F43F5E" }} /></Pop></O>; })}
        <Note at={s(b, 7)} top={858}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Khoảng và tỉ lệ ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), k0 = muot(f, w(b, 1, "nhưng"), w(b, 1, "quy") + 6, 0, 1), len = (at: number) => muot(f, at, at + 22, 0, 1), t2 = w(b, 3, "hai") + 6, t3 = w(b, 3, "ba") + 4, D = 230;
  const sau = muot(f, w(b, 4, "vì"), w(b, 4, "vì") + 44, 0, 1), u = 12.5 * (1 - sau) + 1.72 * sau, y0 = 770 - 470 * sau, G = 104;
  const nhiet = (x: number, t: number, at: number, k: number) => <Pop key={x} at={at} kieu="moc" style={{ left: x, top: 220 }}><div style={{ position: "relative", width: 520, height: 600 }}>
    <div style={{ position: "absolute", left: 60, top: 0, width: 170, height: 600, borderRadius: 40, background: "#E7E5E4", overflow: "hidden" }}><div style={{ position: "absolute", left: 24, right: 24, top: 0, height: 900, background: C.bad, borderRadius: "20px 20px 0 0", transform: `translateY(${420 - D * k}px)` }} /><div style={{ position: "absolute", left: 38, top: 20, width: 18, height: 560, borderRadius: 9, background: "#fff", opacity: 0.45 }} /></div>
    {[0, 1].map((j) => <div key={j} style={{ position: "absolute", left: 246, top: 420 - D * j - 50, display: "flex", alignItems: "center", gap: 18, ...chu(100, j ? C.bad : C.ink2) }}><span style={{ width: 54, height: 10, borderRadius: 5, background: j ? C.bad : C.ink3 }} />{t + j}°</div>)}
  </div></Pop>;
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title at={0} top={112} size={82}><Swap at={0} base={<>Nấc ba: <Acc c="#B45309">khoảng</Acc></>} steps={[[w(b, 1, "nhưng"), <>Số 0 chỉ là <Acc c={C.bad}>quy ước</Acc></>], [s(b, 1), <>Khoảng cách <Acc c={C.ok}>đã đều thật</Acc></>]]} /></Title>
        <Pop at={2} kieu="quet" style={{ left: 110, top: 480 }}><div style={{ position: "relative", width: 1700, height: 260, background: "#FBBF24", borderRadius: 22, boxShadow: "inset 0 -26px 0 rgba(28,16,8,.13), inset 0 10px 0 rgba(255,255,255,.35)" }}>{Array.from({ length: 17 }, (_, i) => <div key={i} style={{ position: "absolute", left: 50 + i * 100 - 5, top: 0, width: 10, height: i % 2 ? 80 : 130, background: "#78350F", borderRadius: "0 0 5px 5px" }} />)}</div></Pop>
        {Array.from({ length: 8 }, (_, i) => <Pop key={i} at={s(b, 1) + 4 + i * 3} style={{ left: 166 + i * 200, top: 640 }}><div style={{ width: 188, height: 60, borderRadius: 12, background: "#FFFBEB", opacity: 0.85, display: "grid", placeItems: "center", ...chu(42, "#92400E") }}>đều</div></Pop>)}
        <O x={0} y={0} z={3} t={`translateX(${260 + 1000 * k0 - 200 * muot(f, w(b, 1, "quy") + 10, w(b, 1, "quy") + 26, 0, 1)}px)`}><Pop at={10} kieu="roi" style={{ left: -90, top: 250 }}><svg width={180} height={230} viewBox="0 0 180 230" style={{ display: "block" }}><path d="M20 0 H160 a20 20 0 0 1 20 20 V150 a20 20 0 0 1 -20 20 H122 L90 230 L58 170 H20 a20 20 0 0 1 -20 -20 V20 a20 20 0 0 1 20 -20Z" fill={C.bad} /><text x={90} y={126} textAnchor="middle" style={{ font: `800 124px ${DISPLAY}`, fill: "#fff" }}>0</text></svg></Pop></O>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Title at={s(b, 2)} top={106} size={82}><Swap at={s(b, 2)} base={<>Như <Acc c={C.bad}>nhiệt độ</Acc></>} steps={[[w(b, 3, "bằng"), <>Hai bước <Acc c={C.ok}>đúng bằng nhau</Acc></>], [s(b, 3), <>Tăng thêm <Acc c={C.bad}>một độ</Acc></>]]} /></Title>
        {nhiet(240, 20, s(b, 2), len(t2))}{nhiet(1130, 30, s(b, 2) + 6, len(t3))}
        <Pop at={w(b, 3, "bằng")} kieu="xoay" style={{ left: 850, top: 410, ...chu(260, C.ok) }}>=</Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 5) - 2}>
        <Title at={s(b, 4)} top={100} size={80}><Swap at={s(b, 4)} base={<>40° <Acc c={C.bad}>không</Acc> nóng gấp đôi 20°</>} steps={[[w(b, 4, "vì"), <>Vì gốc thật <Acc c={C.bad}>nằm tít dưới kia</Acc></>]]} /></Title>
        {([[420, 20, "#FDBA74", s(b, 4) + 6], [1060, 40, "#EA580C", s(b, 4) + 14]] as const).map(([x, t, c, at]) => <React.Fragment key={t}>
          <Pop at={at} kieu="moc" style={{ left: x, top: 0, width: 330, height: y0 }}><div style={{ position: "absolute", left: 0, top: y0 - t * u, width: 330, height: t * u, background: c, borderRadius: "16px 16px 0 0" }} /></Pop>
          <div style={{ position: "absolute", left: x, top: y0, width: 330, height: Math.max(0, 273 * u * sau), background: c, opacity: 0.55 * Math.min(1, sau * 3), maxHeight: 846 - y0 }} />
          <Pop at={at + 6} style={{ left: x + 350, top: 0, ...chu(130, c === "#EA580C" ? "#C2410C" : "#B45309") }}><div style={{ transform: `translate(${-292 * sau}px, ${(y0 - t * u) * (1 - sau) + (y0 + 50) * sau}px)` }}>{t}°</div></Pop></React.Fragment>)}
        <O x={110} y={0} t={`translateY(${y0}px)`}><div style={{ width: 1700, height: 0, borderTop: "8px dashed #44403C" }} /><div style={{ position: "absolute", left: 0, top: 16, ...chu(52, C.ink2) }}>số 0 quy ước</div></O>
        <O x={0} y={0} o={muot(sau, 0.8, 1, 0, 1)}><Dat y={770} x={110} w={1700} c={C.bad} h={10} /><O x={110} y={786}><div style={chu(52, C.bad)}>gốc thật</div></O></O>
        <Note at={w(b, 4, "vì")} top={858}>gốc thật của nhiệt độ: khoảng −273 °C · cột vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 9) - 2}>
        <Title at={s(b, 5)} top={106} size={82}><Swap at={s(b, 5)} base={<>Nấc trên cùng: <Acc>tỉ lệ</Acc></>} steps={[[s(b, 8), <>4 tỷ <Acc c={C.ok}>đúng là gấp đôi</Acc> 2 tỷ</>], [s(b, 7), <>0 đồng là <Acc c={C.bad}>không bán được gì</Acc></>], [s(b, 6), <>Số 0 là <Acc c={C.ok}>gốc thật</Acc></>]]} /></Title>
        <Dat y={780} x={110} w={1700} c="#059669" h={14} />
        <Pop at={s(b, 5) + 4} kieu="moc" style={{ left: 120, top: 300 }}><Quan c={C.acc} size={600} /></Pop>
        <Pop at={s(b, 6)} kieu="roi" style={{ left: 1000, top: 540 }}><div style={{ opacity: muot(f, s(b, 8) - 8, s(b, 8) + 2, 1, 0) }}><Khoi w={560} h={230} c="#D1FAE5" fg="#047857" size={150}>0 đồng</Khoi></div></Pop>
        {([[840, 2, s(b, 8, 0.2) + 14], [1330, 4, s(b, 8, 0.2)]] as const).map(([x, n, at]) => <React.Fragment key={n}>{Array.from({ length: n }, (_, j) => <Roi key={j} at={at + j * 6} x={x} y={780 - (j + 1) * G} cao={420}><div style={{ position: "relative", width: 400, height: G - 6, borderRadius: 14, background: j < 2 ? "#34D399" : "#10B981", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.15), inset 0 6px 0 rgba(255,255,255,.35)", display: "grid", placeItems: "center" }}><div style={{ width: 70, height: 70, borderRadius: 35, background: "#D1FAE5", display: "grid", placeItems: "center", ...chu(50, "#047857") }}>₫</div></div></Roi>)}<Pop at={at + 14} style={{ left: x, width: 400, top: 796, textAlign: "center", ...chu(66, "#047857") }}><span>{n} tỷ</span></Pop></React.Fragment>)}
        <Note at={s(b, 8)} top={858}>mỗi cọc tiền là 1 tỷ</Note>
      </Phase>
      <Phase from={s(b, 9)}>
        <Title at={s(b, 9)} top={106} size={82}><Swap at={s(b, 9)} base={<>Loại này <Acc c={C.ok}>làm gì cũng được</Acc></>} steps={[[w(b, 10, "đa"), <>Số bạn cần <Acc>phần lớn ở đây</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        <Pop at={s(b, 9)} kieu="moc" style={{ left: 610, top: 540, zIndex: 3 }}><svg width={700} height={296} viewBox="0 0 700 296" style={{ display: "block", overflow: "visible" }}><rect x={0} y={60} width={700} height={236} rx={24} fill={C.acc} /><rect x={0} y={236} width={700} height={60} rx={24} fill="#1C1008" opacity={0.17} /><rect x={-20} y={36} width={740} height={56} rx={20} fill="#5B21B6" /><rect x={300} y={70} width={100} height={70} rx={12} fill="#FBBF24" /></svg></Pop>
        {(["đếm", "trung vị", "cộng trừ", "trung bình", "nhân chia"] as const).map((t, i) => { const k = swing(f, s(b, 9, 0.3) + i * 7, 11, 90); return <O key={t} x={0} y={0} z={2} o={Math.min(1, k * 3)} t={`translate(${760 + [-640, -470, 0, 470, 640][i] * k}px, ${600 - [80, 290, 330, 290, 80][i] * k}px) rotate(${[-8, -5, 0, 5, 8][i] * k}deg)`}><Khoi w={400} h={122} c={[SKY, EMERALD, AMBER, ROSE, C.acc][i]} size={72}>{t}</Khoi></O>; })}
        <Pop at={w(b, 10, "đa")} style={{ left: 610, width: 700, top: 690, textAlign: "center", zIndex: 4, ...chu(86, "#fff") }}><span>tỉ lệ</span></Pop>
        {(["doanh thu", "chi phí", "số lượng"] as const).map((t, i) => { const a = w(b, 10, "đa") + 8 + i * 13; return <O key={t} x={0} y={0} z={2} o={muot(f, a, a + 6, 0, 1)} t={`translate(${640 + i * 215}px, ${380 + 230 * muot(f, a, a + 26, 0, 1)}px)`}><div style={{ width: 204, padding: "14px 0", borderRadius: 14, background: "#FDE68A", textAlign: "center", ...chu(42, "#78350F") }}>{t}</div></O>; })}
      </Phase>
    </>
  );
};

/* ---------- 05. Con số im lặng, nút bấm có hai ổ khoá, bậc phép tính ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), hut = muot(f, w(b, 1, "cộng"), w(b, 1, "cộng") + 34, 0, 1), tay = muot(f, w(b, 2, "bấm") - 8, w(b, 2, "bấm") + 14, 0, 1) - muot(f, w(b, 2, "đừng"), w(b, 2, "đừng") + 14, 0, 1) + 1.5 * muot(f, w(b, 4, "thật") + 14, w(b, 4, "thật") + 30, 0, 1);
  const kh = [w(b, 4, "thang"), w(b, 4, "phép") + 18], mo = kh.map((t) => muot(f, t + 6, t + 22, 0, 1)), nen = muot(mo[1], 0.5, 1, 0, 1);
  const HANG = ["đếm", "trung vị", "cộng trừ", "trung bình", "nhân chia"];
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title at={0} top={106} size={82}><Swap at={0} base={<>Con số <Acc>không tự khai</Acc></>} steps={[[s(b, 1), <>Máy thì <Acc c={C.bad}>cứ thế cộng chia</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        <O x={0} y={0} o={1 - 0.8 * hut}><svg width={1920} height={860} style={{ position: "absolute" }}><path d="M470 250 L770 836 H170Z" fill="#FDE68A" opacity={0.55 * ti(f, 4, 14)} /></svg><Pop at={0} kieu="treo" style={{ left: 390, top: 190 }}><svg width={160} height={90} viewBox="0 0 160 90"><path d="M50 0 H110 L160 90 H0Z" fill="#44403C" /></svg></Pop></O>
        <O x={0} y={0} z={3} o={muot(hut, 0.85, 1, 1, 0)} t={`translate(${240 + 960 * hut}px, ${560 - 330 * hut - Math.sin(hut * Math.PI) * 130}px) scale(${1 - 0.45 * hut})`}><Pop at={5} kieu="roi" style={{ position: "relative" }}><Khoi w={460} h={270} c={SKY} size={140}>10847</Khoi></Pop></O>
        <Khi den={w(b, 1, "cộng")}><Bong at={w(b, 0, "không")} x={640} y={370} size={96}>. . .</Bong></Khi>
        <O x={1170} y={276} z={4} t={`translateX(${Math.sin(f * 1.3) * 4 * muot(hut, 0.8, 1, 0, 1)}px)`}><Pop at={8} kieu="moc" style={{ position: "relative" }}><Xay size={560} quay={f * 4} man="AVERAGE" mieng={ti(f, s(b, 1)) * Math.abs(Math.sin(f / 5))} /></Pop></O>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Title at={s(b, 2)} top={106} size={82}><Swap at={s(b, 2)} base={<>Trước khi bấm <Acc>trung bình</Acc></>} steps={[[s(b, 4), <>Mở <Acc>hai ổ khoá</Acc> này</>], [s(b, 3), <><Acc c={C.bad}>Hỏi trước đã</Acc></>], [w(b, 2, "đừng"), <>Đừng vội hỏi <Acc c={C.bad}>ra bao nhiêu</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        <Pop at={s(b, 2)} kieu="moc" style={{ left: 610, top: 560 }}><div style={{ width: 700, height: 276, borderRadius: "40px 40px 0 0", background: "#57534E", boxShadow: "inset 0 12px 0 rgba(255,255,255,.18), inset 0 -26px 0 rgba(28,16,8,.25)" }} /></Pop>
        <O x={680} y={0} t={`translateY(${476 + 22 * muot(tay, 1.2, 1.5, 0, 1)}px)`}><Pop at={s(b, 2) + 6} kieu="roi" style={{ position: "relative" }}><div style={{ width: 560, height: 170, borderRadius: 85, background: pha(f, kh[1] + 14, "#A8A29E", "#10B981", 14), boxShadow: "inset 0 -26px 0 rgba(28,16,8,.18), inset 0 12px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", ...chu(84, "#fff") }}>AVERAGE</div></Pop></O>
        <O x={820} y={0} z={5} t={`translateY(${190 + 84 * tay}px) rotate(180deg)`} g="140px 140px"><Pop at={s(b, 2) + 10} style={{ position: "relative" }}><Icon name="hand" size={250} color="#F2B38B" /></Pop></O>
        {(["thang đo gì?", "có được phép?"] as const).map((t, i) => { const x = i ? 1390 : 130; return <React.Fragment key={t}><Pop at={s(b, 3) + i * 6} kieu="roi" style={{ left: x + 40, top: 330 }}><svg width={320} height={380} viewBox="0 0 320 380" style={{ display: "block", overflow: "visible" }}><path d="M80 190 V110 a80 80 0 0 1 160 0 V190" fill="none" stroke="#78716C" strokeWidth={36} strokeLinecap="round" transform={`translate(0 ${-34 * mo[i]}) rotate(${-24 * mo[i]} 240 190)`} /><rect x={20} y={176} width={280} height={204} rx={34} fill={pha(f, kh[i] + 8, "#F59E0B", "#10B981", 14)} /><rect x={20} y={334} width={280} height={46} rx={23} fill="#1C1008" opacity={0.15} /><circle cx={160} cy={258} r={30} fill="#1C1008" opacity={0.65} /><rect x={148} y={266} width={24} height={62} rx={12} fill="#1C1008" opacity={0.65} /></svg></Pop><Pop at={i ? w(b, 4, "phép") : w(b, 4, "cột")} style={{ left: x - 30, width: 460, top: 730, textAlign: "center", ...chu(62) }}><span>{t}</span></Pop></React.Fragment>; })}
        <O x={0} y={0} o={nen}><O x={912} y={690}><Tich size={96} /></O></O>
      </Phase>
      <Phase from={s(b, 5)}>
        <Title at={s(b, 5)} top={100} size={78}><Swap at={s(b, 5)} base={<>Thang nào, <Acc>phép tính nấy</Acc></>} steps={[[w(b, 5, "bạn"), <>Bạn đã đứng trên <Acc c={C.ok}>phần lớn người</Acc></>]]} /></Title>
        <Dat y={840} x={110} w={1700} />
        {LV_NAMES.map((n, r) => <React.Fragment key={n}><Pop at={s(b, 5) + 4 + r * 14} style={{ left: 120, top: 730 - r * 142 + 24, ...chu(60, LV_COL[r]) }}>{n}</Pop>{Array.from({ length: [1, 2, 4, 5][r] }, (_, c) => <Pop key={c} at={s(b, 5) + 8 + r * 14 + c * 4} style={{ left: 440 + c * 276, top: 706 - r * 142 }}><Khoi w={266} h={130} c={LV_COL[r]} size={52}>{HANG[c]}</Khoi></Pop>)}</React.Fragment>)}
        <Nguoi at={w(b, 5, "bạn")} x={1530} y={580} size={260} shirt={SKY} look="glasses" mood="happy" />
      </Phase>
    </>
  );
};

/* ---------- 05b. Semanio (lời mới, chưa thu voice) ---------- */
const Row: React.FC<{ k: string; v: React.ReactNode }> = ({ k, v }) => (
  <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", padding: "12px 0", borderBottom: `1px solid ${C.line}`, font: `500 26px ${FONT}` }}>
    <span style={{ color: C.ink3 }}>{k}</span><span>{v}</span>
  </div>
);
const B05b: React.FC = () => {
  const b = "05b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Gắn câu hỏi “thang đo gì” vào từng cột, một lần</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 200, width: 820 }}>
        <AppWindow title="Data Model · Cột" style={{ position: "relative" }}>
          <div style={{ padding: "18px 30px" }}>
            <Row k="Cột" v={<b>ma_don</b>} />
            <Row k="Tên hiển thị" v="Mã đơn hàng" />
            <Row k="Kiểu dữ liệu" v={<Tag color={C.ink} bg="#E0F2FE" size={24}>TEXT</Tag>} />
            <Pop at={s(b, 2)} style={{ position: "relative" }}><Row k="Mô tả" v="Mã định danh đơn, không mang ý nghĩa số lượng" /></Pop>
          </div>
        </AppWindow>
        </Pop>
        <Pop at={w(b, 1, "lọc")} style={{ left: 1100, top: 200, width: 640 }}>
          <Card style={{ padding: 32 }}>
            <div style={{ font: `600 28px ${FONT}`, color: C.ink3, marginBottom: 10 }}>Kiểu chữ → AI chỉ dùng để</div>
            <Op at={w(b, 1, "lọc")} ok size={32}>Lọc</Op>
            <Op at={w(b, 1, "nhóm")} ok size={32}>Nhóm</Op>
            <Op at={w(b, 1, "đếm")} ok size={32}>Đếm</Op>
            <Op at={w(b, 1, "trung")} ok={false} size={32}>Lấy trung bình</Op>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 160, textAlign: "center", font: `600 40px ${FONT}` }}>Chỉ số: <Acc>chọn phép tính</Acc> ngay lúc định nghĩa</Pop>
        {[["số", "Số đơn", "COUNT_DISTINCT(ma_don)", "đếm không trùng"], ["doanh", "Doanh thu", "SUM(doanh_thu)", "cộng tổng"]].map(([k, n, fm, note], i) => (
          <Pop key={k} at={w(b, 3, k)} style={{ left: 280 + i * 700, top: 260, width: 640 }}>
            <Card style={{ padding: 30, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
              <div style={{ font: `700 36px ${FONT}`, color: C.accInk }}>◆ {n}</div>
              <div style={{ font: `600 26px 'DejaVu Sans Mono', monospace`, margin: "12px 0" }}>{fm}</div>
              <div style={{ font: `500 24px ${FONT}`, color: C.ink3 }}>{note}</div>
            </Card>
          </Pop>
        ))}
        <Pop at={s(b, 4)} style={{ left: 520, top: 540, width: 880 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Tháng này bao nhiêu đơn?</UserBubble></div>
              <Pop at={s(b, 4, 1.4)} style={{ position: "relative", font: `500 28px ${FONT}`, marginTop: 14 }}>Tháng này có <b>1.284 đơn</b>. <Tag size={22}>◆ Số đơn · đếm không trùng</Tag></Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <OutroCard at={s(b, 5)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "4 thang đo" },
  "02": { S: B02, tag: "Nấc 1 · Định danh" },
  "03": { S: B03, tag: "Nấc 2 · Thứ bậc" },
  "04": { S: B04, tag: "Nấc 3–4 · Khoảng, Tỉ lệ" },
  "05": { S: B05 },
  "05b": { S: B05b, brand: (f) => (f < s("05b", 5) ? "semanio" : "lab"), tag: "Dữ liệu minh hoạ" },
};
const LV = makeLongVideo(TM, BEATS, SCENES, FIX);
export const TOTAL_THANGDO = LV.total;
export const LongThangDo = LV.Video;
void Chip; void Center;
