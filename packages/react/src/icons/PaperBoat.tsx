"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PaperBoatIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PaperBoatIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2 12L12 15L22 11L18 19H6ZM5 12L12 4L19 12M12 4v11"/>
      </IconBase>
    );
  },
);

export const PaperBoat = PaperBoatIcon;
export default PaperBoatIcon;
