"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const DrumIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function DrumIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 11C3 7 21 7 21 11C21 15 3 15 3 11ZM3 11V18C3 22 21 22 21 18V11M5 3L11 9M19 3L15 7M6 19L9 14L12 20L15 14L18 19"/>
      </IconBase>
    );
  },
);

export const Drum = DrumIcon;
export default DrumIcon;
