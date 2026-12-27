"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const GitMergeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function GitMergeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 4.5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M4 19.5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M16 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M6 6.5v11M6 7Q7 14 16 14"/>
      </IconBase>
    );
  },
);

export const GitMerge = GitMergeIcon;
export default GitMergeIcon;
