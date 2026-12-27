"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const GenerateIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function GenerateIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 18L14 7L17 10L6 21ZM11 10l3 3M6 3v4M4 5h4M19 14v5M16.5 16.5h5M19 2v3M17.5 3.5h3"/>
      </IconBase>
    );
  },
);

export const Generate = GenerateIcon;
export default GenerateIcon;
