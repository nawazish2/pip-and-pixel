"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SparkleIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SparkleIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Sparkle0{35%{transform:scale(1.12)}70%{transform:scale(.96)}100%{transform:none}}.pipPixel_Sparkle0{transform-origin:10px 13px;animation:pipPixel_Sparkle0 1.2s ease-in-out}@keyframes pipPixel_Sparkle1{40%{transform:scale(1.22) rotate(45deg)}100%{transform:scale(1) rotate(90deg)}}.pipPixel_Sparkle1{transform-origin:18px 5.5px;animation:pipPixel_Sparkle1 1.2s ease-in-out}}"}</style><path className="pipPixel_Sparkle0" d="M10 4Q11 13 18 14 11 15 10 22 9 15 2 14 9 13 10 4Z"/><path className="pipPixel_Sparkle1" d="M18 2v7M14.5 5.5h7"/>
          </g>
        ) : (
          <>
            <path d="M10 4Q11 13 18 14 11 15 10 22 9 15 2 14 9 13 10 4ZM18 2v7M14.5 5.5h7"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Sparkle = SparkleIcon;
export default SparkleIcon;
