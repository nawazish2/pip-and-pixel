"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const SlidersIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SlidersIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 6.5H10M14 6.5H20M4 12H14M18 12H20M4 17.5H8M12 17.5H20"/><circle cx="12" cy="6.5" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="17.5" r="2"/>
      </IconBase>
    );
  },
);

export const Sliders = SlidersIcon;
export default SlidersIcon;
