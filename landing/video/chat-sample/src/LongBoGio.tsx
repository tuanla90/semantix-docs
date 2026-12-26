import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Card, UserBubble } from "./kit";
import { lerp } from "./ScenesV3";
import { Swap,
  SKY, EMERALD, AMBER, ROSE, Phase, Pop, Acc, Tag, Mid, Note,
  loadSlug, makeLongVideo, AppWindow, OutroCard, SceneMap, joinPhrase,
} from "./longkit";
import { Icon, Person } from "./illus";
import { Gio, It } from "./LongGioHang";
import TJ from "../../videos/gio-hang-bo-quen/timings.json";
import BJ from "../../videos/gio-hang-bo-quen/beats.json";
import { ti } from "./mem";

/* BẢN DÀI "Giỏ hàng bỏ quên: hòn đá trước nút thanh toán" (slug gio-hang-bo-quen). Kịch bản mới viết từ blog, CHƯA thu voice:
   timings ước lượng. Phễu 10.000 6.000 4.000 1.800 1.500; MB + PC cộng lại đúng bằng phễu. Nguồn docs beat 04b trong content.py. */
const { TM, BEATS, s, w } = loadSlug(TJ, BJ, "gio-hang-bo-quen");
([["Mười nghìn", "10.000"], ["Sáu nghìn", "6.000"], ["Bốn nghìn", "4.000"], ["một nghìn tám", "1.800"], ["một nghìn rưỡi", "1.500"], ["mười phần trăm", "10%"], ["Một trăm người", "100 người"], ["một trăm người", "100 người"], ["mười hai người", "12 người"]] as [string, string][]).forEach(([p, t]) => joinPhrase(TM, p.split(" "), t));

const FUN: [string, number][] = [["Bỏ vào giỏ", 10000], ["Mở trang thanh toán", 6000], ["Gõ địa chỉ", 4000], ["Thấy phí ship, đi tiếp", 1800], ["Đặt đơn", 1500]];
const nf = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ".");
const Da: React.FC<{ size?: number }> = ({ size = 160 }) => <svg width={size} height={size * 0.62} viewBox="0 0 160 99"><ellipse cx={80} cy={94} rx={78} ry={5} fill="#1C1008" opacity={0.16} /><path d="M8 92 Q2 62 28 50 Q36 18 74 14 Q112 4 130 38 Q158 52 152 92 Z" fill="#8B95A3" /><path d="M94 10 Q120 14 130 38 Q158 52 152 92 H84 Q128 66 94 10Z" fill="#1E293B" opacity={0.25} /><path d="M28 50 Q36 18 74 14 Q88 10 98 14 Q74 26 66 50 Q46 46 28 50Z" fill="#fff" opacity={0.3} /><path d="M66 50 L82 66 L78 88 M82 66 L104 60" fill="none" stroke="#5B6573" strokeWidth={4} strokeLinecap="round" /><path d="M14 92 q4 -14 12 -2 M136 92 q5 -16 13 -2" stroke="#65A30D" strokeWidth={5} fill="none" strokeLinecap="round" /></svg>;
/** màn hình điện thoại checkout; step 0 giỏ, 1 địa chỉ, 2 nút thanh toán */
const Dt: React.FC<{ h?: number; children: React.ReactNode }> = ({ h = 600, children }) => <div style={{ width: h * 0.56, height: h, borderRadius: 46, border: "12px solid #292524", background: "#fff", padding: 26, boxSizing: "border-box", position: "relative" }}><div style={{ width: 90, height: 14, borderRadius: 9, background: "#292524", margin: "-8px auto 20px" }} />{children}</div>;
const Nut: React.FC<{ t: string; c?: string; size?: number }> = ({ t, c = C.acc, size = 30 }) => <div style={{ background: c, color: "#fff", borderRadius: 18, padding: `${size * 0.6}px 0`, textAlign: "center", font: `700 ${size}px ${FONT}` }}>{t}</div>;
const Dong: React.FC<{ t: string; v: string; hot?: boolean }> = ({ t, v, hot }) => <div style={{ display: "flex", justifyContent: "space-between", font: `600 26px ${FONT}`, color: hot ? C.bad : C.ink2, padding: "9px 0" }}><span>{t}</span><b>{v}</b></div>;

/* ---------- 00 ---------- */
const B00: React.FC = () => {
  const b = "00";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), go1 = w(b, 1, "thoát"), go2 = s(b, 3);
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 420, top: 110 }}><Dt h={680}><div style={{ height: 520, overflow: "hidden" }}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, transform: `translateY(${-lerp(f, s(b, 1), go1, 0, 300)}px)` }}>{(["kem", "tay", "sua", "bim", "mi", "tui", "tay", "kem"] as const).map((k, i) => <div key={i} style={{ background: "#F5F5F4", borderRadius: 18, height: 190, display: "grid", placeItems: "center" }}><It k={k} size={90} /></div>)}</div></div></Dt></Pop>
        <Pop at={s(b, 1)} style={{ left: 1010 + lerp(f, go1, go1 + 22, 0, 700), top: 230 }}><Person size={440} shirt={SKY} look="short" mood="neutral" /></Pop>
        <Pop at={s(b, 1)} style={{ left: 1090, top: 150 }}><Tag color="#0369A1" bg="#E0F2FE" size={40}>lướt vài tấm hình</Tag></Pop>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Pop at={t2} style={{ left: 420, top: 110 }}><Dt h={680}>{([["kem", w(b, 2, "chọn")], ["tay", w(b, 2, "bỏ")]] as ["kem" | "tay", number][]).map(([k, at]) => <Pop key={k} at={at} style={{ position: "relative", display: "flex", alignItems: "center", gap: 20, background: "#F5F5F4", borderRadius: 18, padding: 14, marginBottom: 14 }}><It k={k} size={70} /><div style={{ flex: 1 }}><div style={{ height: 16, borderRadius: 8, background: "#D6D3D1" }} /><div style={{ height: 14, width: "60%", borderRadius: 8, background: "#E7E5E4", marginTop: 12 }} /></div></Pop>)}<Pop at={w(b, 2, "gõ")} style={{ position: "relative", border: `3px solid ${C.acc}`, borderRadius: 16, padding: "16px 18px", font: `600 26px ${FONT}`, height: 64, boxSizing: "border-box", whiteSpace: "nowrap", overflow: "hidden" }}>{"12 Lê Lợi, Đà Nẵng".slice(0, Math.max(0, Math.floor((f - w(b, 2, "gõ")) * 0.8)))}</Pop><div style={{ position: "absolute", left: 26, right: 26, bottom: 34 }}><Nut t="Thanh toán" /></div></Dt></Pop>
        <Pop at={t2} style={{ left: 1010 + lerp(f, go2 + 6, go2 + 34, 0, 750), top: 230 }}><Person size={440} shirt={ROSE} look="long" mood={f >= go2 ? "worried" : "happy"} /></Pop>
        <Pop at={w(b, 3, "trước")} style={{ left: 1000, top: 380, font: `800 64px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>ngay trước nút<br /><Acc c={C.bad}>Thanh toán</Acc></Pop>
        <Note left={420} top={805}>tình huống minh hoạ</Note>
      </Phase>
      <Phase from={t4}>
        <Mid at={t4} top={120} size={56}>Bạn <Acc>tiếc ai</Acc> hơn?</Mid>
        {([["xem rồi đi", SKY, "short"], ["bỏ giỏ, gõ địa chỉ", ROSE, "long"]] as [string, string, "short" | "long"][]).map(([t, c, l], i) => <Pop key={t} at={t4 + i * 5} style={{ left: 330 + i * 660, top: 230, width: 600 }}><Card style={{ padding: 34, height: 420, boxSizing: "border-box", textAlign: "center", outline: i && f >= s(b, 5) ? `6px solid ${ROSE}` : undefined }}><div style={{ display: "grid", placeItems: "center" }}><Person size={260} shirt={c} look={l} mood="neutral" /></div><div style={{ font: `700 42px ${FONT}`, marginTop: 24 }}>{t}</div></Card></Pop>)}
        <Pop at={w(b, 6, "tiền")} style={{ left: 330, top: 690, width: 600, display: "flex", gap: 20, alignItems: "center", justifyContent: "center" }}><Icon name="money" size={110} color={EMERALD} /><span style={{ font: `700 42px ${FONT}` }}>tiền quảng cáo</span></Pop><Pop at={w(b, 6, "tiền") + 8} style={{ left: 990, top: 720, width: 600, textAlign: "center", font: `800 56px ${DISPLAY}`, color: C.ink3 }}>0 đồng?</Pop>
      </Phase>
    </>
  );
};

/* ---------- 01 ---------- */
const B01: React.FC = () => {
  const b = "01";
  const f = useCurrentFrame();
  const t3 = s(b, 3), rate = s(b, 10), hot = s(b, 11);
  const at = [s(b, 4), s(b, 5), s(b, 6), s(b, 8), s(b, 9)], RT = ["60%", "67%", "45%", "83%"];
  const px = lerp(f, 8, s(b, 2), 240, 960);
  return (
    <>
      <Phase from={0} to={t3 - 2}>
        <div style={{ position: "absolute", left: 220, right: 220, top: 650, height: 10, borderRadius: 6, background: "#D6D3D1" }} />
        <Pop at={0} style={{ left: 1440, top: 540 }}><div style={{ width: 260 }}><Nut t="Thanh toán" size={36} /></div></Pop>
        <div style={{ position: "absolute", left: px, top: 340 + (f < s(b, 2) ? Math.abs(Math.sin(f / 5)) * -12 : 0), transform: `rotate(${lerp(f, s(b, 2), s(b, 2) + 12, 0, 12)}deg)`, transformOrigin: "80% 100%" }}><Person size={300} shirt={ROSE} look="long" mood={f >= s(b, 2) ? "worried" : "happy"} /></div>
        <Pop at={s(b, 2) - 4} style={{ left: 1210, top: 552 }}><Da size={170} /></Pop>
        {[["biết shop", "biết"], ["thích món đó", "thích"], ["định rút ví", "định"]].map(([t, k], i) => <Pop key={t} at={w(b, 1, k)} style={{ left: 330 + i * 430, top: 190 }}><Tag color={C.ok} bg="#ECFDF5" size={42}>{t}</Tag></Pop>)}
        <Pop at={w(b, 2, "hòn")} style={{ left: 1290, top: 430 }}><Tag color={C.bad} bg="#FEF2F2" size={40}>hòn đá phút chót</Tag></Pop>
      </Phase>
      <Phase from={t3}>
        <Mid at={t3} top={95} size={48}><Swap at={t3} base={<>Đếm <Acc>từng bước</Acc></>} steps={[[hot, <>Hòn đá: <Acc c={C.bad}>phí ship hiện ra quá muộn</Acc></>]]} /></Mid>
        {FUN.map(([t, n], i) => { const W = n * 0.096 * lerp(f, at[i], at[i] + 14, 0, 1); return <React.Fragment key={t}><Pop at={at[i]} style={{ left: 190, top: 206 + i * 120, width: 380, textAlign: "right", font: `700 34px/76px ${FONT}` }}>{t}</Pop><div style={{ position: "absolute", left: 610, top: 206 + i * 120, height: 76, width: W, borderRadius: 14, background: i === 3 ? (f >= hot ? C.bad : "#A78BFA") : "#A78BFA" }} /><Pop at={at[i] + 6} style={{ left: 630 + n * 0.096, top: 206 + i * 120, font: `800 44px/76px ${DISPLAY}` }}>{nf(n)}</Pop>{i > 0 && <Pop at={rate + i * 3} style={{ left: 640, top: 281 + (i - 1) * 120, font: `700 28px/46px ${FONT}`, color: i === 3 ? C.bad : C.ink3 }}>↓ còn {RT[i - 1]}</Pop>}</React.Fragment>; })}
        <Pop at={s(b, 7)} style={{ left: 1100, top: 552 }}><Tag color="#fff" bg={C.bad} size={36}>+ phí ship 35.000đ</Tag></Pop>
        <Pop at={s(b, 12)} style={{ left: 1520, top: 540 }}><Da size={170} /></Pop>
        <Note left={610} top={815}>số minh hoạ</Note>
      </Phase>
    </>
  );
};

/* ---------- 02 ---------- */
const B02: React.FC = () => {
  const b = "02";
  const f = useCurrentFrame();
  const T = [s(b, 1), s(b, 3), s(b, 5), s(b, 7)], F = [s(b, 2), s(b, 4), s(b, 6), s(b, 8)];
  const LB: [string, string][] = [["thấy phí ship", "hiện phí từ trang sản phẩm"], ["bắt đăng ký", "mua luôn, đăng ký sau"], ["chọn cách trả tiền", "thêm trả khi nhận, quét mã"], ["rớt sạch ở một ô", "bấm thử trên điện thoại thật"]];
  return (
    <>
      <Mid at={0} top={95} size={48}>Mỗi chỗ rớt, <Acc>một thuốc khác</Acc></Mid>
      {LB.map(([t, fix], i) => { const ok = f >= F[i]; return <Pop key={t} at={T[i]} style={{ left: 170 + i * 402, top: 190, width: 374 }}><Card style={{ padding: 24, height: 600, boxSizing: "border-box", textAlign: "center" }}><div style={{ font: `700 36px ${FONT}`, height: 60 }}>{t}</div>
        <div style={{ margin: "0 auto", width: 250, height: 330, borderRadius: 30, border: "9px solid #292524", padding: 18, boxSizing: "border-box", textAlign: "left", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {i === 0 && <><div style={{ display: "grid", placeItems: "center" }}><It k="kem" size={ok ? 90 : 60} /></div><div><Dong t="Kem" v="180k" />{ok ? <Dong t="Ship" v="35k" /> : <Dong t="Ship" v="+35k" hot />}</div><Nut t={ok ? "Thêm vào giỏ" : "Thanh toán"} size={22} /></>}
          {i === 1 && <><div>{(ok ? ["Tên", "Địa chỉ"] : ["Email", "Mật khẩu", "Nhập lại"]).map((q) => <div key={q} style={{ border: "2px solid #D6D3D1", borderRadius: 11, padding: "11px 13px", font: `600 21px ${FONT}`, color: C.ink3, marginBottom: 11 }}>{q}</div>)}</div><Nut t={ok ? "Mua luôn" : "Đăng ký"} c={ok ? EMERALD : "#A8A29E"} size={24} /></>}
          {i === 2 && <><div>{(ok ? ["Thẻ", "Khi nhận hàng", "Quét mã QR"] : ["Thẻ"]).map((q, k) => <div key={q} style={{ display: "flex", alignItems: "center", gap: 12, border: `2px solid ${k ? EMERALD : "#D6D3D1"}`, borderRadius: 11, padding: "12px 11px", font: `600 21px ${FONT}`, marginBottom: 11 }}><span style={{ width: 18, height: 18, borderRadius: 12, border: `3px solid ${k ? EMERALD : "#A8A29E"}` }} />{q}</div>)}</div><Nut t="Trả tiền" size={24} /></>}
          {i === 3 && <><div /><div style={{ transform: f >= F[3] ? `translateX(${Math.sin((f - F[3]) * 0.9) * 8 * Math.max(0, 1 - (f - F[3]) / 24)}px)` : undefined }}><Nut t={f >= s(b, 9) ? "Nút hư" : "Tiếp tục"} c={f >= s(b, 9) ? C.bad : C.acc} size={26} /></div><div style={{ textAlign: "center", font: `800 44px ${DISPLAY}`, color: C.bad }}>100% rớt</div></>}
        </div>
        <Pop at={F[i]} style={{ position: "relative", marginTop: 24, background: "#ECFDF5", color: "#047857", borderRadius: 18, padding: "16px 14px", font: `700 32px/1.3 ${FONT}` }}>{fix}</Pop></Card></Pop>; })}
      <Note left={170} top={815}>giao diện minh hoạ</Note>
    </>
  );
};

/* ---------- 03 ---------- */
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4), t7 = s(b, 7), t9 = s(b, 9);
  const Ma: React.FC<{ size?: number }> = ({ size = 1 }) => <div style={{ width: 380 * size, background: AMBER, borderRadius: 24 * size, padding: `${28 * size}px 0`, textAlign: "center", color: "#fff", font: `800 ${76 * size}px ${DISPLAY}`, border: `${5 * size}px dashed #FEF3C7`, boxSizing: "border-box" }}>−10%</div>;
  return (
    <>
      <Phase from={0} to={t2 - 2}><Pop at={0} style={{ left: 300, top: 250 }}><Gio size={520} items={[{ k: "kem", at: 0 }, { k: "tay", at: 0 }]} /></Pop><Pop at={w(b, 1, "gửi")} style={{ left: 1130, top: 330 }}><div style={{ transform: "rotate(-4deg)" }}><Ma size={1.3} /></div></Pop><Pop at={w(b, 1, "gửi")} style={{ left: 900, top: 360, font: `800 100px ${FONT}`, color: C.ink3 }}>→</Pop></Phase>
      <Phase from={t2} to={t4 - 2}>
        <Mid at={t2} top={110} size={48}><Swap at={t2} base={<>Tuần đầu: <Acc>đơn tăng</Acc></>} steps={[[s(b, 3), <>Vài tuần sau: <Acc c={C.bad}>bỏ giỏ nhiều hơn trước</Acc></>]]} /></Mid>
        <svg width={1920} height={880} style={{ position: "absolute", left: 0, top: 0 }}><path d="M360 230 V700 H1580" fill="none" stroke="#A8A29E" strokeWidth={5} />{[60, 60, 61, 64, 68, 72, 75].map((v, i) => { const a = i < 2 ? t2 : s(b, 3) + (i - 2) * 4, h = v * 5.4 * lerp(f, a, a + 12, 0, 1); return <g key={i}><rect x={420 + i * 164} y={697 - h} width={100} height={h} rx={12} fill={i < 3 ? "#D6D3D1" : C.bad} opacity={i < 3 ? 1 : 0.5 + i * 0.07} /><text x={470 + i * 164} y={742} textAnchor="middle" style={{ font: `600 28px ${FONT}` }} fill={C.ink3} opacity={0 + (1 - 0) * ti(f, a)}>{i < 1 ? "trước" : `tuần ${i}`}</text><text x={470 + i * 164} y={682 - h} textAnchor="middle" style={{ font: `800 34px ${DISPLAY}` }} opacity={0 + (1 - 0) * ti(f, a + 8)}>{v}%</text></g>; })}</svg>
        <Pop at={w(b, 2, "đơn")} style={{ left: 420, top: 230 }}><Tag color={C.ok} bg="#ECFDF5" size={38}>+ đơn</Tag></Pop>
        <Note left={360} top={790}>tỷ lệ bỏ giỏ · số minh hoạ</Note>
      </Phase>
      <Phase from={t4} to={t7 - 2}>
        <Mid at={t4} top={110} size={50}>Khách <Acc>học rất lẹ</Acc></Mid>
        {([["bỏ vào giỏ", w(b, 5, "bỏ")], ["thoát ra", w(b, 5, "thoát")], ["chờ chút", w(b, 5, "chờ")], ["có mã", w(b, 5, "có")]] as [string, number][]).map(([t, at], i) => <Pop key={t} at={at} style={{ left: 200 + i * 390, top: 230, width: 350 }}><Card style={{ padding: 26, height: 340, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between" }}><div style={{ height: 210, display: "grid", placeItems: "center" }}>{i === 0 ? <Gio size={220} items={[{ k: "kem", at: 0 }]} /> : i === 1 ? <Person size={200} shirt={ROSE} look="long" mood="neutral" /> : i === 2 ? <Icon name="clock" size={170} color={SKY} /> : <Ma size={0.68} />}</div><div style={{ font: `700 40px ${FONT}` }}>{t}</div></Card></Pop>)}
        <Pop at={s(b, 6)} style={{ left: 0, right: 0, top: 660, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={46}>ai mua thẳng mới là người mua hớ</Tag></Pop>
      </Phase>
      <Phase from={t7} to={t9 - 2}><Pop at={t7} style={{ left: 0, right: 0, top: 240, textAlign: "center", font: `800 72px ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink3 }}>không cứu giỏ hàng nữa</Pop><Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 400, textAlign: "center", font: `800 120px ${DISPLAY}`, letterSpacing: "-.04em" }}>Đang <Acc c={C.bad}>dạy khách bỏ giỏ</Acc></Pop></Phase>
      <Phase from={t9}>
        <div style={{ position: "absolute", left: 220, right: 220, top: 650, height: 10, borderRadius: 6, background: "#D6D3D1" }} />
        <Pop at={t9} style={{ left: 480 + lerp(f, w(b, 9, "dẹp") + 14, w(b, 9, "dẹp") + 44, 0, 560), top: 350 }}><Person size={300} shirt={ROSE} look="long" mood={f >= w(b, 9, "dẹp") ? "happy" : "worried"} /></Pop>
        <div style={{ position: "absolute", left: 860, top: 552, transform: `translate(${lerp(f, w(b, 9, "dẹp"), w(b, 9, "dẹp") + 16, 0, 500)}px, ${lerp(f, w(b, 9, "dẹp"), w(b, 9, "dẹp") + 16, 0, -420)}px) rotate(${lerp(f, w(b, 9, "dẹp"), w(b, 9, "dẹp") + 16, 0, 200)}deg)`, opacity: 1 - lerp(f, w(b, 9, "dẹp") + 8, w(b, 9, "dẹp") + 18, 0, 1) }}><Da size={170} /></div>
        <Pop at={t9} style={{ left: 1440, top: 540 }}><div style={{ width: 260 }}><Nut t="Thanh toán" size={36} /></div></Pop>
        <Pop at={w(b, 9, "dẹp")} style={{ left: 0, right: 0, top: 170, textAlign: "center", font: `800 86px ${DISPLAY}`, letterSpacing: "-.04em" }}><Acc>Dẹp hòn đá đó</Acc></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04 ---------- */
const B04: React.FC = () => {
  const b = "04";
  const f = useCurrentFrame();
  const t5 = s(b, 5), t10 = s(b, 10);
  return (
    <>
      <Phase from={0} to={t5 - 2}>
        <Mid at={0} top={110} size={50}>Bỏ giỏ <Acc>chưa chắc là mất</Acc></Mid>
        <Pop at={s(b, 1)} style={{ left: 260, top: 230 }}><div style={{ width: 640, height: 480, background: "#FEFCE8", border: "3px solid #FDE68A", borderRadius: 22, padding: "44px 56px", boxSizing: "border-box" }}><div style={{ font: `800 46px ${DISPLAY}`, marginBottom: 20 }}>Để dành</div>{(["kem", "tay"] as const).map((k, i) => <div key={k} style={{ display: "flex", alignItems: "center", gap: 30, borderBottom: "3px solid #FDE68A", padding: "14px 0" }}><It k={k} size={70} /><span style={{ font: `600 38px ${FONT}` }}>{i ? "nước tẩy trang" : "kem chống nắng"}</span></div>)}<Pop at={s(b, 2)} style={{ position: "relative", marginTop: 22, font: `700 36px ${FONT}`, color: "#92400E" }}>→ lãnh lương mua</Pop></div></Pop>
        <Pop at={s(b, 3)} style={{ left: 1020, top: 270, width: 640 }}><div style={{ background: "#fff", border: `2px solid ${C.line}`, borderRadius: 30, padding: "34px 40px", boxShadow: "0 16px 40px rgba(0,0,0,.08)" }}><div style={{ font: `600 30px ${FONT}`, color: C.ink3 }}>Tin nhắn từ shop</div><Pop at={s(b, 4)} style={{ position: "relative", font: `700 44px/1.35 ${FONT}`, marginTop: 14 }}>“Giỏ hàng của bạn vẫn còn đây.”</Pop></div></Pop>
        <Pop at={w(b, 3, "đủ")} style={{ left: 1020, top: 580 }}><Tag color={C.ok} bg="#ECFDF5" size={42}>nhắc nhẹ là đủ</Tag></Pop>
      </Phase>
      <Phase from={t5} to={t10 - 2}>
        <Mid at={t5} top={105} size={50}><Swap at={t5} base={<>Đo cho <Acc>đúng</Acc></>} steps={[[s(b, 7), <>Khoan <Acc>nhận công</Acc></>]]} /></Mid>
        {([["Được nhắc", 12, EMERALD, s(b, 6), w(b, 6, "12")], ["Không nhắc", 8, SKY, s(b, 8), s(b, 9)]] as [string, number, string, number, number][]).map(([t, n, c, at, a2], i) => <Pop key={t} at={at} style={{ left: 260 + i * 720, top: 210, width: 680 }}><Card style={{ padding: 36, height: 540, boxSizing: "border-box" }}><div style={{ font: `800 44px ${DISPLAY}` }}>{t} <span style={{ color: C.ink3, font: `600 34px ${FONT}` }}>100 người</span></div><div style={{ display: "grid", gridTemplateColumns: "repeat(20, 1fr)", gap: 8, marginTop: 28 }}>{Array.from({ length: 100 }, (_, k) => <span key={k} style={{ height: 22, borderRadius: 14, background: k < n && f >= a2 + k ? c : "#E7E5E4" }} />)}</div><Pop at={a2} style={{ position: "relative", marginTop: 30, display: "flex", alignItems: "baseline", gap: 24 }}><span style={{ font: `800 160px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: c }}>{n}</span><span style={{ font: `700 40px ${FONT}` }}>{i ? "tự quay lại" : "quay lại mua"}</span></Pop></Card></Pop>)}
        <Note left={260} top={790}>số minh hoạ</Note>
      </Phase>
      <Phase from={t10}><Pop at={t10} style={{ left: 0, right: 0, top: 230, textAlign: "center", font: `800 210px/1.1 ${DISPLAY}`, letterSpacing: "-.05em" }}>12 − 8 = <Acc>4</Acc></Pop><Pop at={t10 + 10} style={{ left: 0, right: 0, top: 530, textAlign: "center", font: `700 50px ${FONT}`, color: C.ink2 }}>đơn thật sự nhờ tin nhắn</Pop></Phase>
    </>
  );
};

/* ---------- 04b ---------- */
const MB = [7000, 4000, 2520, 1000, 820], PC = [3000, 2000, 1480, 800, 680];
const B04b: React.FC = () => {
  const b = "04b";
  const f = useCurrentFrame();
  const t2 = s(b, 2), t4 = s(b, 4);
  const EV = ["add_to_cart", "checkout_start", "address_done", "shipping_seen", "purchase"];
  return (
    <>
      <Phase from={0} to={t2 - 2}>
        <Pop at={0} style={{ left: 330, top: 170, width: 1260 }}><AppWindow title="Chat" style={{ position: "relative" }}><div style={{ padding: 44, height: 460, boxSizing: "border-box" }}><Pop at={w(b, 1, "khách")} style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}><UserBubble>Khách rớt nhiều nhất ở bước nào? Tách điện thoại với máy tính</UserBubble></Pop></div></AppWindow></Pop>
        <Pop at={w(b, 0, "SME")} style={{ left: 330, top: 730 }}><Tag size={36}>từ gói SME Growth</Tag></Pop>
      </Phase>
      <Phase from={t2} to={t4 - 2}>
        <Pop at={t2} style={{ left: 230, top: 110, width: 1460 }}><AppWindow title="Funnel" style={{ position: "relative" }}><div style={{ padding: "30px 44px", height: 660, boxSizing: "border-box", display: "flex", gap: 60 }}>{([["Điện thoại", MB, "#A78BFA"], ["Máy tính", PC, "#7DD3FC"]] as [string, number[], string][]).map(([t, d, c], g) => <div key={t} style={{ flex: 1 }}><div style={{ font: `800 40px ${DISPLAY}`, marginBottom: 18 }}>{t}</div>{d.map((n, i) => { const r = i ? Math.round(n / d[i - 1] * 100) : 100, hot = i === 3 && f >= s(b, 3); return <div key={i} style={{ marginBottom: 14 }}><div style={{ display: "flex", justifyContent: "space-between", font: `600 27px ${FONT}`, color: C.ink2 }}><span>{["Bỏ vào giỏ", "Mở trang thanh toán", "Gõ địa chỉ", "Qua phí ship", "Đặt đơn"][i]}</span><span><b style={{ color: C.ink }}>{nf(n)}</b>{i > 0 && <b style={{ color: hot ? C.bad : C.ink3, marginLeft: 18 }}>còn {r}%</b>}</span></div><div style={{ height: 46, marginTop: 6, width: `${n / d[0] * 100 * lerp(f, t2 + 4 + i * 5 + g * 3, t2 + 18 + i * 5 + g * 3, 0, 1)}%`, background: hot ? (g ? "#FCA5A5" : C.bad) : c, borderRadius: 10 }} /></div>; })}</div>)}</div></AppWindow></Pop>
        <Note left={230} top={840}>màn hình & số minh hoạ · thanh tính theo % của từng thiết bị</Note>
      </Phase>
      <Phase from={t4}>
        <Mid at={t4} top={120} size={50}>Điều kiện: web phải <Acc>ghi lại từng bước</Acc></Mid>
        <Pop at={w(b, 4, "ghi")} style={{ left: 260, top: 230, width: 700 }}><Card style={{ padding: "26px 44px", height: 480, boxSizing: "border-box" }}><div style={{ font: `800 40px ${DISPLAY}`, color: C.ok, marginBottom: 10 }}>Nhật ký từng bước</div>{EV.map((e, i) => <Pop key={e} at={w(b, 4, "ghi") + i * 4} style={{ position: "relative", display: "flex", justifyContent: "space-between", font: `600 32px ${FONT}`, padding: "15px 0", borderTop: `1px solid ${C.line}` }}><span>khách 0412</span><span style={{ color: C.accInk }}>{e}</span></Pop>)}</Card></Pop>
        <Pop at={s(b, 5)} style={{ left: 1010, top: 230, width: 650 }}><Card style={{ padding: "26px 44px", height: 480, boxSizing: "border-box" }}><div style={{ font: `800 40px ${DISPLAY}`, color: C.bad, marginBottom: 10 }}>Chỉ có danh sách đơn</div>{["đơn 1187", "đơn 1188", "đơn 1189"].map((e) => <div key={e} style={{ font: `600 32px ${FONT}`, padding: "15px 0", borderTop: `1px solid ${C.line}` }}>{e}</div>)}<Pop at={w(b, 5, "người")} style={{ position: "relative", marginTop: 26, border: "3px dashed #FCA5A5", borderRadius: 18, padding: "20px 24px", font: `700 34px ${FONT}`, color: C.bad }}>người bỏ giỏ: không thấy</Pop></Card></Pop>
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
        <Pop at={w(b, 0, "mấy")} style={{ left: 230, top: 260 }}><Gio size={520} items={[{ k: "kem", at: 0 }, { k: "tay", at: 0 }]} /></Pop>
        <Pop at={0} style={{ left: 880, top: 210, width: 860, font: `800 74px/1.25 ${DISPLAY}`, letterSpacing: "-.03em" }}>Nhìn lại mấy cái giỏ <Acc>trước cửa</Acc></Pop>
        <Pop at={s(b, 1)} style={{ left: 880, top: 450, font: `700 54px ${FONT}` }}>Vấp ở bước nào?</Pop><Pop at={s(b, 2)} style={{ left: 880, top: 560, display: "flex", alignItems: "center", gap: 30 }}><Tag size={48}>dẹp hòn đá đó trước</Tag><Da size={130} /></Pop>
      </Phase>
      <Phase from={s(b, 3)}><OutroCard at={s(b, 3)} /></Phase>
    </>
  );
};

const SCENES: SceneMap = {
  "00": { S: B00 },
  "01": { S: B01, tag: "Đếm từng bước" },
  "02": { S: B02, tag: "Mỗi bệnh một thuốc" },
  "03": { S: B03, tag: "Bẫy mã giảm" },
  "04": { S: B04, tag: "Đo cho đúng" },
  "04b": { S: B04b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "05": { S: B05 },
};
const LV = makeLongVideo(TM, BEATS, SCENES);
export const TOTAL_BOGIO = LV.total;
export const LongBoGio = LV.Video;
