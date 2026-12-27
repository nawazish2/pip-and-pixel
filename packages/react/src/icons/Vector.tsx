"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const VectorIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function VectorIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M17 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M13 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M2 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M8 5.5L17 7.5M18.5 10L16 17M13 18L6 16M4.5 13L5.5 7"/>
      </IconBase>
    );
  },
);

export const Vector = VectorIcon;
export default VectorIcon;
