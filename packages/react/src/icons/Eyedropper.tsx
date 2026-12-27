"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const EyedropperIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function EyedropperIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 6l6 6M13 7l4-4a3 3 0 0 1 4 4l-4 4M13 8L4 17l-1 4 4-1 9-9"/>
      </IconBase>
    );
  },
);

export const Eyedropper = EyedropperIcon;
export default EyedropperIcon;
