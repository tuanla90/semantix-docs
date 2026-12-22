import React from "react";
import { Composition } from "remotion";
import { ChatSample, TOTAL } from "./Scenes";
import { ChatSampleV2, TOTAL_V2 } from "./ScenesV2";

export const Root: React.FC = () => (
  <>
    <Composition id="ChatSample" component={ChatSample} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="ChatSampleV2" component={ChatSampleV2} durationInFrames={TOTAL_V2} fps={30} width={1920} height={1080} />
  </>
);
