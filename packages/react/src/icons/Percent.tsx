"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PercentIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PercentIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 20L19 4M3 7A3 3 0 1 0 9 7A3 3 0 1 0 3 7M15 17A3 3 0 1 0 21 17A3 3 0 1 0 15 17"/>
      </IconBase>
    );
  },
);

export const Percent = PercentIcon;
export default PercentIcon;
