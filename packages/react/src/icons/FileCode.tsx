"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const FileCodeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FileCodeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M14 3.5H7Q5 3.5 5 5.5V18.5Q5 20.5 7 20.5H17Q19 20.5 19 18.5V8.5ZM14 3.5V8.5H19M10 12.5L8 14.5L10 16.5M14 12.5L16 14.5L14 16.5"/>
      </IconBase>
    );
  },
);

export const FileCode = FileCodeIcon;
export default FileCodeIcon;
