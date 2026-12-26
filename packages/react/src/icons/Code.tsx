"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CodeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CodeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19"/>
      </IconBase>
    );
  },
);

export const Code = CodeIcon;
export default CodeIcon;
