"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const LockIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function LockIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Lock0{25%{transform:translateY(-2px)}55%{transform:translateY(.8px)}80%{transform:none}}.pipPixel_Lock0{transform-origin:12px 10px;animation:pipPixel_Lock0 1.1s ease-in-out}@keyframes pipPixel_Lock1{45%{transform:none}65%{transform:scale(1.04,.96)}100%{transform:none}}.pipPixel_Lock1{transform-origin:12px 16px;animation:pipPixel_Lock1 1.1s ease-in-out}}"}</style><path className="pipPixel_Lock0" d="M8 10.5V7.5A4 4 0 0 1 16 7.5V10.5"/><rect className="pipPixel_Lock1" x="4.5" y="10.5" width="15" height="10" rx="2.5"/>
          </g>
        ) : (
          <>
            <rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5A4 4 0 0 1 16 7.5V10.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Lock = LockIcon;
export default LockIcon;
