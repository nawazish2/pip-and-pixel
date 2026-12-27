"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const FrameIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FrameIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8 3L6 21M18 3L16 21M3 8L21 7M3 17L21 16"/>
      </IconBase>
    );
  },
);

export const Frame = FrameIcon;
export default FrameIcon;
