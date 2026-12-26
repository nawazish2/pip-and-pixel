"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const KeyIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function KeyIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Key0{32%{transform:rotate(-22deg)}68%{transform:rotate(8deg)}100%{transform:none}}.pipPixel_Key0{transform-origin:8px 15px;animation:pipPixel_Key0 1.2s ease-in-out}}"}</style><g className="pipPixel_Key0"><circle cx="8" cy="15" r="4"/><path d="M11 12L19.5 3.5M16.5 6.5L19 9M14 9L16.5 11.5"/></g>
          </g>
        ) : (
          <>
            <circle cx="8" cy="15" r="4"/><path d="M11 12L19.5 3.5M16.5 6.5L19 9M14 9L16.5 11.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Key = KeyIcon;
export default KeyIcon;
