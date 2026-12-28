"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SnailIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SnailIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Snail2{30%{transform:rotate(14deg)}57%{transform:rotate(-6deg)}}.pipPixel_Snail2{transform-origin:18px 8px;animation:pipPixel_Snail2 1.2s ease-in-out}@keyframes pipPixel_Snail1{46%{transform:rotate(9deg)}}.pipPixel_Snail1{transform-origin:9px 10px;animation:pipPixel_Snail1 1.2s ease-in-out}}"}</style><path d="M3 17Q3 20 7 20H16Q21 20 21 15V11Q21 8 18 8Q15 8 15 11V16H3Z"/><path className="pipPixel_Snail1" d="M5 16C0 11 3 4 9 4C17 4 17 16 10 16C4 16 5 8 9 8Q12 8 11 12H9"/><path className="pipPixel_Snail2" d="M16 8L15 5M20 8L21 4"/>
          </g>
        ) : (
          <>
            <path d="M3 17Q3 20 7 20H16Q21 20 21 15V11Q21 8 18 8Q15 8 15 11V16H3Z"/><path d="M5 16C0 11 3 4 9 4C17 4 17 16 10 16C4 16 5 8 9 8Q12 8 11 12H9"/><path d="M16 8L15 5M20 8L21 4"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Snail = SnailIcon;
export default SnailIcon;
