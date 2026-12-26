import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note, Strike,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import TJ from "../../videos/data-catalog-tu-dien-du-lieu/timings.json";
import BJ from "../../videos/data-catalog-tu-dien-du-lieu/beats.json";
import { pha, ti, Moc } from "./mem";

/* BẢN DÀI "Data catalog: cuốn từ điển đang nằm trong đầu một người" (slug data-catalog-tu-dien-du-lieu). Kịch bản mới viết từ blog,
   CHƯA thu voice: timings ước lượng. Số minh hoạ: 8.400 - 5.100 = 3.300 tin thừa, thanh vẽ đúng tỷ lệ. Nguồn docs 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "data-catalog-tu-dien-du-lieu");
([["tám nghìn bốn trăm dòng", "8.400 dòng"], ["năm nghìn một trăm dòng", "5.100 dòng"], ["Ba nghìn ba trăm tin", "3.300 tin"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const MONO = "ui-monospace, Menlo, monospace";
const Ma: React.FC<{ children: React.ReactNode; size?: number; c?: string; bg?: string }> = ({ children, size = 40, c = C.accInk, bg = C.accSoft }) => <span style={{ display: "inline-block", font: `700 ${size}px ${MONO}`, color: c, background: bg, borderRadius: 14, padding: "8px 22px", whiteSpace: "nowrap" }}>{children}</span>;
/** cuốn từ điển mở ra được; open 0..1 */
const TuDien: React.FC<{ size?: number }> = ({ size = 420 }) => (
  <svg width={size} height={size * 0.92} viewBox="0 0 300 276">
    <path d="M40 34 Q40 14 62 14 H244 Q260 14 260 30 V232 H62 Q40 232 40 252 Z" fill={C.acc} /><path d="M40 252 Q40 232 62 232 H260 V262 H60 Q40 264 40 252Z" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth={3} /><path d="M60 242 H256 M58 252 H256" stroke="#D6D3D1" strokeWidth={3} />
    <path d="M64 14 V232" stroke="#5B21B6" strokeWidth={6} opacity={0.5} /><rect x={92} y={54} width={140} height={92} rx={12} fill="#fff" /><text x={162} y={96} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }} fill={C.ink}>Từ điển</text><text x={162} y={128} textAnchor="middle" style={{ font: `700 24px ${FONT}` }} fill={C.ink2}>dữ liệu</text>
    <path d="M206 232 V270 L218 258 L230 270 V232" fill={AMBER} />
  </svg>
);
const Bubble: React.FC<{ me?: boolean; children: React.ReactNode }> = ({ me, children }) => <div style={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start" }}><div style={{ background: me ? C.accSoft : "#F5F5F4", borderRadius: 28, padding: "20px 34px", font: `600 42px/1.3 ${FONT}`, maxWidth: 760 }}>{children}</div></div>;

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t7 = s(b, 7), hot = w(b, 1, "rev_amt");
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Pop at={0} style={{ left: 170, top: 240 }}><Person size={330} shirt="#44403C" tie look="short" mood="worried" /></Pop><Pop at={4} style={{ left: 150, top: 130 }}><div style={{ background: "#fff", border: `4px solid ${C.ink}`, borderRadius: 28, padding: "16px 30px", font: `800 44px ${DISPLAY}` }}>“Doanh thu, gấp!”</div></Pop>
        <Pop at={s(b, 1)} style={{ left: 640, top: 170 }}><Card style={{ padding: 0, overflow: "hidden", width: 640 }}>{[["ngay", "rev_amt", "status"], ["01/11", "412.000", "1"], ["01/11", "1.250.000", "7"], ["02/11", "89.000", "1"], ["02/11", "640.000", "3"]].map((r, i) => <div key={i} style={{ display: "flex", height: 92, borderTop: i ? `1px solid ${C.line}` : undefined, font: i ? `600 36px ${FONT}` : `700 34px ${MONO}`, color: i ? C.ink : C.ink2 }}>{r.map((v, k) => <span key={k} style={{ width: [180, 270, 190][k], display: "flex", alignItems: "center", paddingLeft: 28, boxSizing: "border-box", background: k === 1 && f >= hot ? "#FEF3C7" : undefined }}>{v}</span>)}</div>)}</Card></Pop>
        {["trừ giảm giá chưa?", "có thuế không?", "đơn hoàn tính sao?"].map((t, i) => <Pop key={t} at={s(b, 2 + i)} style={{ left: 1330, top: 220 + i * 140 }}><Tag color="#92400E" bg="#FEF3C7" size={44}>{t}</Tag></Pop>)}
        <Note left={640} top={700}>tình huống & số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Mid at={t5} top={120} size={54}><Swap at={t5} base={<>Cả công ty, <Acc>một người biết</Acc></>} steps={[[s(b, 6), <>Hôm nay <Acc c={C.bad}>nghỉ phép</Acc></>]]} /></Mid>
        <div style={{ position: "absolute", left: 210, top: 260, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "30px 60px" }}>{(["bob", "short", "long", "curly", "bun", "short", "bun", "glasses", "bob", "long"] as const).map((l, i) => { const him = i === 7, off = him && f >= s(b, 6) + 6; return <Pop key={i} at={t5 + i * 2} style={{ position: "relative", width: 240, height: 250 }}>{off ? <div style={{ width: 220, height: 220, borderRadius: 120, border: "6px dashed #A8A29E", display: "grid", placeItems: "center", font: `700 36px/1.2 ${FONT}`, color: C.bad, textAlign: "center" }}>nghỉ<br />phép</div> : <><Person size={230} shirt={him && f >= w(b, 5, "một") ? C.acc : "#D6D3D1"} look={l} mood={f >= s(b, 6) ? "worried" : "neutral"} />{him && <Pop at={w(b, 5, "một")} style={{ left: 180, top: -20 }}><Icon name="brain" size={90} color={C.acc} /></Pop>}</>}</Pop>; })}</div>
      </Phase>
      <Phase from={t7}>
        <Pop at={s(b, 8)} style={{ left: 300, top: 220 }}><TuDien size={500} /></Pop>
        <Pop at={t7} style={{ left: 930, top: 290, width: 860, font: `800 84px/1.2 ${DISPLAY}`, letterSpacing: "-.04em" }}><span style={{ color: C.ink3 }}>Không thiếu dữ liệu</span>{f >= s(b, 8) && <><br />Thiếu <Acc>cuốn từ điển</Acc></>}</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t7 = s(b, 7), t9 = s(b, 9), t10 = s(b, 10);
  const hide = lerp(f, w(b, 7, "vắng"), w(b, 7, "vắng") + 12, 0, 1);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Pop at={0} style={{ left: 460, top: 120, width: 1000 }}><Card style={{ padding: 40, height: 680, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 26 }}><div style={{ font: `600 32px ${FONT}`, color: C.ink3 }}>Nhóm chat công ty</div>
          <Pop at={s(b, 1)} style={{ position: "relative" }}><Bubble me><Ma size={36} bg="#fff">status = 7</Ma> là gì?</Bubble></Pop><Pop at={s(b, 2)} style={{ position: "relative" }}><Bubble>À, đơn huỷ một phần</Bubble></Pop><Pop at={s(b, 3)} style={{ position: "relative" }}><Bubble me>Ai đặt vậy?</Bubble></Pop><Pop at={s(b, 4)} style={{ position: "relative" }}><Bubble>Anh Minh, ba năm trước</Bubble></Pop></Card></Pop>
        <Note left={460} top={825}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Pop at={t5} style={{ left: 260, top: 250 }}><div style={{ width: 460, height: 460, background: "#fff", border: "5px dashed #D6D3D1", borderRadius: 30, display: "grid", placeItems: "center", font: `700 50px/1.4 ${FONT}`, color: C.ink3, textAlign: "center" }}>tài liệu<br />(trống)</div></Pop>
        <Pop at={s(b, 6)} style={{ left: 1130, top: 440 }}><Person size={400} shirt={C.acc} look="glasses" mood="neutral" /></Pop>
        {[["rev_amt", 940, 190], ["status = 7", 1330, 130], ["dim_cust_v2", 1470, 270]].map(([t, x, y], i) => <Pop key={t} at={s(b, 6) + 6 + i * 6} style={{ left: x as number, top: (y as number) + Math.sin((f + i * 20) / 16) * 6 }}><Ma size={42}>{t}</Ma></Pop>)}
        {[[1200, 330, 34], [1250, 390, 22]].map(([x, y, r], i) => <Pop key={i} at={s(b, 6) + 4} style={{ left: x, top: y }}><div style={{ width: r, height: r, borderRadius: 40, background: C.accSoft }} /></Pop>)}
        <Pop at={w(b, 6, "anh")} style={{ left: 1530, top: 640, font: `700 46px ${FONT}` }}>anh Minh</Pop>
      </Phase>
      <Phase from={t7} to={t9 - 2}>
        <Mid at={t7} top={120} size={54}><Swap at={t7} base={<>Mấy người vắng, thì <Acc>đứng lại?</Acc></>} steps={[[s(b, 8), <>Tiếng Anh gọi là <Acc>bus factor</Acc></>]]} /></Mid>
        <Pop at={t7} style={{ left: 460, top: 250, width: 1000 }}><div style={{ height: 96, borderRadius: 18, background: C.acc, color: "#fff", display: "grid", placeItems: "center", font: `800 46px ${DISPLAY}` }}>công ty đọc được số của mình</div></Pop>
        {(["bob", "short", "glasses", "bun"] as const).map((l, i) => <Pop key={l} at={t7 + 4 + i * 3} style={{ left: 480 + i * 252, top: 370 }}><div style={{ opacity: i === 1 || i === 3 ? 1 - hide * 0.85 : 1 }}><Person size={220} shirt={[ROSE, SKY, EMERALD, AMBER][i]} look={l} mood="neutral" /></div></Pop>)}
        <Pop at={w(b, 7, "vắng") + 10} style={{ left: 0, right: 0, top: 650, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={44}>vắng hai, vẫn còn đứng</Tag></Pop>
      </Phase>
      <Phase from={t9}>
        <Mid at={t9} top={120} size={54}>Còn <Acc>công ty mình?</Acc></Mid>
        <Pop at={t9} style={{ left: 460, top: 260, width: 1000 }}><div style={{ height: 96, borderRadius: 18, background: pha(f, t10, C.acc, C.bad), color: "#fff", display: "grid", placeItems: "center", font: `800 46px ${DISPLAY}`, transform: `rotate(${f >= t10 ? Math.sin((f - t10) / 7) * 1.6 : 0}deg)` }}>công ty đọc được số của mình</div></Pop>
        <Pop at={t10} style={{ left: 820, top: 390 }}><Person size={280} shirt={C.acc} look="glasses" mood="worried" /></Pop>
        <Pop at={w(b, 10, "một")} style={{ left: 1190, top: 430, font: `800 200px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.bad }}>= 1</Pop>
        <Pop at={w(b, 10, "ngồi")} style={{ left: 790, top: 640 }}><svg width={340} height={150} viewBox="0 0 340 150">{[0, 1, 2, 3, 4].map((i) => { const h = 86 + Math.sin(f / 4 + i * 1.7) * 18 + (i % 2) * 18, x = 40 + i * 65; return <g key={i}><path d={`M${x - 36} 150 Q${x - 40} ${150 - h * 0.55} ${x} ${150 - h} Q${x + 40} ${150 - h * 0.55} ${x + 36} 150Z`} fill="#FB923C" /><path d={`M${x - 18} 150 Q${x - 20} ${150 - h * 0.3} ${x} ${150 - h * 0.6} Q${x + 20} ${150 - h * 0.3} ${x + 18} 150Z`} fill="#FDE68A" /></g>; })}</svg></Pop>
        <Pop at={s(b, 11)} style={{ left: 1190, top: 680 }}><Tag color="#92400E" bg="#FEF3C7" size={42}>chỉ là chưa thấy nóng</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t2 = s(b, 2);
  const R: [string, string, "doc" | "hand" | "spool" | "stopwatch" | "ear", string][] = [
    ["Nghĩa là gì?", "tiền hàng, đã trừ giảm giá và đơn hoàn, chưa gồm thuế", "doc", SKY], ["Ai giữ?", "chị Thu, kế toán", "hand", ROSE],
    ["Lấy từ đâu?", "bảng đơn → bỏ đơn hoàn → cộng theo ngày", "spool", EMERALD], ["Tin được không?", "cập nhật 6 giờ mỗi sáng", "stopwatch", AMBER], ["Ai đang xài?", "mười báo cáo đang dùng", "ear", C.acc]];
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 330, top: 230 }}><TuDien size={460} /></Pop><Pop at={w(b, 0, "data")} style={{ left: 900, top: 290, font: `800 130px/1.1 ${DISPLAY}`, letterSpacing: "-.05em" }}>data<br /><Acc>catalog</Acc></Pop><Pop at={s(b, 1)} style={{ left: 905, top: 610 }}><Tag size={44}>mỗi cột một tấm thẻ, năm câu</Tag></Pop></Phase>
      <Phase from={t2}>
        <Pop at={t2} style={{ left: 260, top: 100, width: 1400 }}><Card style={{ padding: 0, height: 740, boxSizing: "border-box", overflow: "hidden" }}><div style={{ height: 110, background: C.accSoft, display: "flex", alignItems: "center", gap: 26, padding: "0 44px" }}><span style={{ font: `800 48px ${MONO}`, color: C.accInk }}>rev_amt</span><span style={{ font: `600 34px ${FONT}`, color: C.ink3 }}>bảng đơn hàng</span></div>
          {R.map(([q, a, ic, c], i) => { const at = s(b, 2 + i * 2), now = f >= at && (i === 4 || f < s(b, 4 + i * 2)); return <Pop key={q} at={at} style={{ position: "relative", height: 122, display: "flex", alignItems: "center", gap: 30, padding: "0 44px", borderTop: `1px solid ${C.line}`, background: now ? "#FAFAF9" : undefined }}><Icon name={ic} size={78} color={c} /><span style={{ width: 340, font: `800 42px ${DISPLAY}`, letterSpacing: "-.02em" }}>{q}</span><Pop at={s(b, 3 + i * 2)} style={{ position: "relative", font: `600 36px/1.25 ${FONT}`, color: C.ink2, width: 820 }}>{a}</Pop></Pop>; })}</Card></Pop>
        <Note left={260} top={855}>ví dụ minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t7 = s(b, 7), t8 = s(b, 8), K = 0.13, x0 = 560;
  const old = lerp(f, w(b, 3, "8.400"), w(b, 3, "8.400") + 16, 0, 1), nw = lerp(f, w(b, 4, "5.100"), w(b, 4, "5.100") + 16, 0, 1);
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 380, top: 240 }}><Person size={460} shirt={SKY} look="bob" mood={f >= s(b, 1) ? "worried" : "neutral"} /></Pop><Pop at={s(b, 1)} style={{ left: 960, top: 340, font: `800 130px ${DISPLAY}`, letterSpacing: "-.04em" }}>thì mình <Acc c={C.bad}>đoán</Acc></Pop></Phase>
      <Phase from={t2} to={t7 - 2}>
        <Mid at={t2} top={110} size={52}><Swap at={t2} base={<>Hai bảng khách, <Acc>bảng nào?</Acc></>} steps={[[s(b, 6), <>Thừa <Acc c={C.bad}>3.300 tin</Acc></>]]} /></Mid>
        {([["dim_cust", "bảng cũ", 8400, old, "#A8A29E", s(b, 3)], ["dim_cust_v2", "đã gộp người trùng số", 5100, nw, EMERALD, s(b, 4)]] as [string, string, number, number, string, number][]).map(([m, t, n, g, c, at], i) => <React.Fragment key={m}><Pop at={at} style={{ left: 170, top: 250 + i * 210, width: 370 }}><div style={{ font: `800 40px ${MONO}` }}>{m}</div><div style={{ font: `600 32px ${FONT}`, color: C.ink3, marginTop: 8 }}>{t}</div></Pop><div style={{ position: "absolute", left: x0, top: 240 + i * 210, width: n * K * g, height: 110, borderRadius: 16, background: c, outline: i === 0 && f >= w(b, 5, "bảng") ? `7px solid ${C.bad}` : undefined, outlineOffset: 5 }} /><Pop at={at + 14} style={{ left: x0 + 30, top: 240 + i * 210, font: `800 56px/110px ${DISPLAY}`, color: "#fff" }}>{i ? "5.100" : "8.400"}</Pop></React.Fragment>)}
        <Moc tu={s(b, 6)}><div style={{ position: "absolute", left: x0 + 5100 * K, top: 240, width: 3300 * K * lerp(f, s(b, 6), s(b, 6) + 14, 0, 1), height: 110, background: C.bad, borderRadius: "0 16px 16px 0", display: "grid", placeItems: "center", font: `800 50px ${DISPLAY}`, color: "#fff", overflow: "hidden", whiteSpace: "nowrap" }}>3.300 thừa</div></Moc>
        <Pop at={w(b, 5, "rồi")} style={{ left: x0, top: 650, display: "flex", alignItems: "center", gap: 30 }}><div style={{ background: C.acc, color: "#fff", borderRadius: 24, padding: "24px 50px", font: `700 44px ${FONT}` }}>Gửi khuyến mãi</div></Pop>
        <Note left={x0} top={800}>số minh hoạ · thanh vẽ đúng tỷ lệ</Note>
      </Phase>
      <Phase from={t7} to={t8 - 2}>
        <Pop at={t7} style={{ left: 420, top: 270 }}><Person size={420} shirt={ROSE} look="long" mood="worried" /></Pop>{[0, 1, 2].map((i) => <Pop key={i} at={t7 + i * 9} style={{ left: 960 + i * 24, top: 200 + i * 180, width: 640 }}><div style={{ background: "#fff", border: `2px solid ${C.line}`, borderRadius: 28, padding: "24px 36px", boxShadow: "0 14px 34px rgba(0,0,0,.08)" }}><div style={{ font: `600 28px ${FONT}`, color: C.ink3 }}>Tin nhắn từ shop</div><div style={{ font: `700 42px ${FONT}`, marginTop: 6 }}>Tặng chị mã giảm 10%</div></div></Pop>)}
      </Phase>
      <Phase from={t8}>
        <Pop at={t8} style={{ left: 330, top: 210, width: 760 }}><Card style={{ padding: 0, overflow: "hidden" }}><div style={{ font: `800 46px/110px ${MONO}`, padding: "0 40px", background: "#F5F5F4" }}>dim_cust</div>{[0, 1, 2, 3].map((i) => <div key={i} style={{ height: 100, borderTop: `1px solid ${C.line}`, display: "flex", gap: 34, alignItems: "center", padding: "0 40px" }}>{[200, 260, 130].map((q, k) => <span key={k} style={{ width: q, height: 24, borderRadius: 12, background: "#E7E5E4" }} />)}</div>)}</Card></Pop>
        <Pop at={w(b, 9, "bảng")} style={{ left: 960, top: 300 }}><div style={{ width: 580, background: "#FEF08A", padding: "50px 46px", boxSizing: "border-box", transform: "rotate(3deg)", boxShadow: "0 18px 40px rgba(0,0,0,.16)", font: `800 62px/1.3 ${DISPLAY}`, letterSpacing: "-.02em" }}>Bảng này cũ.<br />Xài <span style={{ font: `800 50px ${MONO}`, color: C.accInk }}>dim_cust_v2</span></div></Pop>
        <Pop at={w(b, 9, "một")} style={{ left: 330, top: 760 }}><Tag size={44}>chỉ thiếu một dòng ghi chú</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const CO = [340, 640, 260, 260];
const SheetT: React.FC<{ rows: React.ReactNode[][]; ats: number[]; heads: number[]; hotCol?: number; hot?: number }> = ({ rows, ats, heads, hotCol, hot = 1e9 }) => {
  const f = useCurrentFrame();
  return <Card style={{ padding: 0, width: 1500, overflow: "hidden", position: "relative" }}>{hotCol !== undefined && <Moc tu={hot}><div style={{ position: "absolute", left: CO.slice(0, hotCol).reduce((a, q) => a + q, 0), width: CO[hotCol], top: 0, bottom: 0, background: C.accSoft }} /></Moc>}<div style={{ display: "flex", height: 84, background: "#ECFDF5" }}>{["tên", "nghĩa", "ai giữ", "sửa lần cuối"].map((h, k) => <Pop key={h} at={heads[k]} style={{ position: "relative", width: CO[k], paddingLeft: 30, boxSizing: "border-box", font: `800 36px/84px ${FONT}`, color: "#047857" }}>{h}</Pop>)}</div>{rows.map((r, i) => <Pop key={i} at={ats[i]} style={{ position: "relative", display: "flex", height: 100, borderTop: `1px solid ${C.line}`, alignItems: "center" }}>{r.map((v, k) => <span key={k} style={{ width: CO[k], paddingLeft: 30, boxSizing: "border-box", font: `${k ? 600 : 700} 34px/1.2 ${FONT}`, whiteSpace: "nowrap" }}>{v}</span>)}</Pop>)}</Card>;
};
const RW: React.ReactNode[][] = [["Doanh thu", "tiền hàng, trừ giảm giá và hoàn", "chị Thu", "03/11"], ["Khách mới", "mua lần đầu trong tháng", "anh Bảo", "03/11"], ["Đơn huỷ", "huỷ trước khi giao", "chị Mai", "04/11"]];
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t6 = s(b, 6);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Mid at={0} top={115} size={54}><Swap at={0} base={<Strike at={14}>mua phần mềm</Strike>} steps={[[s(b, 1), <>Mở <Acc>một cái sheet</Acc></>]]} /></Mid>
        <Pop at={s(b, 1)} style={{ left: 210, top: 240 }}><SheetT rows={RW} ats={[0, 1, 2].map((i) => w(b, 1, "tên") + 8 + i * 6)} heads={[w(b, 1, "tên"), w(b, 1, "nghĩa"), w(b, 1, "ai"), w(b, 1, "sửa")]} /></Pop>
        <Note left={210} top={660}>ví dụ minh hoạ</Note>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Mid at={t2} top={115} size={54}><Swap at={t2} base={<>Đừng ghi <Acc c={C.bad}>hết mấy trăm cột</Acc></>} steps={[[s(b, 3), <>Ghi <Acc>mười con số</Acc> hay bị hỏi</>]]} /></Mid>
        <div style={{ position: "absolute", left: 300, top: 240, width: 1320, display: "grid", gridTemplateColumns: "repeat(24,1fr)", gap: 12 }}>{Array.from({ length: 240 }, (_, i) => { const k = (i * 53) % 240 < 10, on = k && f >= s(b, 3) + ((i * 53) % 240) * 2; return <span key={i} style={{ height: 42, borderRadius: 9, background: on ? C.acc : f >= s(b, 3) ? "#EFEDEB" : "#D6D3D1", opacity: 0 + (1 - 0) * ti(f, t2 + (i % 24) * 0.6), transform: on ? "scale(1.18)" : undefined }} />; })}</div>
        <Note left={300} top={800}>mỗi ô một cột dữ liệu · minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Mid at={t4} top={115} size={54}>Mẹo: <Acc>trả lời xong, chép luôn</Acc></Mid>
        <Pop at={s(b, 5)} style={{ left: 210, top: 230, width: 1500, display: "flex", flexDirection: "column", gap: 24 }}><Bubble><Ma size={34}>rev_net</Ma> là gì vậy anh?</Bubble><Pop at={w(b, 5, "trả")} style={{ position: "relative" }}><Bubble me>Doanh thu trừ phí sàn đó em</Bubble></Pop></Pop>
        <Pop at={w(b, 5, "chép")} style={{ left: 1400, top: 465 }}><svg width={70} height={90}><path d="M35 6 V74 M12 52 L35 78 L58 52" fill="none" stroke={C.acc} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
        <Pop at={w(b, 5, "chép")} style={{ left: 210, top: 575 }}><SheetT rows={[[<Ma key="m" size={34}>rev_net</Ma>, "doanh thu trừ phí sàn", "anh Minh", "hôm nay"]]} ats={[w(b, 5, "chép") + 8]} heads={[0, 0, 0, 0]} /></Pop>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={115} size={54}><Swap at={t6} base={<>Viết thì dễ</>} steps={[[s(b, 8), <>Mỗi dòng, <Acc>tên một người</Acc></>], [s(b, 7), <>Ba tháng sau: <Acc c={C.bad}>nghĩa đổi, sheet chưa</Acc></>]]} /></Mid>
        <Pop at={t6} style={{ left: 210, top: 240 }}><SheetT rows={RW} ats={[t6, t6 + 2, t6 + 4]} heads={[0, 0, 0, 0]} hotCol={2} hot={s(b, 8)} /></Pop>
        <Pop at={w(b, 7, "nghĩa")} style={{ left: 540, top: 680, display: "flex", gap: 24, alignItems: "center", font: `700 42px ${FONT}` }}><Tag color={C.bad} bg="#FEF2F2" size={38}>ngoài đời</Tag>doanh thu nay trừ thêm phí sàn</Pop>
        <Pop at={w(b, 7, "sheet")} style={{ left: 1476, top: 166 }}><Tag color={C.bad} bg="#FEF2F2" size={34}>vẫn 03/11</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const O: React.FC<{ t: string; children: React.ReactNode; h?: number }> = ({ t, children, h = 92 }) => <div style={{ marginBottom: 26 }}><div style={{ font: `600 32px ${FONT}`, color: C.ink3, marginBottom: 10 }}>{t}</div><div style={{ minHeight: h, boxSizing: "border-box", border: `2px solid ${C.line}`, borderRadius: 18, padding: "14px 26px", display: "flex", alignItems: "center", gap: 16, font: `600 40px ${FONT}` }}>{children}</div></div>;
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t5 = s(b, 5), t7 = s(b, 7), full = "Tiền hàng, đã trừ giảm giá";
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={0} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Metrics"><div style={{ padding: 44, height: 560, boxSizing: "border-box" }}>
          <O t="Tên chỉ số">Doanh thu</O>
          <Pop at={w(b, 1, "mô")} style={{ position: "relative" }}><O t="Mô tả">{full.slice(0, Math.max(0, Math.floor((f - w(b, 2, "tiền")) * 0.7)))}</O></Pop>
          <Pop at={w(b, 1, "tên")} style={{ position: "relative" }}><O t="Tên gọi khác">{([["doanh số", w(b, 3, "doanh")], ["tiền bán hàng", w(b, 3, "tiền")]] as [string, number][]).map(([t, at]) => <Pop key={t} at={at} style={{ position: "relative" }}><Tag size={36}>{t}</Tag></Pop>)}</O></Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={755}>màn hình minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t5 - 2}>
        <Pop at={t4} style={{ left: 330, top: 110, width: 1260 }}><AppWindow title="Chat"><div style={{ padding: 44, height: 560, boxSizing: "border-box" }}>
          <Pop at={t4} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh số tháng 11 bao nhiêu?</UserBubble></Pop>
          <Pop at={w(b, 4, "trợ")} style={{ position: "relative", marginTop: 40, font: `800 110px/1 ${DISPLAY}`, letterSpacing: "-.04em" }}>412 triệu</Pop>
          <Pop at={w(b, 4, "đọc")} style={{ position: "relative", marginTop: 40, background: C.accSoft, borderRadius: 20, padding: "26px 34px", font: `600 40px/1.35 ${FONT}`, color: C.accInk }}><b>Doanh thu</b> = tiền hàng, đã trừ giảm giá</Pop>
        </div></AppWindow></Pop>
        <Note left={330} top={755}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t5} to={t7 - 2}>
        <Mid at={t5} top={120} size={54}>Bài phỏng vấn <Acc>ba vòng</Acc></Mid>
        {([["1", "Ai đọc, theo kỳ nào"], ["2", "Chỉ số nào quan trọng"], ["3", "Cột nào hay nhầm"]] as [string, string][]).map(([n, t], i) => <Pop key={n} at={w(b, 5, "phỏng") + i * 7} style={{ left: 210 + i * 510, top: 250, width: 480 }}><Card style={{ padding: 36, height: 300, boxSizing: "border-box" }}><div style={{ font: `800 90px/1 ${DISPLAY}`, color: C.acc }}>{n}</div><div style={{ font: `700 42px/1.25 ${FONT}`, marginTop: 24 }}>{t}</div></Card></Pop>)}
        {([["nó hỏi", w(b, 6, "nó"), "#F5F5F4", C.ink], ["bạn trả lời", w(b, 6, "bạn"), "#F5F5F4", C.ink], ["người phụ trách duyệt", w(b, 6, "người"), "#FEF3C7", "#92400E"], ["áp dụng", w(b, 6, "áp"), "#ECFDF5", "#047857"]] as [string, number, string, string][]).map(([t, at, bg, c], i) => <Pop key={t} at={at} style={{ left: [210, 520, 910, 1500][i], top: 610 }}><Tag color={c} bg={bg} size={44}>{t}</Tag></Pop>)}
        {[[435, 1], [825, 2], [1434, 3]].map(([x, i]) => <Pop key={i} at={w(b, 6, ["", "bạn", "người", "áp"][i])} style={{ left: x, top: 608, font: `700 50px ${FONT}`, color: C.ink3 }}>→</Pop>)}
      </Phase>
      <Phase from={t7}><Pop at={t7} style={{ left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 40 }}><Person size={320} shirt={ROSE} look="bun" mood="neutral" /><Person size={320} shirt={C.acc} look="glasses" mood="happy" /><Person size={320} shirt={EMERALD} look="short" mood="neutral" /></Pop><Pop at={w(b, 7, "người")} style={{ left: 0, right: 0, top: 580, textAlign: "center", font: `800 80px ${DISPLAY}`, letterSpacing: "-.04em" }}>Nghĩa đúng, từ <Acc>người trong công ty</Acc></Pop></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), line = "tiền hàng, trừ giảm giá và hoàn";
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 300, top: 260 }}><div style={{ opacity: 1 - 0.8 * lerp(f, w(b, 1, "nghỉ"), w(b, 1, "nghỉ") + 14, 0, 1) }}><Person size={460} shirt={C.acc} look="glasses" mood="neutral" /></div></Pop><Pop at={s(b, 1)} style={{ left: 900, top: 280, width: 880, font: `800 82px/1.2 ${DISPLAY}`, letterSpacing: "-.04em" }}>Người rành nhất nghỉ ngày mai{f >= w(b, 1, "mình") && <>, <Acc>mình còn đọc được số không?</Acc></>}</Pop></Phase>
      <Phase from={t2} to={t4 - 2}><Mid at={s(b, 3)} top={150} size={60}>Viết <Acc>dòng đầu tiên</Acc></Mid><Pop at={t2} style={{ left: 210, top: 300 }}><SheetT rows={[["Doanh thu", line.slice(0, Math.max(0, Math.floor((f - s(b, 3)) * 1.1))), "", ""], ["", "", "", ""], ["", "", "", ""]]} ats={[t2, t2, t2]} heads={[0, 0, 0, 0]} /></Pop></Phase>
      <Phase from={t4}><OutroCard at={t4} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Trong đầu một người" },
  "02": { S: B02, tag: "Năm câu" },
  "03": { S: B03, tag: "Đoán nhầm bảng" },
  "04": { S: B04, tag: "Bắt đầu nhỏ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_TUDIEN = LV.total;
export const LongTuDien = LV.Video;
