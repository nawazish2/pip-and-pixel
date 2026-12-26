"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const RedoIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function RedoIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M15 4L21 9L15 15M20 9L10 10Q3 10 3 15T9 20H12"/>
      </IconBase>
    );
  },
);

export const Redo = RedoIcon;
export default RedoIcon;
