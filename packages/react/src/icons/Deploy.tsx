"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const DeployIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function DeployIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M7 18H6C0 18 1 9 6 9C7 1 18 2 18 9C24 9 23 18 18 18H17M12 21V10M8.5 13.5L12 10l3.5 3.5"/>
      </IconBase>
    );
  },
);

export const Deploy = DeployIcon;
export default DeployIcon;
