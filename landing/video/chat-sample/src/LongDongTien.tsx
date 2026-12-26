import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Arrow,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/dong-tien-vs-loi-nhuan/timings.json";
import BJ from "../../videos/dong-tien-vs-loi-nhuan/beats.json";

/* BẢN DÀI "Dòng tiền vs lợi nhuận" (slug dong-tien-vs-loi-nhuan). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Số minh hoạ khớp nhau: 180 + 200 − 120 − 180 = 80 triệu; lương 130 → thiếu 50.
   Beat 04b: xem ghi chú nguồn docs trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "dong-tien-vs-loi-nhuan");
const J: [string, string][] = [
  ["ba trăm tám mươi", "380"], ["một trăm tám mươi triệu", "180 triệu"], ["một trăm hai mươi triệu", "120 triệu"],
  ["một trăm ba mươi", "130"], ["một trăm lẻ năm", "105"], ["hai trăm triệu", "200 triệu"], ["tám mươi triệu", "80 triệu"],
  ["bốn mươi lăm", "45"], ["sáu mươi", "60"], ["hai mươi", "20"], ["ba mươi", "30"],
];
J.forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const PROFIT = EMERALD, CASH = C.bad;
const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
const Note: React.FC<{ at?: number; left?: number; top?: number; children?: React.ReactNode }> = ({ at = 0, left = 160, top = 860, children = "tình huống & số minh hoạ" }) => (
  <Pop at={at} style={{ left, top, font: `500 22px ${FONT}`, color: C.ink3 }}>{children}</Pop>
);

/* ---- Két sắt mở cửa, tiền xếp theo mức (triệu) ---- */
const Safe: React.FC<{ v: number; size?: number; max?: number }> = ({ v, size = 360, max = 380 }) => {
  const rows = 8, cols = 3, n = (v / max) * rows * cols;
  return (
    <svg width={size * 1.42} height={size} viewBox="0 0 142 100" style={{ overflow: "visible", display: "block" }}>
      <ellipse cx={52} cy={98} rx={52} ry={3} fill="#000" opacity={0.07} />
      <rect x={10} y={92} width={12} height={6} rx={2} fill="#1E293B" /><rect x={78} y={92} width={12} height={6} rx={2} fill="#1E293B" />
      <rect x={2} y={2} width={96} height={92} rx={8} fill="#475569" />
      <rect x={2} y={2} width={96} height={8} rx={4} fill="#64748B" />
      <rect x={11} y={12} width={78} height={73} rx={3} fill="#1E293B" />
      <rect x={11} y={12} width={78} height={6} fill="#0F172A" opacity={0.6} />
      {Array.from({ length: rows * cols }, (_, i) => {
        const k = Math.min(1, Math.max(0, n - i));
        if (k <= 0) return null;
        const r = Math.floor(i / cols), c = i % cols;
        return (
          <g key={i} opacity={k} transform={`translate(${14.5 + c * 24.3} ${77 - r * 8.2 - (1 - k) * 5})`}>
            <rect width={22.5} height={7} rx={1.4} fill={r % 2 ? "#34D399" : "#10B981"} />
            <rect y={4.8} width={22.5} height={2.2} rx={1} fill="#047857" opacity={0.45} />
            <rect x={8.6} width={5.2} height={7} fill="#ECFDF5" />
          </g>
        );
      })}
      <path d="M98 6 L134 13 Q138 14 138 18 V80 Q138 84 134 85 L98 91 Z" fill="#64748B" />
      <path d="M103 14 L130 19 V79 L103 84 Z" fill="#475569" />
      <ellipse cx={117} cy={49} rx={8} ry={10.5} fill="#CBD5E1" /><ellipse cx={117} cy={49} rx={3} ry={4} fill="#475569" />
      {[0, 60, 120].map((a) => <line key={a} x1={117 - 10 * Math.cos((a * Math.PI) / 180)} y1={49 - 13 * Math.sin((a * Math.PI) / 180)} x2={117 + 10 * Math.cos((a * Math.PI) / 180)} y2={49 + 13 * Math.sin((a * Math.PI) / 180)} stroke="#E2E8F0" strokeWidth={2} strokeLinecap="round" />)}
    </svg>
  );
};

/* ---- Hai đường: lãi luỹ kế đi lên, số dư tiền đi xuống ---- */
const PR = [12, 26, 45, 60, 82, 104, 121, 140, 158, 172, 188, 200];
const CS = [180, 196, 188, 205, 176, 182, 150, 158, 128, 112, 96, 80];
const TwoLines: React.FC<{ k: number; W?: number; H?: number; wage?: boolean; end?: boolean }> = ({ k, W = 1100, H = 400, wage, end }) => {
  const x = (i: number) => (i / 11) * W, y = (v: number) => H - (v / 230) * H;
  const path = (d: number[]) => d.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const id = React.useId().replace(/:/g, "");
  return (
    <svg width={W + 270} height={H + 46} viewBox={`-10 -10 ${W + 280} ${H + 56}`} style={{ overflow: "visible", display: "block" }}>
      <clipPath id={id}><rect x={-10} y={-20} width={(W + 20) * k} height={H + 40} /></clipPath>
      {[0, 100, 200].map((v) => <line key={v} x1={0} x2={W} y1={y(v)} y2={y(v)} stroke={C.line} strokeWidth={2} />)}
      <text x={0} y={H + 36} style={{ font: `500 22px ${FONT}` }} fill={C.ink3}>đầu tháng</text>
      <text x={W} y={H + 36} textAnchor="end" style={{ font: `500 22px ${FONT}` }} fill={C.ink3}>cuối tháng</text>
      {wage && <g><line x1={0} x2={W} y1={y(130)} y2={y(130)} stroke={AMBER} strokeWidth={3} strokeDasharray="10 8" /><text x={0} y={y(130) - 12} style={{ font: `700 22px ${FONT}` }} fill="#B45309">lương tháng · 130tr</text></g>}
      <g clipPath={`url(#${id})`} fill="none" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
        <path d={path(PR)} stroke={PROFIT} /><path d={path(CS)} stroke={CASH} />
      </g>
      {(end ?? k > 0.98) && <g>
        <circle cx={W} cy={y(200)} r={10} fill={PROFIT} /><circle cx={W} cy={y(80)} r={10} fill={CASH} />
        <text x={W + 24} y={y(200) + 4} style={{ font: `800 28px ${FONT}` }} fill="#047857">Lãi sổ sách</text><text x={W + 24} y={y(200) + 36} style={{ font: `600 24px ${FONT}` }} fill="#047857">200tr</text>
        <text x={W + 24} y={y(80) + 4} style={{ font: `800 28px ${FONT}` }} fill={CASH}>Tiền trong két</text><text x={W + 24} y={y(80) + 36} style={{ font: `600 24px ${FONT}` }} fill={CASH}>80tr</text>
      </g>}
    </svg>
  );
};

/* ---------- 00. Lãi 200, két 80, lương 130 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const v = lerp(f, s(b, 3), s(b, 3, 1), 0, 80);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 420, top: 220, width: 700 }}>
          <Card style={{ padding: 40 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, font: `600 30px ${FONT}`, color: C.ink2 }}><Icon name="receipt" size={56} color={EMERALD} />Báo cáo kinh doanh tháng</div>
            <div style={{ height: 2, background: C.line, margin: "26px 0" }} />
            {[["Doanh thu", 0.92, 6], ["Giá vốn & chi phí", 0.66, 14]].map(([t, k, d]) => (
              <div key={t as string} style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 18, font: `500 26px ${FONT}`, color: C.ink3 }}>
                <span style={{ width: 230 }}>{t}</span><div style={{ height: 14, borderRadius: 7, background: "#E7E5E4", width: 340 * (k as number) * lerp(f, d as number, (d as number) + 14, 0, 1) }} />
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 26 }}>
              <span style={{ font: `700 40px ${FONT}` }}>Lãi</span>
              <span style={{ font: `800 92px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ok }}>+{Math.round(lerp(f, w(b, 0, "lãi"), w(b, 0, "lãi") + 24, 0, 200))} triệu</span>
            </div>
          </Card>
        </Pop>
        <Pop at={s(b, 1)} style={{ left: 1200, top: 300 }}><Person size={280} mood="happy" shirt={SKY} /></Pop>
        <Pop at={w(b, 1, "tháng")} style={{ left: 1230, top: 620 }}><Tag color={C.ok} bg="#ECFDF5" size={32}>“Tháng tốt!”</Tag></Pop>
        <Note />
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Pop at={s(b, 2)} style={{ left: 260, top: 170, width: 380 }}>
          <div style={{ background: "#1C1917", borderRadius: 48, padding: 16, boxShadow: "0 24px 60px rgba(0,0,0,.18)" }}>
            <div style={{ background: "#fff", borderRadius: 34, height: 590, padding: "36px 28px", boxSizing: "border-box" }}>
              <div style={{ display: "flex", justifyContent: "space-between", font: `600 22px ${FONT}`, color: C.ink3 }}><span>Ngân hàng</span><span>mùng 5</span></div>
              <div style={{ marginTop: 34, borderRadius: 22, background: "#0F766E", color: "#fff", padding: "26px 24px" }}>
                <div style={{ font: `500 22px ${FONT}`, opacity: 0.85 }}>Số dư tài khoản</div>
                <div style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.02em", marginTop: 8 }}>{f >= s(b, 3) ? `${Math.round(v)} triệu` : "• • •"}</div>
              </div>
              {[0, 1, 2].map((i) => <div key={i} style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 28 }}><div style={{ width: 44, height: 44, borderRadius: 14, background: "#F0FDFA" }} /><div style={{ flex: 1 }}><div style={{ height: 12, borderRadius: 6, background: "#E7E5E4", width: `${80 - i * 15}%` }} /><div style={{ height: 10, borderRadius: 5, background: "#F5F5F4", width: "45%", marginTop: 8 }} /></div></div>)}
            </div>
          </div>
        </Pop>
        <Pop at={s(b, 3)} style={{ left: 780, top: 230, width: 820 }}>
          <Bar label="Trong tài khoản" v={v} max={130} color={EMERALD} />
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 780, top: 370, width: 820 }}>
          <Bar label="Bảng lương" v={lerp(f, s(b, 4), s(b, 4, 0.8), 0, 130)} max={130} color={AMBER} />
        </Pop>
        <Pop at={s(b, 4, 1)} style={{ left: 780, top: 550, display: "flex", alignItems: "center", gap: 34 }}>
          <Person size={210} mood="worried" shirt={SKY} />
          <span style={{ font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad }}>Thiếu 50 triệu</span>
        </Pop>
        <Note />
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 6) - 2}>
        <Big at={s(b, 5)} top={170} size={76}>Lãi <Acc c={C.ok}>200 triệu</Acc>, sao trong két <Acc c={C.bad}>không có tiền?</Acc></Big>
        <Pop at={s(b, 5, 0.4)} style={{ left: 660, top: 350 }}><Safe v={lerp(f, s(b, 5, 0.6), s(b, 5, 2.2), 380, 80)} size={420} /></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Mid at={s(b, 6)} top={170} size={46}>Kế toán không tính nhầm.</Mid>
        {([["Báo cáo", "lãi 200 triệu", w(b, 7, "báo"), "receipt", PROFIT, "LỢI NHUẬN", w(b, 8, "lợi")], ["Tài khoản", "còn 80 triệu", w(b, 7, "tài"), "money", CASH, "DÒNG TIỀN", w(b, 8, "dòng")]] as [string, string, number, "receipt" | "money", string, string, number][]).map(([t, d, at, ic, c, n, at2], i) => (
          <Pop key={t} at={at} style={{ left: 300 + i * 700, top: 290, width: 620 }}>
            <Card style={{ padding: 40, textAlign: "center", border: `3px solid ${f >= at2 ? c : C.line}` }}>
              <Icon name={ic} size={120} color={c} />
              <div style={{ font: `600 34px ${FONT}`, color: C.ink2, marginTop: 14 }}>{t}</div>
              <div style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.02em", marginTop: 4 }}>{d}</div>
              <div style={{ marginTop: 18 }}><Tag color={C.ok} bg="#ECFDF5" size={30}>✓ đúng</Tag></div>
              <div style={{ height: 70, marginTop: 24 }}><Pop at={at2} style={{ position: "relative", font: `800 50px ${DISPLAY}`, color: c === PROFIT ? "#047857" : c }}>{n}</Pop></div>
            </Card>
          </Pop>
        ))}
        <Pop at={w(b, 7, "cùng")} style={{ left: 0, right: 0, top: 830, textAlign: "center" }}><Tag color={C.ink} bg="#FEF9C3" size={32}>cùng một lúc</Tag></Pop>
      </Phase>
    </>
  );
};
const Bar: React.FC<{ label: string; v: number; max: number; color: string }> = ({ label, v, max, color }) => (
  <div>
    <div style={{ display: "flex", justifyContent: "space-between", font: `600 32px ${FONT}`, marginBottom: 12 }}><span style={{ color: C.ink2 }}>{label}</span><span style={{ fontWeight: 800 }}>{Math.round(v)} triệu</span></div>
    <div style={{ height: 44, borderRadius: 14, background: C.bg2 }}><div style={{ height: 44, borderRadius: 14, background: color, width: `${(v / max) * 100}%` }} /></div>
  </div>
);

/* ---------- 01. Ghi sổ ≠ tiền đổi tay: hai làn thời gian ---------- */
const Lane: React.FC<{ y: number; name: string; icon: "sheet" | "lock"; color: string; at: number }> = ({ y, name, icon, color, at }) => {
  const f = useCurrentFrame();
  return (
    <Pop at={at} style={{ left: 180, top: y, width: 1560, height: 130 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, height: 130 }}>
        <Icon name={icon} size={76} color={color} /><span style={{ font: `700 34px ${FONT}`, width: 160 }}>{name}</span>
      </div>
      <div style={{ position: "absolute", left: 300, top: 63, height: 5, borderRadius: 3, background: "#D6D3D1", width: lerp(f, at, at + 24, 0, 1230) }} />
    </Pop>
  );
};
const Mark: React.FC<{ at: number; x: number; y: number; color: string; children: React.ReactNode; up?: boolean }> = ({ at, x, y, color, children, up }) => (
  <Pop at={at} style={{ left: x - 200, top: y, width: 400, height: 130, textAlign: "center" }}>
    <div style={{ position: "absolute", left: 180, top: 45, width: 40, height: 40, borderRadius: "50%", background: color, border: "6px solid #fff", boxSizing: "border-box", boxShadow: "0 4px 14px rgba(0,0,0,.18)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: up ? -18 : 92 }}><Tag color="#fff" bg={color} size={28}>{children}</Tag></div>
  </Pop>
);
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const c1 = w(b, 2, "khách"), c2 = s(b, 3);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        {([["Lợi nhuận", "là ý kiến", w(b, 0, "lợi"), "receipt", EMERALD, "#047857"], ["Tiền mặt", "là sự thật", w(b, 0, "tiền"), "money", C.bad, C.bad]] as [string, string, number, "receipt" | "money", string, string][]).map(([t, d, at, ic, c, tc], i) => (
          <Pop key={t} at={at} style={{ left: 240 + i * 760, top: 290, width: 680, textAlign: "center" }}>
            <Icon name={ic} size={190} color={c} />
            <div style={{ font: `800 80px ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 30 }}>{t}</div>
            <div style={{ font: `700 54px ${FONT}`, color: tc, marginTop: 6 }}>{d}</div>
          </Pop>
        ))}
        <Mid at={4} top={170} size={34} color={C.ink3}>Câu cửa miệng của dân tài chính</Mid>
      </Phase>
      <Phase from={s(b, 1)} to={c2 - 2}>
        <Big at={s(b, 1)} top={140} size={54}>Ghi lúc <Acc c="#047857">phát sinh</Acc>, không phải lúc <Acc c={C.bad}>tiền đổi tay</Acc></Big>
        <Lane y={340} name="Sổ sách" icon="sheet" color={EMERALD} at={s(b, 1, 0.8)} />
        <Lane y={580} name="Két tiền" icon="lock" color={C.bad} at={s(b, 1, 1.2)} />
        <Pop at={s(b, 2)} style={{ left: 480, top: 270, width: 200, textAlign: "center", font: `600 28px ${FONT}`, color: C.ink3 }}>hôm nay</Pop>
        <Mark at={w(b, 2, "sổ")} x={580} y={340} color={EMERALD}>+ doanh thu</Mark>
        <Pop at={c1} style={{ left: 604, top: 500, width: 976, textAlign: "center", font: `600 30px ${FONT}`, color: C.ink2 }}>
          <div style={{ height: 3, background: C.ink3, width: lerp(f, c1, c1 + 40, 0, 976), marginBottom: 12 }} />chờ {Math.round(lerp(f, c1, c1 + 40, 0, 45))} ngày
        </Pop>
        <Mark at={c1 + 40} x={1580} y={580} color={C.bad}>tiền mới về</Mark>
      </Phase>
      <Phase from={c2} to={s(b, 5) - 2}>
        <Big at={c2} top={140} size={54}>Nhập hàng thì <Acc>ngược lại</Acc></Big>
        <Lane y={340} name="Sổ sách" icon="sheet" color={EMERALD} at={c2} />
        <Lane y={580} name="Két tiền" icon="lock" color={C.bad} at={c2 + 4} />
        <Mark at={s(b, 4)} x={580} y={580} color={C.bad}>− tiền rời két ngay</Mark>
        <Pop at={w(b, 4, "nhưng")} style={{ left: 760, top: 480, display: "flex", gap: 10 }}>{[0, 1, 2, 3, 4, 5].map((i) => <Icon key={i} name="box" size={72} color={AMBER} style={{ opacity: lerp(f, w(b, 4, "nhưng") + i * 6, w(b, 4, "nhưng") + i * 6 + 8, 0, 1) }} />)}</Pop>
        <Mark at={w(b, 4, "bán")} x={1580} y={340} color={EMERALD}>− chi phí, khi bán được</Mark>
      </Phase>
      <Phase from={s(b, 5)}>
        <Big at={s(b, 5)} top={190} size={62}>Dòng tiền không có chỗ cho quy ước</Big>
        <Pop at={w(b, 6, "tiền")} style={{ left: 330, top: 380, width: 580 }}><Card style={{ padding: 44, textAlign: "center", border: `3px solid ${EMERALD}` }}><Icon name="money" size={130} color={EMERALD} /><div style={{ font: `800 46px ${FONT}`, marginTop: 20 }}>Tiền đã vào</div></Card></Pop>
        <Pop at={s(b, 6, 1.2)} style={{ left: 1010, top: 380, width: 580 }}><Card style={{ padding: 44, textAlign: "center", border: `3px solid ${C.line}` }}><div style={{ opacity: 0.35, filter: "grayscale(1)" }}><Icon name="money" size={130} color={C.ink3} /></div><div style={{ font: `800 46px ${FONT}`, marginTop: 20, color: C.ink3 }}>Chưa vào</div></Card></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Cầu nối: 180 + 200 − 120 − 180 = 80 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t0 = s(b, 2), t1 = w(b, 3, "200"), t2 = w(b, 4, "120"), t3 = w(b, 6, "180"), t4 = s(b, 8);
  const H = 400, y = (v: number) => (v / 380) * H;
  const cash = lerp(f, t0, t0 + 24, 0, 180) + lerp(f, t1, t1 + 24, 0, 200) - lerp(f, t2, t2 + 30, 0, 120) - lerp(f, t3, t3 + 30, 0, 180);
  const bars: [string, string, number, number, number, string][] = [
    ["Đầu tháng", "180", t0, 0, 180, "#94A3B8"], ["Lãi", "+200", t1, 180, 380, EMERALD], ["Hàng trong kho", "−120", t2, 260, 380, AMBER],
    ["Khách sỉ nợ", "−180", t3, 80, 260, ROSE], ["Còn trong két", "80", t4, 0, 80, C.bad],
  ];
  return (
    <>
      <Phase from={0} to={s(b, 9) - 2}>
        <Mid at={0} top={96} size={46}>200 triệu tiền lãi <Acc>đi đâu?</Acc></Mid>
        <div style={{ position: "absolute", left: 140, top: 262, width: 1080, height: H + 90 }}>
          <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: H, height: 3, background: "#A8A29E" }}>{null}</Pop>
          {bars.map(([t, v, at, lo, hi, c], i) => {
            const k = lerp(f, at, at + 24, 0, 1), down = v.startsWith("−");
            return (
              <React.Fragment key={t}>
                {f >= at && <>
                  <div style={{ position: "absolute", left: i * 220 + 10, width: 170, bottom: 90 + (down ? y(hi) - y(hi - lo) * k : y(lo)), height: y(hi - lo) * k, background: c, borderRadius: 10 }} />
                  {i < 4 && <div style={{ position: "absolute", left: i * 220 + 180, width: 50, bottom: 89 + y(down ? lo : hi), borderTop: `2px dashed ${C.ink3}`, opacity: k }} />}
                </>}
                <Pop at={at + 10} style={{ left: i * 220 + 10, width: 170, bottom: 90 + y(hi) + 10, textAlign: "center", font: `800 40px ${DISPLAY}` }}>{v}</Pop>
                <Pop at={at} style={{ left: i * 220 - 15, width: 220, top: H + 18, textAlign: "center", font: `600 26px ${FONT}`, color: C.ink2 }}>{t}</Pop>
              </React.Fragment>
            );
          })}
        </div>
        <Pop at={t0} style={{ left: 1310, top: 330 }}><Safe v={cash} size={320} /><div style={{ width: 322, textAlign: "center", marginTop: 16, font: `800 52px ${DISPLAY}`, letterSpacing: "-.02em", color: f >= t4 ? C.bad : C.ink }}>{Math.round(cash)} triệu</div></Pop>
        <Phase from={s(b, 5)} to={s(b, 6) - 2}><Pop at={s(b, 5)} style={{ left: 140, top: 775 }}><Tag color="#92400E" bg="#FFFBEB" size={30}>Trên sổ: hàng tồn là tài sản, chưa phải chi phí → lãi vẫn nguyên 200</Tag></Pop></Phase>
        <Phase from={s(b, 7)} to={s(b, 8) - 2}><Pop at={s(b, 7)} style={{ left: 140, top: 775 }}><Tag color="#9F1239" bg="#FFF1F2" size={30}>Trên sổ: đã ghi doanh thu · trong két: chưa có đồng nào</Tag></Pop></Phase>
        <Note left={1590} top={775}>triệu đồng · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 9)}>
        <Big at={s(b, 9)} top={180} size={68}>Không ai lấy mất.</Big>
        {([["Trong kho", "120 triệu", w(b, 10, "kho"), "box", AMBER], ["Ngoài đường", "180 triệu", w(b, 10, "ngoài"), "receipt", ROSE]] as [string, string, number, "box" | "receipt", string][]).map(([t, v, at, ic, c], i) => (
          <Pop key={t} at={at} style={{ left: 330 + i * 680, top: 340, width: 580 }}>
            <Card style={{ padding: 44, textAlign: "center" }}><Icon name={ic} size={150} color={c} /><div style={{ font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 20 }}>{v}</div><div style={{ font: `600 36px ${FONT}`, color: C.ink2 }}>{t}</div></Card>
          </Pop>
        ))}
      </Phase>
    </>
  );
};

/* ---------- 03. Hai đường tách nhau + ba con số ---------- */
const NumCard: React.FC<{ at: number; n: number; t: string; sub: string; subAt: number; children: React.ReactNode }> = ({ at, n, t, sub, subAt, children }) => (
  <Pop at={at} style={{ left: 130 + (n - 1) * 565, top: 270, width: 530 }}>
    <Card style={{ padding: 34, height: 520, boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}><span style={{ width: 52, height: 52, borderRadius: 16, background: C.accSoft, color: C.accInk, display: "grid", placeItems: "center", font: `800 30px ${FONT}` }}>{n}</span><span style={{ font: `700 34px ${FONT}` }}>{t}</span></div>
      <div style={{ height: 270, display: "grid", placeItems: "center", marginTop: 14 }}>{children}</div>
      <Pop at={subAt} style={{ position: "relative", font: `600 29px/1.35 ${FONT}`, color: C.ink2 }}>{sub}</Pop>
    </Card>
  </Pop>
);
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const g = (a: number, d = 40) => lerp(f, a, a + d, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Mid at={0} top={130} size={44}>Sổ sách vẫn lãi, cửa hàng vẫn đóng cửa</Mid>
        <Pop at={4} style={{ left: 260, top: 250 }}><TwoLines k={lerp(f, 6, w(b, 2, "cạn"), 0, 1)} wage /></Pop>
        <Pop at={s(b, 1)} style={{ left: 480, top: 765 }}><Tag color={C.ink2} bg={C.bg2} size={32}>Lỗ: chết từ từ</Tag></Pop>
        <Pop at={s(b, 2)} style={{ left: 820, top: 765 }}><Tag color="#fff" bg={C.bad} size={32}>Cạn tiền: chết trong một ngày</Tag></Pop>
        <Note left={260} top={860}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)}>
        <Mid at={s(b, 3)} top={140} size={48}>Muốn thấy trước, nhìn <Acc>ba con số</Acc></Mid>
        <NumCard at={s(b, 4)} n={1} t="Tiền vào, ra thật" sub="Két dày lên hay mỏng đi?" subAt={s(b, 5)}>
          <svg width={440} height={260} viewBox="0 0 440 260">
            {[[110, 82], [96, 130], [120, 104], [88, 142]].map(([i, o], n) => { const k = g(s(b, 4) + n * 8, 20); return <g key={n}><rect x={30 + n * 104} y={130 - i * k} width={62} height={i * k} rx={8} fill={EMERALD} /><rect x={30 + n * 104} y={134} width={62} height={(o * k * 120) / 142} rx={8} fill={C.bad} /></g>; })}
            <line x1={10} x2={430} y1={132} y2={132} stroke={C.ink} strokeWidth={3} />
          </svg>
        </NumCard>
        <NumCard at={s(b, 6)} n={2} t="Công nợ phải thu" sub="Nợ phình, doanh thu đứng yên: bạn đang tài trợ vốn cho khách" subAt={w(b, 7, "nghĩa")}>
          <svg width={440} height={260} viewBox="0 0 440 260">
            {[40, 66, 100, 144, 196].map((h, n) => { const k = g(s(b, 7) + n * 9, 16); return <rect key={n} x={24 + n * 82} y={236 - h * k} width={56} height={h * k} rx={8} fill={ROSE} />; })}
            <path d="M20 128 L420 122" stroke={SKY} strokeWidth={7} strokeLinecap="round" strokeDasharray={400} strokeDashoffset={400 * (1 - g(w(b, 7, "doanh"), 24))} />
            <text x={20} y={106} style={{ font: `700 24px ${FONT}` }} fill="#0369A1" opacity={g(w(b, 7, "doanh"), 10)}>doanh thu</text>
            <text x={418} y={26} textAnchor="end" style={{ font: `700 24px ${FONT}` }} fill="#BE123C" opacity={g(s(b, 7) + 30, 10)}>khách nợ</text>
          </svg>
        </NumCard>
        <NumCard at={s(b, 8)} n={3} t="Tiền kẹt trong kho" sub="Hàng tăng nhanh hơn tốc độ bán: tiền đông lạnh" subAt={w(b, 9, "tiền")}>
          <svg width={440} height={260} viewBox="0 0 440 260">
            {Array.from({ length: 12 }, (_, i) => { const c = i % 4, r = Math.floor(i / 4), k = g(s(b, 8) + 10 + i * 7, 10), ice = g(w(b, 9, "đông"), 24); return (
              <g key={i} opacity={k} transform={`translate(${36 + c * 94} ${178 - r * 78 - (1 - k) * 20})`}>
                <rect width={86} height={70} rx={8} fill="#F5C06A" /><rect x={34} width={18} height={70} fill="#E3A33B" /><rect width={86} height={70} rx={8} fill="#BAE6FD" opacity={ice * 0.88} />
                <path d="M8 0 l5 16 l5 -16 M56 0 l6 22 l6 -22" fill="#fff" opacity={ice} />
              </g>); })}
            <line x1={20} x2={424} y1={252} y2={252} stroke="#A8A29E" strokeWidth={4} strokeLinecap="round" />
          </svg>
        </NumCard>
      </Phase>
    </>
  );
};

/* ---------- 04. Chu kỳ tiền mặt ---------- */
const PX = 11.5;
const Seg: React.FC<{ at: number; x: number; days: number; y: number; color: string; children: React.ReactNode }> = ({ at, x, days, y, color, children }) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{ position: "absolute", left: x * PX, top: y, height: 88, width: lerp(f, at, at + 26, 0, days * PX), background: color, borderRadius: 14, display: "grid", placeItems: "center", overflow: "hidden", whiteSpace: "nowrap", font: `700 28px ${FONT}`, color: "#fff" }}>{children}</div>
  );
};
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const cyc = lerp(f, w(b, 1, "tới"), s(b, 2) - 10, 0, 1);
  const P = 8, cx = 960, cy = 520, R = 220;
  const st: [string, "money" | "box" | "receipt", string, number][] = [["Chi tiền nhập hàng", "money", C.bad, -90], ["Hàng nằm kho", "box", AMBER, 0], ["Khách nợ", "receipt", ROSE, 90], ["Tiền về két", "lock" as never, EMERALD, 180]];
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Big at={w(b, 0, "chu")} top={110} size={62}>Chu kỳ <Acc>tiền mặt</Acc></Big>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="#E7E5E4" strokeWidth={18} />
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.acc} strokeWidth={18} strokeLinecap="round" strokeDasharray={2 * Math.PI * R} strokeDashoffset={2 * Math.PI * R * (1 - cyc)} transform={`rotate(-90 ${cx} ${cy})`} opacity={cyc > 0 ? 1 : 0} />
        </svg>
        {st.map(([t, ic, c, a], i) => {
          const x = cx + R * Math.cos((a * Math.PI) / 180), y = cy + R * Math.sin((a * Math.PI) / 180);
          return (
            <Pop key={t} at={s(b, 1, i * 0.7)} style={{ left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: "50%", background: "#fff", boxShadow: "0 8px 26px rgba(0,0,0,.12)", display: "grid", placeItems: "center" }}>
              <Icon name={ic} size={76} color={c} />
              <span style={{ position: "absolute", whiteSpace: "nowrap", font: `700 32px ${FONT}`, ...(i === 0 ? { left: 140, top: 6 } : i === 1 ? { left: 140, top: 40 } : i === 2 ? { left: 140, top: 74 } : { right: 140, top: 40 }) }}>{t}</span>
            </Pop>
          );
        })}
        <Pop at={w(b, 1, "mất")} style={{ left: cx - 150, top: cy - 60, width: 300, textAlign: "center", font: `800 48px/1.15 ${DISPLAY}`, letterSpacing: "-.02em" }}>bao nhiêu<br />ngày?</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 7) - 2}>
        <div style={{ position: "absolute", left: 300, top: 130, width: 1400, height: 700 }}>
          <Pop at={s(b, 2)} style={{ left: 0, top: 0, font: `700 38px ${FONT}` }}>Nhà phân phối</Pop>
          <Seg at={w(b, 2, "để")} x={0} days={60} y={70} color="#D97706">nằm kho · 60 ngày</Seg>
          <Seg at={w(b, 2, "cho")} x={60} days={45} y={70} color="#E11D48">đại lý nợ · 45 ngày</Seg>
          <Pop at={s(b, 3)} style={{ left: 0, top: 176, width: 105 * PX, borderTop: `4px solid ${C.ink}`, paddingTop: 12, textAlign: "center", font: `800 46px ${DISPLAY}`, letterSpacing: "-.02em" }}><Acc c={C.bad}>105 ngày</Acc> một đồng vốn mới về nhà</Pop>
          <Pop at={s(b, 4)} style={{ left: 0, top: 330, font: `700 38px ${FONT}` }}>Shop bán lẻ</Pop>
          <Seg at={w(b, 5, "hàng")} x={0} days={20} y={400} color="#D97706">kho · 20 ngày</Seg>
          <Pop at={w(b, 5, "khách")} style={{ left: 20 * PX + 14, top: 400, height: 88, display: "flex", alignItems: "center" }}><Tag color="#047857" bg="#ECFDF5" size={28}>khách trả ngay → cầm tiền</Tag></Pop>
          <Seg at={w(b, 5, "mà")} x={0} days={30} y={502} color="#475569">được nợ · 30 ngày</Seg>
          <Pop at={s(b, 6)} style={{ left: 30 * PX + 30, top: 504, height: 88, display: "flex", alignItems: "center", gap: 16, font: `800 46px ${DISPLAY}`, letterSpacing: "-.02em", color: "#047857" }}>−10 ngày<span style={{ font: `600 30px ${FONT}`, letterSpacing: 0, color: C.ink2 }}>cầm tiền trước, trả nhà cung cấp sau</span></Pop>
        </div>
        <Icon name="ship" size={120} color={AMBER} style={{ position: "absolute", left: 130, top: 190 }} />
        <Pop at={s(b, 4)} style={{ left: 130, top: 540 }}><Person size={130} mood="happy" shirt={EMERALD} /></Pop>
        <Note left={300} top={790}>chu kỳ = ngày nằm kho + ngày khách nợ − ngày được nợ nhà cung cấp · số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 7)}>
        <Big at={s(b, 7)} top={170} size={62}>Cùng mức lãi, <Acc>hai cuộc sống khác hẳn</Acc></Big>
        {([["Thu nợ sớm hơn", w(b, 8, "thu"), "clock", ROSE], ["Ôm kho ít đi", w(b, 8, "ôm"), "box", AMBER]] as [string, number, "clock" | "box", string][]).map(([t, at, ic, c], i) => (
          <Pop key={t} at={at} style={{ left: 260 + i * 480, top: 350, width: 440 }}><Card style={{ padding: 40, textAlign: "center", border: `3px solid ${EMERALD}` }}><Icon name={ic} size={130} color={c} /><div style={{ font: `700 38px ${FONT}`, marginTop: 20 }}>{t}</div></Card></Pop>
        ))}
        <Pop at={w(b, 8, "cứu")} style={{ left: 1210, top: 440, font: `800 80px ${DISPLAY}`, color: C.ink3 }}>&gt;</Pop>
        <Pop at={w(b, 8, "cố")} style={{ left: 1290, top: 390, width: 380 }}><Card style={{ padding: 34, textAlign: "center" }}><div style={{ font: `800 64px ${DISPLAY}`, color: C.ink3 }}>+ vài %</div><div style={{ font: `600 30px ${FONT}`, color: C.ink3 }}>lợi nhuận</div></Card></Pop>
        <Pop at={w(b, 8, "cứu")} style={{ left: 260, width: 920, top: 700, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={34}>cứu dòng tiền nhanh hơn</Tag></Pop>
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
      <Phase from={0} to={s(b, 1) - 2}>
        <Mid at={0} top={190} size={48}>Ba con số, <Acc>ba nơi</Acc></Mid>
        {([["File công nợ", w(b, 0, "file"), "sheet", ROSE], ["Phần mềm kho", w(b, 0, "kho"), "box", AMBER], ["Sổ quỹ", w(b, 0, "sổ"), "receipt", EMERALD]] as [string, number, "sheet" | "box" | "receipt", string][]).map(([t, at, ic, c], i) => (
          <Pop key={t} at={at} style={{ left: 280 + i * 480, top: 350 + (i % 2) * 60, width: 400 }}><Card style={{ padding: 40, textAlign: "center" }}><Icon name={ic} size={130} color={c} /><div style={{ font: `700 36px ${FONT}`, marginTop: 18 }}>{t}</div></Card></Pop>
        ))}
      </Phase>
      <Phase from={s(b, 1)} to={w(b, 1, "đặt") - 14}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 250, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 510, display: "flex", justifyContent: "center", gap: 24 }}>
          {([["Google Sheets", w(b, 1, "google"), "sheet"], ["Cơ sở dữ liệu", w(b, 1, "cơ"), "db"]] as [string, number, "sheet" | "db"][]).map(([t, at, ic]) => <Pop key={t} at={at} style={{ position: "relative" }}><Card style={{ padding: "26px 40px", display: "flex", alignItems: "center", gap: 20, font: `700 36px ${FONT}` }}><Icon name={ic} size={76} color={ic === "sheet" ? EMERALD : SKY} />{t}</Card></Pop>)}
        </div>
      </Phase>
      <Phase from={w(b, 1, "đặt") - 12} to={s(b, 3) - 2}>
        <Pop at={w(b, 1, "đặt") - 12} style={{ left: 200, top: 160, width: 1520 }}>
          <AppWindow title="Lãi luỹ kế và số dư tiền · tháng này" style={{ position: "relative" }}>
            <div style={{ padding: "40px 50px 30px" }}><TwoLines k={lerp(f, w(b, 1, "đặt"), s(b, 2), 0, 1)} W={1120} H={420} /></div>
          </AppWindow>
        </Pop>
        <Pop at={s(b, 2)} style={{ left: 760, top: 770 }}><Tag color="#fff" bg={C.bad} size={32}>lãi đi lên, tiền đi xuống</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 4) - 2}>
        <Pop at={s(b, 3)} style={{ left: 360, top: 170, width: 1200 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 34 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Công nợ quá hạn trên 30 ngày đang là bao nhiêu?</UserBubble></div>
              <Pop at={s(b, 3, 2)} style={{ position: "relative", marginTop: 24, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, padding: "26px 32px" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}><span style={{ font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }}>65 triệu</span><span style={{ font: `500 28px ${FONT}`, color: C.ink2 }}>quá hạn trên 30 ngày · 3 khách</span></div>
                {[["Đại lý A", 38], ["Đại lý B", 17], ["Đại lý C", 10]].map(([n, v], i) => (
                  <div key={n} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20, font: `600 28px ${FONT}` }}><span style={{ width: 150 }}>{n}</span><div style={{ height: 28, borderRadius: 8, background: ROSE, width: (v as number) * 18 * lerp(f, s(b, 3, 2.2) + i * 5, s(b, 3, 2.2) + i * 5 + 16, 0, 1) }} />{v} tr</div>
                ))}
              </Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 200, top: 200, width: 740 }}>
          <AppWindow title="Alerts · New Alert" style={{ position: "relative" }}>
            <div style={{ padding: 34, font: `600 30px ${FONT}` }}>
              {([["Metric", "Số dư tiền mặt", w(b, 4, "số")], ["Condition", "is less than", w(b, 4, "xuống")], ["Threshold", "130.000.000", w(b, 4, "mức")], ["Channel", "Telegram", w(b, 4, "nhắn")]] as [string, string, number][]).map(([k, v, at]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${C.line}`, height: 84 }}><span style={{ color: C.ink3 }}>{k}</span><Pop at={at} style={{ position: "relative" }}>{v}</Pop></div>
              ))}
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 4, "trước")} style={{ left: 1040, top: 230, width: 680 }}>
          <Card style={{ padding: 34, borderLeft: `8px solid ${AMBER}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", font: `600 26px ${FONT}`, color: C.ink3 }}><span>Cảnh báo</span><span>ngày 27</span></div>
            <div style={{ font: `700 36px/1.35 ${FONT}`, marginTop: 14 }}>Số dư tiền mặt còn 128 triệu, thấp hơn mức lương tháng 130 triệu.</div>
          </Card>
        </Pop>
        <Pop at={w(b, 4, "trước") + 12} style={{ left: 1040, top: 540, display: "flex", alignItems: "center", gap: 26 }}>
          <Person size={180} mood="neutral" shirt={SKY} /><Tag color={C.ok} bg="#ECFDF5" size={34}>còn 8 ngày để xoay</Tag>
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- 05. Kết ---------- */
const B05: React.FC = () => {
  const b = "05";
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        {([["Lợi nhuận", <>có nên <Acc c="#047857">tồn tại</Acc> không?</>, s(b, 1), "receipt", EMERALD], ["Dòng tiền", <>có <Acc c={C.bad}>sống qua tháng sau</Acc> không?</>, s(b, 2), "money", C.bad]] as [string, React.ReactNode, number, "receipt" | "money", string][]).map(([t, d, at, ic, c], i) => (
          <Pop key={t} at={at} style={{ left: 340, top: 230 + i * 270, width: 1240 }}><Card style={{ padding: "40px 50px", display: "flex", alignItems: "center", gap: 44 }}><Icon name={ic} size={130} color={c} /><div><div style={{ font: `600 34px ${FONT}`, color: C.ink2 }}>{t}</div><div style={{ font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em", marginTop: 6 }}>{d}</div></div></Card></Pop>
        ))}
        <Mid at={2} top={130} size={38} color={C.ink3}>Nhớ thế này</Mid>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Mid at={s(b, 3)} top={220} size={44} color={C.ink2}>Đừng chỉ hỏi “lãi bao nhiêu?”</Mid>
        <Big at={s(b, 4)} top={310} size={88}>Tiền của mình <Acc>đang ở đâu?</Acc></Big>
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", gap: 90 }}>
          {([["trong két", "lock", EMERALD], ["trong kho", "box", AMBER], ["ngoài đường", "receipt", ROSE]] as [string, "lock" | "box" | "receipt", string][]).map(([t, ic, c], i) => <Pop key={t} at={s(b, 4, 0.8 + i * 0.3)} style={{ position: "relative", textAlign: "center", font: `600 34px ${FONT}` }}><Icon name={ic} size={140} color={c} /><div style={{ marginTop: 12 }}>{t}</div></Pop>)}
        </div>
      </Phase>
      <Phase from={s(b, 5)}><OutroCard at={s(b, 5)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Ghi sổ · Tiền thật" },
  "02": { S: B02, tag: "Tiền đi đâu" },
  "03": { S: B03, tag: "Ba con số" },
  "04": { S: B04, tag: "Chu kỳ tiền mặt" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DONGTIEN = LV.total;
export const LongDongTien = LV.Video;
