"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const EraserIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function EraserIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 13L13 3Q14 2 15 3L21 9Q22 10 21 11L11 21H9L3 15Q2 14 3 13ZM7 9L15 17M11 21H21"/>
      </IconBase>
    );
  },
);

export const Eraser = EraserIcon;
export default EraserIcon;
