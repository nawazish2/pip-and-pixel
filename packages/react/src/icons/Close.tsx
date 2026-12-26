"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CloseIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CloseIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 6L19 18M18.5 5L5.5 19"/>
      </IconBase>
    );
  },
);

export const Close = CloseIcon;
export default CloseIcon;
