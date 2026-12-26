"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ReceiptIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ReceiptIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 21V3l3.5 2L12 3l3.5 2L19 3v18l-3.5-2-3.5 2-3.5-2ZM9 10h6M9 14h4"/>
      </IconBase>
    );
  },
);

export const Receipt = ReceiptIcon;
export default ReceiptIcon;
