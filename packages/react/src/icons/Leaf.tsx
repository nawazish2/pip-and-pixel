"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const LeafIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function LeafIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5.5 18.5C-1 6 12 6 20 3c1 10-1 21-14.5 15.5ZM3 21l11-11"/>
      </IconBase>
    );
  },
);

export const Leaf = LeafIcon;
export default LeafIcon;
