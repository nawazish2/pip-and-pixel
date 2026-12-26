"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CheckCircleIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CheckCircleIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <circle cx="12" cy="12" r="9"/><path d="M8.5 12.2L10.8 14.5L15.8 9.2"/>
      </IconBase>
    );
  },
);

export const CheckCircle = CheckCircleIcon;
export default CheckCircleIcon;
