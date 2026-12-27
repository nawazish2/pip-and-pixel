"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const AirplaneIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function AirplaneIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Airplane0{20%{transform:scale(.9) translateY(1px)}49%{transform:translateY(-1.2px) rotate(10deg) scale(.94)}71%{transform:rotate(-3deg)}}.pipPixel_Airplane0{transform-origin:12px 12px;animation:pipPixel_Airplane0 1.25s ease-in-out}}"}</style><path className="pipPixel_Airplane0" d="M10 10L3 14V17L10 15L11 18L8 21H16L13 18L14 15L21 17V14L14 10Q14 2 12 2T10 10Z"/>
          </g>
        ) : (
          <>
            <path d="M10 10L3 14V17L10 15L11 18L8 21H16L13 18L14 15L21 17V14L14 10Q14 2 12 2T10 10Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Airplane = AirplaneIcon;
export default AirplaneIcon;
