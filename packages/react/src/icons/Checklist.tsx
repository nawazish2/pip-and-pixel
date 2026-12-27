"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const ChecklistIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ChecklistIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Checklist0{0%{stroke-dasharray:64;stroke-dashoffset:0}14%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}15%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}59%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_Checklist0{transform-origin:12px 12px;animation:pipPixel_Checklist0 1.25s ease-in-out}@keyframes pipPixel_Checklist1{19%{stroke-dasharray:64;stroke-dashoffset:0}33%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}34%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}78%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_Checklist1{transform-origin:12px 12px;animation:pipPixel_Checklist1 1.25s ease-in-out}}"}</style><path className="pipPixel_Checklist0" d="M3 6l2 2 3-4"/><path className="pipPixel_Checklist1" d="M3 13l2 2 3-4"/><path d="M12 6h9"/><path d="M12 13h9"/><path d="M12 20h6"/><path d="M5 20h.1"/>
          </g>
        ) : (
          <>
            <path d="M3 6l2 2 3-4M3 13l2 2 3-4M12 6h9M12 13h9M12 20h6M5 20h.1"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Checklist = ChecklistIcon;
export default ChecklistIcon;
