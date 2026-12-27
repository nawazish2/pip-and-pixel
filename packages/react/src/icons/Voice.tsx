"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const VoiceIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function VoiceIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 10v4M7.5 6v12M12 3v18M16.5 8v8M21 10v4"/>
      </IconBase>
    );
  },
);

export const Voice = VoiceIcon;
export default VoiceIcon;
