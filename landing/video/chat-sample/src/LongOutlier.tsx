import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Title, Swap, Acc, Tag, Strike, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase, Note,
} from "./longkit";
import { Icon, Person, Car } from "./illus";
import { Cay, XeTai } from "./hinh";
import { Bang, Bong, Cot, Dat, Dau, Den, Di, Giay, Lac, Lup, May, Num, Quan, Roi, Thung, ThungRac, Vang } from "./vat";
import { Khi, pha, ti } from "./mem";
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
  const mt = muot(f, s(b, 7), s(b, 7) + 24, 0, 1), mp = swing(f, w(b, 7, "mang") - 4, 11, 90);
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
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <div style={{ position: "absolute", left: 0, top: 770, width: 1920, height: 74, background: "#78716C", overflow: "hidden" }}>{Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, top: 32, width: 110, height: 11, borderRadius: 6, background: "#FAFAF9", transform: `translateX(${((((i * 180 - lan) % 2160) + 2160) % 2160) - 180}px)` }} />)}</div>
        {[0, 1, 2, 3].map((i) => <O key={i} x={0} y={0} t={`translate(${((((i * 620 - lan) % 2480) + 2480) % 2480) - 300}px, ${770 - 260 - (i % 2) * 50}px)`}><Cay h={264 + (i % 2) * 50} loai={i % 3} /></O>)}
        <O x={700} y={294} t={`translateY(${Math.sin(f * 1.1) * 3 * on}px)`}><div style={{ position: "relative" }}><Car w={1000} color={SKY} lan={lan} /><NapXe mo={mo} w={1000} /></div></O>
        {[0, 1, 2].map((i) => { const t = ((f + i * 9) % 27) / 27; return <O key={i} x={LX + 60 + i * 80} y={430 - t * 150} o={(1 - t) * Math.min(1, t * 5) * on} z={4}><div style={chu(66 + i * 6, C.bad, { transform: `rotate(${-14 + i * 14}deg)` })}>cạch!</div></O>; })}
        {f >= w(b, 4, "vặn") - 20 && [0, 1, 2, 3, 4].map((i) => { const t = ((f + i * 11) % 55) / 55; return <O key={i} x={640 + t * 560} y={330 - Math.sin(t * 7 + i) * 50 - i * 24} o={Math.min(1, t * 6) * (1 - t) * muot(nhac, 0.2, 0.8, 0, 1)}><svg width={90} height={110} viewBox="0 0 90 110"><path d="M30 90 V16 L80 6 V78" fill="none" stroke={i % 2 ? ROSE : C.acc} strokeWidth={10} /><ellipse cx={19} cy={91} rx={17} ry={13} fill={i % 2 ? ROSE : C.acc} /><ellipse cx={69} cy={79} rx={17} ry={13} fill={i % 2 ? ROSE : C.acc} /></svg></O>; })}
        <Pop at={w(b, 4, "vặn") - 20} kieu="roi" style={{ left: 110, top: 128 }}><Loa to={nhac} /></Pop>
        <Pop at={dung + 26} kieu="roi" style={{ left: 1625, top: 440, zIndex: 5 }}><div style={{ opacity: muot(f, s(b, 5) - 4, s(b, 5) + 6, 1, 0), transform: `rotate(${Math.sin(f / 5) * 12}deg)` }}><Icon name="wrench" size={210} /></div></Pop>
        <Pop at={s(b, 5)} style={{ left: 720, top: 128, ...chu(78) }}><Swap at={s(b, 5)} base={<>Xoá khi <Acc c={C.bad}>chưa điều tra</Acc></>} steps={[[w(b, 5, "là"), <>= <Acc c={C.bad}>vặn to nhạc</Acc></>]]} /></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Title at={s(b, 6)} top={118} size={78}><Swap at={s(b, 6)} base={<>Phần lớn chỉ nói <Acc c="#57534E">điều đã biết</Acc></>} steps={[[s(b, 7), <>Cái lệch ra mới mang <Acc c="#B45309">tin mới</Acc></>]]} /></Title>
        {Array.from({ length: 24 }, (_, i) => i === 11 ? null : <Pop key={i} at={s(b, 6) + (i % 8) * 2 + Math.floor(i / 8) * 3} kieu="roi" style={{ left: 130 + (i % 8) * 212, top: 260 + Math.floor(i / 8) * 196 }}><div style={{ opacity: 1 - 0.65 * mt }}><Phong size={180} /></div></Pop>)}
        <Pop at={s(b, 6) + 9} kieu="roi" style={{ left: 766, top: 456, zIndex: 5 }}><div style={{ transform: `translate(${104 * mt}px, ${130 * mt}px) scale(${1 + 1.7 * mt})` }}><Phong size={180} mo={Math.min(1, Math.max(0, mp))} c="#F59E0B" toi="#D97706" chu="tin mới" /></div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Hai nhóm: rác và tín hiệu ---------- */
const Bi: React.FC<{ c: string; r?: number }> = ({ c, r = 30 }) => <svg width={r * 2} height={r * 2} viewBox="0 0 60 60" style={{ display: "block" }}><circle cx={30} cy={30} r={29} fill={c} /><path d="M30 1 A29 29 0 0 1 30 59 A40 40 0 0 0 30 1Z" fill="#1C1008" opacity={0.16} /><circle cx={20} cy={19} r={7} fill="#fff" opacity={0.5} /></svg>;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame(), vao = s(b, 3);
  const bay = (i: number) => muot(f, vao + i * 7, vao + i * 7 + 20, 0, 1);
  const Vat = ({ i, x, y, children }: { i: number; x: number; y: number; children: React.ReactNode }) => { const k = bay(i); return <O x={0} y={0} z={3} t={`translate(${x + (1450 - x) * k}px, ${y + (430 - y) * k - Math.sin(k * Math.PI) * 190}px) rotate(${k * 60}deg) scale(${1 - 0.62 * k})`} g="50% 50%" o={muot(k, 0.86, 1, 1, 0)}>{children}</O>; };
  const hp = f - w(b, 8, "đặt"), hn = Math.floor(hp / 24), huy = hp < 24 ? 0 : hn % 2 ? muot(hp % 24, 0, 8, 0, 1) : muot(hp % 24, 0, 8, 1, 0), song = (f - s(b, 9)) / 26;
  const tach = muot(f, w(b, 12, "nhóm"), w(b, 12, "nhóm") + 22, 0, 1), tach2 = muot(f, w(b, 12, "hai"), w(b, 12, "hai") + 22, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <svg width={1920} height={860} style={{ position: "absolute" }}><path d="M820 130 H1100 L1010 250 H910Z" fill="#A8A29E" /><path d="M1010 130 H1100 L1010 250 H980Z" fill="#1C1008" opacity={0.15} /><path d="M960 330 L470 520 M960 330 L1450 520" stroke="#A8A29E" strokeWidth={30} strokeLinecap="round" /><path d="M960 262 L996 330 H924Z" fill="#57534E" /></svg>
        {Array.from({ length: 7 }, (_, i) => { const a = 8 + i * 13, sai = i === 5, trai = i % 2 === 0, k1 = muot(f, a, a + 16, 0, 1), k2 = muot(f, a + 14, a + 34, 0, 1), rr = f < a + 34 ? 0 : 1 - nay(f, a + 34, 9), sg = trai !== sai ? -1 : 1, x = 930 + sg * 490 * k2, y = 100 + 160 * k1 + 180 * k2 + rr * (270 - Math.floor(i / 4) * 58) ; return f < a ? null : <O key={i} x={0} y={0} t={`translate(${x + (rr > 0 ? (((i >> 1) % 3) - 1) * 62 : 0) * rr}px, ${y}px)`}><Bi c={trai ? "#94A3B8" : AMBER} /></O>; })}
        {[[250, "do lỗi", "#64748B"], [1230, "có thật", "#B45309"]].map(([x, t, c], i) => <O key={t as string} x={x as number} y={600}><div style={{ width: 440, height: 210, border: `14px solid ${c}`, borderTop: 0, borderRadius: "0 0 40px 40px", boxSizing: "border-box" }} /><Pop at={8 + i * 6} style={{ left: 0, width: 440, top: -285, textAlign: "center", ...chu(84, c as string) }}>{t}</Pop></O>)}
        <Dau at={w(b, 0, "nhầm") + 30} x={690} y={640} size={92} goc={-7}>nhầm nhóm</Dau>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 5) - 2}>
        <Title at={s(b, 1)} top={114} size={84}><Swap at={s(b, 1)} base={<>Nhóm một: <Acc c="#475569">do lỗi</Acc></>} steps={[[w(b, 4, "ghi"), <>Và <Acc>ghi lại lý do</Acc></>], [s(b, 4), <>Sửa được thì sửa, không thì bỏ</>], [s(b, 3), <>Đây là <Acc c="#475569">rác</Acc></>]]} /></Title>
        <Dat y={826} x={110} w={1700} />
        <Pop at={s(b, 1)} kieu="moc" style={{ left: 1400, top: 420 }}><ThungRac size={350} mo={muot(f, vao - 8, vao + 6, 0, 1) * muot(f, vao + 34, vao + 48, 1, 0)} /></Pop>
        <Vat i={0} x={110} y={300}><Pop at={s(b, 2)} kieu="roi" style={{ position: "relative" }}><Giay w={470} h={330}><div style={{ font: `700 38px ${FONT}`, color: C.ink2 }}>giá trị đơn</div><div style={{ marginTop: 34, ...chu(63), letterSpacing: "-.045em" }}>200.000<span style={{ color: C.bad, opacity: muot(f, w(b, 2, "ba") - 2, w(b, 2, "ba") + 8, 0, 1) }}>.000</span></div></Giay></Pop></Vat>
        <Vat i={1} x={660} y={270}><Pop at={w(b, 2, "đơn")} kieu="roi" style={{ position: "relative" }}><div style={{ position: "relative", width: 330, height: 390 }}><O x={0} y={0} t={`translate(${78 * muot(f, w(b, 2, "trùng"), w(b, 2, "trùng") + 12, 0, 1)}px, ${54 * muot(f, w(b, 2, "trùng"), w(b, 2, "trùng") + 12, 0, 1)}px)`}><Icon name="receipt" size={330} /></O><O x={0} y={0}><Icon name="receipt" size={330} /></O></div></Pop></Vat>
        <Vat i={2} x={1050} y={330}><Pop at={w(b, 2, "thử") - 6} kieu="roi" style={{ position: "relative" }}><Icon name="laptop" size={360} /></Pop></Vat>
        {([["gõ thừa ba số 0", 110, 470, "gõ"], ["xuất trùng", 640, 400, "trùng"], ["đơn thử", 1050, 360, "thử"]] as const).map(([t, x, W, k], i) => <Pop key={t} at={w(b, 2, k) + 5} style={{ left: x, width: W, top: 690, textAlign: "center", ...chu(50, C.ink2) }}><span style={{ opacity: 1 - Math.min(1, bay(i) * 4) }}>{t}</span></Pop>)}
        <Pop at={s(b, 4)} kieu="cuon" style={{ left: 150, top: 262 }}><Giay w={1130} h={530}><div style={{ marginTop: -50, ...chu(56, C.acc) }}>Sổ xử lý</div>{([["thừa ba số 0", "sửa lại", "sửa"], ["đơn trùng", "bỏ", "bỏ"], ["đơn thử", "bỏ", "ghi"]] as const).map(([t, r, k], i) => <Pop key={t} at={i === 1 ? w(b, 4, "không") + 8 : w(b, 4, k)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 24, borderTop: "4px solid #E7E5E4", height: 124, ...chu(60) }}><Tich size={74} /><span style={{ width: 500 }}>{t}</span><span style={{ color: i ? C.bad : C.ok }}>{r}</span></Pop>)}</Giay></Pop>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 11) - 2}>
        <Title at={s(b, 5)} top={114} size={84}><Swap at={s(b, 5)} base={<>Nhóm hai: <Acc c="#B45309">có thật</Acc></>} steps={[[s(b, 10), <>Giữ lại và <Acc>điều tra</Acc></>], [s(b, 9), <>Đây là <Acc c="#B45309">tín hiệu</Acc></>]]} /></Title>
        <Dat y={740} x={110} w={1700} />
        {f >= s(b, 9) && [380, 960, 1540].map((x, j) => <svg key={x} width={600} height={600} style={{ position: "absolute", left: x - 300, top: 190, opacity: muot(f, s(b, 9), s(b, 9) + 8, 0, 1) }}>{[0, 1, 2].map((i) => { const t = (((song + i / 3 + j * 0.1) % 1) + 1) % 1; return <circle key={i} cx={300} cy={300} r={120 + t * 170} fill="none" stroke={AMBER} strokeWidth={14 * (1 - t) + 2} opacity={(1 - t) * 0.8} />; })}</svg>)}
        <Nguoi at={s(b, 6)} x={150} y={420} size={320} shirt="#B45309" beard mood="happy" /><Roi at={w(b, 6, "200")} x={400} y={535}><Thung size={256} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Roi>
        <Pop at={s(b, 7)} kieu="moc" style={{ left: 750, top: 312 }}><Icon name="phoneLive" size={430} /></Pop>
        {[0, 1, 2, 3, 4].map((i) => { const t = (((f - w(b, 7, "viral")) / 46 + i / 5) % 1 + 1) % 1; return <O key={i} x={1040 + Math.sin(t * 6 + i) * 34 + i * 10} y={640 - t * 380} o={Math.min(1, t * 6) * (1 - t) * ti(f, w(b, 7, "viral"))}><Icon name="heart" size={86} /></O>; })}
        <Pop at={s(b, 8)} kieu="moc" style={{ left: 1310, top: 400 }}><div style={{ position: "relative" }}><Person size={340} shirt="#44403C" look="short" /><div style={{ position: "absolute", left: 84, top: 46 }}><Icon name="mask" size={172} color="#57534E" /></div></div></Pop>
        <Pop at={w(b, 8, "đặt")} kieu="xoay" style={{ left: 1600, top: 560 }}><div style={{ position: "relative", width: 210, height: 116, borderRadius: 20, background: C.ok, overflow: "hidden", ...chu(64, "#fff"), textAlign: "center", lineHeight: "112px" }}>đặt<div style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, background: C.bad, transform: `translateY(${116 * (1 - huy)}px)` }}>huỷ</div></div></Pop>
        {([[380, "khách sỉ thật", 6], [960, "mã hàng viral", 7], [1540, "đặt rồi huỷ", 8]] as const).map(([x, t, n]) => <Pop key={t} at={s(b, n) + 6} style={{ left: x - 270, width: 540, top: 766, textAlign: "center", ...chu(56, C.ink2) }}>{t}</Pop>)}
        {f >= s(b, 10) - 4 && <Di a={s(b, 10)} b={s(b, 10) + 34} x0={180} y0={330} x1={1330} y1={330} an z={7}><Lup size={420} /></Di>}
      </Phase>
      <Phase from={s(b, 11)}>
        <Title at={s(b, 11)} top={114} size={80}><Swap at={s(b, 11)} base={<>Cùng <Acc c="#B45309">một điểm 200 triệu</Acc></>} steps={[[s(b, 13), <>Không máy nào <Acc c={C.bad}>tự phân biệt</Acc> giúp</>]]} /></Title>
        <Dat y={826} x={110} w={1700} />
        <Pop at={s(b, 11) + 2} kieu="moc" style={{ left: 200, top: 446 }}><ThungRac size={330} mo={muot(f, w(b, 12, "nhóm") - 4, w(b, 12, "nhóm") + 10, 0, 1)} /></Pop>
        <Pop at={s(b, 11) + 6} kieu="moc" style={{ left: 1340, top: 640 }}><div style={{ width: 430, height: 186, background: "linear-gradient(90deg,#FBBF24 70%,#D99A0B 70%)", borderRadius: "16px 16px 0 0", boxShadow: "inset 0 20px 0 #FDE68A", display: "grid", placeItems: "center", ...chu(56, "#78350F") }}><span style={{ opacity: tach2, paddingTop: 16 }}>quý nhất bảng</span></div></Pop>
        <Pop at={s(b, 11)} kieu="moc" style={{ left: 780, top: 583 }}><div style={{ width: 360, height: 243, background: "linear-gradient(90deg,#A8A29E 70%,#8A837D 70%)", borderRadius: "14px 14px 0 0", boxShadow: "inset 0 18px 0 #D6D3D1" }} /></Pop>
        <O x={0} y={0} t={`translate(${800 - 560 * tach}px, ${330 + 60 * tach - Math.sin(tach * Math.PI) * 170}px) rotate(${-24 * tach}deg) scale(${1 - 0.2 * tach})`} o={muot(tach, 0.88, 1, 1, 0)} z={2}><Thung size={320} c="#EA9A3E" nhan={<>200<br />triệu</>} /></O>
        <O x={0} y={0} z={3} t={`translate(${800 + 595 * tach2}px, ${330 + 60 * tach2 - Math.sin(tach2 * Math.PI) * 170}px)`}><Pop at={s(b, 11)} kieu="roi" style={{ position: "relative" }}><Thung size={320} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Pop></O>
        <Pop at={s(b, 13)} kieu="roi" style={{ left: 770, top: 234 }}><Lac at={s(b, 13) + 14} goc={5} dai={50}><May size={380} mood="blank" c="#64748B" /></Lac></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Trung vị đóng đinh, trung bình bị dây kéo; hàng rào IQR ---------- */
const CoNho: React.FC<{ h?: number; c?: string }> = ({ h = 240, c = ROSE }) => <svg width={h * 0.7} height={h} viewBox="0 0 170 240" style={{ overflow: "visible" }}><path d="M10 6 V240" stroke="#44403C" strokeWidth={12} strokeLinecap="round" /><path d="M16 12 L164 56 L16 102Z" fill={c} /><path d="M16 70 L164 56 L16 102Z" fill="#1C1008" opacity={0.14} /></svg>;
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame(), day = 740, X = (v: number) => 150 + v * 200, X2 = (v: number) => 130 + v * 400;
  const keo = swing(f, w(b, 1, "kéo"), 10, 60), mean = 1.2 + 2.6 * keo, cang = 1 - Math.min(1, keo), nhay = f > w(b, 3, "kéo") && f < w(b, 3, "kéo") + 40 ? Math.abs(Math.sin((f - w(b, 3, "kéo")) / 5)) * 22 * (1 - (f - w(b, 3, "kéo")) / 40) : 0;
  const ho = muot(f, w(b, 4, "khoảng"), w(b, 4, "khoảng") + 20, 0, 1), iq = muot(f, w(b, 5, "khoảng"), w(b, 5, "khoảng") + 18, 0, 1), rao = muot(f, w(b, 6, "một"), w(b, 6, "một") + 24, 0, 1), co = w(b, 6, "gắn");
  let n = 0;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <O x={560} y={112} w={1250}><div style={{ textAlign: "center", ...chu(72) }}><Swap at={0} base={<>Phát hiện cho <Acc>khách quan</Acc></>} steps={[[s(b, 4), <>Khoảng hở này: <Acc c={C.bad}>có gì lệch</Acc></>], [s(b, 3), <>Trung vị <Acc c={C.ok}>không nhúc nhích</Acc></>], [s(b, 2), <>Dùng <Acc c={C.ok}>trung vị</Acc></>], [s(b, 1), <>Trung bình <Acc c={C.bad}>bị kéo lệch</Acc></>]]} /></div></O>
        <Dat y={day} x={130} w={1230} /><O x={1366} y={day - 28}><svg width={50} height={60}><path d="M4 56 L20 4 M28 56 L44 4" stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" /></svg></O><Dat y={day} x={1430} w={380} />
        {[0, 1, 2, 3, 4, 5].map((t) => <O key={t} x={X(t) - 90} y={day + 16} w={180}><div style={{ textAlign: "center", font: `700 40px ${DISPLAY}`, color: C.ink3 }}>{t}</div></O>)}<O x={1210} y={day + 18}><div style={{ font: `700 38px ${FONT}`, color: C.ink3 }}>triệu</div></O>
        <svg width={1920} height={860} style={{ position: "absolute" }}>
          <rect x={X(1)} y={300} width={Math.max(0, (X(3.8) - X(1)) * ho)} height={day - 300} fill="#FCA5A5" opacity={0.38} />
          {DON.flatMap(([v, c]) => Array.from({ length: c }, (_, i) => { const a = 6 + ((n++ * 31) % 76) * 0.5; return <g key={`${v}${i}`} transform={`translate(0 ${-nay(f, a, 11) * 600})`} opacity={muot(f, a, a + 4, 0, 1)}><circle cx={X(v)} cy={day - 14 - i * 27.4} r={13} fill={SKY} /><circle cx={X(v) - 4} cy={day - 18 - i * 27.4} r={3.6} fill="#fff" opacity={0.6} /></g>; }))}
          {<g opacity={muot(f, s(b, 1), s(b, 1) + 10, 0, 1)}><path d={`M${X(mean)} 480 Q${(X(mean) + 1500) / 2} ${480 + 150 * cang + 8} 1500 ${620 - nhay}`} fill="none" stroke="#92400E" strokeWidth={13} strokeLinecap="round" /><path d={`M${X(mean)} 250 V${day}`} stroke={C.bad} strokeWidth={14} strokeLinecap="round" /><circle cx={X(mean)} cy={480} r={20} fill="#44403C" /></g>}
          {f >= s(b, 2) && <g opacity={muot(f, s(b, 2), s(b, 2) + 8, 0, 1)} transform={`translate(0 ${-60 * nay(f, s(b, 2), 9)})`}><path d={`M${X(1)} 180 V${day}`} stroke={C.ok} strokeWidth={14} strokeLinecap="round" /><circle cx={X(1)} cy={196} r={26} fill="#57534E" /><circle cx={X(1) - 7} cy={188} r={8} fill="#fff" opacity={0.5} /></g>}
        </svg>
        <O x={0} y={0} t={`translateX(${X(mean) + 14}px)`} o={muot(f, s(b, 1), s(b, 1) + 10, 0, 1)}><div style={{ position: "absolute", left: 0, top: 250, background: C.bad, color: "#fff", borderRadius: "0 18px 18px 0", padding: "10px 26px 14px", ...chu(52, "#fff") }}>trung bình {so1(Math.min(3.8, mean))}</div></O>
        <Pop at={s(b, 2) + 4} style={{ left: 100, top: 108, ...chu(56, C.ok) }}>trung vị 1,0</Pop>
        <Pop at={s(b, 0, 1.4)} kieu="roi" style={{ left: 1470, top: day - 262, zIndex: 3 }}><div style={{ transform: `translateY(${-nhay}px)` }}><Thung size={330} c="#EA9A3E" nhan={<>200<br />triệu</>} /></div></Pop>
        <Pop at={w(b, 4, "lời")} style={{ left: X(1) + 96, top: 312, ...chu(150, C.bad) }}>2,8<span style={{ fontSize: 60 }}> triệu</span></Pop>
        <Note at={0} top={858}>số minh hoạ · trục ngắt sau 6 triệu</Note>
      </Phase>
      <Phase from={s(b, 5)}>
        <Title at={s(b, 5)} top={114} size={80}><Swap at={s(b, 5)} base={<>Khoảng giữa, chứa <Acc>50% dữ liệu</Acc></>} steps={[[s(b, 8), <>Nó chỉ bảo: <Acc>nhìn kỹ điểm này</Acc></>], [s(b, 7), <>Gắn cờ, <Acc c={C.bad}>không phải xoá</Acc></>], [w(b, 6, "điểm"), <>Văng quá <Acc c="#B45309">1,5 lần</Acc> thì gắn cờ</>]]} /></Title>
        <Dat y={day} x={110} w={1100} /><O x={1222} y={day - 28}><svg width={50} height={60}><path d="M4 56 L20 4 M28 56 L44 4" stroke="#A8A29E" strokeWidth={7} strokeLinecap="round" /></svg></O><Dat y={day} x={1290} w={520} />
        <div style={{ position: "absolute", left: X2(0.9), top: 336, width: X2(1.5) - X2(0.9), height: day - 336, background: C.accSoft, border: `7px solid ${C.acc}`, borderBottom: 0, borderRadius: "22px 22px 0 0", boxSizing: "border-box", transform: `scaleY(${iq})`, transformOrigin: "50% 100%" }} />
        <Pop at={w(b, 5, "gọi")} style={{ left: X2(1.2) - 200, width: 400, top: 236, textAlign: "center", ...chu(84, C.acc) }}>IQR</Pop>
        <svg width={1920} height={860} style={{ position: "absolute" }}>{DON.flatMap(([v, c]) => Array.from({ length: c }, (_, i) => { const giua = v > 0.9 && v < 1.5; return <g key={`${v}${i}`}><circle cx={X2(v) + (i % 2 ? 18 : -18)} cy={day - 18 - Math.floor(i / 2) * 36} r={16.5} fill={giua ? pha(f, w(b, 5, "khoảng"), SKY, C.acc) : SKY} opacity={giua ? 1 : 1 - 0.4 * iq} /><circle cx={X2(v) + (i % 2 ? 13 : -23)} cy={day - 23 - Math.floor(i / 2) * 36} r={4.5} fill="#fff" opacity={0.55} /></g>; }))}
          {rao > 0 && <g><path d={`M${X2(1.5)} ${day + 40} H${X2(1.5) + (X2(2.4) - X2(1.5)) * rao}`} stroke="#B45309" strokeWidth={10} strokeLinecap="round" /><path d={`M${X2(0.9)} ${day + 40} H${X2(1.5)}`} stroke={C.acc} strokeWidth={10} strokeLinecap="round" /><path d={`M${X2(1.5)} ${day + 22} V${day + 58}`} stroke="#44403C" strokeWidth={8} strokeLinecap="round" /></g>}
        </svg>
        <Pop at={w(b, 6, "một")} style={{ left: X2(0.9), width: 240, top: day + 56, textAlign: "center", ...chu(44, C.acc) }}>1 lần</Pop><Pop at={w(b, 6, "một") + 14} style={{ left: X2(1.5), width: 360, top: day + 56, textAlign: "center", ...chu(44, "#B45309") }}>1,5 lần</Pop>
        <Pop at={w(b, 6, "một") + 20} kieu="moc" style={{ left: X2(2.4) - 34, top: day - 330 }}><svg width={110} height={330} viewBox="0 0 110 330"><path d="M0 90 H110 M0 230 H110" stroke="#B98350" strokeWidth={22} />{[6, 42, 78].map((x) => <g key={x}><path d={`M${x} 330 V34 L${x + 13} 8 L${x + 26} 34 V330Z`} fill="#D9A066" /><path d={`M${x + 17} 330 V16 L${x + 26} 34 V330Z`} fill="#1C1008" opacity={0.15} /></g>)}</svg></Pop>
        <Pop at={s(b, 5) + 4} kieu="roi" style={{ left: 1370, top: day - 306, zIndex: 3 }}><Thung size={385} c="#EA9A3E" nhan={<>200<br />triệu</>} /></Pop>
        <Pop at={co} kieu="roi" style={{ left: 1500, top: day - 306 - 172, zIndex: 2 }}><CoNho h={240} /></Pop>
        <Di a={s(b, 8)} b={s(b, 8) + 24} x0={1940} y0={260} x1={1340} y1={400} an z={6}><Lup size={490} /></Di>
        <Note at={s(b, 5)} top={858} left={1290}>số minh hoạ · trục ngắt</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Bốn câu hỏi ---------- */
const Hoi: React.FC<{ at: number; so: number; children: React.ReactNode }> = ({ at, so, children }) => <Pop at={at} kieu="quet" style={{ left: 110, top: 112, display: "flex", alignItems: "center", gap: 30, zIndex: 5, ...chu(80) }}><span style={{ width: 116, height: 116, borderRadius: 34, background: C.acc, color: "#fff", display: "grid", placeItems: "center", fontSize: 84, boxShadow: "inset 0 -12px 0 rgba(28,16,8,.16)" }}>{so}</span>{children}</Pop>;
const Day: React.FC<{ at: number; x1: number; y1: number; x2: number; y2: number }> = ({ at, x1, y1, x2, y2 }) => { const f = useCurrentFrame(); return <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 60} ${x2} ${y2}`} pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, at, at + 16, 1, 0)} opacity={muot(f, at, at + 4, 0, 1)} fill="none" stroke="#92400E" strokeWidth={11} strokeLinecap="round" /></svg>; };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), chay = muot(f, 6, s(b, 1) - 10, 0, 1), di = chay * 900;
  const kho = muot(f, s(b, 3), s(b, 3) + 18, 0, 1), lap = (i: number) => muot(f, s(b, 11) + i * 9, s(b, 11) + i * 9 + 16, 0, 1), on = swing(f, s(b, 9) + 20, 10, 100);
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
      <Phase from={s(b, 7)} to={s(b, 9) - 2}>
        <Hoi at={s(b, 7)} so={3}>Hỏi người làm nghiệp vụ</Hoi>
        <Dat y={836} x={110} w={1700} />
        <Nguoi at={s(b, 7) + 4} x={120} y={416} size={420} shirt={EMERALD} look="bun" doi={[[w(b, 8, "à"), "happy"]]} />
        <Bong at={w(b, 8, "à")} x={430} y={256} size={62} c={EMERALD}>À, công ty kia đặt!</Bong>
        <O x={960} y={380} o={muot(f, w(b, 8, "công") - 4, w(b, 8, "công") + 8, 0, 1)}><svg width={850} height={460} viewBox="0 0 850 460" style={{ overflow: "visible" }}><path d="M30 20 V350 M820 20 V350" stroke="#78716C" strokeWidth={14} strokeLinecap="round" /><path d="M30 26 Q425 130 820 26" fill="none" stroke="#78716C" strokeWidth={6} />{Array.from({ length: 11 }, (_, i) => { const u = (i + 0.5) / 11, x = 30 + 790 * u, y = 26 + 208 * u * (1 - u), k = muot(f, w(b, 8, "đặt") + i * 2, w(b, 8, "đặt") + i * 2 + 9, 0, 1); return <path key={i} d={`M${x - 28} ${y - 3} h56 l-28 ${64 * k}Z`} fill={[SKY, ROSE, AMBER, EMERALD, C.acc][i % 5]} />; })}<rect x={0} y={350} width={850} height={106} rx={10} fill="#7C3AED" /><rect x={0} y={350} width={850} height={20} rx={10} fill="#fff" opacity={0.3} /></svg></O>
        {[0, 1, 2, 3, 4].map((i) => <Roi key={i} at={w(b, 8, "đặt") + 8 + i * 4} x={1050 + (i % 3) * 215 + (i > 2 ? 108 : 0)} y={i > 2 ? 422 : 578} cao={360}><Thung size={196} c={["#EA9A3E", "#D9A066", "#E3B27C"][i % 3]} /></Roi>)}
        <Pop at={w(b, 8, "sự")} style={{ left: 960, width: 850, top: 758, textAlign: "center", zIndex: 4, ...chu(60, "#fff") }}>đơn cho sự kiện</Pop>
      </Phase>
      <Phase from={s(b, 9)} to={s(b, 10) - 2}>
        <Hoi at={s(b, 9)} so={4}>Nếu thật, nó dạy bạn điều gì?</Hoi>
        <Dat y={826} x={110} w={1700} />
        <O x={690} y={404}><Pop at={s(b, 9)} kieu="roi" style={{ position: "relative" }}><Thung size={530} c="#EA9A3E" mo={Math.min(1.1, on)} /></Pop></O>
        <O x={0} y={0} t={`translate(790px, ${470 - 250 * on}px)`} o={Math.min(1, on * 2)} z={-1}><Den size={330} on={muot(f, s(b, 9) + 30, s(b, 9) + 40, 0, 1)} /></O>
        <Nguoi at={s(b, 9) + 4} x={150} y={430} size={396} shirt={SKY} look="glasses" doi={[[s(b, 9) + 28, "happy"]]} /><Nguoi at={s(b, 9) + 8} x={1380} y={430} size={396} shirt={ROSE} look="long" doi={[[s(b, 9) + 28, "happy"]]} />
      </Phase>
      <Phase from={s(b, 10)}>
        <Title at={s(b, 10)} top={114} size={84}><Swap at={s(b, 10)} base={<>Lệch một lần: <Acc c="#B45309">một câu hỏi</Acc></>} steps={[[s(b, 11), <>Lệch mỗi tháng: <Acc c={C.ok}>một câu trả lời</Acc></>]]} /></Title>
        <Dat y={770} x={110} w={1700} />
        {Array.from({ length: 6 }, (_, m) => { const x = 130 + m * 282, k = lap(m); return <React.Fragment key={m}>
          {[0, 1, 2, 3].map((i) => { const cao = i === 2, h0 = [70, 84, 76, 64][(i + m) % 4], hien = swing(f, s(b, 10) + m * 3 + i, 12, 120), h = cao ? h0 + (380 - h0) * (m === 2 ? muot(f, w(b, 10, "một"), w(b, 10, "một") + 14, 0, 1) : k) : h0; return <div key={i} style={{ position: "absolute", left: x + i * 62, top: 770 - 380, width: 50, height: 380, background: !cao ? "#C9C4BF" : m === 2 ? (f < s(b, 11) - 2 ? pha(f, w(b, 10, "một"), "#C9C4BF", AMBER) : pha(f, s(b, 11), AMBER, EMERALD)) : pha(f, s(b, 11) + m * 9, "#C9C4BF", EMERALD), borderRadius: "10px 10px 0 0", clipPath: `inset(${380 - h * hien}px 0 0 0 round 10px 10px 0 0)` }} />; })}
          <Pop at={s(b, 10) + m * 3} style={{ left: x, width: 236, top: 786, textAlign: "center", ...chu(46, C.ink2) }}>T{m + 1}</Pop></React.Fragment>; })}
        <Pop at={w(b, 10, "một") + 8} kieu="roi" style={{ left: 130 + 2 * 282 + 124 - 50, width: 150, top: 244, textAlign: "center" }}><div style={{ opacity: muot(f, s(b, 11) - 4, s(b, 11) + 6, 1, 0), ...chu(150, "#B45309") }}>?</div></Pop>
        {[0, 1, 2, 3, 4, 5].map((m) => <Pop key={m} at={s(b, 11) + m * 9 + 12} style={{ left: 130 + m * 282 + 104, top: 286 }}><Tich size={90} /></Pop>)}
        <Note at={s(b, 10)} top={858}>hình minh hoạ</Note>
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
