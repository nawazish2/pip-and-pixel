"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ContextIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ContextIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8 4H5Q3 4 3 6v12q0 2 2 2h3M16 4h3q2 0 2 2v12q0 2-2 2h-3M8 9h8M8 12.5h8M8 16h4"/>
      </IconBase>
    );
  },
);

export const Context = ContextIcon;
export default ContextIcon;
