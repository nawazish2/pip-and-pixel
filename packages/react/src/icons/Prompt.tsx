"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PromptIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PromptIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M7 19l-4 3V8Q3 4 7 4L17 3.5Q21 3.5 21 8V15Q21 19 17 19ZM8 9l3 2.5L8 14M14 14h2.5"/>
      </IconBase>
    );
  },
);

export const Prompt = PromptIcon;
export default PromptIcon;
