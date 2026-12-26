"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PowerIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PowerIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 3.5V11.5M6.8 6.4A8 8 0 1 0 17.2 6.4"/>
      </IconBase>
    );
  },
);

export const Power = PowerIcon;
export default PowerIcon;
