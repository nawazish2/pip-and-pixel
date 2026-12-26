"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const EyeOffIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function EyeOffIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3.5 3.5L20.5 20.5M9.9 9.9A2.8 2.8 0 0 0 14.1 14.1M6.3 6.8C4.7 8 3.4 9.7 2.5 12C4.8 16.5 8.2 18.5 12 18.5C14 18.5 15.8 17.9 17.4 16.9M10.4 5.7C10.9 5.6 11.5 5.5 12 5.5C15.8 5.5 19.2 7.5 21.5 12C20.8 13.4 20 14.6 19 15.6"/>
      </IconBase>
    );
  },
);

export const EyeOff = EyeOffIcon;
export default EyeOffIcon;
