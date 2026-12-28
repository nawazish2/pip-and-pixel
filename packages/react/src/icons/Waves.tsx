"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const WavesIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function WavesIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2 7Q4 4 7 7T12 7T17 7T22 7M2 12Q4 9 7 12T12 12T17 12T22 12M2 17Q4 14 7 17T12 17T17 17T22 17"/>
      </IconBase>
    );
  },
);

export const Waves = WavesIcon;
export default WavesIcon;
