"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TrainIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TrainIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Train0{16%{transform:rotate(-1.0deg)}45%{transform:rotate(4deg)}68%{transform:rotate(-0.56deg)}86%{transform:none}}.pipPixel_Train0{transform-origin:12px 17px;animation:pipPixel_Train0 1.25s ease-in-out}}"}</style><path className="pipPixel_Train0" d="M9 3h6q4 0 4 4v7q0 4 -4 4h-6q-4 0 -4 -4v-7q0 -4 4 -4Z"/><path className="pipPixel_Train0" d="M5 11h14"/><path className="pipPixel_Train0" d="M9 7h6"/><path className="pipPixel_Train0" d="M8 14.5h.2"/><path className="pipPixel_Train0" d="M16 14.5h.2"/><path d="M9 18l-3 4"/><path d="M15 18l3 4"/>
          </g>
        ) : (
          <>
            <path d="M9 3h6q4 0 4 4v7q0 4 -4 4h-6q-4 0 -4 -4v-7q0 -4 4 -4ZM5 11h14M9 7h6M8 14.5h.2M16 14.5h.2M9 18l-3 4M15 18l3 4"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Train = TrainIcon;
export default TrainIcon;
