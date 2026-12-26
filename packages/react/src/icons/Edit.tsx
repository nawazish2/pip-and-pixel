"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const EditIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function EditIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 16 16 4q2-2 4 0t0 4L8 20l-5 1ZM14 6l4 4M4 16l4 4"/>
      </IconBase>
    );
  },
);

export const Edit = EditIcon;
export default EditIcon;
