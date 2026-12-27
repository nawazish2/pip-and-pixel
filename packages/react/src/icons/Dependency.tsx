"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const DependencyIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function DependencyIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M10.5 2.5h3.0q1.5 0 1.5 1.5v2.0q0 1.5 -1.5 1.5h-3.0q-1.5 0 -1.5 -1.5v-2.0q0 -1.5 1.5 -1.5ZM3.5 16h3.0q1.5 0 1.5 1.5v2.0q0 1.5 -1.5 1.5h-3.0q-1.5 0 -1.5 -1.5v-2.0q0 -1.5 1.5 -1.5ZM17.5 16h3.0q1.5 0 1.5 1.5v2.0q0 1.5 -1.5 1.5h-3.0q-1.5 0 -1.5 -1.5v-2.0q0 -1.5 1.5 -1.5ZM12 8v4M5 16v-4h14v4"/>
      </IconBase>
    );
  },
);

export const Dependency = DependencyIcon;
export default DependencyIcon;
