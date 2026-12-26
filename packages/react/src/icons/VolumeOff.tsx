"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const VolumeOffIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function VolumeOffIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M11 5.5L6.5 9.5H3.5Q2.8 9.5 2.8 10.2V13.8Q2.8 14.5 3.5 14.5H6.5L11 18.5Z"/><path d="M15.5 9.5L20.5 14.5M20.5 9.5L15.5 14.5"/>
      </IconBase>
    );
  },
);

export const VolumeOff = VolumeOffIcon;
export default VolumeOffIcon;
