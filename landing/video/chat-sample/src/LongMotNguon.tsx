import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, DISPLAY, Backdrop, Card, Chip, LogoMark, Motion, useSpring, fadeUp, UserBubble, Assistant, useTyped } from "./kit";
import { lerp, ZoomCut, Word } from "./ScenesV3";
import TJ from "../../videos/mot-nguon-su-that/timings.json";
import BJ from "../../videos/mot-nguon-su-that/beats.json";
import EST05b from "./est/mot-nguon-su-that-05b.json";

/* BẢN DÀI "Một nguồn sự thật" (blog kt-009), dựng theo voice thật.
   - Thời lượng mỗi beat = beats.json; mọi hiệu ứng neo vào giây bắt đầu của câu trong timings.json.
   - Style v4: kiến thức trước (dấu kênh Tuấn LA Lab), Semanio chỉ xuất hiện ở ví dụ cuối beat 05 + một dòng ở outro.
   - Nhịp hai pha: bung ~300ms rồi giữ trong lúc voice giải thích; camera trôi 15px.
   - Không có file audio trong repo: render mặc định là bản câm có phụ đề. Có audio thì --props='{"audio":true}' (xem README).
   Con số theo đúng lời thoại (4,2 / 3,8 / 4,5 tỷ); số mới thêm (3,9 · 4,1 tỷ) là minh hoạ. */

type Wd = { w: string; s: number; e: number };
type Sent = { text: string; start: number; end: number; words: Wd[] };
/* beat 05b (giới thiệu Semanio) chưa thu voice: dùng timings ước lượng (tools/estimate_timings.py) cho tới khi
   timings.json/beats.json có 05b thật thì tự chuyển sang số thật. */
const TM = { ...(TJ as unknown as Record<string, Sent[]>) };
type BeatInfo = { id: string; audio: string; durationInFrames: number; real?: boolean };
const BEATS: BeatInfo[] = (BJ as BeatInfo[]).map((x) => ({ ...x, real: true }));
if (!TM["05b"]) TM["05b"] = EST05b.sentences as Sent[];
if (!BEATS.find((x) => x.id === "05b")) {
  BEATS.splice(BEATS.findIndex((x) => x.id === "05") + 1, 0, { id: "05b", audio: "audio/mot-nguon-su-that/beat-05b.mp3", durationInFrames: EST05b.durationInFrames, real: false });
}
const FPS = 30;
/** frame bắt đầu câu i của beat b (+ lệch off giây) */
const s = (b: string, i: number, off = 0) => Math.round((TM[b][i].start + off) * FPS);
/** frame lúc voice bắt đầu đọc từ `word` (lần đầu) trong câu i */
const w = (b: string, i: number, word: string) => {
  const ws = TM[b][i].words;
  const k = ws.findIndex((x) => x.w.toLowerCase().replace(/[.,:?!]/g, "").startsWith(word.toLowerCase()));
  return Math.round((k >= 0 ? ws[k].s : TM[b][i].start) * FPS);
};

const SKY = "#0EA5E9", EMERALD = "#10B981", AMBER = "#F59E0B", ROSE = "#F43F5E", SLATE = "#64748B";
/** camera: chỉ zoom vào rất chậm một chiều (1 → 1,02 suốt beat). Không trôi ngang: bản trước trôi qua lại 15px làm chữ "lắc". */
const Drift: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const sc = 1 + 0.02 * Math.min(1, f / dur);
  return <AbsoluteFill style={{ transform: `scale(${sc})` }}>{children}</AbsoluteFill>;
};

/* ---------- khung chung ---------- */
/** một pha: bung vào ở from, mờ ra ở to */
const Phase: React.FC<{ from: number; to?: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  const p = useSpring(from);
  const out = to === undefined ? 0 : lerp(f, to - 8, to, 0, 1);
  if (f < from - 1 || (to !== undefined && f > to)) return null;
  return <AbsoluteFill style={{ opacity: Math.min(1, p * 1.6) * (1 - out), transform: `translateY(${(1 - Math.min(1, p)) * 16 - out * 12}px)` }}>{children}</AbsoluteFill>;
};
const Pop: React.FC<{ at: number; style?: React.CSSProperties; children: React.ReactNode; dist?: number }> = ({ at, style, children, dist = 18 }) => {
  const p = useSpring(at);
  return <div style={{ position: "absolute", ...style, opacity: Math.min(1, p * 1.6), transform: `${style?.transform ?? ""} translateY(${(1 - Math.min(1, p)) * dist}px) scale(${0.96 + 0.04 * Math.min(1, p)})` }}>{children}</div>;
};
const Title: React.FC<{ at?: number; top?: number; size?: number; children: React.ReactNode }> = ({ at = 0, top = 150, size = 64, children }) => (
  <Pop at={at} style={{ left: 120, right: 120, top, textAlign: "center", font: `700 ${size}px/1.15 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}>{children}</Pop>
);
const Acc: React.FC<{ children: React.ReactNode; c?: string }> = ({ children, c = C.acc }) => <span style={{ color: c }}>{children}</span>;
const Tag: React.FC<{ color?: string; bg?: string; children: React.ReactNode; size?: number }> = ({ color = C.accInk, bg = C.accSoft, children, size = 28 }) => (
  <span style={{ display: "inline-block", font: `600 ${size}px ${FONT}`, color, background: bg, borderRadius: 999, padding: "10px 24px", whiteSpace: "nowrap" }}>{children}</span>
);
const Center: React.FC<{ top: number; children: React.ReactNode }> = ({ top, children }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", gap: 24 }}>{children}</div>
);

/** phụ đề theo từng từ của voice: từ đã đọc đậm, từ sắp đọc nhạt */
const Subtitle: React.FC<{ b: string }> = ({ b }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const cur = TM[b].find((x, i) => t >= x.start - 0.05 && (t < x.end + 0.25 || (TM[b][i + 1] === undefined && t < x.end + 0.8)));
  if (!cur) return null;
  return (
    <div style={{ position: "absolute", left: 260, right: 260, bottom: 46, textAlign: "center", font: `500 30px/1.4 ${FONT}`, textWrap: "balance" as never }}>
      <span style={{ background: "rgba(255,255,255,.88)", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", padding: "4px 14px", borderRadius: 10 }}>
        {cur.words.map((w, i) => <span key={i} style={{ color: t >= w.s ? C.ink : C.ink3 }}>{w.w}{" "}</span>)}
      </span>
    </div>
  );
};

/** thẻ số đếm lên */
const Num: React.FC<{ at: number; team: string; color: string; v: number; note?: string; style?: React.CSSProperties; big?: number }> = ({ at, team, color, v, note, style, big = 84 }) => {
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
const Badge: React.FC<{ at: number; ok?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, ok, children, style }) => {
  const f = useCurrentFrame();
  const p = useSpring(at);
  const wob = ok ? 0 : Math.sin((f - at) / 2.2) * 4 * Math.max(0, 1 - (f - at) / 30);
  return (
    <div style={{ position: "absolute", ...style, opacity: Math.min(1, p * 2), transform: `scale(${0.7 + 0.3 * Math.min(1, p)}) rotate(${wob}deg)` }}>
      <span style={{ font: `700 26px ${FONT}`, color: ok ? C.ok : C.bad, background: ok ? "#ECFDF5" : "#FEF2F2", border: `1.5px solid ${ok ? "#A7F3D0" : "#FECACA"}`, borderRadius: 14, padding: "8px 16px", whiteSpace: "nowrap" }}>{children}</span>
    </div>
  );
};
const Strike: React.FC<{ at: number; children: React.ReactNode; color?: string }> = ({ at, children, color = C.bad }) => {
  const f = useCurrentFrame();
  const k = lerp(f, at, at + 8, 0, 1);
  return (
    <span style={{ position: "relative", display: "inline-block", opacity: 1 - 0.45 * k }}>
      {children}
      <span style={{ position: "absolute", left: -6, top: "54%", height: 5, width: `calc(${k * 100}% + 12px)`, background: color, borderRadius: 3 }} />
    </span>
  );
};
const Arrow: React.FC<{ at: number; x: number; y: number; w: number; color?: string; rot?: number }> = ({ at, x, y, w, color = C.ink3, rot = 0 }) => {
  const f = useCurrentFrame();
  const k = lerp(f, at, at + 10, 0, 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 0, transform: `rotate(${rot}deg)`, transformOrigin: "left center" }}>
      <div style={{ width: `${k * 100}%`, borderTop: `3px solid ${color}` }} />
      <div style={{ position: "absolute", left: `calc(${k * 100}% - 14px)`, top: -9, width: 0, height: 0, borderLeft: `16px solid ${color}`, borderTop: "8px solid transparent", borderBottom: "8px solid transparent", opacity: k > 0.05 ? 1 : 0 }} />
    </div>
  );
};

/* ---------- 00. Ba con số ---------- */
const B00: React.FC = () => {
  const b = "00", end = s(b, 8) - 4;
  return (
    <>
      <Phase from={0} to={end}>
        <Title top={140}>“Doanh thu tháng vừa rồi <Acc>bao nhiêu?</Acc>”</Title>
        <Num at={s(b, 2)} team="Sales" color={SKY} v={4.2} note="Mở file Excel" style={{ left: 190, top: 360, width: 460 }} />
        <Num at={s(b, 3)} team="Finance" color={EMERALD} v={3.8} note="Số trên sổ" style={{ left: 730, top: 400, width: 460 }} />
        <Num at={s(b, 4)} team="Marketing" color={AMBER} v={4.5} note="Chiếu dashboard" style={{ left: 1270, top: 360, width: 460 }} />
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 740, textAlign: "center" }}><Tag>Ba con số · cùng một công ty</Tag></Pop>
        {[0, 1, 2].map((i) => {
          const at = s(b, 6, 0.4 + i * 0.35), okAt = s(b, 7, i * 0.2);
          const f = useCurrentFrame();
          return (
            <React.Fragment key={i}>
              {f < okAt ? <Badge at={at} style={{ left: [520, 1060, 1600][i], top: [340, 380, 340][i] }}>Ai sai?</Badge>
                : <Badge ok at={okAt} style={{ left: [500, 1040, 1580][i], top: [340, 380, 340][i] }}>✓ Không sai</Badge>}
            </React.Fragment>
          );
        })}
      </Phase>
      <Phase from={s(b, 8)}>
        <Center top={330}>
          <div style={{ textAlign: "center" }}>
            <div style={{ font: `700 76px/1.2 ${DISPLAY}`, letterSpacing: "-.02em" }}>Gom hết về một chỗ</div>
            <div style={{ font: `700 76px/1.2 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink3 }}>= một nguồn sự thật?</div>
          </div>
        </Center>
        <Pop at={s(b, 8, 1.6)} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}><Tag color={C.bad} bg="#FEF2F2" size={34}>Hiểu lầm đắt nhất</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 01. Kho hay từ điển ---------- */
const Books: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const cols = [C.ink3, "#D6D3D1", "#A8A29E", "#E7E5E4", "#C4B5A5"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, width: 680, height: 300, alignContent: "flex-end", overflow: "hidden" }}>
      {Array.from({ length: 60 }).map((_, i) => {
        const k = lerp(f, at + i * 0.6, at + i * 0.6 + 6, 0, 1);
        return <div key={i} style={{ width: 29, height: 52 + ((i * 37) % 30), background: cols[i % 5], borderRadius: 4, opacity: k, transform: `translateY(${(1 - k) * -20}px)` }} />;
      })}
    </div>
  );
};
const B01: React.FC = () => {
  const b = "01";
  const meanings = ["= đơn đặt", "= tiền đã thu", "= đơn đã giao", "= hàng đã xuất", "= gồm đặt trước"];
  const f = useCurrentFrame();
  const swing = Math.sin((f - s(b, 7)) / 9) * 6 * Math.max(0, 1 - (f - s(b, 7)) / 60);
  return (
    <>
      <Phase from={0} to={s(b, 4) - 2}>
        <Title top={140} size={56}>Hiểu lầm nằm ngay ở <Acc>cái tên</Acc></Title>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 320, textAlign: "center", font: `800 96px ${DISPLAY}`, letterSpacing: "-.03em" }}>“Một nguồn sự thật”</Pop>
        <Pop at={s(b, 1, 1.6)} style={{ left: 0, right: 0, top: 480, textAlign: "center", font: `500 44px ${FONT}`, color: C.ink2 }}>= một cái kho?</Pop>
        <Center top={590}>
          <Pop at={s(b, 2)} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2} size={34}>🗄 Database</Tag></Pop>
          <Pop at={s(b, 2, 1)} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2} size={34}>📗 File Excel master</Tag></Pop>
        </Center>
        <Badge at={s(b, 3)} style={{ left: 1290, top: 330 }}>✕ Không phải</Badge>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 5) - 2}>
        <Title top={150} size={52}>Nó nằm ở đâu?</Title>
        <Card style={{ position: "absolute", left: 230, top: 330, width: 680, padding: 50, textAlign: "center" }}>
          <div style={{ font: `500 30px ${FONT}`, color: C.ink3, marginBottom: 16 }}>KHÔNG PHẢI</div>
          <div style={{ font: `700 50px/1.2 ${FONT}`, color: C.ink2 }}><Strike at={s(b, 4, 1.8)}>Nơi dữ liệu được lưu</Strike></div>
        </Card>
        <Pop at={s(b, 4, 2.4)} style={{ left: 1010, top: 330, width: 680 }}>
          <Card style={{ padding: 50, textAlign: "center", borderColor: "#D9C8F2", background: "#FBF8FF" }}>
            <div style={{ font: `500 30px ${FONT}`, color: C.accInk, marginBottom: 16 }}>MÀ LÀ</div>
            <div style={{ font: `700 50px/1.2 ${FONT}`, color: C.accInk }}>Nơi dữ liệu được định nghĩa</div>
          </Card>
        </Pop>
      </Phase>
      <Phase from={s(b, 5)}>
        <Title top={130} size={52}>Thư viện ≠ <Acc>từ điển</Acc></Title>
        <div style={{ position: "absolute", left: 170, top: 300, width: 760, height: 480, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 24, padding: 36 }}>
          <div style={{ font: `600 28px ${FONT}`, color: C.ink2, marginBottom: 20 }}>🏛 Thư viện · 1 triệu cuốn sách</div>
          <Books at={s(b, 6)} />
          {meanings.map((m, i) => (
            <Pop key={i} at={s(b, 6, 3 + i * 0.7)} style={{ left: [40, 300, 520, 120, 420][i], top: [120, 90, 150, 220, 250][i] }}>
              <span style={{ font: `600 24px ${FONT}`, background: "#fff", border: `1.5px solid ${[SKY, EMERALD, AMBER, ROSE, SLATE][i]}`, color: C.ink, borderRadius: 14, padding: "8px 14px", whiteSpace: "nowrap", boxShadow: "0 6px 18px -8px rgba(0,0,0,.2)" }}>doanh thu {m}</span>
            </Pop>
          ))}
          <Pop at={s(b, 6, 6.5)} style={{ left: 36, bottom: 30 }}><Tag color={C.bad} bg="#FEF2F2">5 sự thật · 1 toà nhà</Tag></Pop>
        </div>
        <Pop at={s(b, 7)} style={{ left: 1060, top: 300, width: 690 }}>
          <div style={{ transform: `rotate(${swing}deg)`, transformOrigin: "50% -40px" }}>
            <div style={{ margin: "0 auto 0", width: 4, height: 40, background: C.ink3, marginLeft: 343 }} />
            <Card style={{ padding: 40, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
              <div style={{ font: `600 26px ${FONT}`, color: C.accInk, marginBottom: 14 }}>📖 TỪ ĐIỂN · treo ngoài cửa</div>
              <div style={{ font: `700 44px ${FONT}`, marginBottom: 10 }}>Doanh thu</div>
              <div style={{ font: `400 30px/1.45 ${FONT}`, color: C.ink2 }}>Một định nghĩa. Ai vào cũng đọc cùng một nghĩa.</div>
            </Card>
          </div>
        </Pop>
        <Pop at={s(b, 8)} style={{ left: 0, right: 0, top: 830, textAlign: "center" }}><Tag size={32}>Tầng định nghĩa, không phải kho lưu trữ</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 02. Kho dữ liệu không sửa được cái đầu ---------- */
const Dept: React.FC<{ at: number; name: string; color: string; style: React.CSSProperties }> = ({ at, name, color, style }) => (
  <Pop at={at} style={style}><Card style={{ padding: "22px 34px", display: "flex", alignItems: "center", gap: 14, font: `600 32px ${FONT}` }}><span style={{ width: 16, height: 16, borderRadius: 99, background: color }} />{name}</Card></Pop>
);
const Query: React.FC<{ at: number; who: string; color: string; rule: string; v: string; okAt: number; left: number }> = ({ at, who, color, rule, v, okAt, left }) => (
  <Pop at={at} style={{ left, top: 380, width: 700 }}>
    <Card style={{ padding: 36 }}>
      <div style={{ marginBottom: 18 }}><Chip color={color}>{who}</Chip></div>
      <div style={{ font: `400 24px/1.6 'DejaVu Sans Mono', monospace`, background: "#1C1917", color: "#E7E5E4", borderRadius: 14, padding: "16px 20px" }}>
        doanh_thu = SUM(<span style={{ color: "#C4A5F0" }}>{rule}</span>)
      </div>
      <div style={{ font: `800 64px ${FONT}`, marginTop: 20, letterSpacing: "-.03em" }}>{v}</div>
    </Card>
    <Badge ok at={okAt} style={{ right: 30, top: 34 }}>✓ chạy đúng · 0 lỗi</Badge>
  </Pop>
);
const B02: React.FC = () => {
  const b = "02";
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Title top={130} size={52}>Dựng kho dữ liệu, <Acc>kéo mọi phòng về một chỗ</Acc></Title>
        <Dept at={s(b, 0, 2.0)} name="Sales" color={SKY} style={{ left: 260, top: 330 }} />
        <Dept at={s(b, 0, 2.6)} name="Finance" color={EMERALD} style={{ left: 260, top: 480 }} />
        <Dept at={s(b, 0, 3.2)} name="Marketing" color={AMBER} style={{ left: 260, top: 630 }} />
        <Arrow at={s(b, 0, 2.4)} x={560} y={375} w={460} rot={14} />
        <Arrow at={s(b, 0, 3.0)} x={560} y={525} w={440} />
        <Arrow at={s(b, 0, 3.6)} x={560} y={675} w={460} rot={-14} />
        <Pop at={s(b, 0, 0.4)} style={{ left: 1060, top: 380, width: 520 }}>
          <Card style={{ padding: 44, textAlign: "center" }}>
            <div style={{ font: `400 80px ${FONT}` }}>🗄</div>
            <div style={{ font: `700 42px ${FONT}`, marginTop: 8 }}>Kho dữ liệu</div>
            <div style={{ font: `500 26px ${FONT}`, color: C.ink3, marginTop: 8 }}>vài trăm triệu</div>
          </Card>
        </Pop>
        <Badge ok at={s(b, 1)} style={{ left: 1150, top: 300 }}>✓ Một nguồn rồi!</Badge>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 4) - 2}>
        <Center top={140}><Tag color={C.ink2} bg={C.bg2} size={32}>Sáu tháng sau · giao ban</Tag></Center>
        <Num at={s(b, 2, 0.5)} team="Sales" color={SKY} v={4.2} style={{ left: 250, top: 300, width: 440 }} big={72} />
        <Num at={s(b, 2, 0.8)} team="Finance" color={EMERALD} v={3.8} style={{ left: 740, top: 300, width: 440 }} big={72} />
        <Num at={s(b, 2, 1.1)} team="Marketing" color={AMBER} v={4.5} style={{ left: 1230, top: 300, width: 440 }} big={72} />
        <Pop at={s(b, 3)} style={{ left: 0, right: 0, top: 660, textAlign: "center", font: `600 44px ${FONT}` }}>Mỗi phòng vẫn hỏi theo <Acc>định nghĩa riêng</Acc></Pop>
      </Phase>
      <Phase from={s(b, 4)} to={s(b, 6) - 2}>
        <Center top={150}><Tag color={C.ink2} bg={C.bg2} size={32}>Cùng một kho · cùng bảng đơn hàng</Tag></Center>
        <Query at={s(b, 4, 2.3)} who="Sales" color={SKY} rule="đơn đã chốt" v="4,2 tỷ" okAt={s(b, 5, 1.6)} left={200} />
        <Query at={s(b, 4, 3.8)} who="Finance" color={EMERALD} rule="đơn đã thu − hoàn" v="3,8 tỷ" okAt={s(b, 5, 1.9)} left={1020} />
      </Phase>
      <Phase from={s(b, 6)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", font: `700 64px/1.35 ${DISPLAY}`, letterSpacing: "-.02em" }}>
          <Pop at={s(b, 6)} style={{ position: "relative" }}>Kho làm dữ liệu <Acc>nằm gần nhau</Acc>.</Pop>
          <Pop at={s(b, 6, 2.0)} style={{ position: "relative", color: C.ink2 }}>Không ép ai <b style={{ color: C.ink }}>hiểu giống nhau</b>.</Pop>
          <Pop at={s(b, 7)} style={{ position: "relative", marginTop: 60, font: `800 84px ${DISPLAY}`, color: C.acc }}>Database không sửa được cái đầu.</Pop>
        </div>
      </Phase>
    </>
  );
};

/* ---------- 03. Năm nguồn tự mọc + chuyện của tôi ---------- */
const files = [
  { d: "Sales", c: SKY, f: "doanhthu_sales.xlsx", r: "đơn đã chốt" },
  { d: "Finance", c: EMERALD, f: "so_thue_T11.xlsx", r: "tiền đã thu thật" },
  { d: "Marketing", c: AMBER, f: "ads_dashboard", r: "đơn cuối khách bấm" },
  { d: "Kho", c: SLATE, f: "xuat_kho.csv", r: "hàng đã xuất" },
  { d: "Kế hoạch", c: ROSE, f: "ke_hoach_Q4.xlsx", r: "gồm cả đặt trước" },
];
const Cell: React.FC<{ v?: string; hl?: string }> = ({ v = "", hl }) => (
  <div style={{ height: 46, borderRight: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, font: `${hl ? 700 : 400} 22px ${FONT}`, color: hl ? C.ink : C.ink3, background: hl ? hl + "22" : undefined, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px" }}>{v}</div>
);
const B03: React.FC = () => {
  const b = "03";
  const f = useCurrentFrame();
  const apart = lerp(f, s(b, 8), s(b, 8, 4), 0, 1);
  return (
    <>
      <Phase from={0} to={s(b, 9) - 2}>
        <Title top={120} size={54}>Không ai quyết định tạo ra <Acc>năm nguồn</Acc></Title>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 210, textAlign: "center", font: `500 34px ${FONT}`, color: C.ink2 }}>Chúng tự mọc theo nhu cầu từng phòng</Pop>
        {files.map((x, i) => (
          <Pop key={i} at={s(b, 2 + i, 0.3)} style={{ left: 130 + i * 340, top: 330 + apart * [0, 60, -30, 80, 20][i], width: 310 }}>
            <Card style={{ padding: 26, transform: `rotate(${apart * [-3, 2, -1.5, 3, -2][i]}deg)` }}>
              <Chip color={x.c}>{x.d}</Chip>
              <div style={{ font: `500 20px 'DejaVu Sans Mono', monospace`, color: C.ink3, margin: "16px 0 10px" }}>📄 {x.f}</div>
              <div style={{ font: `500 22px ${FONT}`, color: C.ink3 }}>doanh thu =</div>
              <div style={{ font: `700 28px/1.25 ${FONT}`, marginTop: 4 }}>{x.r}</div>
            </Card>
          </Pop>
        ))}
        <Pop at={s(b, 7)} style={{ left: 0, right: 0, top: 650, textAlign: "center" }}><Tag size={34}>5 phòng · 5 file · 5 định nghĩa doanh thu</Tag></Pop>
        <Center top={760}>
          <Pop at={s(b, 8, 0.4)} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2}>0 lỗi cú pháp</Tag></Pop>
          <Pop at={s(b, 8, 1.2)} style={{ position: "relative" }}><Tag color={C.ink2} bg={C.bg2}>0 cảnh báo</Tag></Pop>
          <Pop at={s(b, 8, 3.6)} style={{ position: "relative" }}><Tag color={C.bad} bg="#FEF2F2">→ sáng thứ Hai</Tag></Pop>
        </Center>
      </Phase>
      <Phase from={s(b, 9)}>
        <Pop at={s(b, 9)} style={{ left: 120, top: 130 }}><Tag color={C.ink2} bg={C.bg2}>Chuyện của tôi</Tag></Pop>
        <Pop at={s(b, 10)} style={{ left: 120, top: 230, width: 760 }}>
          <div style={{ background: "#fff", border: `1px solid ${C.line}`, borderRadius: 18, overflow: "hidden", boxShadow: "0 12px 40px -12px rgba(12,10,9,.18)" }}>
            <div style={{ background: "#107C41", color: "#fff", font: `600 22px ${FONT}`, padding: "12px 18px" }}>bao_cao_doanh_thu_FINAL_v3.xlsx</div>
            <div style={{ display: "grid", gridTemplateColumns: "60px repeat(4, 1fr)" }}>
              {Array.from({ length: 7 * 5 }).map((_, i) => {
                const r = Math.floor(i / 5), c = i % 5;
                if (c === 0) return <Cell key={i} v={String(r + 1)} />;
                const special: Record<string, [string, string]> = { "2-2": ["4,2", SKY], "4-3": ["3,8", EMERALD], "6-4": ["4,5", AMBER] };
                const sp = special[`${r}-${c}`];
                return <Cell key={i} v={sp ? sp[0] : r === 0 ? ["", "Sales", "Finance", "Mkt", "Ghi chú"][c] : ""} hl={sp && f > s(b, 10, 2.5) ? sp[1] : undefined} />;
              })}
            </div>
          </div>
        </Pop>
        <Pop at={s(b, 10, 2.5)} style={{ left: 120, top: 640 }}><Tag color={C.ink2} bg={C.bg2}>Ba người · ba số</Tag></Pop>
        <Pop at={s(b, 11)} style={{ left: 980, top: 250, width: 820, font: `500 36px ${FONT}`, color: C.ink2 }}>Mất gần cả buổi mới hiểu ra:</Pop>
        <Pop at={s(b, 12)} style={{ left: 980, top: 330, width: 820, font: `700 56px/1.3 ${DISPLAY}`, letterSpacing: "-.02em" }}>Chữ <Acc>“doanh thu”</Acc> chưa từng được định nghĩa lấy một lần.</Pop>
        <Pop at={s(b, 13)} style={{ left: 980, top: 640 }}><Tag color={C.ok} bg="#ECFDF5" size={32}>Không ai ẩu. Không ai gian.</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 04. Lời giải: một thoả thuận ---------- */
const Q: React.FC<{ at: number; q: string; a: string; yes: boolean; ansAt: number }> = ({ at, q, a, yes, ansAt }) => {
  const f = useCurrentFrame();
  const p = useSpring(at), ap = useSpring(ansAt);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0", borderTop: `1px solid ${C.line}`, font: `500 34px ${FONT}`, ...fadeUp(p, 14) }}>
      <span>{q}</span>
      {f < ansAt ? <span style={{ color: C.ink3, font: `700 34px ${FONT}` }}>?</span>
        : <span style={{ font: `700 28px ${FONT}`, color: yes ? C.ok : C.bad, background: yes ? "#ECFDF5" : "#FEF2F2", borderRadius: 12, padding: "6px 16px", transform: `scale(${0.7 + 0.3 * Math.min(1, ap)})` }}>{a}</span>}
    </div>
  );
};
const B04: React.FC = () => {
  const b = "04";
  const ans = s(b, 5);
  return (
    <>
      <Phase from={0} to={s(b, 3) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 120, textAlign: "center" }}><Tag>Lời giải</Tag></Pop>
        <Title at={4} top={210} size={50}>Gốc ở định nghĩa, thì giải ở <Acc>tầng định nghĩa</Acc></Title>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 350, textAlign: "center", font: `800 76px ${DISPLAY}`, letterSpacing: "-.03em" }}>Một nguồn sự thật = <Acc>một thoả thuận</Acc></Pop>
        {["① Viết ra một lần", "② Ở một chỗ", "③ Mọi công cụ báo cáo vào đó lấy công thức"].map((t, i) => (
          <Pop key={i} at={s(b, 2, [0, 1.3, 2.6][i])} style={{ left: 0, right: 0, top: 520 + i * 90, textAlign: "center", font: `600 42px ${FONT}`, color: C.ink }}>{t}</Pop>
        ))}
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 6) - 2}>
        <Title top={120} size={50}>Chốt dứt khoát <Acc>ba câu hỏi</Acc></Title>
        <Card style={{ position: "absolute", left: 170, top: 260, width: 860, padding: "34px 44px 14px" }}>
          <div style={{ font: `700 42px ${FONT}`, color: C.accInk, marginBottom: 14 }}>◆ Doanh thu</div>
          <Q at={s(b, 4)} q="Gồm đơn chưa giao?" a="Không" yes={false} ansAt={ans} />
          <Q at={s(b, 4, 1.9)} q="Trừ đơn hoàn?" a="Có" yes ansAt={ans + 6} />
          <Q at={s(b, 4, 3.8)} q="Trừ chiết khấu?" a="Có" yes ansAt={ans + 12} />
        </Card>
        {[{ t: "Sales", c: SKY }, { t: "Finance", c: EMERALD }, { t: "Marketing", c: AMBER }].map((x, i) => (
          <Pop key={i} at={s(b, 5, 2.3 + i * 0.8)} style={{ left: 1130, top: 270 + i * 170, width: 620 }}>
            <Card style={{ padding: "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Chip color={x.c}>{x.t}</Chip><span style={{ font: `800 54px ${FONT}`, letterSpacing: "-.03em" }}>3,9 tỷ</span>
            </Card>
          </Pop>
        ))}
        <Pop at={s(b, 5, 5.2)} style={{ left: 1130, top: 790, width: 620, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5">✓ Ra giống nhau · số minh hoạ</Tag></Pop>
      </Phase>
      <Phase from={s(b, 6)}>
        <div style={{ position: "absolute", left: 220, top: 330, font: `800 120px/1.15 ${DISPLAY}`, letterSpacing: "-.04em" }}>
          <div>{["Định", "nghĩa", "một", "lần."].map((w, j) => <Word key={j} w={w} delay={s(b, 6) + j * 3} />)}</div>
          <div>{["Rồi", "dùng", "mãi."].map((w, j) => <Word key={j} w={w} delay={s(b, 6, 1.2) + j * 3} hl />)}</div>
        </div>
      </Phase>
    </>
  );
};

/* ---------- 05. Semantic Layer + ví dụ ở Semanio ---------- */
const Def: React.FC<{ at: number; name: string; inc: string; exc: string; left: number }> = ({ at, name, inc, exc, left }) => (
  <Pop at={at} style={{ left, top: 300, width: 500 }}>
    <Card style={{ padding: 34, minHeight: 360 }}>
      <div style={{ font: `700 36px ${FONT}`, color: C.accInk, marginBottom: 22 }}>◆ {name}</div>
      <div style={{ font: `500 22px ${FONT}`, color: C.ok, marginBottom: 6 }}>GỒM</div>
      <div style={{ font: `400 28px/1.4 ${FONT}`, marginBottom: 20 }}>{inc}</div>
      <div style={{ font: `500 22px ${FONT}`, color: C.bad, marginBottom: 6 }}>TRỪ</div>
      <div style={{ font: `400 28px/1.4 ${FONT}` }}>{exc}</div>
    </Card>
  </Pop>
);
const Box: React.FC<{ at: number; style: React.CSSProperties; children: React.ReactNode; accent?: boolean }> = ({ at, style, children, accent }) => (
  <Pop at={at} style={style}>
    <Card style={{ padding: "26px 30px", textAlign: "center", font: `600 32px ${FONT}`, ...(accent ? { borderColor: "#D9C8F2", background: "#FBF8FF", color: C.accInk } : {}) }}>{children}</Card>
  </Pop>
);
const Report: React.FC<{ at: number; name: string; c: string; top: number; flip: number }> = ({ at, name, c, top, flip }) => {
  const f = useCurrentFrame();
  const after = f >= flip;
  const pulse = after ? Math.max(0, 1 - (f - flip) / 24) : 0;
  return (
    <Pop at={at} style={{ left: 1180, top, width: 560 }}>
      <Card style={{ padding: "22px 30px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: pulse ? `0 0 0 ${8 * pulse}px ${C.accSoft}` : undefined }}>
        <div><Chip color={c}>{name}</Chip><div style={{ font: `500 20px ${FONT}`, color: after ? C.ok : C.ink3, marginTop: 10 }}>{after ? "✓ đã cập nhật theo" : "báo cáo nối vào"}</div></div>
        <span style={{ font: `800 52px ${FONT}`, letterSpacing: "-.03em" }}>{after ? "3,9" : "4,1"} tỷ</span>
      </Card>
    </Pop>
  );
};
const B05Inner: React.FC = () => {
  const b = "05";
  const f = useCurrentFrame();
  const flip = s(b, 4, 1.6);
  return (
    <>
      <Phase from={0} to={s(b, 2) - 2}>
        <Pop at={0} style={{ left: 0, right: 0, top: 230, textAlign: "center", font: `500 40px ${FONT}`, color: C.ink2 }}>Tầng định nghĩa đó có tên:</Pop>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 320, textAlign: "center", font: `800 140px ${DISPLAY}`, letterSpacing: "-.04em", color: C.acc }}>Semantic Layer</Pop>
        <Pop at={s(b, 1, 1.3)} style={{ left: 0, right: 0, top: 530, textAlign: "center", font: `500 42px ${FONT}`, color: C.ink2 }}>cuốn từ điển nghiệp vụ <b style={{ color: C.ink }}>sống</b> của tổ chức</Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Title top={140} size={50}>Mỗi chỉ số định nghĩa <Acc>một lần</Acc></Title>
        <Def at={s(b, 2, 0.6)} name="Doanh thu" inc="Đơn đã giao" exc="Hoàn, chiết khấu" left={170} />
        <Def at={s(b, 2, 1.6)} name="Lợi nhuận sau phí" inc="Doanh thu" exc="Giá vốn, phí sàn, ship" left={710} />
        <Def at={s(b, 2, 2.8)} name="Khách quay lại" inc="Khách có ≥ 2 đơn đã giao trong 90 ngày" exc="Đơn huỷ" left={1250} />
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 4) - 2}>
        <Title top={140} size={50}>Báo cáo nào cũng <Acc>hỏi qua một định nghĩa</Acc></Title>
        <Box at={s(b, 3, 0.2)} style={{ left: 130, top: 440, width: 340 }}>🗄 Dữ liệu</Box>
        <Pop at={s(b, 3, 0.2)} style={{ left: 660, top: 360, width: 560 }}>
          <Card style={{ padding: 32, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
            <div style={{ font: `700 36px ${FONT}`, color: C.accInk, textAlign: "center", marginBottom: 18 }}>Semantic Layer</div>
            {["◆ Doanh thu", "◆ Lợi nhuận sau phí", "◆ Khách quay lại"].map((t) => <div key={t} style={{ font: `500 26px ${FONT}`, color: C.ink2, padding: "8px 0", borderTop: `1px solid #E9DDF8` }}>{t}</div>)}
          </Card>
        </Pop>
        <Box at={s(b, 3, 2.6)} style={{ left: 1440, top: 330, width: 360 }}>Looker Studio</Box>
        <Box at={s(b, 3, 3.6)} style={{ left: 1440, top: 470, width: 360 }}>Power BI</Box>
        <Box at={s(b, 3, 4.2)} style={{ left: 1440, top: 610, width: 360 }}>Excel / Sheets</Box>
        <Arrow at={s(b, 3, 4.8)} x={1430} y={390} w={200} rot={160} color={C.acc} />
        <Arrow at={s(b, 3, 5.0)} x={1430} y={530} w={200} rot={180} color={C.acc} />
        <Arrow at={s(b, 3, 5.2)} x={1430} y={670} w={200} rot={200} color={C.acc} />
        <Arrow at={s(b, 3, 6.6)} x={650} y={505} w={170} rot={180} color={C.acc} />
        <Pop at={s(b, 3, 6.6)} style={{ left: 0, right: 0, top: 800, textAlign: "center" }}><Tag>Hỏi định nghĩa trước, rồi mới chạm vào dữ liệu</Tag></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <Pop at={s(b, 4)} style={{ left: 0, right: 0, top: 120, textAlign: "center" }}><Tag size={32}>Sửa một chỗ, mọi báo cáo theo</Tag></Pop>
        <Pop at={s(b, 4, 0.2)} style={{ left: 150, top: 240, width: 900 }}>
          <div style={{ background: "#fff", borderRadius: 26, border: `1px solid ${C.line}`, overflow: "hidden", boxShadow: "0 18px 50px -14px rgba(12,10,9,.18)" }}>
            <div style={{ height: 54, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", color: C.ink3, font: `500 18px ${FONT}` }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: C.line }} />)}
              <span style={{ marginLeft: 14 }}>Từ điển chỉ số · semantic layer</span>
            </div>
            <div style={{ padding: "30px 40px" }}>
              <div style={{ font: `700 38px ${FONT}`, color: C.accInk, marginBottom: 14 }}>◆ Doanh thu</div>
              {[["Gồm đơn chưa giao", false, false], ["Trừ đơn hoàn", true, true], ["Trừ chiết khấu", false, true]].map(([t, before, after], i) => {
                const on = f >= flip ? after : before;
                return (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderTop: `1px solid ${C.line}`, font: `500 30px ${FONT}`, background: i === 2 && f >= flip - 10 && f < flip + 30 ? "#FBF8FF" : undefined }}>
                    <span>{t as string}</span>
                    <span style={{ width: 72, height: 40, borderRadius: 99, background: on ? C.acc : C.line, position: "relative" }}>
                      <span style={{ position: "absolute", top: 4, left: on ? 36 : 4, width: 32, height: 32, borderRadius: 99, background: "#fff" }} />
                    </span>
                  </div>
                );
              })}
              <div style={{ marginTop: 16, font: `500 22px ${FONT}`, color: f >= flip ? C.ok : C.ink3 }}>{f >= flip ? "✓ Đã lưu · phiên bản 2 · Kế toán trưởng duyệt" : "Phiên bản 1"}</div>
            </div>
          </div>
        </Pop>
        <Report at={s(b, 4, 0.5)} name="Báo cáo Sales" c={SKY} top={260} flip={flip + 18} />
        <Report at={s(b, 4, 0.7)} name="Báo cáo Finance" c={EMERALD} top={420} flip={flip + 26} />
        <Report at={s(b, 4, 0.9)} name="Báo cáo Marketing" c={AMBER} top={580} flip={flip + 34} />
        <Pop at={s(b, 5)} style={{ left: 0, right: 0, top: 790, textAlign: "center", font: `600 40px ${FONT}` }}>Không còn cảnh <Acc>mỗi phòng tự sửa một kiểu</Acc>.</Pop>
      </Phase>
    </>
  );
};

/* ---------- 05b. Ở Semanio (voice mới, chưa thu: đang chạy theo timings ước lượng) ---------- */
const Src: React.FC<{ at: number; name: string; sub: string; icon: string; left: number }> = ({ at, name, sub, icon, left }) => (
  <Pop at={at} style={{ left, top: 330, width: 340 }}>
    <Card style={{ padding: 30, textAlign: "center" }}>
      <div style={{ font: `400 64px ${FONT}` }}>{icon}</div>
      <div style={{ font: `700 32px ${FONT}`, marginTop: 10 }}>{name}</div>
      <div style={{ font: `500 22px ${FONT}`, color: C.ink3, marginTop: 6 }}>{sub}</div>
    </Card>
  </Pop>
);
const Step: React.FC<{ at: number; n: string; t: string; top: number; on: boolean }> = ({ at, n, t, top, on }) => (
  <Pop at={at} style={{ left: 130, top, width: 380, display: "flex", gap: 16, alignItems: "center", font: `600 30px/1.25 ${FONT}`, color: on ? C.ink : C.ink3 }}>
    <span style={{ flex: "none", width: 52, height: 52, borderRadius: 99, display: "grid", placeItems: "center", background: on ? C.acc : C.bg2, color: on ? "#fff" : C.ink3, font: `700 26px ${FONT}` }}>{n}</span>{t}
  </Pop>
);
const bars5b = [{ k: "TikTok Shop", v: 1.5 }, { k: "Shopee", v: 1.1 }, { k: "Cửa hàng", v: 0.75 }, { k: "Website", v: 0.55 }];
/** cột biểu đồ: tách thành component để hook không nằm trong nhánh điều kiện (lỗi React #310) */
const Bar5b: React.FC<{ v: number; at: number; first: boolean }> = ({ v, at, first }) => {
  const g = useSpring(at);
  return (
    <div style={{ flex: 1, height: `${(v / 1.6) * 100 * g}%`, borderRadius: "8px 8px 0 0", background: first ? C.acc : "#E9E3F3", position: "relative" }}>
      <span style={{ position: "absolute", top: -30, left: 0, right: 0, textAlign: "center", font: `600 20px ${FONT}`, color: C.ink2, opacity: Math.min(1, g) }}>{v.toLocaleString("vi-VN")}</span>
    </div>
  );
};
const B05b: React.FC = () => {
  const b = "05b";
  const f = useCurrentFrame();
  const q = useTyped("Doanh thu tháng 11 theo kênh là bao nhiêu?", w(b, 3, "doanh"), 45);
  const ans = s(b, 4), evid = w(b, 4, "xem"), sqlAt = w(b, 4, "truy");
  const chart = useSpring(ans + 12);
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
          <Pop at={2} style={{ position: "relative", display: "flex", alignItems: "center", gap: 26, font: `800 120px ${DISPLAY}`, letterSpacing: "-.03em" }}><LogoMark size={110} />Semanio</Pop>
          <Pop at={w(b, 0, "Semanio") - 6} style={{ position: "relative", font: `500 40px ${FONT}`, color: C.ink2 }}>Hỏi dữ liệu công ty bằng tiếng Việt, theo đúng định nghĩa đã chốt.</Pop>
        </div>
      </Phase>

      {/* bước 1–2: danh sách bước bên trái giữ nguyên */}
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Step at={s(b, 1)} n="1" t="Kết nối nguồn dữ liệu đang có" top={320} on={f < s(b, 2)} />
        <Step at={s(b, 2) - 4} n="2" t="Định nghĩa mỗi chỉ số một lần" top={460} on={f >= s(b, 2)} />
        <Step at={s(b, 2) - 4} n="3" t="Ai cũng hỏi bằng tiếng Việt" top={600} on={false} />
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 2) - 2}>
        <Src at={w(b, 1, "google")} icon="📊" name="Google Sheets" sub="bảng tính" left={620} />
        <Src at={w(b, 1, "postgresql")} icon="🐘" name="PostgreSQL" sub="cơ sở dữ liệu" left={1000} />
        <Src at={w(b, 1, "bigquery")} icon="☁️" name="BigQuery" sub="kho dữ liệu" left={1380} />
        <Pop at={w(b, 1, "không")} style={{ left: 620, width: 1100, top: 640, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={30}>Truy vấn chạy trên nguồn gốc · không chép dữ liệu đi đâu</Tag></Pop>
      </Phase>
      <Phase from={s(b, 2)} to={s(b, 3) - 2}>
        <Pop at={s(b, 2)} style={{ left: 620, top: 250, width: 1150 }}>
          <div style={{ background: "#fff", borderRadius: 26, border: `1px solid ${C.line}`, overflow: "hidden", boxShadow: "0 18px 50px -14px rgba(12,10,9,.18)" }}>
            <div style={{ height: 54, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", color: C.ink3, font: `500 18px ${FONT}` }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: C.line }} />)}
              <span style={{ marginLeft: 14 }}>semanio · Chỉ số</span>
            </div>
            <div style={{ padding: "16px 40px 26px" }}>
              {[
                { at: w(b, 2, "doanh"), n: "Doanh thu", d: "Đơn đã giao − huỷ − hoàn − chiết khấu" },
                { at: w(b, 2, "khách"), n: "Khách quay lại", d: "Có ≥ 2 đơn đã giao trong 90 ngày" },
              ].map((r, i) => {
                const p = useSpring(r.at);
                const ok = f >= w(b, 2, "một") + i * 6;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, padding: "22px 0", borderBottom: `1px solid ${C.line}`, ...fadeUp(p, 12) }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ font: `700 34px ${FONT}`, color: C.accInk }}>◆ {r.n}</div>
                      <div style={{ font: `400 26px ${FONT}`, color: C.ink2, marginTop: 6 }}>{r.d}</div>
                    </div>
                    <span style={{ font: `600 22px ${FONT}`, color: ok ? C.ok : C.ink3, background: ok ? "#ECFDF5" : C.bg2, borderRadius: 12, padding: "6px 14px", whiteSpace: "nowrap" }}>{ok ? "✓ Đã duyệt" : "Bản nháp"}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Pop>
      </Phase>

      {/* bước 3: hỏi bằng tiếng Việt */}
      <Phase from={s(b, 3)}>
        <Pop at={s(b, 3)} style={{ left: 150, top: 110 }}><Tag size={30}>3 · Ai cũng hỏi bằng tiếng Việt</Tag></Pop>
        <Pop at={s(b, 3) + 2} style={{ left: 150, top: 190, width: 1080 }}>
          <div style={{ background: "#fff", borderRadius: 26, border: `1px solid ${C.line}`, overflow: "hidden", height: 690, boxShadow: "0 18px 50px -14px rgba(12,10,9,.18)" }}>
            <div style={{ height: 54, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", color: C.ink3, font: `500 18px ${FONT}` }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: C.line }} />)}
              <span style={{ marginLeft: 14 }}>semanio · Workspace Bán hàng</span>
            </div>
            <div style={{ padding: "28px 40px", display: "flex", flexDirection: "column", gap: 20 }}>
              {q.shown && <UserBubble delay={w(b, 3, "doanh")}>{q.shown}</UserBubble>}
              {f >= ans && (
                <Assistant start={ans} wps={12} segs={["Theo định nghĩa đã chốt, doanh thu tháng 11 là", { t: "3,9 tỷ.", k: "b" }]}>
                  <div style={{ display: "flex", gap: 20, marginTop: 14 }}>
                    <Card style={{ flex: 1.2, padding: 24, ...fadeUp(chart, 16) }}>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 190, borderBottom: `1.5px solid ${C.line}`, marginTop: 26 }}>
                        {bars5b.map((x, i) => <Bar5b key={i} v={x.v} at={ans + 16 + i * 3} first={i === 0} />)}
                      </div>
                      <div style={{ display: "flex", gap: 18, marginTop: 8 }}>{bars5b.map((x) => <span key={x.k} style={{ flex: 1, textAlign: "center", font: `500 17px ${FONT}`, color: C.ink3 }}>{x.k}</span>)}</div>
                    </Card>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                      <Pop at={evid} style={{ position: "relative" }}>
                        <Card style={{ padding: 22, borderColor: "#D9C8F2", background: "#FBF8FF" }}>
                          <div style={{ font: `600 22px ${FONT}`, color: C.accInk }}>◆ Định nghĩa đã dùng: Doanh thu</div>
                          <div style={{ font: `400 20px/1.5 ${FONT}`, color: C.ink2, marginTop: 6 }}>Đơn đã giao − huỷ − hoàn − chiết khấu · ✓ đã duyệt</div>
                        </Card>
                      </Pop>
                      <Pop at={sqlAt} style={{ position: "relative" }}>
                        <div style={{ font: `400 18px/1.55 'DejaVu Sans Mono', monospace`, background: "#1C1917", color: "#E7E5E4", borderRadius: 14, padding: "14px 18px" }}>
                          <b style={{ color: "#C4A5F0", fontWeight: 400 }}>SELECT</b> kenh, <b style={{ color: "#C4A5F0", fontWeight: 400 }}>SUM</b>(doanh_thu)<br />
                          <b style={{ color: "#C4A5F0", fontWeight: 400 }}>FROM</b> don_hang <b style={{ color: "#C4A5F0", fontWeight: 400 }}>WHERE</b> …<br />
                          <span style={{ color: "#A8A29E" }}>-- câu truy vấn đã chạy</span>
                        </div>
                      </Pop>
                    </div>
                  </div>
                </Assistant>
              )}
            </div>
          </div>
        </Pop>
        {[{ t: "Sales", c: SKY, k: "sales" }, { t: "Finance", c: EMERALD, k: "finance" }, { t: "Marketing", c: AMBER, k: "marketing" }].map((x, i) => (
          <Pop key={i} at={w(b, 5, x.k)} style={{ left: 1300, top: 250 + i * 160, width: 470 }}>
            <Card style={{ padding: "22px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div><Chip color={x.c}>{x.t}</Chip><div style={{ font: `500 20px ${FONT}`, color: C.ink3, marginTop: 8 }}>hỏi cùng câu</div></div>
              <span style={{ font: `800 50px ${FONT}`, letterSpacing: "-.03em" }}>3,9 tỷ</span>
            </Card>
          </Pop>
        ))}
        <Pop at={w(b, 5, "cũng")} style={{ left: 1300, top: 740, width: 470, textAlign: "center" }}><Tag color={C.ok} bg="#ECFDF5" size={30}>✓ Một con số</Tag></Pop>
      </Phase>
    </>
  );
};

/* ---------- 06. Câu hỏi mang về + outro ---------- */
const B06: React.FC = () => {
  const b = "06";
  return (
    <>
      <Phase from={0} to={s(b, 1) - 2}>
        <Pop at={0} style={{ left: 290, top: 300, width: 600 }}><Card style={{ padding: 40 }}><div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>Báo cáo A</div><div style={{ font: `800 80px ${FONT}` }}>4,2 tỷ</div></Card></Pop>
        <Pop at={6} style={{ left: 1030, top: 300, width: 600 }}><Card style={{ padding: 40 }}><div style={{ font: `500 28px ${FONT}`, color: C.ink3 }}>Báo cáo B</div><div style={{ font: `800 80px ${FONT}` }}>3,8 tỷ</div></Card></Pop>
        <Pop at={10} style={{ left: 925, top: 360, font: `800 90px ${FONT}`, color: C.bad }}>≠</Pop>
        <Pop at={s(b, 0, 1.4)} style={{ left: 0, right: 0, top: 640, textAlign: "center", font: `600 42px ${FONT}`, color: C.ink2 }}>Đừng vội <Strike at={s(b, 0, 2.2)}>đi tìm lỗi cộng trừ</Strike></Pop>
      </Phase>
      <Phase from={s(b, 1)} to={s(b, 3) - 2}>
        <Pop at={s(b, 1)} style={{ left: 0, right: 0, top: 220, textAlign: "center", font: `500 40px ${FONT}`, color: C.ink2 }}>Hỏi một câu thôi:</Pop>
        <Pop at={s(b, 2)} style={{ left: 200, right: 200, top: 320, textAlign: "center", font: `700 72px/1.25 ${DISPLAY}`, letterSpacing: "-.02em" }}>
          Chữ “doanh thu” trong công ty mình có <Acc c={C.ok}>một</Acc> định nghĩa, hay <Acc c={C.bad}>năm</Acc>?
        </Pop>
      </Phase>
      <Phase from={s(b, 3)} to={s(b, 4) - 2}>
        <Pop at={s(b, 3, 0.3)} style={{ left: 230, top: 330, width: 680 }}><Card style={{ padding: 44, borderColor: "#A7F3D0", background: "#F0FDF7" }}><div style={{ font: `800 90px ${FONT}`, color: C.ok }}>1</div><div style={{ font: `600 38px/1.3 ${FONT}` }}>định nghĩa → một nguồn sự thật</div></Card></Pop>
        <Pop at={s(b, 3, 3.0)} style={{ left: 1010, top: 330, width: 680 }}><Card style={{ padding: 44, borderColor: "#FECACA", background: "#FFF5F5" }}><div style={{ font: `800 90px ${FONT}`, color: C.bad }}>5</div><div style={{ font: `600 38px/1.3 ${FONT}` }}>định nghĩa → năm nguồn chờ va vào nhau</div></Card></Pop>
      </Phase>
      <Phase from={s(b, 4)}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center" }}>
          <Pop at={s(b, 4)} style={{ position: "relative", font: `800 110px ${DISPLAY}`, letterSpacing: "-.03em" }}>Tuấn <Acc>LA</Acc> Lab</Pop>
          <Pop at={s(b, 4, 0.6)} style={{ position: "relative", font: `500 40px ${FONT}`, color: C.ink2, marginTop: 20 }}>Mỗi tuần gỡ một khái niệm data, trong vài phút.</Pop>
        </div>
        <Pop at={s(b, 4, 1.6)} style={{ left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, font: `500 28px ${FONT}`, color: C.ink3 }}>
          <LogoMark size={30} /> Thử Semanio miễn phí · link ở mô tả
        </Pop>
      </Phase>
    </>
  );
};

/* ---------- ráp theo beats.json ---------- */
const SCENES: Record<string, { S: React.FC; brand?: (f: number) => "lab" | "semanio"; tag?: string }> = {
  "00": { S: B00, tag: "Sáng thứ Hai · giao ban" },
  "01": { S: B01, tag: "Một nguồn sự thật" },
  "02": { S: B02, tag: "Số liệu minh hoạ" },
  "03": { S: B03 },
  "04": { S: B04, tag: "Số liệu minh hoạ" },
  "05": { S: B05Inner },
  "05b": { S: B05b, brand: () => "semanio", tag: "Dữ liệu minh hoạ" },
  "06": { S: B06 },
};
const BeatFrame: React.FC<{ id: string; dur: number; first: boolean; last: boolean }> = ({ id, dur, first, last }) => {
  const f = useCurrentFrame();
  const sc = SCENES[id];
  const brand = sc.brand ? sc.brand(f) : "lab";
  return (
    <ZoomCut dur={dur} first={first} last={last}>
      <Backdrop brand={brand} tag={sc.tag}>
        <Drift dur={dur}><sc.S /></Drift>
        <Subtitle b={id} />
      </Backdrop>
    </ZoomCut>
  );
};

export const TOTAL_LONG = BEATS.reduce((a, x) => a + x.durationInFrames, 0);
export const LongMotNguon: React.FC<{ audio?: boolean }> = ({ audio = false }) => {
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
