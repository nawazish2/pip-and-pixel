"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const TornadoIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TornadoIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2 5C2 1 22 1 22 5C22 9 2 9 2 5ZM4 10Q12 13 20 10M7 14Q12 16 17 14M8 18H14M9 21H11"/>
      </IconBase>
    );
  },
);

export const Tornado = TornadoIcon;
export default TornadoIcon;
