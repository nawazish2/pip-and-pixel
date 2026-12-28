"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const PocketCatIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PocketCatIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_PocketCat1{17%,39%{transform:none}25%,30%{transform:scaleY(.08)}}.pipPixel_PocketCat1{transform-origin:12px 13px;animation:pipPixel_PocketCat1 1.2s ease-in-out}@keyframes pipPixel_PocketCat2{28%{transform:none}52%{transform:scale(1.3,1.55)}}.pipPixel_PocketCat2{transform-origin:12px 16px;animation:pipPixel_PocketCat2 1.2s ease-in-out}}"}</style><path d="M3 14L4 4L9 8Q12 7 15 8L20 4L21 14Q21 21 12 21Q3 21 3 14Z"/><path className="pipPixel_PocketCat1" d="M8 12V14M16 12V14"/><path className="pipPixel_PocketCat2" d="M9 16Q10 18 12 16Q14 18 15 16"/>
          </g>
        ) : (
          <>
            <path d="M3 14L4 4L9 8Q12 7 15 8L20 4L21 14Q21 21 12 21Q3 21 3 14Z"/><path d="M8 12V14M16 12V14"/><path d="M9 16Q10 18 12 16Q14 18 15 16"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const PocketCat = PocketCatIcon;
export default PocketCatIcon;
