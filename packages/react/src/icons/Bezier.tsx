"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BezierIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BezierIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M10.6 4h2.8q0.6 0 0.6 0.6v2.8q0 0.6 -0.6 0.6h-2.8q-0.6 0 -0.6 -0.6v-2.8q0 -0.6 0.6 -0.6ZM2.6 16h2.8q0.6 0 0.6 0.6v2.8q0 0.6 -0.6 0.6h-2.8q-0.6 0 -0.6 -0.6v-2.8q0 -0.6 0.6 -0.6ZM18.6 16h2.8q0.6 0 0.6 0.6v2.8q0 0.6 -0.6 0.6h-2.8q-0.6 0 -0.6 -0.6v-2.8q0 -0.6 0.6 -0.6ZM4 16Q4 8 10 6M14 6Q20 8 20 16M3 6h7M14 6h7"/>
      </IconBase>
    );
  },
);

export const Bezier = BezierIcon;
export default BezierIcon;
