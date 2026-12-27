"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SuitcaseIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SuitcaseIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Suitcase0{33%{transform:scaleY(.2)}60%{transform:scaleY(1.27)}}.pipPixel_Suitcase0{transform-origin:12px 6px;animation:pipPixel_Suitcase0 1.25s ease-in-out}}"}</style><path d="M7 6h10q3 0 3 3v8q0 3 -3 3h-10q-3 0 -3 -3v-8q0 -3 3 -3Z"/><path className="pipPixel_Suitcase0" d="M9 6V3H15V6"/><path d="M8 20v2"/><path d="M16 20v2"/><path d="M9 10v6"/><path d="M15 10v6"/>
          </g>
        ) : (
          <>
            <path d="M7 6h10q3 0 3 3v8q0 3 -3 3h-10q-3 0 -3 -3v-8q0 -3 3 -3ZM9 6V3H15V6M8 20v2M16 20v2M9 10v6M15 10v6"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Suitcase = SuitcaseIcon;
export default SuitcaseIcon;
