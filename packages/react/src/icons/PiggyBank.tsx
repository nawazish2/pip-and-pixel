"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const PiggyBankIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function PiggyBankIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_PiggyBank1{34%{transform:translateY(6px) scaleX(.45);opacity:1}42%,65%{transform:translateY(8px) scale(.15);opacity:0}66%{transform:scale(.1);opacity:0}}.pipPixel_PiggyBank1{transform-origin:10.5px 4.5px;animation:pipPixel_PiggyBank1 1.2s ease-in-out}@keyframes pipPixel_PiggyBank0{36%{transform:none}48%{transform:scale(1.05,.9)}64%{transform:scale(.98,1.04)}}.pipPixel_PiggyBank0{transform-origin:11px 21px;animation:pipPixel_PiggyBank0 1.2s ease-in-out}}"}</style><path className="pipPixel_PiggyBank0" d="M5 12Q8 7 15 10L19 8V12L21.5 13V17L18 18L17 21H14L13 19H9L8 21H5L5.5 18Q3 15 5 12ZM5 13Q2 13 2 10M16 14V14.4M9 12H12"/><path className="pipPixel_PiggyBank1" d="M8 4.5A2.5 2.5 0 1 0 13 4.5A2.5 2.5 0 1 0 8 4.5"/>
          </g>
        ) : (
          <>
            <path d="M5 12Q8 7 15 10L19 8V12L21.5 13V17L18 18L17 21H14L13 19H9L8 21H5L5.5 18Q3 15 5 12ZM5 13Q2 13 2 10M16 14V14.4M9 12H12"/><path d="M8 4.5A2.5 2.5 0 1 0 13 4.5A2.5 2.5 0 1 0 8 4.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const PiggyBank = PiggyBankIcon;
export default PiggyBankIcon;
