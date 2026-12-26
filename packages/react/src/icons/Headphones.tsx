"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const HeadphonesIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function HeadphonesIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 15v-3a9 9 0 1 1 18 0v3M3 13h3q2 0 2 2v4q0 2-2 2-3 0-3-3ZM21 13h-3q-2 0-2 2v4q0 2 2 2 3 0 3-3Z"/>
      </IconBase>
    );
  },
);

export const Headphones = HeadphonesIcon;
export default HeadphonesIcon;
