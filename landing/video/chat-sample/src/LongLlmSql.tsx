import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import {
  SKY, EMERALD, AMBER, ROSE, SLATE, Phase, Pop, Title, Acc, Tag, Swap, Strike, Arrow, Note, muot, swing, nay,
  loadSlug, makeLongVideo, AppWindow, ProductLogo, OutroCard, Est, SceneMap,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Bang, Bong, Coi, Cot, Dat, Dau, Dem, KeKho, Lup, May, Nguoi, Thung, Xu } from "./vat";
import { Khi, Tan, ti } from "./mem";
import TJ from "../../videos/llm-bia-sql/timings.json";
import BJ from "../../videos/llm-bia-sql/beats.json";
import EST05b from "./est/llm-bia-sql-05b.json";

/* BẢN DÀI "LLM bịa SQL" (slug llm-bia-sql), dựng theo voice thật.
   Kiến thức 00–05 mang dấu kênh; AI ở phần kiến thức là "AI chung chung", không mang tên sản phẩm.
   Hình: cái cột nhà không có thật, vòng quay đoán chữ, cậu nhân viên trong kho chỉ có kệ B1–B5.
   Sản phẩm ở beat 05b (lời mới, chưa thu voice) + outro. Ngân hàng giấu tên (NDA). Số 2,0/1,7 tỷ (lệch 15%) minh hoạ.
   Claim 05b: vi/ai-chat/README.md (SQL dựa trên Data Model, nút Xem SQL), vi/studio/relations.md, vi/studio/metrics.md. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "llm-bia-sql", [{ est: EST05b as Est, after: "05" }]);
const MONO = "'DejaVu Sans Mono', monospace";

const Code: React.FC<{ lines: React.ReactNode[]; size?: number }> = ({ lines, size = 28 }) => (
  <div style={{ background: "#1C1917", color: "#E7E5E4", borderRadius: 12, padding: "20px 26px", font: `500 ${size}px/1.6 ${MONO}` }}>
    {lines.map((l, i) => <div key={i}>{l}</div>)}
  </div>
);
const K: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: "#C4B5FD" }}>{children}</span>;

/* ---------- đồ trong kho ---------- */
const chu = (size: number, c: string = C.ink, dam = 800): React.CSSProperties => ({ font: `${dam} ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: c, whiteSpace: "nowrap" });
const O: React.FC<{ x: number; y: number; z?: number; children: React.ReactNode; t?: string; goc?: string; o?: number }> = ({ x, y, z, children, t = "", goc, o }) => <div style={{ position: "absolute", left: 0, top: 0, zIndex: z, opacity: o, transform: `translate(${x}px, ${y}px) ${t}`, transformOrigin: goc }}>{children}</div>;
const Dung: React.FC<{ size?: number; sai?: boolean }> = ({ size = 92, sai }) => <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}><circle cx={50} cy={50} r={46} fill={sai ? C.bad : EMERALD} stroke="#fff" strokeWidth={7} /><path d={sai ? "M34 34 L66 66 M66 34 L34 66" : "M28 52 L44 68 L73 35"} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;
/** đổi vẻ mặt/trạng thái mềm: lớp mới hiện dần đè lên lớp cũ. moc xếp theo thời gian, mốc đầu là trạng thái gốc */
function Lop<T>({ moc, ve }: { moc: [number, T][]; ve: (x: T) => React.ReactNode }) {
  const f = useCurrentFrame(), day = moc.reduce((a, [t], i) => (i && f >= t + 9 ? i : a), 0);
  return <div style={{ display: "grid" }}>{moc.map(([t, x], i) => i < day || (i > day && f < t) ? null : <div key={i} style={{ gridArea: "1 / 1", opacity: i === day ? 1 : muot(f, t, t + 9, 0, 1) }}>{ve(x)}</div>)}</div>;
}
type Vui = "ok" | "sad" | "blank";
type Mat = React.ComponentProps<typeof Person>["mood"];
/** cây cột nhà; ma = 0..1 lộ ra là cột vẽ, chỉ còn nét đứt */
const Tru: React.FC<{ h?: number; ten: React.ReactNode; ma?: number; c?: string }> = ({ h = 400, ten, ma = 0, c = "#D6CBB8" }) => <div style={{ position: "relative", width: 190, height: h }}>
  <svg width={190} height={h} style={{ position: "absolute", opacity: 1 - ma }}><rect x={6} y={0} width={178} height={34} rx={6} fill={c} /><rect x={24} y={34} width={142} height={h - 70} fill={c} /><path d={`M54 34 V${h - 36} M84 34 V${h - 36} M114 34 V${h - 36}`} stroke="#1C1008" strokeWidth={8} opacity={0.09} /><rect x={134} y={34} width={32} height={h - 70} fill="#1C1008" opacity={0.12} /><rect x={6} y={h - 36} width={178} height={36} rx={6} fill={c} /><path d="M6 6 a6 6 0 0 1 6 -6 h166 a6 6 0 0 1 6 6 v4 H6Z" fill="#fff" opacity={0.5} /><path d={`M6 ${h - 12} h178 v6 a6 6 0 0 1 -6 6 H12 a6 6 0 0 1 -6 -6Z`} fill="#1C1008" opacity={0.12} /></svg>
  <svg width={190} height={h} style={{ position: "absolute", opacity: ma }}><path d={`M8 4 H182 V34 H164 V${h - 36} H182 V${h - 4} H8 V${h - 36} H26 V34 H8Z`} fill="#FEF2F2" stroke={C.bad} strokeWidth={6} strokeDasharray="18 14" strokeLinejoin="round" /></svg>
  <div style={{ position: "absolute", left: -8, right: -8, top: h * 0.36, display: "grid", placeItems: "center" }}><div style={{ background: "#FFFDF6", borderRadius: 10, padding: "8px 12px", textAlign: "center", ...chu(38, ma > 0.5 ? C.bad : C.ink), lineHeight: 1.1, boxShadow: "0 3px 0 rgba(28,16,8,.12)" }}>{ten}</div></div></div>;
/** kệ kho một cột, biển tên trên đầu */
const Ke1: React.FC<{ ten: string; hang?: number; o?: number; cao?: number; mau?: number; bien?: string }> = ({ ten, hang = 3, o = 176, cao = 136, mau = 0, bien = C.acc }) => <div style={{ position: "relative", width: o + 24 }}><div style={{ position: "absolute", left: (o + 24) / 2 - 58, top: -66, width: 116, height: 62, borderRadius: 12, background: bien, display: "grid", placeItems: "center", ...chu(50, "#fff") }}>{ten}</div><KeKho cot={1} hang={hang} o={o} cao={cao} co={(i) => <Thung size={((i + mau) % 3) * 12 + 104} c={["#D9A066", "#C98F55", "#E0B27E"][(i + mau) % 3]} />} /></div>;
const NHO = "#334155";
/** cậu nhân viên mới; x thay đổi theo thời gian thì nhún theo bước */
const Cau: React.FC<{ size?: number; mood?: Mat }> = ({ size = 330, mood = "happy" }) => <Person size={size} tie look="short" mood={mood} shirt={NHO} />;

/* ---------- 00. Câu SQL đẹp, dựa vào một cây cột không có thật ---------- */
const B00: React.FC = () => {
  const b = "00", f = useCurrentFrame(), lo = w(b, 4, "không"), ma = ti(f, lo, 12), sap = f < lo + 6 ? 0 : 7 * Math.min(1.1, swing(f, lo + 6, 8, 90));
  const COT0 = [<>mã<br />khách</>, <>tên</>, <>hạng</>, <>ngày<br />tạo</>, <>giá trị<br />vòng đời</>];
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Dat y={820} x={110} w={1700} h={10} />
        <Pop at={0} kieu="moc" style={{ left: 120, top: 450 }}><Person size={372} shirt={SKY} look="bob" /></Pop>
        <Bong at={s(b, 1)} x={130} y={150} w={620} size={58}>Giá trị vòng đời của khách VIP là bao nhiêu?</Bong>
        <Pop at={3} kieu="moc" style={{ left: 1390, top: 412 }}><May size={436} /></Pop>
        <Pop at={s(b, 2, 0.6)} kieu="cuon" style={{ left: 560, top: 440, zIndex: 3 }}><Code size={40} lines={[<><K>SELECT</K> AVG(</>, <>{"\u00a0\u00a0"}lifetime_value)</>, <><K>FROM</K> customers</>, <><K>WHERE</K> tier = <span style={{ color: "#86EFAC" }}>'VIP'</span>;</>]} /></Pop>
        {["gọn", "thụt", "đúng"].map((k, i) => <Pop key={k} at={w(b, 2, k)} style={{ left: 880 + i * 250, top: 190, display: "flex", alignItems: "center", gap: 12, ...chu(50, C.ok) }}><Dung size={62} />{["gọn", "đều lề", "đúng cú pháp"][i]}</Pop>)}
      </Phase>
      <Phase from={s(b, 3)}>
        <Khi den={s(b, 5) - 1}><Title at={s(b, 3)} top={118} size={80}><Swap at={s(b, 3)} base={<>Chỉ có một vấn đề nhỏ…</>} steps={[[lo, <><Acc c={C.bad}>Cột này</Acc> không hề tồn tại</>]]} /></Title></Khi>
        <Khi tu={s(b, 5)}><Title at={s(b, 5)} top={118} size={88}>AI vừa <Acc c={C.bad}>bịa ra một cái cột</Acc></Title></Khi>
        <Dat y={820} x={110} w={1700} h={10} />
        <Pop at={s(b, 3)} kieu="moc" style={{ left: 120, top: 420 }}><May size={430} /></Pop>
        <O x={610} y={266} t={`rotate(${sap}deg)`} goc="75% 100%" z={2}><Pop at={s(b, 3) + 26} kieu="roi" style={{ left: 0, top: 0 }}><div style={{ width: 1200, height: 122, background: C.acc, borderRadius: "60px 60px 10px 10px", boxShadow: "inset 0 14px 0 rgba(255,255,255,.22), inset 0 -16px 0 rgba(28,16,8,.15)", display: "grid", placeItems: "center", ...chu(66, "#fff") }}>bảng khách hàng</div></Pop></O>
        {COT0.map((t, i) => <Pop key={i} at={s(b, 3) + 6 + i * 4} kieu="moc" style={{ left: 640 + i * 236, top: 392 }}><Tru h={430} ten={t} ma={i === 4 ? ma : 0} /></Pop>)}
        <Khi tu={s(b, 6)} den={s(b, 7) - 1}><Bong at={s(b, 6)} x={150} y={272} size={56}>Chuẩn rồi ạ!</Bong></Khi>
        <Khi tu={s(b, 7)}><Bong at={s(b, 7)} x={120} y={278} size={50} c={SLATE}><Strike at={w(b, 7, "không", ) + 14}>Tôi không chắc</Strike></Bong></Khi>
      </Phase>
    </>
  );
};

/* ---------- 01. Vòng quay đoán chữ ---------- */
const LAT = [["lifetime_value", 62, C.acc], ["ltv", 21, SKY], ["clv", 9, EMERALD], ["total_spend", 5, AMBER], ["khác", 3, "#A8A29E"]] as const;
const Quay: React.FC<{ size: number; goc: number }> = ({ size, goc }) => { let a = -90; return <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible", display: "block" }}><circle cx={100} cy={100} r={100} fill="#44403C" /><g transform={`rotate(${goc} 100 100)`}>{LAT.map(([t, p, c]) => { const a0 = (a * Math.PI) / 180; a += p * 3.6; const a1 = (a * Math.PI) / 180; return <path key={t} d={`M100 100 L${100 + 93 * Math.cos(a0)} ${100 + 93 * Math.sin(a0)} A93 93 0 ${p > 50 ? 1 : 0} 1 ${100 + 93 * Math.cos(a1)} ${100 + 93 * Math.sin(a1)}Z`} fill={c} stroke="#fff" strokeWidth={1.6} />; })}</g><path d="M100 7 A93 93 0 0 1 193 100 A93 93 0 0 1 100 193 A110 110 0 0 0 100 7Z" fill="#1C1008" opacity={0.09} /><circle cx={100} cy={100} r={17} fill="#FFFDF6" /><circle cx={100} cy={100} r={8} fill="#44403C" /></svg>; };
const B01: React.FC = () => {
  const b = "01", f = useCurrentFrame(), doi = muot(f, w(b, 1, "đổi") - 4, w(b, 1, "đổi") + 26, 0, 1), q0 = s(b, 4) + 4, q1 = w(b, 4, "hợp") + 24;
  const g = f < q0 ? 0 : (() => { const k = Math.min(1, (f - q0) / (q1 - q0)); return (1 - Math.pow(1 - k, 2.4)) * (360 * 3 - 96); })();
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title top={122} size={84}><Swap at={0} base="Phản xạ đầu tiên" steps={[[s(b, 1), <>“Đổi con <Acc>xịn hơn</Acc> là xong”</>]]} /></Title>
        <Dat y={808} x={110} w={1700} h={10} />
        <Nguoi at={0} x={130} y={428} size={384} shirt={SKY} look="bob" mood="worried" />
        <O x={760 + doi * 1250} y={430}><Pop at={3} kieu="moc" style={{ left: 0, top: 0 }}><May size={404} mood="sad" c="#A8A29E" /></Pop></O>
        <O x={-700 + doi * 1500} y={222} o={muot(doi, 0, 0.2, 0, 1)}><May size={628} big /></O>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Title at={s(b, 2)} top={122} size={84}><Swap at={s(b, 2)} base="Không phải lỗi vặt" steps={[[w(b, 2, "bản"), <>Đó là <Acc>bản chất</Acc> của mọi LLM</>]]} /></Title>
        <Dat y={808} x={110} w={1700} h={10} />
        {[[150, 400, "#A8A29E"], [690, 540, C.acc], [1370, 400, EMERALD]].map(([x, sz, c], i) => <Pop key={i} at={s(b, 2) + i * 5} kieu="moc" style={{ left: x as number, top: 812 - (sz as number) * 0.93 }}><div style={{ position: "relative" }}><May size={sz as number} c={c as string} mood="ok" /><div style={{ position: "absolute", left: (sz as number) * 0.22, top: (sz as number) * 0.28, width: (sz as number) * 0.56, height: (sz as number) * 0.38, borderRadius: 30, background: "#1C1917", display: "grid", placeItems: "center", opacity: ti(f, w(b, 2, "bản") + i * 5, 12) }}><Quay size={(sz as number) * 0.35} goc={f * 5} /></div></div></Pop>)}
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Khi den={s(b, 4) + 2}>
          <Title at={s(b, 3)} top={122} size={84}>LLM <Acc c={C.bad}>không tra</Acc> database của bạn</Title>
          <Dat y={808} x={110} w={1700} h={10} />
          <Pop at={s(b, 3)} kieu="moc" style={{ left: 210, top: 330 }}><May size={514} /></Pop>
          <Pop at={s(b, 3) + 4} kieu="moc" style={{ left: 1230, top: 310 }}><Icon name="db" size={520} /></Pop>
          <Pop at={w(b, 3, "không")} kieu="quet" style={{ left: 760, top: 560, width: 440 }}><svg width={440} height={90}><path d="M6 45 H434" stroke={SLATE} strokeWidth={14} strokeDasharray="30 22" strokeLinecap="round" /></svg></Pop><Pop at={w(b, 3, "tra")} style={{ left: 895, top: 520 }}><Dung size={170} sai /></Pop>
        </Khi>
        <Khi tu={s(b, 4)}>
          <Pop at={s(b, 4)} kieu="roi" style={{ left: 200, top: 160 }}><Quay size={650} goc={g} /></Pop>
          <Pop at={s(b, 4) + 8} kieu="roi" style={{ left: 480, top: 112, zIndex: 3 }}><svg width={90} height={96}><path d="M8 6 H82 L45 90Z" fill={C.bad} /><path d="M56 6 H82 L45 90Z" fill="#1C1008" opacity={0.15} /></svg></Pop>
          <Pop at={s(b, 4) + 6} style={{ left: 940, top: 140, ...chu(70), lineHeight: 1.15 }}>Chữ tiếp theo nào<br /><Acc>nghe hợp lý nhất</Acc>?</Pop>
          {LAT.map(([t, p, c], i) => { const at = w(b, 4, "chữ") + i * 7, nhat = i === 0 ? ti(f, q1) : 0; return <Pop key={t} at={at} style={{ left: 940, top: 346 + i * 92, width: 850 }} kieu="quet"><div style={{ display: "flex", alignItems: "center", gap: 24, padding: "10px 20px", borderRadius: 18, background: `rgba(124,58,202,${0.14 * nhat})` }}><div style={{ width: 50, height: 50, borderRadius: 12, background: c }} /><div style={{ flex: 1, font: `700 44px ${MONO}`, letterSpacing: "-.04em", color: C.ink }}>{t}</div><div style={chu(56, i ? C.ink2 : C.acc)}>{p}%</div></div></Pop>; })}
          <Note top={860}>xác suất minh hoạ · miếng bánh vẽ đúng tỷ lệ</Note>
        </Khi>
      </Phase>
      <Phase from={s(b, 5)}>
        <Title at={s(b, 5)} top={122} size={76}><Swap at={s(b, 5)} base={<>Trên mạng, <Acc>kho nào cũng có</Acc></>} steps={[[s(b, 6), <>Kho bạn có không? <Acc c={C.bad}>Nó mặc kệ</Acc></>]]} /></Title>
        {Array.from({ length: 15 }, (_, i) => <Pop key={i} at={s(b, 5) + 4 + (i % 5) * 4 + Math.floor(i / 5) * 7} kieu="roi" style={{ left: 110 + (i % 5) * 220, top: 244 + Math.floor(i / 5) * 202 }}><div style={{ position: "relative", width: 190 }}><Icon name="db" size={156} style={{ marginLeft: 17 }} color={[SLATE, SKY, EMERALD, "#A78BFA"][(i * 5) % 4]} /><div style={{ position: "absolute", left: 0, right: 0, top: 136, background: "#B45309", borderRadius: 10, textAlign: "center", ...chu(40, "#fff"), padding: "3px 0" }}>vòng đời</div></div></Pop>)}
        <Pop at={s(b, 5) + 10} kieu="moc" style={{ left: 1290, top: 370 }}><May size={500} /></Pop>
        <Bong at={w(b, 6, "viết")} x={1220} y={250} size={50} c={C.acc} duoi="phai">Vậy chắc là có cột này!</Bong>
      </Phase>
    </>
  );
};

/* ---------- 02. Nhân viên mới trong kho không có kệ B7 ---------- */
const B02: React.FC = () => {
  const b = "02", f = useCurrentFrame();
  const di0 = w(b, 4, "đi"), di1 = di0 + 48, ve0 = w(b, 4, "bê", ) > di1 ? w(b, 4, "về") - 16 : di1 + 14, ve1 = ve0 + 46;
  const px = 470 + 1050 * muot(f, di0, di1, 0, 1) - 730 * muot(f, ve0, ve1, 0, 1), buoc = (f > di0 && f < di1) || (f > ve0 && f < ve1) ? Math.abs(Math.sin(px / 46)) * 13 : 0, gat = f < s(b, 4) ? 0 : Math.max(0, Math.sin((f - s(b, 4)) / 4)) * 16 * Math.max(0, 1 - (f - s(b, 4)) / 40);
  const het = s(b, 6), nam = w(b, 6, "năm"), mo = swing(f, s(b, 7) + 4, 12, 90);
  return (
    <Phase from={0}>
      <Khi den={s(b, 1) + 2}><Title top={116} size={76}>Nhân viên mới, <Acc>không ai đưa sơ đồ kho</Acc></Title></Khi>
      <Khi tu={s(b, 6)} den={s(b, 7)}><Title at={s(b, 6)} top={116} size={80}>Kho của bạn chỉ tới <Acc c={C.bad}>B5 là hết</Acc></Title></Khi>
      <Khi tu={s(b, 7)}><Title at={s(b, 7)} top={116} size={76}>Lấp chỗ trống bằng thứ <Acc c={C.bad}>nghe hợp lý</Acc></Title></Khi>
      <Dat y={812} x={90} w={1740} h={12} />
      {[1, 2, 3, 4, 5].map((n, i) => <Pop key={n} at={4 + i * 4} kieu="moc" style={{ left: 120 + i * 240, top: 374 }}><Ke1 ten={`B${n}`} mau={i} /></Pop>)}
      {[6, 7].map((n, i) => <Pop key={n} at={nam + 8 + i * 6} style={{ left: 1330 + i * 240, top: 310 }}><svg width={200} height={500}><rect x={5} y={5} width={190} height={488} rx={16} fill="#FEF2F2" stroke={C.bad} strokeWidth={6} strokeDasharray="20 15" /></svg><div style={{ position: "absolute", left: 0, right: 0, top: 24, textAlign: "center", ...chu(64, C.bad) }}>B{n}</div><div style={{ position: "absolute", left: 40, top: 190 }}><Dung size={120} sai /></div></Pop>)}
      <Khi den={s(b, 6) + 4}><Pop at={s(b, 0, 1)} kieu="moc" style={{ left: 120, top: 484 }}><Person size={330} shirt={AMBER} look="glasses" /></Pop></Khi>
      <Khi tu={s(b, 1)} den={s(b, 3) + 2}><Bong at={s(b, 1)} x={210} y={150} size={64}>Lấy giúp anh số ở kệ B7</Bong></Khi>
      <O x={px} y={484 - buoc + gat} z={4}><Pop at={6} kieu="moc" style={{ left: 0, top: 0 }}><Cau /></Pop></O>
      <Khi tu={s(b, 3)} den={s(b, 4) - 1} style={{ zIndex: 5 }}>
        <Pop at={s(b, 3)} style={{ left: 760, top: 100 }}><svg width={1050} height={400} preserveAspectRatio="none" viewBox="0 0 1050 330" style={{ overflow: "visible" }}><path d="M120 300 Q10 290 26 200 Q10 90 140 80 Q230 6 380 30 Q540 -20 690 26 Q860 -4 920 80 Q1050 100 1030 200 Q1040 296 900 300Z" fill="#fff" stroke="#A8A29E" strokeWidth={5} /><circle cx={60} cy={344} r={24} fill="#fff" stroke="#A8A29E" strokeWidth={5} /><circle cx={16} cy={392} r={14} fill="#fff" stroke="#A8A29E" strokeWidth={5} /></svg></Pop>
        {[0, 1, 2].map((i) => <Pop key={i} at={w(b, 3, "kho", ) + 40 + i * 9} kieu="moc" style={{ left: 880 + i * 290, top: 226 }}><Ke1 ten="B7" hang={2} o={190} cao={86} mau={i} bien={[SKY, EMERALD, ROSE][i]} /></Pop>)}
      </Khi>
      {f >= di1 - 2 && <O x={px + 40} y={630 - buoc} z={5} o={ti(f, di1 - 2)}><Thung size={250} nhan="B7" mo={Math.max(0, mo)} /></O>}
      <Khi tu={s(b, 5)} den={s(b, 6) - 1}>{[[730, 470], [1130, 440], [1150, 620]].map(([x, y], i) => <Pop key={i} at={s(b, 5) + i * 4} style={{ left: x, top: y, zIndex: 6 }}><svg width={90} height={90} viewBox="0 0 90 90"><path d="M45 2 Q48 42 88 45 Q48 48 45 88 Q42 48 2 45 Q42 42 45 2Z" fill={AMBER} /></svg></Pop>)}<Bong at={s(b, 5)} x={920} y={330} size={56} duoi="trai">Của anh đây ạ!</Bong></Khi>
      <Khi tu={s(b, 7) + 4}><Pop at={w(b, 7, "không")} style={{ left: 740, top: 230, zIndex: 7 }}><div style={{ width: 230, textAlign: "center", ...chu(230, C.bad) }}>?</div></Pop></Khi>
    </Phase>
  );
};

/* ---------- 03. Chạy ngon mà số vẫn sai ---------- */
const B03: React.FC = () => {
  const b = "03", f = useCurrentFrame();
  const m0 = s(b, 2) + 6, m1 = w(b, 2, "mỗi"), da = muot(f, m0, m1 + 6, 0, 500), ra = muot(f, m1 + 14, w(b, 2, "thổi") + 6, 0, 880), dd = da + ra;
  const l1 = w(b, 9, "lần"), l2 = l1 + Math.round((w(b, 9, "trừ") - l1) * 0.7), tung = (a: number, d = 26) => { const k = Math.max(0, Math.min(1, (f - a) / d)); return [Math.sin(k * Math.PI) * 250, k] as const; };
  const [h0, k0] = tung(s(b, 8) + 4, 40), [h1, k1] = tung(l1, 24), [h2, k2] = tung(l2, 24), PX = 215, DAY = 800;
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Title top={122} size={84}>Bịa cột thì <Acc c={C.ok}>còn dễ</Acc>: văng lỗi ngay</Title>
        <Dat y={808} x={110} w={1700} h={10} />
        <Pop at={0} kieu="moc" style={{ left: 170, top: 316 }}><Lop<Vui> moc={[[0, "ok"], [w(b, 0, "chạy"), "sad"]]} ve={(m) => <May size={528} mood={m} />} /></Pop>
        <Pop at={4} kieu="moc" style={{ left: 830, top: 350 }}><Tru h={460} ten={<>cột<br />bịa</>} ma={ti(f, w(b, 0, "chạy"), 12)} /></Pop>
        <Pop at={8} kieu="moc" style={{ left: 1250, top: 400 }}><div style={{ position: "relative" }}><Coi size={440} /><div style={{ position: "absolute", left: 0, top: 0, opacity: ti(f, w(b, 0, "văng")) }}><Coi size={440} sang f={f} /></div></div></Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Title at={s(b, 1)} top={122} size={84}><Swap at={s(b, 1)} base={<>Đáng sợ là <Acc c={C.bad}>chạy ngon mà vẫn sai</Acc></>} steps={[[s(b, 2), <>Nối nhầm bảng: <Acc c={C.bad}>đếm lặp</Acc></>]]} /></Title>
        <div style={{ position: "absolute", left: 60, top: 730 }}><Bang w={1800} di={dd} /></div>
        <Pop at={s(b, 2)} kieu="roi" style={{ left: 0, top: 0 }}><O x={190 + da} y={566} o={1 - muot(da, 420, 495, 0, 1)}><Thung size={210} nhan="500k" /></O></Pop>
        {[0, 1, 2].map((i) => { const x = 760 + ra - i * 290; return ra > 0 && x > 680 ? <O key={i} x={x} y={566} o={muot(x, 700, 800, 0, 1)}><Thung size={210} nhan="500k" /></O> : null; })}
        <Pop at={s(b, 1) + 4} kieu="moc" style={{ left: 560, top: 300, zIndex: 3 }}><svg width={440} height={440} viewBox="0 0 440 440"><path d="M30 70 a30 30 0 0 1 30 -30 H380 a30 30 0 0 1 30 30 V430 H30Z" fill={C.acc} /><path d="M330 40 H380 a30 30 0 0 1 30 30 V430 H330Z" fill="#1C1008" opacity={0.15} /><path d="M50 72 a16 16 0 0 1 16 -16 H320 v12 H70 v300 H50Z" fill="#fff" opacity={0.25} /><rect x={180} y={6} width={80} height={36} rx={10} fill="#44403C" /><circle cx={356} cy={104} r={24} fill="#34D399" /><circle cx={350} cy={97} r={8} fill="#fff" opacity={0.7} /></svg><div style={{ position: "absolute", left: 30, width: 380, top: 150, textAlign: "center", ...chu(74, "#fff"), lineHeight: 1.1 }}>máy nối<br />bảng</div></Pop>
        <Pop at={s(b, 2) + 4} style={{ left: 120, top: 470, width: 350, textAlign: "center", ...chu(62) }}>1 đơn</Pop>
        <Pop at={w(b, 2, "thổi")} style={{ left: 1080, top: 360, width: 740, textAlign: "center", ...chu(150, C.bad) }}><Dem at={w(b, 2, "thổi")} tu={0.5} toi={1.5} le={1} dai={26} /> triệu</Pop>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 9) - 2}>
        <Title at={s(b, 3)} top={122} size={84}><Swap at={s(b, 3)} base="Hay đắt nhất…" steps={[[s(b, 8), <>AI không biết, <Acc c={C.bad}>nó đoán</Acc></>], [s(b, 4), <><Acc c={C.bad}>Đoán</Acc> định nghĩa nghiệp vụ</>]]} /></Title>
        <Dat y={808} x={110} w={1700} h={10} />
        <Pop at={s(b, 3)} kieu="moc" style={{ left: 160, top: 316 }}><Lop<Vui> moc={[[0, "ok"], [s(b, 6), "blank"], [s(b, 8) + 40, "ok"]]} ve={(m) => <May size={528} mood={m} />} /></Pop>
        <Pop at={s(b, 4) + 8} kieu="roi" style={{ left: 1100, top: 412 }}><Thung size={500} nhan={<>doanh<br />thu</>} /></Pop>
        <Pop at={w(b, 6, "chiết")} kieu="xoay" style={{ left: 950, top: 300, zIndex: 3 }}><div style={{ transform: "rotate(-5deg)", background: AMBER, borderRadius: 16, padding: "12px 28px", ...chu(56, "#fff") }}>trừ chiết khấu?</div></Pop>
        <Pop at={w(b, 7, "đơn")} kieu="xoay" style={{ left: 1400, top: 330, zIndex: 3 }}><div style={{ transform: "rotate(4deg)", background: ROSE, borderRadius: 16, padding: "12px 28px", ...chu(56, "#fff") }}>tính đơn hoàn?</div></Pop>
        <Pop at={s(b, 8)} style={{ left: 760, top: 640 }}><div style={{ transform: `translateY(${-h0 * 1.3}px)` }}><Xu size={170} flip={k0} /></div></Pop>
      </Phase>
      <Phase from={s(b, 9)}>
        <Title at={s(b, 9)} top={118} size={76}><Swap at={s(b, 9)} base={<>Mỗi lần hỏi, <Acc c={C.bad}>một lần tung xu</Acc></>} steps={[[s(b, 11), <>Lần nào theo <Acc>định nghĩa thật</Acc>?</>]]} /></Title>
        <Dat y={DAY} x={110} w={1700} h={10} />
        {([[0, 300, 2.0, SKY, "số gộp", l1, h1, k1], [1, 1080, 1.7, EMERALD, "trừ chiết khấu", l2, h2, k2]] as const).map(([i, x, v, c, t, a, h, k]) => <React.Fragment key={i}>
          <Cot at={a + 22} x={x} day={DAY} w={330} h={v * PX} c={c} so={<span />} size={20} />
          <Pop at={a + 30} style={{ left: x, width: 330, top: DAY - v * PX + 14, textAlign: "center", ...chu(100, "#fff") }}>{v.toFixed(1).replace(".", ",")} tỷ</Pop>
          <Pop at={a + 32} style={{ left: x, width: 330, top: DAY - 130, textAlign: "center", ...chu(46, "#fff") }}>{t}</Pop>
          <Pop at={a - 4} style={{ left: x + 370, top: 610 }}><div style={{ transform: `translateY(${-h}px)` }}><Xu size={180} flip={k} ngua={!i} /></div></Pop>
          <Pop at={w(b, 10, "đúng") + i * 6} style={{ left: x + 268, top: DAY - v * PX - 92, zIndex: 4 }}><div style={{ opacity: 1 - ti(f, s(b, 11)) }}><Dung size={130} /></div></Pop>
          <Pop at={w(b, 11, "lần") + i * 6} style={{ left: x + 90, width: 150, top: DAY - 258, textAlign: "center", ...chu(124, "#fff") }}>?</Pop>
        </React.Fragment>)}
        <Pop at={w(b, 10, "lệch")} kieu="quet" style={{ left: 640, top: DAY - 2 * PX - 4, width: 810 }}><div style={{ borderTop: `8px dashed ${C.bad}` }} /></Pop>
        <Pop at={w(b, 10, "mười")} style={{ left: 1470, top: DAY - 2 * PX - 24, ...chu(92, C.bad) }}>−15%</Pop>
        <Note top={862}>số minh hoạ · cột vẽ đúng tỷ lệ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04. Ngân hàng: một chữ, ba đường ray ---------- */
const Ket: React.FC<{ size: number; mo: number; quay: number; children?: React.ReactNode }> = ({ size, mo, quay, children }) => <div style={{ position: "relative", width: size, height: size }}><svg width={size} height={size} viewBox="0 0 400 400" style={{ position: "absolute" }}><rect x={0} y={0} width={400} height={400} rx={30} fill="#64748B" /><path d="M330 0 H370 a30 30 0 0 1 30 30 V370 a30 30 0 0 1 -30 30 H330Z" fill="#1C1008" opacity={0.16} /><path d="M24 14 H320 v10 H24Z" fill="#fff" opacity={0.3} /><circle cx={200} cy={200} r={168} fill="#334155" /><circle cx={200} cy={200} r={150} fill="#1E293B" /></svg><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", opacity: muot(mo, 0.25, 0.6, 0, 1) }}>{children}</div>
  <svg width={size} height={size} viewBox="0 0 400 400" style={{ position: "absolute", overflow: "visible", transform: `perspective(1800px) rotateY(${-mo * 108}deg)`, transformOrigin: "9% 50%" }}><circle cx={200} cy={200} r={160} fill="#CBD5E1" /><path d="M200 40 A160 160 0 0 1 200 360 A190 190 0 0 0 200 40Z" fill="#1C1008" opacity={0.12} /><circle cx={200} cy={200} r={128} fill="#94A3B8" /><circle cx={200} cy={200} r={128} fill="none" stroke="#fff" strokeWidth={5} opacity={0.35} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={200 + Math.cos((i * Math.PI) / 6) * 144} cy={200 + Math.sin((i * Math.PI) / 6) * 144} r={7} fill="#64748B" />)}<g transform={`rotate(${quay} 200 200)`}>{[0, 60, 120].map((a) => <path key={a} d="M200 112 V288" stroke="#475569" strokeWidth={18} strokeLinecap="round" transform={`rotate(${a} 200 200)`} />)}<circle cx={200} cy={200} r={34} fill="#F59E0B" /><circle cx={192} cy={192} r={10} fill="#fff" opacity={0.6} /></g></svg></div>;
const RAY = [["sản phẩm", 230, SKY], ["thời điểm ghi nhận", 500, C.acc], ["đã tất toán chưa", 770, EMERALD]] as const;
const yRay = (x: number, y1: number) => { const k = Math.max(0, Math.min(1, (x - 640) / 470)); return 500 + (y1 - 500) * (k * k * (3 - 2 * k)); };
const B04: React.FC = () => {
  const b = "04", f = useCurrentFrame(), mo = muot(f, s(b, 1) + 4, s(b, 1) + 34, 0, 1);
  const c0 = w(b, 3, "nó"), cx = 150 + 180 * muot(f, s(b, 3), s(b, 3) + 40, 0, 1) + 730 * muot(f, c0, w(b, 3, "nhánh") + 14, 0, 1), cy = yRay(cx + 130, 770), dg = (Math.atan2(yRay(cx + 170, 770) - yRay(cx + 90, 770), 80) * 180) / Math.PI;
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title top={118} size={78}><Swap at={0} base="Ở một ngân hàng mình đang làm" steps={[[w(b, 1, "chữ"), <>“Doanh thu” <Acc c={C.bad}>không có một nghĩa</Acc></>]]} /></Title>
        <Dat y={836} x={110} w={1700} h={10} />
        <Pop at={2} kieu="moc" style={{ left: 860, top: 236 }}><Ket size={600} mo={mo} quay={muot(f, 14, s(b, 1) + 4, 0, 400)}><div style={{ textAlign: "center" }}><div style={chu(76, "#FDE68A")}>doanh thu</div><div style={chu(130, "#fff")}>= ?</div></div></Ket></Pop>
        <Pop at={6} kieu="moc" style={{ left: 280, top: 416 }}><Person size={420} shirt={C.acc} look="glasses" /></Pop>
        <Note top={862}>giấu tên ngân hàng</Note>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <svg width={1920} height={860} style={{ position: "absolute" }}>{RAY.map(([t, y, c], i) => { const k = i === 1 ? muot(f, s(b, 2), s(b, 2) + 30, 1, 0) : muot(f, w(b, 2, i ? "theo" : "sản"), w(b, 2, i ? "đơn" : "sản") + 26, 1, 0), d = i === 1 ? "M110 540 H1330" : `M640 540 C875 540 875 ${y + 40} 1110 ${y + 40} H1330`; return <g key={t}><path d={d} fill="none" stroke="#A8703A" strokeWidth={56} strokeDasharray="16 34" opacity={(1 - k) * 0.75} /><path d={d} pathLength={1} fill="none" stroke="#57534E" strokeWidth={44} strokeDasharray={1} strokeDashoffset={k} /><path d={d} pathLength={1} fill="none" stroke={C.bg} strokeWidth={26} strokeDasharray={1} strokeDashoffset={k} /></g>; })}</svg>
        {RAY.map(([t, y, c], i) => <Pop key={t} at={w(b, 2, ["sản", "thời", "tất"][i])} kieu="xoay" style={{ left: 1350, top: y - 20 }}><div style={{ width: 470, background: c, borderRadius: 20, padding: "22px 0", textAlign: "center", ...chu(48, "#fff"), boxShadow: "inset 0 10px 0 rgba(255,255,255,.22), inset 0 -10px 0 rgba(28,16,8,.13)" }}>{t}</div></Pop>)}
        <Pop at={s(b, 2)} style={{ left: 110, top: 610, ...chu(84) }}>doanh thu</Pop>
        <O x={cx} y={cy - 236} t={`rotate(${dg * 0.75}deg)`} goc="50% 100%" z={4}><Pop at={s(b, 3)} kieu="roi" style={{ left: 0, top: 0 }}><div style={{ position: "relative", width: 260, height: 280 }}><div style={{ position: "absolute", left: 26, top: -10 }}><May size={210} /></div><svg width={260} height={280} style={{ position: "absolute", overflow: "visible" }}><path d="M62 62 H198 V96 H62Z" fill="#DC2626" /><path d="M198 66 l30 -10 -8 22 14 12 -36 2Z" fill="#B91C1C" /><path d="M10 156 H250 L232 240 H28Z" fill="#B45309" /><path d="M10 156 H250 V172 H10Z" fill="#fff" opacity={0.25} /><path d="M206 172 H247 L232 240 H198Z" fill="#1C1008" opacity={0.15} />{[70, 190].map((x) => <g key={x} transform={`rotate(${(cx / 26) * 57.3} ${x} 250)`}><circle cx={x} cy={250} r={26} fill="#44403C" /><circle cx={x} cy={250} r={11} fill="#A8A29E" /><path d={`M${x - 20} 250 h40 M${x} 230 v40`} stroke="#A8A29E" strokeWidth={4} /></g>)}</svg></div></Pop></O>
        <Pop at={s(b, 3) + 10} style={{ left: 110, top: 128, ...chu(64, C.ink2) }}>không có lớp neo định nghĩa</Pop>
        <Dau at={w(b, 3, "dứt")} x={1440} y={612} size={74} goc={-4}>2,0 tỷ!</Dau>
        <Note top={862}>số minh hoạ</Note>
      </Phase>
      <Phase from={s(b, 4)}>
        <Title at={s(b, 4)} top={122} size={82}><Swap at={s(b, 4)} base={<Strike at={w(b, 4, "không")}>Tìm một AI thông minh hơn</Strike>} steps={[[s(b, 5), <>Model to hơn, <Acc c={C.bad}>bịa mượt hơn</Acc></>]]} /></Title>
        <Dat y={808} x={110} w={1700} h={10} />
        <Pop at={s(b, 4)} kieu="moc" style={{ left: 130, top: 504 }}><May size={326} c="#A8A29E" /></Pop>
        <Pop at={s(b, 4) + 12} kieu="moc" style={{ left: 880, top: 246 }}><May size={604} big /></Pop>
        <Pop at={w(b, 5, "vẫn")} kieu="roi" style={{ left: 470, top: 596 }}><div style={{ position: "relative", transform: "rotate(-4deg)" }}><Thung size={262} c="#C9B79C" nhan="B7" /><svg width={262} height={210} style={{ position: "absolute", left: 0, top: 0 }}><path d="M30 60 l40 30 -14 24 36 34 M200 70 l-26 40 24 20" stroke="#57534E" strokeWidth={6} fill="none" strokeLinecap="round" /></svg></div></Pop>
        <Pop at={w(b, 5, "bịa")} kieu="roi" style={{ left: 1490, top: 552 }}><div style={{ position: "relative" }}><Thung size={318} c={AMBER} nhan="B7" /><svg width={318} height={254} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d="M159 38 Q90 -40 60 6 Q50 38 159 38 Q228 -40 258 6 Q268 38 159 38Z" fill={C.bad} /><circle cx={159} cy={36} r={17} fill="#B91C1C" /></svg></div></Pop>
        <Pop at={w(b, 5, "bịa") + 4} style={{ left: 440, width: 330, top: 500, textAlign: "center", ...chu(54, C.ink2) }}>bịa lộ liễu</Pop><Pop at={w(b, 5, "mượt")} style={{ left: 1480, width: 340, top: 420, textAlign: "center", ...chu(54, C.bad) }}>bịa mượt</Pop>
        <O x={1500 + Math.sin(Math.max(0, f - w(b, 5, "khó")) / 11) * 50} y={556} z={5}><Pop at={w(b, 5, "khó")} kieu="roi" style={{ left: 0, top: 0 }}><Lup size={270} /></Pop></O>
      </Phase>
    </>
  );
};

/* ---------- 05. Tường khép lại, tới khi hết chỗ bịa ---------- */
const B05: React.FC = () => {
  const b = "05", f = useCurrentFrame();
  const at = [w(b, 2, "danh"), w(b, 3, "quan"), w(b, 4, "định"), w(b, 5, "dừng")], TU = [["bảng, cột", "có thật"], ["quan hệ", "khai sẵn"], ["định nghĩa", "một lần"], ["không chắc", "thì hỏi"]], MT = [SKY, AMBER, C.acc, EMERALD];
  const e = at.map((a) => muot(f, a - 8, a + 10, 0, 1)), W = 286, L = 100 + W * (e[0] + e[2]), R = 1820 - W * (e[1] + e[3]), RS = 480, giua = (L + R) / 2 - RS / 2, bien = Math.max(0, (R - L - RS) / 2 - 20);
  const giay = w(b, 9, "đoán"), dung = w(b, 9, "dừng"), [hx, kx] = (() => { const k = Math.max(0, Math.min(1, (f - giay) / 34)); return [Math.sin(k * Math.PI) * 220, k]; })();
  const map = w(b, 7, "đưa");
  return (
    <>
      <Phase from={0} to={s(b, 6) - 2}>
        <Title top={118} size={80}><Swap at={0} base="Cách làm ngược lại" steps={[[s(b, 5), <>Gần như <Acc c={C.ok}>hết chỗ bịa</Acc></>], [w(b, 1, "thu"), <><Acc>Thu hẹp</Acc> chỗ nó xoay xở</>]]} /></Title>
        <Dat y={826} x={90} w={1740} h={14} />
        <O x={giua + Math.sin(f / 13) * bien} y={380 - Math.abs(Math.sin(f / 6.5)) * 16 * Math.min(1, bien / 200)} z={2}><May size={RS} /></O>
        <Pop at={8} style={{ left: 0, right: 0, top: 276, textAlign: "center" }}><span style={{ ...chu(62, C.bad), opacity: muot(f, at[1], at[1] + 12, 1, 0) }}>chỗ trống để bịa</span></Pop>
        {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: i ? R : 0, width: i ? 1920 - R : L, top: 262, height: 566, overflow: "hidden" }} />)}
        {TU.map(([a, c2], i) => { const trai = i % 2 === 0, ngoai = i >= 2, x = trai ? 100 + (ngoai ? W : 0) - 560 * (1 - e[i]) : 1820 - W - (ngoai ? W : 0) + 560 * (1 - e[i]); return e[i] <= 0 ? null : <O key={a} x={x} y={262} z={ngoai ? 2 : 3} o={muot(e[i], 0, 0.15, 0, 1)}><div style={{ width: W - 6, height: 564, background: MT[i], borderRadius: 18, boxShadow: "inset 0 16px 0 rgba(255,255,255,.22), inset 0 -18px 0 rgba(28,16,8,.13)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>{i === 0 ? <Icon name="sheet" size={170} /> : i === 1 ? <svg width={190} height={170} viewBox="0 0 190 170"><path d="M50 50 H140 V120" stroke="#fff" strokeWidth={14} fill="none" /><rect x={4} y={14} width={86} height={72} rx={12} fill="#fff" /><rect x={96} y={92} width={90} height={72} rx={12} fill="#FEF3C7" /></svg> : i === 2 ? <Icon name="lock" size={180} /> : <Icon name="hand" size={180} />}<div style={{ textAlign: "center", ...chu(48, "#fff") }}>{a}<br />{c2}</div></div></O>; })}
      </Phase>
      <Phase from={s(b, 6)} to={s(b, 8) - 2}>
        <Title at={s(b, 6)} top={118} size={78}><Swap at={s(b, 6)} base={<>Đáng tin hơn không vì <Strike at={w(b, 6, "thông")}>thông minh hơn</Strike></>} steps={[[s(b, 7), <>Mà vì có <Acc>sơ đồ kho thật</Acc></>]]} /></Title>
        <Dat y={836} x={90} w={1740} h={12} />
        <O x={180} y={416}><Pop at={s(b, 6)} kieu="moc" style={{ left: 0, top: 0 }}><Lop<Mat> moc={[[0, "neutral"], [map, "happy"]]} ve={(m) => <Cau size={420} mood={m} />} /></Pop></O>
        <Khi den={map - 2}><Pop at={w(b, 6, "vì")} kieu="roi" style={{ left: 1000, top: 290 }}><div style={{ opacity: 1 - 0.5 * ti(f, w(b, 6, "thông")) }}><Icon name="brain" size={520} /></div></Pop><Pop at={w(b, 6, "thông")} style={{ left: 1420, top: 270 }}><Dung size={190} sai /></Pop></Khi>
        <Khi tu={map - 1}><Pop at={map} kieu="cuon" style={{ left: 720, top: 260 }}><div style={{ position: "relative", width: 1070, height: 550, background: "#FDF3DA", border: "6px solid #D9BE86", borderRadius: 14, boxSizing: "border-box", overflow: "hidden" }}>{[267, 534, 801].map((x) => <div key={x} style={{ position: "absolute", left: x - 8, top: 0, bottom: 0, width: 16, background: "linear-gradient(90deg,rgba(28,16,8,.08),rgba(255,255,255,.5))" }} />)}
          <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", ...chu(56, "#92400E") }}>sơ đồ kho</div>
          {[1, 2, 3, 4, 5].map((n, i) => <div key={n} style={{ position: "absolute", left: 60 + i * 196, top: 150, width: 160, height: 220, borderRadius: 14, background: C.acc, display: "grid", placeItems: "center", ...chu(84, "#fff"), opacity: ti(f, map + 10 + i * 5) }}>B{n}</div>)}
          <svg width={1070} height={550} style={{ position: "absolute", left: 0, top: 0 }}><path d="M60 450 H930" pathLength={1} stroke={C.bad} strokeWidth={10} fill="none" strokeDasharray={1} strokeDashoffset={muot(f, map + 26, map + 56, 1, 0)} strokeLinecap="round" opacity={ti(f, map + 26)} /></svg>
          <div style={{ position: "absolute", left: 860, top: 462, ...chu(50, C.bad), opacity: ti(f, map + 52) }}>hết kho</div></div></Pop></Khi>
      </Phase>
      <Phase from={s(b, 8)}>
        <Khi tu={s(b, 9)}><Title at={s(b, 9)} top={118} size={92}>Khi không chắc, nó làm gì?</Title></Khi>
        <Dat y={820} x={110} w={1700} h={10} />
        <Khi den={s(b, 9) - 1}>
          <Nguoi at={s(b, 8)} x={150} y={420} size={410} shirt={NHO} look="glasses" tie mood="happy" />
          <Bong at={w(b, 8, "gắn")} x={330} y={190} w={720} size={62}>Gắn AI vào là hỏi gì cũng trả lời được!</Bong>
          <Pop at={w(b, 8, "gắn")} kieu="moc" style={{ left: 1430, top: 440 }}><Icon name="db" size={390} /></Pop><Pop at={w(b, 8, "gắn") + 4} kieu="moc" style={{ left: 880, top: 460 }}><May size={386} /></Pop>
          <svg width={1920} height={860} style={{ position: "absolute" }}><path d="M1200 640 Q1340 780 1470 640" pathLength={1} fill="none" stroke="#44403C" strokeWidth={16} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={muot(f, w(b, 8, "thẳng"), w(b, 8, "thẳng") + 20, 1, 0)} opacity={ti(f, w(b, 8, "thẳng"), 4)} /></svg>
        </Khi>
        <Khi tu={s(b, 9)}>
          <Pop at={s(b, 9)} kieu="moc" style={{ left: 710, top: 338 }}><May size={516} mood="blank" /></Pop>
          <Pop at={giay - 2} style={{ left: 270, top: 440 }}><div style={{ transform: `translateY(${-hx * 0.8}px)` }}><Xu size={250} flip={kx} /></div></Pop><Pop at={giay} style={{ left: 170, width: 450, top: 712, textAlign: "center", ...chu(80, C.bad) }}>đoán</Pop>
          <Pop at={dung - 2} kieu="moc" style={{ left: 1380, top: 330 }}><svg width={300} height={490} viewBox="0 0 300 490"><rect x={138} y={250} width={24} height={240} rx={8} fill="#94A3B8" /><path d="M94 6 H206 L294 94 V206 L206 294 H94 L6 206 V94Z" fill="#fff" /><path d="M100 20 H200 L280 100 V200 L200 280 H100 L20 200 V100Z" fill={C.bad} /><path d="M200 20 L280 100 V200 L200 280 H176 Q230 150 176 20Z" fill="#1C1008" opacity={0.12} /><text x={150} y={172} textAnchor="middle" fill="#fff" style={{ font: `800 64px ${DISPLAY}` }}>DỪNG</text></svg></Pop><Pop at={dung} style={{ left: 1210, width: 640, top: 712, textAlign: "center", ...chu(1, C.ok) }}> </Pop>
        </Khi>
      </Phase>
    </>
  );
};

/* ---------- 05b. Semanio (lời mới, chưa thu voice) ---------- */
const Tbl: React.FC<{ at: number; name: string; cols: string[]; x: number; hl?: string }> = ({ at, name, cols, x, hl }) => (
  <Pop at={at} style={{ left: x, top: 300, width: 420 }}>
    <Card style={{ padding: 0, overflow: "hidden" }}>
      <div style={{ background: C.accSoft, padding: "14px 20px", font: `700 28px ${MONO}`, color: C.accInk }}>{name}</div>
      {cols.map((c) => <div key={c} style={{ padding: "10px 20px", borderTop: `1px solid ${C.line}`, font: `500 24px ${MONO}`, background: c === hl ? "#FEF9C3" : undefined }}>{c}</div>)}
    </Card>
  </Pop>
);
const B05b: React.FC = () => {
  const b = "05b";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Pop at={2} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><ProductLogo size={110} /></Pop>
          <Pop at={s(b, 0, 1.6)} style={{ position: "relative" }}><Tag size={34}>Đưa cho AI sơ đồ kho thật</Tag></Pop>
        </div>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `600 38px ${FONT}` }}>AI chỉ viết SQL dựa trên <Acc>Data Model</Acc>: bảng, cột có thật</Pop>
        <Tbl at={s(b, 1, 0.8)} name="don_hang" cols={["id", "customer_id", "doanh_thu", "trang_thai"]} x={420} hl="customer_id" />
        <Tbl at={s(b, 1, 1.4)} name="khach_hang" cols={["id", "ten", "hang", "tinh"]} x={1080} hl="id" />
        <Arrow at={s(b, 2)} x={850} y={440} w={220} color={C.acc} />
        <Pop at={s(b, 2, 0.4)} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag size={30}>Quan hệ khai sẵn: don_hang.customer_id = khach_hang.id</Tag></Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 5) - 2}>
        <Pop at={s(b, 3)} style={{ left: 200, top: 200, width: 640 }}>
          <Card style={{ padding: 32, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
            <div style={{ font: `700 38px ${FONT}`, color: C.accInk }}>◆ Doanh thu</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 14 }}>Công thức</div>
            <div style={{ font: `600 28px ${MONO}` }}>SUM(doanh_thu)</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 12 }}>Điều kiện lọc</div>
            <div style={{ font: `600 28px ${MONO}` }}>trang_thai = 'da_thanh_toan'</div>
          </Card>
        </Pop>
        <Pop at={s(b, 4)} style={{ left: 920, top: 200, width: 820 }}>
          <AppWindow title="Chat" style={{ position: "relative" }}>
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}><UserBubble>Doanh thu tháng này?</UserBubble></div>
              <div style={{ font: `500 28px ${FONT}`, margin: "14px 0" }}>Doanh thu tháng này là <b>1,7 tỷ</b>. <Tag size={22}>◆ Doanh thu</Tag></div>
              <Pop at={w(b, 4, "xem")} style={{ position: "relative" }}>
                <div style={{ font: `600 22px ${FONT}`, color: C.accInk, marginBottom: 10 }}>▾ Xem SQL</div>
                <Code size={22} lines={[<><K>SELECT</K> SUM(doanh_thu)</>, <><K>FROM</K> don_hang</>, <><K>WHERE</K> trang_thai = <span style={{ color: "#86EFAC" }}>'da_thanh_toan'</span></>, <>  <K>AND</K> thang = <span style={{ color: "#86EFAC" }}>'2026-12'</span></>]} />
              </Pop>
            </div>
          </AppWindow>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <OutroCard at={s(b, 5)} />
      </Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Vì sao AI bịa" },
  "02": { S: B02 },
  "03": { S: B03, tag: "Số minh hoạ" },
  "04": { S: B04 },
  "05": { S: B05, tag: "Cách chặn" },
  "05b": { S: B05b, brand: (f) => (f < s("05b", 5) ? "semanio" : "lab"), tag: "Dữ liệu minh hoạ" },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_LLMSQL = LV.total;
export const LongLlmSql = LV.Video;

