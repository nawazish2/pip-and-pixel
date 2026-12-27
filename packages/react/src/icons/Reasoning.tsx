"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ReasoningIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ReasoningIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M9 16C9 13 5 13 5 9a7 7 0 0 1 14 0c0 4-4 4-4 7H9ZM10 20.5h4M12 16v-5L9.5 9M12 11l2.5-2"/>
      </IconBase>
    );
  },
);

export const Reasoning = ReasoningIcon;
export default ReasoningIcon;
