"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BankIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BankIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2 9L12 3L22 9ZM6 12V17M12 12V17M18 12V17M3 20H21"/>
      </IconBase>
    );
  },
);

export const Bank = BankIcon;
export default BankIcon;
