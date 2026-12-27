"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const AgentIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function AgentIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 3Q18 3 19 9Q20 15 13 16L7 21L8 16Q3 15 3 10Q3 4 12 3ZM8 9v2M13 9v2M19 15v6M16 18h6"/>
      </IconBase>
    );
  },
);

export const Agent = AgentIcon;
export default AgentIcon;
