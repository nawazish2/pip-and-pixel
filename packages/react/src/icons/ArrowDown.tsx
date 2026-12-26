"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ArrowDownIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ArrowDownIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 4.5V19.5M6 13.5L12 19.5L18 13.5"/>
      </IconBase>
    );
  },
);

export const ArrowDown = ArrowDownIcon;
export default ArrowDownIcon;
