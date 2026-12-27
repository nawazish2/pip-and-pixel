"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const LogsIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function LogsIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 5l3 3-3 3M11 8h9M4 15h16M4 19h11"/>
      </IconBase>
    );
  },
);

export const Logs = LogsIcon;
export default LogsIcon;
