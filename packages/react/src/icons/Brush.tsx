"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const BrushIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BrushIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M9 14Q12 8 19 3Q22 1 21 5Q18 12 12 16M12 16Q13 22 3 21Q5 20 5 17Q5 12 9 14Z"/>
      </IconBase>
    );
  },
);

export const Brush = BrushIcon;
export default BrushIcon;
