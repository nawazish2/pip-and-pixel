"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const GiftIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function GiftIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 8h18v4H3ZM5 12v8h14v-8M12 20V8C2 8 7-3 12 8c5-11 10 0 0 0"/>
      </IconBase>
    );
  },
);

export const Gift = GiftIcon;
export default GiftIcon;
