"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ChevronRightIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ChevronRightIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M9 5.5L14.8 11.5Q15.3 12 14.8 12.5L9 18.5"/>
      </IconBase>
    );
  },
);

export const ChevronRight = ChevronRightIcon;
export default ChevronRightIcon;
