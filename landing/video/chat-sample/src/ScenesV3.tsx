import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing } from "remotion";
import {
  C, FONT, DISPLAY, Backdrop, Caption, UserBubble, Assistant, Pill, Cursor, Card, Chip, LogoMark, Motion,
  useSpring, useTyped, fadeUp,
} from "./kit";

/* v3: "nhịp hai pha" theo pacing-benchmark.md (15 video hãng lớn).
   - Bung UI gọn ~300ms (20–35% cảnh), rồi GIỮ chữ đủ đọc: giữ = số từ / 3,5 (chuẩn 3,3–3,8 từ/giây).
   - Chỉ gõ từng ký tự ở câu hỏi đầu (45 cps); bong bóng sau bung nguyên trong ~250ms. AI chảy chữ 12 từ/giây.
   - Camera trôi/pan 3–5% suốt lúc giữ để không có frame chết. Mốc thời gian bám lưới 120 BPM (15 frame = 1 nhịp).
   Số liệu đều là VÍ DỤ minh hoạ. */
export const BEAT = 15;

export const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
// khởi động nhẹ rồi hãm dài; đường cong cũ (0.2,0.8) lao hết tốc độ ngay khung đầu nên nhìn bị giật
const ease = Easing.bezier(0.3, 0.12, 0.22, 1);
export const lerp = (f: number, a: number, b: number, from: number, to: number) => interpolate(f, [a, b], [from, to], { ...clamp, easing: ease });

/** camera trôi nhẹ suốt cảnh + đẩy vào điểm cần xem */
export const Drift: React.FC<{ dur: number; amp?: number; push?: { at: number; to: number; scale: number; x: number; y: number; back?: number }; children: React.ReactNode }> = ({ dur, push, amp = 20, children }) => {
  const f = useCurrentFrame();
  // pan ~2% khung mỗi đoạn ~3,3s (≈0,4px/frame; 5% làm static_pct tụt 5%, quá chóng mặt), đổi chiều mềm mỗi 100 frame
  const seg = Math.floor(f / 100), t = (f % 100) / 100;
  const tri = (seg % 2 === 0 ? -1 + 2 * t : 1 - 2 * t) * amp;
  const pan = tri;
  let s = 1.02 + 0.006 * Math.sin(f / 60);
  let ox = 960, oy = 540;
  if (push) {
    const inP = lerp(f, push.at, push.to, 0, 1);
    const outP = push.back ? lerp(f, push.back, push.back + 14, 0, 1) : 0;
    const k = inP * (1 - outP);
    s *= 1 + (push.scale - 1) * k;
    ox = 960 + (push.x - 960) * Math.min(1, inP);
    oy = 540 + (push.y - 540) * Math.min(1, inP);
  }
  return <AbsoluteFill style={{ transformOrigin: `${ox}px ${oy}px`, transform: `translateX(${pan}px) scale(${s})` }}>{children}</AbsoluteFill>;
};

/** chuyển cảnh: vào thì thu từ 1.08 về 1, ra thì phóng 1→1.12 + mờ + nhoè (chồng 8 frame với cảnh sau) */
export const ZoomCut: React.FC<{ dur: number; first?: boolean; last?: boolean; children: React.ReactNode }> = ({ dur, first, last, children }) => {
  const f = useCurrentFrame();
  const inP = first ? 1 : lerp(f, 0, 9, 0, 1);
  const outP = last ? 0 : interpolate(f, [dur - 9, dur], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const scale = (1.08 - 0.08 * inP) * (1 + 0.12 * outP);
  return <AbsoluteFill style={{ opacity: inP * (1 - outP), transform: `scale(${scale})`, filter: outP > 0 ? `blur(${outP * 10}px)` : undefined }}>{children}</AbsoluteFill>;
};

/* ---------- A. Ba phòng, ba con số (số chạy) ---------- */
const CountUp: React.FC<{ to: number; start: number }> = ({ to, start }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [start, start + 18], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <>{v.toFixed(2).replace(".", ",")} tỷ</>;
};
const A: React.FC = () => {
  const t = useSpring(0);
  const cards = [
    { team: "Kinh doanh", dot: "#0EA5E9", v: 5.61, note: "Tổng giá trị đơn đặt", rot: -2, dy: 0 },
    { team: "Kế toán", dot: "#F59E0B", v: 4.37, note: "Đã xuất hoá đơn", rot: 0, dy: 40 },
    { team: "Marketing", dot: "#10B981", v: 4.82, note: "Đơn đã giao, trừ hoàn", rot: 2, dy: 0 },
  ];
  return (
    <Backdrop tag="Cuộc họp 9 giờ sáng thứ Hai">
      <Drift dur={8 * BEAT}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", font: `700 80px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", ...fadeUp(t, 30) }}>Doanh thu tháng 11?</div>
        <div style={{ position: "absolute", left: 150, right: 150, top: 390, display: "flex", gap: 40 }}>
          {cards.map((c, i) => <NumCard key={i} {...c} delay={6 + i * 5} />)}
        </div>
        <Caption delay={3 * BEAT}>Không ai tính sai. Mỗi người <b style={{ color: C.ink }}>một định nghĩa</b>.</Caption>
      </Drift>
    </Backdrop>
  );
};
export const NumCard: React.FC<{ team: string; dot: string; v: number; note: string; rot: number; dy: number; delay: number }> = (c) => {
  const p = useSpring(c.delay);
  return (
    <Card style={{ flex: 1, padding: 40, marginTop: c.dy, opacity: Math.min(1, p * 2), transform: `rotate(${c.rot * p}deg) translateY(${(1 - p) * 120}px) scale(${0.9 + 0.1 * p})`, boxShadow: "0 12px 40px -12px rgba(12,10,9,.18)" }}>
      <div style={{ marginBottom: 26 }}><Chip color={c.dot}>{c.team}</Chip></div>
      <div style={{ font: `800 86px ${FONT}`, letterSpacing: "-.03em", fontVariantNumeric: "tabular-nums" }}><CountUp to={c.v} start={c.delay + 2} /></div>
      <div style={{ font: `400 24px ${FONT}`, color: C.ink3, marginTop: 14 }}>{c.note}</div>
    </Card>
  );
};

/* ---------- B. Một cảnh chat liền: gõ → ô nhập biến thành cửa sổ → hỏi lại → các bước → trả lời ---------- */
const BOX0 = { l: 370, t: 600, w: 1180, h: 120, r: 26 };
const WIN = { l: 220, t: 120, w: 1480, h: 840, r: 28 };
const M0 = 5 * BEAT, M1 = 5 * BEAT + 10; // giữ câu hook ~2s rồi biến hình 10 frame
const steps = ["Hiểu câu hỏi: doanh thu thuần · T11 · theo kênh", "Dùng định nghĩa đã duyệt: Doanh thu thuần", "Chọn bảng: đơn đã giao, phiếu hoàn", "Chạy truy vấn", "Vẽ biểu đồ"];
const CLICK = 13 * BEAT; // khối hỏi lại ~20 chữ: chảy xong ~frame 120, giữ ~2,5s rồi mới bấm
const S0 = 15 * BEAT, SP = 9; // các bước: hiện cả danh sách, tích lần lượt mỗi 9 frame
const ANS = 20 * BEAT; // giữ danh sách ~1s rồi trả lời
const ZOOM = ANS + 6 * BEAT; // giữ câu trả lời + chart ~3s rồi đẩy camera vào định nghĩa
const bars = [{ k: "TikTok Shop", v: 1.9 }, { k: "Shopee", v: 1.3 }, { k: "Cửa hàng", v: 0.96 }, { k: "Website", v: 0.63 }];
export const B_DUR = ZOOM + 8 * BEAT; // giữ định nghĩa (14 từ) ~4s

const B: React.FC = () => {
  const f = useCurrentFrame();
  const q = useTyped("Doanh thu tháng 11 theo kênh bán", 10, 45);
  const head = useSpring(0);
  const m = lerp(f, M0, M1, 0, 1); // 0 = ô nhập, 1 = cửa sổ chat
  const box = { l: BOX0.l + (WIN.l - BOX0.l) * m, t: BOX0.t + (WIN.t - BOX0.t) * m, w: BOX0.w + (WIN.w - BOX0.w) * m, h: BOX0.h + (WIN.h - BOX0.h) * m };
  const headOut = lerp(f, M0 - 4, M1 - 4, 0, 1);
  const clarifyGone = lerp(f, CLICK + 12, CLICK + 22, 0, 1);
  const stepsGone = lerp(f, ANS - 8, ANS + 2, 0, 1);
  const selected = f > CLICK;
  return (
    <Backdrop tag="Workspace Bán hàng · dữ liệu minh hoạ">
      <Drift dur={B_DUR} push={{ at: ZOOM, to: ZOOM + 10, scale: 1.4, x: 1440, y: 520 }}>
        {/* tiêu đề hook, bay lên khi biến hình */}
        <div style={{ position: "absolute", left: 310, width: 1300, top: 300 - headOut * 120, textAlign: "center", opacity: Math.min(head, 1 - headOut), transform: `translateY(${(1 - head) * 30}px)` }}>
          <div style={{ marginBottom: 30 }}><Chip>Thử hỏi thẳng dữ liệu</Chip></div>
          <div style={{ font: `700 84px/1.1 ${DISPLAY}`, letterSpacing: "-.03em" }}>Nếu cả công ty hỏi chung một chỗ?</div>
        </div>

        {/* khung: ô nhập → cửa sổ */}
        <div style={{ position: "absolute", left: box.l, top: box.t, width: box.w, height: box.h, background: "#fff", borderRadius: 26, border: `1px solid ${C.line}`,
          boxShadow: "0 1px 2px rgba(12,10,9,.04), 0 18px 50px -14px rgba(12,10,9,.18)", overflow: "hidden" }}>
          {/* trạng thái ô nhập */}
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 28px", font: `400 30px ${FONT}`, opacity: 1 - lerp(f, M0, M0 + 6, 0, 1) }}>
            <span>{q.shown}<span style={{ display: "inline-block", width: 3, height: "1.05em", background: C.acc, verticalAlign: "-.15em", marginLeft: 4 }} /></span>
            <div style={{ marginLeft: "auto", width: 52, height: 52, borderRadius: 14, background: q.done ? C.acc : C.ink, display: "grid", placeItems: "center", color: "#fff", font: `700 26px ${FONT}`, transform: `scale(${q.done && f < M0 ? 1.15 : 1})` }}>↑</div>
          </div>
          {/* trạng thái cửa sổ */}
          {f >= M1 - 4 && (
            <div style={{ position: "absolute", inset: 0, opacity: lerp(f, M1 - 4, M1 + 2, 0, 1) }}>
              <div style={{ height: 58, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 24px", color: C.ink3, font: `500 18px ${FONT}` }}>
                {[0, 1, 2].map((i) => <div key={i} style={{ width: 13, height: 13, borderRadius: "50%", background: C.line }} />)}
                <span style={{ marginLeft: 16 }}>semanio · Workspace Bán hàng</span>
              </div>
              <div style={{ padding: "34px 56px", display: "flex", flexDirection: "column", gap: 22 }}>
                <UserBubble delay={M1}>Doanh thu tháng 11 theo kênh bán</UserBubble>

                {/* hỏi lại → thu gọn thành 1 dòng */}
                {clarifyGone < 1 ? (
                  <div style={{ opacity: 1 - clarifyGone, maxHeight: 260 * (1 - clarifyGone), overflow: "hidden" }}>
                    <Assistant start={M1 + 6} wps={12} segs={["Trước khi tính, cho mình hỏi lại:", { t: "“doanh thu”", k: "m" }, "ở đây hiểu là gì?"]}>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 22 }}>
                        <Pill delay={M1 + 30}>Tổng tiền đơn đặt</Pill>
                        <Pill delay={M1 + 32} on={selected}>Doanh thu thuần (đã giao, trừ hoàn)</Pill>
                        <Pill delay={M1 + 34}>Tiền đã về tài khoản</Pill>
                      </div>
                    </Assistant>
                  </div>
                ) : (
                  <Mini delay={CLICK + 20}>✓ Hiểu “doanh thu” = <b style={{ color: C.accInk }}>Doanh thu thuần</b></Mini>
                )}

                {/* các bước → thu gọn */}
                {f >= S0 - 4 && stepsGone < 1 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingLeft: 64, opacity: 1 - stepsGone, maxHeight: 300 * (1 - stepsGone), overflow: "hidden" }}>
                    {steps.map((s, i) => {
                      const st = S0 + i * SP;
                      const state = f < st ? "wait" : f < st + SP ? "run" : "done";
                      return <Step key={i} text={s} state={state} delay={S0 - 6 + i * 2} />;
                    })}
                  </div>
                )}
                {stepsGone >= 1 && <Mini delay={ANS + 4}>✓ 5 bước · dùng định nghĩa đã duyệt · 1,4 giây</Mini>}

                {/* câu trả lời */}
                {f >= ANS && (
                  <Assistant start={ANS + 4} wps={12} segs={["Tháng 11 doanh thu thuần đạt", { t: "4,79 tỷ,", k: "b" }, "TikTok Shop dẫn đầu."]}>
                    <Answer />
                  </Assistant>
                )}
              </div>
            </div>
          )}
        </div>
        <Cursor from={[1560, 900]} to={[850, 418]} start={CLICK - 12} dur={12} />
      </Drift>
    </Backdrop>
  );
};

const Mini: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => {
  const p = useSpring(delay);
  return <div style={{ paddingLeft: 64, font: `500 24px ${FONT}`, color: C.ink2, ...fadeUp(p, 10) }}>{children}</div>;
};

const Step: React.FC<{ text: string; state: "wait" | "run" | "done"; delay: number }> = ({ text, state, delay }) => {
  const f = useCurrentFrame();
  const p = useSpring(delay);
  const ic: React.CSSProperties = { width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center", font: `700 19px ${FONT}`, flex: "none" };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, font: `500 26px ${FONT}`, color: state === "wait" ? C.ink3 : state === "run" ? C.ink : C.ink2, ...fadeUp(p, 10) }}>
      {state === "done" && <span style={{ ...ic, background: "#ECFDF5", color: C.ok }}>✓</span>}
      {state === "run" && <span style={{ ...ic, border: `4px solid ${C.accSoft}`, borderTopColor: C.acc, transform: `rotate(${f * 22}deg)` }} />}
      {state === "wait" && <span style={{ ...ic, border: `3px dashed ${C.line}` }} />}
      {text}
    </div>
  );
};

const Answer: React.FC = () => {
  const f = useCurrentFrame();
  const chart = useSpring(ANS + 18);
  const def = useSpring(ANS + 24);
  const sql = useSpring(ANS + 28);
  return (
    <div style={{ display: "flex", gap: 24, marginTop: 16 }}>
      <Card style={{ flex: 1.35, ...fadeUp(chart, 20) }}>
        <div style={{ font: `600 24px ${FONT}` }}>Doanh thu thuần theo kênh · T11</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 26, height: 220, marginTop: 18, borderBottom: `1.5px solid ${C.line}` }}>
          {bars.map((b, i) => {
            const g = useSpring(ANS + 22 + i * 3);
            return (
              <div key={i} style={{ flex: 1, height: `${(b.v / 2.15) * 100 * g}%`, borderRadius: "10px 10px 0 0", background: i === 0 ? C.acc : "#E9E3F3", position: "relative" }}>
                <span style={{ position: "absolute", top: -36, left: 0, right: 0, textAlign: "center", font: `600 22px ${FONT}`, color: C.ink2, opacity: Math.min(1, g) }}>{b.v.toLocaleString("vi-VN")} tỷ</span>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 26, marginTop: 10 }}>{bars.map((b) => <span key={b.k} style={{ flex: 1, textAlign: "center", font: `500 20px ${FONT}`, color: C.ink3 }}>{b.k}</span>)}</div>
      </Card>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
        <Card style={{ borderColor: "#D9C8F2", background: "#FBF8FF", ...fadeUp(def, 20), boxShadow: f > ZOOM ? `0 0 0 ${4 * Math.min(1, (f - ZOOM) / 8)}px ${C.accSoft}` : undefined }}>
          <div style={{ font: `600 22px ${FONT}`, color: C.accInk, marginBottom: 8 }}>◆ Định nghĩa đang dùng: Doanh thu thuần</div>
          <div style={{ font: `400 22px/1.5 ${FONT}`, color: C.ink2 }}>Đơn đã giao · trừ hoàn/huỷ · trừ voucher sàn · không gồm phí ship</div>
        </Card>
        <div style={{ font: `400 20px/1.55 'DejaVu Sans Mono', monospace`, background: "#1C1917", color: "#E7E5E4", borderRadius: 16, padding: "18px 22px", ...fadeUp(sql, 20) }}>
          <b style={{ color: "#C4A5F0", fontWeight: 400 }}>SELECT</b> channel, <b style={{ color: "#C4A5F0", fontWeight: 400 }}>SUM</b>(net_revenue)<br />
          <b style={{ color: "#C4A5F0", fontWeight: 400 }}>FROM</b> orders_delivered<br />
          <b style={{ color: "#C4A5F0", fontWeight: 400 }}>WHERE</b> month = '2026-11'<br />
          <b style={{ color: "#C4A5F0", fontWeight: 400 }}>GROUP BY</b> channel
        </div>
      </div>
    </div>
  );
};

/* ---------- C. So sánh, hai cửa sổ trượt vào từ hai phía ---------- */
const Side: React.FC<{ from: number; delay: number; accent?: boolean; title: string; children: React.ReactNode; left: number }> = ({ from, delay, accent, title, children, left }) => {
  const p = useSpring(delay);
  return (
    <div style={{ position: "absolute", left, top: 330, width: 820, height: 380, background: "#fff", border: `1px solid ${accent ? "#D9C8F2" : C.line}`, borderRadius: 28,
      boxShadow: "0 18px 50px -14px rgba(12,10,9,.16)", overflow: "hidden", opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * from}px)` }}>
      <div style={{ height: 58, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", padding: "0 24px", color: accent ? C.accInk : C.ink3, font: `500 18px ${FONT}` }}>{title}</div>
      <div style={{ padding: "36px 44px" }}>{children}</div>
    </div>
  );
};
const Verdict: React.FC<{ bad?: boolean; delay: number; children: React.ReactNode }> = ({ bad, delay, children }) => {
  const p = useSpring(delay);
  return (
    <div style={{ marginTop: 30, opacity: Math.min(1, p), transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: "left center" }}>
      <span style={{ display: "inline-block", font: `600 22px/1.4 ${FONT}`, color: bad ? C.bad : C.ok, background: bad ? "#FEF2F2" : "#ECFDF5", border: `1px solid ${bad ? "#FECACA" : "#A7F3D0"}`, borderRadius: 16, padding: "8px 16px" }}>{children}</span>
    </div>
  );
};
const Cc: React.FC = () => {
  const q = useSpring(0);
  return (
    <Backdrop tag="Cùng một câu hỏi">
      <Drift dur={12 * BEAT}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 180, display: "flex", justifyContent: "center", ...fadeUp(q, 20) }}>
          <div style={{ background: C.bg2, borderRadius: 24, padding: "20px 28px", font: `500 34px ${FONT}` }}>Tháng 11 khách mới tăng bao nhiêu?</div>
        </div>
        <Side left={120} from={-500} delay={6} title="AI chỉ thấy bảng dữ liệu">
          <Assistant start={14} wps={12} segs={["Khách mới tháng 11 tăng", { t: "38%", k: "b" }, "so với tháng 10."]}>
            <Verdict bad delay={2 * BEAT}>✕ Đếm cả tài khoản tạo để nhận voucher</Verdict>
          </Assistant>
        </Side>
        <Side left={980} from={500} delay={10} accent title="Semanio · có định nghĩa của công ty">
          <Assistant start={5 * BEAT} wps={12} segs={["Khách mới tháng 11 tăng", { t: "9%", k: "b" }, "so với tháng 10."]}>
            <Verdict delay={6 * BEAT + 10}>✓ “Khách mới” = có đơn đầu tiên đã giao</Verdict>
          </Assistant>
        </Side>
        <Caption delay={8 * BEAT}>Câu hỏi giống nhau. <b style={{ color: C.ink }}>Định nghĩa</b> khác nhau.</Caption>
      </Drift>
    </Backdrop>
  );
};

/* ---------- D. Chữ đập từng từ ---------- */
export const Word: React.FC<{ w: string; delay: number; hl?: boolean }> = ({ w, delay, hl }) => {
  const p = useSpring(delay);
  return <span style={{ display: "inline-block", marginRight: 30, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 50}px) scale(${1.25 - 0.25 * p})`, color: hl ? C.acc : C.ink }}>{w}</span>;
};
const D: React.FC = () => {
  const lines = [["Một", "câu", "hỏi."], ["Một", "định", "nghĩa."], ["Một", "con", "số."]];
  return (
    <Backdrop tag="Kiến Thức Nền Tảng">
      <Drift dur={6 * BEAT}>
        <div style={{ position: "absolute", left: 200, top: 280, font: `800 128px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>
          {lines.map((l, i) => <div key={i}>{l.map((w, j) => <Word key={j} w={w} delay={4 + i * 14 + j * 3} hl={i === 1} />)}</div>)}
        </div>
      </Drift>
    </Backdrop>
  );
};

/* ---------- E. Outro ---------- */
const E: React.FC = () => {
  const f = useCurrentFrame();
  const logo = useSpring(0);
  const word = "Semanio".split("");
  const tag = useSpring(16), box = useSpring(24), cta = useSpring(34);
  const typed = useTyped("Hỏi bất cứ điều gì về dữ liệu của bạn…", 30, 45);
  return (
    <Backdrop>
      <Drift dur={8 * BEAT}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, font: `800 96px ${DISPLAY}`, letterSpacing: "-.03em" }}>
            <span style={{ display: "inline-flex", transform: `scale(${logo}) rotate(${(1 - logo) * -90}deg)` }}><LogoMark size={96} /></span>
            <span>{word.map((ch, i) => { const p = interpolate(f, [4 + i * 2, 12 + i * 2], [0, 1], clamp); return <span key={i} style={{ display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>{ch}</span>; })}</span>
          </div>
          <div style={{ font: `500 38px ${FONT}`, color: C.ink2, ...fadeUp(tag, 16) }}>Hỏi dữ liệu công ty bằng tiếng Việt. Con số khớp với cả phòng.</div>
        </div>
        <div style={{ position: "absolute", left: 410, top: 560, width: 1100, height: 120, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 26,
          boxShadow: "0 18px 50px -14px rgba(12,10,9,.16)", display: "flex", alignItems: "center", padding: "0 28px", font: `400 30px ${FONT}`, color: C.ink3, ...fadeUp(box, 30) }}>
          {typed.shown}
          <div style={{ marginLeft: "auto", width: 52, height: 52, borderRadius: 14, background: C.acc, display: "grid", placeItems: "center", color: "#fff", font: `700 26px ${FONT}` }}>↑</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", opacity: Math.min(1, cta), transform: `scale(${0.8 + 0.2 * cta})` }}>
          <span style={{ borderRadius: 999, padding: "18px 34px", font: `600 30px ${FONT}`, border: `1.5px solid ${C.acc}`, background: C.accSoft, color: C.accInk }}>Dùng thử miễn phí · link ở mô tả</span>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", font: `500 24px ${FONT}`, color: C.ink3, opacity: Math.min(1, cta) }}>Tuấn LA Lab · mỗi tuần một khái niệm data</div>
      </Drift>
    </Backdrop>
  );
};

const OVERLAP = 6;
const V3: { S: React.FC; dur: number }[] = [
  { S: A, dur: 8 * BEAT }, { S: B, dur: B_DUR }, { S: Cc, dur: 12 * BEAT }, { S: D, dur: 6 * BEAT }, { S: E, dur: 8 * BEAT },
];
export const TOTAL_V3 = V3.reduce((a, s) => a + s.dur, 0) - OVERLAP * (V3.length - 1);

export const ChatSampleV3: React.FC = () => {
  let at = 0;
  return (
    <Motion.Provider value="snap">
      <AbsoluteFill style={{ background: C.bg }}>
        {V3.map(({ S, dur }, i) => {
          const from = at; at += dur - OVERLAP;
          return (
            <Sequence key={i} from={from} durationInFrames={dur}>
              <ZoomCut dur={dur} first={i === 0} last={i === V3.length - 1}><S /></ZoomCut>
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </Motion.Provider>
  );
};
