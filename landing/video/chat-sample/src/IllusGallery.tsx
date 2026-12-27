import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "./kit";
import { Icon, Person, Baby, Car } from "./illus";
import { Gio, It, May, Quan, Xu } from "./vat";
import { AoKhoac, Cay, QuanGap, TruXang, XeTai } from "./hinh";

/** Bảng xem nhanh bộ minh hoạ (dev): npx remotion still src/index.ts IllusGallery out.png --frame=40 */
const NAMES = ["target", "mask", "key", "lock", "wrench", "brain", "toolbox", "handMirror", "doc", "clock", "laptop", "db", "ear", "cup", "receipt", "heart", "hand", "box", "tools", "stopwatch", "money", "monitor", "spool", "stethoscope", "ship", "sheet", "cloud", "window", "rearview", "play", "clap", "phoneLive", "odometer", "lipstick", "serum", "scissors"] as const;
export const IllusGallery: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, padding: 30, font: `500 16px ${FONT}` }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
      {NAMES.map((n) => <div key={n} style={{ width: 150, textAlign: "center" }}><Icon name={n} size={140} /><div>{n}</div></div>)}
    </div>
    <div style={{ display: "flex", gap: 24, marginTop: 16, alignItems: "flex-end" }}><Car w={330} /><XeTai size={330} /><TruXang size={170} /><Cay h={210} /><Cay h={240} loai={1} /><Cay h={170} loai={2} /><AoKhoac size={220} /><QuanGap w={260} /></div>
  </AbsoluteFill>
);

/** Bảng nhân vật (dev): 6 ngoại hình × 5 sắc mặt + vest, râu, giơ tay, đặt cạnh icon để so phong cách. */
const LOOKS = ["bob", "short", "long", "glasses", "bun", "curly"] as const;
const SHIRTS = ["#0EA5E9", "#F59E0B", "#10B981", C.acc, "#F43F5E", "#A8A29E"];
const MOODS = ["neutral", "happy", "worried", "blank", "sick"] as const;
export const PeopleGallery: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, padding: "30px 60px" }}>
    {[0, 1, 2].map((r) => (
      <div key={r} style={{ display: "flex", gap: 26, marginBottom: 22 }}>
        {LOOKS.map((l, i) => <Person key={l} size={260} look={l} shirt={SHIRTS[i]} mood={r === 0 ? "neutral" : MOODS[(i + r) % 5]} raise={r === 1 ? [0, 0.2, 0.4, 0.6, 0.8, 1][i] : r === 2} />)}
      </div>
    ))}
    <div style={{ display: "flex", gap: 30, alignItems: "flex-end" }}>
      <Person size={170} tie shirt="#334155" mood="happy" /><Person size={170} tie /><Person size={170} beard shirt="#0EA5E9" mood="happy" /><Baby size={170} /><Icon name="laptop" size={130} /><Icon name="doc" size={110} /><Person size={90} shirt="#0EA5E9" /><Person size={80} shirt="#10B981" mood="happy" />
    </div>
  </AbsoluteFill>
);

/** Đồ vật nằm trong các bài (dev): robot, giỏ, hàng hoá, đồng xu, cửa hàng. */
export const DoGallery: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, padding: 40 }}>
    <div style={{ display: "flex", gap: 30, alignItems: "flex-end" }}><May size={330} /><May size={330} mood="sad" /><May size={330} mood="blank" big /><Quan size={420} /><Quan size={420} c="#0EA5E9" moi /></div>
    <div style={{ display: "flex", gap: 40, marginTop: 50, alignItems: "flex-end" }}>{(["bim", "sua", "kem", "tay", "tui", "mi"] as const).map((k) => <It key={k} k={k} size={170} />)}<Gio size={400} /><Xu size={150} /><Xu size={150} ngua={false} /></div>
  </AbsoluteFill>
);
