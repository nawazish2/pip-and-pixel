"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CloudIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CloudIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M7 19a5 5 0 0 1-.8-9.9 6.5 6.5 0 0 1 12.6 1.1A4.5 4.5 0 0 1 17.5 19Z"/>
      </IconBase>
    );
  },
);

export const Cloud = CloudIcon;
export default CloudIcon;
