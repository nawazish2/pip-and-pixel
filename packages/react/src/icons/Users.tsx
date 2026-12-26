"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const UsersIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function UsersIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5C3.8 16.2 6 14.5 9 14.5C12 14.5 14.2 16.2 14.5 19.5"/><path d="M15.5 5.8A3 3 0 0 1 15.5 11.2M17 14.8C19.2 15.2 20.3 16.8 20.5 19.5"/>
      </IconBase>
    );
  },
);

export const Users = UsersIcon;
export default UsersIcon;
