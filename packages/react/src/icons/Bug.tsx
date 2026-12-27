"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BugIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BugIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M11.5 7h1q5 0 5 5v4q0 5 -5 5h-1q-5 0 -5 -5v-4q0 -5 5 -5ZM9 7V6q0-3 3-3t3 3v1M7 12h10M12 12v8M3 8l3.5 3M2.5 14H6M3 20l4-3M21 8l-3.5 3M21.5 14H18M21 20l-4-3"/>
      </IconBase>
    );
  },
);

export const Bug = BugIcon;
export default BugIcon;
