"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MapIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MapIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 5.5 9 3l6 2.5L21 3v15.5L15 21l-6-2.5L3 21ZM9 3v15.5M15 5.5V21"/>
      </IconBase>
    );
  },
);

export const Map = MapIcon;
export default MapIcon;
