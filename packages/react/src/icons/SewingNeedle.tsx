"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SewingNeedleIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SewingNeedleIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_SewingNeedle1{42%{transform:scale(.72,.65)}74%{transform:scale(1.03,1.1)}}.pipPixel_SewingNeedle1{transform-origin:17px 7px;animation:pipPixel_SewingNeedle1 1.2s ease-in-out}}"}</style><path d="M3 21L16 4C19 0 24 5 20 8ZM17 7L18 6"/><path className="pipPixel_SewingNeedle1" d="M17 7C7 0 1 6 5 10M13 17C18 13 23 17 19 21"/>
          </g>
        ) : (
          <>
            <path d="M3 21L16 4C19 0 24 5 20 8ZM17 7L18 6"/><path d="M17 7C7 0 1 6 5 10M13 17C18 13 23 17 19 21"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const SewingNeedle = SewingNeedleIcon;
export default SewingNeedleIcon;
