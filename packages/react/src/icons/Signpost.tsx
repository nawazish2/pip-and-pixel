"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SignpostIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SignpostIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Signpost0{16%{transform:rotate(-2.25deg)}45%{transform:rotate(9deg)}68%{transform:rotate(-1.2600000000000002deg)}86%{transform:none}}.pipPixel_Signpost0{transform-origin:12px 7px;animation:pipPixel_Signpost0 1.25s ease-in-out}@keyframes pipPixel_Signpost1{16%{transform:rotate(2.25deg)}45%{transform:rotate(-9deg)}68%{transform:rotate(1.2600000000000002deg)}86%{transform:none}}.pipPixel_Signpost1{transform-origin:12px 16px;animation:pipPixel_Signpost1 1.25s ease-in-out}}"}</style><path d="M12 2v2"/><path d="M12 10v3"/><path d="M12 19v3"/><path className="pipPixel_Signpost0" d="M5 4H18L21 7L18 10H5Z"/><path className="pipPixel_Signpost1" d="M19 13H6L3 16L6 19H19Z"/>
          </g>
        ) : (
          <>
            <path d="M12 2v2M12 10v3M12 19v3M5 4H18L21 7L18 10H5ZM19 13H6L3 16L6 19H19Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Signpost = SignpostIcon;
export default SignpostIcon;
