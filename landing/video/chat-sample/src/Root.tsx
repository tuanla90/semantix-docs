import React from "react";
import { Composition } from "remotion";
import { ChatSample, TOTAL } from "./Scenes";

export const Root: React.FC = () => (
  <Composition id="ChatSample" component={ChatSample} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
);
