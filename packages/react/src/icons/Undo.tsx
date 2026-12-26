"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const UndoIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function UndoIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M9 4L3 10L9 15M4 10L14 9Q21 9 21 14.5T15 20H12"/>
      </IconBase>
    );
  },
);

export const Undo = UndoIcon;
export default UndoIcon;
