"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const SortIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SortIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8 5V19M4.5 8.5L8 5L11.5 8.5M16 19V5M12.5 15.5L16 19L19.5 15.5"/>
      </IconBase>
    );
  },
);

export const Sort = SortIcon;
export default SortIcon;
