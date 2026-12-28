"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ThermometerIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ThermometerIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8 14V6A3 3 0 0 1 14 6V14A4.5 4.5 0 1 1 8 14ZM11 10V17.5M18 5H21M18 9H20"/>
      </IconBase>
    );
  },
);

export const Thermometer = ThermometerIcon;
export default ThermometerIcon;
