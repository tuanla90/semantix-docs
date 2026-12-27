import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing, nay,
} from "./longkit";
import { Person, nhac } from "./illus";
import { Bong, Dat, Dau, Quan, Roi, Thung } from "./vat";
import { DAT0, TO, Chu, Dau0, Ng, GiayMau } from "./canh";
import TJ from "../../videos/doc-tang-truong-mom-yoy/timings.json";
import BJ from "../../videos/doc-tang-truong-mom-yoy/beats.json";
import { ti, pha, Khi } from "./mem";

/* BẢN DÀI "MoM, YoY: con nước và mực biển" (slug doc-tang-truong-mom-yoy). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Mọi cột tiền, chồng hộp bánh, cột mốc, triền đồi, hàng tre vẽ đúng tỷ lệ, tính từ mặt đất. Số minh hoạ. Nguồn docs beat 04b trong content.py.
   Ẩn dụ: hai cái gương (tháng trước, năm ngoái) soi cùng một người; cột mốc; con nước và mực biển. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "doc-tang-truong-mom-yoy");
([["ba mươi phần trăm", "30%"], ["sáu trăm ba mươi sáu triệu", "636 triệu"], ["Năm trăm tám mươi lăm triệu", "585 triệu"], ["năm trăm tám mươi lăm", "585"], ["tám phần trăm", "8%"], ["một nghìn ba trăm triệu", "1.300 triệu"], ["bốn trăm năm mươi", "450"], ["sáu mươi lăm phần trăm", "65%"], ["sáu mươi bốn phần trăm", "64%"], ["tám mươi phần trăm", "80%"], ["mười phần trăm", "10%"], ["ba trăm mười bốn", "314"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const XAM = "#A8A29E", DO = C.bad, XANH = "#047857", NUOC = "#0369A1", TOI = "#1C1008", GO = "#57504A";
const NAY = [1300, 450, 585], NGOAI = [1350, 480, 636];
const kep = (v: number) => Math.min(1, Math.max(0, v)), vn = (v: number) => v.toLocaleString("vi-VN");
const BAN = { shirt: C.acc, look: "short" as const };

/* ---------- đồ dùng riêng của bài ---------- */
const Lop: React.FC<{ z?: number; o?: number; children: React.ReactNode }> = ({ z, o, children }) => <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: z, opacity: o }}>{children}</svg>;
const Tai: React.FC<{ x: number; y: number; z?: number; o?: number; them?: string; goc0?: string; children: React.ReactNode }> = ({ x, y, z, o, them = "", goc0, children }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px) ${them}`, transformOrigin: goc0 ?? "0 0" }}>{children}</div>;
/** hai chữ cùng chỗ, tan vào nhau ở mốc at */
const Hai: React.FC<{ at: number; a: React.ReactNode; b: React.ReactNode }> = ({ at, a, b }) => { const f = useCurrentFrame(), k = ti(f, at); return <span style={{ display: "grid", placeItems: "center" }}><span style={{ gridArea: "1/1", opacity: 1 - k }}>{a}</span><span style={{ gridArea: "1/1", opacity: k }}>{b}</span></span>; };
/** bệ có tên, đứng trên đất */
const Be: React.FC<{ at: number; x: number; w: number; h?: number; c?: string; size?: number; z?: number; children: React.ReactNode }> = ({ at, x, w: W, h = 66, c = GO, size = 46, z = 2, children }) => <Pop at={at} kieu="moc" style={{ left: x, top: DAT0 - h, width: W, height: h, zIndex: z }}><div style={{ height: h, borderRadius: "14px 14px 0 0", background: c, boxShadow: "inset 0 8px 0 rgba(255,255,255,.2)", textAlign: "center", whiteSpace: "nowrap", ...TO(size, "#fff"), lineHeight: `${h}px` }}>{children}</div></Pop>;
/** cọc tiền cao h px, chân ở y = day */
const CocTien: React.FC<{ x: number; day: number; h: number; w?: number; mo?: boolean }> = ({ x, day, h, w: W = 240, mo }) => { const n = Math.floor(h / 24), a = mo ? "#A3B8AC" : "#4ADE80", b = mo ? "#64776C" : "#15803D"; return h < 2 ? null : <svg width={W} height={h} style={{ position: "absolute", left: x, top: day - h, overflow: "visible" }}><rect width={W} height={h} rx={4} fill={b} />{Array.from({ length: n + 1 }, (_, i) => { const y = h - i * 24 - 10; return y < 4 ? null : <path key={i} d={`M0 ${y} H${W}`} stroke="#fff" strokeWidth={3} opacity={0.3} />; })}<rect x={W * 0.38} width={W * 0.24} height={h} fill={mo ? "#D6CFBE" : "#FDE68A"} opacity={0.9} /><rect x={W * 0.8} width={W * 0.2} height={h} fill={TOI} opacity={0.16} /><path d={`M${W * 0.07} -14 H${W * 0.93} L${W} 0 V6 H0 V0Z`} fill={a} transform="translate(0 14)" /><path d={`M${W * 0.4} 0 H${W * 0.6} L${W * 0.62} 20 H${W * 0.38}Z`} fill="#FEF3C7" /></svg>; };
/** gương đứng: phần kính là ô W x 600 */
const Guong: React.FC<{ at: number; x: number; w?: number; ten: React.ReactNode; c?: string; sang?: number; children?: React.ReactNode }> = ({ at, x, w: W = 500, ten, c = "#7C3AED", sang = 1, children }) => { const r = W / 2; return <Pop at={at} kieu="moc" style={{ left: x, top: 232, width: W, height: 604 }}>
  <svg width={W} height={604} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M60 520 L20 602 M${W - 60} 520 L${W - 20} 602`} stroke={GO} strokeWidth={26} strokeLinecap="round" /><path d={`M0 ${r} A${r} ${r * 0.9} 0 0 1 ${W} ${r} V560 Q${W} 584 ${W - 24} 584 H24 Q0 584 0 560Z`} fill={c} /><path d={`M${W - 34} ${r * 0.7} Q${W} ${r * 0.8} ${W} ${r} V560 Q${W} 584 ${W - 24} 584 H${W - 34}Z`} fill={TOI} opacity={0.18} /><path d={`M12 ${r} A${r - 12} ${r * 0.9 - 12} 0 0 1 ${r} 38`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.45} strokeLinecap="round" /></svg>
  <div style={{ position: "absolute", left: 26, top: 50, width: W - 52, height: 440, borderRadius: `${r}px ${r}px 12px 12px / ${r * 0.88}px ${r * 0.88}px 12px 12px`, overflow: "hidden", background: "linear-gradient(160deg,#F0F9FF,#CFE8FA)" }}>{children}<svg width={W - 52} height={440} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${W * 0.62} 0 L${W * 0.2} 440 M${W * 0.72} 0 L${W * 0.3} 440`} stroke="#fff" strokeWidth={20} opacity={0.28} /></svg><div style={{ position: "absolute", inset: 0, background: "#44403C", opacity: 0.45 * (1 - sang) }} /></div>
  <div style={{ position: "absolute", left: 0, top: 494, width: W, textAlign: "center", whiteSpace: "nowrap", ...TO(58, "#fff"), lineHeight: "84px" }}>{ten}</div></Pop>; };
/** cuốn sổ nằm trên đất, bìa lật quanh gáy; k: 0 đóng → 1 mở */
const So: React.FC<{ cx: number; k: number; L?: number; ten: string }> = ({ cx, k, L = 420, ten }) => {
  const F = 790, B = F - L * 0.24, v = L * 0.08, a = k * Math.PI, X = (d: number) => cx + d * Math.cos(a), sn = Math.sin(a), ngoai = a < Math.PI / 2, giay = (x: number, r: number) => <g><rect x={x} y={F} width={r} height={DAT0 - F} fill="#F3EBDC" /><path d={`M${x} ${F + 13} h${r} M${x} ${F + 25} h${r}`} stroke="#D9CBB2" strokeWidth={3} /><rect x={x - 6} y={DAT0 - 12} width={r + 12} height={12} rx={5} fill="#78350F" /></g>;
  return <Lop><g opacity={kep((k - 0.9) * 10)}>{giay(cx - L, L)}</g>{giay(cx, L)}<path d={`M${cx} ${F} H${cx + L} L${cx + L - v} ${B} H${cx}Z`} fill="#FFFDF6" /><path d={`M${cx + L * 0.12} ${F - 24} H${cx + L * 0.9} M${cx + L * 0.12} ${F - 54} H${cx + L * 0.78}`} stroke="#E9DFCB" strokeWidth={8} strokeLinecap="round" />
    <path d={`M${cx} ${F} L${X(L)} ${F - L * 0.9 * sn} L${X(L - v)} ${B - L * 0.8 * sn} L${cx} ${B}Z`} fill={ngoai ? "#B45309" : "#FFFDF6"} />{!ngoai && <path d={`M${cx} ${F} L${X(L)} ${F - L * 0.9 * sn} L${X(L - v)} ${B - L * 0.8 * sn} L${cx} ${B}Z`} fill={TOI} opacity={0.1 * sn + 0.02} />}
    {k < 0.06 && <g opacity={1 - k / 0.06} transform={`translate(${cx + L / 2 - 10} ${F - L * 0.07}) scale(1 .8)`}><text textAnchor="middle" style={{ font: `800 ${L * 0.145}px ${DISPLAY}`, letterSpacing: "-.02em" }} fill="#FEF3C7">{ten}</text></g>}</Lop>;
};
/** cột mốc cây số cao h px */
const CotMoc: React.FC<{ w: number; h: number; c?: string; children?: React.ReactNode }> = ({ w: W, h, c = "#EF4444", children }) => { const r = Math.min(W / 2, h * 0.42); return <div style={{ position: "relative", width: W, height: h }}><svg width={W} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={`M0 ${h} V${r} A${W / 2} ${r} 0 0 1 ${W} ${r} V${h}Z`} fill="#F5F2EC" /><path d={`M0 ${r + 8} V${r} A${W / 2} ${r} 0 0 1 ${W} ${r} V${r + 8}Z`} fill={c} /><path d={`M${W * 0.84} ${r * 0.28} Q${W} ${r * 0.6} ${W} ${r} V${h} H${W * 0.84}Z`} fill={TOI} opacity={0.14} /><path d={`M${W * 0.08} ${r * 0.86} Q${W * 0.14} ${r * 0.4} ${W * 0.34} ${r * 0.2}`} stroke="#fff" strokeWidth={W * 0.035} strokeLinecap="round" fill="none" opacity={0.6} /></svg>{children}</div>; };

/* ---- biển ---- */
const songPath = (x0: number, x1: number, y: number, f: number, a = 7, ph = 0) => Array.from({ length: Math.ceil((x1 - x0) / 20) + 1 }, (_, i) => { const x = Math.min(x1, x0 + i * 20); return `${i ? "L" : "M"}${x} ${(y + Math.sin(x / 55 + f / 18 + ph) * a).toFixed(1)}`; }).join(" ");
/** khung biển: y = mặt nước hiện tại (toạ độ màn hình) */
const BienKhung: React.FC<{ id: string; x: number; y0?: number; w: number; h: number; nuoc: number; trang?: number; coc?: number; sau?: React.ReactNode; truoc?: React.ReactNode }> = ({ id, x, y0 = 216, w: W, h, nuoc, trang = 300, coc, sau, truoc }) => { const f = useCurrentFrame(), day = y0 + h; return <Lop><defs><clipPath id={id}><rect x={x} y={y0} width={W} height={h} rx={34} /></clipPath></defs><g clipPath={`url(#${id})`}>
  <rect x={x} y={y0} width={W} height={h} fill="#DFF3FE" /><circle cx={x + W - 150} cy={trang} r={56} fill="#FCD34D" /><circle cx={x + W - 150} cy={trang} r={84} fill="#FCD34D" opacity={0.25} /><path d={`M${x + 70} ${y0 + 118} a28 28 0 0 1 54 -10 a34 34 0 0 1 60 12 a22 22 0 0 1 4 42 h-118 a22 22 0 0 1 0 -44Z`} fill="#fff" />
  <path d={`${songPath(x, x + W, nuoc - 13, f, 9, 2)} V${day} H${x}Z`} fill="#7DD3FC" />{sau}
  {coc !== undefined && <g><rect x={coc - 34} y={y0 + 70} width={68} height={h} rx={12} fill="#fff" /><rect x={coc + 12} y={y0 + 70} width={22} height={h} fill={TOI} opacity={0.1} />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={coc - 34} y={y0 + 92 + i * 38} width={i % 2 ? 28 : 46} height={9} fill="#EF4444" />)}</g>}
  <path d={`${songPath(x, x + W, nuoc, f)} V${day} H${x}Z`} fill="#0EA5E9" opacity={0.9} /><path d={songPath(x, x + W, nuoc, f)} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} /><path d={`${songPath(x, x + W, nuoc + 90, f, 8, 1)} V${day} H${x}Z`} fill={NUOC} opacity={0.35} />{truoc}</g></Lop>; };
/** thuyền có người ngồi; gốc = giữa mặt nước */
const Thuyen: React.FC<{ x: number; y: number; w?: number; c?: string; ng?: React.ComponentProps<typeof Person>; z?: number; o?: number }> = ({ x, y, w: W = 420, c = "#DC2626", ng, z, o }) => { const f = useCurrentFrame(), g = W * 0.6; return <Tai x={x - W / 2} y={y - W * 0.2 + Math.sin(f / 13) * 4} z={z} o={o} them={`rotate(${Math.sin(f / 17) * 2}deg)`} goc0={`${W / 2}px ${W * 0.2}px`}><div style={{ position: "absolute", left: W * 0.2, top: -g * 0.86 }}><Person size={g} {...BAN} {...ng} /></div><svg width={W} height={W * 0.34} viewBox="0 0 420 143" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M0 24 H420 Q396 132 330 140 H90 Q24 132 0 24Z" fill={c} /><path d="M14 74 Q60 88 210 88 Q360 88 406 74 Q384 134 330 140 H90 Q36 134 14 74Z" fill={TOI} opacity={0.2} /><rect x={-10} y={10} width={440} height={28} rx={14} fill="#FEF3C7" /><rect x={-10} y={26} width={440} height={12} rx={6} fill={TOI} opacity={0.12} /></svg></Tai>; };

/* ---------- 00. Hai cọc tiền, pháo giấy · sổ năm ngoái mở ra · một người đứng giữa hai cái gương ---------- */
const Phao: React.FC = () => <svg width={300} height={300} viewBox="0 0 300 300" style={{ display: "block", overflow: "visible" }}><path d="M40 290 L100 92 L214 200Z" fill={C.acc} /><path d="M40 290 L170 158 L214 200Z" fill={TOI} opacity={0.17} /><path d="M82 150 L156 222 M64 210 L112 254" stroke="#FBBF24" strokeWidth={17} /><ellipse cx={157} cy={146} rx={80} ry={26} transform="rotate(43 157 146)" fill="#4C1D95" /></svg>;
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), tang = w(b, 0, "tăng"), no = w(b, 1, "bùng"), giam = w(b, 6, "giảm"), lo = w(b, 8, "hay");
  const K = 0.72, h2 = 450 * K * muot(f, 6, 26, 0, 1), h3 = 585 * K * muot(f, 12, tang + 16, 0.3, 1), day = DAT0 - 66, q = 0.65, a = 636 * q * muot(f, w(b, 3, "bán") - 6, w(b, 3, "bán") + 24, 0, 1), c = 585 * q;
  const sL = f < t8 ? 1 : 1 - 0.75 * ti(f, lo) , sR = f < t6 ? 1 : 1 - 0.75 * (1 - ti(f, giam)) * ti(f, t6) - 0.75 * ti(f, t8) * (1 - ti(f, lo));
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Tháng 3 <Acc c={XANH}>tăng 30%</Acc></>} steps={[[no - 3, <><Acc>Bùng nổ</Acc> rồi anh em!</>]]} />
        <Ng at={0} x={96} size={470} {...BAN} moc={[[tang, "happy"]]} raise={nhac(f, no - 4)} />
        <Be at={2} x={690} w={280}>tháng 2</Be><Be at={4} x={1040} w={280} c={C.acc}>tháng 3</Be>
        <CocTien x={710} day={day} h={h2} mo /><CocTien x={1060} day={day} h={h3} />
        <Chu at={16} x={830} y={day - 450 * K - 100} w={300} size={76} c={C.ink2}>450</Chu><Chu at={tang} x={1180} y={day - 585 * K - 100} w={300} size={84}>585</Chu>
        <div style={{ position: "relative", zIndex: 6 }}><Chu at={w(b, 0, "30")} x={1590} y={270} w={460} size={170} c={XANH}>+30%</Chu></div>
        <Pop at={t1} kieu="moc" style={{ left: 1470, top: DAT0 - 290 }}><Phao /></Pop>
        {f > no && Array.from({ length: 34 }, (_, i) => { const u = kep((f - no - (i % 5)) / 34), g = -0.35 - (i % 9) * 0.13, v = 330 + (i * 47) % 260; return u <= 0 || u >= 1 ? null : <Tai key={i} x={1650 + Math.cos(g) * v * u * (i % 3 ? 0.5 : -0.7)} y={650 + Math.sin(g) * v * u * 0.95 + 420 * u * u} z={5} o={Math.min(1, (1 - u) * 3)} them={`rotate(${f * 9 + i * 40}deg)`}><div style={{ width: 24, height: 14, borderRadius: 4, background: [ROSE, SKY, AMBER, EMERALD, C.acc][i % 5] }} /></Tai>; })}
        <Note top={862}>triệu đồng · tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={88} base={<>Mở <Acc>sổ năm ngoái</Acc></>} steps={[[t5, <>Hoá ra <Acc c={DO}>thụt 8%</Acc></>], [t3, <>Cũng <Acc>tháng 3</Acc></>]]} />
        <Ng at={t2} x={96} size={410} {...BAN} mood="happy" moc={[[t4 + 4, "blank"], [t5, "worried"]]} />
        <So cx={960} L={400} ten="Sổ năm ngoái" k={muot(f, w(b, 2, "sổ") - 4, w(b, 2, "sổ") + 20, 0, 1)} />
        <CocTien x={840} day={764} h={a} mo /><Be at={w(b, 3, "bán") - 8} x={800} w={320} size={50}>năm ngoái</Be>
        <Be at={t2} x={1420} w={320} c={C.acc} size={50}>năm nay</Be><Pop at={t2 + 2} kieu="moc" style={{ left: 1460, top: DAT0 - 66 - c, width: 240, height: c }}><CocTien x={0} day={c} h={c} /></Pop>
        <Chu at={w(b, 3, "636")} x={960} y={764 - 636 * q - 96} w={400} size={84} c={C.ink2}>636</Chu><Chu at={t4} x={1580} y={770 - 585 * q - 96} w={400} size={84}>585</Chu>
        <Lop z={3}><path d={`M1090 ${766 - 636 * q} H1440`} stroke={DO} strokeWidth={8} strokeDasharray="22 14" opacity={ti(f, t5 - 2)} /></Lop>
        <Chu at={t5} x={1268} y={420} w={340} size={150} c={DO}>−8%</Chu>
        <Note at={t2} top={862}>triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Vừa tăng 30, <Acc c={DO}>vừa giảm 8</Acc></>} steps={[[t8, <>Nên <Acc c={XANH}>mừng</Acc>, hay nên <Acc c={DO}>lo?</Acc></>], [t7, <>Cả hai <Acc>đều đúng</Acc></>]]} />
        <Guong at={t6} x={100} ten="tháng trước" c="#0F766E" sang={sL}><div style={{ position: "absolute", left: 0, top: 26, width: 448, textAlign: "center", zIndex: 1, ...TO(124, XANH) }}>+30%</div><div style={{ position: "absolute", left: 84, top: 166 }}><Person size={280} {...BAN} mood="happy" /></div></Guong>
        <Guong at={t6 + 4} x={1320} ten="năm ngoái" c="#B91C1C" sang={sR}><div style={{ position: "absolute", left: 0, top: 26, width: 448, textAlign: "center", zIndex: 1, ...TO(124, DO), opacity: ti(f, giam) }}>−8%</div><div style={{ position: "absolute", left: 84, top: 166 }}><Person size={280} {...BAN} mood="worried" /></div></Guong>
        <Ng at={t6 + 2} x={710} size={500} {...BAN} mood="happy" moc={[[giam, "worried"], [t7, "neutral"], [w(b, 8, "mừng"), "happy"], [lo + 6, "worried"]]} />
        <Pop at={t6 + 8} kieu="xoay" style={{ left: 790, top: DAT0 - 100, zIndex: 3 }}><div style={{ width: 340, height: 92, borderRadius: 20, background: "#fff", boxShadow: `inset 0 0 0 6px ${C.acc}, 0 10px 20px -10px rgba(28,16,8,.6)`, textAlign: "center", whiteSpace: "nowrap", ...TO(60), lineHeight: "88px" }}>585 triệu</div></Pop>
        <Note at={t6} top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Đổi cột mốc · dãy cột mốc 13 tháng · con nước lên · hai năm soi cùng con nước ---------- */
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), moc = w(b, 0, "mốc"), mom = w(b, 2, "tháng"), yoy = w(b, 3, "đúng");
  const K = 0.52, doi = muot(f, t1 + 2, t1 + 20, 0, 1), H = (450 + 186 * doi) * K, HB = 585 * K, yb = DAT0 - HB, ym = DAT0 - H, X = (i: number) => 118 + i * 128, lt = X(12) + 56;
  const len = muot(f, t5 - 4, t5 + 54, 0, 1), mat = 770 - 130 * len, tr = f > t7 && f < t8 ? Math.sin((f - t7) / 9) : 0, nhip = tr * 62 * Math.min(1, (f - t7) / 10, (t8 - f) / 10), LA = 760 - 300 - nhip, LB = 760 - 276 - nhip;
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Tăng trưởng là <Acc>so với cái mốc</Acc></>} steps={[[t1, <>Đổi mốc, <Acc c={DO}>số đổi</Acc></>]]} />
        <Be at={0} x={840} w={460} h={HB} c={C.acc} size={64}><span style={{ position: "relative", top: -40 }}>tháng này</span></Be><Chu at={4} x={1070} y={DAT0 - 130} w={400} size={104} c="#fff">585</Chu>
        <Ng at={2} x={920} y={yb - 300} size={300} {...BAN} moc={[[moc, "happy"], [t1 + 10, "worried"]]} />
        <Pop at={w(b, 0, "so")} kieu="moc" style={{ left: 200, top: 0, width: 430, height: DAT0 }}><div style={{ position: "absolute", left: 0, bottom: 0 }}><CotMoc w={430} h={H} /></div><div style={{ position: "absolute", left: 0, top: DAT0 - 120, width: 430, textAlign: "center", whiteSpace: "nowrap", ...TO(58), lineHeight: "56px" }}><Hai at={t1 + 8} a={<>tháng 2<br />450</>} b={<>năm ngoái<br />636</>} /></div></Pop>
        <Lop z={3} o={ti(f, moc - 4)}><path d={`M430 ${ym} H1500`} stroke="#EF4444" strokeWidth={8} strokeDasharray="22 14" /><path d={`M1300 ${yb} H1500`} stroke={C.acc} strokeWidth={8} /><path d={`M1460 ${ym} V${yb}`} stroke={C.ink} strokeWidth={10} /></Lop>
        <Chu at={moc} x={1660} y={ym - 60 - 40} w={320} size={140}><span style={{ color: pha(f, t1 + 6, XANH, DO) }}><Hai at={t1 + 8} a="+30%" b="−8%" /></span></Chu>
        <Note top={862}>triệu đồng · số minh hoạ, chiều cao vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dau0 at={t2} size={84} base={<><Acc c={NUOC}>MoM</Acc>: so tháng liền trước</>} steps={[[t3, <><Acc>YoY</Acc>: so tháng này năm ngoái</>]]} />
        <Lop><rect x={60} y={764} width={1800} height={80} rx={14} fill="#44403C" /><path d="M120 776 H1800" stroke="#FDE68A" strokeWidth={5} strokeDasharray="40 26" /><text x={X(0) - 4} y={830} style={{ font: `800 44px ${DISPLAY}` }} fill="#fff">năm ngoái</text><text x={1800} y={830} textAnchor="end" style={{ font: `800 44px ${DISPLAY}` }} fill="#fff">năm nay</text></Lop>
        <Ng at={t2} x={lt - 118} y={372} size={230} {...BAN} />
        {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3].map((m, i) => { const chon = i === 12 ? 1 : i === 11 ? ti(f, mom) * (1 - 0.6 * ti(f, t3)) : i === 0 ? ti(f, yoy + 14) : 0; return <Pop key={i} at={t2 + (12 - i) * 1.2} kieu="moc" style={{ left: X(i), top: 764 - 172, width: 112, zIndex: 2 }}><CotMoc w={112} h={172} c={i === 12 ? C.acc : `color-mix(in srgb, ${i === 11 ? SKY : C.acc} ${Math.round(chon * 100)}%, #A8A29E)`}><div style={{ position: "absolute", left: 0, top: 66, width: 112, textAlign: "center", ...TO(80, chon > 0.5 ? C.ink : "#8A837D"), lineHeight: "104px" }}>{m}</div></CotMoc></Pop>; })}
        <Lop z={3}>{([[mom, `M${lt - 66} 440 C${lt - 130} 370 ${X(11) - 30} 430 ${X(11) + 20} 574`, SKY, X(11) + 20], [yoy, `M${lt - 70} 400 C${lt - 300} 190 ${X(1)} 200 ${X(0) + 56} 574`, C.acc, X(0) + 56]] as [number, string, string, number][]).map(([at, d, c, x]) => <g key={at} opacity={ti(f, at - 4, 5)}><path d={d} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, at - 4, at + 20, 0, 1)} /><path d={`M${x - 26} 546 L${x} 578 L${x + 26} 546`} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ti(f, at + 15)} /></g>)}</Lop>
        <Chu at={w(b, 2, "MoM") - 6} x={1310} y={440} w={420} size={120} c={NUOC}>MoM</Chu><Chu at={w(b, 3, "YoY") - 6} x={760} y={362} w={420} size={150} c={C.acc}>YoY</Chu>
      </Phase>
      {/* ra biển: nước lên theo con nước */}
      <Phase from={t4} to={t6 - 2}>
        <Dau0 at={t4} size={88} base={<>Giống như <Acc c={NUOC}>đứng ngoài biển</Acc></>} steps={[[w(b, 5, "đâu"), <>…đâu phải <Acc c={DO}>biển đang dâng</Acc></>], [t5, <>Buổi sáng, <Acc c={NUOC}>nước lên</Acc></>]]} />
        <BienKhung id="mb1" x={100} w={1720} h={620} nuoc={mat} trang={560 - 250 * muot(f, t4, t6, 0, 1)} coc={940} sau={<g><path d="M190 560 V840 M430 560 V840 M660 560 V840" stroke="#8A5527" strokeWidth={36} /></g>} />
        <Ng at={t4} x={190} y={560 - 330} size={330} {...BAN} moc={[[t5 + 4, "happy"], [w(b, 5, "đâu"), "neutral"]]} />
        <Lop z={2} o={ti(f, t4)}><rect x={100} y={552} width={640} height={44} rx={10} fill="#B7793C" /><rect x={100} y={580} width={640} height={16} rx={8} fill={TOI} opacity={0.2} /></Lop>
        <Thuyen x={1390} y={mat} w={430} ng={{ shirt: AMBER, look: "long" }} o={ti(f, t4)} />
        <Lop z={3} o={ti(f, t5 + 4)}><path d={`M830 ${762} V${mat + 26}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={len > 0.3 ? kep((len - 0.3) * 5) : 0} /><path d={`M800 ${mat + 50} L830 ${mat + 18} L860 ${mat + 50}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={kep((len - 0.3) * 5)} /></Lop>
      </Phase>
      <Phase from={t6}>
        <Dau0 at={t6} size={84} base={<>Phải so <Acc c={NUOC}>cùng con nước</Acc></>} steps={[[t8, <><Acc>YoY</Acc> thấy mực biển</>], [t7, <><Acc c={NUOC}>MoM</Acc> thấy con nước</>]]} />
        <BienKhung id="mb2" x={100} w={840} h={540} nuoc={LA} coc={520} /><BienKhung id="mb3" x={980} w={840} h={540} nuoc={LB} coc={1400} />
        <Thuyen x={300} y={LA} w={280} z={2} o={ti(f, t6)} ng={{ shirt: AMBER, look: "long" }} /><Thuyen x={1180} y={LB} w={280} z={2} o={ti(f, t6 + 3)} ng={{ shirt: AMBER, look: "long" }} />
        {[640, 1520].map((x, i) => <Lop key={x} z={3} o={ti(f, t7 - 2) * (1 - ti(f, t8 - 4))}><path d={`M${x + 60} ${i ? 408 : 384} V${i ? 560 : 536} M${x + 28} ${i ? 440 : 416} L${x + 60} ${i ? 406 : 382} L${x + 92} ${i ? 440 : 416} M${x + 28} ${i ? 530 : 506} L${x + 60} ${i ? 562 : 538} L${x + 92} ${i ? 530 : 506}`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Lop>)}
        <Lop z={1} o={ti(f, t8 + 2)}><path d="M100 460 H1820" stroke="#EF4444" strokeWidth={10} strokeDasharray="30 18" style={{ clipPath: `inset(-20px ${100 - 100 * muot(f, t8 + 2, t8 + 26, 0, 1)}% -20px 0)` }} /></Lop>
        <Chu at={w(b, 8, "mực")} x={1640} y={500} w={340} size={60} c="#fff">thấp hơn</Chu>
        <Be at={t6 + 2} x={300} w={440} h={80} size={52}>năm ngoái</Be><Be at={t6 + 5} x={1180} w={440} h={80} c={C.acc} size={52}>năm nay</Be>
        <Note at={t6} top={862}>hình minh hoạ, hai mực nước lệch 8%</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Chồng hộp bánh kẹo (mỗi hộp 50 triệu) · mở năm ngoái · hai tờ kính chồng lên nhau ---------- */
const TY = 0.34;
const MAUHOP: Record<string, string[]> = { nay: ["#8B5CF6", "#7C3AED"], ngoai: ["#CBC5BE", "#B3ABA3"] };
/** chồng hộp cao v*TY px, mỗi hộp 50 triệu; k = phần đã xếp */
const Chong: React.FC<{ x: number; v: number; w?: number; k: number; loai?: "nay" | "ngoai"; day?: number }> = ({ x, v, w: W = 190, k, loai = "nay", day = DAT0 - 66 }) => { const h = v * TY, o = 50 * TY, n = Math.ceil(v / 50 - 0.001), cao = h * k; return <div style={{ position: "absolute", left: x, top: day - cao, width: W, height: cao, overflow: "hidden" }}><svg width={W} height={h} style={{ position: "absolute", left: 0, bottom: 0, display: "block" }}>{Array.from({ length: n }, (_, i) => { const y = h - (i + 1) * o; return <g key={i}><rect x={i % 2 ? 3 : 0} y={y} width={W - 3} height={o - 1.5} rx={3} fill={MAUHOP[loai][i % 2]} /><rect x={W * 0.42} y={y} width={W * 0.16} height={o - 1.5} fill={loai === "nay" ? "#FDE68A" : "#F1EDE7"} /></g>; })}<rect x={W * 0.82} width={W * 0.18} height={h} fill={TOI} opacity={0.13} /></svg></div>; };
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13);
  const g = (a: number, d = 20) => muot(f, a, a + d, 0, 1), GX = [390, 940, 1490], day = DAT0 - 66, len = [t6 - 30, t6 - 30, t10], cu = [t6 + 8, w(b, 7, "rớt") - 2, t11], song = g(t8 - 2, 34);
  const truot = 1500 * (1 - muot(f, t12 + 14, t12 + 44, 0, 1)), PX = 540, v = Math.sin(f / 14) * 5, CX = [80, 480, 880];
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Một shop <Acc>bánh kẹo</Acc></>} steps={[[t5, <>Khoan…</>], [t4, <><Acc c={DO}>Hoảng chưa?</Acc></>], [t2, <>Tháng sau <Acc c={DO}>còn 450</Acc></>], [t1, <>Tháng Tết <Acc>bán 1.300 triệu</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 96, top: DAT0 - 368 }}><Quan size={470} c={ROSE} /><div style={{ position: "absolute", left: 38, top: 44, width: 395, textAlign: "center", ...TO(46, "#fff"), lineHeight: "44px", letterSpacing: 0 }}>BÁNH KẸO</div></Pop>
        <Be at={6} x={630} w={270}>tháng Tết</Be><Be at={9} x={960} w={270}>tháng 2</Be>
        <Chong x={655} v={1300} w={220} k={g(t1 + 4, 34)} /><Chong x={985} v={450} w={220} k={g(t2 + 4)} />
        <Chu at={w(b, 1, "1.300")} x={765} y={day - 1300 * TY - 82} w={300} size={68}>1.300</Chu><Chu at={w(b, 2, "450")} x={1095} y={day - 450 * TY - 84} w={300} size={72}>450</Chu>
        <Lop z={3} o={ti(f, t3 - 2)}><path d="M900 330 Q1040 350 1090 476" stroke={DO} strokeWidth={14} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g(t3 - 2, 16)} /><path d="M1058 452 L1094 486 L1116 442" stroke={DO} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={ti(f, t3 + 10)} /></Lop>
        <Chu at={t3 + 2} x={1230} y={262} w={400} size={140} c={DO}>−65%</Chu>
        <Ng at={3} x={1340} size={440} shirt={EMERALD} look="bun" mood="happy" moc={[[t2 + 10, "neutral"], [t3 + 6, "worried"], [t5, "neutral"]]} raise={nhac(f, t5 - 4)} />
        <Note top={862}>triệu đồng · số minh hoạ, mỗi hộp bánh 50 triệu</Note>
      </Phase>
      <Phase from={t6} to={t12 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Mở <Acc>năm ngoái</Acc> ra</>} steps={[[t11, <>Năm ngoái <Acc>nảy còn hơn</Acc></>], [t10, <>Tháng 3 nảy lên: <Acc c={NUOC}>con nước</Acc></>], [t9, <>Hết Tết, <Acc c={NUOC}>năm nào cũng rút</Acc></>], [t8, <>Đó là <Acc c={NUOC}>con nước</Acc></>], [t7, <>Tết xong <Acc>cũng rớt</Acc></>]]} />
        {/* con nước chạy qua đỉnh các chồng hộp */}
        <Lop><g style={{ clipPath: `inset(-40px ${100 - 100 * song}% 0 0)` }}><path d={`M100 ${324 + v} C240 ${312 - v} 470 ${314 + v} 590 330 C690 350 680 ${606 + v} 780 612 C900 ${620 + v} 1050 ${620 - v} 1140 612 C1230 600 1260 ${568 + v} 1340 564 C1500 ${556 - v} 1700 ${560 + v} 1820 ${552 - v} V836 H100Z`} fill="#38BDF8" opacity={0.3} /><path d={`M100 ${324 + v} C240 ${312 - v} 470 ${314 + v} 590 330 C690 350 680 ${606 + v} 780 612 C900 ${620 + v} 1050 ${620 - v} 1140 612 C1230 600 1260 ${568 + v} 1340 564 C1500 ${556 - v} 1700 ${560 + v} 1820 ${552 - v}`} stroke="#0EA5E9" strokeWidth={11} fill="none" strokeLinecap="round" /></g></Lop>
        {GX.map((x, i) => <React.Fragment key={x}><Be at={t6 + i * 2} x={x - 220} w={440}>{["tháng Tết", "tháng 2", "tháng 3"][i]}</Be>
          <Chong x={x - 200} v={NGOAI[i]} loai="ngoai" k={g(cu[i], 22)} /><Chong x={x + 10} v={NAY[i]} k={g(len[i], 20)} />
          <Chu at={cu[i] + 14} x={x - 105} y={day - NGOAI[i] * TY - 68} w={240} size={56} c={C.ink2}>{vn(NGOAI[i])}</Chu><Chu at={Math.max(t6, len[i] + 12)} x={x + 105} y={day - NGOAI[i] * TY - 70} w={240} size={60} c={C.accInk}>{vn(NAY[i])}</Chu></React.Fragment>)}
        {([[t6 + 4, 940, 330, "năm nay −65%", C.acc], [w(b, 7, "64"), 940, 244, "năm ngoái −64%", C.ink2], [w(b, 10, "30"), 1500, 330, "năm nay +30%", C.acc], [w(b, 11, "nảy"), 1500, 244, "năm ngoái +32,5%", C.ink2]] as [number, number, number, string, string][]).map(([at, x, y, t, c]) => <Chu key={t} at={at} x={x} y={y} w={640} size={62} c={c}><span style={{ whiteSpace: "nowrap" }}>{t}</span></Chu>)}
        <Note at={t6} top={862}>triệu đồng · số minh hoạ, mỗi hộp bánh 50 triệu</Note>
      </Phase>
      <Phase from={t12}>
        <Dat y={DAT0} />
        <Dau0 at={t12} size={88} base={<>Chồng <Acc>hai năm</Acc> lên nhau</>} steps={[[t13, <>Tháng nào cũng <Acc c={DO}>thấp hơn chút</Acc></>]]} />
        <Ng at={t12} x={92} size={410} shirt={EMERALD} look="bun" moc={[[t13, "worried"]]} />
        {([["ngoai", NGOAI, 0, "năm ngoái"], ["nay", NAY, truot, "năm nay"]] as const).map(([k, V, dx, ten], p) => <Tai key={k} x={PX + dx} y={228} z={p + 1} o={ti(f, t12)}><div style={{ position: "relative", width: 1280, height: 608, borderRadius: 26, background: p ? "rgba(196,181,253,.16)" : "rgba(231,229,228,.65)", boxShadow: `inset 0 0 0 7px ${p ? "#A78BFA" : "#C7C2BC"}, 0 16px 30px -18px rgba(28,16,8,.5)` }}>
          {V.map((v, i) => <div key={i} style={{ position: "absolute", left: CX[i], bottom: 74, width: 290, height: v * TY, borderRadius: "10px 10px 0 0", background: p ? "#8B5CF6" : "#8A837D", boxShadow: "inset -34px 0 0 rgba(28,16,8,.12)" }} />)}
          {!p && ["tháng Tết", "tháng 2", "tháng 3"].map((t, i) => <div key={t} style={{ position: "absolute", left: CX[i] - 40, bottom: 12, width: 370, textAlign: "center", ...TO(50) }}>{t}</div>)}
          <div style={{ position: "absolute", right: 34, top: p ? 96 : 26, display: "flex", alignItems: "center", gap: 18, ...TO(52) }}><span style={{ width: 46, height: 46, borderRadius: 10, background: p ? "#8B5CF6" : "#8A837D" }} />{ten}</div></div></Tai>)}
        {CX.map((x, i) => { const a = 228 + 608 - 74, y1 = a - NGOAI[i] * TY, y0 = a - NAY[i] * TY, k = g(t13 + i * 8, 10); return <React.Fragment key={x}><div style={{ position: "absolute", left: PX + x, top: y1, width: 290, height: y0 - y1, background: "#EF4444", borderRadius: "8px 8px 0 0", zIndex: 4, opacity: k }} /><Chu at={t13 + 4 + i * 8} x={PX + x + 145} y={i ? y1 - 112 : y0 + 20} w={290} size={96} c={i ? DO : "#fff"}>{["−4%", "−6%", "−8%"][i]}</Chu></React.Fragment>; })}
        <Note at={t12} top={862}>số minh hoạ · hai tờ kính cùng một thước</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Gương méo · bánh chưng biết chạy · đứng dưới đáy mà khoe · hàng tre lớn dần ---------- */
const LichT: React.FC<{ w: number; ten: string; n: number; tet: number; k: number }> = ({ w: W, ten, n, tet, k }) => { const o = (W - 50) / 7, h = 82; return <div style={{ position: "relative", width: W, height: 110 + h * 5 + 26, background: "#fff", borderRadius: 28, boxShadow: "0 18px 36px -18px rgba(28,16,8,.45)" }}><div style={{ height: 96, borderRadius: "28px 28px 0 0", background: C.acc, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.14)", textAlign: "center", ...TO(64, "#fff"), lineHeight: "88px" }}>{ten}</div>{Array.from({ length: n }, (_, i) => { const t = i + 1 === tet; return <div key={i} style={{ position: "absolute", left: 25 + (i % 7) * o + 4, top: 108 + Math.floor(i / 7) * h + 4, width: o - 8, height: h - 8, borderRadius: 14, background: t ? `color-mix(in srgb, #EF4444 ${Math.round(k * 100)}%, #F1EFEC)` : "#F1EFEC", textAlign: "center", ...TO(46, t && k > 0.5 ? "#fff" : "#A8A29E"), lineHeight: `${h - 10}px` }}>{i + 1}</div>; })}</div>; };
/** bánh chưng có mặt và hai chân chạy; buoc = pha bước chân, chay 0..1 */
const BanhChung: React.FC<{ size?: number; buoc: number; chay: number }> = ({ size = 260, buoc, chay }) => { const a = Math.sin(buoc) * 34 * chay; return <svg width={size} height={size * 1.12} viewBox="0 0 260 291" style={{ display: "block", overflow: "visible" }}>{[a, -a].map((g, i) => <g key={i} transform={`rotate(${g} ${100 + i * 60} 206)`}><path d={`M${100 + i * 60} 200 V272`} stroke="#14532D" strokeWidth={17} strokeLinecap="round" /><path d={`M${96 + i * 60} 280 h34`} stroke="#EF4444" strokeWidth={23} strokeLinecap="round" /></g>)}<g transform={`translate(0 ${-Math.abs(Math.cos(buoc)) * 10 * chay}) rotate(${6 * chay} 130 120)`}><rect x={20} y={14} width={220} height={200} rx={26} fill="#15803D" /><path d="M190 14 H214 a26 26 0 0 1 26 26 V188 a26 26 0 0 1 -26 26 H190Z" fill={TOI} opacity={0.18} /><path d="M20 56 L62 14 M20 214 L62 170 M240 56 L198 14" stroke="#166534" strokeWidth={8} opacity={0.7} /><path d="M94 14 V214 M166 14 V214 M20 80 H240 M20 148 H240" stroke="#FDE68A" strokeWidth={9} /><rect x={62} y={62} width={136} height={104} rx={26} fill="#22C55E" /><circle cx={102} cy={104} r={11} fill="#1C1917" /><circle cx={158} cy={104} r={11} fill="#1C1917" /><circle cx={106} cy={100} r={4} fill="#fff" /><circle cx={162} cy={100} r={4} fill="#fff" /><path d="M110 132 Q130 150 150 132" stroke="#1C1917" strokeWidth={7} strokeLinecap="round" fill="none" /></g></svg>; };
const DAY = [780, 1300, 450, 585, 700, 760, 810];
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11);
  const mot = w(b, 2, "một"), hai = w(b, 2, "hai") - 24, vao = muot(f, t1, t1 + 26, 0, 1), sang = muot(f, hai - 4, hai + 26, 0, 1), chay = Math.max(1 - ti(f, t1 + 24, 6), ti(f, hai - 6, 5) * (1 - ti(f, hai + 24, 6))), bx = -260 + 590 * vao + 900 * sang, buoc = (590 * vao + 900 * sang) / 34, gop = muot(f, t3, t3 + 22, 0, 1);
  const X = (i: number) => 220 + i * 247, Y = (v: number) => DAT0 - v * 0.4, doi = DAY.map((v, i) => i ? `C${X(i) - 110} ${Y(DAY[i - 1])} ${X(i) - 137} ${Y(v)} ${X(i)} ${Y(v)}` : `M100 ${Y(v)} H${X(0)}`).join(" ") + ` H1820 V${DAT0} H100Z`;
  const G = Array.from({ length: 13 }, (_, i) => 100 * 1.1 ** i), gk = muot(f, t10 + 10, w(b, 11, "314") + 4, 0, 12), KT = 1.52;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>So cùng kỳ, <Acc c={DO}>vẫn có bẫy</Acc></>} />
        <Ng at={0} x={200} size={520} {...BAN} moc={[[24, "worried"]]} />
        <Guong at={1} x={1000} w={620} ten="gương méo" c="#BE185D">{Array.from({ length: 74 }, (_, i) => { const k = 1 + 0.3 * Math.sin(i * 0.13 + f / 16); return <div key={i} style={{ position: "absolute", left: 0, top: i * 6, width: 568, height: 7, overflow: "hidden" }}><div style={{ position: "absolute", left: 84, top: 30 - i * 6, transform: `scaleX(${k})`, transformOrigin: "50% 50%" }}><Person size={410} {...BAN} mood="worried" /></div></div>; })}</Guong>
      </Phase>
      <Phase from={t1} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t1} size={88} base={<>Bẫy một: <Acc>Tết biết chạy</Acc></>} steps={[[t3, <>Gộp <Acc>cả hai tháng</Acc>, rồi so</>], [hai, <>…có năm <Acc>tháng hai</Acc></>], [t2, <>Có năm rơi <Acc>tháng một</Acc></>]]} />
        <Tai x={96 + 70 * gop} y={0}><Pop at={t1} kieu="treo" style={{ left: 0, top: 250 }}><LichT w={790} ten="tháng 1" n={31} tet={29} k={ti(f, mot)} /></Pop></Tai>
        <Tai x={1034 - 70 * gop} y={0}><Pop at={t1 + 3} kieu="treo" style={{ left: 0, top: 250 }}><LichT w={790} ten="tháng 2" n={28} tet={17} k={ti(f, hai + 24)} /></Pop></Tai>
        <Lop z={3} o={ti(f, t3 + 14)}><rect x={140} y={240} width={1640} height={572} rx={40} fill="none" stroke="#EF4444" strokeWidth={20} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, t3 + 14, t3 + 38, 0, 1)} /></Lop>
        <Tai x={bx} y={DAT0 - 282} z={4}><BanhChung size={250} buoc={buoc} chay={chay} /></Tai>
        {([[mot + 4, 575, "Tết 2025"], [hai + 24, 1482, "Tết 2026"]] as [number, number, string][]).map(([at, x, t], i) => <Khi key={t} tu={at - 1} den={t3}><Tai x={x} y={690} z={3}><div style={{ background: DO, borderRadius: 20, padding: "8px 28px", whiteSpace: "nowrap", boxShadow: "0 12px 22px -12px rgba(28,16,8,.6)", ...TO(64, "#fff") }}>{t}</div></Tai></Khi>)}
      </Phase>
      {/* triền đồi doanh thu: đứng dưới đáy đo lên */}
      <Phase from={t4} to={t7 - 2}>
        <Dau0 at={t4} size={88} base={<>Bẫy hai: <Acc>chọn mốc để khoe</Acc></>} steps={[[t6, <>So với đáy, <Acc c={DO}>gì chẳng tăng</Acc></>]]} />
        <Lop><defs><clipPath id="doi3"><rect x={100} y={214} width={1720} height={622} rx={34} /></clipPath></defs><g clipPath="url(#doi3)" opacity={ti(f, t4 - 1)}><rect x={100} y={214} width={1720} height={622} fill="#E0F2FE" /><path d="M100 520 Q400 380 760 560 T1400 500 T1820 440 V836 H100Z" fill="#BAE0D0" /><path d={doi} fill="#22A565" /><path d={doi} fill="none" stroke="#86EFAC" strokeWidth={16} /><path d={doi} transform="translate(0 70)" fill={TOI} opacity={0.1} /></g></Lop>
        <Ng at={t4 + 2} x={X(2) - 135} y={Y(450) - 262} size={270} shirt="#44403C" tie mood="neutral" moc={[[t5, "happy"]]} raise={nhac(f, t5)} z={2} />
        <Chu at={t4 + 8} x={X(2)} y={Y(450) + 30} w={360} size={64} c="#fff">đáy: 450</Chu>
        <Lop z={3}><g opacity={ti(f, t5 - 2)}><path d={`M${X(2) + 130} ${Y(450)} H${X(6)}`} stroke="#fff" strokeWidth={9} strokeDasharray="24 15" /><path d={`M${X(6)} ${Y(450)} V${Y(450) + (Y(810) - Y(450) + 26) * muot(f, t5, t5 + 22, 0, 1)}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" /><path d={`M${X(6) - 32} ${Y(810) + 54} L${X(6)} ${Y(810) + 20} L${X(6) + 32} ${Y(810) + 54}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={ti(f, t5 + 18)} /></g>
          </Lop><Lop z={1}><g opacity={ti(f, t6 + 10)}><path d={`M${X(0)} ${Y(780)} H${X(6)}`} stroke={C.ink} strokeWidth={8} strokeDasharray="20 14" style={{ clipPath: `inset(-20px ${100 - 100 * muot(f, t6 + 10, t6 + 34, 0, 1)}% -20px 0)` }} /></g></Lop>
        <Chu at={w(b, 5, "80") - 2} x={1560} y={232} w={500} size={150} c={XANH}>+80%</Chu><Chu at={t5 + 4} x={X(6) - 10} y={Y(810) - 82} w={240} size={64}>810</Chu>
        <Chu at={t6 + 12} x={250} y={Y(780) - 84} w={260} size={64}>780</Chu><Chu at={t6 + 20} x={1130} y={Y(780) - 160} w={440} size={62} c={C.ink}><span style={{ whiteSpace: "nowrap" }}>từ đầu kỳ: +4%</span></Chu>
        <Note at={t4} top={862}>triệu đồng mỗi tháng · số minh hoạ, sườn đồi vẽ đúng tỷ lệ</Note>
      </Phase>
      {/* xếp gạch 10% */}
      <Phase from={t7} to={t10 + 14}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Bẫy ba: <Acc>cộng phần trăm</Acc></>} steps={[[t9, <><Acc c={DO}>Không</Acc> cộng được</>], [t8 + 10, <>10% × 12 tháng = <Acc>120%?</Acc></>]]} />
        <Ng at={t7} x={100} size={480} {...BAN} mood="neutral" moc={[[w(b, 8, "một") , "happy"], [t9, "worried"]]} />
        {Array.from({ length: 12 }, (_, i) => { const at = i < 2 ? t7 + 6 + i * 6 : t8 + (i - 2) * 6.5; return <Roi key={i} at={at} x={650 + (i % 2) * 268 } y={DAT0 - 88 * (Math.floor(i / 2) + 1)} cao={90} d={9}><div style={{ width: 262, height: 84, borderRadius: 14, background: ["#8B5CF6", "#7C3AED"][(i + Math.floor(i / 2)) % 2], boxShadow: "inset 0 8px 0 rgba(255,255,255,.25), inset 0 -10px 0 rgba(28,16,8,.15)", textAlign: "center", ...TO(60, "#fff"), lineHeight: "80px" }}>10%</div></Roi>; })}
        <Chu at={t8} x={1530} y={400} w={560} size={200} c={C.acc}><span style={{ fontVariantNumeric: "tabular-nums" }}>{Math.min(12, Math.max(2, Math.floor((f - t8) / 6.5) + 3)) * 10}%</span></Chu>
        <Dau at={t9} x={1290} y={424} size={130} goc={-9}>KHÔNG</Dau>
      </Phase>
      {/* hàng tre: tháng sau mọc trên nền đã cao hơn */}
      <Phase from={t10 + 16}>
        <Dat y={DAT0} />
        <Dau0 at={t10 + 16} size={88} base={<>Nền <Acc>tháng sau lớn hơn</Acc></>} steps={[[t11 + 10, <>100 thành <Acc c={XANH}>314</Acc>, đâu phải 220</>]]} />
        {G.map((v, i) => { const k = i ? kep(gk - i + 1) : 1, nen = i ? G[i - 1] * KT : v * KT, H = nen + (v * KT - nen) * k, o = i ? ti(f, t10 + 15) * kep((gk - i + 1.3) * 4) : 1, x = 150 + i * 131; return o <= 0 ? null : <svg key={i} width={104} height={H} style={{ position: "absolute", left: x, top: DAT0 - H, overflow: "visible", opacity: o }}><rect x={20} width={64} height={H} rx={8} fill="#84CC16" /><rect x={20} y={H - nen} width={64} height={nen} rx={6} fill="#4D7C0F" /><rect x={64} width={20} height={H} rx={6} fill={TOI} opacity={0.16} /><path d={`M32 10 V${H - 8}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.3} />{Array.from({ length: Math.floor(nen / 52) + 1 }, (_, j) => <rect key={j} x={14} y={H - 8 - j * 52} width={76} height={9} rx={4} fill="#3F6212" />)}<path d="M84 26 Q112 4 124 -22 Q92 -14 82 14Z M20 40 Q-8 26 -20 2 Q14 6 24 28Z" fill="#22C55E" /></svg>; })}
        <Chu at={t10 + 16} x={202} y={DAT0 - 100 * KT - 124} w={240} size={76}>100</Chu><Chu at={w(b, 11, "314")} x={1690} y={DAT0 - 314 * KT - 130} w={280} size={110} c={XANH}>314</Chu>
        <Lop z={3} o={ti(f, t11 + 6)}><path d={`M150 ${DAT0 - 220 * KT} H1820`} stroke={DO} strokeWidth={9} strokeDasharray="26 16" style={{ clipPath: `inset(-20px ${100 - 100 * muot(f, t11 + 6, t11 + 28, 0, 1)}% -20px 0)` }} /></Lop><Chu at={t11 + 12} x={150} y={DAT0 - 220 * KT - 84} w={900} size={62} trai c={DO}>cộng dồn tưởng là 220</Chu>
        <Note at={t10 + 16} top={862}>mỗi cây một tháng, tăng đều 10%, khúc xanh sáng là phần mới mọc · vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Còi báo khói (MoM) và thước đo chiều cao (YoY) · gương trống của kênh mới · máy đánh chữ ---------- */
const CoiKhoi: React.FC<{ size?: number; k: number }> = ({ size = 420, k }) => <svg width={size} height={size * 0.5} viewBox="0 0 420 210" style={{ display: "block", overflow: "visible" }}><path d="M30 0 H390 L370 50 H50Z" fill="#CBD5E1" /><path d="M0 50 H420 V96 Q420 190 330 190 H90 Q0 190 0 96Z" fill="#E2E8F0" /><path d="M394 50 H420 V96 Q420 190 330 190 H296 Q394 186 394 96Z" fill={TOI} opacity={0.14} /><path d="M18 64 H380" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${54 + i * 66} 160 h36`} stroke="#94A3B8" strokeWidth={11} strokeLinecap="round" />)}<circle cx={360} cy={92} r={19} fill="#7F1D1D" /><circle cx={360} cy={92} r={19} fill="#EF4444" opacity={k} /><circle cx={360} cy={92} r={40} fill="#EF4444" opacity={0.3 * k} /><text x={176} y={126} textAnchor="middle" style={{ font: `800 88px ${DISPLAY}`, letterSpacing: "-.04em" }} fill={NUOC}>MoM</text></svg>;
/** thước đo chiều cao gắn tường, chân ở đất */
const ThuocCao: React.FC<{ h?: number; w?: number }> = ({ h = 600, w: W = 230 }) => <svg width={W} height={h} style={{ display: "block", overflow: "visible" }}><rect width={W} height={h} rx={18} fill="#FDE68A" /><rect x={W - 30} width={30} height={h} rx={14} fill={TOI} opacity={0.1} />{Array.from({ length: Math.floor(h / 30) - 1 }, (_, i) => <path key={i} d={`M0 ${h - (i + 1) * 30} h${i % 5 === 4 ? 74 : 42}`} stroke="#B45309" strokeWidth={7} />)}<text x={W / 2 + 24} y={92} textAnchor="middle" style={{ font: `800 80px ${DISPLAY}`, letterSpacing: "-.04em" }} fill={C.acc}>YoY</text></svg>;
const Danh: React.FC<{ at: number; toi: number; children: React.ReactNode }> = ({ at, toi, children }) => { const f = useCurrentFrame(), k = kep((f - at) / (toi - at)); return <span style={{ display: "inline-block", clipPath: `inset(-20px ${101 - 102 * k}% -20px -4px)`, opacity: k > 0 ? 1 : 0 }}>{children}</span>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), keu = w(b, 3, "kêu") - 6, len = w(b, 6, "lên"), do2 = w(b, 4, "nhìn");
  const nhay = ti(f, t2 + 40) * (0.55 + 0.45 * Math.sin(f / 3)), giay = 212 - 104 * (muot(f, t9 - 14, t9, 0, 1) + muot(f, t10 - 14, t10, 0, 1)), go = f > t8 && f < t10 + 50 ? 1 : 0, cao2 = muot(f, t4 + 6, do2, 330, 420);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Vậy xài <Acc>cái nào?</Acc></>} steps={[[t1, <>Cả hai, <Acc>mỗi cái một việc</Acc></>]]} />
        <Pop at={2} kieu="moc" style={{ left: 110, top: 380, width: 480, height: 456 }}><svg width={480} height={456} style={{ position: "absolute", left: 0, top: 0 }}><rect x={216} y={150} width={48} height={300} fill="#8A5527" /><path d="M110 456 Q240 400 370 456Z" fill="#8A5527" /></svg><div style={{ position: "absolute", left: 0, top: 0 }}><CoiKhoi size={480} k={0.5 + 0.5 * Math.sin(f / 6)} /></div></Pop>
        <Ng at={0} x={700} size={520} {...BAN} mood="blank" moc={[[t1, "happy"]]} />
        <Pop at={4} kieu="moc" style={{ left: 1420, top: DAT0 - 590 }}><ThuocCao w={300} h={590} /></Pop>
      </Phase>
      {/* còi khói: vừa có khói đã kêu */}
      <Phase from={t2} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Tháng này <Acc c={DO}>có gì hư?</Acc> Nhìn MoM</>} steps={[[t3, <>Nó nhạy, nó <Acc c={DO}>kêu sớm</Acc></>]]} />
        <Pop at={t2} kieu="quet" style={{ left: 800, top: 246, width: 1020, height: 30 }}><div style={{ height: 30, borderRadius: 10, background: "#B7793C", boxShadow: "inset 0 -9px 0 rgba(28,16,8,.18)" }} /></Pop>
        <div style={{ position: "absolute", left: 1040, top: 274, opacity: ti(f, t2), transform: `rotate(${f > keu ? Math.sin(f * 1.4) * 1.4 : 0}deg)`, transformOrigin: "50% 0" }}><CoiKhoi size={540} k={nhay} /></div>
        {[0, 1, 2].map((i) => { const u = ((f - keu + i * 9) % 27) / 27; return <Lop key={i} z={2} o={ti(f, keu) * Math.min(1, u * 4, (1 - u) * 3)}><path d={`M${1010 - u * 90} ${360 - u * 36} Q${976 - u * 100} 420 ${1010 - u * 90} ${480 + u * 36} M${1610 + u * 90} ${360 - u * 36} Q${1644 + u * 100} 420 ${1610 + u * 90} ${480 + u * 36}`} stroke="#EF4444" strokeWidth={15} strokeLinecap="round" fill="none" /></Lop>; })}
        {Array.from({ length: 6 }, (_, i) => { const u = ((f - t2 + i * 11) % 66) / 66; return <Lop key={i} z={1} o={ti(f, t2 + 8) * Math.min(1, u * 5, (1 - u) * 2.5) * 0.75}><circle cx={1300 + Math.sin(u * 7 + i) * 24} cy={636 - u * 95} r={16 + u * 24} fill="#A8A29E" /></Lop>; })}
        <Pop at={t2 + 2} kieu="moc" style={{ left: 1090, top: 620, width: 420, height: 216 }}><svg width={420} height={216} style={{ overflow: "visible" }}><rect x={10} y={90} width={400} height={126} rx={18} fill="#475569" /><rect x={350} y={90} width={60} height={126} rx={18} fill={TOI} opacity={0.2} />{[90, 210, 330].map((x) => <circle key={x} cx={x} cy={166} r={20} fill="#CBD5E1" />)}<path d="M100 26 H320 V66 Q320 92 294 92 H126 Q100 92 100 66Z" fill="#292524" /><rect x={312} y={34} width={130} height={20} rx={10} fill="#8A5527" /><ellipse cx={210} cy={26} rx={110} ry={13} fill="#57504A" /></svg></Pop>
        <Ng at={t2} x={110} size={500} {...BAN} moc={[[keu, "worried"], [keu + 30, "happy"]]} />
      </Phase>
      {/* thước đo chiều cao: vạch năm ngoái và vạch năm nay */}
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Năm nay <Acc>có khá hơn không?</Acc></>} steps={[[do2, <>…nhìn <Acc>YoY</Acc></>]]} />
        <Ng at={t4} x={120} size={500} {...BAN} moc={[[do2 + 4, "happy"]]} />
        <Pop at={t4 + 1} kieu="moc" style={{ left: 1130, top: DAT0 - 600 }}><ThuocCao w={260} h={600} /></Pop>
        <Tai x={920 - cao2 / 2} y={DAT0 - cao2} z={2} o={ti(f, t4 + 2)}><Person size={cao2} shirt={AMBER} look="curly" mood="happy" /></Tai>
        <Lop z={3}><path d={`M1030 ${DAT0 - 330 * 0.9} H1470`} stroke="#78716C" strokeWidth={10} strokeDasharray="24 14" opacity={ti(f, t4 + 4)} /><path d={`M830 ${DAT0 - cao2 * 0.92} H1470`} stroke={C.acc} strokeWidth={12} opacity={ti(f, t4 + 24)} /></Lop>
        <Chu at={t4 + 5} x={1490} y={DAT0 - 330 * 0.9 - 34} w={340} size={66} trai c={C.ink2}>năm ngoái</Chu><Chu at={do2 - 10} x={1490} y={DAT0 - 420 * 0.92 - 50} w={340} size={72} trai c={C.acc}>năm nay?</Chu>
      </Phase>
      {/* kênh mới: gương năm ngoái chưa có gì */}
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={88} base={<>Kênh mới: <Acc c={DO}>chưa có năm ngoái</Acc></>} steps={[[w(b, 5, "thì"), <>…đành <Acc c={NUOC}>nhìn MoM</Acc></>]]} />
        <Pop at={t5} kieu="moc" style={{ left: 96, top: DAT0 - 384 }}><Quan size={480} c={EMERALD} moi /></Pop>
        <Guong at={t5 + 3} x={700} ten="năm ngoái" c="#78716C" sang={0.75}><svg width={448} height={440} style={{ position: "absolute", left: 0, top: 0 }}><path d="M448 40 L250 240 M448 150 L250 240 M448 270 L250 240 M330 0 L250 240 M200 0 L250 240" stroke="#fff" strokeWidth={5} opacity={0.9} /><path d="M420 68 Q400 110 420 160 M376 112 Q350 150 372 196 M320 40 Q350 60 420 68 M300 100 Q330 104 376 112" stroke="#fff" strokeWidth={5} fill="none" opacity={0.9} /></svg><div style={{ position: "absolute", left: 0, top: 160, width: 448, textAlign: "center", ...TO(200, "#64748B") }}>?</div></Guong>
        <Guong at={t5 + 6} x={1300} ten="tháng trước" c="#0F766E" sang={1 - 0.6 * (1 - ti(f, w(b, 5, "đành")))}><div style={{ position: "absolute", left: 64, top: 160 }}><Quan size={320} c={EMERALD} /></div></Guong>
      </Phase>
      <Phase from={t6} to={t7 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<>Nhớ ghi luôn <Acc>mấy đơn</Acc></>} steps={[[w(b, 6, "từ"), <>Từ <Acc>2 đơn</Acc> lên <Acc>4 đơn</Acc></>]]} />
        <Ng at={t6} x={100} size={450} {...BAN} moc={[[len, "happy"]]} />
        <Be at={t6 + 2} x={660} w={400} h={80} size={56}>từ 2 đơn</Be><Be at={t6 + 4} x={1360} w={430} h={80} size={56} c={C.acc}>lên 4 đơn</Be>
        {[0, 1].map((i) => <Roi key={i} at={w(b, 6, "từ") - 4 + i * 5} x={674 + i * 190} y={DAT0 - 80 - 148} cao={160}><Thung size={182} /></Roi>)}
        {[0, 1, 2, 3].map((i) => <Roi key={i} at={len - 6 + i * 5} x={1388 + (i % 2) * 192} y={DAT0 - 80 - 148 * (1 + Math.floor(i / 2))} cao={160}><Thung size={182} c="#A78BFA" /></Roi>)}
        <Lop z={2} o={ti(f, len - 6)}><path d="M1100 660 Q1210 600 1310 650" stroke={GO} strokeWidth={15} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, len - 6, len + 8, 0, 1)} /><path d="M1284 612 L1316 654 L1264 664" stroke={GO} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={ti(f, len + 4)} /></Lop>
        <Chu at={t6 + 6} x={1040} y={300} w={640} size={170} c={XANH}>+100%</Chu>
        <Note at={t6} top={862}>số minh hoạ</Note>
      </Phase>
      {/* máy đánh chữ gõ đủ một dòng báo cáo */}
      <Phase from={t7}>
        <Dat y={DAT0} />
        <Dau0 at={t7} size={88} base={<>Báo cáo: viết <Acc>đủ một dòng</Acc></>} />
        <div style={{ position: "absolute", left: 350, top: 228, width: 1220, height: 372, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1220, transform: `translateY(${giay}px)`, opacity: ti(f, t7 + 2) }}><div style={{ height: 800, background: "#fff", borderRadius: "14px 14px 0 0", boxShadow: "inset 0 0 0 4px #E7E5E4" }}>
          <div style={{ paddingTop: 8, textAlign: "center", height: 118, boxSizing: "border-box", ...TO(100), lineHeight: "106px" }}><Danh at={t8} toi={t8 + 34}>585 triệu</Danh></div>
          <div style={{ textAlign: "center", height: 104, whiteSpace: "nowrap", ...TO(72), lineHeight: "94px" }}><Danh at={t9} toi={t9 + 42}><span style={{ color: XANH }}>tăng 30%</span> so với tháng 2</Danh></div>
          <div style={{ textAlign: "center", height: 104, whiteSpace: "nowrap", ...TO(72), lineHeight: "94px" }}><Danh at={t10} toi={t10 + 46}><span style={{ color: DO }}>giảm 8%</span> so với tháng 3 năm ngoái</Danh></div></div></div></div>
        <Pop at={t7} kieu="moc" style={{ left: 330, top: 560, width: 1260, height: 276, zIndex: 3 }}><svg width={1260} height={276} style={{ overflow: "visible" }}><rect x={-50} y={0} width={1360} height={56} rx={28} fill="#292524" /><path d="M-30 14 H1200" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.3} /><rect x={-84} y={-10} width={56} height={76} rx={16} fill="#57504A" /><rect x={1288} y={-10} width={56} height={76} rx={16} fill="#57504A" /><path d="M90 44 H1170 L1250 252 Q1256 276 1230 276 H30 Q4 276 10 252Z" fill={C.acc} /><path d="M10 240 H1250 Q1256 276 1230 276 H30 Q4 276 10 240Z" fill={TOI} opacity={0.2} /><path d="M130 62 H1130" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35} />{[0, 1, 2].map((r) => Array.from({ length: 11 }, (_, i) => { const nhan = go && Math.floor(f / 3) % 33 === (r * 11 + i * 7) % 33 ? 7 : 0; return <g key={`${r}${i}`}><circle cx={210 - r * 16 + i * (84 + r * 3)} cy={104 + r * 52 + 6} r={24} fill={TOI} opacity={0.3} /><circle cx={210 - r * 16 + i * (84 + r * 3)} cy={104 + r * 52 + nhan} r={24} fill="#FEF3C7" /></g>; }))}</svg></Pop>
        <Note at={t7} top={862}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const N6 = [555, 570, 600, 1300, 450, 585], O6 = [560, 580, 620, 1350, 480, 636], T6 = ["T10", "T11", "T12", "T1", "T2", "T3"];
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t1 = s(b, 1), t3 = s(b, 3), t5 = s(b, 5), X = (i: number) => 110 + i * 205, Y = (v: number) => 560 - v * 0.33, P = (a: number[]) => "M" + a.map((v, i) => `${X(i)} ${Y(v)}`).join(" L"), d2 = s(b, 2) + 20;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 40, height: 600, boxSizing: "border-box" }}><Pop at={w(b, 0, "doanh")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng 3, so với tháng 2, và so với tháng 3 năm ngoái</UserBubble></Pop><Pop at={w(b, 0, "doanh") + 30} style={{ position: "relative", marginTop: 40 }}><div style={{ font: `600 38px ${FONT}`, color: C.ink3 }}>Tháng 3</div><div style={{ font: `800 120px/1.15 ${DISPLAY}`, letterSpacing: "-.05em" }}>585 <span style={{ font: `600 46px ${FONT}`, letterSpacing: 0, color: C.ink3 }}>triệu</span></div></Pop><div style={{ display: "flex", gap: 24, marginTop: 24 }}>{([["+30%", "tháng 2: 450", C.ok], ["−8%", "tháng 3 năm ngoái: 636", C.bad]] as [string, string, string][]).map(([v, t, c], i) => <Pop key={v} at={w(b, 0, "doanh") + 42 + i * 14} style={{ position: "relative", flex: 1, border: `1px solid ${C.line}`, borderRadius: 22, padding: "20px 34px" }}><div style={{ font: `800 80px/1.15 ${DISPLAY}`, letterSpacing: "-.04em", color: c }}>{v}</div><div style={{ font: `600 36px ${FONT}`, color: C.ink3 }}>{t}</div></Pop>)}</div></div></AppWindow></Pop><Note left={330} top={800}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t1} to={t3 - 2}>
        <Pop at={t1} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Dashboard"><div style={{ position: "relative", height: 640 }}><svg width={1260} height={640} style={{ position: "absolute", left: 0, top: 0 }}><path d="M70 560 H1200" stroke="#D6D3D1" strokeWidth={4} /><path d={P(N6)} fill="none" stroke={C.acc} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={lerp(f, t1 + 6, t1 + 40, 1, 0)} /><g style={{ clipPath: `inset(0 ${lerp(f, d2 - 10, d2 + 24, 100, 0)}% 0 0)` }}><path d={P(O6)} fill="none" stroke="#78716C" strokeWidth={6} strokeDasharray="16 12" strokeLinejoin="round" /></g></svg>{T6.map((t, i) => <div key={t} style={{ position: "absolute", left: X(i) - 60, top: 576, width: 120, textAlign: "center", font: `600 32px ${FONT}`, color: C.ink3 }}>{t}</div>)}<div style={{ position: "absolute", left: 70, top: 36, font: `700 38px ${FONT}` }}><Pop at={s(b, 2)} style={{ position: "relative", color: C.accInk }}>━ năm nay</Pop><Pop at={d2} style={{ position: "relative", color: "#57534E", marginTop: 10 }}>╍ năm ngoái</Pop></div></div></AppWindow></Pop><Note left={330} top={835}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t5 - 2}>
        <Pop at={t3} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chẩn đoán chỉ số"><div style={{ padding: "36px 50px", height: 600, boxSizing: "border-box", position: "relative" }}><div style={{ font: `700 44px ${FONT}` }}>Tháng 3 thụt 51 triệu so với năm ngoái</div>{([["Hộp quà", 140, 90], ["Bánh", 310, 305], ["Kẹo", 186, 190]] as [string, number, number][]).map(([n, a, c], i) => { const d = c - a, at = s(b, 4) + i * 7, W = Math.abs(d) * 11 * lerp(f, at, at + 16, 0, 1); return <Pop key={n} at={at} style={{ left: 50, top: 150 + i * 140, width: 1160, height: 110 }}><div style={{ position: "absolute", left: 0, top: 26, font: `700 46px ${FONT}` }}>{n}</div><div style={{ position: "absolute", left: d < 0 ? 860 - W : 860, top: 18, width: W, height: 70, borderRadius: 10, background: d < 0 ? C.bad : C.ok }} /><div style={{ position: "absolute", left: 1000, top: 18, width: 150, textAlign: "right", font: `800 56px/70px ${DISPLAY}`, color: d < 0 ? C.bad : C.ok }}>{d < 0 ? "−" : "+"}{Math.abs(d)}</div></Pop>; })}<div style={{ position: "absolute", left: 908, top: 150, width: 4, height: 400, background: XAM }} /></div></AppWindow></Pop><Note left={330} top={800}>triệu đồng · màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}>
        <Mid at={t5} top={120} size={54}><Swap at={t5} base={<>Năm ngoái phải <Acc>có ghi sổ</Acc></>} steps={[[s(b, 6), <>Bắt đầu ghi <Acc>từ tháng này</Acc></>]]} /></Mid>
        {[0, 1].map((k) => <Pop key={k} at={t5 + 6 + k * 8} style={{ left: 330 + k * 660, top: 240, width: 600 }}><Card style={{ padding: 0, overflow: "hidden" }}><div style={{ background: k ? C.acc : XAM, color: "#fff", font: `700 44px/90px ${FONT}`, textAlign: "center" }}>{k ? "năm nay" : "năm ngoái"}</div>{["tháng 1", "tháng 2", "tháng 3"].map((t, i) => <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 40px", height: 120, borderTop: `1px solid ${C.line}`, font: `600 44px ${FONT}` }}><span style={{ color: C.ink3 }}>{t}</span>{k ? <Pop at={s(b, 6) + i * 8} style={{ position: "relative", font: `800 50px ${DISPLAY}` }}>{NAY[i].toLocaleString("vi-VN")}</Pop> : <span style={{ width: 200, height: 60, border: `4px dashed ${C.bad}`, borderRadius: 14, boxSizing: "border-box" }} />}</div>)}</Card></Pop>)}<Note left={330} top={730}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 05. Khoe tăng 30% thì hỏi cái mốc · biển dâng hay con nước ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), tang = w(b, 0, "tăng"), hoi = w(b, 0, "hỏi"), so = w(b, 0, "so"), mat = 610 - Math.sin((f - t1) / 13) * 70;
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Lần tới <Acc>nghe ai khoe</Acc></>} steps={[[so - 3, <>So với <Acc>lúc nào?</Acc></>], [hoi, <>…thì hỏi lại</>]]} />
        <Ng at={0} x={100} size={480} shirt="#44403C" tie mood="happy" moc={[[so + 14, "blank"]]} raise={nhac(f, tang - 6, so)} />
        <Bong at={tang - 2} x={140} y={226} size={78} c={EMERALD}>Tăng 30% nha!</Bong>
        <Pop at={3} kieu="moc" style={{ left: 760, top: DAT0 - 430 }}><CotMoc w={400} h={430} c={C.acc}><div style={{ position: "absolute", left: 0, top: 190, width: 400, textAlign: "center", ...TO(200), lineHeight: "200px" }}>?</div></CotMoc></Pop>
        <Ng at={5} x={1330} size={480} shirt={ROSE} look="bun" moc={[[so, "happy"]]} />
        <Bong at={so - 2} x={1170} y={226} size={74} duoi="phai">So với lúc nào?</Bong>
      </Phase>
      <Phase from={t1} to={t2 - 2}>
        <Dau0 at={t1} size={88} base={<>Biển đang <Acc>dâng</Acc>?</>} steps={[[w(b, 1, "hay"), <>…hay chỉ là <Acc c={NUOC}>con nước?</Acc></>]]} />
        <BienKhung id="mb5" x={100} w={1720} h={620} nuoc={mat} coc={1290} />
        <Thuyen x={680} y={mat} w={560} z={4} o={ti(f, t1)} />
        <Lop z={3} o={ti(f, w(b, 1, "hay"))}><path d="M100 610 H1820" stroke="#DC2626" strokeWidth={10} strokeDasharray="30 18" /></Lop>
        <Chu at={w(b, 1, "hay") + 6} x={1580} y={716} w={420} size={72} c="#fff">mực biển</Chu>
      </Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Hai cái mốc" },
  "02": { S: B02, tag: "Con nước" },
  "03": { S: B03, tag: "Ba cái bẫy" },
  "04": { S: B04, tag: "Xài cái nào" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_MOMYOY = LV.total;
export const LongMomYoy = LV.Video;
