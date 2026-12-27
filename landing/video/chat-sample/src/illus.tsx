import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { C } from "./kit";

/* Bộ minh hoạ vẽ bằng SVG cho các bản dài: thay emoji to và hình CSS tạm.
   Đồ vật (Icon, Car…) nằm ở hinh.tsx; ở đây là người và các cảnh (gương, kính chắn gió, đồng hồ đo...).
   Mọi scene (gương, kính chắn gió, đồng hồ đo...) có kích thước riêng. */

const INK = "#292524", SKIN = "#F3CFB3";
const SKY = "#0EA5E9", EMERALD = "#10B981", AMBER = "#F59E0B", ROSE = "#F43F5E";
const ease = (f: number, a: number, b: number, x: number, y: number) =>
  interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.33, 1, 0.68, 1) });
const sw = { stroke: INK, strokeWidth: 2.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export { Icon, Car } from "./hinh";
export type { IconName } from "./hinh";

/* ---------------- người ----------------
   Không viền mực: khối phẳng + một lớp bóng cùng tông, mặt có má hồng, lông mày, chớp mắt và thở nhẹ.
   look = kiểu tóc/ngoại hình; không truyền thì suy từ màu áo, nên cùng một áo luôn là cùng một người trong cả video. */
type Mood = "neutral" | "blank" | "sick" | "happy" | "worried";
type Look = "short" | "bob" | "long" | "glasses" | "bun" | "curly";
const LOOKS: Look[] = ["short", "bob", "long", "glasses", "bun", "curly"];
const LOOK_BY_SHIRT: Record<string, Look> = {
  "#0EA5E9": "bob", "#F59E0B": "short", "#10B981": "long", "#F43F5E": "bun",
  "#A8A29E": "curly", "#94A3B8": "short", "#C4B5FD": "bun", "#FCA5A5": "long", "#334155": "short",
  [C.acc.toUpperCase()]: "glasses", [C.bad.toUpperCase()]: "curly",
};
const hashOf = (t: string) => [...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
const TONE: Record<Look, { skin: string; shade: string; hair: string; hi: string }> = {
  short: { skin: "#F2C6A4", shade: "#DDA67F", hair: "#2B2523", hi: "#4A403B" },
  bob: { skin: "#F8D5BC", shade: "#E8B596", hair: "#4A2F27", hi: "#6E4A3D" },
  long: { skin: "#F5CDB0", shade: "#E2AC8A", hair: "#2A2330", hi: "#483E52" },
  glasses: { skin: "#F4CCAC", shade: "#DFAA86", hair: "#33292A", hi: "#54454A" },
  bun: { skin: "#F9D8C1", shade: "#E9B99C", hair: "#6B3F2A", hi: "#8F5A3F" },
  curly: { skin: "#E3AE86", shade: "#C98F67", hair: "#2A211E", hi: "#463833" },
};

/** nhấc tay ở khung a, hạ ở khung b (bỏ trống b = giơ luôn): dùng cho raise={nhac(f, a, b)}, tay lên xuống mượt thay vì bật/tắt */
export const nhac = (f: number, a: number, b = 1e9) => {
  const k = (x: number) => { const p = Math.min(1, Math.max(0, x)); return p * p * (3 - 2 * p); };
  return k((f - a) / 12) * (1 - k((f - b) / 12));
};

/** người bán thân: áo màu, kiểu mặt, phụ kiện (vest + cà vạt, râu, giơ tay vẫy). */
/** hai góc (độ) của tay đang cầm đồ: bắp tay, cẳng tay; 0 = ngang ra ngoài, âm = lên trên */
export type GocTay = readonly [number, number];
const GOC_CAM: GocTay = [-10, -50];
/** tâm nắm tay theo cỡ người (nhân size), khớp với cam/camG; tay trái thì lấy 1 - x */
export const namTay = (k = 1, [a, c]: GocTay = GOC_CAM): [number, number] => {
  const g1 = ((74 + (a - 74) * k) * Math.PI) / 180, g2 = ((84 + (c - 84) * k) * Math.PI) / 180;
  return [(75 + Math.cos(g1) * 23 + Math.cos(g2) * 30) / 100, (80.2 + Math.sin(g1) * 23 + Math.sin(g2) * 30) / 100];
};
export const Person: React.FC<{ size?: number; shirt?: string; mood?: Mood; look?: Look; tie?: boolean; beard?: boolean; raise?: boolean | number; goi?: number; chi?: number; cam?: number; camG?: GocTay; camTrai?: number; camTraiG?: GocTay; walk?: number; style?: React.CSSProperties }> = ({ size = 120, shirt = C.acc, mood = "neutral", look, tie, beard, raise, goi = 0, chi = 0, cam = 0, camG = GOC_CAM, camTrai = 0, camTraiG = GOC_CAM, walk, style }) => {
  const f = useCurrentFrame();
  const h = hashOf(shirt + (tie ? "t" : "") + (beard ? "b" : ""));
  const lk: Look = look ?? (beard || tie ? "short" : LOOK_BY_SHIRT[shirt.toUpperCase()] ?? LOOKS[h % LOOKS.length]);
  const tone = TONE[lk];
  const { hair, hi } = tone;
  const skin = mood === "sick" ? "#E3D5A0" : tone.skin, shade = mood === "sick" ? "#C4B478" : tone.shade;
  const bob = walk !== undefined ? Math.sin(walk * 0.5) * 2 : 0;
  const breath = Math.sin((f + h) / 22) * 0.45;
  const blink = mood !== "blank" && (f + h) % 104 < 5;
  // tay 0..1: buông xuôi → giơ hẳn. Một cánh tay duy nhất: vai → khuỷu → cổ tay, không vẽ chồng lên tay đang buông
  // goi 0..1: cũng cánh tay đó, nhưng cầm điện thoại áp tai (vẽ trước mặt); chi 0..1: duỗi ngang sang phải, chỉ một ngón; cam 0..1: đưa ra trước, nắm cán đồ nghề, góc tay ở camG, chỗ đặt cán lấy từ namTay(); camTrai: tay bên trái cũng vậy
  const nghe = goi > 0.01, nam = !nghe && cam > 0.01, tro = !nghe && (nam || chi > 0.01), tay = nghe ? goi : nam ? cam : tro ? chi : Number(raise ?? 0), len = tay > 0.01, nhip = nghe || tro ? 0 : Math.sin((f + h) / 6.4) * tay, tre = nghe || tro ? 0 : Math.sin((f + h) / 6.4 - 0.8) * tay;
  const rad = (d: number) => (d * Math.PI) / 180;
  const khop = (g1: number, g2: number) => { const kx = 75 + Math.cos(g1) * 23, ky = 80.2 + Math.sin(g1) * 23; return { g2, kx, ky, cx: kx + Math.cos(g2) * 21, cy: ky + Math.sin(g2) * 21 }; };
  const phai = khop(rad(74 - (nghe ? 104 : nam ? 74 - camG[0] : tro ? 72 : 60) * tay), rad(84 - (nghe ? 215.5 : nam ? 84 - camG[1] : tro ? 92 : 180) * tay + nhip * 9));
  const lenTrai = camTrai > 0.01, traiK = khop(rad(74 + (camTraiG[0] - 74) * camTrai), rad(84 + (camTraiG[1] - 84) * camTrai));
  const lines = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const LIP = "#8F3F37";

  const eye = (x: number) => blink
    ? <path d={`M${x - 2.6} 38.4 q2.6 1.6 5.2 0`} {...lines} stroke={INK} strokeWidth={1.5} />
    : mood === "happy"
      ? <path d={`M${x - 2.9} 39 q2.9 -4 5.8 0`} {...lines} stroke={INK} strokeWidth={1.9} />
      : mood === "sick"
        ? <path d={x < 50 ? `M${x - 2.4} 36 l4.4 2 l-4.4 2` : `M${x + 2.4} 36 l-4.4 2 l4.4 2`} {...lines} stroke={INK} strokeWidth={1.6} />
        : <>
          <ellipse cx={x} cy={38} rx={2.1} ry={2.6} fill={INK} /><circle cx={x + 0.8} cy={37} r={0.75} fill="#fff" />
          {mood === "blank" && <><path d={`M${x - 3.2} 34.6 h6.4 v3.2 h-6.4 Z`} fill={skin} /><path d={`M${x - 2.8} 37.8 h5.6`} {...lines} stroke={INK} strokeWidth={1.3} /></>}
        </>;
  const brow = {
    neutral: "M40.4 32.6 q3 -1.6 5.8 -0.4 M59.6 32.6 q-3 -1.6 -5.8 -0.4",
    blank: "M40.4 32.4 h5.6 M59.6 32.4 h-5.6",
    happy: "M40.2 31.8 q3 -2.4 5.8 -0.8 M59.8 31.8 q-3 -2.4 -5.8 -0.8",
    worried: "M40.4 33.4 q2.6 -1 5.4 -2.8 M59.6 33.4 q-2.6 -1 -5.4 -2.8",
    sick: "M40.4 33.4 q2.6 -1 5.4 -2.8 M59.6 33.4 q-2.6 -1 -5.4 -2.8",
  }[mood];
  const mouth = mood === "happy" ? <><path d="M45 46.2 Q50 47.4 55 46.2 Q54.2 51.4 50 51.4 Q45.8 51.4 45 46.2 Z" fill={LIP} /><path d="M45.8 46.4 Q50 47.4 54.2 46.4 L53.9 47.9 Q50 48.7 46.1 47.9 Z" fill="#fff" /></>
    : mood === "worried" ? <path d="M46.4 49.2 q3.6 -2.8 7.2 0" {...lines} stroke={LIP} strokeWidth={1.7} />
      : mood === "sick" ? <path d="M45.4 48.4 q1.6 -1.6 3 0 t3 0 t3 0" {...lines} stroke={LIP} strokeWidth={1.6} />
        : mood === "blank" ? <path d="M46.8 48.4 h6.4" {...lines} stroke={LIP} strokeWidth={1.6} />
          : <path d="M46.6 47.6 q3.4 1.9 6.8 0" {...lines} stroke={LIP} strokeWidth={1.7} />;

  const backHair = lk === "bob" ? <path d="M32 34 C30 12 70 12 68 34 C68 42 70 48 70.5 53 C70.8 57.5 63 58.5 60 55.5 H40 C37 58.5 29.2 57.5 29.5 53 C30 48 32 42 32 34 Z" fill={hair} />
    : lk === "long" ? <path d="M32 34 C30 11 70 11 68 34 C68.5 50 73 58 74 72 C70 78 62 77 59 73 H41 C38 77 30 78 26 72 C27 58 31.5 50 32 34 Z" fill={hair} />
      : lk === "bun" ? <><circle cx={50} cy={10.5} r={7} fill={hair} /><path d="M46.4 7.6 q3.4 -2.4 6.6 -0.4" {...lines} stroke={hi} strokeWidth={1.3} /><path d="M33 36 C30 13 70 13 67 36 C67 44 64 48 62 48 H38 C36 48 33 44 33 36 Z" fill={hair} /></>
        : null;
  const frontHair = lk === "bob" ? <><path d="M34 37.5 C31.5 20 40 14 50 14 C60.5 14 68.5 20 66 37.5 C64.6 32.5 62 28 58 23.5 C52.5 29 43.5 31.8 36.4 32 C35.2 33.6 34.6 35.4 34 37.5 Z" fill={hair} /><path d="M40.5 21 C44.5 17.4 50 16.8 54 17.8" {...lines} stroke={hi} strokeWidth={1.7} /></>
    : lk === "long" ? <><path d="M34 40 C31 20 40 14 50 14 C60 14 69 20 66 40 C64.8 32 59.5 26.5 50 20.5 C40.5 26.5 35.2 32 34 40 Z" fill={hair} /><path d="M39 25 C41 21 44.5 18.4 47.5 17.6 M61 25 C59.6 22 57.6 20 55.2 18.8" {...lines} stroke={hi} strokeWidth={1.6} /></>
      : lk === "bun" ? <><path d="M34 35.5 C32 19 41 14 50 14 C59 14 68 19 66 35.5 C64 28 58.5 24 50 24 C41.5 24 36 28 34 35.5 Z" fill={hair} /><path d="M41 21.4 C43 18.6 46.5 17.2 49 17 M55 17.8 C57 18.6 58.6 19.8 59.6 21.4" {...lines} stroke={hi} strokeWidth={1.5} /></>
        : lk === "glasses" ? <><path d="M33.8 36 C31.4 25 34.4 17 41 16.6 C46 10.4 60 10 64 16.6 C68.6 20 68 29 66.2 36 C65.4 32 64.6 29.4 63 27 C57 26.6 49 26.4 44 22.6 C42.6 25.6 38.6 27.2 36.6 28.4 C35 31 34.4 33.4 33.8 36 Z" fill={hair} /><path d="M46.4 17.2 C50.4 14 56.4 14 60 16.4" {...lines} stroke={hi} strokeWidth={1.7} /></>
          : lk === "curly" ? <><path d="M34 35 C33 30 33.6 26 36 23.6 H64 C66.4 26 67 30 66 35 C65 31.4 64 29.4 62 28 H38 C36 29.4 35 31.4 34 35 Z" fill={hair} />{[[36.5, 24.5, 5], [40, 18.8, 5.4], [46.4, 15.4, 5.6], [53.4, 15.2, 5.6], [59.8, 18.6, 5.4], [63.6, 24.4, 5], [44.4, 22.6, 5.2], [51, 21.8, 5.4], [57.4, 23.2, 5]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={hair} />)}<path d="M41 17.6 q2.4 -2.4 4.8 -1 M52.6 13.6 q3 -0.8 4.6 1.4 M47 21 q2.6 -2 5 -0.4" {...lines} stroke={hi} strokeWidth={1.3} /></>
            : <><path d="M33.8 36 C31.6 22 37 14.4 48 13.6 C60 12.6 68.8 19.6 66.2 36 C65.4 32 64.4 29 62.2 26 C55 27.4 46.6 26 42.6 22.4 C40.6 26 36 28.6 35.4 30.6 C34.6 32.6 34.2 34 33.8 36 Z" fill={hair} /><path d="M46 18.2 C50.4 16 56.6 16.4 60 19.4" {...lines} stroke={hi} strokeWidth={1.7} /></>;

  const BODY = "M9 96 C9.6 80 17.5 73.4 38 68 C44 72.6 56 72.6 62 68 C82.5 73.4 90.4 80 91 96 Q91 100 87 100 H13 Q9 100 9 96 Z";
  const veTay = ({ g2, kx, ky, cx, cy }: typeof phai, nghe: boolean, tro: boolean, nam: boolean, tay: number, tre: number) => (
      <g clipPath="url(#tayClip)">
        <clipPath id="tayClip"><rect x={-60} y={-80} width={280} height={180} /></clipPath>
        <g transform={`translate(${cx} ${cy}) rotate(${(g2 * 180) / Math.PI + 90 + tre * 9 + (nghe ? 22 * tay : 0)})`}>
          <path d="M0 3 V-5" {...lines} strokeLinecap="butt" stroke={shade} strokeWidth={7.2} />
          {nghe ? <>
        <path d="M-1 -14 C1 -16.4 5.6 -15.6 7 -12.6 C7.8 -8 6.4 -3.6 4 -2 C1.8 -0.8 -2 -0.8 -3.6 -2.6 C-4.8 -6 -3.4 -11.6 -1 -14 Z" fill={skin} />
        <g transform="translate(-5 -13.4) rotate(32)"><rect x={-5.2} y={-13.4} width={10.4} height={26.8} rx={3} fill="#1F2937" /><rect x={-5.2} y={-13.4} width={4} height={26.8} rx={2} fill="#6B7280" /></g>
        <path d="M1.6 -15 L-5 -18 M2 -11.6 L-6.4 -13.8 M1.6 -8.2 L-6.4 -9.6 M0.6 -5 L-4.8 -5.8" {...lines} stroke={skin} strokeWidth={3.7} />
        <path d="M-0.6 -13.8 L-4.6 -15.2 M-0.8 -10.2 L-5 -11.4 M-1 -6.7 L-4.8 -7.4" {...lines} stroke={shade} strokeWidth={0.8} />
      </> : tro ? <>
        {!nam && <path d="M-2.6 -14 L-3 -26.5" {...lines} stroke={skin} strokeWidth={4.2} />}
        <path d="M-5 -14 C-3.4 -16 4.6 -16 6.4 -13 C7.6 -8.8 6.4 -4 4 -2.2 C1.8 -0.8 -2 -0.8 -3.8 -2.6 C-5.6 -5 -6 -9.6 -5 -14 Z" fill={skin} />
        <path d="M1.4 -14.6 L1.2 -9.8 M4.6 -13.4 L4 -9.2" {...lines} stroke={shade} strokeWidth={1.1} /><path d="M-5 -6.6 Q-1.6 -10.6 1.6 -9" {...lines} stroke={skin} strokeWidth={4} /><path d="M-3.6 -4.6 Q-0.6 -7.6 2 -6.8" {...lines} stroke={shade} strokeWidth={1.1} />
      </> : <>
        <path d="M-4.2 -14 L-6.4 -22.4 M-0.9 -15 L-1.5 -24.8 M2.6 -14.6 L3.6 -23.8 M5.4 -12.6 L8 -19.6" {...lines} stroke={skin} strokeWidth={3.7} />
          <path d="M-4.6 -7.4 L-10 -12.4" {...lines} stroke={skin} strokeWidth={4} />
        <path d="M-6 -14 C-4 -16 4.8 -16 7.2 -13.6 C7.8 -8.8 6.6 -4 4 -2.2 C1.8 -0.8 -2 -0.8 -3.8 -2.6 C-6 -5 -6.8 -9.6 -6 -14 Z" fill={skin} />
        <path d="M-3.4 -7 C-1.4 -8.8 1.4 -9 3.8 -8.2" {...lines} stroke={shade} strokeWidth={1.2} />
      </>}
        </g>
        <path d={`M75 80.2 L${kx} ${ky}`} {...lines} stroke={shirt} strokeWidth={13.8} />
        <path d={`M${kx} ${ky} L${cx} ${cy}`} {...lines} strokeLinecap="butt" stroke={shirt} strokeWidth={12.8} />
        <circle cx={kx} cy={ky} r={6.9} fill={shirt} />
        <path d={`M${cx - Math.cos(g2) * 3} ${cy - Math.sin(g2) * 3} L${cx} ${cy}`} {...lines} strokeLinecap="butt" stroke="#000" strokeOpacity={0.16} strokeWidth={12.8} />
      </g>
  );
  const canhTay = veTay(phai, nghe, tro, nam, tay, tre);
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ display: "inline-block", overflow: "visible", ...style }}>
      <g transform={`translate(0 ${bob}) rotate(${bob * 0.7} 50 100)`}>
        <g transform={`translate(0 ${breath})`}>{backHair}</g>
        {lenTrai && <g transform="matrix(-1 0 0 1 100 0)">{veTay(traiK, false, true, true, camTrai, 0)}</g>}
        {len || lenTrai ? <>
          <path d={`${lenTrai ? "M21.2 96 C21.4 88 19 80 21 74.6 C24.5 72 30.5 70 38 68" : "M9 96 C9.6 80 17.5 73.4 38 68"} C44 72.6 56 72.6 62 68 ${len ? "C69.5 70 75.5 72 79 74.6 C81 80 78.6 88 78.8 96 Q78.8 100 75 100" : "C82.5 73.4 90.4 80 91 96 Q91 100 87 100"} ${lenTrai ? "H25 Q21.2 100 21.2 96 Z" : "H13 Q9 100 9 96 Z"}`} fill={shirt} />
          {len && !nghe && canhTay}
          <path d="M24.2 98.6 C23.8 92.6 24.2 88.6 26.4 84.6" {...lines} stroke="#000" strokeOpacity={0.2} strokeWidth={1.8} />
          <path d="M75.8 98.6 C76.2 92.6 75.8 88.6 73.6 84.6" {...lines} stroke="#000" strokeOpacity={0.2 * Math.max(0, 1 - tay * 2.5)} strokeWidth={1.8} />
          <path d="M79.4 87.4 C77.4 87.2 75.4 86.2 74.2 84.4" {...lines} stroke="#000" strokeOpacity={0.2 * tay} strokeWidth={1.8} />
        </> : <>
          <path d={BODY} fill={shirt} />
          <path d="M24.2 98.6 C23.8 92.6 24.2 88.6 26.4 84.6 M75.8 98.6 C76.2 92.6 75.8 88.6 73.6 84.6" {...lines} stroke="#000" strokeOpacity={0.2} strokeWidth={1.8} />
          <path d="M62 68 C82.5 73.4 90.4 80 91 96 Q91 100 87 100 H78 C80 88 74 76 60 69.6 Z" fill="#000" opacity={0.08} />
        </>}
        {tie ? <>
          <path d="M39 67.6 L50 100 L61 67.6 L50 73 Z" fill="#fff" />
          <path d="M47.4 74.6 h5.2 l-1 3.6 l2.4 13 L50 97 l-4 -5.8 l2.4 -13 Z" fill={C.acc} />
          <path d="M38.4 67.6 L33 76 L39.4 78.6 L37 81.4 L49 100 H44 L30 80 Z M61.6 67.6 L67 76 L60.6 78.6 L63 81.4 L51 100 H56 L70 80 Z" fill="#000" opacity={0.28} />
        </> : <path d="M37.6 68.4 C41 77.4 59 77.4 62.4 68.4" {...lines} strokeLinecap="butt" stroke="#000" strokeOpacity={0.18} strokeWidth={2.6} />}
        <g transform={`translate(0 ${breath})`}>
          {/* cổ + bóng cằm */}
          <path d="M43.6 48 H56.4 V65 C58 67.4 60 68.2 61.6 68.4 C57 75.4 43 75.4 38.4 68.4 C40 68.2 42 67.4 43.6 65 Z" fill={skin} />
          <path d="M43.6 53 C47 58.6 53 58.6 56.4 53 V58.6 C52.6 62.6 47.4 62.6 43.6 58.6 Z" fill={shade} opacity={0.75} />
          {tie && <path d="M40.4 65 L50 73 L45 79 L37.6 69 Z M59.6 65 L50 73 L55 79 L62.4 69 Z" fill="#fff" stroke="#D6D3D1" strokeWidth={0.8} strokeLinejoin="round" />}
          {/* tai + mặt */}
          {lk !== "bob" && lk !== "long" && <><ellipse cx={33.6} cy={39.6} rx={2.8} ry={3.8} fill={skin} /><ellipse cx={66.4} cy={39.6} rx={2.8} ry={3.8} fill={skin} /><path d="M32.8 38.4 q1.6 1 0.8 2.8 M67.2 38.4 q-1.6 1 -0.8 2.8" {...lines} stroke={shade} strokeWidth={1} /></>}
          <path d="M34 32 C34 20 41 16 50 16 C59 16 66 20 66 32 V38 C66 49 58.6 57 50 57 C41.4 57 34 49 34 38 Z" fill={skin} />
          {beard && <path d="M34 37 C34 49.6 41.4 58.6 50 58.6 C58.6 58.6 66 49.6 66 37 C64.6 41.6 62.4 43.8 58.6 43.8 C55.6 42.6 52.4 42.8 50 43.9 C47.6 42.8 44.4 42.6 41.4 43.8 C37.6 43.8 35.4 41.6 34 37 Z" fill={hair} />}
          {!beard && <><ellipse cx={39.6} cy={44} rx={3.1} ry={1.9} fill="#F0745F" opacity={mood === "sick" ? 0 : 0.3} /><ellipse cx={60.4} cy={44} rx={3.1} ry={1.9} fill="#F0745F" opacity={mood === "sick" ? 0 : 0.3} /></>}
          <path d="M50 39.4 q1.7 2.8 -0.7 3.3" {...lines} stroke={shade} strokeWidth={1.5} />
          {eye(43.2)}{eye(56.8)}
          <path d={brow} {...lines} stroke={hair} strokeWidth={1.6} />
          {mouth}
          {frontHair}
          {lk === "glasses" && <><rect x={37.6} y={33.8} width={10.8} height={8.8} rx={3.8} fill="#fff" fillOpacity={0.18} stroke={INK} strokeWidth={1.4} /><rect x={51.6} y={33.8} width={10.8} height={8.8} rx={3.8} fill="#fff" fillOpacity={0.18} stroke={INK} strokeWidth={1.4} /><path d="M48.4 37 q1.6 -1.2 3.2 0 M37.6 36.8 L34 36 M62.4 36.8 L66 36" {...lines} stroke={INK} strokeWidth={1.3} /></>}
          {(mood === "sick" || mood === "worried") && <path d={`M69.6 ${22 + ((f + h) % 60) / 20} q3.6 5 0 7.4 q-3.6 -2.4 0 -7.4 Z`} fill="#38BDF8" />}
        </g>
        {nghe && canhTay}
      </g>
    </svg>
  );
};

/** em bé ngủ trong chăn, có chữ z bay lên. */
export const Baby: React.FC<{ size?: number; at?: number }> = ({ size = 200, at = 0 }) => {
  const f = useCurrentFrame();
  const t = (f - at) / 30;
  const br = Math.sin(t * 1.6);
  const l = { fill: "none", strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 160 120" width={size * 1.33} height={size} style={{ overflow: "visible" }}>
      <path d="M22 62 C20 38 44 30 80 30 C116 30 140 38 138 62 C138 82 118 86 80 86 C42 86 22 82 22 62 Z" fill="#F5F3FF" />
      <path d="M30 70 C42 82 118 82 130 70" {...l} stroke="#DDD6FE" strokeWidth={2.4} />
      <ellipse cx={52.5} cy={52} rx={4.6} ry={6} fill="#F6CDB2" /><ellipse cx={107.5} cy={52} rx={4.6} ry={6} fill="#F6CDB2" />
      <path d="M53 48 C53 28 65 20 80 20 C95 20 107 28 107 48 C107 66 95 76 80 76 C65 76 53 66 53 48 Z" fill="#FBDCC6" />
      <path d="M72 22 C76 12 90 13 87 21 C85 25 80 23 82 19" {...l} stroke="#6B4636" strokeWidth={3} />
      <path d="M62 50 q5.5 4.6 11 0 M87 50 q5.5 4.6 11 0" {...l} stroke={INK} strokeWidth={2.4} />
      <path d="M64 41.6 q4 -2.4 8 -0.8 M96 41.6 q-4 -2.4 -8 -0.8" {...l} stroke="#A97B62" strokeWidth={1.8} />
      <circle cx={62} cy={59} r={5.4} fill="#F0745F" opacity={0.28} /><circle cx={98} cy={59} r={5.4} fill="#F0745F" opacity={0.28} />
      <path d="M79 54.6 q2.6 2 0 3" {...l} stroke="#E3AC8D" strokeWidth={2} />
      <ellipse cx={80} cy={64.4} rx={2.8} ry={2 + br * 0.5} fill="#8F3F37" />
      <g transform={`translate(0 ${-br * 0.9})`}>
        <path d="M14 108 C14 82 38 72 80 72 C122 72 146 82 146 108 Q146 114 140 114 H20 Q14 114 14 108 Z" fill="#A78BFA" />
        <path d="M17 96 C24 78 46 72 80 72 C114 72 136 78 143 96 C128 84 108 82 80 82 C52 82 32 84 17 96 Z" fill="#EDE9FE" />
        {[[44, 98], [68, 104], [92, 97], [116, 103], [56, 90], [104, 90], [80, 92]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.6} fill="#fff" opacity={0.65} />)}
      </g>
      {[0, 1, 2].map((i) => {
        const p = (((t * 0.6 + i / 3) % 1) + 1) % 1;
        return <text key={i} x={112 + p * 30} y={34 - p * 30} style={{ font: `800 ${14 + p * 10}px Inter`, fill: C.acc, opacity: 1 - p }}>z</text>;
      })}
    </svg>
  );
};

/* ---------------- scene ---------------- */
/** gương chiếu hậu: hình sắc nét của đoạn đường đã qua (đường thẳng lùi về sau, cây hai bên). */
export const RearMirror: React.FC<{ w?: number }> = ({ w = 600 }) => (
  <svg viewBox="0 0 600 300" width={w} height={w / 2}>
    <defs>
      <clipPath id="rm"><rect x={20} y={20} width={560} height={260} rx={130} /></clipPath>
      <linearGradient id="rmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BAE6FD" /><stop offset="1" stopColor="#E0F2FE" /></linearGradient>
    </defs>
    <rect x={8} y={8} width={584} height={284} rx={142} fill={INK} />
    <g clipPath="url(#rm)">
      <rect width={600} height={300} fill="url(#rmSky)" />
      <rect y={170} width={600} height={130} fill="#BBF7D0" />
      <path d="M300 168 L120 300 H480 Z" fill="#78716C" />
      <path d="M300 168 L296 300 H304 Z" fill="#FAFAF9" opacity={0.9} />
      {[[150, 150], [200, 158], [430, 150], [470, 160], [520, 152]].map(([x, y], i) => (
        <g key={i}><rect x={x - 3} y={y} width={6} height={22} fill="#92400E" /><circle cx={x} cy={y - 6} r={14 - i} fill={EMERALD} /></g>
      ))}
      <circle cx={470} cy={70} r={22} fill="#FDE68A" />
      <path d="M60 60 L160 40" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.35} />
    </g>
  </svg>
);

/** kính chắn gió: mờ, có giọt mưa, nhưng thấy khúc cua phía trước. */
export const Windshield: React.FC<{ w?: number }> = ({ w = 600 }) => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 600 300" width={w} height={w / 2}>
      <defs>
        <clipPath id="ws"><path d="M60 30 H540 Q560 30 566 50 L590 250 H10 L34 50 Q40 30 60 30 Z" /></clipPath>
        <filter id="wsBlur"><feGaussianBlur stdDeviation="2.2" /></filter>
      </defs>
      <g clipPath="url(#ws)">
        <g filter="url(#wsBlur)">
          <rect width={600} height={300} fill="#BAE6FD" />
          <rect y={150} width={600} height={150} fill="#BBF7D0" />
          <path d="M200 300 C260 220 300 190 420 160 L450 164 C340 196 320 230 330 300 Z" fill="#78716C" />
          <path d="M268 300 C290 240 330 206 432 162" fill="none" stroke="#FAFAF9" strokeWidth={4} strokeDasharray="16 14" />
          <path d="M470 150 l20 -20 20 20" fill={AMBER} />
        </g>
        {Array.from({ length: 14 }, (_, i) => {
          const x = (i * 97) % 560 + 20, y = ((i * 53 + f * (1 + (i % 3))) % 260) + 20;
          return <ellipse key={i} cx={x} cy={y} rx={4} ry={6} fill="#fff" opacity={0.55} />;
        })}
        <path d="M300 250 L120 80" stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${Math.sin(f / 10) * 14} 300 250)`} />
      </g>
      <path d="M60 30 H540 Q560 30 566 50 L590 250 H10 L34 50 Q40 30 60 30 Z" fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
      <path d="M0 250 H600 V300 H0 Z" fill={INK} /><path d="M180 262 a60 30 0 0 1 120 0" fill="none" stroke="#57534E" strokeWidth={10} />
    </svg>
  );
};

/** đồng hồ đo có vùng rung quen màu xanh; kim rung nhẹ hoặc lệch theo `swing`. */
export const Gauge: React.FC<{ w?: number; swing?: number }> = ({ w = 500, swing = 0 }) => {
  const f = useCurrentFrame();
  const rot = Math.sin(f * 0.32) * 2.6 + Math.sin(f * 0.13) * 1.6 + swing;
  const R = 200, cx = 250, cy = 250;
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => [cx + R * Math.cos(((a - 180) * Math.PI) / 180), cy + R * Math.sin(((a - 180) * Math.PI) / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1}`;
  };
  return (
    <svg viewBox="0 0 500 300" width={w} height={(w * 300) / 500}>
      <path d={arc(0, 180)} fill="none" stroke="#FECACA" strokeWidth={34} />
      <path d={arc(62, 118)} fill="none" stroke="#86EFAC" strokeWidth={34} />
      {Array.from({ length: 19 }, (_, i) => {
        const a = ((i * 10 - 180) * Math.PI) / 180, r0 = i % 3 ? 168 : 160;
        return <line key={i} x1={cx + r0 * Math.cos(a)} y1={cy + r0 * Math.sin(a)} x2={cx + 178 * Math.cos(a)} y2={cy + 178 * Math.sin(a)} stroke={INK} strokeWidth={i % 3 ? 2 : 4} strokeLinecap="round" />;
      })}
      <g transform={`rotate(${rot} ${cx} ${cy})`}>
        <path d={`M ${cx - 9} ${cy} L ${cx} ${cy - 175} L ${cx + 9} ${cy} Z`} fill={C.bad} /><path d={`M ${cx} ${cy} L ${cx} ${cy - 175} L ${cx + 9} ${cy} Z`} fill="#1C1008" opacity={0.2} />
      </g>
      <circle cx={cx} cy={cy} r={22} fill={INK} /><circle cx={cx} cy={cy} r={8} fill="#fff" />
    </svg>
  );
};

/** đồng xu lật (scaleX) rồi hiện mặt S. */
export const Coin: React.FC<{ at: number; size?: number }> = ({ at, size = 80 }) => {
  const f = useCurrentFrame();
  const spin = ease(f, at, at + 18, 0, Math.PI * 3);
  const sx = Math.abs(Math.cos(spin)) * 0.9 + 0.1;
  const on = f >= at;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ opacity: on ? 1 : 0.15 }}>
      <g transform={`translate(50 50) scale(${on ? sx : 1} 1) translate(-50 -50)`}>
        <circle cx={50} cy={54} r={40} fill="#B45309" />
        <circle cx={50} cy={50} r={40} fill={AMBER} stroke="#B45309" strokeWidth={3} />
        <circle cx={50} cy={50} r={30} fill="none" stroke="#FDE68A" strokeWidth={3} />
        <text x={50} y={62} textAnchor="middle" style={{ font: "800 34px Inter", fill: "#78350F" }}>đ</text>
      </g>
    </svg>
  );
};

/** bức tường gạch mọc từ dưới lên. */
export const BrickWall: React.FC<{ at: number; w?: number; h?: number }> = ({ at, w = 34, h = 80 }) => {
  const f = useCurrentFrame();
  const k = ease(f, at, at + 14, 0, 1);
  const bh = 12, rows = Math.ceil(h / bh), bw = w / 2;
  return (
    <svg width={w} height={h}>
      <defs><clipPath id={`bw${at}`}><rect width={w} height={h} rx={3} /></clipPath></defs>
      <g clipPath={`url(#bw${at})`}><g transform={`translate(0 ${h * (1 - k)})`}>
        <rect width={w} height={h} fill="#E7E5E4" />
        {Array.from({ length: rows }, (_, r) => Array.from({ length: 3 }, (_, c) => (
          <rect key={`${r}-${c}`} x={(r % 2 ? -bw / 2 : 0) + c * bw + 1} y={r * bh + 1} width={bw - 2} height={bh - 2} rx={1.5} fill={(r + c) % 3 === 0 ? "#B45309" : "#C2410C"} />
        )))}
      </g></g>
    </svg>
  );
};

/** máy chủ với ổ đĩa đầy dần, đèn đỏ nháy khi 100%. */
export const Server: React.FC<{ at: number; size?: number }> = ({ at, size = 200 }) => {
  const f = useCurrentFrame();
  const p = ease(f, at, at + 30, 0.62, 1);
  const full = p >= 0.99;
  return (
    <svg viewBox="0 0 120 140" width={(size * 120) / 140} height={size}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(10 ${10 + i * 42})`}>
          <rect width={100} height={36} rx={6} fill="#475569" /><path d="M0 26 H100 V30 a6 6 0 0 1 -6 6 H6 a6 6 0 0 1 -6 -6Z" fill="#1C1008" opacity={0.3} /><path d="M6 4 H92" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.4} />
          {[0, 1, 2, 3].map((j) => <rect key={j} x={10 + j * 9} y={10} width={5} height={16} rx={1.5} fill="#78716C" />)}
          <circle cx={84} cy={18} r={4.5} fill={full && (f % 16 < 8) ? C.bad : i === 0 ? EMERALD : "#A8A29E"} />
        </g>
      ))}
      <rect x={52} y={22} width={24} height={10} rx={2} fill="#1C1917" /><rect x={52} y={22} width={24 * p} height={10} rx={2} fill={full ? C.bad : AMBER} />
    </svg>
  );
};
