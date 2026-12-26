"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MountainIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MountainIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2 20 10 4l5 10 3-5 4 11ZM7 10l3 2 3-2M15 14l-1.5 2.5"/>
      </IconBase>
    );
  },
);

export const Mountain = MountainIcon;
export default MountainIcon;
