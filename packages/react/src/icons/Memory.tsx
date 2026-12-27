"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MemoryIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MemoryIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 5Q5 3 7 3H15L19 7V19Q19 21 17 21H7Q5 21 5 19ZM9 3v6h6V3M9 15h6M9 18h3"/>
      </IconBase>
    );
  },
);

export const Memory = MemoryIcon;
export default MemoryIcon;
