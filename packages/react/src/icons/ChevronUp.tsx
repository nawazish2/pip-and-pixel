"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ChevronUpIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ChevronUpIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5.5 15L11.5 9.2Q12 8.7 12.5 9.2L18.5 15"/>
      </IconBase>
    );
  },
);

export const ChevronUp = ChevronUpIcon;
export default ChevronUpIcon;
