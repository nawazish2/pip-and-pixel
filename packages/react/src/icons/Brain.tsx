"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BrainIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BrainIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 5C11 1 5.5 2 6 6Q2 7 4 12Q1 16 6 18C6 22 11 22 12 19C13 22 18 22 18 18Q23 16 20 12Q22 7 18 6C18.5 2 13 1 12 5V19M6 6l2 2M18 6l-2 2M6 18q0-3 2-3M18 18q0-3-2-3"/>
      </IconBase>
    );
  },
);

export const Brain = BrainIcon;
export default BrainIcon;
