"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const WindsockIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function WindsockIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 21V3M2 21H7M4 5L8 3V13L4 11M8 3L21 6V11L8 13M13 5V12M17 6V11"/>
      </IconBase>
    );
  },
);

export const Windsock = WindsockIcon;
export default WindsockIcon;
