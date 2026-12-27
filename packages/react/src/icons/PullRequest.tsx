"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PullRequestIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PullRequestIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M16 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M6 7v10M18 17V9Q18 6 15 6H12M15 3l-3 3 3 3"/>
      </IconBase>
    );
  },
);

export const PullRequest = PullRequestIcon;
export default PullRequestIcon;
