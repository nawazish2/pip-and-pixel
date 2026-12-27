"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const TinyRocketIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TinyRocketIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M6 13Q10 3 21 3Q21 14 11 18ZM8 10Q4 9 2 15L7 14M14 16Q15 20 9 22L10 17M6 18l-3 3M13.4 9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0"/>
      </IconBase>
    );
  },
);

export const TinyRocket = TinyRocketIcon;
export default TinyRocketIcon;
