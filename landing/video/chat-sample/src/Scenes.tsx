import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C, FONT, DISPLAY, Backdrop, Caption, ChatWindow, UserBubble, Assistant, Caret, Pill, Cursor, Card, Chip, Camera, LogoMark,
  useSpring, useTyped, fadeUp,
} from "./kit";

/* Video mẫu ~54s, không voice. Chủ đề: "một nguồn sự thật". Số liệu đều là VÍ DỤ minh hoạ. */

const Fade: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8, dur - 8, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

/* F9 — ba phòng, ba con số */
const S9: React.FC = () => {
  const title = useSpring(0);
  const cards = [
    { team: "Kinh doanh", dot: "#0EA5E9", v: "5,61 tỷ", note: "Tổng giá trị đơn đặt", rot: -1.5, dy: 0 },
    { team: "Kế toán", dot: "#F59E0B", v: "4,37 tỷ", note: "Đã xuất hoá đơn", rot: 0, dy: 40 },
    { team: "Marketing", dot: "#10B981", v: "4,82 tỷ", note: "Đơn đã giao, trừ hoàn", rot: 1.5, dy: 0 },
  ];
  return (
    <Backdrop tag="Cuộc họp 9 giờ sáng thứ Hai">
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", font: `700 76px/1.12 ${DISPLAY}`, letterSpacing: "-.025em", ...fadeUp(title) }}>Doanh thu tháng 11?</div>
      <div style={{ position: "absolute", left: 150, right: 150, top: 390, display: "flex", gap: 40 }}>
        {cards.map((c, i) => <NumCard key={i} {...c} delay={20 + i * 14} />)}
      </div>
      <Caption delay={80}>Không ai tính sai. Mỗi người <b style={{ color: C.ink }}>một định nghĩa</b>.</Caption>
    </Backdrop>
  );
};
const NumCard: React.FC<{ team: string; dot: string; v: string; note: string; rot: number; dy: number; delay: number }> = (c) => {
  const p = useSpring(c.delay, 14);
  return (
    <Card style={{ flex: 1, padding: 40, marginTop: c.dy, opacity: Math.min(1, p * 1.5), transform: `rotate(${c.rot * p}deg) translateY(${(1 - p) * 60}px)`, boxShadow: "0 12px 40px -12px rgba(12,10,9,.14)" }}>
      <div style={{ marginBottom: 26 }}><Chip color={c.dot}>{c.team}</Chip></div>
      <div style={{ font: `800 86px ${FONT}`, letterSpacing: "-.03em" }}>{c.v}</div>
      <div style={{ font: `400 24px ${FONT}`, color: C.ink3, marginTop: 14 }}>{c.note}</div>
    </Card>
  );
};

/* F1 — hook: gõ câu hỏi */
const S1: React.FC = () => {
  const q = useTyped("Doanh thu tháng 11 theo kênh bán", 30, 20);
  const h = useSpring(0);
  const box = useSpring(16);
  return (
    <Backdrop tag="Tuấn LA Lab · Data mỗi tuần">
      <div style={{ position: "absolute", left: 310, top: 300, textAlign: "center", width: 1300, ...fadeUp(h) }}>
        <div style={{ marginBottom: 34 }}><Chip>Thử hỏi thẳng dữ liệu</Chip></div>
        <div style={{ font: `700 84px/1.12 ${DISPLAY}`, letterSpacing: "-.025em" }}>Nếu cả công ty<br />hỏi chung một chỗ?</div>
      </div>
      <div style={{ position: "absolute", left: "50%", top: 640, width: 1180, height: 130, transform: `translateX(-50%) translateY(${(1 - box) * 30}px)`, opacity: box,
        background: "#fff", borderRadius: 26, border: `1px solid ${C.line}`, boxShadow: "0 12px 40px -12px rgba(12,10,9,.14)", display: "flex", alignItems: "center", padding: "0 28px", font: `400 30px ${FONT}` }}>
        <span>{q.shown}<Caret /></span>
        <div style={{ marginLeft: "auto", width: 52, height: 52, borderRadius: 14, background: q.done ? C.acc : C.ink, display: "grid", placeItems: "center", color: "#fff", font: `700 26px ${FONT}` }}>↑</div>
      </div>
    </Backdrop>
  );
};

/* F7 — AI hỏi lại */
const S7: React.FC = () => (
  <Backdrop tag="Hỏi lại trước khi trả lời">
    <ChatWindow title="Workspace Bán hàng" style={{ left: 260, top: 190, width: 1400, height: 600 }}>
      <UserBubble delay={6}>Doanh thu tháng 11 theo kênh bán</UserBubble>
      <Assistant start={26} segs={["Trước khi tính, mình hỏi lại một chút:", { t: "“doanh thu”", k: "m" }, "ở đây bạn muốn hiểu là gì?"]}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 28 }}>
          <Pill delay={70}>Tổng tiền đơn đặt</Pill>
          <Pill delay={76} on={useCurrentFrame() > 150}>Doanh thu thuần (đã giao, trừ hoàn)</Pill>
          <Pill delay={82}>Tiền đã về tài khoản</Pill>
        </div>
      </Assistant>
    </ChatWindow>
    <Cursor from={[1500, 760]} to={[1010, 500]} start={112} dur={26} />
    <Caption delay={60}>Câu hỏi mơ hồ thì <b style={{ color: C.ink }}>hỏi lại</b>, đừng đoán</Caption>
  </Backdrop>
);

/* F8 — các bước xử lý */
const steps = [
  "Hiểu câu hỏi: doanh thu thuần · tháng 11/2026 · theo kênh",
  "Dùng định nghĩa đã duyệt: Doanh thu thuần (phòng Tài chính)",
  "Chọn bảng: đơn đã giao, phiếu hoàn",
  "Chạy truy vấn",
  "Vẽ biểu đồ và tóm tắt",
];
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const STEP = 26, T0 = 30;
  return (
    <Backdrop tag="Bên dưới một câu trả lời">
      <ChatWindow title="Workspace Bán hàng" style={{ left: 360, top: 200, width: 1200, height: 640 }}>
        <UserBubble>Doanh thu thuần tháng 11 theo kênh bán</UserBubble>
        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ marginTop: 4 }}><LogoMark size={44} /></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            {steps.map((s, i) => {
              const start = T0 + i * STEP;
              const state = f < start ? "wait" : f < start + STEP ? "run" : "done";
              return <Step key={i} text={s} state={state} />;
            })}
          </div>
        </div>
      </ChatWindow>
      <Caption delay={40}>Thấy <b style={{ color: C.ink }}>từng bước</b> thì mới dám tin con số</Caption>
    </Backdrop>
  );
};
const Step: React.FC<{ text: string; state: "wait" | "run" | "done" }> = ({ text, state }) => {
  const f = useCurrentFrame();
  const ic: React.CSSProperties = { width: 40, height: 40, borderRadius: "50%", display: "grid", placeItems: "center", font: `700 22px ${FONT}`, flex: "none" };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, font: `500 30px ${FONT}`, color: state === "wait" ? C.ink3 : state === "run" ? C.ink : C.ink2 }}>
      {state === "done" && <span style={{ ...ic, background: "#ECFDF5", color: C.ok }}>✓</span>}
      {state === "run" && <span style={{ ...ic, border: `4px solid ${C.accSoft}`, borderTopColor: C.acc, transform: `rotate(${f * 14}deg)` }} />}
      {state === "wait" && <span style={{ ...ic, border: `3px dashed ${C.line}` }} />}
      {text}{state === "run" ? "…" : ""}
    </div>
  );
};

/* F3 — trả lời + chart + định nghĩa + SQL, camera zoom vào định nghĩa */
const bars = [{ k: "TikTok Shop", v: 1.9 }, { k: "Shopee", v: 1.3 }, { k: "Cửa hàng", v: 0.96 }, { k: "Website", v: 0.63 }];
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const chart = useSpring(70);
  const def = useSpring(120);
  const sql = useSpring(140);
  return (
    <Backdrop tag="Demo · dữ liệu minh hoạ">
      <Camera keys={[{ at: 0, scale: 1, x: 960, y: 540 }, { at: 170, scale: 1, x: 1440, y: 470 }, { at: 205, scale: 1.45, x: 1440, y: 470 }, { at: 275, scale: 1.45, x: 1440, y: 470 }, { at: 300, scale: 1, x: 1440, y: 470 }]}>
        <ChatWindow title="semanio · Workspace Bán hàng" style={{ left: 120, top: 140, width: 1680, height: 820 }}>
          <UserBubble>Doanh thu thuần tháng 11 theo kênh bán</UserBubble>
          <Assistant start={10} segs={["Tháng 11 doanh thu thuần đạt", { t: "4,79 tỷ,", k: "b" }, "kênh TikTok Shop dẫn đầu."]}>
            <div style={{ display: "flex", gap: 26, marginTop: 18 }}>
              <Card style={{ flex: 1.35, opacity: chart }}>
                <div style={{ font: `600 24px ${FONT}` }}>Doanh thu thuần theo kênh · T11</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 26, height: 230, marginTop: 18, borderBottom: `1.5px solid ${C.line}` }}>
                  {bars.map((b, i) => {
                    const g = interpolate(f, [80 + i * 6, 110 + i * 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                    return (
                      <div key={i} style={{ flex: 1, height: `${(b.v / 2.15) * 100 * g}%`, borderRadius: "10px 10px 0 0", background: i === 0 ? C.acc : "#E9E3F3", position: "relative" }}>
                        <span style={{ position: "absolute", top: -36, left: 0, right: 0, textAlign: "center", font: `600 22px ${FONT}`, color: C.ink2, opacity: g }}>{b.v.toLocaleString("vi-VN")} tỷ</span>
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: "flex", gap: 26, marginTop: 10 }}>{bars.map((b) => <span key={b.k} style={{ flex: 1, textAlign: "center", font: `500 20px ${FONT}`, color: C.ink3 }}>{b.k}</span>)}</div>
              </Card>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
                <Card style={{ borderColor: "#D9C8F2", background: "#FBF8FF", ...fadeUp(def) }}>
                  <div style={{ font: `600 22px ${FONT}`, color: C.accInk, marginBottom: 8 }}>◆ Định nghĩa đang dùng: Doanh thu thuần</div>
                  <div style={{ font: `400 22px/1.5 ${FONT}`, color: C.ink2 }}>Đơn đã giao · trừ hoàn/huỷ · trừ voucher sàn · không gồm phí ship</div>
                </Card>
                <div style={{ font: `400 21px/1.55 'DejaVu Sans Mono', monospace`, background: "#1C1917", color: "#E7E5E4", borderRadius: 16, padding: "20px 24px", ...fadeUp(sql) }}>
                  <b style={{ color: "#C4A5F0", fontWeight: 400 }}>SELECT</b> channel, <b style={{ color: "#C4A5F0", fontWeight: 400 }}>SUM</b>(net_revenue)<br />
                  <b style={{ color: "#C4A5F0", fontWeight: 400 }}>FROM</b> orders_delivered<br />
                  <b style={{ color: "#C4A5F0", fontWeight: 400 }}>WHERE</b> month = '2026-11'<br />
                  <b style={{ color: "#C4A5F0", fontWeight: 400 }}>GROUP BY</b> channel
                </div>
              </div>
            </div>
          </Assistant>
        </ChatWindow>
      </Camera>
    </Backdrop>
  );
};

/* F6 — so sánh hai câu trả lời */
const S6: React.FC = () => {
  const q = useSpring(0);
  return (
    <Backdrop tag="Cùng một câu hỏi">
      <div style={{ position: "absolute", left: 0, right: 0, top: 180, display: "flex", justifyContent: "center", ...fadeUp(q) }}>
        <div style={{ background: C.bg2, borderRadius: 24, padding: "20px 28px", font: `500 34px ${FONT}`, whiteSpace: "nowrap" }}>Tháng 11 khách mới tăng bao nhiêu?</div>
      </div>
      <ChatWindow title="AI chỉ thấy bảng dữ liệu" delay={14} style={{ left: 120, top: 330, width: 820, height: 400 }}>
        <Assistant start={30} wps={8} segs={["Khách mới tháng 11 tăng", { t: "38%", k: "b" }, "so với tháng 10."]}>
          <Verdict bad delay={70}>✕ Đếm cả tài khoản tạo để nhận voucher, chưa mua gì</Verdict>
        </Assistant>
      </ChatWindow>
      <ChatWindow title="Semanio · có định nghĩa của công ty" accent delay={22} style={{ left: 980, top: 330, width: 820, height: 400 }}>
        <Assistant start={90} wps={8} segs={["Khách mới tháng 11 tăng", { t: "9%", k: "b" }, "so với tháng 10."]}>
          <Verdict delay={130}>✓ “Khách mới” = có đơn đầu tiên đã giao</Verdict>
        </Assistant>
      </ChatWindow>
      <Caption delay={140}>Câu hỏi giống nhau. <b style={{ color: C.ink }}>Định nghĩa</b> khác nhau.</Caption>
    </Backdrop>
  );
};
const Verdict: React.FC<{ bad?: boolean; delay: number; children: React.ReactNode }> = ({ bad, delay, children }) => {
  const p = useSpring(delay);
  return (
    <div style={{ marginTop: 34, ...fadeUp(p, 12) }}>
      <span style={{ display: "inline-block", font: `600 22px/1.4 ${FONT}`, color: bad ? C.bad : C.ok, background: bad ? "#FEF2F2" : "#ECFDF5", border: `1px solid ${bad ? "#FECACA" : "#A7F3D0"}`, borderRadius: 16, padding: "8px 16px" }}>{children}</span>
    </div>
  );
};

/* F4 — nhịp nhấn */
const S4: React.FC = () => {
  const lines = ["Một câu hỏi.", "Một định nghĩa.", "Một con số."];
  return (
    <Backdrop tag="Kiến Thức Nền Tảng">
      <div style={{ position: "absolute", left: 200, top: 300, display: "flex", flexDirection: "column", gap: 10 }}>
        {lines.map((l, i) => <BigLine key={i} text={l} delay={8 + i * 22} hl={i === 1} />)}
      </div>
    </Backdrop>
  );
};
const BigLine: React.FC<{ text: string; delay: number; hl?: boolean }> = ({ text, delay, hl }) => {
  const p = useSpring(delay);
  return <div style={{ font: `800 124px/1.08 ${DISPLAY}`, letterSpacing: "-.04em", color: hl ? C.acc : C.ink, ...fadeUp(p, 40) }}>{text}</div>;
};

/* F13 — outro */
const S13: React.FC = () => {
  const a = useSpring(0), b = useSpring(14), c = useSpring(30), d = useSpring(46);
  return (
    <Backdrop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, font: `800 96px ${DISPLAY}`, letterSpacing: "-.03em", ...fadeUp(a) }}><LogoMark size={96} />Semanio</div>
        <div style={{ font: `500 38px ${FONT}`, color: C.ink2, ...fadeUp(b) }}>Hỏi dữ liệu công ty bằng tiếng Việt. Con số khớp với cả phòng.</div>
      </div>
      <div style={{ position: "absolute", left: "50%", top: 560, width: 1100, height: 120, transform: "translateX(-50%)", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 26,
        boxShadow: "0 12px 40px -12px rgba(12,10,9,.14)", display: "flex", alignItems: "center", padding: "0 28px", font: `400 30px ${FONT}`, color: C.ink3, opacity: c }}>
        Hỏi bất cứ điều gì về dữ liệu của bạn…
        <div style={{ marginLeft: "auto", width: 52, height: 52, borderRadius: 14, background: C.acc, display: "grid", placeItems: "center", color: "#fff", font: `700 26px ${FONT}` }}>↑</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", ...fadeUp(d) }}>
        <span style={{ borderRadius: 999, padding: "18px 34px", font: `600 30px ${FONT}`, border: `1.5px solid ${C.acc}`, background: C.accSoft, color: C.accInk }}>Dùng thử miễn phí · link ở mô tả</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", font: `500 24px ${FONT}`, color: C.ink3 }}>Tuấn LA Lab · mỗi tuần một khái niệm data</div>
    </Backdrop>
  );
};

export const SCENES: { C: React.FC; dur: number }[] = [
  { C: S9, dur: 180 }, { C: S1, dur: 150 }, { C: S7, dur: 230 }, { C: S8, dur: 200 },
  { C: S3, dur: 300 }, { C: S6, dur: 220 }, { C: S4, dur: 130 }, { C: S13, dur: 170 },
];
export const TOTAL = SCENES.reduce((a, s) => a + s.dur, 0);

export const ChatSample: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {SCENES.map(({ C: S, dur }, i) => {
        const from = at; at += dur;
        return <Sequence key={i} from={from} durationInFrames={dur}><Fade dur={dur}><S /></Fade></Sequence>;
      })}
    </AbsoluteFill>
  );
};
