"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ExchangeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ExchangeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 8H21L16 3M21 16H3L8 21"/>
      </IconBase>
    );
  },
);

export const Exchange = ExchangeIcon;
export default ExchangeIcon;
