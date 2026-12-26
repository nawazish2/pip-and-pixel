"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const GridIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function GridIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>
      </IconBase>
    );
  },
);

export const Grid = GridIcon;
export default GridIcon;
