"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const RadioIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RadioIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 8L18 2M5 8H19Q22 8 22 11V18Q22 21 19 21H5Q2 21 2 18V11Q2 8 5 8ZM5.5 14.5A3 3 0 1 0 11.5 14.5A3 3 0 1 0 5.5 14.5M15 13H19M15 17H17"/>
      </IconBase>
    );
  },
);

export const Radio = RadioIcon;
export default RadioIcon;
