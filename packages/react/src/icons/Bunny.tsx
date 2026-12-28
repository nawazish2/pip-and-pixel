"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BunnyIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BunnyIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M7 10C0 0 10 0 11 9H13C14 0 24 0 17 10C24 15 19 21 12 21C5 21 0 15 7 10ZM9 14V15M15 14V15M11 17H13"/>
      </IconBase>
    );
  },
);

export const Bunny = BunnyIcon;
export default BunnyIcon;
