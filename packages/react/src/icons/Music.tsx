"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MusicIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MusicIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M9 17V5l11-2v12M9 9l11-2M9 17q0 4-4 4a2.5 2.5 0 0 1 0-5h4ZM20 15q0 4-4 4a2.5 2.5 0 0 1 0-5h4Z"/>
      </IconBase>
    );
  },
);

export const Music = MusicIcon;
export default MusicIcon;
