"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const SunnySideIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SunnySideIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 8C5 1 16 1 17 6C18 9 23 9 21 15C20 21 15 18 12 20C6 24 0 17 3 13Q5 11 5 8ZM8.100000000000001 12a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0"/>
      </IconBase>
    );
  },
);

export const SunnySide = SunnySideIcon;
export default SunnySideIcon;
