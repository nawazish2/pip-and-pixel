"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const ReplyIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ReplyIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Reply0{20%{transform:translateX(1px) scale(.95)}42%{transform:translateX(-1.5px) scale(.94)}67%{transform:translateX(.4px)}}.pipPixel_Reply0{transform-origin:12px 12px;animation:pipPixel_Reply0 1.25s ease-in-out}}"}</style><path className="pipPixel_Reply0" d="M10 5L2 12L10 19V14Q17 13 22 19Q21 8 10 9Z"/>
          </g>
        ) : (
          <>
            <path d="M10 5L2 12L10 19V14Q17 13 22 19Q21 8 10 9Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Reply = ReplyIcon;
export default ReplyIcon;
