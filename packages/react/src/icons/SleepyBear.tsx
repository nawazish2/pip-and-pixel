"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const SleepyBearIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SleepyBearIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 10C0 6 6 1 9 6Q12 5 15 6C18 1 24 6 19 10C24 17 18 21 12 21C6 21 0 17 5 10ZM7 12Q8 14 10 12M14 12Q16 14 17 12M11 16H13L12 17Z"/>
      </IconBase>
    );
  },
);

export const SleepyBear = SleepyBearIcon;
export default SleepyBearIcon;
