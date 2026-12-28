"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const StickyTapeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function StickyTapeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M15 12H21V20H9A7 7 0 1 1 15 12ZM6 13A3 3 0 1 0 12 13A3 3 0 1 0 6 13M18 12V9"/>
      </IconBase>
    );
  },
);

export const StickyTape = StickyTapeIcon;
export default StickyTapeIcon;
