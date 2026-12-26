"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PauseIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PauseIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/>
      </IconBase>
    );
  },
);

export const Pause = PauseIcon;
export default PauseIcon;
