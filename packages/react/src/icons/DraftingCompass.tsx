"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const DraftingCompassIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function DraftingCompassIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 2V5M9 8A3 3 0 1 0 15 8A3 3 0 1 0 9 8M10 10.5L5 21M14 10.5L19 21M4 13Q12 20 20 13"/>
      </IconBase>
    );
  },
);

export const DraftingCompass = DraftingCompassIcon;
export default DraftingCompassIcon;
