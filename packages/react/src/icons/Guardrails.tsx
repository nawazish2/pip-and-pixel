"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const GuardrailsIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function GuardrailsIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 2Q16 5 20 5V11Q20 18 12 22Q4 18 4 11V5Q8 5 12 2ZM8.5 11.5l2.5 2.5 5-5"/>
      </IconBase>
    );
  },
);

export const Guardrails = GuardrailsIcon;
export default GuardrailsIcon;
