import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, EMERALD, ROSE, Phase, Pop, Acc, Mid, Note, muot, swing,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person, nhac } from "./illus";
import { XeTai, Doi } from "./hinh";
import { Bang, Bong, Dam, Dat, Dau, Gio, Lup, Quan, Roi, Thung } from "./vat";
import { Noi } from "./dochung";
import { DAT0, TO, Chu, Dau0, Ng, Dong, Go, Mac, May0 } from "./canh";
import TJ from "../../videos/why-analysis/timings.json";
import BJ from "../../videos/why-analysis/beats.json";
import { Khi, Moc, ti, pha } from "./mem";

/* BẢN DÀI "Kéo co" (slug why-analysis). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: 1.000 khách x 2 món x 50k = 100 triệu; 800 x 2,25 x 45k = 81 triệu. Bóc lần lượt khách, món, giá: -20, +10, -9.
   Theo kênh: quầy 40 -> 42, TikTok 20 -> 20, Shopee 40 -> 19. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "why-analysis");
([
  ["mười chín phần trăm", "19%"], ["một trăm triệu", "100 triệu"], ["tám mươi mốt", "81"], ["Một nghìn người", "1.000 người"], ["còn tám trăm", "còn 800"],
  ["Hai mươi với chín, là hai mươi chín", "20 với 9, là 29"], ["mất mười chín", "mất 19"], ["hai mươi triệu", "20 triệu"], ["năm mươi nghìn, còn bốn mươi lăm", "50 nghìn, còn 45"], ["thêm chín triệu", "thêm 9 triệu"], ["Được mười triệu", "Được 10 triệu"],
  ["bốn mươi lên bốn mươi hai", "40 lên 42"], ["vẫn hai mươi", "vẫn 20"], ["bốn mươi, còn mười chín", "40, còn 19"],
] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DO = C.bad, NHAT = "#C4B5FD";
const grow = (f: number, a: number, d = 18) => lerp(f, a, a + d, 0, 1);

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
const KE: [string, number, number][] = [["Quầy", 40, 42], ["TikTok", 20, 20], ["Shopee", 40, 19]];

/* ---------- sân kéo co: người nguyên thân nắm dây, cái nơ, thước dưới chân ----------
   Thước đúng tỷ lệ: 8px = 1 triệu, vạch 100 nằm ngay vạch giữa sân. */
const TR = 8, GY = 800, DAY = GY - 206;
type LK = "short" | "bun" | "bob" | "curly" | "glasses";
const TAY: Record<LK, [string, string]> = { short: ["#F2C6A4", "#DDA67F"], bob: ["#F8D5BC", "#E8B596"], glasses: ["#F4CCAC", "#DFAA86"], bun: ["#F9D8C1", "#E9B99C"], curly: ["#E3AE86", "#C98F67"] };
type NK = "khach" | "gia" | "mon" | "them";
const NG: Record<NK, { look: LK; shirt: string; lab: string; v: string; dir: -1 | 1; hang: number }> = {
  khach: { look: "short", shirt: "#DC2626", lab: "số khách", v: "−20", dir: -1, hang: 0 },
  gia: { look: "glasses", shirt: "#EA580C", lab: "giá", v: "−9", dir: -1, hang: 1 },
  them: { look: "curly", shirt: "#B91C1C", lab: "giảm thêm", v: "", dir: -1, hang: 2 },
  mon: { look: "bob", shirt: "#059669", lab: "món mỗi khách", v: "+10", dir: 1, hang: 0 },
};
/** khớp gối/khuỷu nằm giữa hai đầu a→b, hai đốt dài l; ben = gập về phía nào */
const khop = (ax: number, ay: number, bx: number, by: number, l: number, ben: number): [number, number] => {
  const dx = bx - ax, dy = by - ay, d = Math.max(1, Math.hypot(dx, dy)), h = Math.sqrt(Math.max(0, l * l - (d * d) / 4));
  return [(ax + bx) / 2 - (dy / d) * h * ben, (ay + by) / 2 + (dx / d) * h * ben];
};
/** một người kéo dây, vẽ cho phe trái (phe phải thì lật gương). X = chỗ tay trước nắm dây, sức 0..1 = ngả người */
const NguoiKeo: React.FC<{ X: number; ai: NK; suc: number; mood: "neutral" | "happy" | "worried"; lop: 0 | 1 }> = ({ X, ai, suc, mood, lop }) => {
  const { look, shirt, dir } = NG[ai], [da, toi] = TAY[look], L = suc, sx = -118 - 34 * L, sy = -286 + 26 * L, px = -84 - 14 * L, py = -146 + 14 * L;
  const buoc = (lech: number) => { const p = X / 74 + lech, e = p - Math.floor(p), k = Math.min(1, Math.max(0, (e - 0.5) * 2)), m = k * k * (3 - 2 * k); return [(m - e) * 74 * -dir, Math.sin(k * Math.PI) * 16]; };
  const [b1, n1] = buoc(0), [b2, n2] = buoc(0.5), f1x = 18 + b1, f2x = -58 + b2, f1y = -12 - n1, f2y = -12 - n2;
  const [g1x, g1y] = khop(px, py, f1x, f1y, 94, -1), [g2x, g2y] = khop(px, py, f2x, f2y, 84, -1), [k1x, k1y] = khop(sx, sy, 0, -206, 86, 1), [k2x, k2y] = khop(sx, sy, -50, -206, 74, 1);
  const ux = (sx - px) / Math.hypot(sx - px, sy - py), uy = (sy - py) / Math.hypot(sx - px, sy - py), nx = -uy, ny = ux, nghieng = (Math.atan2(ux, -uy) * 180) / Math.PI, S = 272, cox = sx + ux * 18, coy = sy + uy * 18;
  const net = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const chan = (gx: number, gy: number, fx: number, fy: number, c: string) => <g><path d={`M${px} ${py} L${gx} ${gy} L${fx} ${fy - 8}`} {...net} stroke={c} strokeWidth={42} /><path d={`M${fx - 24} ${fy + 12} V${fy - 6} Q${fx - 6} ${fy - 20} ${fx + 12} ${fy - 14} Q${fx + 44} ${fy - 6} ${fx + 46} ${fy + 12}Z`} fill="#fff" /><path d={`M${fx - 24} ${fy + 4} H${fx + 46} V${fy + 12} H${fx - 24}Z`} fill={shirt} /></g>;
  const nam = (hx: number) => <g><rect x={hx - 23} y={-231} width={46} height={50} rx={19} fill={da} /><path d={`M${hx - 9} -226 V-190 M${hx + 5} -226 V-190`} stroke={toi} strokeWidth={4} strokeLinecap="round" /></g>;
  return <g transform={`translate(${X} ${GY}) scale(${-dir} 1)`}>
    {lop === 0 ? <>
      <ellipse cx={-30} cy={2} rx={100} ry={8} fill="#1C1008" opacity={0.16} />
      {chan(g2x, g2y, f2x, f2y, "#1E293B")}{chan(g1x, g1y, f1x, f1y, "#334155")}
      <g transform={`translate(${cox} ${coy}) rotate(${nghieng * 0.55}) translate(${-S / 2} ${-S * 0.635})`} clipPath="url(#dauKeo)"><Person size={S} shirt={shirt} look={look} mood={mood} /></g>
      <path d={`M${px - nx * 24} ${py - ny * 24} L${px + nx * 24} ${py + ny * 24} L${sx + nx * 32} ${sy + ny * 32} L${sx - nx * 32} ${sy - ny * 32}Z`} fill={shirt} stroke={shirt} strokeWidth={42} strokeLinejoin="round" />
      <path d={`M${px - nx * 38} ${py - ny * 38} L${sx - nx * 46} ${sy - ny * 46}`} stroke="#1C1008" strokeWidth={16} strokeLinecap="round" opacity={0.13} />
    </> : <>
      <path d={`M${sx} ${sy} L${k2x} ${k2y} L-50 -206`} {...net} stroke={shirt} strokeWidth={34} /><path d={`M${sx} ${sy} L${k2x} ${k2y} L-50 -206`} {...net} stroke="#1C1008" strokeWidth={34} opacity={0.2} />{nam(-50)}
      <path d={`M${sx} ${sy} L${k1x} ${k1y} L0 -206`} {...net} stroke={shirt} strokeWidth={36} /><path d={`M${sx + 4} ${sy + 15} L${k1x} ${k1y + 15}`} {...net} stroke="#1C1008" strokeWidth={5} opacity={0.18} />{nam(0)}
    </>}
  </g>;
};
/** cả sân: off = nơ lệch mấy px so với vạch giữa; ai = [người, khung chạy vào, khung hiện số]; giat = các mốc giật dây */
const KeoCo: React.FC<{ off: number; cx?: number; ai?: [NK, number, number?][]; giat?: [number, -1 | 1][]; thuoc?: number; ten?: boolean; vui?: Partial<Record<NK, [number, "neutral" | "happy" | "worried"]>> }> = ({ off, cx = 1060, ai = [], giat = [], thuoc = 1, ten = true, vui = {} }) => {
  const f = useCurrentFrame(), rung = Math.sin(f / 5) * 2.4, no = cx + off + rung;
  const X = (k: NK, at: number) => no + NG[k].dir * (212 + NG[k].hang * 236) + NG[k].dir * muot(f, at, at + 26, 620, 0);
  const suc = (k: NK) => Math.min(1.15, 0.4 + 0.16 * Math.sin(f / 9 + NG[k].hang * 1.7) + giat.reduce((a, [t, d]) => a + (d === NG[k].dir ? 0.6 : -0.3) * muot(f, t - 5, t + 5, 0, 1) * muot(f, t + 16, t + 34, 1, 0), 0));
  const md = (k: NK) => { const v = vui[k]; return v && f >= v[0] ? v[1] : NG[k].dir > 0 ? "happy" as const : "neutral" as const; };
  const day = `M20 ${DAY} Q${(20 + no) / 2} ${DAY + 5} ${no} ${DAY + 2} T1900 ${DAY}`;
  return <>
    <div style={{ position: "absolute", left: 0, top: GY - 228, width: 1920, height: 230, overflow: "hidden", opacity: 0.8 }}><Doi top={0} /></div>
    <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><clipPath id="dauKeo"><rect x={-20} y={-20} width={330} height={194} /></clipPath></defs>
      <rect x={60} y={GY - 22} width={1800} height={68} rx={16} fill="#8CCB9B" /><path d={`M60 ${GY + 16} H1860 V${GY + 30} a16 16 0 0 1 -16 16 H76 a16 16 0 0 1 -16 -16Z`} fill="#1C1008" opacity={0.12} />
      <path d={`M${cx} ${GY - 22} V${GY + 46}`} stroke="#fff" strokeWidth={14} />
      {ai.map(([k, at]) => <g key={k} opacity={ti(f, at, 5)}><NguoiKeo lop={0} X={X(k, at)} ai={k} suc={suc(k)} mood={md(k)} /></g>)}
      <path d={day} fill="none" stroke="#92561F" strokeWidth={22} strokeLinecap="round" /><path d={day} fill="none" stroke="#D99A4E" strokeWidth={15} strokeLinecap="round" /><path d={day} fill="none" stroke="#92561F" strokeWidth={15} strokeDasharray="5 15" strokeDashoffset={-off - rung} opacity={0.7} />
      {ai.map(([k, at]) => <g key={k} opacity={ti(f, at, 5)}><NguoiKeo lop={1} X={X(k, at)} ai={k} suc={suc(k)} mood={md(k)} /></g>)}
      {/* cái nơ và kim chỉ xuống thước */}
      <g opacity={thuoc}>{[70, 80, 90, 100, 110].map((v) => { const x = cx + (v - 100) * TR; return <g key={v}><rect x={x - 38} y={GY + 3} width={76} height={42} rx={9} fill="#fff" /><text x={x} y={GY + 38} textAnchor="middle" style={{ font: `800 38px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={v === 100 ? C.ink : C.ink2}>{v}</text></g>; })}</g>
      <path d={`M${no} ${DAY + 20} V${GY - 34}`} stroke={C.acc} strokeWidth={6} strokeDasharray="14 9" /><path d={`M${no - 17} ${GY - 36} h34 l-17 28Z`} fill={C.acc} />
      <g transform={`translate(${no} ${DAY + 2}) rotate(${Math.sin(f / 11) * 3})`}><path d="M-10 14 L-38 96 L-10 78 L2 100 L10 14Z M10 14 L40 92 L14 80 L0 98 L-6 14Z" fill="#5B21B6" /><path d="M0 0 C-40 -62 -96 -58 -92 0 C-96 58 -40 62 0 0Z M0 0 C40 -62 96 -58 92 0 C96 58 40 62 0 0Z" fill={C.acc} /><path d="M-22 4 Q-52 34 -80 22 M22 4 Q52 34 80 22" stroke="#1C1008" strokeWidth={11} opacity={0.18} fill="none" strokeLinecap="round" /><path d="M-30 -24 Q-56 -40 -76 -22 M30 -24 Q50 -38 66 -30" stroke="#fff" strokeWidth={8} opacity={0.42} fill="none" strokeLinecap="round" /><rect x={-22} y={-27} width={44} height={54} rx={14} fill="#5B21B6" /><rect x={-14} y={-20} width={10} height={36} rx={5} fill="#fff" opacity={0.3} /></g>
    </svg>
    {ten && ai.map(([k, at, so]) => { const n = NG[k], x = X(k, at) + n.dir * 142; return <React.Fragment key={k}><Chu at={at + 10} x={x} y={so === undefined ? 288 : 291} w={360} size={46} c={n.shirt}>{n.lab}</Chu>{so !== undefined && <Chu at={so} x={x} y={202} w={360} size={88} c={n.dir > 0 ? C.ok : DO}>{n.v}</Chu>}</React.Fragment>; })}
  </>;
};
/** hàng rào gỗ che hai đầu dây; ha 0..1 = tụt xuống đất */
const Rao: React.FC<{ x: number; w: number; ha: number; children?: React.ReactNode }> = ({ x, w: W, ha, children }) => { const n = Math.round(W / 92), o = W / n; return <div style={{ position: "absolute", left: x, top: 214, width: W, height: GY + 32 - 214, overflow: "hidden", zIndex: 2 }}><div style={{ position: "absolute", left: 0, top: 0, width: W, height: 620, transform: `translateY(${ha * 640}px)` }}><svg width={W} height={620} style={{ display: "block" }}>{Array.from({ length: n }, (_, i) => <g key={i}><path d={`M${i * o + 3} 620 V34 L${i * o + o / 2} 4 L${(i + 1) * o - 3} 34 V620Z`} fill={i % 2 ? "#C98F55" : "#D9A066"} /><path d={`M${(i + 1) * o - 18} 27 L${(i + 1) * o - 3} 34 V620 H${(i + 1) * o - 18}Z`} fill="#1C1008" opacity={0.13} /><path d={`M${i * o + 14} 46 V600`} stroke="#fff" strokeWidth={6} opacity={0.25} /></g>)}{[110, 470].map((y) => <g key={y}><rect y={y} width={W} height={36} fill="#A8703A" /><rect y={y + 24} width={W} height={12} fill="#1C1008" opacity={0.18} /></g>)}</svg>{children}</div></div>; };
/** bảng lớn trên hai cột, đứng ở sân */
const BangLon: React.FC<{ at: number; x: number; y?: number; w: number; h: number; day?: number; c?: string; children: React.ReactNode }> = ({ at, x, y = 230, w: W, h: H, day = GY, c = "#292524", children }) => <Len at={at} style={{ left: x, top: y, width: W, height: day - y }}><svg width={W} height={day - y} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{[0.16, 0.84].map((k) => <g key={k}><rect x={W * k - 12} y={H - 10} width={24} height={day - y - H + 10} fill="#78716C" /><rect x={W * k + 3} y={H - 10} width={9} height={day - y - H + 10} fill="#1C1008" opacity={0.22} /></g>)}<rect width={W} height={H} rx={26} fill={c} /><rect x={0} y={H - 34} width={W} height={34} rx={17} fill="#1C1008" opacity={0.25} /><rect x={14} y={14} width={W - 28} height={H - 40} rx={16} fill="#fff" opacity={0.06} /></svg><div style={{ position: "absolute", left: 0, top: 0, width: W, height: H }}>{children}</div></Len>;
/** bệ có nhãn */
const Be: React.FC<{ at: number; x: number; w: number; h: number; c?: string; size?: number; children: React.ReactNode }> = ({ at, x, w: W, h: H, c = "#57504A", size = 52, children }) => <Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - H, width: W, height: H, borderRadius: "16px 16px 0 0", background: c, boxShadow: "inset 0 10px 0 rgba(255,255,255,.14), inset -26px 0 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", textAlign: "center", ...TO(size, "#fff"), zIndex: 2 }}>{children}</Pop>;
/** đám mây "thị trường" kèm mưa */
const MayTT: React.FC<{ at: number; x: number; y: number; w: number; size?: number; mua?: number; ty?: number }> = ({ at, x, y, w: W, size = 92, mua = 1, ty = 0.24 }) => { const f = useCurrentFrame(); return <><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: mua * ti(f, at + 6) }}>{Array.from({ length: 26 }, (_, i) => { const H = DAT0 - y - W * 0.42, q = ((i * i * 37 + i * 11) % 101) / 101, t = (q + f / 34) % 1, rx = x + W * 0.1 + ((i * 0.618) % 1) * W * 0.8; return <path key={i} d={`M${rx - t * 26} ${y + W * 0.42 + t * H} l-7 30`} stroke="#7DB4DC" strokeWidth={7} strokeLinecap="round" opacity={0.75 * Math.min(1, t * 8, (1 - t) * 8)} />; })}</svg><Pop at={at} kieu="xoay" style={{ left: x, top: y }}><div style={{ transform: `translateX(${Math.sin(f / 26) * 9}px)`, position: "relative" }}><svg width={W} height={W * 0.5} viewBox="0 0 200 100" style={{ display: "block", overflow: "visible" }}><path d="M30 92 Q2 90 6 64 Q10 44 34 46 Q38 16 72 16 Q98 14 108 36 Q124 22 144 32 Q160 40 160 54 Q194 52 194 74 Q192 92 168 92Z" fill="#94A3B8" /><path d="M30 92 Q2 90 6 64 Q10 78 40 78 H166 Q188 78 194 70 Q194 92 168 92Z" fill="#64748B" opacity={0.6} /><path d="M44 48 Q46 26 72 24" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.5} /></svg><div style={{ position: "absolute", left: 0, right: 0, top: W * ty, textAlign: "center", ...TO(size, "#fff") }}>thị trường</div></div></Pop></>; };

/** vật rất to hiện êm: nhô nhẹ lên và rõ dần, không giật cả khung */
const Len: React.FC<{ at: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = muot(f, at - 1, at + 15, 0, 1); return f < at - 1 ? null : <div style={{ position: "absolute", ...style, opacity: Math.min(1, k * 1.15), transform: k < 1 ? `translateY(${(1 - k) * 46}px)` : undefined }}>{children}</div>; };
/** một xấp tiền màu c */
const Xap: React.FC<{ c: string }> = ({ c }) => <svg width={300} height={51} viewBox="0 0 320 54" style={{ display: "block", overflow: "visible" }}><path d="M16 0 H304 L320 30 H0Z" fill={c} /><path d="M16 0 H304 L320 30 H0Z" fill="#fff" opacity={0.42} /><path d="M0 30 H320 V52 H0Z" fill={c} /><path d="M0 44 H320 V52 H0Z" fill="#1C1008" opacity={0.28} /><path d="M128 0 H192 L198 30 V52 H122 V30Z" fill="#FFF7E0" opacity={0.85} /></svg>;

/* ---------- 00. "Chắc do thị trường" ---------- */
const TivCot: React.FC<{ x: number; at: number; v: number; c: string; so: string; ten: string }> = ({ x, at, v, c, so, ten }) => { const f = useCurrentFrame(), k = Math.max(0, swing(f, at, 13, 110)); return <><div style={{ position: "absolute", left: x, bottom: 84, width: 180, height: v * 2.9, background: c, borderRadius: "14px 14px 0 0", transform: `scaleY(${k})`, transformOrigin: "50% 100%", boxShadow: "inset -34px 0 0 rgba(28,16,8,.14)" }} /><Pop at={at + 8} style={{ left: x - 40, bottom: 88 + v * 2.9, width: 260, textAlign: "center", ...TO(76, "#fff") }}>{so}</Pop><div style={{ position: "absolute", left: x - 60, bottom: 18, width: 300, textAlign: "center", ...TO(44, "#CBD5E1") }}>{ten}</div></>; };
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), giam = w(b, 0, "giảm"), gat = f < t4 ? 0 : Math.sin(Math.min(1, (f - t4) / 26) * Math.PI * 2) * 5;
  const viet = s(b, 5) + 1, kq = muot(f, viet, viet + 17, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Đầu tháng, <Acc>sếp chỉ lên</Acc></>} steps={[[giam, <>Doanh thu <Acc c={DO}>giảm 19%</Acc></>]]} />
        <Len at={0} style={{ left: 740, top: 222, width: 1060, height: DAT0 - 222 }}><svg width={1060} height={614} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={250} y={510} width={26} height={100} fill="#78716C" /><rect x={784} y={510} width={26} height={100} fill="#78716C" /><rect x={170} y={596} width={186} height={18} rx={9} fill="#57534E" /><rect x={704} y={596} width={186} height={18} rx={9} fill="#57534E" /><rect width={1060} height={530} rx={30} fill="#292524" /><rect x={20} y={20} width={1020} height={490} rx={14} fill="#1E1B4B" /><path d="M20 34 a14 14 0 0 1 14 -14 H520 L250 510 H34 a14 14 0 0 1 -14 -14Z" fill="#fff" opacity={0.05} /></svg>
          <div style={{ position: "absolute", left: 20, top: 20, width: 1020, height: 490 }}><TivCot x={90} at={4} v={100} c="#A78BFA" so="100" ten="tháng trước" /><TivCot x={390} at={w(b, 0, "doanh")} v={81} c={ROSE} so="81" ten="tháng này" /><Pop at={giam} style={{ left: 630, top: 140, width: 370, textAlign: "center", ...TO(128, "#FDA4AF") }}>−19%</Pop><Roi at={giam + 6} x={770} y={312} cao={90}><svg width={110} height={130} viewBox="0 0 110 130"><path d="M36 4 H74 V64 H106 L55 126 L4 64 H36Z" fill={ROSE} /></svg></Roi></div>
        </Len>
        <Ng at={0} x={110} size={440} shirt="#44403C" tie mood="neutral" moc={[[giam, "worried"]]} chi={nhac(f, 8, t1 + 4)} />
        <Bong at={t1} x={300} y={268} size={64}>Vì sao?</Bong>
        <Note top={862}>triệu đồng · tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dau0 at={t2} size={88} base={<>Cả phòng <Acc>im</Acc></>} steps={[[w(b, 3, "chắc"), <>…chắc do <Acc>thị trường</Acc></>], [t3, <>Rồi có người nói…</>]]} />
        <Pop at={t2} kieu="xoay" style={{ left: 176, top: 226 }}><svg width={190} height={190} viewBox="0 0 190 190"><circle cx={95} cy={95} r={92} fill={C.acc} /><circle cx={95} cy={95} r={76} fill="#fff" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M95 27 V38" stroke="#A8A29E" strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 30} 95 95)`} />)}<path d="M95 95 V56" stroke={C.ink} strokeWidth={9} strokeLinecap="round" transform="rotate(300 95 95)" /><path d="M95 95 V40" stroke={C.ink} strokeWidth={7} strokeLinecap="round" /><path d="M95 106 V34" stroke={ROSE} strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${Math.floor((f - t2) / 10) * 6 + 6 * muot((f - t2) % 10, 0, 4, 0, 1)} 95 95)`} /><circle cx={95} cy={95} r={8} fill={C.ink} /></svg></Pop>
        {([[SKY, "bob"], [AMBER, "curly"], ["#44403C", "short"], [EMERALD, "glasses"], [ROSE, "bun"]] as const).map(([c, l], i) => <Ng key={i} at={t2 + (i === 2 ? 0 : 2 + i)} x={110 + i * 342} y={440} size={336} shirt={c} look={l} tie={i === 2} mood={i === 2 ? "worried" : "blank"} moc={i === 3 ? [[t3, "neutral"]] : [[w(b, 3, "thị") + 8, i === 2 ? "neutral" : "happy"]]} raise={i === 3 ? nhac(f, t3 - 2) : 0} />)}
        <Pop at={t2} kieu="moc" style={{ left: 60, top: 752, zIndex: 2 }}><svg width={1800} height={86}><rect width={1800} height={86} rx={18} fill="#B7793C" /><rect y={58} width={1800} height={28} rx={14} fill="#1C1008" opacity={0.18} /><rect x={30} y={10} width={1740} height={9} rx={4.5} fill="#fff" opacity={0.28} />{[180, 520, 1200, 1545].map((x) => <g key={x}><path d={`M${x} 20 h150 l14 28 h-178Z`} fill="#fff" /><path d={`M${x + 20} 31 h96 M${x + 14} 39 h118`} stroke="#D6D3D1" strokeWidth={4} /></g>)}</svg></Pop>
        <Bong at={w(b, 3, "dạ")} x={1020} y={286} size={62} c={EMERALD} duoi="phai">Dạ, chắc do thị trường.</Bong>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Sếp <Acc>gật</Acc></>} steps={[[s(b, 5), <>Ghi vô <Acc>biên bản</Acc></>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${Math.abs(gat) * 2.4}px) rotate(${gat * 0.35}deg)`, transformOrigin: `340px ${DAT0}px` }}><Ng at={t4} x={120} size={480} shirt="#44403C" tie mood="happy" /></div>
        <Len at={t4 + 2} style={{ left: 820, top: 226, width: 860, height: DAT0 - 226 }}><div style={{ position: "absolute", inset: 0, borderRadius: "30px 30px 0 0", background: "#B7793C", boxShadow: "inset -26px 0 0 rgba(28,16,8,.16)" }} /><div style={{ position: "absolute", left: 40, right: 50, top: 56, bottom: 0, background: "#FFFDF8", borderRadius: "10px 10px 0 0" }} /><div style={{ position: "absolute", left: 300, top: -14, width: 260, height: 92, borderRadius: 24, background: "#64748B", boxShadow: "inset 0 -18px 0 rgba(28,16,8,.18), inset 0 10px 0 rgba(255,255,255,.3)" }} />
          <div style={{ position: "absolute", left: 100, top: 108, ...TO(72) }}>Biên bản họp</div><div style={{ position: "absolute", left: 100, top: 218, ...TO(46, "#A8A29E") }}>Lý do doanh thu giảm:</div>
          <div style={{ position: "absolute", left: 100, top: 284, ...TO(92, C.acc), whiteSpace: "nowrap" }}><Go at={viet} toi={viet + 17}>do thị trường</Go></div><div style={{ position: "absolute", left: 100, top: 400, width: 640, height: 6, borderRadius: 3, background: "#E7DFD0" }} />
          <div style={{ position: "absolute", left: 100, top: 440, ...TO(46, "#A8A29E") }}>Việc cần làm:</div>{[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 100, top: 550 + i * 46, width: 640, height: 6, borderRadius: 3, background: "#E7DFD0" }} />)}
          <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, viet - 8), transform: `translate(${106 + kq * 560}px, ${372 + Math.sin(f * 0.9) * 7 * (kq > 0 && kq < 1 ? 1 : 0)}px)` }}><svg width={120} height={120} viewBox="0 0 170 170" style={{ position: "absolute", left: 0, top: -120, overflow: "visible" }}><path d="M0 170 L14 122 L48 156Z" fill="#FDE3C1" /><path d="M0 170 L5 153 L17 165Z" fill="#292524" /><path d="M14 122 L112 24 L146 58 L48 156Z" fill={AMBER} /><path d="M31 139 L129 41 L146 58 L48 156Z" fill="#1C1008" opacity={0.17} /><path d="M112 24 L126 10 Q136 2 146 12 L158 24 Q168 34 160 44 L146 58Z" fill={ROSE} /></svg></div>
        </Len>
      </Phase>
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Họp xong, <Acc>ai về chỗ nấy</Acc></>} />
        {([[SKY, "bob"], [AMBER, "curly"], [EMERALD, "glasses"], [ROSE, "bun"]] as const).map(([c, l], i) => { const X = 130 + i * 430, k = muot(f, t6 - 4, t6 + 34 + i * 3, 0, 1); return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: X + (780 - X) * (1 - k), top: 330, opacity: ti(f, t6) }}><Person size={370} shirt={c} look={l} mood="happy" walk={k < 1 ? f * 1.4 : undefined} /></div>
          <Pop at={t6 + i * 2} kieu="moc" style={{ left: X - 20, top: 560, zIndex: 2 }}><svg width={390} height={276}><rect x={92} y={6} width={206} height={136} rx={16} fill="#44403C" /><rect x={92} y={6} width={206} height={136} rx={16} fill="#fff" opacity={0.07} /><circle cx={195} cy={74} r={15} fill="#A8A29E" /><rect x={40} y={142} width={310} height={14} rx={7} fill="#94A3B8" /><rect y={156} width={390} height={34} rx={12} fill="#B7793C" /><rect y={178} width={390} height={12} rx={6} fill="#1C1008" opacity={0.18} /><rect x={24} y={190} width={342} height={86} fill="#D9A066" /><path d="M24 190 H366 V206 H24Z" fill="#1C1008" opacity={0.14} /></svg></Pop>
        </React.Fragment>; })}
      </Phase>
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Câu đó <Acc>chưa chắc sai</Acc></>} steps={[[w(b, 8, "bạn"), <>…bạn <Acc c={DO}>sửa được cái gì?</Acc></>], [t8, <>Nhưng sáng mai vô làm…</>]]} />
        {/* quăng cờ lê, búa lên mây: chui qua mây rồi rớt xuống */}
        {(["wrench", "tools"] as const).map((n, i) => { const a = w(b, 8, "làm") + i * 17, u = Math.min(1, Math.max(0, (f - a) / 34)), x = 620 + (1130 + i * 210 - 620) * u, y = 640 - Math.sin(u * Math.PI) * 330 + u * (DAT0 - 180 - 640); return f < a ? null : <div key={n} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, a, 4), transform: `translate(${x}px, ${y}px) rotate(${u * (360 + 70 * i)}deg)` }}><Icon name={n} size={180} /></div>; })}
        <MayTT at={t7} x={830} y={196} w={940} size={118} />
        <Ng at={t7 + 2} x={110} size={440} shirt={SKY} look="glasses" mood="neutral" moc={[[w(b, 8, "bạn"), "worried"]]} />
        <Pop at={t8 - 4} kieu="moc" style={{ left: 540, top: DAT0 - 226 }}><Icon name="toolbox" size={260} /></Pop>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Con số là cái nơ trên sợi dây ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t7 = s(b, 7), n1 = w(b, 1, "nhích"), mat = w(b, 4, "81");
  const rao = (x: number, W: number, ha: number, chu?: React.ReactNode) => <Rao x={x} w={W} ha={ha}>{chu}</Rao>;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dau0 at={0} size={88} base={<>Con số = <Acc>cái nơ</Acc> trên dây</>} steps={[[t2, <>Ai kéo? <Acc c={DO}>Nhìn nơ không ra</Acc></>], [n1 - 4, <>Nơ nhích về <Acc c={DO}>phía thua</Acc></>]]} />
        <KeoCo off={muot(f, n1, n1 + 30, 0, -152)} thuoc={0} />
        {rao(60, 720, 0, <Pop at={w(b, 2, "kéo")} style={{ left: 400, top: 160, width: 260, textAlign: "center", ...TO(250, "#7F1D1D") }}>?</Pop>)}
        {rao(1230, 630, 0, <Pop at={w(b, 2, "đang")} style={{ left: 0, top: 160, width: 630, textAlign: "center", ...TO(250, "#064E3B") }}>?</Pop>)}
        <Pop at={2} kieu="moc" style={{ left: 110, top: GY + 32 - 400, zIndex: 3 }}><Person size={400} shirt="#44403C" tie mood={"neutral"} style={{ position: "absolute", left: 0, top: 0, opacity: 1 - ti(f, n1 + 12) }} /><Person size={400} shirt="#44403C" tie mood="worried" style={{ opacity: ti(f, n1 + 12) }} /></Pop>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={88} base={<>Tháng trước: <Acc>100 triệu</Acc></>} steps={[[t4, <>Tháng này: <Acc c={DO}>81 triệu</Acc></>]]} />
        <Pop at={t3} kieu="moc" style={{ left: 110, top: DAT0 - 392 }}><Quan size={490} /></Pop>
        {/* 100 đồng xu, mỗi đồng 1 triệu; 19 đồng văng đi */}
        {Array.from({ length: 100 }, (_, i) => { const cot = Math.floor(i / 10), hang = i % 10, x = 680 + cot * 113, y = DAT0 - 47 - hang * 45, bo = i >= 81, a = mat - 6 + (99 - i) * 1.5, r = Math.max(0, f - a); return <React.Fragment key={i}>{bo && <div style={{ position: "absolute", left: x, top: y, opacity: 0.16 * ti(f, a) }}><Dong w={110} /></div>}<div style={{ position: "absolute", left: x, top: y, zIndex: bo && r > 0 ? 200 : hang, opacity: ti(f, t3 + 3 + cot * 2 + hang * 0.6, 5) * (bo ? muot(f, a + 12, a + 24, 1, 0) : 1), transform: bo ? `translate(${r * 5}px, ${-r * 6 + r * r * 0.55}px) rotate(${r * 5}deg)` : undefined }}><Dong w={110} /></div></React.Fragment>; })}
        <Chu at={mat + 16} x={1650} y={248} w={400} size={110} c={DO}>−19</Chu>
        <Note top={862}>số minh hoạ · mỗi đồng xu 1 triệu</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Doanh thu = <Acc>ba thứ nhân nhau</Acc></>} />
        {([["số khách", "1.000", "#DC2626", 0, t5 + 6], ["món mỗi khách", "2", "#059669", 1, t5 + 12], ["giá mỗi món", "50 nghìn", "#EA580C", 2, t5 + 18]] as [string, string, string, number, number][]).map(([n, v, c, i, at]) => { const noi = [w(b, 6, "Số"), w(b, 6, "mỗi"), w(b, 6, "tiền") - 26][i]; return <React.Fragment key={n}><Be at={at} x={110 + i * 600} w={500} h={156} c={c} size={54}><span>{n}<br /><span style={{ fontSize: 70, opacity: ti(f, noi) }}>{v}</span></span></Be>{i > 0 && <Chu at={at + 4} x={60 + i * 600} y={430} w={130} size={150} c={C.ink2}>×</Chu>}</React.Fragment>; })}
        <Ng at={t5} x={96} y={418} size={264} shirt={SKY} look="bob" mood="happy" /><Ng at={t5 + 2} x={362} y={418} size={264} shirt={AMBER} look="curly" mood="happy" /><Ng at={t5 + 4} x={212} y={392} size={290} shirt="#DC2626" look="short" mood="happy" />
        <Pop at={t5 + 8} kieu="moc" style={{ left: 740, top: 300 }}><Gio size={450} items={[{ k: "sua", at: w(b, 6, "mỗi") }, { k: "bim", at: w(b, 6, "mỗi") + 8 }]} /></Pop>
        <Pop at={t5 + 14} kieu="moc" style={{ left: 1360, top: 402 }}><div style={{ transform: `rotate(${Math.sin(f / 15) * 2 - 4}deg)`, transformOrigin: "50% 100%" }}><Mac size={420} chu="50k" c="#EA580C" /></div></Pop>
        <Note top={862}>số tháng trước, minh hoạ · 1.000 × 2 × 50 nghìn = 100 triệu</Note>
      </Phase>
      <Phase from={t7}>
        <Dau0 at={t7} size={88} base={<>Ba người <Acc>nắm sợi dây</Acc></>} />
        <KeoCo off={-152} ai={[["khach", t7 - 40], ["gia", t7 - 40], ["mon", t7 - 40]]} giat={[[t7 + 30, -1], [t7 + 52, 1]]} />
        {rao(60, 720, muot(f, t7 + 2, t7 + 24, 0, 1))}{rao(1230, 630, muot(f, t7 + 8, t7 + 30, 0, 1))}
        <Note top={862}>thước ở chân: triệu đồng · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Bóc từng người: −20, −9, +10 ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t3 = s(b, 3), t4 = s(b, 4), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t12 = s(b, 12), t13 = s(b, 13);
  const a = w(b, 2, "20"), g = w(b, 5, "9"), len = w(b, 11, "10"), con = w(b, 1, "còn"), x45 = w(b, 4, "còn"), giup = w(b, 13, "tiếp"), H = 14;
  const off = -TR * (20 * muot(f, a - 4, a + 18, 0, 1) + 9 * muot(f, g - 4, g + 16, 0, 1));
  const thap = (x: number, n: number, at: number, mau: (i: number) => string) => Array.from({ length: n }, (_, i) => <Roi key={`${x}${i}`} at={at + i * 0.5} x={x} y={760 - 51 - i * H} cao={60} d={8} z={i}><div style={{ position: "relative" }}><Xap c={mau(i)} /></div></Roi>);
  const lo = w(b, 12, "tin");
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Dau0 at={0} size={88} base={<>Người thứ nhất: <Acc c="#DC2626">số khách</Acc></>} steps={[[g - 6, <>Kéo xuống thêm <Acc c={DO}>9 triệu</Acc></>], [t3, <>Người thứ hai: <Acc c="#C2410C">giá</Acc></>], [a - 6, <>Kéo xuống <Acc c={DO}>20 triệu</Acc></>]]} />
        <KeoCo off={off} ai={[["khach", 0, a], ["gia", t3 - 4, g]]} giat={[[a, -1], [g, -1]]} />
        <BangLon at={4} x={1290} w={520} h={400}>
          <Khi den={t3 + 2} style={{ inset: undefined, left: 0, top: 0, width: 520 }}><div style={{ position: "absolute", left: 35, top: 28 }}><Dam n={100} cot={20} o={22.5} at={8} nhip={0.1} mau={(i) => (i >= 80 ? pha(f, con + (i - 80) * 0.7, "#FCA5A5", "#4B4541") : "#FCA5A5")} /></div><div style={{ position: "absolute", left: 0, top: 160, width: 520, textAlign: "center", ...TO(124, "#fff") }}><Swap at={s(b, 1)} base={<>1.000</>} steps={[[con, <><Acc c="#FCA5A5">800</Acc></>]]} /></div><div style={{ position: "absolute", left: 0, top: 296, width: 520, textAlign: "center", ...TO(50, "#D6D3D1") }}>khách</div></Khi>
          <Khi tu={t3 + 2} style={{ inset: undefined, left: 0, top: 0, width: 520 }}><div style={{ position: "absolute", left: 160, top: 26 }}><Mac size={200} chu="giá" c="#EA580C" /></div><div style={{ position: "absolute", left: 0, top: 160, width: 520, textAlign: "center", ...TO(124, "#fff") }}><Swap at={t4} steps={[[x45, <><Acc c="#FDBA74">45</Acc></>], [t4, <>50</>]]} /></div><div style={{ position: "absolute", left: 0, top: 296, width: 520, textAlign: "center", ...TO(50, "#D6D3D1") }}>nghìn mỗi món</div></Khi>
        </BangLon>
        <Note top={862}>thước ở chân: triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={t6} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Khoan…</>} steps={[[t8, <>…sao chỉ mất <Acc c={DO}>19?</Acc></>], [t7, <>20 với 9 <Acc c={DO}>là 29</Acc></>]]} />
        <Ng at={t6} x={110} size={440} shirt={C.acc} look="bun" mood="neutral" moc={[[t8, "blank"]]} />
        <Be at={t6 + 2} x={790} w={400} h={78} c={DO} size={50}>cộng lại: 29</Be><Be at={t6 + 6} x={1360} w={400} h={78} size={50}>mất thật: 19</Be>
        {thap(840, 29, t6 + 6, (i) => (i < 20 ? "#EF4444" : "#F59E0B"))}{thap(1410, 19, t8 - 6, () => "#16A34A")}
        <Chu at={w(b, 7, "20")} x={740} y={590} w={180} size={92} c={DO}>20</Chu><Chu at={w(b, 7, "20") + 8} x={740} y={390} w={180} size={92} c="#C2410C">9</Chu>
        <Khi tu={t8 + 10}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><rect x={1412} y={304} width={296} height={148} rx={14} fill="#FEF2F2" stroke={DO} strokeWidth={6} strokeDasharray="20 14" /><path d="M1150 316 H1400" stroke="#A8A29E" strokeWidth={5} strokeDasharray="12 10" /></svg><div style={{ position: "absolute", left: 1410, top: 308, width: 300, textAlign: "center", ...TO(118, DO) }}>?</div></Khi>
        <Note top={862}>triệu đồng · mỗi xấp tiền 1 triệu · số minh hoạ</Note>
      </Phase>
      <Phase from={t9} to={t12 - 2}>
        <Dau0 at={t9} size={88} base={<>Có người <Acc c="#047857">kéo ngược lên</Acc></>} steps={[[w(b, 11, "10") - 4, <>Được <Acc c="#047857">10 triệu</Acc></>], [t10, <>Mỗi khách <Acc c="#047857">mua nhiều món hơn</Acc></>]]} />
        <KeoCo off={-232 + 80 * muot(f, len - 6, len + 20, 0, 1)} ai={[["khach", t9 - 60, t9 - 60], ["gia", t9 - 60, t9 - 60], ["mon", t9 - 4, len]]} giat={[[t9 + 30, -1], [len, 1]]} vui={{ khach: [len + 6, "worried"], gia: [len + 6, "worried"] }} />
        <BangLon at={t10 - 4} x={1450} w={390} h={262} c="#064E3B"><div style={{ position: "absolute", left: 0, top: 26, width: 390, textAlign: "center", ...TO(112, "#fff") }}><Swap at={t10} base={<>2</>} steps={[[w(b, 10, "nhiều"), <><Acc c="#6EE7B7">2,25</Acc></>]]} /></div><div style={{ position: "absolute", left: 0, top: 156, width: 390, textAlign: "center", ...TO(46, "#D1FAE5") }}>món mỗi khách</div></BangLon>
        <Note top={862}>thước ở chân: triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={t12} to={t13 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t12} size={88} base={<>Nhìn số tổng…</>} steps={[[lo - 4, <>…<Acc c="#047857">tin vui</Acc> bị che mất</>]]} />
        <Ng at={t12} x={110} size={430} shirt="#44403C" tie mood="worried" />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, lo - 6, lo + 14, 1010, 1370)}px)`, opacity: ti(f, t12 + 8) }}><div style={{ position: "absolute", left: 0, top: DAT0 - 440 }}><Person size={440} shirt="#059669" look="bob" mood="happy" raise={nhac(f, lo + 8)} /></div></div>
        <Chu at={lo + 10} x={1620} y={250} w={320} size={130} c={C.ok}>+10</Chu>
        <BangLon at={t12 + 2} x={660} y={236} w={790} h={600} day={DAT0}><div style={{ position: "absolute", left: 0, top: 84, width: 790, textAlign: "center", ...TO(76, "#D6D3D1") }}>Doanh thu</div><div style={{ position: "absolute", left: 0, top: 190, width: 790, textAlign: "center", ...TO(250, "#FDA4AF") }}>−19</div></BangLon>
        <Note top={862}>triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={t13}>
        <Dau0 at={t13} size={88} base={<>Hoảng lên, <Acc c={DO}>giảm giá thêm</Acc></>} steps={[[giup - 4, <>…là <Acc c={DO}>tiếp sức phe kéo xuống</Acc></>]]} />
        <KeoCo cx={1290} thuoc={0} off={-152 - 74 * muot(f, giup, giup + 26, 0, 1)} ai={[["khach", t13 - 60], ["gia", t13 - 60], ["mon", t13 - 60], ["them", w(b, 13, "giảm") - 4]]} giat={[[giup + 6, -1]]} vui={{ mon: [giup + 4, "worried"], khach: [giup + 4, "happy"], gia: [giup + 4, "happy"], them: [0, "happy"] }} />
      </Phase>
    </>
  );
};

/* ---------- 03. Cắt ổ bánh theo kênh ---------- */
/** ổ bánh cuộn dài W */
const Banh: React.FC<{ w: number; c: string; h?: number }> = ({ w: W, c, h: H = 250 }) => { const n = Math.max(1, Math.round(W / 74)), o = W / n, r = Math.min(26, W / 2); return <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><rect y={40} width={W} height={H - 40} rx={r} fill="#F2C88B" /><rect y={122} width={W} height={26} fill="#FFF7E8" /><rect y={184} width={W} height={26} fill="#FFF7E8" /><rect y={H - 26} width={W} height={26} rx={13} fill="#1C1008" opacity={0.12} /><path d={`M0 ${r + 6} Q0 0 ${r} 0 H${W - r} Q${W} 0 ${W} ${r + 6} V78 ${Array.from({ length: n }, (_, i) => `Q${W - (i + 0.5) * o} ${i % 2 ? 128 : 104} ${W - (i + 1) * o} 78`).join(" ")}Z`} fill={c} /><path d={`M${r} 16 H${W - r}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.42} /></svg>; };
/** gian hàng có bảng tên */
const Sap: React.FC<{ c: string; ten: string; w?: number }> = ({ c, ten, w: W = 440 }) => <svg width={W} height={W} viewBox="0 0 440 440" style={{ display: "block", overflow: "visible" }}><rect x={48} y={150} width={22} height={290} fill="#8A5A34" /><rect x={370} y={150} width={22} height={290} fill="#8A5A34" /><rect x={70} y={190} width={300} height={130} fill="#FFF3DD" />{[[92, "#F43F5E", 70], [142, "#F59E0B", 92], [192, "#10B981", 62], [242, "#0EA5E9", 86], [292, "#8B5CF6", 72]].map(([x, m, h]) => <g key={x}><rect x={x as number} y={320 - (h as number)} width={42} height={h as number} rx={7} fill={m as string} /><rect x={(x as number) + 7} y={328 - (h as number)} width={7} height={(h as number) - 18} rx={3.5} fill="#fff" opacity={0.45} /></g>)}<rect x={26} y={316} width={388} height={124} rx={8} fill="#C98F55" /><rect x={26} y={316} width={388} height={24} rx={8} fill="#A8703A" /><path d="M330 340 H414 V432 a8 8 0 0 1 -8 8 H330Z" fill="#1C1008" opacity={0.12} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${8 + i * 70.7} 116 h70.7 v44 a35.3 30 0 0 1 -70.7 0Z`} fill={i % 2 ? "#fff" : c} />)}<path d="M8 116 H432 V130 H8Z" fill="#1C1008" opacity={0.13} /><rect x={0} y={14} width={440} height={106} rx={18} fill={c} /><path d="M20 28 H380" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.4} /><text x={220} y={92} textAnchor="middle" style={{ font: `800 74px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{ten}</text></svg>;
const KC = [SKY, "#8B5CF6", "#EA580C"];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), mot = w(b, 9, "một");
  const P = 13, c1 = w(b, 2, "Cắt") + 8, c2 = c1 + 14, tach = muot(f, c2 + 4, c2 + 22, 0, 1), mat = w(b, 5, "còn"), sup = w(b, 8, "sập");
  const X0 = [310, 310 + 40 * P, 310 + 60 * P], X1 = [130, 800, 1210], RONG = [40 + 2 * muot(f, t3 + 14, t3 + 30, 0, 1), 20, 40 - 21 * muot(f, mat, mat + 14, 0, 1)];
  const dao = (a: number, x: number) => { const y = 60 * (1 - muot(f, a, a + 7, 0, 1)); return <Khi tu={a - 6} den={a + 22}><svg width={76} height={340} viewBox="0 0 90 400" style={{ position: "absolute", left: x - 38, top: 286, transform: `translateY(${-y}px)`, zIndex: 4 }}><rect x={29} y={0} width={32} height={120} rx={14} fill="#44403C" /><rect x={35} y={8} width={8} height={100} rx={4} fill="#fff" opacity={0.3} /><path d="M33 120 H57 L49 390 H41Z" fill="#CBD5E1" /><path d="M45 120 H57 L49 390 H45Z" fill="#64748B" opacity={0.6} /></svg></Khi>; };
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Mất khách <Acc c={DO}>nhiều nhất</Acc></>} steps={[[t1, <>Mà mất <Acc c={DO}>ở đâu?</Acc></>]]} />
        <Ng at={0} x={100} size={430} shirt="#DC2626" look="short" mood="worried" />
        <div style={{ position: "absolute", left: 590, top: DAT0 - 305 }}><Dam n={100} cot={20} o={61} at={-10} nhip={0.05} mau={(i) => (i % 20 >= 16 ? pha(f, 8 + ((i * 7) % 20), "#C4B5FD", "#E7E2DD") : "#A78BFA")} /></div>
        <Chu at={6} x={1690} y={350} w={420} size={120} c={DO}>−200</Chu>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${muot(f, t1 - 10, t1 + 24, 760, 1500)}px, ${478 + Math.sin(f / 9) * 14}px)`, opacity: ti(f, t1 - 12) }}><Lup size={340} /></div>
        <Note top={862}>mỗi hình 10 khách · số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t7 - 2}>
        <Dau0 at={t2} size={88} base={<>Cắt ra <Acc>theo kênh</Acc></>} steps={[[t6, <>Cú giảm <Acc c={DO}>nằm gọn một chỗ</Acc></>], [t5, <><Acc c="#C2410C">Shopee</Acc>: 40 còn 19</>], [t4, <><Acc c="#7C3AED">TikTok</Acc>: vẫn 20</>], [t3, <><Acc c="#0369A1">Quầy</Acc>: 40 lên 42</>]]} />
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2) }}><rect x={190} y={680} width={44} height={156} fill="#8A5A34" /><rect x={1686} y={680} width={44} height={156} fill="#8A5A34" /><rect x={80} y={620} width={1760} height={66} rx={16} fill="#B7793C" /><rect x={80} y={664} width={1760} height={22} rx={11} fill="#1C1008" opacity={0.2} /><rect x={104} y={630} width={1712} height={9} rx={4.5} fill="#fff" opacity={0.25} /></svg><Dat y={DAT0} />
        {/* phần Shopee bị mất */}
        <Khi tu={mat}><div style={{ position: "absolute", left: X1[2] + 19 * P + 6, top: 384, width: 21 * P - 6, height: 236, boxSizing: "border-box", borderRadius: 24, border: `7px dashed ${DO}`, background: `rgba(220,38,38,${0.06 + 0.1 * ti(f, t6) * (0.6 + 0.4 * Math.sin(f / 5))})`, display: "grid", placeItems: "center", ...TO(120, DO) }}>−21</div></Khi>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t2), transform: `translate(${X0[i] + (X1[i] - X0[i]) * tach}px, 372px)` }}><Banh w={RONG[i] * P} c={tach > 0 ? pha(f, c2 + 4, "#A78BFA", KC[i], 14) : "#A78BFA"} /></div>)}
        {/* vụn bánh rơi ra khỏi miếng Shopee */}
        {Array.from({ length: 12 }, (_, i) => { const a = mat + 2 + i, r = Math.max(0, f - a), y = 430 + ((i * 61) % 150) + r * r * 0.75; return r <= 0 || y > 620 ? null : <div key={i} style={{ position: "absolute", left: X1[2] + 20 * P + ((i * 47) % 200) + r * 2, top: y, width: 26, height: 22, borderRadius: 9, background: i % 2 ? "#F2C88B" : KC[2], transform: `rotate(${r * 9}deg)`, opacity: Math.min(1, r / 3, (620 - y) / 40) }} />; })}
        {dao(c1, X0[1])}{dao(c2, X0[2])}
        {(["Quầy", "TikTok", "Shopee"] as const).map((n, i) => { const x = X1[i] + [40, 20, 40][i] * P / 2; return <React.Fragment key={n}><Chu at={c2 + 14 + i * 3} x={x} y={702} w={440} size={76} c={["#0369A1", "#7C3AED", "#C2410C"][i]}>{n}</Chu><Chu at={[t3, t4, t5][i]} x={x} y={258} w={520} size={96}>{["40 → 42", "20 → 20", "40 → 19"][i]}</Chu></React.Fragment>; })}
        <Note top={862}>triệu đồng, tháng trước → tháng này · bề dài bánh vẽ đúng tỷ lệ · số minh hoạ</Note>
      </Phase>
      <Phase from={t7} to={t9 - 2}>
        <Dau0 at={t7} size={88} base={<>Do thị trường: <Acc>đâu cũng xuống một ít</Acc></>} steps={[[t8, <>Đằng này <Acc c={DO}>một chỗ sập</Acc></>]]} />
        <div style={{ position: "absolute", left: 0, top: 0, opacity: muot(f, t8 - 4, t8 + 20, 1, 0), transform: `translateX(${muot(f, t8 - 4, t8 + 26, 0, 260)}px)` }}>{[90, 1120].map((x, i) => <Pop key={x} at={t7 + 3 + i * 3} kieu="xoay" style={{ left: x, top: 190 }}><May0 w={700} o={1} /></Pop>)}<MayTT at={t7} x={560} y={186} w={800} size={80} ty={0.145} mua={0} /><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t7 + 6) }}>{Array.from({ length: 44 }, (_, i) => { const t = (((i * i * 37 + i * 11) % 101) / 101 + f / 26) % 1; return <path key={i} d={`M${150 + ((i * 0.618) % 1) * 1640 - t * 20} ${500 + t * 320} l-6 28`} stroke="#7DB4DC" strokeWidth={7} strokeLinecap="round" opacity={0.8 * Math.min(1, t * 8, (1 - t) * 8)} />; })}</svg></div>
        {(["Quầy", "TikTok", "Shopee"] as const).map((n, i) => { const lun = 440 * 0.19 * muot(f, t7 + 34 + i * 3, t7 + 64 + i * 3, 0, 1) * muot(f, t8 - 6, t8 + 12, 1, 0), do2 = i === 2 ? swing(f, sup - 2, 9, 120) : 0; return <div key={n} style={{ position: "absolute", left: 100 + i * 610 - 40, top: 180, width: 580, height: DAT0 - 180, overflow: "hidden" }}><Pop at={t7 + i * 4} kieu="moc" style={{ left: 40, top: DAT0 - 180 - 440 }}><div style={{ transform: `translateY(${lun + do2 * 226}px) rotate(${do2 * -9}deg)`, transformOrigin: "20% 100%" }}><Sap c={KC[i]} ten={n} /></div></Pop></div>; })}
        {[0, 1, 2, 3, 4, 5].map((i) => { const r = Math.max(0, f - sup - 1), k = Math.min(1, r / 26); return r <= 0 || k >= 1 ? null : <div key={i} style={{ position: "absolute", left: 1330 + i * 84 - k * (3 - i) * 34, top: DAT0 - 70 - k * (50 + (i % 3) * 26), width: 100, height: 100, borderRadius: 50, background: "#D6CFC6", opacity: 0.85 * (1 - k), transform: `scale(${0.4 + k})` }} />; })}
        <Dat y={DAT0} />
        <Chu at={sup + 6} x={1540} y={400} w={500} size={130} c={DO}>−21</Chu>
        <Note at={t7} top={862}>triệu đồng · hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={88} base={<>Từ <Acc>cả công ty</Acc>…</>} steps={[[mot - 4, <>…còn <Acc c="#C2410C">một kênh</Acc> phải coi</>]]} />
        <Ng at={t9} x={110} size={450} shirt={SKY} look="glasses" mood="neutral" moc={[[mot, "happy"]]} />
        <Len at={t9 + 2} style={{ left: 640, top: 226, width: 900, height: DAT0 - 226 }}><svg width={900} height={610} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={330} y={0} width={240} height={48} rx={10} fill="#57504A" /><rect x={-14} y={36} width={928} height={36} rx={12} fill="#57504A" /><rect y={66} width={900} height={544} fill="#8A7F76" /><rect x={840} y={66} width={60} height={544} fill="#1C1008" opacity={0.16} />
          {(["Shopee", "Quầy", "TikTok"] as const).map((n, i) => { const tat = i === 0 ? 0 : ti(f, mot + i * 4, 14), y = 90 + i * 176, mau = tat ? pha(f, mot + i * 4, "#FDE68A", "#4B443F", 14) : "#FDE68A"; return <g key={n}><rect x={36} y={y} width={828} height={150} rx={14} fill={mau} /><path d={`M36 ${y + 118} H864 V${y + 136} a14 14 0 0 1 -14 14 H50 a14 14 0 0 1 -14 -14Z`} fill="#1C1008" opacity={0.16} />{[0, 1].map((j) => <g key={j} opacity={1 - tat * 0.75}><circle cx={600 + j * 140} cy={y + 78} r={26} fill={j ? "#6B3F2A" : "#2B2523"} /><path d={`M${548 + j * 140} ${y + 150} q4 -44 52 -44 q48 0 52 44Z`} fill={KC[(i + 2) % 3]} /></g>)}<text x={76} y={y + 102} style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.03em" }} fill={tat ? pha(f, mot + i * 4, "#451A03", "#78716C", 14) : "#451A03"}>{n}</text></g>; })}</svg></Len>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: ti(f, mot - 8), transform: `translate(${muot(f, mot - 8, mot + 16, 1480, 1128)}px, ${muot(f, mot - 8, mot + 16, 330, 208)}px)` }}><Lup size={450} /></div>
      </Phase>
    </>
  );
};

/* ---------- 04. Hỏi tới gốc: hàng quân cờ đổ ---------- */
const CO: [React.ReactNode, string][] = [[<>khách<br />Shopee<br />giảm</>, "#DC2626"], [<>tụt hạng<br />tìm kiếm</>, "#EA580C"], [<>điểm<br />đánh giá<br />rớt</>, "#D97706"], [<>giao<br />hàng trễ</>, "#7C3AED"]];
const QuanCo: React.FC<{ q: number; c: string; children: React.ReactNode }> = ({ q, c, children }) => <div style={{ position: "relative", width: 216, height: 400 }}>{[0, 1].map((k) => <div key={k} style={{ position: "absolute", inset: 0, opacity: k ? q : 1, borderRadius: 26, background: k ? c : "#A8A29E", boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset -26px 0 0 rgba(28,16,8,.15), inset 0 -26px 0 rgba(28,16,8,.12)", display: "grid", placeItems: "center", textAlign: "center", paddingRight: 14, boxSizing: "border-box", ...TO(k ? 46 : 170, "#fff") }}><span>{k ? children : "?"}</span></div>)}</div>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13), t14 = s(b, 14), t15 = s(b, 15);
  const HIEN = [w(b, 2, "khách"), s(b, 3), s(b, 5), s(b, 7)], HOI = [s(b, 2), s(b, 4), s(b, 6), s(b, 8)], hich = t9 + 34, xeX = muot(f, t9 - 4, hich, 1960, 1452) + 10 * (swing(f, hich, 8, 140) - ti(f, hich, 3));
  const XQ = (i: number) => 512 + i * 234, vs = 372 + HOI.reduce((a, t, i) => a + muot(f, t - 9, t + 5, 0, i ? 234 : 0), 0), nhay = HOI.reduce((a, t, i) => a + (i ? Math.sin(muot(f, t - 9, t + 5, 0, 1) * Math.PI) * 40 : 0), 0);
  const day = (i: number) => 98 + i * 158 + (i > 3 ? 96 : 0);
  return (
    <>
      <Phase from={0} to={t11 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Tới đây mới hỏi <Acc>vì sao</Acc></>} steps={[[t10, <>Sáng mai <Acc c="#047857">có việc để làm</Acc></>], [t9, <>Mình <Acc>đổi bên vận chuyển</Acc></>], [t1, <>Hỏi <Acc>tới luôn</Acc></>]]} />
        <Ng at={0} x={70} size={430} shirt={SKY} look="glasses" mood="neutral" moc={[[t10, "happy"]]} />
        {CO.map(([n, c], i) => { const do2 = swing(f, hich + (3 - i) * 5, 7, 120), lat = muot(f, HIEN[i] - 2, HIEN[i] + 10, 0, 1); return <Pop key={i} at={2 + i * 4} kieu="moc" style={{ left: XQ(i), top: DAT0 - 400 }}><div style={{ transform: `rotate(${-6.5 * do2}deg) scaleX(${1 - 0.16 * Math.sin(lat * Math.PI)})`, transformOrigin: "0% 100%" }}><QuanCo q={lat} c={c}>{n}</QuanCo></div></Pop>; })}
        {/* câu "vì sao?" nhảy dần về bên phải */}
        <Khi tu={t1} den={hich - 4}><div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${Math.max(468, vs + 96)}px, ${290 - nhay}px)` }}><div style={{ width: 300, height: 104, borderRadius: 52, background: C.acc, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16)", textAlign: "center", ...TO(62, "#fff"), lineHeight: "94px" }}>vì sao?</div><svg width={60} height={40} style={{ position: "absolute", left: 120, top: 100 }}><path d="M2 0 H58 L30 36Z" fill={C.acc} /></svg></div></Khi>
        <Khi den={t9 + 16}><Pop at={14} kieu="moc" style={{ left: 1462, top: DAT0 - 236, width: 350, height: 236, boxSizing: "border-box", border: "7px dashed #A8A29E", borderBottom: "none", borderRadius: "30px 30px 0 0", display: "grid", placeItems: "center", ...TO(170, "#A8A29E") }}>?</Pop></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, t9 - 4), transform: `translate(${xeX}px, ${DAT0 - 198}px)` }}><div style={{ transform: "scaleX(-1)" }}><XeTai size={380} lan={1960 - xeX} c="#F43F5E" /></div></div>
        <Chu at={hich - 8} x={1642} y={480} w={420} size={62} c="#BE123C">đổi bên<br />vận chuyển</Chu>
        <Dau at={t10 + 8} x={1460} y={318} size={60} c={C.ok} goc={-6}>SỬA Ở ĐÂY</Dau>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t11} to={t13 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t11} size={88} base={<>Mà khoan <Acc c={DO}>kết luận</Acc></>} steps={[[w(b, 12, "mới") - 4, <>Mới là <Acc c="#B45309">manh mối</Acc> thôi</>], [t12, <>Hai chuyện xảy ra <Acc>cùng lúc</Acc></>]]} />
        <Ng at={t11} x={90} size={440} shirt={SKY} look="glasses" mood="neutral" moc={[[t11 + 2, "blank"], [t12, "neutral"]]} />
        <Len at={t11 + 2} style={{ left: 600, top: 218, width: 1210, height: DAT0 - 218 }}><svg width={1210} height={618} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M230 500 L170 618 M980 500 L1040 618" stroke="#8A5A34" strokeWidth={28} strokeLinecap="round" /><rect width={1210} height={540} rx={24} fill="#8A5A34" /><rect x={26} y={26} width={1158} height={488} rx={8} fill="#D9A974" />{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={50 + ((i * 197) % 1110)} cy={46 + ((i * 83) % 450)} r={4} fill="#A8703A" opacity={0.45} />)}</svg>
          {[0, 1].map((i) => <Pop key={i} at={i ? t12 + 6 : t11 + 10} kieu="treo" style={{ left: 74 + i * 612, top: 74 }}><div style={{ width: 450, height: 380, background: "#fff", borderRadius: 8, transform: `rotate(${i ? 2.5 : -3}deg)`, boxShadow: "0 14px 24px -10px rgba(28,16,8,.5)" }}><div style={{ position: "absolute", left: 22, top: 22, width: 406, height: 258, background: i ? "#FEF3C7" : "#DBEAFE", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 34, background: i ? "#D6B58A" : "#94A3B8" }} />{i ? <><div style={{ position: "absolute", left: 24, top: 80 }}><Thung size={190} /></div><div style={{ position: "absolute", left: 214, top: 54 }}><Icon name="clock" size={170} color={DO} /></div></> : <div style={{ position: "absolute", left: 40, top: 64 }}><XeTai size={330} c="#F43F5E" /></div>}</div><div style={{ position: "absolute", left: 0, right: 0, top: 296, textAlign: "center", ...TO(54) }}>{i ? "giao hàng trễ" : "đổi vận chuyển"}</div></div></Pop>)}
          <svg width={1210} height={540} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 5 }}><path d="M298 84 Q606 210 912 84" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, w(b, 12, "cùng"), w(b, 12, "cùng") + 16, 0, 1)} fill="none" stroke={DO} strokeWidth={9} strokeLinecap="round" opacity={ti(f, w(b, 12, "cùng"), 3)} />{[298, 912].map((x, i) => <g key={x} opacity={ti(f, (i ? t12 + 6 : t11 + 10) + 4)}><circle cx={x} cy={84} r={19} fill={DO} /><circle cx={x - 6} cy={78} r={6} fill="#fff" opacity={0.7} /></g>)}</svg>
        </Len>
        <Dau at={w(b, 12, "manh")} x={1012} y={672} size={76} c="#B45309" goc={-7}>MANH MỐI</Dau>
        <Note top={862}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t13}>
        <Dau0 at={t13} size={88} base={<>Coi đơn <Acc>trước và sau ngày đổi</Acc></>} steps={[[t15, <>Trễ từ trước rồi: <Acc c="#B45309">tìm tiếp</Acc></>], [t14, <>Trễ từ đúng hôm đó: <Acc c="#047857">chắc tay hơn</Acc></>]]} />
        {([[[4, 5, 7], t14, 0], [[0, 2, 3, 5, 6], t15, 1]] as [number[], number, number][]).map(([tre, at, r]) => { const y = 408 + r * 306, vao = t13 + 2 + r * 6; return <React.Fragment key={r}>
          <Pop at={vao} kieu="quet" style={{ left: 80, top: y }}><Bang w={1400} di={muot(f, vao, vao + 34, -900, 0)} /></Pop>
          <div style={{ position: "absolute", left: 80, top: y - 130, width: 1400, height: 150, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, vao, vao + 34, -900, 0)}px)` }}>{Array.from({ length: 8 }, (_, i) => { const ng = tre.includes(i) ? ti(f, at + 6 + tre.indexOf(i) * 5) : 0; return <div key={i} style={{ position: "absolute", left: day(i) - 80, top: 14 }}><Thung size={146} />{ng > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: ng }}><Thung size={146} c="#EF4444" nhan={<span style={{ fontSize: 48, letterSpacing: "-.03em", color: DO }}>trễ</span>} /></div>}</div>; })}</div></div>
        </React.Fragment>; })}
        <Pop at={t13 + 10} kieu="moc" style={{ left: 680, top: 224, width: 170, height: DAT0 - 224, zIndex: 3 }}><div style={{ position: "absolute", left: 76, top: 60, bottom: 0, width: 18, borderRadius: 9, background: C.acc }} /><div style={{ position: "absolute", left: -55, top: 0, width: 280, height: 84, borderRadius: 20, background: C.acc, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)", textAlign: "center", ...TO(54, "#fff"), lineHeight: "76px" }}>ngày đổi</div></Pop>
        <Chu at={t13 + 14} x={390} y={224} w={400} size={54} c={C.ink2}>trước</Chu><Chu at={t13 + 16} x={1150} y={224} w={400} size={54} c={C.ink2}>sau</Chu>
        <Dau at={w(b, 14, "chắc")} x={1494} y={330} size={66} c={C.ok} goc={-7}>CHẮC HƠN</Dau><Dau at={w(b, 15, "tìm")} x={1506} y={640} size={66} c="#B45309" goc={-7}>TÌM TIẾP</Dau>
        <Note top={862}>mỗi thùng một đơn · tình huống minh hoạ</Note>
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
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), kh = w(b, 0, "khoan"), cho = w(b, 1, "chỗ") - 10;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Lần tới <Acc>số tụt</Acc>…</>} steps={[[kh, <>Khoan đổ cho <Acc c={DO}>thị trường</Acc></>]]} />
        <MayTT at={0} x={800} y={204} w={980} size={124} />
        <Ng at={0} x={110} size={470} shirt="#44403C" tie mood="neutral" moc={[[kh, "blank"]]} chi={nhac(f, 6, kh + 4)} />
        <Dau at={kh + 6} x={1050} y={604} size={126} goc={-8}>KHOAN!</Dau>
      </Phase>
      <Phase from={t1} to={t2 - 2}>
        <Dau0 at={t1} size={88} base={<>Ai đang <Acc>kéo dây?</Acc></>} steps={[[cho, <>…và kéo <Acc c={DO}>ở chỗ nào?</Acc></>]]} />
        <KeoCo off={-152} ai={[["khach", t1 - 60], ["gia", t1 - 60], ["mon", t1 - 60]]} giat={[[w(b, 1, "kéo"), -1], [w(b, 1, "kéo") + 26, 1]]} />
        <BangLon at={cho} x={1450} w={390} h={220} c="#C2410C"><div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", ...TO(92, "#fff") }}>Shopee</div><div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center", ...TO(48, "#FFEDD5") }}>40 → 19</div></BangLon>
        <Note top={862}>triệu đồng · số minh hoạ</Note>
      </Phase>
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
