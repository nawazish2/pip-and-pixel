"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const SwatchesIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SwatchesIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 3H9V18A3 3 0 0 1 3 18ZM9 10L15 4L19 8L9 18M13 14H21V21H6M6 17.5V18"/>
      </IconBase>
    );
  },
);

export const Swatches = SwatchesIcon;
export default SwatchesIcon;
