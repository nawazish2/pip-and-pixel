"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const WorkflowIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function WorkflowIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4.5 3h3.0q1.5 0 1.5 1.5v3.0q0 1.5 -1.5 1.5h-3.0q-1.5 0 -1.5 -1.5v-3.0q0 -1.5 1.5 -1.5ZM16.5 15h3.0q1.5 0 1.5 1.5v3.0q0 1.5 -1.5 1.5h-3.0q-1.5 0 -1.5 -1.5v-3.0q0 -1.5 1.5 -1.5ZM9 6h6q3 0 3 3v6M3 18h7M7 15l3 3-3 3"/>
      </IconBase>
    );
  },
);

export const Workflow = WorkflowIcon;
export default WorkflowIcon;
