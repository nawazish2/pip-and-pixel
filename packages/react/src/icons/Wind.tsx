"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const WindIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function WindIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Wind0{0%{transform:none}22%{transform:translateX(-1px) scaleX(.82)}45%{transform:translateX(.4px)}}.pipPixel_Wind0{transform-origin:12px 12px;animation:pipPixel_Wind0 1.2s ease-in-out}@keyframes pipPixel_Wind1{12%{transform:none}34%{transform:translateX(-1px) scaleX(.82)}57%{transform:translateX(.4px)}}.pipPixel_Wind1{transform-origin:12px 12px;animation:pipPixel_Wind1 1.2s ease-in-out}@keyframes pipPixel_Wind2{24%{transform:none}46%{transform:translateX(-1px) scaleX(.82)}69%{transform:translateX(.4px)}}.pipPixel_Wind2{transform-origin:12px 12px;animation:pipPixel_Wind2 1.2s ease-in-out}}"}</style><path className="pipPixel_Wind0" d="M3 8H12A3 3 0 1 0 9 5"/><path className="pipPixel_Wind1" d="M5 12H19A2.5 2.5 0 1 0 17 8"/><path className="pipPixel_Wind2" d="M3 16H14A2.5 2.5 0 1 1 11.5 19"/>
          </g>
        ) : (
          <>
            <path d="M3 8H12A3 3 0 1 0 9 5"/><path d="M5 12H19A2.5 2.5 0 1 0 17 8"/><path d="M3 16H14A2.5 2.5 0 1 1 11.5 19"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Wind = WindIcon;
export default WindIcon;
