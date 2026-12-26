"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const MenuIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MenuIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 6.5H20M4 12H20M4 17.5H20"/>
      </IconBase>
    );
  },
);

export const Menu = MenuIcon;
export default MenuIcon;
