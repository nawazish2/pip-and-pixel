"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const MetronomeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MetronomeIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Metronome1{25%,75%{transform:rotate(-30deg)}50%{transform:none}}.pipPixel_Metronome1{transform-origin:12px 17px;animation:pipPixel_Metronome1 1.2s ease-in-out}}"}</style><path d="M3 21L7 3H17L21 21ZM7 17H17"/><path className="pipPixel_Metronome1" d="M12 17L15 6M12 10L16 11"/>
          </g>
        ) : (
          <>
            <path d="M3 21L7 3H17L21 21ZM7 17H17"/><path d="M12 17L15 6M12 10L16 11"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Metronome = MetronomeIcon;
export default MetronomeIcon;
