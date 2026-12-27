"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const MegaphoneIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MegaphoneIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Megaphone0{18%{opacity:0}35%{transform:scale(1,1.45)}57%{opacity:0}76%{transform:scale(1,1.25)}}.pipPixel_Megaphone0{transform-origin:20px 11px;animation:pipPixel_Megaphone0 1.25s ease-in-out}}"}</style><path d="M5 15Q2 15 2 11T5 7Q12 7 17 3V19Q12 15 5 15Z"/><path d="M6 15l2 6h3l-1-5"/><path className="pipPixel_Megaphone0" d="M20 8q3 3 0 6"/>
          </g>
        ) : (
          <>
            <path d="M5 15Q2 15 2 11T5 7Q12 7 17 3V19Q12 15 5 15ZM6 15l2 6h3l-1-5M20 8q3 3 0 6"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Megaphone = MegaphoneIcon;
export default MegaphoneIcon;
