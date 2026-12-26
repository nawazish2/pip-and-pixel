"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const DropletIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function DropletIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 2.5Q19 11 19 14a7 7 0 0 1-14 0Q5 11 12 2.5ZM9 14q0 2 2 3"/>
      </IconBase>
    );
  },
);

export const Droplet = DropletIcon;
export default DropletIcon;
