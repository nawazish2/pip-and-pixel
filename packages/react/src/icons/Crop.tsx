"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CropIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CropIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M7 2L6 18L22 17M2 7L18 6L17 22"/>
      </IconBase>
    );
  },
);

export const Crop = CropIcon;
export default CropIcon;
