"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PawIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PawIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M6 16Q12 6 18 16Q21 22 15 21Q12 20 9 21Q3 22 6 16ZM3 9Q1 12 5 13Q7 11 3 9ZM8 4Q5 6 9 9Q12 7 8 4ZM16 4Q12 7 15 9Q19 6 16 4ZM21 9Q17 11 19 13Q23 12 21 9Z"/>
      </IconBase>
    );
  },
);

export const Paw = PawIcon;
export default PawIcon;
