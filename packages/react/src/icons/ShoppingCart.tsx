"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ShoppingCartIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ShoppingCartIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M2 4H5L8 16H18L21 7H6M8 20A1 1 0 1 0 10 20A1 1 0 1 0 8 20M16 20A1 1 0 1 0 18 20A1 1 0 1 0 16 20"/>
      </IconBase>
    );
  },
);

export const ShoppingCart = ShoppingCartIcon;
export default ShoppingCartIcon;
