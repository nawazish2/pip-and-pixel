"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MoreIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MoreIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>
      </IconBase>
    );
  },
);

export const More = MoreIcon;
export default MoreIcon;
