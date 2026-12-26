"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MessageIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MessageIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 16C-1 8 6 3 12 3C25 2 24 19 13 19H9L3 21ZM8 10L16 9.5M8 14L12 13.7"/>
      </IconBase>
    );
  },
);

export const Message = MessageIcon;
export default MessageIcon;
