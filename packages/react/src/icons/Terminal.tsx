"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const TerminalIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TerminalIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4.5 6.5L10 12L4.5 17.5M12 17.5H19.5"/>
      </IconBase>
    );
  },
);

export const Terminal = TerminalIcon;
export default TerminalIcon;
