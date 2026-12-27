"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ToolCallIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ToolCallIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M14 4Q16 2 19 3L15 7L17 9L21 5Q23 13 15 13L8 20Q5 23 3 20Q2 18 4 16L11 9Q10 6 14 4Z"/>
      </IconBase>
    );
  },
);

export const ToolCall = ToolCallIcon;
export default ToolCallIcon;
