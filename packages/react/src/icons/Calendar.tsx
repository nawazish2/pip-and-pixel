"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CalendarIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CalendarIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 9Q3 6 6 6L18 5Q21 5 21 8V17Q21 21 17 21H7Q3 21 3 17ZM8 3V8M16 2.5V7.5M9 14L11 16 15 11.5"/>
      </IconBase>
    );
  },
);

export const Calendar = CalendarIcon;
export default CalendarIcon;
