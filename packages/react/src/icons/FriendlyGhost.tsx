"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const FriendlyGhostIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FriendlyGhostIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 20V11C4 0 20 0 20 11V20L16 17L12 21L8 17ZM9 10v2M15 10v2M11 14h2"/>
      </IconBase>
    );
  },
);

export const FriendlyGhost = FriendlyGhostIcon;
export default FriendlyGhostIcon;
