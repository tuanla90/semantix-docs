// Kit style "chat-first" cho video Semanio. Các component ở đây là bản mẫu,
// sau khi duyệt sẽ chuyển vào engine blog2video (kit.tsx) và đọc timing từ voice.
import React from "react";
import { interpolate, spring, useCurrentFrame, Easing } from "remotion";
import { BRAND } from "./brand";

export const C = {
  bg: "#FAFAF9", bg2: "#F4F3F1", card: "#FFFFFF", line: "#E7E5E4",
  ink: "#0C0A09", ink2: "#57534E", ink3: "#A8A29E",
  acc: BRAND.color.acc, accSoft: BRAND.color.accSoft, accInk: BRAND.color.accInk,
  ok: "#059669", bad: "#DC2626",
};
export const FONT = "Inter, 'DejaVu Sans', sans-serif";
export const DISPLAY = "'Inter Display', Inter, sans-serif";
const SHADOW = "0 1px 2px rgba(12,10,9,.04), 0 12px 40px -12px rgba(12,10,9,.14)";

/* ---------- thời gian ---------- */
/** "soft" = nhịp v1 (~1s mỗi hiệu ứng). "snap" = nhịp v2 (~0,35s, hơi nảy). */
export const Motion = React.createContext<"soft" | "snap">("soft");
export const useSpring = (delay = 0, damping = 200) => {
  const f = useCurrentFrame();
  const fps = 30; // mọi mốc thời gian tính theo nhịp 30; bản xuất 60 khung/giây chia đôi số khung (xem makeLongVideo)
  const mode = React.useContext(Motion);
  const config = mode === "snap" ? { damping: 20, stiffness: 240, mass: 0.6 } : { damping };
  return spring({ frame: f - delay, fps, config });
};
export const fadeUp = (p: number, dist = 24): React.CSSProperties => ({
  opacity: p, transform: `translateY(${(1 - p) * dist}px)`,
});
/** gõ từng ký tự: cps = ký tự/giây */
export const useTyped = (text: string, start: number, cps = 22) => {
  const f = useCurrentFrame();
  const fps = 30; // mọi mốc thời gian tính theo nhịp 30; bản xuất 60 khung/giây chia đôi số khung (xem makeLongVideo)
  const n = Math.max(0, Math.floor(((f - start) / fps) * cps));
  return { shown: text.slice(0, n), done: n >= text.length };
};
/** chảy chữ theo từ: wps = từ/giây (sau này thay bằng word timings của align) */
export const useStreamWords = (start: number, wps = 7) => {
  const f = useCurrentFrame();
  const fps = 30; // mọi mốc thời gian tính theo nhịp 30; bản xuất 60 khung/giây chia đôi số khung (xem makeLongVideo)
  return Math.max(0, Math.floor(((f - start) / fps) * wps));
};

/* ---------- nền & khung ---------- */
export const Backdrop: React.FC<{ tag?: string; brand?: "semanio" | "lab"; children: React.ReactNode }> = ({ tag, brand = "semanio", children }) => {
  const f = useCurrentFrame();
  const drift = React.useContext(Motion) === "snap" ? f : 0; // v2: nền trôi chậm, không frame nào chết
  const gx = 70 + Math.sin(drift / 90) * 12, gy = -10 + Math.cos(drift / 110) * 8;
  return (
  <div style={{ position: "absolute", inset: 0, background: C.bg, fontFamily: FONT, color: C.ink, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(1200px 700px at ${gx}% ${gy}%,#EFE7FA 0%,transparent 60%),radial-gradient(900px 600px at ${-10 + Math.sin(drift / 70) * 8}% 110%,#F3EEE6 0%,transparent 60%)` }} />
    {brand === "lab" ? <LabMark /> : <Wordmark />}
    {tag && <div style={{ position: "absolute", right: 64, top: 54, font: `500 24px ${FONT}`, color: "#8A837D" }}>{tag}</div>}
    {children}
  </div>
  );
};
export const LogoMark: React.FC<{ size?: number }> = ({ size = 30 }) => (
  <span style={{ width: size, height: size, borderRadius: size * 0.3, background: C.acc, display: "inline-block", position: "relative", flex: "none" }}>
    <span style={{ position: "absolute", inset: size * 0.27, borderRadius: "50%", border: `${Math.max(2, size * 0.1)}px solid #fff`, borderRightColor: "transparent" }} />
  </span>
);
/** dấu kênh Tuấn LA Lab: dùng ở phần kiến thức, không gắn sản phẩm */
export const LabMark: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <div style={{ position: "absolute", left: 64, top: 52, font: `700 ${size}px ${FONT}`, display: "flex", gap: 10, alignItems: "center", color: C.ink }}>
    <span>{BRAND.channel.pre}<span style={{ color: C.acc }}>{BRAND.channel.accent}</span>{BRAND.channel.post}</span>
  </div>
);
const Wordmark = () => (
  <div style={{ position: "absolute", left: 64, top: 52, font: `700 26px ${FONT}`, display: "flex", gap: 12, alignItems: "center" }}>
    <LogoMark />{BRAND.product}
  </div>
);

export const Caption: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 12 }) => {
  const p = useSpring(delay);
  return (
    <div style={{ position: "absolute", left: "50%", bottom: 64, transform: `translateX(-50%) translateY(${(1 - p) * 20}px)`, opacity: p,
      font: `500 34px ${FONT}`, color: C.ink2, background: "rgba(255,255,255,.9)", padding: "14px 28px", borderRadius: 999, border: `1px solid ${C.line}`, whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
};

export const ChatWindow: React.FC<{ title?: string; style: React.CSSProperties; children: React.ReactNode; delay?: number; accent?: boolean }> =
  ({ title, style, children, delay = 0, accent }) => {
    const p = useSpring(delay);
    return (
      <div style={{ position: "absolute", background: C.card, border: `1px solid ${accent ? "#D9C8F2" : C.line}`, borderRadius: 28, boxShadow: SHADOW, overflow: "hidden",
        opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${0.98 + p * 0.02})`, ...style }}>
        <div style={{ height: 58, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 24px", color: accent ? C.accInk : C.ink3, font: `500 18px ${FONT}` }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ width: 13, height: 13, borderRadius: "50%", background: C.line }} />)}
          <span style={{ marginLeft: 16 }}>{title}</span>
        </div>
        <div style={{ padding: "40px 56px", display: "flex", flexDirection: "column", gap: 28 }}>{children}</div>
      </div>
    );
  };

export const UserBubble: React.FC<{ children: React.ReactNode; delay?: number; style?: React.CSSProperties }> = ({ children, delay = 0, style }) => {
  const p = useSpring(delay);
  return (
    <div style={{ alignSelf: "flex-end", background: C.bg2, borderRadius: "24px 24px 6px 24px", padding: "20px 28px", font: `500 30px/1.4 ${FONT}`, ...fadeUp(p, 16), ...style }}>
      {children}
    </div>
  );
};

export const Caret = () => {
  const f = useCurrentFrame();
  return <span style={{ display: "inline-block", width: 3, height: "1.05em", background: C.acc, verticalAlign: "-.15em", marginLeft: 4, opacity: Math.floor(f / 15) % 2 ? 0.2 : 1 }} />;
};

/** Câu trả lời của AI: avatar + các đoạn chữ chảy theo từ. Đoạn có dạng [text, kiểu] */
export type Seg = string | { t: string; k: "b" | "m" };
export const Assistant: React.FC<{ segs: Seg[]; start: number; wps?: number; children?: React.ReactNode; size?: number }> =
  ({ segs, start, wps = 7, children, size = 30 }) => {
    const n = useStreamWords(start, wps);
    const p = useSpring(start - 4);
    let used = 0;
    const total = segs.reduce<number>((a, s) => a + (typeof s === "string" ? s : s.t).split(" ").length, 0);
    const out = segs.map((s, i) => {
      const text = typeof s === "string" ? s : s.t;
      const words = text.split(" ");
      const take = Math.max(0, Math.min(words.length, n - used));
      used += words.length;
      const shown = words.slice(0, take).join(" ") + (take > 0 && take < words.length ? "" : "");
      if (!take) return null;
      if (typeof s === "string") return <span key={i}>{shown} </span>;
      return s.k === "b"
        ? <b key={i}>{shown} </b>
        : <span key={i}><mark style={{ background: C.accSoft, color: C.accInk, padding: "0 8px", borderRadius: 8, fontWeight: 600 }}>{shown}</mark> </span>;
    });
    return (
      <div style={{ display: "flex", gap: 20, font: `400 ${size}px/1.5 ${FONT}`, opacity: p }}>
        <div style={{ marginTop: 4 }}><LogoMark size={44} /></div>
        <div style={{ flex: 1 }}>
          <div>{out}{n < total && <Caret />}</div>
          {children}
        </div>
      </div>
    );
  };

export const Pill: React.FC<{ on?: boolean; children: React.ReactNode; delay: number }> = ({ on, children, delay }) => {
  const p = useSpring(delay);
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, borderRadius: 999, padding: "12px 24px", font: `600 24px ${FONT}`,
      border: `1.5px solid ${on ? C.acc : C.line}`, background: on ? C.accSoft : "#fff", color: on ? C.accInk : C.ink, ...fadeUp(p, 12) }}>
      {on ? "✓ " : ""}{children}
    </span>
  );
};

/** con trỏ chuột di chuyển từ from -> to, click lúc tới nơi */
export const Cursor: React.FC<{ from: [number, number]; to: [number, number]; start: number; dur?: number }> = ({ from, to, start, dur = 24 }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const x = from[0] + (to[0] - from[0]) * t, y = from[1] + (to[1] - from[1]) * t;
  const click = interpolate(f, [start + dur, start + dur + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const vis = interpolate(f, [start - 8, start], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: vis, pointerEvents: "none" }}>
      {click > 0 && click < 1 && <div style={{ position: "absolute", left: -40 * click, top: -40 * click, width: 80 * click, height: 80 * click, borderRadius: "50%", border: `3px solid ${C.acc}`, opacity: 1 - click }} />}
      <svg width="34" height="34" viewBox="0 0 24 24" style={{ position: "absolute", left: -4, top: -2 }}><path d="M4 2l16 9-7 2-3 7z" fill={C.ink} stroke="#fff" strokeWidth="1.5" /></svg>
    </div>
  );
};

export const Card: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, padding: "26px 30px", ...style }}>{children}</div>
);

export const Chip: React.FC<{ color?: string; children: React.ReactNode }> = ({ color = C.acc, children }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, border: `1px solid ${C.line}`, background: "#fff", borderRadius: 999, padding: "8px 18px", font: `500 22px ${FONT}`, color: C.ink2 }}>
    <i style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />{children}
  </div>
);

/** zoom camera mượt vào một điểm */
export const Camera: React.FC<{ keys: { at: number; scale: number; x: number; y: number }[]; children: React.ReactNode }> = ({ keys, children }) => {
  const f = useCurrentFrame();
  const frames = keys.map((k) => k.at);
  const opt = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const, easing: Easing.inOut(Easing.cubic) };
  const s = interpolate(f, frames, keys.map((k) => k.scale), opt);
  const x = interpolate(f, frames, keys.map((k) => k.x), opt);
  const y = interpolate(f, frames, keys.map((k) => k.y), opt);
  return <div style={{ position: "absolute", inset: 0, transformOrigin: `${x}px ${y}px`, transform: `scale(${s})` }}>{children}</div>;
};
