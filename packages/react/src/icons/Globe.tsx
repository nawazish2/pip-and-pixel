"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const GlobeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function GlobeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <circle cx="12" cy="12" r="9"/><path d="M3.5 12H20.5M12 3C14.8 5.6 15.8 8.8 15.8 12C15.8 15.2 14.8 18.4 12 21C9.2 18.4 8.2 15.2 8.2 12C8.2 8.8 9.2 5.6 12 3Z"/>
      </IconBase>
    );
  },
);

export const Globe = GlobeIcon;
export default GlobeIcon;
