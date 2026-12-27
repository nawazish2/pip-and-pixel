"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const GlassesIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function GlassesIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M14 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M10 13q2-2 4 0M2 14l2-8h2M22 14l-2-8h-2"/>
      </IconBase>
    );
  },
);

export const Glasses = GlassesIcon;
export default GlassesIcon;
