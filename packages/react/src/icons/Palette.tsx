"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PaletteIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PaletteIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M14 3C7 1 2 7 2.5 13C3 20 11 24 13 20C14 18 10 16 13 15C15 14 21 18 21 12C21 7 18 4 14 3ZM7 11v.4M11 7v.4M16 9v.4"/>
      </IconBase>
    );
  },
);

export const Palette = PaletteIcon;
export default PaletteIcon;
