import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop as PopGoc, Acc, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing, nay,
} from "./longkit";
import { Icon, Person } from "./illus";
import type { IconName } from "./illus";
import { Dat, Roi, Bong, Dau, Thung, CanDia, Quan, Gio } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, Tui, Mac, Go, ToTien } from "./canh";
import { ti, Khi } from "./mem";
import TJ from "../../videos/bat-dau-tu-cau-hoi/timings.json";
import BJ from "../../videos/bat-dau-tu-cau-hoi/beats.json";

/* BẢN DÀI "Đi chợ chưa biết nấu gì" (slug bat-dau-tu-cau-hoi). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Tình huống và số minh hoạ (nghìn đồng mỗi ngày, khung 2 giờ): tiền bán 300, 1.200, 900, 700, 600, 800; tiền công 360 mỗi khung. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "bat-dau-tu-cau-hoi");
([["Sáu tới tám giờ", "6 tới 8 giờ"], ["ba trăm nghìn", "300 nghìn"], ["ba trăm sáu mươi", "360"], ["ghé sáu giờ", "ghé 6 giờ"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DO = C.bad, CAFE = "#92400E", CONG = "#F59E0B";
const grow = (f: number, a: number, d = 18) => lerp(f, a, a + d, 0, 1);

/* ---------- đồ dùng riêng của bài ---------- */
const TOI = "#1C1008";
/** như Pop, riêng kiểu "xoay" thì vật nhô lên từ chân thay vì xoay 3D: vật cao không quệt tiêu đề, không bị trình duyệt vẽ sót khung */
const Pop: React.FC<React.ComponentProps<typeof PopGoc>> = (p) => { const f = useCurrentFrame(), k = swing(f, p.at, 15, 130); return p.kieu !== "xoay" ? <PopGoc {...p} /> : <div style={{ position: "absolute", transformOrigin: "50% 100%", ...p.style, transform: `scale(1, ${0.8 + 0.2 * Math.min(1.02, k)})`, opacity: ti(f, p.at - 1, 7) }}>{p.children}</div>; };
/** vào cảnh từ bên cạnh rồi khựng nhẹ, dùng cho vật cao (rơi từ trên sẽ cắt qua tiêu đề) */
const Vao: React.FC<{ at: number; x: number; y: number; tu?: number; z?: number; children: React.ReactNode }> = ({ at, x, y, tu = 500, z, children }) => { const f = useCurrentFrame(); return f < at ? null : <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, transform: `translate(${x + tu * (1 - swing(f, at, 13, 110))}px, ${y}px)`, opacity: ti(f, at, 6) }}>{children}</div>; };
/** ném một vật từ (x0,y0) sang (x1,y1) theo vòng cung */
const Nem: React.FC<{ at: number; d?: number; x0: number; y0: number; x1: number; y1: number; cong?: number; xoay?: number; s0?: number; z?: number; children: React.ReactNode }> = ({ at, d = 18, x0, y0, x1, y1, cong = 160, xoay = 20, s0 = 1, z, children }) => { const f = useCurrentFrame(), u = Math.min(1, Math.max(0, (f - at) / d)), n = f > at + d ? Math.sin(Math.min(1, (f - at - d) / 9) * Math.PI) * 9 : 0; return f < at ? null : <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: ti(f, at, 4), transform: `translate(${x0 + (x1 - x0) * u}px, ${y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * cong - n}px) rotate(${Math.sin(u * Math.PI) * xoay}deg) scale(${s0 + (1 - s0) * u})` }}>{children}</div>; };
type D = "rau" | "ca" | "thit" | "cachua" | "trung" | "carot" | "sua" | "nam";
const Mon: React.FC<{ k: D; size?: number }> = ({ k, size = 150 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>
  {k === "rau" && <><path d="M36 58 H64 L58 97 H43Z" fill="#DCFCE7" /><path d="M54 58 H64 L58 97 H52Z" fill="#166534" opacity={0.18} /><path d="M50 64 Q10 66 9 34 Q18 12 37 23 Q41 1 58 8 Q74 0 78 22 Q96 23 91 45 Q83 66 50 64Z" fill="#22C55E" /><path d="M50 64 Q83 66 91 45 Q96 23 78 22 Q84 52 44 63Z" fill={TOI} opacity={0.16} /><path d="M50 62 Q40 42 27 35 M50 62 Q52 36 56 20 M50 62 Q64 44 79 37" fill="none" stroke="#15803D" strokeWidth={3.4} strokeLinecap="round" /><path d="M18 34 Q24 24 33 28 M46 14 Q52 11 57 14" stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.5} /><rect x={35} y={66} width={29} height={9} rx={4} fill="#DC2626" /></>}
  {k === "ca" && <><path d="M44 30 Q54 12 68 34Z" fill="#2563EB" /><path d="M5 54 Q32 20 70 48 L94 28 Q88 54 95 80 L70 60 Q34 88 5 54Z" fill="#60A5FA" strokeLinejoin="round" /><path d="M5 54 Q34 88 70 60 L95 80 Q92 68 91 60 L70 55 Q38 72 5 54Z" fill={TOI} opacity={0.18} /><path d="M32 36 Q44 53 32 71" fill="none" stroke="#1D4ED8" strokeWidth={3.6} /><circle cx={20} cy={49} r={5} fill="#fff" /><circle cx={19} cy={49} r={2.8} fill="#1C1917" /><path d="M45 47 q5 5 0 10 M55 46 q5 6 0 12 M64 48 q4 5 0 9" fill="none" stroke="#DBEAFE" strokeWidth={3} strokeLinecap="round" /><path d="M14 44 Q28 32 46 36" stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.6} /></>}
  {k === "thit" && <><path d="M8 46 Q8 16 46 16 Q92 14 93 52 Q92 88 52 86 Q8 88 8 46Z" fill="#B91C1C" /><path d="M8 42 Q8 14 46 14 Q92 12 93 48 Q92 80 52 78 Q8 82 8 42Z" fill="#FEE2E2" /><path d="M16 42 Q16 21 46 21 Q84 19 85 47 Q84 72 52 71 Q16 74 16 42Z" fill="#F87171" /><path d="M52 71 Q84 72 85 47 Q84 30 70 24 Q78 56 40 70Z" fill={TOI} opacity={0.12} /><ellipse cx={40} cy={46} rx={11} ry={9} fill="#FEF2F2" /><ellipse cx={40} cy={46} rx={4.6} ry={3.8} fill="#FCA5A5" /><path d="M58 32 q10 6 6 20 M70 38 q5 8 0 16" fill="none" stroke="#FEE2E2" strokeWidth={4} strokeLinecap="round" /></>}
  {k === "cachua" && <><path d="M50 26 Q88 18 90 56 Q88 93 50 93 Q12 93 10 56 Q12 18 50 26Z" fill="#EF4444" /><path d="M90 56 Q88 93 50 93 Q26 93 16 76 Q66 88 78 27 Q90 34 90 56Z" fill={TOI} opacity={0.16} /><path d="M50 28 L30 18 L44 20 L48 6 L55 20 L70 16 L56 28 L60 38 L50 31 L40 38Z" fill="#16A34A" /><path d="M22 54 q2 -14 13 -18" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /></>}
  {k === "trung" && <>{[28, 72, 50].map((x, i) => <g key={x}><path d={`M${x} ${i === 2 ? 38 : 28} q20 24 19 38 a19 19 0 0 1 -38 0 q-1 -14 19 -38Z`} fill={i === 2 ? "#FDE8D0" : "#F6D3AE"} /><path d={`M${x + 6} ${i === 2 ? 46 : 36} q13 18 13 30 a19 19 0 0 1 -30 15 q24 0 17 -45Z`} fill={TOI} opacity={0.1} /></g>)}<path d="M42 60 q1 -7 5 -11" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></>}
  {k === "carot" && <><path d="M62 34 L78 6 M64 36 L92 14 M66 40 L96 32" stroke="#16A34A" strokeWidth={7} strokeLinecap="round" /><path d="M48 32 Q66 26 72 46 Q66 66 12 94 Q6 94 7 88 Q28 40 48 32Z" fill="#FB923C" /><path d="M72 46 Q66 66 12 94 Q6 94 7 88 Q50 72 60 32 Q69 36 72 46Z" fill={TOI} opacity={0.15} /><path d="M44 44 l10 8 M34 58 l9 7 M24 72 l7 6" stroke="#C2410C" strokeWidth={3} strokeLinecap="round" /></>}
  {k === "sua" && <><path d="M26 30 L40 10 H62 L76 30Z" fill="#CBD5E1" /><rect x={38} y={4} width={26} height={9} rx={2} fill="#2563EB" /><rect x={26} y={30} width={50} height={66} rx={3} fill="#F8FAFC" /><path d="M62 30 H76 V93 a3 3 0 0 1 -3 3 H62Z" fill={TOI} opacity={0.13} /><rect x={26} y={48} width={50} height={26} fill="#3B82F6" /><text x={51} y={67} textAnchor="middle" style={{ font: `800 17px ${DISPLAY}` }} fill="#fff">SỮA</text></>}
  {k === "nam" && <><path d="M38 52 H62 Q58 74 66 92 Q50 98 34 92 Q42 74 38 52Z" fill="#FEF3C7" /><path d="M54 52 H62 Q58 74 66 92 Q60 95 52 95 Q58 74 54 52Z" fill={TOI} opacity={0.12} /><path d="M8 54 Q12 14 50 14 Q88 14 92 54 Q50 66 8 54Z" fill="#B45309" /><path d="M92 54 Q50 66 8 54 L9 48 Q50 58 82 28 Q91 40 92 54Z" fill={TOI} opacity={0.18} /><circle cx={34} cy={34} r={6} fill="#FDE68A" /><circle cx={56} cy={28} r={5} fill="#FDE68A" /><circle cx={70} cy={42} r={5} fill="#FDE68A" /></>}
</svg>;
/** hộp phần mềm bày ở quầy */
const HopPM: React.FC = () => <svg width={430} height={520} viewBox="0 0 430 520" style={{ display: "block", overflow: "visible" }}><ellipse cx={215} cy={516} rx={210} ry={9} fill={TOI} opacity={0.14} /><path d="M360 30 L424 4 V486 L360 516Z" fill="#4C1D95" /><path d="M0 30 L64 4 H424 L360 30Z" fill="#A78BFA" /><rect x={0} y={30} width={360} height={486} fill={C.acc} /><path d="M0 396 H360 V516 H0Z" fill={TOI} opacity={0.14} /><rect x={36} y={60} width={288} height={164} rx={14} fill="#fff" />{[[64, 50, "#C4B5FD"], [124, 86, "#A78BFA"], [184, 70, "#A78BFA"], [244, 120, EMERALD]].map(([x, h, c]) => <rect key={x} x={x as number} y={206 - (h as number)} width={44} height={h as number} rx={6} fill={c as string} />)}<text x={180} y={288} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">Phần mềm</text><text x={180} y={354} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#FDE68A">báo cáo</text><path d="M18 50 V380" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.35} /></svg>;
/** cỏ lăn sa mạc */
const CoLan: React.FC<{ size?: number; goc: number }> = ({ size = 130, goc }) => <svg width={size} height={size} viewBox="0 0 120 120" style={{ display: "block", overflow: "visible", transform: `rotate(${goc}deg)` }}><circle cx={60} cy={60} r={50} fill="#D6A86A" opacity={0.28} />{Array.from({ length: 11 }, (_, i) => <ellipse key={i} cx={60} cy={60} rx={50 - (i % 3) * 6} ry={16 + (i * 7) % 30} fill="none" stroke={i % 2 ? "#92602E" : "#B98146"} strokeWidth={4} transform={`rotate(${i * 33} 60 60)`} />)}</svg>;
/** máy pha: phễu hạt trên đầu, cốc dưới vòi. hat = phần tử nằm trong phễu, chay 0..1 = cà phê đang chảy, day = độ đầy cốc */
const MayPha: React.FC<{ den?: string; hat?: React.ReactNode; chay?: number; day?: number }> = ({ den = EMERALD, hat, chay = 0, day = 0 }) => <svg width={700} height={600} viewBox="0 0 700 600" style={{ display: "block", overflow: "visible" }}>
  <ellipse cx={350} cy={597} rx={330} ry={9} fill={TOI} opacity={0.14} />
  <path d="M190 8 H510 L452 170 H248Z" fill="#DBF0FB" opacity={0.85} />{hat}<path d="M190 8 H510 L452 170 H248Z" fill="none" stroke="#94B8CC" strokeWidth={8} strokeLinejoin="round" /><path d="M222 28 L262 150" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.85} /><rect x={176} y={-6} width={348} height={24} rx={12} fill="#64748B" />
  <rect x={90} y={340} width={90} height={230} fill="#7F1D1D" /><rect x={520} y={340} width={90} height={230} fill="#7F1D1D" /><rect x={90} y={340} width={90} height={26} fill={TOI} opacity={0.3} /><rect x={520} y={340} width={90} height={26} fill={TOI} opacity={0.3} />
  <rect x={50} y={168} width={600} height={190} rx={34} fill="#DC2626" /><path d="M50 296 H650 V324 a34 34 0 0 1 -34 34 H84 a34 34 0 0 1 -34 -34Z" fill={TOI} opacity={0.18} /><path d="M86 188 H560" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} />
  <circle cx={136} cy={262} r={50} fill="#F8FAFC" /><circle cx={136} cy={262} r={50} fill="none" stroke="#94A3B8" strokeWidth={9} /><path d="M136 262 L160 236" stroke="#DC2626" strokeWidth={8} strokeLinecap="round" /><circle cx={136} cy={262} r={8} fill="#292524" /><rect x={214} y={214} width={290} height={96} rx={18} fill="#292524" /><text x={359} y={282} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#FDE68A">báo cáo</text>
  <circle cx={572} cy={262} r={31} fill="#450A0A" /><circle cx={572} cy={262} r={22} fill={den} /><circle cx={565} cy={255} r={6} fill="#fff" opacity={0.7} />
  <path d="M300 356 H400 L388 402 H312Z" fill="#94A3B8" /><path d="M356 356 H400 L388 402 H350Z" fill={TOI} opacity={0.2} /><path d="M396 374 H470" stroke="#292524" strokeWidth={20} strokeLinecap="round" />
  {chay > 0 && <path d={`M350 402 V${402 + 116 * Math.min(1, chay * 3)}`} stroke="#6B3E1D" strokeWidth={12} strokeLinecap="round" opacity={Math.min(1, chay * 6, (1 - chay) * 8)} />}
  <path d="M288 446 H412 L402 536 Q400 548 388 548 H312 Q300 548 298 536Z" fill="#fff" /><path d="M412 466 q40 0 30 34 q-8 22 -36 20" fill="none" stroke="#fff" strokeWidth={13} /><path d="M374 446 H412 L402 536 Q400 548 388 548 H362 Q378 500 374 446Z" fill={TOI} opacity={0.13} />{day > 0 && <path d={`M${299 - 9 * day} ${536 - 76 * day} H${401 + 9 * day} L402 536 Q400 541 388 541 H312 Q300 541 298 536Z`} fill="#6B3E1D" />}
  <rect x={60} y={556} width={580} height={42} rx={14} fill="#64748B" /><rect x={84} y={562} width={532} height={9} rx={4.5} fill="#fff" opacity={0.4} />
</svg>;
/** hạt dấu hỏi */
const HatHoi: React.FC<{ size?: number; c?: string }> = ({ size = 90, c = C.acc }) => <svg width={size} height={size} viewBox="0 0 90 90" style={{ display: "block", overflow: "visible" }}><circle cx={45} cy={45} r={43} fill={c} /><path d="M45 2 A43 43 0 0 1 45 88 A54 54 0 0 0 66 8Z" fill={TOI} opacity={0.16} /><path d="M14 34 Q20 16 38 12" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.5} /><text x={45} y={66} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}` }} fill="#fff">?</text></svg>;
/** mái bạt sọc của sạp chợ */
const MaiSap: React.FC<{ w: number; c?: string }> = ({ w: W, c = "#DC2626" }) => { const n = Math.round(W / 92), o = W / n; return <svg width={W} height={150} style={{ display: "block", overflow: "visible" }}><path d={`M22 0 H${W - 22} L${W} 78 H0Z`} fill={c} />{Array.from({ length: n }, (_, i) => <g key={i}>{i % 2 === 1 && <path d={`M${22 + i * ((W - 44) / n)} 0 h${(W - 44) / n} L${(i + 1) * o} 78 h${-o}Z`} fill="#FFF7ED" />}<path d={`M${i * o} 77 h${o} v28 a${o / 2} 32 0 0 1 ${-o} 0Z`} fill={i % 2 ? "#FFF7ED" : c} /><path d={`M${i * o} 98 v7 a${o / 2} 32 0 0 0 ${o} 0 v-7 a${o / 2} 28 0 0 1 ${-o} 0Z`} fill={TOI} opacity={0.14} /></g>)}<path d={`M0 72 H${W} V88 H0Z`} fill={TOI} opacity={0.14} /><path d={`M34 11 H${W - 40}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} /></svg>; };
/** tủ lạnh: mo = cửa mở 0..1, trong = đồ xếp trong ngăn */
const Tu: React.FC<{ w?: number; h?: number; mo?: number; children?: React.ReactNode }> = ({ w: W = 500, h: H = 596, mo = 1, children }) => <div style={{ position: "relative", width: W, height: H }}>
  <div style={{ position: "absolute", left: 20, right: 20, bottom: -8, height: 14, borderRadius: 7, background: TOI, opacity: 0.14 }} /><div style={{ position: "absolute", inset: 0, borderRadius: 34, background: "#94A3B8" }} /><div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 26, borderRadius: "34px 0 0 34px", background: "#fff", opacity: 0.35 }} />
  <div style={{ position: "absolute", inset: 22, borderRadius: 18, background: "linear-gradient(#FEFCE8, #F1F9FE 30%, #DCEEF9)" }} />{[1, 2].map((r) => <div key={r} style={{ position: "absolute", left: 24, right: 24, top: 22 + (r * (H - 44)) / 3 - 7, height: 14, borderRadius: 4, background: "#A9CCE0" }} />)}{children}
  {mo > 0 && <div style={{ position: "absolute", left: W - 6, top: 0, width: 210 * mo, height: H, transform: "skewY(-4deg)", transformOrigin: "0 0", borderRadius: "6px 26px 26px 6px", background: "#CBD5E1", overflow: "hidden" }}><div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 26, background: TOI, opacity: 0.12 }} />{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 14, right: 40, top: H * (0.2 + i * 0.28), height: 46, borderRadius: 8, background: "#EAF4FA", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.1)" }} />)}</div>}
</div>;
/** nồi canh chua cá */
const Noi: React.FC<{ w?: number }> = ({ w: W = 460 }) => { const f = useCurrentFrame(); return <svg width={W} height={W * 0.8} viewBox="0 0 460 368" style={{ display: "block", overflow: "visible" }}>{[150, 230, 310].map((x, i) => <path key={x} d={`M${x} 92 q${-22 + Math.sin(f / 11 + i) * 6} -28 0 -52 t0 -44`} fill="none" stroke="#A8A29E" strokeWidth={11} strokeLinecap="round" opacity={0.42 + 0.2 * Math.sin(f / 13 + i * 2)} />)}<path d="M30 168 H4 q-4 40 36 44 M430 168 H456 q4 40 -36 44" fill="none" stroke="#57534E" strokeWidth={18} strokeLinecap="round" /><path d="M34 140 H426 L410 312 Q404 356 356 356 H104 Q56 356 50 312Z" fill="#DC2626" /><path d="M330 140 H426 L410 312 Q404 356 356 356 H276 Q340 280 330 140Z" fill={TOI} opacity={0.18} /><path d="M66 184 L78 300" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.4} /><ellipse cx={230} cy={140} rx={204} ry={50} fill="#94A3B8" /><ellipse cx={230} cy={142} rx={184} ry={39} fill="#FB923C" /><path d="M46 142 a184 39 0 0 1 368 0 a184 30 0 0 0 -368 0Z" fill={TOI} opacity={0.16} /><circle cx={118} cy={146} r={23} fill="#EF4444" /><circle cx={118} cy={146} r={14} fill="#FCA5A5" /><circle cx={330} cy={150} r={21} fill="#EF4444" /><circle cx={330} cy={150} r={12} fill="#FCA5A5" /><path d="M172 136 Q214 104 262 132 L292 114 L288 160 L262 146 Q214 172 172 136Z" fill="#60A5FA" /><circle cx={192} cy={134} r={5} fill="#1C1917" /><path d="M150 164 l22 6 M296 126 l22 -6 M356 132 l16 8 M86 132 l18 -8" stroke="#16A34A" strokeWidth={10} strokeLinecap="round" /></svg>; };
/** bút chì, mũi ở góc dưới trái (0,h) */
const But: React.FC<{ size?: number }> = ({ size = 190 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><path d="M2 98 L10 74 L26 90Z" fill="#FBD5A5" /><path d="M2 98 L5 89 L11 95Z" fill="#292524" /><path d="M10 74 L74 10 L90 26 L26 90Z" fill="#FBBF24" /><path d="M18 82 L82 18 L90 26 L26 90Z" fill="#D97706" opacity={0.6} /><path d="M74 10 L79 5 L95 21 L90 26Z" fill="#CBD5E1" /><path d="M79 5 Q86 -2 94 6 Q102 14 95 21Z" fill="#F472B6" /></svg>;
/** xe máy chạy sang phải, lan = quãng đường px */
const XeMay: React.FC<{ w?: number; lan: number; c?: string }> = ({ w: W = 340, lan, c = "#0D9488" }) => { const d = (lan / (W / 300) / 36) * 57.3; return <svg width={W} height={W * 0.66} viewBox="0 0 300 198" style={{ display: "block", overflow: "visible" }}><ellipse cx={150} cy={194} rx={140} ry={6} fill={TOI} opacity={0.18} />
  <path d="M214 34 L244 148" stroke="#57534E" strokeWidth={11} strokeLinecap="round" /><path d="M20 98 Q36 66 78 72 H142 Q158 74 162 96 L172 132 H206 L196 58 Q196 46 210 46 L226 48 L240 126 Q230 156 200 158 H96 Q60 120 20 112Z" fill={c} /><path d="M20 112 Q60 120 96 158 H200 Q230 156 240 126 L236 108 Q222 144 190 144 H108 Q70 108 22 104Z" fill={TOI} opacity={0.2} /><path d="M46 60 Q92 46 150 60 Q160 66 152 76 H52 Q36 72 46 60Z" fill="#292524" /><path d="M186 30 H222 Q232 30 234 40" fill="none" stroke="#292524" strokeWidth={11} strokeLinecap="round" /><circle cx={224} cy={62} r={13} fill="#FEF3C7" /><rect x={12} y={94} width={20} height={14} rx={6} fill="#EF4444" /><path d="M50 84 H130" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
  {[62, 246].map((x) => <g key={x}><circle cx={x} cy={158} r={36} fill="#26211F" /><g transform={`rotate(${d} ${x} 158)`}><circle cx={x} cy={158} r={21} fill="#CBD5E1" />{[0, 60, 120].map((a) => <path key={a} d={`M${x - 20} 158 H${x + 20}`} stroke="#64748B" strokeWidth={4} transform={`rotate(${a} ${x} 158)`} />)}</g><circle cx={x} cy={158} r={6} fill="#57534E" /></g>)}</svg>; };
/** con vẹt đậu trên sào, ha 0..1 = mỏ há */
const Vet: React.FC<{ size?: number; ha?: number; xu?: number }> = ({ size = 330, ha = 0, xu = 0 }) => <svg width={size} height={size * 1.72} viewBox="0 0 300 516" style={{ display: "block", overflow: "visible" }}><path d="M150 330 V500" stroke="#A8703A" strokeWidth={20} /><path d="M156 330 V500" stroke={TOI} strokeWidth={7} opacity={0.2} /><path d="M70 512 Q78 484 150 484 Q222 484 230 512Z" fill="#8A5A34" />
  <g transform={`rotate(${xu * 5} 150 330)`}><path d="M104 270 Q56 380 66 470 Q84 470 96 440 Q104 470 120 462 Q146 380 160 300Z" fill="#1D4ED8" /><path d="M118 280 Q92 380 96 440 Q104 470 120 462 Q146 380 160 300Z" fill="#DC2626" /><path d="M150 62 Q232 80 230 188 Q226 300 158 336 Q84 312 78 200 Q78 84 150 62Z" fill="#EF4444" /><path d="M230 188 Q226 300 158 336 Q138 330 122 316 Q206 280 206 104 Q230 134 230 188Z" fill={TOI} opacity={0.13} /><g transform={`rotate(${xu * 16} 110 160)`}><path d="M98 146 Q50 240 96 336 Q164 290 164 180 Q140 130 98 146Z" fill="#FBBF24" /><path d="M82 196 Q62 262 96 336 Q150 298 160 226 Q120 246 82 196Z" fill="#2563EB" /><path d="M78 250 Q80 300 96 336 Q126 314 142 282 Q104 286 78 250Z" fill="#1E3A8A" /></g>
    <circle cx={156} cy={92} r={68} fill="#EF4444" /><path d="M110 42 Q132 10 160 24 Q150 30 146 44Z" fill="#DC2626" /><path d="M108 60 Q122 36 150 34" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.45} /><ellipse cx={186} cy={90} rx={31} ry={33} fill="#FFF7ED" /><circle cx={184} cy={80} r={11} fill="#1C1917" /><circle cx={187.5} cy={76.5} r={3.8} fill="#fff" /><path d="M204 66 Q268 66 262 138 Q256 144 250 134 Q238 114 206 116Z" fill="#292524" /><path d="M214 74 Q240 76 250 96" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.4} /><g transform={`rotate(${ha * 24} 206 116)`}><path d="M206 114 Q232 114 240 132 Q226 142 206 132Z" fill="#57534E" /></g></g>
  <rect x={40} y={328} width={220} height={22} rx={11} fill="#B7793C" /><path d="M52 334 H240" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} /><path d="M126 326 v20 M140 326 v22 M166 326 v22 M180 326 v20" stroke="#78716C" strokeWidth={10} strokeLinecap="round" /></svg>;
/** mèo ngồi nghiêng đầu, mắt to vì tò mò */
const Meo: React.FC<{ size?: number; ngh?: number; duoi?: number }> = ({ size = 330, ngh = 0, duoi = 0 }) => <svg width={size} height={size * 1.12} viewBox="0 0 300 336" style={{ display: "block", overflow: "visible" }}><ellipse cx={150} cy={332} rx={120} ry={7} fill={TOI} opacity={0.14} /><path d={`M222 300 Q296 290 ${280 + duoi * 12} 214`} fill="none" stroke="#EA580C" strokeWidth={26} strokeLinecap="round" /><path d="M78 332 Q56 210 112 172 H188 Q246 210 224 332Z" fill="#FB923C" /><path d="M188 172 Q246 210 224 332 H176 Q214 250 170 172Z" fill={TOI} opacity={0.13} /><path d="M116 196 Q150 186 184 196 Q186 262 150 270 Q114 262 116 196Z" fill="#FFF7ED" /><path d="M108 332 Q104 300 122 292 Q142 294 142 332Z M158 332 Q158 294 178 292 Q196 300 192 332Z" fill="#FFEDD5" />
  <g transform={`rotate(${ngh * 13} 150 170)`}><path d="M70 92 L66 14 L130 48Z M230 92 L234 14 L170 48Z" fill="#FB923C" /><path d="M80 72 L78 34 L112 54Z M220 72 L222 34 L188 54Z" fill="#FBCFE8" /><ellipse cx={150} cy={112} rx={92} ry={76} fill="#FB923C" /><path d="M242 112 A92 76 0 0 1 110 180 Q214 178 214 58 Q242 82 242 112Z" fill={TOI} opacity={0.11} /><path d="M150 38 V66 M126 42 L132 66 M174 42 L168 66" stroke="#C2410C" strokeWidth={9} strokeLinecap="round" /><ellipse cx={150} cy={148} rx={42} ry={30} fill="#FFF7ED" />{[108, 192].map((x) => <g key={x}><ellipse cx={x} cy={108} rx={24} ry={27} fill="#FEF9C3" /><ellipse cx={x + 3} cy={108} rx={15} ry={21} fill="#1C1917" /><circle cx={x + 9} cy={98} r={7} fill="#fff" /></g>)}<path d="M140 134 H160 L150 145Z" fill="#BE185D" /><path d="M150 145 V152 M150 152 q-8 9 -17 4 M150 152 q8 9 17 4" fill="none" stroke="#7C2D12" strokeWidth={4.5} strokeLinecap="round" /><path d="M96 146 L46 138 M96 156 L50 162 M204 146 L254 138 M204 156 L250 162" stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g></svg>;
/** gà mái quay mặt sang trái, đuôi bên phải */
const Ga: React.FC<{ size?: number; run?: number }> = ({ size = 420, run = 0 }) => <svg width={size} height={size * 0.86} viewBox="0 0 360 310" style={{ display: "block", overflow: "visible" }}><g transform={`rotate(${run} 190 290)`}><path d="M288 130 Q356 60 350 24 Q306 26 270 92Z" fill="#B45309" /><path d="M280 150 Q356 110 356 72 Q312 70 262 114Z" fill="#92400E" /><path d="M56 100 Q50 34 104 30 Q150 30 154 88 Q180 132 250 118 Q318 112 326 160 Q322 276 200 282 Q80 278 72 186 Q70 140 56 100Z" fill="#FDF6EC" /><path d="M326 160 Q322 276 200 282 Q124 280 92 238 Q250 262 292 118 Q322 128 326 160Z" fill={TOI} opacity={0.12} /><path d="M158 164 Q230 140 278 182 Q260 240 200 236 Q156 222 158 164Z" fill="#E9D5B5" /><path d="M176 186 q24 18 48 0 M190 208 q22 14 42 0" stroke="#B58B55" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M66 40 Q62 6 84 16 Q92 -8 108 12 Q132 4 130 34 Q100 22 66 40Z" fill="#DC2626" /><path d="M58 78 L22 90 L60 104Z" fill="#F59E0B" /><path d="M62 106 Q50 138 70 142 Q86 134 78 106Z" fill="#DC2626" /><circle cx={88} cy={74} r={9} fill="#1C1917" /><circle cx={85} cy={71} r={3} fill="#fff" /></g></svg>;
const Trung: React.FC<{ size?: number; nut?: number; bong?: number }> = ({ size = 230, nut = 0, bong = 1 }) => <svg width={size} height={size * 1.22} viewBox="0 0 200 244" style={{ display: "block", overflow: "visible" }}><ellipse cx={100} cy={240} rx={74} ry={7} fill={TOI} opacity={0.14 * bong} /><path d="M100 4 C150 4 188 92 188 152 A88 88 0 0 1 12 152 C12 92 50 4 100 4Z" fill="#FCE3C5" /><path d="M140 26 C168 54 188 108 188 152 A88 88 0 0 1 46 221 Q178 212 140 26Z" fill={TOI} opacity={0.11} /><path d="M44 118 Q54 78 78 54" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75} /><text x={100} y={204} textAnchor="middle" style={{ font: `800 150px ${DISPLAY}` }} fill={C.acc} opacity={nut}>?</text></svg>;
/** đám mây suy nghĩ */
const Nghi: React.FC<{ w: number; h: number; c?: string }> = ({ w: W, h: H, c = "#fff" }) => <svg width={W} height={H} viewBox="0 0 600 400" preserveAspectRatio="none" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 10px 18px rgba(28,16,8,.16))" }}><path d="M110 372 Q14 372 16 286 Q-14 214 52 178 Q44 78 146 78 Q184 6 280 26 Q354 -14 420 40 Q532 34 534 134 Q604 170 582 254 Q596 356 498 364 Q440 404 360 380 Q280 410 214 380 Q160 400 110 372Z" fill={c} /></svg>;
/** chồng tiền: mỗi lớp là `moi` đơn vị, cao đúng tỷ lệ */
const Chong: React.FC<{ w: number; h: number; lop: number; c: string; dai?: string }> = ({ w: W, h: H, lop, c, dai = "#FEF3C7" }) => <div style={{ position: "absolute", left: 0, bottom: 0, width: W, height: H, borderRadius: 4, overflow: "hidden", background: c }}><div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 ${lop - Math.max(1.6, lop * 0.14)}px, rgba(28,16,8,.24) ${lop - Math.max(1.6, lop * 0.14)}px ${lop}px)`, backgroundPosition: "0 100%" }} /><div style={{ position: "absolute", left: W * 0.38, width: W * 0.24, top: 0, bottom: 0, background: dai, opacity: 0.55 }} /><div style={{ position: "absolute", right: 0, width: W * 0.16, top: 0, bottom: 0, background: TOI, opacity: 0.12 }} /><div style={{ position: "absolute", left: W * 0.05, width: W * 0.05, top: 0, bottom: 0, background: "#fff", opacity: 0.28 }} /><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: Math.min(9, H * 0.3), background: "#fff", opacity: 0.35 }} /></div>;
/** tạ đòn: r = bán kính bánh tạ */
const Ta: React.FC<{ w: number; r: number; n: number; c: string }> = ({ w: W, r, n, c }) => <svg width={W} height={r * 2} style={{ display: "block", overflow: "visible" }}><rect x={0} y={r - 8} width={W} height={16} rx={8} fill="#94A3B8" /><rect x={0} y={r - 8} width={W} height={5} rx={2.5} fill="#fff" opacity={0.5} />{Array.from({ length: n * 2 }, (_, i) => { const j = i % n, trai = i < n, rr = r * (1 - j * 0.16), d = Math.max(20, r * 0.26), x = trai ? 16 + (n - 1 - j) * (d + 4) : W - 16 - d - (n - 1 - j) * (d + 4); return <g key={i}><rect x={x} y={r - rr} width={d} height={rr * 2} rx={d * 0.3} fill={c} /><rect x={x + d * 0.62} y={r - rr} width={d * 0.38} height={rr * 2} rx={d * 0.2} fill={TOI} opacity={0.25} /><rect x={x + d * 0.16} y={r - rr * 0.8} width={d * 0.14} height={rr * 1.5} rx={2} fill="#fff" opacity={0.4} /></g>; })}</svg>;
const Tich: React.FC<{ size?: number }> = ({ size = 76 }) => <svg width={size} height={size} viewBox="0 0 76 76" style={{ display: "block" }}><circle cx={38} cy={38} r={36} fill={EMERALD} /><path d="M38 2 A36 36 0 0 1 38 74 A46 46 0 0 0 38 2Z" fill={TOI} opacity={0.14} /><path d="M21 39 L33 51 L56 27" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>;
/** đồng hồ treo tường, kim theo giờ thập phân */
const DongHo: React.FC<{ size?: number; gio: number; c?: string; khung?: number }> = ({ size = 300, gio, c = "#B7793C", khung = 0 }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><circle cx={100} cy={100} r={98} fill={c} /><path d="M100 2 A98 98 0 0 1 100 198 A118 118 0 0 0 100 2Z" fill={TOI} opacity={0.18} /><circle cx={100} cy={100} r={82} fill="#fff" />{khung > 0 && <path d={`M100 100 L100 178 A78 78 0 0 1 ${100 - 78 * Math.sin(Math.PI / 3)} ${100 + 78 * Math.cos(Math.PI / 3)}Z`} fill={AMBER} opacity={0.75 * khung} />}{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 25 V36" stroke={i % 3 ? "#C7C2BD" : "#292524"} strokeWidth={i % 3 ? 4 : 6} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d="M100 100 V58" stroke="#292524" strokeWidth={9} strokeLinecap="round" transform={`rotate(${gio * 30} 100 100)`} /><path d="M100 100 V38" stroke="#292524" strokeWidth={6} strokeLinecap="round" transform={`rotate(${gio * 360} 100 100)`} /><circle cx={100} cy={100} r={8} fill="#EF4444" /></svg>;
const Cafe: React.FC<{ size?: number; hoi?: number }> = ({ size = 200, hoi = 1 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><path d="M34 22 q-6 -8 0 -15 M50 20 q-6 -8 0 -15 M66 22 q-6 -8 0 -15" fill="none" stroke="#CBD5E1" strokeWidth={4.5} strokeLinecap="round" opacity={hoi} /><ellipse cx={49} cy={92} rx={45} ry={6.4} fill="#CBD5E1" /><ellipse cx={49} cy={90} rx={45} ry={6} fill="#F8FAFC" /><path d="M78 44 Q98 42 96 57 Q94 71 76 69" fill="none" stroke="#E2E8F0" strokeWidth={7} strokeLinecap="round" /><path d="M15 36 H81 V60 Q81 87 56 87 H40 Q15 87 15 60Z" fill="#FFFFFF" /><path d="M66 36 H81 V60 Q81 87 56 87 H50 Q70 70 66 36Z" fill="#475569" opacity={0.17} /><path d="M23 48 V60 Q24 70 31 76" fill="none" stroke="#E2E8F0" strokeWidth={4} strokeLinecap="round" /><path d="M15 66 H80.6 M15.8 71 H79.6" stroke="#E0554A" strokeWidth={2.6} /><ellipse cx={48} cy={36} rx={33} ry={7.6} fill="#E2E8F0" /><ellipse cx={48} cy={36.6} rx={28.6} ry={5.6} fill={CAFE} /><path d="M30 36 Q42 32 54 35" fill="none" stroke="#D6A56A" strokeWidth={2.4} strokeLinecap="round" /></svg>;

/* ---------- biểu đồ khung giờ ---------- */
const KG: [string, number][] = [["6–8h", 300], ["8–10h", 1200], ["10–12h", 900], ["12–14h", 700], ["14–16h", 600], ["16–18h", 800]];
const nn = (v: number) => v >= 1000 ? `${Math.floor(v / 1000)}.${String(v % 1000).padStart(3, "0")}` : String(v);
const Khung: React.FC<{ x: number; base: number; k: number; at: number; conLai: number; step?: number; wd?: number; fs?: number; sang?: boolean }> = ({ x, base, k, at, conLai, step = 250, wd = 92, fs = 42, sang }) => {
  const f = useCurrentFrame();
  return <>{KG.map(([n, v], i) => { const a = i ? conLai + i * 4 : at, a2 = i ? a : at + 34; return <React.Fragment key={n}>
    <div style={{ position: "absolute", left: x + i * step, top: base - v * k * grow(f, a), width: wd, height: v * k * grow(f, a), background: i === 0 && sang ? DO : C.acc, borderRadius: "12px 12px 0 0" }} /><div style={{ position: "absolute", left: x + i * step + wd + 8, top: base - 360 * k * grow(f, a2), width: wd, height: 360 * k * grow(f, a2), background: CONG, borderRadius: "12px 12px 0 0" }} />
    <Pop at={a + 8} style={{ left: x + i * step - 30, width: wd + 60, top: base - v * k - fs * 1.3, textAlign: "center", font: `800 ${fs}px ${DISPLAY}`, letterSpacing: "-.03em" }}>{nn(v)}</Pop>{i === 0 && <Pop at={a2 + 8} style={{ left: x + wd - 14, width: wd + 60, top: base - 360 * k - fs * 1.3, textAlign: "center", font: `800 ${fs}px ${DISPLAY}`, letterSpacing: "-.03em", color: "#B45309" }}>360</Pop>}
    <Pop at={a} style={{ left: x + i * step - 30, width: wd * 2 + 68, top: base + 14, textAlign: "center", font: `700 ${fs * 0.86}px ${FONT}`, color: C.ink2, whiteSpace: "nowrap" }}>{n}</Pop></React.Fragment>; })}<div style={{ position: "absolute", left: x - 40, top: base, width: step * 6, height: 5, background: "#A8A29E" }} /></>;
};
const CT: React.FC<{ left: number; top: number; at: number }> = ({ left, top, at }) => <Pop at={at} style={{ left, top, display: "flex", gap: 34, font: `600 34px ${FONT}`, color: C.ink2, whiteSpace: "nowrap" }}>{([["tiền bán", C.acc], ["tiền công", CONG]] as [string, string][]).map(([n, c]) => <span key={n} style={{ display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 30, height: 30, borderRadius: 8, background: c }} />{n}</span>)}</Pop>;
const ChuQ: React.FC<{ size?: number; mood?: React.ComponentProps<typeof Person>["mood"] }> = ({ size = 400, mood = "neutral" }) => <Person size={size} look="curly" shirt={CAFE} mood={mood} />;

type OP = Omit<React.ComponentProps<typeof Ng>, "shirt" | "look">;
/** anh chủ quán */
const Anh: React.FC<OP> = (p) => <Ng {...p} look="curly" shirt={CAFE} />;

/* ---------- 00. Mua phần mềm, nối đủ, rồi đứng trước màn hình trống ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), hop = w(b, 0, "mua");
  const NOI: [string, IconName, number][] = [["sổ bán hàng", "receipt", w(b, 2, "sổ")], ["chấm công", "clock", w(b, 2, "chấm")], ["kho", "box", w(b, 2, "kho")]];
  const bat = muot(f, t3 + 14, t3 + 28, 0, 1), lan = muot(f, t4 + 4, t5 + 40, 0, 1), tro = Math.sin(f / 21);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Quán cà phê mua <Acc>phần mềm báo cáo</Acc></>} />
        <Pop at={0} kieu="xoay" style={{ left: 104, top: 252 }}><Quan size={756} c={CAFE} /><div style={{ position: "absolute", left: 60, right: 60, top: 72, textAlign: "center", ...TO(58, "#FEF3C7"), lineHeight: "70px" }}>CÀ PHÊ</div></Pop>
        <Anh at={3} x={850} size={440} mood="neutral" moc={[[hop, "happy"], [t1 + 6, "worried"]]} />
        <Vao at={hop} x={1330} y={318} tu={560}><HopPM /></Vao>
        {Array.from({ length: 6 }, (_, i) => <Nem key={i} at={t1 + i * 3} d={13} x0={940} y0={770} x1={i % 2 ? 1262 + (i % 3) * 8 : 990 + (i % 3) * 8} y1={DAT0 - 46 * (Math.floor(i / 2) + 1)} cong={24} z={4}><ToTien w={262} /></Nem>)}
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Hai tuần <Acc>nối cho đủ</Acc></>} steps={[[t6, <>Rồi nhắn <Acc>một câu…</Acc></>], [t5, <>Nhìn nó <Acc c={DO}>mười phút</Acc></>], [t3 - 2, <>Mở lên: <Acc c={DO}>màn hình trống</Acc></>]]} />
        <Anh at={t2} x={104} size={420} mood="happy" moc={[[t4 + 6, "blank"], [t6, "worried"]]} />
        {/* màn hình */}
        <Pop at={t2 + 2} kieu="xoay" style={{ left: 560, top: 232 }}><div style={{ position: "relative", width: 760, height: 604 }}><svg width={760} height={604} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M330 500 H430 L448 590 H312Z" fill="#94A3B8" /><path d="M392 500 H430 L448 590 H400Z" fill={TOI} opacity={0.18} /><rect x={220} y={580} width={320} height={24} rx={12} fill="#CBD5E1" /><rect x={0} y={0} width={760} height={510} rx={34} fill="#3F3A37" /><path d="M30 14 H620" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.25} /></svg>
          <div style={{ position: "absolute", left: 26, top: 26, width: 708, height: 458, borderRadius: 16, background: "#1E1B2E", overflow: "hidden" }}>
            {NOI.map(([n, ic, a], i) => <div key={n} style={{ position: "absolute", left: 44 + i * 218, top: 128, width: 188, height: 188, borderRadius: 34, border: "6px dashed #57536B", boxSizing: "border-box", opacity: 1 - bat }}><div style={{ position: "absolute", inset: -6, borderRadius: 34, background: "#fff", opacity: ti(f, a + 14), display: "grid", placeItems: "center" }}><Icon name={ic} size={138} /></div><div style={{ position: "absolute", right: -26, bottom: -26, opacity: ti(f, a + 18) }}><Tich size={72} /></div></div>)}
            {/* bật lên: một tờ trắng tinh */}
            <div style={{ position: "absolute", left: 0, right: 0, top: `${50 - bat * 50}%`, height: `${bat * 100}%`, background: "#fff", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 229 * bat - 229, width: 708, height: 458 }}>
              <div style={{ position: "absolute", inset: 30, borderRadius: 24, border: "7px dashed #D6D3D1", boxSizing: "border-box" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 100, textAlign: "center", ...TO(58, "#C7C2BD") }}>kéo thả vào đây</div>
              <svg width={708} height={458} style={{ position: "absolute", left: 0, top: 0 }}><path d="M36 380 Q180 340 340 372 T672 366 V416 Q672 422 660 422 H48 Q36 422 36 410Z" fill="#FBEFD8" /><g opacity={0.5 + 0.5 * Math.abs(tro)} transform={`translate(${520 + tro * 26} ${238 + Math.cos(f / 17) * 14})`}><path d="M0 0 L0 66 L16 52 L27 78 L40 72 L29 47 L50 45Z" fill="#292524" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /></g></svg>
              {f >= t4 && <div style={{ position: "absolute", left: -150 + lan * 900, top: 276 - Math.abs(Math.sin(lan * 13)) * 60 }}><CoLan size={118} goc={lan * 900} /></div>}
            </div></div>
          </div></div></Pop>
        {/* kệ đồ và dây cắm */}
        <Khi den={t5}>
          <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{NOI.map(([n, , a], i) => { const y = 316 + i * 196, y2 = 390 + i * 90, k = muot(f, a - 4, a + 12, 0, 1); return <g key={n}><path d={`M1444 ${y} C1390 ${y} 1400 ${y2} 1320 ${y2}`} fill="none" stroke="#57534E" strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} opacity={ti(f, a - 4, 3)} />{k >= 1 && [0, 1].map((j) => { const u = ((f - a) / 26 + j / 2) % 1, v = 1 - u, X = v * v * v * 1444 + 3 * v * v * u * 1390 + 3 * v * u * u * 1400 + u * u * u * 1320, Y = v * v * v * y + 3 * v * v * u * y + 3 * v * u * u * y2 + u * u * u * y2; return <circle key={j} cx={X} cy={Y} r={11} fill={EMERALD} opacity={Math.min(1, u * 6, (1 - u) * 6)} />; })}</g>; })}</svg>
          <Pop at={t2 + 4} kieu="xoay" style={{ left: 1440, top: 232 }}><div style={{ position: "relative", width: 380, height: 604 }}>{[0, 358].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 0, width: 22, height: 604, background: "#8A5A34", borderRadius: 6 }} />)}{NOI.map(([n, ic, a], i) => <React.Fragment key={n}><div style={{ position: "absolute", left: 122, top: 14 + i * 196, transform: `translateY(${-9 * Math.sin(Math.min(1, Math.max(0, (f - a) / 12)) * Math.PI)}px)` }}><Icon name={ic} size={136} /></div><div style={{ position: "absolute", left: 0, top: 148 + i * 196, width: 380, height: 62, borderRadius: 8, background: "#B7793C", boxShadow: "inset 0 -11px 0 rgba(28,16,8,.18)", textAlign: "center", ...TO(46, "#fff"), lineHeight: "54px" }}>{n}</div></React.Fragment>)}</div></Pop>
        </Khi>
        <Khi tu={t5}><div style={{ position: "absolute", left: 1478, top: 236 }}><DongHo size={264} gio={10 + muot(f, t5 + 8, t6 + 30, 0, 1 / 6)} /></div><svg width={420} height={170} style={{ position: "absolute", left: 1410, top: 668 }}><rect x={0} y={0} width={400} height={34} rx={10} fill="#B7793C" /><rect x={0} y={20} width={400} height={14} rx={7} fill={TOI} opacity={0.2} /><rect x={36} y={34} width={24} height={134} fill="#8A5A34" /><rect x={340} y={34} width={24} height={134} fill="#8A5A34" /></svg><div style={{ position: "absolute", left: 1530, top: 520 }}><Cafe size={158} hoi={muot(f, t5 + 10, t6, 1, 0)} /></div></Khi>
        <Bong at={w(b, 6, "giờ")} x={112} y={236} size={62} duoi="trai">Giờ tôi<br />hỏi gì đây?</Bong>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Máy <Acc c="#047857">không hư</Acc></>} steps={[[t8, <>…chưa ai đưa nó <Acc>câu hỏi</Acc></>]]} />
        <Anh at={t7} x={104} size={430} mood="worried" moc={[[t8, "blank"]]} />
        <Pop at={t7} kieu="xoay" style={{ left: 580, top: 238 }}><MayPha den={Math.sin(f / 5) > -0.4 ? "#34D399" : "#059669"} hat={<g opacity={ti(f, t8) * (0.55 + 0.45 * Math.sin(f / 6))}><path d="M226 34 H474 L436 148 H264Z" fill="none" stroke={C.acc} strokeWidth={6} strokeDasharray="16 12" /><text x={350} y={134} textAnchor="middle" style={{ font: `800 118px ${DISPLAY}` }} fill={C.acc}>?</text></g>} /></Pop>
        {/* hũ câu hỏi để không, chưa ai múc */}
        <Vao at={t7 + 4} x={1380} y={392} tu={440}><svg width={420} height={444} viewBox="0 0 420 444" style={{ display: "block", overflow: "visible" }}><ellipse cx={210} cy={440} rx={180} ry={8} fill={TOI} opacity={0.14} /><rect x={30} y={62} width={360} height={378} rx={52} fill="#E4F3FB" /></svg>{Array.from({ length: 11 }, (_, i) => <div key={i} style={{ position: "absolute", left: 44 + (i % 4) * 74 + (Math.floor(i / 4) % 2) * 24, top: 340 - Math.floor(i / 4) * 78 }}><HatHoi size={84} c={[C.acc, SKY, AMBER, ROSE][(i * 3) % 4]} /></div>)}<svg width={420} height={444} viewBox="0 0 420 444" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={30} y={62} width={360} height={378} rx={52} fill="none" stroke="#9CC7DD" strokeWidth={9} /><path d="M62 120 V360" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.75} /><rect x={48} y={14} width={324} height={58} rx={18} fill="#B7793C" /><rect x={48} y={52} width={324} height={20} rx={10} fill={TOI} opacity={0.2} /></svg></Vao>
      </Phase>
    </>
  );
};

/* ---------- 01. Đi chợ chưa biết nấu gì ---------- */
const DOTU: D[] = ["ca", "trung", "rau", "thit", "cachua", "sua", "rau", "carot", "nam", "ca", "thit", "cachua"];
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9);
  const G: [D, string, number, number][] = [["rau", "rau tươi", s(b, 1), w(b, 1, "mua")], ["ca", "cá ngon", s(b, 2), w(b, 2, "mua")], ["thit", "thịt", s(b, 3), w(b, 3, "mua")]];
  const an = w(b, 5, "tối"), m = [t8 + 16, t8 + 28, t8 + 40], hang = f < m[1] ? 0 : f < m[2] ? 1 : 2, vm = Math.min(1, Math.max(0, (f - m[hang]) / 10));
  const c1 = s(b, 10), c2 = s(b, 11), c3 = s(b, 12), X = muot(f, t9, c1 + 4, -380, 110) + muot(f, c2 - 8, c2 + 12, 0, 590) + muot(f, c3 - 8, c3 + 12, 0, 500);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Đi chợ mà <Acc>chưa biết nấu gì</Acc></>} />
        <Ng at={0} x={104} size={430} shirt={ROSE} look="bun" mood="neutral" moc={[[G[0][3], "happy"]]} />
        <Pop at={2} kieu="xoay" style={{ left: 720, top: 240 }}><div style={{ position: "relative", width: 1100, height: 596 }}>
          {[16, 1062].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 60, width: 22, height: 536, background: "#8A5A34" }} />)}<div style={{ position: "absolute", left: 38, top: 90, width: 1024, height: 330, background: "#FDF3E3" }} />
          <div style={{ position: "relative" }}><MaiSap w={1100} /></div>
          <div style={{ position: "absolute", left: 0, top: 402, width: 1100, height: 194, borderRadius: 12, background: "#B7793C", boxShadow: "inset 0 -18px 0 rgba(28,16,8,.16)" }}>{[366, 733].map((x) => <div key={x} style={{ position: "absolute", left: x - 4, top: 0, bottom: 0, width: 8, background: TOI, opacity: 0.18 }} />)}</div><div style={{ position: "absolute", left: -10, top: 390, width: 1120, height: 34, borderRadius: 12, background: "#D9A066" }} />
          {G.map(([k, n, a], i) => <React.Fragment key={k}>{[0, 1, 2].map((j) => <div key={j} style={{ position: "absolute", left: 62 + i * 352 + [0, 128, 58][j], top: [236, 236, 168][j], transform: `translateY(${-16 * Math.sin(Math.min(1, Math.max(0, (f - a - j * 2) / 13)) * Math.PI)}px)` }}><Mon k={k} size={168} /></div>)}<div style={{ position: "absolute", left: 24 + i * 352, top: 456, width: 348, textAlign: "center", ...TO(62, "#fff") }}>{n}</div></React.Fragment>)}
        </div></Pop>
        <Pop at={w(b, 3, "giảm")} kieu="treo" style={{ left: 1512, top: 352 }}><svg width={270} height={104} viewBox="0 0 270 104" style={{ display: "block", overflow: "visible" }}><path d="M4 52 L40 8 Q45 3 52 3 H254 Q266 3 266 15 V89 Q266 101 254 101 H52 Q45 101 40 96Z" fill="#E11D48" /><path d="M8 58 H266 V89 Q266 101 254 101 H52 Q45 101 40 96Z" fill={TOI} opacity={0.14} /><circle cx={42} cy={52} r={11} fill="#fff" /><text x={158} y={69} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">giảm giá</text></svg></Pop>
        {G.map(([k, , , a], i) => <Nem key={k} at={a - 4} d={17} x0={840 + i * 352} y0={470} x1={420 + i * 82} y1={[590, 566, 580][i]} cong={150 - i * 24} xoay={-60} z={2}><Mon k={k} size={168} /></Nem>)}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}><Pop at={2} kieu="moc" style={{ left: 372, top: 502 }}><Gio size={394} /></Pop></div>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Tủ lạnh <Acc>đầy nhóc</Acc></>} steps={[[t5, <>…mà vẫn <Acc c={DO}>đứng nhìn</Acc></>]]} />
        <Pop at={t4} kieu="xoay" style={{ left: 620, top: 240 }}><Tu w={560} h={596}>{DOTU.map((k, i) => { const a = t4 + 6 + i * 2.6, r = Math.floor(i / 4); return <div key={i} style={{ position: "absolute", left: 32 + (i % 4) * 122, top: [56, 240, 425][2 - r] - nay(f, a, 7) * 40, opacity: ti(f, a, 4) }}><Mon k={k} size={140} /></div>; })}</Tu></Pop>
        {/* bàn ăn: tới giờ mà bát vẫn không */}
        <Pop at={t4 + 2} kieu="xoay" style={{ left: 206, top: 236 }}><DongHo size={300} gio={muot(f, t5 - 10, w(b, 5, "cơm"), 17.5, 18.5)} /></Pop>
        <Pop at={t4 + 4} kieu="moc" style={{ left: 104, top: 676 }}><svg width={490} height={160} style={{ display: "block" }}><rect x={0} y={0} width={490} height={38} rx={12} fill="#B7793C" /><rect x={0} y={24} width={490} height={14} rx={7} fill={TOI} opacity={0.2} /><rect x={42} y={38} width={26} height={122} fill="#8A5A34" /><rect x={422} y={38} width={26} height={122} fill="#8A5A34" /></svg></Pop>
        <Roi at={s(b, 5, 0.3)} x={214} y={566} cao={110}><svg width={270} height={112} viewBox="0 0 270 112" style={{ overflow: "visible", display: "block" }}><path d="M10 20 H190 Q186 92 136 100 V110 H64 V100 Q14 92 10 20Z" fill="#fff" /><path d="M140 20 H190 Q186 92 136 100 V110 H100 Q146 84 140 20Z" fill={TOI} opacity={0.13} /><path d="M24 58 Q100 74 178 58" fill="none" stroke="#2563EB" strokeWidth={7} opacity={0.8} /><ellipse cx={100} cy={20} rx={90} ry={17} fill="#E7E5E4" /><ellipse cx={100} cy={23} rx={76} ry={11} fill="#CFCAC5" /><path d="M206 104 L262 4 M226 106 L272 14" stroke="#92400E" strokeWidth={8} strokeLinecap="round" /></svg></Roi>
        <Ng at={t4 + 2} x={1420} size={376} shirt={ROSE} look="bun" mood="happy" moc={[[t5 + 4, "blank"], [an, "worried"]]} />
        <Bong at={an} x={1424} y={236} size={62} duoi="trai">Tối nay<br />ăn gì?</Bong>
      </Phase>
      <Phase from={t6} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Đi chợ giỏi: <Acc>làm ngược lại</Acc></>} steps={[[t8, <>…rồi mới <Acc>viết giấy đi chợ</Acc></>], [t7, <><Acc>Nghĩ món</Acc> trước</>]]} />
        <Ng at={t6} x={104} size={430} shirt={EMERALD} look="long" mood="neutral" moc={[[t7, "happy"]]} />
        {[[520, 520, 40], [560, 462, 58]].map(([x, y, r], i) => <Pop key={i} at={t6 + 8 + i * 4} kieu="xoay" style={{ left: x, top: y }}><div style={{ width: r, height: r, borderRadius: r, background: "#fff", boxShadow: "0 8px 16px -4px rgba(28,16,8,.25)" }} /></Pop>)}
        <Pop at={t6 + 14} kieu="xoay" style={{ left: 596, top: 236 }}><Nghi w={580} h={440} /></Pop>
        <Khi den={t7 + 2}><Pop at={t6 + 20} style={{ left: 596, top: 330, width: 580, textAlign: "center", ...TO(190, "#D6D3D1") }}>…</Pop></Khi>
        <Pop at={t7} kieu="moc" style={{ left: 712, top: 282 }}><Noi w={340} /></Pop>
        <Chu at={t7 + 8} x={886} y={562} w={500} size={62}>canh chua cá</Chu>
        {/* bảng giấy đi chợ */}
        <Pop at={t6 + 6} kieu="xoay" style={{ left: 1240, top: 262 }}><div style={{ position: "relative", width: 560, height: 574 }}><div style={{ position: "absolute", inset: 0, borderRadius: 26, background: "#B7793C", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.18)" }} /><div style={{ position: "absolute", left: 28, right: 28, top: 38, bottom: 34, borderRadius: 10, background: "#FFFBEB", backgroundImage: "repeating-linear-gradient(transparent 0 162px, #FDE68A 162px 166px)" }} /><div style={{ position: "absolute", left: 180, top: -20, width: 200, height: 66, borderRadius: 18, background: "#94A3B8", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.2)" }} /></div></Pop>
        {(["ca", "cachua", "rau"] as D[]).map((k, i) => <React.Fragment key={k}><Nem at={m[i]} d={14} x0={860} y0={330} x1={1290} y1={314 + i * 166} cong={60} s0={0.6} z={4}><Mon k={k} size={138} /></Nem><Chu at={m[i] + 6} x={1450} y={344 + i * 166} w={330} size={64} trai>{["cá", "cà chua", "rau thơm"][i]}</Chu></React.Fragment>)}
        {f >= t8 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, t8) * muot(f, m[2] + 12, m[2] + 20, 1, 0), transform: `translate(${f < m[0] ? 1450 : 1450 + vm * 270}px, ${(f < m[0] ? 230 : 230 + hang * 166) + Math.sin(f * 1.1) * 7}px)` }}><But size={176} /></div>}
      </Phase>
      {/* đường một chiều: câu hỏi → số → công cụ */}
      <Phase from={t9}>
        <Dau0 at={t9} size={84} base={<>Dữ liệu cũng <Acc>một chiều</Acc></>} />
        <div style={{ position: "absolute", left: 100, top: 650, width: 1720, height: 194, borderRadius: 18, background: "#57534E", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 16, background: "#D6D3D1" }} />{[0, 1, 2, 3, 4].map((i) => <svg key={i} width={200} height={70} style={{ position: "absolute", left: 70 + i * 350, top: 66 }}><path d="M0 26 H120 V4 L190 35 L120 66 V44 H0Z" fill="#fff" opacity={0.75} /></svg>)}</div>
        <Pop at={t9 + 2} kieu="xoay" style={{ left: 110, top: 262 }}><svg width={190} height={390} viewBox="0 0 190 390"><rect x={84} y={150} width={20} height={240} fill="#94A3B8" /><rect x={96} y={150} width={8} height={240} fill={TOI} opacity={0.2} /><rect x={5} y={5} width={180} height={180} rx={22} fill="#1D4ED8" /><rect x={14} y={14} width={162} height={162} rx={15} fill="none" stroke="#fff" strokeWidth={7} /><path d="M40 82 H98 V56 L152 95 L98 134 V108 H40Z" fill="#fff" /></svg></Pop>
        {[
          <svg key="a" width={300} height={300} viewBox="0 0 300 300"><rect x={40} y={236} width={220} height={64} rx={10} fill="#A8A29E" /><rect x={40} y={236} width={220} height={16} rx={8} fill="#D6D3D1" /><text x={156} y={236} textAnchor="middle" style={{ font: `800 300px ${DISPLAY}` }} fill="#4C1D95">?</text><text x={148} y={232} textAnchor="middle" style={{ font: `800 300px ${DISPLAY}` }} fill={C.acc}>?</text></svg>,
          <svg key="b" width={330} height={300} viewBox="0 0 330 300">{([[10, 160, SKY, "7"], [170, 160, AMBER, "3"], [90, 16, EMERALD, "5"]] as [number, number, string, string][]).map(([x, y, c, t]) => <g key={t}><rect x={x} y={y} width={150} height={140} rx={20} fill={c} /><path d={`M${x} ${y + 104} H${x + 150} V${y + 120} a20 20 0 0 1 -20 20 H${x + 20} a20 20 0 0 1 -20 -20Z`} fill={TOI} opacity={0.17} /><path d={`M${x + 20} ${y + 13} H${x + 110}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.45} /><text x={x + 75} y={y + 105} textAnchor="middle" style={{ font: `800 108px ${DISPLAY}` }} fill="#fff">{t}</text></g>)}</svg>,
          <Icon key="c" name="toolbox" size={330} />,
        ].map((v, i) => { const at = [c1, c2, c3][i]; return <React.Fragment key={i}><Pop at={at} kieu="moc" style={{ left: 440 + i * 500 - (i === 2 ? 20 : 0), top: i === 2 ? 348 : 350 }}>{v}</Pop><Chu at={at + 4} x={596 + i * 500} y={258} w={480} size={64} c={[C.acc, "#0369A1", DO][i]}>{["1. câu hỏi", "2. số cần có", "3. công cụ"][i]}</Chu></React.Fragment>; })}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translateX(${X}px)`, opacity: ti(f, t9) }}><div style={{ position: "absolute", left: 40, top: 506 + Math.sin(X / 18) * 2 }}><Person size={210} look="curly" shirt={CAFE} mood="happy" /></div><div style={{ position: "absolute", left: 0, top: 640 }}><XeMay w={300} lan={X} /></div></div>
      </Phase>
    </>
  );
};

/* ---------- 02. Thế nào mới là câu hỏi ---------- */
const OngA = [[760, 372], [760, 560], [1050, 440], [1050, 640]], OngB = [[1340, 372], [1340, 560], [1050, 440], [1050, 640]];
const ong = (P: number[][], u: number) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * P[0][i] + 3 * v * v * u * P[1][i] + 3 * v * u * u * P[2][i] + u * u * u * P[3][i]); };
const BiSo: React.FC<{ len: boolean }> = ({ len }) => <svg width={96} height={96} viewBox="0 0 96 96" style={{ display: "block" }}><circle cx={48} cy={48} r={46} fill={len ? EMERALD : ROSE} /><path d="M48 2 A46 46 0 0 1 48 94 A58 58 0 0 0 48 2Z" fill={TOI} opacity={0.15} /><path d={len ? "M48 72 V28 M28 46 L48 25 L68 46" : "M48 24 V68 M28 50 L48 71 L68 50"} stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12);
  const noi = f > t1 && f < w(b, 1, "thu") + 8 ? Math.abs(Math.sin((f - t1) / 3)) : 0, nhu = w(b, 5, "y"), tomo = w(b, 5, "tò"), cat = w(b, 8, "cắt");
  const BI: [boolean, number][] = [[true, w(b, 3, "số")], [false, w(b, 4, "Số")], [true, w(b, 5, "cũng")], [false, w(b, 5, "cũng") + 9]];
  const can = Math.sin(f / 15) * (0.16 + 0.35 * muot(f, t11, t11 + 10, 0, 1) * muot(f, t11 + 26, t11 + 44, 1, 0));
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Sao mới là <Acc>câu hỏi?</Acc></>} steps={[[w(b, 2, "chưa") - 2, <>Nghe giống, <Acc c={DO}>chưa phải</Acc></>]]} />
        <Anh at={0} x={104} size={430} mood="neutral" moc={[[t1 + 6, "happy"], [w(b, 2, "chưa"), "blank"]]} />
        <Pop at={3} kieu="xoay" style={{ left: 620, top: 272 }}><Vet size={328} ha={noi} xu={noi * 0.5 + (f > t2 ? Math.sin((f - t2) / 3) * Math.max(0, 1 - (f - t2) / 26) : 0)} /></Pop>
        <Bong at={t1} x={1000} y={270} size={70} duoi="trai">Cho tôi xem doanh thu!</Bong>
        <Ng at={6} x={1370} size={400} shirt={SKY} look="glasses" mood="neutral" moc={[[t2, "blank"]]} />
        <Dau at={w(b, 2, "chưa")} x={985} y={470} size={62} goc={-7}>CHƯA PHẢI</Dau>
      </Phase>
      {/* hai ống, một cái xô */}
      <Phase from={t3} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Số cao: <Acc>làm gì?</Acc></>} steps={[[tomo - 4, <>…thì là <Acc c={DO}>tò mò thôi</Acc></>], [t5, <>Kiểu nào cũng <Acc c={DO}>y như cũ</Acc></>], [t4, <>Số thấp: <Acc>làm gì khác?</Acc></>]]} />
        <Anh at={t3} x={104} size={440} mood="neutral" moc={[[nhu, "blank"]]} />
        <Pop at={t3} kieu="xoay" style={{ left: 0, top: 0 }}><svg width={1920} height={850} style={{ display: "block", overflow: "visible" }}>{[OngA, OngB].map((P, i) => <path key={i} d={`M${P[0]} C${P[1]} ${P[2]} ${P[3]}`} fill="none" stroke="#A9CCE0" strokeWidth={128} />)}{[OngA, OngB].map((P, i) => <path key={i} d={`M${P[0]} C${P[1]} ${P[2]} ${P[3]}`} fill="none" stroke="#EAF6FC" strokeWidth={108} />)}</svg></Pop>
        {BI.map(([len, a], i) => { const T = 26, u = Math.min(1, Math.max(0, (f - a - 8) / T)), P = len ? OngA : OngB, p = ong(P, u * u * 0.45 + u * 0.55), vao = muot(f, a, a + 8, 0, 1), r = muot(f, a + 8 + T, a + 8 + T + 9, 0, 1); return f < a || r >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: vao, transform: `translate(${p[0] - 48}px, ${p[1] - 48 - (1 - vao) * 8 + r * 90}px) rotate(${(len ? 1 : -1) * Math.sin(u * 6.28) * 22}deg)` }}><BiSo len={len} /></div>; })}
        <Pop at={t3} kieu="xoay" style={{ left: 0, top: 0 }}><svg width={1920} height={850} style={{ display: "block", overflow: "visible" }}>{[OngA, OngB].map((P, i) => <path key={i} d={`M${P[0][0] - 34} 390 C${P[1][0] - 34} 540 ${P[2][0] - 34} 450 ${P[3][0] - 34} 630`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.8} />)}{[760, 1340].map((x) => <g key={x}><path d={`M${x - 130} 306 H${x + 130} L${x + 64} 392 H${x - 64}Z`} fill={x < 1000 ? EMERALD : ROSE} opacity={0.9} /><path d={`M${x + 40} 306 H${x + 130} L${x + 64} 392 H${x + 20}Z`} fill={TOI} opacity={0.16} /></g>)}<path d="M900 640 H1200 L1172 822 Q1170 836 1156 836 H944 Q930 836 928 822Z" fill="#64748B" /><path d="M1110 640 H1200 L1172 822 Q1170 836 1156 836 H1090 Q1118 740 1110 640Z" fill={TOI} opacity={0.17} /><rect x={886} y={622} width={328} height={36} rx={18} fill="#94A3B8" /><path d="M906 632 H1150" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /></svg></Pop>
        <Chu at={t3 + 2} x={760} y={228} w={400} size={64} c="#047857">số cao</Chu><Chu at={t4} x={1340} y={228} w={400} size={64} c={DO}>số thấp</Chu>
        <Khi den={nhu}><div style={{ position: "absolute", left: 900, top: 682, width: 300, textAlign: "center", ...TO(100, "#fff") }}>?</div></Khi>
        <Chu at={nhu} x={1050} y={708} w={300} size={60} c="#fff">y như cũ</Chu>
        <Pop at={tomo} kieu="moc" style={{ left: 1430, top: 412 }}><Meo size={378} ngh={Math.sin(f / 14)} duoi={Math.sin(f / 9)} /></Pop>
      </Phase>
      {/* đêm mất ngủ */}
      <Phase from={t6} to={t9 - 2}>
        <Dau0 at={t6} size={88} base={<>Anh chủ quán <Acc>nghĩ lại</Acc></>} steps={[[t8, <>Giữ, <Acc c={DO}>hay cắt?</Acc></>], [t7, <>Thứ làm anh <Acc>mất ngủ</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: 232, width: 1720, height: 610, borderRadius: 34, background: "linear-gradient(#1E1B4B,#312E81)", overflow: "hidden", opacity: ti(f, t6) }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 74, background: "#17153B" }} />
          <svg width={300} height={250} style={{ position: "absolute", left: 40, top: 30 }}><rect x={0} y={0} width={300} height={230} rx={14} fill="#6B4A2B" /><rect x={16} y={16} width={268} height={198} rx={6} fill="#0B1033" /><circle cx={196} cy={84} r={40} fill="#FDE68A" /><circle cx={178} cy={74} r={36} fill="#0B1033" />{[[54, 56], [92, 130], [246, 160], [120, 50], [60, 176]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={4} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 10 + i * 2)} />)}<path d="M150 16 V214 M16 115 H284" stroke="#6B4A2B" strokeWidth={10} /></svg></div>
        <Pop at={t6} kieu="moc" style={{ left: 140, top: 520 }}><svg width={860} height={290} viewBox="0 0 860 290" style={{ display: "block", overflow: "visible" }}><path d="M0 0 Q90 -60 180 0 L470 0 Q560 -60 640 0 V200 H0Z" fill="#8A5A34" /><path d="M0 130 H640 V200 H0Z" fill={TOI} opacity={0.2} /><rect x={110} y={-14} width={420} height={150} rx={56} fill="#E0E7FF" /><path d="M110 60 Q320 120 530 60 V80 a56 56 0 0 1 -56 56 H166 a56 56 0 0 1 -56 -56Z" fill={TOI} opacity={0.1} /></svg></Pop>
        <Ng at={t6 + 2} x={250} y={372} size={420} look="curly" shirt="#94A3B8" mood="blank" moc={[[t7 + 6, "worried"]]} />
        <Pop at={t6} kieu="moc" style={{ left: 140, top: 690 }}><svg width={860} height={126} viewBox="0 0 860 126" style={{ display: "block", overflow: "visible" }}><path d="M0 40 Q60 -10 180 14 T420 6 T640 30 V110 Q640 124 624 124 H16 Q0 124 0 110Z" fill="#4F46E5" /><path d="M0 84 Q320 124 640 78 V110 Q640 124 624 124 H16 Q0 124 0 110Z" fill={TOI} opacity={0.2} /><path d="M26 44 Q90 10 180 30 T420 22 T610 40" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /></svg></Pop>
        {[[800, 520, 44], [858, 462, 60]].map(([x, y, r], i) => <Pop key={i} at={t6 + 8 + i * 4} kieu="xoay" style={{ left: x, top: y }}><div style={{ width: r, height: r, borderRadius: r, background: "#FFF7ED" }} /></Pop>)}
        <Pop at={t6 + 14} kieu="xoay" style={{ left: 930, top: 250 }}><Nghi w={840} h={370} c="#FFF7ED" /></Pop><Khi tu={t6 + 20} den={w(b, 7, "ca") - 4}>{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 1220 + i * 96, top: 412 - 16 * Math.max(0, Math.sin(f / 5 - i)), width: 52, height: 52, borderRadius: 26, background: "#D6B48C" }} />)}</Khi>
        <Pop at={w(b, 7, "ca") - 4} kieu="moc" style={{ left: 1030, top: 300 }}><Quan size={300} c={CAFE} /></Pop>
        <Pop at={w(b, 7, "sáng")} style={{ left: 1370, top: 300 }}><svg width={320} height={150} viewBox="0 0 320 150" style={{ overflow: "visible" }}><path d="M80 126 a80 80 0 0 1 160 0Z" fill="#FBBF24" />{[-70, -35, 0, 35, 70].map((a) => <path key={a} d="M160 32 V8" stroke={AMBER} strokeWidth={12} strokeLinecap="round" transform={`rotate(${a} 160 126)`} />)}<path d="M20 128 H300" stroke="#78350F" strokeWidth={10} strokeLinecap="round" /></svg></Pop>
        <Chu at={w(b, 7, "sáng")} x={1516} y={466} w={420} size={62} c="#7C2D12">ca sáng sớm</Chu>
        <Pop at={w(b, 8, "Giữ")} kieu="moc" style={{ left: 960, top: 654 }}><div style={{ width: 380, height: 142, borderRadius: 30, background: EMERALD, boxShadow: "inset 0 -20px 0 rgba(28,16,8,.16)", display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}><Icon name="lock" size={96} /><span style={TO(88, "#fff")}>Giữ?</span></div></Pop>
        <Pop at={cat} kieu="moc" style={{ left: 1390, top: 654 }}><div style={{ width: 380, height: 142, borderRadius: 30, background: "#E11D48", boxShadow: "inset 0 -20px 0 rgba(28,16,8,.16)", display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}><div style={{ transform: `rotate(${90 + 7 * Math.sin((f - cat) / 3)}deg)` }}><Icon name="scissors" size={100} color="#FDE68A" /></div><span style={TO(88, "#fff")}>Cắt?</span></div></Pop>
      </Phase>
      {/* câu hỏi thật: chỗ nhìn, hai thứ so, việc chờ quyết */}
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={72} base={<>Vậy <Acc>câu hỏi thật</Acc> là…</>} steps={[[t12, <>Có một việc <Acc>đang chờ quyết</Acc></>], [t11, <>Có <Acc>hai thứ để so</Acc></>], [t10, <>Có <Acc>chỗ để nhìn</Acc></>], [w(b, 9, "khung") - 2, <><Acc>Khung giờ nào</Acc> tiền công nhiều hơn tiền bán?</>]]} />
        <Pop at={t9} kieu="xoay" style={{ left: 104, top: 386 }}><DongHo size={408} gio={6 + ((f - t9) / 60) % 12} khung={muot(f, w(b, 9, "khung"), w(b, 9, "khung") + 14, 0, 1)} /></Pop><Pop at={t9} kieu="moc" style={{ left: 248, top: 780 }}><svg width={120} height={56}><path d="M34 0 H86 L112 56 H8Z" fill="#8A5A34" /></svg></Pop>
        <Pop at={t9 + 4} kieu="xoay" style={{ left: 650, top: 312 }}><CanDia w={640} nghieng={can} trai={f >= w(b, 9, "tiền") ? <div style={{ transform: `translateY(${-nay(f, w(b, 9, "tiền"), 9) * 60}px)`, opacity: ti(f, w(b, 9, "tiền"), 4) }}><Tui size={190} chu="công" /></div> : null} phai={f >= w(b, 9, "bán") - 8 ? <div style={{ transform: `translateY(${-nay(f, w(b, 9, "bán") - 8, 9) * 60}px)`, opacity: ti(f, w(b, 9, "bán") - 8, 4) }}><Tui size={190} chu="bán" /></div> : null} /></Pop>
        <Anh at={t9 + 4} x={1396} size={400} mood="neutral" moc={[[t10, "happy"]]} />
        {([[308, t10], [970, t11]] as [number, number][]).map(([x, a]) => <Pop key={x} at={a} kieu="xoay" style={{ left: x - 46, top: 246 }}><Tich size={92} /></Pop>)}
        <Pop at={t12} kieu="treo" style={{ left: 1386, top: 246 }}><div style={{ display: "flex", ...TO(70, "#fff"), borderRadius: 26, overflow: "hidden", boxShadow: "0 14px 26px -12px rgba(28,16,8,.4)" }}><span style={{ background: EMERALD, padding: "18px 34px 24px", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.15)" }}>giữ</span><span style={{ background: "#292524", padding: "18px 24px 24px" }}>?</span><span style={{ background: "#E11D48", padding: "18px 34px 24px", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.15)" }}>cắt</span></div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Giấy đi chợ ngắn ngủn · hai chồng tiền cạnh nhau ---------- */
const TIEN = "#22A565", CONG2 = "#F59E0B";
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const xe = w(b, 0, "ngắn"), u = Math.max(0, f - xe), KL = 1.16, K = 0.4, DAY = 772, cuoi = Math.min(6, Math.max(0, f - t8 - 4) / 7);
  const DG: [string, number, IconName][] = [["tiền bán theo giờ", t1, "money"], ["tiền công theo giờ", t2, "clock"]];
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Có câu hỏi, <Acc>giấy đi chợ ngắn ngủn</Acc></>} steps={[[t3, <>Hai món. <Acc c="#047857">Hết.</Acc></>]]} />
        <Anh at={0} x={104} size={430} mood="neutral" moc={[[xe, "happy"]]} />
        {/* cửa tủ lạnh đóng, giấy dính nam châm */}
        <Pop at={2} kieu="xoay" style={{ left: 600, top: 232 }}><div style={{ position: "relative", width: 740, height: 604 }}><div style={{ position: "absolute", inset: 0, borderRadius: 38, background: "#A9B8CB" }} /><div style={{ position: "absolute", left: 0, right: 34, top: 0, bottom: 0, borderRadius: 38, background: "#D5DEE9" }} /><div style={{ position: "absolute", left: 18, top: 24, bottom: 24, width: 16, borderRadius: 8, background: "#fff", opacity: 0.6 }} /><div style={{ position: "absolute", left: 0, right: 34, bottom: 118, height: 10, background: TOI, opacity: 0.2 }} /><div style={{ position: "absolute", left: 636, top: 190, width: 24, height: 210, borderRadius: 12, background: "#64748B" }} /></div></Pop>
        <Khi tu={4}><div style={{ position: "absolute", left: 646, top: 262, width: 560, height: 312, background: "#FFFBEB", borderRadius: "10px 10px 0 0", boxShadow: "0 14px 24px -12px rgba(28,16,8,.35)", backgroundImage: "repeating-linear-gradient(transparent 0 146px, #FDE68A 146px 150px)" }} />
          {u < 40 && <div style={{ position: "absolute", left: 646, top: 574, width: 560, height: 220, background: "#FFFBEB", borderRadius: "0 0 10px 10px", transformOrigin: "0 0", transform: `translate(${u * 1.2}px, ${0.5 * u * u * 0.32}px) rotate(${u * 0.55}deg)`, opacity: muot(f, xe + 9, xe + 21, 1, 0), backgroundImage: "repeating-linear-gradient(transparent 0 68px, #FDE68A 68px 72px)" }} />}
          {[690, 1130].map((x, i) => <svg key={x} width={54} height={54} style={{ position: "absolute", left: x, top: 240 }}><circle cx={27} cy={27} r={25} fill={i ? AMBER : "#E11D48"} /><path d="M27 2 A25 25 0 0 1 27 52 A32 32 0 0 0 27 2Z" fill={TOI} opacity={0.18} /><circle cx={19} cy={18} r={6} fill="#fff" opacity={0.6} /></svg>)}</Khi>
        {DG.map(([n, a], i) => <div key={n} style={{ position: "absolute", left: 676, top: 320 + i * 146, ...TO(62), whiteSpace: "nowrap", opacity: ti(f, a, 2) }}><Go at={a} toi={a + 22}>{n}</Go></div>)}
        {f >= t1 - 8 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, t1 - 8) * muot(f, t2 + 26, t2 + 34, 1, 0), transform: `translate(${f < t2 ? 690 + muot(f, t1, t1 + 22, 0, 470) : 690 + muot(f, t2, t2 + 22, 0, 480)}px, ${(f < t2 - 8 ? 234 : muot(f, t2 - 8, t2, 234, 380)) + Math.sin(f * 1.2) * 6}px)` }}><But size={150} /></div>}
        <Dau at={t3} x={800} y={620} size={88} c={C.ok} goc={-6}>HẾT</Dau>
        {/* giỏ chỉ có đúng hai món */}
        {DG.map(([n, a, ic], i) => <Nem key={n} at={a + 8} d={16} x0={1150} y0={350 + i * 120} x1={1490 + i * 124} y1={552 - i * 14} cong={130} xoay={30} z={2}><Icon name={ic} size={176} /></Nem>)}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}><Pop at={4} kieu="moc" style={{ left: 1400, top: 484 }}><Gio size={414} /></Pop></div>
      </Phase>
      {/* cận cảnh một khung giờ */}
      <Phase from={t4} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Đặt <Acc>hai cột</Acc> cạnh nhau</>} steps={[[t7, <>…còn <Acc c={DO}>chưa trừ</Acc> cà phê, sữa</>], [t6 + 10, <>Tiền công <Acc c={DO}>nhiều hơn tiền bán</Acc></>], [t5, <>Ca sáng, <Acc>6 tới 8 giờ</Acc></>]]} />
        <Pop at={t4} kieu="xoay" style={{ left: 110, top: 236 }}><div style={{ position: "relative", width: 380, height: 270, borderRadius: 18, overflow: "hidden", background: "linear-gradient(#FDBA74,#FEF3C7)" }}><svg width={380} height={270}><circle cx={190} cy={230 - muot(f, t4, t6, 0, 70)} r={62} fill="#FBBF24" /><path d="M0 214 Q100 176 200 206 T380 196 V270 H0Z" fill="#A16207" opacity={0.75} /><path d="M190 0 V270 M0 135 H380" stroke="#B98350" strokeWidth={14} /><rect x={9} y={9} width={362} height={252} rx={11} fill="none" stroke="#B98350" strokeWidth={18} /></svg></div></Pop>
        <Anh at={t4} x={110} size={390} mood="neutral" moc={[[t6 + 12, "worried"], [t7 + 24, "sick"]]} z={2} />
        {([["tiền bán", 300, TIEN, t5 + 8, w(b, 5, "bán"), 570], ["tiền công", 360, CONG2, t6, w(b, 6, "ba"), 984]] as [string, number, string, number, number, number][]).map(([n, v, c, a, lb, x], i) => { const H = v * KL * muot(f, a, lb + 10, 0, 1); return <React.Fragment key={n}><div style={{ position: "absolute", left: x, bottom: 1080 - (DAT0 - 78), width: 356, height: H }}><Chong w={356} h={H} lop={20 * KL} c={c} dai={i ? "#FEF3C7" : "#FDE68A"} /></div><Pop at={t4 + i * 6} kieu="moc" style={{ left: x - 14, top: DAT0 - 78 }}><div style={{ width: 384, height: 78, borderRadius: "14px 14px 0 0", background: "#57504A", boxShadow: "inset 0 8px 0 rgba(255,255,255,.14)", textAlign: "center", ...TO(54, "#fff"), lineHeight: "76px" }}>{n}</div></Pop><Chu at={lb} x={x + 178} y={DAT0 - 78 - v * KL - 104} w={420} size={92} c={i ? "#B45309" : "#047857"}>{v}</Chu></React.Fragment>; })}
        <Khi den={t5 + 12}><Pop at={t4 + 4} kieu="moc" style={{ left: 616, top: 432 }}><Cafe size={312} /></Pop></Khi><Khi den={t6 + 4}><Pop at={t4 + 9} kieu="moc" style={{ left: 1000, top: 434 }}><div style={{ position: "relative" }}><Person size={326} look="bob" shirt="#F5F5F4" mood="happy" /><svg width={326} height={326} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0 }}><path d="M34 80 Q50 88 66 80 L70 100 H30Z" fill="#B45309" /><path d="M36 80 L40 69 M64 80 L60 69" stroke="#B45309" strokeWidth={3.4} /></svg></div></Pop></Khi>
        <Khi den={t7 + 4}><Pop at={t4 + 4} kieu="xoay" style={{ left: 1440, top: 330 }}><DongHo size={360} gio={6 + muot(f, t5 - 8, t5 + 34, 0, 2)} khung={ti(f, t5)} /></Pop><svg width={120} height={150} style={{ position: "absolute", left: 1560, top: 686, opacity: ti(f, t4 + 6) }}><path d="M44 0 H76 V108 L108 150 H12 L44 108Z" fill="#8A5A34" /></svg></Khi>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t6 + 26) }}><path d={`M550 ${DAT0 - 78 - 300 * KL} H1360`} stroke={DO} strokeWidth={7} strokeDasharray="20 14" /></svg>
        {([["cafe", t7 + 26, 1384], ["sua", w(b, 7, "sữa") - 4, 1610]] as [string, number, number][]).map(([k, a, x]) => <Vao key={k} at={a} x={x} y={DAT0 - (k === "sua" ? 238 : 232)} tu={360}>{k === "sua" ? <Mon k="sua" size={248} /> : <svg width={200} height={232} viewBox="0 0 200 232" style={{ display: "block" }}><path d="M30 26 H170 L186 220 Q186 232 172 232 H28 Q14 232 14 220Z" fill="#78350F" /><path d="M130 26 H170 L186 220 Q186 232 172 232 H132 Q150 130 130 26Z" fill={TOI} opacity={0.25} /><rect x={24} y={6} width={152} height={34} rx={8} fill="#92400E" /><ellipse cx={98} cy={130} rx={52} ry={58} fill="#FDE68A" /><ellipse cx={98} cy={130} rx={26} ry={37} fill="#6B3E1D" transform="rotate(24 98 130)" /><path d="M88 98 Q112 130 100 164" stroke="#FDE68A" strokeWidth={6} fill="none" transform="rotate(12 98 130)" /></svg>}</Vao>)}
        <Pop at={t7 + 8} kieu="moc" style={{ left: 1400, top: 420 }}><svg width={400} height={130}><rect x={0} y={0} width={400} height={118} rx={28} fill="#E11D48" /><path d="M0 90 H400 a28 28 0 0 1 -28 28 H28 a28 28 0 0 1 -28 -28Z" fill={TOI} opacity={0.16} /><text x={200} y={82} textAnchor="middle" style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">còn phải trừ</text></svg></Pop>
        <Note top={862}>nghìn đồng mỗi ngày · số minh hoạ · mỗi lớp là 20 nghìn</Note>
      </Phase>
      {/* cả ngày, sáu khung giờ */}
      <Phase from={t8}>
        <Dau0 at={t8} size={84} base={<>Mấy khung kia <Acc c="#047857">bán cao hơn</Acc></>} steps={[[t10, <>…mà <Acc>có chuyện để bàn liền</Acc></>], [t9, <>Một hình, <Acc>hai dãy số</Acc></>]]} />
        <Dat y={DAY} x={104} w={1330} />
        <div style={{ position: "absolute", left: 112, top: DAY - 252, width: 214, height: 326, borderRadius: 24, background: "#FEE2E2", opacity: ti(f, t8) }} />
        {KG.map(([n, v], i) => { const g = i ? muot(cuoi, i - 1, i + 0.6, 0, 1) : 1, x = 124 + i * 222; return <React.Fragment key={n}>{([[v, TIEN, 0], [360, CONG2, 98]] as [number, string, number][]).map(([z, c, dx]) => <div key={dx} style={{ position: "absolute", left: x + dx, bottom: 1080 - DAY, width: 92, height: z * K * g, opacity: ti(f, t8, 6) }}><Chong w={92} h={z * K * g} lop={20 * K} c={c} /></div>)}
          <div style={{ position: "absolute", left: x - 40, top: DAY - v * K - 58, width: 172, textAlign: "center", ...TO(50, i ? "#047857" : DO), opacity: i ? ti(cuoi, i - 0.2, 1) : 1 }}>{nn(v)}</div>{i === 0 && <div style={{ position: "absolute", left: x + 68, top: DAY - 360 * K - 58, width: 160, textAlign: "center", ...TO(50, "#B45309") }}>360</div>}
          <div style={{ position: "absolute", left: x - 20, top: DAY + 12, width: 230, textAlign: "center", ...TO(44, i ? C.ink2 : DO) }}>{n}</div></React.Fragment>; })}
        {([["bán", TIEN], ["công", CONG2]] as [string, string][]).map(([n, c], i) => <div key={n} style={{ position: "absolute", left: 640 + i * 200, top: 252, display: "flex", alignItems: "center", gap: 14, ...TO(48), opacity: ti(f, t8 + 2) }}><span style={{ width: 40, height: 40, borderRadius: 9, background: c }} />{n}</div>)}
        <Anh at={t8 + 2} x={1450} size={370} mood="neutral" moc={[[t8 + 24, "happy"]]} />
        <Dat y={DAT0} x={1440} w={380} />
        <Bong at={t10 + 4} x={1470} y={262} size={62} duoi="trai">Ca sáng<br />tính sao?</Bong>
        <Note top={862}>nghìn đồng mỗi ngày · số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Trả lời xong lại đẻ câu hỏi ---------- */
const TuiGiay: React.FC<{ size: number; c: string; look: "short" | "bob" | "long" | "bun"; mo?: number }> = ({ size, c, look, mo = 0 }) => <div style={{ position: "relative", width: size, height: size }}><Person size={size} shirt={c} look={look} mood={mo > 0.5 ? "happy" : "neutral"} style={{ position: "absolute", left: 0, top: 0 }} /><svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transform: `translateY(${-mo * 90}px)`, opacity: 1 - mo }}><path d="M25 6 L31 2 L37 6 L43 2 L50 6 L57 2 L63 6 L69 2 L75 6 L77 66 Q50 72 23 66Z" fill="#D9A066" /><path d="M62 5 L69 2 L75 6 L77 66 Q70 68 62 69Z" fill={TOI} opacity={0.14} /><path d="M31 12 L30 60" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.4} /><text x={49} y={52} textAnchor="middle" style={{ font: `800 40px ${DISPLAY}` }} fill="#7C2D12">?</text></svg></div>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11);
  const de = w(b, 1, "đẻ"), hoi = w(b, 1, "hỏi"), lan = muot(f, de + 4, hoi + 4, 0, 1), chieu = w(b, 2, "chiều"), sap = muot(f, w(b, 3, "cắt"), w(b, 3, "sáng") + 6, 0, 1), mat = muot(f, w(b, 3, "mất"), w(b, 3, "mất") + 16, 0, 1), khong = w(b, 7, "không"), do0 = muot(f, w(b, 7, "đủ") - 14, w(b, 7, "đủ") + 8, 0, 1);
  const TA = [
    { q: "đã xảy ra gì?", d: "dễ", x: 694, a: t9, da: w(b, 9, "dễ"), W: 230, r: 50, n: 1, c: "#0D9488", vong: 8, m: "#047857" },
    { q: "vì sao?", d: "khó hơn", x: 1128, a: t10, da: w(b, 10, "khó"), W: 300, r: 84, n: 2, c: AMBER, vong: 52, m: "#B45309" },
    { q: "sắp tới ra sao?", d: "khó nhất", x: 1574, a: t11, da: w(b, 11, "khó"), W: 356, r: 122, n: 3, c: "#DC2626", vong: 128, m: DO },
  ];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<><Acc c={DO}>Khoan</Acc> cắt ca</>} steps={[[t1 - 2, <>Trả lời xong, <Acc>đẻ câu hỏi tiếp</Acc></>]]} />
        {/* tấm biển ca sáng, kéo chững lại */}
        <Pop at={0} kieu="xoay" style={{ left: 120, top: 330 }}><div style={{ position: "relative", width: 420, height: 506 }}><svg width={420} height={506} style={{ position: "absolute", left: 0, top: 0 }}><rect x={196} y={150} width={28} height={356} fill="#A8703A" /><rect x={214} y={150} width={10} height={356} fill={TOI} opacity={0.2} /><rect x={0} y={0} width={420} height={190} rx={30} fill="#FBBF24" /><path d="M0 150 H420 V160 a30 30 0 0 1 -30 30 H30 a30 30 0 0 1 -30 -30Z" fill={TOI} opacity={0.15} /><text x={210} y={122} textAnchor="middle" style={{ font: `800 92px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#78350F">ca sáng</text></svg></div></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, 0), transform: `translate(${muot(f, 0, 12, 700, 420)}px, 632px) rotate(-90deg)` }}><Icon name="scissors" size={250} color="#E11D48" /></div>
        <Dau at={14} x={200} y={476} size={88} goc={-8}>KHOAN!</Dau>
        <Pop at={0} kieu="moc" style={{ left: 830, top: 372 }}><Ga size={470} run={f > t1 ? Math.sin(f * 1.3) * 1.6 * muot(f, t1, de - 6, 0, 1) * muot(f, de, de + 8, 1, 0) : 0} /></Pop>
        <Pop at={0} kieu="moc" style={{ left: 830, top: 716 }}><svg width={480} height={122} viewBox="0 0 480 122" style={{ display: "block", overflow: "visible" }}><path d="M6 26 Q240 74 474 26 Q470 120 380 120 H100 Q10 120 6 26Z" fill="#D9A84E" /><path d="M20 70 Q240 120 460 70 Q440 120 380 120 H100 Q40 120 20 70Z" fill={TOI} opacity={0.17} /><path d="M30 44 l60 30 M110 52 l50 40 M190 60 l70 30 M290 60 l-40 40 M360 54 l-50 36 M440 44 l-60 34 M0 30 l-18 -14 M480 28 l18 -16 M60 34 l-30 -20 M420 36 l34 -24" stroke="#F3D08A" strokeWidth={9} strokeLinecap="round" /></svg></Pop>
        {f >= de && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, de, 5), transform: `translate(${1190 + 340 * lan}px, ${DAT0 - 290 - 120 * (1 - lan) * (1 - lan) - Math.sin(lan * Math.PI) * 60}px) rotate(${(1 - lan) * -50}deg)` }}><Trung size={238} nut={ti(f, hoi)} bong={ti(f, hoi + 2)} /></div>}
      </Phase>
      {/* ly sáng kéo theo ly chiều */}
      <Phase from={t2} to={t4 - 2}>
        <Dau0 at={t2} size={84} base={<>Khách sáng, <Acc>chiều có quay lại?</Acc></>} steps={[[t3, <>Cắt ca sáng, <Acc c={DO}>mất luôn ly chiều</Acc></>]]} />
        {([["6 giờ sáng", 100, "linear-gradient(#FDBA74,#FEF3C7)", 210], ["buổi chiều", 980, "linear-gradient(#7DD3FC,#FED7AA)", 120]] as [string, number, string, number][]).map(([n, x, bg, sy], i) => <Pop key={n} at={t2 + i * 3} kieu="xoay" style={{ left: x, top: 236 }}><div style={{ position: "relative", width: 840, height: 604, borderRadius: 34, overflow: "hidden", background: bg }}>
          <svg width={840} height={604} style={{ position: "absolute", left: 0, top: 0 }}><circle cx={i ? 640 : 690} cy={sy} r={66} fill={i ? "#FB923C" : "#FBBF24"} /><path d="M0 330 Q200 270 420 312 T840 300 V604 H0Z" fill="#fff" opacity={0.35} /><rect x={0} y={520} width={840} height={84} fill="#B7793C" /><rect x={0} y={520} width={840} height={18} fill="#D9A066" /></svg>
          <div style={{ position: "absolute", left: 40, top: 26, ...TO(72, "#7C2D12") }}>{n}</div>
          <div style={{ position: "absolute", left: 60, top: 144, opacity: i ? 0.22 + 0.5 * ti(f, chieu) * (1 - mat) : 1, filter: i ? `grayscale(${mat})` : undefined }}><Person size={380} look="long" shirt={SKY} mood="happy" /></div>
          <div style={{ position: "absolute", left: 520, top: 300, transformOrigin: "80% 90%", transform: i ? `translateY(${mat * mat * 330}px) rotate(${mat * 70}deg)` : undefined, opacity: i ? ti(f, chieu) * (1 - mat * 0.4) : 1 }}><Cafe size={236} /></div>
          {i === 1 && <div style={{ position: "absolute", left: 420, top: 120, ...TO(200, C.acc), opacity: ti(f, chieu + 6) * muot(f, t3 - 4, t3 + 6, 1, 0) }}>?</div>}
          {/* cửa cuốn kéo xuống */}
          {i === 0 && <div style={{ position: "absolute", left: 0, right: 0, top: -604 + 604 * sap, height: 604, background: "#94A3B8", backgroundImage: "repeating-linear-gradient(#A9B6C7 0 34px, #7C8CA0 34px 44px)" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 34, background: "#57534E" }} /><div style={{ position: "absolute", left: 130, top: 210, width: 580, height: 170, borderRadius: 26, background: "#E11D48", boxShadow: "inset 0 -20px 0 rgba(28,16,8,.16)", textAlign: "center", ...TO(88, "#fff"), lineHeight: "150px" }}>nghỉ ca sáng</div></div>}
        </div></Pop>)}
      </Phase>
      {/* khách đội túi giấy: không biết ai là ai */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Phải <Acc>nhận ra từng khách</Acc></>} steps={[[t5, <>Chưa ghi số, <Acc c={DO}>chưa trả lời được</Acc></>]]} />
        {([[SKY, "long"], [ROSE, "bun"], [EMERALD, "short"], [AMBER, "bob"]] as const).map(([c, l], i) => <Pop key={i} at={t4 + i * 4} kieu="moc" style={{ left: 92 + i * 224, top: DAT0 - 330 + (i % 2) * 14 }}><div style={{ transform: `rotate(${Math.sin(Math.min(1, Math.max(0, (f - t4 - 24 - i * 9) / 18)) * Math.PI * 2) * 5}deg)`, transformOrigin: "50% 100%" }}><TuiGiay size={i % 2 ? 316 : 330} c={c} look={l} /></div></Pop>)}
        <Anh at={t4 + 6} x={1420} size={400} mood="neutral" moc={[[t5, "worried"]]} />
        {/* sổ bán hàng: cột khách trống */}
        <Pop at={t5 - 4} kieu="xoay" style={{ left: 1040, top: 246, zIndex: 4 }}>{[40, 374].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 380, width: 24, height: 210, background: "#8A5A34" }} />)}<div style={{ position: "relative", width: 440, height: 396, borderRadius: 20, background: "#fff", boxShadow: "0 20px 40px -16px rgba(28,16,8,.45)", overflow: "hidden" }}><div style={{ height: 78, background: CAFE, textAlign: "center", ...TO(48, "#fff"), lineHeight: "74px" }}>sổ bán hàng</div>{([["6:12", "money"], ["6:40", "money"], ["15:05", "money"]] as [string, IconName][]).map(([g], i) => <div key={g} style={{ height: 106, borderTop: i ? "4px solid #F1EFEC" : undefined, display: "flex", alignItems: "center", boxSizing: "border-box", padding: "0 24px", gap: 16 }}><span style={{ ...TO(52, C.ink2), width: 146 }}>{g}</span><Cafe size={76} hoi={0} /><span style={{ marginLeft: "auto", width: 120, height: 76, borderRadius: 14, border: `5px dashed ${DO}`, boxSizing: "border-box", display: "grid", placeItems: "center", ...TO(56, DO), opacity: ti(f, w(b, 5, "chưa") + i * 4) }}>?</span></div>)}</div></Pop>
        <Note top={862}>sổ minh hoạ</Note>
      </Phase>
      {/* bỏ đúng một món vào giỏ, khác với vơ cho đầy xe */}
      <Phase from={t6} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Vậy mới biết <Acc>cần gom thêm gì</Acc></>} steps={[[khong - 2, <>…<Acc c={DO}>không phải gom cho đủ</Acc></>], [t7, <>Gom vì <Acc>có câu hỏi</Acc></>]]} />
        <Anh at={t6} x={104} size={420} mood="neutral" moc={[[w(b, 6, "gom"), "happy"]]} />
        <Nem at={w(b, 6, "gom") - 4} d={13} x0={668} y0={236} x1={668} y1={420} cong={0} xoay={-8} z={2}><svg width={210} height={330} viewBox="0 0 210 330" style={{ display: "block" }}><rect x={0} y={0} width={210} height={330} rx={32} fill="#292524" /><rect x={14} y={18} width={182} height={294} rx={20} fill={C.accSoft} /><circle cx={105} cy={84} r={34} fill={C.acc} /><path d="M50 160 Q54 122 105 122 Q156 122 160 160Z" fill={C.acc} /></svg></Nem>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}><Pop at={t6 + 2} kieu="moc" style={{ left: 550, top: 446 }}><Gio size={458} /></Pop></div>
        <Pop at={w(b, 6, "gom") + 14} kieu="moc" style={{ left: 604, top: 716, zIndex: 5 }}><div style={{ width: 350, height: 96, borderRadius: 24, background: "#fff", textAlign: "center", ...TO(58, C.acc), lineHeight: "90px" }}>số khách</div></Pop>
        {Array.from({ length: 10 }, (_, i) => { const r = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, k = i - [0, 4, 7, 9][r], x = 1170 + r * 66 + k * 150, y = DAT0 - 60 - 120 * (r + 1), do1 = do0 * (r === 0 ? 0 : 1); return <Vao key={i} at={t6 + 6 + i * 2} x={x} y={y} tu={500}><div style={{ transform: `translate(${do1 * (r * 26 - 10)}px, ${do1 * r * 10}px) rotate(${do1 * (6 + r * 5) + Math.sin(f / 9 + r) * r * 0.7}deg)`, filter: `grayscale(${muot(f, khong, khong + 12, 0, 0.75)})` }}><Thung size={146} c={["#D9A066", "#8FB8DE", "#E8A3A0", "#A7CFA3"][i % 4]} /></div></Vao>; })}
        <Pop at={t6 + 4} kieu="moc" style={{ left: 1130, top: DAT0 - 64 }}><svg width={690} height={64} style={{ display: "block", overflow: "visible" }}><rect x={0} y={0} width={660} height={24} rx={10} fill="#57534E" />{[80, 580].map((x) => <g key={x}><circle cx={x} cy={40} r={24} fill="#292524" /><circle cx={x} cy={40} r={11} fill="#CBD5E1" /></g>)}</svg></Pop>
        <Dau at={khong} x={1270} y={560} size={76} goc={-8}>KHÔNG CẦN</Dau>
      </Phase>
      {/* ba quả tạ: dễ, khó hơn, khó nhất */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={88} base={<>Đang hỏi <Acc>khó cỡ nào?</Acc></>} steps={[[w(b, 11, "không") - 2, <>Chuyện sắp tới: <Acc c={DO}>không ai dám chắc</Acc></>]]} />
        <Anh at={t8} x={104} size={390} mood="neutral" moc={[[t9 + 6, "happy"], [t10 + 8, "worried"], [w(b, 11, "không"), "sick"]]} />
        {/* ba tấm ván đỡ tạ: tạ càng nặng ván càng võng */}
        {TA.map(({ q, d, x, a, da, W, r, n, c, vong, m }, i) => { const cao = nay(f, a, 10) * 96, k = f < a + 10 ? 0 : swing(f, a + 10, 9, 150), v = vong * k, Y = 606; return <React.Fragment key={q}>
          <Pop at={t8 + i * 4} kieu="xoay" style={{ left: 0, top: 0, width: 1920, height: 850 }}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}>{[-1, 1].map((sg) => <g key={sg}><rect x={x + sg * 182 - 17} y={Y - 6} width={34} height={DAT0 - Y + 6} fill="#64748B" /><rect x={x + sg * 182 + 5} y={Y - 6} width={12} height={DAT0 - Y + 6} fill={TOI} opacity={0.2} /></g>)}<path d={`M${x - 206} ${Y} Q${x} ${Y + v * 2} ${x + 206} ${Y}`} fill="none" stroke="#B7793C" strokeWidth={34} strokeLinecap="round" /><path d={`M${x - 206} ${Y - 11} Q${x} ${Y - 11 + v * 2} ${x + 206} ${Y - 11}`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.35} /></svg></Pop>
          {f >= a && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: ti(f, a, 5), transform: `translate(${x - W / 2}px, ${Y - 15 + v * (1 - Math.pow((W / 2 - 24 * n) / 206, 2)) - r * 2 - cao}px)` }}><Ta w={W} r={r} n={n} c={c} /></div>}
          <Chu at={a} x={x} y={246} w={470} size={58}>{q}</Chu><Chu at={da} x={x} y={756} w={420} size={56} c="#fff"><span style={{ background: m, borderRadius: 20, padding: "4px 26px 8px" }}>{d}</span></Chu>
        </React.Fragment>; })}
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t5 = s(b, 5), t7 = s(b, 7), Q = "tiền bán và tiền công theo khung giờ", ve = s(b, 3), go = Math.floor(lerp(f, w(b, 1, "tiền"), s(b, 2) + 6, 0, Q.length));
  const Ch: React.FC<{ children: React.ReactNode; on?: boolean }> = ({ children, on }) => <span style={{ font: `700 32px ${FONT}`, color: C.accInk, background: C.accSoft, borderRadius: 12, padding: "7px 18px", outline: on ? `4px solid ${C.acc}` : undefined, whiteSpace: "nowrap" }}>{children}</span>;
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 330, top: 260 }}><ChuQ size={460} /></Pop><Pop at={w(b, 0, "lo")} style={{ left: 900, top: 270, font: `800 100px/1.2 ${DISPLAY}`, letterSpacing: "-.04em" }}>Lo chuyện gì?<br /><Acc>bạn nghĩ</Acc></Pop></Phase>
      <Phase from={t1} to={t7 - 2}><Pop at={t1} style={{ left: 260, top: 60, width: 1400 }}><AppWindow title="Hỏi dữ liệu"><div style={{ height: 740, position: "relative" }}>
        <div style={{ position: "absolute", left: 36, right: 36, top: 20, height: 82, borderRadius: 20, border: `3px solid ${C.acc}`, display: "flex", alignItems: "center", padding: "0 28px", font: `600 42px ${FONT}` }}>{Q.slice(0, go)}<span style={{ opacity: f % 30 < 15 && go < Q.length ? 1 : 0, color: C.acc }}>|</span></div>
        {f >= ve - 8 && <><Khung x={100} base={570} k={0.27} at={ve - 8} conLai={ve - 8} step={208} wd={76} fs={34} /></>}
        <Pop at={w(b, 3, "đã")} style={{ left: 40, top: 122, display: "flex", alignItems: "center", gap: 14 }}><span style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Đã hiểu là</span><Ch on={f >= s(b, 4) && f < t5}>Tiền bán</Ch><Ch>Tiền công</Ch><Ch>theo Khung giờ</Ch></Pop><CT left={920} top={132} at={ve} />
        <Pop at={t5} style={{ left: 40, top: 660, display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap" }}><span style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Hỏi tiếp</span>{["Tiền bán 6–8h theo thứ?", "So với tháng trước?"].map((n, i) => <span key={n} style={{ font: `600 32px ${FONT}`, border: `3px solid ${C.line}`, borderRadius: 999, padding: "9px 22px", background: i === 0 && f >= s(b, 6) ? C.accSoft : "#fff" }}>{n}</span>)}</Pop>
      </div></AppWindow></Pop><Note left={260} top={865}>màn hình & số minh hoạ · file có sẵn cột khung giờ</Note></Phase>
      <Phase from={t7}><Mid at={t7} top={110} size={60}>Giữ hay cắt: <Acc>bạn quyết</Acc></Mid><Pop at={t7} style={{ left: 730, top: 250 }}><ChuQ size={460} mood="happy" /></Pop>{([["Giữ", 330], ["Cắt", 1240]] as [string, number][]).map(([n, x], i) => <Pop key={n} at={t7 + 6 + i * 5} style={{ left: x, top: 380, width: 350 }}><Card style={{ height: 190, display: "grid", placeItems: "center", font: `800 96px ${DISPLAY}`, letterSpacing: "-.04em" }}>{n}</Card></Pop>)}</Phase>
    </>
  );
};

/* ---------- 05. Lấy một tờ giấy ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), to = w(b, 0, "lấy");
  const D3: [React.ReactNode, number, number, number][] = [["Tuần này phải", w(b, 1, "tuần"), 24, 520], [<Acc key="q">quyết chuyện gì?</Acc>, w(b, 1, "quyết"), 22, 660], [<>Đang <Acc c={DO}>thiếu số</Acc> nào?</>, w(b, 1, "mà"), 26, 730]];
  const hang = f < D3[1][1] - 4 ? 0 : f < D3[2][1] - 4 ? 1 : 2, vt = muot(f, D3[hang][1], D3[hang][1] + D3[hang][2], 0, D3[hang][3]);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Khoan <Acc c={DO}>mua thêm công cụ</Acc></>} steps={[[t1, <><Acc>Viết xuống</Acc> trước đã</>], [to, <>Lấy <Acc>một tờ giấy</Acc></>]]} />
        <Anh at={0} x={104} size={440} mood="neutral" moc={[[to, "happy"]]} />
        {/* đống công cụ bị gạt sang bên */}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, to - 8, to + 14, 0, 620)}px)`, opacity: muot(f, to + 2, to + 14, 1, 0) }}><Pop at={0} kieu="xoay" style={{ left: 620, top: 420 }}><Icon name="toolbox" size={450} /></Pop><Pop at={4} kieu="xoay" style={{ left: 1140, top: 372 }}><Icon name="monitor" size={500} /></Pop></div>
        <Vao at={to} x={600} y={240} tu={-260}><div style={{ position: "relative", width: 860, height: 596 }}><div style={{ position: "absolute", inset: 0, borderRadius: 28, background: "#B7793C", boxShadow: "inset 0 -16px 0 rgba(28,16,8,.18)" }} /><div style={{ position: "absolute", left: 34, right: 34, top: 44, bottom: 40, borderRadius: 10, background: "#FFFBEB", backgroundImage: "repeating-linear-gradient(transparent 0 164px, #FDE68A 164px 168px)" }} /><div style={{ position: "absolute", left: 320, top: -22, width: 220, height: 72, borderRadius: 18, background: "#94A3B8", boxShadow: "inset 0 -13px 0 rgba(28,16,8,.2)" }} /></div></Vao>
        {D3.map(([t, a, d], i) => <div key={i} style={{ position: "absolute", left: 684, top: 346 + i * 168 - 12, ...TO(84), whiteSpace: "nowrap", zIndex: 3, opacity: ti(f, a, 2), clipPath: `inset(-20px ${100 - muot(f, a, a + d, 0, 104)}% -20px -20px)` }}>{t}</div>)}
        {f >= to + 8 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: ti(f, to + 8), transform: `translate(${700 + vt}px, ${228 + hang * 168 + Math.sin(f * 1.15) * (vt > 1 && f < D3[2][1] + 28 ? 7 : 0)}px)` }}><But size={190} /></div>}
        <Pop at={to + 10} kieu="moc" style={{ left: 1596, top: 616 }}><Cafe size={218} /></Pop>
      </Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đi chợ" },
  "02": { S: B02, tag: "Câu hỏi thật" },
  "03": { S: B03, tag: "Hai cột cạnh nhau" },
  "04": { S: B04, tag: "Hỏi tiếp" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DICHO = LV.total;
export const LongDiCho = LV.Video;
