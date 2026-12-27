"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const TestTubeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TestTubeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M11 3l10 5M13 4L4 16a3.5 3.5 0 0 0 6 4L19 7M8.5 10l6 3M14 8l-2-1"/>
      </IconBase>
    );
  },
);

export const TestTube = TestTubeIcon;
export default TestTubeIcon;
