import React from "react";
import { AbsoluteFill, Audio, Easing, Freeze, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, DISPLAY, Backdrop, Card, Chip, LogoMark, Motion, useSpring } from "./kit";
import { lerp } from "./ScenesV3";
import { BRAND } from "./brand";
import { Person } from "./illus";
import FIT from "./fit.json";
import TAN from "./tan.json";

/* Bộ khung dùng chung cho mọi BẢN DÀI dựng theo voice thật (timings.json + beats.json của slug).
   Style: kiến thức trước (dấu kênh), sản phẩm một beat; nhịp hai pha; camera chỉ zoom chậm, không trôi ngang. */

export type Wd = { w: string; s: number; e: number; /** chữ gốc trước khi gộp cụm, để w() vẫn tìm được mốc */ g?: string };
export type Sent = { text: string; start: number; end: number; words: Wd[] };
export const FPS = 30;
export const SKY = "#0EA5E9", EMERALD = "#10B981", AMBER = "#F59E0B", ROSE = "#F43F5E", SLATE = "#64748B";
/** đi êm: khởi động và dừng đều từ từ (lerp thường lao đi ngay khung đầu) */
export const muot = (f: number, a: number, b: number, from: number, to: number) => interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });
/** sân khấu đứng yên (không zoom, không trôi). Thu 96% về phía trên để chừa chỗ cho phụ đề */
export const Drift: React.FC<{ dur?: number; children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ transform: "scale(.96)", transformOrigin: "50% 0" }}>{children}</AbsoluteFill>;
/** chuyển beat: màn tím nhạt khép lại thành vòng tròn rồi mở ra ở beat sau (thay cho zoom) */
export const Iris: React.FC<{ dur: number; first: boolean; last: boolean; children: React.ReactNode }> = ({ dur, first, last, children }) => {
  const f = useCurrentFrame();
  const k = Math.min(first ? 1 : muot(f, 0, 17, 0, 1), last ? 1 : muot(f, dur - 14, dur, 1, 0));
  const R = 1130 * k;
  return <AbsoluteFill>{children}{k < 1 && <div style={{ position: "absolute", left: 960 - R, top: 500 - R, width: 2 * R, height: 2 * R, borderRadius: "50%", boxShadow: `0 0 0 ${(10 + 14 * (1 - k)) * Math.min(1, k * 8)}px ${C.acc}, 0 0 0 2600px ${C.accSoft}` }} />}</AbsoluteFill>;
};

/* ---------- khung chung ---------- */
/** một pha: bung vào ở from, mờ ra ở to */
/* Vừa khung: src/fit.json (sinh bằng tools/fit.py) ghi cho từng cảnh một phép phóng CỐ ĐỊNH [s, tx, ty] để hình lấp khung, không phải zoom theo thời gian.
   Khoá: tên composition → beat → mốc from của Phase ("b" = cả beat, khi beat có hình nằm ngoài Phase). Đổi lời/voice thì chạy lại tools/fit.py. */
type Fit = [number, number, number];
const FITS = FIT as unknown as Record<string, Record<string, Record<string, Fit>>>;
/** do: "" chạy thường · "trong" đo cả cảnh · "ngoai" đo phần nằm ngoài Phase */
const Canh = React.createContext<{ fit: Record<string, Fit>; id: string; do: string; x?: Fit }>({ fit: {}, id: "", do: "" });
const vua = (x?: Fit): React.CSSProperties | undefined => (x ? { transform: `translate(${x[1]}px, ${x[2]}px) scale(${x[0]})`, transformOrigin: "0 0" } : undefined);
export const Phase: React.FC<{ from: number; to?: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame(), canh = React.useContext(Canh);
  if (canh.do && canh.id) { if (canh.do === "ngoai") return null; console.log(`FIT|${canh.id}|${Math.round(from)}|${to === undefined ? "" : Math.round(to)}`); }
  const p = muot(f, from - 1, from + 8, 0, 1);
  const out = to === undefined ? 0 : muot(f, to - 8, to + 3, 0, 1);
  if (f < from - 1 || (to !== undefined && f > to + 3)) return null;
  const x = canh.fit[String(Math.round(from))], trong = <AbsoluteFill style={x && vua(x)}>{children}</AbsoluteFill>;
  // Phase lồng trong Phase thì không phóng thêm lần nữa
  return <AbsoluteFill style={{ opacity: p * (1 - out) }}>{canh.id ? <Canh.Provider value={{ fit: {}, id: "", do: canh.do, x: x ?? canh.x }}>{trong}</Canh.Provider> : trong}</AbsoluteFill>;
};
/* ---------- chữ hiện theo từng từ ---------- */
/** độ hiện của một từ: bật lên từ dưới, hơi nảy */
const rise = (f: number, at: number) => spring({ frame: f - at, fps: FPS, config: { damping: 16, stiffness: 210, mass: 0.6 } });
/** chữ tiêu đề: từng từ nhô lên nối nhau; cụm <Acc> được quét bút dạ quang sau khi hiện.
    Phần tử khác (Tag, Strike…) hiện nguyên khối. Chữ đổi giữa chừng thì dùng <Swap> để chữ mới cũng có hiệu ứng. */
export const Words: React.FC<{ at: number; step?: number; children: React.ReactNode }> = ({ at, step = 2, children }) => {
  const f = useCurrentFrame();
  let n = 0;
  const unit = (node: React.ReactNode, key: React.Key) => {
    const p = rise(f, at + n++ * step);
    return <span key={key} style={{ display: "inline-block", opacity: Math.min(1, Math.max(0, p * 1.5)), transform: `translateY(${(1 - p) * 0.55}em) rotate(${(1 - p) * 2.5}deg)`, filter: p < 0.9 ? `blur(${(1 - p) * 5}px)` : undefined }}>{node}</span>;
  };
  const walk = (node: React.ReactNode): React.ReactNode => React.Children.map(node, (x, i) => {
    if (typeof x === "string" || typeof x === "number") return String(x).split(/(\s+)/).map((t, k) => (t.trim() ? unit(t, `${i}-${k}`) : t));
    if (!React.isValidElement(x)) return x;
    const el = x as React.ReactElement<{ children?: React.ReactNode; c?: string }>;
    if (el.type === React.Fragment) return walk(el.props.children);
    if (el.type === Swap || el.type === "br" || el.type === "div") return el;
    if (el.type === Acc) {
      const inner = walk(el.props.children), c = el.props.c ?? C.acc, k = lerp(f, at + n * step + 5, at + n * step + 19, 0, 100);
      return <span style={{ color: c, backgroundImage: `linear-gradient(color-mix(in srgb, ${c} 20%, transparent), color-mix(in srgb, ${c} 20%, transparent))`, backgroundRepeat: "no-repeat", backgroundPosition: "0 86%", backgroundSize: `${k}% 26%`, borderRadius: 6 }}>{inner}</span>;
    }
    return unit(el, i);
  });
  return <>{walk(children)}</>;
};
/** chữ đổi theo mốc: steps xếp từ mốc muộn tới mốc sớm, lấy mốc đầu tiên đã tới; chưa tới mốc nào thì là base */
export const Swap: React.FC<{ at: number; base?: React.ReactNode; steps: [number, React.ReactNode][] }> = ({ at, base = null, steps }) => {
  const f = useCurrentFrame();
  const hit = steps.find(([a]) => f >= a);
  // chưa tới mốc mà chưa có chữ: giữ sẵn chỗ trống, để lúc chữ hiện ra dòng căn giữa không bị xô ngang
  if (!hit && (base === null || base === "")) return <span style={{ visibility: "hidden" }}>{steps[steps.length - 1][1]}</span>;
  // chữ cũ mờ dần ngay trước mốc đổi, không tắt phụt
  const sau = Math.min(...steps.map(([a]) => a).filter((a) => a > f), Infinity), mo = sau === Infinity ? 1 : muot(f, sau - 6, sau, 1, 0);
  return <span style={{ opacity: mo }}><Words key={hit ? hit[0] : "base"} at={hit ? Math.max(at, hit[0]) : at}>{hit ? hit[1] : base}</Words></span>;
};
const isHeadline = (st: React.CSSProperties | undefined, ch: React.ReactNode) => st?.left === 0 && st?.right === 0 && st?.textAlign === "center" && !st?.display && React.Children.toArray(ch).some((x) => typeof x === "string" && x.trim());
/** đung đưa: lò xo ít cản, dùng cho bảng treo, kim đồng hồ, vật rơi */
export const swing = (f: number, at: number, damping = 9, stiffness = 130) => (f < at ? 0 : spring({ frame: f - at, fps: FPS, config: { damping, stiffness, mass: 0.7 } }));
/** rơi tự do rồi nảy hai nhịp: trả về phần độ cao còn lại, 1 → 0 */
export const nay = (f: number, at: number, d = 12) => {
  const x = (f - at) / d;
  if (x <= 0) return 1;
  if (x < 1) return 1 - x * x;
  if (x < 1.7) { const u = (x - 1.35) / 0.35; return 0.13 * (1 - u * u); }
  if (x < 2.1) { const u = (x - 1.9) / 0.2; return 0.035 * (1 - u * u); }
  return 0;
};
/** kiểu hiện: treo = bảng lật xuống rồi đung đưa · moc = mọc lên từ chân · cuon = mở cuộn từ trên · quet = chữ được quét ra · xoay = quay mặt lại · roi = rơi xuống rồi nảy */
export type Kieu = "treo" | "moc" | "cuon" | "quet" | "xoay" | "roi";
const kieuOf = (ch: React.ReactNode, st?: React.CSSProperties): Kieu => {
  const xs = React.Children.toArray(ch), x = xs[0];
  if (React.isValidElement(x)) {
    if (x.type === Card) return "treo";
    if (x.type === Person) return "moc";
    if (x.type === AppWindow) return "cuon";
    if (x.type === Tag) return "quet";
  }
  return st?.font && !st.display && xs.every((c) => typeof c === "string" || typeof c === "number" || (React.isValidElement(c) && [Acc, "br", "span", "b"].includes(c.type as never))) ? "quet" : "xoay";
};
/** lật/xoay vào cảnh vẽ bằng phép co 2D (cos góc): phép xoay 3D có lúc làm trình duyệt vẽ sót cả cảnh trong một khung */
const gap = (deg: number) => Math.cos((deg * Math.PI) / 180);
export const Pop: React.FC<{ at: number; style?: React.CSSProperties; children: React.ReactNode; kieu?: Kieu; dist?: number }> = ({ at, style, children, kieu, dist }) => {
  const f = useCurrentFrame();
  if (isHeadline(style, children)) return <div style={{ position: "absolute", zIndex: 5, ...style }}><Words at={at}>{children}</Words></div>;
  const k = kieu ?? (dist !== undefined ? "roi" : kieuOf(children, style)), q = lerp(f, at, at + 10, 0, 1), base = style?.transform ?? "";
  const hien = Math.min(1, lerp(f, at - 1, at + 3, 0, 1));
  let more: React.CSSProperties;
  if (k === "treo") more = { transform: `${base} scaleY(${gap((1 - swing(f, at)) * 80)})`, transformOrigin: "50% 0", opacity: hien };
  else if (k === "moc") { const q = swing(f, at, 10, 190), p = q > 1 ? 1 + (q - 1) * 0.35 : q; /* nảy nhẹ: vật cao không chạm tiêu đề */ more = { transform: `${base} scale(${1 + (1 - p) * 0.22}, ${Math.max(0, p)})`, transformOrigin: "50% 100%", opacity: hien }; }
  else if (k === "cuon") more = { clipPath: q < 1 ? `inset(-60px -60px ${100 - q * 100}% -60px)` : undefined, opacity: hien };
  else if (k === "quet") more = { clipPath: q < 1 ? (style?.textAlign === "center" ? `inset(-30px ${50 - q * 54}% -30px ${50 - q * 54}%)` : `inset(-30px ${100 - q * 104}% -30px -30px)`) : undefined, opacity: hien };
  else if (k === "roi") more = { transform: `${base} translateY(${-nay(f, at) * 520}px)`, opacity: hien };
  else more = { transform: `${base} scaleX(${gap((1 - swing(f, at, 12, 150)) * 75)})`, opacity: hien };
  // đứng yên rồi thì bỏ hẳn phép xoay 3D: giữ lại vừa làm chữ mờ, vừa có lúc trình duyệt vẽ sót cả khối trong một hai khung
  if (f > at + 24 && (k === "treo" || k === "moc" || k === "xoay") && Math.abs(1 - swing(f, at, k === "treo" ? 9 : k === "moc" ? 10 : 12, k === "treo" ? 130 : k === "moc" ? 190 : 150)) < 0.0015) more = { transform: base || undefined, opacity: hien };
  return <div style={{ position: "absolute", ...style, ...more }}>{children}</div>;
};
export const Title: React.FC<{ at?: number; top?: number; size?: number; children: React.ReactNode }> = ({ at = 0, top = 150, size = 64, children }) => (
  <div style={{ zIndex: 5, position: "absolute", left: 120, right: 120, top, textAlign: "center", font: `700 ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}><Words at={at}>{children}</Words></div>
);
export const Acc: React.FC<{ children: React.ReactNode; c?: string }> = ({ children, c = C.acc }) => <span style={{ color: c }}>{children}</span>;
export const Tag: React.FC<{ color?: string; bg?: string; children: React.ReactNode; size?: number }> = ({ color = C.accInk, bg = C.accSoft, children, size = 28 }) => (
  <span style={{ display: "inline-block", font: `600 ${size}px ${FONT}`, color, background: bg, borderRadius: 999, padding: "10px 24px", whiteSpace: "nowrap" }}>{children}</span>
);
export const Center: React.FC<{ top: number; children: React.ReactNode }> = ({ top, children }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", gap: 24 }}>{children}</div>
);

/** phụ đề theo từng từ của voice: từ đã đọc đậm, từ sắp đọc nhạt */
/** sửa chữ hiển thị trong phụ đề: timings ghi theo cách đọc ("Gu-gồ Sít") hoặc tên cũ ("Semantix") → chính tả đúng */
export const BASE_FIX: Record<string, string> = { "Semantix": BRAND.product, "Semantix,": BRAND.product + ",", "Semantix.": BRAND.product + "." };
/** cắt câu thành từng dòng ngắn: ưu tiên ngắt sau dấu câu, các dòng dài gần bằng nhau */
const CAP_MAX = 46;
const isNum = (t: string) => /\d/.test(t);
const capLines = (ws: Wd[], fix: Record<string, string>): Wd[][] => {
  const v = ws.map((x) => ({ ...x, w: fix[x.w] ?? x.w })).filter((x) => x.w !== "");
  const len = (i: number, j: number) => v.slice(i, j).reduce((a, x) => a + x.w.length + 1, -1);
  const n = v.length, all = len(0, n);
  if (all <= CAP_MAX) return [v];
  const goal = all / Math.ceil(all / CAP_MAX);
  const best: { c: number; from: number }[] = [{ c: 0, from: 0 }];
  for (let j = 1; j <= n; j++) {
    best[j] = { c: Infinity, from: j - 1 };
    for (let i = j - 1; i >= 0; i--) {
      const l = len(i, j);
      if (l > CAP_MAX + 4 && i < j - 1) break;
      const soft = j === n || /[.,:;?!…]["”]?$/.test(v[j - 1].w) ? 0 : 700;
      const c = best[i].c + (l - goal) ** 2 + soft + 40;
      if (c < best[j].c) best[j] = { c, from: i };
    }
  }
  const out: Wd[][] = [];
  for (let j = n; j > 0; j = best[j].from) out.unshift(v.slice(best[j].from, j));
  return out;
};
/** phụ đề một dòng: từ đang đọc nhô lên trên nền tím nhạt, con số giữ màu tím, từ chưa đọc thì mờ */
export const Subtitle: React.FC<{ sents: Sent[]; fix?: Record<string, string> }> = ({ sents, fix = BASE_FIX }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const lines = React.useMemo(() => sents.map((x) => capLines(x.words, fix)), [sents, fix]);
  const si = sents.findIndex((x, i) => t >= x.start - 0.05 && (t < x.end + 0.25 || (sents[i + 1] === undefined && t < x.end + 0.8)) && !(sents[i + 1] && t >= sents[i + 1].start - 0.05));
  if (si < 0) return null;
  let li = 0;
  lines[si].forEach((l, i) => { if (i && t >= l[0].s - 0.08) li = i; });
  const line = lines[si][li];
  const from = (li ? line[0].s - 0.08 : sents[si].start - 0.05) * FPS;
  const p = rise(f, from);
  // câu/dòng tắt lúc nào thì mờ dần ngay trước lúc đó, không biến mất trong một khung
  const nx = sents[si + 1], cuoi = !nx;
  const het = (li + 1 < lines[si].length ? lines[si][li + 1][0].s - 0.08 : cuoi ? sents[si].end + 0.8 : Math.min(sents[si].end + 0.25, nx.start - 0.05)) * FPS;
  const mo = muot(f, from - 1, from + 5, 0, 1) * muot(f, het - 5, het, 1, 0);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 126, display: "flex", justifyContent: "center" }}>
      <div style={{ font: `600 44px/1.3 ${FONT}`, letterSpacing: "-.01em", wordSpacing: ".1em", whiteSpace: "nowrap", background: "rgba(255,255,255,.94)", border: `1.5px solid ${C.line}`, borderRadius: 22, padding: "9px 24px", boxShadow: "0 14px 36px -16px rgba(12,10,9,.28)", opacity: mo, transform: `translateY(${(1 - p) * 14}px) scale(${0.97 + 0.03 * p})` }}>
        {line.map((w, i) => {
          const end = line[i + 1]?.s ?? w.e + 0.1;
          const on = t >= w.s, k = lerp(t, w.s - 0.03, w.s + 0.08, 0, 1) * (1 - lerp(t, end - 0.02, end + 0.12, 0, 1));
          return <React.Fragment key={i}>{i ? " " : ""}<span style={{ position: "relative", display: "inline-block", zIndex: 0, transform: `translateY(${-3 * k}px) scale(${1 + 0.05 * k})`, color: k > 0.4 || (on && isNum(w.w)) ? C.acc : on ? C.ink : "#B8B1AB" }}>
            <span style={{ position: "absolute", left: -6, right: -6, top: 3, bottom: 1, borderRadius: 12, background: C.accSoft, opacity: k, zIndex: -1 }} />{w.w}
          </span></React.Fragment>;
        })}
      </div>
    </div>
  );
};

/** thẻ số đếm lên */
export const Num: React.FC<{ at: number; team: string; color: string; v: number; note?: string; style?: React.CSSProperties; big?: number }> = ({ at, team, color, v, note, style, big = 84 }) => {
  const f = useCurrentFrame();
  const p = useSpring(at);
  const val = lerp(f, at + 2, at + 20, 0, v);
  return (
    <Card style={{ position: "absolute", padding: "34px 40px", opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - Math.min(1, p)) * 80}px)`, boxShadow: "0 12px 40px -12px rgba(12,10,9,.18)", ...style }}>
      <div style={{ marginBottom: 20 }}><Chip color={color}>{team}</Chip></div>
      <div style={{ font: `800 ${big}px ${FONT}`, letterSpacing: "-.03em", fontVariantNumeric: "tabular-nums" }}>{val.toFixed(1).replace(".", ",")} tỷ</div>
      {note && <div style={{ font: `400 24px ${FONT}`, color: C.ink3, marginTop: 12 }}>{note}</div>}
    </Card>
  );
};
export const Badge: React.FC<{ at: number; ok?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, ok, children, style }) => {
  const f = useCurrentFrame();
  const p = useSpring(at);
  const wob = ok ? 0 : Math.sin((f - at) / 2.2) * 4 * Math.max(0, 1 - (f - at) / 30);
  return (
    <div style={{ position: "absolute", ...style, opacity: Math.min(1, p * 2), transform: `scale(${0.7 + 0.3 * Math.min(1, p)}) rotate(${wob}deg)` }}>
      <span style={{ font: `700 26px ${FONT}`, color: ok ? C.ok : C.bad, background: ok ? "#ECFDF5" : "#FEF2F2", border: `1.5px solid ${ok ? "#A7F3D0" : "#FECACA"}`, borderRadius: 14, padding: "8px 16px", whiteSpace: "nowrap" }}>{children}</span>
    </div>
  );
};
export const Strike: React.FC<{ at: number; children: React.ReactNode; color?: string }> = ({ at, children, color = C.bad }) => {
  const f = useCurrentFrame();
  const k = lerp(f, at, at + 8, 0, 1);
  return (
    <span style={{ position: "relative", display: "inline-block", opacity: 1 - 0.45 * k }}>
      {children}
      <span style={{ position: "absolute", opacity: k > 0 ? 1 : 0, left: -6, top: "54%", height: 5, width: `calc(${k * 100}% + 12px)`, background: color, borderRadius: 3 }} />
    </span>
  );
};
export const Arrow: React.FC<{ at: number; x: number; y: number; w: number; color?: string; rot?: number }> = ({ at, x, y, w, color = C.ink3, rot = 0 }) => {
  const f = useCurrentFrame();
  const k = lerp(f, at, at + 10, 0, 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 0, transform: `rotate(${rot}deg)`, transformOrigin: "left center" }}>
      <div style={{ width: `${k * 100}%`, borderTop: `3px solid ${color}` }} />
      <div style={{ position: "absolute", left: `calc(${k * 100}% - 14px)`, top: -9, width: 0, height: 0, borderLeft: `16px solid ${color}`, borderTop: "8px solid transparent", borderBottom: "8px solid transparent", opacity: k > 0.05 ? 1 : 0 }} />
    </div>
  );
};

/** chữ to / chữ vừa căn giữa, và ghi chú nhỏ "số minh hoạ" góc dưới */
export const Big: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, top, size = 72, color = C.ink, children }) => (
  <div style={{ zIndex: 5, position: "absolute", left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}><Words at={at}>{children}</Words></div>
);
export const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <div style={{ zIndex: 5, position: "absolute", left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}><Words at={at}>{children}</Words></div>
);
export const Note: React.FC<{ at?: number; left?: number; top?: number; children?: React.ReactNode }> = ({ at = 0, left = 160, top = 860, children = "tình huống & số minh hoạ" }) => {
  // ghi chú nhỏ không tính vào vùng hình; cảnh được phóng thì chữ giữ cỡ 26px và nằm ngay trên phụ đề
  const { x, do: dodac } = React.useContext(Canh), [k, tx, ty] = x ?? [1, 0, 0];
  if (dodac) return null;
  return <Pop at={at} style={{ left: x ? Math.max(left, (90 - tx) / k) : left, top: x && top >= 600 ? Math.min(top, (852 - ty) / k) : top, font: `500 ${26 / k}px ${FONT}`, color: "#8A837D" }}>{children}</Pop>;
};

/** s(b,i,off): frame câu i của beat b bắt đầu (+off giây). w(b,i,"từ"): frame voice đọc tới từ đó. */
export const makeTiming = (TM: Record<string, Sent[]>) => ({
  s: (b: string, i: number, off = 0) => Math.round((TM[b][i].start + off) * FPS),
  w: (b: string, i: number, word: string) => {
    const ws = TM[b][i].words;
    const hop = (v = "") => v.toLowerCase().replace(/^["“]+|[.,:?!”"]+$/g, "").startsWith(word.toLowerCase());
    const k0 = ws.findIndex((x) => hop(x.w)), k = k0 >= 0 ? k0 : ws.findIndex((x) => hop(x.g));
    return Math.round((k >= 0 ? ws[k].s : TM[b][i].start) * FPS);
  },
});

/** phụ đề: gộp cụm phiên âm nhiều chữ về chính tả đúng ("mê đi ừn" → median, "xim sần" → Simpson) */
export const joinPhrase = (tm: Record<string, Sent[]>, parts: string[], to: string) => {
  for (const sents of Object.values(tm)) for (const st of sents) {
    const ws = st.words;
    for (let i = 0; i + parts.length <= ws.length; i++) {
      const last = ws[i + parts.length - 1].w;
      const ok = parts.every((p, j) => (j === parts.length - 1 ? ws[i + j].w.replace(/[.,:?!]+$/, "") : ws[i + j].w) === p);
      if (!ok) continue;
      const punct = last.slice(parts[parts.length - 1].length);
      ws[i] = { ...ws[i], w: to + punct, g: ws[i].g ?? ws[i].w };
      for (let j = 1; j < parts.length; j++) ws[i + j] = { ...ws[i + j], w: "", g: ws[i + j].g ?? ws[i + j].w };
    }
  }
};

/** nạp timings + beats của slug; beat nào chưa thu voice thì chèn timings ước lượng (tools/estimate_timings.py) */
export type BeatInfo = { id: string; audio: string; durationInFrames: number; real?: boolean };
export type Est = { id: string; durationInFrames: number; sentences: unknown[] };
export const loadSlug = (tj: unknown, bj: unknown, slug: string, ests: { est: Est; after: string }[] = []) => {
  const TM = { ...(tj as Record<string, Sent[]>) };
  delete (TM as Record<string, unknown>)._estimated;
  const BEATS: BeatInfo[] = (bj as (BeatInfo & { estimated?: boolean })[]).map((x) => ({ ...x, real: !x.estimated }));
  for (const { est, after } of ests) {
    if (!TM[est.id]) TM[est.id] = est.sentences as Sent[];
    if (!BEATS.find((x) => x.id === est.id)) {
      BEATS.splice(BEATS.findIndex((x) => x.id === after) + 1, 0, { id: est.id, audio: `audio/${slug}/beat-${est.id}.mp3`, durationInFrames: est.durationInFrames, real: false });
    }
  }
  return { TM, BEATS, ...makeTiming(TM) };
};

/** thanh tiêu đề cửa sổ app sản phẩm */
/** plain: bỏ tiền tố tên sản phẩm (cửa sổ chatbot chung chung, không phải Semanio) */
export const AppWindow: React.FC<{ title: string; style?: React.CSSProperties; children: React.ReactNode; plain?: boolean }> = ({ title, style, children, plain }) => (
  <div style={{ background: "#fff", borderRadius: 26, border: `1px solid ${C.line}`, overflow: "hidden", boxShadow: "0 18px 50px -14px rgba(12,10,9,.18)", ...style }}>
    <div style={{ height: 54, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", color: C.ink3, font: `500 18px ${FONT}` }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: C.line }} />)}
      <span style={{ marginLeft: 14 }}>{plain ? title : `${BRAND.productSlug} · ${title}`}</span>
    </div>
    {children}
  </div>
);
export const ChannelName: React.FC = () => <>{BRAND.channel.pre}<Acc>{BRAND.channel.accent}</Acc>{BRAND.channel.post}</>;
export const ProductLogo: React.FC<{ size?: number }> = ({ size = 110 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: size * 0.24 }}><LogoMark size={size} />{BRAND.product}</span>
);
/** outro chuẩn: kênh là chính, sản phẩm một dòng */
export const OutroCard: React.FC<{ at: number }> = ({ at }) => {
  // beat không có phần phóng cố định trong fit.json thì thẻ kết tự phóng cho dễ đọc
  const { x } = React.useContext(Canh);
  return <div style={{ position: "absolute", inset: 0, transform: x ? undefined : "scale(1.4)", transformOrigin: "50% 47%" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center" }}>
      <Pop at={at} style={{ position: "relative", font: `800 110px ${DISPLAY}`, letterSpacing: "-.03em" }}><ChannelName /></Pop>
      <Pop at={at + 18} style={{ position: "relative", font: `500 40px ${FONT}`, color: C.ink2, marginTop: 20 }}>{BRAND.channelTagline}</Pop>
    </div>
    <Pop at={at + 48} style={{ left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, font: `500 28px ${FONT}`, color: C.ink3 }}>
      <LogoMark size={30} /> {BRAND.cta}
    </Pop>
  </div>;
};

/** ráp video: mỗi beat một Sequence, phụ đề theo voice, audio khi có */
export type SceneMap = Record<string, { S: React.FC; brand?: (f: number) => "lab" | "semanio"; tag?: string }>;
const Do = React.createContext("");
/* Tan cảnh: src/tan.json (sinh bằng tools/tan.py) ghi các khung mà hình đổi phụt (tô màu, làm mờ cả loạt ô, thay bảng).
   Từ khung ấy, cảnh cũ đứng yên và cảnh mới tan vào nhau trong TAN_D nhịp. Khoá: composition → beat → khung trong beat (nhịp 30). */
const TANS = TAN as Record<string, Record<string, number[]>>, TAN_D = 9;
const TanCanh: React.FC<{ moc: number[]; children: React.ReactNode }> = ({ moc, children }) => {
  const f = useCurrentFrame(), at = [...moc].reverse().find((n) => f > n - 1 && f < n - 1 + TAN_D);
  const p = at === undefined ? 1 : muot(f, at - 1, at - 1 + TAN_D, 0, 1);
  // cộng sáng (plus-lighter) trong nhóm riêng: phần giống nhau giữa hai cảnh giữ nguyên độ đậm, chỉ phần khác nhau mới tan
  return <AbsoluteFill style={at === undefined ? undefined : { isolation: "isolate" }}><AbsoluteFill style={{ opacity: p }}>{children}</AbsoluteFill>{at !== undefined && <AbsoluteFill style={{ opacity: 1 - p, mixBlendMode: "plus-lighter" }}><Freeze frame={at - 1}>{children}</Freeze></AbsoluteFill>}</AbsoluteFill>;
};
export const makeLongVideo = (TM: Record<string, Sent[]>, BEATS: BeatInfo[], SCENES: SceneMap, fix: Record<string, string> = {}) => {
  const allFix = { ...BASE_FIX, ...fix };
  const BeatFrame: React.FC<{ id: string; dur: number; first: boolean; last: boolean }> = ({ id, dur, first, last }) => {
    const f = useCurrentFrame();
    const sc = SCENES[id];
    const comp = useVideoConfig().id, fit = FITS[comp]?.[id] ?? {}, tan = TANS[comp]?.[id] ?? [], dodac = React.useContext(Do);
    if (dodac) return <Canh.Provider value={{ fit: {}, id, do: dodac }}><AbsoluteFill style={{ background: "#0f0", fontFamily: FONT, color: C.ink, overflow: "hidden" }}><Drift><sc.S /></Drift></AbsoluteFill></Canh.Provider>;
    return (
      <Iris dur={dur} first={first} last={last}>
        <Backdrop brand={sc.brand ? sc.brand(f) : "lab"} tag={sc.tag}>
          <Drift dur={dur}><Canh.Provider value={{ fit, id, do: "", x: fit.b }}><AbsoluteFill style={vua(fit.b)}><TanCanh moc={tan}><sc.S /></TanCanh></AbsoluteFill></Canh.Provider></Drift>
          <Subtitle sents={TM[id]} fix={allFix} />
        </Backdrop>
      </Iris>
    );
  };
  const total = BEATS.reduce((a, x) => a + x.durationInFrames, 0);
  const Video: React.FC<{ audio?: boolean; do?: string }> = ({ audio = false, do: dodac = "" }) => {
    let at = 0, am = 0;
    // cảnh viết theo nhịp 30; xuất 60 khung/giây thì mỗi khung đi nửa nhịp nên vật di chuyển êm hơn
    const k = useVideoConfig().fps / FPS, f = useCurrentFrame() / k;
    return (
      <Do.Provider value={dodac}><Motion.Provider value="snap">
        <AbsoluteFill style={{ background: C.bg }}>
          <Freeze frame={f}>
            {BEATS.map((x, i) => {
              const from = at; at += x.durationInFrames;
              // +1: nửa khung cuối của beat vẫn còn hình; beat sau nằm đè lên trên
              return <Sequence key={x.id} from={from} durationInFrames={x.durationInFrames + 1}><BeatFrame id={x.id} dur={x.durationInFrames} first={i === 0} last={i === BEATS.length - 1} /></Sequence>;
            })}
          </Freeze>
          {audio && BEATS.map((x) => { const from = am; am += x.durationInFrames; return x.real && <Sequence key={x.id} from={from * k} durationInFrames={x.durationInFrames * k}><Audio src={staticFile(x.audio)} /></Sequence>; })}
        </AbsoluteFill>
      </Motion.Provider></Do.Provider>
    );
  };
  return { Video, total };
};
