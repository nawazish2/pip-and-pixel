"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MaximizeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MaximizeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M15 4.5H19.5V9M9 19.5H4.5V15M19.5 4.5L14 10M4.5 19.5L10 14"/>
      </IconBase>
    );
  },
);

export const Maximize = MaximizeIcon;
export default MaximizeIcon;
