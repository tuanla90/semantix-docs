import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Big, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/funnel-analysis/timings.json";
import BJ from "../../videos/funnel-analysis/beats.json";
import { ti } from "./mem";

/* BẢN DÀI "Funnel Analysis" (slug funnel-analysis). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 82k →44%→ 36k →33%→ 12k →75%→ 9k; vá 33→50% = 13,5k đơn.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "funnel-analysis");
const J: [string, string][] = [
  ["tám mươi hai nghìn", "82.000"], ["ba mươi sáu nghìn", "36.000"], ["bốn mươi nghìn", "40.000"], ["mười hai nghìn", "12.000"],
  ["mười ba nghìn rưỡi", "13.500"], ["chín nghìn tám", "9.800"], ["chín nghìn", "9.000"],
  ["bốn mươi bốn phần trăm", "44%"], ["bốn mươi tám phần trăm", "48%"], ["năm mươi phần trăm", "50%"], ["chín phần trăm", "9%"],
  ["bốn mươi bốn", "44"], ["sáu mươi bảy", "67"], ["bảy mươi lăm", "75"], ["ba mươi ba", "33"], ["năm mươi", "50"],
];
J.forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const dot = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/* ---- Xô nước thủng: level 0..1, flow = lượng nước rót, hole = độ lớn lỗ (0 = đã vá) ---- */
const Bucket: React.FC<{ level: number; flow?: number; hole?: number; patch?: number; size?: number }> = ({ level, flow = 1, hole = 1, patch = 0, size = 560 }) => {
  const f = useCurrentFrame();
  const id = React.useId().replace(/:/g, "");
  const top = 330 - level * 190, wave = (o: number) => Array.from({ length: 13 }, (_, i) => `${60 + i * 24} ${top + Math.sin(i * 0.9 + f / 6 + o) * 4}`).join(" L");
  const holeY = 292;
  return (
    <svg viewBox="0 0 420 420" width={size} height={size} style={{ overflow: "visible", display: "block" }}>
      <defs><clipPath id={id}><path d="M84 110 L108 346 Q110 360 124 360 H276 Q290 360 292 346 L316 110 Z" /></clipPath></defs>
      <path d="M-30 -10 H150 Q206 -10 206 46 V56 H176 V46 Q176 20 150 20 H-30 Z" fill="#94A3B8" /><path d="M-30 8 H150 Q190 8 190 46 V56 H176 V46 Q176 20 150 20 H-30Z" fill="#1C1008" opacity={0.2} /><path d="M-24 -3 H148 Q190 -3 197 30" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.55} /><rect x={168} y={52} width={46} height={14} rx={5} fill="#64748B" /><rect x={70} y={-36} width={14} height={30} fill="#64748B" /><rect x={48} y={-48} width={58} height={16} rx={8} fill={ROSE} /><path d="M56 -43 H94" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
      {flow > 0 && <g><rect x={191 - 6 - flow * 7} y={66} width={12 + flow * 14} height={Math.max(0, top - 60)} rx={6} fill="#38BDF8" /><rect x={191 - 3} y={66} width={5} height={Math.max(0, top - 62)} rx={2} fill="#BAE6FD" opacity={0.8} /></g>}
      <path d="M84 110 L108 346 Q110 360 124 360 H276 Q290 360 292 346 L316 110 Z" fill="#E2E8F0" />
      <g clipPath={`url(#${id})`}><path d={`M${wave(0)} L360 380 L60 380 Z`} fill="#38BDF8" /><path d={`M${wave(2)} L360 380 L60 380 Z`} fill="#0EA5E9" opacity={0.55} /></g>
      <path d="M84 110 L108 346 Q110 360 124 360 H276 Q290 360 292 346 L316 110" fill="none" stroke="#64748B" strokeWidth={9} strokeLinejoin="round" />
      <path d="M286 124 L264 356 H276 Q290 360 292 346 L313 124Z" fill="#0F172A" opacity={0.13} /><path d="M108 138 L126 326" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><ellipse cx={200} cy={110} rx={118} ry={13} fill="none" stroke="#64748B" strokeWidth={9} />
      {hole > 0 && <g>
        <ellipse cx={299} cy={holeY} rx={6} ry={13} fill="#1E293B" />
        <path d={`M300 ${holeY - 9} C${340 + hole * 22} ${holeY - 6} ${356 + hole * 30} 340 ${362 + hole * 34} 412 L${340 + hole * 22} 412 C${340 + hole * 18} 350 ${326 + hole * 14} ${holeY + 16} 300 ${holeY + 9} Z`} fill="#38BDF8" />
        {Array.from({ length: 7 }, (_, i) => { const t = ((f + i * 6) % 40) / 40; return <circle key={i} cx={312 + t * (56 + hole * 34) + Math.sin(i * 9) * 12} cy={holeY + t * t * 124} r={5 - t * 2} fill="#7DD3FC" />; })}
      </g>}
      <ellipse cx={360 + hole * 10} cy={414} rx={70 * Math.min(1, hole)} ry={10} fill="#7DD3FC" opacity={0.7} />
      {patch > 0 && <g transform={`translate(296 ${holeY}) rotate(-20) scale(${patch})`}><rect x={-14} y={-34} width={28} height={68} rx={13} fill="#FBBF24" /><rect x={-9} y={-10} width={18} height={20} rx={3} fill="#FEF3C7" /></g>}
    </svg>
  );
};

/* ---- Phễu 4 tầng ---- */
const STEPS: [string, number, string][] = [["Xem sản phẩm", 82, SKY], ["Thêm vào giỏ", 36, "#6366F1"], ["Tới bước trả tiền", 12, AMBER], ["Mua xong", 9, EMERALD]];
const KEEP = [44, 33, 75];
const Funnel: React.FC<{ at: number[]; rate?: (number | undefined)[]; hot?: number; W?: number; H?: number; vals?: number[]; names?: boolean }> = ({ at, rate = [], hot, W = 760, H = 620, vals = [82, 36, 12, 9], names = true }) => {
  const f = useCurrentFrame();
  const rh = H / 4, bh = rh * 0.62, half = (v: number) => Math.max(26, (v / 82) * (W / 2)), cx = W / 2;
  const on = hot !== undefined && f >= hot;
  return (
    <svg width={W + 560} height={H} style={{ overflow: "visible", display: "block" }}>
      {STEPS.map(([n, , c], i) => {
        const k = lerp(f, at[i], at[i] + 18, 0, 1), h = half(vals[i]) * k, y = i * rh;
        const nx = i < 3 ? half(vals[i + 1]) : 0, kn = i < 3 ? lerp(f, at[i + 1], at[i + 1] + 18, 0, 1) : 0, bad = on && i === 1;
        return (
          <g key={n} opacity={0 + (1 - 0) * ti(f, at[i])}>
            {i < 3 && kn > 0 && <path d={`M${cx - half(vals[i])} ${y + bh} L${cx + half(vals[i])} ${y + bh} L${cx + nx} ${y + rh} L${cx - nx} ${y + rh} Z`} fill={bad ? "#FCA5A5" : c} opacity={bad ? 0.55 + 0.2 * Math.sin(f / 5) : 0.16 * kn} />}
            <rect x={cx - h} y={y} width={h * 2} height={bh} rx={12} fill={c} />
            <text x={cx} y={y + bh / 2 + 13} textAnchor="middle" style={{ font: `800 ${vals[i] < 20 ? 26 : 38}px ${DISPLAY}` }} fill={vals[i] < 20 ? C.ink : "#fff"} dx={vals[i] < 20 ? half(vals[i]) + 60 : 0}>{dot(vals[i] * 1000)}</text>
            {names && <text x={W + 40} y={y + bh / 2 + 12} style={{ font: `700 34px ${FONT}` }} fill={C.ink}>{n}</text>}
            {i < 3 && rate[i] !== undefined && f >= rate[i]! && <g opacity={lerp(f, rate[i]!, rate[i]! + 10, 0, 1)}>
              <rect x={W + 40} y={y + bh + 1} width={i === 1 ? 236 : 170} height={rh - bh - 2} rx={18} fill={i === 1 && on ? C.bad : "#F5F5F4"} />
              <text x={W + 60} y={y + bh + (rh - bh) / 2 + 11} style={{ font: `700 32px ${FONT}` }} fill={i === 1 && on ? "#fff" : C.ink2}>giữ {KEEP[i]}%{i === 1 && on ? " ← rò" : ""}</text>
            </g>}
          </g>
        );
      })}
    </svg>
  );
};

/* ---------- 00. Xô thủng ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const v = lerp(f, s(b, 1, 0.6), s(b, 1, 2.8), 40, 82);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 200, top: 170, width: 460 }}><Card style={{ padding: 36, height: 540, boxSizing: "border-box", textAlign: "center" }}><Icon name="money" size={110} color={ROSE} /><div style={{ font: `600 32px ${FONT}`, color: C.ink2, marginTop: 10 }}>Tiền quảng cáo</div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 24, height: 230, marginTop: 10 }}><div style={{ width: 90, height: 100, borderRadius: 14, background: "#D6D3D1" }} /><div style={{ width: 90, height: lerp(f, w(b, 0, "gấp"), w(b, 0, "gấp") + 24, 0, 200), borderRadius: 14, background: ROSE }} /></div><div style={{ font: `800 40px ${DISPLAY}`, color: ROSE, marginTop: 10 }}>×2</div></Card></Pop>
        <Pop at={s(b, 1)} style={{ left: 730, top: 170, width: 460 }}><Card style={{ padding: 36, height: 540, boxSizing: "border-box", textAlign: "center" }}><Icon name="phoneLive" size={110} color={SKY} /><div style={{ font: `600 32px ${FONT}`, color: C.ink2, marginTop: 10 }}>Lượt xem sản phẩm</div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 24, height: 230, marginTop: 10 }}><div style={{ width: 90, height: 98, borderRadius: 14, background: "#D6D3D1" }} /><div style={{ width: 90, height: (v / 82) * 200, borderRadius: 14, background: SKY }} /></div><div style={{ font: `800 40px ${DISPLAY}`, color: "#0369A1", marginTop: 10 }}>{dot(v * 1000)}</div></Card></Pop>
        <Pop at={w(b, 2, "doanh")} style={{ left: 1260, top: 170, width: 460 }}><Card style={{ padding: 36, height: 540, boxSizing: "border-box", textAlign: "center", border: `3px solid ${C.bad}` }}><Icon name="receipt" size={110} color={EMERALD} /><div style={{ font: `600 32px ${FONT}`, color: C.ink2, marginTop: 10 }}>Doanh thu</div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 24, height: 230, marginTop: 10 }}><div style={{ width: 90, height: 130, borderRadius: 14, background: "#D6D3D1" }} /><div style={{ width: 90, height: lerp(f, w(b, 2, "gần"), w(b, 2, "gần") + 16, 0, 134), borderRadius: 14, background: EMERALD }} /></div><div style={{ font: `800 40px ${DISPLAY}`, color: C.bad, marginTop: 10 }}>đứng im</div></Card></Pop>
        <Note left={200} top={760}>xám: tháng trước · màu: tháng này · tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 420, top: 310 }}><Person size={340} shirt={AMBER} mood="worried" /></Pop>
        <Pop at={w(b, 3, "quảng")} style={{ left: 840, top: 330, width: 720 }}><Card style={{ padding: "40px 46px", font: `800 56px/1.3 ${DISPLAY}`, letterSpacing: "-.02em" }}>Quảng cáo dở,<br />{f >= s(b, 4) ? <Strike at={s(b, 4)}>đổi agency</Strike> : "đổi agency"}</Card></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 280, top: 210 }}><Bucket size={610} level={0.5 + 0.03 * Math.sin(f / 20)} flow={lerp(f, s(b, 6), s(b, 6, 1), 0.6, 1.9)} hole={lerp(f, s(b, 6, 0.3), s(b, 6, 1.3), 0.7, 1.8)} /></Pop>
        <Pop at={s(b, 5, 0.5)} style={{ left: 1090, top: 300, width: 680, font: `800 76px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>Bơm nước vào<br /><Acc c={C.bad}>xô thủng</Acc></Pop>
        <Pop at={s(b, 6)} style={{ left: 1090, top: 540, font: `600 42px/1.5 ${FONT}`, color: C.ink2 }}>vòi: quảng cáo<br />lỗ: chỗ khách bỏ đi</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Vẽ phễu ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const at = [w(b, 1, "xem"), w(b, 1, "thêm"), w(b, 1, "tới"), w(b, 1, "rồi")];
  const ics: ["phoneLive" | "box" | "money" | "clap", string][] = [["phoneLive", "Xem sản phẩm"], ["box", "Thêm vào giỏ"], ["money", "Tới bước trả tiền"], ["clap", "Mua xong"]];
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={150} size={50}>Muốn thấy lỗ thủng, phải <Acc>vẽ cái phễu</Acc></Mid>
        {ics.map(([ic, t], i) => <Pop key={t} at={at[i]} style={{ left: 160 + i * 410, top: 290, width: 370 }}><Card style={{ padding: "36px 20px", textAlign: "center" }}><Icon name={ic} size={120} color={STEPS[i][2]} /><div style={{ font: `700 32px ${FONT}`, marginTop: 14 }}>{t}</div></Card>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 6, marginTop: 24, height: 130, alignContent: "flex-start" }}>{Array.from({ length: [24, 11, 4, 3][i] }, (_, q) => <div key={q} style={{ width: 26, height: 26, borderRadius: "50%", background: STEPS[i][2], opacity: lerp(f, s(b, 2) + q, s(b, 2) + q + 6, 0, 1) }} />)}</div></Pop>)}
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 750, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={34}>Bước sau ít người hơn: bình thường</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 330, top: 160 }}><Funnel at={[w(b, 4, "82"), w(b, 4, "36"), w(b, 4, "12"), w(b, 4, "9")]} /></Pop>
        <Phase from={s(b, 5)} to={s(b, 6) - 2}><Pop at={s(b, 5)} style={{ left: 330, top: 800, width: 760, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={34}>“Có 9.000 thôi à?”</Tag></Pop></Phase>
        <Pop at={w(b, 6, "mà")} style={{ left: 330, top: 800, width: 1200, textAlign: "center" }}><Tag color="#fff" bg={C.acc} size={36}>nhìn tỷ lệ giữa hai tầng</Tag></Pop>
        <Note left={1500} top={860}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02. Tỷ lệ, và so với ai ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 7) - 2}>
        <Pop at={0} style={{ left: 120, top: 160 }}><Funnel at={[0, 0, 0, 0]} rate={[w(b, 0, "44"), w(b, 1, "33"), w(b, 2, "75")]} hot={s(b, 6)} W={700} /></Pop>
        <Pop at={s(b, 3)} style={{ left: 1260, top: 200, width: 540 }}><Card style={{ padding: "28px 34px" }}><div style={{ font: `700 34px ${FONT}` }}>Xem → Giỏ: rớt 56%</div><div style={{ font: `500 30px ${FONT}`, color: C.ink2, marginTop: 8 }}>chỉ lướt xem, chưa đáng lo</div></Card></Pop>
        <Pop at={s(b, 5)} style={{ left: 1260, top: 380, width: 540 }}><Card style={{ padding: "28px 34px", border: `3px solid ${f >= s(b, 6) ? C.bad : C.line}` }}><div style={{ font: `700 34px ${FONT}` }}>Giỏ → Trả tiền: rớt 67%</div><div style={{ font: `500 30px ${FONT}`, color: C.ink2, marginTop: 8 }}>đã có ý định mua</div><div style={{ display: "flex", gap: 14, marginTop: 20 }}>{[0, 1, 2].map((i) => <div key={i} style={{ opacity: i && f >= s(b, 6) ? 0.22 : 1 }}><Icon name="box" size={100} color={AMBER} /></div>)}</div></Card></Pop>
        <Note left={1260} top={800}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={140} size={48}>Bất thường <Acc>so với cái gì?</Acc></Mid>
        <Mid at={s(b, 7, 0.8)} top={215} size={34} color={C.ink3}>Giỏ → Trả tiền, tỷ lệ rớt của chính shop</Mid>
        {([["Ba tháng trước", 48, "#A8A29E", s(b, 8)], ["Bây giờ", 67, C.bad, s(b, 9)]] as [string, number, string, number][]).map(([t, v, c, at], i) => (
          <Pop key={t} at={at} style={{ left: 560 + i * 440, top: 300, width: 360, height: 460 }}>
            <div style={{ position: "absolute", bottom: 60, left: 80, width: 200, height: lerp(f, at, at + 20, 0, v * 4.8), borderRadius: 18, background: c }} />
            <div style={{ position: "absolute", bottom: 74 + v * 4.8, left: 0, right: 0, textAlign: "center", font: `800 64px ${DISPLAY}`, letterSpacing: "-.02em", color: i ? C.bad : C.ink }}>{v}%</div>
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center", font: `700 34px ${FONT}` }}>{t}</div>
          </Pop>
        ))}
        <Pop at={s(b, 10)} style={{ left: 0, right: 0, top: 800, textAlign: "center" }}><Tag color="#fff" bg={C.bad} size={36}>có thứ gì đó vừa hỏng</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Vá đúng chỗ ---------- */
const Way: React.FC<{ x: number; at: number; title: string; from: number; to: number; tAt: number; res: string; gain: string; rAt: number; gAt: number; good?: boolean }> = ({ x, at, title, from, to, tAt, res, gain, rAt, gAt, good }) => {
  const f = useCurrentFrame();
  const v = lerp(f, tAt, tAt + 30, from, to), n = good ? 13.5 : 9.8, c = good ? EMERALD : "#A8A29E";
  return (
    <Pop at={at} style={{ left: x, top: 220, width: 740 }}>
      <Card style={{ padding: "34px 44px", height: 580, boxSizing: "border-box", border: f >= gAt && good ? `4px solid ${EMERALD}` : `1px solid ${C.line}` }}>
        <div style={{ font: `700 38px ${FONT}` }}>{title}</div>
        <div style={{ height: 40, borderRadius: 14, background: C.bg2, marginTop: 24, position: "relative" }}><div style={{ height: 40, borderRadius: 14, background: c, width: `${v}%` }} /><div style={{ position: "absolute", left: `${from}%`, top: -8, height: 56, borderLeft: `3px dashed ${C.ink2}` }} /></div>
        <div style={{ font: `700 34px ${FONT}`, color: C.ink2, marginTop: 14 }}>giữ {from}% → <span style={{ color: C.ink }}>{Math.round(v)}%</span></div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 26, height: 250, marginTop: 26 }}>
          <div style={{ width: 120, height: 9 * 15, borderRadius: 14, background: "#D6D3D1", display: "grid", placeItems: "end center", paddingBottom: 10, boxSizing: "border-box", font: `700 24px ${FONT}`, color: C.ink2 }}>9.000</div>
          <div style={{ width: 120, height: lerp(f, rAt, rAt + 22, 0, n * 15), borderRadius: 14, background: good ? EMERALD : "#78716C" }} />
          <Pop at={rAt + 8} style={{ position: "relative", marginBottom: 10 }}><div style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em" }}>{res}</div><div style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>đơn</div></Pop>
          <Pop at={gAt} style={{ position: "relative", marginBottom: 26, marginLeft: "auto" }}><Tag color={good ? "#fff" : C.ink2} bg={good ? EMERALD : C.bg2} size={44}>{gain}</Tag></Pop>
        </div>
      </Card>
    </Pop>
  );
};
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t8 = s(b, 8);
  return (
    <>
      <Phase from={0} to={t8 - 2}>
        <Mid at={0} top={130} size={48}>Vá chỗ nào thì <Acc>đáng tiền?</Acc></Mid>
        <Way x={200} at={s(b, 1)} title="Cách 1: bước Xem → Giỏ" from={44} to={48} tAt={w(b, 2, "kéo")} res="9.800" gain="+9%" rAt={s(b, 3)} gAt={w(b, 7, "một")} />
        <Way x={980} at={s(b, 4)} title="Cách 2: bước đang rò" from={33} to={50} tAt={s(b, 5)} res="13.500" gain="+50%" rAt={s(b, 6)} gAt={w(b, 7, "50")} good />
        <Note left={200} top={820}>giả sử hai bước còn lại giữ nguyên · số minh hoạ</Note>
      </Phase>
      <Phase from={t8}>
        <Pop at={t8} style={{ left: 330, top: 190 }}>
          <svg width={760} height={620} viewBox="0 0 760 620" style={{ overflow: "visible" }}>
            <ellipse cx={380} cy={596} rx={330} ry={14} fill="#1C1008" opacity={0.12} /><path d="M60 254 L380 40 L700 254 Z" fill="#D9694A" /><g stroke="#A8452B" strokeWidth={6} opacity={0.6} fill="none">{[0, 1, 2, 3].map((r) => <path key={r} d={`M${300 - r * 66} ${104 + r * 44} ` + Array.from({ length: 4 + r * 3 }, () => { const n = 4 + r * 3, l = (160 + r * 132) / n; return `q${l / 2} 18 ${l} 0`; }).join(" ")} />)}</g><path d="M380 40 L700 254 H560Z" fill="#1C1008" opacity={0.12} /><path d="M40 264 L380 40 L720 264" fill="none" stroke="#8C3A22" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M440 96 l30 -8 22 26 -20 30 -34 -10 Z" fill="#1C1917" />
            <rect x={110} y={250} width={540} height={340} fill="#FEF3C7" /><rect x={110} y={250} width={lerp(f, t8 + 6, t8 + 60, 20, 330)} height={340} fill="#86EFAC" /><path d="M110 250 H650 V282 H110Z" fill="#1C1008" opacity={0.13} /><rect x={110} y={568} width={540} height={24} fill="#1C1008" opacity={0.12} />
            <rect x={310} y={390} width={140} height={202} rx={8} fill="#6B4123" /><rect x={320} y={400} width={120} height={192} rx={6} fill="#A8703C" /><rect x={336} y={418} width={88} height={62} rx={6} fill="#1C1008" opacity={0.17} /><rect x={336} y={514} width={88} height={62} rx={6} fill="#1C1008" opacity={0.17} /><circle cx={422} cy={498} r={8} fill="#FBBF24" />
            {[160, 500].map((x) => <g key={x}><rect x={x} y={330} width={110} height={100} rx={8} fill="#BAE6FD" stroke="#fff" strokeWidth={12} /><path d={`M${x + 14} 420 L${x + 54} 340 H${x + 74} L${x + 34} 420Z`} fill="#fff" opacity={0.55} /><path d={`M${x + 55} 336 V424 M${x + 6} 380 H${x + 104}`} stroke="#fff" strokeWidth={7} /><rect x={x - 12} y={432} width={134} height={14} rx={5} fill="#D9BE9A" /></g>)}
            {Array.from({ length: 6 }, (_, i) => { const t = ((f + i * 9) % 54) / 54; return <path key={i} d={`M${462 + (i % 3) * 14} ${150 + t * 420} q-9 16 0 22 q9 -6 0 -22`} fill="#38BDF8" />; })}
            <ellipse cx={476} cy={596} rx={70} ry={10} fill="#38BDF8" opacity={0.6} />
          </svg>
        </Pop>
        <Pop at={t8 + 6} style={{ left: 1180, top: 330, font: `800 80px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Mái dột<br /><span style={{ color: C.ink3 }}>thì đừng<br />sơn tường</span></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Phóng to tầng rò ---------- */
const SUB: [string, number, string][] = [["Vào giỏ hàng", 36, "giữa"], ["Mở trang đặt hàng", 33, "mở"], ["Nhập xong địa chỉ", 18, "nhập"], ["Chọn vận chuyển", 14.5, "chọn"], ["Tới bước trả tiền", 12, "rồi"]];
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const hot = f >= s(b, 2);
  const Field: React.FC<{ y: number; t: string; v: string; at: number }> = ({ y, t, v, at }) => <div style={{ position: "absolute", left: 30, right: 30, top: y }}><div style={{ font: `600 20px ${FONT}`, color: C.ink3, marginBottom: 6 }}>{t}</div><div style={{ border: `2px solid ${C.line}`, borderRadius: 12, height: 52, padding: "0 14px", font: `600 24px/50px ${FONT}` }}>{v.slice(0, Math.floor(lerp(f, at, at + 26, 0, v.length)))}{f >= at && f < at + 34 && <span style={{ color: C.acc }}>|</span>}</div></div>;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Mid at={0} top={150} size={48}>Phóng to <Acc c={C.bad}>tầng đang rò</Acc></Mid>
        <div style={{ position: "absolute", left: 420, top: 270, transform: `scale(${lerp(f, 6, s(b, 1), 0.8, 1.05)})`, transformOrigin: "40% 40%" }}><Funnel at={[0, 0, 0, 0]} rate={[0, 0, 0]} hot={0} W={640} H={520} /></div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Mid at={s(b, 1)} top={110} size={44}>Giữa giỏ hàng và lúc trả tiền</Mid>
        <div style={{ position: "absolute", left: 180, top: 210, width: 1000 }}>
          {SUB.map(([t, v, k], i) => { const at = i ? w(b, 1, k) : s(b, 1), big = i === 2 && hot; return (
            <Pop key={t} at={at} style={{ position: "relative", display: "flex", alignItems: "center", gap: 24, height: 112 }}>
              <span style={{ width: 320, textAlign: "right", font: `700 32px ${FONT}`, color: big ? C.bad : C.ink }}>{t}</span>
              <div style={{ height: 70, borderRadius: 14, background: big ? C.bad : "#6366F1", opacity: big || !hot ? 1 : 0.45, width: lerp(f, at, at + 16, 0, v * 13) }} /><span style={{ font: `800 34px ${DISPLAY}` }}>{String(v).replace(".", ",")}k</span>
              {i === 2 && <Pop at={s(b, 2, 0.5)} style={{ position: "relative" }}><Tag color="#fff" bg={C.bad} size={28}>mất 15.000 khách</Tag></Pop>}
            </Pop>); })}
        </div>
        <Pop at={s(b, 3)} style={{ left: 1300, top: 170, width: 400, height: 640 }}>
          <div style={{ width: 400, height: 640, borderRadius: 50, background: "#1C1917", padding: 14, boxSizing: "border-box" }}><div style={{ position: "relative", height: "100%", borderRadius: 38, background: "#fff", overflow: "hidden" }}>
            <div style={{ padding: "30px 30px 0", font: `700 28px ${FONT}` }}>Địa chỉ giao hàng</div>
            <Field y={90} t="Tỉnh" v="Bac Ninh" at={w(b, 3, "tỉnh")} /><Field y={190} t="Xã / phường" v="Thuan Thnh" at={w(b, 3, "xã")} /><Field y={290} t="Số nhà, đường" v="so 12 ngo ..." at={w(b, 3, "số")} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 200, background: "#E7E5E4", padding: 10, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 8 }}>{["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((r, ri) => <div key={r} style={{ display: "flex", justifyContent: "center", gap: 5 }}>{r.split("").map((c, ci) => <div key={c} style={{ width: 30, height: 50, borderRadius: 6, background: f >= s(b, 3) && (Math.floor(f / 4) * 7 + 3) % 26 === ri * 10 + ci ? C.accSoft : "#fff", display: "grid", placeItems: "center", font: `500 20px ${FONT}` }}>{c}</div>)}</div>)}</div>
          </div></div>
        </Pop>
        <Note left={180} top={840}>nghìn khách · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 200, textAlign: "center" }}><Tag color={C.ink3} bg={C.bg2} size={44}><Strike at={s(b, 4, 1.2)}>“Khách không mua”</Strike></Tag></Pop>
        <Pop at={s(b, 5)} style={{ left: 360, top: 340, width: 1200 }}><Card style={{ padding: "50px 60px", display: "flex", alignItems: "center", gap: 50, border: `3px solid ${EMERALD}` }}><Icon name="wrench" size={150} color={EMERALD} /><div><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Việc cần làm</div><div style={{ font: `800 62px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 6 }}>Cho chọn sẵn địa chỉ, khỏi gõ</div></div></Card></Pop>
        <Pop at={w(b, 5, "chọn")} style={{ left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", gap: 20 }}>{["Tỉnh", "Xã / phường"].map((t) => <div key={t} style={{ background: "#fff", border: `2px solid ${C.line}`, borderRadius: 16, padding: "20px 30px", font: `600 34px ${FONT}` }}>{t} <span style={{ color: C.acc, marginLeft: 30 }}>▾</span></div>)}</Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Mid at={s(b, 6)} top={160} size={48}>Hai chỗ rò <Acc>hay gặp nữa</Acc></Mid>
        <Pop at={w(b, 6, "phí")} style={{ left: 270, top: 290, width: 660 }}><Card style={{ padding: 50, height: 440, boxSizing: "border-box", textAlign: "center" }}><Icon name="ship" size={170} color={ROSE} /><div style={{ font: `700 42px/1.35 ${FONT}`, marginTop: 24 }}>Phí ship hiện ra<br />phút chót</div></Card></Pop>
        <Pop at={w(b, 6, "bắt")} style={{ left: 990, top: 290, width: 660 }}><Card style={{ padding: 50, height: 440, boxSizing: "border-box", textAlign: "center" }}><Icon name="lock" size={170} color={AMBER} /><div style={{ font: `700 42px/1.35 ${FONT}`, marginTop: 24 }}>Bắt đăng ký<br />mới cho mua</div></Card></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const col = (t: string, vs: number[], x: number, at: number, bad: boolean) => (
    <Pop at={at} style={{ left: x, top: 0, width: 520 }}>
      <div style={{ font: `700 30px ${FONT}`, marginBottom: 14 }}>{t}</div>
      {vs.map((v, i) => { const hot = i === 2, pc = i ? Math.round((v / vs[i - 1]) * 100) : 100; return <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, height: 74 }}><div style={{ height: 50, borderRadius: 10, minWidth: 8, width: (v / vs[0]) * 330 * lerp(f, at + i * 5, at + i * 5 + 16, 0, 1), background: hot && bad ? C.bad : STEPS[i][2] }} /><span style={{ font: `700 26px ${FONT}`, color: hot && bad ? C.bad : C.ink2 }}>{i ? `giữ ${pc}%` : `${String(v).replace(".", ",")}k`}</span></div>; })}
    </Pop>
  );
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 130, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={92} /></Pop>
        <Pop at={w(b, 0, "khai")} style={{ left: 460, top: 300, width: 1000 }}>
          <AppWindow title="Advanced Analysis · Funnel" style={{ position: "relative" }}>
            <div style={{ padding: "20px 40px 30px", font: `600 30px ${FONT}` }}>
              {["Xem sản phẩm", "Thêm vào giỏ", "Tới bước trả tiền", "Mua xong"].map((t, i) => <Pop key={t} at={w(b, 0, "bước") + 14 + i * 8} style={{ position: "relative", display: "flex", gap: 22, alignItems: "center", height: 72, borderBottom: `1px solid ${C.line}` }}><span style={{ width: 44, height: 44, borderRadius: 14, background: STEPS[i][2], color: "#fff", display: "grid", placeItems: "center" }}>{i + 1}</span>{t}</Pop>)}
              <Pop at={w(b, 0, "tính")} style={{ position: "relative", display: "flex", justifyContent: "space-between", marginTop: 22 }}><span style={{ color: C.ink3 }}>Conversion Window</span><span>7 days</span></Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Pop at={s(b, 1)} style={{ left: 330, top: 120, width: 1260 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 32 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Vẽ phễu tháng này, bước nào rớt nhiều nhất, so điện thoại với máy tính</UserBubble></div>
              <Pop at={s(b, 2)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "26px 34px" }}>
                <div style={{ position: "relative", height: 360 }}>{col("Điện thoại", [62, 27, 6.75, 5.05], 0, s(b, 2, 0.3), f >= s(b, 3))}{col("Máy tính", [20, 9, 5.25, 3.95], 590, s(b, 2, 0.6), false)}</div>
                <Pop at={s(b, 3)} style={{ position: "relative", marginTop: 10 }}><Tag color={C.bad} bg="#FEF2F2" size={30}>Giỏ → Trả tiền: điện thoại giữ 25%, máy tính giữ 58%</Tag></Pop>
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Note left={330} top={860}>Funnel có từ gói SME Growth · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)}>
        {([["Máy", "chỉ ra chỗ rò", s(b, 4)], ["Bạn", "tự tay đi thử một vòng, rồi vá", s(b, 5)]] as [string, string, number][]).map(([a, t, at], i) => (
          <Pop key={a} at={at} style={{ left: 330, top: 240 + i * 270, width: 1260 }}><Card style={{ padding: "36px 50px", display: "flex", alignItems: "center", gap: 44, border: i ? `3px solid ${C.acc}` : undefined }}>{i ? <Person size={150} shirt={AMBER} mood="happy" /> : <Icon name="monitor" size={150} color="#78716C" />}<div><div style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>{a}</div><div style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{t}</div></div></Card></Pop>
        ))}
      </Phase>
    </>
  );
};

/* ---------- 05. Vá rồi hãy bơm ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const p = w(b, 2, "vá"), g = s(b, 3);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 280, top: 210 }}><Bucket size={610} level={lerp(f, p + 10, g + 50, 0.42, 0.95)} flow={f >= g ? 1.6 : 0.6} hole={lerp(f, p, p + 10, 1.2, 0)} patch={lerp(f, p, p + 12, 0, 1)} /></Pop>
        <Pop at={2} style={{ left: 1080, top: 240, font: `700 50px ${FONT}`, color: C.ink2 }}>Phễu nào cũng rò</Pop>
        <Pop at={s(b, 2)} style={{ left: 1080, top: 350, width: 720, font: `800 74px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>Chỗ nào rò <Acc c={C.bad}>nặng nhất?</Acc></Pop>
        <Pop at={p} style={{ left: 1080, top: 590 }}><Tag color="#92400E" bg="#FEF3C7" size={42}>1. vá chỗ đó trước</Tag></Pop>
        <Pop at={g} style={{ left: 1080, top: 680 }}><Tag color="#0369A1" bg="#E0F2FE" size={42}>2. rồi hãy bơm thêm</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}><OutroCard at={s(b, 4)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Vẽ phễu" },
  "02": { S: B02, tag: "Tỷ lệ giữa hai tầng" },
  "03": { S: B03, tag: "Vá đúng chỗ" },
  "04": { S: B04, tag: "Phóng to" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_FUNNEL = LV.total;
export const LongFunnel = LV.Video;
