import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Strike, Big, Mid, Note, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/data-cho-ai-an-toan/timings.json";
import BJ from "../../videos/data-cho-ai-an-toan/beats.json";
import { pha } from "./mem";

/* BẢN DÀI "Đưa dữ liệu cho AI có an toàn không?" (slug data-cho-ai-an-toan). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Bốn câu hỏi = bốn ổ khoá trên cánh cửa, mở dần qua từng beat.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "data-cho-ai-an-toan");
const QS: [string, string][] = [["AI thấy gì?", SKY], ["Gửi đi đâu?", AMBER], ["Ai giữ khoá?", C.acc], ["Ai được hỏi gì?", EMERALD]];

/* ---- Ổ khoá: k 0 = đóng, 1 = mở ---- */
const Padlock: React.FC<{ c: string; k?: number; size?: number }> = ({ c, k = 0, size = 90 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 90 108" style={{ overflow: "visible", display: "block" }}>
    <g transform={`translate(0 ${-14 * k}) rotate(${-24 * k} 68 46)`}><path d="M22 52 V32 A23 23 0 0 1 68 32 V52" fill="none" stroke="#78716C" strokeWidth={11} strokeLinecap="round" /></g>
    <rect x={8} y={46} width={74} height={58} rx={13} fill={c} /><rect x={8} y={46} width={74} height={17} rx={8} fill="#fff" opacity={0.2} />
    <circle cx={45} cy={72} r={8} fill="#1C1917" /><path d="M42 74 h6 l3 17 h-12 Z" fill="#1C1917" />
  </svg>
);
const Key: React.FC<{ c?: string; size?: number }> = ({ c = AMBER, size = 160 }) => (
  <svg width={size} height={size * 0.45} viewBox="0 0 160 72" style={{ display: "block", overflow: "visible" }}>
    <path d="M36 4 a32 32 0 1 0 28 46 h52 v18 h14 v-18 h8 v14 h14 v-30 H64 A32 32 0 0 0 36 4 Z" fill={c} /><circle cx={30} cy={36} r={11} fill="#FAFAF9" />
  </svg>
);
/* ---- Toà nhà = hệ thống của mình ---- */
const Building: React.FC<{ w?: number; h?: number; label: string; c?: string; children?: React.ReactNode }> = ({ w: W = 700, h: H = 480, label, c = "#57534E", children }) => (
  <div style={{ position: "relative", width: W, height: H + 80 }}>
    <svg width={W} height={H + 80} style={{ position: "absolute", overflow: "visible" }}><path d={`M-26 92 L${W / 2} 0 L${W + 26} 92 Z`} fill={c} /><rect x={0} y={90} width={W} height={H - 10} fill="#FFFDF8" stroke={c} strokeWidth={8} /><rect x={-20} y={H + 74} width={W + 40} height={12} rx={6} fill="#D6D3D1" /></svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 46, textAlign: "center", font: `700 30px ${FONT}`, color: "#fff" }}>{label}</div>
    <div style={{ position: "absolute", left: 0, top: 96, width: W, height: H - 24 }}>{children}</div>
  </div>
);
const Rows: React.FC<{ n?: number; width?: number }> = ({ n = 4, width = 260 }) => <div style={{ width, background: "#fff", border: `2px solid ${C.line}`, borderRadius: 14, padding: 14, boxSizing: "border-box" }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0" }}><div style={{ width: 24, height: 24, borderRadius: "50%", background: [SKY, ROSE, AMBER, EMERALD][i % 4], opacity: 0.8 }} /><div style={{ flex: 1, height: 12, marginTop: 6, borderRadius: 6, background: "#D6D3D1" }} /><div style={{ width: 50, height: 12, marginTop: 6, borderRadius: 6, background: "#E7E5E4" }} /></div>)}</div>;
/** con AI: khối chip, không mang tên hãng nào */
const Chip: React.FC<{ size?: number; t?: string }> = ({ size = 200, t = "AI" }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}>
    {[0, 1, 2, 3].map((i) => <g key={i} stroke="#A8A29E" strokeWidth={9} strokeLinecap="round"><path d={`M${58 + i * 28} 14 V34 M${58 + i * 28} 166 V186 M14 ${58 + i * 28} H34 M166 ${58 + i * 28} H186`} /></g>)}
    <rect x={30} y={30} width={140} height={140} rx={26} fill="#292524" /><rect x={50} y={50} width={100} height={100} rx={16} fill="#44403C" /><text x={100} y={120} textAnchor="middle" style={{ font: `800 56px ${DISPLAY}` }} fill="#fff">{t}</text>
  </svg>
);
/** 4 chấm tiến độ nhỏ góc phải trên của beat 01–04 */
const Head: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => {
  const f = useCurrentFrame();
  return (
    <Pop at={0} style={{ left: 0, right: 0, top: 96, display: "flex", alignItems: "center", justifyContent: "center", gap: 26 }}>
      <Padlock c={QS[i][1]} k={lerp(f, 14, 30, 0, 1)} size={62} /><span style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em" }}>{children}</span>
    </Pop>
  );
};

/* ---------- 00. Câu hỏi sai ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <Pop at={0} style={{ left: 200, top: 300 }}><Person size={400} look="long" shirt={ROSE} mood={f >= s(b, 2) ? "worried" : "happy"} /></Pop>
        <Phase from={0} to={s(b, 2) - 2}><Pop at={8} style={{ left: 760, top: 260, width: 900 }}><AppWindow title="Chat" plain style={{ position: "relative" }}><div style={{ padding: 34 }}><div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Tháng này món nào bán chạy nhất?</UserBubble></div><Pop at={24} style={{ position: "relative", marginTop: 22, display: "flex", alignItems: "flex-end", gap: 22, height: 190 }}>{[0.95, 0.7, 0.5, 0.34].map((h, i) => <div key={i} style={{ width: 110, height: 180 * h * lerp(f, 24 + i * 4, 40 + i * 4, 0, 1), borderRadius: 12, background: i ? "#D6D3D1" : SKY }} />)}</Pop></div></AppWindow></Pop></Phase>
        <Pop at={s(b, 2)} style={{ left: 760, top: 230, width: 960 }}><Card style={{ padding: "40px 48px", font: `700 48px/1.35 ${FONT}` }}>“Đưa hết số khách, giá vốn cho nó, lỡ <Acc c={C.bad}>rò ra ngoài</Acc> thì sao?”</Card></Pop>
        <Pop at={s(b, 4)} style={{ left: 760, top: 520, width: 960 }}><div style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink2 }}>{f >= w(b, 4, "chẳng") ? <Strike at={w(b, 4, "chẳng")}>AI có an toàn không?</Strike> : "AI có an toàn không?"}</div><Pop at={w(b, 4, "chẳng")} style={{ position: "relative", marginTop: 26 }}><Tag color={C.bad} bg="#FEF2F2" size={34}>không ai trả lời được</Tag></Pop></Pop>
        <Note left={200} top={820}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Mid at={s(b, 5)} top={150} size={52}>“Gửi tiền có an toàn không?”</Mid>
        <Pop at={w(b, 6, "gửi")} style={{ left: 330, top: 300, width: 580 }}><Card style={{ padding: 40, height: 420, boxSizing: "border-box", textAlign: "center" }}>
          <svg width={300} height={210} viewBox="0 0 300 210"><path d="M20 80 L150 12 L280 80 Z" fill="#57534E" />{[50, 110, 170, 230].map((x) => <rect key={x} x={x} y={90} width={24} height={86} fill="#A8A29E" />)}<rect x={24} y={180} width={256} height={20} rx={5} fill="#57534E" /></svg>
          <div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.02em", marginTop: 24 }}>ở đâu?</div></Card></Pop>
        <Pop at={w(b, 6, "ai")} style={{ left: 1010, top: 300, width: 580 }}><Card style={{ padding: 40, height: 420, boxSizing: "border-box", textAlign: "center" }}><div style={{ height: 210, display: "grid", placeItems: "center" }}><Key size={280} /></div><div style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.02em", marginTop: 24 }}>ai giữ chìa?</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 7)}>
        <Mid at={s(b, 7)} top={150} size={54}>Đổi thành <Acc>bốn câu hỏi</Acc></Mid>
        {QS.map(([t, c], i) => <Pop key={t} at={s(b, 7) + 8 + i * 9} style={{ left: 160 + i * 410, top: 310, width: 370 }}><Card style={{ padding: "44px 20px", height: 380, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}><Padlock c={c} size={130} /><div style={{ font: `800 42px ${DISPLAY}`, letterSpacing: "-.02em" }}>{t}</div></Card></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 01. AI thấy gì ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t4 = s(b, 4), t7 = s(b, 7), t8 = s(b, 8);
  const go = lerp(f, t7 + 14, t8 + 6, 0, 1);
  return (
    <>
      <Head i={0}>AI thấy gì?</Head>
      <Phase from={s(b, 1)} to={t3 - 2}>
        <Pop at={s(b, 1)} style={{ left: 300, top: 300 }}><div style={{ display: "flex", gap: 24 }}><Rows n={7} width={330} /><Rows n={7} width={330} /></div></Pop>
        <Arrow at={w(b, 1, "từng")} x={1020} y={480} w={170} color={C.bad} />
        <Pop at={w(b, 1, "từng")} style={{ left: 1260, top: 350 }}><Chip size={270} /></Pop>
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 730, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={40}>không cần đọc từng khách, từng đơn</Tag></Pop>
      </Phase>
      <Phase from={t3} to={t4 - 2}>
        <Pop at={t3} style={{ left: 260, top: 250 }}>
          <svg width={1400} height={540} style={{ overflow: "visible" }}>
            <path d="M0 30 L460 0 L930 40 L1400 6 V500 L930 535 L460 498 L0 530 Z" fill="#FEF6DC" /><path d="M460 0 L930 40 V535 L460 498Z" fill="#92400E" opacity={0.07} /><path d="M430 2 L460 0 V498 L430 501Z M1370 8 L1400 6 V500 L1370 503Z M900 37 L930 40 V535 L900 533Z" fill="#92400E" opacity={0.08} /><path d="M40 440 Q160 380 300 430 T460 420 M960 90 Q1100 150 1220 96 T1396 110 M520 470 Q640 420 760 470 T926 478" fill="none" stroke="#D6B98A" strokeWidth={5} strokeLinecap="round" opacity={0.6} /><path d="M1290 400 l26 -74 26 74 -26 -14Z" fill="#DC2626" opacity={0.75} />
            <path d="M330 250 C480 200 560 330 640 250 S900 190 1010 270" fill="none" stroke={C.bad} strokeWidth={6} strokeDasharray="16 14" />
          </svg>
        </Pop>
        <Pop at={w(b, 3, "đơn")} style={{ left: 320, top: 420, width: 330 }}><Card style={{ padding: "26px 30px" }}><div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>bảng</div><div style={{ font: `800 46px ${DISPLAY}` }}>đơn hàng</div></Card></Pop>
        <Pop at={w(b, 3, "doanh")} style={{ left: 780, top: 420, width: 350 }}><Card style={{ padding: "26px 30px" }}><div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>cột</div><div style={{ font: `800 46px ${DISPLAY}` }}>doanh thu</div></Card></Pop>
        <Pop at={w(b, 3, "trừ")} style={{ left: 1230, top: 420, width: 390 }}><Card style={{ padding: "26px 30px" }}><div style={{ font: `600 26px ${FONT}`, color: C.ink3 }}>nghĩa là</div><div style={{ font: `800 38px/1.2 ${DISPLAY}` }}>tiền sau khi trừ hàng hoàn</div></Card></Pop>
        <Mid at={w(b, 3, "tấm")} top={290} size={44}>Tấm <Acc>bản đồ</Acc>, không phải cái kho</Mid>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Pop at={t4} style={{ left: 260, top: 210 }}><Building w={820} h={500} label="bếp nhà bạn">
          <div style={{ position: "absolute", left: 60, bottom: 0 }}><Person size={290} look="short" shirt="#E7E5E4" mood="happy" /><svg width={150} height={90} viewBox="0 0 150 90" style={{ position: "absolute", left: 70, top: -44 }}><path d="M30 84 V52 C0 46 6 12 38 18 C48 -6 100 -6 110 18 C144 12 150 46 120 52 V84 Z" fill="#fff" stroke="#D6D3D1" strokeWidth={5} /></svg></div>
          <Pop at={w(b, 5, "công")} style={{ left: 370, top: 70, width: 170 }}><Icon name="doc" size={150} color={AMBER} /><div style={{ font: `700 28px ${FONT}`, textAlign: "center" }}>công thức</div></Pop>
          <svg width={210} height={390} viewBox="0 0 210 390" style={{ position: "absolute", right: 34, bottom: 0 }}><rect x={6} y={6} width={198} height={378} rx={20} fill="#E0F2FE" stroke="#7DD3FC" strokeWidth={6} /><path d="M6 140 H204" stroke="#7DD3FC" strokeWidth={6} /><path d="M32 60 v44 M32 176 v70" stroke="#0369A1" strokeWidth={9} strokeLinecap="round" /></svg>
        </Building></Pop>
        <Pop at={w(b, 5, "nấu")} style={{ left: 1190, top: 330, width: 560, font: `800 58px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Nấu trong<br /><Acc c="#047857">bếp của bạn</Acc></Pop>
        <Pop at={s(b, 6)} style={{ left: 1190, top: 520, width: 580 }}><Tag color={C.bad} bg="#FEF2F2" size={34}><Strike at={s(b, 6, 0.8)}>khuân tủ lạnh sang nhà họ</Strike></Tag></Pop>
      </Phase>
      <Phase from={t7}>
        <Pop at={t7} style={{ left: 260, top: 380 }}><Chip size={260} /></Pop>
        <Pop at={t7} style={{ left: 900, top: 210 }}><Building w={760} h={500} label="máy của bạn">
          <div style={{ position: "absolute", left: 50, top: 90 }}><Icon name="db" size={210} color={SKY} /></div>
          <div style={{ position: "absolute", right: 50, top: 70 }}><Rows n={5} width={320} /><Pop at={s(b, 9)} style={{ position: "relative", marginTop: 20, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={28}>danh sách khách ở yên</Tag></Pop></div>
        </Building></Pop>
        <div style={{ position: "absolute", left: 330 + go * 590, top: 420 - go * 88, opacity: lerp(f, t7 + 6, t7 + 14, 0, 1) }}><div style={{ background: "#1C1917", color: "#A7F3D0", borderRadius: 14, padding: "16px 22px", font: "600 28px 'DejaVu Sans Mono', monospace" }}>SELECT SUM(…)</div></div>
        <Pop at={s(b, 7, 0.5)} style={{ left: 260, top: 660, width: 260, textAlign: "center", font: `600 32px ${FONT}`, color: C.ink2 }}>viết câu lệnh</Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Gửi đi đâu ---------- */
const Door: React.FC<{ c: string; open: number; t: string }> = ({ c, open, t }) => (
  <div style={{ width: 300, textAlign: "center" }}>
    <svg width={300} height={360} viewBox="0 0 300 360" style={{ overflow: "visible", display: "block" }}>{(() => { const r = 256 - open * 90, d = (u: number, v: number) => { const x = 44 + (r - 44) * u, y0 = 12 + open * 34 * u, y1 = 350 + open * 18 * u; return `${x} ${y0 + (y1 - y0) * v}`; }, o = (u0: number, v0: number, u1: number, v1: number) => `M${d(u0, v0)} L${d(u1, v0)} L${d(u1, v1)} L${d(u0, v1)}Z`; return <><path d="M24 350 V4 a10 10 0 0 1 10 -10 H266 a10 10 0 0 1 10 10 V350Z" fill="#B98350" /><path d="M31 342 V8 a8 8 0 0 1 8 -8 H258" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.4} /><rect x={44} y={12} width={212} height={338} fill="#1E1B2E" /><path d={o(0, 0, 1, 1)} fill={c} /><path d={o(0.14, 0.07, 0.86, 0.44) + o(0.14, 0.55, 0.86, 0.93)} fill="#1C1008" opacity={0.17} /><path d={`M${d(0.14, 0.44)} L${d(0.86, 0.44)} L${d(0.86, 0.07)} M${d(0.14, 0.93)} L${d(0.86, 0.93)} L${d(0.86, 0.55)}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinejoin="round" /><path d={o(0.97, 0, 1, 1)} fill="#1C1008" opacity={0.25} /><circle cx={44 + (r - 44) * 0.9} cy={190 + open * 12} r={11} fill="#FBBF24" /><circle cx={41 + (r - 44) * 0.9} cy={186 + open * 12} r={4} fill="#FEF3C7" /></>; })()}</svg>
    <div style={{ font: `700 36px ${FONT}`, marginTop: 30 }}>{t}</div>
  </div>
);
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  return (
    <>
      <Head i={1}>Gửi đi đâu, có bị giữ lại không?</Head>
      <Phase from={0} to={s(b, 1) - 2}><Pop at={6} style={{ left: 360, top: 360 }}><Building w={420} h={280} label="bạn"><div style={{ position: "absolute", left: 130, top: 40 }}><Icon name="db" size={160} color={SKY} /></div></Building></Pop><Arrow at={w(b, 0, "đâu")} x={870} y={560} w={230} color={AMBER} /><Pop at={w(b, 0, "đâu")} style={{ left: 1170, top: 400 }}><Icon name="cloud" size={330} color={AMBER} /></Pop><Pop at={w(b, 0, "giữ")} style={{ left: 1290, top: 730 }}><Tag color="#92400E" bg="#FEF3C7" size={34}>giữ lại?</Tag></Pop></Phase>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Pop at={s(b, 1)} style={{ left: 260, top: 260 }}><Door c={ROSE} open={lerp(f, s(b, 2), s(b, 2) + 20, 0, 1)} t="Chat cá nhân" /></Pop>
        <Pop at={s(b, 1) + 8} style={{ left: 1010, top: 260 }}><Door c={EMERALD} open={lerp(f, s(b, 3), s(b, 3) + 20, 0, 1)} t="Cho doanh nghiệp" /></Pop>
        <Pop at={w(b, 2, "có")} style={{ left: 590, top: 360, width: 380, font: `700 38px/1.4 ${FONT}` }}><Acc c={C.bad}>có thể</Acc> được dùng để dạy AI<div style={{ font: `500 30px ${FONT}`, color: C.ink3, marginTop: 12 }}>tuỳ cài đặt</div></Pop>
        <Pop at={w(b, 3, "các")} style={{ left: 1340, top: 360, width: 420, font: `700 38px/1.4 ${FONT}` }}>thường cam kết <Acc c="#047857">không dùng để dạy</Acc><div style={{ font: `500 30px ${FONT}`, color: C.ink3, marginTop: 12 }}>với các hãng lớn</div></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Big at={s(b, 4)} top={260} size={84}>Không dạy <Acc c={C.bad}>≠</Acc> không lưu</Big>
        <Pop at={s(b, 5)} style={{ left: 560, top: 440, width: 800 }}><Card style={{ padding: "34px 44px" }}><div style={{ font: `600 30px ${FONT}`, color: C.ink3, marginBottom: 14 }}>Nhật ký ở nhà cung cấp</div>{["câu hỏi lúc 9:02", "câu hỏi lúc 9:15", "câu hỏi lúc 10:40"].map((t, i) => <Pop key={t} at={s(b, 5) + 8 + i * 7} style={{ position: "relative", display: "flex", alignItems: "center", gap: 20, height: 68, borderTop: `1px solid ${C.line}`, font: `600 32px ${FONT}` }}><Icon name="clock" size={42} color={AMBER} />{t}</Pop>)}</Card></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Pop at={s(b, 6)} style={{ left: 300, top: 260, width: 620 }}><Card style={{ padding: "50px 54px", height: 540, boxSizing: "border-box" }}><div style={{ font: `800 40px ${DISPLAY}`, marginBottom: 24 }}>Điều khoản dịch vụ</div>{[1, 0.9, 0.95, 0.6, 1, 0.8, 0.92, 0.5].map((k, i) => { const hot = i === 2 ? w(b, 7, "huấn") : i === 5 ? w(b, 7, "lưu") : 1e9; return <div key={i} style={{ height: 22, borderRadius: 11, width: `${k * 100}%`, marginBottom: 24, background: pha(f, hot, "#E7E5E4", "#FDE68A") }} />; })}</Card></Pop>
        <Pop at={w(b, 7, "huấn")} style={{ left: 1040, top: 330 }}><div style={{ font: `800 90px ${DISPLAY}`, letterSpacing: "-.03em" }}>huấn luyện</div></Pop>
        <Pop at={w(b, 7, "lưu")} style={{ left: 1040, top: 490 }}><div style={{ font: `800 90px ${DISPLAY}`, letterSpacing: "-.03em" }}>lưu trữ</div></Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Ai giữ khoá ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const cut = w(b, 3, "rút");
  const Lane: React.FC<{ top: number; at: number; mine?: boolean }> = ({ top, at, mine }) => {
    const off = mine && f >= cut;
    return (
      <Pop at={at} style={{ left: 200, top, width: 1520, height: 270 }}><Card style={{ height: 270, boxSizing: "border-box", border: mine ? `3px solid ${EMERALD}` : undefined }}><span /></Card>
        <div style={{ position: "absolute", left: 50, top: 50, textAlign: "center", width: 170 }}><Icon name="db" size={110} color={SKY} /><div style={{ font: `700 30px ${FONT}` }}>bạn</div></div>
        <svg width={1520} height={270} style={{ position: "absolute", left: 0, top: 0 }}><line x1={240} y1={110} x2={1260} y2={110} stroke={off ? "#D6D3D1" : mine ? EMERALD : AMBER} strokeWidth={7} strokeDasharray="18 14" strokeDashoffset={off ? 0 : -f * 2} /></svg>
        <div style={{ position: "absolute", left: 630, top: mine ? 62 : 36, width: 260, textAlign: "center" }}>{mine ? <div style={{ transform: `translateY(${lerp(f, cut, cut + 14, 0, 80)}px)`, display: "grid", placeItems: "center", background: "#fff", padding: "12px 0" }}><Key c={EMERALD} size={190} /></div> : <div style={{ background: "#fff", display: "inline-block" }}><Person size={150} look="curly" shirt="#A8A29E" mood="neutral" /></div>}</div>
        {!mine && <><div style={{ position: "absolute", left: 870, top: 60, background: "#fff", padding: 8 }}><Key size={120} /></div><div style={{ position: "absolute", left: 560, top: 202, width: 400, textAlign: "center", font: `700 28px ${FONT}` }}>bên bán công cụ giữ khoá</div></>}
        {mine && f < cut && <div style={{ position: "absolute", left: 560, top: 202, width: 400, textAlign: "center", font: `700 28px ${FONT}` }}>khoá của bạn</div>}
        <div style={{ position: "absolute", left: 1290, top: 24, opacity: off ? 0.3 : 1 }}><Chip size={170} /></div>
        {off && <div style={{ position: "absolute", left: 960, top: 82 }}><Tag color="#fff" bg={C.bad} size={30}>đã cắt</Tag></div>}
      </Pop>
    );
  };
  return (
    <>
      <Head i={2}>Ai giữ chìa khoá?</Head>
      <Phase from={s(b, 1)} to={s(b, 4) - 2}>
        <Phase from={s(b, 1)} to={s(b, 2) - 2}><Pop at={s(b, 1)} style={{ left: 560, top: 420 }}><Key size={300} /></Pop><Arrow at={s(b, 1, 0.6)} x={890} y={500} w={150} color={C.ink3} /><Pop at={s(b, 1, 0.8)} style={{ left: 1080, top: 370 }}><Chip size={250} /></Pop></Phase>
        <Lane top={240} at={s(b, 2)} />
        <Lane top={550} at={s(b, 3)} mine />
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 5) - 2}>
        <Pop at={s(b, 4)} style={{ left: 510, top: 220 }}><Building w={900} h={480} label="máy chủ của mình" c={EMERALD}><div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", height: "100%", padding: "0 40px" }}><Icon name="db" size={200} color={SKY} /><Pop at={w(b, 4, "cả")} style={{ position: "relative" }}><Chip size={200} /></Pop><Pop at={w(b, 4, "cả") + 8} style={{ position: "relative" }}><Icon name="monitor" size={200} color={C.acc} /></Pop></div></Building></Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 240, top: 290 }}><Person size={400} look="glasses" shirt={C.acc} mood="neutral" /></Pop>
        <Pop at={w(b, 6, "không")} style={{ left: 780, top: 300, font: `700 50px ${FONT}`, color: C.ink3 }}><Strike at={w(b, 6, "không") + 22}>AI này giỏi cỡ nào?</Strike></Pop>
        <Pop at={w(b, 6, "dữ")} style={{ left: 780, top: 420, width: 980, font: `800 88px/1.2 ${DISPLAY}`, letterSpacing: "-.03em" }}>Dữ liệu có <Acc>ra khỏi nhà</Acc> không?</Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Ai được hỏi gì ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const BR: [string, string][] = [["Hà Nội", "1,2 tỷ"], ["Đà Nẵng", "0,7 tỷ"], ["Cần Thơ", "0,5 tỷ"], ["TP.HCM", "1,9 tỷ"]];
  return (
    <>
      <Head i={3}>Ai được hỏi gì?</Head>
      <Phase from={s(b, 1)} to={s(b, 5) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 260, width: 640 }}><Card style={{ padding: 40, height: 500, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `700 36px ${FONT}` }}>Bảng lương</div><div style={{ position: "relative", marginTop: 26, display: "grid", placeItems: "center" }}><div style={{ filter: "blur(7px)", opacity: 0.6 }}><Rows n={6} width={500} /></div><div style={{ position: "absolute", top: 60 }}><Padlock c={C.bad} size={130} /></div></div></Card></Pop>
        <Pop at={s(b, 2)} style={{ left: 920, top: 260, width: 800 }}><AppWindow title="Chat" plain style={{ position: "relative" }}><div style={{ padding: 34, height: 380, boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Lương trung bình phòng kế toán là bao nhiêu?</UserBubble></div><Pop at={s(b, 3)} style={{ position: "relative", marginTop: 26, background: "#fff", border: `2px solid ${C.bad}`, borderRadius: 18, padding: "24px 32px", font: `600 34px ${FONT}` }}>Trung bình <b>14,2 triệu</b> một tháng.</Pop></div></AppWindow></Pop>
        <Pop at={s(b, 4)} style={{ left: 920, top: 720, width: 800, textAlign: "center" }}><Tag color="#fff" bg={C.bad} size={40}>cửa sau</Tag></Pop>
        <Note left={200} top={820}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)}>
        <Pop at={s(b, 5)} style={{ left: 200, top: 300, width: 460, textAlign: "center" }}><Person size={330} look="bun" shirt={EMERALD} mood="happy" /><Pop at={w(b, 6, "chi")} style={{ position: "relative", marginTop: 20 }}><Tag color="#047857" bg="#ECFDF5" size={34}>chi nhánh Hà Nội</Tag></Pop></Pop>
        <Pop at={s(b, 5) + 8} style={{ left: 740, top: 260, width: 980 }}><Card style={{ padding: "26px 44px" }}><div style={{ font: `600 30px ${FONT}`, color: C.ink3, padding: "10px 0 16px" }}>Doanh thu tháng này</div>{BR.map(([t, v], i) => { const lock = i > 0, k = lerp(f, w(b, 6, "thì"), w(b, 6, "thì") + 14, 0, 1); return <div key={t} style={{ display: "flex", alignItems: "center", height: 94, borderTop: `1px solid ${C.line}`, font: `700 38px ${FONT}`, background: !lock && k > 0 ? "#ECFDF5" : undefined, margin: "0 -20px", padding: "0 20px" }}><span style={{ flex: 1, color: lock ? C.ink3 : C.ink }}>{t}</span>{lock ? <Padlock c="#D6D3D1" size={40} /> : <span style={{ opacity: k, color: "#047857" }}>{v}</span>}</div>; })}</Card></Pop>
        <Pop at={s(b, 7)} style={{ left: 740, top: 760, width: 980, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={34}>không hơn một dòng</Tag></Pop>
        <Note left={200} top={840}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const Row: React.FC<{ i: number; at: number; children: React.ReactNode }> = ({ i, at, children }) => <Pop at={at} style={{ left: 200, top: 190 + i * 162, width: 1520 }}><Card style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 40px", height: 142, boxSizing: "border-box" }}><Padlock c={QS[i][1]} k={lerp(f, at + 6, at + 20, 0, 1)} size={62} /><span style={{ width: 330, font: `800 38px ${DISPLAY}`, letterSpacing: "-.02em" }}>{QS[i][0]}</span><div style={{ font: `600 34px/1.35 ${FONT}`, flex: 1 }}>{children}</div></Card></Pop>;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}><Pop at={2} style={{ left: 0, right: 0, top: 360, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={120} /></Pop></Phase>
      <Phase from={s(b, 1)} to={s(b, 5) - 2}>
        <Row i={0} at={s(b, 1)}>Để viết câu lệnh: câu hỏi, tên bảng, tên cột, định nghĩa</Row>
        <Row i={1} at={s(b, 2)}>Câu lệnh chạy trên database của bạn, tài khoản chỉ đọc</Row>
        <Row i={3} at={s(b, 3)}>Tự lọc theo quyền người hỏi, trong từng câu lệnh</Row>
        <Row i={2} at={s(b, 4)}>Khoá AI riêng, cài trên máy chủ riêng <Tag size={26}>gói Enterprise</Tag></Row>
      </Phase>
      <Phase from={s(b, 5)}>
        <Big at={s(b, 5)} top={280} size={90}>Tin thì tốt.</Big>
        <Big at={s(b, 6)} top={420} size={90}><Acc>Nhưng cứ hỏi.</Acc></Big>
        <Mid at={w(b, 6, "bắt")} top={580} size={46} color={C.ink2}>bắt bên bán chỉ ra cho xem</Mid>
      </Phase>
    </>
  );
};

/* ---------- 05. Bốn câu ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Mid at={0} top={260} size={60}>“Đưa dữ liệu cho AI có an toàn không?”</Mid>
        <div style={{ position: "absolute", left: 0, right: 0, top: 430, display: "flex", justifyContent: "center", gap: 60 }}>{(["Có", "Không"] as const).map((t, i) => <Pop key={t} at={w(b, 1, i ? "hay" : "có")} style={{ position: "relative" }}><Tag color={C.ink3} bg={C.bg2} size={64}><Strike at={w(b, 1, i ? "hay" : "có") + 10}>{t}</Strike></Tag></Pop>)}</div>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 8) - 2}>
        <Mid at={s(b, 2)} top={140} size={54}><Swap at={s(b, 2)} base={<>Hỏi lại <Acc>bốn câu</Acc></>} steps={[[s(b, 7), <>Trả lời rõ cả bốn, <Acc c="#047857">hãy nói chuyện tiếp</Acc></>]]} /></Mid>
        {QS.map(([t, c], i) => { const at = s(b, 3 + i), k = lerp(f, s(b, 7) + i * 5, s(b, 7) + 14 + i * 5, 0, 1); return <Pop key={t} at={at} style={{ left: 160 + i * 410, top: 300, width: 370 }}><Card style={{ padding: "54px 20px 40px", height: 400, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 36, border: k > 0.5 ? `3px solid ${EMERALD}` : undefined }}><Padlock c={c} k={k} size={130} /><div style={{ font: `800 42px ${DISPLAY}`, letterSpacing: "-.02em" }}>{t}</div></Card></Pop>; })}
      </Phase>
      <Phase from={s(b, 8)}><OutroCard at={s(b, 8)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Câu 1/4" },
  "02": { S: B02, tag: "Câu 2/4" },
  "03": { S: B03, tag: "Câu 3/4" },
  "04": { S: B04, tag: "Câu 4/4" },
  "04b": { S: B04b, brand: () => "semanio" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_ANTOAN = LV.total;
export const LongAnToan = LV.Video;
