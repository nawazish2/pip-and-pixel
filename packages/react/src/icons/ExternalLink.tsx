"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ExternalLinkIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ExternalLinkIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M14.5 4.5H19.5V9.5M19.5 4.5L11 13M17.5 13.5V17.5Q17.5 19.5 15.5 19.5H6.5Q4.5 19.5 4.5 17.5V8.5Q4.5 6.5 6.5 6.5H10.5"/>
      </IconBase>
    );
  },
);

export const ExternalLink = ExternalLinkIcon;
export default ExternalLinkIcon;
