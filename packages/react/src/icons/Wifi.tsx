"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const WifiIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function WifiIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Wifi0{26%{opacity:1}41%{opacity:.12}64%{opacity:1}}.pipPixel_Wifi0{transform-origin:12px 12px;animation:pipPixel_Wifi0 1.25s ease-in-out}@keyframes pipPixel_Wifi1{13%{opacity:1}28%{opacity:.12}51%{opacity:1}}.pipPixel_Wifi1{transform-origin:12px 12px;animation:pipPixel_Wifi1 1.25s ease-in-out}@keyframes pipPixel_Wifi2{0%{opacity:1}15%{opacity:.12}38%{opacity:1}}.pipPixel_Wifi2{transform-origin:12px 12px;animation:pipPixel_Wifi2 1.25s ease-in-out}}"}</style><path className="pipPixel_Wifi0" d="M2 8Q12-1 22 8"/><path className="pipPixel_Wifi1" d="M5 12Q12 6 19 12"/><path className="pipPixel_Wifi2" d="M8.5 16Q12 13 15.5 16"/><path d="M12 20h.1"/>
          </g>
        ) : (
          <>
            <path d="M2 8Q12-1 22 8M5 12Q12 6 19 12M8.5 16Q12 13 15.5 16M12 20h.1"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Wifi = WifiIcon;
export default WifiIcon;
