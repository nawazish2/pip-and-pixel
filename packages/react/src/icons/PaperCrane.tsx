"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PaperCraneIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PaperCraneIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2 10L6 5L11 12L19 3L16 12L22 10L14 19L8 21L9 15L6 9ZM9 15L11 12L14 19"/>
      </IconBase>
    );
  },
);

export const PaperCrane = PaperCraneIcon;
export default PaperCraneIcon;
