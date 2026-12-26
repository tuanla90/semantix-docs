import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "./kit";
import { Icon, Person, Baby, RearMirror, Windshield, Car, Gauge, Coin, BrickWall, Server } from "./illus";

/** Bảng xem nhanh bộ minh hoạ (dev): npx remotion still src/index.ts IllusGallery out.png --frame=40 */
const NAMES = ["target", "mask", "key", "lock", "wrench", "brain", "toolbox", "handMirror", "doc", "clock", "laptop", "db", "ear", "cup", "receipt", "heart", "hand", "box", "tools", "stopwatch", "money", "monitor", "spool", "stethoscope", "ship", "sheet", "cloud", "window", "rearview", "play"] as const;
export const IllusGallery: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, padding: 30, font: `500 16px ${FONT}` }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
      {NAMES.map((n) => <div key={n} style={{ width: 110, textAlign: "center" }}><Icon name={n} size={90} /><div>{n}</div></div>)}
    </div>
    <div style={{ display: "flex", gap: 20, marginTop: 20, alignItems: "flex-end" }}>
      <Person size={130} /><Person size={130} mood="blank" shirt="#A8A29E" /><Person size={130} mood="sick" shirt={C.bad} /><Person size={130} tie shirt="#334155" mood="happy" /><Person size={130} beard mood="happy" shirt="#0EA5E9" /><Person size={130} raise mood="worried" shirt="#F59E0B" />
      <Baby size={140} /><Car w={300} mirror /><Coin at={0} /><BrickWall at={0} /><Server at={0} size={150} />
    </div>
    <div style={{ display: "flex", gap: 20, marginTop: 20 }}><RearMirror w={520} /><Windshield w={520} /><Gauge w={420} /></div>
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
        {LOOKS.map((l, i) => <Person key={l} size={260} look={l} shirt={SHIRTS[i]} mood={r === 0 ? "neutral" : MOODS[(i + r) % 5]} raise={r === 2 && i % 2 === 0} />)}
      </div>
    ))}
    <div style={{ display: "flex", gap: 30, alignItems: "flex-end" }}>
      <Person size={170} tie shirt="#334155" mood="happy" /><Person size={170} tie /><Person size={170} beard shirt="#0EA5E9" mood="happy" /><Baby size={170} /><Icon name="laptop" size={130} /><Icon name="doc" size={110} /><Person size={90} shirt="#0EA5E9" /><Person size={80} shirt="#10B981" mood="happy" />
    </div>
  </AbsoluteFill>
);
