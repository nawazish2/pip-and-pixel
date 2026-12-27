"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const KeyholeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function KeyholeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M9 13A6 6 0 1 1 15 13L17 21H7Z"/>
      </IconBase>
    );
  },
);

export const Keyhole = KeyholeIcon;
export default KeyholeIcon;
