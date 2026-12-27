"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ScissorsIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ScissorsIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M3 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M8 8L21 20M8 16L21 4"/>
      </IconBase>
    );
  },
);

export const Scissors = ScissorsIcon;
export default ScissorsIcon;
