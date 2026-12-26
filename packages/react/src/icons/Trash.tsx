"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TrashIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TrashIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
    const ctx = usePipConfig();
    const useMotion = animated ?? ctx.animated ?? false;
    const mode = trigger ?? ctx.trigger ?? "mount";
    const [cycle, setCycle] = useState(0);
    const active = useMotion && (mode !== "hover" || cycle > 0);
    return (
      <IconBase
        ref={ref}
        onPointerEnter={(e) => {
          if (useMotion && mode === "hover") setCycle((c) => c + 1);
          onPointerEnter?.(e);
        }}
        {...props}
      >
        {active ? (
          <g key={cycle}>
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Trash1{33%,48%{transform:rotate(-9deg)}64%{transform:rotate(3deg)}78%{transform:rotate(-3deg)}}.pipPixel_Trash1{transform-origin:3px 7px;animation:pipPixel_Trash1 1.25s ease-in-out}}"}</style><path d="M5 10L6 18Q6.5 21 10 21H14Q17.5 21 18 18L19 9M10 12L10.5 16M14.5 11.5L14 16"/><path className="pipPixel_Trash1" d="M3 7L21 5.5M9 6L9.5 3.5L14 3L15 5.8"/>
          </g>
        ) : (
          <>
            <path d="M5 10L6 18Q6.5 21 10 21H14Q17.5 21 18 18L19 9M10 12L10.5 16M14.5 11.5L14 16"/><path d="M3 7L21 5.5M9 6L9.5 3.5L14 3L15 5.8"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Trash = TrashIcon;
export default TrashIcon;
