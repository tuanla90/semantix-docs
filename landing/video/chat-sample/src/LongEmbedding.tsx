import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Big, Mid, Note, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/embedding-vector-search/timings.json";
import BJ from "../../videos/embedding-vector-search/beats.json";

/* BẢN DÀI "Embedding & Vector Search" (slug embedding-vector-search). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Toạ độ, vị trí điểm trên bản đồ là minh hoạ, vẽ 2 chiều cho dễ nhìn.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "embedding-vector-search");
joinPhrase(TM, ["năm", "triệu"], "5 triệu");

/* ---- Bản đồ nghĩa: nền giấy kẻ ô, vùng màu, ghim ---- */
type Region = { x: number; y: number; rx: number; ry: number; c: string; t?: string; at: number };
const MapBox: React.FC<{ W: number; H: number; regions?: Region[]; children?: React.ReactNode; pan?: number }> = ({ W, H, regions = [], children, pan = 0 }) => {
  const f = useCurrentFrame();
  const id = React.useId().replace(/:/g, "");
  return (
    <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}>
      <defs><clipPath id={id}><rect width={W} height={H} rx={28} /></clipPath></defs>
      <rect width={W} height={H} rx={28} fill="#F6F4EE" stroke="#E3DFD3" strokeWidth={3} />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: Math.ceil(W / 80) }, (_, i) => <line key={`v${i}`} x1={i * 80 + pan} x2={i * 80 + pan} y1={0} y2={H} stroke="#E9E5DA" strokeWidth={2} />)}
        {Array.from({ length: Math.ceil(H / 80) }, (_, i) => <line key={`h${i}`} x1={0} x2={W} y1={i * 80 + 40} y2={i * 80 + 40} stroke="#E9E5DA" strokeWidth={2} />)}
        {regions.map((r, i) => { const k = lerp(f, r.at, r.at + 20, 0, 1); return <g key={i} opacity={k}>{[1.18, 1, 0.78].map((m, j) => <ellipse key={j} cx={r.x} cy={r.y} rx={r.rx * m * (0.8 + 0.2 * k)} ry={r.ry * m * (0.8 + 0.2 * k)} fill={r.c} opacity={0.1 + j * 0.03} />)}{r.t && <text x={r.x} y={r.y - r.ry * 1.18 - 14} textAnchor="middle" style={{ font: `700 26px ${FONT}` }} fill={r.c}>{r.t}</text>}</g>; })}
        <g transform={`translate(${W - 62} 62)`}><circle r={34} fill="#fff" stroke="#E3DFD3" strokeWidth={3} /><path d="M0 -24 L8 0 H-8 Z" fill={ROSE} /><path d="M0 24 L8 0 H-8 Z" fill="#CBD5E1" /></g>
      </g>
      {children}
    </svg>
  );
};
/** ghim bản đồ + nhãn chữ, rơi xuống lúc at */
const Pin: React.FC<{ at: number; x: number; y: number; t: string; c: string; side?: 1 | -1; size?: number; dim?: number }> = ({ at, x, y, t, c, side = 1, size = 28, dim = 1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = lerp(f, at, at + 9, 0, 1), wd = t.length * size * 0.56 + 30;
  return (
    <g opacity={k * dim} transform={`translate(${x} ${y - (1 - k) * 46})`}>
      <ellipse cx={0} cy={2} rx={11} ry={4} fill="#000" opacity={0.14} />
      <path d="M0 0 C-6 -14 -20 -22 -20 -38 A20 20 0 0 1 20 -38 C20 -22 6 -14 0 0 Z" fill={c} /><circle cx={0} cy={-38} r={8} fill="#fff" />
      <rect x={side > 0 ? 26 : -26 - wd} y={-62} width={wd} height={size + 20} rx={12} fill="#fff" stroke="#E7E5E4" strokeWidth={2} />
      <text x={side > 0 ? 26 + wd / 2 : -26 - wd / 2} y={-62 + size + 5} textAnchor="middle" style={{ font: `700 ${size}px ${FONT}` }} fill={C.ink}>{t}</text>
    </g>
  );
};
const Link: React.FC<{ at: number; a: [number, number]; b: [number, number]; c?: string; w?: number }> = ({ at, a, b, c = C.acc, w: sw = 5 }) => {
  const f = useCurrentFrame(), k = lerp(f, at, at + 14, 0, 1);
  return k <= 0 ? null : <line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * k} y2={a[1] + (b[1] - a[1]) * k} stroke={c} strokeWidth={sw} strokeDasharray="12 9" strokeLinecap="round" />;
};
/** dãy số chạy */
const Vec: React.FC<{ seed: number; at: number; n?: number; size?: number }> = ({ seed, at, n = 6, size = 36 }) => {
  const f = useCurrentFrame();
  const settle = f - at;
  return <span style={{ font: `600 ${size}px 'DejaVu Sans Mono', monospace`, color: C.accInk, whiteSpace: "pre" }}>[{Array.from({ length: n }, (_, i) => { const t = settle > 8 + i * 4 ? 0 : Math.floor(f / 2); const v = Math.sin(seed * 12.9898 + i * 78.233 + t * 3.7) * 0.98; return `${v < 0 ? "-" : " "}${Math.abs(v).toFixed(2)}`; }).join(", ")}, …]</span>;
};

/* ---------- 00. Khách sộp = khách VIP? ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const q = "khách sộp mua nhiều", typed = q.slice(0, Math.floor(lerp(f, w(b, 0, "khách"), s(b, 1) - 8, 0, q.length)));
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Pop at={0} style={{ left: 410, top: 180, width: 1100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, height: 110, borderRadius: 55, background: "#fff", border: `3px solid ${C.acc}`, padding: "0 44px", boxSizing: "border-box", font: `600 46px ${FONT}`, boxShadow: "0 14px 40px rgba(0,0,0,.08)" }}>
            <svg width={46} height={46} viewBox="0 0 46 46"><circle cx={19} cy={19} r={14} fill="none" stroke={C.ink3} strokeWidth={5} /><path d="M30 30 L42 42" stroke={C.ink3} strokeWidth={6} strokeLinecap="round" /></svg>
            {typed}{f % 24 < 13 && <span style={{ color: C.acc, marginLeft: -20 }}>|</span>}
          </div>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 410, top: 340, width: 1100 }}>
          <Card style={{ padding: "16px 40px" }}>
            {([["Mã", "Nhóm khách", "Chi tiêu quý"], ["KH-018", "Khách VIP", "86 triệu"], ["KH-204", "Khách mới", "2 triệu"], ["KH-077", "Khách VIP", "71 triệu"], ["KH-311", "Khách ngủ đông", "0"]]).map((r, i) => {
              const hit = r[1] === "Khách VIP" && f >= s(b, 3), dim = i > 0 && r[1] !== "Khách VIP" && f >= s(b, 3);
              return <div key={i} style={{ display: "flex", padding: "17px 16px", borderRadius: 14, background: hit ? "#ECFDF5" : "transparent", opacity: dim ? 0.3 : 1, font: `${i ? 600 : 700} 32px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((c, j) => <span key={j} style={{ flex: 1, textAlign: j === 2 ? "right" : "left", color: i && j === 1 && r[1] === "Khách VIP" && f >= s(b, 2) ? "#047857" : undefined }}>{c}</span>)}</div>;
            })}
          </Card>
        </Pop>
        <Pop at={s(b, 1, 0.6)} style={{ left: 1545, top: 420, width: 260 }}><Tag color={C.bad} bg="#FEF2F2" size={28}>không có “sộp”</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 1545, top: 500 }}><Tag color={C.ok} bg="#ECFDF5" size={28}>✓ vẫn ra đúng</Tag></Pop>
        <Note left={410} top={820}>dữ liệu minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Pop at={s(b, 4)} style={{ left: 420, top: 330 }}><Person size={330} shirt={EMERALD} mood="neutral" /></Pop>
        <Pop at={s(b, 4, 0.4)} style={{ left: 820, top: 310, width: 700 }}><Card style={{ padding: 40 }}><div style={{ font: `600 30px ${FONT}`, color: C.ink3 }}>Bảng từ đồng nghĩa</div><div style={{ font: `800 60px ${DISPLAY}`, letterSpacing: "-.02em", marginTop: 16, height: 80 }}>{f >= s(b, 5) ? <Strike at={s(b, 5)}>sộp = VIP</Strike> : "sộp = VIP"}</div><Pop at={s(b, 5)} style={{ position: "relative", marginTop: 14 }}><Tag color={C.bad} bg="#FEF2F2" size={32}>chẳng ai khai gì</Tag></Pop></Card></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Mid at={s(b, 6)} top={120} size={46}>Máy không hiểu chữ “sộp”. Nó chỉ biết <Acc>toạ độ</Acc></Mid>
        <Pop at={s(b, 6, 0.3)} style={{ left: 360, top: 220 }}><MapBox W={1200} H={580} regions={[{ x: 590, y: 300, rx: 260, ry: 150, c: C.acc, at: w(b, 7, "nằm") }]}>
          <Link at={w(b, 7, "rất")} a={[470, 330]} b={[700, 290]} />
          <Pin at={w(b, 7, "toạ")} x={470} y={330} t="sộp" c={C.acc} side={-1} size={38} /><Pin at={w(b, 7, "nằm")} x={700} y={290} t="VIP" c={EMERALD} size={38} />
        </MapBox></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Chữ → số → toạ độ ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const rows = ["khách sộp", "khách VIP", "khách bỏ giỏ"];
  const near = lerp(f, s(b, 9), s(b, 9, 1.2), 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Mid at={0} top={150} size={54}>Máy không đọc chữ. <Acc>Nó đọc số.</Acc></Mid>
        {rows.map((t, i) => { const at = s(b, 2, 0.6 + i * 0.9); return (
          <React.Fragment key={t}>
            <Pop at={s(b, 1) + i * 4} style={{ left: 200, top: 290 + i * 140, width: 400 }}><Card style={{ padding: "26px 30px", font: `700 38px ${FONT}`, textAlign: "center" }}>{t}</Card></Pop>
            <Arrow at={at} x={625} y={338 + i * 140} w={90} color={C.acc} />
            <Pop at={at + 6} style={{ left: 745, top: 290 + i * 140, width: 990 }}><div style={{ background: C.accSoft, borderRadius: 18, padding: "0 30px", height: 98, boxSizing: "border-box", overflow: "hidden", display: "flex", alignItems: "center" }}><Vec seed={[1.0, 1.005, 5][i]} at={at + 6} size={35} /></div></Pop>
          </React.Fragment>); })}
        <Pop at={w(b, 2, "vài")} style={{ left: 745, top: 720, width: 990, textAlign: "center" }}><Tag color={C.ink2} bg={C.bg2} size={32}>mỗi câu: vài trăm tới vài nghìn con số</Tag></Pop>
        <Pop at={s(b, 3)} style={{ left: 200, top: 710, width: 400, textAlign: "center", font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em", color: C.acc }}>embedding</Pop>
        <Note left={200} top={840}>dãy số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Mid at={s(b, 4)} top={130} size={48}>Dãy số = <Acc>toạ độ</Acc></Mid>
        <Pop at={s(b, 5)} style={{ left: 160, top: 240 }}><MapBox W={770} H={430}><path d="M0 300 C200 240 330 330 770 220" stroke="#fff" strokeWidth={26} fill="none" /><path d="M260 0 C300 180 240 280 330 430" stroke="#fff" strokeWidth={18} fill="none" /><path d="M560 430 C520 360 640 320 770 340 V430 Z" fill="#BFDBFE" /><Pin at={s(b, 5) + 6} x={390} y={230} t="Quán cà phê" c={AMBER} size={34} /></MapBox><Pop at={w(b, 5, "kinh")} style={{ position: "relative", marginTop: 26, textAlign: "center" }}><Tag color={C.ink} bg={C.bg2} size={34}>21,03° Bắc · 105,85° Đông</Tag></Pop></Pop>
        <Pop at={s(b, 6)} style={{ left: 990, top: 240 }}><MapBox W={770} H={430} regions={[{ x: 390, y: 215, rx: 200, ry: 110, c: C.acc, at: s(b, 6) + 6 }]}><Pin at={s(b, 6) + 6} x={390} y={230} t="khách sộp" c={C.acc} size={34} /></MapBox><Pop at={w(b, 6, "toạ")} style={{ position: "relative", marginTop: 26, textAlign: "center" }}><Tag size={34}>toạ độ của ý nghĩa</Tag></Pop></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Pop at={s(b, 7)} style={{ left: 200, top: 200, width: 440, textAlign: "center" }}>
          <svg width={440} height={360}><path d="M60 320 V30 M60 320 H400" stroke={C.ink3} strokeWidth={6} strokeLinecap="round" />{[[150, 220], [230, 120], [320, 180]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={SKY} />)}</svg>
          <div style={{ font: `800 54px ${DISPLAY}` }}>2 chiều</div><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>bản đồ thường</div>
        </Pop>
        <Pop at={s(b, 8)} style={{ left: 740, top: 200, width: 440, textAlign: "center" }}>
          <svg width={440} height={360}>{Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * Math.PI * 2 + f / 300, k = lerp(f, s(b, 8) + i, s(b, 8) + i + 10, 0, 1), L = 90 + (Math.sin(i * 5.3) + 1) * 40; return <g key={i}><line x1={220} y1={180} x2={220 + Math.cos(a) * 170 * k} y2={180 + Math.sin(a) * 170 * k} stroke="#D6D3D1" strokeWidth={2} /><circle cx={220 + Math.cos(a) * L * k} cy={180 + Math.sin(a) * L * k} r={5} fill={C.acc} /></g>; })}</svg>
          <div style={{ font: `800 54px ${DISPLAY}`, color: C.acc }}>hàng trăm chiều</div><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>bản đồ nghĩa</div>
        </Pop>
        <Pop at={w(b, 9, "nhưng")} style={{ left: 1290, top: 200, width: 440, textAlign: "center" }}>
          <svg width={440} height={360}><line x1={80} y1={180} x2={80 + 280 * near} y2={180} stroke={EMERALD} strokeWidth={8} /><circle cx={80} cy={180} r={26} fill={C.acc} /><circle cx={360} cy={180} r={26} fill={EMERALD} />{Array.from({ length: 11 }, (_, i) => <line key={i} x1={80 + i * 28} x2={80 + i * 28} y1={214} y2={i % 5 ? 230 : 244} stroke={C.ink3} strokeWidth={4} opacity={near * 11 > i ? 1 : 0} />)}</svg>
          <div style={{ font: `800 54px ${DISPLAY}`, color: "#047857" }}>vẫn đo được</div><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>khoảng cách</div>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Bản đồ nghĩa ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const Q: [number, number] = [560, 360], qa = w(b, 5, "thành"), nb = w(b, 5, "tìm");
  const A: [string, number, number, string, 1 | -1][] = [["khách sộp", 400, 270, "sộp", -1], ["khách VIP", 640, 220, "vip", 1], ["khách chi đậm", 700, 420, "chi", 1]];
  const Z: [string, number, number, string, 1 | -1][] = [["khách bỏ giỏ hàng", 1160, 470, "giỏ", 1], ["khách không quay lại", 1100, 610, "quay", 1]];
  return (
    <>
      <Phase from={0} to={s(b, 8) - 2}>
        <Mid at={0} top={96} size={46}><Swap at={0} base={<>Gần nghĩa → <Acc>nằm gần nhau</Acc></>} steps={[[s(b, 7), <Acc>vector search</Acc>]]} /></Mid>
        <Pop at={0} style={{ left: 180, top: 190 }}>
          <MapBox W={1560} H={660} regions={[{ x: 560, y: 310, rx: 300, ry: 165, c: C.acc, t: "khách chi nhiều", at: w(b, 2, "tụm") }, { x: 1220, y: 530, rx: 250, ry: 105, c: ROSE, t: "khách rời đi", at: w(b, 3, "tụm") }]}>
            {A.map(([t, x, y]) => <Link key={t} at={nb} a={Q} b={[x, y - 10]} c={EMERALD} />)}
            {A.map(([t, x, y, k, sd]) => <Pin key={t} at={w(b, 2, k)} x={x} y={y} t={t} c={f >= nb ? EMERALD : C.acc} side={sd} size={30} />)}
            {Z.map(([t, x, y, k, sd]) => <Pin key={t} at={w(b, 3, k)} x={x} y={y} t={t} c={ROSE} side={sd} size={30} dim={f >= nb ? 0.35 : 1} />)}
            {f >= qa && <g><circle cx={Q[0]} cy={Q[1]} r={18 + ((f - qa) % 40)} fill="none" stroke={AMBER} strokeWidth={4} opacity={1 - ((f - qa) % 40) / 40} /><circle cx={Q[0]} cy={Q[1]} r={18} fill={AMBER} stroke="#fff" strokeWidth={5} /></g>}
          </MapBox>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 220, top: 740 }}><div style={{ background: AMBER, color: "#fff", borderRadius: 24, padding: "18px 30px", font: `700 34px ${FONT}` }}>“ai mua nhiều nhất quý này?”</div></Pop>
        <Note left={1230} top={862}>vẽ 2 chiều cho dễ nhìn · vị trí minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 8)}>
        {([["So mặt chữ", s(b, 8), "sộp ≠ VIP", w(b, 9, "không"), "0 kết quả", C.bad], ["So ý", s(b, 10), "sộp ≈ VIP", s(b, 10, 0.6), "ra đúng nhóm", EMERALD]] as [string, number, string, number, string, string][]).map(([t, at, eq, a2, r, c], i) => (
          <Pop key={t} at={at} style={{ left: 200 + i * 790, top: 240, width: 730 }}><Card style={{ padding: 50, height: 500, boxSizing: "border-box", textAlign: "center", border: i ? `3px solid ${EMERALD}` : undefined }}><div style={{ font: `600 38px ${FONT}`, color: C.ink2 }}>{i ? "Vector search" : "Tìm kiểu cũ"}: <b style={{ color: C.ink }}>{t.toLowerCase()}</b></div><div style={{ font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em", margin: "70px 0 50px", whiteSpace: "nowrap" }}>{eq}</div><Pop at={a2} style={{ position: "relative" }}><Tag color="#fff" bg={c} size={42}>{r}</Tag></Pop></Card></Pop>
        ))}
      </Phase>
    </>
  );
};

/* ---------- 03. Nằm dưới RAG ---------- */
const DOCS = Array.from({ length: 70 }, (_, i) => { const a = i * 2.39996, r = 34 * Math.sqrt(i + 0.6); return [Math.cos(a) * r * 1.35, Math.sin(a) * r * 0.92] as [number, number]; });
const DC = [SKY, EMERALD, C.acc, ROSE, AMBER];
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const pick = [3, 8, 11], t1 = s(b, 4), t2 = s(b, 5), t3 = s(b, 6), get = w(b, 5, "lấy");
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Big at={0} top={260} size={110}><Acc>RAG</Acc></Big>
        <Mid at={w(b, 0, "tức")} top={430} size={50}>cho AI <Acc>tra tài liệu</Acc> trước khi trả lời</Mid>
        <Pop at={w(b, 0, "tra")} style={{ left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 40 }}><Icon name="doc" size={130} color={SKY} /><Icon name="doc" size={130} color={EMERALD} /><Icon name="doc" size={130} color={ROSE} /></Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Mid at={s(b, 1)} top={130} size={48}>Hàng nghìn đoạn, <Acc c={C.bad}>đọc được chừng này</Acc></Mid>
        <div style={{ position: "absolute", left: 170, top: 240, width: 1000, display: "flex", flexWrap: "wrap", gap: 12 }}>{Array.from({ length: 84 }, (_, i) => <div key={i} style={{ width: 58, height: 70, borderRadius: 8, background: "#fff", border: `2px solid ${C.line}`, boxSizing: "border-box", padding: 9, opacity: lerp(f, s(b, 1) + i * 0.5, s(b, 1) + i * 0.5 + 6, 0, 1) }}>{[0.9, 0.7, 0.8].map((k, j) => <div key={j} style={{ height: 6, borderRadius: 3, marginBottom: 7, width: `${k * 100}%`, background: DC[i % 5], opacity: 0.6 }} />)}</div>)}</div>
        <Arrow at={s(b, 2)} x={1190} y={500} w={130} color={C.bad} />
        <Pop at={s(b, 2)} style={{ left: 1360, top: 330, width: 380, height: 340 }}><div style={{ width: 380, height: 340, boxSizing: "border-box", border: `6px dashed ${C.acc}`, borderRadius: 30, padding: 30, textAlign: "center", background: "#fff" }}><Icon name="brain" size={110} color={ROSE} /><div style={{ font: `700 36px/1.3 ${FONT}`, marginTop: 18 }}>một lượt đọc<br />của AI</div></div></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 7) - 2}>
        <div style={{ position: "absolute", left: 160, top: 130, display: "flex", gap: 20 }}>{([["1. Đặt sẵn tài liệu", t1], ["2. Lấy đoạn gần nhất", t2], ["3. Đọc rồi trả lời", t3]] as [string, number][]).map(([t, at], i, arr) => { const on = f >= at && (i === 2 || f < arr[i + 1][1]); return <Pop key={t} at={at} style={{ position: "relative" }}><Tag color={on ? "#fff" : C.accInk} bg={on ? C.acc : C.accSoft} size={34}>{t}</Tag></Pop>; })}</div>
        <Pop at={s(b, 3)} style={{ left: 160, top: 230 }}><MapBox W={960} H={600}>
          {DOCS.map(([x, y], i) => { const at = t1 + i * 0.9, sel = pick.includes(i) && f >= get; return f < at ? null : <g key={i} transform={`translate(${480 + x} ${310 + y}) scale(${sel ? 1.5 : 1})`} opacity={(f >= get && !sel ? 0.28 : 1) * lerp(f, at, at + 6, 0, 1)}><rect x={-13} y={-17} width={26} height={34} rx={4} fill="#fff" stroke={sel ? EMERALD : "#D6D3D1"} strokeWidth={sel ? 4 : 2} /><path d="M-7 -8 H7 M-7 0 H4 M-7 8 H6" stroke={sel ? EMERALD : DC[i % 5]} strokeWidth={3} /></g>; })}
          {pick.map((i) => <Link key={i} at={get} a={[424, 372]} b={[480 + DOCS[i][0], 310 + DOCS[i][1]]} c={EMERALD} />)}
          {f >= t2 && <circle cx={424} cy={372} r={16} fill={AMBER} stroke="#fff" strokeWidth={5} />}
        </MapBox></Pop>
        <Pop at={t2} style={{ left: 1180, top: 240, width: 560 }}><div style={{ background: AMBER, color: "#fff", borderRadius: 24, padding: "22px 30px", font: `700 34px/1.3 ${FONT}` }}>“Khách trả hàng trong mấy ngày?”</div></Pop>
        <Pop at={t3} style={{ left: 1180, top: 390, width: 560 }}><Card style={{ padding: "24px 30px" }}><div style={{ display: "flex", gap: 14 }}>{pick.map((i) => <Icon key={i} name="doc" size={78} color={EMERALD} />)}<span style={{ font: `800 54px ${DISPLAY}`, color: C.ink3, margin: "4px 10px" }}>→</span><Icon name="brain" size={78} color={ROSE} /></div></Card></Pop>
        <Pop at={w(b, 6, "trả")} style={{ left: 1180, top: 550, width: 560 }}><Card style={{ padding: "28px 34px", border: `3px solid ${EMERALD}` }}><div style={{ font: `700 38px/1.35 ${FONT}` }}>Trong 7 ngày, còn nguyên tem.</div><div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 10 }}>theo Chính sách đổi trả, mục 2</div></Card></Pop>
        <Note left={160} top={850}>ví dụ minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <svg width={1920} height={900} style={{ position: "absolute", left: 0, top: 0 }}>
          {[0, 1, 2, 3].map((k) => { const x = 300 + k * 350, hot = k === 2 && f >= w(b, 7, "đi"); return <g key={k}><rect x={x} y={270} width={270} height={430} rx={10} fill={hot ? "#EDE9FE" : "#F5F5F4"} stroke={hot ? C.acc : "#A8A29E"} strokeWidth={8} />{[0, 1, 2].map((r) => <g key={r}><rect x={x} y={270 + (r + 1) * 140} width={270} height={10} fill={hot ? C.acc : "#A8A29E"} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={x + 16 + i * 30} y={270 + (r + 1) * 140 - 90 - ((i * 7 + r + k) % 4) * 8} width={24} height={90 + ((i * 7 + r + k) % 4) * 8} rx={3} fill={hot ? DC[(i + r) % 5] : ["#D6D3D1", "#E7E5E4", "#C7C3BE"][(i + r) % 3]} />)}</g>)}</g>; })}
        </svg>
        <div style={{ position: "absolute", left: lerp(f, w(b, 7, "đi"), w(b, 7, "đi") + 34, 130, 1035), top: 560 }}><Person size={250} shirt={C.acc} mood="happy" walk={f >= w(b, 7, "đi") && f < w(b, 7, "đi") + 34 ? f : undefined} /></div>
        <Mid at={s(b, 7)} top={150} size={48}>Vector search: khả năng <Acc>đi đúng tới kệ</Acc></Mid>
      </Phase>
    </>
  );
};

/* ---------- 04. Gần nghĩa ≠ đúng ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const far = lerp(f, s(b, 8), s(b, 8, 1.4), 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Big at={s(b, 1)} top={330} size={110}>Gần nghĩa <Acc c={C.bad}>≠</Acc> đúng</Big>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Mid at={s(b, 2)} top={110} size={46}>Ngược nhau, mà <Acc c={C.bad}>nằm sát nhau</Acc></Mid>
        <Pop at={s(b, 2)} style={{ left: 260, top: 210 }}><MapBox W={1400} H={620} regions={[{ x: 460, y: 220, rx: 290, ry: 110, c: SKY, t: "chủ đề: doanh thu", at: w(b, 3, "vì") }, { x: 930, y: 470, rx: 300, ry: 90, c: AMBER, t: "chủ đề: giá trị đơn", at: s(b, 4, 1.4) }]}>
          <Link at={w(b, 3, "sát")} a={[400, 240]} b={[500, 240]} c={C.bad} w={7} />
          <Pin at={w(b, 2, "tăng")} x={390} y={250} t="doanh thu tăng ▲" c={EMERALD} side={-1} size={30} /><Pin at={w(b, 2, "giảm")} x={510} y={250} t="doanh thu giảm ▼" c={C.bad} size={30} />
          <Link at={s(b, 4, 1.4)} a={[880, 490]} b={[980, 490]} c={C.bad} w={7} />
          <Pin at={w(b, 4, "đơn")} x={870} y={500} t="đơn trên 5 triệu" c={EMERALD} side={-1} size={30} /><Pin at={w(b, 4, "dưới")} x={990} y={500} t="đơn dưới 5 triệu" c={C.bad} size={30} />
        </MapBox></Pop>
        <Note left={260} top={850}>vị trí minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Pop at={s(b, 5)} style={{ left: 200, top: 260, width: 660 }}><Card style={{ padding: 46, height: 440, boxSizing: "border-box", textAlign: "center" }}><Icon name="target" size={150} color={C.acc} /><div style={{ font: `600 34px ${FONT}`, color: C.ink3, marginTop: 20 }}>Bản đồ nghĩa</div><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.02em", marginTop: 8 }}>đúng chủ đề</div></Card></Pop>
        <Arrow at={s(b, 6)} x={890} y={480} w={130} color={C.ink3} />
        <Pop at={s(b, 6)} style={{ left: 1060, top: 260, width: 660 }}><Card style={{ padding: 46, height: 440, boxSizing: "border-box", textAlign: "center", border: `3px solid ${EMERALD}` }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 20, height: 150, alignItems: "center" }}>{([["> <", "trên"], ["▲▼", "tăng"], ["+ −", "cộng"]] as [string, string][]).map(([t, k]) => <Pop key={t} at={w(b, 6, k)} style={{ position: "relative" }}><div style={{ width: 150, height: 120, borderRadius: 22, background: "#ECFDF5", color: "#047857", display: "grid", placeItems: "center", font: `800 52px ${FONT}` }}>{t}</div></Pop>)}</div>
          <div style={{ font: `600 34px ${FONT}`, color: C.ink3, marginTop: 20 }}>Bước sau</div><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.02em", marginTop: 8 }}>luật rõ ràng</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={130} size={46}><Swap at={s(b, 7)} base={<>Mô hình <Acc c="#047857">rành tiếng Việt</Acc></>} steps={[[s(b, 8), <>Mô hình <Acc c={C.bad}>học ít tiếng Việt</Acc></>]]} /></Mid>
        <Pop at={s(b, 7)} style={{ left: 310, top: 230 }}><MapBox W={1300} H={570}>
          <line x1={580 - far * 400} y1={320 + far * 150} x2={720 + far * 330} y2={300 - far * 130} stroke={far > 0.1 ? C.bad : EMERALD} strokeWidth={6} strokeDasharray="12 9" />
          <Pin at={s(b, 7) + 6} x={580 - far * 400} y={320 + far * 150} t="sộp" c={C.acc} side={far > 0.3 ? 1 : -1} size={38} /><Pin at={s(b, 7) + 10} x={720 + far * 330} y={300 - far * 130} t="VIP" c={EMERALD} size={38} />
        </MapBox></Pop>
        <Note left={310} top={820}>vị trí minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}><Pop at={2} style={{ left: 0, right: 0, top: 330, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={120} /></Pop><Mid at={w(b, 0, "mỗi")} top={540} size={44} color={C.ink2}>mỗi thứ một việc</Mid></Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 160, top: 180, width: 760 }}>
          <AppWindow title="Knowledge Bases · Nhân sự" style={{ position: "relative" }}>
            <div style={{ padding: "22px 34px 30px", font: `600 30px ${FONT}` }}>
              {["Quy định nghỉ phép.pdf", "Thưởng Tết.docx", "Nhân viên mới.pdf"].map((t, i) => { const at = w(b, 1, "tải") + i * 6, done = f >= w(b, 1, "đặt") + i * 8; return <Pop key={t} at={at} style={{ position: "relative", display: "flex", alignItems: "center", gap: 20, height: 96, borderBottom: `1px solid ${C.line}` }}><Icon name="doc" size={56} color={[SKY, AMBER, EMERALD][i]} />{t}<span style={{ marginLeft: "auto" }}><Tag color={done ? C.ok : C.ink3} bg={done ? "#ECFDF5" : C.bg2} size={24}>{done ? "Synced" : "Syncing"}</Tag></span></Pop>; })}
            </div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 980, top: 180, width: 780 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 30 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Lính mới có tiền Tết không ạ?</UserBubble></div>
              <Pop at={w(b, 2, "trợ")} style={{ position: "relative", marginTop: 22, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "24px 30px" }}><div style={{ font: `600 32px/1.45 ${FONT}` }}>Có, nếu vào làm ít nhất 3 tháng trước Tết.</div><div style={{ marginTop: 16 }}><Tag size={24}>Thưởng Tết.docx</Tag></div></Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 2, "tìm")} style={{ left: 0, right: 0, top: 700, textAlign: "center", font: `700 40px ${FONT}` }}>“lính mới” <Acc>≈</Acc> “nhân viên mới” · “tiền Tết” <Acc>≈</Acc> “thưởng Tết”</Pop>
        <Note left={160} top={820}>tài liệu minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 130, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={40}><Strike at={s(b, 3, 1)}>đoán con số theo nghĩa</Strike></Tag></Pop>
        <Pop at={s(b, 4)} style={{ left: 460, top: 250, width: 1000 }}>
          <AppWindow title="Data Models · Metrics" style={{ position: "relative" }}>
            <div style={{ padding: "18px 44px 30px", font: `600 33px ${FONT}` }}>{([["Label", "Doanh thu", s(b, 4)], ["Aggregation", "SUM", w(b, 4, "tính")], ["Column", "revenue", w(b, 4, "cột")], ["Synonyms", "doanh số, tiền bán, tiền thu", s(b, 5)]] as [string, string, number][]).map(([k, v, at], i) => <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 98, borderBottom: `1px solid ${C.line}` }}><span style={{ color: C.ink3 }}>{k}</span><Pop at={at} style={{ position: "relative", color: i === 3 ? C.accInk : C.ink }}>{v}</Pop></div>)}</div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Big at={s(b, 6)} top={300} size={110}>Tìm theo <Acc>nghĩa</Acc></Big>
        <Big at={s(b, 7)} top={470} size={110}>Tính theo <Acc c="#047857">luật</Acc></Big>
      </Phase>
    </>
  );
};

/* ---------- 05. Kết ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const drop = w(b, 1, "thành"), nb = w(b, 1, "tìm");
  const P: [string, number, number, 1 | -1][] = [["khách VIP", 760, 190, 1], ["khách chi đậm", 800, 390, 1], ["khách sộp", 430, 230, -1]];
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 310, top: 200 }}><MapBox W={1300} H={560} regions={[{ x: 640, y: 290, rx: 330, ry: 170, c: C.acc, at: nb }]}>
          {P.map(([t, x, y]) => <Link key={t} at={nb} a={[620, 310]} b={[x, y - 8]} c={EMERALD} />)}
          {P.map(([t, x, y, sd], i) => <Pin key={t} at={6 + i * 5} x={x} y={y} t={t} c={C.acc} side={sd} size={32} />)}
          {f >= drop && <circle cx={620} cy={310 - (1 - lerp(f, drop, drop + 10, 0, 1)) * 200} r={20} fill={AMBER} stroke="#fff" strokeWidth={6} />}
        </MapBox></Pop>
        <Mid at={2} top={110} size={44}><Swap at={2} base={"“cho xem mấy ông mua dữ nhất đi”"} steps={[[s(b, 2), <>Phép màu ở đó, <Acc>giới hạn cũng ở đó</Acc></>], [s(b, 1), <>Câu của bạn → <Acc>một điểm</Acc> → hàng xóm</>]]} /></Mid>
        <Note left={310} top={780}>vị trí minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Chữ thành toạ độ" },
  "02": { S: B02, tag: "Bản đồ nghĩa" },
  "03": { S: B03, tag: "Nằm dưới RAG" },
  "04": { S: B04, tag: "Giới hạn" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_EMBEDDING = LV.total;
export const LongEmbedding = LV.Video;
