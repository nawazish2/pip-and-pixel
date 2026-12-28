"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ShuffleIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ShuffleIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 6H6C11 6 13 18 18 18H21L18 15M18 21L21 18M3 18H6Q8 18 10 15M14 9Q16 6 18 6H21L18 3M21 6L18 9"/>
      </IconBase>
    );
  },
);

export const Shuffle = ShuffleIcon;
export default ShuffleIcon;
