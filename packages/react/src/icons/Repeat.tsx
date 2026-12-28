"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const RepeatIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RepeatIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 11V9Q3 6 6 6H20L17 3M20 6L17 9M21 13V15Q21 18 18 18H4L7 21M4 18L7 15"/>
      </IconBase>
    );
  },
);

export const Repeat = RepeatIcon;
export default RepeatIcon;
