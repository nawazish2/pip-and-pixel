"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const FuelIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FuelIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 3h7q2 0 2 2v14q0 2 -2 2h-7q-2 0 -2 -2v-14q0 -2 2 -2ZM3 10h11M14 13Q17 12 17 16T21 16V9L18 6M2 21h13"/>
      </IconBase>
    );
  },
);

export const Fuel = FuelIcon;
export default FuelIcon;
