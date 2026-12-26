"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ListIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ListIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20M4.5 6.5H4.6M4.5 12H4.6M4.5 17.5H4.6"/>
      </IconBase>
    );
  },
);

export const List = ListIcon;
export default ListIcon;
