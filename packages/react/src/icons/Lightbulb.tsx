"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const LightbulbIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function LightbulbIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Lightbulb0{5%{opacity:1}20%{opacity:.12}43%{opacity:1}}.pipPixel_Lightbulb0{transform-origin:12px 12px;animation:pipPixel_Lightbulb0 1.25s ease-in-out}@keyframes pipPixel_Lightbulb1{21%{opacity:1}36%{opacity:.12}59%{opacity:1}}.pipPixel_Lightbulb1{transform-origin:12px 12px;animation:pipPixel_Lightbulb1 1.25s ease-in-out}}"}</style><path d="M9 17C9 13 5 14 5 9A7 7 0 0 1 19 9C19 14 15 13 15 17Z"/><path d="M10 21h4"/><path className="pipPixel_Lightbulb0" d="M12 17v-6"/><path className="pipPixel_Lightbulb1" d="M10 9l2 2 2-2"/>
          </g>
        ) : (
          <>
            <path d="M9 17C9 13 5 14 5 9A7 7 0 0 1 19 9C19 14 15 13 15 17ZM10 21h4M12 17v-6M10 9l2 2 2-2"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Lightbulb = LightbulbIcon;
export default LightbulbIcon;
