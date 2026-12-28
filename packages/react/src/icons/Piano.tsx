"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PianoIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PianoIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 4H20Q22 4 22 6V18Q22 20 20 20H4Q2 20 2 18V6Q2 4 4 4ZM7 4V12H10V4M14 4V12H17V4M8.5 12V20M15.5 12V20"/>
      </IconBase>
    );
  },
);

export const Piano = PianoIcon;
export default PianoIcon;
