"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BreakpointIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BreakpointIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8 3H16L21 8V16L16 21H8L3 16V8ZM10 9v6M14 9v6"/>
      </IconBase>
    );
  },
);

export const Breakpoint = BreakpointIcon;
export default BreakpointIcon;
