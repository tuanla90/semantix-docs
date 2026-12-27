import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import {
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Title, muot, nay, swing,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap, joinPhrase, Note,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Khi, Tan, pha, ti } from "./mem";
import { Ban, Bong, Dat, Dau, Dem, Nguoi, Roi, Thung } from "./vat";
import { AoKhoac, XeTai } from "./hinh";
import TJ from "../../videos/data-modeling-fact-dimension/timings.json";
import BJ from "../../videos/data-modeling-fact-dimension/beats.json";
import EST04b from "./est/data-modeling-fact-dimension-04b.json";

/* BẢN DÀI "Fact và Dimension" (slug data-modeling-fact-dimension), dựng theo voice thật.
   Sản phẩm ở beat 04b (lời mới, chưa thu voice), đặt trước phần chốt 05. Khách "Lan" là ví dụ trong lời thoại.
   Claim 04b: vi/studio/data-models.md, vi/studio/relations.md. Số liệu trong bảng là minh hoạ.
   Ẩn dụ: bốn món trên bàn sếp → tờ bảng giấu bom, phong bì sót địa chỉ, cột tiền tách đôi, tấm ván gãy → cuộn hoá đơn (fact) → ổ bánh cắt lát, nhãn treo áo (dimension) → ngôi sao cắm chìa khoá, bốn lớp rây → quầy hàng đếm đơn. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "data-modeling-fact-dimension", [{ est: EST04b as Est, after: "04" }]);
joinPhrase(TM, ["Tíc", "Tóc", "Sóp"], "TikTok Shop");
joinPhrase(TM, ["sờ-ta", "xkê-ma"], "star schema");
joinPhrase(TM, ["data", "que-hao"], "data warehouse");
const DIMS = [["Sản phẩm", AMBER, ["sp_id", "ten_sp", "loai", "mau", "size"]], ["Khách hàng", SKY, ["khach_id", "ten", "tinh", "hang", "ngay_tham_gia"]], ["Thời gian", EMERALD, ["ngay_id", "ngay", "thang", "quy", "nam"]], ["Kênh bán", ROSE, ["kenh_id", "ten_kenh", "loai_kenh", "phi_san"]]] as const;
type MoodP = React.ComponentProps<typeof Person>["mood"];
/** đổi nét mặt thì tan dần 8 khung, không bật trong một khung: doi = [[mốc, mặt mới], …] theo thứ tự thời gian */
type Doi = { doi?: [number, MoodP][] };
const useMat = (mood: MoodP, doi: [number, MoodP][] = []) => { const f = useCurrentFrame(), n = doi.filter(([a]) => f >= a).length; return { cu: n > 1 ? doi[n - 2][1] : mood, moi: n ? doi[n - 1][1] : undefined, k: n ? ti(f, doi[n - 1][0], 8) : 0 }; };
const Ng: React.FC<React.ComponentProps<typeof Nguoi> & Doi> = ({ doi, mood, ...p }) => { const m = useMat(mood, doi); return <>{m.k < 1 && <Nguoi {...p} mood={m.cu} />}{m.k > 0 && <div style={{ position: "absolute", left: 0, top: 0, opacity: m.k }}><Nguoi {...p} mood={m.moi} /></div>}</>; };
const Pe: React.FC<React.ComponentProps<typeof Person> & Doi> = ({ doi, mood, style, ...p }) => { const m = useMat(mood, doi); return <div style={{ position: "relative", width: p.size, height: p.size, ...style }}>{m.k < 1 && <Person {...p} mood={m.cu} style={{ position: "absolute", left: 0, top: 0 }} />}{m.k > 0 && <Person {...p} mood={m.moi} style={{ position: "absolute", left: 0, top: 0, opacity: m.k }} />}</div>; };

/** sơ đồ ngôi sao: fact ở giữa, 4 dimension quanh, đường nối mọc dần */
const Star: React.FC<{ at: number; cx?: number; cy?: number; on?: number[]; compact?: boolean }> = ({ at, cx = 960, cy = 500, on = [], compact }) => {
  const f = useCurrentFrame();
  const R = compact ? [330, 210] : [420, 250];
  const pos = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => [cx + x * R[0], cy + y * R[1]]);
  const k = lerp(f, at + 10, at + 30, 0, 1);
  return (
    <>
      <svg style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
        {pos.map(([x, y], i) => <line key={i} x1={cx} y1={cy} x2={cx + (x - cx) * k} y2={cy + (y - cy) * k} stroke={on.includes(i) ? DIMS[i][1] : C.line} strokeWidth={on.includes(i) ? 6 : 4} />)}
      </svg>
      <Pop at={at} style={{ left: cx - 160, top: cy - 70, width: 320 }}>
        <div style={{ background: C.acc, color: "#fff", borderRadius: 18, padding: "20px 24px", textAlign: "center" }}>
          <div style={{ font: `800 34px ${FONT}` }}>Đơn hàng</div><div style={{ font: `500 22px ${FONT}`, opacity: 0.85 }}>FACT · số đo</div>
        </div>
      </Pop>
      {pos.map(([x, y], i) => (
        <Pop key={i} at={at + 12 + i * 5} style={{ left: x - 140, top: y - 50, width: 280 }}>
          <div style={{ background: "#fff", border: `3px solid ${on.includes(i) ? DIMS[i][1] : C.line}`, borderRadius: 16, padding: "16px 20px", textAlign: "center" }}>
            <div style={{ font: `700 30px ${FONT}`, color: DIMS[i][1] }}>{DIMS[i][0]}</div><div style={{ font: `500 20px ${FONT}`, color: C.ink3 }}>DIMENSION · mô tả</div>
          </div>
        </Pop>
      ))}
    </>
  );
};

/* ---------- đồ dùng riêng của bài ---------- */
/** người kể chuyện: luôn là một người, áo tím đeo kính */
const Minh: React.FC<{ at: number; x: number; y: number; size?: number; mood?: MoodP; raise?: boolean | number } & Doi> = (p) => <Ng {...p} size={p.size ?? 420} shirt={C.acc} look="glasses" />;
/** dấu hỏi bật lên rồi lơ lửng nhẹ */
const Hoi: React.FC<{ at: number; x: number; y: number; size?: number; c?: string }> = ({ at, x, y, size = 130, c = AMBER }) => { const f = useCurrentFrame(), k = swing(f, at, 9, 170); return f < at ? null : <div style={{ position: "absolute", left: x, top: y, font: `800 ${size}px/1 ${DISPLAY}`, color: c, transform: `translateY(${Math.sin((f - at) / 13) * 7}px) scale(${Math.max(0, k)}) rotate(${(1 - k) * -40}deg)`, transformOrigin: "50% 100%", zIndex: 4 }}>?</div>; };
/** đồng hồ treo tường, kim đặt theo giờ */
const DongHo: React.FC<{ size: number; gio: number }> = ({ size, gio }) => <svg width={size} height={size} viewBox="0 0 200 200"><circle cx={100} cy={100} r={94} fill="#F5F5F4" stroke="#A8A29E" strokeWidth={12} /><path d="M100 6 A94 94 0 0 1 100 194 A110 110 0 0 0 100 6Z" fill="#1C1008" opacity={0.08} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M100 22 V36" stroke="#57534E" strokeWidth={i % 3 ? 4 : 9} strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />)}<path d="M100 104 V54" stroke="#292524" strokeWidth={11} strokeLinecap="round" transform={`rotate(${gio * 30} 100 100)`} /><path d="M100 106 V34" stroke="#292524" strokeWidth={7} strokeLinecap="round" transform={`rotate(${(gio % 1) * 360} 100 100)`} /><circle cx={100} cy={100} r={9} fill={ROSE} /></svg>;

const chu = (size: number, color: string = C.ink): React.CSSProperties => ({ font: `800 ${size}px/1.06 ${DISPLAY}`, letterSpacing: "-.04em", color });
/** khối chữ có bóng dưới, ánh trên */
const Khoi: React.FC<{ w: number; h: number; c: string; size?: number; children: React.ReactNode }> = ({ w: W, h: H, c, size = 60, children }) => <div style={{ width: W, height: H, borderRadius: Math.min(28, H * 0.2), background: c, boxShadow: `inset 0 -${H * 0.1}px 0 rgba(28,16,8,.18), inset 0 7px 0 rgba(255,255,255,.3)`, display: "grid", placeItems: "center", textAlign: "center", whiteSpace: "nowrap", ...chu(size, "#fff") }}>{children}</div>;
/** ghim bản đồ, tờ lịch */
const Ghim: React.FC<{ size: number; c?: string }> = ({ size, c = SKY }) => <svg width={size} height={size} viewBox="0 0 200 200"><ellipse cx={100} cy={188} rx={44} ry={9} fill="#1C1008" opacity={0.15} /><path d="M100 8 C146 8 170 42 170 78 C170 124 118 162 100 188 C82 162 30 124 30 78 C30 42 54 8 100 8Z" fill={c} /><path d="M122 12 C152 22 170 48 170 78 C170 124 118 162 100 188 C150 116 158 60 122 12Z" fill="#1C1008" opacity={0.16} /><circle cx={100} cy={78} r={32} fill="#fff" /><ellipse cx={66} cy={50} rx={10} ry={20} fill="#fff" opacity={0.45} transform="rotate(32 66 50)" /></svg>;
const Lich: React.FC<{ size: number; chuT: React.ReactNode }> = ({ size, chuT }) => <svg width={size} height={size} viewBox="0 0 200 200"><rect x={16} y={24} width={168} height={160} rx={18} fill="#fff" stroke="#E7E5E4" strokeWidth={4} /><path d="M16 74 V42 a18 18 0 0 1 18 -18 H166 a18 18 0 0 1 18 18 V74Z" fill={EMERALD} /><rect x={52} y={8} width={14} height={36} rx={7} fill="#475569" /><rect x={134} y={8} width={14} height={36} rx={7} fill="#475569" /><text x={100} y={156} textAnchor="middle" fill={C.ink} style={{ font: `800 84px ${DISPLAY}`, letterSpacing: "-.04em" }}>{chuT}</text></svg>;
const Mon: React.FC<{ i: number; size: number }> = ({ i, size }) => i === 0 ? <AoKhoac size={size} /> : i === 1 ? <Icon name="phoneLive" size={size} /> : i === 2 ? <Ghim size={size} /> : <Lich size={size} chuT="T3" />;
/** tờ bảng có hàng cột trống */
const To: React.FC<{ w: number; h: number; c: string; cot?: number; hang?: number; ten?: React.ReactNode; size?: number }> = ({ w: W, h: H, c, cot = 3, hang = 3, ten, size = 44 }) => <div style={{ width: W, height: H, borderRadius: 20, overflow: "hidden", background: "#fff", boxShadow: "0 16px 34px -18px rgba(0,0,0,.45)", position: "relative" }}><div style={{ height: H * 0.32, background: c, display: "grid", placeItems: "center", whiteSpace: "nowrap", ...chu(size, "#fff") }}>{ten}</div><svg width={W} height={H * 0.68} style={{ display: "block" }}>{Array.from({ length: hang }, (_, r) => Array.from({ length: cot }, (_, k) => <rect key={`${r}-${k}`} x={(W / cot) * k + 12} y={((H * 0.68) / hang) * r + (H * 0.34) / hang - 7} width={(W / cot) * (k % 2 ? 0.5 : 0.72)} height={14} rx={7} fill={c} opacity={0.28} />))}</svg></div>;

/* ---------- 00. Câu hỏi bốn lát cắt ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame();
  const MON = [["áo", "Áo khoác", AMBER], ["tik", "TikTok Shop", ROSE], ["hà", "Hà Nội", SKY], ["tháng", "tháng Ba", EMERALD]] as const;
  const loc = s(b, 4), xep = w(b, 5, "sắp");
  const NG = [[960, 520, 0], [1010, 480, 14], [900, 590, -16], [1100, 600, 9], [860, 450, -8]], DEP = [[960, 500], [470, 300], [1450, 300], [470, 700], [1450, 700]], k = 1 - nay(f, xep - 4, 30);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Nguoi at={0} x={110} y={394} size={440} shirt={C.ink2} look="short" tie mood="neutral" />
        <Bong at={3} x={330} y={212} size={78}>Doanh thu…</Bong>
        {MON.map(([t, ten, c], i) => { const at = w(b, 1, t), x = 580 + i * 312; return <React.Fragment key={t}><Pop at={at} kieu="roi" style={{ left: x + 8, top: 414 }}><Mon i={i} size={280} /></Pop><Pop at={at + 5} style={{ left: x - 6, top: 744 }}><Khoi w={302} h={96} c={c} size={ten.length > 10 ? 47 : 56}>{ten}</Khoi></Pop></React.Fragment>; })}
        <Ban x={560} y={690} w={1260} />
        <Pop at={w(b, 1, "bao")} style={{ left: 900, top: 128, width: 860, textAlign: "center", ...chu(170, C.acc) }}>= ? đồng</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 5) - 2}>
        <Pop at={s(b, 2)} kieu="moc" style={{ left: 120, top: 150 }}><div style={{ width: 520, height: 700, borderRadius: "22px 22px 0 0", background: "#64748B", boxShadow: "inset -30px 0 0 rgba(28,16,8,.14), inset 0 10px 0 rgba(255,255,255,.3)" }}>{["từng đơn", "từng đồng", "từng khách"].map((t, i) => { const mo = i === 0 ? muot(f, s(b, 3), s(b, 3) + 14, 0, 1) : 0; return <div key={t} style={{ position: "absolute", left: 30, top: 34 + i * 220, width: 460, height: 196, borderRadius: 16, background: "#94A3B8", boxShadow: `0 ${10 + mo * 26}px ${10 + mo * 26}px -8px rgba(0,0,0,.35), inset 0 6px 0 rgba(255,255,255,.35)`, transform: `translateY(${mo * 26}px)` }}><div style={{ margin: "24px auto 0", width: 330, height: 80, background: "#fff", borderRadius: 10, display: "grid", placeItems: "center", ...chu(56) }}>{t}</div><div style={{ margin: "20px auto 0", width: 130, height: 24, borderRadius: 12, background: "#475569" }} /></div>; })}</div></Pop>
        <Khi den={loc}><Pop at={s(b, 2)} style={{ left: 760, top: 210, width: 1040, ...chu(130) }}>Đủ <Acc>dữ liệu</Acc></Pop><Dau at={w(b, 3, "gọn")} x={1370} y={470} size={90} c="#047857" goc={-7}>nằm gọn</Dau></Khi>
        <Minh at={s(b, 2) + 3} x={960} y={384} size={420} mood="happy" doi={[[loc + 4, "worried"], [w(b, 4, "vẫn"), "sick"]]} />
        <Khi tu={loc}>{Array.from({ length: 11 }, (_, i) => { const u = ((f - loc + i * 6) % 66) / 66, k0 = 1; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: k0 * Math.min(1, u * 7, (1 - u) * 7), transform: `translate(${560 + u * 1150}px, ${360 - Math.sin(u * Math.PI) * (120 + ((i * 7) % 5) * 52) + u * 330}px) rotate(${u * 320 + i * 30}deg)` }}><svg width={76} height={94}><rect width={76} height={94} rx={8} fill="#fff" stroke="#CBD5E1" strokeWidth={4} /><path d="M14 26 H62 M14 46 H54 M14 66 H60" stroke={[C.acc, SKY, EMERALD, AMBER][i % 4]} strokeWidth={8} strokeLinecap="round" /></svg></div>; })}</Khi>
        <Pop at={loc} kieu="xoay" style={{ left: 1500, top: 120 }}><DongHo size={300} gio={muot(f, loc, w(b, 4, "vẫn"), 8, 12)} /></Pop>
        <Pop at={w(b, 4, "con")} kieu="roi" style={{ left: 1390, top: 560, zIndex: 4 }}><div style={{ width: 420, height: 250, borderRadius: 26, background: "#1E293B", display: "grid", placeItems: "center", ...chu(150, "#FCA5A5") }}><span style={{ transform: `rotate(${Math.sin(f / 5) * 4}deg)` }}>≈ ???</span></div></Pop>
        <Ban x={680} y={816} w={1130} />
      </Phase>
      <Phase from={s(b, 5)}>
        {DEP.map(([x, y], i) => { const [a, c, r] = NG[i], W = i ? 440 : 480, H = i ? 230 : 290; return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: i ? 2 : 3, opacity: muot(f, s(b, 5) + i * 3, s(b, 5) + i * 3 + 7, 0, 1), transform: `translate(${a + (x - a) * k - W / 2}px, ${c + (y - c) * k - H / 2 - (1 - muot(f, s(b, 5) + i * 3, s(b, 5) + i * 3 + 12, 0, 1)) * 120}px) rotate(${r * (1 - k)}deg)` }}><To w={W} h={H} c={i ? DIMS[i - 1][1] : C.acc} ten={i ? DIMS[i - 1][0] : "Đơn hàng"} size={i ? 50 : 62} /></div>; })}
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>{DEP.slice(1).map(([x, y], i) => <path key={i} d={`M960 500 L${x} ${y}`} stroke={DIMS[i][1]} strokeWidth={12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, xep + 18, xep + 34, 0, 1)} opacity={ti(f, xep + 18, 4)} />)}</svg>
        <Khi tu={s(b, 5)} den={xep}><Pop at={w(b, 5, "đủ") + 4} style={{ left: 110, top: 140, width: 560, ...chu(88, C.ink2) }}>Đủ số,<br />đủ công cụ</Pop></Khi>
        <Pop at={xep} style={{ left: 760, width: 400, top: 128, textAlign: "center", ...chu(92, C.acc) }}>cách sắp</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Bảng phẳng giấu bom ---------- */
const Bom: React.FC<{ size: number; f: number }> = ({ size, f }) => <svg width={size} height={size} viewBox="0 0 220 220" style={{ overflow: "visible" }}><path d="M142 56 Q160 14 196 30" fill="none" stroke="#B98350" strokeWidth={9} strokeLinecap="round" />{[0, 1, 2, 3, 4, 5].map((i) => { const a = (i * Math.PI) / 3 + f / 9, r = 20 + 9 * Math.sin(f / 2.2 + i); return <path key={i} d={`M${198 + Math.cos(a) * 8} ${30 + Math.sin(a) * 8} L${198 + Math.cos(a) * r} ${30 + Math.sin(a) * r}`} stroke={i % 2 ? "#F59E0B" : "#EF4444"} strokeWidth={7} strokeLinecap="round" />; })}<path d="M116 42 L158 62 L146 92 L100 70Z" fill="#475569" /><circle cx={96} cy={132} r={82} fill="#1E293B" /><path d="M150 72 A82 82 0 0 1 60 206 A100 100 0 0 0 150 72Z" fill="#000" opacity={0.3} /><ellipse cx={62} cy={98} rx={14} ry={26} fill="#fff" opacity={0.4} transform="rotate(34 62 98)" /></svg>;
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame();
  const COT = [["đơn", C.acc, "mỗi", 1], ["tên khách", SKY, "tên", 1], ["tỉnh", "#0E7490", "tỉnh", 1], ["tên kênh", ROSE, "kênh", 1]] as const, bom = s(b, 3);
  const sua = s(b, 4, 1.2), hai = w(b, 5, "hai"), tach = muot(f, hai, hai + 24, 0, 1), go = w(b, 5, "gõ"), da = w(b, 7, "câu"), gay = muot(f, da + 11, da + 34, 0, 1), rung = f > bom + 14 ? Math.sin(f / 1.8) * 2.4 : 0;
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Khi den={bom}><Title top={118} size={84}>Nhồi hết vào <Acc>một bảng</Acc></Title></Khi>
        <Khi tu={bom}><Title at={bom} top={118} size={84}>Bảng phẳng, <Acc c={C.bad}>giấu sẵn bom</Acc></Title></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 1, transform: `translate(${muot(f, w(b, 3, "giấu"), w(b, 3, "giấu") + 16, 1120, 1450)}px, 480px) rotate(${muot(f, w(b, 3, "giấu"), w(b, 3, "giấu") + 16, -50, 0)}deg)`, opacity: ti(f, bom, 4) }}><Bom size={390} f={f} /></div>
        <div style={{ position: "absolute", left: 500, top: 250, width: 1000, height: 590, zIndex: 2, transform: `translateX(${rung}px)` }}><Roi at={0} x={0} y={0} cao={100}><div style={{ width: 1000, height: 590, borderRadius: 24, background: "#fff", overflow: "hidden", boxShadow: "0 20px 44px -20px rgba(0,0,0,.45)", display: "flex" }}>{COT.map(([t, c, k], i) => { const at = i ? w(b, 1, k) : 16; return <div key={t} style={{ width: 250, position: "relative", borderRight: "4px solid #E7E5E4", boxSizing: "border-box" }}><div style={{ transform: `translateY(${(1 - Math.min(1.03, Math.max(0, swing(f, at, 14, 130)))) * -640}px)`, height: 590 }}><div style={{ height: 112, background: c, display: "grid", placeItems: "center", whiteSpace: "nowrap", ...chu(50, "#fff") }}>{t}</div>{[0, 1, 2, 3, 4, 5, 6].map((r) => <div key={r} style={{ height: 68, borderBottom: "4px solid #E7E5E4", boxSizing: "border-box", paddingTop: 22, paddingLeft: 24 }}><div style={{ width: 120 + ((r * 47 + i * 31) % 78), height: 20, borderRadius: 10, background: c, opacity: 0.32 }} /></div>)}</div></div>; })}</div></Roi></div>
        <Minh at={2} x={120} y={414} size={430} mood="neutral" doi={[[s(b, 2), "happy"], [w(b, 3, "bom"), "worried"]]} />
        <Khi den={bom}><Dau at={s(b, 2) + 2} x={1530} y={500} size={80} c="#047857" goc={-8}>Gọn!</Dau></Khi>
        <Dat y={846} />
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 5) - 2}>
        <Title at={s(b, 4)} top={116} size={76}>Lan <Acc>đổi địa chỉ</Acc></Title>
        <Pe size={300} shirt={ROSE} look="bun" mood="happy" doi={[[w(b, 4, "sót"), "worried"]]} style={{ position: "absolute", left: 130, top: 232 }} />
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${muot(f, s(b, 4), s(b, 4) + 46, -480, 0)}px)` }}><div style={{ position: "absolute", left: 90, top: 530 }}><XeTai size={440} lan={muot(f, s(b, 4), s(b, 4) + 46, -480, 0)} /></div></div>
        <Dat x={100} w={440} y={760} />
        {Array.from({ length: 30 }, (_, i) => { const at = sua + i * 2.4, sot = i === 17, k0 = sot ? 0 : ti(f, at, 8), x = 610 + (i % 6) * 202, y = 236 + Math.floor(i / 6) * 122, nh = sot ? ti(f, w(b, 4, "sót")) : 0; return <div key={i} style={{ position: "absolute", left: x, top: y, opacity: muot(f, s(b, 4) + 3 + i * 0.6, s(b, 4) + 11 + i * 0.6, 0, 1), transform: `rotateX(${Math.sin(k0 * Math.PI) * 60}deg) scale(${1 + nh * (0.16 + 0.05 * Math.sin(f / 3))})`, zIndex: sot ? 4 : 1 }}><svg width={188} height={110} viewBox="0 0 188 110"><rect width={188} height={110} rx={12} fill={sot ? pha(f, w(b, 4, "sót"), "#FDE2C8", "#FCA5A5") : pha(f, at, "#FDE2C8", "#BBF7D0", 8)} /><path d="M6 8 L94 66 L182 8" fill="none" stroke="#1C1008" strokeWidth={5} opacity={0.18} strokeLinejoin="round" /><circle cx={94} cy={64} r={19} fill={sot ? "#DC2626" : pha(f, at, "#EA580C", "#16A34A", 8)} /></svg></div>; })}
        <Pop at={w(b, 4, "sót")} style={{ left: 110, width: 460, top: 776, textAlign: "center", ...chu(66, C.bad) }}>sót một dòng</Pop>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 6) - 2}>
        <Khi den={hai - 4}><Title at={s(b, 5)} top={116} size={84}>Gõ <Acc c={C.bad}>nhầm</Acc> một chỗ</Title></Khi>
        <Khi tu={hai}><Title at={hai} top={116} size={84}>Máy coi là <Acc c={C.bad}>hai kênh</Acc></Title></Khi>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}>{[0, 1].map((h) => <g key={h} transform={`translate(${(h ? 1 : -1) * 190 * tach} 0) rotate(${(h ? 1 : -1) * 1.5 * Math.sin(tach * Math.PI)} 1240 720)`}><path d={h ? `M1240 ${720 - 430 * muot(f, s(b, 5), s(b, 5) + 16, 0, 1)} h140 V720 h-140Z` : `M1100 ${720 - 430 * muot(f, s(b, 5), s(b, 5) + 16, 0, 1)} h140 V720 h-140Z`} fill={ROSE} /><path d={h ? `M1340 ${720 - 430 * muot(f, s(b, 5), s(b, 5) + 16, 0, 1)} h40 V720 h-40Z` : `M1100 ${720 - 430 * muot(f, s(b, 5), s(b, 5) + 16, 0, 1)} h22 V720 h-22Z`} fill={h ? "#1C1008" : "#fff"} opacity={h ? 0.16 : 0.35} /></g>)}</svg>
        <Pop at={s(b, 5) + 8} style={{ left: 940, width: 600, top: 480, textAlign: "center", ...chu(52, "#fff") }}><span style={{ opacity: 1 - tach }}>doanh thu</span></Pop>
        {[["Tik Tok", w(b, 5, "tik"), 850, "#B91C1C"], ["TikTok Shop", w(b, 5, "tiktok"), 1300, C.ink]].map(([t, at, x, c], i) => <Pop key={i} at={at as number} kieu="roi" style={{ left: x as number, top: 738 }}><div style={{ width: 420, height: 100, borderRadius: 18, background: "#fff", border: `6px solid ${c}`, boxSizing: "border-box", display: "grid", placeItems: "center", ...chu(60, c as string) }}>{t}</div></Pop>)}
        <Dat y={722} x={820} w={960} />
        <Minh at={go - 2} x={200} y={340} size={420} mood="neutral" doi={[[w(b, 5, "ai"), "happy"]]} />
        <Ban x={120} y={722} w={600} />
        <Pop at={go} kieu="moc" style={{ left: 240, top: 640, zIndex: 3 }}><svg width={350} height={90} viewBox="0 0 350 90"><path d="M20 10 H330 L348 84 H2Z" fill="#334155" />{Array.from({ length: 24 }, (_, i) => { const lun = Math.max(0, Math.sin(f / 2 + i * 2.4)) * (f < hai ? 1 : 0); return <rect key={i} x={34 + (i % 8) * 36} y={18 + Math.floor(i / 8) * 21 + lun * 3} width={28} height={15} rx={4} fill="#CBD5E1" />; })}</svg></Pop>
        <Pop at={w(b, 5, "không")} style={{ left: 120, width: 600, top: 780, textAlign: "center", ...chu(62, C.ink2) }}>không ai hay</Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <Khi den={s(b, 7)}><Title at={s(b, 6)} top={118} size={84}>Dữ liệu <Acc c="#047857">còn bé</Acc>: vẫn ổn</Title></Khi>
        <Khi tu={s(b, 7)}><Title at={s(b, 7)} top={118} size={84}>Câu hỏi <Acc c={C.bad}>bắt đầu khó</Acc></Title></Khi>
        {[260, 1460].map((x) => <svg key={x} width={200} height={260} viewBox="0 0 200 260" style={{ position: "absolute", left: x, top: 592 }}><path d="M50 0 H150 L196 260 H4Z" fill="#A8A29E" /><path d="M120 0 H150 L196 260 H140Z" fill="#1C1008" opacity={0.15} /></svg>)}
        {[0, 1].map((h) => <div key={h} style={{ position: "absolute", left: h ? 960 : 240, top: 540, width: 720, height: 60, background: "#fff", border: "6px solid #16A34A", boxSizing: "border-box", transformOrigin: h ? "100% 50%" : "0% 50%", transform: `rotate(${(h ? -1 : 1) * (20 * gay)}deg)`, borderRadius: h ? "0 14px 14px 0" : "14px 0 0 14px", borderLeftWidth: h ? 0 : 6, borderRightWidth: h ? 6 : 0, backgroundImage: "repeating-linear-gradient(90deg, #16A34A55 0 5px, transparent 5px 120px)" }} />)}
        {[340, 570, 1160, 1390].map((x, i) => <div key={x} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${gay * (i < 2 ? 250 + i * 40 : -250 - i * 20)}px, ${gay * (i % 3 ? 230 : 150)}px) rotate(${gay * (i % 2 ? 50 : -40)}deg)`, transformOrigin: `${x + 70}px 470px` }}><Pop at={s(b, 6) + 6 + i * 5} kieu="roi" style={{ left: x - 30, top: 330 }}><Thung size={210} c={[AMBER, SKY, EMERALD, ROSE][i]} /></Pop></div>)}
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(750px, ${muot(f, da, da + 11, -480, 130) + gay * 250}px) rotate(${gay * 14}deg)`, opacity: ti(f, da, 4) }}><svg width={420} height={420} viewBox="0 0 420 420"><path d="M70 90 L190 14 L330 50 L406 180 L370 330 L230 406 L80 370 L14 230Z" fill="#78716C" /><path d="M330 50 L406 180 L370 330 L230 406 L300 220Z" fill="#1C1008" opacity={0.2} /><path d="M70 90 L190 14 L230 60 L110 150Z" fill="#fff" opacity={0.25} /><text x={206} y={306} textAnchor="middle" fill="#fff" style={{ font: `800 290px ${DISPLAY}` }}>?</text></svg></div>
        <Dat y={852} />
      </Phase>
    </>
  );
};

/* ---------- 02. Bảng fact: cuộn hoá đơn ---------- */
const DON = [["1201", 1, 350], ["1202", 2, 500], ["1203", 1, 120], ["1204", 3, 900], ["1205", 1, 260]] as const;
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const cat = w(b, 0, "tách"), xa = muot(f, cat + 16, cat + 34, 0, 1), kt = muot(f, cat - 2, cat + 18, 0, 1), cong = s(b, 4), dai = s(b, 8), di = Math.max(0, f - dai) * 9;
  const moc = DON.map((_, i) => s(b, 2) + i * 13), lay = moc.reduce((a, m) => a + muot(f, m, m + 9, 0, 1), 0);
  const trao = muot(f, w(b, 6, "động"), w(b, 6, "động") + 26, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        {[0, 1].map((h) => <div key={h} style={{ position: "absolute", left: h ? 960 : 360, top: 160, width: 600, height: 640, overflow: "hidden", transform: `translateX(${(h ? 1 : -1) * 130 * xa}px) rotate(${(h ? 1 : -1) * 3 * xa}deg)`, filter: "drop-shadow(0 20px 22px rgba(28,16,8,.22))" }}><div style={{ position: "absolute", left: h ? -600 : 0, top: 0 }}><To w={1200} h={640} c={C.ink2} cot={6} hang={6} ten="một bảng" size={110} /></div><div style={{ position: "absolute", inset: 0, background: h ? SKY : C.acc, opacity: 0.94 * xa, borderRadius: 20, display: "grid", placeItems: "center", ...chu(260, "#fff") }}>{h + 1}</div></div>)}
        <div style={{ position: "absolute", left: 830, top: 0, zIndex: 4, transform: `translateY(${-160 + 820 * kt}px)`, opacity: 1 - xa }}><svg width={260} height={260} viewBox="0 0 200 200">{[1, -1].map((d) => <g key={d} transform={`rotate(${d * (8 + 10 * Math.abs(Math.sin(f / 3)))} 100 100)`}><path d={`M${100 - d * 7} 96 L${100 + d * 2} 196 L${100 + d * 13} 96Z`} fill="#CBD5E1" /><circle cx={100 - d * 26} cy={50} r={27} fill="none" stroke="#DC2626" strokeWidth={13} /><path d={`M${100 - d * 14} 74 L${100 + d * 4} 104`} stroke="#DC2626" strokeWidth={13} /></g>)}<circle cx={100} cy={98} r={7} fill="#475569" /></svg></div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 5) - 2}>
        <Pop at={w(b, 1, "fact")} style={{ left: 110, top: 118, width: 860, ...chu(120, C.acc) }}>Bảng FACT</Pop>
        <Pop at={w(b, 1, "ghi")} style={{ left: 118, top: 252, width: 860, ...chu(60, C.ink2) }}>chuyện đã xảy ra</Pop>
        <div style={{ position: "absolute", left: 1030, top: 250, width: 720, height: 596, overflow: "hidden" }}><div style={{ position: "absolute", left: 20, top: 0, width: 680, transform: `translateY(${-596 + 116 * lay + ti(f, cong, 14) * 16}px)`, height: 596, background: "#fff", boxShadow: "0 0 30px rgba(28,16,8,.18)" }}>{[...DON].reverse().map(([m, q, t], i) => <div key={m} style={{ position: "absolute", left: 0, right: 0, top: 16 + i * 116, height: 116, borderBottom: "5px dashed #D6D3D1", boxSizing: "border-box", display: "grid", gridTemplateColumns: "230px 130px 1fr", alignItems: "center", paddingLeft: 26, ...chu(62) }}><span style={{ color: C.ink3 }}>#{m}</span><span style={{ textAlign: "center", color: pha(f, cong + 24, C.ink, SKY) }}>{q}</span><span style={{ textAlign: "right", paddingRight: 34, color: pha(f, cong + 12, C.ink, C.acc) }}>{t}k</span></div>)}</div></div>
        <Pop at={s(b, 1)} kieu="moc" style={{ left: 980, top: 116, zIndex: 3 }}><svg width={820} height={160} viewBox="0 0 820 160"><rect x={0} y={0} width={820} height={150} rx={30} fill="#334155" /><rect x={0} y={96} width={820} height={54} rx={24} fill="#1C1008" opacity={0.25} /><rect x={40} y={124} width={740} height={16} rx={8} fill="#0F172A" /><rect x={36} y={26} width={420} height={62} rx={12} fill="#0F172A" /><circle cx={600} cy={56} r={22} fill="#22C55E" /><circle cx={672} cy={56} r={22} fill={AMBER} /><circle cx={744} cy={56} r={22} fill={ROSE} /><path d="M30 12 H790" stroke="#fff" strokeWidth={6} opacity={0.3} strokeLinecap="round" /></svg></Pop>
        <div style={{ position: "absolute", left: 1026, top: 144, zIndex: 4, font: `800 52px ${DISPLAY}`, color: "#86EFAC", opacity: ti(f, s(b, 1) + 10), whiteSpace: "nowrap" }}>máy tính tiền</div>
        <Nguoi at={s(b, 1) + 4} x={130} y={400} size={420} shirt={EMERALD} look="bun" mood="happy" />
        <Ban x={110} y={806} w={860} />
        {moc.map((m, i) => { const u = muot(f, m - 8, m + 20, 0, 1); return f < m - 8 || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: Math.min(1, u * 6, (1 - u) * 6), transform: `translate(${480 + 330 * u}px, ${650 - Math.sin(u * Math.PI) * 90}px)` }}><Thung size={160} c={[AMBER, SKY, ROSE, EMERALD, C.acc][i]} /></div>; })}
        <Khi tu={cong}><Pop at={w(b, 4, "doanh")} kieu="roi" style={{ left: 560, top: 380, zIndex: 6 }}><Khoi w={400} h={150} c={C.acc} size={76}>+ 2.130k</Khoi></Pop><Pop at={w(b, 4, "số") + 2} kieu="roi" style={{ left: 560, top: 556, zIndex: 6 }}><Khoi w={400} h={150} c={SKY} size={76}>+ 8 món</Khoi></Pop></Khi>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 5)} to={s(b, 8) - 2}>
        <Khi den={s(b, 6)}><Title at={s(b, 5)} top={126} size={100}>Nhớ cho dễ</Title></Khi>
        <Khi tu={s(b, 6)}><Title at={s(b, 6)} top={118} size={110}>Fact là <Acc>động từ</Acc></Title></Khi>
        <Nguoi at={s(b, 5)} x={150} y={372} size={480} shirt={EMERALD} look="bun" mood="happy" />
        <Nguoi at={s(b, 5) + 5} x={1290} y={372} size={480} shirt={AMBER} look="short" mood="happy" />
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 4, transform: `translate(${560 + 480 * trao}px, ${586 - Math.sin(trao * Math.PI) * 190}px)` }}><Pop at={s(b, 5) + 8} kieu="roi" style={{ left: 0, top: 0 }}><Thung size={250} /></Pop></div>
        <Khi tu={w(b, 6, "động") + 10}>{[0, 1, 2].map((i) => { const u = muot(f, w(b, 6, "động") + 14 + i * 5, w(b, 6, "động") + 38 + i * 5, 0, 1); return <div key={i} style={{ position: "absolute", left: 0, top: 0, transform: `translate(${1290 - 700 * u}px, ${520 - Math.sin(u * Math.PI) * (90 + i * 30) + i * 74}px)` }}><svg width={110} height={110} viewBox="0 0 100 100"><circle cx={50} cy={50} r={44} fill="#F59E0B" /><circle cx={50} cy={50} r={33} fill="#FBBF24" /><path d="M36 38 Q50 24 64 38" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" /></svg></div>; })}</Khi>
        <Pop at={w(b, 7, "cái")} kieu="xoay" style={{ left: 990, top: 480, zIndex: 5 }}><Khoi w={300} h={100} c="#B45309" size={62}>cái gì</Khoi></Pop>
        <Pop at={w(b, 7, "bao")} kieu="xoay" style={{ left: 640, top: 440, zIndex: 5 }}><Khoi w={330} h={100} c={C.acc} size={62}>bao nhiêu</Khoi></Pop>
        <Ban x={110} y={810} w={1700} />
      </Phase>
      <Phase from={dai}>
        <Title at={dai} top={118} size={110}><Acc>Gầy</Acc> mà <Acc>dài</Acc></Title>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><rect x={-60} y={840} width={2040} height={14} fill="#A8A29E" /><path d={`M${1480 - Math.min(1560, 1360 + di * 3)} 640 H1480 V836 H${1480 - Math.min(1560, 1360 + di * 3)}Z`} fill="#fff" stroke="#D6D3D1" strokeWidth={5} />{Array.from({ length: 28 }, (_, i) => { const x = 1470 - ((di + i * 62) % 1736), hi = 1480 - Math.min(1560, 1360 + di * 3); return <g key={i} opacity={Math.min(1, Math.max(0, (x - hi - 10) / 40), Math.max(0, (1470 - x) / 40))}><path d={`M${x} 652 V824`} stroke="#D6D3D1" strokeWidth={5} strokeDasharray="10 8" />{[C.ink3, SKY, C.acc].map((c, k) => <rect key={k} x={x - 44} y={670 + k * 52} width={24} height={36} rx={6} fill={c} opacity={0.75} />)}</g>; })}
          <g transform={`translate(1480 616) rotate(${(di / 220) * 57.3})`}><circle r={222} fill="#F5F5F4" /><circle r={222} fill="none" stroke="#D6D3D1" strokeWidth={6} />{[186, 150, 114].map((r) => <circle key={r} r={r} fill="none" stroke="#E7E5E4" strokeWidth={8} />)}<circle r={74} fill="#B98350" /><circle r={44} fill="#7C4A21" /><path d="M0 -200 V-90 M0 90 V200" stroke="#D6D3D1" strokeWidth={10} strokeLinecap="round" /></g><path d="M1600 430 A222 222 0 0 1 1590 806 A250 250 0 0 0 1600 430Z" fill="#1C1008" opacity={0.12} /></svg>
        <Minh at={dai} x={150} y={280} size={360} mood="happy" />
        <Pop at={w(b, 9, "ít")} style={{ left: 560, top: 300, ...chu(100, SKY), whiteSpace: "nowrap" }}>ít cột</Pop>
        <Pop at={w(b, 9, "cực")} style={{ left: 560, top: 430, ...chu(100, C.acc), whiteSpace: "nowrap" }}>cực nhiều dòng</Pop>
      </Phase>
    </>
  );
};

/* ---------- 03. Bảng dimension: ổ bánh cắt lát, nhãn treo ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame();
  const CAT = [w(b, 1, "sản"), w(b, 1, "khách"), w(b, 1, "thời"), w(b, 1, "kênh")], gap = CAT.slice(1).map((c) => muot(f, c - 2, c + 14, 0, 1));
  const NHAN = [["ai", "của Lan", SKY, 250, 330], ["loại", "áo khoác", AMBER, 250, 580], ["đâu", "Hà Nội", ROSE, 1270, 330], ["khi", "tháng Ba", EMERALD, 1270, 580]] as const, gom = muot(f, w(b, 6, "đúng"), w(b, 6, "đúng") + 18, 0, 1);
  const PH = [["doanh thu", 0, w(b, 8, "cộng")], ["số lượng", 0, w(b, 8, "đếm")], ["tiền ship", 0, w(b, 8, "trung")], ["tỉnh", 1, w(b, 9, "lọc")], ["tháng", 1, w(b, 9, "lọc") + 14], ["kênh", 1, w(b, 9, "nhóm")]] as const;
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title top={118} size={84}>Bảng DIMENSION: <Acc c={SKY}>để cắt lát</Acc></Title>
        {DIMS.map(([n, c], i) => { const x = 200 + i * 380 + ((i > 0 ? gap[0] : 0) + (i > 1 ? gap[1] : 0) + (i > 2 ? gap[2] : 0)) * 40 - (gap[0] + gap[1] + gap[2]) * 20; return <div key={n} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${x}px)` }}><Roi at={2} x={0} y={330} cao={120}><svg width={382} height={480} viewBox="0 0 382 480" style={{ overflow: "visible" }}><path d={i === 0 ? "M0 160 Q0 40 120 40 H383 V470 H40 Q0 470 0 430Z" : i === 3 ? "M-1 40 H262 Q382 40 382 160 V430 Q382 470 342 470 H-1Z" : "M-1 40 H383 V470 H-1Z"} fill="#C2824A" /><path d={i === 0 ? "M28 168 Q28 72 124 72 H383 V444 H52 Q28 444 28 420Z" : i === 3 ? "M-1 72 H258 Q354 72 354 168 V420 Q354 444 330 444 H-1Z" : "M-1 72 H383 V444 H-1Z"} fill={pha(f, CAT[i], "#F3D3A6", c, 12)} /><path d={i === 0 ? "M0 410 H383 V470 H40 Q0 470 0 430Z" : i === 3 ? "M-1 410 H382 V430 Q382 470 342 470 H-1Z" : "M-1 410 H383 V470 H-1Z"} fill="#1C1008" opacity={0.12} /></svg></Roi><Pop at={CAT[i] + 4} style={{ left: 60, top: 430 }}>{i === 0 ? <AoKhoac size={250} /> : i === 1 ? <Pe size={250} shirt="#1D4ED8" look="bun" mood="happy" /> : i === 2 ? <Lich size={250} chuT="T3" /> : <Icon name="phoneLive" size={250} />}</Pop><Pop at={CAT[i] + 4} style={{ left: 0, width: 382, top: 706, textAlign: "center", ...chu(64, "#fff") }}>{n}</Pop></div>; })}
        {CAT.slice(1).map((c, i) => { const y = f < c ? muot(f, c - 9, c + 2, -520, 190) : muot(f, c + 4, c + 16, 190, -560); return f < c - 9 || f > c + 17 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 5, transform: `translate(${555 + i * 380}px, ${y}px)` }}><svg width={90} height={620} viewBox="0 0 90 620"><path d="M22 0 H68 V190 H22Z" fill="#7C2D12" /><path d="M14 190 H76 V560 Q60 610 14 616Z" fill="#CBD5E1" /><path d="M14 190 H32 V612 L14 616Z" fill="#fff" opacity={0.6} /></svg></div>; })}
        <Dat y={812} h={40} c="#B45309" />
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Title at={w(b, 2, "dimension")} top={118} size={110}>Dimension là <Acc c={SKY}>tính từ</Acc></Title>
        <Pop at={s(b, 2)} kieu="treo" style={{ left: 660, top: 262 }}><div style={{ transform: `rotate(${Math.sin(f / 22) * 1.6}deg)`, transformOrigin: "50% 0" }}><AoKhoac size={600} /></div></Pop>
        {NHAN.map(([k, t, c, x, y], i) => { const at = w(b, 3, k), tr = x < 900; return <React.Fragment key={k}><svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d={`M${tr ? x + 400 : x} ${y + 70} Q${tr ? x + 470 : x - 70} ${y + 110} ${tr ? 800 : 1120} ${y + 30}`} fill="none" stroke="#78716C" strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, at, at + 8, 0, 1)} opacity={ti(f, at, 4)} /></svg><div style={{ position: "absolute", left: x, top: y, transform: `rotate(${Math.sin(f / 17 + i * 2) * 2.4}deg)`, transformOrigin: tr ? "100% 50%" : "0% 50%" }}><Pop at={at + 2} kieu="xoay" style={{ position: "relative" }}><svg width={400} height={150} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={tr ? "M16 0 H340 L400 75 L340 150 H16 Q0 150 0 134 V16 Q0 0 16 0Z" : "M384 0 H60 L0 75 L60 150 H384 Q400 150 400 134 V16 Q400 0 384 0Z"} fill={c} /><path d={tr ? "M0 124 H361 L340 150 H16 Q0 150 0 134Z" : "M400 124 H39 L60 150 H384 Q400 150 400 134Z"} fill="#1C1008" opacity={0.16} /><circle cx={tr ? 360 : 40} cy={75} r={14} fill="#fff" /></svg><div style={{ position: "relative", width: 330, marginLeft: tr ? 6 : 64, height: 146, display: "grid", placeItems: "center", whiteSpace: "nowrap", ...chu(70, "#fff") }}>{t}</div></Pop></div></React.Fragment>; })}
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 7) - 2}>
        <Title at={s(b, 4)} top={116} size={100}><Acc c={SKY}>Béo</Acc> mà <Acc c={SKY}>ngắn</Acc></Title>
        <div style={{ position: "absolute", left: 110, top: 256, width: 1700, transformOrigin: "50% 0", transform: `translateY(${muot(f, s(b, 6) - 10, s(b, 6) + 12, 130, 0)}px) scaleX(${muot(f, s(b, 4) + 4, s(b, 5) + 12, 0.32, 1)})`, opacity: ti(f, s(b, 4)) }}><div style={{ height: 330, borderRadius: 24, overflow: "hidden", background: "#fff", boxShadow: "0 18px 40px -20px rgba(0,0,0,.4)" }}><div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", background: SKY, height: 110, alignItems: "center", textAlign: "center", ...chu(54, "#fff") }}>{["khách", "tuổi", "tỉnh", "hạng", "nguồn", "ngày vào"].map((t) => <span key={t} style={{ whiteSpace: "nowrap" }}>{t}</span>)}</div>{[0, 1].map((r) => <div key={r} style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", height: 110, borderTop: "4px solid #E0F2FE", boxSizing: "border-box", alignItems: "center", justifyItems: "center", background: r ? "#fff" : pha(f, w(b, 6, "đúng"), "#ffffff", "#E0F2FE") }}>{[0, 1, 2, 3, 4, 5].map((i) => i ? <div key={i} style={{ width: 110 + ((i * 53 + r * 37) % 90), height: 26, borderRadius: 13, background: SKY, opacity: 0.35 }} /> : <span key={i} style={chu(60)}>{r ? "Minh" : "Lan"}</span>)}</div>)}</div></div>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3 - i, opacity: i ? muot(f, w(b, 6, "đúng") + 12, w(b, 6, "đúng") + 20, 1, 0) : 1, transform: `translateX(${[0, -480, 480][i] * (1 - gom)}px)` }}><Pop at={s(b, 6) + i * 5} kieu="moc" style={{ left: 750, top: 624 }}><div style={{ width: 420, height: 222, borderRadius: 24, background: "#fff", border: `8px solid ${SKY}`, boxSizing: "border-box", boxShadow: "0 14px 30px -16px rgba(0,0,0,.4)", overflow: "hidden", position: "relative" }}><Pe size={200} shirt={ROSE} look="bun" mood="happy" style={{ position: "absolute", left: 8, top: 14 }} /><div style={{ position: "absolute", left: 222, top: 60, ...chu(90) }}>Lan</div></div></Pop></div>)}
        <Dau at={w(b, 6, "gốc")} x={1240} y={660} size={76} c="#0369A1" goc={-6}>một dòng gốc</Dau>
        <Dat y={850} />
      </Phase>
      <Phase from={s(b, 7)}>
        <Khi den={s(b, 8)}><Title at={s(b, 7)} top={126} size={100}>Chia hai giỏ cho nhanh</Title></Khi>
        {([["FACT", C.acc, "cộng, đếm", s(b, 8), 180], ["DIMENSION", SKY, "lọc, nhóm", s(b, 9), 1020]] as const).map(([t, c, l, at, x]) => <React.Fragment key={t}><Pop at={at} style={{ left: x, width: 720, top: 124, textAlign: "center", ...chu(100, c) }}>{l}</Pop><Pop at={s(b, 7) + (x > 900 ? 6 : 2)} kieu="moc" style={{ left: x, top: 560, zIndex: 3 }}><svg width={720} height={292} viewBox="0 0 720 292"><path d="M0 0 H720 L664 270 Q660 288 640 288 H80 Q60 288 56 270Z" fill={c} /><path d="M0 0 H720 L712 40 H8Z" fill="#fff" opacity={0.28} /><path d="M32 170 H688 L664 270 Q660 288 640 288 H80 Q60 288 56 270Z" fill="#1C1008" opacity={0.15} /><text x={360} y={186} textAnchor="middle" fill="#fff" style={{ font: `800 116px ${DISPLAY}`, letterSpacing: "-.04em" }}>{t}</text></svg></Pop></React.Fragment>)}
        {PH.map(([t, ben, at], i) => { const j = i % 3, x = (ben ? 1020 : 180) + [40, 380, 210][j], y1 = [442, 442, 318][j]; return <div key={t} style={{ position: "absolute", left: x, top: 0, zIndex: 2, opacity: ti(f, at, 5), transform: `translateY(${y1 - (1 - Math.min(1.02, Math.max(0, swing(f, at, 14, 110)))) * 240}px) rotate(${[-5, 6, 2][j]}deg)` }}><Khoi w={300} h={116} c={ben ? "#0369A1" : "#5B21B6"} size={56}>{t}</Khoi></div>; })}
        <Dat y={850} />
      </Phase>
    </>
  );
};

/* ---------- 04. Star schema + bốn lớp rây trả lời sếp ---------- */
const SAO = [[330, 365], [1590, 365], [530, 765], [1390, 765]];
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame();
  const noi = w(b, 0, "nối"), khoa = w(b, 0, "khoá"), sao = w(b, 0, "hình"), loc = w(b, 4, "lọc"), LOP = [["áo khoác", AMBER, w(b, 3, "áo")], ["TikTok Shop", ROSE, w(b, 3, "tiktok")], ["Hà Nội", SKY, w(b, 3, "hà")], ["tháng Ba", EMERALD, w(b, 3, "tháng")]] as const;
  const HOI = ["Theo kênh?", "Theo tháng?", "Theo tỉnh?"], q = [s(b, 6) + 4, s(b, 6) + 42, s(b, 6) + 80], quay = muot(f, q[0], q[0] + 24, 0, 90) + muot(f, q[1], q[1] + 24, 0, 90) + muot(f, q[2], q[2] + 24, 0, 90);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M960 225 L1155 384 L1590 365 L1289 567 L1390 815 L960 707 L530 815 L631 567 L330 365 L765 384Z" fill="#FDE68A" opacity={ti(f, sao, 14)} stroke="#FBBF24" strokeWidth={10} strokeLinejoin="round" />{SAO.map(([x, y], i) => <path key={i} d={`M960 530 L${x} ${y}`} stroke={DIMS[i][1]} strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - muot(f, noi + i * 6, noi + i * 6 + 14, 0, 1)} opacity={ti(f, noi + i * 6, 4)} />)}</svg>
        <Pop at={0} kieu="roi" style={{ left: 740, top: 420, zIndex: 3 }}><Khoi w={440} h={220} c={C.acc} size={104}>FACT</Khoi></Pop>
        {SAO.map(([x, y], i) => <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, opacity: ti(f, noi + i * 6), transform: `translate(${(x < 960 ? -1 : 1) * (1 - Math.min(1.02, Math.max(0, swing(f, noi + i * 6, 14, 110)))) * 420}px, 0)` }}><div style={{ position: "absolute", left: x - 200, top: y - 75 }}><Khoi w={400} h={150} c={DIMS[i][1]} size={64}>{DIMS[i][0]}</Khoi></div></div>)}
        {SAO.map(([x, y], i) => <Pop key={i} at={khoa + i * 4} kieu="xoay" style={{ left: (x * 0.5 + 960 * 0.5) - 55, top: (y * 0.5 + 530 * 0.5) - 55, zIndex: 4 }}><Icon name="key" size={110} /></Pop>)}
        <Pop at={w(b, 1, "star")} style={{ left: 600, width: 720, top: 108, textAlign: "center", ...chu(104) }}>star schema</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 6) - 2}>
        <Nguoi at={s(b, 2)} x={90} y={470} size={360} shirt={C.ink2} look="short" tie mood="neutral" />
        <Khi den={loc}><Bong at={s(b, 2)} x={240} y={300} size={62}>Bao nhiêu?</Bong></Khi>
        {LOP.map(([t, c, at], i) => <Pop key={t} at={at} kieu="roi" style={{ left: 540 + i * 230, top: 190, zIndex: 2 }}><svg width={190} height={520} viewBox="0 0 190 520"><path d="M20 30 L170 0 V480 L20 510Z" fill={c} opacity={0.28} />{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M20 ${60 + k * 52} L170 ${30 + k * 52}`} stroke={c} strokeWidth={6} opacity={0.7} />)}{[0, 1, 2, 3].map((k) => <path key={k} d={`M${50 + k * 30} ${24 - k * 6} V${504 - k * 6}`} stroke={c} strokeWidth={6} opacity={0.7} />)}<path d="M20 30 L170 0 V480 L20 510Z" fill="none" stroke={c} strokeWidth={18} strokeLinejoin="round" /></svg></Pop>)}
        {LOP.map(([t, c, at], i) => <Pop key={t} at={at + 5} style={{ left: 512 + i * 230, width: 246, top: i % 2 ? 790 : 722, textAlign: "center", zIndex: 5, whiteSpace: "nowrap", ...chu(48, c) }}>{t}</Pop>)}
        {Array.from({ length: 60 }, (_, i) => { const g = i % 6 === 0 ? 4 : i % 4, at = loc - 8 + i * 1.7, X1 = g === 4 ? 1560 : 560 + g * 230 + 60, u = (f - at) / ((X1 - 420) / 17), y0 = 260 + ((i * 97) % 380), roi = g === 4 ? 0 : Math.max(0, f - at - (X1 - 420) / 17), x = 420 + (X1 - 420) * Math.min(1, Math.max(0, u)), yy = g === 4 ? y0 + (640 - y0) * Math.max(0, (Math.min(1, u) - 0.75) * 4) : y0 + roi * roi * 1.1; return f < at || yy > 740 || (g === 4 && u > 1.02) ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${x}px, ${yy}px)`, opacity: Math.min(1, (f - at) / 5) * (g === 4 ? 1 - Math.max(0, (u - 0.9) * 10) : Math.max(0, 1 - Math.max(0, yy - 660) / 80)) }}><div style={{ width: 40, height: 50, borderRadius: 7, background: g === 4 ? C.acc : "#A8A29E", boxShadow: "inset 0 -8px 0 rgba(28,16,8,.18)" }} /></div>; })}
        <Khi tu={s(b, 2)} den={w(b, 5, "một")}><Pop at={s(b, 2) + 10} kieu="roi" style={{ left: 1460, width: 350, top: 290, textAlign: "center", ...chu(280, "#D6D3D1") }}>?</Pop></Khi>
        <Khi tu={s(b, 2)}><Pop at={s(b, 2) + 4} kieu="moc" style={{ left: 1460, top: 590, zIndex: 4 }}><svg width={350} height={262} viewBox="0 0 350 262"><path d="M0 0 H350 L318 240 Q316 258 298 258 H52 Q34 258 32 240Z" fill={C.acc} /><path d="M0 0 H350 L345 34 H5Z" fill="#fff" opacity={0.3} /><path d="M20 150 H330 L318 240 Q316 258 298 258 H52 Q34 258 32 240Z" fill="#1C1008" opacity={0.16} /><text x={175} y={162} textAnchor="middle" fill="#fff" style={{ font: `800 78px ${DISPLAY}`, letterSpacing: "-.04em" }}>cộng</text></svg></Pop></Khi>
        <Pop at={w(b, 5, "một")} style={{ left: 1420, width: 420, top: 300, textAlign: "center" }}><div style={chu(150, C.acc)}><Dem at={w(b, 5, "một")} toi={38.4} le={1} dai={26} /></div><div style={chu(70, C.ink2)}>triệu</div></Pop>
        <Pop at={w(b, 5, "bốn")} style={{ left: 540, width: 900, top: 108, textAlign: "center", ...chu(66, C.ink2) }}>4 lát cắt, vài giây</Pop>
        <Dat y={852} />
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 7) - 2}>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><circle cx={1340} cy={490} r={310} fill="none" stroke="#E7E5E4" strokeWidth={26} />{[0, 1, 2, 3].map((i) => { const a = ((i * 90 + 180 + quay) * Math.PI) / 180; return <path key={i} d={`M1340 490 L${1340 + Math.cos(a) * 310} ${490 + Math.sin(a) * 310}`} stroke={DIMS[i][1]} strokeWidth={16} />; })}</svg>
        <div style={{ position: "absolute", left: 1235, top: 420 }}><Khoi w={210} h={140} c={C.acc} size={64}>FACT</Khoi></div>
        {[0, 1, 2, 3].map((i) => { const g = i * 90 + 180 + quay, a = (g * Math.PI) / 180, gan = Math.max(0, -Math.cos(a)); return <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 3, transform: `translate(${1340 + Math.cos(a) * 310 - 160}px, ${490 + Math.sin(a) * 310 - 60}px) scale(${0.9 + 0.28 * gan ** 3})` }}><Khoi w={320} h={120} c={DIMS[i][1]} size={52}>{DIMS[i][0]}</Khoi></div>; })}
        <Minh at={s(b, 6)} x={130} y={440} size={400} mood="happy" />
        {HOI.map((t, i) => <Khi key={t} tu={q[i]} den={i < 2 ? q[i + 1] : undefined}><Bong at={q[i]} x={250} y={260} size={76} c={[DIMS[3][1], DIMS[2][1], DIMS[1][1]][i]}>{t}</Bong></Khi>)}
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 7)}>
        <Title at={s(b, 7)} top={122} size={92}>Sắp <Acc>một lần</Acc>, hỏi <Acc>vô số câu</Acc></Title>
        <Khi tu={s(b, 7) + 6}>{Array.from({ length: 16 }, (_, i) => { const u = ((f - s(b, 7) + i * 6.5) % 104) / 104, x = 960 + (((i * 7) % 16) - 7.5) * 106 * u; return <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: Math.min(1, u * 7, (1 - u) * 6), transform: `translate(${x - 65}px, ${600 - Math.sin(u * Math.PI * 0.72) * 340 + u * 60}px) scale(${0.6 + 0.5 * u})` }}><div style={{ width: 130, height: 116, borderRadius: 34, background: [AMBER, SKY, EMERALD, ROSE][i % 4], display: "grid", placeItems: "center", ...chu(90, "#fff") }}>?</div></div>; })}</Khi>
        <Pop at={s(b, 7)} kieu="moc" style={{ left: 610, top: 560, zIndex: 3 }}><svg width={700} height={292} viewBox="0 0 700 292"><path d="M350 0 L440 96 L690 60 L520 176 L620 290 H80 L180 176 L10 60 L260 96Z" fill="#FBBF24" stroke="#FBBF24" strokeWidth={16} strokeLinejoin="round" /><path d="M350 0 L440 96 L690 60 L520 176 L620 290 H350Z" fill="#1C1008" opacity={0.1} /><rect x={200} y={128} width={300} height={130} rx={24} fill={C.acc} /><text x={350} y={218} textAnchor="middle" fill="#fff" style={{ font: `800 74px ${DISPLAY}`, letterSpacing: "-.04em" }}>FACT</text></svg></Pop>
        <Dat y={852} />
      </Phase>
    </>
  );
};

/* ---------- 04b. Semanio (lời mới, chưa thu voice) ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Bộ bảng ngôi sao: khai báo một lần</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 200, top: 150, width: 1520 }}>
          <AppWindow title="Data Models · Quan hệ" style={{ position: "relative" }}><div style={{ height: 640 }} /></AppWindow>
        </Pop>
        <Star at={s(b, 1, 0.5)} cy={560} compact on={[0, 1, 2, 3]} />
        <Pop at={s(b, 2)} style={{ left: 0, right: 0, top: 870, textAlign: "center" }}><Tag size={28}>Quan hệ: don_hang.khach_id = khach_hang.khach_id · …</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 410, top: 200, width: 1100 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu áo khoác, TikTok Shop, khách Hà Nội, tháng 3?</UserBubble></div>
              <Pop at={s(b, 3, 3.5)} style={{ position: "relative", font: `500 30px ${FONT}`, marginTop: 20 }}>Doanh thu là <b>38,4 triệu</b>.</Pop>
              <Pop at={s(b, 3, 4.5)} style={{ position: "relative", display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
                <Tag size={22}>◆ Doanh thu</Tag>
                {DIMS.map(([n, c]) => <Tag key={n} color="#fff" bg={c} size={22}>đã nối: {n}</Tag>)}
              </Pop>
            </div>
          </AppWindow>
        </Pop>
        <Pop at={w(b, 3, "không")} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={32}>AI đi qua các bảng, không phải đoán cách nối</Tag></Pop>
      </Phase>
    </>
  );
};


/* ---------- 05. Bắt đầu từ quầy hàng + outro ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame();
  const kh = w(b, 1, "không"), thu = w(b, 1, "mười") + 14, xuong = muot(f, thu, thu + 26, 0, 1), long = w(b, 2, "không"), nhac = muot(f, long + 2, long + 26, 0, 1), nv = w(b, 3, "nghiệp"), fct = w(b, 6, "đó"), con = w(b, 6, "phần");
  const dem = [0, 1, 2, 3].map((i) => nv + 8 + i * 17), bo = muot(f, w(b, 3, "không") + 4, nv, 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Khi den={kh}><Title top={118} size={84}>Đừng vội thành <Acc c={C.bad}>công ty dữ liệu</Acc></Title></Khi>
        <Khi tu={kh}><Title at={kh} top={118} size={84}>Vài nghìn đơn <Acc>chưa cần tới nó</Acc></Title></Khi>
        <Pop at={0} kieu="moc" style={{ left: 190, top: 400 }}><svg width={620} height={450} viewBox="0 0 620 450"><rect x={30} y={120} width={560} height={330} fill="#FDE9CF" /><rect x={520} y={120} width={70} height={330} fill="#1C1008" opacity={0.1} /><path d="M10 40 H610 V130 H10Z" fill="#DC2626" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${70 + i * 120} 40 h60 v90 h-60Z`} fill="#fff" />)}{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${10 + i * 60} 130 h60 a30 30 0 0 1 -60 0Z`} fill={i % 2 ? "#fff" : "#DC2626"} />)}<rect x={80} y={200} width={250} height={150} rx={10} fill="#BAE6FD" /><rect x={390} y={200} width={130} height={250} fill="#92400E" /><circle cx={500} cy={330} r={8} fill="#FBBF24" /><rect x={60} y={350} width={290} height={18} fill="#B45309" /></svg></Pop>
        <Pop at={4} kieu="roi" style={{ left: 300, top: 620 }}><Icon name="box" size={140} /></Pop>
        <div style={{ position: "absolute", left: 1040, top: 210, width: 700, height: 642, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 642, transform: `translateY(${660 * xuong}px)` }}>{Array.from({ length: 10 }, (_, i) => { const k0 = Math.max(0, swing(f, 6 + i * 5, 14, 140)); return <div key={i} style={{ position: "absolute", left: 100 + i * 8, bottom: i * 62 * k0, width: 500 - i * 16, height: 60, background: i % 2 ? "#64748B" : "#475569", opacity: muot(f, 6 + i * 5, 11 + i * 5, 0, 1), boxShadow: "inset -40px 0 0 rgba(28,16,8,.16)", display: "flex", justifyContent: "center", alignItems: "center", gap: 26 }}>{[0, 1, 2, 3, 4].map((z) => <div key={z} style={{ width: 40, height: 28, borderRadius: 5, background: (i * 3 + z) % 4 ? "#FDE68A" : "#334155" }} />)}</div>; })}</div></div>
        <div style={{ opacity: 1 - xuong }}><Dau at={kh} x={1120} y={440} size={120} c="#DC2626" goc={-9}>chưa cần</Dau></div>
        <Khi tu={thu + 14}><Minh at={thu + 12} x={1180} y={420} size={430} mood="happy" /></Khi>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Pop at={w(b, 2, "số")} kieu="roi" style={{ left: 130, top: 220 }}><Khoi w={620} h={270} c={C.acc} size={150}>số đo</Khoi></Pop>
        <Pop at={w(b, 2, "mô")} kieu="roi" style={{ left: 130, top: 540 }}><Khoi w={620} h={270} c={SKY} size={150}>mô tả</Khoi></Pop>
        <Minh at={s(b, 2)} x={1090} y={330} size={500} mood="neutral" doi={[[w(b, 2, "lớn"), "worried"], [long + 14, "happy"]]} />
        <div style={{ position: "absolute", left: 890, top: 0, width: 930, height: 852, overflow: "hidden", zIndex: 4 }}><div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${muot(f, w(b, 2, "để"), w(b, 2, "để") + 16, -900, 0) - 900 * nhac}px)` }}><svg width={930} height={852}><path d="M40 130 H890 V200 H40Z" fill="#16A34A" /><text x={465} y={184} textAnchor="middle" fill="#fff" style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}>sheet khổng lồ</text>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${50 + i * 118.5} 200 V846`} stroke="#16A34A" strokeWidth={15} />)}{[320, 450, 580, 710, 840].map((y) => <path key={y} d={`M44 ${y} H886`} stroke="#16A34A" strokeWidth={9} opacity={0.75} />)}</svg></div></div>
        <Dat y={852} />
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 7) - 2}>
        <Khi den={nv - 4}><Title at={s(b, 3)} top={116} size={84}>Không bắt đầu từ sơ đồ</Title></Khi>
        <Khi tu={nv - 2} den={s(b, 5)}><Title at={nv} top={116} size={92}>mà từ <Acc>nghiệp vụ</Acc></Title></Khi>
        <Khi tu={s(b, 5)}><Title at={s(b, 5)} top={116} size={92}>Việc gì <Acc>đáng đếm nhất?</Acc></Title></Khi>
        <div style={{ position: "absolute", left: 0, top: 0, zIndex: 5, opacity: muot(f, nv - 10, nv, 1, 0), transform: `translate(${1500 * bo}px, ${200 * bo}px) rotate(${40 * bo}deg)`, transformOrigin: "960px 500px" }}><Pop at={s(b, 3)} kieu="treo" style={{ left: 430, top: 250 }}><svg width={1060} height={560} viewBox="0 0 1060 560"><rect width={1060} height={560} rx={16} fill="#1D4ED8" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 80} 0 V560 M0 ${i * 60} H1060`} stroke="#fff" strokeWidth={2} opacity={0.16} />)}<g fill="none" stroke="#fff" strokeWidth={7}><rect x={410} y={220} width={240} height={120} rx={12} />{[[90, 60], [730, 60], [90, 390], [730, 390]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={240} height={110} rx={12} />)}<path d="M330 150 L420 226 M730 150 L640 226 M330 410 L420 336 M730 410 L640 336" /></g></svg></Pop></div>
        <Khi tu={nv - 22}>
          <Nguoi at={nv - 20} x={150} y={372} size={440} shirt={EMERALD} look="bun" mood="happy" />
          <Nguoi at={nv - 12} x={1330} y={372} size={440} shirt={AMBER} look="short" mood="happy" />
          <Khi den={fct}>{dem.map((m, i) => { const u = muot(f, m, m + 24, 0, 1); return f < m || u >= 1 ? null : <div key={i} style={{ position: "absolute", left: 0, top: 0, zIndex: 4, opacity: Math.min(1, u * 6, (1 - u) * 6), transform: `translate(${540 + 640 * u}px, ${560 - Math.sin(u * Math.PI) * 70}px)` }}><Thung size={180} c={[AMBER, SKY, ROSE, C.acc][i]} /></div>; })}
            <Pop at={nv + 8} kieu="roi" style={{ left: 800, top: 260 }}><svg width={320} height={170} viewBox="0 0 320 170"><rect width={320} height={170} rx={26} fill="#334155" /><rect y={130} width={320} height={40} rx={20} fill="#1C1008" opacity={0.25} />{[0, 1, 2].map((i) => <rect key={i} x={24 + i * 94} y={24} width={84} height={112} rx={12} fill="#fff" />)}</svg><div style={{ position: "absolute", left: 24, top: 26, display: "flex", gap: 10, ...chu(98) }}>{[0, 0, dem.reduce((a, m) => a + muot(f, m + 16, m + 22, 0, 1), 0)].map((v, i) => <div key={i} style={{ width: 84, height: 108, overflow: "hidden", position: "relative" }}><div style={{ transform: `translateY(${-v * 108}px)` }}>{[0, 1, 2, 3, 4].map((n) => <div key={n} style={{ height: 108, textAlign: "center" }}>{n}</div>)}</div></div>)}</div></Pop></Khi>
          <Pop at={fct} kieu="roi" style={{ left: 660, top: 300, zIndex: 5 }}><Khoi w={600} h={190} c={C.acc} size={120}>FACT</Khoi></Pop>
          {DIMS.map(([n, c], i) => <Pop key={n} at={con + i * 5} kieu="roi" style={{ left: 540 + (i % 2) * 430, top: 518 + Math.floor(i / 2) * 142, zIndex: 5 }}><Khoi w={410} h={124} c={c} size={62}>{n}</Khoi></Pop>)}
          <Ban x={110} y={806} w={1700} />
        </Khi>
      </Phase>
      <Phase from={s(b, 7)}>
        <OutroCard at={s(b, 7)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Bảng phẳng" },
  "02": { S: B02, tag: "Fact" },
  "03": { S: B03, tag: "Dimension" },
  "04": { S: B04, tag: "Star schema" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_FACTDIM = LV.total;
export const LongFactDim = LV.Video;
