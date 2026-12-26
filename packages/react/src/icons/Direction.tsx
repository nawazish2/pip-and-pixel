"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const DirectionIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function DirectionIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 10 21 3l-7 18-3-8Z"/>
      </IconBase>
    );
  },
);

export const Direction = DirectionIcon;
export default DirectionIcon;
