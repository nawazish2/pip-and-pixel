"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const FilterIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FilterIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3.5 5H20.5L14 12.8V18.5L10 20V12.8Z"/>
      </IconBase>
    );
  },
);

export const Filter = FilterIcon;
export default FilterIcon;
