"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SleepyCloudIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SleepyCloudIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_SleepyCloud0{48%{transform:scale(.98,1.07)}}.pipPixel_SleepyCloud0{transform-origin:12px 19px;animation:pipPixel_SleepyCloud0 1.25s ease-in-out}@keyframes pipPixel_SleepyCloud1{50%{transform:translate(1px,-1.7px) scale(.9);opacity:0}51%{transform:translate(-1px,2px);opacity:0}}.pipPixel_SleepyCloud1{transform-origin:19px 4px;animation:pipPixel_SleepyCloud1 1.25s ease-in-out}}"}</style><path className="pipPixel_SleepyCloud0" d="M6 19C0 18 1 10 6 10C6 3 17 3 17 10C23 9 24 19 18 19Z"/><path className="pipPixel_SleepyCloud0" d="M8 13q1 2 2 0"/><path className="pipPixel_SleepyCloud0" d="M14 13q1 2 2 0"/><path className="pipPixel_SleepyCloud1" d="M18 3h3l-3 3h3"/>
          </g>
        ) : (
          <>
            <path d="M6 19C0 18 1 10 6 10C6 3 17 3 17 10C23 9 24 19 18 19ZM8 13q1 2 2 0M14 13q1 2 2 0M18 3h3l-3 3h3"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const SleepyCloud = SleepyCloudIcon;
export default SleepyCloudIcon;
