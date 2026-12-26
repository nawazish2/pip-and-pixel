"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const SidebarIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SidebarIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M9.5 4V20"/>
      </IconBase>
    );
  },
);

export const Sidebar = SidebarIcon;
export default SidebarIcon;
