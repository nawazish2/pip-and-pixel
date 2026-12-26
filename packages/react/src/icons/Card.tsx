"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const CardIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CardIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2.5 8q0-3 3-3h13q3 0 3 3v8q0 3-3 3h-13q-3 0-3-3ZM2.5 10h19M6.5 15h3"/>
      </IconBase>
    );
  },
);

export const Card = CardIcon;
export default CardIcon;
