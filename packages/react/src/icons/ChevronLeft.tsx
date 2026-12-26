"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ChevronLeftIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ChevronLeftIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M15 5.5L9.2 11.5Q8.7 12 9.2 12.5L15 18.5"/>
      </IconBase>
    );
  },
);

export const ChevronLeft = ChevronLeftIcon;
export default ChevronLeftIcon;
