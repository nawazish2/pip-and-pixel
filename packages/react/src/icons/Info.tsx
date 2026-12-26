"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const InfoIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function InfoIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <circle cx="12" cy="12" r="9"/><path d="M12 16V11.5M12 8.2H12.01"/>
      </IconBase>
    );
  },
);

export const Info = InfoIcon;
export default InfoIcon;
