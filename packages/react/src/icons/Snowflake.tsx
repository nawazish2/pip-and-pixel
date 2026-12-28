"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const SnowflakeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SnowflakeIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M12 2V22M9 4L12 7L15 4M9 20L12 17L15 20M3 7L21 17M3 10L7 9L6 5M18 19L17 15L21 14M3 17L21 7M3 14L7 15L6 19M18 5L17 9L21 10"/>
      </IconBase>
    );
  },
);

export const Snowflake = SnowflakeIcon;
export default SnowflakeIcon;
