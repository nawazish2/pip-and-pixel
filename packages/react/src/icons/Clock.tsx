"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ClockIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ClockIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6.5V12l4 2.5"/>
      </IconBase>
    );
  },
);

export const Clock = ClockIcon;
export default ClockIcon;
