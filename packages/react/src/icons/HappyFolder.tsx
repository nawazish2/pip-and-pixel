"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const HappyFolderIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function HappyFolderIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 17L2.5 7Q2.5 4 5 4H9L12 7L19 6.5Q22 6.5 21.5 10L21 17Q21 20 18 20H6Q3 20 3 17ZM8 12v1M16 12v1M10 15q2 2.5 4 0"/>
      </IconBase>
    );
  },
);

export const HappyFolder = HappyFolderIcon;
export default HappyFolderIcon;
