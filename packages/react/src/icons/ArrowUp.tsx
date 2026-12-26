"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ArrowUpIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ArrowUpIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 19.5V4.5M6 10.5L12 4.5L18 10.5"/>
      </IconBase>
    );
  },
);

export const ArrowUp = ArrowUpIcon;
export default ArrowUpIcon;
