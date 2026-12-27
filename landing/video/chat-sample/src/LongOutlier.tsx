import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Title, Swap, Acc, Tag, Strike, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, Note,
} from "./longkit";
import { Icon, Person, Car, nhac } from "./illus";
import { Cay, XeTai } from "./hinh";
import { Bang, Bong, Cot, Dat, Dau, Den, Di, Giay, Lac, Lup, May, Num, Quan, Roi, Thung, ThungRac, Vang } from "./vat";
import { Khi, pha, ti } from "./mem";
import { Go } from "./canh";
import TJ from "../../videos/outlier-rac-hay-mo-vang/timings.json";
import BJ from "../../videos/outlier-rac-hay-mo-vang/beats.json";

/* BẢN DÀI "Outlier: rác hay mỏ vàng" (slug outlier-rac-hay-mo-vang). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ: 76 đơn TB 1,2tr + 1 đơn 200tr → TB ≈ 3,8tr, trung vị ≈ 1tr.
   Beat 04b: vi/dashboards/charts.md (Reference Lines Average/Median), vi/ai-chat/metric-diagnostics.md
   (chế độ Tập Trung Tỷ Trọng), vi/ai-chat/skills-overview.md (/data-quality-profile). */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "outlier-rac-hay-mo-vang");
const J: [string[], string][] = [
  [["một", "phẩy", "hai", "triệu"], "1,2 triệu"],
  [["ba", "phẩy", "tám", "triệu"], "3,8 triệu"],
  [["hai", "trăm", "triệu"], "200 triệu"],
  [["năm", "mươi", "phần", "trăm"], "50%"],
];
J.forEach(([p, t]) => joinPhrase(TM, p, t));

/* ---- 76 đơn nhỏ (triệu đồng) + 1 đơn 200tr ---- */
const VALS = (() => {
  let seed = 11; const r = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  return Array.from({ length: 76 }, () => { const z = (r() + r() + r() - 1.5) * 1.6; return Math.min(4.6, Math.max(0.25, Math.exp(z * 0.55) * 1.0)); }).sort((a, b) => a - b);
})();
const W = 1100, X0 = 0, XMAX = 6;
const xOf = (v: number) => X0 + (v / XMAX) * W;
/** dải chấm: trục 0–6tr, ngắt trục rồi 1 chấm 200tr; meanAt: vị trí đường TB (triệu); showMed */
const Strip: React.FC<{ outlier: boolean; mean?: number; med?: boolean; flag?: boolean; dim?: boolean }> = ({ outlier, mean, med, flag, dim }) => {
  const rows: number[] = [];
  return (
    <svg width={W + 300} height={360} style={{ overflow: "visible" }}>
      <line x1={0} y1={260} x2={W} y2={260} stroke="#A8A29E" strokeWidth={3} />
      {[0, 1, 2, 3, 4, 5, 6].map((t) => <g key={t}><line x1={xOf(t)} y1={260} x2={xOf(t)} y2={270} stroke="#A8A29E" strokeWidth={2} /><text x={xOf(t)} y={300} textAnchor="middle" style={{ font: `500 22px ${FONT}` }} fill={C.ink3}>{t}tr</text></g>)}
      {VALS.map((v, i) => {
        const bin = Math.round(v * 8); rows[bin] = (rows[bin] || 0) + 1;
        return <circle key={i} cx={xOf(bin / 8)} cy={250 - (rows[bin] - 1) * 14} r={6} fill={SKY} opacity={dim ? 0.35 : 0.85} />;
      })}
      <text x={W + 40} y={268} style={{ font: `700 30px ${FONT}` }} fill="#A8A29E">//</text>
      {outlier && <g>
        <circle cx={W + 200} cy={248} r={18} fill={flag ? AMBER : C.bad} />
        {flag && <circle cx={W + 200} cy={248} r={30} fill="none" stroke={AMBER} strokeWidth={4} strokeDasharray="6 6" />}
        <text x={W + 200} y={300} textAnchor="middle" style={{ font: `800 26px ${FONT}` }} fill={flag ? "#B45309" : C.bad}>200tr</text>
      </g>}
      {mean !== undefined && <g>
        <line x1={xOf(mean)} y1={20} x2={xOf(mean)} y2={260} stroke={C.bad} strokeWidth={4} strokeDasharray="10 8" />
        <text x={xOf(mean) + 10} y={40} style={{ font: `700 24px ${FONT}` }} fill={C.bad}>TB {String(mean.toFixed(1)).replace(".", ",")}tr</text>
      </g>}
      {med && <g>
        <line x1={xOf(1.0)} y1={30} x2={xOf(1.0)} y2={260} stroke={EMERALD} strokeWidth={4} />
        <text x={xOf(1.0) - 10} y={22} textAnchor="end" style={{ font: `700 24px ${FONT}` }} fill={EMERALD}>trung vị 1,0tr</text>
      </g>}
    </svg>
  );
};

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
/** cục tẩy */
const Tay: React.FC<{ size?: number }> = ({ size = 260 }) => <svg width={size} height={size * 0.6} viewBox="0 0 260 156" style={{ overflow: "visible" }}><path d="M34 40 L200 10 Q216 8 220 24 L236 104 Q238 120 222 124 L58 152 Q42 154 38 138 L22 58 Q20 44 34 40Z" fill="#F472B6" /><path d="M112 26 L200 10 Q216 8 220 24 L236 104 Q238 120 222 124 L136 139Z" fill="#0284C7" /><path d="M31 104 L232 68 L236 104 Q238 120 222 124 L58 152 Q42 154 38 138Z" fill="#1C1008" opacity={0.14} /><path d="M46 52 L196 25" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.45} /></svg>;
/* 76 đơn nhỏ, trung bình đúng 1,2 triệu, trung vị 1,0; thêm 1 đơn 200 triệu → trung bình 3,8 (291,2 / 77). [giá trị, số đơn] */
const DON: [number, number][] = [[0.4, 3], [0.6, 5], [0.8, 11], [1.0, 20], [1.2, 12], [1.4, 7], [1.6, 5], [1.8, 4], [2.0, 5], [2.2, 4]];
const so1 = (v: number) => v.toFixed(1).replace(".", ",");

/* ---------- 00. Một đơn 200 triệu nằm chình ình ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame();
  const len = muot(f, w(b, 1, "vọt"), w(b, 1, "3,8") + 4, 0, 1), cuon = muot(f, s(b, 3), s(b, 3) + 26, 0, 1), roi = w(b, 3, "một"), tay = muot(f, w(b, 4, "xoá"), w(b, 4, "xoá") + 40, 0, 1), ve = muot(f, w(b, 4, "cho"), w(b, 4, "mức"), 0, 1);
  const rung = f > roi + 13 && f < roi + 34 ? Math.abs(Math.sin((f - roi - 13) / 3)) * 16 * (1 - (f - roi - 13) / 21) : 0, dayT = 596;
  const nga = f < w(b, 7, "rác") ? 0 : f < w(b, 7, "vàng") ? -9 * swing(f, w(b, 7, "rác"), 7, 70) : f < s(b, 8) ? -9 + 18 * swing(f, w(b, 7, "vàng"), 7, 70) : 9 * muot(f, s(b, 8), s(b, 8) + 14, 1, 0);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} kieu="cuon" style={{ left: 110, top: 112 }}><AppWindow title="Báo cáo tháng" plain style={{ width: 1180, height: 728 }}><div style={{ position: "relative", height: 674, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1180, transform: `translateY(${-674 * cuon}px)` }}>
          <div style={{ position: "absolute", left: 60, top: 60, font: `700 46px/1.25 ${FONT}`, color: C.ink2 }}>Giá trị trung bình<br />mỗi đơn</div>
          <div style={{ position: "absolute", left: 60, top: 230, ...chu(210, pha(f, w(b, 1, "vọt"), C.ink, C.acc)) }}>{so1(1.2 + 2.6 * len)}</div><div style={{ position: "absolute", left: 66, top: 460, ...chu(84, C.ink2) }}>triệu</div>
          <Dat y={600} x={600} w={520} /><Cot at={6} x={640} day={600} w={190} h={1.2 * 125} c="#C4B5FD" ten="tháng trước" /><Pop at={s(b, 1)} style={{ left: 640, width: 190, top: 600 - 150 - 84, textAlign: "center", ...chu(64) }}>1,2</Pop><div style={{ position: "absolute", left: 890, top: 600 - 3.8 * 125, width: 190, height: 3.8 * 125, background: C.acc, borderRadius: "14px 14px 0 0", transform: `scaleY(${(1.2 + 2.6 * len) / 3.8 * muot(f, 10, 24, 0, 1)})`, transformOrigin: "50% 100%" }} /><div style={{ position: "absolute", left: 840, width: 290, top: 614, textAlign: "center", font: `700 38px ${FONT}`, color: C.ink2 }}>tháng này</div>
          <div style={{ position: "absolute", left: 0, top: 674, width: 1180, height: 674 }}>
            <Dat y={dayT} x={40} w={1100} />
            {Array.from({ length: 76 }, (_, i) => { const tr = i < 38, k = tr ? i : i - 38, c = k % 8, h = Math.floor(k / 8), x = (tr ? 30 : 812) + c * 42; return <div key={i} style={{ position: "absolute", left: x, top: dayT - 26 - h * 29, transform: `translateY(${-rung * (0.6 + (i % 5) * 0.18)}px)` }}><Thung size={32} c={["#D9A066", "#C98F52", "#E3B27C"][i % 3]} /></div>; })}
            <Roi at={roi} x={384} y={dayT - 413 * 0.8 + 5} cao={420}><div style={{ position: "relative" }}><div style={{ opacity: 1 - 0.9 * tay }}><Thung size={413} c="#EA9A3E" nhan={<>200<br />triệu</>} /></div><div style={{ position: "absolute", left: 6, right: 6, top: 54, bottom: 4, border: "7px dashed #A8A29E", borderRadius: 16, opacity: tay }} /></div></Roi>
            {f >= w(b, 4, "xoá") - 8 && <O x={0} y={0} z={6} o={muot(f, w(b, 4, "xoá") - 8, w(b, 4, "xoá"), 0, 1) * muot(tay, 0.93, 1, 1, 0)} t={`translate(${430 + Math.sin(tay * 24) * 130}px, ${270 + tay * 220}px)`}><Tay size={250} /></O>}
            <Pop at={roi + 14} style={{ left: 0, width: 1180, top: 40, textAlign: "center", ...chu(72) }}><Swap at={roi + 14} base={<>vài chục đơn lẻ, <Acc c="#B45309">một đơn khổng lồ</Acc></>} steps={[[w(b, 4, "cho"), <>trung bình: <Acc c={C.ok}>{so1(3.8 - 2.6 * ve)} triệu</Acc></>]]} /></Pop>
            <div style={{ position: "absolute", left: 40, top: 626, font: `500 26px ${FONT}`, color: "#8A837D" }}>số minh hoạ · thùng to nhỏ đúng theo giá trị đơn</div>
          </div>
        </div></div></AppWindow></Pop>
        <Nguoi at={6} x={1370} y={420} size={420} shirt={SKY} look="glasses" doi={[[s(b, 2), "happy"], [roi + 8, "worried"], [s(b, 4), "neutral"]]} />
        <Khi den={s(b, 3) + 8}><Bong at={s(b, 2)} x={1370} y={250} size={58} c={SKY}>Đẹp quá!</Bong></Khi>
        <Bong at={w(b, 4, "xoá") - 6} x={1330} y={250} size={56} c={SKY}>Xoá cho rồi!</Bong>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Title at={s(b, 5)} top={118} size={78}><Swap at={s(b, 5)} base={<>Có khi vừa xoá <Acc c={C.bad}>khách quý nhất</Acc></>} steps={[[s(b, 6), <>Có khi vừa bỏ lọt <Acc c={C.bad}>một vụ gian lận</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} />
        <O x={0} y={0} t={`translate(440px, ${310 - nay(f, w(b, 5, "xoá"), 16) * 640}px) rotate(${-10 * nay(f, w(b, 5, "xoá"), 16)}deg)`} o={muot(f, w(b, 5, "xoá") - 1, w(b, 5, "xoá") + 4, 0, 1)}><Person size={330} shirt="#B45309" tie look="short" mood="worried" /></O>
        <O x={400} y={404} z={2}><ThungRac size={390} mo={2.5} /></O>
        <Bong at={w(b, 5, "khách")} x={680} y={270} size={58} c="#B45309">Ơ, khách 200 triệu mà!</Bong>
        <Di a={w(b, 6, "một")} b={w(b, 6, "một") + 40} x0={1960} y0={426} x1={1190} y1={426} an><div style={{ position: "relative", width: 410, transform: `translateY(${-Math.abs(Math.sin(f / 5)) * 12 * muot(f, w(b, 6, "một") + 30, w(b, 6, "một") + 44, 1, 0)}px)` }}><Person size={410} shirt="#44403C" look="short" mood="neutral" /><div style={{ position: "absolute", left: 101, top: 56 }}><Icon name="mask" size={208} color="#57534E" /></div><div style={{ position: "absolute", left: 300, top: 250 }}><Icon name="money" size={180} /></div></div></Di>
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={118} size={86}><Swap at={s(b, 7)} base={<>Nó là <Acc c="#64748B">rác</Acc> hay là <Acc c="#B45309">vàng</Acc>?</>} steps={[[s(b, 8), <>Việc của bạn: <Acc>hỏi</Acc>, đừng xoá</>]]} /></Title>
        <Dat y={820} x={110} w={1700} />
        <Pop at={s(b, 7) + 4} kieu="moc" style={{ left: 170, top: 440 }}><ThungRac size={330} mo={muot(f, w(b, 7, "rác") - 4, w(b, 7, "rác") + 10, 0, 1) * muot(f, s(b, 8), s(b, 8) + 12, 1, 0)} /></Pop>
        <Pop at={s(b, 7) + 8} kieu="moc" style={{ left: 1380, top: 498 }}><Vang size={400} /></Pop>
        <O x={735} y={466} t={`rotate(${nga}deg)`} g="50% 100%"><Pop at={s(b, 7)} kieu="roi" style={{ position: "relative" }}><Thung size={450} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Pop></O>
        <Di a={w(b, 8, "hỏi") - 6} b={w(b, 8, "hỏi") + 22} x0={1240} y0={210} x1={740} y1={420} cong={60} an z={6}><Lup size={560} /></Di>
      </Phase>
    </>
  );
};

/* ---------- 01. Xoá đi cho mượt = vặn to nhạc ---------- */
const DIEM = [0.42, 0.5, 0.45, 0.52, 0.48, 0.55, 0.5, 0.47, 0.54, 0.51, 0.57, 0.55];
const NapXe: React.FC<{ mo: number; w: number }> = ({ mo, w: W }) => <svg viewBox="0 0 360 190" width={W} height={(W * 190) / 360} style={{ overflow: "visible", position: "absolute", left: 0, top: 0 }}><g opacity={Math.min(1, mo * 6)}><path d="M268 87 L322 95 L332 108 L262 110Z" fill="#292524" /><rect x={276} y={84} width={22} height={19} rx={3} fill="#94A3B8" /><rect x={300} y={90} width={17} height={14} rx={3} fill="#DC2626" /><path d="M280 88 h14 M280 93 h14" stroke="#64748B" strokeWidth={2.4} /></g><g transform={`rotate(${-52 * mo} 268 88)`}><path d="M264 86.6 Q306 89 331 104 L327 107.4 Q300 95 266 93Z" fill="#0284C7" /><path d="M268 87.6 Q304 90 326 102" fill="none" stroke="#fff" strokeWidth={2} opacity={0.5} /></g></svg>;
const Loa: React.FC<{ to: number }> = ({ to }) => { const f = useCurrentFrame(); return <div style={{ position: "relative", width: 560, height: 260, background: "#44403C", borderRadius: 34, boxShadow: "inset 0 -20px 0 rgba(0,0,0,.3), inset 0 8px 0 rgba(255,255,255,.12)" }}><div style={{ position: "absolute", left: 30, top: 34 }}><Num size={180} goc={-120 + 240 * to} c={ROSE} /></div><div style={{ position: "absolute", left: 246, top: 46, width: 280, height: 150, background: "#1C1917", borderRadius: 16, display: "flex", alignItems: "flex-end", gap: 8, padding: "0 16px 14px", boxSizing: "border-box" }}>{Array.from({ length: 9 }, (_, i) => <div key={i} style={{ flex: 1, height: (0.12 + 0.88 * to * (0.55 + 0.45 * Math.sin(f / 3.4 + i * 1.7))) * 120, background: i > 6 ? ROSE : i > 4 ? AMBER : EMERALD, borderRadius: 4 }} />)}</div></div>; };
const Phong: React.FC<{ size?: number; mo?: number; c?: string; toi?: string; chu?: string }> = ({ size = 180, mo = 0, c = "#D6D3D1", toi = "#BDB7B1", chu: t }) => <svg width={size} height={size * 0.7} viewBox="0 0 200 140" style={{ overflow: "visible", display: "block" }}><path d={`M6 20 L100 ${84 - 146 * mo} L194 20Z`} fill={toi} opacity={mo > 0.5 ? 1 : 0} /><rect x={6} y={18} width={188} height={118} rx={10} fill={toi} />{mo > 0.02 && <g transform={`translate(0 ${-88 * mo})`}><rect x={22} y={24} width={156} height={106} rx={6} fill="#fff" /><text x={100} y={74} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }} fill="#B45309">{t}</text></g>}<path d="M6 28 L88 92 Q100 100 112 92 L194 28 V126 a10 10 0 0 1 -10 10 H16 a10 10 0 0 1 -10 -10Z" fill={c} /><path d="M6 132 L76 82 M194 132 L124 82" stroke="#1C1008" strokeWidth={4} opacity={0.12} />{mo < 0.5 && <path d={`M10 20 H190 L112 ${82 - 120 * mo} Q100 ${92 - 130 * mo} 88 ${82 - 120 * mo}Z`} fill={c} stroke={toi} strokeWidth={4} strokeLinejoin="round" />}</svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const gai = muot(f, s(b, 0, 0.7), s(b, 0, 1.5), 1, 0), sx = (i: number) => 60 + i * 100, sy = (v: number) => 430 - v * 380;
  const V = DIEM.map((v, i) => (i === 7 ? v + (1.02 - v) * gai : v)), d = V.map((v, i) => (i ? `C${sx(i) - 50} ${sy(V[i - 1])} ${sx(i) - 50} ${sy(v)} ${sx(i)} ${sy(v)}` : `M${sx(0)} ${sy(v)}`)).join("");
  const dung = w(b, 4, "mở"), lan = f < dung ? f * 14 : dung * 14 + (1 - Math.pow(1 - Math.min(1, (f - dung) / 30), 2)) * 14 * 15, mo = f < s(b, 5) ? swing(f, dung + 22, 9, 90) * 1 : muot(f, s(b, 5), s(b, 5) + 14, 1, 0), nhac = f < dung ? muot(f, w(b, 4, "vặn"), w(b, 4, "vặn") + 24, 0.12, 0.95) : f < s(b, 5) ? muot(f, dung, dung + 14, 0.95, 0.05) : muot(f, w(b, 5, "vặn") - 6, w(b, 5, "vặn") + 14, 0.05, 1);
  const on = f < dung ? muot(f, w(b, 4, "vặn"), w(b, 4, "vặn") + 20, 1, 0.12) : f < s(b, 5) ? muot(f, dung, dung + 14, 0.12, 1) : muot(f, w(b, 5, "vặn"), w(b, 5, "vặn") + 14, 1, 0.12), LX = 1400;
  const mt = muot(f, s(b, 8), s(b, 8) + 24, 0, 1), mp = swing(f, w(b, 8, "mang") - 4, 11, 90), hu = s(b, 6), phe = Math.max(0, f - hu - 4), dap = Math.abs(Math.sin(f / 4.2)) * ti(f, w(b, 5, "vặn"), 14), cx = 1450 + 300 * (1 - Math.exp(-phe / 13)), nga = muot(f, hu + 30, hu + 42, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <O x={520} y={112}><div style={{ width: 1290, height: 560, background: "#fff", border: "14px solid #57534E", borderRadius: 20, boxSizing: "border-box", position: "relative", overflow: "hidden" }}><svg width={1262} height={532}><path d={`${d} L${sx(11)} 480 L${sx(0)} 480Z`} fill={C.accSoft} /><path d="M60 480 H1200" stroke="#D6D3D1" strokeWidth={5} /><path d={d} fill="none" stroke={C.acc} strokeWidth={13} strokeLinecap="round" />{gai > 0.02 && <circle cx={sx(7)} cy={sy(V[7])} r={26} fill={AMBER} />}</svg></div></O>
        <O x={532} y={660}><div style={{ width: 22, height: 164, background: "#57534E" }} /></O><O x={1776} y={660}><div style={{ width: 22, height: 164, background: "#57534E" }} /></O><Dat y={822} x={110} w={1700} />
        <Nguoi at={0} x={110} y={420} size={400} shirt={EMERALD} look="short" tie raise mood="happy" doi={[[s(b, 2), "blank"]]} />
        {(["bảng gọn", "đường mượt", "slide đẹp"] as const).map((t, i) => <Pop key={t} at={w(b, 1, ["bảng", "đường", "slide"][i])} style={{ left: 580 + i * 405, top: 706 }}><div style={{ display: "flex", alignItems: "center", gap: 16, opacity: muot(f, s(b, 2) - 12, s(b, 2) - 2, 1, 0), background: "#FAFAF9", paddingRight: 14, ...chu(56) }}><Tich size={74} />{t}</div></Pop>)}
        <Roi at={s(b, 2)} x={640} y={736} cao={500} d={15} z={6}><svg width={86} height={86} viewBox="0 0 86 86"><circle cx={43} cy={43} r={41} fill={AMBER} /><path d="M43 2 A41 41 0 0 1 43 84 A56 56 0 0 0 43 2Z" fill="#1C1008" opacity={0.16} /><text x={43} y={62} textAnchor="middle" style={{ font: `800 54px ${DISPLAY}` }} fill="#fff" opacity={muot(f, w(b, 2, "trước"), w(b, 2, "trước") + 10, 0, 1)}>?</text></svg></Roi>
        <Pop at={w(b, 2, "quyết")} style={{ left: 760, top: 712, background: "#FAFAF9", padding: "8px 20px", zIndex: 5, ...chu(64) }}><Swap at={w(b, 2, "quyết")} base={<>Giữ hay bỏ: <Acc>một quyết định</Acc></>} steps={[[w(b, 2, "trước"), <>Bỏ rồi, <Acc c={C.bad}>mà chưa hiểu nó là gì</Acc></>]]} /></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 7) - 2}>
        <div style={{ position: "absolute", left: 0, top: 770, width: 1920, height: 74, background: "#78716C", overflow: "hidden" }}>{Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, top: 32, width: 110, height: 11, borderRadius: 6, background: "#FAFAF9", transform: `translateX(${((((i * 180 - lan) % 2160) + 2160) % 2160) - 180}px)` }} />)}</div>
        {[0, 1, 2, 3].map((i) => <O key={i} x={0} y={0} t={`translate(${((((i * 620 - lan) % 2480) + 2480) % 2480) - 300}px, ${770 - 260 - (i % 2) * 50}px)`}><Cay h={264 + (i % 2) * 50} loai={i % 3} /></O>)}
        <O x={700} y={294} t={`translateY(${Math.sin(f * 1.1) * 3 * on}px)`}><div style={{ position: "relative" }}><Car w={1000} color={SKY} lan={lan} />
          {/* tài xế ngồi sau kính trước, nghe "cạch" thì lo, nhạc to thì gật gù */}
          <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 528, clipPath: "path('M520 134 Q572 134 608 142 Q653 153 721 238 H520Z')" }}><div style={{ position: "absolute", left: 494, top: 108 + dap * 13, transform: `rotate(${Math.sin(f / 4.2) * 9 * ti(f, w(b, 5, "vặn"), 14)}deg)`, transformOrigin: "50% 90%" }}><PersonD size={222} shirt="#F59E0B" look="short" mood="worried" doi={[[w(b, 4, "vặn") + 10, "neutral"], [dung, "worried"], [w(b, 5, "vặn"), "happy"]]} /></div></div>
          <NapXe mo={mo} w={1000} /></div></O>
        {/* xe vẫn hư: khói đen xì ra từ nắp ca pô, nắp mâm văng lăn đi; nhạc thì cứ xập xình */}
        {f >= hu - 6 && <>
          <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, overflow: "visible", opacity: ti(f, hu - 6, 8) }}>
            {[[ROSE, -20], [AMBER, 8], [C.acc, 36]].map(([c, g], n) => <path key={n} d="M1720 262 L1575 860 H1865Z" fill={c as string} opacity={0.13 + 0.07 * Math.sin(f / 5 + n * 2)} transform={`rotate(${(g as number) + 16 + Math.sin(f / 9 + n) * 13} 1720 252)`} />)}
            {Array.from({ length: 9 }, (_, n) => { const k = (((f - hu + 6) / 34 - n / 9) % 1 + 1) % 1, song = f - hu + 6 > n * 3.8; return song && <circle key={n} cx={1530 + Math.sin(n * 2.3) * 34 + Math.sin(k * 5 + n) * 24} cy={536 - k * 236} r={18 + k * 52} fill={n % 2 ? "#57534E" : "#78716C"} opacity={0.72 * Math.min(1, k * 6) * (1 - k)} />; })}
            <g transform={`translate(${cx} ${739 + nga * 32}) scale(1 ${1 - 0.72 * nga}) rotate(${(cx - 1450) / 47 * 57.3})`} opacity={ti(f, hu + 2, 3)}><circle r={47} fill="#CBD5E1" /><circle r={38} fill="#94A3B8" />{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0 V-42" stroke="#E2E8F0" strokeWidth={13} transform={`rotate(${a})`} />)}<circle r={12} fill="#475569" /></g>
          </svg>
          <Di a={hu - 6} b={hu + 8} x0={1620} y0={-220} x1={1620} y1={96} an z={5}><svg width={200} height={260} viewBox="0 0 200 260" style={{ display: "block", overflow: "visible" }}><path d="M100 -300 V66" stroke="#57534E" strokeWidth={7} /><rect x={84} y={54} width={32} height={20} rx={5} fill="#57534E" /><clipPath id="cauDisco"><circle cx={100} cy={156} r={86} /></clipPath><g clipPath="url(#cauDisco)"><rect x={14} y={70} width={172} height={172} fill="#94A3B8" />{Array.from({ length: 48 }, (_, n) => { const o = (((n % 8) * 24 + f * 1.6) % 192) - 6, h = Math.floor(n / 8); return <rect key={n} x={o + 4} y={74 + h * 29} width={20} height={25} rx={3} fill={["#E2E8F0", "#CBD5E1", ROSE, "#F1F5F9", AMBER, "#CBD5E1", "#A78BFA"][(n * 5 + h) % 7]} opacity={0.9} />; })}<path d="M100 70 A86 86 0 0 1 100 242 A130 130 0 0 0 100 70Z" fill="#1C1008" opacity={0.18} /></g></svg></Di>
        </>}
        {[0, 1, 2].map((i) => { const t = ((f + i * 9) % 27) / 27; return <O key={i} x={LX + 60 + i * 80} y={430 - t * 150} o={(1 - t) * Math.min(1, t * 5) * on * (1 - ti(f, hu - 6))} z={4}><div style={chu(66 + i * 6, C.bad, { transform: `rotate(${-14 + i * 14}deg)` })}>cạch!</div></O>; })}
        {f >= w(b, 4, "vặn") - 20 && [0, 1, 2, 3, 4].map((i) => { const t = ((f + i * 11) % 55) / 55; return <O key={i} x={640 + t * 560} y={330 - Math.sin(t * 7 + i) * 50 - i * 24} o={Math.min(1, t * 6) * (1 - t) * muot(nhac, 0.2, 0.8, 0, 1)}><svg width={90} height={110} viewBox="0 0 90 110"><path d="M30 90 V16 L80 6 V78" fill="none" stroke={i % 2 ? ROSE : C.acc} strokeWidth={10} /><ellipse cx={19} cy={91} rx={17} ry={13} fill={i % 2 ? ROSE : C.acc} /><ellipse cx={69} cy={79} rx={17} ry={13} fill={i % 2 ? ROSE : C.acc} /></svg></O>; })}
        <Di a={w(b, 4, "vặn") - 22} b={w(b, 4, "vặn") - 2} x0={110} y0={-330} x1={110} y1={128} an><div style={{ transform: `translateY(${-dap * 10 * ti(f, hu - 4)}px) rotate(${Math.sin(f / 4.2) * 1.6 * ti(f, hu - 4)}deg)` }}><Loa to={nhac} /></div></Di>
        <Pop at={dung + 26} kieu="roi" style={{ left: 1625, top: 440, zIndex: 5 }}><div style={{ opacity: muot(f, s(b, 5) - 4, s(b, 5) + 6, 1, 0), transform: `rotate(${Math.sin(f / 5) * 12}deg)` }}><Icon name="wrench" size={210} /></div></Pop>
        <Pop at={s(b, 5)} style={{ left: 720, top: 128, ...chu(78) }}><Swap at={s(b, 5)} base={<>Xoá khi <Acc c={C.bad}>chưa điều tra</Acc></>} steps={[[w(b, 5, "là"), <>= <Acc c={C.bad}>vặn to nhạc</Acc></>]]} /></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={118} size={78}><Swap at={s(b, 7)} base={<>Phần lớn chỉ nói <Acc c="#57534E">điều đã biết</Acc></>} steps={[[s(b, 8), <>Cái lệch ra mới mang <Acc c="#B45309">tin mới</Acc></>]]} /></Title>
        {Array.from({ length: 24 }, (_, i) => i === 11 ? null : <Pop key={i} at={s(b, 7) + (i % 8) * 2 + Math.floor(i / 8) * 3} kieu="xoay" style={{ left: 130 + (i % 8) * 212, top: 260 + Math.floor(i / 8) * 196 }}><div style={{ opacity: 1 - 0.65 * mt }}><Phong size={180} /></div></Pop>)}
        <Pop at={s(b, 7) + 9} kieu="xoay" style={{ left: 766, top: 456, zIndex: 5 }}><div style={{ transform: `translate(${104 * mt}px, ${130 * mt}px) scale(${1 + 1.7 * mt})` }}><Phong size={180} mo={Math.min(1, Math.max(0, mp))} c="#F59E0B" toi="#D97706" chu="tin mới" /></div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Hai nhóm: rác và tín hiệu ---------- */
const Bi: React.FC<{ c: string; r?: number }> = ({ c, r = 30 }) => <svg width={r * 2} height={r * 2} viewBox="0 0 60 60" style={{ display: "block" }}><circle cx={30} cy={30} r={29} fill={c} /><path d="M30 1 A29 29 0 0 1 30 59 A40 40 0 0 0 30 1Z" fill="#1C1008" opacity={0.16} /><circle cx={20} cy={19} r={7} fill="#fff" opacity={0.5} /></svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), vao = s(b, 5), ten = s(b, 3), nha = s(b, 4);
  const bay = (i: number) => muot(f, vao + i * 5, vao + i * 5 + 20, 0, 1);
  const cho = 1 - ti(f, ten - 9, 8), ro = ti(f, ten - 3, 8);
  /* lúc bị vứt: thùng "test test" bay từ chỗ đang đứng, ba món kia phóng vào từ mép trái */
  const Vat = ({ i, x, y, rong, cao, children }: { i: number; x: number; y: number; rong: number; cao: number; children: React.ReactNode }) => { const k = bay(i); return <O x={0} y={0} z={3} t={`translate(${x + (1575 - rong / 2 - x) * k}px, ${y + (520 - cao / 2 - y) * k - Math.sin(k * Math.PI) * (i ? 190 : 60)}px) rotate(${k * 60}deg) scale(${1 - 0.62 * k})`} g="50% 50%" o={muot(k, 0.86, 1, 1, 0)}>{children}</O>; };
  const hp = f - w(b, 10, "đặt"), hn = Math.floor(hp / 24), huy = hp < 24 ? 0 : hn % 2 ? muot(hp % 24, 0, 8, 0, 1) : muot(hp % 24, 0, 8, 1, 0), song = (f - s(b, 11)) / 26;
  const tach = muot(f, w(b, 14, "nhóm"), w(b, 14, "nhóm") + 22, 0, 1), tach2 = muot(f, w(b, 14, "hai"), w(b, 14, "hai") + 22, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <svg width={1920} height={860} style={{ position: "absolute" }}><path d="M820 130 H1100 L1010 250 H910Z" fill="#A8A29E" /><path d="M1010 130 H1100 L1010 250 H980Z" fill="#1C1008" opacity={0.15} /><path d="M960 330 L470 520 M960 330 L1450 520" stroke="#A8A29E" strokeWidth={30} strokeLinecap="round" /><path d="M960 262 L996 330 H924Z" fill="#57534E" /></svg>
        {Array.from({ length: 7 }, (_, i) => { const a = 8 + i * 13, sai = i === 5, trai = i % 2 === 0, k1 = muot(f, a, a + 16, 0, 1), k2 = muot(f, a + 14, a + 34, 0, 1), rr = f < a + 34 ? 0 : 1 - nay(f, a + 34, 9), sg = trai !== sai ? -1 : 1, x = 930 + sg * 490 * k2, y = 100 + 160 * k1 + 180 * k2 + rr * (270 - Math.floor(i / 4) * 58) ; return f < a ? null : <O key={i} x={0} y={0} t={`translate(${x + (rr > 0 ? (((i >> 1) % 3) - 1) * 62 : 0) * rr}px, ${y}px)`}><Bi c={trai ? "#94A3B8" : AMBER} /></O>; })}
        {[[250, "do lỗi", "#64748B"], [1230, "có thật", "#B45309"]].map(([x, t, c], i) => <O key={t as string} x={x as number} y={600}><div style={{ width: 440, height: 210, border: `14px solid ${c}`, borderTop: 0, borderRadius: "0 0 40px 40px", boxSizing: "border-box" }} /><Pop at={8 + i * 6} style={{ left: 0, width: 440, top: -285, textAlign: "center", ...chu(84, c as string) }}>{t}</Pop></O>)}
        <Dau at={w(b, 0, "nhầm") + 30} x={690} y={640} size={92} goc={-7}>nhầm nhóm</Dau>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 7) - 2}>
        <Title at={s(b, 1)} top={114} size={84}><Swap at={s(b, 1)} base={<>Nhóm một: <Acc c="#475569">do lỗi</Acc></>} steps={[[w(b, 6, "ghi"), <>Và <Acc>ghi lại lý do</Acc></>], [s(b, 6), <>Sửa được thì sửa, không thì bỏ</>], [vao, <>Đây là <Acc c="#475569">rác</Acc></>]]} /></Title>
        <Dat y={826} x={110} w={1700} />
        <Pop at={s(b, 1)} kieu="moc" style={{ left: 1400, top: 420 }}><ThungRac size={350} mo={muot(f, vao - 8, vao + 6, 0, 1) * muot(f, vao + 38, vao + 50, 1, 0)} /></Pop>
        {f < ten && <div style={{ position: "absolute", inset: 0, opacity: cho }}>
          <Pop at={s(b, 2)} kieu="roi" style={{ left: 110, top: 300 }}><Giay w={470} h={330}><div style={{ font: `700 38px ${FONT}`, color: C.ink2 }}>giá trị đơn</div><div style={{ marginTop: 34, ...chu(63), letterSpacing: "-.045em" }}>200.000<span style={{ color: C.bad, opacity: muot(f, w(b, 2, "ba") - 2, w(b, 2, "ba") + 8, 0, 1) }}>.000</span></div></Giay></Pop>
          <Pop at={w(b, 2, "đơn")} kieu="roi" style={{ left: 660, top: 270 }}><div style={{ position: "relative", width: 330, height: 390 }}><O x={0} y={0} t={`translate(${78 * muot(f, w(b, 2, "trùng"), w(b, 2, "trùng") + 12, 0, 1)}px, ${54 * muot(f, w(b, 2, "trùng"), w(b, 2, "trùng") + 12, 0, 1)}px)`}><Icon name="receipt" size={330} /></O><O x={0} y={0}><Icon name="receipt" size={330} /></O></div></Pop>
          <Pop at={w(b, 2, "thử") - 6} kieu="roi" style={{ left: 1050, top: 330 }}><Icon name="laptop" size={360} /></Pop>
          {([["gõ thừa ba số 0", 110, 470, "gõ"], ["xuất trùng", 640, 400, "trùng"], ["đơn thử", 1050, 360, "thử"]] as const).map(([t, x, W, k]) => <Pop key={t} at={w(b, 2, k) + 5} style={{ left: x, width: W, top: 690, textAlign: "center", ...chu(50, C.ink2) }}>{t}</Pop>)}
        </div>}
        {/* anh giao hàng cầm đơn thử đi giao thật: gọi hoài không ai bắt máy */}
        {f >= ten - 4 && f < s(b, 6) + 8 && <>
          <O x={130} y={386} o={ro * (1 - ti(f, vao - 4, 8))}><div style={{ position: "relative" }}><PersonD size={440} shirt="#F97316" look="short" mood="happy" goi={nhac(f, nha + 4, vao - 2)} doi={[[ten + 18, "neutral"], [nha + 2, "blank"], [nha + 26, "worried"]]} /><svg width={440} height={440} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M31.6 27 C31 6 69 6 68.4 27 Q50 21.4 31.6 27Z" fill="#EA580C" /><path d="M58 11.8 C66 14.6 68.8 20 68.4 27 Q64 25.2 59.6 24.4 Q62 17 58 11.8Z" fill="#1C1008" opacity={0.16} /><path d="M30.6 27.6 Q50 19.6 69.4 27.6 Q71 30.4 67.6 30.2 Q50 24.6 32.4 30.2 Q29 30.4 30.6 27.6Z" fill="#9A3412" /></svg></div></O>
          <Vat i={0} x={640} y={346} rong={600} cao={480}><Pop at={ten - 3} kieu="moc" style={{ position: "relative" }}><div style={{ position: "relative" }}><Thung size={600} /><div style={{ position: "absolute", left: 66, top: 142, width: 468, height: 268, boxSizing: "border-box", background: "#fff", borderRadius: 12, padding: "16px 28px", boxShadow: "0 6px 0 rgba(28,16,8,.14)" }}><div style={{ font: `700 40px/1.2 ${FONT}`, color: C.ink2 }}>Khách</div><div style={chu(76)}><Go at={w(b, 3, "test") - 2} toi={w(b, 3, "test") + 16}>test test</Go></div><div style={{ borderTop: "4px dashed #D6D3D1", marginTop: 14, paddingTop: 8, display: "flex", alignItems: "baseline", justifyContent: "space-between" }}><span style={{ font: `700 40px ${FONT}`, color: C.ink2 }}>Số nhà</span><span style={chu(82, C.bad)}><Go at={w(b, 4, "một") - 2} toi={w(b, 4, "ba") + 6}>123</Go></span></div></div></div></Pop></Vat>
        </>}
        <Vat i={1} x={-520} y={420} rong={470} cao={330}><Giay w={470} h={330}><div style={{ font: `700 38px ${FONT}`, color: C.ink2 }}>giá trị đơn</div><div style={{ marginTop: 34, ...chu(63), letterSpacing: "-.045em" }}>200.000<span style={{ color: C.bad }}>.000</span></div></Giay></Vat>
        <Vat i={2} x={-420} y={380} rong={330} cao={330}><Icon name="receipt" size={330} /></Vat>
        <Vat i={3} x={-440} y={440} rong={360} cao={330}><Icon name="laptop" size={360} /></Vat>
        <Pop at={s(b, 6) + 5} kieu="cuon" style={{ left: 150, top: 262 }}><Giay w={1130} h={530}><div style={{ marginTop: -50, ...chu(56, C.acc) }}>Sổ xử lý</div>{([["thừa ba số 0", "sửa lại", "sửa"], ["đơn trùng", "bỏ", "bỏ"], ["đơn thử", "bỏ", "ghi"]] as const).map(([t, r, k], i) => <Pop key={t} at={i === 1 ? w(b, 6, "không") + 8 : i ? w(b, 6, k) : w(b, 6, k) + 10} style={{ position: "relative", display: "flex", alignItems: "center", gap: 24, borderTop: "4px solid #E7E5E4", height: 124, ...chu(60) }}><Tich size={74} /><span style={{ width: 500 }}>{t}</span><span style={{ color: i ? C.bad : C.ok }}>{r}</span></Pop>)}</Giay></Pop>
      </Phase>
      <Phase from={s(b, 7)} to={s(b, 13) - 2}>
        <Title at={s(b, 7)} top={114} size={84}><Swap at={s(b, 7)} base={<>Nhóm hai: <Acc c="#B45309">có thật</Acc></>} steps={[[s(b, 12), <>Giữ lại và <Acc>điều tra</Acc></>], [s(b, 11), <>Đây là <Acc c="#B45309">tín hiệu</Acc></>]]} /></Title>
        <Dat y={740} x={110} w={1700} />
        {f >= s(b, 11) && [380, 960, 1540].map((x, j) => <svg key={x} width={600} height={600} style={{ position: "absolute", left: x - 300, top: 190, opacity: muot(f, s(b, 11), s(b, 11) + 8, 0, 1) }}>{[0, 1, 2].map((i) => { const t = (((song + i / 3 + j * 0.1) % 1) + 1) % 1; return <circle key={i} cx={300} cy={300} r={120 + t * 170} fill="none" stroke={AMBER} strokeWidth={14 * (1 - t) + 2} opacity={(1 - t) * 0.8} />; })}</svg>)}
        <Nguoi at={s(b, 7) + 2} x={150} y={420} size={320} shirt="#B45309" beard mood="happy" /><Roi at={w(b, 8, "200")} x={400} y={535}><Thung size={256} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Roi>
        <Pop at={s(b, 9)} kieu="moc" style={{ left: 750, top: 312 }}><Icon name="phoneLive" size={430} /></Pop>
        {[0, 1, 2, 3, 4].map((i) => { const t = (((f - w(b, 9, "viral")) / 46 + i / 5) % 1 + 1) % 1; return <O key={i} x={1040 + Math.sin(t * 6 + i) * 34 + i * 10} y={640 - t * 380} o={Math.min(1, t * 6) * (1 - t) * ti(f, w(b, 9, "viral"))}><Icon name="heart" size={86} /></O>; })}
        <Pop at={s(b, 10)} kieu="moc" style={{ left: 1310, top: 400 }}><div style={{ position: "relative" }}><Person size={340} shirt="#44403C" look="short" /><div style={{ position: "absolute", left: 84, top: 46 }}><Icon name="mask" size={172} color="#57534E" /></div></div></Pop>
        <Pop at={w(b, 10, "đặt")} kieu="xoay" style={{ left: 1600, top: 560 }}><div style={{ position: "relative", width: 210, height: 116, borderRadius: 20, background: C.ok, overflow: "hidden", ...chu(64, "#fff"), textAlign: "center", lineHeight: "112px" }}>đặt<div style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, background: C.bad, transform: `translateY(${116 * (1 - huy)}px)` }}>huỷ</div></div></Pop>
        {([[380, "khách sỉ thật", 8], [960, "mã hàng viral", 9], [1540, "đặt rồi huỷ", 10]] as const).map(([x, t, n]) => <Pop key={t} at={s(b, n) + 6} style={{ left: x - 270, width: 540, top: 766, textAlign: "center", ...chu(56, C.ink2) }}>{t}</Pop>)}
        {f >= s(b, 12) - 4 && <Di a={s(b, 12)} b={s(b, 12) + 34} x0={180} y0={330} x1={1330} y1={330} an z={7}><Lup size={420} /></Di>}
      </Phase>
      <Phase from={s(b, 13)}>
        <Title at={s(b, 13)} top={114} size={80}><Swap at={s(b, 13)} base={<>Cùng <Acc c="#B45309">một điểm 200 triệu</Acc></>} steps={[[s(b, 15), <>Không máy nào <Acc c={C.bad}>tự phân biệt</Acc> giúp</>]]} /></Title>
        <Dat y={826} x={110} w={1700} />
        <Pop at={s(b, 13) + 2} kieu="moc" style={{ left: 200, top: 446 }}><ThungRac size={330} mo={muot(f, w(b, 14, "nhóm") - 4, w(b, 14, "nhóm") + 10, 0, 1)} /></Pop>
        <Pop at={s(b, 13) + 6} kieu="moc" style={{ left: 1340, top: 640 }}><div style={{ width: 430, height: 186, background: "linear-gradient(90deg,#FBBF24 70%,#D99A0B 70%)", borderRadius: "16px 16px 0 0", boxShadow: "inset 0 20px 0 #FDE68A", display: "grid", placeItems: "center", ...chu(56, "#78350F") }}><span style={{ opacity: tach2, paddingTop: 16 }}>quý nhất bảng</span></div></Pop>
        <Pop at={s(b, 13)} kieu="moc" style={{ left: 780, top: 583 }}><div style={{ width: 360, height: 243, background: "linear-gradient(90deg,#A8A29E 70%,#8A837D 70%)", borderRadius: "14px 14px 0 0", boxShadow: "inset 0 18px 0 #D6D3D1" }} /></Pop>
        <O x={0} y={0} t={`translate(${800 - 560 * tach}px, ${330 + 60 * tach - Math.sin(tach * Math.PI) * 170}px) rotate(${-24 * tach}deg) scale(${1 - 0.2 * tach})`} o={muot(tach, 0.88, 1, 1, 0)} z={2}><Thung size={320} c="#EA9A3E" nhan={<>200<br />triệu</>} /></O>
        <O x={0} y={0} z={3} t={`translate(${800 + 595 * tach2}px, ${330 + 60 * tach2 - Math.sin(tach2 * Math.PI) * 170}px)`}><Pop at={s(b, 13)} kieu="roi" style={{ position: "relative" }}><Thung size={320} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Pop></O>
        <Pop at={s(b, 15)} kieu="roi" style={{ left: 770, top: 234 }}><Lac at={s(b, 15) + 14} goc={5} dai={50}><May size={380} mood="blank" c="#64748B" /></Lac></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Trung vị đóng đinh, trung bình bị dây kéo; hàng rào IQR ---------- */
const CoNho: React.FC<{ h?: number; c?: string }> = ({ h = 240, c = ROSE }) => <svg width={h * 0.7} height={h} viewBox="0 0 170 240" style={{ overflow: "visible" }}><path d="M10 6 V240" stroke="#44403C" strokeWidth={12} strokeLinecap="round" /><path d="M16 12 L164 56 L16 102Z" fill={c} /><path d="M16 70 L164 56 L16 102Z" fill="#1C1008" opacity={0.14} /></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), day = 740, X = (v: number) => 150 + v * 200, X2 = (v: number) => 130 + v * 400;
  const keo = swing(f, w(b, 1, "kéo"), 10, 60), mean = 1.2 + 2.6 * keo, cang = 1 - Math.min(1, keo), di = s(b, 3), ngang = s(b, 5), vot = w(b, 3, "nhảy"), bx = 1960 - (f - di) * 13.6;
  const ho = muot(f, w(b, 5, "khoảng"), w(b, 5, "khoảng") + 20, 0, 1), iq = muot(f, w(b, 6, "khoảng"), w(b, 6, "khoảng") + 18, 0, 1), rao = muot(f, w(b, 7, "một"), w(b, 7, "một") + 24, 0, 1), co = w(b, 7, "gắn");
  let n = 0;
  const soDo = <>
        <O x={560} y={112} w={1250}><div style={{ textAlign: "center", ...chu(72) }}><Swap at={0} base={<>Phát hiện cho <Acc>khách quan</Acc></>} steps={[[ngang, <>Khoảng hở này: <Acc c={C.bad}>có gì lệch</Acc></>], [s(b, 2), <>Dùng <Acc c={C.ok}>trung vị</Acc></>], [s(b, 1), <>Trung bình <Acc c={C.bad}>bị kéo lệch</Acc></>]]} /></div></O>
        <Dat y={day} x={130} w={1230} /><O x={1366} y={day - 28}><svg width={50} height={60}><path d="M4 56 L20 4 M28 56 L44 4" stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" /></svg></O><Dat y={day} x={1430} w={380} />
        {[0, 1, 2, 3, 4, 5].map((t) => <O key={t} x={X(t) - 90} y={day + 16} w={180}><div style={{ textAlign: "center", font: `700 40px ${DISPLAY}`, color: C.ink3 }}>{t}</div></O>)}<O x={1210} y={day + 18}><div style={{ font: `700 38px ${FONT}`, color: C.ink3 }}>triệu</div></O>
        <svg width={1920} height={860} style={{ position: "absolute" }}>
          <rect x={X(1)} y={300} width={Math.max(0, (X(3.8) - X(1)) * ho)} height={day - 300} fill="#FCA5A5" opacity={0.38} />
          {DON.flatMap(([v, c]) => Array.from({ length: c }, (_, i) => { const a = 6 + ((n++ * 31) % 76) * 0.5; return <g key={`${v}${i}`} transform={`translate(0 ${-nay(f, a, 11) * 600})`} opacity={muot(f, a, a + 4, 0, 1)}><circle cx={X(v)} cy={day - 14 - i * 27.4} r={13} fill={SKY} /><circle cx={X(v) - 4} cy={day - 18 - i * 27.4} r={3.6} fill="#fff" opacity={0.6} /></g>; }))}
          {<g opacity={muot(f, s(b, 1), s(b, 1) + 10, 0, 1)}><path d={`M${X(mean)} 480 Q${(X(mean) + 1500) / 2} ${480 + 150 * cang + 8} 1500 620`} fill="none" stroke="#92400E" strokeWidth={13} strokeLinecap="round" /><path d={`M${X(mean)} 250 V${day}`} stroke={C.bad} strokeWidth={14} strokeLinecap="round" /><circle cx={X(mean)} cy={480} r={20} fill="#44403C" /></g>}
          {f >= s(b, 2) && <g opacity={muot(f, s(b, 2), s(b, 2) + 8, 0, 1)} transform={`translate(0 ${-60 * nay(f, s(b, 2), 9)})`}><path d={`M${X(1)} 180 V${day}`} stroke={C.ok} strokeWidth={14} strokeLinecap="round" /><circle cx={X(1)} cy={196} r={26} fill="#57534E" /><circle cx={X(1) - 7} cy={188} r={8} fill="#fff" opacity={0.5} /></g>}
        </svg>
        <O x={0} y={0} t={`translateX(${X(mean) + 14}px)`} o={muot(f, s(b, 1), s(b, 1) + 10, 0, 1)}><div style={{ position: "absolute", left: 0, top: 250, background: C.bad, color: "#fff", borderRadius: "0 18px 18px 0", padding: "10px 26px 14px", ...chu(52, "#fff") }}>trung bình {so1(Math.min(3.8, mean))}</div></O>
        <Pop at={s(b, 2) + 4} style={{ left: 100, top: 108, ...chu(56, C.ok) }}>trung vị 1,0</Pop>
        <Pop at={s(b, 0, 1.4)} kieu="roi" style={{ left: 1470, top: day - 262, zIndex: 3 }}><div><Thung size={330} c="#EA9A3E" nhan={<>200<br />triệu</>} /></div></Pop>
        <Pop at={w(b, 5, "lời")} style={{ left: X(1) + 96, top: 312, ...chu(150, C.bad) }}>2,8<span style={{ fontSize: 60 }}> triệu</span></Pop>
        <Note at={0} top={858}>số minh hoạ · trục ngắt sau 6 triệu</Note>
  </>;
  return (
    <>
      <Phase from={0} to={di - 2}>{soDo}</Phase>
      {/* đơn 200 triệu đi ngang: trung bình nhảy dựng, trung vị đọc báo */}
      <Phase from={di} to={ngang - 2}>
        <Title at={di} top={114} size={80}>Đơn <Acc c="#B45309">200 triệu</Acc> đi ngang</Title>
        <Pop at={di} kieu="moc" style={{ left: 110, top: 610 }}><svg width={1700} height={222} style={{ display: "block" }}><rect width={1700} height={222} rx={14} fill="#E7E0D6" /><rect width={1700} height={26} rx={13} fill="#C9BFB2" />{Array.from({ length: 24 }, (_, i) => <rect key={i} x={8 + (i % 12) * 141} y={38 + Math.floor(i / 12) * 92} width={131} height={82} rx={8} fill="#1C1008" opacity={(i * 7) % 3 ? 0.035 : 0.07} />)}</svg></Pop>
        {([[150, "trung vị", "1,0", C.ok], [860, "trung bình", so1(1.2 + 2.6 * muot(f, vot, vot + 12, 0, 1)), C.bad]] as const).map(([x, ten, so, c]) => <Pop key={ten} at={di + 3} kieu="moc" style={{ left: x + (x > 500 ? 376 : 345), top: 420, width: 330, height: 192 }}><div style={{ position: "absolute", left: 155, top: 150, width: 20, height: 42, background: "#78716C" }} /><div style={{ position: "relative", height: 158, borderRadius: 22, background: c, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)", textAlign: "center", ...chu(50, "#fff"), paddingTop: 14, boxSizing: "border-box" }}>{ten}<div style={{ ...chu(84, "#fff"), fontVariantNumeric: "tabular-nums" }}>{so}</div></div></Pop>)}
        {/* trung vị: báo che ngang ngực, mắt không rời tờ báo */}
        <Nguoi at={di} x={150} y={270} size={340} shirt={EMERALD} look="glasses" mood="blank" />
        <Pop at={di + 2} kieu="moc" style={{ left: 132, top: 470 }}><svg width={376} height={186} viewBox="0 0 376 186" style={{ display: "block", overflow: "visible" }}><path d="M4 14 L188 2 L372 14 V180 L188 170 L4 180Z" fill="#FFFDF8" /><path d="M188 2 L372 14 V180 L188 170Z" fill="#1C1008" opacity={0.07} /><path d="M188 2 V170" stroke="#D6D3D1" strokeWidth={4} /><path d="M24 34 L168 25" stroke="#44403C" strokeWidth={15} strokeLinecap="round" /><path d="M24 62 L92 58 M24 82 L92 78 M24 102 L92 98 M24 122 L92 119 M24 142 L168 135 M24 160 L168 154 M210 27 L352 36 M210 47 L352 56 M210 67 L352 76 M210 146 L352 155" stroke="#C9C4BF" strokeWidth={7} strokeLinecap="round" /><path d="M108 56 L168 52 V116 L108 120Z M210 88 L352 97 V136 L210 128Z" fill="#CBD5E1" /></svg></Pop>
        {/* trung bình: bắn lên khỏi bệ */}
        {(() => { const u = Math.max(0, f - vot), nh = u ? Math.abs(Math.sin(u / 5.2)) * 74 * Math.exp(-u / 26) : 0; return <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${-nh}px) rotate(${Math.sin(u / 2) * 2 * Math.exp(-u / 20)}deg)`, transformOrigin: "1030px 610px" }}><Nguoi at={di + 1} x={860} y={270} size={340} shirt={ROSE} look="curly" mood="neutral" raise={nhac(f, vot - 3)} doi={[[vot - 3, "worried"]]} /></div>; })()}
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, vot, 3) * muot(f, vot + 26, vot + 38, 1, 0) }}>{[-58, -32, -6].map((g, i) => <path key={g} d="M0 -122 V-170" stroke={AMBER} strokeWidth={15} strokeLinecap="round" transform={`translate(960 390) rotate(${g - 8})`} opacity={0.9 - i * 0.1} />)}</svg>
        <Dat y={832} x={110} w={1700} />
        {/* thùng 200 triệu có chân, đi từ phải qua trái, ngang trước mặt hai người */}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translateX(${bx}px)`, opacity: ti(f, di, 4) }}>
          <svg width={360} height={860} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{[0, 1].map((i) => { const p = f / 5.4 + i * Math.PI, d = Math.cos(p) * 44, l = Math.max(0, -Math.sin(p)) * 24, x = 120 + i * 110; return <g key={i}><path d={`M${x} 736 L${x + d * 0.5 - 14} ${782 - l * 0.6} L${x + d} ${818 - l}`} fill="none" stroke="#57340F" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /><path d={`M${x + d + 18} ${832 - l} V${814 - l} Q${x + d - 4} ${802 - l} ${x + d - 26} ${812 - l} Q${x + d - 46} ${820 - l} ${x + d - 46} ${832 - l}Z`} fill={C.bad} /></g>; })}</svg>
          <div style={{ position: "absolute", left: 0, top: 468, transform: `translateY(${-Math.abs(Math.sin(f / 5.4)) * 10}px) rotate(${Math.sin(f / 5.4) * 1.8}deg)`, transformOrigin: "50% 100%" }}><Thung size={360} c="#EA9A3E" nhan={<>200<br />triệu</>} /></div>
        </div>
        <Note at={di} top={858}>số minh hoạ, triệu đồng</Note>
      </Phase>
      <Phase from={ngang} to={s(b, 6) - 2}>{soDo}</Phase>
      <Phase from={s(b, 6)}>
        <Title at={s(b, 6)} top={114} size={80}><Swap at={s(b, 6)} base={<>Khoảng giữa, chứa <Acc>50% dữ liệu</Acc></>} steps={[[s(b, 9), <>Nó chỉ bảo: <Acc>nhìn kỹ điểm này</Acc></>], [s(b, 8), <>Gắn cờ, <Acc c={C.bad}>không phải xoá</Acc></>], [w(b, 7, "điểm"), <>Văng quá <Acc c="#B45309">1,5 lần</Acc> thì gắn cờ</>]]} /></Title>
        <Dat y={day} x={110} w={1100} /><O x={1222} y={day - 28}><svg width={50} height={60}><path d="M4 56 L20 4 M28 56 L44 4" stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" /></svg></O><Dat y={day} x={1290} w={520} />
        <div style={{ position: "absolute", left: X2(0.9), top: 336, width: X2(1.5) - X2(0.9), height: day - 336, background: C.accSoft, border: `7px solid ${C.acc}`, borderBottom: 0, borderRadius: "22px 22px 0 0", boxSizing: "border-box", transform: `scaleY(${iq})`, transformOrigin: "50% 100%" }} />
        <Pop at={w(b, 6, "gọi")} style={{ left: X2(1.2) - 200, width: 400, top: 236, textAlign: "center", ...chu(84, C.acc) }}>IQR</Pop>
        <svg width={1920} height={860} style={{ position: "absolute" }}>{DON.flatMap(([v, c]) => Array.from({ length: c }, (_, i) => { const giua = v > 0.9 && v < 1.5; return <g key={`${v}${i}`}><circle cx={X2(v) + (i % 2 ? 18 : -18)} cy={day - 18 - Math.floor(i / 2) * 36} r={16.5} fill={giua ? pha(f, w(b, 6, "khoảng"), SKY, C.acc) : SKY} opacity={giua ? 1 : 1 - 0.4 * iq} /><circle cx={X2(v) + (i % 2 ? 13 : -23)} cy={day - 23 - Math.floor(i / 2) * 36} r={4.5} fill="#fff" opacity={0.55} /></g>; }))}
          {rao > 0 && <g><path d={`M${X2(1.5)} ${day + 40} H${X2(1.5) + (X2(2.4) - X2(1.5)) * rao}`} stroke="#B45309" strokeWidth={10} strokeLinecap="round" /><path d={`M${X2(0.9)} ${day + 40} H${X2(1.5)}`} stroke={C.acc} strokeWidth={10} strokeLinecap="round" /><path d={`M${X2(1.5)} ${day + 22} V${day + 58}`} stroke="#44403C" strokeWidth={8} strokeLinecap="round" /></g>}
        </svg>
        <Pop at={w(b, 7, "một")} style={{ left: X2(0.9), width: 240, top: day + 56, textAlign: "center", ...chu(44, C.acc) }}>1 lần</Pop><Pop at={w(b, 7, "một") + 14} style={{ left: X2(1.5), width: 360, top: day + 56, textAlign: "center", ...chu(44, "#B45309") }}>1,5 lần</Pop>
        <Pop at={w(b, 7, "một") + 20} kieu="moc" style={{ left: X2(2.4) - 34, top: day - 330 }}><svg width={110} height={330} viewBox="0 0 110 330"><path d="M0 90 H110 M0 230 H110" stroke="#B98350" strokeWidth={22} />{[6, 42, 78].map((x) => <g key={x}><path d={`M${x} 330 V34 L${x + 13} 8 L${x + 26} 34 V330Z`} fill="#D9A066" /><path d={`M${x + 17} 330 V16 L${x + 26} 34 V330Z`} fill="#1C1008" opacity={0.15} /></g>)}</svg></Pop>
        <Pop at={s(b, 6) + 4} kieu="roi" style={{ left: 1370, top: day - 306, zIndex: 3 }}><Thung size={385} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Pop>
        <Pop at={co} kieu="roi" style={{ left: 1500, top: day - 306 - 172, zIndex: 2 }}><CoNho h={240} /></Pop>
        <Di a={s(b, 9)} b={s(b, 9) + 24} x0={1940} y0={260} x1={1340} y1={400} an z={6}><Lup size={490} /></Di>
        <Note at={s(b, 6)} top={858} left={1290}>số minh hoạ · trục ngắt</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Bốn câu hỏi ---------- */
const Hoi: React.FC<{ at: number; so: number; children: React.ReactNode }> = ({ at, so, children }) => <Pop at={at} kieu="quet" style={{ left: 110, top: 112, display: "flex", alignItems: "center", gap: 30, zIndex: 5, ...chu(80) }}><span style={{ width: 116, height: 116, borderRadius: 34, background: C.acc, color: "#fff", display: "grid", placeItems: "center", fontSize: 84, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)" }}>{so}</span>{children}</Pop>;
const Day: React.FC<{ at: number; x1: number; y1: number; x2: number; y2: number }> = ({ at, x1, y1, x2, y2 }) => { const f = useCurrentFrame(); return <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 60} ${x2} ${y2}`} pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, at, at + 16, 1, 0)} opacity={muot(f, at, at + 4, 0, 1)} fill="none" stroke="#92400E" strokeWidth={11} strokeLinecap="round" /></svg>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), chay = muot(f, 6, s(b, 1) - 10, 0, 1), di = chay * 900;
  const kho = muot(f, s(b, 3), s(b, 3) + 18, 0, 1), lap = (i: number) => muot(f, s(b, 12) + i * 9, s(b, 12) + i * 9 + 16, 0, 1), on = swing(f, s(b, 10) + 20, 10, 100);
  const cai = s(b, 8), ngung = s(b, 9), lo = w(b, 9, "ló"), da = w(b, 9, "dạ"), ho2 = muot(f, lo - 5, lo + 11, 0, 1), gay = ti(f, cai, 6) * muot(f, lo - 4, lo + 2, 1, 0), luot = (d: number) => 0.5 + 0.5 * Math.sin(f / 5.5 + d);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Title at={0} top={114} size={80}>Bị gắn cờ? Qua <Acc>bốn câu hỏi</Acc></Title>
        {[0, 1, 2, 3].map((i) => <Pop key={i} at={12 + i * 8} kieu="roi" style={{ left: 640 + i * 300, top: 300 }}><div style={{ width: 210, height: 400, borderRadius: "105px 105px 0 0", border: `24px solid ${[SKY, EMERALD, AMBER, ROSE][i]}`, borderBottom: 0, boxSizing: "border-box" }} /><div style={{ position: "absolute", left: 55, top: -44, width: 100, height: 100, borderRadius: 50, background: [SKY, EMERALD, AMBER, ROSE][i], display: "grid", placeItems: "center", ...chu(64, "#fff") }}>{i + 1}</div></Pop>)}
        <O x={0} y={0} t={`translateX(${di - 60}px)`} z={3}><O x={210} y={362}><CoNho h={180} /></O><O x={150} y={528}><Thung size={220} c="#EA9A3E" nhan={<>200<br />triệu</>} /></O></O>
        <O x={-60} y={696}><Bang w={2040} di={di} /></O>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Hoi at={s(b, 1)} so={1}>Có khả thi không?</Hoi>
        <Dat y={790} x={110} w={800} /><Dat y={790} x={1010} w={800} />
        <Pop at={w(b, 2, "đơn")} kieu="moc" style={{ left: 110, top: 376 }}><Quan c="#92400E" size={520} /></Pop>
        <Pop at={w(b, 2, "cà")} kieu="roi" style={{ left: 610, top: 490 }}><Icon name="cup" size={300} color="#B45309" /></Pop>
        <Pop at={w(b, 2, "200")} kieu="treo" style={{ left: 590, top: 380, background: "#FEF3C7", border: "5px solid #D97706", borderRadius: 18, padding: "10px 24px", ...chu(60, "#92400E") }}>200 triệu</Pop>
        <Dau at={w(b, 2, "phi")} x={250} y={560} size={104} goc={-9}>phi lý</Dau>
        <O x={0} y={0} z={3} o={muot(f, s(b, 3) + 6, s(b, 3) + 18, 1, 0)} t={`translate(${1210 - 10 * kho}px, ${470 + 190 * kho}px) scale(${1 - 0.7 * kho})`} g="0 0"><Roi at={s(b, 1) + 6} x={0} y={0}><Thung size={400} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Roi></O>
        <Pop at={s(b, 3)} kieu="moc" style={{ left: 1010, top: 390 }}><svg width={420} height={400} viewBox="0 0 420 400"><path d="M0 110 L210 10 L420 110 V400 H0Z" fill="#94A3B8" /><path d="M210 10 L420 110 V400 H330 V70Z" fill="#1C1008" opacity={0.12} /><rect x={60} y={170} width={300} height={230} fill="#334155" /><path d="M60 170 H360 V200 H60Z M60 212 H360 V232 H60Z" fill="#CBD5E1" />{[0, 1, 2].map((i) => <rect key={i} x={80 + i * 90} y={318} width={80} height={80} rx={5} fill="#D9A066" />)}{[0, 1].map((i) => <rect key={i} x={124 + i * 90} y={242} width={80} height={74} rx={5} fill="#C98F52" />)}</svg></Pop>
        <Di a={s(b, 3) + 8} b={s(b, 3) + 34} x0={1980} y0={566} x1={1366} y1={566}><XeTai size={440} lan={-(muot(f, s(b, 3) + 8, s(b, 3) + 34, 0, 614))} /></Di>
        <Dau at={w(b, 3, "bình")} x={1180} y={300} size={84} goc={-5} c={C.ok}>bình thường</Dau>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Hoi at={s(b, 4)} so={2}><Swap at={s(b, 4)} base="Đối chiếu nguồn" steps={[[s(b, 6), <>Điểm thật luôn <Acc c={C.ok}>truy ra được</Acc></>]]} /></Hoi>
        <Pop at={s(b, 4)} kieu="roi" style={{ left: 130, top: 390, zIndex: 3 }}><Thung size={480} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Pop><Dat y={782} x={110} w={600} />
        {([["hoá", 270, "hoá đơn"], ["khách", 470, "khách"], ["lịch", 670, "lịch sử giao"]] as const).map(([k, y, t], i) => { const at = w(b, 5, k); return <React.Fragment key={k}><Day at={at - 6} x1={600} y1={580} x2={1000} y2={y + 80} /><Pop at={at} kieu="roi" style={{ left: 1010, top: y - 10, zIndex: 3 }}><div style={{ width: 230, display: "grid", placeItems: "center", height: 180 }}>{i === 0 ? <Icon name="receipt" size={185} /> : i === 1 ? <PersonD size={190} shirt="#B45309" beard doi={[[s(b, 6), "happy"]]} /> : <XeTai size={250} />}</div></Pop><Pop at={at + 4} style={{ left: 1290, top: y + 44, ...chu(66) }}>{t}</Pop><Pop at={s(b, 6) + i * 8} style={{ left: 1690, top: y + 28 }}><Tich size={106} /></Pop></React.Fragment>; })}
      </Phase>
      <Phase from={s(b, 7)} to={s(b, 10) - 2}>
        <Hoi at={s(b, 7)} so={3}>Hỏi người làm nghiệp vụ</Hoi>
        <Dat y={836} x={110} w={1700} />
        {/* cửa phòng: bạn sale ló đầu vô */}
        <Pop at={s(b, 7) + 2} kieu="moc" style={{ left: 1430, top: 260 }}><div style={{ position: "relative", width: 360, height: 576 }}>
          <div style={{ position: "absolute", inset: 0, background: "#3B322C", border: "16px solid #B98350", borderBottom: 0, borderRadius: "10px 10px 0 0", boxSizing: "border-box" }} />
          <div style={{ position: "absolute", left: 16, top: 16, width: 328, height: 560, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${236 - 200 * ho2}px, ${196}px) rotate(${-17 * ho2}deg)`, transformOrigin: "60% 100%" }}><PersonD size={390} shirt={EMERALD} look="bun" mood="neutral" doi={[[da - 2, "happy"]]} /></div></div>
          <svg width={360} height={576} viewBox="0 0 200 320" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g>{(() => { const k = 0.9 * ho2, L = 191, x0 = 9 + 150 * k; return <><path d={`M${L} 9 L${x0} ${9 + 20 * k} V${320 + 14 * k} L${L} 320Z`} fill="#0284C7" /><path d={`M${L - 18 + 6 * k} ${34 + 2 * k} L${x0 + 20 - 12 * k} ${36 + 16 * k} V${150 + 2 * k} L${L - 18 + 6 * k} 148Z M${L - 18 + 6 * k} 176 L${x0 + 20 - 12 * k} ${176 + 3 * k} V${290 + 10 * k} L${L - 18 + 6 * k} 290Z`} fill="#1C1008" opacity={0.14} /><circle cx={x0 + 14 - 6 * k} cy={164} r={9} fill="#FBBF24" /><circle cx={x0 + 12 - 6 * k} cy={161} r={3} fill="#fff" opacity={0.8} /></>; })()}</g></svg>
        </div></Pop>
        {/* bốn người cãi quanh cái thùng */}
        {([[110, SKY, "glasses", 0], [360, "#44403C", "short", 1], [790, AMBER, "curly", 2], [1040, ROSE, "long", 3]] as const).map(([x, c, l, i]) => { const trai = i < 2; return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${(trai ? 1 : -1) * 16 * gay * luot(trai ? 0 : Math.PI)}px) rotate(${(trai ? 1 : -1) * 2.4 * gay * luot(trai ? 0 : Math.PI)}deg)`, transformOrigin: `${x + 160}px 780px` }}><Nguoi at={s(b, 7) + i * 2} x={x} y={452} size={320} shirt={c} look={l} tie={i === 1} mood="neutral" doi={[[cai + i * 2, "worried"], [lo + 2 + i, "blank"], [da + 16 + i * 3, i % 2 ? "neutral" : "happy"]]} /></div>; })}
        <Pop at={s(b, 7)} kieu="moc" style={{ left: 80, top: 752, zIndex: 2 }}><svg width={1310} height={92} style={{ display: "block" }}><rect width={1310} height={92} rx={18} fill="#B7793C" /><rect y={62} width={1310} height={30} rx={15} fill="#1C1008" opacity={0.18} /><rect x={30} y={10} width={1250} height={9} rx={4.5} fill="#fff" opacity={0.28} /></svg></Pop>
        <O x={0} y={0} z={3} t={`translateX(${Math.sin(f / 1.9) * 4 * gay}px)`}><Pop at={s(b, 7) + 3} kieu="moc" style={{ left: 630, top: 582 }}><Thung size={216} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Pop></O>
        {/* đồng hồ quay nửa tiếng */}
        <Pop at={cai - 2} kieu="xoay" style={{ left: 640, top: 254 }}><svg width={196} height={196} viewBox="0 0 190 190" style={{ display: "block" }}><circle cx={95} cy={95} r={92} fill={C.acc} /><circle cx={95} cy={95} r={76} fill="#fff" />{(() => { const g = 180 * muot(f, cai + 4, w(b, 8, "lỗi") + 22, 0, 1), a = (g * Math.PI) / 180; return <><path d={`M95 95 V27 A68 68 0 0 1 ${95 + 68 * Math.sin(a)} ${95 - 68 * Math.cos(a)}Z`} fill={AMBER} opacity={0.4} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M95 27 V38" stroke="#A8A29E" strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 30} 95 95)`} />)}<path d="M95 95 V56" stroke={C.ink} strokeWidth={9} strokeLinecap="round" transform={`rotate(${270 + g / 12} 95 95)`} /><path d="M95 95 V38" stroke={C.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${g} 95 95)`} /></>; })()}<circle cx={95} cy={95} r={8} fill={C.ink} /></svg></Pop>
        {([["lỗi", <>Lỗi!</>, 260, SKY, "duoi", 0], ["gian", <>Gian lận!</>, 960, "#B45309", "phai", Math.PI]] as const).map(([k, chuB, x, c, d, pha0]) => <O key={k} x={0} y={0} z={4} o={muot(f, lo - 4, lo + 4, 1, 0)}><div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${1 + 0.07 * gay * luot(pha0)})`, transformOrigin: `${x + 130}px 420px` }}><Bong at={w(b, 8, k)} x={x} y={294} size={64} c={c} duoi={d}>{chuB}</Bong></div></O>)}
        <Bong at={da} x={1130} y={262} size={62} c={EMERALD} duoi="phai">Dạ, khách sỉ ạ.</Bong>
      </Phase>
      <Phase from={s(b, 10)} to={s(b, 11) - 2}>
        <Hoi at={s(b, 10)} so={4}>Nếu thật, nó dạy bạn điều gì?</Hoi>
        <Dat y={826} x={110} w={1700} />
        <O x={690} y={404}><Pop at={s(b, 10)} kieu="roi" style={{ position: "relative" }}><Thung size={530} c="#EA9A3E" mo={Math.min(1.1, on)} /></Pop></O>
        <O x={0} y={0} t={`translate(790px, ${470 - 250 * on}px)`} o={Math.min(1, on * 2)} z={-1}><Den size={330} on={muot(f, s(b, 10) + 30, s(b, 10) + 40, 0, 1)} /></O>
        <Nguoi at={s(b, 10) + 4} x={150} y={430} size={396} shirt={SKY} look="glasses" doi={[[s(b, 10) + 28, "happy"]]} /><Nguoi at={s(b, 10) + 8} x={1380} y={430} size={396} shirt={ROSE} look="long" doi={[[s(b, 10) + 28, "happy"]]} />
      </Phase>
      <Phase from={s(b, 11)}>
        <Title at={s(b, 11)} top={114} size={84}><Swap at={s(b, 11)} base={<>Lệch một lần: <Acc c="#B45309">một câu hỏi</Acc></>} steps={[[s(b, 12), <>Lệch mỗi tháng: <Acc c={C.ok}>một câu trả lời</Acc></>]]} /></Title>
        <Dat y={770} x={110} w={1700} />
        {Array.from({ length: 6 }, (_, m) => { const x = 130 + m * 282, k = lap(m); return <React.Fragment key={m}>
          {[0, 1, 2, 3].map((i) => { const cao = i === 2, h0 = [70, 84, 76, 64][(i + m) % 4], hien = swing(f, s(b, 11) + m * 3 + i, 12, 120), h = cao ? h0 + (380 - h0) * (m === 2 ? muot(f, w(b, 11, "một"), w(b, 11, "một") + 14, 0, 1) : k) : h0; return <div key={i} style={{ position: "absolute", left: x + i * 62, top: 770 - 380, width: 50, height: 380, background: !cao ? "#C9C4BF" : m === 2 ? (f < s(b, 12) - 2 ? pha(f, w(b, 11, "một"), "#C9C4BF", AMBER) : pha(f, s(b, 12), AMBER, EMERALD)) : pha(f, s(b, 12) + m * 9, "#C9C4BF", EMERALD), borderRadius: "10px 10px 0 0", clipPath: `inset(${380 - h * hien}px 0 0 0 round 10px 10px 0 0)` }} />; })}
          <Pop at={s(b, 11) + m * 3} style={{ left: x, width: 236, top: 786, textAlign: "center", ...chu(46, C.ink2) }}>T{m + 1}</Pop></React.Fragment>; })}
        <Pop at={w(b, 11, "một") + 8} kieu="roi" style={{ left: 130 + 2 * 282 + 124 - 50, width: 150, top: 244, textAlign: "center" }}><div style={{ opacity: muot(f, s(b, 12) - 4, s(b, 12) + 6, 1, 0), ...chu(150, "#B45309") }}>?</div></Pop>
        {[0, 1, 2, 3, 4, 5].map((m) => <Pop key={m} at={s(b, 12) + m * 9 + 12} style={{ left: 130 + m * 282 + 104, top: 286 }}><Tich size={90} /></Pop>)}
        <Note at={s(b, 11)} top={858}>hình minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={w(b, 0, "không")} style={{ position: "relative" }}><Tag color={C.ink} bg={C.bg2} size={30}><Strike at={w(b, 0, "không") + 8}>tự cắt ngoại lệ cho đẹp số</Strike></Tag></Pop>
          <Pop at={s(b, 1)} style={{ position: "relative" }}><Tag color="#fff" bg={C.acc} size={32}>phơi ra để bạn điều tra</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Pop at={s(b, 2)} style={{ left: 200, top: 170, width: 1520 }}>
          <AppWindow title="Widget · Reference Lines" style={{ position: "relative" }}>
            <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 10 }}>
              <Strip outlier mean={3.8} med />
              <div style={{ display: "flex", gap: 12 }}>
                <Tag color={C.bad} bg="#FEF2F2" size={22}>Calculate: Average</Tag>
                <Tag color={C.ok} bg="#ECFDF5" size={22}>Calculate: Median</Tag>
              </div>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 160, top: 190, width: 820 }}>
          <AppWindow title="Chat · /metric-diagnostics" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vì sao giá trị TB mỗi đơn tháng này vọt lên?</UserBubble></div>
              <Pop at={s(b, 3, 2)} style={{ position: "relative", marginTop: 16, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "16px 22px", font: `500 26px/1.5 ${FONT}` }}>
                <Tag color={C.acc} bg="#F5F3FF" size={20}>Tập trung tỷ trọng</Tag>
                <div style={{ marginTop: 8 }}>1 đơn của <b>một khách</b> chiếm <b>~69%</b> doanh thu tháng.</div>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 1040, top: 190, width: 720 }}>
          <AppWindow title="/data-quality-profile · fct_orders" style={{ position: "relative" }}>
            <div style={{ padding: 26, font: `600 26px ${FONT}` }}>
              {[["Tỷ lệ NULL", "0,2%"], ["Độ duy nhất order_id", "100%"], ["Giá trị ngoại lai · amount", "1 dòng"]].map(([k, v], i) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${C.line}`, color: i === 2 ? "#B45309" : C.ink }}><span>{k}</span><span>{v}</span></div>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <Note at={s(b, 3, 2)} left={160} top={640}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
          <Person size={170} shirt={C.acc} mood="neutral" />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}><Tag color={C.ink} bg={C.bg2} size={32}>giữ?</Tag><Tag color={C.ink} bg={C.bg2} size={32}>bỏ?</Tag></div>
          <span style={{ font: `800 50px ${DISPLAY}` }}>→ quyết định của <Acc>bạn</Acc></span>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Chốt: biểu đồ đang hỏi bạn ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame(), xoa = muot(f, w(b, 4, "xoá"), w(b, 4, "xoá") + 40, 0, 1), V = [0.3, 0.36, 0.33, 0.4, 0.37, 0.95 - 0.56 * muot(xoa, 0.1, 0.7, 0, 1), 0.4, 0.44, 0.41, 0.47];
  const sx = (i: number) => 50 + i * 106, sy = (v: number) => 480 - v * 400, ve = muot(f, 4, s(b, 1), 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <O x={110} y={262}><div style={{ width: 1090, height: 576, background: "#fff", border: "14px solid #57534E", borderRadius: 22, boxSizing: "border-box" }}><svg width={1062} height={548} style={{ overflow: "visible" }}><path d="M40 500 H1020" stroke="#D6D3D1" strokeWidth={5} /><path d={V.map((v, i) => `${i ? "L" : "M"}${sx(i)} ${sy(v)}`).join("")} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ve} fill="none" stroke={C.acc} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" /><circle cx={sx(5)} cy={sy(V[5])} r={30 * muot(f, s(b, 1) - 10, s(b, 1) + 2, 0, 1)} fill={AMBER} opacity={1 - 0.85 * xoa} /></svg></div></O>
        <O x={0} y={0} o={1 - xoa} z={4}><Bong at={s(b, 2)} x={720} y={210} size={68} c="#B45309">Vì sao tôi ở đây?</Bong></O>
        <O x={0} y={0} o={1 - xoa} z={4}><Bong at={w(b, 3, "trả")} x={1240} y={330} size={54} c={SKY} duoi="phai">Để tôi tìm hiểu</Bong></O>
        <Nguoi at={s(b, 1)} x={1370} y={430} size={410} shirt={SKY} look="glasses" doi={[[w(b, 3, "trả"), "happy"], [w(b, 4, "xoá") + 14, "worried"]]} />
        <Title at={0} top={108} size={74}><Swap at={0} base="Nên nhớ" steps={[[s(b, 4), <>Xoá sớm là <Acc c={C.bad}>xoá luôn câu trả lời</Acc></>], [w(b, 3, "rồi"), <>Trả lời xong, mới <Acc>giữ hay bỏ</Acc></>], [s(b, 2), <>Nó là <Acc c="#B45309">câu hỏi</Acc> dành cho bạn</>], [s(b, 1), <>Điểm lệch không phải <Acc c={C.bad}>lỗi</Acc></>]]} /></Title>
        {f >= w(b, 4, "xoá") - 8 && <O x={0} y={0} z={7} o={muot(f, w(b, 4, "xoá") - 8, w(b, 4, "xoá"), 0, 1) * muot(xoa, 0.94, 1, 1, 0)} t={`translate(${740 + xoa * 620 + Math.sin(xoa * 26) * 90}px, ${220 + xoa * 110}px)`}><Tay size={300} /></O>}
      </Phase>
      <Phase from={s(b, 5)}>
        <OutroCard at={s(b, 5)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Vặn to nhạc" },
  "02": { S: B02, tag: "Hai nhóm" },
  "03": { S: B03, tag: "Trung vị · IQR" },
  "04": { S: B04, tag: "Bốn câu hỏi" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_OUTLIER = LV.total;
export const LongOutlier = LV.Video;
