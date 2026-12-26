"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const TagIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TagIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 4q0-1 1-1h8l9 9-9 9-9-9ZM9 7.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z"/>
      </IconBase>
    );
  },
);

export const Tag = TagIcon;
export default TagIcon;
