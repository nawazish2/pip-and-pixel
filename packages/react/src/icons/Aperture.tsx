"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ApertureIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ApertureIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM5 5.6 10 15.5M14 2.8 8 11.5M20.6 8.5H10M19 18.4 14 8.5M10 21.2l6-8.7M3.4 15.5H14"/>
      </IconBase>
    );
  },
);

export const Aperture = ApertureIcon;
export default ApertureIcon;
