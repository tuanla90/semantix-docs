import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  EMERALD, Phase, Pop, Acc, Tag, Strike, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Person } from "./illus";
import TJ from "../../videos/market-basket-ban-kem/timings.json";
import BJ from "../../videos/market-basket-ban-kem/beats.json";
import { Moc } from "./mem";

/* BẢN DÀI "Bán kèm: hơn người khác" (slug market-basket-ban-kem). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 1.000 đơn, 200 kem, 125 tẩy trang, 80 cả hai -> 40% / 12,5% = 3,2.
   Beat 04b: docs không có kỹ năng market basket riêng; xem ghi chú nguồn trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "market-basket-ban-kem");
([["mười hai phẩy năm phần trăm", "12,5%"], ["mười hai phẩy năm", "12,5"], ["chín mươi lăm phần trăm", "95%"], ["bốn mươi phần trăm", "40%"], ["ba phẩy hai", "3,2"], ["một phẩy ba", "1,3"], ["tám phần trăm", "8%"], ["một nghìn", "1.000"], ["Hai trăm", "200"], ["hai trăm", "200"], ["Tám mươi", "80"], ["tám mươi", "80"], ["Bốn mươi", "40"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

export type K = "bim" | "sua" | "kem" | "tay" | "tui" | "mi";
/** đồ trong giỏ, vẽ bằng SVG, khung 100x120 */
export const It: React.FC<{ k: K; size?: number }> = ({ k, size = 120 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{ display: "block", overflow: "visible" }}>
    {k === "bim" && <><path d="M24 26 Q50 -6 76 26" fill="none" stroke="#0369A1" strokeWidth={6} strokeLinecap="round" /><path d="M10 34 Q10 22 22 22 H78 Q90 22 90 34 L94 104 Q94 116 82 116 H18 Q6 116 6 104Z" fill="#38BDF8" /><path d="M72 22 H78 Q90 22 90 34 L94 104 Q94 116 82 116 H70 Q80 70 72 22Z" fill="#0C4A6E" opacity={0.22} /><path d="M17 32 L14 102" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} /><rect x={18} y={44} width={62} height={52} rx={13} fill="#fff" /><path d="M29 57 H69 Q69 66 61 70 Q58 82 49 82 Q40 82 37 70 Q29 66 29 57Z" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth={2.4} strokeLinejoin="round" /><path d="M29 57 H36 V63 H29.6Z M62 57 H69 L68.4 63 H62Z" fill="#38BDF8" /></>}
    {k === "sua" && <><ellipse cx={50} cy={116} rx={38} ry={4} fill="#1C1008" opacity={0.13} /><rect x={14} y={24} width={72} height={92} rx={9} fill="#F8FAFC" /><path d="M70 24 H77 a9 9 0 0 1 9 9 V107 a9 9 0 0 1 -9 9 H70Z" fill="#1C1008" opacity={0.12} /><rect x={14} y={50} width={72} height={44} fill="#FCD34D" /><path d="M70 50 H86 V94 H70Z" fill="#92400E" opacity={0.2} /><rect x={10} y={9} width={80} height={20} rx={7} fill="#F59E0B" /><path d="M10 21 H90 V22 a7 7 0 0 1 -7 7 H17 a7 7 0 0 1 -7 -7Z" fill="#92400E" opacity={0.25} /><path d="M18 14 H72" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.6} /><path d="M20 33 V110" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.8} /><text x={48} y={80} textAnchor="middle" style={{ font: `800 23px ${DISPLAY}` }} fill="#78350F">SỮA</text></>}
    {k === "kem" && <><path d="M24 16 H76 L69 100 H31Z" fill="#FB923C" /><path d="M60 16 H76 L69 100 H56Z" fill="#7C2D12" opacity={0.2} /><path d="M32 24 L37 92" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} /><rect x={22} y={9} width={56} height={10} rx={3} fill="#FDBA74" /><rect x={30} y={98} width={40} height={20} rx={5} fill="#F8FAFC" /><path d="M58 98 H65 a5 5 0 0 1 5 5 V113 a5 5 0 0 1 -5 5 H58Z" fill="#1C1008" opacity={0.16} /><circle cx={50} cy={56} r={11.5} fill="#FEF3C7" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M50 40 V34" stroke="#FEF3C7" strokeWidth={4.4} strokeLinecap="round" transform={`rotate(${a} 50 56)`} />)}</>}
    {k === "tay" && <><ellipse cx={50} cy={116} rx={28} ry={4} fill="#1C1008" opacity={0.13} /><rect x={22} y={32} width={56} height={84} rx={13} fill="#FBCFE8" /><path d="M22 70 Q36 65 50 70 T78 70 V103 a13 13 0 0 1 -13 13 H35 a13 13 0 0 1 -13 -13Z" fill="#EC4899" opacity={0.65} /><path d="M66 32 a13 13 0 0 1 12 13 V103 a13 13 0 0 1 -13 13 H60 Q70 74 66 32Z" fill="#831843" opacity={0.18} /><path d="M29 44 V104" stroke="#fff" strokeWidth={4.6} strokeLinecap="round" opacity={0.75} /><rect x={35} y={10} width={30} height={24} rx={5} fill="#BE185D" /><path d="M40 14 V30" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.45} /><rect x={36} y={52} width={32} height={32} rx={5} fill="#fff" /><path d="M42 62 H62 M42 71 H56" stroke="#F472B6" strokeWidth={4} strokeLinecap="round" /></>}
    {k === "tui" && <><path d="M30 44 V20 Q30 8 37 8 Q44 8 44 20 V44 M56 44 V20 Q56 8 63 8 Q70 8 70 20 V44" fill="none" stroke="#CBD5E1" strokeWidth={7} /><path d="M18 40 H82 L91 110 Q91 116 85 116 H15 Q9 116 9 110Z" fill="#E2E8F0" /><path d="M66 40 H82 L91 110 Q91 116 85 116 H70 Q76 76 66 40Z" fill="#334155" opacity={0.14} /><path d="M27 48 L21 106 M36 44 Q42 60 36 84 M62 46 Q56 66 62 96" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.85} /><path d="M20 104 Q50 112 80 104" fill="none" stroke="#94A3B8" strokeWidth={2.4} opacity={0.7} /></>}
    {k === "mi" && <><path d="M8 20 L15 13 L22 20 L29 13 L36 20 L43 13 L50 20 L57 13 L64 20 L71 13 L78 20 L85 13 L92 20 V106 L85 113 L78 106 L71 113 L64 106 L57 113 L50 106 L43 113 L36 106 L29 113 L22 106 L15 113 L8 106Z" fill="#EF4444" /><path d="M78 20 L85 13 L92 20 V106 L85 113 L78 106 Q84 62 78 20Z" fill="#450A0A" opacity={0.25} /><path d="M8 27 H92 M8 99 H92" stroke="#fff" strokeWidth={2} opacity={0.4} /><path d="M15 34 V92" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} /><path d="M22 68 H78 Q76 94 50 94 Q24 94 22 68Z" fill="#FFF7ED" /><ellipse cx={50} cy={68} rx={28} ry={8} fill="#FBBF24" /><path d="M28 67 q5 -6 11 0 t11 0 t11 0 t11 0" fill="none" stroke="#B45309" strokeWidth={2.6} strokeLinecap="round" /><circle cx={58} cy={64} r={4.6} fill="#FEF3C7" /><circle cx={58} cy={64} r={2.2} fill="#F97316" /><text x={50} y={49} textAnchor="middle" style={{ font: `800 17.5px ${DISPLAY}` }} fill="#fff">MÌ GÓI</text></>}
  </svg>
);
/** giỏ xách; đồ đặt sau thành giỏ */
export const Gio: React.FC<{ size?: number; items?: { k: K; at: number }[] }> = ({ size = 460, items = [] }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "relative", width: size, height: size * 0.85 }}><svg width={size} height={size * 0.85} viewBox="0 0 460 391" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M110 200 C110 40 350 40 350 200" fill="none" stroke="#64748B" strokeWidth={15} /><path d="M114 176 C122 60 230 72 262 86" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.45} /></svg>
    {items.map(({ k, at }, i) => <div key={k} style={{ position: "absolute", left: size * (0.18 + i * 0.32), top: size * (0.2 + lerp(f, at, at + 12, -0.35, 0)), opacity: lerp(f, at, at + 5, 0, 1) }}><It k={k} size={size * 0.3} /></div>)}
    <svg width={size} height={size * 0.85} viewBox="0 0 460 391" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M30 216 H430 L392 372 Q390 384 376 384 H84 Q70 384 68 372 Z" fill={C.acc} /><path d="M350 216 H430 L392 372 Q390 384 376 384 H320 Q348 300 350 216Z M58 330 H402 L392 372 Q390 384 376 384 H84 Q70 384 68 372Z" fill="#1C1008" opacity={0.13} /><g stroke="#fff" strokeWidth={5} opacity={0.3}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${80 + i * 50} 222 L${98 + i * 44} 378`} />)}<path d="M42 270 H418 M54 322 H406" /></g><rect x={16} y={196} width={428} height={34} rx={17} fill="#6D28D9" /><path d="M34 205 H400" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /></svg></div>;
};
const Screen: React.FC<{ k: K; t: string; no?: boolean; yes?: boolean }> = ({ k, t, no, yes }) => <div style={{ width: 620, background: "#fff", border: `2px solid ${C.line}`, borderRadius: 30, padding: 34, boxSizing: "border-box", boxShadow: "0 16px 40px rgba(0,0,0,.07)" }}><div style={{ display: "flex", alignItems: "center", gap: 30 }}><It k={k} size={110} /><div style={{ font: `700 42px/1.3 ${FONT}` }}>{t}</div></div><div style={{ display: "flex", gap: 18, marginTop: 26 }}><div style={{ flex: 1, textAlign: "center", padding: "16px 0", borderRadius: 18, font: `700 34px ${FONT}`, background: yes ? EMERALD : C.bg2, color: yes ? "#fff" : C.ink2 }}>{yes ? "✓ Đã thêm" : "Thêm"}</div><div style={{ flex: 1, textAlign: "center", padding: "16px 0", borderRadius: 18, font: `700 34px ${FONT}`, background: no ? C.bad : C.bg2, color: no ? "#fff" : C.ink2 }}>{no ? "✕ Tắt" : "Tắt"}</div></div></div>;

/* ---------- 00. Hai gợi ý ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={0} style={{ left: 260, top: 270 }}><Gio size={520} items={[{ k: "bim", at: 10 }]} /></Pop>
        <Pop at={s(b, 1)} style={{ left: 960, top: 230 }}><Screen k="sua" t="Mua thêm sữa bột nhé?" no={f >= s(b, 3)} /></Pop>
        <Pop at={s(b, 2)} style={{ left: 960, top: 600, font: `700 44px ${FONT}`, color: C.ink2 }}>“Thì tôi đang định mua mà.”</Pop>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Pop at={t4} style={{ left: 260, top: 270 }}><Gio size={520} items={[{ k: "kem", at: t4 + 8 }, ...(f >= s(b, 6) ? [{ k: "tay" as K, at: s(b, 6) + 8 }] : [])]} /></Pop>
        <Pop at={s(b, 5)} style={{ left: 960, top: 230 }}><Screen k="tay" t="Có cần tẩy trang không?" yes={f >= s(b, 6)} /></Pop>
        <Pop at={s(b, 6)} style={{ left: 960, top: 600, font: `700 44px ${FONT}` }}><Acc>“Ừ đúng, suýt quên.”</Acc></Pop>
      </Phase>
      <Phase from={t7}>
        <Mid at={t7} top={130} size={54}>Cùng là <Acc>gợi ý mua kèm</Acc></Mid>
        {([[["bim", "sua"], "làm phiền", C.bad, s(b, 8)], [["kem", "tay"], "được việc", EMERALD, w(b, 8, "được")]] as [K[], string, string, number][]).map(([ks, t, c, at], i) => <Pop key={t} at={t7 + 4 + i * 4} style={{ left: 260 + i * 740, top: 270, width: 660 }}><Card style={{ padding: 40, height: 420, boxSizing: "border-box", textAlign: "center" }}><div style={{ display: "flex", justifyContent: "center", gap: 50, marginTop: 20 }}>{ks.map((k) => <It key={k} k={k} size={160} />)}</div><Pop at={at} style={{ position: "relative", marginTop: 40 }}><Tag color="#fff" bg={c} size={44}>{t}</Tag></Pop></Card></Pop>)}
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 740, textAlign: "center", font: `800 56px ${DISPLAY}` }}>Khác nhau ở đâu?</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Đếm hoá đơn ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6), t8 = s(b, 8);
  const N = 1000, cols = 50, on2 = f >= s(b, 2), on3 = f >= w(b, 3, "80");
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <svg width={1040} height={560} style={{ position: "absolute", left: 230, top: 200 }}>{Array.from({ length: N }, (_, i) => { const c = Math.floor(i / 20), r = i % 20, o = lerp(f, s(b, 1) - 14 + c * 0.5, s(b, 1) - 6 + c * 0.5, 0, 1); return <rect key={i} x={c * (1040 / cols)} y={r * 27} width={16} height={22} rx={3} fill={on3 && i < 80 ? "#EC4899" : on2 && i < 200 ? "#FB923C" : "#D6D3D1"} opacity={o} />; })}</svg>
        <Mid at={0} top={110} size={46}><Swap at={0} base={"Mở đống hoá đơn cũ ra"} steps={[[t4, <><Acc>80 trên 1.000</Acc> = 8%</>], [s(b, 1), <>Đếm <Acc>1.000 đơn</Acc> cũ</>]]} /></Mid>
        <Pop at={s(b, 2)} style={{ left: 1340, top: 230, display: "flex", alignItems: "center", gap: 24 }}><It k="kem" size={100} /><div><div style={{ font: `800 80px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#EA580C" }}>200</div><div style={{ font: `600 30px ${FONT}` }}>có kem chống nắng</div></div></Pop>
        <Pop at={w(b, 3, "80")} style={{ left: 1340, top: 430, display: "flex", alignItems: "center", gap: 24 }}><It k="tay" size={100} /><div><div style={{ font: `800 80px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#DB2777" }}>80</div><div style={{ font: `600 30px ${FONT}` }}>có cả tẩy trang</div></div></Pop>
        <Pop at={s(b, 5)} style={{ left: 1340, top: 640 }}><Tag color={C.ok} bg="#ECFDF5" size={36}>đủ nhiều để quan tâm</Tag></Pop>
        <Note left={230} top={780}>mỗi ô là một đơn · số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Mid at={t6} top={120} size={48}><Acc>80 trên 200</Acc> = 40%</Mid>
        {Array.from({ length: 10 }, (_, i) => { const hit = i < 4, a = w(b, 7, "bốn") + i * 5; return <Pop key={i} at={t6 + 6 + i * 2} style={{ left: 310 + (i % 5) * 265, top: 250 + Math.floor(i / 5) * 270 }}><Person size={200} shirt={hit && f >= a ? "#EC4899" : "#FB923C"} look={(["long", "bob", "short", "bun", "glasses", "curly", "long", "short", "bob", "bun"] as const)[i]} mood={hit && f >= a ? "happy" : "neutral"} />{hit && <Moc tu={a}><div style={{ position: "absolute", left: 150, top: 80 }}><It k="tay" size={76} /></div></Moc>}</Pop>; })}
      </Phase>
      <Phase from={t8}>
        <Pop at={t8} style={{ left: 420, top: 300, display: "flex", alignItems: "center", gap: 40 }}><It k="kem" size={210} /><span style={{ font: `800 120px ${DISPLAY}`, color: C.ink3 }}>+</span><It k="tay" size={210} /></Pop>
        <Pop at={s(b, 9)} style={{ left: 1110, top: 370 }}><Tag color="#92400E" bg="#FEF3C7" size={50}>khoan làm combo</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Túi nilon ---------- */
const HB: React.FC<{ y: number; at: number; v: number; max?: number; c: string; l: string; t: React.ReactNode }> = ({ y, at, v, max = 100, c, l, t }) => { const f = useCurrentFrame(); return <><Pop at={at} style={{ left: 200, top: y + 8, width: 420, textAlign: "right", font: `700 38px/1.25 ${FONT}` }}>{t}</Pop><div style={{ position: "absolute", left: 660, top: y, height: 108, borderRadius: 24, background: c, width: 860 * v / max * lerp(f, at, at + 18, 0, 1) }} /><Pop at={at + 6} style={{ left: 686 + 860 * v / max, top: y + 4, font: `800 80px ${DISPLAY}`, letterSpacing: "-.04em" }}>{l}</Pop></>; };
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={s(b, 1)} style={{ left: 760, top: 200 }}><It k="tui" size={400} /></Pop><Mid at={0} top={110} size={48}>Món còn cao hơn nhiều</Mid></Phase>
      <Phase from={t2} to={t7 - 2}>
        <Mid at={t2} top={120} size={48}>Bao nhiêu đơn có <Acc>túi nilon</Acc>?</Mid>
        <HB y={270} at={w(b, 2, "95%")} v={95} max={110} c="#EF4444" l="95%" t={<>đơn có<br />mì gói</>} />
        <Phase from={s(b, 3)} to={t4 - 2}><Pop at={s(b, 3)} style={{ left: 660, top: 480, display: "flex", alignItems: "center", gap: 30 }}><It k="mi" size={150} /><span style={{ font: `800 90px ${DISPLAY}`, color: C.ink3 }}>+</span><It k="tui" size={150} /><span style={{ font: `800 60px ${DISPLAY}` }}>combo?</span></Pop></Phase>
        <Phase from={t4}><HB y={450} at={s(b, 6)} v={95} max={110} c="#94A3B8" l="95%" t={<>tất cả<br />mọi đơn</>} />
          <Pop at={s(b, 5)} style={{ left: 660, top: 630, display: "flex", gap: 34, alignItems: "flex-end" }}>{(["bim", "sua", "kem", "tay", "mi"] as K[]).map((k, i) => <div key={k} style={{ display: "flex", alignItems: "flex-end", opacity: lerp(f, s(b, 5) + i * 4, s(b, 5) + 6 + i * 4, 0, 1) }}><It k={k} size={74} /><It k="tui" size={62} /></div>)}</Pop></Phase>
        <Note left={660} top={770}>số minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Pop at={t7} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `800 84px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Cao vì <Acc>ai cũng mua</Acc></Pop>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 430, textAlign: "center", font: `700 56px ${FONT}` }}><Strike at={s(b, 8) + 14}>vì hai món hợp nhau</Strike></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Lift ---------- */
const LX = (v: number) => 330 + v * 300;
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6);
  const Mark: React.FC<{ v: number; at: number; l: string; k: K[]; up?: boolean; c: string }> = ({ v, at, l, k, up, c }) => <><Pop at={at} style={{ left: LX(v) - 110, top: up ? 270 : 560, width: 220, textAlign: "center" }}><div style={{ display: "flex", justifyContent: "center", gap: 6 }}>{k.map((q) => <It key={q} k={q} size={80} />)}</div></Pop><Pop at={at} style={{ left: LX(v) - 110, top: up ? 375 : 665, width: 220, textAlign: "center", font: `800 44px ${DISPLAY}`, color: c }}>{l}</Pop></>;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Mid at={0} top={120} size={48}><Swap at={0} base={"So thêm một bước"} steps={[[s(b, 1), <>So với <Acc>lúc bình thường</Acc></>]]} /></Mid>
        <HB y={290} at={w(b, 2, "12,5%")} v={12.5} max={50} c="#CBD5E1" l="12,5%" t={<>tẩy trang<br />trong mọi đơn</>} />
        <HB y={480} at={w(b, 3, "40")} v={40} max={50} c="#EC4899" l="40%" t={<>trong đơn có<br />kem chống nắng</>} />
        <Note left={660} top={700}>125 trên 1.000 đơn, 80 trên 200 đơn · số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Pop at={t4} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}>40 ÷ 12,5</Pop>
        <Pop at={w(b, 4, "gấp")} style={{ left: 0, right: 0, top: 380, textAlign: "center", font: `800 200px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}><Acc>3,2 lần</Acc></Pop>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 650, textAlign: "center" }}><Tag size={54}>lift</Tag></Pop>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={120} size={48}>Thước đo <Acc>lift</Acc></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><defs><linearGradient id="lf"><stop offset="0" stopColor="#FCA5A5" /><stop offset="0.25" stopColor="#E7E5E4" /><stop offset="0.45" stopColor="#A7F3D0" /><stop offset="1" stopColor={EMERALD} /></linearGradient></defs><rect x={LX(0)} y={470} width={1230} height={44} rx={22} fill="url(#lf)" />{[0, 1, 2, 3, 4].map((v) => <g key={v}><line x1={LX(v)} x2={LX(v)} y1={462} y2={522} stroke={v === 1 ? C.ink : "#A8A29E"} strokeWidth={v === 1 ? 8 : 4} /><text x={LX(v)} y={556} textAnchor="middle" style={{ font: `700 30px ${FONT}` }} fill={C.ink3}>{v}</text></g>)}</svg>
        <Mark v={1} at={s(b, 7)} l="1,0" k={["mi", "tui"]} up c={C.ink2} />
        <Pop at={s(b, 6)} style={{ left: LX(1) - 160, top: 575, width: 320, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={32}>chẳng liên quan</Tag></Pop>
        <Mark v={3.2} at={s(b, 8)} l="3,2" k={["kem", "tay"]} up c="#047857" />
        <Pop at={s(b, 8)} style={{ left: LX(3.2) - 170, top: 575, width: 340, textAlign: "center" }}><Tag color="#fff" bg={EMERALD} size={32}>thật sự kéo nhau</Tag></Pop>
        <Pop at={s(b, 9)} style={{ left: LX(0) - 110, top: 650, width: 420, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={32}>có món này thì thôi món kia</Tag></Pop>
        <Note left={LX(0)} top={770}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Dùng cho đúng ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t6 = s(b, 6), t8 = s(b, 8), t10 = s(b, 10);
  const go = lerp(f, s(b, 9), s(b, 9) + 20, 0, 1);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Pop at={0} style={{ left: 330, top: 220, display: "flex", gap: 40 }}><It k="bim" size={210} /><It k="sua" size={210} /></Pop>
        <Pop at={s(b, 1)} style={{ left: 330, top: 510, width: 460, textAlign: "center" }}><div style={{ font: `800 130px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>1,3</div><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>có kéo nhau chút đỉnh</div></Pop>
        <Pop at={s(b, 3)} style={{ left: 960, top: 250 }}><Tag color={C.ink2} bg={C.bg2} size={42}>đằng nào cũng mua</Tag></Pop>
        <Pop at={s(b, 4)} style={{ left: 960, top: 350, font: `700 44px ${FONT}`, color: C.ink3 }}>nhắc thì cũng vậy</Pop>
        <Pop at={s(b, 5)} style={{ left: 960, top: 490, width: 760, font: `800 72px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Đáng tiền: món khách <Acc>suýt quên</Acc></Pop>
        <Note left={330} top={760}>62% đơn có bỉm mua sữa, so với 48% mọi đơn · số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Mid at={t6} top={120} size={48}>Muốn chắc: <Acc>thử nửa có, nửa không</Acc></Mid>
        {([["Thấy gợi ý", w(b, 6, "nửa"), true], ["Không thấy", s(b, 6, 2.4), false]] as [string, number, boolean][]).map(([t, at, y], i) => <Pop key={t} at={at} style={{ left: 270 + i * 740, top: 230, width: 640 }}><Card style={{ padding: 30, height: 480, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `700 40px ${FONT}` }}>{t}</div><div style={{ display: "grid", placeItems: "center", marginTop: 10 }}><Gio size={400} items={[{ k: "kem", at: at + 6 }, ...(y && f >= s(b, 7) ? [{ k: "tay" as K, at: s(b, 7) }] : [])]} /></div></Card></Pop>)}
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 745, textAlign: "center" }}><Tag size={42}>giỏ có to lên thật không?</Tag></Pop>
      </Phase>
      <Phase from={t8} to={t10 - 2}>
        <Mid at={t8} top={120} size={48}><Swap at={t8} base={"Đừng chỉ nghĩ tới combo giảm giá"} steps={[[s(b, 9), <>Đặt cạnh nhau, <Acc>khách tự lấy</Acc></>]]} /></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><rect x={300} y={220} width={1320} height={560} rx={20} fill="#D6A56B" /><rect x={326} y={246} width={1268} height={230} rx={10} fill="#FEF3E2" /><rect x={326} y={506} width={1268} height={230} rx={10} fill="#FEF3E2" /></svg>
        {(["mi", "mi", "bim", "sua", "sua", "tui"] as K[]).map((k, i) => <div key={i} style={{ position: "absolute", left: 380 + i * 200, top: 290 }}><It k={k} size={150} /></div>)}
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 620 + i * 170, top: 550 }}><It k="kem" size={150} /></div>)}
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 1290 + i * 150 - go * 340, top: 550 }}><It k="tay" size={150} /></div>)}
        <Pop at={w(b, 9, "khỏi")} style={{ left: 1360, top: 590 }}><Tag color="#fff" bg={EMERALD} size={40}>0 đồng</Tag></Pop>
      </Phase>
      <Phase from={t10}>
        <Pop at={t10} style={{ left: 330, top: 230, width: 1260 }}><Card style={{ padding: "20px 56px" }}>{[["cặp", "số đơn", "lift", ""], ["kem chống nắng, tẩy trang", "80", "3,2", "tin được"], ["nón lá, pin tiểu", "3", "9,0", "tình cờ?"]].map((r, i) => <div key={i} style={{ display: "flex", alignItems: "center", height: i ? 140 : 90, borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} ${i ? 38 : 34}px ${FONT}`, color: i ? C.ink : C.ink3 }}><span style={{ width: 560 }}>{r[0]}</span><span style={{ width: 180, color: i === 2 ? C.bad : undefined, fontWeight: i === 2 ? 800 : undefined }}>{r[1]}</span><span style={{ width: 150 }}>{r[2]}</span>{i > 0 && <Pop at={i === 2 ? s(b, 11) : t10 + 10} style={{ position: "relative" }}><Tag color={i === 2 ? C.bad : C.ok} bg={i === 2 ? "#FEF2F2" : "#ECFDF5"} size={36}>{r[3]}</Tag></Pop>}</div>)}</Card></Pop>
        <Note left={330} top={650}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t5 = s(b, 5), t7 = s(b, 7);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Mid at={0} top={130} size={50}>Hai câu hỏi, <Acc>một bảng chi tiết đơn</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 500, top: 250, width: 920 }}><Card style={{ padding: "8px 50px" }}>{[["mã đơn", "món"], ["1001", "kem chống nắng"], ["1001", "tẩy trang"], ["1002", "mì gói"], ["1002", "túi nilon"]].map((r, i) => <div key={i} style={{ display: "flex", alignItems: "center", height: 92, borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} 38px ${FONT}`, color: i ? C.ink : C.ink3 }}><span style={{ width: 320, color: i > 0 && i < 3 ? "#EA580C" : i > 2 ? "#2563EB" : undefined }}>{r[0]}</span><span>{r[1]}</span></div>)}</Card></Pop>
        <Note left={500} top={750}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t7 - 2}>
        <Pop at={t2} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 34, height: 660, boxSizing: "border-box" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Trong các đơn có kem chống nắng, bao nhiêu % có tẩy trang?</UserBubble></div>
          <Pop at={s(b, 2, 3.4)} style={{ position: "relative", marginTop: 14, font: `600 36px ${FONT}` }}><b style={{ font: `800 64px ${DISPLAY}`, color: "#DB2777" }}>40%</b> &nbsp;80 trên 200 đơn</Pop>
          <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 16, display: "flex", justifyContent: "flex-end" }}><UserBubble>Còn trong tất cả các đơn?</UserBubble></Pop>
          <Pop at={s(b, 3, 1.6)} style={{ position: "relative", marginTop: 14, font: `600 36px ${FONT}` }}><b style={{ font: `800 64px ${DISPLAY}`, color: C.ink2 }}>12,5%</b> &nbsp;125 trên 1.000 đơn</Pop>
          <Pop at={s(b, 6)} style={{ position: "relative", marginTop: 20, background: "#1C1917", color: "#E7E5E4", borderRadius: 16, padding: "18px 26px", font: `500 26px/1.5 ui-monospace, Menlo, monospace` }}><span style={{ color: "#A78BFA" }}>View SQL</span> &nbsp;SELECT COUNT(DISTINCT ma_don) … WHERE mon = 'tẩy trang'</Pop>
        </div></AppWindow></Pop>
        <Pop at={s(b, 4)} style={{ left: 1330, top: 500 }}><Tag color="#fff" bg={EMERALD} size={40}>gấp 3,2</Tag></Pop>
        {f >= t5 && <Pop at={t5} style={{ left: 370, top: 685, display: "flex", gap: 22, alignItems: "center", font: `600 32px ${FONT}`, color: C.ink3 }}>hỏi tiếp{(["bim", "mi", "sua"] as K[]).map((k) => <It key={k} k={k} size={70} />)}</Pop>}
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 420, top: 260 }}><Person size={420} shirt={EMERALD} look="bun" mood="happy" /></Pop><Pop at={t7 + 6} style={{ left: 930, top: 330, width: 800, font: `800 76px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Bày kệ thế nào:<br /><Acc>bạn rành hơn nó</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 260, top: 250 }}><Gio size={520} items={[{ k: "kem", at: 4 }, { k: "tay", at: w(b, 0, "hay") }]} /></Pop>
        <Pop at={w(b, 0, "người")} style={{ left: 880, top: 270, width: 860, font: `700 52px/1.4 ${FONT}` }}>Người mua món này,<br />hay mua thêm gì…</Pop>
        <Pop at={s(b, 1)} style={{ left: 880, top: 460, font: `800 110px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>hơn người khác</Acc></Pop>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đếm hoá đơn" },
  "02": { S: B02, tag: "Cặp giả" },
  "03": { S: B03, tag: "Lift" },
  "04": { S: B04, tag: "Dùng cho đúng" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_GIOHANG = LV.total;
export const LongGioHang = LV.Video;
