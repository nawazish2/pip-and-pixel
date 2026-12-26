"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const LocationIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function LocationIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M19.5 10c0 5-5.5 10-7.5 11.5C10 20 4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z"/>
      </IconBase>
    );
  },
);

export const Location = LocationIcon;
export default LocationIcon;
