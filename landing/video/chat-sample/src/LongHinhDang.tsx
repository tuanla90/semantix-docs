import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
  muot, swing, nay,
} from "./longkit";
import { Car, Icon, Person, nhac } from "./illus";
import { Bang, Bong, Dat, Dau, Num, Quan, Roi, Thung } from "./vat";
import { Khi, pha, ti } from "./mem";
import { DAT0, TO, Chu, Dau0, Ng } from "./canh";
import TJ from "../../videos/doc-hinh-dang-phan-phoi/timings.json";
import BJ from "../../videos/doc-hinh-dang-phan-phoi/beats.json";

/* BẢN DÀI "Cái dáng của dữ liệu" (slug doc-hinh-dang-phan-phoi). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: mỗi quán 40 đơn, [giá nghìn đồng, số đơn], tổng đúng 10.000 nên trung bình đúng 250. Nguồn docs beat 04b trong content.py. */
type D = [number, number][];
const Q1: D = [[150, 3], [200, 9], [250, 16], [300, 9], [350, 3]];
const Q2: D = [[100, 5], [150, 10], [200, 12], [250, 4], [300, 3], [400, 3], [600, 1], [800, 1], [1100, 1]];
const Q3: D = [[50, 15], [100, 24], [6850, 1]];
const Q4: D = [[50, 7], [100, 14], [150, 7], [550, 3], [600, 6], [650, 3]];
[Q1, Q2, Q3, Q4].forEach((q, i) => { const n = q.reduce((a, [, k]) => a + k, 0), t = q.reduce((a, [v, k]) => a + v * k, 0); if (n !== 40 || t !== 10000) throw new Error(`quán ${i + 1}: ${n} đơn, tổng ${t}`); });
const MAU = [C.acc, SKY, AMBER, ROSE];
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "doc-hinh-dang-phan-phoi");
([["hai trăm năm mươi nghìn", "250.000"], ["tám mươi mốt nghìn", "81.000"], ["bốn mươi đơn", "40 đơn"], ["Ba mươi chín đơn", "39 đơn"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

/** gạch xếp theo ô 50 nghìn, trục 0..1.150. seq = gạch rơi từng viên (khung/viên) */
const Dang: React.FC<{ q: D; at: number; c: string | ((v: number) => string); W?: number; bh?: number; seq?: number; ticks?: number[]; fs?: number }> = ({ q, at, c, W = 1400, bh = 21, seq = 0.7, ticks = [50, 250, 500, 750, 1000], fs = 32 }) => {
  const f = useCurrentFrame(), cw = W / 23, H = bh * 24, X = (v: number) => (v / 50 - 0.5) * cw; let n = 0;
  return <svg width={W} height={H + fs * 1.7} style={{ overflow: "visible", display: "block" }}>{q.filter(([v]) => v <= 1150).map(([v, k]) => Array.from({ length: k }, (_, j) => { const a = at + (n++) * seq, p = lerp(f, a, a + 9, 0, 1); return p > 0 && <rect key={`${v}-${j}`} x={X(v) - cw / 2 + 2} y={H - (j + 1) * bh + 1.5 - (1 - p * p) * 260} width={cw - 4} height={bh - 3} rx={Math.min(5, bh / 5)} fill={typeof c === "string" ? c : c(v)} opacity={Math.min(1, p * 3)} />; }))}<path d={`M-6 ${H + 2} H${W + 6}`} stroke="#A8A29E" strokeWidth={Math.max(3, bh / 5)} />{ticks.map((v) => <text key={v} x={X(v)} y={H + fs * 1.35} textAnchor="middle" fontFamily="Inter" fontWeight={600} fontSize={fs} fill={C.ink3}>{v === 1000 ? "1 triệu" : `${v}k`}</text>)}</svg>;
};
const xV = (v: number, W = 1400) => (v / 50 - 0.5) * (W / 23);
const Vach: React.FC<{ at: number; x: number; top: number; h: number; c: string; t: string; left?: boolean }> = ({ at, x, top, h, c, t, left }) => <Pop at={at} style={{ left: x - 3, top }}><div style={{ width: 6, height: h, background: c }} /><div style={{ position: "absolute", top: -6, [left ? "right" : "left"]: 20, font: `700 40px ${FONT}`, color: c, whiteSpace: "nowrap" }}>{t}</div></Pop>;

/* ---------- đồ dùng riêng của bài ---------- */
const O: React.FC<{ x?: number; y?: number; z?: number; o?: number; t?: string; goc?: string; children: React.ReactNode }> = ({ x = 0, y = 0, z, o, t, goc, children }) => <div style={{ position: "absolute", left: x, top: y, zIndex: z, opacity: o, transform: t, transformOrigin: goc }}>{children}</div>;
const Khung: React.FC<{ z?: number; children: React.ReactNode }> = ({ z, children }) => <svg width={1920} height={850} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: z }}>{children}</svg>;
/** một viên gạch */
const Vien: React.FC<{ x: number; y: number; w: number; h: number; c: string; o?: number }> = ({ x, y, w: W, h: H, c, o }) => <g opacity={o}><rect x={x + 1.5} y={y + 1.5} width={W - 3} height={H - 3} rx={Math.min(7, H / 5)} fill={c} /><rect x={x + 1.5} y={y + H * 0.72} width={W - 3} height={H * 0.28 - 1.5} rx={Math.min(6, H / 7)} fill="#1C1008" opacity={0.17} />{W > 24 && <rect x={x + W * 0.1} y={y + H * 0.16} width={W * 0.5} height={Math.max(2, H * 0.11)} rx={2} fill="#fff" opacity={0.45} />}</g>;
/** gạch xếp theo ô giá: tâm ô giá v nằm ở x0 + (v − v0)/50·cw, chân ở `day`. at(i, v) = khung viên thứ i rơi */
const Xep: React.FC<{ q: D; x0: number; v0?: number; cw: number; bh: number; day: number; at: (i: number, v: number) => number; c: string | ((v: number) => string); cao?: number; d?: number; dx?: (v: number) => number; tren?: number }> = ({ q, x0, v0 = 0, cw, bh, day, at, c, cao = 240, d = 11, dx, tren = 216 }) => { const f = useCurrentFrame(); let n = 0; return <>{q.map(([v, k]) => Array.from({ length: k }, (_, j) => { const a = at(n++, v), y = day - (j + 1) * bh; return f < a ? null : <Vien key={`${v}-${j}`} x={x0 + ((v - v0) / 50) * cw - cw / 2 + (dx ? dx(v) : 0)} y={y - nay(f, a, d) * Math.max(0, Math.min(cao, y - tren))} w={cw} h={bh} c={typeof c === "string" ? c : c(v)} o={ti(f, a, 4)} />; }))}</>; };
/** nhãn giá dưới chân */
const Gia: React.FC<{ v: number; x: number; y: number; at: number; c?: string; size?: number; k?: string }> = ({ v, x, y, at, c = "#57534E", size = 44, k = "k" }) => <Pop at={at} kieu="xoay" style={{ left: x - 110, top: y, width: 220, textAlign: "center", ...TO(size, c) }}>{v}{k}</Pop>;
/** cờ cắm trên mặt y, chữ nằm trong lá cờ */
const Co: React.FC<{ at: number; x: number; y: number; cao: number; c: string; w: number; trai?: boolean; size?: number; z?: number; children: React.ReactNode }> = ({ at, x, y, cao, c, w: W, trai, size = 52, z = 4, children }) => { const f = useCurrentFrame(), k = swing(f, at, 11, 120), g = (1 - Math.min(1, k)) * (trai ? 1 : -1) * 16 + Math.sin(f / 15) * 0.6; return f < at ? null : <div style={{ position: "absolute", left: x, top: y - cao, zIndex: z, opacity: ti(f, at, 5), transform: `scaleY(${Math.max(0, k > 1 ? 1 + (k - 1) * 0.3 : k)}) rotate(${g * 0.3}deg)`, transformOrigin: `0 ${cao}px` }}><div style={{ position: "absolute", left: -6, top: 0, width: 12, height: cao, borderRadius: 6, background: "linear-gradient(90deg,#78716C,#44403C)" }} /><div style={{ position: "absolute", top: 8, [trai ? "right" : "left"]: 6, width: W, padding: "10px 0 16px", background: c, borderRadius: trai ? "16px 4px 4px 16px" : "4px 16px 16px 4px", boxShadow: "inset 0 -11px 0 rgba(28,16,8,.15)", textAlign: "center", whiteSpace: "nowrap", ...TO(size, "#fff") }}>{children}</div></div>; };
/** biển to dựng trên hai chân */
const BienTo: React.FC<{ w: number; h: number; chan?: number; c?: string; children: React.ReactNode }> = ({ w: W, h: H, chan = 60, c = "#fff", children }) => <div style={{ position: "relative", width: W, height: H + chan }}>{chan > 0 && [0.16, 0.8].map((k) => <div key={k} style={{ position: "absolute", left: W * k, top: H - 10, width: W * 0.04 + 8, height: chan + 10, background: "linear-gradient(90deg,#8A817A,#5F5750)" }} />)}<div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, boxSizing: "border-box", background: c, border: `${Math.max(7, W * 0.014)}px solid #44403C`, borderRadius: W * 0.045, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>{children}</div></div>;
/** bốn dáng nhỏ đúng số liệu, viên lạc của quán ba để tách ra */
const Q3G: D = [[50, 15], [100, 24]];
const Dang4: React.FC<{ i: number; at: number; x: number; w: number; day: number; bh: number }> = ({ i, at, x, w: W, day, bh }) => { const f = useCurrentFrame(), q = [Q1, Q2, Q3G, Q4][i], v0 = [100, 100, 50, 50][i], so = [6, 21, 8, 13][i], cw = W / so; return <><Xep q={q} x0={x + cw / 2 + (i === 0 ? 0 : 0)} v0={v0} cw={cw} bh={bh} day={day} at={(n) => at + n * 0.35} c={MAU[i]} cao={120} d={9} />{i === 2 && f >= at + 16 && <g opacity={ti(f, at + 16)}>{[0, 1, 2].map((j) => <circle key={j} cx={x + cw * 3 + j * cw * 0.9} cy={day - 10} r={6} fill="#A8A29E" />)}<Vien x={x + W - cw - 4} y={day - bh} w={cw} h={bh} c={C.bad} /></g>}</>; };

/** vật to mọc lên từ chân, êm, không nảy quá đầu */
const Len: React.FC<{ at: number; style: React.CSSProperties; children: React.ReactNode }> = ({ at, style, children }) => { const f = useCurrentFrame(), k = muot(f, at - 2, at + 15, 0, 1); return f < at - 1 ? null : <div style={{ position: "absolute", ...style, opacity: ti(f, at - 2, 5), transform: k < 1 ? `scaleY(${k})` : undefined, transformOrigin: "50% 100%" }}>{children}</div>; };

/* ---------- 00. Bốn quán cùng treo biển 250k, hàng nhập y nhau, tấm biển che mất cái dáng ---------- */
const NGUOI4 = [[C.acc, "bun"], [SKY, "glasses"], [AMBER, "short"], [ROSE, "long"]] as const;
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), so = w(b, 1, "250");
  const roi = Math.min(1, Math.max(0, (f - t8 + 10) / 20)), nga = roi * roi;
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Bốn quán <Acc>gửi báo cáo</Acc></>} steps={[[t5, <>…có quán <Acc c={C.bad}>còn nguyên hàng</Acc></>], [t4, <>Một tháng sau, có quán <Acc c="#047857">bán hết</Acc>…</>], [t3, <>Nhập hàng <Acc>giống nhau</Acc> cho lẹ</>], [t2, <>Vậy khách <Acc>y như nhau</Acc>?</>], [t1, <>Đơn trung bình: <Acc>250.000 đồng</Acc></>]]} />
        {MAU.map((c, i) => { const x = 112 + i * 432, het = i === 0, con = i === 2, m = nay; return <React.Fragment key={i}>
          <Pop at={i * 4} kieu="moc" style={{ left: x, top: DAT0 - 312 }}><Quan c={c} size={390} /></Pop>
          {/* biển trên nóc */}
          <Pop at={3 + i * 4} kieu="moc" style={{ left: x + 25, top: DAT0 - 312 - 270 + 22 }}><BienTo w={340} h={212} chan={58}><div style={{ ...TO(44, "#78716C"), lineHeight: "50px" }}>trung bình</div><div style={{ position: "relative", height: 112, width: 300, textAlign: "center" }}><div style={{ position: "absolute", inset: 0, opacity: 1 - ti(f, so - 8 + i * 4, 6), ...TO(112, "#D6D3D1"), lineHeight: "112px" }}>…</div><div style={{ position: "absolute", inset: 0, opacity: ti(f, so - 6 + i * 4, 6), transform: `translateY(${(1 - ti(f, so - 6 + i * 4, 10)) * 30}px)`, ...TO(118, c === AMBER ? "#B45309" : c === SKY ? "#0369A1" : c), lineHeight: "112px" }}>250k</div></div></BienTo></Pop>
          <Ng at={t2 - 2 + i * 3} x={x - 4} y={DAT0 - 196} size={196} shirt={NGUOI4[i][0]} look={NGUOI4[i][1]} mood="neutral" moc={het ? [[t4 + 34, "happy"]] : con ? [[t5 + 8, "worried"]] : []} z={3} />
          {/* ba thùng hàng y hệt */}
          {[0, 1, 2].map((j) => { const a = t3 + 4 + i * 2 + j * 5, di = het ? muot(f, t4 + 14 + (2 - j) * 7, t4 + 26 + (2 - j) * 7, 0, 1) : 0; return f < a || di >= 1 ? null : <div key={j} style={{ position: "absolute", left: x + 196 + (j === 2 ? 52 : j * 102), top: DAT0 - (j === 2 ? 166 : 84), zIndex: 3, opacity: ti(f, a, 4) * (1 - di), transform: `translateY(${-m(f, a, 10) * 190 - di * 60}px)` }}><Thung size={104} /></div>; })}
          {con && <Khi tu={t5 + 6} style={{ zIndex: 4 }}><svg width={210} height={170} style={{ position: "absolute", left: x + 196, top: DAT0 - 166 }}><path d="M50 6 Q100 40 154 6 M60 4 L104 60 L148 4 M104 60 V14 M8 86 Q50 116 100 90 M20 84 L52 128 L88 86 M52 128 V92" stroke="#fff" strokeWidth={4} fill="none" opacity={0.95} /></svg></Khi>}
        </React.Fragment>; })}
        <Khi tu={t4 + 36} style={{ zIndex: 5 }}><Dau at={t4 + 36} x={300} y={DAT0 - 140} size={52} c={C.ok} goc={-7}>HẾT</Dau></Khi><Dau at={t5 + 14} x={1130} y={DAT0 - 104} size={44} c={C.bad} goc={-5}>NGUYÊN</Dau>
        <Note top={862} />
      </Phase>
      {/* tấm biển to che bốn dáng gạch, rồi đổ xuống */}
      <Phase from={t6}>
        <Dau0 at={t6} size={88} base={<>Con số <Acc c="#047857">không sai</Acc></>} steps={[[t8, <Acc>Cái dáng</Acc>], [t7, <>Nó chỉ <Acc c={C.bad}>giấu mất một thứ</Acc></>]]} />
        <Khi tu={t7}><Khung>{[0, 1, 2, 3].map((i) => <Dang4 key={i} i={i} at={t6 - 60} x={[110, 520, 1010, 1330][i]} w={[330, 420, 250, 480][i]} day={DAT0} bh={[33, 40, 22, 34][i]} />)}</Khung></Khi>
        <Dat y={DAT0} />
        <div style={{ position: "absolute", left: 60, top: 212, width: 1800, height: DAT0 - 212, overflow: "hidden", zIndex: 4 }}><div style={{ position: "absolute", left: 40, top: 0, transformOrigin: "50% 100%", opacity: ti(f, t6 - 1, 5), transform: `translateY(${nga * 660}px) rotate(${f < t8 - 5 ? Math.sin((f - t7) / 3) * 0.9 * ti(f, t7) * (1 - ti(f, t7 + 16, 14)) : 0}deg)` }}><BienTo w={1720} h={DAT0 - 212} chan={0}><div style={{ ...TO(380), lineHeight: "370px" }}>250k</div><div style={{ ...TO(64, "#57534E") }}>đơn trung bình</div></BienTo></div></div>
        <Khi den={t8 - 9} style={{ zIndex: 6 }}><Dau at={w(b, 6, "không")} x={1330} y={270} size={100} c={C.ok} goc={9}>ĐÚNG</Dau></Khi>
        <Note top={862}>số minh hoạ · mỗi viên gạch là một đơn</Note>
      </Phase>
    </>
  );
};

/* ---------- 01. Máy đóng gạch · kẻ ô dưới đất · thả gạch vô ô ---------- */
const Phieu: React.FC<{ w: number; chu: string }> = ({ w: W, chu }) => <div style={{ width: W, height: W * 0.86, background: "#fff", border: "3px solid #D9D2C7", borderTop: `${W * 0.13}px solid ${SKY}`, borderRadius: 10, boxSizing: "border-box", textAlign: "center", ...TO(W * 0.31), lineHeight: `${W * 0.62}px` }}>{chu}</div>;
const GachTo: React.FC<{ w: number; chu?: string }> = ({ w: W, chu }) => <svg width={W} height={W * 0.42} viewBox="0 0 240 101" style={{ display: "block", overflow: "visible" }}><rect width={240} height={101} rx={14} fill={SKY} /><rect y={78} width={240} height={23} rx={11} fill="#1C1008" opacity={0.17} /><path d="M18 13 H150" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.45} />{chu && <text x={120} y={70} textAnchor="middle" style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">{chu}</text>}</svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), tu = w(b, 7, "khách"), lac = w(b, 7, "ai");
  const CW = 74.8, X = (v: number) => 100 + (v / 50 - 0.5) * CW, DAY = 764, BH = 43, ke = muot(f, t2 + 2, t3 + 4, 0, 1), xk = 100 + ke * 1720;
  const TRUOC = [150, 100, 250], N = Q2.flatMap(([v, k]) => Array.from({ length: k }, () => v)), a0: number[] = []; { const dem: Record<number, number> = {}; let r = 0; const tt: number[] = []; N.forEach((v) => { dem[v] = (dem[v] ?? 0) + 1; const p = dem[v] === 1 ? TRUOC.indexOf(v) : -1; tt.push(p); }); tt.forEach((p) => a0.push(p >= 0 ? t4 + 4 + p * 16 : t5 - 4 + (r++) * 1.8)); }
  const LG = ["150k", "80k", "250k", "100k", "600k", "200k"], RB: number[] = [150, 100, 250];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={88} base={<>Làm như <Acc>xếp gạch</Acc></>} steps={[[t1, <>Mỗi đơn là <Acc>một viên</Acc></>]]} />
        <Ng at={0} x={110} size={440} shirt={C.acc} look="glasses" mood="happy" />
        {/* đống gạch ban đầu */}
        <Khi den={t1 + 6}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const h = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, k = i - [0, 4, 7, 9][h]; return <Roi key={i} at={i * 3} x={680 + h * 125 + k * 256} y={DAT0 - (h + 1) * 106} cao={130}><GachTo w={248} /></Roi>; })}</Khi>
        {/* máy: phiếu vào phễu, gạch ra băng chuyền */}
        <Khi tu={t1 + 2}>
          {LG.slice(0, 5).map((t, i) => { const a = t1 + 4 + i * 17, u = Math.min(1, Math.max(0, (f - a) / 15)); return f < a || u >= 1 ? null : <O key={i} x={770} y={222 + u * u * 150} z={1} o={ti(f, a, 3)}><Phieu w={190} chu={t} /></O>; })}
          <svg width={560} height={470} style={{ position: "absolute", left: 640, top: DAT0 - 470, overflow: "visible" }}><path d="M70 0 H380 L310 96 H140Z" fill="#94A3B8" /><path d="M300 0 H380 L310 96 H262Z" fill="#1C1008" opacity={0.17} /><rect x={20} y={92} width={410} height={282} rx={30} fill={C.acc} /><path d="M340 92 H400 a30 30 0 0 1 30 30 V344 a30 30 0 0 1 -30 30 H340Z" fill="#1C1008" opacity={0.16} /><path d="M50 118 H270" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /><circle cx={150} cy={226} r={62} fill="#F3EDFB" /><g transform={`rotate(${f * 5} 150 226)`}>{[0, 60, 120].map((g) => <rect key={g} x={138} y={176} width={24} height={100} rx={8} fill="#5B2A94" transform={`rotate(${g} 150 226)`} />)}</g><circle cx={150} cy={226} r={18} fill="#F3EDFB" /><rect x={336} y={226} width={120} height={132} rx={14} fill="#292524" /></svg>
          <O x={1040} y={DAT0 - 96}><Bang w={780} di={(f - t1) * 9} /></O>
          <Khung>{null}</Khung>
          <div style={{ position: "absolute", left: 1090, top: 500, width: 730, height: 260, overflow: "hidden" }}>{LG.map((t, i) => { const x = -230 + (f - t1 - 18 - i * 30) * 9; return x < -230 || x > 740 ? null : <O key={i} x={x} y={260 - 101}><GachTo w={228} chu={t} /></O>; })}</div>
        </Khi>
      </Phase>
      <Phase from={t2}>
        <Dau0 at={t2} size={84} base={<>Dưới đất, <Acc>kẻ ô theo giá</Acc></>} steps={[[t7, <>Khách <Acc>tụ ở đâu</Acc>, ai <Acc c={C.bad}>lạc loài</Acc></>], [t6, <>Gọi là <Acc>histogram</Acc></>], [t5, <>Thả hết <Acc>40 đơn</Acc></>], [t4, <>Giá nào, <Acc>thả vô ô đó</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: DAY, width: 1720, height: 80, background: "#E3D9CB", borderRadius: "0 0 14px 14px", opacity: ti(f, t2) }} />
        <Khung><path d={`M100 ${DAY} H1820`} stroke="#8A7661" strokeWidth={8} strokeLinecap="round" opacity={ti(f, t2)} />
          {Array.from({ length: 24 }, (_, i) => { const x = 100 + i * CW; return x > xk ? null : <path key={i} d={`M${x} ${DAY - 44} V${DAY}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />; })}{Array.from({ length: 24 }, (_, i) => { const x = 100 + i * CW; return x > xk ? null : <path key={i} d={`M${x} ${DAY - 44} V${DAY}`} stroke="#A8A29E" strokeWidth={5} strokeLinecap="round" />; })}
          {/* ô được gọi tên sáng lên */}
          {([[50, w(b, 3, "ô")], [100, s(b, 3, 1.05)], [150, s(b, 3, 1.95)]] as const).map(([v, a]) => <rect key={v} x={X(v) - CW / 2 + 5} y={DAY - 40} width={CW - 10} height={36} rx={6} fill={C.acc} opacity={0.75 * ti(f, a) * (1 - ti(f, t4 - 4))} />)}
          <Xep q={Q2} x0={X(0)} cw={CW} bh={BH} day={DAY} at={(i) => a0[i]} c={(v) => pha(f, tu, SKY, v === 150 || v === 200 ? "#0369A1" : v === 1100 ? C.bad : SKY)} cao={400} d={12} tren={240} /></Khung>
        {([[50, w(b, 3, "ô")], [100, s(b, 3, 1.05)], [150, s(b, 3, 1.95)]] as const).map(([v, a]) => <Gia key={v} v={v} x={X(v)} y={DAY + 12} at={a} size={42} k="" />)}
        {[250, 400, 600, 800, 1100].map((v, i) => <Gia key={v} v={v} x={X(v)} y={DAY + 12} at={t3 + 74 + i * 3} size={42} k="" />)}
        {/* xe kẻ vạch */}
        <O x={xk - 60} y={0} o={ti(f, t2) * (1 - ti(f, t3 - 2, 9))} z={3}><svg width={260} height={250} style={{ position: "absolute", left: 0, top: DAY - 246, overflow: "visible" }}><path d="M40 40 L110 150" stroke="#57504A" strokeWidth={14} strokeLinecap="round" /><rect x={70} y={110} width={150} height={92} rx={18} fill={AMBER} /><rect x={70} y={176} width={150} height={26} rx={13} fill="#1C1008" opacity={0.16} /><path d="M90 124 H170" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /><path d="M66 190 V238" stroke="#fff" strokeWidth={20} /><path d="M66 190 V214" stroke="#94A3B8" strokeWidth={22} />{[104, 192].map((x) => <g key={x} transform={`translate(${x} 218)`}><circle r={28} fill="#292524" /><circle r={12} fill="#CBD5E1" /><g transform={`rotate(${xk * 2})`}><path d="M-22 0 H22" stroke="#78716C" strokeWidth={6} /></g></g>)}</svg></O>
        {/* kiện gạch chờ sẵn treo trên cần */}
        <O x={680 + Math.sin(f / 16) * 6} y={216} o={ti(f, t2 + 4) * (1 - ti(f, t5 + 62, 10))} z={2}><svg width={420} height={300} style={{ overflow: "visible" }}><path d="M210 0 V46 M210 46 L40 120 M210 46 L380 120" stroke="#57504A" strokeWidth={8} fill="none" />{Array.from({ length: 40 }, (_, i) => { const con = 40 - a0.filter((a) => f >= a).length; return i >= con ? null : <Vien key={i} x={30 + (i % 8) * 45} y={222 - Math.floor(i / 8) * 26} w={45} h={26} c={SKY} />; })}<rect x={18} y={248} width={384} height={18} rx={6} fill="#B7793C" /></svg></O>
        <Ng at={t2 + 4} x={1318} y={DAY - 340} size={340} shirt={C.acc} look="glasses" mood="neutral" moc={[[t5 + 40, "happy"], [lac, "worried"]]} z={2} />
        <Khi tu={tu}><Khung><ellipse cx={(X(150) + X(200)) / 2} cy={DAY - 264} rx={124} ry={262} fill="none" stroke={C.acc} strokeWidth={11} strokeDasharray="30 18" strokeLinecap="round" /></Khung></Khi>
        <Chu at={tu} x={620} y={330} w={400} size={72} c={C.accInk}>tụ ở đây</Chu>
        <Khi tu={lac}><Khung z={4}><path d={`M${X(1100)} ${DAY - 190} V${DAY - 74} M${X(1100) - 24} ${DAY - 100} L${X(1100)} ${DAY - 70} L${X(1100) + 24} ${DAY - 100}`} stroke={C.bad} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" transform={`translate(0 ${Math.sin(f / 4) * 7})`} opacity={1} /></Khung></Khi>
        <Chu at={lac + 2} x={X(1100) - 14} y={DAY - 400} w={230} size={60} c={C.bad}>lạc<br />loài</Chu>
        <Note top={862}>giá tính bằng nghìn đồng · 40 đơn, mỗi viên một đơn · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Cái chuông · cầu trượt lệch phải · người đứng giữa hàng ---------- */
const hTr = (v: number) => 0.6 + 8.4 * Math.exp(-(v - 228) / 55) + 3.4 * Math.exp(-(v - 228) / 450);
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const CW = 150, DAY = 764, BH = 31, X = (v: number) => 1120 + ((v - 250) / 50) * CW, lac = f < t1 ? 0 : Math.sin((f - t1) / 5) * 5 * Math.max(0, 1 - (f - t1) / 60);
  const C2 = 75, XX = (v: number) => 130 + (v / 50 - 0.5) * C2, B2 = 33, Y2 = (h: number) => DAY - h * B2, keo = w(b, 8, "kéo"), tr = muot(f, keo - 8, keo + 34, 0, 1), vT = 160 + tr * 900, yT = vT < 228 ? Y2(12.4) : Y2(hTr(vT)), doc = vT < 228 ? 0 : Math.atan2(Y2(hTr(vT + 12)) - Y2(hTr(vT)), (12 / 50) * C2) * 57.3;
  const HANG = Q2.flatMap(([v, k]) => Array.from({ length: k }, () => v)), giua = w(b, 9, "giữa"), vu = t10;
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Dau0 at={0} size={88} base={<>Quán một</>} steps={[[t4, <>Cứ theo đó <Acc c="#047857">mà nhập</Acc></>], [t3, <>250k ở đây <Acc>là thật</Acc></>], [t2, <>Dồn ở giữa, <Acc>thưa dần hai bên</Acc></>], [t1, <>Giống <Acc c="#B45309">cái chuông</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: DAY, width: 1720, height: 80, background: "#E3D9CB", borderRadius: "0 0 14px 14px" }} />
        {/* chuông vàng phía sau, gạch xếp khít trong lòng chuông */}
        <O x={1120} y={0} t={`rotate(${lac}deg)`} goc="0 236px" o={0.28 + 0.72 * ti(f, t1 - 4, 12)}><svg width={10} height={850} style={{ overflow: "visible", position: "absolute", left: 0, top: 0 }}><circle cx={0} cy={228} r={16} fill="none" stroke="#B45309" strokeWidth={12} /><path d={`M0 238 C96 240 112 330 150 430 C200 560 290 640 430 680 L446 716 Q450 736 428 736 H-428 Q-450 736 -446 716 L-430 680 C-290 640 -200 560 -150 430 C-112 330 -96 240 0 238Z`} fill="#FBBF24" /><path d="M0 238 C96 240 112 330 150 430 C200 560 290 640 430 680 L446 716 Q450 736 428 736 H250 C160 620 90 420 0 238Z" fill="#B45309" opacity={0.22} /><path d="M-76 300 C-112 420 -170 540 -270 620" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.5} /></svg></O>
        {[-1, 1].map((d) => <Khi key={d} tu={t1} den={t2 + 10}><Khung>{[0, 1].map((i) => <path key={i} d={`M${1120 + d * (300 + i * 60)} ${310 - i * 16} Q${1120 + d * (360 + i * 74)} 400 ${1120 + d * (330 + i * 70)} ${490 + i * 20}`} fill="none" stroke={AMBER} strokeWidth={13} strokeLinecap="round" opacity={0.35 + 0.6 * Math.abs(Math.sin(f / 5 + i))} />)}</Khung></Khi>)}
        <Khung><path d={`M100 ${DAY} H1820`} stroke="#8A7661" strokeWidth={8} strokeLinecap="round" /><Xep q={Q1} x0={1120} v0={250} cw={CW} bh={BH} day={DAY} at={(i) => -8 + i * 0.7} c={(v) => pha(f, t2, C.acc, v === 250 ? "#5B2A94" : Math.abs(v - 250) === 50 ? C.acc : "#A67BD8", 14)} cao={140} d={9} /></Khung>
        {[150, 200, 250, 300, 350].map((v) => <Gia key={v} v={v} x={X(v)} y={DAY + 8} at={4} size={48} c={v === 250 ? C.accInk : undefined} />)}
        <Ng at={0} x={130} y={DAY - 400} size={400} shirt={C.acc} look="bun" mood="neutral" moc={[[t1, "happy"]]} z={2} />
        <Khi tu={w(b, 3, "hai") - 4}><Khung><path d={`M1450 330 H${1450 - 235 * muot(f, w(b, 3, "hai") - 2, w(b, 3, "hai") + 12, 0, 1)}`} stroke="#047857" strokeWidth={12} strokeLinecap="round" /><circle cx={1210} cy={330} r={17} fill="#047857" opacity={ti(f, w(b, 3, "hai") + 10)} /></Khung></Khi>
        <Pop at={w(b, 3, "hai") - 4} kieu="xoay" style={{ left: 1440, top: 240, zIndex: 5 }}><div style={{ width: 380, padding: "8px 0 20px", borderRadius: 26, background: "#047857", boxShadow: "inset 0 -13px 0 rgba(28,16,8,.18)", textAlign: "center", ...TO(54, "#fff") }}>trung bình<br /><span style={{ fontSize: 120, lineHeight: "112px" }}>250k</span></div></Pop>
        {[0, 1, 2].map((i) => <Roi key={i} at={t4 + i * 6} x={i === 2 ? 536 : 480 + i * 124} y={DAY - (i === 2 ? 188 : 96)} cao={160} z={4}><Thung size={120} /></Roi>)}
        <Note top={862}>40 đơn, mỗi viên một đơn · số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t9 - 2}>
        <Dau0 at={t5} size={88} base={<>Quán hai</>} steps={[[t8, <>Vài đơn to <Acc c="#0369A1">kéo đuôi qua phải</Acc></>], [t7, <>Phần đông: <Acc c="#0369A1">150k tới 200k</Acc></>], [t6, <>Quán hai <Acc c="#0369A1">bị lệch</Acc></>]]} />
        <div style={{ position: "absolute", left: 100, top: DAY, width: 1720, height: 80, background: "#E3D9CB", borderRadius: "0 0 14px 14px", opacity: ti(f, t5) }} />
        <Khung z={2}><path d={`M100 ${DAY} H1820`} stroke="#8A7661" strokeWidth={8} strokeLinecap="round" /><Xep q={Q2} x0={XX(0)} cw={C2} bh={B2} day={DAY} at={(i) => t5 + i * 0.5} c={(v) => { const m = pha(f, t7, SKY, v === 150 || v === 200 ? "#0369A1" : "#A5D8F3"); return pha(f, t8, m, v >= 400 ? "#0369A1" : "#7CC8EE"); }} cao={160} d={9} />
          {/* cầu trượt men theo dáng gạch */}
          <g opacity={ti(f, t6 - 2)}>{[0, 1].map((i) => <path key={i} d={`M${XX(56) + i * 46} ${Y2(12.4)} V${DAY}`} stroke="#E11D48" strokeWidth={13} strokeLinecap="round" />)}{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${XX(56)} ${Y2(1.2 + i * 1.45)} h46`} stroke="#FDA4AF" strokeWidth={11} strokeLinecap="round" />)}
            <path d={`M${XX(56)} ${Y2(12.45)} H${XX(228)} L${Array.from({ length: 60 }, (_, i) => { const v = 228 + i * 15.6; return `${XX(v)} ${Y2(hTr(v))}`; }).join(" L")}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, t6 - 2, t6 + 24, 0, 1)} fill="none" stroke="#E11D48" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${XX(60)} ${Y2(12.45) - 5} H${XX(226)}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4 * ti(f, t6 + 16)} /></g></Khung>
        <O x={XX(vT) - 66} y={yT - 140 + 4} o={ti(f, t6 + 14)} z={4} t={`rotate(${Math.max(-10, Math.min(38, doc * 0.8))}deg)`} goc="66px 136px"><Person size={132} shirt={AMBER} look="curly" mood={f > keo - 10 ? "happy" : "neutral"} /></O>
        {[100, 200, 300, 400, 600, 800, 1100].map((v) => <Gia key={v} v={v} x={XX(v)} y={DAY + 12} at={t5 + 4} size={44} />)}
        <Ng at={t5 + 2} x={1130} y={DAY - 380} size={380} shirt={SKY} look="glasses" mood="neutral" moc={[[t7, "happy"]]} />
        <Note top={862}>40 đơn, mỗi viên một đơn · số minh hoạ</Note>
      </Phase>
      {/* 40 khách xếp hàng từ mua ít tới mua nhiều; người đứng giữa bước lên */}
      <Phase from={t9}>
        <Dau0 at={t9} size={84} base={<>Người đứng <Acc c="#0369A1">giữa hàng</Acc>…</>} steps={[[t10, <>Nhập theo 250k là <Acc c={C.bad}>với hơi cao</Acc></>], [w(b, 9, "hai") - 4, <>…chỉ mua <Acc c="#0369A1">200k</Acc></>]]} />
        <Dat y={DAT0} />
        <Khung>{HANG.map((v, i) => { const g = i === 19 || i === 20, a = t9 + i * 0.5; return f < a ? null : <g key={i} transform={`translate(${122 + i * 43} ${DAT0 - (g ? 10 * ti(f, giua) : 0)}) scale(${1.02 + (g ? 0.14 * ti(f, giua) : 0)})`} opacity={ti(f, a, 5)} fill={pha(f, giua, `color-mix(in srgb, #0369A1 ${0}%, #7CC8EE)`.startsWith("color") ? (v <= 200 ? "#7CC8EE" : v <= 400 ? "#38A8DE" : "#0C6FA6") : SKY, g ? C.acc : v <= 200 ? "#BFE3F7" : v <= 400 ? "#A3D3EC" : "#86BFDC")}><circle cy={-62} r={14.5} /><path d="M-19 0 V-20 Q-19 -44 0 -44 Q19 -44 19 -20 V0Z" /></g>; })}</Khung>
        <Chu at={t9 + 8} x={106} y={676} w={400} size={46} trai c="#57534E">mua ít</Chu><Chu at={t9 + 20} x={1690} y={676} w={340} size={46} c="#57534E">mua nhiều</Chu>
        {/* bục của người giữa */}
        <Pop at={t9 + 1} kieu="moc" style={{ left: 770, top: 620 }}><svg width={380} height={132}><path d="M0 0 H380 V60 H0Z" fill={C.acc} /><path d="M0 44 H380 V60 H0Z" fill="#1C1008" opacity={0.17} /><path d="M150 60 H230 L190 122Z" fill={C.acc} opacity={0.55} /></svg></Pop>
        <Ng at={t9 + 3} x={790} y={620 - 330} size={330} shirt={SKY} look="curly" mood="happy" moc={[[vu + 8, "worried"]]} raise={nhac(f, vu + 6)} />
        <Chu at={w(b, 9, "hai") - 4} x={960} y={612} w={380} size={56} c="#fff">200k</Chu>
        {/* kệ hàng đặt ở mức 250k */}
        <Pop at={vu} kieu="treo" style={{ left: 1270, top: 214 }}><svg width={520} height={250} style={{ overflow: "visible", display: "block" }}><path d="M50 0 V196 M470 0 V196" stroke="#57504A" strokeWidth={10} /><rect x={0} y={190} width={520} height={34} rx={10} fill="#B7793C" /><rect x={0} y={212} width={520} height={12} rx={6} fill="#1C1008" opacity={0.18} /></svg><div style={{ position: "absolute", left: 92, top: 46 }}><Thung size={180} nhan="250k" /></div><div style={{ position: "absolute", left: 282, top: 46 }}><Thung size={180} nhan="250k" /></div></Pop>
        <Khi tu={vu + 14}><Khung z={4}><path d={`M1180 470 V${330 + Math.sin(f / 5) * 8} M1154 356 L1180 326 L1206 356`} stroke={C.bad} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Khung></Khi>
        <Note top={862}>40 khách xếp theo tiền mỗi đơn · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03. Con đường bảy triệu · lạc đà hai bướu tách thành hai con một bướu ---------- */
const DA1 = "#D9A25F", DA2 = "#B97F42";
/** lạc đà: lưng phẳng từ x tới x + L ở cao độ y, gạch chất lên lưng làm bướu */
const LacDa: React.FC<{ x: number; L: number; y: number; vai?: string }> = ({ x, L, y, vai = "#BE123C" }) => { const f = useCurrentFrame(), nh = Math.sin(f / 16) * 3, chop = f % 96 < 5; return <g>
  <path d={`M${x - 34} ${y + 50} Q${x - 84} ${y + 70} ${x - 72} ${y + 150}`} stroke={DA2} strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={x - 72} cy={y + 156} r={13} fill="#7C4A1E" />
  {[x + 92, x + L - 128].map((a) => <path key={a} d={`M${a} ${y + 120} V${DAT0 - 8}`} stroke={DA2} strokeWidth={40} />)}{[x + 24, x + L - 52].map((a) => <path key={a} d={`M${a} ${y + 110} V${DAT0 - 8}`} stroke={DA1} strokeWidth={44} />)}{[x + 92, x + L - 128, x + 24, x + L - 52].map((a) => <path key={a} d={`M${a - 27} ${DAT0} q0 -22 27 -22 q27 0 32 22Z`} fill="#7C4A1E" />)}
  <g transform={`rotate(${nh * 0.5} ${x + L} ${y + 90})`}><path d={`M${x + L - 6} ${y + 84} Q${x + L + 130} ${y + 180} ${x + L + 158} ${y - 60}`} stroke={DA1} strokeWidth={86} fill="none" strokeLinecap="round" /><path d={`M${x + L + 20} ${y + 134} Q${x + L + 150} ${y + 160} ${x + L + 192} ${y - 30}`} stroke="#1C1008" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.1} /><path d={`M${x + L + 122} ${y - 128} q-22 -34 -2 -48 q20 8 22 40Z`} fill={DA2} /><ellipse cx={x + L + 182} cy={y - 100} rx={78} ry={50} fill={DA1} /><ellipse cx={x + L + 238} cy={y - 82} rx={50} ry={35} fill="#EBC590" /><circle cx={x + L + 268} cy={y - 94} r={5} fill="#7C4A1E" /><path d={`M${x + L + 214} ${y - 66} q28 16 58 2`} stroke="#7C4A1E" strokeWidth={6} fill="none" strokeLinecap="round" />{chop ? <path d={`M${x + L + 178} ${y - 112} h20`} stroke="#292524" strokeWidth={6} strokeLinecap="round" /> : <><ellipse cx={x + L + 188} cy={y - 114} rx={9} ry={11} fill="#292524" /><circle cx={x + L + 191} cy={y - 118} r={3.4} fill="#fff" /></>}<path d={`M${x + L + 120} ${y - 134} q20 -26 48 -14`} stroke={DA2} strokeWidth={16} fill="none" strokeLinecap="round" /></g>
  <path d={`M${x} ${y} H${x + L} Q${x + L + 54} ${y + 8} ${x + L + 48} ${y + 90} Q${x + L + 22} ${y + 172} ${x + L - 84} ${y + 170} H${x + 84} Q${x - 46} ${y + 172} ${x - 46} ${y + 82} Q${x - 46} ${y} ${x} ${y}Z`} fill={DA1} /><path d={`M${x - 46} ${y + 92} Q${x} ${y + 140} ${x + 120} ${y + 138} H${x + L - 90} Q${x + L + 20} ${y + 138} ${x + L + 48} ${y + 92} Q${x + L + 22} ${y + 172} ${x + L - 84} ${y + 170} H${x + 84} Q${x - 46} ${y + 172} ${x - 46} ${y + 92}Z`} fill="#1C1008" opacity={0.13} />
  <path d={`M${x + 4} ${y} H${x + L - 4} V${y + 76} H${x + 4}Z`} fill={vai} /><path d={`M${x + 4} ${y + 64} H${x + L - 4} V${y + 76} H${x + 4}Z`} fill="#FBBF24" />{Array.from({ length: Math.floor(L / 34) }, (_, i) => <path key={i} d={`M${x + 20 + i * 34} ${y + 76} v14`} stroke="#FBBF24" strokeWidth={6} strokeLinecap="round" />)}
</g>; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10), t11 = s(b, 11), t12 = s(b, 12), t13 = s(b, 13), t14 = s(b, 14);
  const DAY = 764, z = muot(f, t3 - 4, t3 + 22, 0, 1), PX = 1.496 * Math.pow(0.232 / 1.496, z), X = (v: number) => 150 + v * PX, cw = 50 * PX, bh = 21;
  const xe = muot(f, t3 + 14, t4 + 16, 0, 1), xc = 330 + xe * 1040, bo = w(b, 5, "bỏ"), moc = muot(f, t5 - 10, bo + 12, 0, 1), nhac0 = muot(f, bo + 14, bo + 44, 0, 1), rot = w(b, 5, "trung"), tb = Math.round(muot(f, rot, w(b, 5, "81") + 4, 250, 81)), xR = X(6850), yR = DAY - bh - nhac0 * 330;
  const YL = 566, CL = 72, XL = (v: number) => 210 + (v / 50 - 0.5) * CL, roiT = nay(f, t11 - 4, 13), xt = XL(250);
  return (
    <>
      <Phase from={0} to={t6 - 2}>
        <Dau0 at={0} size={84} base={<>Quán ba</>} steps={[[rot, <>Trung bình <Acc c={C.bad}>rớt còn 81k</Acc></>], [t5, <>Bỏ <Acc c={C.bad}>đúng một đơn</Acc> ra…</>], [t4, <>Gần <Acc c={C.bad}>bảy triệu!</Acc></>], [t3, <>Nằm <Acc>tuốt ngoài kia</Acc></>], [t2, <>Còn <Acc c={C.bad}>viên cuối</Acc> đâu?</>], [t1, <><Acc c="#B45309">39 đơn</Acc> dồn quanh 100k</>]]} />
        {/* con đường giá */}
        <div style={{ position: "absolute", left: 100, top: DAY, width: 1720, height: 82, background: "#57504A", borderRadius: "0 0 14px 14px" }}><div style={{ height: 9, background: "#8A817A" }} /></div>
        <Khung>{/* biển trung bình dựng sau đường */}{null}</Khung>
        <Len at={t3 + 10} style={{ left: 560, top: 236 }}><BienTo w={720} h={350} chan={DAY - 236 - 350}><div style={{ ...TO(60, "#57534E") }}>đơn trung bình</div><div style={{ ...TO(210, f >= rot ? pha(f, rot, C.ink, C.bad, 20) : C.ink), lineHeight: "210px", fontVariantNumeric: "tabular-nums" }}>{tb}k</div></BienTo></Len>
        <Khung><Xep q={Q3G} x0={150} cw={cw} bh={bh} day={DAY} at={(i) => -10 + i * 0.75} c={AMBER} cao={120} d={9} /></Khung>
        <Khi den={t3 + 6}>{[50, 100, 250, 500, 750, 1000].map((v) => <O key={v} x={150 + v * 1.496 - 110} y={DAY + 16}><div style={{ width: 220, textAlign: "center", ...TO(v < 101 ? 42 : 44, "#fff") }}>{v === 1000 ? "1 triệu" : v === 50 ? "50" : `${v}k`}</div></O>)}</Khi>
        <Khi tu={t3 + 14}>{[1, 2, 3, 4, 5, 6, 7].map((v) => <O key={v} x={150 + v * 232 - 110} y={DAY + 16}><div style={{ width: 220, textAlign: "center", ...TO(44, v === 7 ? "#FCA5A5" : "#fff") }}>{v === 7 ? "7 tr" : `${v} triệu`}</div></O>)}</Khi>
        {/* chỗ trống của viên cuối */}
        <Khi den={t3 + 4}><Ng at={0} x={1290} y={DAY - 420} size={420} shirt={AMBER} look="short" mood="happy" moc={[[t2, "worried"]]} /></Khi>
        <Khi tu={t2} den={t3 + 4}><Khung><g transform={`translate(0 ${Math.sin(f / 6) * 8})`}><rect x={690} y={430} width={360} height={150} rx={22} fill="none" stroke={C.bad} strokeWidth={10} strokeDasharray="30 20" /><text x={870} y={546} textAnchor="middle" style={{ font: `800 120px ${DISPLAY}` }} fill={C.bad}>?</text></g></Khung></Khi>
        <Khi tu={t3 + 10}><O x={xc - 140} y={DAY - 146} z={3}><Car w={280} color={C.acc} lan={xe * 1040} /></O></Khi>
        {/* viên thứ 40, đúng vị trí 6,85 triệu */}
        <Khi tu={t3 + 16} style={{ zIndex: 4 }}><Khung><Vien x={xR - 9} y={yR} w={18} h={bh} c={C.bad} /></Khung></Khi>
        <Khi tu={t4 - 2} den={t5 - 2}><Khung z={4}><path d={`M${xR} ${DAY - 176} V${DAY - 40} M${xR - 22} ${DAY - 64} L${xR} ${DAY - 36} L${xR + 22} ${DAY - 64}`} stroke={C.bad} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" transform={`translate(0 ${Math.sin(f / 4) * 6})`} /></Khung></Khi>
        <Khi den={t5 - 2}><Chu at={t4} x={1580} y={DAY - 330} w={480} size={88} c={C.bad}>6,85 triệu</Chu></Khi>
        {/* móc cẩu */}
        <Khi tu={t5 - 10} style={{ zIndex: 5 }}><Khung><path d={`M${xR} 214 V${214 + (DAY - bh - 80 - 214) * moc - nhac0 * 330}`} stroke="#57504A" strokeWidth={9} /><g transform={`translate(${xR} ${214 + (DAY - bh - 80 - 214) * moc - nhac0 * 330})`}><rect x={-34} y={0} width={68} height={40} rx={10} fill={AMBER} /><path d="M-24 40 L-18 82 M24 40 L18 82" stroke="#57504A" strokeWidth={12} strokeLinecap="round" /></g></Khung></Khi>
        <Note top={862}>40 đơn · số minh hoạ · đường kẻ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t6} to={t13 - 2}>
        <Dau0 at={t6} size={88} base={<>Quán bốn</>} steps={[[t12, <><Acc c={C.bad}>Không một ai</Acc> mua giá đó</>], [t11, <>Rơi <Acc c={C.bad}>đúng chỗ trống</Acc></>], [t10, <>Còn trung bình <Acc>250k</Acc>?</>], [t7, <>Quán bốn: <Acc c="#BE123C">hai cái bướu</Acc></>]]} />
        <Dat y={DAT0} />
        <O x={0} y={0} t={`translateY(${(1 - Math.min(1, swing(f, t6, 12, 150))) * 60}px)`}><Khung><LacDa x={210} L={CL * 15} y={YL} vai="#9F1239" /><Xep q={Q4} x0={XL(0)} cw={CL} bh={23.5} day={YL} at={(i, v) => (v < 300 ? t6 + 4 + i * 0.6 : t7 - 4 + (i - 28) * 1.4)} c={(v) => (v < 300 ? pha(f, t9, ROSE, "#FBB6C2") : f < t9 ? pha(f, t8, ROSE, "#FBB6C2") : pha(f, t9, "#FBB6C2", ROSE))} cao={90} d={8} /></Khung></O>
        {[100, 250, 600].map((v) => <Gia key={v} v={v} x={XL(v)} y={YL + 4} at={v === 100 ? t8 : v === 600 ? t9 : t10} size={52} c={v === 250 ? "#FDE68A" : "#fff"} />)}
        <Khi den={t10}><Chu at={t8} x={XL(100) + 240} y={300} w={300} size={66} c="#BE123C">quanh 100k</Chu></Khi>
        <Chu at={t9} x={XL(600)} y={316} w={420} size={66} c="#BE123C">quanh 600k</Chu>
        {/* mốc trung bình rơi vào giữa hai bướu */}
        <Khi tu={t10} style={{ zIndex: 4 }}><O x={xt - 74} y={YL - 172 - (f < t11 - 4 ? 1 : roiT) * 92}><svg width={148} height={172} viewBox="0 0 148 172" style={{ overflow: "visible", display: "block" }}><path d="M74 170 L42 112 H106Z" fill="#292524" /><rect width={148} height={122} rx={26} fill="#292524" /><path d="M18 14 H100" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.3} /><text x={74} y={54} textAnchor="middle" style={{ font: `800 36px ${DISPLAY}` }} fill="#FDE68A">TB</text><text x={74} y={100} textAnchor="middle" style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">250k</text></svg></O></Khi>
        <Chu at={t12} x={XL(400) - 6} y={440} w={280} size={76} c={C.bad}>0 đơn</Chu>
        <Note top={862}>40 đơn, mỗi viên một đơn · số minh hoạ</Note>
      </Phase>
      <Phase from={t13}>
        <Dau0 at={t13} size={84} base={<>Thường là <Acc>hai nhóm khách</Acc> trộn chung</>} steps={[[w(b, 14, "sỉ") - 8, <>Khách lẻ, và <Acc>khách sỉ</Acc></>], [t14, <>Khách <Acc c="#0369A1">lẻ</Acc>…</>]]} />
        <Dat y={DAT0} />
        {[0, 1].map((i) => { const q: D = i ? [[550, 3], [600, 6], [650, 3]] : [[50, 7], [100, 14], [150, 7]], x0 = i ? 1090 : 230, tach = muot(f, t13 + 4, t13 + 40, 0, 1), dx = (i ? -1 : 1) * (1 - tach) * 150, at = i ? w(b, 14, "sỉ") - 6 : t14, m = i ? C.acc : SKY; return <O key={i} x={dx} y={0} z={i ? 1 : 2} o={ti(f, t13)}><Khung><g transform={`translate(${x0} 0)`}><LacDa x={0} L={390} y={YL} vai={i ? "#5B2A94" : "#0369A1"} /><Xep q={q} x0={195} v0={i ? 600 : 100} cw={112} bh={23.5} day={YL} at={() => t13 - 20} c={pha(f, at, ROSE, m, 14)} /></g></Khung>
          <Chu at={at} x={x0 + 195} y={YL + 0} w={380} size={56} c="#fff">{i ? "khách sỉ" : "khách lẻ"}</Chu><Khi tu={at}><Chu at={at + 4} x={x0 + 195} y={i ? 330 : 0.01} w={420} size={66} c={C.accInk}>{i ? "12 đơn" : ""}</Chu></Khi></O>; })}
        <Chu at={t14 + 4} x={690} y={270} w={300} size={66} c="#0369A1">28 đơn</Chu>
        <Note top={862}>40 đơn, mỗi viên một đơn · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Mỗi dáng một cách xử · vặn núm cỡ ô ---------- */
const RAW = Q4.flatMap(([v, k]) => Array.from({ length: k }, (_, j) => v + (((j * 37 + v) % 11) - 5) * 4));
/** đếm lại 40 đơn theo cỡ ô bất kỳ; cột cao theo số đơn, cột cao nhất chạm hmax */
const DoO: React.FC<{ bin: number; w: number; h: number; c: string; g: number }> = ({ bin, w: W, h: H, c, g }) => { const n = Math.ceil(800 / bin), k = Array.from({ length: n }, (_, i) => RAW.filter((v) => v >= i * bin && v < (i + 1) * bin).length), m = Math.max(...k), cw = (W * bin) / 800, khe = Math.min(6, cw * 0.12); return <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "hidden" }}>{k.map((v, i) => { const hh = (v / m) * (H - 8) * g; return v ? <g key={i}><rect x={i * cw + khe / 2} y={H - hh} width={cw - khe} height={hh} rx={Math.min(12, cw / 6)} fill={c} /><rect x={(i + 1) * cw - khe / 2 - Math.min(26, cw * 0.28)} y={H - hh} width={Math.min(26, cw * 0.28)} height={hh} rx={Math.min(8, cw / 8)} fill="#1C1008" opacity={0.13} /></g> : null; })}</svg>; };
const Keo: React.FC<{ mo: number; size: number }> = ({ mo, size }) => <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}>{[-1, 1].map((d) => <g key={d} transform={`rotate(${d * mo * 24} 100 96)`}><path d={d < 0 ? "M88 100 L104 6 Q118 40 112 100Z" : "M112 100 L96 6 Q82 40 88 100Z"} fill={d < 0 ? "#CBD5E1" : "#94A3B8"} /><path d={d < 0 ? "M96 96 Q60 120 58 150" : "M104 96 Q140 120 142 150"} stroke={ROSE} strokeWidth={17} fill="none" /><ellipse cx={d < 0 ? 58 : 142} cy={166} rx={25} ry={28} fill="none" stroke={ROSE} strokeWidth={16} /></g>)}<circle cx={100} cy={96} r={9} fill="#44403C" /></svg>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), t5 = s(b, 5), t6 = s(b, 6), t7 = s(b, 7), t8 = s(b, 8), t9 = s(b, 9), t10 = s(b, 10);
  const DAY = 720, tachT = w(b, 4, "tách"), cat = tachT - 4, cham = w(b, 4, "chăm"), lan = muot(f, cat + 6, cham + 4, 0, 1), haiT = w(b, 5, "tách") - 4, ra = muot(f, haiT, haiT + 26, 0, 1);
  // các lần đổi cỡ ô: [mốc, cỡ ô, màu, góc núm]
  const DOI: [number, number, string, number][] = [[t6, 50, ROSE, 0], [w(b, 7, "rộng") - 6, 800, "#A8A29E", 120], [w(b, 8, "hẹp") - 6, 10, "#A8A29E", -120], [t9 + 4, 40, ROSE, -30], [t10 - 2, 80, ROSE, 34], [t10 + 28, 100, ROSE, 52]];
  const cur = DOI.filter(([a]) => f >= a).length - 1, goc = DOI.reduce((g, [a, , , x], i) => (i ? g + (x - DOI[i - 1][3]) * muot(f, a - 8, a + 8, 0, 1) : x), 0);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Thấy dáng rồi thì <Acc>làm gì?</Acc></>} steps={[[t3, <>Bị lệch: xài <Acc c="#0369A1">trung vị</Acc></>], [t2, <>Cái chuông: xài <Acc>trung bình</Acc></>], [t1, <>Dễ thôi!</>]]} />
        <Ng at={0} x={106} size={340} shirt={C.acc} look="glasses" mood="neutral" moc={[[t1, "happy"]]} />
        {([[480, 560, C.acc, "trung bình", t2], [1090, 730, SKY, "trung vị", t3]] as [number, number, string, string, number][]).map(([x, W, c, t, at], i) => <React.Fragment key={i}>
          <Pop at={2 + i * 4} kieu="moc" style={{ left: x, top: DAY }}><svg width={W} height={DAT0 - DAY}><rect width={W} height={DAT0 - DAY} rx={16} fill={pha(f, at, "#78716C", i ? "#0369A1" : c)} /><rect y={DAT0 - DAY - 24} width={W} height={24} rx={12} fill="#1C1008" opacity={0.17} /><path d={`M24 14 H${W * 0.6}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35} /></svg></Pop>
          <Chu at={at} x={x + W / 2} y={DAY + 12} w={W} size={68} c="#fff">{t}</Chu><Khi tu={6 + i * 4} den={at}><div style={{ position: "absolute", left: x, width: W, top: DAY + 12, textAlign: "center", ...TO(68, "#D6D3D1") }}>?</div></Khi></React.Fragment>)}
        <Khung><Xep q={Q1} x0={540} v0={150} cw={110} bh={27} day={DAY} at={(i) => 4 + i * 0.7} c={C.acc} cao={90} d={9} /><Xep q={Q2} x0={1112} v0={100} cw={34} bh={34} day={DAY} at={(i) => 8 + i * 0.7} c={SKY} cao={80} d={9} /></Khung>
        <Co at={t2 + 3} x={760} y={DAY - 27 * 16} cao={66} w={0.01} size={1} c="#292524">{""}</Co>
        <Khi tu={t2 + 2} style={{ zIndex: 4 }}><Khung><path d={`M760 ${DAY} V${DAY - 27 * 16 - 60}`} stroke="#292524" strokeWidth={11} strokeLinecap="round" strokeDasharray="22 16" /></Khung></Khi><Co at={t2 + 4} x={760} y={DAY - 27 * 16 + 8} cao={74} w={190} size={50} c="#292524">250k</Co>
        <Khi tu={t3 + 2} style={{ zIndex: 4 }}><Khung><path d={`M1180 ${DAY} V${DAY - 34 * 12 - 60}`} stroke="#292524" strokeWidth={11} strokeLinecap="round" strokeDasharray="22 16" /></Khung></Khi><Co at={t3 + 4} x={1180} y={DAY - 34 * 12 + 8} cao={94} w={190} size={50} c="#292524">200k</Co>
        <Note top={862}>số minh hoạ · mỗi viên một đơn</Note>
      </Phase>
      {/* kéo cắt đuôi, đơn khổng lồ được trải thảm */}
      <Phase from={t4} to={t5 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t4} size={84} base={<>Đuôi dài: <Acc c="#B45309">tách đơn khổng lồ</Acc></>} steps={[[cham, <>…rồi <Acc c="#047857">chăm riêng</Acc></>]]} />
        <Khung><Xep q={Q3G} x0={190} v0={50} cw={130} bh={24.5} day={DAT0 - 6} at={(i) => t4 - 14 + i * 0.4} c={AMBER} cao={90} d={8} />
          <path d={`M${390} ${DAT0 - 26} H${900}`} stroke={AMBER} strokeWidth={36} strokeLinecap="round" opacity={ti(f, t4 + 2) * (1 - 0.0)} transform={`translate(0 0)`} /><path d={`M400 ${DAT0 - 34} H880`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4 * ti(f, t4 + 2)} />
          <path d={`M${900 + lan * 130} ${DAT0 - 26} H${1130 + lan * 130}`} stroke={AMBER} strokeWidth={36} strokeLinecap="round" opacity={ti(f, t4 + 2) * (1 - lan)} /></Khung>
        <O x={760} y={DAT0 - 330 + 60 * muot(f, cat - 12, cat, 0, 1)} o={ti(f, t4 + 6)} z={4} t="rotate(180deg)" goc="140px 140px"><Keo size={280} mo={f < cat ? 0.5 + 0.5 * Math.sin((f - t4) / 3.4) : Math.max(0, 1 - (f - cat) / 5)} /></O>
        {/* thảm đỏ + đơn khổng lồ */}
        <div style={{ position: "absolute", left: 1010, top: DAT0 - 12, width: 810, height: 20, borderRadius: 8, background: "#BE123C", transform: `scaleX(${muot(f, cham - 14, cham + 8, 0, 1)})`, transformOrigin: "0 50%", zIndex: 1 }} />
        <O x={1080 + lan * 40} y={DAT0 - 292 - 8} o={ti(f, t4 + 2)} z={2}><svg width={340} height={292} style={{ display: "block", overflow: "visible" }}><rect width={340} height={292} rx={26} fill={C.bad} /><rect y={236} width={340} height={56} rx={26} fill="#1C1008" opacity={0.17} /><path d="M28 24 H200" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.45} /><text x={170} y={150} textAnchor="middle" style={{ font: `800 112px ${DISPLAY}`, letterSpacing: "-.04em" }} fill="#fff">6,85</text><text x={170} y={218} textAnchor="middle" style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }} fill="#fff">triệu</text></svg></O>
        <Khi tu={cham - 2}><Roi at={cham - 2} x={1210} y={DAT0 - 300 - 96} cao={70} z={3}><svg width={160} height={100} viewBox="0 0 160 100"><path d="M14 92 L4 26 L46 56 L80 6 L114 56 L156 26 L146 92Z" fill="#FBBF24" /><path d="M80 6 L114 56 L156 26 L146 92 H100Z" fill="#D97706" opacity={0.4} /><rect x={14} y={80} width={132} height={16} rx={5} fill="#D97706" /></svg></Roi></Khi>
        <Ng at={cham - 8} x={1476} size={340} shirt={EMERALD} look="long" mood="happy" />
        <Note top={862}>số minh hoạ · đuôi và đơn lớn vẽ tượng trưng, không theo tỷ lệ</Note>
      </Phase>
      {/* hai bướu tách ra hai bên, tường dựng ở giữa */}
      <Phase from={t5} to={t6 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={t5} size={84} base={<>Hai bướu thì <Acc c="#BE123C">tách hai nhóm</Acc></>} steps={[[w(b, 5, "tính"), <>…tính riêng <Acc>từng nhóm</Acc></>]]} />
        <Khung><Xep q={Q4} x0={560} v0={100} cw={100} bh={31} day={DAT0 - 4} at={(i) => t5 - 12 + i * 0.4} c={(v) => pha(f, haiT, ROSE, v < 300 ? SKY : C.acc, 14)} cao={90} d={8} dx={(v) => (v < 300 ? -100 : -120) + (v < 300 ? -80 : 130) * ra - (v < 300 ? 0 : 0)} /></Khung>
        <Ng at={t5} x={106} size={250} shirt={SKY} look="curly" mood="neutral" moc={[[haiT + 20, "happy"]]} z={2} /><Ng at={t5 + 3} x={1580} size={250} shirt={C.acc} look="bun" mood="neutral" moc={[[haiT + 20, "happy"]]} />
        <Khung>{Array.from({ length: 27 }, (_, i) => { const r = Math.floor(i / 2), a = haiT + 6 + i * 0.8; return f < a ? null : <Vien key={i} x={900 + (i % 2) * 62 - (r % 2) * 14} y={DAT0 - 4 - (r + 1) * 36 - nay(f, a, 8) * Math.min(120, Math.max(0, DAT0 - (r + 1) * 36 - 230))} w={60} h={36} c="#B7793C" o={ti(f, a, 4)} />; })}</Khung>
        <Chu at={w(b, 5, "tính")} x={700} y={420} w={360} size={52} c="#0369A1">trung bình<br /><span style={{ fontSize: 92, lineHeight: "88px" }}>100k</span></Chu>
        <Chu at={w(b, 5, "riêng") + 6} x={1470} y={400} w={360} size={52} c={C.accInk}>trung bình<br /><span style={{ fontSize: 92, lineHeight: "88px" }}>600k</span></Chu>
        <Note top={862}>28 đơn lẻ, 12 đơn sỉ · số minh hoạ</Note>
      </Phase>
      {/* màn hình lớn + núm vặn cỡ ô */}
      <Phase from={t6}>
        <Dat y={DAT0} />
        <Dau0 at={t6} size={84} base={<>Nhớ một chuyện: <Acc>cỡ ô</Acc></>} steps={[[t10, <>Bướu thật, đổi cỡ <Acc c="#BE123C">vẫn còn</Acc></>], [t9, <>Nên thử <Acc>vài cỡ ô</Acc></>], [t8, <>Hẹp quá: <Acc c={C.bad}>lởm chởm</Acc></>], [t7, <>Rộng quá: <Acc c={C.bad}>dính thành một cục</Acc></>]]} />
        <Ng at={t6} x={104} size={400} shirt={C.acc} look="glasses" mood="neutral" moc={[[t7 + 40, "blank"], [t8 + 40, "worried"], [t9, "neutral"], [t10, "happy"]]} />
        <Len at={t6 + 2} style={{ left: 540, top: 216 }}><div style={{ position: "relative", width: 950, height: DAT0 - 216 }}><svg width={950} height={DAT0 - 216} style={{ position: "absolute", overflow: "visible" }}><path d={`M400 520 H550 L570 ${DAT0 - 224} H380Z`} fill="#94A3B8" /><rect x={300} y={DAT0 - 244} width={350} height={28} rx={13} fill="#64748B" /><rect width={950} height={536} rx={34} fill="#292524" /><rect x={24} y={24} width={902} height={488} rx={18} fill="#FBFAF8" /><path d="M64 470 H886" stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" /></svg>
          <div style={{ position: "absolute", left: 75, top: 76, width: 800, height: 390 }}>{DOI.map(([a, bin, c], i) => { if (i > cur || i < cur - 1) return null; const nx = DOI[i + 1]?.[0] ?? 1e9, g = i ? 0.35 + 0.65 * Math.min(1.02, swing(f, a, 13, 120)) : 1; return <div key={i} style={{ position: "absolute", inset: 0, opacity: (i ? ti(f, a, 7) : 1) * (1 - ti(f, nx, 7)) }}><DoO bin={bin} w={800} h={390} c={c} g={g} /></div>; })}</div></div></Len>
        <Len at={t6 + 6} style={{ left: 1530, top: 420 }}><div style={{ position: "relative", width: 290, height: DAT0 - 420, borderRadius: "28px 28px 0 0", background: "#E7E1D8", boxShadow: "inset -22px 0 0 rgba(28,16,8,.08)" }}><div style={{ position: "absolute", left: 30, top: 22 }}><Num size={230} goc={goc} /></div><div style={{ position: "absolute", left: 0, right: 0, top: 262, textAlign: "center", ...TO(50, "#57534E") }}>cỡ ô</div><div style={{ position: "absolute", left: 0, right: 0, top: 316, textAlign: "center", ...TO(82, C.accInk), fontVariantNumeric: "tabular-nums" }}>{DOI[Math.max(0, cur)][1]}k</div></div></Len>
        <Note top={862}>cùng 40 đơn của quán bốn · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t5 = s(b, 5), split = f >= s(b, 4);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Pop at={0} style={{ left: 260, top: 95, width: 1400 }}><AppWindow title="Chat"><div style={{ height: 690, position: "relative" }}>
          <Phase from={0} to={s(b, 3) - 2}><Pop at={w(b, 0, "đếm")} style={{ right: 36, top: 28 }}><UserBubble>Đếm số đơn tháng này theo từng khoảng 50 nghìn, vẽ cột</UserBubble></Pop></Phase><Phase from={s(b, 3)}><Pop at={w(b, 3, "tách")} style={{ right: 36, top: 28 }}><UserBubble>Tách khách lẻ, khách sỉ</UserBubble></Pop></Phase>
          <div style={{ position: "absolute", left: 70, top: 130 }}><Dang q={Q4} at={s(b, 1)} c={(v) => (split && v < 300 ? SKY : C.acc)} W={1260} bh={20} seq={0.3} /></div><Vach at={w(b, 2, "đường")} x={70 + xV(250, 1260)} top={170} h={440} c={C.bad} t="trung bình 250k" />
          <Pop at={s(b, 4)} style={{ left: 900, top: 210 }}>{[["khách lẻ: 28 đơn", SKY], ["khách sỉ: 12 đơn", C.acc]].map(([t, c]) => <div key={t} style={{ display: "flex", gap: 18, alignItems: "center", font: `700 40px/64px ${FONT}` }}><span style={{ width: 40, height: 40, borderRadius: 8, background: c }} />{t}</div>)}</Pop></div></AppWindow></Pop><Note left={260} top={855}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5}><Mid at={t5} top={120} size={54}>Lúc bán phải <Acc>có ghi</Acc></Mid><Pop at={t5 + 6} style={{ left: 380, top: 240, width: 1160 }}><Card style={{ padding: 0, overflow: "hidden" }}>{[["đơn", "giá", "loại khách"], ["DH-101", "100k", "lẻ"], ["DH-102", "600k", "sỉ"], ["DH-103", "150k", ""]].map((r, i) => <div key={i} style={{ display: "flex", height: 112, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, background: i ? undefined : "#F5F5F4", font: `700 ${i ? 46 : 38}px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((v, k) => <span key={k} style={{ width: 386, paddingLeft: 44, boxSizing: "border-box" }}>{k === 2 && i ? (v ? <Pop at={w(b, 5, "ai") + i * 8} style={{ position: "relative", display: "inline-block" }}><Tag size={38} color={v === "lẻ" ? "#0369A1" : C.accInk} bg={v === "lẻ" ? "#E0F2FE" : C.accSoft}>{v}</Tag></Pop> : <span style={{ display: "inline-block", width: 220, height: 60, border: `4px dashed ${C.bad}`, borderRadius: 14, verticalAlign: "middle" }} />) : v}</span>)}</div>)}</Card></Pop><Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 740, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={46}>máy không đoán giùm</Tag></Pop></Phase>
    </>
  );
};


/* ---------- 05. Cùng 60 ký, một cao một thấp · kéo tấm biển xuống xem cái dáng ---------- */
/** người đứng cả thân: chân đứng ở (0,0) */
const CaNguoi: React.FC<{ h: number; b: number; c: string; q: string; toc: string; dai?: boolean }> = ({ h: H, b: B, c, q, toc, dai }) => { const r = 46, vai = -H + 2 * r + 24, hong = -H * 0.43, dau = -H + r; return <g>
  <path d={`M${-B * 0.46} ${hong} L${-B * 0.4} -16 M${B * 0.46} ${hong} L${B * 0.4} -16`} stroke={q} strokeWidth={B * 0.66} strokeLinecap="butt" /><path d={`M${-B * 0.4 - B * 0.42} 0 q0 -26 ${B * 0.42} -26 h${B * 0.26} v26Z M${B * 0.4 + B * 0.42} 0 q0 -26 ${-B * 0.42} -26 h${-B * 0.26} v26Z`} fill="#44403C" />
  <path d={`M${-B * 0.98} ${vai + 32} L${-B * 1.16} ${hong + 6}`} stroke="#F2C6A4" strokeWidth={26} strokeLinecap="round" /><path d={`M${B * 0.98} ${vai + 32} L${B * 1.16} ${hong + 6}`} stroke="#F2C6A4" strokeWidth={26} strokeLinecap="round" />
  <path d={`M${-B * 0.98} ${vai + 32} L${-B * 1.09} ${vai + 32 + (hong - vai) * 0.42}`} stroke={c} strokeWidth={38} strokeLinecap="round" /><path d={`M${B * 0.98} ${vai + 32} L${B * 1.09} ${vai + 32 + (hong - vai) * 0.42}`} stroke={c} strokeWidth={38} strokeLinecap="round" />
  <path d={`M-24 ${vai} H24 Q${B} ${vai + 4} ${B * 1.02} ${vai + 40} L${B * 0.86} ${hong + 22} Q0 ${hong + 36} ${-B * 0.86} ${hong + 22} L${-B * 1.02} ${vai + 40} Q${-B} ${vai + 4} -24 ${vai}Z`} fill={c} /><path d={`M24 ${vai} Q${B} ${vai + 4} ${B * 1.02} ${vai + 40} L${B * 0.86} ${hong + 22} Q${B * 0.6} ${hong + 28} ${B * 0.4} ${hong + 30} Q${B * 0.72} ${vai + 90} 24 ${vai}Z`} fill="#1C1008" opacity={0.12} />
  <path d={`M-17 ${dau + 30} V${vai + 4} Q0 ${vai + 22} 17 ${vai + 4} V${dau + 30}Z`} fill="#DDA67F" />{dai && <path d={`M-50 ${dau} C-54 -${0} -54 ${dau + 60} -44 ${dau + 78} H44 C54 ${dau + 60} 54 ${dau} 50 ${dau}Z`} fill={toc} />}
  <circle cy={dau} r={r} fill="#F2C6A4" /><path d={`M${-r - 3} ${dau + 2} C${-r - 6} ${dau - 66} ${r + 6} ${dau - 66} ${r + 3} ${dau + 2} Q${r - 8} ${dau - 26} ${dai ? 0 : 14} ${dau - 26} Q${-r + 14} ${dau - 24} ${-r - 3} ${dau + 2}Z`} fill={toc} />
  {[-16, 16].map((x) => <g key={x}><ellipse cx={x} cy={dau + 5} rx={4.6} ry={5.6} fill="#292524" /><circle cx={x + 1.6} cy={dau + 3} r={1.6} fill="#fff" /><ellipse cx={x * 1.7} cy={dau + 18} rx={7} ry={4} fill="#F0745F" opacity={0.3} /></g>)}<path d={`M-10 ${dau + 20} q10 9 20 0`} stroke="#8F3F37" strokeWidth={4} fill="none" strokeLinecap="round" />
</g>; };
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), t1 = s(b, 1), t2 = s(b, 2), t3 = s(b, 3), t4 = s(b, 4), mo = muot(f, t2 - 4, t2 + 18, 0, 1), ky = f < t1 - 2 ? "??" : 60, xin = w(b, 3, "cho"), dang = w(b, 3, "nói") + 8, R = Math.min(1, Math.max(0, (f - dang + 4) / 24)), nga = R * R;
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Dat y={DAT0} />
        <Dau0 at={0} size={84} base={<>Tả một người <Acc>bằng đúng cân nặng</Acc></>} steps={[[t2, <>Rồi sao, <Acc c={C.bad}>cao hay thấp?</Acc></>], [t1, <>Cùng <Acc>60 ký</Acc></>]]} />
        {[0, 1].map((i) => { const x = 560 + i * 800; return <React.Fragment key={i}>
          <Khung><g transform={`translate(${x} ${DAT0 - 92})`} opacity={ti(f, t2 - 8)}>{i ? <CaNguoi h={330} b={92} c={SKY} q="#334155" toc="#4A2F27" dai /> : <CaNguoi h={492} b={54} c={C.acc} q="#57504A" toc="#2B2523" />}</g></Khung>
          {/* cân bàn */}
          <Pop at={i * 4} kieu="moc" style={{ left: x - 240, top: DAT0 - 92 }}><svg width={480} height={92} style={{ display: "block", overflow: "visible" }}><rect width={480} height={92} rx={22} fill="#44403C" /><path d="M24 13 H300" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.3} /><rect x={130} y={16} width={220} height={64} rx={12} fill="#D9F99D" /><text x={240} y={66} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.02em", fontVariantNumeric: "tabular-nums" }} fill="#1A2E05">{ky} kg</text></svg></Pop>
          {/* rèm che người đứng cân */}
          <Pop at={2 + i * 4} kieu="cuon" style={{ left: x - 210, top: 232, zIndex: 3 }}><div style={{ width: 420, height: DAT0 - 92 - 232, overflow: "hidden", position: "relative" }}>{[0, 1].map((d) => <svg key={d} width={210} height={DAT0 - 308} style={{ position: "absolute", left: d * 210, top: 0, transform: `scaleX(${1 - 0.9 * mo})`, transformOrigin: d ? "100% 0" : "0 0" }}><rect width={210} height={DAT0 - 308} fill={i ? "#0284C7" : "#8B5CF6"} />{[0, 1, 2].map((j) => <rect key={j} x={16 + j * 70} width={26} height={DAT0 - 308} fill="#1C1008" opacity={0.13} />)}{[0, 1, 2].map((j) => <rect key={j} x={50 + j * 70} width={9} height={DAT0 - 308} fill="#fff" opacity={0.18} />)}</svg>)}<div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", ...TO(230, "#fff"), opacity: 1 - ti(f, t2 - 8, 8) }}>?</div></div><div style={{ position: "absolute", left: -20, top: -6, width: 460, height: 20, borderRadius: 10, background: "#B7793C" }} /></Pop></React.Fragment>; })}
        <Khi tu={t2 + 8}><Khung>{[[560 - 232, 492], [1360 + 232, 330]].map(([x, h], i) => <g key={i} stroke={i ? "#0369A1" : C.acc} strokeWidth={10} strokeLinecap="round"><path d={`M${x} ${DAT0 - 100} V${DAT0 - 92 - h}`} strokeDasharray="22 16" /><path d={`M${x - 26} ${DAT0 - 92 - h} h52`} /></g>)}</Khung></Khi>
        <Chu at={t2 + 10} x={220} y={440} w={220} size={72} c={C.acc}>cao</Chu><Chu at={t2 + 16} x={1700} y={520} w={220} size={72} c="#0369A1">thấp</Chu>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Dau0 at={t3} size={84} base={<>Lần tới cầm <Acc>số trung bình</Acc>…</>} steps={[[xin, <>…nói <Acc>một câu thôi</Acc></>]]} />
        <Dat y={DAT0} />
        <Ng at={t3} x={110} size={430} shirt={C.acc} look="bun" mood="neutral" moc={[[xin, "happy"]]} />
        <Bong at={xin} x={116} y={222} size={50}>Cho tôi xem<br /><Acc>cái dáng!</Acc></Bong>
        <Khung><path d={`M680 ${DAT0 - 4} H1810`} stroke="#8A7661" strokeWidth={8} /><g opacity={ti(f, dang - 12)}><Xep q={Q4} x0={760} v0={50} cw={82} bh={40} day={DAT0 - 6} at={() => t3 - 40} c={(v) => (v < 300 ? SKY : C.acc)} /></g></Khung>
        <div style={{ position: "absolute", left: 640, top: 214, width: 1200, height: DAT0 - 214, overflow: "hidden", zIndex: 3 }}><Len at={t3 + 2} style={{ left: 40, top: 0 }}><div style={{ transform: `translateY(${nga * 660}px)` }}><BienTo w={1130} h={DAT0 - 214} chan={0}><div style={{ ...TO(300), lineHeight: "300px" }}>250k</div><div style={{ ...TO(64, "#57534E") }}>đơn trung bình</div></BienTo></div></Len></div>
        <Chu at={dang + 18} x={1330} y={300} w={440} size={62} c={C.bad}>250k ở đây?<br />Không ai mua!</Chu>
        <Khi tu={dang + 20}><Khung><path d={`M${760 + 4 * 82} ${470} V${DAT0 - 40} M${760 + 4 * 82 - 24} ${DAT0 - 66} L${760 + 4 * 82} ${DAT0 - 36} L${760 + 4 * 82 + 24} ${DAT0 - 66}`} stroke={C.bad} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Khung></Khi>
        <Note top={862}>số minh hoạ · dáng của quán bốn</Note>
      </Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Xếp gạch" },
  "02": { S: B02, tag: "Chuông và lệch" },
  "03": { S: B03, tag: "Đuôi dài, hai bướu" },
  "04": { S: B04, tag: "Làm gì tiếp" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_HINHDANG = LV.total;
export const LongHinhDang = LV.Video;
