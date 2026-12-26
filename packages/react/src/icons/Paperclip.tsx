"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PaperclipIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PaperclipIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M18.5 11.2L10.8 18.9A4.5 4.5 0 0 1 4.4 12.5L12.8 4.1A3 3 0 0 1 17 8.3L9 16.3A1.5 1.5 0 0 1 6.9 14.2L14 7.1"/>
      </IconBase>
    );
  },
);

export const Paperclip = PaperclipIcon;
export default PaperclipIcon;
