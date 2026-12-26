"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MinusIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MinusIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 12.2L20 11.8"/>
      </IconBase>
    );
  },
);

export const Minus = MinusIcon;
export default MinusIcon;
