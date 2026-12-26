"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SendIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SendIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Send0{20%{transform:translate(-1.2px,1.2px) scale(.95)}55%{transform:translate(2.4px,-2.4px) scale(1.04)}100%{transform:none}}.pipPixel_Send0{transform-origin:12px 12px;animation:pipPixel_Send0 1.15s ease-in-out}}"}</style><path className="pipPixel_Send0" d="M20.5 3.5L10.5 13.5M20.5 3.5L14 20.5L10.5 13.5L3.5 10Z"/>
          </g>
        ) : (
          <>
            <path d="M20.5 3.5L10.5 13.5M20.5 3.5L14 20.5L10.5 13.5L3.5 10Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Send = SendIcon;
export default SendIcon;
