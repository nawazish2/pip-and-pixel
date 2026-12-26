"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ProfileIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ProfileIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21q0-6 8-6t8 6Z"/>
      </IconBase>
    );
  },
);

export const Profile = ProfileIcon;
export default ProfileIcon;
