"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CpuIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CpuIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <rect x="6.5" y="6.5" width="11" height="11" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9.5 3.5V6.5M14.5 3.5V6.5M9.5 17.5V20.5M14.5 17.5V20.5M3.5 9.5H6.5M3.5 14.5H6.5M17.5 9.5H20.5M17.5 14.5H20.5"/>
      </IconBase>
    );
  },
);

export const Cpu = CpuIcon;
export default CpuIcon;
