"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const PassportIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PassportIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M7 2h10q3 0 3 3v14q0 3 -3 3h-10q-3 0 -3 -3v-14q0 -3 3 -3ZM8 10a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M8 10h8M12 6v8M9 18h6"/>
      </IconBase>
    );
  },
);

export const Passport = PassportIcon;
export default PassportIcon;
