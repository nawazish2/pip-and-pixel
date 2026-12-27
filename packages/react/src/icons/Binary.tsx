"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BinaryIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BinaryIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 4h2v5M4 9h4M16 15h2v5M16 20h4M16.5 3.5h0.0q2.5 0 2.5 2.5v1.0q0 2.5 -2.5 2.5h0.0q-2.5 0 -2.5 -2.5v-1.0q0 -2.5 2.5 -2.5ZM6.5 14.5h0.0q2.5 0 2.5 2.5v1.0q0 2.5 -2.5 2.5h0.0q-2.5 0 -2.5 -2.5v-1.0q0 -2.5 2.5 -2.5Z"/>
      </IconBase>
    );
  },
);

export const Binary = BinaryIcon;
export default BinaryIcon;
