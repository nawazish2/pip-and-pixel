"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PinIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PinIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 15.5V21M6.5 15.5H17.5L15.8 11V5.5H17V3.5H7V5.5H8.2V11Z"/>
      </IconBase>
    );
  },
);

export const Pin = PinIcon;
export default PinIcon;
