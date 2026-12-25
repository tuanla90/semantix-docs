import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Backdrop, Caption, UserBubble, Assistant, Card, Chip, LogoMark, Motion, useSpring, fadeUp } from "./kit";
import { BEAT, lerp, Drift as Drift3, ZoomCut, NumCard, Word } from "./ScenesV3";

/** v4 nhiều cảnh chữ to: trôi 15px/đoạn (v3 là 20; 10px thì static_pct vọt lên 69%, 20px thì tụt 13%) để lúc giữ chữ gần như đứng yên, như nhịp hai pha của benchmark */
const Drift: typeof Drift3 = (p) => <Drift3 amp={15} {...p} />;

/* v4: KIẾN THỨC TRƯỚC, SEMANIO SAU (theo STYLE.md: brand-light, sản phẩm tối đa 1 beat cuối).
   Giữ nhịp hai pha của v3 (bung ~300ms, giữ chữ = số từ / 3,5, camera trôi 2%, lưới 120 BPM).
   Phần kiến thức mang dấu kênh Tuấn LA Lab, không có ô chat, không có logo sản phẩm.
   Một dòng tiền minh hoạ cho khớp mọi cảnh: 5,61 − 0,52 huỷ − 0,27 hoàn = 4,82 − 0,45 chưa xuất HĐ = 4,37.
   Số liệu đều là VÍ DỤ minh hoạ. */

const SKY = "#0EA5E9", EMERALD = "#10B981", AMBER = "#F59E0B";

/* ---------- 1. Nỗi đau: ba phòng, ba con số ---------- */
const Pain: React.FC = () => {
  const t = useSpring(0);
  const cards = [
    { team: "Kinh doanh", dot: SKY, v: 5.61, note: "Tổng giá trị đơn đặt", rot: -2, dy: 0 },
    { team: "Kế toán", dot: AMBER, v: 4.37, note: "Đã xuất hoá đơn", rot: 0, dy: 40 },
    { team: "Marketing", dot: EMERALD, v: 4.82, note: "Đơn đã giao, trừ hoàn", rot: 2, dy: 0 },
  ];
  return (
    <Backdrop brand="lab" tag="Cuộc họp 9 giờ sáng thứ Hai">
      <Drift dur={8 * BEAT}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", font: `700 80px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", ...fadeUp(t, 30) }}>Doanh thu tháng 11?</div>
        <div style={{ position: "absolute", left: 150, right: 150, top: 390, display: "flex", gap: 40 }}>
          {cards.map((c, i) => <NumCard key={i} {...c} delay={6 + i * 5} />)}
        </div>
        <Caption delay={3 * BEAT}>Ba phòng. Ba con số. <b style={{ color: C.ink }}>Ai đúng?</b></Caption>
      </Drift>
    </Backdrop>
  );
};

/* ---------- 2. Giải phẫu: một dòng tiền, ba điểm dừng (waterfall) ---------- */
const BASE = 850, PX = 95, COLW = 200, GAP = 60, X0 = 960 - (6 * COLW + 5 * GAP) / 2;
type Col = { kind: "total" | "delta"; v: number; from: number; label: string; team?: string; color?: string };
const cols: Col[] = [
  { kind: "total", v: 5.61, from: 0, label: "Đơn đặt", team: "Kinh doanh", color: SKY },
  { kind: "delta", v: 0.52, from: 5.61, label: "Đơn huỷ" },
  { kind: "delta", v: 0.27, from: 5.09, label: "Hàng hoàn" },
  { kind: "total", v: 4.82, from: 0, label: "Đã giao, trừ hoàn", team: "Marketing", color: EMERALD },
  { kind: "delta", v: 0.45, from: 4.82, label: "Chưa xuất hoá đơn" },
  { kind: "total", v: 4.37, from: 0, label: "Đã xuất hoá đơn", team: "Kế toán", color: AMBER },
];
const COL_AT = (i: number) => 18 + i * 24; // mỗi cột bung ~0,3s, cách nhau 0,8s cho kịp đọc nhãn
const vn = (x: number) => x.toFixed(2).replace(".", ",");

const WaterCol: React.FC<{ c: Col; i: number }> = ({ c, i }) => {
  const g = useSpring(COL_AT(i));
  const lab = useSpring(COL_AT(i) + 4);
  const team = useSpring(COL_AT(i) + 10);
  const x = X0 + i * (COLW + GAP);
  const top = c.kind === "total" ? BASE - c.v * PX : BASE - c.from * PX;
  const h = c.v * PX;
  return (
    <>
      {/* thanh: tổng mọc từ đáy lên, phần trừ rơi từ trên xuống */}
      <div style={{ position: "absolute", left: x, top, width: COLW, height: h, borderRadius: c.kind === "total" ? "12px 12px 0 0" : 8,
        background: c.kind === "total" ? c.color : "#FECACA", border: c.kind === "delta" ? `1.5px dashed ${C.bad}` : undefined,
        transformOrigin: c.kind === "total" ? "bottom" : "top", transform: `scaleY(${Math.min(1.04, g)})`, opacity: Math.min(1, g * 2) }} />
      {/* đường nối sang cột sau */}
      {i < cols.length - 1 && (
        <div style={{ position: "absolute", left: x + COLW, top: BASE - (c.kind === "total" ? c.v : c.from - c.v) * PX, width: GAP * Math.min(1, lab), borderTop: `2px dashed ${C.line}` }} />
      )}
      {/* giá trị */}
      <div style={{ position: "absolute", left: x - 20, width: COLW + 40, top: (c.kind === "total" ? top : top + h) - (c.kind === "total" ? 52 : -10) + (c.kind === "delta" ? 0 : 0), textAlign: "center",
        font: `${c.kind === "total" ? 800 : 600} ${c.kind === "total" ? 38 : 28}px ${FONT}`, color: c.kind === "total" ? C.ink : C.bad, fontVariantNumeric: "tabular-nums", ...fadeUp(lab, 12) }}>
        {c.kind === "total" ? `${vn(c.v)} tỷ` : `−${vn(c.v)}`}
      </div>
      {/* nhãn dưới trục */}
      <div style={{ position: "absolute", left: x - 20, width: COLW + 40, top: BASE + 16, textAlign: "center", font: `${c.kind === "total" ? 600 : 500} 24px/1.25 ${FONT}`, color: c.kind === "total" ? C.ink : C.ink2, ...fadeUp(lab, 10) }}>{c.label}</div>
      {/* phòng nào dừng ở đây */}
      {c.team && (
        <div style={{ position: "absolute", left: x, width: COLW, top: top - 106, display: "flex", justifyContent: "center", opacity: Math.min(1, team), transform: `scale(${0.8 + 0.2 * team})` }}>
          <Chip color={c.color}>{c.team}</Chip>
        </div>
      )}
    </>
  );
};
const ANAT_DUR = 18 * BEAT;
const Anatomy: React.FC = () => {
  const t = useSpring(0);
  return (
    <Backdrop brand="lab" tag="Số liệu minh hoạ">
      <Drift dur={ANAT_DUR}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", font: `700 58px/1.15 ${DISPLAY}`, letterSpacing: "-.02em", ...fadeUp(t, 24) }}>
          Cùng một dòng tiền, mỗi phòng <span style={{ color: C.acc }}>dừng ở một bước</span>
        </div>
        <div style={{ position: "absolute", left: X0 - 30, width: 6 * COLW + 5 * GAP + 60, top: BASE, borderTop: `2px solid ${C.line}` }} />
        {cols.map((c, i) => <WaterCol key={i} c={c} i={i} />)}
        <Caption delay={COL_AT(5) + 28}>Không ai tính sai. Chỉ là <b style={{ color: C.ink }}>ba định nghĩa khác nhau</b>.</Caption>
      </Drift>
    </Backdrop>
  );
};

/* ---------- 3. Cách sửa (a): mỗi con số một cái tên ---------- */
const NameRow: React.FC<{ v: number; color: string; name: string; team: string; d: number; y: number }> = ({ v, color, name, team, d, y }) => {
  const f = useCurrentFrame();
  const n = useSpring(d), strike = lerp(f, d + 8, d + 14, 0, 1), nm = useSpring(d + 14);
  return (
    <div style={{ position: "absolute", left: 300, top: y, display: "flex", alignItems: "center", gap: 44, height: 110 }}>
      <div style={{ width: 300, textAlign: "right", font: `800 76px ${FONT}`, letterSpacing: "-.03em", fontVariantNumeric: "tabular-nums", color, ...fadeUp(n, 16) }}>{vn(v)} tỷ</div>
      <div style={{ position: "relative", font: `500 40px ${FONT}`, color: C.ink3, opacity: Math.min(1, n) * (1 - 0.5 * strike) }}>
        “Doanh thu”
        <div style={{ position: "absolute", left: -4, top: "52%", height: 4, width: `${strike * 104}%`, background: C.bad, borderRadius: 2 }} />
      </div>
      <div style={{ font: `700 46px ${FONT}`, color: C.ink, opacity: Math.min(1, nm), transform: `translateX(${(1 - nm) * -30}px)` }}>
        → {name} <span style={{ font: `500 26px ${FONT}`, color: C.ink3, marginLeft: 10 }}>{team}</span>
      </div>
    </div>
  );
};
const NAMES_DUR = 13 * BEAT;
const Names: React.FC = () => {
  const t = useSpring(0);
  return (
    <Backdrop brand="lab" tag="Cách sửa · bước 1">
      <Drift dur={NAMES_DUR}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", font: `700 62px/1.15 ${DISPLAY}`, letterSpacing: "-.02em", ...fadeUp(t, 24) }}>
          Ba con số đều đúng. Chỉ thiếu <span style={{ color: C.acc }}>ba cái tên</span>.
        </div>
        <NameRow v={5.61} color={SKY} name="Giá trị đơn đặt (GMV)" team="Kinh doanh" d={16} y={360} />
        <NameRow v={4.82} color={EMERALD} name="Doanh thu thuần" team="Marketing" d={40} y={510} />
        <NameRow v={4.37} color={AMBER} name="Doanh thu đã xuất hoá đơn" team="Kế toán" d={64} y={660} />
      </Drift>
    </Backdrop>
  );
};

/* ---------- 3. Cách sửa (b): chốt định nghĩa thành văn bản ---------- */
const Field: React.FC<{ k: string; v: string; d: number }> = ({ k, v, d }) => {
  const p = useSpring(d);
  return (
    <div style={{ display: "flex", gap: 30, padding: "18px 0", borderTop: `1px solid ${C.line}`, font: `400 32px/1.35 ${FONT}`, ...fadeUp(p, 14) }}>
      <span style={{ width: 280, flex: "none", color: C.ink3, fontWeight: 500 }}>{k}</span><span style={{ color: C.ink }}>{v}</span>
    </div>
  );
};
const DEF_DUR = 16 * BEAT;
const Define: React.FC = () => {
  const t = useSpring(0), card = useSpring(8), note = useSpring(80);
  return (
    <Backdrop brand="lab" tag="Cách sửa · bước 2">
      <Drift dur={DEF_DUR}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", font: `700 60px/1.15 ${DISPLAY}`, letterSpacing: "-.02em", ...fadeUp(t, 24) }}>
          Rồi viết định nghĩa ra, <span style={{ color: C.acc }}>một lần</span>
        </div>
        <Card style={{ position: "absolute", left: 430, width: 1060, top: 270, padding: "36px 48px 20px", ...fadeUp(card, 30) }}>
          <div style={{ font: `700 40px ${FONT}`, color: C.accInk, marginBottom: 18 }}>◆ Doanh thu thuần</div>
          <Field k="Công thức" v="Đơn đã giao − huỷ − hoàn" d={20} />
          <Field k="Lấy từ" v="Bảng đơn hàng + phiếu hoàn" d={32} />
          <Field k="Không gồm" v="Phí ship, voucher sàn" d={44} />
          <Field k="Người chốt" v="Kế toán trưởng" d={56} />
        </Card>
        <div style={{ position: "absolute", left: 0, right: 0, top: 840, display: "flex", justifyContent: "center", ...fadeUp(note, 14) }}>
          <span style={{ font: `500 28px ${FONT}`, color: C.ink2 }}>Một trang Google Sheets cũng làm được. Quan trọng là <b style={{ color: C.ink }}>cả công ty dùng chung</b>.</span>
        </div>
      </Drift>
    </Backdrop>
  );
};

/* ---------- 4. Chốt ý ---------- */
const Punch: React.FC = () => {
  const lines = [["Một", "con", "số."], ["Một", "cái", "tên."], ["Một", "định", "nghĩa."]];
  return (
    <Backdrop brand="lab" tag="Kiến thức nền tảng">
      <Drift dur={6 * BEAT}>
        <div style={{ position: "absolute", left: 200, top: 280, font: `800 128px/1.1 ${DISPLAY}`, letterSpacing: "-.04em" }}>
          {lines.map((l, i) => <div key={i}>{l.map((w, j) => <Word key={j} w={w} delay={4 + i * 14 + j * 3} hl={i === 2} />)}</div>)}
        </div>
      </Drift>
    </Backdrop>
  );
};

/* ---------- 5. Ở Semanio (beat sản phẩm duy nhất) ---------- */
const bars = [{ k: "TikTok Shop", v: 1.9 }, { k: "Shopee", v: 1.3 }, { k: "Cửa hàng", v: 0.96 }, { k: "Website", v: 0.66 }];
const P_ANS = 16, P_ZOOM = 8 * BEAT, PROD_DUR = 14 * BEAT;
const Product: React.FC = () => {
  const f = useCurrentFrame();
  const chip = useSpring(0), win = useSpring(4), chart = useSpring(P_ANS + 14), def = useSpring(P_ANS + 22);
  return (
    <Backdrop tag="Dữ liệu minh hoạ">
      <Drift dur={PROD_DUR} push={{ at: P_ZOOM, to: P_ZOOM + 10, scale: 1.18, x: 1400, y: 640 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center", ...fadeUp(chip, 14) }}>
          <span style={{ font: `600 30px ${FONT}`, color: C.accInk, background: C.accSoft, borderRadius: 999, padding: "12px 26px" }}>Ở Semanio, tụi mình làm sẵn bước này</span>
        </div>
        <div style={{ position: "absolute", left: 220, top: 200, width: 1480, height: 720, background: "#fff", borderRadius: 28, border: `1px solid ${C.line}`, overflow: "hidden",
          boxShadow: "0 1px 2px rgba(12,10,9,.04), 0 18px 50px -14px rgba(12,10,9,.18)", ...fadeUp(win, 30) }}>
          <div style={{ height: 58, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 24px", color: C.ink3, font: `500 18px ${FONT}` }}>
            {[0, 1, 2].map((i) => <div key={i} style={{ width: 13, height: 13, borderRadius: "50%", background: C.line }} />)}
            <span style={{ marginLeft: 16 }}>semanio · Workspace Bán hàng</span>
          </div>
          <div style={{ padding: "34px 56px", display: "flex", flexDirection: "column", gap: 24 }}>
            <UserBubble delay={8}>Doanh thu tháng 11 theo kênh</UserBubble>
            <Assistant start={P_ANS} wps={12} segs={["Tháng 11", { t: "doanh thu thuần", k: "m" }, "đạt", { t: "4,82 tỷ.", k: "b" }]}>
              <div style={{ display: "flex", gap: 24, marginTop: 18 }}>
                <Card style={{ flex: 1.3, ...fadeUp(chart, 20) }}>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 26, height: 230, borderBottom: `1.5px solid ${C.line}`, marginTop: 30 }}>
                    {bars.map((b, i) => {
                      const g = useSpring(P_ANS + 18 + i * 3);
                      return (
                        <div key={i} style={{ flex: 1, height: `${(b.v / 2.1) * 100 * g}%`, borderRadius: "10px 10px 0 0", background: i === 0 ? C.acc : "#E9E3F3", position: "relative" }}>
                          <span style={{ position: "absolute", top: -34, left: 0, right: 0, textAlign: "center", font: `600 22px ${FONT}`, color: C.ink2, opacity: Math.min(1, g) }}>{b.v.toLocaleString("vi-VN")} tỷ</span>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ display: "flex", gap: 26, marginTop: 10 }}>{bars.map((b) => <span key={b.k} style={{ flex: 1, textAlign: "center", font: `500 20px ${FONT}`, color: C.ink3 }}>{b.k}</span>)}</div>
                </Card>
                <Card style={{ flex: 1, borderColor: "#D9C8F2", background: "#FBF8FF", ...fadeUp(def, 20), boxShadow: f > P_ZOOM ? `0 0 0 ${4 * Math.min(1, (f - P_ZOOM) / 8)}px ${C.accSoft}` : undefined }}>
                  <div style={{ font: `600 24px ${FONT}`, color: C.accInk, marginBottom: 14 }}>◆ Theo định nghĩa đã chốt</div>
                  <div style={{ font: `400 24px/1.6 ${FONT}`, color: C.ink2 }}>Doanh thu thuần<br />Đơn đã giao − huỷ − hoàn<br />Người chốt: Kế toán trưởng</div>
                </Card>
              </div>
            </Assistant>
          </div>
        </div>
      </Drift>
    </Backdrop>
  );
};

/* ---------- 6. Outro: kênh trước, sản phẩm một dòng ---------- */
const Outro: React.FC = () => {
  const a = useSpring(0), b = useSpring(10), c = useSpring(24);
  return (
    <Backdrop brand="lab">
      <Drift dur={8 * BEAT}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center" }}>
          <div style={{ font: `800 104px ${DISPLAY}`, letterSpacing: "-.03em", ...fadeUp(a, 30) }}>Tuấn <span style={{ color: C.acc }}>LA</span> Lab</div>
          <div style={{ font: `500 40px ${FONT}`, color: C.ink2, marginTop: 20, ...fadeUp(b, 16) }}>Mỗi tuần một khái niệm data, nói bằng tiếng Việt.</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, font: `500 28px ${FONT}`, color: C.ink3, ...fadeUp(c, 12) }}>
          <LogoMark size={30} /> Thử Semanio miễn phí · link ở mô tả
        </div>
      </Drift>
    </Backdrop>
  );
};

const OVERLAP = 6;
const V4: { S: React.FC; dur: number }[] = [
  { S: Pain, dur: 8 * BEAT }, { S: Anatomy, dur: ANAT_DUR }, { S: Names, dur: NAMES_DUR }, { S: Define, dur: DEF_DUR },
  { S: Punch, dur: 6 * BEAT }, { S: Product, dur: PROD_DUR }, { S: Outro, dur: 8 * BEAT },
];
export const TOTAL_V4 = V4.reduce((a, s) => a + s.dur, 0) - OVERLAP * (V4.length - 1);

export const ChatSampleV4: React.FC = () => {
  let at = 0;
  return (
    <Motion.Provider value="snap">
      <AbsoluteFill style={{ background: C.bg }}>
        {V4.map(({ S, dur }, i) => {
          const from = at; at += dur - OVERLAP;
          return (
            <Sequence key={i} from={from} durationInFrames={dur}>
              <ZoomCut dur={dur} first={i === 0} last={i === V4.length - 1}><S /></ZoomCut>
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </Motion.Provider>
  );
};
