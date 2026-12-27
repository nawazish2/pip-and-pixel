"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const MicIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MicIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Mic0{24%{transform:scaleY(.7)}46%{transform:scaleY(1.04)}67%{transform:scaleY(.91)}}.pipPixel_Mic0{transform-origin:12px 15px;animation:pipPixel_Mic0 1.25s ease-in-out}}"}</style><path className="pipPixel_Mic0" d="M12 2h0q3 0 3 3v7q0 3 -3 3h0q-3 0 -3 -3v-7q0 -3 3 -3Z"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v4"/><path d="M9 22h6"/>
          </g>
        ) : (
          <>
            <path d="M12 2h0q3 0 3 3v7q0 3 -3 3h0q-3 0 -3 -3v-7q0 -3 3 -3ZM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Mic = MicIcon;
export default MicIcon;
