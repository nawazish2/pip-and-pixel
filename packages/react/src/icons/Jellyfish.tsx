"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const JellyfishIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function JellyfishIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 13Q3 3 12 3Q21 3 21 13ZM8 9V10M16 9V10M6 13C9 16 3 17 6 20M12 13C15 17 9 18 12 22M18 13C21 16 15 17 18 20"/>
      </IconBase>
    );
  },
);

export const Jellyfish = JellyfishIcon;
export default JellyfishIcon;
