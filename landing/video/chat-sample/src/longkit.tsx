import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Backdrop, Card, Chip, LogoMark, Motion, useSpring } from "./kit";
import { lerp, ZoomCut } from "./ScenesV3";
import { BRAND } from "./brand";

/* Bộ khung dùng chung cho mọi BẢN DÀI dựng theo voice thật (timings.json + beats.json của slug).
   Style: kiến thức trước (dấu kênh), sản phẩm một beat; nhịp hai pha; camera chỉ zoom chậm, không trôi ngang. */

export type Wd = { w: string; s: number; e: number };
export type Sent = { text: string; start: number; end: number; words: Wd[] };
export const FPS = 30;
export const SKY = "#0EA5E9", EMERALD = "#10B981", AMBER = "#F59E0B", ROSE = "#F43F5E", SLATE = "#64748B";
/** camera: chỉ zoom vào rất chậm một chiều (1 → 1,02 suốt beat). Không trôi ngang: bản trước trôi qua lại 15px làm chữ "lắc". */
export const Drift: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const sc = 1 + 0.02 * Math.min(1, f / dur);
  return <AbsoluteFill style={{ transform: `scale(${sc})` }}>{children}</AbsoluteFill>;
};

/* ---------- khung chung ---------- */
/** một pha: bung vào ở from, mờ ra ở to */
export const Phase: React.FC<{ from: number; to?: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  const p = useSpring(from);
  const out = to === undefined ? 0 : lerp(f, to - 8, to, 0, 1);
  if (f < from - 1 || (to !== undefined && f > to)) return null;
  return <AbsoluteFill style={{ opacity: Math.min(1, p * 1.6) * (1 - out), transform: `translateY(${(1 - Math.min(1, p)) * 16 - out * 12}px)` }}>{children}</AbsoluteFill>;
};
export const Pop: React.FC<{ at: number; style?: React.CSSProperties; children: React.ReactNode; dist?: number }> = ({ at, style, children, dist = 18 }) => {
  const p = useSpring(at);
  return <div style={{ position: "absolute", ...style, opacity: Math.min(1, p * 1.6), transform: `${style?.transform ?? ""} translateY(${(1 - Math.min(1, p)) * dist}px) scale(${0.96 + 0.04 * Math.min(1, p)})` }}>{children}</div>;
};
export const Title: React.FC<{ at?: number; top?: number; size?: number; children: React.ReactNode }> = ({ at = 0, top = 150, size = 64, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `700 ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}>{children}</Pop>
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
export const Subtitle: React.FC<{ sents: Sent[]; fix?: Record<string, string> }> = ({ sents, fix = BASE_FIX }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const cur = sents.find((x, i) => t >= x.start - 0.05 && (t < x.end + 0.25 || (sents[i + 1] === undefined && t < x.end + 0.8)));
  if (!cur) return null;
  return (
    <div style={{ position: "absolute", left: 260, right: 260, bottom: 46, textAlign: "center", font: `500 30px/1.4 ${FONT}`, textWrap: "balance" as never }}>
      <span style={{ background: "rgba(255,255,255,.88)", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: "4px 14px", borderRadius: 10 }}>
        {cur.words.map((w, i) => <span key={i} style={{ color: t >= w.s ? C.ink : C.ink3 }}>{fix[w.w] ?? w.w}{" "}</span>)}
      </span>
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
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `800 ${size}px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color }}>{children}</Pop>
);
export const Mid: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 40, color = C.ink }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `600 ${size}px/1.35 ${FONT}`, color }}>{children}</Pop>
);
export const Note: React.FC<{ at?: number; left?: number; top?: number; children?: React.ReactNode }> = ({ at = 0, left = 160, top = 860, children = "tình huống & số minh hoạ" }) => (
  <Pop at={at} style={{ left, top, font: `500 22px ${FONT}`, color: C.ink3 }}>{children}</Pop>
);

/** s(b,i,off): frame câu i của beat b bắt đầu (+off giây). w(b,i,"từ"): frame voice đọc tới từ đó. */
export const makeTiming = (TM: Record<string, Sent[]>) => ({
  s: (b: string, i: number, off = 0) => Math.round((TM[b][i].start + off) * FPS),
  w: (b: string, i: number, word: string) => {
    const ws = TM[b][i].words;
    const k = ws.findIndex((x) => x.w.toLowerCase().replace(/^["“]+|[.,:?!”"]+$/g, "").startsWith(word.toLowerCase()));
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
      ws[i] = { ...ws[i], w: to + punct };
      for (let j = 1; j < parts.length; j++) ws[i + j] = { ...ws[i + j], w: "" };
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
export const OutroCard: React.FC<{ at: number }> = ({ at }) => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center" }}>
      <Pop at={at} style={{ position: "relative", font: `800 110px ${DISPLAY}`, letterSpacing: "-.03em" }}><ChannelName /></Pop>
      <Pop at={at + 18} style={{ position: "relative", font: `500 40px ${FONT}`, color: C.ink2, marginTop: 20 }}>{BRAND.channelTagline}</Pop>
    </div>
    <Pop at={at + 48} style={{ left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, font: `500 28px ${FONT}`, color: C.ink3 }}>
      <LogoMark size={30} /> {BRAND.cta}
    </Pop>
  </>
);

/** ráp video: mỗi beat một Sequence, phụ đề theo voice, audio khi có */
export type SceneMap = Record<string, { S: React.FC; brand?: (f: number) => "lab" | "semanio"; tag?: string }>;
export const makeLongVideo = (TM: Record<string, Sent[]>, BEATS: BeatInfo[], SCENES: SceneMap, fix: Record<string, string> = {}) => {
  const BeatFrame: React.FC<{ id: string; dur: number; first: boolean; last: boolean }> = ({ id, dur, first, last }) => {
    const f = useCurrentFrame();
    const sc = SCENES[id];
    return (
      <ZoomCut dur={dur} first={first} last={last}>
        <Backdrop brand={sc.brand ? sc.brand(f) : "lab"} tag={sc.tag}>
          <Drift dur={dur}><sc.S /></Drift>
          <Subtitle sents={TM[id]} fix={{ ...BASE_FIX, ...fix }} />
        </Backdrop>
      </ZoomCut>
    );
  };
  const total = BEATS.reduce((a, x) => a + x.durationInFrames, 0);
  const Video: React.FC<{ audio?: boolean }> = ({ audio = false }) => {
    let at = 0;
    return (
      <Motion.Provider value="snap">
        <AbsoluteFill style={{ background: C.bg }}>
          {BEATS.map((x, i) => {
            const from = at; at += x.durationInFrames;
            return (
              <Sequence key={x.id} from={from} durationInFrames={x.durationInFrames}>
                <BeatFrame id={x.id} dur={x.durationInFrames} first={i === 0} last={i === BEATS.length - 1} />
                {audio && x.real && <Audio src={staticFile(x.audio)} />}
              </Sequence>
            );
          })}
        </AbsoluteFill>
      </Motion.Provider>
    );
  };
  return { Video, total };
};
