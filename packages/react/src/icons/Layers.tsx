"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const LayersIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function LayersIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2.5 8 12 3l9.5 5-9.5 5ZM3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>
      </IconBase>
    );
  },
);

export const Layers = LayersIcon;
export default LayersIcon;
