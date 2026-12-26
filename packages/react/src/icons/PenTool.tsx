"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PenToolIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PenToolIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 3l13 3 3 9-4 4-9-3ZM3 3l6.5 6.5M13 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM15 19l2 2 4-4-2-2"/>
      </IconBase>
    );
  },
);

export const PenTool = PenToolIcon;
export default PenToolIcon;
