import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, AMBER, EMERALD, Phase, Pop, Acc, Tag, Mid, Note, Strike,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { May, Noi } from "./LongMoHinh";
import TJ from "../../videos/schema-linking/timings.json";
import BJ from "../../videos/schema-linking/beats.json";
import { ti, pha } from "./mem";

/* BẢN DÀI "Ba chị Hà" (slug schema-linking). Kịch bản mới viết từ blog, CHƯA thu voice: timings ước lượng.
   Số minh hoạ: gmv 125 (gồm 15 đơn huỷ), total 110 (chưa trừ 10 giảm giá), rev_amt 100. Đơn thành công 45 + 30 + 25 = 100.
   Khách Hà Nội: 40 đơn người mua ở Hà Nội, 55 đơn giao tới Hà Nội. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "schema-linking");
([
  ["bốn mươi bảng", "40 bảng"], ["một trăm hai mươi lăm triệu", "125 triệu"], ["một trăm mười", "110"], ["một trăm", "100"],
  ["Bốn mươi lăm đơn", "45 đơn"], ["ba mươi đơn", "30 đơn"], ["hai mươi lăm đơn", "25 đơn"],
] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const DO = C.bad, MONO = "ui-monospace, 'DejaVu Sans Mono', monospace";
const grow = (f: number, a: number, d = 18) => lerp(f, a, a + d, 0, 1);

/* ---------- danh bạ ---------- */
type H = { n: string; sua?: string; look: "bob" | "long" | "bun"; c: string; ghi: string };
const HA: H[] = [
  { n: "Hà KT", sua: "Hà kế toán", look: "bob", c: SKY, ghi: "0901 xxx 112" },
  { n: "Hà 2", sua: "Hà giao hàng", look: "bun", c: AMBER, ghi: "0987 xxx 640" },
  { n: "Hà cũ", sua: "Hà cũ (nghỉ)", look: "long", c: "#94A3B8", ghi: "0912 xxx 305" },
];
const Mat: React.FC<{ h: H; size?: number }> = ({ h, size = 110 }) => <span style={{ width: size, height: size, borderRadius: size / 2, background: "#F5F5F4", overflow: "hidden", display: "grid", placeItems: "center", flex: "none" }}><Person size={size * 0.94} look={h.look} shirt={h.c} /></span>;
/** cuốn danh bạ trong điện thoại. at[i]: frame dòng i hiện; sua: frame tên được viết lại; hot: dòng đang sáng */
const Dt: React.FC<{ at: number[]; sua?: number; hot?: number }> = ({ at, sua = 1e9, hot = -1 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 620, height: 680, borderRadius: 60, background: "#1C1917", padding: 18, boxSizing: "border-box", boxShadow: "0 26px 60px -20px rgba(12,10,9,.4)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 44, background: "#fff", overflow: "hidden", padding: "38px 34px", boxSizing: "border-box" }}>
        <div style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em" }}>Danh bạ</div>
        <div style={{ height: 62, borderRadius: 18, background: "#F5F5F4", margin: "20px 0 14px", display: "flex", alignItems: "center", padding: "0 24px", font: `600 34px ${FONT}`, color: C.ink2 }}>Hà</div>
        {HA.map((h, i) => { const k = f >= sua + i * 14; return <Pop key={h.n} at={at[i]} style={{ position: "relative", height: 138, display: "flex", alignItems: "center", gap: 24, borderTop: `1px solid ${C.line}`, background: hot === i ? C.accSoft : undefined, borderRadius: hot === i ? 20 : 0 }}><Mat h={h} /><span><span style={{ display: "block", font: `800 ${k ? 44 : 50}px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: k ? C.accInk : C.ink, whiteSpace: "nowrap" }}>{k ? h.sua : h.n}</span><span style={{ font: `600 30px ${FONT}`, color: C.ink3 }}>{h.ghi}</span></span></Pop>; })}
      </div>
    </div>
  );
};
const Cot: React.FC<{ n: string; size?: number; c?: string; bg?: string }> = ({ n, size = 56, c = C.ink, bg = "#F5F5F4" }) => <span style={{ display: "inline-block", font: `700 ${size}px/1.2 ${MONO}`, color: c, background: bg, borderRadius: 16, padding: "10px 26px", whiteSpace: "nowrap" }}>{n}</span>;

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t7 = s(b, 7), t9 = s(b, 9), hot = f >= s(b, 6) ? -1 : f >= s(b, 5) ? 2 : f >= s(b, 4) ? 1 : f >= s(b, 3) ? 0 : -1;
  return (
    <>
      <Phase from={0} to={t7 - 2}>
        <Pop at={0} style={{ left: 200, top: 130 }}><Noi c={C.accInk} size={56}>Gọi cho Hà giúp anh</Noi></Pop><Pop at={0} style={{ left: 260, top: 300 }}><Person size={440} look="glasses" shirt="#1E293B" tie /></Pop><Pop at={0} style={{ left: 260, top: 760, width: 440, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink3 }}>sếp</Pop>
        <Pop at={s(b, 1)} style={{ left: 980, top: 100 }}><Dt at={[0, 1, 2].map((i) => s(b, 1) + 6 + i * 8)} hot={hot} /></Pop><Pop at={s(b, 6)} style={{ left: 1650, top: 330, font: `800 240px/1 ${DISPLAY}`, color: AMBER }}>?</Pop><Note left={980} top={800}>tình huống minh hoạ, số đã che</Note>
      </Phase>
      <Phase from={t7} to={t9 - 2}>
        <Pop at={t7} style={{ left: 160, top: 130, width: 760 }}><Card style={{ height: 640, position: "relative", padding: 0 }}><div style={{ position: "absolute", left: 220, top: 290 }}><Person size={330} look="short" shirt={EMERALD} mood="happy" /></div><div style={{ position: "absolute", left: 190, top: 130 }}><Noi c="#047857" size={58}>Hà nào anh?</Noi></div><div style={{ position: "absolute", left: 50, top: 36, font: `800 50px ${DISPLAY}` }}>Bạn: <Acc c={C.ok}>hỏi lại</Acc></div></Card></Pop>
        <Pop at={s(b, 8)} style={{ left: 1000, top: 130, width: 760 }}><Card style={{ height: 640, position: "relative", padding: 0 }}><div style={{ position: "absolute", left: 50, top: 36, font: `800 50px ${DISPLAY}` }}>AI: <Acc c={DO}>chọn đại</Acc></div><div style={{ position: "absolute", left: 60, top: 280 }}><May size={280} mood="ok" /></div>{HA.map((h, i) => { const on = f >= w(b, 8, "chọn") && i === 1; return <div key={h.n} style={{ position: "absolute", left: 400, top: 150 + i * 158, width: 310, height: 134, borderRadius: 24, display: "flex", alignItems: "center", gap: 18, padding: "0 20px", boxSizing: "border-box", background: on ? "#FEF2F2" : "#fff", border: `4px solid ${on ? DO : C.line}`, font: `800 44px ${DISPLAY}`, whiteSpace: "nowrap" }}><Mat h={h} size={92} />{h.n}</div>; })}</Card></Pop>
      </Phase>
      <Phase from={t9}><Pop at={t9} style={{ left: 330, top: 280 }}><May size={460} mood="ok" /></Pop><Pop at={w(b, 9, "em")} style={{ left: 880, top: 330 }}><Noi c={C.accInk} size={86}>Em gọi xong rồi!</Noi></Pop></Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const RUNG = ["amt_2", "t_total", "cust_v2", "sts", "crt_dt", "gmv", "qty", "chn_id", "total", "disc", "flag_x", "prov", "rev_amt", "tax_1", "ref_no", "usr_id", "ship_dt", "note2", "wh_cd", "pay_tp"];
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t4 = s(b, 4), t6 = s(b, 6), t11 = s(b, 11), hot = ["gmv", "total", "rev_amt"];
  return (
    <>
      <Phase from={0} to={t4 - 2}>
        <Pop at={0} style={{ left: 260, top: 95, width: 1400 }}><AppWindow title="chatbot hỏi dữ liệu" plain><div style={{ height: 110, display: "flex", alignItems: "center", padding: "0 40px", font: `700 50px ${FONT}` }}>“<Acc>Doanh thu</Acc>&nbsp;tháng này bao nhiêu?”</div></AppWindow></Pop>
        {RUNG.map((n, i) => { const on = hot.includes(n) && f >= w(b, 3, n), dim = f >= s(b, 3) && !hot.includes(n); return <Pop key={n} at={s(b, 1) + i * 2} style={{ left: 200 + (i % 5) * 310, top: 330 + Math.floor(i / 5) * 118, width: 285 }}><div style={{ height: 96, borderRadius: 20, background: on ? C.acc : "#fff", border: `3px solid ${on ? C.acc : C.line}`, color: on ? "#fff" : C.ink2, opacity: dim ? 0.3 : 1, display: "grid", placeItems: "center", font: `700 44px ${MONO}` }}>{n}</div></Pop>; })}
        <Note left={200} top={815}>tên cột minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t6 - 2}>
        <Mid at={t4} top={100} size={56}><Swap at={t4} base={<>Phải nối với <Acc>đúng một cột</Acc></>} steps={[[s(b, 5), <>Schema linking = <Acc>nối chữ với cột</Acc></>]]} /></Mid>
        <Pop at={t4 + 4} style={{ left: 220, top: 410 }}><Noi c={C.accInk} size={84}>doanh thu</Noi></Pop>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>{[330, 490, 650].map((y, i) => <path key={i} d={`M740 490 C940 490 960 ${y} 1150 ${y}`} fill="none" stroke={C.acc} strokeWidth={7} strokeDasharray="16 14" opacity={grow(f, w(b, 4, "nối") + i * 5)} />)}</svg>
        {hot.map((n, i) => <Pop key={n} at={t4 + 8 + i * 4} style={{ left: 1160, top: 282 + i * 160 }}><Cot n={n} size={68} /></Pop>)}<Pop at={w(b, 4, "đúng")} style={{ left: 1580, top: 390, font: `800 200px/1 ${DISPLAY}`, color: AMBER }}>?</Pop>
      </Phase>
      <Phase from={t6} to={t11 - 2}>
        <Mid at={t6} top={90} size={56}>Máy <Acc>thấy được gì?</Acc></Mid><Pop at={t6} style={{ left: 170, top: 300 }}><May size={380} mood="ok" /></Pop>
        {([["tên cột", <Cot key="a" n="rev_amt" />, s(b, 7)], ["kiểu", <span key="b" style={{ font: `700 54px/1.2 ${FONT}`, background: "#F5F5F4", borderRadius: 16, padding: "10px 26px" }}>số</span>, s(b, 8)], ["bảng nối bảng", <span key="c" style={{ display: "flex", alignItems: "center", gap: 14 }}><Cot n="orders" size={42} /><span style={{ width: 60, height: 7, background: C.acc }} /><Cot n="customers" size={42} /></span>, s(b, 9)]] as [string, React.ReactNode, number][]).map(([n, x, at], i) => <Pop key={n} at={at} style={{ left: 660, top: 210 + i * 165, width: 1100 }}><Card style={{ height: 145, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 44px", boxSizing: "border-box" }}><span style={{ font: `700 48px ${FONT}`, whiteSpace: "nowrap" }}>{n}</span>{x}</Card></Pop>)}
        <Pop at={s(b, 10)} style={{ left: 660, top: 715, width: 1100, textAlign: "center", font: `800 92px ${DISPLAY}`, letterSpacing: "-.04em", color: DO }}>Hết.</Pop>
      </Phase>
      <Phase from={t11}><Mid at={t11} top={110} size={56}>Cái nghĩa <Acc>nằm trong đầu người</Acc></Mid><Pop at={t11} style={{ left: 300, top: 320 }}><Person size={460} look="glasses" shirt={C.acc} /></Pop><Pop at={w(b, 11, "nằm")} style={{ left: 800, top: 270, width: 860 }}><Card style={{ height: 330, padding: "44px 54px", boxSizing: "border-box", border: `4px solid ${C.acc}` }}><Cot n="rev_amt" size={52} c={C.accInk} bg={C.accSoft} /><div style={{ font: `700 50px/1.45 ${FONT}`, marginTop: 28 }}>là doanh thu thật, đã trừ giảm giá, bỏ đơn huỷ</div></Card></Pop></Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const TI: [string, number, string][] = [["gmv", 125, "gồm đơn đã huỷ"], ["total", 110, "chưa trừ giảm giá"], ["rev_amt", 100, "số kế toán dùng"]];
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const t7 = s(b, 7), t10 = s(b, 10), at = [s(b, 1), s(b, 3), s(b, 5)], ex = [s(b, 2), s(b, 4), s(b, 6)], k = 3.55, base = 710;
  return (
    <>
      <Phase from={0} to={t7 - 2}>
        <Mid at={0} top={80} size={56}>Cùng chữ “doanh thu”, <Acc>ba con số</Acc></Mid>
        {TI.map(([n, v, g], i) => { const x = 290 + i * 480, h = v * k * grow(f, at[i]); return <React.Fragment key={n}>
          <div style={{ position: "absolute", left: x, top: base - h, width: 320, height: h, background: i === 2 ? C.ok : C.acc, borderRadius: "18px 18px 0 0", overflow: "hidden" }}>{i < 2 && <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: (v - 100) * k, background: i ? "#FDBA74" : "#FCA5A5", opacity: grow(f, ex[i], 10) }} />}{i === 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 15 * k, height: 10 * k, background: "#FDBA74", opacity: grow(f, ex[0], 10) }} />}</div>
          <Pop at={at[i] + 8} style={{ left: x - 40, width: 400, top: base - v * k - 104, textAlign: "center", font: `800 88px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>{v}</Pop><Pop at={at[i]} style={{ left: x - 60, width: 440, top: base + 14, textAlign: "center" }}><span style={{ font: `700 48px ${MONO}` }}>{n}</span></Pop><Pop at={ex[i]} style={{ left: x - 80, width: 480, top: base + 74, textAlign: "center", font: `600 38px ${FONT}`, color: i === 2 ? C.ok : DO }}>{g}</Pop></React.Fragment>; })}
        <div style={{ position: "absolute", left: 230, top: base, width: 1400, height: 5, background: "#A8A29E" }} /><Note left={230} top={860}>triệu đồng · số minh hoạ · đỏ: đơn huỷ, cam: giảm giá</Note>
      </Phase>
      <Phase from={t7} to={t10 - 2}><Mid at={t7} top={100} size={56}>Cột nào cũng <Acc>chạy êm</Acc></Mid>{TI.map(([n, v], i) => <Pop key={n} at={t7 + 4 + i * 6} style={{ left: 190 + i * 525, top: 240, width: 490 }}><AppWindow title="kết quả" plain><div style={{ height: 330, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}><div style={{ font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.05em" }}>{v}</div><div style={{ font: `600 40px ${FONT}`, color: C.ink3 }}>triệu</div><Pop at={s(b, 8) + i * 5} style={{ position: "relative" }}><Tag size={34} color={C.ok} bg="#ECFDF5">chạy xong</Tag></Pop></div></AppWindow></Pop>)}<Pop at={s(b, 9)} style={{ left: 0, right: 0, top: 690, textAlign: "center" }}><Tag size={54} color={DO} bg="#FEF2F2">0 dòng báo lỗi</Tag></Pop><Note left={190} top={810}>số minh hoạ</Note></Phase>
      <Phase from={t10}>
        {([[t10, "Gọi nhầm người", <Person key="p" size={320} look="bun" shirt={AMBER} mood="worried" />, "Ủa, ai vậy?", "#B45309"], [s(b, 11), "Nối nhầm cột", <May key="m" size={300} mood="ok" />, "…", C.ink3]] as [number, string, React.ReactNode, string, string][]).map(([a, n, p, t, c], i) => <Pop key={n} at={a} style={{ left: 170 + i * 810, top: 130, width: 770 }}><Card style={{ height: 640, position: "relative", padding: 0 }}><div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center", font: `800 60px ${DISPLAY}`, letterSpacing: "-.03em" }}>{n}</div><div style={{ position: "absolute", left: 70, top: 280 }}>{p}</div><div style={{ position: "absolute", left: 330, top: 175 }}><Noi c={c} size={56}>{t}</Noi></div><div style={{ position: "absolute", right: 50, bottom: 60, width: 300, textAlign: "center", font: `700 46px/1.3 ${FONT}`, color: i ? DO : C.ok }}>{i ? "im re" : "biết liền"}</div></Card></Pop>)}
      </Phase>
    </>
  );
};

/* ---------- 03 ---------- */
const TT: [string, number, string][] = [["completed", 45, C.acc], ["done", 30, SKY], ["paid", 25, EMERALD]];
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t6 = s(b, 6), t5 = s(b, 5), loc = w(b, 5, "completed");
  return (
    <>
      <Phase from={0} to={t2 - 2}><Mid at={0} top={150} size={64}>Còn <Acc>hai chỗ</Acc> dễ nhầm</Mid>{([["1", "chữ trong cột", s(b, 1)], ["2", "đường nối", s(b, 1) + 14]] as [string, string, number][]).map(([k, n, a], i) => <Pop key={k} at={a} style={{ left: 250 + i * 730, top: 330, width: 690 }}><Card style={{ height: 260, display: "flex", alignItems: "center", gap: 40, padding: "0 54px", boxSizing: "border-box", opacity: i ? 0.4 : 1 }}><span style={{ width: 110, height: 110, borderRadius: 55, background: C.acc, color: "#fff", display: "grid", placeItems: "center", font: `800 64px ${DISPLAY}` }}>{k}</span><span style={{ font: `800 62px ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{n}</span></Card></Pop>)}</Phase>
      <Phase from={t2} to={t6 - 2}>
        <Mid at={t2} top={80} size={56}><Swap at={t2} base={<>100 đơn thành công, <Acc>ba kiểu ghi</Acc></>} steps={[[t5, <>Lọc một chữ, <Acc c={DO}>rớt 55 đơn</Acc></>]]} /></Mid>
        {TT.map(([n, v, c], g) => { const st = g === 0 ? 0 : g === 1 ? 45 : 75, a = w(b, 4, ["45", "30", "25"][g]), mo = f >= loc && g > 0 ? 1 - grow(f, loc + 6, 14) * 0.82 : 1; return <React.Fragment key={n}>{Array.from({ length: v }, (_, i) => { const q = st + i; return <Pop key={i} at={a + Math.floor(i / 5)} style={{ left: 200 + (q % 20) * 52, top: 230 + Math.floor(q / 20) * 98 }} dist={8}><div style={{ width: 44, height: 82, borderRadius: 9, background: c, opacity: mo }} /></Pop>; })}<Pop at={a} style={{ left: 1310, top: 225 + g * 165, width: 460 }}><Card style={{ height: 145, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", boxSizing: "border-box", opacity: mo < 1 ? Math.max(0.35, mo) : 1 }}><span style={{ font: `700 46px ${MONO}`, color: c }}>{n}</span><span style={{ font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em" }}>{v}</span></Card></Pop></React.Fragment>; })}
        <Note left={200} top={760}>mỗi ô một đơn · số minh hoạ</Note>
      </Phase>
      <Phase from={t6}>
        <Mid at={t6} top={80} size={56}><Swap at={t6} base={<>2. <Acc>Đường nối</Acc></>} steps={[[s(b, 9), <>Hai đường, <Acc>hai con số</Acc></>], [s(b, 7), <>Đơn của <Acc>khách Hà Nội</Acc></>]]} /></Mid>
        <Pop at={t6} style={{ left: 170, top: 390, width: 330 }}><Card style={{ height: 220, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, font: `800 50px ${DISPLAY}` }}><Icon name="receipt" size={100} color={C.acc} />đơn hàng</Card></Pop>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>{([[330, w(b, 8, "người"), C.acc], [670, w(b, 8, "giao"), "#EA580C"]] as [number, number, string][]).map(([y, a, c]) => <path key={y} d={`M505 500 C620 500 620 ${y} 745 ${y}`} fill="none" stroke={c} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - grow(f, a, 14)} opacity={0 + (1 - 0) * ti(f, a)} />)}</svg>
        {([["người mua ở Hà Nội", 40, C.acc, w(b, 8, "người"), <Person key="p" size={170} look="long" shirt={C.acc} />], ["giao tới Hà Nội", 55, "#EA580C", w(b, 8, "giao"), <Icon key="i" name="box" size={150} color="#EA580C" />]] as [string, number, string, number, React.ReactNode][]).map(([n, v, c, a, ic], i) => <Pop key={n} at={a} style={{ left: 750, top: 205 + i * 340, width: 1000 }}><Card style={{ height: 250, display: "flex", alignItems: "center", gap: 36, padding: "0 44px", boxSizing: "border-box" }}><span style={{ width: 180, display: "grid", placeItems: "center" }}>{ic}</span><span style={{ font: `800 50px ${DISPLAY}`, letterSpacing: "-.03em", whiteSpace: "nowrap", flex: 1 }}>{n}</span><Pop at={s(b, 9) + i * 8} style={{ position: "relative", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em", color: c }}>{v}</Pop></Card></Pop>)}
        <Note left={750} top={810}>số đơn · số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t9 = s(b, 9), t11 = s(b, 11), sua = w(b, 3, "viết"), an = w(b, 7, "giấu");
  return (
    <>
      <Phase from={0} to={t2 - 2}><Mid at={0} top={100} size={60}><Swap at={0} base={<>Đổi <Acc>AI xịn hơn?</Acc></>} steps={[[s(b, 1), <>Danh bạ vậy, <Acc c={DO}>giỏi cũng chịu</Acc></>]]} /></Mid><Pop at={0} style={{ left: 330, top: 290 }}><May size={420} mood={f >= w(b, 1, "cũng") ? "sad" : "ok"} /></Pop><Pop at={w(b, 1, "Hà")} style={{ left: 930, top: 360, width: 640 }}><Card style={{ height: 240, display: "flex", alignItems: "center", gap: 40, padding: "0 50px", boxSizing: "border-box" }}><Mat h={HA[1]} size={150} /><span style={{ font: `800 100px ${DISPLAY}`, letterSpacing: "-.04em" }}>Hà 2 <span style={{ color: AMBER }}>?</span></span></Card></Pop></Phase>
      <Phase from={t2} to={t4 - 2}><Pop at={t2} style={{ left: 260, top: 100 }}><Dt at={[t2, t2, t2]} sua={sua} hot={f >= s(b, 3) ? 0 : -1} /></Pop><Pop at={t2 + 4} style={{ left: 1000, top: 300, font: `800 100px/1.2 ${DISPLAY}`, letterSpacing: "-.04em" }}>Sửa<br /><Acc>cuốn danh bạ</Acc></Pop><Note left={260} top={800}>tên minh hoạ, số đã che</Note></Phase>
      <Phase from={t4} to={t9 - 2}>
        <Mid at={t4} top={80} size={56}><Swap at={t4} base={<>Cột cũng <Acc>viết lại tên</Acc></>} steps={[[s(b, 7), <>Số cũ thì <Acc>giấu đi</Acc></>]]} /></Mid>
        {([["rev_amt", "Doanh thu thực", "đã trừ giảm giá, bỏ đơn huỷ", w(b, 5, "doanh")], ["gmv", "Tổng đơn đặt", "gồm cả đơn huỷ", w(b, 5, "doanh") + 14], ["amt_old", "", "", 1e9]] as [string, string, string, number][]).map(([n, m, d, a], i) => { const g = i === 2 ? grow(f, an, 14) : 0; return <Pop key={n} at={t4 + i * 5} style={{ left: 200, top: 210 + i * 195, width: 1520 }}><Card style={{ height: 170, display: "flex", alignItems: "center", gap: 36, padding: "0 44px", boxSizing: "border-box", opacity: 1 - g * 0.6, background: g > 0.5 ? "#E7E5E4" : undefined }}><span style={{ width: 330 }}><Cot n={n} size={52} /></span>{m && <Pop at={a} style={{ position: "relative", display: "flex", alignItems: "center", gap: 34 }}><span style={{ font: `800 60px ${DISPLAY}`, color: C.ink3 }}>→</span><span><span style={{ display: "block", font: `800 56px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color: C.accInk }}>{m}</span><Pop at={i ? a + 8 : s(b, 6)} style={{ position: "relative", font: `600 36px ${FONT}`, color: C.ink2 }}>{d}</Pop></span></Pop>}{i === 2 && <Pop at={an} style={{ position: "relative", marginLeft: 20 }}><Tag size={42} color={C.ink2} bg="#fff">đã giấu</Tag></Pop>}</Card></Pop>; })}
        <Note left={200} top={805}>tên cột minh hoạ</Note>
      </Phase>
      <Phase from={t9} to={t11 - 2}>
        <Mid at={t9} top={90} size={56}>Mập mờ chỗ nào, <Acc>chốt chỗ đó</Acc></Mid>
        <Pop at={t9 + 2} style={{ left: 200, top: 220, width: 1520 }}><Card style={{ height: 250, padding: "36px 50px", boxSizing: "border-box" }}><div style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}>Đơn thành công =</div><div style={{ display: "flex", gap: 26, marginTop: 28 }}>{TT.map(([n, , c], i) => <Pop key={n} at={w(b, 9, "những") + i * 6} style={{ position: "relative" }}><Cot n={n} size={50} c="#fff" bg={c} /></Pop>)}</div></Card></Pop>
        <Pop at={s(b, 10)} style={{ left: 200, top: 510, width: 1520 }}><Card style={{ height: 250, padding: "36px 50px", boxSizing: "border-box" }}><div style={{ font: `800 54px ${DISPLAY}`, letterSpacing: "-.03em" }}>Khách Hà Nội =</div><div style={{ display: "flex", gap: 60, marginTop: 34, font: `700 52px ${FONT}` }}><span style={{ color: C.accInk }}>người mua ở Hà Nội</span><span style={{ color: C.ink3 }}><Strike at={w(b, 10, "ghi")}>giao tới Hà Nội</Strike></span></div></Card></Pop>
      </Phase>
      <Phase from={t11}><Mid at={t11} top={110} size={60}><Swap at={t11} base={<>Bắt đầu từ số <Acc>hay bị hỏi</Acc></>} steps={[[s(b, 12), <>Không cần <Acc>sửa hết một lần</Acc></>]]} /></Mid>{["Doanh thu", "Số đơn", "Số khách"].map((n, i) => <Pop key={n} at={t11 + 4 + i * 6} style={{ left: 200 + i * 520, top: 290, width: 480 }}><Card style={{ height: 210, display: "grid", placeItems: "center", font: `800 68px ${DISPLAY}`, letterSpacing: "-.03em", outline: `6px solid ${C.acc}` }}>{n}</Card></Pop>)}{Array.from({ length: 24 }, (_, i) => <Pop key={i} at={t11 + 18 + i} style={{ left: 200 + (i % 12) * 127, top: 560 + Math.floor(i / 12) * 90 }}><div style={{ width: 110, height: 66, borderRadius: 14, background: "#E7E5E4" }} /></Pop>)}<Pop at={s(b, 12)} style={{ left: 0, right: 0, top: 750, textAlign: "center", font: `600 40px ${FONT}`, color: C.ink3 }}>mấy cột này, để từ từ</Pop></Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t3 = s(b, 3), t4 = s(b, 4), t7 = s(b, 7), t8 = s(b, 8), doi = w(b, 1, "tên"), an = w(b, 2, "ẩn"), Ch: React.FC<{ children: React.ReactNode; on?: boolean }> = ({ children, on }) => <span style={{ font: `700 42px ${FONT}`, color: C.accInk, background: C.accSoft, borderRadius: 16, padding: "10px 24px", outline: on ? `5px solid ${C.acc}` : undefined, whiteSpace: "nowrap" }}>{children}</span>;
  return (
    <>
      <Phase from={0} to={t3 - 2}><Pop at={0} style={{ left: 260, top: 100, width: 1400 }}><AppWindow title="Hồ sơ dữ liệu · Đơn hàng"><div style={{ padding: "26px 40px 34px" }}>{([["rev_amt", "Doanh thu thực"], ["total", "Tiền hàng trước giảm giá"], ["status", "Trạng thái đơn"], ["amt_old", ""]] as [string, string][]).map(([n, m], i) => { const a = doi + i * 9, hid = i === 3 && f >= an; return <div key={n} style={{ height: 146, borderTop: i ? `1px solid ${C.line}` : undefined, display: "flex", alignItems: "center", gap: 40, opacity: hid ? 0.45 : 1 }}><Icon name="sheet" size={76} color={hid ? C.ink3 : C.acc} />{m && f >= a ? <Pop at={a} style={{ position: "relative" }}><span style={{ font: `800 56px ${DISPLAY}`, letterSpacing: "-.03em" }}>{m}</span></Pop> : <span style={{ font: `700 52px ${MONO}`, color: C.ink2 }}>{n}</span>}{hid && <Pop at={an} style={{ position: "relative", marginLeft: "auto" }}><Tag size={36} color={C.ink2} bg="#E7E5E4">Đang ẩn</Tag></Pop>}</div>; })}</div></AppWindow></Pop><Note left={260} top={826}>màn hình minh hoạ</Note></Phase>
      <Phase from={t3} to={t4 - 2}><Mid at={t3} top={130} size={60}>Khai <Acc>một lần</Acc></Mid><Pop at={t3 + 4} style={{ left: 300, top: 280, width: 1320 }}><Card style={{ height: 380, padding: "50px 60px", boxSizing: "border-box", outline: `6px solid ${C.acc}` }}><div style={{ font: `800 76px ${DISPLAY}`, letterSpacing: "-.04em" }}>Doanh thu</div><Pop at={w(b, 3, "cộng")} style={{ position: "relative", font: `700 50px/1.7 ${FONT}`, marginTop: 16 }}>= tổng cột <Acc>Doanh thu thực</Acc></Pop><Pop at={w(b, 3, "chỉ")} style={{ position: "relative", font: `700 50px/1.7 ${FONT}` }}>chỉ tính <Acc>completed, done, paid</Acc></Pop></Card></Pop></Phase>
      <Phase from={t4} to={t7 - 2}>
        <Pop at={t4} style={{ left: 260, top: 100, width: 1400 }}><AppWindow title="Hỏi dữ liệu"><div style={{ height: 600, padding: "36px 50px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><span style={{ font: `600 46px ${FONT}`, background: C.acc, color: "#fff", borderRadius: "28px 28px 8px 28px", padding: "18px 34px" }}>doanh thu tháng này?</span></div>
          <Pop at={s(b, 5)} style={{ position: "relative", marginTop: 40, display: "flex", alignItems: "center", gap: 22 }}><span style={{ font: `600 42px ${FONT}`, color: C.ink3 }}>Đã hiểu là</span><Ch on={f >= s(b, 6)}>Doanh thu</Ch><Ch>tháng này</Ch></Pop>
          <Pop at={s(b, 5) + 10} style={{ position: "relative", marginTop: 34, font: `800 150px/1.1 ${DISPLAY}`, letterSpacing: "-.05em", color: f >= s(b, 6) ? "#E7E5E4" : undefined }}>100 <span style={{ fontSize: 70, color: pha(f, s(b, 6), C.ink3, "#E7E5E4") }}>triệu</span></Pop>
        </div></AppWindow></Pop>
        {f >= s(b, 6) && <Pop at={s(b, 6)} style={{ left: 690, top: 400, width: 520, zIndex: 3 }}><Card style={{ padding: "14px 0", boxShadow: "0 24px 60px -16px rgba(12,10,9,.4)" }}>{["Doanh thu", "Số đơn", "Số khách"].map((n, i) => <div key={n} style={{ height: 80, display: "flex", alignItems: "center", padding: "0 34px", font: `700 42px ${FONT}`, background: i === 0 ? C.accSoft : undefined, color: i === 0 ? C.accInk : C.ink }}>{n}</div>)}</Card></Pop>}<Note left={260} top={790}>màn hình & số minh hoạ</Note>
      </Phase>
      <Phase from={t7} to={t8 - 2}><Pop at={t7} style={{ left: 260, top: 110, width: 1400 }}><AppWindow title="Hỏi dữ liệu"><div style={{ height: 480, padding: "40px 50px", boxSizing: "border-box" }}><div style={{ display: "flex", justifyContent: "flex-end" }}><span style={{ font: `600 46px ${FONT}`, background: C.acc, color: "#fff", borderRadius: "28px 28px 8px 28px", padding: "18px 34px" }}>lợi nhuận tháng này?</span></div><Pop at={w(b, 7, "chưa")} style={{ position: "relative", marginTop: 70, display: "inline-block" }}><span style={{ font: `700 52px ${FONT}`, color: "#B45309", background: "#FEF3C7", borderRadius: 24, padding: "24px 40px", display: "inline-block" }}>Chưa làm được: lợi nhuận</span></Pop><Pop at={w(b, 7, "gần")} style={{ position: "relative", marginTop: 34, font: `600 42px ${FONT}`, color: C.ink3 }}>chưa có cột giá vốn, <Strike at={w(b, 7, "gần") + 8}>lấy doanh thu thế vào</Strike></Pop></div></AppWindow></Pop><Note left={260} top={680}>màn hình minh hoạ</Note></Phase>
      <Phase from={t8}><Mid at={t8} top={110} size={60}><Swap at={t8} base={<>Khai nhầm thì <Acc c={DO}>nhầm đều đều</Acc></>} steps={[[s(b, 9), <>Người khai = <Acc>người hiểu số</Acc></>]]} /></Mid><Pop at={t8} style={{ left: 330, top: 280, width: 700 }}><Card style={{ height: 380, padding: "44px 54px", boxSizing: "border-box" }}><div style={{ font: `800 66px ${DISPLAY}`, letterSpacing: "-.03em" }}>Doanh thu</div><div style={{ font: `700 44px/1.9 ${FONT}`, whiteSpace: "nowrap" }}>= tổng cột {f >= s(b, 9) ? <Acc c={C.ok}>Doanh thu thực</Acc> : <Acc c={DO}>gmv</Acc>}</div><div style={{ display: "flex", gap: 24, marginTop: 20 }}>{[0, 1, 2].map((i) => <Pop key={i} at={t8 + 10 + i * 6} style={{ position: "relative" }}><Tag size={42} color={pha(f, s(b, 9), DO, C.ok)} bg={f >= s(b, 9) ? "#ECFDF5" : "#FEF2F2"}>{f >= s(b, 9) ? 100 : 125}</Tag></Pop>)}</div></Card></Pop><Pop at={s(b, 9)} style={{ left: 1170, top: 270 }}><Person size={420} look="glasses" shirt={C.acc} mood="happy" /></Pop><Note left={330} top={700}>triệu đồng · số minh hoạ</Note></Phase>
    </>
  );
};

/* ---------- 05 ---------- */
const B05: React.FC = () => {
  const b = "05";
  const t1 = s(b, 1), t2 = s(b, 2);
  return (
    <>
      <Phase from={0} to={t1 - 2}><Pop at={0} style={{ left: 0, right: 0, top: 260, textAlign: "center", font: `800 90px ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink3 }}>Con số lạ?</Pop><Pop at={w(b, 0, "khoan")} style={{ left: 0, right: 0, top: 400, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.05em" }}>Khoan chê <Acc>AI dở</Acc></Pop></Phase>
      <Phase from={t1} to={t2 - 2}><Pop at={w(b, 1, "em")} style={{ left: 0, right: 0, top: 140, textAlign: "center" }}><Noi c={C.accInk} size={80}>Em vừa gọi Hà nào vậy?</Noi></Pop>{HA.map((h, i) => <Pop key={h.n} at={t1 + i * 5} style={{ left: 260 + i * 490, top: 370, width: 420, textAlign: "center" }}><Person size={370} look={h.look} shirt={h.c} /><div style={{ font: `800 56px ${DISPLAY}`, marginTop: 6 }}>{h.n}</div></Pop>)}</Phase>
      <Phase from={t2}><OutroCard at={t2} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Schema linking" },
  "02": { S: B02, tag: "Ba cột, ba số" },
  "03": { S: B03, tag: "Hai chỗ dễ nhầm" },
  "04": { S: B04, tag: "Sửa danh bạ" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_DANHBA = LV.total;
export const LongDanhBa = LV.Video;
