"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CalculatorIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CalculatorIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M7 2.5H17Q20 2.5 20 6V18Q20 21.5 17 21.5H7Q4 21.5 4 18V6Q4 2.5 7 2.5ZM8 7H16M8 12V12.4M12 12V12.4M16 12V17M8 17V17.4M12 17V17.4"/>
      </IconBase>
    );
  },
);

export const Calculator = CalculatorIcon;
export default CalculatorIcon;
