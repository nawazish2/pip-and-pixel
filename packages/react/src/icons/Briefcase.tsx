"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const BriefcaseIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BriefcaseIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Briefcase0{16%{transform:rotate(-1.5deg)}45%{transform:rotate(6deg)}68%{transform:rotate(-0.8400000000000001deg)}86%{transform:none}}.pipPixel_Briefcase0{transform-origin:12px 5px;animation:pipPixel_Briefcase0 1.25s ease-in-out}}"}</style><path className="pipPixel_Briefcase0" d="M5 7h14q3 0 3 3v7q0 3 -3 3h-14q-3 0 -3 -3v-7q0 -3 3 -3Z"/><path className="pipPixel_Briefcase0" d="M9 7V5Q9 3 11 3H13Q15 3 15 5V7"/><path className="pipPixel_Briefcase0" d="M2 11Q12 16 22 11"/><path className="pipPixel_Briefcase0" d="M12 12v3"/>
          </g>
        ) : (
          <>
            <path d="M5 7h14q3 0 3 3v7q0 3 -3 3h-14q-3 0 -3 -3v-7q0 -3 3 -3ZM9 7V5Q9 3 11 3H13Q15 3 15 5V7M2 11Q12 16 22 11M12 12v3"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Briefcase = BriefcaseIcon;
export default BriefcaseIcon;
