"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ChevronDownIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ChevronDownIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5.5 9L11.5 14.8Q12 15.3 12.5 14.8L18.5 9"/>
      </IconBase>
    );
  },
);

export const ChevronDown = ChevronDownIcon;
export default ChevronDownIcon;
