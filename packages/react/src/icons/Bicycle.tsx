"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BicycleIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BicycleIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M1.5 16a3.5 3.5 0 1 0 7.0 0a3.5 3.5 0 1 0 -7.0 0M15.5 16a3.5 3.5 0 1 0 7.0 0a3.5 3.5 0 1 0 -7.0 0M5 16l3-8 4 8H5M12 16l5-8H8M19 16L16 4h-3M6 5h3"/>
      </IconBase>
    );
  },
);

export const Bicycle = BicycleIcon;
export default BicycleIcon;
