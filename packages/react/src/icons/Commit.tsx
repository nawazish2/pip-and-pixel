"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CommitIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CommitIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M2 12h5M17 12h5"/>
      </IconBase>
    );
  },
);

export const Commit = CommitIcon;
export default CommitIcon;
