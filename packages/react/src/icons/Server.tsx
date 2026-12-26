"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ServerIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ServerIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <rect x="3.5" y="4" width="17" height="6.5" rx="2"/><rect x="3.5" y="13.5" width="17" height="6.5" rx="2"/><path d="M7.5 7.2H7.6M7.5 16.7H7.6M13.5 7.2H17M13.5 16.7H17"/>
      </IconBase>
    );
  },
);

export const Server = ServerIcon;
export default ServerIcon;
