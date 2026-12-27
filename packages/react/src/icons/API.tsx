"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const APIIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function APIIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 8h17M16 4l4 4-4 4M21 16H4M8 12l-4 4 4 4"/>
      </IconBase>
    );
  },
);

export const API = APIIcon;
export default APIIcon;
