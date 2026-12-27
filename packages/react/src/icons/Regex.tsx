"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const RegexIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RegexIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M6 3h12q3 0 3 3v12q0 3 -3 3h-12q-3 0 -3 -3v-12q0 -3 3 -3ZM8 16v.2M14 7v8M10.5 9l7 4M10.5 13l7-4"/>
      </IconBase>
    );
  },
);

export const Regex = RegexIcon;
export default RegexIcon;
