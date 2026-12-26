"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ArrowLeftIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ArrowLeftIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M19.5 12H4.5M10.5 6L4.5 12L10.5 18"/>
      </IconBase>
    );
  },
);

export const ArrowLeft = ArrowLeftIcon;
export default ArrowLeftIcon;
