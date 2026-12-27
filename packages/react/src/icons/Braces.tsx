"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BracesIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BracesIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M9 3Q6 3 6 6V9Q6 12 3 12Q6 12 6 15V18Q6 21 9 21M15 3Q18 3 18 6V9Q18 12 21 12Q18 12 18 15V18Q18 21 15 21"/>
      </IconBase>
    );
  },
);

export const Braces = BracesIcon;
export default BracesIcon;
