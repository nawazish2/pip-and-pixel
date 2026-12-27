"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const SleepyCloudIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SleepyCloudIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M6 19C0 18 1 10 6 10C6 3 17 3 17 10C23 9 24 19 18 19ZM8 13q1 2 2 0M14 13q1 2 2 0M18 3h3l-3 3h3"/>
      </IconBase>
    );
  },
);

export const SleepyCloud = SleepyCloudIcon;
export default SleepyCloudIcon;
