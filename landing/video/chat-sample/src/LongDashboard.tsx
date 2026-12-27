import React from "react";
import { nhac } from "./illus";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Acc, Tag, Title, Note, Strike, muot, nay, swing,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, SceneMap,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Khi, pha, ti } from "./mem";
import { Ban, Bien, Bong, CanDia, Dat, Dau, Dem, Di, Lac, Nguoi, Roi } from "./vat";
import TJ from "../../videos/dashboard-linh-hoat-hoa-roi/timings.json";
import BJ from "../../videos/dashboard-linh-hoat-hoa-roi/beats.json";

/* BẢN DÀI "Dashboard linh hoạt hoá rối" (slug dashboard-linh-hoat-hoa-roi), dựng theo voice thật.
   Beat sản phẩm có sẵn trong voice (05, câu 5–6). Audio cũ còn đọc "Semantix": cần re-voice; phụ đề đã sửa.
   Không dùng logo Looker Studio, chỉ ghi chữ. Claim sản phẩm: hỏi tiếng Việt + ngữ cảnh (vi/ai-chat/README.md),
   câu hỏi gợi ý do Admin cấu hình (vi/studio/suggestions.md).
   Ẩn dụ: bảng điều khiển đầy nút → chìa khoá năm răng → dãy ổ khoá → đào giếng bị lấp → tự bơi → dây rối → cái trần. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "dashboard-linh-hoat-hoa-roi");
const FIX = { "Lúc-cơ": "Looker", "x-tu-đi-ô": "Studio", "x-tu-đi-ô,": "Studio,", "Semantix:": "Semanio:" };
type MoodP = React.ComponentProps<typeof Person>["mood"];
/** đổi nét mặt thì tan dần 8 khung, không bật trong một khung: doi = [[mốc, mặt mới], …] theo thứ tự thời gian */
type Doi = { doi?: [number, MoodP][] };
const useMat = (mood: MoodP, doi: [number, MoodP][] = []) => { const f = useCurrentFrame(), n = doi.filter(([a]) => f >= a).length; return { cu: n > 1 ? doi[n - 2][1] : mood, moi: n ? doi[n - 1][1] : undefined, k: n ? ti(f, doi[n - 1][0], 8) : 0 }; };
const Ng: React.FC<React.ComponentProps<typeof Nguoi> & Doi> = ({ doi, mood, ...p }) => { const m = useMat(mood, doi); return <>{m.k < 1 && <Nguoi {...p} mood={m.cu} />}{m.k > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: m.k }}><Nguoi {...p} mood={m.moi} /></div>}</>; };
const Pe: React.FC<React.ComponentProps<typeof Person> & Doi> = ({ doi, mood, style, ...p }) => { const m = useMat(mood, doi); return <div style={{ position: "relative", width: p.size, height: p.size, ...style }}>{m.k < 1 && <Person {...p} mood={m.cu} style={{ position: "absolute", left: 0, top: 0 }} />}{m.k > 0 && <Person {...p} mood={m.moi} style={{ position: "absolute", left: 0, top: 0, opacity: m.k }} />}</div>; };

/* ---------- đồ dùng riêng của bài ---------- */
/** người làm dashboard: luôn là một người, áo tím đeo kính */
const Minh: React.FC<{ at: number; x: number; y: number; size?: number; mood?: MoodP; raise?: boolean | number } & Doi> = (p) => <Ng {...p} size={p.size ?? 420} shirt={C.acc} look="glasses" />;
/** màn hình lớn có chân đế */
const Man: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; de?: number }> = ({ x, y, w: W, h: H, children, de = 80 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: W, height: H + de }}>
    <svg width={W} height={H + de} style={{ position: "absolute", overflow: "visible" }}><path d={`M${W / 2 - 70} ${H - 6} H${W / 2 + 70} L${W / 2 + 90} ${H + de - 14} H${W / 2 - 90}Z`} fill="#94A3B8" /><path d={`M${W / 2 - 70} ${H - 6} H${W / 2 + 70} L${W / 2 + 74} ${H + 18} H${W / 2 - 74}Z`} fill="#1C1008" opacity={0.2} /><rect x={W / 2 - 190} y={H + de - 20} width={380} height={20} rx={10} fill="#64748B" /></svg>
    <div style={{ position: "absolute", inset: 0, height: H, background: "#3B3633", borderRadius: 34, boxShadow: "inset 0 -14px 0 rgba(0,0,0,.25), inset 0 5px 0 rgba(255,255,255,.18)" }} />
    <div style={{ position: "absolute", left: 22, top: 22, width: W - 44, height: H - 52, background: "#fff", borderRadius: 16, overflow: "hidden" }}>{children}</div>
  </div>
);
/** cột trong màn hình; v đổi mượt theo mốc: [mốc, giá trị][] */
const Cots: React.FC<{ moc: [number, number[]][]; w: number; h: number; mau?: string[] }> = ({ moc, w: W, h: H, mau = [C.acc, SKY, EMERALD, AMBER, ROSE] }) => {
  const f = useCurrentFrame(), n = moc[0][1].length, o = W / n;
  return <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}>{moc[0][1].map((_, i) => { let v = 0; moc.forEach(([a, x]) => { v = v + (x[i] - v) * Math.min(1.06, muot(f, a, a + 5, 0, 0) + swing(f, a + i, 13, 150)); }); const hh = Math.max(0, v * H); return <g key={i}><rect x={i * o + o * 0.14} y={H - hh} width={o * 0.72} height={hh} rx={10} fill={mau[i % mau.length]} /><rect x={i * o + o * 0.68} y={H - hh} width={o * 0.18} height={hh} rx={8} fill="#1C1008" opacity={0.1} /></g>; })}<rect x={0} y={H - 3} width={W} height={5} rx={2} fill="#D6D3D1" /></svg>;
};
/** nút bấm nổi; nhan = độ lún 0..1 */
const Nut: React.FC<{ w: number; h?: number; c: string; nhan?: number; children?: React.ReactNode; size?: number }> = ({ w: W, h: H = 92, c, nhan = 0, children, size = 38 }) => (
  <div style={{ position: "relative", width: W, height: H + 14 }}><div style={{ position: "absolute", left: 0, right: 0, top: 14, height: H, borderRadius: 22, background: c, filter: "brightness(.68)" }} /><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: H, borderRadius: 22, background: c, transform: `translateY(${12 * nhan}px)`, boxShadow: "inset 0 5px 0 rgba(255,255,255,.32)", display: "grid", placeItems: "center", color: "#fff", font: `800 ${size}px ${DISPLAY}`, letterSpacing: "-.02em", whiteSpace: "nowrap" }}>{children}</div></div>
);
/** bàn tay chỉ một ngón */
const TayChi: React.FC<{ size?: number }> = ({ size = 150 }) => <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{ overflow: "visible" }}><path d="M34 12 a9 9 0 0 1 18 0 V50 a8 8 0 0 1 16 0 V56 a8 8 0 0 1 14 2 V62 a7 7 0 0 1 12 4 V84 Q94 100 84 108 V120 H42 V110 Q30 102 20 82 L12 68 a8 8 0 0 1 13 -9 L34 70Z" fill="#F4CCAC" /><path d="M70 60 V76 M84 64 V78 M52 52 V72" stroke="#DFAA86" strokeWidth={3} strokeLinecap="round" /><path d="M84 60 a7 7 0 0 1 10 6 V84 Q94 100 84 108 V120 H70 Q88 96 84 60Z" fill="#1C1008" opacity={0.1} /><path d="M38 14 V46" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.5} /><rect x={36} y={112} width={54} height={26} rx={6} fill={C.acc} /></svg>;
/** dấu hỏi bật lên rồi lơ lửng nhẹ */
const Hoi: React.FC<{ at: number; x: number; y: number; size?: number; c?: string }> = ({ at, x, y, size = 130, c = AMBER }) => { const f = useCurrentFrame(), k = swing(f, at, 9, 170); return f < at ? null : <div style={{ position: "absolute", left: x, top: y, font: `800 ${size}px/1 ${DISPLAY}`, color: c, transform: `translateY(${Math.sin((f - at) / 13) * 7}px) scale(${Math.max(0, k)}) rotate(${(1 - k) * -40}deg)`, transformOrigin: "50% 100%", zIndex: 4 }}>?</div>; };
const nhanNut = (f: number, at: number) => muot(f, at - 4, at, 0, 1) * muot(f, at + 4, at + 12, 1, 0);

/* ---------- 00. Bảng điều khiển tự hào, rồi cả phòng ngơ ngác ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame();
  const b1 = s(b, 3), b2 = s(b, 5), b3 = w(b, 7, "bấm"), b4 = b3 + 12;
  const PX = [180, 460, 740, 1020], tx = f < s(b, 4) ? PX[0] : f < s(b, 6) ? muot(f, s(b, 4), b2 - 4, PX[0], PX[1]) : f < b3 + 4 ? muot(f, s(b, 6), b3 - 3, PX[1], PX[2]) : muot(f, b3 + 3, b4 - 1, PX[2], PX[3]);
  const nh = [nhanNut(f, b1), nhanNut(f, b2), nhanNut(f, b3), nhanNut(f, b4)];
  const NHAN = [["web", "cửa hàng", "sàn", "đại lý"], ["áo", "quần", "giày", "túi"]], doi = muot(f, b2, b2 + 10, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 10) - 2}>
        <Roi at={0} x={0} y={0} cao={110}><Man x={110} y={124} w={1190} h={650}>
          <div style={{ position: "absolute", left: 40, top: 34, right: 40, height: 300 }}><Cots w={1066} h={300} moc={[[6, [0.5, 0.82, 0.36, 0.62]], [b1, [0.9, 0.42, 0.7, 0.3]], [b2, [0.34, 0.6, 0.95, 0.5]], [b3, [0.75, 0.3, 0.55, 0.9]], [b4, [0.45, 0.95, 0.4, 0.68]]]} /></div>
          {NHAN.map((d, k) => <div key={k} style={{ position: "absolute", left: 40, top: 344, width: 1066, display: "flex", opacity: k ? doi : 1 - doi }}>{d.map((t) => <div key={t} style={{ flex: 1, textAlign: "center", font: `600 38px ${FONT}`, color: C.ink2 }}>{t}</div>)}</div>)}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 172, background: "#F1EFEC" }} />
          {(["kênh", "sản phẩm", "chỉ số", "tỉ lệ"] as const).map((t, i) => <div key={t} style={{ position: "absolute", left: 32 + i * 272, top: 458 }}><Pop at={[s(b, 1), s(b, 1) + 4, s(b, 1) + 8, s(b, 1) + 12][i]} kieu="roi" style={{ position: "relative" }}><Nut w={252} c={[SKY, EMERALD, C.acc, AMBER][i]} nhan={nh[i]} size={42}>{t}</Nut></Pop></div>)}
        </Man></Roi>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${tx + 40}px, ${muot(f, s(b, 2), s(b, 2) + 14, 900, 700) - 34 * Math.max(...nh) + muot(f, s(b, 8), s(b, 8) + 14, 0, 260)}px)`, opacity: muot(f, s(b, 2), s(b, 2) + 6, 0, 1) * muot(f, s(b, 8), s(b, 8) + 12, 1, 0) }}><TayChi size={130} /></div>
        <Minh at={4} x={1340} y={390} size={470} mood="happy" doi={[[s(b, 1), "neutral"], [s(b, 8), "happy"]]} />
        {f < s(b, 9) - 4 && <div style={{ opacity: muot(f, s(b, 9) - 12, s(b, 9) - 4, 1, 0) }}><Bong at={s(b, 0, 1)} x={1370} y={210} size={56} c={C.acc}>Tự hào ghê!</Bong></div>}
        <Bong at={s(b, 9)} x={1335} y={130} w={490} size={50} c={C.acc}>Mọi câu hỏi nằm trong này hết!</Bong>
        <Note top={860}>số trên biểu đồ là minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 10)}>
        <Man x={420} y={112} w={860} h={410} de={50}>
          <div style={{ position: "absolute", left: 24, top: 24, display: "grid", gridTemplateColumns: "repeat(6, 118px)", gap: "10px 13px" }}>{Array.from({ length: 18 }, (_, i) => <Nut key={i} w={118} h={84} c={[SKY, EMERALD, C.acc, AMBER, ROSE, SLATE][(i * 5 + Math.floor(i / 6)) % 6]} nhan={nhanNut(f, s(b, 10) + 10 + ((i * 7) % 18) * 3)} />)}</div>
        </Man>
        {[SKY, EMERALD, AMBER, ROSE].map((c, i) => <Ng key={c} at={s(b, 10) + i * 3} x={110 + i * 335} y={520} size={330} shirt={c} look={(["short", "bun", "curly", "long"] as const)[i]} mood="neutral" doi={[[s(b, 11) + i * 4, "blank"]]} />)}
        <Minh at={s(b, 10) + 14} x={1500} y={510} size={340} mood="happy" doi={[[s(b, 11, 0.5), "worried"]]} />
        {[0, 1, 2, 3].map((i) => <Hoi key={i} at={s(b, 11) + i * 4} x={350 + i * 335} y={i > 0 && i < 3 ? 560 : 500} size={120} />)}
        <Dau at={s(b, 12)} x={1385} y={270} size={82} goc={-8}>Ngơ ngác</Dau>
      </Phase>
    </>
  );
};

/* ---------- 01. Chìa khoá năm răng ---------- */
const XEP = [[[30, 30, 610, 240], [664, 30, 300, 240], [30, 294, 300, 210], [354, 294, 610, 210]], [[354, 30, 610, 240], [30, 30, 300, 474], [354, 294, 293, 210], [671, 294, 293, 210]], [[30, 30, 934, 160], [30, 214, 455, 290], [509, 214, 455, 133], [509, 371, 455, 133]]];
const RANG = [["chiều 1", 200], ["chiều 2", 270], ["chỉ số 1", 170], ["chỉ số 2", 290], ["tỉ lệ", 220]] as const;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const a1 = w(b, 1, "linh"), a2 = w(b, 1, "tối"), t1 = muot(f, a1, a1 + 16, 0, 1), t2 = muot(f, a2, a2 + 16, 0, 1);
  const moc = ["thứ", "chiều", "chỉ", "hai,", "tỉ"].map((_, i) => [w(b, 2, "nhất"), 0, w(b, 2, "một"), 0, w(b, 2, "tỉ")][i]);
  const ws = TM[b][2].words, hai = ws.map((x, i) => [x.w, i] as const).filter(([t]) => t.startsWith("hai"));
  moc[1] = Math.round((hai[0] ? ws[hai[0][1]].s : 7.8) * 30); moc[3] = Math.round((hai[1] ? ws[hai[1][1]].s : 9.6) * 30);
  const vang = muot(f, w(b, 5, "chiếc") - 4, w(b, 5, "chiếc") + 14, 0, 1), rong = 1 - vang;
  const SH = "M560 385 H1690 a20 20 0 0 1 20 20 V455 a20 20 0 0 1 -20 20 H560Z", VN = "M390 250 a180 180 0 1 0 0.1 0Z M390 350 a80 80 0 1 1 -0.1 0Z";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Minh at={0} x={120} y={390} size={460} mood="neutral" doi={[[s(b, 1), "happy"]]} />
        <Roi at={3} x={0} y={0} cao={110}><Man x={640} y={124} w={1160} h={650}>
          <div style={{ height: 62, background: "#F1EFEC", display: "flex", alignItems: "center", gap: 12, padding: "0 24px", font: `600 38px ${FONT}`, color: C.ink2 }}>{[ROSE, AMBER, EMERALD].map((c) => <span key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}<span style={{ marginLeft: 14 }}>Looker Studio</span></div>
          <div style={{ position: "absolute", left: 60, top: 62 }}>{XEP[0].map((_, i) => { const g = [0, 1, 2, 3].map((k) => { const p = XEP[0][i][k], q = XEP[1][i][k], r = XEP[2][i][k]; return p + (q - p) * t1 + (r - q) * t2; }); return <Pop key={i} at={8 + i * 6} style={{ left: 0, top: 0 }}><svg width={994} height={520} style={{ overflow: "visible" }}><rect x={g[0]} y={g[1]} width={g[2]} height={g[3]} rx={18} fill={[C.acc, SKY, EMERALD, AMBER][i]} opacity={0.2} />{Array.from({ length: 6 }, (_, k) => { const bw = (g[2] - 60) / 6, h = (0.28 + 0.5 * Math.abs(Math.sin(k * 1.7 + i * 2))) * (g[3] - 40); return <rect key={k} x={g[0] + 30 + k * bw + bw * 0.12} y={g[1] + g[3] - 18 - h} width={bw * 0.76} height={h} rx={6} fill={[C.acc, SKY, EMERALD, AMBER][i]} />; })}</svg></Pop>; })}</div>
        </Man></Roi>
        <Bong at={s(b, 1)} x={140} y={190} size={52} c={C.acc}>Một mẫu thôi!</Bong>
      </Phase>
      <Phase from={s(b, 2)}>
        <div style={{ position: "absolute", left: 100, top: 108, width: 1720, height: 742, borderRadius: 26, background: "#1E4F8F", boxShadow: "0 20px 44px -18px rgba(0,0,0,.4)", backgroundImage: "linear-gradient(rgba(255,255,255,.09) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.09) 2px,transparent 2px)", backgroundSize: "62px 62px" }} />
        <svg width={1920} height={1000} style={{ position: "absolute", left: 0, top: 0 }}>
          {([[0, SH, "p"], [0, VN, "v"]] as const).map(([, d, k]) => <g key={k}><path d={d} fill="#FBBF24" fillRule="evenodd" opacity={vang} /><path d={d} fill="none" stroke="#fff" strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, s(b, 2), s(b, 2) + 26, 1, 0)} opacity={0.25 + 0.75 * rong} /></g>)}
          {RANG.map(([t, h], i) => { const x = 640 + i * 212, r = nay(f, moc[i], 11) * -460; return f < moc[i] ? null : <g key={t} transform={`translate(0 ${r})`} opacity={muot(f, moc[i], moc[i] + 4, 0, 1)}><path d={`M${x} 476 h196 v${h - 20} a18 18 0 0 1 -18 18 h-160 a18 18 0 0 1 -18 -18Z`} fill="#FBBF24" opacity={0.18 + 0.82 * vang} stroke="#fff" strokeWidth={6 * rong} /><path d={`M${x + 150} 476 h46 v${h - 20} a18 18 0 0 1 -18 18 h-28Z`} fill="#1C1008" opacity={0.14 * vang} /><text x={x + 98} y={476 + h / 2 + 14} textAnchor="middle" style={{ font: `800 44px ${DISPLAY}`, letterSpacing: "-.02em" }} fill={pha(f, w(b, 5, "chiếc"), "#ffffff", "#451A03")}>{t}</text></g>; })}
          <path d="M250 340 A170 170 0 0 1 380 268 M600 402 H1660" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.6 * vang} />
          {vang > 0 && [0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI * (0.72 + i * 0.2); return <path key={i} d={`M${390 + Math.cos(a) * 205} ${430 + Math.sin(a) * 205} L${390 + Math.cos(a) * (205 + 46 * vang)} ${430 + Math.sin(a) * (205 + 46 * vang)}`} stroke="#FDE68A" strokeWidth={11} strokeLinecap="round" opacity={vang} />; })}
        </svg>
        <div style={{ opacity: muot(f, s(b, 5) - 10, s(b, 5), 1, 0) }}>
          <Dau at={w(b, 3, "quá")} x={1320} y={170} size={84} goc={-6} c="#0E7490">Quá đẹp</Dau>
          <Pop at={s(b, 4)} style={{ left: 640, top: 176, font: `800 108px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff", whiteSpace: "nowrap" }}><Dem at={s(b, 4, 0.8)} toi={1000} dai={30} /> <span style={{ fontSize: 60 }}>câu hỏi</span></Pop>
        </div>
        <Pop at={w(b, 5, "chiếc")} style={{ left: 640, top: 196, font: `800 104px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#FDE68A", whiteSpace: "nowrap" }}>Chìa khoá vạn năng</Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Không biết cắm vào ổ nào ---------- */
const MUC = ["Kênh bán", "Sản phẩm", "Vùng", "Nhân viên", "Nhóm khách", "Ngày tạo", "Ngày giao", "Kho", "Số đơn", "Số khách", "Giá vốn", "Lợi nhuận"];
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const t1 = w(b, 1, "đa"), t2 = w(b, 1, "không"), t3 = w(b, 1, "cắm");
  const nx = f < t2 ? muot(f, t1, t1 + 16, 120, 330) : f < t3 ? muot(f, t2, t2 + 14, 330, 760) : muot(f, t3, t3 + 14, 760, 1190);
  const cham = [t1 + 20, t2 + 16, t3 + 16], len = Math.max(...cham.map((c) => muot(f, c - 5, c, 0, 1) * muot(f, c + 5, c + 12, 1, 0)));
  const di = w(b, 9, "rồi"), px = f < di ? muot(f, s(b, 9), s(b, 9) + 18, 2000, 1130) : muot(f, di + 4, di + 26, 1130, 2050), bo = muot(f, di + 8, di + 34, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Dat y={128} h={16} c="#A8662A" />
        {[SKY, EMERALD, ROSE, SLATE, AMBER].map((c, i) => <div key={c} style={{ position: "absolute", left: 130 + i * 345, top: 140 }}><Lac at={i === 1 ? cham[0] : i === 2 ? cham[1] : i === 3 ? cham[2] : 9999} goc0="50% 0" goc={12}><Pop at={i * 3} kieu="treo" style={{ position: "relative" }}><Icon name="lock" size={290} color={c} /></Pop></Lac></div>)}
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${nx}px)` }}><Ng at={2} x={0} y={470} size={390} shirt={EMERALD} look="bun" mood="neutral" doi={[[t2, "worried"]]} /><div style={{ position: "absolute", left: 270, top: 500, transform: `translateY(${-70 * len}px) rotate(-74deg)`, transformOrigin: "30% 50%" }}><Icon name="key" size={260} /></div></div>
        <Hoi at={t2 + 20} x={740} y={610} size={210} /><Hoi at={t3 + 20} x={1660} y={600} size={210} c={ROSE} />
        <Pop at={t3 + 8} style={{ left: 120, top: 640, width: 560, font: `800 78px/1.1 ${DISPLAY}`, letterSpacing: "-.03em" }}>Cắm vào <Acc>ổ nào</Acc>?</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 7) - 2}>
        <div style={{ position: "absolute", left: 110, top: 112, display: "flex", gap: 14 }}>{["chiều 1", "chiều 2", "chỉ số 1", "chỉ số 2", "tỉ lệ"].map((t, i) => { const at = s(b, 2, 0.4 + i * 0.3), dai = muot(f, w(b, 2, "mỗi") + i * 5, w(b, 2, "mỗi") + 34 + i * 5, 0, 590); return <div key={t} style={{ width: 252 }}>
          <Pop at={at} kieu="roi" style={{ position: "relative" }}><div style={{ height: 92, borderRadius: 18, background: [SKY, EMERALD, C.acc, AMBER, ROSE][i], color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, font: `800 44px ${DISPLAY}`, letterSpacing: "-.02em" }}>{t}<svg width={26} height={18}><path d="M2 2 L13 16 L24 2Z" fill="#fff" /></svg></div></Pop>
          <div style={{ height: dai, overflow: "hidden", background: "#fff", borderRadius: "0 0 18px 18px", boxShadow: "0 16px 30px -16px rgba(0,0,0,.35)" }}><div style={{ transform: `translateY(${-muot(f, w(b, 2, "dài"), s(b, 7), 0, 230 + ((i * 37) % 90))}px)` }}>{[...MUC, ...MUC].map((_, k) => <div key={k} style={{ height: 62, display: "grid", placeItems: "center", font: `600 38px ${FONT}`, color: C.ink2, borderBottom: "2px solid #EFEDEA" }}>{MUC[(k + i * 5) % MUC.length]}</div>)}</div></div>
        </div>; })}</div>
        <Ng at={s(b, 2, 0.6)} x={1430} y={470} size={390} shirt={EMERALD} look="bun" mood="neutral" doi={[[w(b, 2, "mỗi"), "worried"]]} />
        {f < s(b, 4) && <div style={{ opacity: muot(f, s(b, 4) - 9, s(b, 4) - 1, 1, 0) }}><Bong at={s(b, 3)} x={1465} y={310} size={52}>Chiều nào?</Bong></div>}
        {f >= s(b, 4) && <div style={{ opacity: muot(f, s(b, 5) - 9, s(b, 5) - 1, 1, 0) }}><Bong at={s(b, 4)} x={1450} y={250} w={380} size={50}>Ghép chỉ số nào?</Bong></div>}
        <Hoi at={s(b, 5)} x={1560} y={270} size={210} c={ROSE} />
        <Dau at={w(b, 6, "đâu")} x={210} y={400} size={96} goc={-5}>Đâu phải việc của họ</Dau>
      </Phase>
      <Phase from={s(b, 7)}>
        <Man x={300} y={124} w={1040} h={600}>
          <div style={{ position: "absolute", left: 40, top: 40 }}><Cots w={916} h={330} moc={[[s(b, 7), [0.3, 0.42, 0.38, 0.55, 0.62, 0.8]], [s(b, 8), [0.42, 0.38, 0.55, 0.62, 0.8, 0.9]], [s(b, 9), [0.38, 0.55, 0.62, 0.8, 0.9, 0.7]]]} mau={[C.acc]} /></div>
          <div style={{ position: "absolute", left: 40, right: 40, bottom: 30, display: "flex", gap: 26 }}>{([["chạy ngon", s(b, 7) + 6], ["không lỗi", s(b, 8)]] as const).map(([t, a]) => <Pop key={t} at={a} kieu="roi" style={{ position: "relative", flex: 1 }}><div style={{ height: 104, borderRadius: 20, background: "#DDF5E9", display: "flex", alignItems: "center", justifyContent: "center", gap: 20, font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em", color: "#047857" }}><svg width={52} height={52} viewBox="0 0 100 100"><circle cx={50} cy={50} r={48} fill={EMERALD} /><path d="M27 52 L44 68 L74 34" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></svg>{t}</div></Pop>)}</div>
          <div style={{ position: "absolute", inset: 0, background: "#57534E", opacity: 0.5 * bo }} />
        </Man>
        {bo > 0 && <svg width={1040} height={600} style={{ position: "absolute", left: 300, top: 124, overflow: "visible" }}>{[0, 1, 2, 3, 4].map((i) => { const a = (i * Math.PI) / 8; return <path key={i} d={`M12 12 L${12 + Math.cos(a) * 380 * bo} ${12 + Math.sin(a) * 380 * bo}`} stroke="#fff" strokeWidth={5} />; })}{[0.3, 0.55, 0.8].map((r) => <path key={r} d={[0, 1, 2, 3, 4].map((i) => { const a = (i * Math.PI) / 8, a0 = a - Math.PI / 16, R = 380 * r * bo; return i ? `Q${12 + Math.cos(a0) * R * 0.86} ${12 + Math.sin(a0) * R * 0.86} ${12 + Math.cos(a) * R} ${12 + Math.sin(a) * R}` : `M${12 + R} 12`; }).join(" ")} fill="none" stroke="#fff" strokeWidth={5} />)}<path d={`M900 0 V${230 * bo}`} stroke="#A8A29E" strokeWidth={4} /><g transform={`translate(900 ${230 * bo})`}>{[-1, 1].map((k) => [0, 1, 2].map((j) => <path key={`${k}${j}`} d={`M0 0 Q${k * 34} ${-22 + j * 16} ${k * 46} ${8 + j * 18}`} stroke="#292524" strokeWidth={5} fill="none" strokeLinecap="round" />))}<circle r={24} fill="#292524" /><circle cx={-8} cy={6} r={5} fill="#fff" /><circle cx={8} cy={6} r={5} fill="#fff" /></g></svg>}
        <Ban x={110} y={800} w={1700} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${px}px)` }}><Person size={440} shirt={EMERALD} look="bun" mood="blank" walk={px / 14} style={{ position: "absolute", left: 200, top: 362 }} /></div>
        <Pop at={di} style={{ left: 1390, top: 300, width: 440, font: `800 84px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.bad }}>Mở một lần, rồi thôi</Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Đào sâu: cứ hỏi thêm là giếng bị lấp lại ---------- */
const DAT = 372;
const Song: React.FC<{ y: number; c: string; cao: number; v: number; dai: number }> = ({ y, c, cao, v, dai }) => { const f = useCurrentFrame(); return <path d={`M-60 ${y}${Array.from({ length: 36 }, (_, i) => `L${-60 + i * 62} ${(y + Math.sin((i * 62) / dai + f * v) * cao).toFixed(1)}`).join("")} V868 H-60Z`} fill={c} />; };
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame();
  const d1 = w(b, 3, "chiều"), d2 = w(b, 3, "lọc"), d3 = w(b, 3, "đổi"), l1 = w(b, 4, "thêm"), e1 = l1 + 26, l2 = w(b, 4, "dựng");
  const sau = f < l1 ? muot(f, d1, d1 + 14, 0, 140) + muot(f, d2, d2 + 14, 0, 140) + muot(f, d3, d3 + 14, 0, 110) : f < l2 ? muot(f, l1, l1 + 18, 390, 0) + muot(f, e1, l2 - 4, 0, 250) : muot(f, l2, l2 + 18, 250, 0);
  const dao = (f > d1 && f < l1) || (f > e1 && f < l2) ? Math.sin(f / 3) * 14 : 0;
  const roi = muot(f, s(b, 8) + 4, s(b, 9) + 18, 0, 1), tt = muot(f, s(b, 6), s(b, 6) + 10, 0, 1);
  const nhay = f < s(b, 6) ? 0 : nay(f, s(b, 6), 13) * -520;
  return (
    <>
      <Phase from={0} to={s(b, 5) - 2}>
        <div style={{ position: "absolute", left: 100, top: DAT, width: 1720, height: 478, borderRadius: "0 0 26px 26px", overflow: "hidden", background: "#8B5E3C" }}>
          <svg width={1720} height={478}><path d="M0 0 H1720 V140 Q1300 118 900 142 T0 132Z" fill="#A9784F" /><path d="M0 286 Q500 262 900 290 T1720 280 V478 H0Z" fill="#6F4529" />{Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i * 397) % 1720} cy={30 + ((i * 173) % 430)} rx={14 + (i % 3) * 8} ry={9 + (i % 2) * 5} fill={i % 2 ? "#fff" : "#1C1008"} opacity={i % 2 ? 0.1 : 0.14} />)}<rect x={0} y={0} width={1720} height={20} fill="#4FA66A" /></svg>
          <div style={{ position: "absolute", left: 920, top: 0, width: 260, height: sau, background: "#3A2416", borderRadius: "0 0 26px 26px", boxShadow: "inset 22px 0 0 rgba(0,0,0,.25)" }} />
          <Pop at={s(b, 1)} style={{ left: 890, top: 384, width: 320, textAlign: "center" }}><span style={{ display: "inline-block", background: "#FBBF24", color: "#451A03", borderRadius: 16, padding: "8px 26px", font: `800 46px ${DISPLAY}`, letterSpacing: "-.02em" }}>vì sao?</span></Pop>
          {([["chiều này", d1, 34], ["lọc kia", d2, 172], ["chỉ số nọ", d3, 300]] as const).map(([t, a, y], i) => <div key={t} style={{ opacity: f < l1 ? 1 : muot(f, l1, l1 + 10, 1, 0.25) }}><Pop at={a} kieu="quet" style={{ left: 560, top: y + 10, width: 340, textAlign: "right", font: `800 58px ${DISPLAY}`, letterSpacing: "-.03em", color: "#fff" }}>{t}</Pop></div>)}
          <div style={{ opacity: muot(f, s(b, 1) - 8, s(b, 1), 1, 0) }}><Pop at={2} style={{ left: 0, right: 0, top: 150, textAlign: "center", font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff" }}>Khoản đào sâu</Pop></div>
          <Pop at={l2} style={{ left: 1210, top: 150, width: 480, font: `800 76px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: "#FECACA" }}>Lại từ<br />con số 0</Pop>
        </div>
        <svg width={1920} height={DAT} style={{ position: "absolute", left: 0, top: 0 }}>{[0.42, 0.5, 0.46, 0.55, 0.5, 0.58].map((v, i) => { const k = swing(f, 4 + i * 2, 12, 130), h = v * 190 * k; return <rect key={i} x={170 + i * 138} y={DAT - h} width={104} height={h} rx={10} fill="#C9B6E8" />; })}{(() => { const k = swing(f, s(b, 1) + 4, 10, 120), h = 250 * k; return <><rect x={1040} y={DAT - h} width={220} height={Math.max(0, h)} rx={12} fill={C.bad} />{h > 90 && <text x={1150} y={DAT - h + 92} textAnchor="middle" fill="#fff" style={{ font: `800 90px ${DISPLAY}` }}>?</text>}</>; })()}</svg>
        <Ng at={4} x={1370} y={DAT - 266} size={270} shirt={EMERALD} look="bun" mood="neutral" doi={[[s(b, 2), "worried"], [l1, "sick"]]} />
        <div style={{ position: "absolute", left: 1296, top: DAT - 220, transform: `rotate(${18 + dao}deg)`, transformOrigin: "50% 20%" }}><svg width={90} height={250} viewBox="0 0 90 250"><rect x={38} y={10} width={14} height={170} rx={6} fill="#B98350" /><rect x={22} y={2} width={46} height={16} rx={8} fill="#7A4E24" /><path d="M18 168 H72 V206 Q72 236 45 248 Q18 236 18 206Z" fill="#94A3B8" /><path d="M45 168 H72 V206 Q72 236 45 248Z" fill="#1C1008" opacity={0.18} /></svg></div>
        <Note top={862}>số trên biểu đồ là minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 8) - 2}>
        <Pop at={s(b, 5) + 4} kieu="moc" style={{ left: 560, top: 236 }}><Bien chu="LINH HOẠT" c={C.acc} w={470} cao={420} size={58} /></Pop>
        <Minh at={s(b, 5)} x={140} y={222} size={400} mood="happy" />
        <div style={{ position: "absolute", left: 100, top: 616, width: 940, height: 34, background: "#B98350", borderRadius: 8 }} />{[170, 520, 900].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 640, width: 44, height: 210, background: "#8A5A2E" }} />)}
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><Song y={690} c="#7DD3FC" cao={12} v={0.05} dai={110} /></svg>
        <div style={{ position: "absolute", left: 1260, top: 420, transform: `translateY(${nhay + Math.sin(f / 9) * 14}px) rotate(${Math.sin(f / 14) * 5}deg)`, opacity: tt }}><Pe size={420} shirt={EMERALD} look="bun" mood="neutral" doi={[[s(b, 6, 0.4), "worried"]]} raise /></div>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><g><Song y={726} c="#38BDF8" cao={14} v={-0.06} dai={95} /><Song y={784} c="#0EA5E9" cao={12} v={0.07} dai={120} /></g></svg>
        <Bong at={w(b, 7, "tự")} x={200} y={112} size={56} c={C.acc} duoi="trai">Tự bơi đi!</Bong>
        <Pop at={s(b, 7)} style={{ left: 1060, top: 130, width: 760, textAlign: "center", font: `800 78px/1.1 ${DISPLAY}`, letterSpacing: "-.03em" }}>Không có<br /><Acc c={C.bad}>lối đi sẵn</Acc></Pop>
      </Phase>
      <Phase from={s(b, 8)}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>{[SKY, EMERALD, C.acc, AMBER, ROSE].map((c, i) => { const y0 = 330 + i * 116; return <path key={c} d={Array.from({ length: 141 }, (_, n) => { const u = n / 140, tay = Math.sin(u * Math.PI), em = Math.sin(u * 7 + f / 9 + i) * 16 * tay; const y = y0 + em + (560 - y0) * roi * tay + roi * tay * (150 * Math.sin(u * 18 + i * 2.3) + 80 * Math.sin(u * 34 + i * 4)); const x = 330 + u * 1000 + roi * tay * 130 * Math.sin(u * 27 + i * 1.7); return `${n ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join("")} fill="none" stroke={c} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />; })}</svg>
        {[SKY, EMERALD, C.acc, AMBER, ROSE].map((c, i) => <div key={c} style={{ position: "absolute", left: 130, top: 282 + i * 116 }}><Nut w={210} h={82} c={c}>{["chiều 1", "chiều 2", "chỉ số 1", "chỉ số 2", "tỉ lệ"][i]}</Nut></div>)}
        <Man x={1310} y={290} w={500} h={470} de={76}><div style={{ position: "absolute", left: 28, top: 50 }}><Cots w={400} h={300} moc={[[s(b, 8), [0.4, 0.7, 0.55, 0.85]], [s(b, 9), [0.1, 0.05, 0.12, 0.06]]]} /></div>{[0].map((k) => <div key={k} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", font: `800 260px ${DISPLAY}`, color: C.bad, opacity: muot(f, s(b, 9) + 4, s(b, 9) + 14, 0, 1) }}>?</div>)}</Man>
        <div style={{ position: "absolute", left: 120, right: 120, top: 126, textAlign: "center", font: `800 110px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", zIndex: 5 }}><Pop at={s(b, 8)} style={{ position: "relative", display: "inline-block" }}>Linh hoạt quá</Pop> <Pop at={s(b, 9)} style={{ position: "relative", display: "inline-block", color: C.bad }}>hoá rối</Pop></div>
      </Phase>
    </>
  );
};

/* ---------- 04. Đưa hộp đồ nghề, để quên cái tư duy ---------- */
const Khoi: React.FC<{ children: React.ReactNode; c: string; w?: number }> = ({ children, c, w: W = 430 }) => <div style={{ width: W, height: 104, borderRadius: 16, background: c, boxShadow: "inset 0 -14px 0 rgba(28,16,8,.16), inset 0 6px 0 rgba(255,255,255,.3)", display: "grid", placeItems: "center", font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em", color: "#fff" }}>{children}</div>;
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame();
  const dua = w(b, 1, "đưa"), quen = w(b, 1, "quên"), k3 = w(b, 2, "đo"), sang = s(b, 4), nang = muot(f, k3, k3 + 90, 0, 26) * (1 - muot(f, sang, sang + 26, 0, 1)), nang2 = muot(f, sang + 14, sang + 36, 0, 12);
  const pu = f > quen ? 1 + 0.05 * Math.sin((f - quen) / 6) * Math.min(1, (f - quen) / 10) : 1;
  const KH = [["đo cái gì?", w(b, 2, "đo"), SKY], ["cắt chiều nào?", w(b, 2, "cắt"), EMERALD], ["bối cảnh nào?", w(b, 2, "bối"), AMBER]] as const;
  const day = w(b, 7, "ngữ");
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <div style={{ position: "absolute", left: 130, top: 366, width: 520, height: 22, background: "#B98350", borderRadius: 6, boxShadow: "inset 0 -8px 0 rgba(0,0,0,.16)" }} />{[190, 560].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 386, width: 20, height: 44, background: "#8A5A2E" }} />)}
        <Pop at={2} kieu="roi" style={{ left: 270, top: 118 }}><div style={{ transform: `scale(${pu})`, transformOrigin: "50% 100%" }}><Icon name="brain" size={250} /></div></Pop>
        <Minh at={0} x={330} y={450} size={400} mood="neutral" doi={[[quen + 6, "worried"]]} />
        <Ng at={4} x={1300} y={390} size={460} shirt={EMERALD} look="bun" mood="neutral" doi={[[dua + 20, "happy"], [quen, "neutral"]]} />
        <Di a={dua} b={dua + 28} x0={610} y0={600} x1={1140} y1={600} cong={150} z={4}><Icon name="toolbox" size={250} /></Di>
        <Pop at={w(b, 1, "công")} style={{ left: 1030, top: 460, width: 470, textAlign: "center", font: `800 70px ${DISPLAY}`, letterSpacing: "-.03em", color: "#B91C1C", zIndex: 5 }}>công cụ</Pop>
        <Pop at={w(b, 1, "tư")} style={{ left: 700, top: 180, font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#BE185D" }}>tư duy</Pop>
        <Pop at={quen + 4} style={{ left: 706, top: 310, font: `700 56px ${DISPLAY}`, color: C.ink2 }}>quên mất</Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${nang}px)` }}><Ng at={s(b, 2)} x={250} y={420} size={420} shirt={EMERALD} look="bun" mood="neutral" doi={[[k3 + 20, "worried"], [sang + 20, "happy"]]} /></div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${nang2}px)` }}><Minh at={s(b, 2) + 6} x={1250} y={420} size={420} mood="neutral" doi={[[sang + 30, "happy"]]} /></div>
        {KH.map(([t, a, c], i) => { const t0 = sang + 4 + (2 - i) * 6, k = muot(f, t0, t0 + 22, 0, 1), y = 376 - i * 108; return <div key={t} style={{ position: "absolute", left: 0, top: 0, zIndex: 3 + i, opacity: muot(f, a, a + 3, 0, 1), transform: `translate(${235 + 1000 * k}px, ${y + nang * (1 - k) + nang2 * k - nay(f, a, 12) * 320 - Math.sin(k * Math.PI) * 40}px)` }}><Khoi c={c} w={450}>{t}</Khoi></div>; })}
        <Pop at={s(b, 3, 0.4)} style={{ left: 640, top: 690, font: `800 54px/1.15 ${DISPLAY}`, letterSpacing: "-.03em" }}>Người kinh doanh</Pop>
        <Pop at={s(b, 3, 1.6)} style={{ left: 640, top: 760, font: `700 46px ${FONT}`, color: C.ink2 }}>không buộc phải biết</Pop>
        <div style={{ opacity: muot(f, sang - 8, sang, 1, 0) }}><Roi at={s(b, 2) + 3} x={0} y={0} cao={110}><Man x={715} y={300} w={490} h={330} de={50}><div style={{ position: "absolute", left: 20, top: 18, display: "grid", gridTemplateColumns: "repeat(3, 122px)", gap: "4px 20px" }}>{[SKY, EMERALD, C.acc, AMBER, ROSE, SLATE].map((c, i) => <Nut key={c} w={122} h={100} c={c} nhan={nhanNut(f, s(b, 2) + 24 + i * 8)} size={60}>?</Nut>)}</div></Man></Roi></div>
        <Pop at={sang} style={{ left: 740, top: 400, width: 450, textAlign: "center", font: `800 72px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.acc }}>Phần của người làm data</Pop>
        <Dat y={856} />
      </Phase>
      <Phase from={s(b, 5)}>
        <Title at={s(b, 5)} top={122} size={84}>{"Mình đếm thiếu "}<Acc>một thứ</Acc></Title>
        <Khi tu={s(b, 5)} d={13}><Roi at={s(b, 5) - 1} x={120} y={270} cao={-90}><div style={{ position: "relative", width: 1680, height: 560, borderRadius: 40, background: "#57534E", boxShadow: "inset 0 -20px 0 rgba(0,0,0,.25), inset 0 8px 0 rgba(255,255,255,.18)" }}>
          {Array.from({ length: 12 }, (_, i) => { const x = 50 + (i % 4) * 190, y = 50 + Math.floor(i / 4) * 158, c = [SKY, EMERALD, C.acc, AMBER, ROSE, SLATE][(i * 5 + Math.floor(i / 4)) % 6]; return <div key={i} style={{ position: "absolute", left: x, top: y }}><div style={{ position: "absolute", inset: -8, borderRadius: 30, background: "#3B3633" }} /><Nut w={160} h={112} c={c} nhan={nhanNut(f, s(b, 6) + 4 + ((i * 5) % 12) * 2)} /></div>; })}
          <div style={{ position: "absolute", left: 840, top: 42, width: 790, height: 456, borderRadius: 30, background: "#292524", border: `6px dashed ${pha(f, day, "rgba(252,165,165,1)", "rgba(252,165,165,0)")}`, boxSizing: "border-box" }} />
          <div style={{ opacity: muot(f, day - 2, day + 6, 1, 0) }}><Pop at={s(b, 5, 0.8)} style={{ left: 840, top: 150, width: 790, textAlign: "center", font: `800 230px/1 ${DISPLAY}`, color: "#FCA5A5" }}>?</Pop></div>
          <Roi at={day} x={850} y={52} cao={620}><div style={{ width: 770, height: 436, borderRadius: 26, background: C.acc, boxShadow: "inset 0 -22px 0 rgba(28,16,8,.2), inset 0 8px 0 rgba(255,255,255,.35)", display: "grid", placeItems: "center", color: "#fff", font: `800 134px/1 ${DISPLAY}`, letterSpacing: "-.04em", whiteSpace: "nowrap" }}>Ngữ cảnh</div></Roi>
        </div></Roi></Khi>
      </Phase>
    </>
  );
};

/* ---------- 05. Công cụ không lỗi, cái trần ở chỗ khác + Semanio ---------- */
// beat có sản phẩm: giữ nguyên cảnh cũ, chưa dựng lại
const BigCu: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
const MidCu: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
/** phép phóng cố định của cảnh sản phẩm giữ nguyên (trước nằm trong fit.json) */
const Vua: React.FC<{ x: [number, number, number]; children: React.ReactNode }> = ({ x: [k, tx, ty], children }) => <div style={{ position: "absolute", inset: 0, transform: `translate(${tx}px, ${ty}px) scale(${k})`, transformOrigin: "0 0" }}>{children}</div>;
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame();
  const TRAN = 330, N = ["nút lọc", "ô chọn", "tab", "nút xuất", "kiểu xem"], t3 = s(b, 3);
  const cham = t3 + 5 * 11 + 6, ep = f < cham ? 0 : Math.max(0, 1 - (f - cham) / 26) * Math.abs(Math.sin((f - cham) / 3.4));
  const nghieng = muot(f, s(b, 7) + 4, s(b, 7) + 34, 0, -0.75) + (f < w(b, 8, "tư") ? 0 : swing(f, w(b, 8, "tư") + 8, 9, 110) * 1.6);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Roi at={0} x={0} y={0} cao={90}><Man x={620} y={124} w={1180} h={620}>
          <div style={{ position: "absolute", left: 36, top: 30, font: `800 50px ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink2 }}>Theo dõi hằng ngày</div>
          <svg width={1136} height={440} style={{ position: "absolute", left: 0, top: 110 }}>{[80, 190, 300].map((y) => <path key={y} d={`M36 ${y} H1100`} stroke="#EFEDEA" strokeWidth={4} />)}{(() => { const pt = Array.from({ length: 15 }, (_, i) => [36 + i * 76, 220 - i * 8 + Math.sin(i * 1.9) * 46]); const d = pt.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(""), k = muot(f, 0, s(b, 2) - 10, 0.12, 1); const m = k * 14, i0 = Math.min(13, Math.floor(m)), u = m - i0, cx = pt[i0][0] + (pt[i0 + 1][0] - pt[i0][0]) * u, cy = pt[i0][1] + (pt[i0 + 1][1] - pt[i0][1]) * u; return <><clipPath id="d05"><rect x={0} y={0} width={cx} height={440} /></clipPath><path d={`${d}V400 H36Z`} fill={EMERALD} opacity={0.15} clipPath="url(#d05)" /><path d={d} fill="none" stroke={EMERALD} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" clipPath="url(#d05)" /><circle cx={cx} cy={cy} r={20} fill={EMERALD} stroke="#fff" strokeWidth={7} /></>; })()}</svg>
        </Man></Roi>
        <Nguoi at={0} x={110} y={360} size={470} shirt={EMERALD} look="bun" mood="happy" />
        <Pop at={s(b, 1)} kieu="roi" style={{ left: 430, top: 650, zIndex: 4 }}><Icon name="cup" size={190} /></Pop>
        <Ban x={110} y={816} w={1700} />
        <Dau at={w(b, 0, "không")} x={1180} y={560} size={84} c="#047857" goc={-5}>Không có lỗi</Dau>
        <Note top={866}>số trên biểu đồ là minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <div style={{ position: "absolute", left: 100, top: TRAN - 26 * ep * 0.4, width: 1720, height: 46, background: "#78716C", borderRadius: 8, boxShadow: "inset 0 -14px 0 rgba(0,0,0,.2)", backgroundImage: "repeating-linear-gradient(90deg,transparent 0 118px,rgba(0,0,0,.18) 118px 122px)" }} />
        <Pop at={w(b, 2, "trần")} style={{ left: 1330, top: TRAN + 66, font: `800 92px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink2 }}>cái trần</Pop>
        {N.map((t, i) => { const at = t3 + i * 11; return f < at ? null : <div key={t} style={{ position: "absolute", left: 640 + (i % 2) * 26, top: 0, opacity: muot(f, at, at + 3, 0, 1), transformOrigin: "50% 856px", transform: `scale(${1 + 0.05 * ep}, ${1 - 0.09 * ep}) translateY(${752 - i * 94 - nay(f, at, 10) * 90}px)` }}><Nut w={500} h={78} c={[SKY, EMERALD, AMBER, ROSE, SLATE][i]} size={48}>+ {t}</Nut></div>; })}
        <Minh at={s(b, 2) + 2} x={150} y={440} size={420} mood="neutral" doi={[[cham, "worried"]]} />
        <Pop at={w(b, 4, "tư")} kieu="roi" style={{ left: 640, top: 104 }}><Icon name="brain" size={225} /></Pop>
        <Pop at={w(b, 4, "tư")} style={{ left: 900, top: 150, font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc }}>tư duy</Pop>
        <Pop at={s(b, 4)} style={{ left: 1230, top: 610, width: 590, font: `800 70px/1.12 ${DISPLAY}`, letterSpacing: "-.03em" }}>Cộng mấy cũng <Acc c={C.bad}>không với tới</Acc></Pop>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 7) - 2}>
        <Vua x={[1.261, -250.4, -91.3]}>
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", font: `800 72px ${DISPLAY}` }}><ProductLogo size={64} /></Pop>
        <Pop at={s(b, 6)} style={{ left: 410, top: 280, width: 1100 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
                {["Doanh thu tháng này theo kênh?", "Top 5 sản phẩm tuần qua?"].map((t) => <Tag key={t} color={C.ink2} bg={C.bg2} size={22}>💡 {t}</Tag>)}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng này theo kênh?</UserBubble></div>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 6, "ngữ")} style={{ left: 410, top: 600, width: 1100 }}>
          <div style={{ border: `2px dashed ${C.acc}`, borderRadius: 16, padding: "18px 24px", background: "#FBF8FF" }}>
            <div style={{ font: `600 24px ${FONT}`, color: C.accInk, marginBottom: 10 }}>Ngữ cảnh cài sẵn bên dưới · một lần</div>
            <div style={{ display: "flex", gap: 14 }}>{["◆ Doanh thu = đơn đã thu tiền", "▦ Kênh bán", "📅 Theo ngày thu tiền"].map((t) => <Tag key={t} size={24}>{t}</Tag>)}</div>
          </div>
        </Pop>
        </Vua>
      </Phase>
      <Phase from={s(b, 7)}>
        <div style={{ position: "absolute", left: 310, top: 334 }}><CanDia w={1300} nghieng={nghieng} trai={<div style={{ position: "relative", width: 290, height: 250 }}>{Array.from({ length: 8 }, (_, i) => { const at = s(b, 7) + 2 + i * 5; return <Roi key={i} at={at} x={(i % 2) * 148 + (Math.floor(i / 2) % 2) * 4} y={184 - Math.floor(i / 2) * 62} cao={210} d={9}><Nut w={138} h={48} c={[SKY, EMERALD, AMBER, ROSE, SLATE, C.acc, SKY, EMERALD][i]} size={38}>+1</Nut></Roi>; })}</div>} phai={<Roi at={w(b, 8, "tư")} x={0} y={-18} cao={420} d={12}><div style={{ width: 290 }}><Icon name="brain" size={290} /></div></Roi>} /></div>
        <Pop at={s(b, 7) + 6} style={{ left: 120, top: 128, width: 760, textAlign: "center", font: `800 76px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink2 }}>Cộng tính năng: dễ</Pop>
        <Pop at={s(b, 8)} style={{ left: 1040, top: 128, width: 760, textAlign: "center", font: `800 76px/1.1 ${DISPLAY}`, letterSpacing: "-.03em" }}>Cộng <Acc>tư duy</Acc>: khó</Pop>
      </Phase>
    </>
  );
};

/* ---------- 07. Khoan nhồi nút, hãy dẫn đường ---------- */
const DUONG = "M330 810 C560 810 600 700 820 700 S1080 570 1300 570 S1480 500 1590 500";
const B07: React.FC = () => {
  const b = "07", f = useCurrentFrame(), kd = s(b, 1);
  const cang = muot(f, 20, kd - 6, 0, 1), rung = f < kd ? Math.sin(f / 1.7) * 5 * cang : 0;
  const di = muot(f, s(b, 5) + 8, s(b, 5) + 62, 0, 0.82);
  // điểm trên đường: ba đoạn bezier của DUONG
  const P = [[[330, 810], [560, 810], [600, 700], [820, 700]], [[820, 700], [1040, 700], [1080, 570], [1300, 570]], [[1300, 570], [1520, 570], [1480, 500], [1590, 500]]];
  const u = Math.min(2.999, di * 3), P0 = P[Math.floor(u)], v = u % 1, toi = [0, 1].map((k) => (1 - v) ** 3 * P0[0][k] + 3 * (1 - v) ** 2 * v * P0[1][k] + 3 * (1 - v) * v * v * P0[2][k] + v ** 3 * P0[3][k]);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${rung}px)` }}><Man x={600} y={124} w={1210} h={650}>
          <div style={{ position: "absolute", left: 18, top: 16, display: "grid", gridTemplateColumns: "repeat(6, 178px)", gap: "10px 12px" }}>{Array.from({ length: 30 }, (_, i) => <Pop key={i} at={i < 6 ? 0 : 8 + (i - 6) * 3.4} kieu="roi" style={{ position: "relative" }}><Nut w={178} h={92} c={[SKY, EMERALD, C.acc, AMBER, ROSE, SLATE][(i * 5 + Math.floor(i / 6)) % 6]} /></Pop>)}</div>
        </Man></div>
        <Minh at={0} x={110} y={390} size={460} mood="happy" doi={[[kd, "worried"]]} raise={nhac(f, -99, kd)} />
        {f < kd && <div style={{ opacity: muot(f, kd - 9, kd - 1, 1, 0) }}><Bong at={w(b, 0, "nhồi")} x={150} y={190} size={54} c={C.acc}>Thêm nút nữa!</Bong></div>}
        <Dau at={kd} x={770} y={310} size={170} goc={-7}>Khoan đã</Dau>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 4) - 2}>
        <Ng at={s(b, 3)} x={240} y={380} size={470} shirt={EMERALD} look="bun" mood="neutral" doi={[[w(b, 3, "biết"), "worried"]]} />
        {[[640, 430, 22], [700, 370, 34]].map(([x, y, r], i) => <Pop key={i} at={w(b, 3, "biết") - 6 + i * 4} style={{ left: x, top: y }}><div style={{ width: r * 2, height: r * 2, borderRadius: r, background: "#fff", border: `6px solid ${C.acc}`, boxSizing: "border-box" }} /></Pop>)}
        <Pop at={w(b, 3, "biết")} kieu="moc" style={{ left: 780, top: 124 }}><div style={{ width: 1010, height: 430, borderRadius: 210, background: "#fff", border: `8px solid ${C.acc}`, boxSizing: "border-box" }} /></Pop>
        <Pop at={w(b, 3, "mình")} style={{ left: 800, top: 200, width: 970, textAlign: "center", font: `800 88px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", zIndex: 4 }}>Mình đang hỏi</Pop>
        <Pop at={w(b, 3, "câu")} style={{ left: 800, top: 306, width: 970, textAlign: "center", font: `800 150px/1.1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc, zIndex: 4 }}>câu gì?</Pop>
        <Pop at={s(b, 3) + 4} kieu="moc" style={{ left: 900, top: 600 }}><div style={{ position: "relative", width: 640, height: 220 }}><div style={{ position: "absolute", left: 60, top: 0, width: 520, height: 190, background: "#3B3633", borderRadius: "22px 22px 0 0" }} /><div style={{ position: "absolute", left: 78, top: 16, width: 484, height: 174, background: "#fff", display: "flex", flexWrap: "wrap", gap: 10, padding: 14, boxSizing: "border-box" }}>{Array.from({ length: 10 }, (_, i) => <div key={i} style={{ width: 82, height: 62, borderRadius: 14, background: [SKY, EMERALD, C.acc, AMBER, ROSE][(i * 3 + 1) % 5] }} />)}</div><div style={{ position: "absolute", left: 0, top: 188, width: 640, height: 32, borderRadius: "6px 6px 18px 18px", background: "#A8A29E" }} /></div></Pop>
        <Ban x={110} y={818} w={1700} />
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <div style={{ opacity: muot(f, s(b, 5) - 8, s(b, 5) + 4, 1, 0), position: "absolute", inset: 0 }}>
          {([["kênh", 0, 1], ["vùng", 1, 1], ["kho", 2, 1], ["sản phẩm", 0, 0], ["khách", 1, 0], ["ngày", 2, 0]] as const).map(([t, i, tr], k) => <Pop key={t} at={s(b, 4) + k * 4} kieu="xoay" style={{ left: tr ? 560 : 950, top: 270 + i * 150 + (tr ? 0 : 60) }}><Bien chu={t} trai={!!tr} c={[SKY, AMBER, ROSE, EMERALD, SLATE, C.acc][k]} w={410} cao={112} size={56} /></Pop>)}
          <div style={{ position: "absolute", left: 945, top: 240, width: 30, height: 612, background: "linear-gradient(90deg,#D9A066,#A8703A)", borderRadius: 8, zIndex: -1 }} />
          <Ng at={s(b, 4)} x={130} y={450} size={400} shirt={EMERALD} look="bun" mood="worried" />
          <Hoi at={s(b, 4, 0.8)} x={1480} y={400} size={330} c={ROSE} />
        </div>
        <Khi den={s(b, 5)}><Title at={s(b, 4)} top={122} size={84}>Linh hoạt ≠ <Strike at={w(b, 4, "chọn")}>cho chọn mọi thứ</Strike></Title></Khi>
        {f >= s(b, 5) && <><Title at={s(b, 5)} top={122} size={84}>Linh hoạt là <Acc>dẫn đúng đường</Acc></Title>
          <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d={DUONG} fill="none" stroke="#D6D3D1" strokeWidth={92} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={muot(f, s(b, 5), s(b, 5) + 22, 1, 0)} opacity={muot(f, s(b, 5), s(b, 5) + 4, 0, 1)} /><path d={DUONG} fill="none" stroke={C.acc} strokeWidth={14} strokeDasharray="34 30" strokeLinecap="round" opacity={muot(f, s(b, 5) + 14, s(b, 5) + 26, 0, 1)} /></svg>
          <Pop at={s(b, 5) + 10} kieu="roi" style={{ left: 1500, top: 330 }}><Icon name="target" size={330} /></Pop>
          <div style={{ position: "absolute", left: -160, top: -310, transform: `translate(${toi[0]}px, ${toi[1]}px)`, opacity: muot(f, s(b, 5), s(b, 5) + 8, 0, 1) }}><Person size={320} shirt={EMERALD} look="bun" mood="happy" walk={di * 90} /></div>
          <Pop at={w(b, 5, "câu")} style={{ left: 1290, top: 690, width: 530, textAlign: "center", font: `800 70px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: "#B91C1C" }}>đúng câu trả lời</Pop></>}
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 7) - 2}>
        {([["Sales", SKY, "short", "Số tôi đúng!"], ["Kế toán", EMERALD, "bun", "Số tôi chứ!"], ["Marketing", AMBER, "curly", "Không, số tôi!"]] as const).map(([t, c, l, n], i) => <React.Fragment key={t}><Ng at={s(b, 6) + 4 + i * 4} x={140 + i * 600} y={450} size={400} shirt={c} look={l} mood="worried" /><Bong at={w(b, 6, "ba") + i * 7} x={150 + i * 600} y={[330, 250, 330][i]} size={52} c={c}>{n}</Bong></React.Fragment>)}
        <div style={{ position: "absolute", left: 110, top: 706, width: 1700, height: 144, background: "#C2813F", borderRadius: 18, boxShadow: "inset 0 18px 0 #A8662A", zIndex: 2 }} />
        <Title at={s(b, 6)} top={122} size={76}>Tuần sau: <Acc>một con số</Acc> doanh thu</Title>
        {["Sales", "Kế toán", "Marketing"].map((t, i) => <Pop key={t} at={s(b, 6) + 8 + i * 4} style={{ left: 140 + i * 600, width: 400, top: 746, textAlign: "center", font: `800 62px ${DISPLAY}`, color: "#fff", zIndex: 3 }}>{t}</Pop>)}
      </Phase>
      <Phase from={s(b, 7)}>
        <OutroCard at={s(b, 7)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Looker Studio" },
  "02": { S: B02 },
  "03": { S: B03 },
  "04": { S: B04 },
  "05": { S: B05, brand: (f) => (f >= s("05", 5) && f < s("05", 7) ? "semanio" : "lab") },
  "07": { S: B07 },
};
const LV = makeLongVideo(TM, BEATS, SCENES, FIX);
export const TOTAL_DASHBOARD = LV.total;
export const LongDashboard = LV.Video;
