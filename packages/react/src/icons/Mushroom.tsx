"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MushroomIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MushroomIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 13C0 13 4 3 12 3C20 3 24 13 20 13ZM8 13Q4 22 12 21Q20 22 16 13M10 16V17M14 16V17M8 9H8.5M13 6V6.5M16 10H16.5"/>
      </IconBase>
    );
  },
);

export const Mushroom = MushroomIcon;
export default MushroomIcon;
