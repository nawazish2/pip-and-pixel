"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BellOffIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BellOffIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3.5 3.5L20.5 20.5M9.5 19.5A2.8 2.8 0 0 0 14.5 19.5M6.5 9.5V13.5L4.5 16.5H15.5M17.5 12.5V9.5A5.5 5.5 0 0 0 9.6 4.6"/>
      </IconBase>
    );
  },
);

export const BellOff = BellOffIcon;
export default BellOffIcon;
