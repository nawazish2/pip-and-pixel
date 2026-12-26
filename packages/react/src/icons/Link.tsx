"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const LinkIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function LinkIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Link0{30%{transform:translate(1.2px,-1.2px)}65%{transform:translate(-.4px,.4px)}100%{transform:none}}.pipPixel_Link0{animation:pipPixel_Link0 1.15s ease-in-out}@keyframes pipPixel_Link1{30%{transform:translate(-1.2px,1.2px)}65%{transform:translate(.4px,-.4px)}100%{transform:none}}.pipPixel_Link1{animation:pipPixel_Link1 1.15s ease-in-out}}"}</style><path className="pipPixel_Link0" d="M9 14.5Q6 11 10 7L13 4A5 5 0 0 1 20 11L18.5 12.5"/><path className="pipPixel_Link1" d="M15 9.5Q18 13 14 17L11 20A5 5 0 0 1 4 13L5.5 11.5"/>
          </g>
        ) : (
          <>
            <path d="M9 14.5Q6 11 10 7L13 4A5 5 0 0 1 20 11L18.5 12.5M15 9.5Q18 13 14 17L11 20A5 5 0 0 1 4 13L5.5 11.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Link = LinkIcon;
export default LinkIcon;
