"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const RulerIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RulerIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 15L15 3L21 9L9 21ZM12 6l2.5 2.5M9 9l1.5 1.5M6 12l2.5 2.5"/>
      </IconBase>
    );
  },
);

export const Ruler = RulerIcon;
export default RulerIcon;
