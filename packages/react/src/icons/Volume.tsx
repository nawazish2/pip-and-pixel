"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const VolumeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function VolumeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M11 5.5L6.5 9.5H3.5Q2.8 9.5 2.8 10.2V13.8Q2.8 14.5 3.5 14.5H6.5L11 18.5Z"/><path d="M15.2 8.8A4.8 4.8 0 0 1 15.2 15.2M18.2 6.2A8.4 8.4 0 0 1 18.2 17.8"/>
      </IconBase>
    );
  },
);

export const Volume = VolumeIcon;
export default VolumeIcon;
