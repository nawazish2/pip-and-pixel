"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ModelIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ModelIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 2L21 7V17L12 22L3 17V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/>
      </IconBase>
    );
  },
);

export const Model = ModelIcon;
export default ModelIcon;
