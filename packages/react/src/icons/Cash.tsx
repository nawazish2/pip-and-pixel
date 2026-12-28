"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CashIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CashIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 6Q8 4 12 6T21 6V18Q17 20 12 18T3 18ZM9 12A3 3 0 1 0 15 12A3 3 0 1 0 9 12M6 11V11.5M18 12.5V13"/>
      </IconBase>
    );
  },
);

export const Cash = CashIcon;
export default CashIcon;
