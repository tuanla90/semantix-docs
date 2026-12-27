import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { Swap,
  SKY, AMBER, ROSE, EMERALD, SLATE, Phase, Pop as PopGoc, Acc, Tag, Mid, Note, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person, nhac } from "./illus";
import { AoKhoac } from "./hinh";
import { Dat, Roi, Bong, Dau, Quan, Thung } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, Mac, Tui, ToTien } from "./canh";
import type { Mat0 } from "./canh";
import TJ from "../../videos/de-dup-khach-hang-truoc-khi-tinh-ltv/timings.json";
import BJ from "../../videos/de-dup-khach-hang-truoc-khi-tinh-ltv/beats.json";
import { ti, Khi } from "./mem";

/* BẢN DÀI "Chị Lan đổi nón" (slug de-dup-khach-hang-truoc-khi-tinh-ltv). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: 24 triệu / 5 hồ sơ = 4,8; 3 tỷ / 1.000 hồ sơ = 3 triệu, / 600 người = 5 triệu. Số điện thoại che bớt, không phải số thật. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "de-dup-khach-hang-truoc-khi-tinh-ltv");
([["hai mươi bốn triệu", "24 triệu"], ["Một nghìn hồ sơ", "1.000 hồ sơ"], ["sáu trăm người", "600 người"], ["một nghìn khách", "1.000 khách"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const AOL = "#DB2777";
/** nón vẽ trên cùng hệ toạ độ 100x100 với Person: 0 nón lá, 1 lưỡi trai, 2 len, 3 rộng vành, 4 khăn */
const Non: React.FC<{ k: number; size: number }> = ({ k, size }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{[
  <><path d="M14 27 L50 1 L86 27 Q50 36 14 27Z" fill="#EAD7A0" /><path d="M23 24 Q50 31 77 24 M32 17 Q50 22 68 17 M41 10 Q50 13 59 10" fill="none" stroke="#C9A95B" strokeWidth={1.6} /></>,
  <><path d="M32 27 Q31 8 50 8 Q69 8 68 27 Q50 22 32 27Z" fill={C.bad} /><path d="M58 24 Q82 21 88 29 Q74 32 58 28Z" fill="#991B1B" /><circle cx={50} cy={8.5} r={2} fill="#991B1B" /></>,
  <><circle cx={50} cy={5} r={6} fill="#A7F3D0" /><path d="M31 26 Q29 7 50 7 Q71 7 69 26Z" fill={EMERALD} /><path d="M30 21 H70 V29 Q50 25 30 29Z" fill="#047857" /></>,
  <><ellipse cx={50} cy={24} rx={36} ry={7.5} fill="#F59E0B" /><path d="M33 23 Q33 5 50 5 Q67 5 67 23 Q50 28 33 23Z" fill="#FBBF24" /><path d="M33 19 Q50 25 67 19 V23 Q50 29 33 23Z" fill="#B45309" /></>,
  <><path d="M31 30 Q28 8 50 8 Q72 8 69 30 Q60 18 50 18 Q40 18 31 30Z" fill={SKY} /><path d="M40 13 l3 3 M52 11 l3 3 M60 16 l3 3 M46 15.5 l-2 -3" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" /></>,
][k]}</svg>;
const Lan: React.FC<{ size?: number; k?: number; mood?: React.ComponentProps<typeof Person>["mood"]; walk?: number }> = ({ size = 260, k = -1, mood = "happy", walk }) => <div style={{ position: "relative", width: size, height: size }}><Person size={size} look="long" shirt={AOL} mood={mood} walk={walk} />{k >= 0 && <Non k={k} size={size} />}</div>;

/* ---------- đồ dùng riêng của bài ---------- */
const TOI = "#1C1008", DO = C.bad;
/** như Pop, riêng kiểu "xoay" thì vật nhô lên từ chân thay vì xoay 3D: vật cao không quệt tiêu đề, không bị trình duyệt vẽ sót khung */
const Pop: React.FC<React.ComponentProps<typeof PopGoc>> = (p) => { const f = useCurrentFrame(), k = swing(f, p.at, 15, 130); return p.kieu !== "xoay" ? <PopGoc {...p} /> : <div style={{ position: "absolute", transformOrigin: "50% 100%", ...p.style, transform: `scale(1, ${0.8 + 0.2 * Math.min(1.02, k)})`, opacity: ti(f, p.at - 1, 7) }}>{p.children}</div>; };
/** năm kiểu nón, cùng hệ toạ độ 100x100 với Person: 0 nón lá · 1 lưỡi trai · 2 len · 3 rộng vành · 4 khăn */
const NON = [
  <><path d="M10 29 L47 -1 Q50 -3 53 -1 L90 29 Q50 41 10 29Z" fill="#EAD7A0" /><path d="M53 -1 L90 29 Q74 34 56 34.6 Q64 16 50 -2.4Z" fill={TOI} opacity={0.13} /><path d="M10 29 Q50 41 90 29 L86.6 26.2 Q50 36 13.4 26.2Z" fill="#C9A95B" /><path d="M20 21 Q50 29 80 21 M29 14 Q50 20 71 14 M38.5 6.4 Q50 10 61.5 6.4" fill="none" stroke="#B8954A" strokeWidth={1.4} /><path d="M20 24 L42 5" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" opacity={0.55} /></>,
  <><path d="M31 28 Q29 6 50 6 Q71 6 69 28 Q50 21 31 28Z" fill="#DC2626" /><path d="M56 6.6 Q71 8 69 28 Q63 25 57 24.4 Q62 14 56 6.6Z" fill={TOI} opacity={0.16} /><path d="M54 23.6 Q80 20 91 30 Q93 33 88 33.4 Q72 33 54 28.6Z" fill="#991B1B" /><path d="M58 24.6 Q78 23 87 30" stroke="#fff" strokeWidth={1.2} fill="none" opacity={0.4} /><circle cx={50} cy={6.4} r={2.4} fill="#991B1B" /><path d="M42 7.6 Q38 14 38.6 24" stroke="#991B1B" strokeWidth={1.2} fill="none" /><path d="M35 20 Q35 12 41 9.6" stroke="#fff" strokeWidth={2} strokeLinecap="round" fill="none" opacity={0.5} /></>,
  <><circle cx={50} cy={3} r={7} fill="#A7F3D0" /><path d="M53 -3.4 A7 7 0 0 1 51 10 Q55 4 53 -3.4Z" fill={TOI} opacity={0.12} /><path d="M30.6 27 Q28 6 50 6 Q72 6 69.4 27Z" fill={EMERALD} /><path d="M56 6.6 Q72 9 69.4 27 H60 Q63 14 56 6.6Z" fill={TOI} opacity={0.15} /><path d="M37 11 L36 21 M44 8 L43 21 M51 8 V21 M58 8.4 L59 21" stroke="#047857" strokeWidth={1.5} opacity={0.6} /><rect x={28.6} y={20.6} width={42.8} height={9.4} rx={4} fill="#047857" /><path d="M32 23.4 H60" stroke="#fff" strokeWidth={1.4} strokeLinecap="round" opacity={0.4} /></>,
  <><ellipse cx={50} cy={25.6} rx={40} ry={8} fill="#F59E0B" /><path d="M90 25.6 A40 8 0 0 1 30 32.6 Q72 33 78 19.8 Q90 22 90 25.6Z" fill={TOI} opacity={0.13} /><path d="M32 24 Q32 3 50 3 Q68 3 68 24 Q50 30 32 24Z" fill="#FBBF24" /><path d="M56 3.8 Q68 6 68 24 Q63 26 58 27 Q63 14 56 3.8Z" fill={TOI} opacity={0.12} /><path d="M32.2 18.4 Q50 25 67.8 18.4 L68 24 Q50 30 32 24Z" fill="#B45309" /><path d="M37 14 Q38 8 43 6" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" fill="none" opacity={0.6} /></>,
  <><path d="M30.6 33 Q26 6 50 6 Q74 6 69.4 33 Q63 18 50 17.4 Q37 18 30.6 33Z" fill={SKY} /><path d="M56 6.6 Q74 9 69.4 33 Q66 24 60 20 Q63 12 56 6.6Z" fill={TOI} opacity={0.15} /><path d="M69 28 Q80 28 79 38 Q73 37 68.6 32Z M69.4 29 Q78 20 84 26 Q78 32 69 31Z" fill="#0284C7" /><path d="M39 12 l3 3 M51 9.6 l3 3 M60 14.6 l3 3 M45 13.6 l-2 -3 M34 20 l3 1" stroke="#fff" strokeWidth={2.3} strokeLinecap="round" /></>,
];
const TREN = [32, 28, 26, 28, 28];
/** nón đội trên đầu, chồng khít lên Person cùng size; mu = nón ban đầu, doi = các mốc đổi nón (−1 là bỏ nón) */
const DoiMu: React.FC<{ size: number; mu: number; doi?: [number, number][] }> = ({ size, mu, doi = [] }) => { const f = useCurrentFrame(), i = doi.filter(([a]) => f >= a).length, cu = i > 1 ? doi[i - 2][1] : mu, moi = i ? doi[i - 1][1] : mu, k = i ? ti(f, doi[i - 1][0], 10) : 1; return <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{k < 1 && cu >= 0 && <g transform={`translate(0 ${-k * 24}) rotate(${k * 16} 50 20)`} opacity={1 - k}>{NON[cu]}</g>}{moi >= 0 && <g transform={`translate(0 ${-(1 - k) * 24}) rotate(${(k - 1) * 14} 50 20)`} opacity={k}>{NON[moi]}</g>}</svg>; };
/** nón rời, w = bề ngang */
const MuRoi: React.FC<{ k: number; w: number }> = ({ k, w: W }) => <svg width={W} height={W * 0.5} viewBox="8 -7 84 42" style={{ display: "block", overflow: "visible" }}>{NON[k]}</svg>;
/** chị Lan: mọc lên ở mốc at, đội nón */
const ChiLan: React.FC<{ at: number; x: number; y?: number; size?: number; mu?: number; doi?: [number, number][]; mood?: Mat0; moc?: [number, Mat0][]; z?: number; raise?: number; children?: React.ReactNode }> = ({ at, x, y, size = 360, mu = -1, doi, mood = "neutral", moc, z, raise, children }) => <div style={{ position: "absolute", left: x, top: y ?? DAT0 - size, width: size, height: size, zIndex: z }}><Ng at={at} x={0} y={0} size={size} look="long" shirt={AOL} mood={mood} moc={moc} raise={raise} /><Pop at={at} kieu="moc" style={{ left: 0, top: 0, width: size, height: size }}><DoiMu size={size} mu={mu} doi={doi} />{children}</Pop></div>;
/** bảng đeo trước ngực */
const Bang0: React.FC<{ w: number; size?: number; c?: string; x?: number; y: number; children: React.ReactNode }> = ({ w: W, size = 48, c = "#292524", x = 0, y, children }) => <div style={{ position: "absolute", left: x, top: y, width: W, borderRadius: 16, background: c, boxShadow: "inset 0 -8px 0 rgba(28,16,8,.22), 0 8px 14px -6px rgba(28,16,8,.4)", textAlign: "center", padding: "6px 0 12px", ...TO(size, "#fff"), whiteSpace: "nowrap" }}>{children}</div>;
/** máy đếm có một con mắt; nhin = hướng con ngươi (−1 trái … 1 phải), so = số trên màn */
const MayDem: React.FC<{ w?: number; h?: number; so: React.ReactNode; nhin?: number; cs?: number; c?: string; mau?: string }> = ({ w: W = 370, h: H = 600, so, nhin = 0, cs = 150, c = C.acc, mau = "#4ADE80" }) => { const f = useCurrentFrame(), chop = f % 97 < 6 ? Math.sin(((f % 97) / 6) * Math.PI) : 0; return <div style={{ position: "relative", width: W, height: H }}><svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><ellipse cx={W / 2} cy={H - 3} rx={W * 0.44} ry={8} fill={TOI} opacity={0.14} /><rect x={W / 2 - 38} y={330} width={76} height={H - 370} fill="#94A3B8" /><rect x={W / 2 + 12} y={330} width={26} height={H - 370} fill={TOI} opacity={0.18} /><path d={`M${W * 0.14} ${H} Q${W * 0.16} ${H - 50} ${W * 0.3} ${H - 50} H${W * 0.7} Q${W * 0.84} ${H - 50} ${W * 0.86} ${H}Z`} fill="#64748B" />
  <rect x={0} y={112} width={W} height={236} rx={42} fill={c} /><path d={`M0 296 H${W} V306 a42 42 0 0 1 -42 42 H42 a42 42 0 0 1 -42 -42Z`} fill={TOI} opacity={0.18} /><path d={`M46 128 H${W - 70}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /><rect x={26} y={150} width={W - 52} height={150} rx={22} fill="#14121F" />
  <circle cx={W / 2} cy={72} r={72} fill="#64748B" /><circle cx={W / 2} cy={72} r={56} fill="#fff" /><circle cx={W / 2 + nhin * 20} cy={76} r={31} fill={SKY} /><circle cx={W / 2 + nhin * 24} cy={76} r={17} fill="#14121F" /><circle cx={W / 2 + nhin * 24 + 9} cy={67} r={7} fill="#fff" /><path d={`M${W / 2 - 56} 72 A56 56 0 0 1 ${W / 2 + 56} 72Z`} fill="#94A3B8" opacity={chop > 0.05 ? 1 : 0} transform={`translate(0 ${72 * (1 - chop) * -0.4})`} /></svg><div style={{ position: "absolute", left: 26, top: 150, width: W - 52, height: 150, display: "grid", placeItems: "center", ...TO(cs, mau), lineHeight: "150px", fontVariantNumeric: "tabular-nums" }}>{so}</div></div>; };
/** cây treo nón */
const CayTreo: React.FC<{ h?: number }> = ({ h: H = 580 }) => <svg width={280} height={H} style={{ display: "block", overflow: "visible" }}><path d={`M30 ${H} Q140 ${H - 60} 140 ${H - 90} Q140 ${H - 60} 250 ${H}`} fill="none" stroke="#8A5A34" strokeWidth={20} strokeLinecap="round" /><rect x={129} y={16} width={22} height={H - 90} rx={8} fill="#A8703A" /><rect x={142} y={16} width={9} height={H - 90} fill={TOI} opacity={0.2} /><circle cx={140} cy={16} r={20} fill="#B7793C" />{[[50, 1], [50, -1], [230, 1], [230, -1]].map(([y, d]) => <path key={`${y}${d}`} d={`M140 ${y + 60} Q${140 + d * 70} ${y + 60} ${140 + d * 84} ${y + 20}`} fill="none" stroke="#A8703A" strokeWidth={16} strokeLinecap="round" />)}</svg>;
/** khung cửa ra vào */
const CuaVao: React.FC<{ w?: number; h?: number }> = ({ w: W = 390, h: H = 600 }) => <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><rect x={0} y={0} width={W} height={H} rx={18} fill="#B7793C" /><rect x={26} y={26} width={W - 52} height={H - 26} fill="#FFEDD5" /><path d={`M26 26 H${W - 26} L${W - 90} 110 H90Z`} fill={TOI} opacity={0.1} /><path d={`M26 26 L90 110 V${H - 70} L26 ${H}Z`} fill={TOI} opacity={0.16} /><path d={`M${W - 26} 26 L${W - 90} 110 V${H - 70} L${W - 26} ${H}Z`} fill={TOI} opacity={0.07} /><path d={`M26 ${H} L90 ${H - 70} H${W - 90} L${W - 26} ${H}Z`} fill="#D9A066" /><rect x={120} y={150} width={W - 240} height={96} rx={8} fill="#FDBA74" /><path d={`M${W * 0.5} 150 V246`} stroke="#B7793C" strokeWidth={7} /><path d={`M12 14 H${W - 50}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /></svg>;
/** loa phóng thanh trên giá ba chân */
const LoaTo: React.FC<{ run?: number }> = ({ run = 0 }) => <svg width={820} height={600} viewBox="0 0 820 600" style={{ display: "block", overflow: "visible" }}><path d="M330 330 L220 596 M330 330 L440 596 M330 330 V596" stroke="#64748B" strokeWidth={20} strokeLinecap="round" /><g transform={`rotate(${run} 330 330)`}><path d="M250 330 V420 Q250 446 276 446 H300 Q322 446 322 420 V340Z" fill="#475569" /><path d="M96 200 H260 L640 30 V470 L260 312 H96 Q66 312 66 256 Q66 200 96 200Z" fill="#E11D48" /><path d="M66 262 H260 L640 280 V470 L260 312 H96 Q66 312 66 262Z" fill={TOI} opacity={0.17} /><path d="M108 218 H258 L600 66" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.4} /><ellipse cx={640} cy={250} rx={56} ry={222} fill="#9F1239" /><ellipse cx={650} cy={250} rx={36} ry={172} fill="#4C0519" /><rect x={42} y={186} width={46} height={140} rx={20} fill="#475569" /></g></svg>;
const DienThoai: React.FC<{ w?: number; children?: React.ReactNode }> = ({ w: W = 190, children }) => <svg width={W} height={W * 1.6} viewBox="0 0 190 304" style={{ display: "block", overflow: "visible" }}><rect width={190} height={304} rx={32} fill="#292524" /><rect x={13} y={18} width={164} height={268} rx={20} fill="#E0F2FE" /><path d="M13 38 a20 20 0 0 1 20 -20 H120 L40 286 H33 a20 20 0 0 1 -20 -20Z" fill="#fff" opacity={0.4} />{children ?? <path d="M62 96 q8 -8 16 0 l12 14 q6 8 -2 16 l-8 7 q12 28 34 42 l9 -7 q8 -7 16 0 l13 11 q8 8 0 16 q-18 20 -44 6 q-50 -28 -62 -78 q-2 -14 16 -27Z" fill="#0EA5E9" />}</svg>;
const PhongBi: React.FC<{ w?: number }> = ({ w: W = 260 }) => <svg width={W} height={W * 0.68} viewBox="0 0 260 176" style={{ display: "block", overflow: "visible" }}><rect width={260} height={176} rx={18} fill="#FBBF24" /><path d="M0 166 L104 82 H156 L260 166 a18 18 0 0 1 -18 10 H18 A18 18 0 0 1 0 166Z" fill="#F59E0B" /><path d="M4 8 Q8 0 18 0 H242 Q252 0 256 8 L142 104 Q130 112 118 104Z" fill="#FDE68A" /><path d="M4 8 L118 104 Q130 112 142 104 L256 8" fill="none" stroke="#B45309" strokeWidth={5} opacity={0.4} /></svg>;
const TheTen: React.FC<{ w?: number; ten?: string }> = ({ w: W = 250, ten = "tên" }) => <svg width={W} height={W * 0.76} viewBox="0 0 250 190" style={{ display: "block", overflow: "visible" }}><rect x={98} y={-14} width={54} height={36} rx={10} fill="#94A3B8" /><rect y={10} width={250} height={180} rx={20} fill="#E11D48" /><rect x={14} y={62} width={222} height={114} rx={10} fill="#fff" /><path d="M0 170 H250 a20 20 0 0 1 -20 20 H20 a20 20 0 0 1 -20 -20Z" fill={TOI} opacity={0.14} /><path d="M88 38 H162" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><text x={125} y={140} textAnchor="middle" style={{ font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#292524">{ten}</text></svg>;
/** vương miện */
const VuongMien: React.FC<{ w: number; xam?: number }> = ({ w: W, xam = 0 }) => <svg width={W} height={W * 0.62} viewBox="0 0 160 100" style={{ display: "block", overflow: "visible", filter: `grayscale(${xam})` }}><path d="M14 92 L4 26 L46 56 L80 6 L114 56 L156 26 L146 92Z" fill="#FBBF24" /><path d="M80 6 L114 56 L156 26 L146 92 H100Z" fill="#D97706" opacity={0.4} /><rect x={14} y={80} width={132} height={16} rx={5} fill="#D97706" />{([[4, 24, ROSE], [80, 6, SKY], [156, 24, EMERALD]] as [number, number, string][]).map(([x, y, c]) => <circle key={x} cx={x} cy={y} r={9} fill={c} />)}</svg>;
/** chồng tiền, cao đúng tỷ lệ; lop = chiều cao một lớp */
const Chong: React.FC<{ w: number; h: number; lop: number; c?: string }> = ({ w: W, h: H, lop, c = "#22A565" }) => <div style={{ position: "relative", width: W, height: H, borderRadius: 4, overflow: "hidden", background: c }}><div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 ${lop - 3}px, rgba(28,16,8,.26) ${lop - 3}px ${lop}px)`, backgroundPosition: "0 100%" }} /><div style={{ position: "absolute", left: W * 0.38, width: W * 0.24, top: 0, bottom: 0, background: "#FDE68A", opacity: 0.6 }} /><div style={{ position: "absolute", right: 0, width: W * 0.15, top: 0, bottom: 0, background: TOI, opacity: 0.12 }} /><div style={{ position: "absolute", left: W * 0.05, width: W * 0.05, top: 0, bottom: 0, background: "#fff", opacity: 0.3 }} /></div>;
/** ném một vật theo vòng cung */
const Nem: React.FC<{ at: number; d?: number; x0: number; y0: number; x1: number; y1: number; cong?: number; xoay?: number; z?: number; children: React.ReactNode }> = ({ at, d = 18, x0, y0, x1, y1, cong = 160, xoay = 20, z, children }) => { const f = useCurrentFrame(), u = Math.min(1, Math.max(0, (f - at) / d)), n = f > at + d ? Math.sin(Math.min(1, (f - at - d) / 9) * Math.PI) * 9 : 0; return f < at ? null : <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: ti(f, at, 4), transform: `translate(${x0 + (x1 - x0) * u}px, ${y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * cong - n}px) rotate(${Math.sin(u * Math.PI) * xoay}deg)` }}>{children}</div>; };
/** đám đông xếp từ dưới lên, an(i) = độ mờ đi của người i (0 còn đủ … 1 biến mất) */
const DamDuoi: React.FC<{ n: number; cot: number; o: number; mau: (i: number) => string; k?: (i: number) => number; an?: (i: number) => number }> = ({ n, cot, o, mau, k = () => 1, an = () => 0 }) => { const hang = Math.ceil(n / cot); return <svg width={cot * o} height={hang * o} style={{ display: "block", overflow: "visible" }}>{Array.from({ length: n }, (_, i) => { const x = (i % cot) * o + o / 2, y = (hang - Math.floor(i / cot)) * o - 3, s0 = o / 62, a = an(i), v = k(i); return v <= 0 ? null : <g key={i} transform={`translate(${x} ${y}) scale(${s0 * Math.min(1, v)})`} opacity={1 - a}><path d="M-22 0 C-22 -22 -13 -28 0 -28 C13 -28 22 -22 22 0Z" fill={mau(i)} /><circle cy={-42} r={12.5} fill="#F2C6A4" /><path d="M-19 -46 L0 -62 L19 -46 Q0 -40 -19 -46Z" fill={["#EAD7A0", "#DC2626", "#10B981", "#FBBF24", "#38BDF8"][(i * 3 + Math.floor(i / cot)) % 5]} /></g>; })}</svg>; };
const Tich: React.FC<{ size?: number }> = ({ size = 76 }) => <svg width={size} height={size} viewBox="0 0 76 76" style={{ display: "block" }}><circle cx={38} cy={38} r={36} fill={EMERALD} /><path d="M38 2 A36 36 0 0 1 38 74 A46 46 0 0 0 38 2Z" fill={TOI} opacity={0.14} /><path d="M21 39 L33 51 L56 27" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>;
const But: React.FC<{ size?: number }> = ({ size = 170 }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}><path d="M2 98 L10 74 L26 90Z" fill="#FBD5A5" /><path d="M2 98 L5 89 L11 95Z" fill="#292524" /><path d="M10 74 L74 10 L90 26 L26 90Z" fill="#38BDF8" /><path d="M18 82 L82 18 L90 26 L26 90Z" fill="#0369A1" opacity={0.6} /><path d="M74 10 L79 5 L95 21 L90 26Z" fill="#CBD5E1" /><path d="M79 5 Q86 -2 94 6 Q102 14 95 21Z" fill="#F472B6" /></svg>;

/* ---------- 00. Số khách tăng đẹp, mà một người có năm hồ sơ ---------- */
const TENK = ["Shopee", "TikTok", "Quầy", "Zalo", "Web"];
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), ngh = w(b, 0, "lên"), rot = w(b, 1, "rót"), sao = w(b, 2, "sao"), nam = w(b, 2, "năm"), may = w(b, 6, "thật");
  const so = Math.round(muot(f, ngh, ngh + 18, 800, 1000) / 10) * 10, go = "Lan".slice(0, Math.max(0, Math.min(3, Math.floor((f - t3 - 4) / 4)))), roi = f >= may;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Cuối quý, <Acc c="#047857">số khách tăng</Acc></>} />
        <Pop at={0} kieu="moc" style={{ left: 104, top: DAT0 - 7 * 78 }}><DamDuoi n={84} cot={12} o={78} mau={(i) => (i < 68 ? "#A78BFA" : EMERALD)} k={(i) => (i < 68 ? 1 : swing(f, ngh + (i - 68) * 1.1, 11, 190))} /></Pop>
        <Pop at={2} kieu="xoay" style={{ left: 1080, top: 236 }}><MayDem so={so >= 1000 ? "1.000" : so} cs={102} nhin={-0.9} /></Pop>
        <Ng at={4} x={1450} size={380} shirt={C.acc} look="glasses" mood="neutral" moc={[[ngh, "happy"]]} />
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t1} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Cả nhà vui, <Acc>rót thêm quảng cáo</Acc></>} />
        <Ng at={t1} x={100} size={400} shirt={C.acc} look="glasses" mood="happy" raise={nhac(f, t1 + 8)} /><Ng at={t1 + 3} x={500} size={350} shirt={EMERALD} look="bob" mood="happy" />
        <Pop at={t1 + 2} kieu="xoay" style={{ left: 980, top: 236 }}><LoaTo run={f > rot ? Math.sin(f / 2.2) * 1.4 : 0} /></Pop>
        {Array.from({ length: 6 }, (_, i) => { const a = rot - 6 + i * 6, u = Math.min(1, Math.max(0, (f - a) / 15)); return f < a || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: Math.min(1, u * 5, (1 - u) * 6), transform: `translate(${800 + 190 * u}px, ${660 - 200 * u - Math.sin(u * Math.PI) * 120}px) rotate(${-30 * (1 - u)}deg) scale(${1 - 0.35 * u})` }}><ToTien w={230} /></div>; })}
        {[0, 1, 2].map((i) => { const k = ((f - rot) / 20 + i / 3) % 1; return f < rot ? null : <svg key={i} width={200} height={600} style={{ position: "absolute", left: 1650, top: 236 }}><path d={`M${10 + k * 60} ${250 - 90 - k * 100} Q${50 + k * 90} 250 ${10 + k * 60} ${250 + 90 + k * 100}`} fill="none" stroke={ROSE} strokeWidth={16} strokeLinecap="round" opacity={Math.sin(k * Math.PI)} /></svg>; })}
      </Phase>
      <Phase from={t2} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Bạn kho <Acc>buột miệng</Acc></>} steps={[[sao, <>Một chị Lan, <Acc c={DO}>năm tài khoản?</Acc></>]]} />
        <Ng at={t2} x={110} size={420} shirt={AMBER} look="short" mood="neutral" moc={[[w(b, 2, "chị"), "happy"], [sao, "blank"]]} />
        <Khi den={sao}><Bong at={w(b, 2, "chị") - 2} x={112} y={236} size={58} duoi="trai">Chị Lan<br />mua hoài mà!</Bong></Khi>
        <Bong at={sao + 1} x={112} y={236} size={58} duoi="trai">Sao có tới<br />5 tài khoản?</Bong>
        <Pop at={t2 + 2} kieu="xoay" style={{ left: 660, top: 330 }}><div style={{ position: "relative", width: 1160, height: 506 }}>{[0, 1136].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 0, width: 24, height: 506, background: "#64748B", borderRadius: 5 }} />)}{[212, 458].map((y) => <div key={y} style={{ position: "absolute", left: 0, top: y, width: 1160, height: 26, background: "#94A3B8", borderRadius: 5, boxShadow: "inset 0 -9px 0 rgba(28,16,8,.2)" }} />)}{Array.from({ length: 10 }, (_, i) => { const a = w(b, 2, "hoài") - 8 + (i % 5) * 3, g = Math.sin(Math.min(1, Math.max(0, (f - a) / 11)) * Math.PI); return <div key={i} style={{ position: "absolute", left: 42 + (i % 5) * 220, top: (i < 5 ? 212 : 458) - 156 - g * 14 }}><Thung size={196} nhan={<span style={{ fontSize: 58 }}>Lan</span>} c={i % 3 ? "#D9A066" : "#C98F55"} /></div>; })}</div></Pop>
        {[0, 1, 2, 3, 4].map((i) => <Roi key={i} at={nam - 6 + i * 4} x={712 + i * 220} y={330 + 212 - 156 - (i === 0 ? 40 : 52)} cao={90} d={9} z={3}><MuRoi k={i} w={184} /></Roi>)}
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Gõ tên <Acc>Lan</Acc></>} steps={[[t5, <>Cùng <Acc c="#047857">một người</Acc></>], [t4, <><Acc c={DO}>Năm hồ sơ</Acc> hiện ra</>]]} />
        <div style={{ position: "absolute", left: 100, top: 372, width: 1720, height: DAT0 - 372, borderRadius: "28px 28px 0 0", background: "#E6EBF2", opacity: ti(f, t3), overflow: "hidden" }}>{[90, 190, 290].map((y) => <div key={y} style={{ position: "absolute", left: 0, right: 0, top: y, height: 6, background: "#fff" }} />)}</div>
        <Pop at={t3} kieu="xoay" style={{ left: 560, top: 236 }}><div style={{ width: 800, height: 108, boxSizing: "border-box", borderRadius: 54, background: "#fff", border: `7px solid ${C.acc}`, display: "flex", alignItems: "center", gap: 26, padding: "0 40px", boxShadow: "0 16px 28px -14px rgba(28,16,8,.35)" }}><svg width={58} height={58} viewBox="0 0 40 40"><circle cx={16} cy={16} r={12} fill="none" stroke={C.acc} strokeWidth={6} /><path d="M26 26 L36 36" stroke={C.acc} strokeWidth={7} strokeLinecap="round" /></svg><span style={{ ...TO(66), whiteSpace: "pre" }}>{go}<span style={{ color: C.acc, opacity: f % 24 < 13 && f < t4 ? 1 : 0 }}>|</span></span></div></Pop>
        {[0, 1, 2, 3, 4].map((i) => <React.Fragment key={i}><ChiLan at={t4 + i * 4} x={100 + i * 346} size={336} mu={i} doi={[[t5 + i * 2, -1]]} moc={[[t5 + 4, "happy"]]} /><Khi tu={t4 + 6 + i * 4}><Bang0 x={150 + i * 346} y={752} w={236}>{TENK[i]}</Bang0></Khi></React.Fragment>)}
        <Note top={862}>tên minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>1.000 khách kia…</>} steps={[[may - 2, <>…thật ra <Acc>mấy người?</Acc></>]]} />
        <Pop at={t6} kieu="xoay" style={{ left: 765, top: 236 }}><MayDem w={390} so={<span style={{ gridArea: "1 / 1" }}><Swap at={0} base="1.000" steps={[[may + 6, <span key="q" style={{ color: "#FDE68A" }}>?</span>]]} /></span>} cs={roi ? 140 : 110} nhin={Math.sin(f / 9)} /></Pop>
        {([[SKY, "short", 1, 70], [ROSE, "bun", 3, 300], [EMERALD, "glasses", 2, 500], [AMBER, "bob", 4, 1140], [SLATE, "curly", 0, 1360], [AOL, "long", 1, 1560]] as [string, NonNullable<React.ComponentProps<typeof Person>["look"]>, number, number][]).map(([c, l, k, x], i) => <Pop key={i} at={t6 + i * 2} kieu="moc" style={{ left: x, top: DAT0 - 310 + (i % 2) * 24, zIndex: i % 2 ? 2 : 1 }}><div style={{ position: "relative", width: 310, height: 310 }}><Person size={i % 2 ? 286 : 310} shirt={c} look={l} mood="neutral" /><DoiMu size={i % 2 ? 286 : 310} mu={k} /></div></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 01. Đổi nón là máy đếm thêm một ---------- */
const SO = ["0901 xxx 567", "0987 xxx 210", "0912 xxx 884"];
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t8 = s(b, 8), t9 = s(b, 9);
  const c1 = w(b, 1, "cộng"), non = w(b, 2, "nón") - 4, q = w(b, 2, "quay"), c2 = w(b, 3, "cộng"), XA = 330, XB = 1025;
  const X = f < t2 ? muot(f, t1 - 4, c1 - 4, XA, XB) : f < q ? muot(f, t2 + 2, non - 4, XB, XA) : muot(f, q, c2 - 4, XA, XB);
  const di = Math.abs(X - (f < t2 ? XA : f < q ? XB : XA)) > 2 && Math.abs(X - (f < t2 ? XB : f < q ? XA : XB)) > 2, op = Math.min(1, (1 - ti(f, c1 + 8)) + ti(f, t2)) * (1 - ti(f, c2 + 9)), nhun = di ? -Math.abs(Math.sin(f / 3.4)) * 14 : 0;
  const quet = Math.max(0, muot(f, c1 - 10, c1 - 2, 0, 1) - muot(f, c1 + 6, c1 + 14, 0, 1)) + Math.max(0, muot(f, c2 - 10, c2 - 2, 0, 1) - muot(f, c2 + 6, c2 + 14, 0, 1)), dem = (f >= c1 ? 1 : 0) + (f >= c2 ? 1 : 0);
  const T9 = [t8 + 10, t8 + 34, t8 + 58];
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Cái <Acc>máy đếm</Acc> ở cửa</>} steps={[[c2 - 2, <>…máy lại <Acc c={DO}>cộng một</Acc></>], [w(b, 2, "đổi") - 2, <>Chị <Acc>đổi cái nón</Acc>, quay lại</>], [t1, <>Chị Lan vô, <Acc>máy cộng một</Acc></>]]} />
        <Pop at={2} kieu="xoay" style={{ left: 96, top: 250 }}><CayTreo h={586} /></Pop>
        {/* nón đang treo trên cây */}
        <Khi den={non + 6}><Pop at={4} kieu="xoay" style={{ left: 52, top: 288 }}><MuRoi k={1} w={180} /></Pop></Khi><Khi tu={non + 6}><div style={{ position: "absolute", left: 40, top: 292 }}><MuRoi k={0} w={200} /></div></Khi>
        <Pop at={4} kieu="xoay" style={{ left: 240, top: 292 }}><MuRoi k={2} w={176} /></Pop><Pop at={6} kieu="xoay" style={{ left: 56, top: 480 }}><MuRoi k={3} w={190} /></Pop>
        <Pop at={0} kieu="xoay" style={{ left: 1010, top: 236 }}><CuaVao /></Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: quet * 0.42 }}><path d={`M1600 316 L${X + 60} 470 L${X + 300} 600Z`} fill="#38BDF8" /></svg>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: op, transform: `translate(${X}px, ${DAT0 - 370 + nhun}px)` }}><ChiLan at={4} x={0} y={0} size={370} mu={0} doi={[[non, 1]]} mood="happy" /></div>
        <Pop at={0} kieu="xoay" style={{ left: 1440, top: 236 }}><MayDem so={<span style={{ transform: `translateY(${-14 * Math.sin(Math.min(1, Math.max(0, (f - (dem > 1 ? c2 : c1)) / 9)) * Math.PI)}px)` }}><Swap at={0} base="0" steps={[[c2, "2"], [c1, "1"]]} /></span>} nhin={f < t2 + 30 && f > c1 + 12 ? 0 : -0.95} /></Pop>
        {[c1, c2].map((a) => <Khi key={a} tu={a} den={a + 26}><div style={{ position: "absolute", left: 1130, top: 290 - muot(f, a, a + 26, 0, 24), zIndex: 5, ...TO(120, "#047857") }}>+1</div></Khi>)}
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Cái nón là <Acc>số điện thoại</Acc></>} />
        <ChiLan at={t4} x={104} size={430} mu={0} mood="happy" />
        <svg width={360} height={280} style={{ position: "absolute", left: 1010, top: 560, opacity: ti(f, t4) }}><rect x={166} y={0} width={28} height={240} fill="#A8703A" /><path d="M70 276 Q76 236 180 236 Q284 236 290 276Z" fill="#8A5A34" /></svg>
        <Pop at={t4 + 2} kieu="xoay" style={{ left: 720, top: 236 }}><div style={{ transform: `rotate(${Math.sin(f / 16) * 1.5}deg)` }}><MuRoi k={0} w={930} /></div></Pop>
        <Pop at={w(b, 4, "số") - 4} kieu="treo" style={{ left: 830, top: 640, zIndex: 4 }}><div style={{ width: 720, height: 150, borderRadius: 30, background: C.acc, boxShadow: "inset 0 -18px 0 rgba(28,16,8,.18), 0 16px 26px -12px rgba(28,16,8,.4)", textAlign: "center", ...TO(100, "#fff"), lineHeight: "138px" }}>0901 xxx 567</div></Pop>
        <Note top={862}>số đã che bớt</Note>
      </Phase>
      <Phase from={t5} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Mỗi chỗ mua, <Acc>một cái nón</Acc></>} />
        {(["Shopee", "TikTok", "quầy"] as const).map((n, i) => { const a = s(b, 5 + i), x = 104 + i * 580, c = ["#EA580C", "#292524", "#047857"][i]; return <React.Fragment key={n}>
          <Pop at={t5 + i * 2} kieu="xoay" style={{ left: x, top: 236 }}><svg width={550} height={600} style={{ display: "block", overflow: "visible" }}><rect x={18} y={90} width={20} height={510} fill="#8A5A34" /><rect x={512} y={90} width={20} height={510} fill="#8A5A34" /><rect x={38} y={90} width={474} height={420} fill={["#FFEDD5", "#F1F0EE", "#D1FAE5"][i]} /><rect x={0} y={0} width={550} height={106} rx={22} fill={c} /><path d="M0 84 a22 22 0 0 0 22 22 H528 a22 22 0 0 0 22 -22Z" fill={TOI} opacity={0.2} /><path d="M26 14 H470" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35} /><text x={275} y={74} textAnchor="middle" style={{ font: `800 68px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{n}</text></svg></Pop>
          <Khi den={a + 2}><Pop at={t5 + i * 2} kieu="xoay" style={{ left: x + 135, top: 392 }}><AoKhoac size={280} c={["#EA580C", "#7C3AED", "#0D9488"][i]} /></Pop></Khi>
          {i === 1 && <Ng at={a + 8} x={x + 270} y={470} size={260} shirt={SKY} look="short" mood="happy" />}
          <ChiLan at={a} x={x + (i === 1 ? 26 : 105)} y={388} size={340} mu={i} mood="happy" />
          <Pop at={t5 + i * 2} kieu="xoay" style={{ left: x - 8, top: 690, zIndex: 3 }}><svg width={566} height={146} style={{ display: "block" }}><rect x={0} y={0} width={566} height={146} rx={12} fill="#B7793C" /><rect x={0} y={0} width={566} height={20} rx={10} fill="#D9A066" /><rect x={0} y={126} width={566} height={20} rx={10} fill={TOI} opacity={0.18} /></svg></Pop>
          <Pop at={a + 6} kieu="xoay" style={{ left: x + 40, top: 722, zIndex: 4 }}><div style={{ width: 470, height: 88, borderRadius: 18, background: "#fff", textAlign: "center", ...TO(60, C.accInk), lineHeight: "82px" }}>{SO[i]}</div></Pop>
        </React.Fragment>; })}
        <Note top={862}>tình huống minh hoạ, số đã che bớt</Note>
      </Phase>
      {/* máy nhìn ra gì: ba cái nón */}
      <Phase from={t8}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Không ai <Acc c="#047857">gian</Acc> gì hết</>} steps={[[t9, <>Máy nhận người <Acc c={DO}>bằng cái nón</Acc></>]]} />
        <ChiLan at={t8} x={110} size={470} mu={0} doi={[[T9[1], 1], [T9[2], 2]]} mood="happy" />
        <Pop at={t8 + 2} kieu="xoay" style={{ left: 760, top: 236 }}><div style={{ position: "relative", width: 1060, height: 600 }}><svg width={1060} height={600} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M480 500 H580 L610 590 H450Z" fill="#94A3B8" /><rect x={350} y={578} width={360} height={24} rx={12} fill="#64748B" /><rect x={0} y={90} width={1060} height={430} rx={44} fill={C.acc} /><path d="M0 466 H1060 V476 a44 44 0 0 1 -44 44 H44 a44 44 0 0 1 -44 -44Z" fill={TOI} opacity={0.18} /><rect x={30} y={120} width={1000} height={360} rx={28} fill="#14121F" /><circle cx={530} cy={66} r={66} fill="#64748B" /><circle cx={530} cy={66} r={50} fill="#fff" /><circle cx={514} cy={70} r={28} fill={SKY} /><circle cx={510} cy={70} r={15} fill="#14121F" /><circle cx={518} cy={62} r={6} fill="#fff" /></svg>
          {[0, 1, 2].map((i) => <React.Fragment key={i}><div style={{ position: "absolute", left: 66 + i * 322, top: 160, width: 288, height: 280, borderRadius: 26, border: "5px dashed #4B4866", boxSizing: "border-box" }} /><Pop at={T9[i] + 4} kieu="treo" style={{ left: 88 + i * 322, top: 210 }}><MuRoi k={i} w={244} /></Pop><Pop at={T9[i] + 12} style={{ left: 66 + i * 322, top: 352, width: 288, textAlign: "center", ...TO(62, "#4ADE80") }}>khách {i + 1}</Pop></React.Fragment>)}</div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Xé một khách quý thành năm khách thường ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13);
  const L = 22, xe = muot(f, t2, t2 + 20, 0, 1), len = muot(f, t1 + 4, w(b, 1, "bốn") + 6, 0, 1), mat = w(b, 10, "mất"), th = w(b, 4, "năm");
  const cx = (m: number) => 100 + (m - 0.5) * 143.3, LX = (m: number) => Math.max(104, cx(m) - 170), XL = LX(1) + muot(f, t7 - 18, t7 + 4, 0, LX(4) - LX(1)) + muot(f, t8 - 10, t8 + 14, 0, LX(8) - LX(4)), dd = (f > t7 - 18 && f < t7 + 4) || (f > t8 - 10 && f < t8 + 14);
  const TH: [number, number][] = [[1, t6], [4, t7], [8, t8]], mo = muot(f, t12, t12 + 14, 0, 1);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Đếm dư, <Acc>chưa phải chỗ đau nhất</Acc></>} steps={[[t4, <>Máy thấy <Acc c={DO}>năm khách thường</Acc></>], [t3, <>Đáng lẽ là <Acc>khách quý</Acc></>], [t2, <>Xé ra <Acc c={DO}>năm hồ sơ</Acc></>], [t1, <>Chị Lan chi hết <Acc c="#047857">24 triệu</Acc></>]]} />
        <ChiLan at={0} x={104} size={410} mood="neutral" moc={[[t1, "happy"], [t2 + 6, "worried"], [t3, "happy"], [th, "worried"]]} />
        <Khi den={t2 + 10}><Pop at={2} kieu="xoay" style={{ left: 1400, top: 236 }}><MayDem so="5" nhin={-0.9} /></Pop></Khi>
        <Khi den={t1 + 2}><Pop at={0} kieu="xoay" style={{ left: 580, top: 600 }}><svg width={770} height={236} style={{ display: "block" }}><rect x={0} y={0} width={770} height={38} rx={12} fill="#B7793C" /><rect x={0} y={24} width={770} height={14} rx={7} fill={TOI} opacity={0.2} /><rect x={50} y={38} width={28} height={198} fill="#8A5A34" /><rect x={692} y={38} width={28} height={198} fill="#8A5A34" /></svg></Pop>{[0, 1, 2, 3, 4].map((i) => <Roi key={i} at={2 + i * 3} x={588 + i * 146} y={608 - [80, 80, 78, 80, 88][i]} cao={110} d={9} z={3}><MuRoi k={i} w={i === 0 || i === 3 ? 168 : 178} /></Roi>)}</Khi>
        {/* 24 lớp tiền, rồi tách năm phần 4,8 */}
        {f >= t1 && [0, 1, 2, 3, 4].map((i) => { const h = 4.8 * L, x0 = 780, x1 = 600 + i * 246, cao = 24 * L * len, y0 = DAT0 - i * h - h, hien = Math.min(1, Math.max(0, (cao - i * h) / h)); return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${x0 + (x1 - x0) * xe}px, ${y0 + (DAT0 - h - y0) * xe * xe}px) rotate(${Math.sin(xe * Math.PI) * (i - 2) * 5}deg)` }}><div style={{ width: 300 - 96 * xe, height: h, overflow: "hidden", position: "relative" }}><div style={{ position: "absolute", left: 0, bottom: 0, height: h * hien, overflow: "hidden" }}><Chong w={300 - 96 * xe} h={h} lop={L} /></div></div></div>; })}
        <Khi den={t2 + 6}><Chu at={w(b, 1, "hai")} x={1240} y={480} w={360} size={110} c="#047857">24<span style={{ fontSize: 60 }}> triệu</span></Chu></Khi>
        {[0, 1, 2, 3, 4].map((i) => { const a = w(b, 2, "hồ") + i * 4; return <React.Fragment key={i}><ChiLan at={a} x={576 + i * 246} y={DAT0 - 4.8 * L - 250} size={252} mu={i} moc={[[th + i * 3, "blank"]]} z={2} /><Chu at={w(b, 2, "mỗi") + i * 3} x={702 + i * 246} y={748} w={210} size={62} c="#fff"><span style={{ textShadow: "0 2px 6px rgba(6,60,30,.8)" }}>4,8</span></Chu>
          <Pop at={th + i * 3} kieu="treo" style={{ left: 594 + i * 246, top: 654, zIndex: 3 }}><div style={{ width: 216, height: 72, borderRadius: 18, background: "#78716C", boxShadow: "inset 0 -10px 0 rgba(28,16,8,.2)", textAlign: "center", ...TO(48, "#fff"), lineHeight: "64px" }}>thường</div></Pop></React.Fragment>; })}
        <Khi tu={t3}><div style={{ position: "absolute", left: 212, top: 362, zIndex: 3, transform: `translateY(${-nay(f, t3, 10) * 50}px)`, opacity: 1 - 0.55 * ti(f, th) }}><VuongMien w={196} xam={ti(f, th)} /></div></Khi>
        <Note at={t1} top={862}>triệu đồng · số minh hoạ</Note>
      </Phase>
      {/* dây lịch mười hai tháng */}
      <Phase from={t5} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Rồi tới chuyện <Acc>quay lại</Acc></>} steps={[[t9, <><Acc c="#047857">Khách ruột</Acc> đó!</>], [t8, <>Tháng tám, <Acc>ra quầy</Acc></>], [t7, <>Tháng tư, <Acc>TikTok</Acc></>], [t6, <>Tháng một, <Acc>Shopee</Acc></>]]} />
        <Pop at={t5} kieu="xoay" style={{ left: 100, top: 236 }}><div style={{ position: "relative", width: 1720, height: 190 }}><div style={{ position: "absolute", left: 0, right: 0, top: 10, height: 8, borderRadius: 4, background: "#A3917B" }} />{Array.from({ length: 12 }, (_, i) => { const m = TH.find(([x]) => x === i + 1), k = m ? ti(f, m[1]) : 0; return <div key={i} style={{ position: "absolute", left: i * 143.3 + 6, top: 14, width: 131, height: 158, transform: `rotate(${Math.sin(f / 16 + i) * 1.6}deg)`, transformOrigin: "50% 0" }}><div style={{ position: "absolute", inset: 0, borderRadius: 14, background: "#fff", boxShadow: "0 10px 18px -8px rgba(28,16,8,.35)", overflow: "hidden" }}><div style={{ height: 40, background: `color-mix(in srgb, ${AOL} ${k * 100}%, #A8A29E)` }} /><div style={{ textAlign: "center", ...TO(76, k > 0.5 ? AOL : "#A8A29E"), lineHeight: "112px" }}>{i + 1}</div></div><div style={{ position: "absolute", left: 56, top: -14, width: 18, height: 40, borderRadius: 6, background: "#D9A066" }} /></div>; })}</div></Pop>
        {TH.map(([m, a], i) => <React.Fragment key={m}><Roi at={a + 6} x={LX(m) + 300} y={DAT0 - 180} cao={130} z={3}><Thung size={226} nhan={<span style={{ fontSize: 44 }}>{TENK[i]}</span>} c={["#F0A46B", "#A3A3A3", "#6CC49B"][i]} /></Roi></React.Fragment>)}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transform: `translate(${XL}px, ${DAT0 - 350 - (dd ? Math.abs(Math.sin(f / 3.4)) * 14 : 0)}px)` }}><ChiLan at={t5} x={0} y={0} size={350} mu={0} doi={[[t7 - 12, 1], [t8 - 4, 2]]} mood="neutral" moc={[[t6, "happy"]]} /></div>
        <Pop at={t5 + 4} kieu="xoay" style={{ left: 1470, top: DAT0 - 280 }}><Quan size={350} c={C.acc} /></Pop>
        <Pop at={t9} kieu="moc" style={{ left: 1570, top: 440, zIndex: 4 }}><div style={{ transform: `scale(${1 + 0.05 * Math.sin(f / 5)})` }}><Icon name="heart" size={170} /></div></Pop>
      </Phase>
      {/* sổ của máy */}
      <Phase from={t10} to={t11 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={84} base={<>Mà máy ghi: <Acc c={DO}>ba khách mới</Acc></>} steps={[[w(b, 10, "rồi") - 2, <>Mua một lần, <Acc c={DO}>rồi mất</Acc></>]]} />
        <Pop at={t10} kieu="xoay" style={{ left: 110, top: 236 }}><MayDem so={<span><Swap at={0} base="0" steps={[[w(b, 10, "ba") + 12, "3"], [w(b, 10, "ba") + 6, "2"], [w(b, 10, "ba"), "1"]]} /></span>} nhin={0.9} /></Pop>
        {[0, 1, 2].map((i) => { const a = w(b, 10, "ba") + i * 6, g = muot(f, mat - 6 + i * 6, mat + 8 + i * 6, 0, 1); return <React.Fragment key={i}><div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - 0.74 * g, filter: `grayscale(${g})` }}><ChiLan at={i ? a : t10 + 3} x={580 + i * 420} size={390} mu={i} /></div>
          <Khi tu={i ? a + 6 : t10 + 10}><Bang0 x={630 + i * 420} y={738} w={290} size={52} c={`color-mix(in srgb, #78716C ${g * 100}%, ${C.acc})`}>khách mới</Bang0></Khi>
          <Pop at={w(b, 10, "một") + i * 4} kieu="xoay" style={{ left: 850 + i * 420, top: 330 }}><div style={{ width: 118, height: 118, borderRadius: 60, background: AMBER, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.17)", textAlign: "center", ...TO(62, "#fff"), lineHeight: "112px" }}>×1</div></Pop></React.Fragment>; })}
      </Phase>
      {/* tưởng hàng dở, mà khách vẫn quay lại */}
      <Phase from={t11}>
        <Dat y={DAT0} />
        <Dau0 at={t11} size={84} base={<>Tưởng <Acc c={DO}>hàng mình dở</Acc></>} steps={[[t13, <>…mình <Acc>không nhận ra</Acc> thôi</>], [t12, <>Khách <Acc c="#047857">có quay lại</Acc></>]]} />
        <Ng at={t11} x={104} size={430} shirt={C.acc} look="glasses" mood="worried" moc={[[t13 + 10, "happy"]]} />
        <Pop at={t11 + 2} kieu="moc" style={{ left: 600, top: 640 }}><svg width={420} height={196} style={{ display: "block" }}><rect x={0} y={0} width={420} height={36} rx={12} fill="#B7793C" /><rect x={0} y={22} width={420} height={14} rx={7} fill={TOI} opacity={0.2} /><rect x={40} y={36} width={26} height={160} fill="#8A5A34" /><rect x={354} y={36} width={26} height={160} fill="#8A5A34" /></svg></Pop>
        <Pop at={t11 + 4} kieu="moc" style={{ left: 684, top: 412 }}><AoKhoac size={236} c="#7C3AED" /></Pop>
        <Pop at={w(b, 11, "dở") - 4} kieu="treo" style={{ left: 868, top: 546 }}><Khi den={t12 + 8}><Mac size={152} chu="dở?" /></Khi></Pop>
        <div style={{ position: "absolute", left: 1180, top: 236 }}><Pop at={t11} kieu="xoay" style={{ left: 0, top: 0 }}><CuaVao w={520} /></Pop></div>
        <Khi tu={t12}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(1265px, ${DAT0 - 380 * (0.8 + 0.2 * mo)}px) scale(${0.8 + 0.2 * mo})`, transformOrigin: "190px 0" }}><ChiLan at={t12 - 14} x={0} y={0} size={380} mu={0} mood="happy" doi={[[t13 + 4, -1]]} raise={nhac(f, t12 + 10)} />{[1, 2].map((k, i) => <div key={k} style={{ position: "absolute", left: 0, top: -[74, 132][i], opacity: 1 - ti(f, t13 + 4 + i * 0), transform: `translateY(${-60 * ti(f, t13 + 4 - i * 3, 12)}px) rotate(${ti(f, t13 + 4 - i * 3, 12) * (i ? 24 : -20)}deg)` }}><DoiMu size={380} mu={k} /></div>)}</div></Khi>
        <Khi den={t12 + 4}><div style={{ position: "absolute", left: 1206, top: 262, width: 468, height: 574, background: "#0E7490", boxShadow: "inset 0 0 0 10px rgba(28,16,8,.14)" }}><div style={{ position: "absolute", left: 60, right: 60, top: 60, height: 190, borderRadius: 12, background: "rgba(28,16,8,.14)" }} /><div style={{ position: "absolute", left: 60, right: 60, top: 300, height: 220, borderRadius: 12, background: "rgba(28,16,8,.14)" }} /><div style={{ position: "absolute", right: 26, top: 264, width: 30, height: 30, borderRadius: 15, background: "#FBBF24" }} /></div></Khi>
      </Phase>
    </>
  );
};

/* ---------- 03. Gộp lại, ba bước ---------- */
/** bìa hồ sơ: chị Lan đội nón ló lên, nhãn số trước bìa; cuc = nửa nam châm ở mép (−1 trái, 1 phải) */
const HoSo: React.FC<{ w?: number; h?: number; mu: number; ten?: React.ReactNode; so: string; cuc?: number; c?: string; doi?: [number, number][]; mood?: Mat0; size?: number }> = ({ w: W = 560, h: H = 560, mu, ten, so, cuc = 0, c = "#FBBF24", doi, mood = "happy", size = 58 }) => { const P = Math.min(W * 0.66, H * 0.66); return <div style={{ position: "relative", width: W, height: H }}><svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M0 ${H * 0.3 + 18} a18 18 0 0 1 18 -18 H${W * 0.3} l26 34 H${W - 18} a18 18 0 0 1 18 18 V${H - 18} a18 18 0 0 1 -18 18 H18 a18 18 0 0 1 -18 -18Z`} fill={c} /><path d={`M0 ${H * 0.3 + 18} a18 18 0 0 1 18 -18 H${W * 0.3} l26 34 H${W - 18} a18 18 0 0 1 18 18 V${H - 18} a18 18 0 0 1 -18 18 H18 a18 18 0 0 1 -18 -18Z`} fill={TOI} opacity={0.2} /></svg><div style={{ position: "absolute", left: (W - P) / 2, top: H * 0.05, width: P, height: P }}><Person size={P} look="long" shirt={AOL} mood={mood} /><DoiMu size={P} mu={mu} doi={doi} /></div>
  <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M0 ${H * 0.62} H${W} V${H - 18} a18 18 0 0 1 -18 18 H18 a18 18 0 0 1 -18 -18Z`} fill={c} /><path d={`M0 ${H - 34} H${W} V${H - 18} a18 18 0 0 1 -18 18 H18 a18 18 0 0 1 -18 -18Z`} fill={TOI} opacity={0.14} /><path d={`M14 ${H * 0.62 + 7} H${W - 14}`} stroke="#fff" strokeWidth={6} opacity={0.5} />{cuc !== 0 && <><rect x={cuc > 0 ? W - 44 : 0} y={H * 0.4} width={44} height={H * 0.6} rx={8} fill={cuc > 0 ? "#DC2626" : "#2563EB"} /><rect x={cuc > 0 ? W - 44 : 0} y={H * 0.4} width={44} height={46} rx={8} fill="#E2E8F0" /><rect x={cuc > 0 ? W - 44 : 0} y={H - 46} width={44} height={46} rx={8} fill="#E2E8F0" /></>}</svg>
  <div style={{ position: "absolute", left: cuc < 0 ? 56 : 14, right: cuc > 0 ? 56 : 14, top: H * 0.66, textAlign: "center", ...TO(size), whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{so}{ten && <div style={{ ...TO(size * 0.86, "#92400E") }}>{ten}</div>}</div></div>; };
const DaiSo: React.FC<{ w?: number; h?: number; c?: string; children: React.ReactNode }> = ({ w: W = 560, h: H = 122, c = "#fff", children }) => <div style={{ width: W, height: H, borderRadius: 16, background: c, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.1), 0 10px 18px -8px rgba(28,16,8,.35)", textAlign: "center", ...TO(74), lineHeight: `${H - 14}px`, whiteSpace: "pre", letterSpacing: "-.02em" }}>{children}</div>;
const Sai: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => <span style={{ background: `color-mix(in srgb, #FCA5A5 ${k * 100}%, transparent)`, color: `color-mix(in srgb, ${DO} ${k * 100}%, ${C.ink})`, borderRadius: 8 }}>{children}</span>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t7 = s(b, 7), t8 = s(b, 8), t10 = s(b, 10), t11 = s(b, 11), aS = w(b, 2, "số"), aE = w(b, 2, "email");
  const nga = muot(f, t3 + 4, t3 + 18, 0, 1), goi = w(b, 4, "văn"), mot = w(b, 7, "một"), dinh = w(b, 8, "tự"), hut = Math.pow(Math.min(1, Math.max(0, (f - t8 - 8) / (dinh + 6 - t8 - 8))), 2.4), D0 = 250, X = D0 * (1 - hut), run = f > dinh + 6 ? Math.sin((f - dinh) / 1.5) * nay(f, dinh + 6, 14) * 9 : 0;
  const buc = (x: number, y: number, W: number, n: string, c: string) => <div style={{ position: "absolute", left: x, top: y, width: W, height: DAT0 - y, background: c, boxShadow: "inset 0 18px 0 rgba(255,255,255,.35), inset -22px 0 0 rgba(28,16,8,.12)", borderRadius: "10px 10px 0 0", textAlign: "center", ...TO(120, "#fff"), paddingTop: 28, boxSizing: "border-box" }}>{n}</div>;
  const kd = ti(f, w(b, 6, "dấu") - 3), kc = ti(f, w(b, 6, "cộng") - 3), kk = ti(f, w(b, 6, "số") - 3);
  const KIEU: [React.ReactNode, number][] = [[<>0901<Sai k={kd}> </Sai>xxx<Sai k={kd}> </Sai>567</>, t5 + 3], [<><Sai k={kc}>+84</Sai>901xxx567</>, t5 + 6], [<><Sai k={kk}>0</Sai>901xxx567</>, t5 + 9]];
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Gộp lại, <Acc>ba bước</Acc></>} steps={[[t3, <>Đừng <Acc c={DO}>dùng tên</Acc></>], [t1, <>1. Chọn thứ để <Acc>nhận người</Acc></>]]} />
        <Ng at={0} x={104} size={420} shirt={C.acc} look="glasses" mood="neutral" moc={[[aS, "happy"], [t3, "worried"], [t3 + 40, "neutral"]]} />
        <Pop at={0} kieu="xoay" style={{ left: 0, top: 0, width: 1920, height: 850 }}>{buc(620, 566, 380, "1", C.acc)}{buc(1000, 672, 380, "2", "#A78BFA")}</Pop>
        {/* điện thoại, thư, thẻ tên đứng sẵn dưới đất rồi nhảy lên bục */}
        <Nem at={aS - 3} d={14} x0={1200} y0={532} x1={724} y1={262} cong={90} xoay={14} z={3}><DienThoai w={190} /></Nem>
        <Nem at={aE - 3} d={14} x0={1210} y0={640} x1={1062} y1={494} cong={30} xoay={-6} z={3}><PhongBi w={262} /></Nem>
        <Khi tu={aS + 8}><div style={{ position: "absolute", left: 936, top: 330, ...TO(64, C.accInk) }}>số điện thoại</div></Khi><Khi tu={aE + 8}><div style={{ position: "absolute", left: 1110, top: 418, ...TO(64, "#B45309") }}>email</div></Khi>
        <Pop at={t1 + 4} kieu="xoay" style={{ left: 1490, top: DAT0 - 230 }}><div style={{ transform: `translate(${nga * 24}px, ${nga * 34}px) rotate(${nga * 14}deg)`, transformOrigin: "100% 100%", filter: `grayscale(${nga * 0.7})` }}><TheTen w={300} /></div></Pop>
        <Dau at={t3 + 14} x={1450} y={446} size={66} goc={-8}>ĐỪNG</Dau>
      </Phase>
      {/* gọi một tiếng, cả đám giơ tay */}
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Gọi tên, <Acc c={DO}>ai cũng "có"</Acc></>} />
        {Array.from({ length: 9 }, (_, i) => { const sau = i < 5, x = sau ? 610 + i * 222 : 680 + (i - 5) * 262, z = sau ? 270 : 330; return <Ng key={i} at={t4 + (i % 5) * 1.5} x={x} y={sau ? 366 : DAT0 - 330} z={sau ? 1 : 2} size={z} shirt={[SKY, EMERALD, AMBER, ROSE, SLATE, "#7C3AED", "#0D9488", "#EA580C", "#2563EB"][i]} look={(["short", "glasses", "curly", "short", "curly", "curly", "short", "glasses", "short"] as const)[i]} mood="neutral" moc={[[goi + 10 + i * 2, "happy"]]} raise={nhac(f, goi + 8 + i * 2)} />; })}
        {[0, 1, 2, 3].map((i) => <Khi key={i} tu={t4 + 5 + i * 2} style={{ position: "absolute", left: 0, top: 0, zIndex: 3 }}><Bang0 x={742 + i * 262} y={744} w={206} size={54} c="#E11D48">Hùng</Bang0></Khi>)}
        <Ng at={t4} x={104} size={420} z={3} shirt={C.acc} look="glasses" mood="happy" moc={[[goi + 16, "blank"]]} />
        <Bong at={goi - 6} x={112} y={248} size={58} duoi="trai">Anh Hùng ơi!</Bong>
        <Note top={862}>tên minh hoạ</Note>
      </Phase>
      {/* máy cán: ba kiểu viết vào, một kiểu ra */}
      <Phase from={t5} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>2. Viết lại <Acc>cùng một kiểu</Acc></>} steps={[[mot - 2, <>Ba kiểu viết, <Acc c="#047857">một số máy</Acc></>]]} />
        <Pop at={t5} kieu="xoay" style={{ left: 100, top: 250 }}><svg width={680} height={586} style={{ display: "block" }}><rect x={6} y={0} width={20} height={586} fill="#64748B" />{[150, 336, 522].map((y) => <g key={y}><rect x={0} y={y} width={680} height={24} rx={8} fill="#94A3B8" /><rect x={0} y={y + 14} width={680} height={10} rx={5} fill={TOI} opacity={0.2} /></g>)}</svg></Pop>
        {KIEU.map(([n, a], i) => { const v = Math.pow(Math.min(1, Math.max(0, (f - t7 - i * 8) / 15)), 1.6); return f < a ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, a, 6) * (v >= 1 ? 0 : 1), transform: `translate(${140 - (1 - swing(f, a, 13, 120)) * 60 + v * 690}px, ${278 + i * 186}px)` }}><DaiSo>{n}</DaiSo></div>; })}
        <Pop at={t5} kieu="xoay" style={{ left: 760, top: 240, zIndex: 3 }}><svg width={430} height={596} style={{ display: "block", overflow: "visible" }}><rect x={0} y={0} width={430} height={596} rx={36} fill={C.acc} /><path d="M330 0 H394 a36 36 0 0 1 36 36 V560 a36 36 0 0 1 -36 36 H330Z" fill={TOI} opacity={0.16} /><path d="M40 22 H300" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} />{[0, 1, 2].map((i) => <rect key={i} x={0} y={28 + i * 186} width={26} height={140} rx={8} fill="#14121F" />)}<rect x={404} y={318} width={26} height={150} rx={8} fill="#14121F" />{[172, 342].map((y, i) => <g key={y} transform={`rotate(${(f > t7 && f < mot + 30 ? (f - t7) * 14 : f < t7 ? 0 : (mot + 30 - t7) * 14) * (i ? -1 : 1)} 215 ${y})`}><circle cx={215} cy={y} r={92} fill="#E2E8F0" /><circle cx={215} cy={y} r={68} fill="#94A3B8" />{[0, 60, 120].map((g) => <rect key={g} x={207} y={y - 84} width={16} height={168} rx={8} fill="#E2E8F0" transform={`rotate(${g} 215 ${y})`} />)}<circle cx={215} cy={y} r={20} fill="#475569" /></g>)}<rect x={48} y={466} width={334} height={92} rx={18} fill="#14121F" /><text x={215} y={530} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#FDE68A">viết lại</text></svg></Pop>
        <Ng at={t5 + 2} x={1330} y={350} size={350} shirt={AMBER} look="short" mood="neutral" moc={[[mot, "happy"]]} />
        <Pop at={t5} kieu="xoay" style={{ left: 1188, top: 700, zIndex: 2 }}><svg width={632} height={136} style={{ display: "block" }}><rect x={0} y={0} width={632} height={34} rx={10} fill="#B7793C" /><rect x={0} y={20} width={632} height={14} rx={7} fill={TOI} opacity={0.2} /><rect x={40} y={34} width={26} height={102} fill="#8A5A34" /><rect x={566} y={34} width={26} height={102} fill="#8A5A34" /></svg></Pop>
        {[0, 1, 2].map((i) => { const a = mot - 10 + i * 8, v = 1 - Math.pow(1 - Math.min(1, Math.max(0, (f - a) / 15)), 2); return f < a ? null : <div key={i} style={{ position: "absolute", left: 1190, top: 560, width: 640, height: 150, overflow: "hidden", zIndex: 2 }}><div style={{ transform: `translate(${-560 + v * 596}px, ${16 - i * 0}px)` }}><DaiSo c="#D1FAE5"><span style={{ color: "#065F46" }}>0901xxx567</span></DaiSo></div></div>; })}
        <Note top={862}>số đã che bớt</Note>
      </Phase>
      {/* hai hồ sơ hút nhau như nam châm */}
      <Phase from={t8} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Cùng số, <Acc>tự dính vô nhau</Acc></>} steps={[[s(b, 9), <>Khỏi <Acc c="#047857">đoán</Acc></>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t8 + 6) * (1 - ti(f, dinh)) }}>{[0, 1, 2].map((i) => <path key={i} d={`M${960 - X} ${560 + i * 100} Q960 ${540 + i * 100 - (1 - i) * 60} ${960 + X} ${560 + i * 100}`} fill="none" stroke={AMBER} strokeWidth={10} strokeLinecap="round" strokeDasharray="26 26" strokeDashoffset={-f * 3} opacity={0.75} />)}</svg>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${-X + run}px)` }}><Pop at={t8} kieu="xoay" style={{ left: 390, top: 256 }}><HoSo w={570} h={580} mu={0} so="0901xxx567" ten="Shopee" cuc={1} doi={[[dinh + 16, -1]]} /></Pop></div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${X - run}px)` }}><Pop at={t8 + 2} kieu="xoay" style={{ left: 960, top: 256 }}><HoSo w={570} h={580} mu={4} so="0901xxx567" ten="Web" cuc={-1} doi={[[dinh + 16, -1]]} /></Pop></div>
        {f >= dinh + 5 && <svg width={600} height={600} style={{ position: "absolute", left: 660, top: 226, zIndex: 4, opacity: muot(f, dinh + 8, dinh + 24, 1, 0) }}>{Array.from({ length: 8 }, (_, i) => { const a = (-0.95 + i * 0.27) * Math.PI * 0.55 - 0.72, r = 60 + muot(f, dinh + 5, dinh + 20, 0, 90); return <path key={i} d={`M${300 + Math.cos(a) * r} ${210 + Math.sin(a) * r} L${300 + Math.cos(a) * (r + 46)} ${210 + Math.sin(a) * (r + 46)}`} stroke={AMBER} strokeWidth={14} strokeLinecap="round" />; })}</svg>}
        <Pop at={s(b, 9)} style={{ left: 890, top: 300, zIndex: 5 }}><Tich size={140} /></Pop>
        <Note top={862}>số đã che bớt</Note>
      </Phase>
      {/* cặp không chắc: cho vào khay, người ngồi coi */}
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={84} base={<>3. Giống giống, <Acc c="#B45309">không chắc</Acc></>} steps={[[t11, <>Để riêng, <Acc>cho người coi</Acc></>]]} />
        {[0, 1].map((i) => { const u = Math.min(1, Math.max(0, (f - t11 - i * 5) / 16)), nhay = Math.sin(u * Math.PI) * 18; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 1, transform: `translateY(${-nhay - 80 * u}px)` }}><Pop at={t10 + i * 4} kieu="xoay" style={{ left: 826 + i * 500, top: 330 }}><HoSo w={440} h={506} mu={i ? 2 : 0} so={i ? "0912xxx884" : "0901xxx567"} ten={i ? "Lan N." : "Lan"} size={56} mood="neutral" /></Pop></div>; })}
        <Pop at={w(b, 10, "không") - 4} style={{ left: 1248, top: 300, zIndex: 3, width: 96, textAlign: "center", ...TO(190, "#D97706"), lineHeight: "190px" }}><div style={{ transform: `rotate(${Math.sin(f / 7) * 8}deg)` }}>?</div></Pop>
        {f >= t11 - 4 && <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, opacity: ti(f, t11 - 4, 6), transform: `translateX(${900 * (1 - muot(f, t11 - 4, t11 + 10, 0, 1))}px)` }}><svg width={1100} height={126} style={{ position: "absolute", left: 780, top: 712, overflow: "visible" }}><path d="M0 0 H1034 L1006 110 a16 16 0 0 1 -16 14 H44 a16 16 0 0 1 -16 -14Z" fill="#475569" /><path d="M20 84 H1012 L1006 110 a16 16 0 0 1 -16 14 H44 a16 16 0 0 1 -16 -14Z" fill={TOI} opacity={0.22} /><rect x={-6} y={-8} width={1046} height={22} rx={11} fill="#94A3B8" /><text x={517} y={84} textAnchor="middle" style={{ font: `800 64px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">chờ người coi</text></svg></div>}
        <Ng at={t10} x={104} size={440} shirt={C.acc} look="glasses" mood="neutral" moc={[[w(b, 11, "cho"), "happy"]]} chi={nhac(f, w(b, 11, "cho"))} />
        <Note top={862}>tên minh hoạ, số đã che bớt</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Gộp nhầm đau hơn gộp sót ---------- */
const BongBay: React.FC<{ size: number; phong: number; chu: React.ReactNode }> = ({ size, phong, chu }) => { const f = useCurrentFrame(); return <div style={{ position: "relative", width: size, height: size * 1.25, transform: `rotate(${Math.sin(f / 17) * 3}deg)`, transformOrigin: "50% 100%" }}><svg width={size} height={size * 1.25} viewBox="0 0 200 250" style={{ position: "absolute", overflow: "visible" }}><path d="M100 194 Q92 220 100 250" stroke="#78716C" strokeWidth={5} fill="none" /><g transform={`translate(100 190) scale(${phong}) translate(-100 -190)`}><path d="M88 196 L100 180 L112 196Z" fill="#0369A1" /><ellipse cx={100} cy={98} rx={76} ry={90} fill={SKY} /><path d="M128 14 A76 90 0 0 1 60 178 Q148 160 128 14Z" fill={TOI} opacity={0.13} /><path d="M46 88 Q48 46 76 30" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.6} /></g></svg><div style={{ position: "absolute", left: 0, right: 0, top: size * 0.3, textAlign: "center", ...TO(size * 0.19, "#fff") }}>{chu}</div></div>; };
const TaNang: React.FC<{ size: number }> = ({ size }) => <svg width={size} height={size} viewBox="0 0 220 220" style={{ display: "block", overflow: "visible" }}><path d="M70 84 V56 Q70 18 110 18 Q150 18 150 56 V84" fill="none" stroke="#475569" strokeWidth={26} /><path d="M50 74 H170 Q210 110 204 170 Q200 220 160 220 H60 Q20 220 16 170 Q10 110 50 74Z" fill="#DC2626" /><path d="M170 74 Q210 110 204 170 Q200 220 160 220 H60 Q34 220 22 196 Q150 206 156 74Z" fill={TOI} opacity={0.18} /><path d="M40 118 Q46 96 62 90" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.5} /><text x={110} y={140} textAnchor="middle" style={{ font: `800 44px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">gộp</text><text x={110} y={186} textAnchor="middle" style={{ font: `800 44px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">nhầm</text></svg>;
const Nha: React.FC<{ w: number; sang?: number }> = ({ w: W, sang = 0 }) => <svg width={W} height={590} viewBox={`0 0 ${W} 590`} style={{ display: "block", overflow: "visible" }}><rect x={W - 220} y={36} width={74} height={130} fill="#9A3412" /><rect x={40} y={176} width={W - 80} height={414} fill="#FFEDD5" /><rect x={40} y={176} width={W - 80} height={30} fill={TOI} opacity={0.12} /><path d={`M${W / 2} 0 L${W} 190 H0Z`} fill="#DC2626" /><path d={`M${W / 2} 0 L${W} 190 H${W * 0.62}Z`} fill={TOI} opacity={0.14} /><path d={`M${W * 0.12} 160 L${W / 2 - 16} 24`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /><path d={`M${W / 2} 0 L${W} 190 H0Z M40 190 H${W - 40} V590 H40Z`} fill="none" stroke={C.acc} strokeWidth={16} strokeLinejoin="round" opacity={sang} /></svg>;
const SoTron: React.FC<{ size?: number; c?: string; children: React.ReactNode }> = ({ size = 104, c = C.acc, children }) => <div style={{ width: size, height: size, borderRadius: size, background: c, boxShadow: "inset 0 -10px 0 rgba(28,16,8,.18)", textAlign: "center", ...TO(size * 0.6, "#fff"), lineHeight: `${size - 6}px` }}>{children}</div>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t8 = s(b, 8), t9 = s(b, 9), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13);
  const dau = w(b, 1, "đau"), goc = -4 + 16.2 * Math.min(1, swing(f, dau - 4, 14, 70)) - (f > dau + 4 ? nay(f, dau + 4, 8) * 0.8 * ti(f, dau + 4, 4) : 0), phong = 0.86 + 0.24 * muot(f, w(b, 2, "phồng"), w(b, 2, "phồng") + 14, 0, 1) - 0.24 * muot(f, t3 + 4, t3 + 24, 0, 1);
  const lan = w(b, 4, "lẫn"), qx = f < lan ? 0 : Math.min(1, (f - lan) / 14), xoay = f < lan ? 0 : (f - lan) * 0.24, tron = muot(f, lan + 6, t5 + 6, 0, 1);
  const ng = w(b, 7, "người"), nha = w(b, 7, "nhà") - 8, gat = f < nha ? muot(f, ng - 4, ng + 6, 0, 1) : f < t8 ? muot(f, nha, nha + 9, 1, -1) : muot(f, t8 + 4, t8 + 15, -1, 1), sN = Math.max(0, gat), sH = Math.max(0, -gat);
  const con = w(b, 10, "còn"), dem = Math.round(muot(f, con, con + 22, 1000, 600) / 10) * 10, cu = [3, 8, 12, 17, 21, 26, 30, 34, 39, 43, 47, 5, 14, 19, 28, 32, 36, 41, 45, 49];
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Sao không <Acc>gộp hết cho lẹ?</Acc></>} />
        <Ng at={0} x={130} size={440} shirt={C.acc} look="glasses" mood="happy" raise={nhac(f, 14)} />
        <Pop at={0} kieu="xoay" style={{ left: 700, top: DAT0 - 380 }}><div style={{ position: "relative", width: 460, height: 380 }}><svg width={460} height={380} style={{ position: "absolute", overflow: "visible" }}><ellipse cx={230} cy={150 + 16 * Math.sin(Math.min(1, Math.max(0, (f - 40) / 12)) * Math.PI)} rx={150} ry={56} fill="#991B1B" /><ellipse cx={230} cy={112 + 26 * Math.sin(Math.min(1, Math.max(0, (f - 40) / 12)) * Math.PI)} rx={150} ry={56} fill="#EF4444" /><path d="M120 104 Q160 72 240 70" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.45} /><path d="M30 186 Q30 150 80 146 H380 Q430 150 430 186 V380 H30Z" fill="#475569" /><path d="M430 186 V380 H350 V146 H380 Q430 150 430 186Z" fill={TOI} opacity={0.2} /></svg><div style={{ position: "absolute", left: 30, width: 400, top: 214, textAlign: "center", ...TO(92, "#fff") }}>gộp hết</div></div></Pop>
        {[0, 1, 2].map((i) => <Pop key={i} at={3 + i * 3} kieu="moc" style={{ left: 1200 + i * 150, top: DAT0 - 330, zIndex: i }}><div style={{ position: "relative", width: 330, height: 330 }}><Person size={330} look={(["bun", "bob", "short"] as const)[i]} shirt={[AMBER, SKY, EMERALD][i]} mood="neutral" /><DoiMu size={330} mu={i + 1} /></div></Pop>)}
      </Phase>
      <Phase from={t1} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={84} base={<>Gộp nhầm <Acc c={DO}>đau hơn</Acc> gộp sót</>} steps={[[t3, <>Gộp sót: <Acc c="#047857">mai gộp tiếp</Acc></>], [t2, <>Gộp sót: <Acc>phồng lên chút</Acc></>]]} />
        {/* bập bênh */}
        <Pop at={t1} kieu="xoay" style={{ left: 0, top: 0, width: 1920, height: 850 }}><svg width={1920} height={850} style={{ position: "absolute", overflow: "visible" }}><path d="M960 676 L1050 836 H870Z" fill="#64748B" /><path d="M960 676 L1050 836 H980Z" fill={TOI} opacity={0.18} /></svg>
          <div style={{ position: "absolute", left: 960, top: 680, transform: `rotate(${goc}deg)` }}><div style={{ position: "absolute", left: -640, top: -18, width: 1280, height: 36, borderRadius: 18, background: "#B7793C", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.2)" }} /><div style={{ position: "absolute", left: -600, top: -18 - 300, transform: `rotate(${-goc}deg)`, transformOrigin: "50% 100%" }}><BongBay size={240} phong={phong} chu={<>gộp<br />sót</>} /></div><div style={{ position: "absolute", left: 330, top: -18 - 260 }}><TaNang size={260} /></div></div></Pop>
      </Phase>
      {/* máy xay: đơn hai người trộn làm một */}
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Gộp nhầm: <Acc c={DO}>đơn trộn vô nhau</Acc></>} steps={[[t5, <>Không giữ bản gốc, <Acc c={DO}>khỏi gỡ</Acc></>]]} />
        <Ng at={t4} x={110} size={440} shirt={AMBER} look="bun" mood="happy" moc={[[lan, "worried"], [t5 + 20, "sick"]]} /><Ng at={t4 + 2} x={1370} size={440} shirt={SKY} look="bob" mood="happy" moc={[[lan + 4, "worried"], [t5 + 24, "sick"]]} />
        <Pop at={t4} kieu="xoay" style={{ left: 740, top: 270 }}><svg width={440} height={566} style={{ display: "block", overflow: "visible" }}><path d="M30 0 H410 L370 390 H70Z" fill="#E0F2FE" /><path d="M44 130 H396 L370 390 H70Z" fill="#C2A27A" opacity={tron * 0.9} /></svg></Pop>
        {f < t6 && Array.from({ length: 8 }, (_, i) => { const tr = i % 2 === 0, a = t4 + 14 + i * 5, u = Math.min(1, Math.max(0, (f - a) / 15)), k = Math.floor(i / 2), ex = 846 + (i % 4) * 58 - (k > 1 ? -10 : 10), ey = 566 - k * 62 + (tr ? 0 : 10), sx = tr ? 430 : 1400, x = sx + (ex - sx) * u, y = 560 + (ey - 560) * u - Math.sin(u * Math.PI) * 232, r = 116 - k * 10, vx = 960 - 40 + Math.cos(xoay + i * 0.785) * r, vy = 470 + Math.sin(xoay * 1.3 + i * 1.6) * 88; return f < a ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, a, 4), transform: `translate(${x + (vx - x) * qx}px, ${y + (vy - y) * qx}px) rotate(${u * (tr ? 200 : -200) + xoay * 40}deg)` }}><svg width={84} height={84} viewBox="0 0 84 84"><rect width={84} height={84} rx={12} fill={tr ? "#F59E0B" : "#0EA5E9"} /><rect x={32} width={20} height={84} fill="#fff" opacity={0.6} /><path d="M0 60 H84 V72 a12 12 0 0 1 -12 12 H12 a12 12 0 0 1 -12 -12Z" fill={TOI} opacity={0.18} /></svg></div>; })}
        <Pop at={t4} kieu="xoay" style={{ left: 740, top: 270, zIndex: 2 }}><svg width={440} height={566} style={{ display: "block", overflow: "visible" }}><path d="M30 0 H410 L370 390 H70Z" fill="#7DD3FC" opacity={0.22} /><path d="M30 0 H410 L370 390 H70Z" fill="none" stroke="#7FB4D6" strokeWidth={9} strokeLinejoin="round" /><path d="M72 30 L104 340" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} /><path d="M404 70 Q474 80 466 170 Q460 250 388 260" fill="none" stroke="#7FB4D6" strokeWidth={20} strokeLinecap="round" /><path d="M66 384 H374 L410 566 H30Z" fill="#475569" /><path d="M300 384 H374 L410 566 H320Z" fill={TOI} opacity={0.2} /><g transform={`rotate(${qx * 90} 220 476)`}><circle cx={220} cy={476} r={48} fill="#E2E8F0" /><rect x={212} y={434} width={16} height={50} rx={8} fill="#E11D48" /></g></svg></Pop>
        <Dau at={t5 + 26} x={790} y={430} size={78} goc={-9}>KHỎI GỠ</Dau>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* hai vợ chồng một số máy: đếm người hay đếm nhà */}
      <Phase from={t6} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Hai vợ chồng, <Acc>một số máy</Acc></>} steps={[[t8, <>Chốt một cách, <Acc>rồi ghi lại</Acc></>], [ng - 8, <>Đếm người, <Acc>hay đếm nhà?</Acc></>]]} />
        <Pop at={t6} kieu="xoay" style={{ left: 100, top: 246 }}><Nha w={960} sang={sH} /></Pop>
        <ChiLan at={t6} x={190} y={DAT0 - 360} size={360} mood="happy" /><Ng at={t6 + 3} x={610} size={360} shirt={SKY} look="short" mood="happy" />
        <Pop at={w(b, 6, "chung") - 4} kieu="treo" style={{ left: 508, top: 580, zIndex: 3 }}><DienThoai w={146} /></Pop>
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: [420, 666][i], top: 440, zIndex: 4, opacity: sN, transform: `scale(${0.7 + 0.3 * sN})` }}><SoTron size={92}>{i + 1}</SoTron></div>)}
        <div style={{ position: "absolute", left: 520, top: 296, zIndex: 4, opacity: sH, transform: `scale(${0.7 + 0.3 * sH})` }}><SoTron size={120}>1</SoTron></div>
        {/* cần gạt hai nấc */}
        <Pop at={t6 + 4} kieu="xoay" style={{ left: 1130, top: 256 }}><div style={{ position: "relative", width: 690, height: 580 }}><svg width={690} height={580} style={{ position: "absolute", overflow: "visible" }}><rect x={0} y={0} width={690} height={580} rx={36} fill="#475569" /><path d="M0 530 H690 V544 a36 36 0 0 1 -36 36 H36 a36 36 0 0 1 -36 -36Z" fill={TOI} opacity={0.25} /><path d="M40 20 H600" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.25} /><rect x={64} y={64} width={92} height={440} rx={46} fill="#14121F" /><g transform={`translate(0 ${-gat * 146})`}><rect x={90} y={264} width={150} height={40} rx={14} fill="#CBD5E1" /><circle cx={110} cy={284} r={62} fill="#EF4444" /><path d="M110 222 A62 62 0 0 1 110 346 A80 80 0 0 0 110 222Z" fill={TOI} opacity={0.18} /><circle cx={90} cy={262} r={14} fill="#fff" opacity={0.5} /></g></svg>
          {([["đếm người", "2", sN], ["đếm nhà", "1", sH]] as [string, string, number][]).map(([n, v, k], i) => <div key={n} style={{ position: "absolute", left: 264, top: 54 + i * 240, width: 390, height: 220, borderRadius: 28, background: `color-mix(in srgb, ${C.acc} ${k * 100}%, #64748B)`, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.2)", textAlign: "center" }}><div style={{ ...TO(60, "#fff"), paddingTop: 12 }}>{n}</div><div style={{ ...TO(112, k > 0.5 ? "#FDE68A" : "#CBD5E1"), lineHeight: "118px" }}>{v}</div></div>)}</div></Pop>
        <Pop at={w(b, 8, "ghi") - 3} kieu="treo" style={{ left: 1388, top: 545, zIndex: 5 }}><div style={{ width: 404, height: 232, background: "#FEF3C7", transform: "rotate(-2deg)", boxShadow: "0 14px 22px -10px rgba(28,16,8,.5)", textAlign: "center", ...TO(70), paddingTop: 30, boxSizing: "border-box" }}>đã ghi:<br /><Acc>đếm người</Acc></div></Pop>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      {/* đếm lại: đám đông gọn bớt, 3 tỷ chia cho đúng người */}
      <Phase from={t9} to={t12 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Gộp xong, <Acc>đếm lại</Acc></>} steps={[[t11, <>Mỗi người <Acc c="#047857">5 triệu</Acc>, không phải 3</>], [con - 2, <>1.000 hồ sơ, <Acc>600 người</Acc></>]]} />
        <Pop at={t9} kieu="moc" style={{ left: 104, top: DAT0 - 395 }}><DamDuoi n={50} cot={10} o={79} mau={(i) => (cu.includes(i) ? "#C4B5FD" : C.acc)} an={(i) => { const k = cu.indexOf(i); return k < 0 ? 0 : ti(f, con + k * 0.9, 10); }} /></Pop>
        <div style={{ position: "absolute", left: 104, top: 250, width: 790, textAlign: "center", ...TO(150, dem < 800 ? C.acc : "#8B7FB8"), fontVariantNumeric: "tabular-nums", opacity: ti(f, t9 + 4) }}>{dem >= 1000 ? "1.000" : dem}</div>
        <Ng at={t9 + 2} x={900} size={350} shirt={C.acc} look="glasses" mood="neutral" moc={[[con + 8, "happy"]]} />
        <Khi den={t11 - 1}><Pop at={t9 + 4} kieu="moc" style={{ left: 1330, top: DAT0 - 424 }}><Tui size={430} chu="3 tỷ" /></Pop></Khi>
        {([[5, 1270, t11 + 4, "#22A565", "#047857"], [3, 1560, w(b, 11, "không"), "#A8B5AC", "#78716C"]] as [number, number, number, string, string][]).map(([v, x, a, c, m]) => { const k = muot(f, a, a + 16, 0, 1); return <React.Fragment key={v}><div style={{ position: "absolute", left: x, top: DAT0 - v * 88, width: 240, height: v * 88, clipPath: `inset(${(1 - k) * 100}% 0 0 0)` }}><Chong w={240} h={v * 88} lop={88} c={c} /></div><div style={{ position: "absolute", left: x - 30, width: 300, top: DAT0 - v * 88 * k - 124, textAlign: "center", ...TO(104, m), opacity: ti(f, a) }}>{v}<span style={{ fontSize: 54 }}> triệu</span></div></React.Fragment>; })}
        <Pop at={w(b, 11, "ba") - 2} style={{ left: 1610, top: 640, zIndex: 3 }}><svg width={140} height={140} viewBox="0 0 76 76"><circle cx={38} cy={38} r={36} fill={DO} /><path d="M25 25 L51 51 M51 25 L25 51" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></svg></Pop>
        <Note top={862}>số minh hoạ · mỗi hình là 20 hồ sơ · mỗi cọc là 1 triệu</Note>
      </Phase>
      {/* quý trước cũng phải đếm lại */}
      <Phase from={t12}>
        <Dat y={DAT0} />
        <Dau0 at={t12} size={84} base={<>Quý trước <Acc>cũng đếm lại</Acc></>} steps={[[t13, <>Rồi mới biết <Acc>có tăng thật không</Acc></>]]} />
        {([["quý trước", 800, 0, 150], ["quý này", 1000, 600, 560]] as [string, number, number, number][]).map(([n, a, r, x], i) => { const k = muot(f, t12 + i * 4, t12 + 14 + i * 4, 0, 1), q = i ? muot(f, t12 + 24, t12 + 40, 0, 1) : ti(f, t12 + 30); return <React.Fragment key={n}><div style={{ position: "absolute", left: x, top: DAT0 - a * 0.5, width: 330, height: a * 0.5, borderRadius: "16px 16px 0 0", background: "#DDD6FE", clipPath: `inset(${(1 - k) * 100}% 0 0 0)`, boxShadow: "inset -26px 0 0 rgba(28,16,8,.07)" }} />
          {i === 1 ? <div style={{ position: "absolute", left: x, top: DAT0 - r * 0.5, width: 330, height: r * 0.5, background: C.acc, boxShadow: "inset -26px 0 0 rgba(28,16,8,.16), inset 0 12px 0 rgba(255,255,255,.25)", clipPath: `inset(${(1 - q) * 100}% 0 0 0)`, textAlign: "center", ...TO(130, "#fff"), paddingTop: 40, boxSizing: "border-box" }}>600</div> : <div style={{ position: "absolute", left: x + 20, top: DAT0 - 330, width: 290, textAlign: "center", ...TO(210, DO), lineHeight: "230px", opacity: q, transform: `rotate(${Math.sin(f / 9) * 5}deg)` }}>?</div>}
          <div style={{ position: "absolute", left: x, width: 330, top: DAT0 - a * 0.5 - 84, textAlign: "center", ...TO(76, "#8B7FB8"), opacity: ti(f, t12 + 6 + i * 4) }}>{i ? "1.000" : "800"}</div><Khi tu={t12 + 4 + i * 4}><Bang0 x={x + 25} y={752} w={280} size={52}>{n}</Bang0></Khi></React.Fragment>; })}
        <Ng at={t12 + 2} x={960} size={430} shirt={C.acc} look="glasses" mood="neutral" moc={[[t13 + 4, "blank"], [w(b, 13, "thật"), "happy"]]} />
        <Pop at={t12 + 4} kieu="xoay" style={{ left: 1430, top: 236 }}><MayDem w={390} so={<span><Swap at={t12} base="…" steps={[[t13, "?"]]} /></span>} nhin={-0.95} mau="#FDE68A" /></Pop>
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t4 = s(b, 4), t6 = s(b, 6);
  const R = [["Shopee", "0901 xxx 567", "0901xxx567"], ["Web", "+84901xxx567", "0901xxx567"], ["TikTok", "0987 xxx 210", "0987xxx210"], ["Quầy", "0912.xxx.884", "0912xxx884"]];
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 260, top: 110, width: 1400 }}><AppWindow title="Data Model · Khách hàng"><div style={{ padding: 34 }}>{[["kênh", "số điện thoại", "số đã viết lại"], ...R].map((r, i) => <div key={i} style={{ display: "flex", height: i ? 108 : 72, alignItems: "center", borderTop: i > 1 ? `1px solid ${C.line}` : undefined, background: i ? undefined : "#F5F5F4", borderRadius: i ? 0 : 14, font: `${i ? 700 : 600} ${i ? 46 : 34}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: [310, 510, 510][k], paddingLeft: 32, boxSizing: "border-box" }}>{k === 2 ? <Pop at={w(b, 0, "số") + i * 6} style={{ position: "relative", display: "inline-block", color: i ? C.acc : undefined }}>{v}</Pop> : v}</span>)}</div>)}</div></AppWindow></Pop><Note left={260} top={760}>màn hình minh hoạ, số đã che</Note></Phase>
      <Phase from={t1} to={t4 - 2}><Mid at={t1} top={110} size={54}><Swap at={t1} base={<>Khai rõ: <Acc>đếm khách</Acc> là gì</>} steps={[[s(b, 2), <>Khai <Acc>một lần</Acc></>]]} /></Mid><Pop at={t1 + 4} style={{ left: 330, top: 220, width: 1260 }}><Card style={{ height: 210, padding: "30px 48px", boxSizing: "border-box", outline: `6px solid ${C.acc}` }}><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>Số khách</div><div style={{ font: `800 58px/1.5 ${DISPLAY}`, letterSpacing: "-.03em" }}>đếm các <Acc>số đã viết lại</Acc> khác nhau</div></Card></Pop>{[SKY, ROSE, AMBER].map((c, i) => <Pop key={c} at={s(b, 3) + i * 7} style={{ left: 400 + i * 400, top: 490, width: 320, textAlign: "center" }}><Person size={200} shirt={c} mood="happy" /><div style={{ font: `800 84px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>600</div></Pop>)}<Note left={330} top={835}>số minh hoạ</Note></Phase>
      <Phase from={t4} to={t6 - 2}><Mid at={t4} top={110} size={54}><Swap at={t4} base={<>Gộp đúng <Acc>theo cột bạn khai</Acc></>} steps={[[s(b, 5), <>Hai số khác hẳn: <Acc c={C.bad}>nó không tự biết</Acc></>]]} /></Mid>{([["0901xxx567", "0901xxx567", "gộp", C.ok, t4 + 6], ["0901xxx567", "0987xxx210", "hai khách", C.bad, s(b, 5)]] as [string, string, string, string, number][]).map(([x, y, r, c, at], i) => <Pop key={r} at={at} style={{ left: 230, top: 240 + i * 255, width: 1460 }}><Card style={{ height: 230, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 50px", boxSizing: "border-box" }}><Lan size={150} k={0} mood="neutral" /><span style={{ font: `700 48px ${FONT}` }}>{x}</span><span style={{ font: `800 70px ${DISPLAY}`, color: c }}>{i ? "≠" : "="}</span><span style={{ font: `700 48px ${FONT}` }}>{y}</span><Lan size={150} k={i ? 1 : 4} mood="neutral" /><Tag size={44} color={c} bg={i ? "#FEF2F2" : "#ECFDF5"}>{r}</Tag></Card></Pop>)}</Phase>
      <Phase from={t6}><Mid at={t6} top={110} size={54}>Danh sách <Acc>chờ người duyệt</Acc></Mid><Pop at={t6 + 4} style={{ left: 230, top: 230, width: 980 }}><Card style={{ padding: 0, overflow: "hidden" }}>{[["Nguyễn Thị Lan", "nguyen thi lna"], ["Lan Nguyen", "Lan N."], ["Trần Văn Hùng", "Tran V. Hung"]].map(([x, y], i) => <div key={x} style={{ height: 160, borderTop: i ? `1px solid ${C.line}` : undefined, display: "flex", alignItems: "center", padding: "0 44px", font: `700 44px ${FONT}` }}><span style={{ width: 390 }}>{x}</span><span style={{ width: 380, color: C.ink2 }}>{y}</span><span style={{ font: `800 80px ${DISPLAY}`, color: AMBER }}>?</span></div>)}</Card></Pop><Pop at={w(b, 6, "người")} style={{ left: 1290, top: 310 }}><Person size={380} look="glasses" shirt={C.acc} /></Pop><Note left={230} top={740}>tên minh hoạ</Note></Phase>
    </>
  );
};

/* ---------- 05. Mỗi dòng này, chắc là một người? ---------- */
const DONG: [string, number][] = [["Nguyễn Thị Lan", 0], ["Lan Nguyen", 1], ["nguyen thi lna", 2], ["Lan N.", 4]];
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), co = w(b, 0, "có"), moi = w(b, 0, "mỗi");
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Trước khi đếm, <Acc>hỏi một câu</Acc></>} steps={[[co - 2, <>Mỗi dòng, <Acc>chắc là một người?</Acc></>]]} />
        <Ng at={0} x={104} size={450} shirt={C.acc} look="glasses" mood="neutral" moc={[[co, "worried"]]} />
        <Pop at={0} kieu="xoay" style={{ left: 660, top: 236 }}><div style={{ position: "relative", width: 1150, height: 600 }}><div style={{ position: "absolute", left: 90, top: 500, width: 26, height: 100, background: "#8A5A34" }} /><div style={{ position: "absolute", left: 1034, top: 500, width: 26, height: 100, background: "#8A5A34" }} /><div style={{ position: "absolute", left: 0, top: 0, width: 1150, height: 548, borderRadius: 24, background: "#B7793C", boxShadow: "inset 0 -14px 0 rgba(28,16,8,.2)" }} />{DONG.map(([n, k], i) => { const a = moi + i * 5, n1 = Math.sin(Math.min(1, Math.max(0, (f - a) / 12)) * Math.PI); return <div key={n} style={{ position: "absolute", left: 24, top: 22 + i * 124, width: 1102, height: 114, borderRadius: 14, background: "#FFFBEB", transform: `translateX(${n1 * 16}px)` }}><div style={{ position: "absolute", left: 34, top: 20 }}><MuRoi k={k} w={160} /></div><div style={{ position: "absolute", left: 240, top: 16, ...TO(68) }}>{n}</div><Pop at={co + i * 4} style={{ right: 40, top: 4, ...TO(92, DO), lineHeight: "104px" }}>?</Pop></div>; })}</div></Pop>
        <Note top={862}>tên minh hoạ</Note>
      </Phase>
      <Phase from={t1} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Vẫn là <Acc>chị Lan</Acc> thôi</>} />
        <Pop at={t1} kieu="xoay" style={{ left: 180, top: 262 }}><CayTreo h={574} /></Pop>{([[3, 126, 300], [1, 330, 300], [4, 132, 474]] as [number, number, number][]).map(([k, x, y]) => <Pop key={k} at={t1 + 2} kieu="xoay" style={{ left: x, top: y }}><MuRoi k={k} w={176} /></Pop>)}
        <ChiLan at={t1} x={710} size={490} mu={0} doi={[[t1 + 14, 1], [t1 + 27, 2], [t1 + 40, 3], [t1 + 54, -1]]} mood="happy" />
        <Pop at={t1 + 2} kieu="xoay" style={{ left: 1400, top: 236 }}><MayDem so="1" nhin={-0.9} /></Pop>
      </Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đổi nón" },
  "02": { S: B02, tag: "Xé một thành năm" },
  "03": { S: B03, tag: "Ba bước gộp" },
  "04": { S: B04, tag: "Gộp nhầm" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DOINON = LV.total;
export const LongDoiNon = LV.Video;
