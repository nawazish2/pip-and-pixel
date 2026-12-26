"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const DatabaseIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function DatabaseIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6V18C4.5 19.6 7.9 20.8 12 20.8C16.1 20.8 19.5 19.6 19.5 18V6M4.5 12C4.5 13.6 7.9 14.8 12 14.8C16.1 14.8 19.5 13.6 19.5 12"/>
      </IconBase>
    );
  },
);

export const Database = DatabaseIcon;
export default DatabaseIcon;
