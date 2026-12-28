"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const StampIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function StampIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Stamp0{20%{transform:translateY(-1px)}40%{transform:translateY(2px)}60%{transform:translateY(-.6px)}}.pipPixel_Stamp0{transform-origin:12px 18px;animation:pipPixel_Stamp0 1.2s ease-in-out}@keyframes pipPixel_Stamp1{20%{transform:translateY(-1px)}40%{transform:translateY(2px)}60%{transform:translateY(-.6px)}}.pipPixel_Stamp1{transform-origin:12px 13px;animation:pipPixel_Stamp1 1.2s ease-in-out}@keyframes pipPixel_Stamp2{0%,36%{transform:scaleX(.1);opacity:0}49%{transform:scaleX(1.1);opacity:1}}.pipPixel_Stamp2{transform-origin:12px 21px;animation:pipPixel_Stamp2 1.2s ease-in-out}}"}</style><path className="pipPixel_Stamp0" d="M3 17Q3 13 7 13H17Q21 13 21 17V18H3Z"/><path className="pipPixel_Stamp1" d="M9 13C10 10 8 9 8 6A4 4 0 0 1 16 6C16 9 14 10 15 13"/><path className="pipPixel_Stamp2" d="M5 21H19"/>
          </g>
        ) : (
          <>
            <path d="M3 17Q3 13 7 13H17Q21 13 21 17V18H3Z"/><path d="M9 13C10 10 8 9 8 6A4 4 0 0 1 16 6C16 9 14 10 15 13"/><path d="M5 21H19"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Stamp = StampIcon;
export default StampIcon;
