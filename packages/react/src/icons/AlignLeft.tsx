"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const AlignLeftIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function AlignLeftIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 3v18M9 5h11q1 0 1 1v3q0 1 -1 1h-11q-1 0 -1 -1v-3q0 -1 1 -1ZM9 14h6q1 0 1 1v3q0 1 -1 1h-6q-1 0 -1 -1v-3q0 -1 1 -1Z"/>
      </IconBase>
    );
  },
);

export const AlignLeft = AlignLeftIcon;
export default AlignLeftIcon;
