"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const EaselIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function EaselIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 5H19V16H5ZM3 16H21M12 2V5M9 16L6 21M15 16L18 21M8 12L11 9L14 12L16 10"/>
      </IconBase>
    );
  },
);

export const Easel = EaselIcon;
export default EaselIcon;
