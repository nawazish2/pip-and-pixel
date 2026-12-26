"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const GitBranchIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function GitBranchIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <circle cx="7" cy="6" r="2.5"/><circle cx="7" cy="18" r="2.5"/><circle cx="17" cy="9" r="2.5"/><path d="M7 8.5V15.5M17 11.5Q17 16 11 16H7"/>
      </IconBase>
    );
  },
);

export const GitBranch = GitBranchIcon;
export default GitBranchIcon;
