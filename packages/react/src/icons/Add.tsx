"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const AddIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function AddIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M3.5 13L20.5 11M12 3.5V20.5"/>
      </IconBase>
    );
  },
);

export const Add = AddIcon;
export default AddIcon;
