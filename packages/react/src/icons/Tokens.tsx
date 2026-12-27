"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const TokensIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TokensIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3 8C3 3 17 3 17 8S3 13 3 8V13Q3 16 8 16.5M17 8v2M12.0 16.5a4.5 4.5 0 1 0 9.0 0a4.5 4.5 0 1 0 -9.0 0M16.5 15.5v2"/>
      </IconBase>
    );
  },
);

export const Tokens = TokensIcon;
export default TokensIcon;
