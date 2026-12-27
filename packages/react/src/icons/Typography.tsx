"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const TypographyIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TypographyIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 8L4.5 4H20L20.5 8M12 4v16M8 20h8"/>
      </IconBase>
    );
  },
);

export const Typography = TypographyIcon;
export default TypographyIcon;
