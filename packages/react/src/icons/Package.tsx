"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PackageIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PackageIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3.5 7 12 2.5 20.5 7v10L12 21.5 3.5 17ZM3.5 7 12 11.5 20.5 7M12 11.5v10M8 4.7l8.5 4.5v4"/>
      </IconBase>
    );
  },
);

export const Package = PackageIcon;
export default PackageIcon;
