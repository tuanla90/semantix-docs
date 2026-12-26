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
