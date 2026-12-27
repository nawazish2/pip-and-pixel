"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const RollbackIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RollbackIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7M12 8v5l3 2"/>
      </IconBase>
    );
  },
);

export const Rollback = RollbackIcon;
export default RollbackIcon;
