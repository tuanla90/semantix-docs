import React from "react";
import { C } from "./kit";

/* HÌNH DÙNG CHUNG, bản vẽ lại: không viền đen, tạo khối bằng ba tông (sáng ở trên bên trái, tối ở dưới bên phải), màu theo chất liệu thật
   (giấy, gỗ, thép, vải). Khung 100x100. `c` là màu nhấn; không truyền thì dùng màu riêng của từng vật. */
const DEN = "#292524", THEP = "#94A3B8", SANG = "#CBD5E1", DA = "#F3CFB3", DA2 = "#DDA683";
/** lớp tối / lớp sáng phủ lên màu gốc */
const T = (d: string, o = 0.16) => <path d={d} fill="#1C1008" opacity={o} />;
const S = (d: string, o = 0.35) => <path d={d} fill="#fff" opacity={o} />;
const N = (d: string, c: string, w = 3, o = 1) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
const Dat = ({ y = 92, r = 34, x = 50 }: { y?: number; r?: number; x?: number }) => <ellipse cx={x} cy={y} rx={r} ry={3.4} fill="#1C1008" opacity={0.12} />;

export const MAU_RIENG: Record<string, string> = { target: "#EF4444", key: "#F59E0B", lock: "#F59E0B", wrench: THEP, brain: "#F472B6", toolbox: "#DC2626", doc: "#7C3ACA", receipt: "#7C3ACA", heart: "#F43F5E", box: "#D9A066", tools: "#DC2626", money: "#16A34A", sheet: "#16A34A", cloud: "#7DD3FC", ship: "#1D4ED8", cup: "#7C3ACA", spool: "#7C3ACA", play: "#EF4444", stethoscope: "#0EA5E9", clap: "#F59E0B", hand: "#F59E0B", ear: "#7C3ACA" };

export const ICONS = {
  target: (c: string) => <>
    {N("M34 78 L24 94 M64 78 L74 94", "#92400E", 6)}
    <circle cx={49} cy={51} r={40} fill={c} /><circle cx={49} cy={51} r={31} fill="#fff" /><circle cx={49} cy={51} r={22} fill={c} /><circle cx={49} cy={51} r={13} fill="#fff" /><circle cx={49} cy={51} r={6} fill={c} />
    {T("M49 11 A40 40 0 0 1 49 91 A46 46 0 0 0 49 11Z", 0.14)}
    {N("M50 52 L82 19", "#1C1008", 4, 0.18)}{N("M49 50 L81 17", "#78350F", 3.6)}<path d="M78 20 L80 8 L91 3 L90 12 L98 12 L91 22Z" fill="#F59E0B" />{T("M78 20 L90 12 L98 12 L91 22Z", 0.18)}
  </>,
  mask: (c: string) => <>
    <path d="M12 22 Q50 34 88 22 Q92 56 74 76 Q50 98 26 76 Q8 56 12 22Z" fill={c} />{T("M50 28 Q70 28 88 22 Q92 56 74 76 Q62 87 50 89Z", 0.13)}{S("M18 28 Q34 32 46 32 Q24 38 22 56 Q17 42 18 28Z", 0.25)}
    <path d="M24 44 Q34 36 44 48 Q34 54 24 44Z M56 48 Q66 36 76 44 Q66 54 56 48Z" fill={DEN} /><path d="M34 74 Q50 56 66 74 Q50 66 34 74Z" fill={DEN} />
  </>,
  key: (c: string) => <>
    <path d="M30 28 a22 22 0 1 0 0.1 0Z M30 41 a9 9 0 1 1 -0.1 0Z" fillRule="evenodd" fill={c} /><path d="M49 44 H92 a4 4 0 0 1 4 4 V52 a4 4 0 0 1 -4 4 H49Z" fill={c} /><path d="M68 55 h8 v13 h-8Z M82 55 h8 v17 h-8Z" fill={c} />
    {T("M50 51 H96 V52 a4 4 0 0 1 -4 4 H50Z M68 62 h8 v6 h-8Z M82 65 h8 v7 h-8Z M9 54 A22 22 0 0 0 51 54 A24 18 0 0 1 9 54Z", 0.2)}{N("M14 44 A17 17 0 0 1 28 33 M54 47.5 H88", "#fff", 2.6, 0.55)}
  </>,
  lock: (c: string) => <>
    <Dat y={93} r={34} />{N("M31 48 V31 a19 19 0 0 1 38 0 V48", THEP, 9)}{N("M29 46 V31 a21 21 0 0 1 12 -18.6", "#fff", 2.4, 0.6)}
    <rect x={18} y={43} width={64} height={49} rx={9} fill={c} />{T("M18 74 H82 V83 a9 9 0 0 1 -9 9 H27 a9 9 0 0 1 -9 -9Z", 0.16)}{S("M24 48 H76 a3 3 0 0 1 0 5 H24 a3 3 0 0 1 0 -5Z", 0.35)}
    <path d="M50 58 a7 7 0 0 1 3.6 13 L56 81 H44 L46.4 71 A7 7 0 0 1 50 58Z" fill={DEN} />
  </>,
  wrench: (c: string) => <>
    <path d="M66 10 a20 20 0 0 0 -22 27 L13 68 a10 10 0 0 0 15 15 L59 52 a20 20 0 0 0 27 -22 L74 42 L60 38 L55 23Z" fill={c} />{T("M28 83 L59 52 a20 20 0 0 0 27 -22 L83 33 Q74 50 57 45 L21 81 Q25 85 28 83Z", 0.2)}{N("M19 69 L49 39", "#fff", 3, 0.5)}<circle cx={21} cy={75} r={4} fill={DEN} opacity={0.55} />
  </>,
  brain: (c: string) => <>
    <path d="M49 16 C36 7 21 14 21 29 C10 33 9 49 17 56 C12 69 25 81 37 77 C42 85 49 84 49 84Z" fill={c} /><path d="M51 16 C64 7 79 14 79 29 C90 33 91 49 83 56 C88 69 75 81 63 77 C58 85 51 84 51 84Z" fill={c} />
    {T("M51 16 C64 7 79 14 79 29 C90 33 91 49 83 56 C88 69 75 81 63 77 C58 85 51 84 51 84Z", 0.12)}{T("M17 56 C12 69 25 81 37 77 C42 85 49 84 49 84 V74 C38 78 26 70 25 60 Q20 60 17 56Z M83 56 C88 69 75 81 63 77 C58 85 51 84 51 84 V74 C62 78 74 70 75 60 Q80 60 83 56Z", 0.12)}
    {N("M22 32 Q32 30 34 40 M16 50 Q26 44 34 52 T48 50 M30 66 Q34 58 44 62 M40 18 Q36 26 46 30 M78 32 Q68 30 66 40 M84 50 Q74 44 66 52 T52 50 M70 66 Q66 58 56 62 M60 18 Q64 26 54 30", "#831843", 2.6, 0.42)}{N("M26 25 Q29 18 36 18 M62 17 Q69 16 72 22", "#fff", 3, 0.5)}
  </>,
  toolbox: (c: string) => <>
    <Dat r={42} />{N("M36 32 V24 a6 6 0 0 1 6 -6 H58 a6 6 0 0 1 6 6 V32", "#57534E", 7)}
    <path d="M10 40 a10 10 0 0 1 10 -10 H80 a10 10 0 0 1 10 10 V52 H10Z" fill={c} /><rect x={10} y={52} width={80} height={38} rx={5} fill={c} />{T("M10 52 H90 V85 a5 5 0 0 1 -5 5 H15 a5 5 0 0 1 -5 -5Z", 0.2)}{S("M18 34 H80 a3 3 0 0 1 0 4.6 H18 a3 3 0 0 1 0 -4.6Z", 0.4)}{T("M10 51 H90 V54 H10Z", 0.3)}
    <rect x={24} y={45} width={12} height={17} rx={3} fill={SANG} /><rect x={64} y={45} width={12} height={17} rx={3} fill={SANG} />{T("M24 56 h12 v3 a3 3 0 0 1 -3 3 h-6 a3 3 0 0 1 -3 -3Z M64 56 h12 v3 a3 3 0 0 1 -3 3 h-6 a3 3 0 0 1 -3 -3Z", 0.28)}
  </>,
  handMirror: (c: string) => <>
    <path d="M44 62 H56 L58 92 a8 6 0 0 1 -16 0Z" fill={c} />{T("M50 62 H56 L58 92 a8 6 0 0 1 -8 6Z", 0.2)}
    <ellipse cx={50} cy={37} rx={31} ry={34} fill={c} />{T("M50 3 A31 34 0 0 1 50 71 A36 40 0 0 0 50 3Z", 0.18)}<ellipse cx={50} cy={37} rx={23.5} ry={26.5} fill="#BAE6FD" /><path d="M50 63.5 A23.5 26.5 0 0 0 73.5 37 Q66 56 32 54 Q40 63 50 63.5Z" fill="#7DD3FC" />{S("M34 40 L54 13 L62 16 L38 50Z M43 55 L68 24 L70 29 L48 58Z", 0.6)}
  </>,
  doc: (c: string) => <>
    <path d="M23 13 H64 L83 32 V93 H23Z" fill="#1C1008" opacity={0.12} /><path d="M20 12 a4 4 0 0 1 4 -4 H61 L80 27 V86 a4 4 0 0 1 -4 4 H24 a4 4 0 0 1 -4 -4Z" fill="#fff" /><path d="M20 12 a4 4 0 0 1 4 -4 H61 L80 27 V86 a4 4 0 0 1 -4 4 H24 a4 4 0 0 1 -4 -4Z" fill="none" stroke="#D6D3D1" strokeWidth={1.6} />
    <path d="M61 8 V23 a4 4 0 0 0 4 4 H80Z" fill="#D6D3D1" />{T("M61 27 H80 L80 38Z", 0.08)}{N("M30 24 H48", c, 6)}{N("M30 42 H70 M30 53 H70 M30 64 H70 M30 75 H54", "#C7C2BD", 4)}
  </>,
  clock: (c: string) => <>
    <circle cx={50} cy={50} r={44} fill={c} />{T("M50 6 A44 44 0 0 1 50 94 A52 52 0 0 0 50 6Z", 0.18)}<circle cx={50} cy={50} r={35.5} fill="#fff" /><path d="M50 14.5 A35.5 35.5 0 0 0 14.5 50 A35.5 35.5 0 0 0 16 60 A35.5 35.5 0 0 1 84 40 A35.5 35.5 0 0 0 50 14.5Z" fill="#1C1008" opacity={0.08} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, r = i % 3 ? 29 : 27; return <line key={i} x1={50 + Math.sin(a) * r} y1={50 - Math.cos(a) * r} x2={50 + Math.sin(a) * 31} y2={50 - Math.cos(a) * 31} stroke={i % 3 ? "#A8A29E" : DEN} strokeWidth={i % 3 ? 2.4 : 3.6} strokeLinecap="round" />; })}
    {N("M50 50 L63 35", DEN, 5.4)}{N("M50 50 V25", DEN, 3.6)}{N("M46 57 L58 38", "#EF4444", 1.8)}<circle cx={50} cy={50} r={4.4} fill={DEN} />{N("M20 30 A36 36 0 0 1 32 17", "#fff", 3, 0.6)}
  </>,
  laptop: (c: string) => <>
    <Dat y={86} r={46} /><rect x={15} y={14} width={70} height={54} rx={6} fill="#3F3A37" /><rect x={20} y={19} width={60} height={43} rx={2.5} fill="#F8FAFC" />
    <rect x={27} y={43} width={8} height={14} rx={1.5} fill={c} opacity={0.45} /><rect x={39} y={35} width={8} height={22} rx={1.5} fill={c} opacity={0.65} /><rect x={51} y={39} width={8} height={18} rx={1.5} fill={c} opacity={0.65} /><rect x={63} y={26} width={8} height={31} rx={1.5} fill={c} />{S("M20 19 H52 L30 62 H20Z", 0.35)}
    <path d="M4 72 Q4 68 8 68 H92 Q96 68 96 72 L91 81 Q89 84 85 84 H15 Q11 84 9 81Z" fill={SANG} />{T("M6 76 H94 L91 81 Q89 84 85 84 H15 Q11 84 9 81Z", 0.2)}<path d="M40 68 H60 Q59 73 55 73 H45 Q41 73 40 68Z" fill={THEP} />
  </>,
  db: (c: string) => <>
    <Dat y={93} r={36} />{[66, 42, 18].map((y) => <g key={y}><path d={`M16 ${y} V${y + 17} C16 ${y + 29} 84 ${y + 29} 84 ${y + 17} V${y}Z`} fill={c} />{T(`M56 ${y + 9} Q76 ${y + 7} 84 ${y} V${y + 17} C84 ${y + 23} 71 ${y + 26} 56 ${y + 26}Z`, 0.18)}<ellipse cx={50} cy={y} rx={34} ry={9} fill={c} /><ellipse cx={50} cy={y} rx={34} ry={9} fill="#fff" opacity={y === 18 ? 0.45 : 0.2} /><circle cx={27} cy={y + 15} r={2.6} fill="#A7F3D0" />{N(`M35 ${y + 17} H46`, "#fff", 2.6, 0.55)}</g>)}
  </>,
  ear: (c: string) => <>
    <path d="M63 90 C50 96 39 86 41 73 C43 63 30 58 30 40 C30 20 44 8 60 8 C78 8 88 24 85 42 C83 59 72 62 72 74 C72 84 68 88 63 90Z" fill={DA} /><path d="M46 44 C42 26 56 18 66 24 C76 30 74 44 66 50 C60 54 62 62 58 68 C55 72 49 70 50 63 C51 56 57 55 56 48 C55 42 50 44 46 44Z" fill={DA2} />{N("M39 40 C38 24 48 16 60 16 C72 16 79 27 77 40", DA2, 3, 0.7)}{T("M63 90 C68 88 72 84 72 74 C72 62 83 59 85 42 Q86 34 83 27 C84 48 70 54 67 68 C65 80 60 88 48 91 Q55 94 63 90Z", 0.1)}
    {N("M21 32 q-7 10 0 20 M11 25 q-11 17 0 34", c, 4)}
  </>,
  cup: (c: string) => <>
    <ellipse cx={46} cy={90} rx={42} ry={6} fill="#E7E5E4" /><ellipse cx={46} cy={88.6} rx={42} ry={5} fill="#F5F5F4" />{N("M34 20 q-5 -6 0 -11 t0 -9 M50 20 q-5 -6 0 -11 t0 -9", "#A8A29E", 3, 0.6)}{N("M72 42 h6 a11 11 0 0 1 0 22 h-9", c, 7)}{N("M70 64 h8 a11 11 0 0 0 10 -7", "#1C1008", 7, 0.16)}
    <path d="M16 32 H76 L71 78 a9 9 0 0 1 -9 8 H30 a9 9 0 0 1 -9 -8Z" fill={c} />{T("M56 32 H76 L71 78 a9 9 0 0 1 -9 8 H48 Q58 62 56 32Z", 0.17)}{S("M23 40 H30 L33 74 a3 3 0 0 1 -6 0Z", 0.32)}<ellipse cx={46} cy={32} rx={30} ry={6.4} fill="#F5F5F4" /><ellipse cx={46} cy={32.6} rx={26} ry={4.6} fill="#6B3E1D" /><ellipse cx={40} cy={31.8} rx={10} ry={1.6} fill="#B7835A" />
  </>,
  receipt: (c: string) => <>
    <path d="M24 10 H82 V96 l-7 -5 -7 5 -8 -5 -7 5 -7 -5 -7 5 -8 -5 -7 5Z" fill="#1C1008" opacity={0.12} /><path d="M20 6 H79 V93 l-7.4 -5 -7.3 5 -7.4 -5 -7.4 5 -7.4 -5 -7.3 5 -7.4 -5 -7.4 5Z" fill="#fff" stroke="#E7E5E4" strokeWidth={1.4} strokeLinejoin="round" />
    <rect x={20} y={6} width={59} height={14} fill={c} />{N("M29 13 H52", "#fff", 4)}{N("M29 31 H52 M29 41 H47 M29 51 H54", "#C7C2BD", 4)}{N("M64 31 H70 M62 41 H70 M65 51 H70", "#A8A29E", 4)}{N("M28 60 H71", "#D6D3D1", 1.8)}{N("M29 70 H42", DEN, 5)}{N("M56 70 H70", c, 6)}{T("M20 80 H79 V93 l-7.4 -5 -7.3 5 -7.4 -5 -7.4 5 -7.4 -5 -7.3 5 -7.4 -5 -7.4 5Z", 0.05)}
  </>,
  clap: (c: string) => <>
    {N("M20 8 l5 10 M36 2 v11 M52 8 l-5 10", c, 4.4)}
    <path d="M28 40 L45 25 a5.4 5.4 0 0 1 7.6 7.6 L44 41 L60 27 a5.4 5.4 0 0 1 7.6 7.6 L56 45 L66 37 a5.4 5.4 0 0 1 7.4 7.6 L58 61 C48 73 33 75 25 66 C17 58 17 48 28 40Z" fill={DA2} />
    <path d="M42 53 L61 35 a5.4 5.4 0 0 1 7.8 7.4 L58 53 L74 40 a5.4 5.4 0 0 1 7.6 7.8 L66 62 L77 54 a5.4 5.4 0 0 1 6.6 8.6 L65 79 C55 91 39 93 31 85 C23 76 25 64 42 53Z" fill={DA} />{N("M56 55 L66 45 M64 63 L76 52 M68 71 L80 61", DA2, 2.4)}{T("M31 85 C39 93 55 91 65 79 L83 63 Q84 60 82 57 C68 72 58 84 40 82 Q33 81 28 76 Q28 81 31 85Z", 0.1)}
  </>,
  phoneLive: (c: string) => <>
    <Dat y={96} r={26} /><rect x={24} y={3} width={52} height={92} rx={11} fill="#292524" /><rect x={28} y={8} width={44} height={82} rx={7} fill="#FCE7F3" />
    <path d="M37 46 C35 28 65 28 63 46 L65 62 C62 67 38 67 35 62Z" fill="#4A2F27" /><path d="M30 90 C30 72 40 67 50 67 C60 67 70 72 70 90Z" fill={c} />{T("M56 67.6 C64 70 70 76 70 90 H58 Q61 78 56 67.6Z", 0.15)}<path d="M46.4 56 H53.6 V67 Q50 71 46.4 67Z" fill="#E8B596" /><path d="M40 44 C40 34 60 34 60 44 V47 C60 55 55 59 50 59 C45 59 40 55 40 47Z" fill="#F8D5BC" /><path d="M39.6 46 C39 34 45 32 50 32 C56 32 61 35 60.4 46 C59 41 57 38.6 55 37 C51 40.6 44.6 42 41 42.4Z" fill="#4A2F27" />
    {N("M44 48 q1.8 -2.4 3.6 0 M52.4 48 q1.8 -2.4 3.6 0", DEN, 1.3)}<path d="M47 52.4 H53 Q52.4 55.6 50 55.6 Q47.6 55.6 47 52.4Z" fill="#8F3F37" /><rect x={32} y={14} width={19} height={9} rx={3} fill="#EF4444" /><text x={41.5} y={21} textAnchor="middle" style={{ font: "800 6.4px Inter, sans-serif", fill: "#fff" }}>LIVE</text>
    <path d="M65 34 c-5 -4 -5 -8 -2 -8 q2 0 2 2 q0 -2 2 -2 c3 0 3 4 -2 8Z M61 46 c-3.6 -3 -3.6 -6 -1.4 -6 q1.4 0 1.4 1.6 q0 -1.6 1.4 -1.6 c2.2 0 2.2 3 -1.4 6Z" fill="#F43F5E" />{S("M28 15 a7 7 0 0 1 7 -7 H44 L28 40Z", 0.35)}
  </>,
  odometer: (c: string) => <>
    <rect x={3} y={27} width={94} height={46} rx={11} fill="#57534E" /><rect x={6} y={30} width={88} height={40} rx={8} fill="#1C1917" />
    {["0", "4", "8", "2", "7"].map((d, i) => <g key={i}><rect x={11 + i * 16} y={35} width={14} height={30} rx={2.6} fill={i === 4 ? c : "#F5F5F4"} /><rect x={11 + i * 16} y={35} width={14} height={8} rx={2.6} fill="#1C1008" opacity={0.22} /><rect x={11 + i * 16} y={57} width={14} height={8} rx={2.6} fill="#1C1008" opacity={0.22} /><text x={18 + i * 16} y={56.4} textAnchor="middle" style={{ font: "800 18px Inter, sans-serif", fill: i === 4 ? "#fff" : DEN }}>{d}</text></g>)}
  </>,
  lipstick: (c: string) => <>
    <Dat y={95} r={24} /><path d="M38 38 V21 Q38 17 42 14 L57 5 Q62 3 62 9 V38Z" fill={c} />{T("M52 8 L57 5 Q62 3 62 9 V38 H54Z", 0.2)}{S("M42 20 Q42 18 45 16 V38 H42Z", 0.4)}<rect x={33} y={37} width={34} height={15} rx={2.4} fill="#E2B04A" />{T("M56 37 H67 V52 H56Z", 0.22)}{S("M37 37 H42 V52 H37Z", 0.5)}<rect x={28} y={51} width={44} height={43} rx={5} fill="#3F3A37" />{T("M58 51 H67 a5 5 0 0 1 5 5 V89 a5 5 0 0 1 -5 5 H58Z", 0.35)}{S("M34 56 H38 V89 H34Z", 0.25)}
  </>,
  serum: (c: string) => <>
    <Dat y={95} r={24} /><path d="M42 12 Q42 1 50 1 Q58 1 58 12 V22 H42Z" fill="#3F3A37" />{S("M45 10 Q45 5 48 4 V20 H45Z", 0.3)}<rect x={39} y={20} width={22} height={9} rx={2} fill="#E2B04A" />{T("M54 20 H61 V29 H54Z", 0.2)}
    <path d="M28 42 Q28 29 42 29 H58 Q72 29 72 42 V86 Q72 94 64 94 H36 Q28 94 28 86Z" fill={c} opacity={0.9} />{T("M60 29 Q72 30 72 42 V86 Q72 94 64 94 H58 Q64 60 60 29Z", 0.17)}{S("M33 42 Q33 37 37 35 V88 Q33 87 33 83Z", 0.5)}<rect x={40} y={50} width={26} height={28} rx={3} fill="#fff" />{N("M46 58 H60", c, 3.4)}{N("M46 65 H60 M46 71 H55", "#C7C2BD", 2.8)}
  </>,
  scissors: (c: string) => <>
    <path d="M56 56 L20 6 Q14 12 18 20 L46 60Z" fill={THEP} /><path d="M44 56 L80 6 Q86 12 82 20 L54 60Z" fill={SANG} />{S("M46 54 L80 8 L81.4 11 L49 56Z", 0.7)}{T("M54 60 L82 20 Q84 16 83.4 12 L50 57Z", 0.12)}
    <path d="M36 54 a17 17 0 1 0 12 12 L54 58 L48 52 Z M32 62 a9 9 0 1 1 -0.1 0Z" fillRule="evenodd" fill={c} /><path d="M64 54 a17 17 0 1 1 -12 12 L46 58 L52 52 Z M68 62 a9 9 0 1 0 0.1 0Z" fillRule="evenodd" fill={c} />{T("M64 54 a17 17 0 1 1 -12 12 L46 58 L52 52 Z M68 62 a9 9 0 1 0 0.1 0Z", 0)}<circle cx={50} cy={54} r={3.6} fill={DEN} />
  </>,
  heart: (c: string) => <><path d="M50 90 C18 67 7 49 10 33 C13 17 28 10 40 15 C47 18 50 25 50 25 C50 25 53 18 60 15 C72 10 87 17 90 33 C93 49 82 67 50 90Z" fill={c} />{T("M50 90 C82 67 93 49 90 33 Q88 23 81 18 C86 44 66 68 38 81 Q44 86 50 90Z", 0.16)}<ellipse cx={27} cy={32} rx={9} ry={6} fill="#fff" opacity={0.55} transform="rotate(-38 27 32)" /></>,
  hand: (c: string) => <>
    {N("M9 20 l7 5 M7 35 h8 M21 7 l4 7", c, 4)}<path d="M28 58 V25 a6.4 6.4 0 0 1 12.8 0 V17 a6.4 6.4 0 0 1 12.8 0 V21 a6.4 6.4 0 0 1 12.8 0 V33 a6.4 6.4 0 0 1 12.6 0 V62 C79 82 67 93 52 93 C40 93 33 86 26 76 L13 59 a6.6 6.6 0 0 1 10 -8.4Z" fill={DA} />{N("M40.8 25 V48 M53.6 21 V48 M66.4 33 V50", DA2, 2.4)}{N("M36 66 Q48 58 64 66 M42 76 Q50 70 58 74", DA2, 2.4, 0.8)}{T("M79 40 V62 C79 82 67 93 52 93 Q44 93 38 89 C58 90 71 78 72 60 V40Z", 0.09)}
  </>,
  box: (c: string) => <>
    <Dat y={91} r={40} /><path d="M50 8 L90 25 L50 43 L10 25Z" fill={c} />{S("M50 8 L90 25 L50 43 L10 25Z", 0.28)}<path d="M10 25 L50 43 V91 L10 72Z" fill={c} /><path d="M90 25 L50 43 V91 L90 72Z" fill={c} />{T("M90 25 L50 43 V91 L90 72Z", 0.24)}{T("M10 25 L50 43 V91 L10 72Z", 0.07)}
    <path d="M25 18.6 L65 36 L73 32.6 L33 15.2Z" fill="#fff" opacity={0.55} /><path d="M65 36 L73 32.6 V49 L65 52.6Z" fill="#fff" opacity={0.4} /><path d="M17 50 L34 58 V71 L17 63Z" fill="#fff" opacity={0.75} />{N("M20.6 56 L30 60.4 M20.6 61 L27 64", "#A8A29E", 1.8)}
  </>,
  tools: (c: string) => <>
    <path d="M58 40 L66 48 L25 91 a6.4 6.4 0 0 1 -9 -9Z" fill="#B45309" />{T("M62 44 L66 48 L25 91 a6.4 6.4 0 0 1 -6 1Z", 0.22)}<path d="M46 24 Q58 8 74 10 L70 18 L90 38 L80 48 L60 30 Q52 26 46 24Z" fill={THEP} />{S("M50 23 Q60 13 70 13 L67 18 L72 23 L68 27Q58 24 50 23Z", 0.45)}{T("M90 38 L80 48 L60 30 L65 26Z", 0.18)}
    <path d="M8 6 L16 4 L48 40 L42 46Z" fill={SANG} /><path d="M46 50 L56 40 L92 76 a7.4 7.4 0 0 1 -11 11Z" fill={c} />{T("M51 55 L46 50 L81 87 a7.4 7.4 0 0 0 11 -3 Q87 86 83 82Z", 0.2)}{N("M59 49 L83 73", "#fff", 3, 0.5)}
  </>,
  stopwatch: (c: string) => <>
    <rect x={41} y={2} width={18} height={9} rx={3} fill="#57534E" /><rect x={45} y={10} width={10} height={9} fill={THEP} />{N("M78 26 l7 -7", "#57534E", 8)}<circle cx={50} cy={56} r={39} fill={THEP} />{S("M50 17 A39 39 0 0 0 11 56 A39 39 0 0 0 13 68 A40 40 0 0 1 60 18.4 Q55 17 50 17Z", 0.45)}{T("M50 95 A39 39 0 0 0 89 56 Q89 50 87 44 A44 44 0 0 1 36 92.4 Q43 95 50 95Z", 0.18)}
    <circle cx={50} cy={56} r={31} fill="#fff" /><path d="M50 56 V25 A31 31 0 0 1 78 42Z" fill={c} opacity={0.85} />{[0, 1, 2, 3].map((i) => <path key={i} d="M50 28 V33" stroke={DEN} strokeWidth={3} strokeLinecap="round" transform={`rotate(${i * 90} 50 56)`} />)}{N("M50 56 L71 44", DEN, 4)}<circle cx={50} cy={56} r={4.4} fill={DEN} />
  </>,
  money: (c: string) => <>
    <Dat y={86} r={44} />{[[8, 0.26], [4, 0.13], [0, 0]].map(([d, o]) => <g key={d} transform={`translate(${d * 0.5 - 2} ${d * 1.2 - 4})`}><rect x={8} y={27} width={84} height={46} rx={5} fill={c} />{T("M13 27 H87 a5 5 0 0 1 5 5 V68 a5 5 0 0 1 -5 5 H13 a5 5 0 0 1 -5 -5 V32 a5 5 0 0 1 5 -5Z", o)}</g>)}
    <g transform="translate(-2 -4)"><rect x={13} y={32} width={74} height={36} rx={3} fill="none" stroke="#fff" strokeWidth={2} opacity={0.6} /><circle cx={50} cy={50} r={13.4} fill="#F0FDF4" /><text x={50} y={57} textAnchor="middle" style={{ font: "800 20px Inter, sans-serif" }} fill={c}>đ</text><circle cx={23} cy={50} r={4} fill="#fff" opacity={0.6} /><circle cx={77} cy={50} r={4} fill="#fff" opacity={0.6} />{S("M13 27 H46 L28 73 H13 a5 5 0 0 1 -5 -5 V32 a5 5 0 0 1 5 -5Z", 0.12)}</g>
  </>,
  monitor: (c: string) => <>
    <Dat y={93} r={30} /><path d="M42 66 H58 L61 88 H39Z" fill={THEP} />{T("M42 66 H58 L59 74 H41Z", 0.28)}<rect x={28} y={86} width={44} height={6} rx={3} fill={SANG} /><rect x={6} y={8} width={88} height={60} rx={6} fill="#3F3A37" /><rect x={11} y={13} width={78} height={49} rx={2.6} fill="#F8FAFC" />
    <rect x={17} y={19} width={24} height={14} rx={2.4} fill={c} /><rect x={45} y={19} width={18} height={14} rx={2.4} fill={c} opacity={0.35} /><rect x={67} y={19} width={16} height={14} rx={2.4} fill={c} opacity={0.2} />{N("M18 54 L31 46 L44 50 L58 40 L70 44 L82 37", c, 3.4)}{S("M11 13 H50 L24 62 H11Z", 0.22)}
  </>,
  spool: (c: string) => <>
    <Dat y={94} r={32} /><rect x={30} y={20} width={40} height={60} fill={c} />{T("M57 20 H70 V80 H57Z", 0.22)}{S("M35 20 H41 V80 H35Z", 0.28)}{N("M30 28 L70 33 M30 37 L70 42 M30 46 L70 51 M30 55 L70 60 M30 64 L70 69", "#1C1008", 1.8, 0.22)}
    {[9, 78].map((y) => <g key={y}><rect x={20} y={y} width={60} height={14} rx={5} fill="#D9A066" />{T(`M20 ${y + 8} H80 V${y + 9} a5 5 0 0 1 -5 5 H25 a5 5 0 0 1 -5 -5Z`, 0.2)}{N(`M26 ${y + 4} H72`, "#fff", 2.2, 0.5)}</g>)}{N("M70 58 C88 62 90 82 74 97", c, 3)}
  </>,
  stethoscope: (c: string) => <>
    {N("M26 14 V40 a19 19 0 0 0 38 0 V14 M45 59 V70 a15 15 0 0 0 30 0 V62", c, 7)}{N("M24 16 V38 M43 62 V70 a16 16 0 0 0 4 10", "#fff", 2, 0.5)}{N("M26 14 q0 -7 7 -7 M64 14 q0 -7 -7 -7", THEP, 6)}<circle cx={75} cy={52} r={13} fill={THEP} /><circle cx={75} cy={51} r={9} fill={SANG} />{S("M67 50 a8 8 0 0 1 9 -7 Q70 45 69 53Z", 0.8)}
  </>,
  ship: (c: string) => <>
    {[[22, 32, "#F59E0B"], [38, 32, "#0EA5E9"], [54, 32, "#10B981"], [30, 18, "#F43F5E"], [46, 18, "#F59E0B"]].map(([x, y, m], i) => <g key={i}><rect x={x as number} y={y as number} width={15} height={14} rx={1} fill={m as string} />{T(`M${(x as number) + 3} ${(y as number) + 2} v10 M0 0Z M${(x as number) + 10} ${y} h5 v14 h-5Z`, 0.16)}{N(`M${(x as number) + 4} ${(y as number) + 3} v8 M${(x as number) + 7.5} ${(y as number) + 3} v8 M${(x as number) + 11} ${(y as number) + 3} v8`, "#fff", 1.2, 0.5)}</g>)}
    <path d="M71 14 H88 V46 H71Z" fill="#F8FAFC" />{T("M81 14 H88 V46 H81Z", 0.1)}<rect x={73} y={19} width={12} height={5} rx={1} fill="#334155" /><rect x={76} y={5} width={7} height={9} fill="#EF4444" /><path d="M4 46 H97 L86 74 Q84 78 79 78 H21 Q16 78 14 74Z" fill={c} /><path d="M10 62 H91 L86 74 Q84 78 79 78 H21 Q16 78 14 74Z" fill="#B91C1C" />{S("M4 46 H97 L95.6 50 H5.6Z", 0.4)}
    <path d="M0 80 q8 -7 16.6 0 t16.6 0 t16.6 0 t16.6 0 t16.6 0 t17 0 V94 H0Z" fill="#38BDF8" />{N("M2 88 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0", "#fff", 2, 0.5)}
  </>,
  sheet: (c: string) => <>
    <rect x={14} y={13} width={76} height={78} rx={7} fill="#1C1008" opacity={0.12} /><rect x={10} y={9} width={78} height={78} rx={7} fill="#fff" /><path d="M10 16 a7 7 0 0 1 7 -7 H81 a7 7 0 0 1 7 7 V27 H10Z" fill={c} />{N("M17 18 H33", "#fff", 4)}<path d="M10 27 H22 V80 L10 80Z" fill="#F0F0EE" /><rect x={42} y={43} width={23} height={14} fill={c} opacity={0.18} /><path d="M10 42.5 H88 M10 57.5 H88 M10 72.5 H88 M22 27 V87 M42 27 V87 M65 27 V87" stroke="#D6D3D1" strokeWidth={1.8} />{N("M47 35 H58 M70 35 H81 M27 35 H36 M27 50 H36 M27 65 H36 M70 50 H78 M47 65 H56 M70 65 H81", "#C7C2BD", 3)}<rect x={42} y={43} width={23} height={14} fill="none" stroke={c} strokeWidth={3} />{N("M47 50 H59", c, 3.4)}<rect x={10} y={9} width={78} height={78} rx={7} fill="none" stroke="#D6D3D1" strokeWidth={1.6} />
  </>,
  cloud: (c: string) => <><path d="M27 80 a20 20 0 0 1 -3 -39.6 a27 27 0 0 1 51 -7.4 a21 21 0 0 1 2 47Z" fill={c} />{T("M27 80 a20 20 0 0 1 -18 -15 Q22 72 44 68 T94 54 a21 21 0 0 1 -17 26Z", 0.12)}{S("M30 41 a21 21 0 0 1 32 -17 Q46 24 38 42 Q34 40 30 41Z", 0.55)}</>,
  window: (c: string) => <><path d="M8 70 C8 24 92 24 92 70Z" fill="#44403C" /><path d="M15 70 C17 32 83 32 85 70Z" fill="#BAE6FD" />{S("M24 66 C26 50 36 42 46 40 L34 68Z", 0.6)}{N("M44 70 C48 56 60 49 74 47", "#292524", 5)}<rect x={3} y={68} width={94} height={17} rx={6} fill={c} />{T("M3 77 H97 V79 a6 6 0 0 1 -6 6 H9 a6 6 0 0 1 -6 -6Z", 0.2)}</>,
  rearview: (c: string) => <>{N("M50 32 V10", "#57534E", 7)}<rect x={3} y={26} width={94} height={48} rx={24} fill={c} />{T("M3 52 H97 A24 24 0 0 1 73 74 H27 A24 24 0 0 1 3 52Z", 0.2)}<rect x={10} y={32} width={80} height={36} rx={18} fill="#BAE6FD" /><path d="M12 56 H88 A18 18 0 0 1 72 68 H28 A18 18 0 0 1 12 56Z" fill="#86EFAC" /><path d="M40 68 L48 54 H52 L60 68Z" fill="#78716C" />{S("M20 50 A18 18 0 0 1 34 36 L46 36 L26 60Z", 0.45)}</>,
  play: (c: string) => <><rect x={8} y={20} width={88} height={64} rx={14} fill="#1C1008" opacity={0.12} /><rect x={5} y={16} width={90} height={64} rx={14} fill={c} />{T("M5 58 H95 V66 a14 14 0 0 1 -14 14 H19 a14 14 0 0 1 -14 -14Z", 0.14)}{S("M19 20 H81 a10 10 0 0 1 9 6 H10 a10 10 0 0 1 9 -6Z", 0.25)}<path d="M41 34 Q41 31 44 32.6 L65 45.6 Q68 48 65 50.4 L44 63.4 Q41 65 41 62Z" fill="#fff" /></>,
};
export type IconName = keyof typeof ICONS;
export const Icon: React.FC<{ name: IconName; size?: number; color?: string; style?: React.CSSProperties }> = ({ name, size = 96, color, style }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} style={{ display: "inline-block", overflow: "visible", ...style }}>{ICONS[name](color ?? MAU_RIENG[name] ?? C.acc)}</svg>
);

/* ---------------- xe cộ, cây cối, quần áo ---------------- */
/** bánh xe: quay theo độ, có vành và nan */
const Banh: React.FC<{ x: number; y: number; r: number; do: number }> = ({ x, y, r, do: d }) => <g><circle cx={x} cy={y} r={r} fill="#26211F" /><circle cx={x} cy={y} r={r * 0.86} fill="none" stroke="#4A4440" strokeWidth={r * 0.07} /><g transform={`rotate(${d} ${x} ${y})`}><circle cx={x} cy={y} r={r * 0.6} fill="#CBD5E1" /><circle cx={x} cy={y} r={r * 0.5} fill="#94A3B8" />{[0, 72, 144, 216, 288].map((a) => <path key={a} d={`M${x} ${y} V${y - r * 0.54}`} stroke="#E2E8F0" strokeWidth={r * 0.17} transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r={r * 0.17} fill="#475569" /></g></g>;
/** xe con nhìn ngang (đầu xe bên phải). lan = quãng đường đã đi tính bằng px màn hình: bánh quay đúng theo đó */
export const Car: React.FC<{ w?: number; color?: string; mirror?: boolean; lan?: number }> = ({ w = 360, color = "#0EA5E9", mirror, lan = 0 }) => {
  const d = (lan / (w / 360) / 28) * 57.3;
  return (
    <svg viewBox="0 0 360 190" width={w} height={(w * 190) / 360} style={{ overflow: "visible", display: "block" }}>
      <ellipse cx={180} cy={177} rx={162} ry={8} fill="#1C1008" opacity={0.16} />
      <path d="M22 146 Q14 120 26 104 Q34 95 62 91 L94 87 Q118 48 140 44 Q178 37 220 43 Q246 48 276 86 Q318 92 334 106 Q346 118 342 146 Q341 154 332 154 H30 Q23 154 22 146Z" fill={color} />
      <path d="M20 128 H343 Q344 137 342 146 Q341 154 332 154 H30 Q23 154 22 146 Q19 137 20 128Z" fill="#1C1008" opacity={0.2} /><path d="M28 104 Q36 96 62 92.6 L94 89 H276 Q316 94 330 104 Q300 98 180 98 Q70 98 28 104Z" fill="#fff" opacity={0.35} />
      <path d="M108 86 Q126 54 144 51 Q160 48.4 178 48 V86Z" fill="#DFF3FE" /><path d="M187 48 Q206 48 219 51 Q236 55 260 86 H187Z" fill="#DFF3FE" /><path d="M126 86 L150 50.6 Q156 49.6 163 49 L139 86Z M204 86 L222 52 Q227 53.4 231 56 L215 86Z" fill="#fff" opacity={0.75} /><path d="M178 48 H187 V86 H178Z" fill="#1C1008" opacity={0.5} />
      <path d="M182 90 V146 M104 90 Q98 116 112 146 M262 90 Q270 112 262 128" fill="none" stroke="#1C1008" strokeWidth={2} opacity={0.25} /><rect x={158} y={102} width={18} height={5} rx={2.5} fill="#1C1008" opacity={0.4} /><rect x={196} y={102} width={18} height={5} rx={2.5} fill="#1C1008" opacity={0.4} />
      <path d="M322 101 Q338 107 341 118 L326 116 Q320 108 322 101Z" fill="#FEF3C7" /><path d="M20 112 Q22 104 30 101 L36 114 L20 119Z" fill="#EF4444" /><rect x={326} y={136} width={22} height={11} rx={5} fill="#57534E" /><rect x={12} y={136} width={22} height={11} rx={5} fill="#57534E" />
      {mirror && <g><path d="M112 86 L102 78" stroke="#44403C" strokeWidth={6} strokeLinecap="round" /><rect x={82} y={62} width={30} height={19} rx={8} fill={C.acc} /><rect x={86} y={66} width={16} height={11} rx={4} fill="#DFF3FE" /></g>}
      {[92, 270].map((x) => <g key={x}><path d={`M${x - 36} 154 a36 36 0 0 1 72 0Z`} fill="#1C1008" opacity={0.55} /><Banh x={x} y={149} r={28} do={d} /></g>)}
    </svg>
  );
};
/** xe tải giao hàng, đầu xe bên phải */
export const XeTai: React.FC<{ size?: number; lan?: number; c?: string }> = ({ size = 330, lan = 0, c = "#F59E0B" }) => {
  const d = (lan / (size / 330) / 27) * 57.3, nhun = Math.sin(lan / 23) * 1.2;
  return (
    <svg width={size} height={size * 0.52} viewBox="0 0 330 172" style={{ display: "block", overflow: "visible" }}>
      <ellipse cx={166} cy={166} rx={156} ry={7} fill="#1C1008" opacity={0.16} /><rect x={14} y={126} width={300} height={13} rx={4} fill="#44403C" />
      <g transform={`translate(0 ${nhun})`}><rect x={8} y={8} width={208} height={121} rx={9} fill="#FBFAF8" /><path d="M8 92 H216 V120 a9 9 0 0 1 -9 9 H17 a9 9 0 0 1 -9 -9Z" fill={c} /><path d="M176 8 H207 a9 9 0 0 1 9 9 V120 a9 9 0 0 1 -9 9 H176Z" fill="#1C1008" opacity={0.09} /><rect x={8} y={8} width={208} height={121} rx={9} fill="none" stroke="#D6D3D1" strokeWidth={2.5} /><path d="M42 12 V88 M76 12 V88 M144 12 V88 M178 12 V88" stroke="#E7E5E4" strokeWidth={3} />
        <g transform="translate(82 22) scale(.56)">{ICONS.box("#D9A066")}</g>
        <path d="M222 40 H266 Q274 40 279 47 L302 82 Q318 86 318 100 V129 H222Z" fill={c} /><path d="M222 104 H318 V129 H222Z" fill="#1C1008" opacity={0.18} /><path d="M234 51 H262 Q267 51 270 56 L286 82 H234Z" fill="#DFF3FE" /><path d="M240 82 L254 51 H262 L247 82Z" fill="#fff" opacity={0.8} /><path d="M228 88 H290" stroke="#1C1008" strokeWidth={2} opacity={0.25} /><rect x={236} y={94} width={16} height={5} rx={2.5} fill="#1C1008" opacity={0.4} /><path d="M306 92 H316 Q318 96 318 104 H306Z" fill="#FEF3C7" /><rect x={304} y={118} width={20} height={11} rx={5} fill="#57534E" /></g>
      {[66, 266].map((x) => <g key={x}><path d={`M${x - 34} 139 a34 34 0 0 1 68 0Z`} fill="#1C1008" opacity={0.6} /><Banh x={x} y={140} r={27} do={d} /></g>)}
    </svg>
  );
};
/** trụ bơm xăng */
export const TruXang: React.FC<{ size?: number }> = ({ size = 260 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 200 240" style={{ display: "block", overflow: "visible" }}>
    <ellipse cx={92} cy={236} rx={92} ry={7} fill="#1C1008" opacity={0.14} /><rect x={10} y={218} width={152} height={20} rx={5} fill="#A8A29E" /><rect x={10} y={218} width={152} height={7} rx={3.5} fill="#D6D3D1" />
    <path d="M139 104 H150 Q164 104 164 120 V176 Q164 192 176 192 Q189 192 189 176 V104" fill="none" stroke="#26211F" strokeWidth={8} strokeLinecap="round" />
    <rect x={28} y={14} width={114} height={206} rx={14} fill="#DC2626" /><path d="M112 14 H128 a14 14 0 0 1 14 14 V206 a14 14 0 0 1 -14 14 H112Z" fill="#1C1008" opacity={0.18} /><rect x={36} y={24} width={7} height={186} rx={3.5} fill="#fff" opacity={0.35} />
    <path d="M22 26 a12 12 0 0 1 12 -12 H136 a12 12 0 0 1 12 12 V40 H22Z" fill="#FEF2F2" /><text x={85} y={35} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={20} fill="#B91C1C">XĂNG</text>
    <rect x={48} y={52} width={74} height={48} rx={6} fill="#26211F" /><text x={85} y={74} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={19} fill="#FDE68A">00.0</text><path d="M58 87 H112" stroke="#A8A29E" strokeWidth={5} strokeLinecap="round" />
    <path d="M85 122 Q108 150 108 166 a23 23 0 0 1 -46 0 Q62 150 85 122Z" fill="#FDE68A" /><path d="M85 189 a23 23 0 0 0 23 -23 Q108 158 102 147 Q104 172 78 187.6 Q81 189 85 189Z" fill="#D97706" opacity={0.6} />
    <path d="M180 70 L196 82 Q200 86 197 92 L192 106 H178 V84 L166 76 Q160 71 164 66 Q168 62 174 66Z" fill="#44403C" /><path d="M164 68 L148 60" stroke="#94A3B8" strokeWidth={7} strokeLinecap="round" />
  </svg>
);
/** cây dọc đường: loai 0 tán tròn · 1 cây cao · 2 bụi thấp; h = chiều cao px, gốc nằm ở đáy khung */
export const Cay: React.FC<{ h: number; loai?: number; gio?: number }> = ({ h, loai = 0, gio = 0 }) => {
  const TAN: [number, number, number][][] = [
    [[60, 62, 34], [30, 72, 25], [92, 70, 26], [44, 40, 27], [78, 38, 28], [61, 24, 22]],
    [[60, 92, 27], [44, 74, 23], [77, 72, 24], [60, 52, 27], [48, 34, 18], [71, 32, 18], [60, 16, 15]],
    [[60, 110, 32], [28, 122, 24], [93, 120, 26], [47, 98, 22], [77, 98, 23]]];
  const g = TAN[loai], than = loai === 2 ? null : <><path d={`M54 156 Q56 ${loai ? 122 : 108} 55 88 H66 Q65 ${loai ? 122 : 108} 69 156 Q61 159 54 156Z`} fill="#8A5A34" /><path d="M61 157 Q60 120 61 88 H66 Q65 114 69 156 Q65 158 61 157Z" fill="#5F3B1F" opacity={0.6} />{loai === 0 && <path d="M58 112 L40 92 M63 106 L82 88" stroke="#8A5A34" strokeWidth={6} strokeLinecap="round" />}</>;
  return (
    <svg width={h * 0.75} height={h} viewBox="0 0 120 160" style={{ display: "block", overflow: "visible" }}>
      <ellipse cx={62} cy={156} rx={loai === 2 ? 52 : 36} ry={4.5} fill="#1C1008" opacity={0.13} />{than}
      <g transform={`rotate(${gio} 60 150)`}><g fill="#2F8F5B">{g.map(([x, y, r], i) => <circle key={i} cx={x + 3} cy={y + 5} r={r} />)}</g><g fill="#45AD72">{g.map(([x, y, r], i) => <circle key={i} cx={x - 1} cy={y - 1} r={r * 0.9} />)}</g><g fill="#7CCB97">{g.map(([x, y, r], i) => <circle key={i} cx={x - r * 0.26} cy={y - r * 0.32} r={r * 0.5} />)}</g><g fill="#B4E3C0" opacity={0.8}>{g.map(([x, y, r], i) => <circle key={i} cx={x - r * 0.4} cy={y - r * 0.5} r={r * 0.17} />)}</g></g>
    </svg>
  );
};
/** quần gấp nhìn từ trước: cạp quần có đỉa, cúc và túi chéo, bên dưới là hai lớp ống gập. Khung 260x92, mặt trước cao 66 */
export const QuanGap: React.FC<{ w?: number; c?: string }> = ({ w: W = 260, c = "#CBA66C" }) => (
  <svg width={W} height={(W * 92) / 260} viewBox="0 0 260 92" style={{ display: "block", overflow: "visible" }}>
    <path d="M24 30 Q34 10 60 9 Q130 3 200 9 Q226 10 236 30Z" fill={c} /><path d="M24 30 Q34 10 60 9 Q130 3 200 9 Q226 10 236 30Z" fill="#1C1008" opacity={0.26} />
    <path d="M10 62 Q0 64 1 76 Q2 91 18 91 H242 Q258 91 259 76 Q260 64 250 62Z" fill={c} /><path d="M10 62 Q0 64 1 76 Q2 91 18 91 H242 Q258 91 259 76 Q260 64 250 62Z" fill="#1C1008" opacity={0.17} /><path d="M12 76 Q130 82 248 76" fill="none" stroke="#1C1008" strokeWidth={2} opacity={0.22} />
    <path d="M12 26 Q130 18 248 26 Q256 27 256 36 Q256 60 246 67 Q130 75 14 67 Q4 60 4 36 Q4 27 12 26Z" fill={c} /><path d="M4 42 Q130 34 256 42 Q255 60 246 67 Q130 75 14 67 Q5 60 4 42Z" fill="#fff" opacity={0.13} />
    <path d="M12 26 Q130 18 248 26 Q256 27 256 36 L256 41 Q130 33 4 41 V36 Q4 27 12 26Z" fill="#1C1008" opacity={0.12} /><path d="M5 43 Q130 35 255 43" fill="none" stroke="#fff" strokeWidth={1.8} opacity={0.6} strokeDasharray="5 4" />
    {[34, 82, 178, 226].map((x) => <g key={x}><rect x={x - 5} y={Math.abs(x - 130) > 60 ? 21 : 19.4} width={10} height={25} rx={2.6} fill={c} /><rect x={x - 5} y={Math.abs(x - 130) > 60 ? 21 : 19.4} width={10} height={25} rx={2.6} fill="#1C1008" opacity={0.3} /></g>)}
    <circle cx={130} cy={29.6} r={6} fill="#6B4A22" /><circle cx={128.6} cy={28} r={2} fill="#fff" opacity={0.65} /><path d="M131 40 Q135 58 124 71" fill="none" stroke="#1C1008" strokeWidth={2.2} opacity={0.32} /><path d="M52 43 L24 64 M208 43 L236 64" fill="none" stroke="#1C1008" strokeWidth={2.6} opacity={0.34} strokeLinecap="round" />
  </svg>
);
/** quần dài vắt lên đỉnh, hai ống buông hai bên. Khung 200x170 */
export const QuanVat: React.FC<{ w?: number; c?: string }> = ({ w: W = 200, c = "#CBA66C" }) => (
  <svg width={W} height={W * 0.85} viewBox="0 0 200 170" style={{ display: "block", overflow: "visible" }}>
    <path d="M66 6 Q100 -2 134 6 L142 34 Q164 86 190 146 Q192 152 186 154 L154 164 Q148 165 146 160 L100 66 L54 160 Q52 165 46 164 L14 154 Q8 152 10 146 Q36 86 58 34Z" fill={c} />
    <path d="M100 66 L108 40 L142 34 Q164 86 190 146 Q192 152 186 154 L154 164 Q148 165 146 160Z" fill="#1C1008" opacity={0.15} /><path d="M66 6 Q100 -2 134 6 L138 20 Q100 12 62 20Z" fill="#1C1008" opacity={0.16} /><path d="M61 22 Q100 14 139 22" fill="none" stroke="#fff" strokeWidth={1.8} opacity={0.6} strokeDasharray="5 4" />
    {[74, 126].map((x) => <rect key={x} x={x - 3.6} y={1} width={7.2} height={21} rx={2} fill="#1C1008" opacity={0.3} />)}<circle cx={100} cy={9} r={4.6} fill="#6B4A22" /><path d="M100 17 Q104 42 100 66 M64 24 L52 48 M136 24 L148 48" fill="none" stroke="#1C1008" strokeWidth={2.4} opacity={0.34} strokeLinecap="round" /><path d="M56 60 L26 146 M144 60 L174 146" fill="none" stroke="#fff" strokeWidth={3} opacity={0.3} strokeLinecap="round" /><path d="M12 144 L52 156 M188 144 L148 156" stroke="#1C1008" strokeWidth={2} opacity={0.3} />
  </svg>
);
/** áo khoác phao treo móc: chần bông, khoá kéo, túi. Khung 100x100, móc ở (50,0) */
export const AoKhoac: React.FC<{ size?: number; c?: string; ma?: boolean }> = ({ size = 150, c = "#1D4ED8", ma }) => ma ? (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>
    <path d="M50 15 V7 Q50 0 56 2" fill="none" stroke="#57534E" strokeWidth={3} strokeLinecap="round" /><path d="M32 20 L50 12 L68 20" fill="none" stroke="#B0855A" strokeWidth={4} strokeLinecap="round" />
    <path d="M34 15 Q18 20 14 32 L3 64 Q2 70 8 72 L15 74 Q20 74 21 69 L27 50 L25 90 Q25 96 31 96 H69 Q75 96 75 90 L73 50 L79 69 Q80 74 85 74 L92 72 Q98 70 97 64 L86 32 Q82 20 66 15 Q60 27 50 27 Q40 27 34 15Z" fill="#E3DFDB" fillOpacity={0.75} stroke="#78716C" strokeWidth={2.4} strokeDasharray="6 4.5" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
) : (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>
    <path d="M50 15 V7 Q50 0 56 2" fill="none" stroke="#78716C" strokeWidth={3} strokeLinecap="round" /><path d="M34 20 L50 12 L66 20" fill="none" stroke="#B0855A" strokeWidth={4} strokeLinecap="round" />
    <path d="M32 18 Q18 22 14 32 L3 64 Q2 70 8 72 L15 74 Q20 74 21 69 L29 44Z" fill={c} /><path d="M68 18 Q82 22 86 32 L97 64 Q98 70 92 72 L85 74 Q80 74 79 69 L71 44Z" fill={c} /><path d="M68 18 Q82 22 86 32 L97 64 Q98 70 92 72 L85 74 Q80 74 79 69 L71 44Z" fill="#0B1026" opacity={0.24} /><path d="M15 74 Q20 74 21 69 L29 44 L26 36 L12 73Z" fill="#0B1026" opacity={0.2} />
    <path d="M34 16 Q28 20 27 34 L25 90 Q25 96 31 96 H69 Q75 96 75 90 L73 34 Q72 20 66 16 Q50 26 34 16Z" fill={c} /><path d="M50 22 Q60 21 66 16 Q72 20 73 34 L75 90 Q75 96 69 96 H50Z" fill="#0B1026" opacity={0.16} />
    <path d="M27 40 Q38 45 50 41 Q62 45 73 40 M26.4 54 Q38 59 50 55 Q62 59 73.6 54 M26 68 Q38 73 50 69 Q62 73 74 68 M25.4 82 Q38 87 50 83 Q62 87 74.6 82 M10 46 Q17 50 25 48 M6 58 Q13 63 21 61 M90 46 Q83 50 75 48 M94 58 Q87 63 79 61" fill="none" stroke="#0B1026" strokeWidth={1.8} opacity={0.35} strokeLinecap="round" /><path d="M30 33 Q36 36 44 34 M29 48 Q36 51 44 49 M29 62 Q36 65 44 63 M28 76 Q36 79 44 77 M14 38 Q17 40 22 39" fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.35} strokeLinecap="round" />
    <path d="M34 16 Q36 10 41 11 Q50 17 59 11 Q64 10 66 16 Q60 27 50 27 Q40 27 34 16Z" fill={c} /><path d="M34 16 Q36 10 41 11 Q50 17 59 11 Q64 10 66 16 Q60 27 50 27 Q40 27 34 16Z" fill="#0B1026" opacity={0.35} /><path d="M50 27 V96" stroke="#CBD5E1" strokeWidth={2.4} strokeDasharray="2.6 1.6" /><rect x={48} y={30} width={4} height={7} rx={1.6} fill="#F8FAFC" />
    <path d="M31 74 L42 70 M69 74 L58 70" stroke="#0B1026" strokeWidth={3} opacity={0.45} strokeLinecap="round" />
  </svg>
);
/** dãy đồi xa, vẽ nhạt; di = độ lùi (đồi xa lùi chậm hơn đường) */
export const Doi: React.FC<{ top: number; di?: number }> = ({ top, di = 0 }) => <svg width={2040} height={230} viewBox="0 0 2040 230" style={{ position: "absolute", left: -60, top, overflow: "hidden" }}>{([["#E3F1E7", 900, 0.05, 130, 0], ["#D0E8D7", 640, 0.1, 78, 260]] as const).map(([c, r, v, cao, l], k) => <path key={k} transform={`translate(${-(((di * v + l) % r) + r) % r} 0)`} d={`M-20 230 ${Array.from({ length: Math.ceil(2040 / r) + 2 }, (_, i) => `L${i * r} 230 Q${i * r + r * 0.28} ${230 - cao * 2} ${i * r + r * 0.56} ${230 - cao * 0.3} T${(i + 1) * r} 230`).join(" ")} Z`} fill={c} />)}</svg>;
