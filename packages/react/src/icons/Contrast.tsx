"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ContrastIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ContrastIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0ZM12 3v18M16 7v10"/>
      </IconBase>
    );
  },
);

export const Contrast = ContrastIcon;
export default ContrastIcon;
