import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { C } from "./kit";

/* Bộ minh hoạ vẽ bằng SVG cho các bản dài: thay emoji to và hình CSS tạm.
   Phong cách: phẳng, bo tròn, nét mực mảnh, màu nền ấm của kit, điểm nhấn màu tím thương hiệu.
   Mọi icon dùng viewBox 0 0 100 100; scene (gương, kính chắn gió, đồng hồ đo...) có kích thước riêng. */

const INK = "#292524", SKIN = "#F3CFB3";
const SKY = "#0EA5E9", EMERALD = "#10B981", AMBER = "#F59E0B", ROSE = "#F43F5E";
const ease = (f: number, a: number, b: number, x: number, y: number) =>
  interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.33, 1, 0.68, 1) });
const sw = { stroke: INK, strokeWidth: 2.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* ---------------- icon ---------------- */
type IconName =
  | "target" | "mask" | "key" | "lock" | "wrench" | "brain" | "toolbox" | "handMirror" | "doc" | "clock"
  | "laptop" | "db" | "ear" | "cup" | "receipt" | "heart" | "hand" | "box" | "tools" | "stopwatch"
  | "money" | "monitor" | "spool" | "stethoscope" | "ship" | "sheet" | "cloud" | "window" | "rearview" | "play" | "clap" | "phoneLive" | "odometer" | "lipstick" | "serum" | "scissors";

const ICONS: Record<IconName, (c: string) => React.ReactNode> = {
  target: (c) => (<>
    <circle cx={50} cy={52} r={38} fill="#fff" {...sw} /><circle cx={50} cy={52} r={26} fill={c} opacity={0.22} />
    <circle cx={50} cy={52} r={26} fill="none" {...sw} /><circle cx={50} cy={52} r={13} fill={c} {...sw} />
    <path d="M50 52 L84 18" {...sw} strokeWidth={3.4} /><path d="M78 14 l8 -2 -2 8 M84 18 l6 0 -2 6" fill="none" {...sw} />
  </>),
  mask: (c) => (<>
    <path d="M14 26 Q50 14 86 26 Q88 58 70 76 Q50 92 30 76 Q12 58 14 26 Z" fill={c} opacity={0.9} {...sw} />
    <path d="M28 42 q8 -6 16 0 M56 42 q8 -6 16 0" fill="none" {...sw} stroke="#fff" strokeWidth={4} />
    <path d="M36 64 q14 -10 28 0" fill="none" {...sw} stroke="#fff" strokeWidth={4} />
  </>),
  key: (c) => (<>
    <circle cx={32} cy={50} r={18} fill={c} {...sw} /><circle cx={32} cy={50} r={6} fill="#fff" {...sw} />
    <path d="M50 50 H88 M74 50 v12 M84 50 v9" fill="none" {...sw} strokeWidth={5} stroke={INK} />
    <path d="M50 50 H88 M74 50 v12 M84 50 v9" fill="none" stroke={c} strokeWidth={2} strokeLinecap="round" />
  </>),
  lock: (c) => (<>
    <path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" {...sw} strokeWidth={6} stroke={INK} />
    <path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke="#D6D3D1" strokeWidth={2.5} />
    <rect x={20} y={44} width={60} height={44} rx={10} fill={c} {...sw} />
    <circle cx={50} cy={62} r={6} fill="#fff" {...sw} /><path d="M50 68 v8" {...sw} stroke="#fff" strokeWidth={4} />
  </>),
  wrench: (c) => (<>
    <path d="M66 12 a18 18 0 0 0 -20 24 L16 66 a8 8 0 0 0 12 12 L58 48 a18 18 0 0 0 24 -20 l-10 10 -12 -4 -4 -12 Z" fill={c} {...sw} />
    <circle cx={22} cy={72} r={3} fill="#fff" />
  </>),
  brain: (c) => (<>
    <path d="M50 18 C38 10 22 16 22 30 C12 34 12 50 20 56 C16 68 28 80 40 76 C44 84 50 84 50 84 Z" fill={c} opacity={0.9} {...sw} />
    <path d="M50 18 C62 10 78 16 78 30 C88 34 88 50 80 56 C84 68 72 80 60 76 C56 84 50 84 50 84 Z" fill={c} opacity={0.75} {...sw} />
    <path d="M50 18 V84 M30 36 q8 4 10 12 M70 36 q-8 4 -10 12 M30 62 q8 -2 12 4 M70 62 q-8 -2 -12 4" fill="none" {...sw} />
  </>),
  toolbox: (c) => (<>
    <path d="M38 30 v-8 h24 v8" fill="none" {...sw} strokeWidth={4} />
    <rect x={12} y={30} width={76} height={54} rx={8} fill={c} {...sw} />
    <path d="M12 50 H88" {...sw} /><rect x={42} y={44} width={16} height={12} rx={3} fill="#fff" {...sw} />
  </>),
  handMirror: (c) => (<>
    <path d="M50 66 L50 92" {...sw} strokeWidth={9} stroke={INK} /><path d="M50 66 L50 92" stroke={c} strokeWidth={5} strokeLinecap="round" />
    <ellipse cx={50} cy={38} rx={28} ry={32} fill={c} {...sw} />
    <ellipse cx={50} cy={38} rx={21} ry={25} fill="#E0F2FE" />
    <path d="M38 24 l12 -6 M36 36 l22 -14" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
  </>),
  doc: (c) => (<>
    <path d="M24 10 H62 L80 28 V90 H24 Z" fill="#fff" {...sw} /><path d="M62 10 V28 H80" fill="#F5F5F4" {...sw} />
    <path d="M34 44 H70 M34 56 H70 M34 68 H58" {...sw} stroke={c} strokeWidth={4} />
  </>),
  clock: (c) => (<>
    <circle cx={50} cy={50} r={40} fill="#fff" {...sw} strokeWidth={3} /><circle cx={50} cy={50} r={40} fill="none" stroke={c} strokeWidth={6} opacity={0.35} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={50 + Math.sin(a) * 32} y1={50 - Math.cos(a) * 32} x2={50 + Math.sin(a) * 36} y2={50 - Math.cos(a) * 36} {...sw} strokeWidth={i % 3 ? 2 : 3.4} />; })}
    <path d="M50 50 L62 30" {...sw} strokeWidth={5} /><path d="M50 50 L50 18" {...sw} strokeWidth={3} /><circle cx={50} cy={50} r={4} fill={c} {...sw} />
  </>),
  laptop: (c) => (<>
    <rect x={18} y={20} width={64} height={44} rx={5} fill={INK} /><rect x={23} y={25} width={54} height={34} rx={2} fill={c} opacity={0.25} />
    <path d="M30 50 v-8 M40 50 v-14 M50 50 v-10 M60 50 v-18 M70 50 v-6" stroke={c} strokeWidth={4} strokeLinecap="round" />
    <path d="M8 70 H92 L86 80 H14 Z" fill="#D6D3D1" {...sw} />
  </>),
  db: (c) => (<>
    <path d="M18 24 V76 C18 86 82 86 82 76 V24" fill={c} {...sw} />
    <path d="M18 42 C18 52 82 52 82 42 M18 59 C18 69 82 69 82 59" fill="none" {...sw} stroke="#fff" strokeWidth={3} />
    <ellipse cx={50} cy={24} rx={32} ry={10} fill="#fff" {...sw} />
  </>),
  ear: (c) => (<>
    <path d="M62 86 C50 92 40 82 42 72 C44 62 30 58 30 40 C30 22 44 12 58 12 C74 12 84 26 82 42 C80 58 70 60 70 72 C70 80 66 84 62 86 Z" fill={SKIN} {...sw} />
    <path d="M46 40 C46 30 54 26 60 28 C68 30 68 42 60 46 C56 48 56 54 60 56" fill="none" {...sw} />
    <path d="M14 30 q-6 10 0 20 M22 34 q-4 6 0 12" fill="none" stroke={c} strokeWidth={3.5} strokeLinecap="round" />
  </>),
  cup: (c) => (<>
    <path d="M36 18 q-4 -6 0 -10 M50 18 q-4 -6 0 -10 M64 18 q-4 -6 0 -10" fill="none" stroke="#A8A29E" strokeWidth={3} strokeLinecap="round" />
    <path d="M74 40 h6 a10 10 0 0 1 0 20 h-8" fill="none" {...sw} strokeWidth={5} />
    <path d="M20 28 H76 L70 78 a8 8 0 0 1 -8 7 H34 a8 8 0 0 1 -8 -7 Z" fill={c} {...sw} />
    <path d="M24 38 H72" stroke="#fff" strokeWidth={4} opacity={0.6} />
    <path d="M14 88 H82" {...sw} strokeWidth={4} />
  </>),
  receipt: (c) => (<>
    <path d="M22 8 H78 V92 l-7 -5 -7 5 -7 -5 -7 5 -7 -5 -7 5 -7 -5 -7 5 Z" fill="#FFFBEB" {...sw} />
    <rect x={22} y={8} width={56} height={12} fill={c} opacity={0.85} />
    <path d="M32 32 H68 M32 42 H60 M32 52 H64" {...sw} stroke="#A8A29E" strokeWidth={4} />
    <path d="M32 66 H50 M58 66 H68" {...sw} stroke={c} strokeWidth={5} />
  </>),
  clap: (c) => (<>
    <path d="M18 10 l5 9 M34 4 v10 M50 10 l-5 9" stroke={c} strokeWidth={4} strokeLinecap="round" />
    <path d="M30 40 L46 26 a5 5 0 0 1 7 7 L44 42 L60 28 a5 5 0 0 1 7 7 L56 46 L66 38 a5 5 0 0 1 7 7 L58 60 C48 72 34 74 26 66 C18 58 18 48 30 40 Z" fill={SKIN} {...sw} />
    <path d="M44 52 L62 36 a5 5 0 0 1 7 7 L58 54 L74 42 a5 5 0 0 1 7 7 L66 62 L76 56 a5 5 0 0 1 6 8 L64 78 C54 90 40 92 32 84 C24 76 26 64 44 52 Z" fill={SKIN} {...sw} />
  </>),
  phoneLive: (c) => (<>
    <rect x={26} y={6} width={48} height={88} rx={9} fill={INK} />
    <rect x={30} y={14} width={40} height={72} rx={4} fill="#FDF2F8" />
    <path d="M37 46 C35 28 65 28 63 46 L65 60 C62 65 38 65 35 60 Z" fill="#4A2F27" />
    <path d="M32 86 C32 71 40 67 50 67 C60 67 68 71 68 86 Z" fill={c} /><path d="M46.4 56 H53.6 V67 Q50 71 46.4 67 Z" fill="#E8B596" />
    <path d="M40 44 C40 34 60 34 60 44 V47 C60 55 55 59 50 59 C45 59 40 55 40 47 Z" fill="#F8D5BC" />
    <path d="M39.6 46 C39 34 45 32 50 32 C56 32 61 35 60.4 46 C59 41 57 38.6 55 37 C51 40.6 44.6 42 41 42.4 Z" fill="#4A2F27" />
    <path d="M44 48 q1.8 -2.4 3.6 0 M52.4 48 q1.8 -2.4 3.6 0" fill="none" stroke={INK} strokeWidth={1.3} strokeLinecap="round" /><path d="M47 52.4 H53 Q52.4 55.6 50 55.6 Q47.6 55.6 47 52.4 Z" fill="#8F3F37" />
    <rect x={33} y={18} width={17} height={8} rx={2} fill="#EF4444" /><text x={41.5} y={24.4} textAnchor="middle" style={{ font: "800 6px Inter, sans-serif", fill: "#fff" }}>LIVE</text>
    <circle cx={64} cy={30} r={3} fill="#F43F5E" /><circle cx={60} cy={38} r={2.4} fill="#F43F5E" opacity={0.7} />
  </>),
  odometer: (c) => (<>
    <rect x={6} y={30} width={88} height={40} rx={8} fill={INK} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={12 + i * 16} y={36} width={13} height={28} rx={2} fill={i === 4 ? c : "#F5F5F4"} />)}
    {["0", "4", "8", "2", "7"].map((d, i) => <text key={i} x={18.5 + i * 16} y={56} textAnchor="middle" style={{ font: "800 18px 'DejaVu Sans Mono', monospace", fill: i === 4 ? "#fff" : INK }}>{d}</text>)}
  </>),
  lipstick: (c) => (<>
    <path d="M38 36 L38 20 L58 8 L62 36 Z" fill={c} {...sw} />
    <rect x={32} y={36} width={36} height={14} rx={2} fill="#E7E5E4" {...sw} />
    <rect x={28} y={50} width={44} height={42} rx={5} fill={INK} />
    <path d="M36 58 V84" stroke="#57534E" strokeWidth={4} strokeLinecap="round" />
  </>),
  serum: (c) => (<>
    <path d="M42 8 h16 v14 h-16 Z" fill={INK} /><ellipse cx={50} cy={8} rx={10} ry={5} fill={INK} />
    <path d="M44 22 h12 v6 h-12 Z" fill="#A8A29E" {...sw} strokeWidth={2} />
    <path d="M30 40 Q30 28 44 28 H56 Q70 28 70 40 V84 Q70 92 62 92 H38 Q30 92 30 84 Z" fill={c} opacity={0.85} {...sw} />
    <rect x={36} y={50} width={28} height={22} rx={3} fill="#fff" /><path d="M41 58 H59 M41 64 H54" stroke="#D6D3D1" strokeWidth={3} strokeLinecap="round" />
  </>),
  scissors: (c) => (<>
    <path d="M46 52 L86 14 M54 52 L14 14" stroke="#A8A29E" strokeWidth={9} strokeLinecap="round" />
    <path d="M46 52 L86 14 M54 52 L14 14" stroke="#E7E5E4" strokeWidth={4} strokeLinecap="round" />
    <circle cx={34} cy={74} r={14} fill="none" stroke={c} strokeWidth={8} /><circle cx={66} cy={74} r={14} fill="none" stroke={c} strokeWidth={8} />
    <circle cx={50} cy={52} r={4} fill={INK} />
  </>),
  heart: (c) => (<path d="M50 86 C20 64 10 48 12 34 C14 20 28 12 40 16 C46 18 50 24 50 24 C50 24 54 18 60 16 C72 12 86 20 88 34 C90 48 80 64 50 86 Z" fill={c} {...sw} />),
  hand: (c) => (<>
    <path d="M30 56 V24 a6 6 0 0 1 12 0 V48 V16 a6 6 0 0 1 12 0 V48 V20 a6 6 0 0 1 12 0 V50 V32 a6 6 0 0 1 12 0 V60 C78 80 66 90 52 90 C40 90 34 84 26 74 L14 58 a6 6 0 0 1 10 -7 Z" fill={SKIN} {...sw} />
    <path d="M10 20 l6 4 M8 34 h7 M22 8 l3 6" stroke={c} strokeWidth={3.5} strokeLinecap="round" />
  </>),
  box: (c) => (<>
    <path d="M50 12 L86 28 V72 L50 88 L14 72 V28 Z" fill={c} {...sw} />
    <path d="M14 28 L50 44 L86 28 M50 44 V88" fill="none" {...sw} />
    <path d="M32 20 L68 36 V50" fill="none" stroke="#fff" strokeWidth={5} opacity={0.75} />
  </>),
  tools: (c) => (<>
    <path d="M22 82 L62 42" {...sw} strokeWidth={9} /><path d="M22 82 L62 42" stroke={AMBER} strokeWidth={5} strokeLinecap="round" />
    <path d="M52 22 L74 14 L86 26 L78 48 L70 40 L60 30 Z" fill="#A8A29E" {...sw} />
    <path d="M30 18 a12 12 0 0 0 4 16 L72 72 a6 6 0 0 0 9 -9 L43 25 a12 12 0 0 0 -16 -4 l7 7 -2 6 -6 2 Z" fill={c} {...sw} />
  </>),
  stopwatch: (c) => (<>
    <rect x={42} y={6} width={16} height={8} rx={2} fill={INK} /><path d="M78 24 l6 -6" {...sw} strokeWidth={5} />
    <circle cx={50} cy={56} r={36} fill="#fff" {...sw} strokeWidth={3} />
    <path d="M50 56 L50 26 A30 30 0 0 1 76 41 Z" fill={c} opacity={0.85} />
    <path d="M50 56 L66 36" {...sw} strokeWidth={4} /><circle cx={50} cy={56} r={4} fill={INK} />
  </>),
  money: (c) => (<>
    <rect x={10} y={30} width={74} height={44} rx={6} fill={c} opacity={0.5} {...sw} transform="rotate(-8 47 52)" />
    <rect x={16} y={34} width={74} height={44} rx={6} fill={c} {...sw} />
    <circle cx={53} cy={56} r={11} fill="#fff" {...sw} /><path d="M53 50 v12 M49 53 h7" {...sw} stroke={c} strokeWidth={2.5} />
  </>),
  monitor: (c) => (<>
    <rect x={12} y={14} width={76} height={52} rx={6} fill={INK} /><rect x={18} y={20} width={64} height={40} rx={3} fill="#fff" />
    <rect x={24} y={26} width={22} height={12} rx={2} fill={c} opacity={0.7} /><path d="M52 30 H74 M52 38 H68 M24 48 H74" stroke="#D6D3D1" strokeWidth={4} strokeLinecap="round" />
    <path d="M42 66 L38 82 H62 L58 66" fill="#D6D3D1" {...sw} /><path d="M30 84 H70" {...sw} strokeWidth={4} />
  </>),
  spool: (c) => (<>
    <rect x={22} y={12} width={56} height={12} rx={4} fill="#D6A57A" {...sw} /><rect x={22} y={76} width={56} height={12} rx={4} fill="#D6A57A" {...sw} />
    <rect x={30} y={24} width={40} height={52} fill={c} {...sw} />
    {[32, 42, 52, 62].map((y) => <path key={y} d={`M30 ${y} L70 ${y + 8}`} stroke="#fff" strokeWidth={2.5} opacity={0.6} />)}
    <path d="M70 56 C86 60 88 80 72 92" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" />
  </>),
  stethoscope: (c) => (<>
    <path d="M26 12 V40 a18 18 0 0 0 36 0 V12" fill="none" {...sw} strokeWidth={5} />
    <path d="M44 58 V70 a14 14 0 0 0 28 0 V62" fill="none" {...sw} strokeWidth={5} />
    <circle cx={72} cy={54} r={10} fill={c} {...sw} /><circle cx={72} cy={54} r={4} fill="#fff" />
    <circle cx={26} cy={12} r={4} fill={INK} /><circle cx={62} cy={12} r={4} fill={INK} />
  </>),
  ship: (c) => (<>
    <rect x={30} y={30} width={14} height={14} fill={AMBER} {...sw} /><rect x={46} y={30} width={14} height={14} fill={SKY} {...sw} /><rect x={38} y={16} width={14} height={14} fill={ROSE} {...sw} />
    <rect x={62} y={22} width={12} height={22} fill="#fff" {...sw} />
    <path d="M10 46 H90 L78 70 H22 Z" fill={c} {...sw} />
    <path d="M6 80 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke={SKY} strokeWidth={4} strokeLinecap="round" />
  </>),
  sheet: (c) => (<>
    <rect x={14} y={14} width={72} height={72} rx={8} fill="#fff" {...sw} />
    <path d="M14 34 H86" {...sw} /><rect x={15.5} y={15.5} width={69} height={17} rx={6} fill={c} opacity={0.85} />
    <path d="M14 52 H86 M14 70 H86 M38 34 V86 M62 34 V86" fill="none" stroke="#D6D3D1" strokeWidth={2.5} />
  </>),
  cloud: (c) => (<>
    <path d="M28 76 a18 18 0 0 1 -2 -36 a24 24 0 0 1 46 -6 a18 18 0 0 1 4 42 Z" fill={c} {...sw} />
    <path d="M38 58 h24 M38 66 h16" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
  </>),
  window: (c) => (<>
    <path d="M10 70 C10 30 90 30 90 70 Z" fill="#E0F2FE" {...sw} strokeWidth={4} />
    <path d="M42 70 C46 56 58 48 74 46" fill="none" stroke="#78716C" strokeWidth={6} strokeLinecap="round" />
    <path d="M6 72 H94 V82 H6 Z" fill={c} {...sw} />
  </>),
  rearview: (c) => (<>
    <rect x={8} y={30} width={84} height={40} rx={20} fill="#E0F2FE" {...sw} strokeWidth={4} />
    <path d="M44 70 L48 44 H52 L56 70 Z" fill="#78716C" />
    <path d="M50 30 V16" {...sw} strokeWidth={5} /><path d="M20 44 l10 -6" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <rect x={8} y={30} width={84} height={40} rx={20} fill="none" stroke={c} strokeWidth={2} />
  </>),
  play: (c) => (<><rect x={8} y={18} width={84} height={64} rx={12} fill={c} opacity={0.18} /><path d="M42 36 L64 50 L42 64 Z" fill={c} {...sw} /></>),
};

export const Icon: React.FC<{ name: IconName; size?: number; color?: string; style?: React.CSSProperties }> = ({ name, size = 96, color = C.acc, style }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} style={{ display: "inline-block", overflow: "visible", ...style }}>{ICONS[name](color)}</svg>
);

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

/** người bán thân: áo màu, kiểu mặt, phụ kiện (vest + cà vạt, râu, giơ tay vẫy). */
export const Person: React.FC<{ size?: number; shirt?: string; mood?: Mood; look?: Look; tie?: boolean; beard?: boolean; raise?: boolean; walk?: number; style?: React.CSSProperties }> = ({ size = 120, shirt = C.acc, mood = "neutral", look, tie, beard, raise, walk, style }) => {
  const f = useCurrentFrame();
  const h = hashOf(shirt + (tie ? "t" : "") + (beard ? "b" : ""));
  const lk: Look = look ?? (beard || tie ? "short" : LOOK_BY_SHIRT[shirt.toUpperCase()] ?? LOOKS[h % LOOKS.length]);
  const tone = TONE[lk];
  const { hair, hi } = tone;
  const skin = mood === "sick" ? "#E3D5A0" : tone.skin, shade = mood === "sick" ? "#C4B478" : tone.shade;
  const bob = walk !== undefined ? Math.sin(walk * 0.5) * 2 : 0;
  const breath = Math.sin((f + h) / 22) * 0.45;
  const blink = mood !== "blank" && (f + h) % 104 < 5;
  const wave = raise ? Math.sin((f + h) / 7) * 7 : 0;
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
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ display: "inline-block", overflow: "visible", ...style }}>
      <g transform={`translate(0 ${bob}) rotate(${bob * 0.7} 50 100)`}>
        <g transform={`translate(0 ${breath})`}>{backHair}</g>
        {/* cánh tay giơ: tay áo tới khuỷu, cẳng tay và bàn tay vẫy quanh khuỷu */}
        {raise && <>
          <g transform={`rotate(${wave} 95 66)`}>
            <path d="M95 66 L88.6 45" {...lines} stroke={skin} strokeWidth={7.6} />
            <path d="M85.2 39 L83.2 31.6 M87.8 37.6 L87.2 29.4 M90.4 37.8 L91.2 30.4 M84.6 43.6 L80 40" {...lines} stroke={skin} strokeWidth={3} />
            <ellipse cx={87.6} cy={41} rx={5} ry={5.4} fill={skin} />
            <path d="M95 67 L92 57.4" {...lines} strokeLinecap="butt" stroke={shirt} strokeWidth={11.6} />
          </g>
          <path d="M80 84 L95 67" {...lines} stroke={shirt} strokeWidth={13} />
        </>}
        <path d={BODY} fill={shirt} />
        <path d="M24.2 98.6 C23.8 92.6 24.2 88.6 26.4 84.6 M75.8 98.6 C76.2 92.6 75.8 88.6 73.6 84.6" {...lines} stroke="#000" strokeOpacity={0.2} strokeWidth={1.8} />
        <path d="M62 68 C82.5 73.4 90.4 80 91 96 Q91 100 87 100 H78 C80 88 74 76 60 69.6 Z" fill="#000" opacity={0.08} />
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

/** xe nhìn ngang, bánh quay; tuỳ chọn có gương chiếu hậu nổi bật. */
/** lan = quãng đường xe đã đi (px): bánh quay đúng theo đó, xe đứng thì bánh đứng */
export const Car: React.FC<{ w?: number; color?: string; mirror?: boolean; lan?: number }> = ({ w = 360, color = SKY, mirror, lan = 0 }) => {
  const wheel = (cx: number) => (
    <g transform={`rotate(${(lan / (w / 360) / 26) * 57.3} ${cx} 150)`}><circle cx={cx} cy={150} r={26} fill={INK} /><circle cx={cx} cy={150} r={11} fill="#D6D3D1" /><path d={`M${cx - 11} 150 H${cx + 11} M${cx} 139 V161`} stroke={INK} strokeWidth={3} /></g>
  );
  return (
    <svg viewBox="0 0 360 190" width={w} height={(w * 190) / 360} style={{ overflow: "visible" }}>
      <ellipse cx={180} cy={178} rx={150} ry={8} fill="#000" opacity={0.08} />
      <path d="M30 150 V112 Q30 98 46 96 L92 92 L130 54 Q138 46 152 46 H238 Q252 46 262 56 L298 92 L322 98 Q334 102 334 116 V150 Z" fill={color} {...sw} />
      <path d="M140 60 H200 V92 H108 Z" fill="#E0F2FE" {...sw} /><path d="M210 60 H240 Q248 60 254 66 L280 92 H210 Z" fill="#E0F2FE" {...sw} />
      <path d="M46 118 H70 M300 116 H326" stroke="#FDE68A" strokeWidth={8} strokeLinecap="round" />
      {mirror && <g><path d="M118 88 L104 78" {...sw} strokeWidth={4} /><rect x={86} y={66} width={26} height={16} rx={6} fill={C.acc} {...sw} /></g>}
      {wheel(90)}{wheel(270)}
    </svg>
  );
};

/** đồng hồ đo có vùng rung quen màu xanh; kim rung nhẹ hoặc lệch theo `swing`. */
export const Gauge: React.FC<{ w?: number; swing?: number }> = ({ w = 500, swing = 0 }) => {
  const f = useCurrentFrame();
  const rot = Math.sin(f * 0.9) * 3.5 + swing;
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
        <path d={`M ${cx - 9} ${cy} L ${cx} ${cy - 175} L ${cx + 9} ${cy} Z`} fill={C.bad} />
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
        <text x={50} y={62} textAnchor="middle" style={{ font: "800 34px Inter", fill: "#78350F" }}>S</text>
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
          <rect width={100} height={36} rx={6} fill="#44403C" {...sw} />
          {[0, 1, 2, 3].map((j) => <rect key={j} x={10 + j * 9} y={10} width={5} height={16} rx={1.5} fill="#78716C" />)}
          <circle cx={84} cy={18} r={4.5} fill={full && (f % 16 < 8) ? C.bad : i === 0 ? EMERALD : "#A8A29E"} />
        </g>
      ))}
      <rect x={52} y={22} width={24} height={10} rx={2} fill="#1C1917" /><rect x={52} y={22} width={24 * p} height={10} rx={2} fill={full ? C.bad : AMBER} />
    </svg>
  );
};
