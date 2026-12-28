"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const EqualizerIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function EqualizerIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Equalizer0{20%,65%{transform:scaleY(2.6)}}.pipPixel_Equalizer0{transform-origin:12px 12px;animation:pipPixel_Equalizer0 1.2s ease-in-out}@keyframes pipPixel_Equalizer1{25%{transform:scaleY(.55)}55%{transform:scaleY(1.45)}}.pipPixel_Equalizer1{transform-origin:12px 12px;animation:pipPixel_Equalizer1 1.2s ease-in-out}@keyframes pipPixel_Equalizer2{32%{transform:scaleY(.3)}68%{transform:scaleY(.7)}}.pipPixel_Equalizer2{transform-origin:12px 12px;animation:pipPixel_Equalizer2 1.2s ease-in-out}}"}</style><path className="pipPixel_Equalizer0" d="M3 10V14M21 10V14"/><path className="pipPixel_Equalizer1" d="M7.5 6V18M16.5 8V16"/><path className="pipPixel_Equalizer2" d="M12 3V21"/>
          </g>
        ) : (
          <>
            <path d="M3 10V14M21 10V14"/><path d="M7.5 6V18M16.5 8V16"/><path d="M12 3V21"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Equalizer = EqualizerIcon;
export default EqualizerIcon;
