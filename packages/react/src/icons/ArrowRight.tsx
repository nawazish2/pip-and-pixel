"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ArrowRightIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ArrowRightIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4.5 12H19.5M13.5 6L19.5 12L13.5 18"/>
      </IconBase>
    );
  },
);

export const ArrowRight = ArrowRightIcon;
export default ArrowRightIcon;
