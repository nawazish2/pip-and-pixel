"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const InboxIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function InboxIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4.5 13H8.5L10 15.5H14L15.5 13H19.5M5.8 4.5H18.2L20 13V17.5Q20 19.5 18 19.5H6Q4 19.5 4 17.5V13Z"/>
      </IconBase>
    );
  },
);

export const Inbox = InboxIcon;
export default InboxIcon;
