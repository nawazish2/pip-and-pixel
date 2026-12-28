"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CassetteIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CassetteIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 4H19Q22 4 22 7V17Q22 20 19 20H5Q2 20 2 17V7Q2 4 5 4ZM6 20L8 16H16L18 20M8 8H16A2.5 2.5 0 0 1 16 13H8A2.5 2.5 0 0 1 8 8ZM9 10.5H9.2M15 10.5H15.2"/>
      </IconBase>
    );
  },
);

export const Cassette = CassetteIcon;
export default CassetteIcon;
