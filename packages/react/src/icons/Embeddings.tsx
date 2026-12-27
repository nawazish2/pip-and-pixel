"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const EmbeddingsIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function EmbeddingsIcon(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        <path d="M4 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M14.5 6a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0M8.5 13a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M3.2 19a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0"/>
      </IconBase>
    );
  },
);

export const Embeddings = EmbeddingsIcon;
export default EmbeddingsIcon;
