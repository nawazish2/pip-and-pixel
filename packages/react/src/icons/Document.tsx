"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const DocumentIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function DocumentIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M14 2.5H7q-2 0-2 2v15q0 2 2 2h10q2 0 2-2v-12ZM14 2.5v4q0 1 1 1h4M9 12h6M9 16h4"/>
      </IconBase>
    );
  },
);

export const Document = DocumentIcon;
export default DocumentIcon;
