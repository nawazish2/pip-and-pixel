"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const FogIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FogIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 13.8A4 4 0 0 1 6 6A6 6 0 0 1 17.5 7A3.5 3.5 0 1 1 18 14M8 13H15M3 17H14M18 17H21M7 21H18"/>
      </IconBase>
    );
  },
);

export const Fog = FogIcon;
export default FogIcon;
