"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const IceCreamIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function IceCreamIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 10C4 0 20 0 19 10Q23 14 17 14H7Q1 14 5 10ZM7 14L12 22L17 14M5 10h5"/>
      </IconBase>
    );
  },
);

export const IceCream = IceCreamIcon;
export default IceCreamIcon;
