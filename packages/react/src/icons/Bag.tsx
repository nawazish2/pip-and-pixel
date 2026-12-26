"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BagIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BagIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 8h14l1.2 11q.2 2-2 2H5.8q-2.2 0-2-2ZM8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>
      </IconBase>
    );
  },
);

export const Bag = BagIcon;
export default BagIcon;
