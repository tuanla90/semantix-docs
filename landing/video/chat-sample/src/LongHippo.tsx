import React from "react";
import { nhac } from "./illus";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/hippo-vs-thu-nghiem/timings.json";
import BJ from "../../videos/hippo-vs-thu-nghiem/beats.json";
import { ti, Moc } from "./mem";

/* BẢN DÀI "HiPPO hay thử xem" (slug hippo-vs-thu-nghiem). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ đã kiểm: 341/11.000 = 3,1%, 418/11.000 = 3,8%.
   Beat 04b: Semanio không chạy A/B test; xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "hippo-vs-thu-nghiem");
([["ba phẩy một phần trăm", "3,1%"], ["ba phẩy tám", "3,8%"], ["mười một nghìn", "11.000"], ["mười lăm phút", "15 phút"], ["Họp mười lăm phút", "Họp 15 phút"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));
const CAM = "#F97316", XANH = "#2563EB";

/** Con hà mã đeo cà vạt */
const Hippo: React.FC<{ size?: number; talk?: boolean }> = ({ size = 420, talk }) => {
  const f = useCurrentFrame(), m = talk ? Math.abs(Math.sin(f / 4)) * 10 : 0, blink = f % 90 < 4;
  return (
    <svg width={size} height={size * 0.9} viewBox="0 0 420 380" style={{ display: "block", overflow: "visible" }}>
      <ellipse cx={210} cy={366} rx={176} ry={12} fill="#000" opacity={0.08} />
      <rect x={82} y={296} width={62} height={68} rx={22} fill="#7C6F9B" /><rect x={276} y={296} width={62} height={68} rx={22} fill="#7C6F9B" />
      <ellipse cx={210} cy={262} rx={158} ry={92} fill="#9D8FBF" /><ellipse cx={210} cy={284} rx={104} ry={62} fill="#B8ACD4" />
      <g><ellipse cx={122} cy={52} rx={24} ry={28} fill="#9D8FBF" /><ellipse cx={122} cy={54} rx={12} ry={15} fill="#F9A8D4" /><ellipse cx={298} cy={52} rx={24} ry={28} fill="#9D8FBF" /><ellipse cx={298} cy={54} rx={12} ry={15} fill="#F9A8D4" /></g>
      <path d="M210 34 C292 34 318 84 316 134 C350 150 356 220 300 234 H120 C64 220 70 150 104 134 C102 84 128 34 210 34 Z" fill="#9D8FBF" />
      <path d={`M96 184 C96 140 150 130 210 130 C270 130 324 140 324 184 C324 ${222 + m} 280 ${236 + m} 210 ${236 + m} C140 ${236 + m} 96 ${222 + m} 96 184 Z`} fill="#B8ACD4" />
      <ellipse cx={170} cy={158} rx={11} ry={8} fill="#5B4E78" /><ellipse cx={250} cy={158} rx={11} ry={8} fill="#5B4E78" />
      <path d={`M140 ${194} Q210 ${212 + m * 1.4} 280 194`} fill={m > 3 ? "#7F1D1D" : "none"} stroke="#5B4E78" strokeWidth={6} strokeLinecap="round" />
      <rect x={176} y={198 + m * 0.3} width={16} height={18} rx={4} fill="#fff" /><rect x={228} y={198 + m * 0.3} width={16} height={18} rx={4} fill="#fff" />
      {[160, 260].map((x) => <g key={x}><ellipse cx={x} cy={96} rx={19} ry={blink ? 2 : 21} fill="#fff" /><circle cx={x} cy={99} r={blink ? 0 : 10} fill="#292524" /></g>)}
      <path d="M136 74 Q160 62 184 74 M236 74 Q260 62 284 74" fill="none" stroke="#5B4E78" strokeWidth={8} strokeLinecap="round" />
      <path d="M192 244 H228 L238 270 L224 336 L210 350 L196 336 L182 270 Z" fill={C.bad} /><path d="M190 242 H230 L222 264 H198 Z" fill="#991B1B" />
    </svg>
  );
};
/** nút mua */
const Btn: React.FC<{ c: string; size?: number; t?: string }> = ({ c, size = 44, t = "Mua ngay" }) => <span style={{ display: "inline-block", background: c, color: "#fff", borderRadius: 60, padding: `${size * 0.36}px ${size * 0.95}px`, font: `800 ${size}px ${FONT}`, whiteSpace: "nowrap", boxShadow: `0 ${size * 0.2}px ${size * 0.6}px ${c}44` }}>{t}</span>;
/** điện thoại có trang sản phẩm */
const Phone: React.FC<{ c: string }> = ({ c }) => <div style={{ width: 300, height: 480, borderRadius: 40, border: "10px solid #292524", background: "#fff", padding: 24, boxSizing: "border-box" }}><div style={{ height: 170, borderRadius: 20, background: "#F5F5F4", display: "grid", placeItems: "center" }}><Icon name="serum" size={130} color={ROSE} /></div>{[1, 0.7].map((q) => <div key={q} style={{ height: 16, width: `${q * 100}%`, borderRadius: 8, background: "#E7E5E4", marginTop: 18 }} />)}<div style={{ marginTop: 44, textAlign: "center" }}><Btn c={c} size={32} /></div></div>;
const Say: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number }> = ({ children, bg = "#fff", color = C.ink, size = 40 }) => <div style={{ background: bg, color, border: `2px solid ${C.line}`, borderRadius: 30, padding: "24px 36px", font: `700 ${size}px/1.35 ${FONT}`, boxShadow: "0 12px 30px rgba(0,0,0,.06)" }}>{children}</div>;

/* ---------- 00. Cãi nhau về cái nút ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t7 = s(b, 7), hush = f >= s(b, 5);
  const Team = <>{([[ROSE, "long", 250], [SKY, "glasses", 640], [EMERALD, "curly", 1030]] as [string, "long", number][]).map(([c, l, x], i) => <Pop key={c} at={i * 4} style={{ left: x, top: 420 }}><Person size={300} shirt={c} look={l} mood={hush ? "blank" : "neutral"} raise={!hush && i !== 1 ? nhac(f, -99, t3) : 0} /></Pop>)}</>;
  return (
    <>
      <Phase from={0} to={t7 - 2}>
        {Team}
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}><rect x={190} y={680} width={1200} height={70} rx={24} fill="#D6A56B" /><rect x={190} y={730} width={1200} height={20} rx={10} fill="#B7844A" /></svg>
        <Phase from={0} to={t3 - 2}>
          <Pop at={s(b, 1)} style={{ left: 240, top: 250 }}><Say><Btn c={CAM} size={36} /></Say></Pop>
          <Pop at={s(b, 2)} style={{ left: 1010, top: 250 }}><Say><Btn c={XANH} size={36} /></Say></Pop>
          <Pop at={6} style={{ left: 1440, top: 300, width: 260, textAlign: "center" }}><Icon name="clock" size={180} color={AMBER} /><div style={{ font: `800 50px ${DISPLAY}` }}>15 phút</div></Pop>
        </Phase>
        <Phase from={t3}>
          <Pop at={t3} style={{ left: 1390, top: 380 }}><Person size={400} shirt="#334155" look="short" tie mood="neutral" /></Pop>
          <Pop at={t3} style={{ left: 900, top: 150, width: 860 }}><Say size={44}>“Cứ để cam.{f >= s(b, 4) ? <> Tôi làm nghề <Acc>10 năm</Acc>, tôi biết khách thích gì.”</> : "”"}</Say></Pop>
          <Pop at={s(b, 5)} style={{ left: 430, top: 250, font: `800 80px ${DISPLAY}`, color: C.ink3, letterSpacing: ".1em" }}>…</Pop>
        </Phase>
        <Note left={190} top={800}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t7}>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 180, textAlign: "center", font: `800 76px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Ai trong phòng <Acc>thật sự biết</Acc><br />màu nào bán tốt hơn?</Pop>
        {([[ROSE, "long"], [SKY, "glasses"], [EMERALD, "curly"], ["#334155", "short"]] as [string, "long"][]).map(([c, l], i) => { const a = i === 3 ? s(b, 10) : s(b, 9) + i * 4; return <React.Fragment key={c}><Pop at={s(b, 8) + 6 + i * 3} style={{ left: 330 + i * 330, top: 460 }}><Person size={260} shirt={c} look={l} tie={i === 3} mood="blank" /></Pop><Pop at={a} style={{ left: 330 + i * 330, top: 720, width: 260, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={36}>không biết</Tag></Pop></React.Fragment>; })}
      </Phase>
    </>
  );
};

/* ---------- 01. Con hà mã ---------- */
const B01: React.FC = () => {
  const b = "01";
  const t4 = s(b, 4), t6 = s(b, 6);
  const f = useCurrentFrame();
  const W: [string, string][] = [["Hi", "ghest"], ["P", "aid"], ["P", "erson’s"], ["O", "pinion"]];
  const drop = lerp(f, s(b, 2), s(b, 2) + 9, -260, 0);
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={w(b, 0, "hippo")} style={{ left: 220, top: 170, width: 720 }}>{W.map(([a, r], i) => <div key={i} style={{ font: `800 104px/1.12 ${DISPLAY}`, letterSpacing: "-.03em" }}><Acc>{a}</Acc><span style={{ color: C.ink3, opacity: 0.15 + (1 - 0.15) * ti(f, s(b, 1)) }}>{r}</span></div>)}</Pop>
        <Pop at={s(b, 1)} style={{ left: 220, top: 680 }}><Tag color="#92400E" bg="#FEF3C7" size={40}>ý kiến của người lương cao nhất</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 1040, top: 260 + drop * 0.6 }}><Hippo size={560} /></Pop>
        <Pop at={w(b, 3, "khó")} style={{ left: 1030, top: 460 }}><svg width={90} height={160} viewBox="0 0 90 160"><path d={`M4 80 H${56 + Math.sin(f / 4) * 8} M34 54 L62 80 L34 106`} fill="none" stroke={C.ink3} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Pop at={t4} style={{ left: 380, top: 240 }}><Hippo size={500} talk /></Pop>
        <Pop at={t4} style={{ left: 960, top: 280, font: `800 80px ${DISPLAY}`, letterSpacing: "-.03em" }}>Không phải sếp dở</Pop>
        <Pop at={s(b, 5)} style={{ left: 960, top: 430 }}><Tag color={C.ok} bg="#ECFDF5" size={42}>10 năm nghề, nhiều khi đoán trúng</Tag></Pop>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={130} size={54}>Cái dở: <Acc c={C.bad}>không ai kiểm được</Acc></Mid>
        {([["Trúng", "“Sếp giỏi quá”", EMERALD, s(b, 7), "happy"], ["Trật", "“Tại mùa vụ, tại đối thủ”", C.bad, s(b, 8), "worried"]] as [string, string, string, number, "happy"][]).map(([t, d, c, at, m], i) => <Pop key={t} at={at} style={{ left: 240 + i * 740, top: 270, width: 700 }}><Card style={{ padding: 40, height: 400, boxSizing: "border-box", textAlign: "center" }}><Tag color="#fff" bg={c} size={44}>{t}</Tag><div style={{ display: "grid", placeItems: "center", marginTop: 16 }}><Person size={190} shirt={SKY} look="glasses" mood={m} /></div><div style={{ font: `700 38px ${FONT}`, marginTop: 14 }}>{d}</div></Card></Pop>)}
        <Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 730, textAlign: "center", font: `700 46px ${FONT}`, color: C.ink2 }}>Lần sau vẫn đoán tiếp.</Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Thử ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t7 = s(b, 7), t12 = s(b, 12);
  const RES: [string, string, number, string, number, string][] = [["Cam", CAM, 3.8, "418", s(b, 9), "3,8%"], ["Xanh", XANH, 3.1, "341", s(b, 8), "3,1%"]];
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 270, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.03em" }}>{f >= s(b, 2) ? <Strike at={s(b, 2)}>Ai đúng?</Strike> : "Ai đúng?"}</Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 440, textAlign: "center", font: `800 104px ${DISPLAY}`, letterSpacing: "-.03em" }}><Acc>Làm sao biết</Acc> ai đúng?</Pop>
      </Phase>
      <Phase from={t3} to={t7 - 2}>
        <Mid at={t3} top={110} size={48}>Chia khách làm hai nửa, <Acc>ngẫu nhiên</Acc></Mid>
        {Array.from({ length: 28 }, (_, i) => { const side = [0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0][i % 14] ^ (i > 13 ? 1 : 0), a = s(b, 4) + 8 + i * 1.6, k = lerp(f, a, a + 16, 0, 1), col = [SKY, ROSE, AMBER, EMERALD][i % 4], n = Math.floor(i / 2), hx = 790 + (i % 7) * 52, hy = 230 + Math.floor(i / 7) * 66, tx = (side ? 1290 : 210) + (n % 4) * 62, ty = 330 + Math.floor(n / 4) * 84; return <svg key={i} width={46} height={56} viewBox="0 0 46 56" style={{ position: "absolute", left: 0, top: 0, transform: `translate(${hx + (tx - hx) * k}px, ${hy + (ty - hy) * k}px)`, opacity: lerp(f, t3, t3 + 8, 0, 1) }}><circle cx={23} cy={15} r={13} fill="#F3C9A5" /><path d="M2 56 C2 36 12 31 23 31 C34 31 44 36 44 56 Z" fill={col} /></svg>; })}
        <Pop at={w(b, 5, "nửa")} style={{ left: 560, top: 300 }}><Phone c={CAM} /></Pop>
        <Pop at={s(b, 5, 1.5)} style={{ left: 940, top: 300 }}><Phone c={XANH} /></Pop>
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 800, textAlign: "center" }}><Tag size={36}>còn lại y hệt nhau</Tag></Pop>
      </Phase>
      <Phase from={t7} to={t12 - 2}>
        <Mid at={t7} top={110} size={48}><Swap at={t7} base={"Mỗi bên 11.000 khách"} steps={[[s(b, 10), <>Chỉ khác cái nút. <Acc>Chênh là do cái nút</Acc></>]]} /></Mid>
        {RES.map(([t, c, v, n, at, l], i) => <React.Fragment key={t}><Pop at={t7 + i * 4} style={{ left: 250, top: 270 + i * 230, width: 330, textAlign: "right" }}><Btn c={c} size={40} /></Pop><div style={{ position: "absolute", left: 640, top: 262 + i * 230, height: 100, borderRadius: 22, background: c, width: v * 200 * lerp(f, at, at + 18, 0, 1) }} /><Pop at={at + 6} style={{ left: 660 + v * 200, top: 250 + i * 230 }}><div style={{ font: `800 84px/1 ${DISPLAY}`, letterSpacing: "-.04em" }}>{l}</div><div style={{ font: `600 30px ${FONT}`, color: C.ink3, marginTop: 6 }}>{n} người mua</div></Pop></React.Fragment>)}
        <Note left={640} top={760}>số minh hoạ · thanh vẽ từ 0</Note>
      </Phase>
      <Phase from={t12}>
        <Pop at={t12} style={{ left: 330, top: 260 }}><Hippo size={500} /></Pop>
        <Pop at={t12} style={{ left: 940, top: 280, font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em" }}>Lần này sếp đúng</Pop>
        <Pop at={s(b, 13)} style={{ left: 940, top: 420, font: `700 54px/1.5 ${FONT}` }}><Strike at={w(b, 13, "chứ")}>tin là đúng</Strike><br /><Acc>biết là đúng</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Ít khách thì sao ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t6 = s(b, 6);
  const day = [0.9, 2.6, 1.9, 2.4, 3.0, 2.9, 3.15, 3.05, 3.12, 3.08, 3.1, 3.1], day2 = [3.4, 2.1, 3.6, 3.1, 3.3, 3.9, 3.6, 3.85, 3.74, 3.82, 3.8, 3.8];
  const X = (i: number) => 330 + i * 112, YY = (v: number) => 780 - v * 125;
  const k = lerp(f, t6, s(b, 7, 1.5), 1, 11);
  const P = (d: number[]) => d.slice(0, Math.floor(k) + 1).map((v, i) => `${i ? "L" : "M"}${X(i)} ${YY(v)}`).join(" ");
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <Mid at={0} top={120} size={50}>Không phải shop nào <Acc>cũng thử được</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 240, top: 270, width: 680 }}><Card style={{ padding: 44, height: 420, boxSizing: "border-box" }}><div style={{ font: `600 36px ${FONT}`, color: C.ink3 }}>Để thấy rõ 3,1% và 3,8%</div><div style={{ font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em", marginTop: 20 }}>11.000</div><div style={{ font: `700 40px ${FONT}` }}>khách mỗi bên</div></Card></Pop>
        <Pop at={s(b, 2)} style={{ left: 1000, top: 270, width: 680 }}><Card style={{ padding: 44, height: 420, boxSizing: "border-box" }}><div style={{ font: `600 36px ${FONT}`, color: C.ink3 }}>Shop mỗi ngày 10 khách</div><Pop at={w(b, 2, "chờ")} style={{ position: "relative", marginTop: 20 }}><div style={{ font: `800 130px ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>~{Math.round(lerp(f, w(b, 2, "chờ"), w(b, 2, "chờ") + 20, 1, 6))} năm</div><div style={{ font: `700 40px ${FONT}` }}>mới đủ khách</div></Pop></Card></Pop>
        <Note left={240} top={730}>ước tính với độ tin cậy 95%, độ nhạy 80% · số minh hoạ</Note>
      </Phase>
      <Phase from={t3} to={t6 - 2}>
        <Mid at={t3} top={120} size={50}>Ít khách: thử cái <Acc>khác hẳn nhau</Acc></Mid>
        <Pop at={t3} style={{ left: 280, top: 270, width: 560 }}><Card style={{ padding: 40, height: 400, boxSizing: "border-box", textAlign: "center" }}><div style={{ marginTop: 40 }}><Btn c={CAM} size={36} /></div><div style={{ marginTop: 36 }}><Btn c="#FB923C" size={36} /></div><div style={{ marginTop: 40 }}><Tag color={C.bad} bg="#FEF2F2" size={36}>khác chút xíu</Tag></div></Card></Pop>
        <Pop at={s(b, 4)} style={{ left: 920, top: 270, width: 720 }}><Card style={{ padding: 40, height: 400, boxSizing: "border-box", textAlign: "center", border: `3px solid ${C.acc}` }}><div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 10 }}><div style={{ flex: 1, borderRadius: 22, background: "#FEF3C7", padding: "34px 16px", font: `800 42px/1.3 ${DISPLAY}` }}>Giảm<br />50 nghìn</div><div style={{ flex: 1, borderRadius: 22, background: "#DCFCE7", padding: "34px 16px", font: `800 42px/1.3 ${DISPLAY}` }}>Dùng thử<br />7 ngày</div></div><div style={{ marginTop: 44 }}><Tag color="#fff" bg={EMERALD} size={36}>khác hẳn</Tag></div></Card></Pop>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 730, textAlign: "center" }}><Tag size={42}>chênh lớn thì cần ít khách hơn</Tag></Pop>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={120} size={50}><Swap at={t6} base={<>Hai ngày đầu, <Acc c={C.bad}>đừng vội dừng</Acc></>} steps={[[s(b, 7), <>Tính trước cần bao nhiêu, <Acc>chờ cho đủ</Acc></>]]} /></Mid>
        <svg width={1920} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
          <rect x={300} y={240} width={150} height={545} rx={16} fill={C.bad} opacity={0.08} />
          <line x1={300} x2={1640} y1={785} y2={785} stroke="#A8A29E" strokeWidth={4} />
          <path d={P(day)} fill="none" stroke={XANH} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" /><path d={P(day2)} fill="none" stroke={CAM} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
          <Moc tu={s(b, 7)}><path d={`M${X(11)} 240 V785`} stroke={C.acc} strokeWidth={6} strokeDasharray="14 12" /></Moc>
        </svg>
        <Pop at={t6} style={{ left: 306, top: 250 }}><Tag color={C.bad} bg="#fff" size={28}>2 ngày</Tag></Pop>
        <Pop at={s(b, 7)} style={{ left: X(11) - 200, top: 690 }}><Tag size={28}>đủ khách</Tag></Pop>
        <Note left={300} top={800}>tỷ lệ mua cộng dồn theo thời gian · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Hai loại cửa ---------- */
const Door: React.FC<{ open: number; c: string }> = ({ open, c }) => { const r = 252 - open * 150, d = (u: number, v: number) => { const x = 48 + (r - 48) * u, y0 = 28 + open * 34 * u, y1 = 390 - open * 6 * u; return `${x} ${y0 + (y1 - y0) * v}`; }, o = (u0: number, v0: number, u1: number, v1: number) => `M${d(u0, v0)} L${d(u1, v0)} L${d(u1, v1)} L${d(u0, v1)}Z`; return <svg width={300} height={400} viewBox="0 0 300 400" style={{ overflow: "visible" }}><path d="M30 390 V20 a10 10 0 0 1 10 -10 H260 a10 10 0 0 1 10 10 V390Z" fill="#B98350" /><path d="M36 384 V24 a8 8 0 0 1 8 -8 H250" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} /><rect x={48} y={28} width={204} height={362} fill="#FDE68A" /><path d="M48 390 L252 390 L252 300Z" fill="#F59E0B" opacity={0.28} /><path d={o(0, 0, 1, 1)} fill={c} /><path d={o(0.14, 0.07, 0.86, 0.44) + o(0.14, 0.55, 0.86, 0.93)} fill="#1C1008" opacity={0.17} /><path d={`M${d(0.14, 0.44)} L${d(0.86, 0.44)} L${d(0.86, 0.07)} M${d(0.14, 0.93)} L${d(0.86, 0.93)} L${d(0.86, 0.55)}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinejoin="round" /><path d={o(0.97, 0, 1, 1)} fill="#1C1008" opacity={0.25} /><circle cx={48 + (r - 48) * 0.9} cy={208} r={11} fill="#FBBF24" /><circle cx={45 + (r - 48) * 0.9} cy={204} r={4} fill="#FEF3C7" /><rect x={10} y={390} width={280} height={12} rx={6} fill="#94A3B8" /></svg>; };
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t9 = s(b, 9);
  const L = (items: string[], ats: number[], x: number) => items.map((t, i) => <Pop key={t} at={ats[i]} style={{ left: x, top: 310 + i * 100, font: `700 40px ${FONT}`, whiteSpace: "nowrap" }}>{t}</Pop>);
  return (
    <>
      <Phase from={0} to={t9 - 2}>
        <Mid at={0} top={110} size={48}>Đừng đòi <Acc>thử mọi thứ</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 200, top: 270 }}><Door c={EMERALD} open={0.25 + 0.75 * Math.abs(Math.sin(f / 22))} /></Pop>
        {L(["Tiêu đề", "Ảnh bìa", "Vị trí nút"], [s(b, 2), w(b, 2, "ảnh"), w(b, 2, "vị")], 560)}
        <Pop at={s(b, 1)} style={{ left: 200, top: 700, width: 300, textAlign: "center", font: `700 38px ${FONT}` }}>cửa hai chiều</Pop>
        <Pop at={s(b, 4)} style={{ left: 560, top: 640 }}><Tag color="#fff" bg={EMERALD} size={46}>thử</Tag></Pop>
        <Pop at={s(b, 5)} style={{ left: 1000, top: 270 }}><Door c="#B91C1C" open={lerp(f, s(b, 5), s(b, 5) + 12, 0.7, 1) - lerp(f, s(b, 8), s(b, 8) + 8, 0, 1)} /></Pop>
        {L(["Đổi tên thương hiệu", "Đóng một chi nhánh"], [s(b, 6), s(b, 7)], 1340)}
        <Pop at={s(b, 5)} style={{ left: 1000, top: 700, width: 300, textAlign: "center", font: `700 38px ${FONT}` }}>cửa một chiều</Pop>
        <Pop at={s(b, 8)} style={{ left: 1340, top: 640 }}><Tag color="#fff" bg={C.bad} size={42}>quay lại rất đắt</Tag></Pop>
      </Phase>
      <Phase from={t9}>
        <Pop at={t9} style={{ left: 340, top: 250 }}><Hippo size={500} /></Pop>
        <Pop at={t9} style={{ left: 940, top: 290, width: 800, font: `800 70px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Chỗ này mới cần<br /><Acc>10 năm nghề</Acc></Pop>
        <Pop at={s(b, 10)} style={{ left: 940, top: 520 }}><Tag size={42}>nhìn số, rồi người quyết</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={2} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `800 100px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={92} /></Pop>
        <Pop at={w(b, 0, "không")} style={{ left: 0, right: 0, top: 340, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={42}>không chia khách giùm bạn</Tag></Pop>
        <Pop at={s(b, 1)} style={{ left: 560, top: 470, width: 800 }}><Card style={{ padding: 36, display: "flex", alignItems: "center", gap: 34 }}><Icon name="monitor" size={130} color={SKY} /><div style={{ font: `700 42px/1.4 ${FONT}` }}>Ai thấy nút nào:<br /><span style={{ color: C.ink3 }}>việc của website, app</span></div></Card></Pop>
      </Phase>
      <Phase from={t2} to={t6 - 2}>
        <Pop at={t2} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 36, height: 660, boxSizing: "border-box" }}>
          <Pop at={w(b, 3, "so")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>So tỷ lệ mua của nhóm nút cam với nhóm nút xanh</UserBubble></Pop>
          <Pop at={w(b, 3, "so") + 26} style={{ position: "relative", marginTop: 22, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, padding: "8px 34px" }}>{[["nhóm", "khách", "mua", "tỷ lệ"], ["nút cam", "11.000", "418", "3,8%"], ["nút xanh", "11.000", "341", "3,1%"]].map((r, i) => <div key={i} style={{ display: "flex", height: 78, alignItems: "center", borderTop: i ? `1px solid ${C.line}` : undefined, font: `${i ? 700 : 600} 34px ${FONT}`, color: i ? C.ink : C.ink3 }}>{r.map((x, j) => <span key={j} style={{ flex: 1, color: i && j === 3 ? [CAM, XANH][i - 1] : undefined }}>{x}</span>)}</div>)}</Pop>
          <Pop at={s(b, 4)} style={{ position: "relative", marginTop: 22, display: "flex", justifyContent: "flex-end" }}><UserBubble>Kết quả này tin được không?</UserBubble></Pop>
          <Pop at={s(b, 5)} style={{ position: "relative", marginTop: 20, font: `600 34px/1.5 ${FONT}` }}><span style={{ color: EMERALD, fontWeight: 800 }}>✓</span> Cỡ mẫu: 11.000 khách mỗi nhóm, hai nhóm bằng nhau.</Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={840}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        {([["Hỏi", "1 phút", C.acc, 90, s(b, 6)], ["Họp", "15 phút", "#D6D3D1", 1100, s(b, 6, 1.1)]] as [string, string, string, number, number][]).map(([t, d, c, W, at], i) => <React.Fragment key={t}><Pop at={at} style={{ left: 230, top: 240 + i * 150, width: 130, textAlign: "right", font: `700 48px ${FONT}` }}>{t}</Pop><div style={{ position: "absolute", left: 400, top: 232 + i * 150, height: 84, borderRadius: 20, background: c, width: W * lerp(f, at, at + 16, 0, 1) }} /><Pop at={at + 6} style={{ left: 400 + W + 26, top: 240 + i * 150, font: `800 52px ${DISPLAY}` }}>{d}</Pop></React.Fragment>)}
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 610, textAlign: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }}>Đổi hay không: <Acc>phòng họp chốt</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        {([[ROSE, "long", 330], ["#334155", "short", 1230]] as [string, "long", number][]).map(([c, l, x], i) => <Pop key={c} at={i * 5} style={{ left: x, top: 380 }}><Person size={380} shirt={c} look={l} tie={i === 1} mood="happy" /></Pop>)}
        <Pop at={w(b, 0, "hay")} style={{ left: 560, top: 190, width: 800, textAlign: "center" }}><Say size={64}>“Hay mình <Acc>thử xem</Acc>?”</Say></Pop>
        <Pop at={s(b, 2)} style={{ left: 740, top: 560, width: 460, textAlign: "center" }}><Tag size={44}>khách trả lời giùm</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "HiPPO" },
  "02": { S: B02, tag: "Thử xem" },
  "03": { S: B03, tag: "Đủ khách chưa" },
  "04": { S: B04, tag: "Hai loại cửa" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_HIPPO = LV.total;
export const LongHippo = LV.Video;
