"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TargetIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TargetIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Target0{32%{transform:translate(1.5px,-1.5px) scale(.91)}43%{transform:translate(-1px,1px)}59%{transform:none}}.pipPixel_Target0{transform-origin:11px 13px;animation:pipPixel_Target0 1.25s ease-in-out}@keyframes pipPixel_Target1{35%{opacity:1}50%{opacity:.12}73%{opacity:1}}.pipPixel_Target1{transform-origin:12px 12px;animation:pipPixel_Target1 1.25s ease-in-out}}"}</style><path d="M2 13a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path className="pipPixel_Target1" d="M15 13a4 4 0 1 1-4-4"/><path className="pipPixel_Target0" d="M11 13L21 3"/><path className="pipPixel_Target0" d="M16 8V4"/><path className="pipPixel_Target0" d="M16 8h4"/>
          </g>
        ) : (
          <>
            <path d="M2 13a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M15 13a4 4 0 1 1-4-4M11 13L21 3M16 8V4M16 8h4"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Target = TargetIcon;
export default TargetIcon;
