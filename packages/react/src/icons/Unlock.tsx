"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const UnlockIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function UnlockIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Unlock0{30%{transform:translateY(-2.2px) rotate(-10deg)}65%{transform:translateY(.4px) rotate(2deg)}100%{transform:none}}.pipPixel_Unlock0{transform-origin:8px 10.5px;animation:pipPixel_Unlock0 1.15s ease-in-out}}"}</style><path className="pipPixel_Unlock0" d="M8 10.5V7.5A4 4 0 0 1 15.5 5.6"/><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/>
          </g>
        ) : (
          <>
            <rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5A4 4 0 0 1 15.5 5.6"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Unlock = UnlockIcon;
export default UnlockIcon;
