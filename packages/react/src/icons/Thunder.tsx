"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const ThunderIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ThunderIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Thunder1{15%,37%{opacity:.15;transform:scale(.8)}23%,45%{opacity:1;transform:scale(1.05)}}.pipPixel_Thunder1{transform-origin:12px 16px;animation:pipPixel_Thunder1 1.2s ease-in-out}}"}</style><path d="M6 14A4 4 0 0 1 6 6A6 6 0 0 1 17.5 7A3.5 3.5 0 1 1 18 14H16"/><path className="pipPixel_Thunder1" d="M13 10L9 16H14L10 22"/>
          </g>
        ) : (
          <>
            <path d="M6 14A4 4 0 0 1 6 6A6 6 0 0 1 17.5 7A3.5 3.5 0 1 1 18 14H16"/><path d="M13 10L9 16H14L10 22"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Thunder = ThunderIcon;
export default ThunderIcon;
