"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const BroadcastIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BroadcastIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Broadcast0{0%{opacity:1}15%{opacity:.12}38%{opacity:1}}.pipPixel_Broadcast0{transform-origin:12px 12px;animation:pipPixel_Broadcast0 1.25s ease-in-out}@keyframes pipPixel_Broadcast1{12%{opacity:1}27%{opacity:.12}50%{opacity:1}}.pipPixel_Broadcast1{transform-origin:12px 12px;animation:pipPixel_Broadcast1 1.25s ease-in-out}@keyframes pipPixel_Broadcast2{24%{opacity:1}39%{opacity:.12}62%{opacity:1}}.pipPixel_Broadcast2{transform-origin:12px 12px;animation:pipPixel_Broadcast2 1.25s ease-in-out}}"}</style><path className="pipPixel_Broadcast0" d="M10.5 12a1.5 1.5 0 1 0 3.0 0a1.5 1.5 0 1 0 -3.0 0"/><path className="pipPixel_Broadcast1" d="M8 8q-4 4 0 8"/><path className="pipPixel_Broadcast1" d="M16 8q4 4 0 8"/><path className="pipPixel_Broadcast2" d="M5 5q-6 7 0 14"/><path className="pipPixel_Broadcast2" d="M19 5q6 7 0 14"/>
          </g>
        ) : (
          <>
            <path d="M10.5 12a1.5 1.5 0 1 0 3.0 0a1.5 1.5 0 1 0 -3.0 0M8 8q-4 4 0 8M16 8q4 4 0 8M5 5q-6 7 0 14M19 5q6 7 0 14"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Broadcast = BroadcastIcon;
export default BroadcastIcon;
