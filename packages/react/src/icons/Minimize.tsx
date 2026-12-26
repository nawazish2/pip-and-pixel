"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MinimizeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MinimizeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4.5 14.5H9.5V19.5M19.5 9.5H14.5V4.5M14.5 9.5L20 4M9.5 14.5L4 20"/>
      </IconBase>
    );
  },
);

export const Minimize = MinimizeIcon;
export default MinimizeIcon;
