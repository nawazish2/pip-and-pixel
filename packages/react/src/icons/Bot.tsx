"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BotIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BotIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8 7h8q4 0 4 4v5q0 4 -4 4h-8q-4 0 -4 -4v-5q0 -4 4 -4ZM12 7V3h-2M2 12v3M22 12v3M9 11v2M15 11v2M10.5 16.5q1.5 1 3 0"/>
      </IconBase>
    );
  },
);

export const Bot = BotIcon;
export default BotIcon;
