import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { Scene1Aerial } from "./scenes/Scene1Aerial";
import { Scene2Presentation } from "./scenes/Scene2Presentation";
import { Scene3Products } from "./scenes/Scene3Products";
import { Scene4ProductClose } from "./scenes/Scene4ProductClose";
import { Scene5Testimonials } from "./scenes/Scene5Testimonials";
import { Scene6Mission } from "./scenes/Scene6Mission";
import { SceneFinal } from "./scenes/SceneFinal";
import { FPS } from "./utils/colors";

// Scene timing (at 30fps)
const SCENES = [
  { name: "Scene1Aerial",       from: 0,    durationSec: 8   }, // 0-8s
  { name: "Scene2Presentation", from: 240,  durationSec: 10  }, // 8-18s
  { name: "Scene3Products",     from: 540,  durationSec: 17  }, // 18-35s
  { name: "Scene4ProductClose", from: 1050, durationSec: 10  }, // 35-45s
  { name: "Scene5Testimonials", from: 1350, durationSec: 10  }, // 45-55s
  { name: "Scene6Mission",      from: 1650, durationSec: 10  }, // 55-65s
  { name: "SceneFinal",         from: 1950, durationSec: 10  }, // 65-75s
];

export const FreskaVidaCommercial: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Scene 1: Aerial Beach - 0 to 8s */}
      <Sequence from={0} durationInFrames={260}>
        <Scene1Aerial />
      </Sequence>

      {/* Scene 2: Presentation - 8 to 18s */}
      <Sequence from={240} durationInFrames={320}>
        <Scene2Presentation />
      </Sequence>

      {/* Scene 3: Slow-motion fruits + checklist - 18 to 35s */}
      <Sequence from={540} durationInFrames={530}>
        <Scene3Products />
      </Sequence>

      {/* Scene 4: Product close-ups + prices - 35 to 45s */}
      <Sequence from={1050} durationInFrames={320}>
        <Scene4ProductClose />
      </Sequence>

      {/* Scene 5: Testimonials - 45 to 55s */}
      <Sequence from={1350} durationInFrames={320}>
        <Scene5Testimonials />
      </Sequence>

      {/* Scene 6: Mission + values - 55 to 65s */}
      <Sequence from={1650} durationInFrames={320}>
        <Scene6Mission />
      </Sequence>

      {/* Scene Final: Logo + social + CTA - 65 to 75s */}
      <Sequence from={1950} durationInFrames={300}>
        <SceneFinal />
      </Sequence>
    </AbsoluteFill>
  );
};
