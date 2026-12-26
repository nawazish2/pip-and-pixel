"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const CopyIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function CopyIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Copy0{25%{transform:translate(1.8px,-1.8px)}65%{transform:translate(-.4px,.4px)}100%{transform:none}}.pipPixel_Copy0{transform-origin:15px 15px;animation:pipPixel_Copy0 1.15s ease-in-out}}"}</style><path d="M6 15H5Q3 15 3 12V6Q3 4 5 4L12 3Q15 3 15 6"/><path className="pipPixel_Copy0" d="M9 12Q9 10 11 10L18 9Q21 9 21 12V18Q21 21 18 21H12Q9 21 9 18Z"/>
          </g>
        ) : (
          <>
            <path d="M6 15H5Q3 15 3 12V6Q3 4 5 4L12 3Q15 3 15 6M9 12Q9 10 11 10L18 9Q21 9 21 12V18Q21 21 18 21H12Q9 21 9 18Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Copy = CopyIcon;
export default CopyIcon;
