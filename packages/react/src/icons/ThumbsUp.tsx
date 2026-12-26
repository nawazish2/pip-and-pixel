"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ThumbsUpIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ThumbsUpIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M7.5 10.5V19.5H4.5Q3.5 19.5 3.5 18.5V11.5Q3.5 10.5 4.5 10.5ZM7.5 10.5L11.2 4.2Q12.2 3.2 13.5 4.2Q14.2 5 13.8 7L13.2 9.5H18.2Q20.2 9.5 19.8 11.8L18.6 17.5Q18.2 19.5 16.2 19.5H7.5"/>
      </IconBase>
    );
  },
);

export const ThumbsUp = ThumbsUpIcon;
export default ThumbsUpIcon;
