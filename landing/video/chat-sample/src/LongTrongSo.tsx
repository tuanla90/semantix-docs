import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Swap, Mid, Note, Strike, Arrow,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase, muot, swing,
} from "./longkit";
import { Icon, Person, nhac } from "./illus";
import { Bong, CanDia, Coi, Dam, Dat, Dau, Dem, Lup, NetTay, Quan, Roi, Ten, Thung } from "./vat";
import { Khi, pha, ti } from "./mem";
import { Chu, comma, DAT0, Dau0, Ng, TO } from "./canh";
import TJ from "../../videos/trung-binh-co-trong-so/timings.json";
import BJ from "../../videos/trung-binh-co-trong-so/beats.json";

/* BẢN DÀI "Trung bình có trọng số" (slug trung-binh-co-trong-so). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ. Hai bao vẽ diện tích đúng tỷ lệ 500:20, điểm kê đúng vạch 4,73 (bỏ qua sức nặng cây thước). Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "trung-binh-co-trong-so");
([["bốn phẩy bảy ba", "4,73"], ["Bốn phẩy bảy ba", "4,73"], ["bốn phẩy tám", "4,8"], ["ba phẩy chín", "3,9"], ["hai nghìn bốn trăm sao", "2.400 sao"], ["Hai nghìn bốn trăm sáu mươi sao", "2.460 sao"], ["năm trăm hai mươi lượt", "520 lượt"], ["sáu mươi sao", "60 sao"], ["năm mươi bảy nghìn rưỡi", "57.500"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const STAR = "M12 1.8 L15.1 8.4 L22.3 9.3 L17 14.2 L18.4 21.4 L12 17.8 L5.6 21.4 L7 14.2 L1.7 9.3 L8.9 8.4Z";
type V = React.CSSProperties;
const box = (x: number, y: number, W?: number, H?: number, z?: number): V => ({ position: "absolute", left: x, top: y, width: W, height: H, zIndex: z });
const CU = C.acc, MOI = SKY, CHU = { shirt: EMERALD, look: "long" as const };
/** một ngôi sao có mặt sáng, mặt tối; k = phần được tô, tính từ trái */
const Ngoi: React.FC<{ size: number; k?: number; c?: string; id?: string }> = ({ size, k = 1, c = AMBER, id }) => <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block", overflow: "visible" }}>{k < 1 && <path d={STAR} fill="#E7E2DC" stroke="#E7E2DC" strokeWidth={1.4} strokeLinejoin="round" />}<g style={k < 1 ? { clipPath: `inset(-2px ${(1 - k) * 100}% -2px -2px)` } : undefined} id={id}><path d={STAR} fill={c} stroke={c} strokeWidth={1.4} strokeLinejoin="round" /><path d="M12 1.8 L15.1 8.4 L22.3 9.3 L17 14.2 L18.4 21.4 L12 17.8Z" fill="#7C2D12" opacity={0.16} /><path d="M9.6 9.6 L12 4.8" stroke="#fff" strokeWidth={1.3} strokeLinecap="round" opacity={0.6} /></g></svg>;
/** 5 sao, tô theo điểm lẻ */
const Sao: React.FC<{ v: number; size?: number; c?: string }> = ({ v, size = 60, c }) => <div style={{ display: "flex", gap: size * 0.1, width: size * 5.4 }}>{[0, 1, 2, 3, 4].map((i) => <Ngoi key={i} size={size} c={c} k={Math.max(0, Math.min(1, v - i))} />)}</div>;
/** bao tải buộc miệng, nhãn cân nặng ở giữa */
const Bao: React.FC<{ side: number; c: string; chu?: string; co?: number }> = ({ side, c, chu, co = 54 }) => <svg width={side} height={side} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}><path d="M66 34 Q100 52 134 34 L146 4 Q100 20 54 4Z" fill={c} /><path d="M66 34 Q100 52 134 34 L146 4 Q100 20 54 4Z" fill="#1C1008" opacity={0.2} /><path d="M66 34 Q100 52 134 34 Q194 84 188 174 Q186 200 160 200 H40 Q14 200 12 174 Q6 84 66 34Z" fill={c} /><path d="M134 34 Q194 84 188 174 Q186 200 160 200 H120 Q166 130 134 34Z" fill="#1C1008" opacity={0.16} /><path d="M62 38 Q100 58 138 38" fill="none" stroke="#FDE68A" strokeWidth={11} strokeLinecap="round" /><path d="M36 100 Q28 140 36 172" fill="none" stroke="#fff" strokeWidth={9} opacity={0.4} strokeLinecap="round" />{chu && <text x={100} y={146} textAnchor="middle" style={{ font: `800 ${co}px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{chu}</text>}</svg>;
/** quán có bảng điểm dựng trên nóc */
const QuanDiem: React.FC<{ size: number; c: string; moi?: boolean; bang?: React.ReactNode; h?: number }> = ({ size, c, moi, bang, h = 200 }) => <div style={{ position: "relative", width: size, height: size * 0.8 + h + 14 }}>{[0.24, 0.72].map((k) => <div key={k} style={{ ...box(size * k, h - 10, size * 0.045, 60), background: "#57504A" }} />)}<div style={{ ...box(0, 0, size, h), boxSizing: "border-box", background: "#fff", border: "10px solid #57504A", borderRadius: 26, display: "grid", placeItems: "center", boxShadow: "inset 0 -12px 0 rgba(28,16,8,.06)" }}>{bang}</div><div style={box(0, h + 14)}><Quan c={c} size={size} moi={moi} /></div></div>;
/** máy tính bỏ túi; vui 0..1 = hiện mặt cười trên màn hình */
const MayTinh: React.FC<{ w: number; tren?: React.ReactNode; so?: React.ReactNode; an?: number }> = ({ w: W, tren, so, an = -1 }) => <div style={{ position: "relative", width: W, height: W * 1.2 }}><svg width={W} height={W * 1.2} viewBox="0 0 500 600" style={{ display: "block", overflow: "visible" }}><rect width={500} height={600} rx={50} fill="#44403C" /><path d="M400 0 H450 a50 50 0 0 1 50 50 V550 a50 50 0 0 1 -50 50 H400Z" fill="#1C1008" opacity={0.25} /><path d="M50 18 H330" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.3} /><rect x={36} y={42} width={428} height={186} rx={22} fill="#D9F99D" /><path d="M36 64 a22 22 0 0 1 22 -22 H442 a22 22 0 0 1 22 22 V74 H36Z" fill="#1C1008" opacity={0.14} />{"789÷456×123−0,=+".split("").map((k, i) => { const x = 36 + (i % 4) * 110, y = 254 + Math.floor(i / 4) * 80, d = i === an ? 6 : 0; return <g key={k} transform={`translate(0 ${d})`}><rect x={x} y={y + 7} width={98} height={66} rx={17} fill="#1C1008" opacity={d ? 0 : 0.35} /><rect x={x} y={y} width={98} height={66} rx={17} fill={k === "=" ? C.acc : "÷×−+".includes(k) ? AMBER : "#8A817A"} /><text x={x + 49} y={y + 47} textAnchor="middle" style={{ font: `800 40px ${DISPLAY}` }} fill="#fff">{k}</text></g>; })}</svg><div style={{ ...box(W * 0.1, W * 0.1, W * 0.8, W * 0.34), textAlign: "right" }}><div style={{ ...TO(W * 0.09, "#4D7C0F"), height: W * 0.11 }}>{tren}</div><div style={{ ...TO(W * 0.21, "#1A2E05"), lineHeight: 1 }}>{so}</div></div></div>;
/** chồng ly giấy lồng nhau */
const ChongLy: React.FC<{ n: number; w: number; c: string }> = ({ n, w: W, c }) => { const H = 96 + (n - 1) * 22; return <svg width={W} height={(H * W) / 90} viewBox={`0 0 90 ${H}`} style={{ display: "block", overflow: "visible" }}>{Array.from({ length: n }, (_, j) => { return <g key={j} transform={`translate(0 ${j * 22})`}><path d="M6 10 H84 L74 92 Q73 96 69 96 H21 Q17 96 16 92Z" fill={c} /><path d="M12 52 H78 L75 76 H15Z" fill="#fff" opacity={0.85} /><path d="M62 10 H84 L74 92 Q73 96 69 96 H58Z" fill="#1C1008" opacity={0.13} /><rect x={1} y={3} width={88} height={12} rx={6} fill="#F1EDE7" stroke="#CFC7BD" strokeWidth={2} /></g>; })}</svg>; };
/** ví tiền mở miệng */
const Vi: React.FC<{ w: number; chu?: React.ReactNode; truoc?: boolean }> = ({ w: W, chu, truoc }) => <div style={{ position: "relative", width: W, height: W * 0.62 }}><svg width={W} height={W * 0.62} viewBox="0 0 500 310" style={{ display: "block", overflow: "visible" }}>{!truoc ? <><path d="M30 70 Q30 20 80 20 H420 Q470 20 470 70 V150 H30Z" fill="#7C2D12" /><path d="M46 60 H454 V150 H46Z" fill="#3B1206" /></> : <><path d="M10 96 Q10 78 28 78 H472 Q490 78 490 96 V270 Q490 310 450 310 H50 Q10 310 10 270Z" fill="#B45309" /><path d="M10 250 V270 Q10 310 50 310 H450 Q490 310 490 270 V250 Q490 286 450 286 H50 Q10 286 10 250Z" fill="#1C1008" opacity={0.18} /><path d="M30 100 H470 V288 H30Z" fill="none" stroke="#FDE68A" strokeWidth={5} strokeDasharray="18 13" opacity={0.55} /><path d="M36 92 H300" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.35} /><rect x={420} y={156} width={80} height={64} rx={18} fill="#92400E" /><circle cx={452} cy={188} r={15} fill="#FBBF24" /></>}</svg>{chu && <div style={{ ...box(W * 0.04, W * 0.25, W * 0.8, W * 0.26), display: "grid", placeItems: "center", ...TO(W * 0.15, "#fff") }}>{chu}</div>}</div>;
/** búp bê lồng nhau: mo 0..1 nhấc nửa trên */
const BupBe: React.FC<{ w: number; c: string; chu: string; mo?: number; co?: number }> = ({ w: W, c, chu, mo = 0, co = 31 }) => <svg width={W} height={W * 1.5} viewBox="0 0 200 300" style={{ display: "block", overflow: "visible" }}>
  <path d="M12 168 H188 Q198 236 164 288 Q158 298 146 298 H54 Q42 298 36 288 Q2 236 12 168Z" fill={c} /><path d="M150 168 H188 Q198 236 164 288 Q158 298 146 298 H118 Q166 240 150 168Z" fill="#1C1008" opacity={0.16} /><path d="M26 186 Q22 220 36 254" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.4} /><ellipse cx={100} cy={168} rx={88} ry={11} fill="#1C1008" opacity={0.45 * Math.min(1, mo * 6)} /><text x={100} y={246} textAnchor="middle" style={{ font: `800 ${co}px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{chu}</text>
  <g transform={`translate(${-26 * mo} ${-70 * mo}) rotate(${-13 * mo} 100 170)`}><path d="M12 170 Q14 128 46 104 Q34 84 34 64 Q36 4 100 4 Q164 4 166 64 Q166 84 154 104 Q186 128 188 170Z" fill={c} /><path d="M126 8 Q166 18 166 64 Q166 84 154 104 Q186 128 188 170 H150 Q148 120 126 104Z" fill="#1C1008" opacity={0.14} /><ellipse cx={100} cy={70} rx={46} ry={47} fill="#F9D8C1" /><path d="M54 64 Q56 24 100 23 Q144 24 146 64 Q130 40 100 40 Q70 40 54 64Z" fill="#4A2F27" /><circle cx={84} cy={72} r={4.6} fill="#292524" /><circle cx={116} cy={72} r={4.6} fill="#292524" /><path d="M90 92 Q100 100 110 92" stroke="#8F3F37" strokeWidth={4} strokeLinecap="round" fill="none" /><circle cx={73} cy={85} r={7} fill="#F0745F" opacity={0.35} /><circle cx={127} cy={85} r={7} fill="#F0745F" opacity={0.35} /><path d="M100 118 L74 108 V136Z M100 118 L126 108 V136Z" fill="#FDE68A" /><circle cx={100} cy={120} r={8} fill={AMBER} /><rect x={10} y={156} width={180} height={14} rx={7} fill="#FDE68A" opacity={0.85} /></g>
</svg>;
/** thùng phiếu có khe */
const ThungPhieu: React.FC<{ w: number; h: number; c: string; children?: React.ReactNode }> = ({ w: W, h: H, c, children }) => <div style={{ position: "relative", width: W, height: H }}><svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><path d={`M30 0 H${W - 30} L${W} 52 H0Z`} fill={c} /><path d={`M30 0 H${W - 30} L${W} 52 H0Z`} fill="#fff" opacity={0.32} /><rect x={W / 2 - 110} y={18} width={220} height={15} rx={7} fill="#1C1008" opacity={0.75} /><rect y={50} width={W} height={H - 50} rx={16} fill={c} /><rect x={W - 56} y={50} width={56} height={H - 50} rx={16} fill="#1C1008" opacity={0.13} /><rect y={H - 26} width={W} height={26} rx={13} fill="#1C1008" opacity={0.15} /></svg><div style={{ ...box(0, 50, W, H - 66), display: "grid", placeItems: "center", textAlign: "center" }}>{children}</div></div>;
/** cân đòn vẽ lại theo cây thước gỗ */
const ThuocGo: React.FC<{ w: number; h: number; tu?: number; den?: number }> = ({ w: W, h: H, tu, den }) => <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}><rect width={W} height={H} rx={12} fill="#F2C879" /><rect y={H - 16} width={W} height={16} rx={8} fill="#1C1008" opacity={0.16} /><rect x={10} y={4} width={W - 20} height={6} rx={3} fill="#fff" opacity={0.45} />{tu !== undefined && den !== undefined && Array.from({ length: Math.round((den - tu) * 10) + 1 }, (_, i) => { const v = Math.round((tu + i * 0.1) * 10) / 10, x = ((v - tu) / (den - tu)) * W, L = v % 1 === 0 ? 30 : v % 0.5 === 0 ? 24 : 15; return <React.Fragment key={i}>{i > 0 && v < den && <path d={`M${x} 2 V${L}`} stroke="#92400E" strokeWidth={v % 0.5 === 0 ? 6 : 4} />}{v % 0.5 === 0 && v < den && <text x={x} y={74} textAnchor="middle" style={{ font: `800 46px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#7C2D12">{String(v).replace(".", ",")}</text>}</React.Fragment>; })}</svg>;
const Nem: React.FC<{ x: number; y: number; c?: string; w?: number; h?: number }> = ({ x, y, c = "#57504A", w: W = 190, h: H = 160 }) => <svg width={W} height={H} viewBox="0 0 190 160" preserveAspectRatio="none" style={box(x - W / 2, y)}><path d="M95 0 L184 148 Q190 160 176 160 H14 Q0 160 6 148Z" fill={c} /><path d="M95 0 L184 148 Q190 160 176 160 H120Z" fill="#1C1008" opacity={0.17} /></svg>;

/* ---------- 00. Hai quán, máy tính ra 3,9 · 500 lượt với 20 lượt · cái cân coi như nhau ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), ra = w(b, 4, "3,9"), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), sai = w(b, 11, "năm") + 2;
  const bang = (at: number, v: number, l: string, c: string) => <div style={{ display: "grid", placeItems: "center" }}><div style={{ gridArea: "1/1", display: "flex", gap: 22, opacity: 1 - ti(f, at) }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 24, height: 24, borderRadius: 12, background: "#CFC7BD" }} />)}</div><div style={{ gridArea: "1/1", opacity: ti(f, at), textAlign: "center" }}><div style={{ ...TO(108, c), lineHeight: 1 }}>{l}</div><Sao v={v * muot(f, at, at + 16, 0, 1)} size={52} /></div></div>;
  const phim = f < t4 + 26 ? Math.floor(Math.max(0, f - t4 - 4) / 6) : -1, lan = muot(f, t9 + 2, t9 + 26, 3.9, 4.73), can = f < sai ? Math.sin(f / 9) * 0.05 : 0;
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Bạn có <Acc>hai quán</Acc></>} steps={[[t3, <>Trung bình <Acc>mấy sao?</Acc></>], [t2, <>Quán mới: <Acc c="#0369A1">3 sao</Acc></>], [t1, <>Quán cũ: <Acc>4,8 sao</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 140, top: DAT0 - 598 }}><QuanDiem size={480} c={CU} bang={bang(t1, 4.8, "4,8", C.accInk)} /></Pop>
        <Pop at={5} kieu="moc" style={{ left: 1300, top: DAT0 - 598 }}><QuanDiem size={480} c={MOI} moi bang={bang(t2, 3, "3", "#0369A1")} /></Pop>
        <Ng at={3} x={770} size={390} {...CHU} mood="happy" moc={[[t3, "neutral"]]} />
        <Bong at={t3} x={806} y={286} size={60} duoi="duoi">Mấy sao?</Bong>
        <Note top={862} />
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Bấm máy: <Acc>3,9</Acc></>} steps={[[t5, <>Ủa, sao <Acc c={C.bad}>tệ dữ vậy?</Acc></>]]} />
        <Ng at={t4} x={90} size={410} {...CHU} mood="neutral" moc={[[t5, "worried"]]} chi={nhac(f, t4 + 2, t5 - 4)} />
        <Pop at={t4} kieu="moc" style={{ left: 720, top: DAT0 - 598 }}><MayTinh w={498} an={phim < 0 ? 14 : [4, 13, 0, 11, 2, 14][phim]} tren="(4,8 + 3) ÷ 2" so={<span style={{ opacity: ti(f, ra) }}>3,9</span>} /></Pop>
        <Pop at={ra} kieu="roi" dist={1} style={{ left: 1380, top: 380 }}><div style={{ position: "relative", transform: `rotate(${f > t5 ? Math.sin((f - t5) / 7) * 5 : 0}deg)`, transformOrigin: "50% 90%" }}><Ngoi size={440} c="#FBBF24" /><svg width={440} height={440} viewBox="0 0 440 440" style={box(0, 0)}><circle cx={180} cy={205} r={14} fill="#451A03" /><circle cx={260} cy={205} r={14} fill="#451A03" /><path d="M186 268 Q220 240 254 268" stroke="#451A03" strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M160 180 L192 170 M280 180 L248 170" stroke="#451A03" strokeWidth={8} strokeLinecap="round" /></svg></div></Pop>
      </Phase>
      <Phase from={t6} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={88} base={<Acc c={C.bad}>Khoan!</Acc>} steps={[[t8, <>Quán mới: <Acc c="#0369A1">20 lượt chấm</Acc></>], [t7, <>Quán cũ: <Acc>500 lượt chấm</Acc></>]]} />
        <Khi den={t7 + 6}><Ng at={t6} x={650} size={520} {...CHU} mood="neutral" raise={nhac(f, t6 - 8)} /></Khi>
        <Pop at={t6} kieu="moc" style={{ left: 90, top: DAT0 - 256 }}><Quan c={CU} size={320} /></Pop><Chu at={t7 + 4} x={250} y={420} w={330} size={150} c={C.accInk}>500</Chu>
        <div style={box(436, DAT0 - 594)}><Dam n={500} cot={28} o={33} at={t7 + 2} nhip={0.075} mau={() => CU} /></div>
        <Pop at={t6 + 3} kieu="moc" style={{ left: 1390, top: DAT0 - 208 }}><Quan c={MOI} size={260} moi /></Pop><Chu at={t8 + 4} x={1520} y={466} w={300} size={150} c="#0369A1">20</Chu>
        <div style={box(1654, DAT0 - 132)}><Dam n={20} cot={5} o={33} at={t8 + 2} nhip={0.7} mau={() => MOI} /></div>
        <Note top={862}>số minh hoạ · mỗi hình người là một lượt chấm</Note>
      </Phase>
      <Phase from={t9} to={t11 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={92} base={<>Số đúng là <Acc>4,73</Acc></>} steps={[[t10, <>Máy tính <Acc c="#047857">không sai</Acc></>]]} />
        <Pop at={t9} kieu="xoay" style={{ left: 330, top: 236 }}><Sao v={lan} size={232} /></Pop>
        <Chu at={t9 + 2} x={960} y={522} w={800} size={280} c={C.accInk}><span style={{ fontVariantNumeric: "tabular-nums" }}>{comma(lan)}</span></Chu>
        <Pop at={t9 + 4} kieu="moc" style={{ left: 170, top: DAT0 - 330 }}><MayTinh w={275} so={<svg width={200} height={62} viewBox="0 0 200 62" style={{ display: "block", overflow: "visible" }}><circle cx={64} cy={6} r={9} fill="#1A2E05" /><circle cx={136} cy={6} r={9} fill="#1A2E05" /><path d={`M70 ${30} Q100 ${30 + 30 * ti(f, t10, 12)} 130 30`} stroke="#1A2E05" strokeWidth={9} strokeLinecap="round" fill="none" /></svg>} /></Pop>
        <Dau at={t10 + 14} x={130} y={640} size={60} c={C.ok} goc={-8}>KHÔNG SAI</Dau>
        <Ng at={t9 + 4} x={1430} size={330} {...CHU} mood="happy" />
      </Phase>
      <Phase from={t11}>
        <Dat y={DAT0} />
        <Dau0 at={t11} size={84} base={<>Coi 20 người <Acc c={C.bad}>nặng bằng</Acc> 500 người</>} />
        <Pop at={t11} kieu="moc" style={{ left: 330, top: 312 }}><CanDia w={1140} nghieng={-swing(f, sai, 7, 60) + can} trai={<Dam n={500} cot={25} o={10} at={t11 + 2} nhip={0.02} mau={() => CU} />} phai={<Dam n={20} cot={5} o={10} at={t11 + 2} nhip={0.3} mau={() => MOI} />} /></Pop>
        <Chu at={t11 + 4} x={466} y={760} w={420} size={64} c={C.accInk}>500 người</Chu><Chu at={t11 + 4} x={1334} y={760} w={420} size={64} c="#0369A1">20 người</Chu>
        <Ng at={t11 + 3} x={1530} size={300} {...CHU} mood="neutral" moc={[[sai, "worried"]]} />
        <Dau at={sai + 4} x={760} y={480} size={150}>SAI</Dau>
      </Phase>
    </>
  );
};

/* ---------- 01. Cây thước, hai bao và chỗ kê · bập bênh ---------- */
const VX = (v: number) => 244 + (v - 3) * 618;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), a1 = w(b, 1, "đặt"), a2 = w(b, 2, "đặt"), t3 = s(b, 3), t4 = s(b, 4), do0 = w(b, 4, "đổ"), t5 = s(b, 5), mv = w(b, 5, "nhích"), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const RY = 592, dung = muot(f, mv, w(b, 5, "nó") + 4, 0, 1), piv = f < t4 - 8 ? 3.9 + Math.sin(Math.max(0, f - t3 - 8) / 15) * 0.62 * muot(f, t3 + 8, t3 + 18, 0, 1) * muot(f, t4 - 26, t4 - 9, 1, 0) : 3.9 + 0.83 * dung;
  const p = Math.min(1, Math.max(0, (f - do0) / 15)), nayLai = f > do0 + 15 ? Math.abs(Math.sin((f - do0 - 15) / 5)) * 1.6 * Math.max(0, 1 - (f - do0 - 15) / 26) : 0, ang = (13.2 * p * p - nayLai) * (1 - dung) + (f > mv ? Math.sin((f - mv) / 6) * 1.1 * Math.sin(dung * Math.PI) : 0) + (f > t6 - 20 ? Math.sin((f - t6 + 20) / 6) * 0.7 * Math.max(0, 1 - (f - t6 + 20) / 50) : 0);
  const rungBao = (at: number) => (f > at + 12 && f < at + 40 ? Math.sin((f - at) / 2.4) * 3 * (1 - (f - at - 12) / 28) : 0), chanDo = 1 - ti(f, t4 - 2, 12), nghieng = 9.6 * swing(f, t10 + 16, 8, 60);
  return (
    <>
      <Phase from={0} to={t9 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Cây thước <Acc>số sao</Acc></>} steps={[[t8, <>Trọng số: <Acc>mỗi bên nặng bao nhiêu</Acc></>], [t7, <>Trung bình <Acc>có trọng số</Acc></>], [t6, <>Đứng yên ở vạch <Acc>4,73</Acc></>], [t5, <>Nhích <Acc>tới sát bao lớn</Acc></>], [do0, <>Kê chính giữa: <Acc c={C.bad}>đổ liền</Acc></>], [t4, <>Kê <Acc>chính giữa</Acc></>], [t3, <>Kê chỗ nào thì <Acc>nằm ngang?</Acc></>], [s(b, 2), <>Vạch 3: <Acc c="#0369A1">bao 20 ký</Acc></>], [s(b, 1), <>Vạch 4,8: <Acc>bao 500 ký</Acc></>]]} />
        <Khi den={a1 + 2}>{[3, 4, 5].map((v, i) => <Pop key={v} at={w(b, 0, "chia") + i * 6} kieu="moc" style={{ left: VX(v) - 154, top: RY - 78 }}><Sao v={v} size={57} /></Pop>)}</Khi>
        {/* hai giá đỡ tạm, rút đi khi kê thử */}
        {chanDo > 0 && [150, 1410].map((x) => <Pop key={x} at={0} kieu="moc" style={{ left: x, top: RY + 82, opacity: chanDo }}><svg width={60} height={162} style={{ display: "block", opacity: chanDo }}><rect x={6} width={48} height={162} rx={8} fill="#B8AFA3" /><rect x={38} width={16} height={162} rx={8} fill="#1C1008" opacity={0.15} /></svg></Pop>)}
        {f >= t3 && <Pop at={t3} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${VX(piv)}px)` }}><Nem x={0} y={RY + 84} c={pha(f, t6, "#57504A", C.acc)} /></div></Pop>}
        <Pop at={0} kieu="quet" style={{ left: 0, top: 0, width: 1920, height: 850 }}><div style={{ ...box(0, RY, 1920, 84), transform: `translateY(${rungBao(a1)}px) rotate(${ang}deg)`, transformOrigin: `${VX(piv)}px 84px` }}>
          <div style={box(120, 0)}><ThuocGo w={1360} h={84} tu={2.8} den={5} /></div>
          <Roi at={a1} x={VX(4.8) - 145} y={-288} cao={70} d={9}><Bao side={290} c={CU} chu="500" co={72} /></Roi>
          <Roi at={a2} x={VX(3) - 29} y={-57} cao={150} d={10}><Bao side={58} c={MOI} /></Roi>
          <Chu at={a2 + 6} x={VX(3)} y={-140} w={200} size={64} c="#0369A1">20</Chu>
        </div></Pop>
        <Khi tu={t6} den={t8 - 1}><div style={{ ...box(VX(4.73) - 520, RY + 96, 410), textAlign: "right", ...TO(128, C.accInk), lineHeight: 1 }}>4,73</div></Khi>
        <Khi tu={t8} style={{ zIndex: 4 }}><Ten at={t8 + 2} d="M330 480 Q700 300 1170 420" c={C.acc} net={13} /><Chu at={t8 + 8} x={760} y={466} w={700} size={76} c={C.accInk}>nặng gấp 25 lần</Chu></Khi>
        <Ng at={3} x={1556} size={280} {...CHU} mood="neutral" moc={[[do0 + 8, "worried"], [t6, "happy"]]} />
        <Note top={862}>số minh hoạ · bao vẽ đúng tỷ lệ 500 : 20 · bỏ qua sức nặng cây thước</Note>
      </Phase>
      <Phase from={t9}>
        <Dat y={DAT0} />
        <Dau0 at={t9} size={84} base={<>Nặng bằng nhau: <Acc c="#047857">kê giữa là đúng</Acc></>} steps={[[t10, <>Ngoài đời <Acc c={C.bad}>hiếm khi bằng</Acc></>]]} />
        <Pop at={t9} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Nem x={960} y={706} c={C.acc} w={210} h={130} /></Pop>
        <Pop at={t9} kieu="quet" style={{ left: 0, top: 0, width: 1920, height: 850 }}><div style={{ ...box(0, 0, 1920, 850), transform: `rotate(${nghieng}deg)`, transformOrigin: "960px 708px" }}>
          <div style={box(210, 650)}><ThuocGo w={1500} h={58} /></div>
          <Ng at={t9 + 3} x={270} y={322} size={330} shirt={C.acc} look="glasses" mood="happy" moc={[[t10 + 20, "worried"]]} />
          <Ng at={t9 + 6} x={1320} y={322} size={330} shirt={SKY} look="bob" mood="happy" />
          {([[EMERALD, "long", 1140], [AMBER, "short", 990]] as const).map(([c, l, x], i) => <Roi key={c} at={t10 + 4 + i * 9} x={x} y={322} cao={60} d={9}><Person size={330} shirt={c} look={l} mood="happy" /></Roi>)}
        </div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Bảng phấn · đếm sao từng quán · chia sao cho từng lượt ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), xoa = w(b, 0, "khỏi"), t1 = s(b, 1), buoc = [w(b, 1, "về"), w(b, 1, "cộng"), w(b, 1, "rồi")], t2 = s(b, 2), h1 = w(b, 2, "được"), t3 = s(b, 3), h2 = w(b, 3, "được"), t4 = s(b, 4), t5 = s(b, 5), chia = w(b, 5, "chia"), t6 = s(b, 6);
  const X0 = 152, O = 62, lau = muot(f, xoa + 14, t1 + 2, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Khỏi nhớ <Acc>công thức</Acc></>} steps={[[t1, <>Chỉ cần nhớ <Acc>một câu</Acc></>]]} />
        <Pop at={0} kieu="moc" style={{ left: 100, top: 232 }}><div style={{ position: "relative", width: 1220, height: DAT0 - 232 }}>{[150, 1040].map((x) => <div key={x} style={{ ...box(x, 500, 30, 104), background: "#8A5527" }} />)}<svg width={1220} height={530} style={{ display: "block" }}><rect width={1220} height={530} rx={24} fill="#B7793C" /><rect x={10} y={6} width={1200} height={8} rx={4} fill="#fff" opacity={0.35} /><rect x={24} y={24} width={1172} height={482} rx={10} fill="#1F4D3A" /><path d="M60 470 Q400 380 760 440 T1180 400 V506 H24Z" fill="#fff" opacity={0.04} /></svg></div></Pop>
        {/* công thức bị lau dần từ trái sang */}
        {lau < 1 && <div style={{ ...box(130, 262, 1160, 470), clipPath: `inset(0 0 0 ${lau * 100}%)`, opacity: ti(f, 5) }}><svg width={1160} height={470} viewBox="0 0 1160 470"><g fill="none" stroke="#F5F5F4" strokeWidth={9} strokeLinecap="round" opacity={0.92}><path d="M430 240 H980" /></g><g fill="#F5F5F4" style={{ font: `700 118px ${DISPLAY}` }} opacity={0.92}><text x={150} y={284}>x̄  =</text><text x={705} y={196} textAnchor="middle">Σ (w × x)</text><text x={705} y={372} textAnchor="middle">Σ w</text></g></svg></div>}
        {lau > 0 && lau < 1 && <svg width={130} height={420} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${66 + lau * 1160}px, ${280 + Math.sin(f / 1.6) * 16}px)`, opacity: muot(lau, 0.9, 1, 1, 0) }}><rect x={20} width={90} height={400} rx={22} fill="#D9A066" /><rect x={20} width={34} height={400} rx={17} fill="#F5F0E8" /><rect x={82} width={28} height={400} rx={14} fill="#1C1008" opacity={0.15} /></svg>}
        {["về lại số gốc", "cộng hết", "rồi mới chia"].map((t, i) => <React.Fragment key={t}><Pop at={t1 + 3 + i * 6} kieu="xoay" style={{ left: 190, top: 278 + i * 148 }}><div style={{ width: 118, height: 118, borderRadius: 59, background: [AMBER, SKY, ROSE][i], boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)", display: "grid", placeItems: "center", ...TO(74, "#fff") }}>{i + 1}</div></Pop><Pop at={buoc[i]} kieu="quet" style={{ left: 352, top: 278 + i * 148, ...TO(104, "#FAFAF9"), whiteSpace: "nowrap" }}>{t}</Pop></React.Fragment>)}
        <Ng at={2} x={1390} size={410} {...CHU} mood="neutral" moc={[[xoa, "worried"], [t1, "happy"]]} />
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Dau0 at={t2} size={84} base={<>Quán cũ: <Acc>4,8 × 500</Acc></>} steps={[[h2, <>Quán mới: <Acc c="#0369A1">60 sao</Acc></>], [t3, <>Quán mới: <Acc c="#0369A1">3 × 20</Acc></>], [h1, <>Quán cũ: <Acc>2.400 sao</Acc></>]]} />
        <Dat y={606} /><Dat y={DAT0} />
        <Pop at={t2} kieu="moc" style={{ left: 104, top: 606 - 256 }}><Quan c={CU} size={320} /></Pop>
        {Array.from({ length: 120 }, (_, i) => <Roi key={i} at={t2 + 8 + i * 0.62} x={452 + (i % 20) * 52} y={606 - 54 * (Math.floor(i / 20) + 1)} cao={50} d={7}><Ngoi size={50} /></Roi>)}
        <Pop at={h1} kieu="xoay" style={{ left: 1504, top: 346, width: 330, textAlign: "center", ...TO(112, C.accInk), fontVariantNumeric: "tabular-nums" }}><Dem at={h1} toi={2400} dai={26} /><div style={{ fontSize: 64, marginTop: -14 }}>sao</div></Pop>
        <Pop at={t2 + 5} kieu="moc" style={{ left: 150, top: DAT0 - 184 }}><Quan c={MOI} size={230} moi /></Pop>
        {[0, 1, 2].map((i) => <Roi key={i} at={t3 + 10 + i * 8} x={452 + i * 52} y={DAT0 - 54} cao={90} d={9}><Ngoi size={50} /></Roi>)}
        <Pop at={h2} kieu="xoay" style={{ left: 1500, top: DAT0 - 196, width: 330, textAlign: "center", ...TO(110, "#0369A1") }}>60<div style={{ fontSize: 60, marginTop: -14 }}>sao</div></Pop>
        <Ng at={t3 + 2} x={900} size={210} {...CHU} mood="happy" />
        <Note top={862}>số minh hoạ · mỗi ngôi sao vẽ ra là 20 sao</Note>
      </Phase>
      <Phase from={t4}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={88} base={<>Cộng <Acc>sao với sao</Acc></>} steps={[[t6, <>Mỗi lượt được <Acc>4,73 sao</Acc></>], [t5, <>Lấy sao <Acc>chia cho lượt</Acc></>], [w(b, 4, "lượt"), <>Cộng <Acc>lượt với lượt</Acc></>]]} />
        <Pop at={t4 + 4} kieu="xoay" style={{ left: 0, top: 226, width: 1920, display: "flex", justifyContent: "center", alignItems: "center", gap: 46, ...TO(116) }}><span style={{ color: "#B45309" }}>2.460 sao</span><span style={{ opacity: ti(f, chia), color: C.acc }}>÷</span><span style={{ color: C.accInk, opacity: ti(f, w(b, 4, "lượt")) }}>520 lượt</span></Pop>
        {/* mỗi cột là một nhóm 20 lượt; 123 ngôi sao rải đều thì mỗi cột 4,73 */}
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, chia, 14) }}>{Array.from({ length: 26 }, (_, i) => <rect key={i} x={X0 + i * O + 2} y={400} width={O - 4} height={DAT0 - 400} rx={14} fill={i === 12 && f >= t6 ? C.accSoft : "#F1EDE7"} />)}</svg>
        {f >= t6 && <svg width={O + 20} height={460} style={{ ...box(X0 + 12 * O - 10, 388, undefined, undefined, 3), opacity: ti(f, t6) }}><rect x={6} y={6} width={O + 8} height={438} rx={18} fill="none" stroke={C.acc} strokeWidth={10} /></svg>}
        {Array.from({ length: 104 }, (_, i) => <Roi key={i} at={t4 + 2 + (i % 26) * 0.5 + Math.floor(i / 26) * 3} x={X0 + 3 + (i % 26) * O} y={680 - Math.floor(i / 26) * 65} cao={60} d={8}><Ngoi size={56} /></Roi>)}
        <div style={{ opacity: 1 - ti(f, chia + 6, 14) }}>{Array.from({ length: 19 }, (_, i) => <Roi key={i} at={t4 + 16 + i * 0.6} x={X0 + 3 + i * O} y={420} cao={40} d={8}><Ngoi size={56} c={i > 15 ? "#38BDF8" : AMBER} /></Roi>)}</div>
        <div style={{ opacity: ti(f, chia + 6, 14) }}>{Array.from({ length: 26 }, (_, i) => <div key={i} style={box(X0 + 3 + i * O, 420)}><Ngoi size={56} k={0.7308} /></div>)}</div>
        <div style={box(X0, DAT0 - 74)}><Dam n={26} cot={26} o={O} at={w(b, 4, "lượt")} nhip={0.7} mau={(i) => (i === 25 ? MOI : CU)} /></div>
        <Note top={862}>số minh hoạ · mỗi ngôi sao là 20 sao, mỗi hình người là 20 lượt</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Ví tiền · ba đợt ly · san bằng ba đợt giá · sổ ghi lời ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), dot = [s(b, 4), s(b, 5), s(b, 6)], t7 = s(b, 7), n50 = w(b, 7, "50"), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13), t14 = s(b, 14);
  const san = muot(f, t11, w(b, 11, "57") + 4, 0, 1), KP = 7.2, cot: [number, number, number, string][] = [[1000, 60, 0, C.acc], [100, 50, 1000, SKY], [100, 40, 1100, AMBER]];
  const bay = (at: number, i: number, x: number, y: number, dx: number, W = 230) => { const r = Math.max(0, f - at - i * 9), u = Math.min(1, r / 52); return r <= 0 || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 1, opacity: muot(u, 0.72, 1, 1, 0) * Math.min(1, r / 4), transform: `translate(${x + dx * u + Math.sin(r / 6 + i) * 16}px, ${y - 186 * Math.sin(u * 1.57)}px) rotate(${Math.sin(r / 5 + i) * 10}deg)` }}><div style={{ position: "relative", width: W }}>{[-1, 1].map((d) => <svg key={d} width={90} height={70} viewBox="0 0 90 70" style={{ position: "absolute", left: d < 0 ? -58 : W - 32, top: 16, transform: `scale(${d}, ${0.75 + 0.35 * Math.sin(f / 1.8 + i)})`, transformOrigin: d < 0 ? "50% 90%" : "50% 90%" }}><path d="M4 60 Q10 8 86 6 Q74 24 58 28 Q62 40 40 44 Q36 58 4 60Z" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth={3} /></svg>)}<Icon name="money" size={W} /></div></div>; };
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={92} base={<>Sai điểm sao: <Acc>quê thôi</Acc></>} steps={[[t1, <>Sai chỗ này: <Acc c={C.bad}>mất tiền thật</Acc></>]]} />
        <Ng at={0} x={190} size={480} {...CHU} mood="worried" />
        <Pop at={2} kieu="moc" style={{ left: 990, top: DAT0 - 434 }}><Vi w={700} /></Pop>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => bay(t1 + 4, i, 1110 + (i % 3) * 120, 424, [-330, 60, 330][i % 3]))}
        <Pop at={2} kieu="moc" style={{ left: 990, top: DAT0 - 434, zIndex: 2 }}><Vi w={700} truoc chu={<Swap at={0} steps={[[t2, "Giá vốn"]]} />} /></Pop>
        <Khi den={t1 + 6} style={{ zIndex: 3 }}><Pop at={2} kieu="xoay" style={{ left: 1130, top: 262 }}><div style={{ position: "relative" }}><Ngoi size={400} /><div style={{ ...box(0, 142, 400), textAlign: "center", ...TO(120, "#7C2D12") }}>3,9</div></div></Pop></Khi>
      </Phase>
      <Phase from={t3} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t3} size={84} base={<>Cùng một loại ly, <Acc>ba đợt nhập</Acc></>} steps={[[t9, <>Ngon! <Acc c="#047857">Lời 5.000</Acc></>], [t8, <>Bán 55.000, <Acc c="#047857">lời 5.000</Acc></>], [t7, <>(60 + 50 + 40) ÷ 3 = <Acc>50.000</Acc></>]]} />
        {([[5, 10, 130, "1.000 cái", "60k", C.acc], [1, 5, 760, "100 cái", "50k", SKY], [1, 5, 1090, "100 cái", "40k", AMBER]] as [number, number, number, string, string, string][]).map(([n, cao, x, sl, g, c], i) => { const at = dot[i], W = n * 104, H = 96 + (cao - 1) * 22, cx = x + W / 2; return <React.Fragment key={i}>
          <Khi den={at + 2}><Pop at={t3 + 3 + i * 5} kieu="moc" style={{ left: cx - 135, top: DAT0 - 216 }}><Thung size={270} nhan={`đợt ${i + 1}`} /></Pop></Khi>
          {Array.from({ length: n }, (_, j) => <Roi key={j} at={at + j * 4} x={x + j * 104} y={DAT0 - (H * 98) / 90} cao={90} d={9}><ChongLy n={cao} w={98} c={c} /></Roi>)}
          <Chu at={at + 4} x={cx} y={DAT0 - (H * 98) / 90 - 78} w={320} size={54}>{sl}</Chu>
          <Pop at={w(b, 4 + i, "giá")} kieu="treo" style={{ left: cx - 135, top: DAT0 - (H * 98) / 90 - 212 }}><div style={{ position: "relative", width: 270, height: 126, borderRadius: 24, background: c, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16), inset 0 8px 0 rgba(255,255,255,.28)", textAlign: "center", ...TO(92, "#fff"), lineHeight: "112px" }}>{g}</div></Pop>
        </React.Fragment>; })}
        <Ng at={t3 + 3} x={1390} size={400} {...CHU} mood="neutral" moc={[[t8, "happy"]]} raise={nhac(f, t9 - 2)} />
        <Bong at={n50} x={1290} y={264} size={62} duoi="duoi">Vốn 50.000 / ly</Bong>
        <Note top={862}>số minh hoạ · mỗi chiếc ly vẽ ra là 20 cái</Note>
      </Phase>
      <Phase from={t10} to={t13 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={84} base={<>Tính lại <Acc>theo số lượng</Acc></>} steps={[[t12, <>Bán 55.000: <Acc c={C.bad}>lỗ 2.500 mỗi cái</Acc></>], [t11, <>San bằng: <Acc>57.500</Acc> một cái</>]]} />
        {/* bể kính: bề ngang là số cái, chiều cao là giá; san bằng thì ra giá vốn thật */}
        <Pop at={t10} kieu="moc" style={{ left: 100, top: DAT0 - 560 }}><svg width={1240} height={562} style={{ display: "block", overflow: "visible" }}><rect x={8} y={60} width={1224} height={500} fill="#EAF6FC" />
          {cot.map(([n, g, x, c], i) => { const h = (g + (57.5 - g) * san) * KP * muot(f, t10 + i * 5, t10 + 16 + i * 5, 0, 1); return <g key={i}><rect x={20 + x} y={556 - h} width={n + 0.6} height={h} fill={pha(f, t11 + 6, c, C.acc, 26)} /><rect x={20 + x} y={556 - h} width={n + 0.6} height={13} fill="#fff" opacity={0.34} /></g>; })}
          <rect x={20} y={556 - 57.5 * KP} width={1200} height={2.5 * KP} fill={C.bad} opacity={ti(f, t12 + 6)} />
          <path d="M8 50 V562 H1232 V50" fill="none" stroke="#9CC7DD" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" /><path d="M40 90 V470" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.55} /></svg>
          <div style={{ ...box(20, 300, 1000 + 200 * san), textAlign: "center", ...TO(100, "#fff") }}><Swap at={t10 + 8} base="1.000 cái × 60k" steps={[[w(b, 11, "57"), "1.200 cái × 57,5k"]]} /></div>
          <div style={{ opacity: 1 - ti(f, t11) }}>{[50, 40].map((g, i) => <Chu key={g} at={t10 + 14 + i * 5} x={1070 + i * 100} y={556 - g * KP - 62} w={110} size={48} c={i ? "#B45309" : "#0369A1"}>{g}k</Chu>)}{[1070, 1170].map((x) => <Chu key={x} at={t10 + 20} x={x} y={470} w={110} size={48} c="#fff">100</Chu>)}</div>
        </Pop>
        <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, w(b, 11, "57")) }}><path d={`M1340 ${DAT0 - 4 - 57.5 * KP} H1400`} stroke={C.acc} strokeWidth={10} strokeLinecap="round" /></svg>
        <Pop at={w(b, 11, "57")} kieu="xoay" style={{ left: 1392, top: 258, width: 440, textAlign: "center", ...TO(56, C.accInk) }}>vốn thật<div style={{ fontSize: 112, lineHeight: 1 }}>57.500</div></Pop>
        <Khi tu={t12} style={{ zIndex: 3 }}><svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${1400 - 1290 * muot(f, t12, t12 + 18, 0, 1)} ${DAT0 - 4 - 55 * KP} H1400`} stroke="#292524" strokeWidth={9} strokeDasharray="26 16" strokeLinecap="round" /></svg><div style={{ ...box(1392, 446, 440), textAlign: "center", ...TO(56, C.ink) }}>giá bán 55.000</div></Khi>
        <Ng at={t10 + 3} x={1454} size={310} {...CHU} mood="neutral" moc={[[t12, "worried"]]} />
        <Note top={862}>số minh hoạ · bề ngang là số cái, chiều cao là giá, vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t13}>
        <Dat y={DAT0} />
        <Dau0 at={t13} size={88} base={<>Bán hết 1.200 cái: <Acc c={C.bad}>lỗ 3 triệu</Acc></>} steps={[[t14, <>Mà sổ <Acc c="#047857">vẫn ghi là lời</Acc></>]]} />
        <Pop at={t13} kieu="moc" style={{ left: 110, top: DAT0 - 378 }}><Vi w={610} /></Pop>
        {[0, 1, 2].map((i) => bay(w(b, 13, "lỗ") - 8, i, 200 + i * 100, 480, -70 + i * 150, 240))}
        <Pop at={t13} kieu="moc" style={{ left: 110, top: DAT0 - 378, zIndex: 2 }}><Vi w={610} truoc chu={<span style={{ opacity: ti(f, w(b, 13, "lỗ") + 6), whiteSpace: "nowrap" }}>−3 triệu</span>} /></Pop>
        <Ng at={t13 + 2} x={760} size={420} {...CHU} mood="worried" moc={[[t14 + 10, "sick"]]} />
        <Pop at={t13 + 4} kieu="moc" style={{ left: 1190, top: 300 }}><svg width={630} height={536} viewBox="0 0 630 536" style={{ display: "block" }}><rect x={0} y={20} width={630} height={516} rx={26} fill="#1D4ED8" /><rect x={0} y={500} width={630} height={36} rx={18} fill="#1C1008" opacity={0.2} /><path d="M22 34 Q170 4 315 40 Q460 4 608 34 V496 Q460 470 315 502 Q170 470 22 496Z" fill="#fff" /><path d="M315 40 Q460 4 608 34 V496 Q460 470 315 502Z" fill="#F1EFEB" /><path d="M315 40 V502" stroke="#CFC7BD" strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M56 ${112 + i * 62} Q170 ${98 + i * 62} 282 ${120 + i * 62}`} stroke="#DDD6CE" strokeWidth={9} strokeLinecap="round" fill="none" />)}</svg><div style={{ ...box(316, 120, 290), textAlign: "center", ...TO(72, C.ok), opacity: ti(f, t14 + 10) }}>LỜI<div style={{ fontSize: 170, lineHeight: 0.95 }}>6</div>triệu</div></Pop>
        <Khi tu={t14 + 26} style={{ zIndex: 6 }}><NetTay at={t14 + 26} x={1530} y={744} w={250} /></Khi>
        <Note top={862}>số minh hoạ · trong sổ: 1.200 cái × 5.000</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Búp bê lồng nhau · mấy nhóm không bằng cỡ · thùng phiếu · tấm biển che quán ba sao ---------- */
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), mo1 = w(b, 1, "của"), mo2 = w(b, 1, "hay"), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), phieu = w(b, 7, "mỗi"), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), giau = w(b, 10, "giấu"), t11 = s(b, 11);
  const nhay = (at: number, x0: number, x1: number, y: number) => { const u = muot(f, at + 9, at + 32, 0, 1); return { u, st: { position: "absolute", left: 0, top: 0, transform: `translate(${x0 + (x1 - x0) * u}px, ${y - Math.sin(u * Math.PI) * 190}px) rotate(${Math.sin(u * Math.PI) * 9}deg)` } as V }; };
  const dongMo = (at: number) => muot(f, at - 2, at + 10, 0, 1) * muot(f, at + 30, at + 42, 1, 0), n2 = nhay(mo1, 715, 1064, DAT0 - 375), n3 = nhay(mo2, 1099, 1382, DAT0 - 270), keo = muot(f, giau - 4, giau + 20, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Khi nào <Acc c={C.bad}>phải nghi?</Acc></>} steps={[[mo2, <>…hay của <Acc c={C.bad}>phần trăm</Acc></>], [mo1, <>…của những <Acc>trung bình</Acc></>], [t1, <>Sắp lấy <Acc>trung bình</Acc>…</>]]} />
        <Ng at={0} x={110} size={460} {...CHU} mood="neutral" moc={[[mo1, "worried"]]} />
        <Pop at={3} kieu="moc" style={{ left: 1600, top: DAT0 - 202 }}><Coi size={222} sang f={f} /></Pop>
        {f >= mo2 && <div style={n3.st}><BupBe w={180} c={ROSE} chu="%" co={76} /></div>}
        {f >= mo1 - 2 && <div style={n2.st}><BupBe w={250} c={SKY} chu="trung bình" mo={dongMo(mo2)} /></div>}
        <Pop at={3} kieu="moc" style={{ left: 680, top: DAT0 - 480 }}><BupBe w={320} c={C.acc} chu="trung bình" mo={dongMo(mo1)} /></Pop>
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t2} size={84} base={<>Điểm sao <Acc>từng quán</Acc></>} steps={[[t5, <>Mấy nhóm này <Acc c={C.bad}>có bằng cỡ không?</Acc></>], [t4, <>Giá trị đơn <Acc>từng tháng</Acc></>], [t3, <>Tỷ lệ chốt <Acc>từng kênh</Acc></>]]} />
        {([[t2, 350, <Quan key="q" c={C.acc} size={286} />, "4,8", "3", "500", "20", 0.2], [t3, 960, <Icon key="p" name="phoneLive" size={232} />, "2%", "10%", "10.000", "100", 0.1], [t4, 1570, <div key="l" style={{ position: "relative", width: 220, height: 214, borderRadius: 24, background: "#fff", boxShadow: "0 12px 24px -10px rgba(28,16,8,.4)" }}><div style={{ height: 62, borderRadius: "24px 24px 0 0", background: C.bad }} />{Array.from({ length: 12 }, (_, i) => <div key={i} style={{ ...box(20 + (i % 4) * 47, 80 + Math.floor(i / 4) * 42, 36, 32), borderRadius: 8, background: i === 6 ? AMBER : "#E7E2DC" }} />)}{[52, 150].map((x) => <div key={x} style={{ ...box(x, -14, 16, 38), borderRadius: 8, background: "#A8A29E" }} />)}</div>, "210k", "340k", "900", "150", 0.408]] as [number, number, React.ReactNode, string, string, string, string, number][]).map(([at, cx, vat, a, z, na, nz, k], i) => { const q = w(b, 5, "mấy") + i * 6, S = 236; return <React.Fragment key={i}>
          {[-262, 12].map((dx) => <Pop key={dx} at={t2 + 2 + i * 5} kieu="xoay" style={{ left: cx + dx, top: 478 }}><div style={{ width: 250, height: 112, borderRadius: 22, background: "#E7E2DC" }} /></Pop>)}
          <Pop at={at} kieu="moc" style={{ left: cx - 200, top: 236, width: 400, height: 232, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>{vat}</Pop>
          {[[a, -262, C.acc], [z, 12, SKY]].map(([v, dx, c], j) => <Pop key={j} at={at + 8 + j * 6} kieu="treo" style={{ left: cx + (dx as number), top: 478 }}><div style={{ width: 250, height: 112, borderRadius: 22, background: c as string, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16), inset 0 7px 0 rgba(255,255,255,.28)", textAlign: "center", ...TO(82, "#fff"), lineHeight: "100px" }}>{v}</div></Pop>)}
          <Khi den={q + 6}><Chu at={t2 + 6 + i * 5} x={cx} y={654} w={500} size={110} c="#C9C2BA">? : ?</Chu></Khi>
          <Pop at={q} kieu="moc" style={{ left: cx - 137 - S / 2, top: DAT0 - S }}><Bao side={S} c={C.acc} chu={na} co={na.length > 4 ? 50 : 66} /></Pop>
          <Pop at={q + 6} kieu="moc" style={{ left: cx + 137 - (S * k) / 2, top: DAT0 - S * k }}><Bao side={S * k} c={SKY} /></Pop>
          <Chu at={q + 10} x={cx + 137} y={DAT0 - S * k - 72} w={240} size={62} c="#0369A1">{nz}</Chu>
        </React.Fragment>; })}
        <Note top={862}>số minh hoạ · bao vẽ đúng tỷ lệ số lượt chấm, lượt xem, số đơn</Note>
      </Phase>
      <Phase from={t6} to={t8 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Có lúc <Acc c="#047857">cân đều</Acc> mới đúng ý</>} steps={[[phieu, <>Mỗi quán <Acc>một phiếu</Acc></>], [t7, <>Các quán <Acc>có đều tay không?</Acc></>]]} />
        <Pop at={t6} kieu="moc" style={{ left: 110, top: DAT0 - 344 }}><Quan c={CU} size={430} /></Pop><Pop at={t6 + 4} kieu="moc" style={{ left: 1380, top: DAT0 - 344 }}><Quan c={MOI} size={430} moi /></Pop>
        {[["4,8", 205, CU], ["3", 1475, MOI]].map(([v, x, c], i) => { const at = phieu + 2 + i * 12, u = muot(f, at, at + 30, 0, 1), X = (x as number) + (840 - (x as number)) * u, Y = 316 + 14 * u - Math.sin(u * Math.PI) * 70 + muot(f, at + 30, at + 44, 0, 190); return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 1, opacity: muot(f, at + 38, at + 44, 1, 0), transform: `translate(${X}px, ${Y}px)` }}><Pop at={t7 + i * 6} kieu="xoay" style={{ position: "relative" }}><div style={{ width: 240, height: 156, borderRadius: 20, background: "#fff", border: `11px solid ${c}`, boxSizing: "border-box", textAlign: "center", ...TO(110, C.ink), lineHeight: "126px" }}>{v}</div></Pop></div>; })}
        <Pop at={t6 + 2} kieu="moc" style={{ left: 660, top: DAT0 - 350, zIndex: 2 }}><ThungPhieu w={600} h={350} c={EMERALD}><div style={{ ...TO(96, "#fff"), lineHeight: 1.08 }}><Swap at={t6} base={<>mỗi quán<br />một phiếu</>} steps={[[phieu + 56, <>ra<br />3,9 sao</>]]} /></div></ThungPhieu></Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t8} to={t10 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t8} size={84} base={<>Khác câu hỏi, <Acc>khác cách cân</Acc></>} steps={[[t9, <>Miễn là <Acc c="#047857">nói rõ</Acc></>]]} />
        {([[120, CU, "4,73", "mỗi khách một phiếu"], [1000, "#0284C7", "3,9", "mỗi quán một phiếu"]] as const).map(([x, c, v, t], i) => <React.Fragment key={t}>
          {i ? [0, 1].map((j) => <Pop key={j} at={t8 + 8 + j * 4} kieu="moc" style={{ left: x + 90 + j * 320, top: 232 }}><Quan c={j ? MOI : CU} size={306} moi={!!j} /></Pop>) : ([["short", AMBER], ["bun", ROSE], ["glasses", C.acc], ["bob", SKY]] as const).map(([l, m], j) => <Ng key={l} at={t8 + j * 3} x={x + 24 + j * 172} y={256} size={222} shirt={m} look={l} mood="happy" />)}
          <Pop at={t8 + i * 8} kieu="moc" style={{ left: x, top: DAT0 - 362, zIndex: 2 }}><ThungPhieu w={800} h={362} c={c}><div><div style={{ ...TO(170, "#fff"), lineHeight: 0.98 }}>{v}</div><div style={{ display: "inline-block", borderRadius: 18, padding: "2px 26px 8px", background: pha(f, t9 + i * 6, "rgba(255,255,255,0)", "#FDE68A"), ...TO(66, pha(f, t9 + i * 6, "#fff", "#451A03")) }}>{t}</div></div></ThungPhieu></Pop>
        </React.Fragment>)}
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={t10}>
        <Dat y={DAT0} />
        <Dau0 at={t10} size={84} base={<>4,73 <Acc>nghe đẹp…</Acc></>} steps={[[t11, <>Gộp xong, <Acc>nhìn lại từng quán</Acc></>], [giau - 2, <>…mà <Acc c={C.bad}>giấu một quán ba sao</Acc></>]]} />
        <Khi den={giau - 4}><Ng at={t10 + 3} x={150} size={380} {...CHU} mood="happy" /></Khi>
        <Pop at={t10} kieu="moc" style={{ left: 1010, top: DAT0 - 560 }}><QuanDiem size={440} c={MOI} moi h={194} bang={<div style={{ textAlign: "center" }}><div style={{ ...TO(104, C.bad), lineHeight: 1 }}>3</div><Sao v={3} size={50} /></div>} /></Pop>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, transform: `translateX(${-470 * keo}px)` }}><Pop at={t10} kieu="moc" style={{ left: 590, top: 236 }}><div style={{ position: "relative", width: 880, height: 600 }}><svg width={880} height={600} style={{ display: "block" }}><rect x={90} y={440} width={34} height={160} fill="#57504A" /><rect x={756} y={440} width={34} height={160} fill="#57504A" /><rect width={880} height={500} rx={40} fill={C.acc} /><rect y={452} width={880} height={48} rx={24} fill="#1C1008" opacity={0.16} /><rect x={24} y={24} width={832} height={424} rx={24} fill="#fff" />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={40 + i * 38} cy={474} r={9} fill="#FDE68A" opacity={(i + Math.floor(f / 8)) % 2 ? 0.95 : 0.45} />)}</svg><div style={{ ...box(0, 44, 880), textAlign: "center", ...TO(250, C.accInk), lineHeight: 1 }}>4,73</div><div style={box(170, 312)}><Sao v={4.73} size={100} /></div></div></Pop></div>
        {f >= t11 - 2 && <><div style={{ ...box(1140, 384, undefined, undefined, 3), opacity: ti(f, t11 + 2) }}><div style={{ ...box(42, 42, 178, 178), borderRadius: 89, background: "#F0F9FF", display: "flex", alignItems: "center", justifyContent: "center", gap: 4, ...TO(116, C.bad), lineHeight: 1 }}>3<Ngoi size={66} /></div><div style={{ position: "relative" }}><Lup size={320} /></div></div><Ng at={t11} x={1484} size={340} {...CHU} mood="neutral" camTrai={ti(f, t11 + 2)} z={4} /></>}
        <Note top={862}>số minh hoạ</Note>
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

/* ---------- 05. Hỏi nhẹ một câu · lôi sổ giá vốn ra tính lại ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), cong = w(b, 0, "cộng"), hoi = w(b, 0, "hỏi"), nang = w(b, 0, "nặng"), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), lech = 9 * swing(f, nang, 8, 70), dap = 1 + 0.035 * Math.sin((f - t2) / 3.4) * ti(f, t2);
  return (
    <>
      <Phase from={0} to={t1 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Cộng hai số <Acc c={C.bad}>rồi chia hai?</Acc></>} steps={[[hoi, <>Hỏi nhẹ <Acc>một câu</Acc></>]]} />
        <Ng at={0} x={100} size={400} shirt={AMBER} look="short" mood="happy" moc={[[nang + 8, "neutral"]]} />
        <Bong at={cong} x={110} y={260} size={62} duoi="duoi">(4,8 + 3) ÷ 2</Bong>
        <Ng at={3} x={1420} size={400} {...CHU} mood="neutral" moc={[[hoi, "happy"]]} />
        <Bong at={hoi + 14} x={1016} y={246} size={62} duoi="phai">Hai bên có<br />nặng bằng nhau không?</Bong>
        <Pop at={2} kieu="moc" style={{ left: 0, top: 0, width: 1920, height: DAT0 }}><Nem x={960} y={706} w={150} h={130} c={C.acc} /></Pop>
        <Pop at={2} kieu="quet" style={{ left: 0, top: 0, width: 1920, height: 850 }}><div style={{ ...box(0, 0, 1920, 850), transform: `rotate(${-lech}deg)`, transformOrigin: "960px 706px" }}><div style={box(560, 668)}><ThuocGo w={800} h={40} /></div><div style={box(580, 480)}><Bao side={190} c={CU} /></div><div style={box(1270, 630)}><Bao side={38} c={MOI} /></div></div></Pop>
      </Phase>
      <Phase from={t1} to={t3 - 2}>
        <Dau0 at={t1} size={92} base={<>Tối nay tính lại <Acc>giá vốn</Acc></>} steps={[[t2, <>Chỗ đó <Acc c={C.bad}>đau nhất</Acc></>]]} />
        <div style={{ ...box(100, 232), opacity: ti(f, t1, 16) }}><div style={{ width: 1720, height: DAT0 - 232, borderRadius: 34, background: "#2A2560", overflow: "hidden", position: "relative" }}><svg width={1720} height={604}><circle cx={150} cy={110} r={52} fill="#FDE68A" /><circle cx={128} cy={96} r={47} fill="#2A2560" />{[[300, 70], [420, 150], [80, 250], [560, 60], [1660, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" opacity={0.5 + 0.4 * Math.sin(f / 10 + i * 2)} />)}<path d="M1560 190 L1010 604 H1720 V360Z" fill="#FDE68A" opacity={0.13} /></svg></div></div>
        <Ng at={t1 + 2} x={170} y={DAT0 - 84 - 420 + 30} size={420} {...CHU} mood="neutral" moc={[[t2, "worried"]]} z={1} />
        <div style={{ ...box(100, DAT0 - 84, 1720, 84, 2), background: "#B7793C", borderRadius: "0 0 34px 34px", boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset 0 -20px 0 rgba(28,16,8,.16)", opacity: ti(f, t1 + 2) }} />
        <Pop at={t1 + 4} kieu="moc" style={{ left: 1580, top: 330, zIndex: 3 }}><svg width={210} height={436} viewBox="0 0 210 436" style={{ display: "block", overflow: "visible" }}><rect x={96} y={90} width={18} height={330} rx={9} fill="#A8A29E" /><rect x={30} y={410} width={150} height={26} rx={13} fill="#78716C" /><path d="M62 0 H148 L206 120 H4Z" fill={AMBER} /><path d="M118 0 H148 L206 120 H140Z" fill="#1C1008" opacity={0.15} /><ellipse cx={105} cy={120} rx={101} ry={13} fill="#FEF3C7" /></svg></Pop>
        <Khi tu={w(b, 1, "lôi") - 4}><div style={{ ...box(660, 282, undefined, undefined, 3), opacity: ti(f, w(b, 1, "lôi") - 4, 12) }}><div style={{ position: "relative", width: 860, height: 484, transform: `translateY(${muot(f, w(b, 1, "lôi") - 4, w(b, 1, "lôi") + 14, 70, 0)}px) scale(${dap})`, transformOrigin: "50% 100%" }}><svg width={860} height={484} viewBox="0 0 860 484" style={{ display: "block" }}><rect y={14} width={860} height={470} rx={28} fill="#1D4ED8" /><path d="M20 26 Q230 -2 430 32 Q630 -2 840 26 V452 Q630 430 430 462 Q230 430 20 452Z" fill="#fff" /><path d="M430 32 Q630 -2 840 26 V452 Q630 430 430 462Z" fill="#F4F2EE" /><path d="M430 32 V462" stroke="#CFC7BD" strokeWidth={6} /></svg>
          <div style={{ ...box(20, 60, 400), textAlign: "center", ...TO(104, C.accInk), lineHeight: 1 }}>Giá<br />vốn</div><div style={box(154, 282)}><Icon name="cup" size={140} color={C.acc} /></div>
          {["60k", "50k", "40k"].map((g, i) => <Pop key={g} at={w(b, 1, "ra") + i * 8} kieu="quet" style={{ left: 470, top: 56 + i * 124, width: 350, display: "flex", alignItems: "center", gap: 24, ...TO(84) }}><ChongLy n={i ? 2 : 4} w={62} c={[C.acc, SKY, AMBER][i]} /><span style={{ flex: 1 }}>{g}</span><span style={{ width: 66, height: 66, borderRadius: 18, border: `7px solid ${C.acc}`, boxSizing: "border-box", display: "grid", placeItems: "center" }}><svg width={44} height={40} viewBox="0 0 44 40"><path d="M6 20 L18 32 L38 6" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - muot(f, w(b, 1, "tính") + i * 8, w(b, 1, "tính") + 10 + i * 8, 0, 1)} stroke={EMERALD} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg></span></Pop>)}
        </div></div></Khi>
        {f >= t2 && <Pop at={t2 + 2} kieu="roi" dist={1} style={{ left: 690, top: 420, zIndex: 5 }}><svg width={380} height={150} viewBox="0 0 380 150" style={{ display: "block", overflow: "visible", transform: "rotate(-17deg)" }}><rect width={380} height={126} rx={63} fill="#F2B98C" /><path d="M0 63 a63 63 0 0 0 63 63 H317 a63 63 0 0 0 63 -63 a63 50 0 0 1 -63 46 H63 a63 50 0 0 1 -63 -46Z" fill="#1C1008" opacity={0.13} /><rect x={130} width={120} height={126} fill="#FCE4CF" />{[[40, 42], [40, 84], [84, 42], [84, 84], [296, 42], [296, 84], [340, 42], [340, 84]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={7} fill="#C98F67" />)}</svg></Pop>}
        <Note top={862}>số minh hoạ</Note>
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
