"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const CalendarCheckIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CalendarCheckIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_CalendarCheck0{0%{stroke-dasharray:64;stroke-dashoffset:0}14%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}15%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}59%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_CalendarCheck0{transform-origin:12px 12px;animation:pipPixel_CalendarCheck0 1.25s ease-in-out}}"}</style><path d="M6 5h12q3 0 3 3v10q0 3 -3 3h-12q-3 0 -3 -3v-10q0 -3 3 -3Z"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3 10h18"/><path className="pipPixel_CalendarCheck0" d="M9 15l2 2 4-4"/>
          </g>
        ) : (
          <>
            <path d="M6 5h12q3 0 3 3v10q0 3 -3 3h-12q-3 0 -3 -3v-10q0 -3 3 -3ZM8 3v4M16 3v4M3 10h18M9 15l2 2 4-4"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const CalendarCheck = CalendarCheckIcon;
export default CalendarCheckIcon;
