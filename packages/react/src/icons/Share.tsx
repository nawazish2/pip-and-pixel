"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ShareIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ShareIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8 12A2.75 2.75 0 1 1 2.5 12A2.75 2.75 0 1 1 8 12ZM21 5.5A2.75 2.75 0 1 1 15.5 5.5A2.75 2.75 0 1 1 21 5.5ZM21 18.5A2.75 2.75 0 1 1 15.5 18.5A2.75 2.75 0 1 1 21 18.5ZM7.8 10.8L15.7 6.7M7.8 13.2L15.7 17.3"/>
      </IconBase>
    );
  },
);

export const Share = ShareIcon;
export default ShareIcon;
