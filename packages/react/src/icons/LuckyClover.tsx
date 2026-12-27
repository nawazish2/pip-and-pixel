"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const LuckyCloverIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function LuckyCloverIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 7C12 0 23 3 16 10C25 6 23 20 15 15C19 23 5 22 10 14C1 20 0 6 8 10C1 3 12 0 12 7ZM12 12Q11 19 5 22"/>
      </IconBase>
    );
  },
);

export const LuckyClover = LuckyCloverIcon;
export default LuckyCloverIcon;
