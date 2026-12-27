"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ComponentIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ComponentIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 2l4 4-4 4-4-4ZM6 8l4 4-4 4-4-4ZM18 8l4 4-4 4-4-4ZM12 14l4 4-4 4-4-4Z"/>
      </IconBase>
    );
  },
);

export const Component = ComponentIcon;
export default ComponentIcon;
