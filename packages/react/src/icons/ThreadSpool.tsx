"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ThreadSpoolIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ThreadSpoolIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M5 3H19M5 21H19M7 3V21M17 3V21M7 10L17 6M7 14L17 10M7 18L17 14Q21 14 21 18"/>
      </IconBase>
    );
  },
);

export const ThreadSpool = ThreadSpoolIcon;
export default ThreadSpoolIcon;
