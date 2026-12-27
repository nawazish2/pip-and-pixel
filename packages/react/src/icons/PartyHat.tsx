"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PartyHatIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PartyHatIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 19L10 5Q11 3 12 5L20 18Q14 22 4 19ZM7 13l7-4M5 17l11-5M18 4l2-2M20 8h2M4 7L2 5"/>
      </IconBase>
    );
  },
);

export const PartyHat = PartyHatIcon;
export default PartyHatIcon;
