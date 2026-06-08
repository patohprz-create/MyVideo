import React from "react";
import { Composition } from "remotion";
import { FreskaVidaCommercial } from "./FreskaVidaCommercial";
import { WIDTH, HEIGHT, FPS, TOTAL_FRAMES } from "./utils/colors";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main commercial - Full 75 seconds */}
      <Composition
        id="FreskaVidaCommercial"
        component={FreskaVidaCommercial}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{}}
      />

      {/* Preview composition - 4K render (pass --scale=2 flag when rendering) */}
      <Composition
        id="FreskaVidaCommercial4K"
        component={FreskaVidaCommercial}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH * 2}
        height={HEIGHT * 2}
        defaultProps={{}}
      />
    </>
  );
};
