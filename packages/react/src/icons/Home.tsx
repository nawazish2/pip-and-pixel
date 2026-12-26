"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const HomeIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function HomeIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Home0{30%{transform:translateY(-1.5px)}55%{transform:translateY(.6px)}}.pipPixel_Home0{transform-origin:12px 11px;animation:pipPixel_Home0 1.25s ease-in-out}@keyframes pipPixel_Home1{30%{transform:scaleY(1.08)}55%{transform:scaleY(.94)}75%{transform:scaleY(1.02)}}.pipPixel_Home1{transform-origin:12px 21px;animation:pipPixel_Home1 1.25s ease-in-out}}"}</style><path className="pipPixel_Home0" d="M2.5 11 10 4Q11.5 2.6 13.2 3.9L21.5 10"/><path className="pipPixel_Home1" d="M4.5 9.5V17Q4.5 21 8 21H9V16Q9 13 12 13T15 16V21H16.5Q20 21 20 17V9"/>
          </g>
        ) : (
          <>
            <path d="M2.5 11 10 4Q11.5 2.6 13.2 3.9L21.5 10"/><path d="M4.5 9.5V17Q4.5 21 8 21H9V16Q9 13 12 13T15 16V21H16.5Q20 21 20 17V9"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Home = HomeIcon;
export default HomeIcon;
