"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const BotIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BotIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Bot0{16%{transform:rotate(-5.75deg)}45%{transform:rotate(23deg)}68%{transform:rotate(-3.22deg)}86%{transform:none}}.pipPixel_Bot0{transform-origin:12px 7px;animation:pipPixel_Bot0 1.25s ease-in-out}@keyframes pipPixel_Bot1{12%{transform:none}19%{transform:scaleY(.1)}26%{transform:none}50%{transform:translateX(1px)}72%{transform:translateX(1px)}}.pipPixel_Bot1{transform-origin:12px 12px;animation:pipPixel_Bot1 1.25s ease-in-out}@keyframes pipPixel_Bot2{40%{transform:none}62%{transform:scale(1.35,1.5)}}.pipPixel_Bot2{transform-origin:12px 16px;animation:pipPixel_Bot2 1.25s ease-in-out}}"}</style><path d="M8 7h8q4 0 4 4v5q0 4 -4 4h-8q-4 0 -4 -4v-5q0 -4 4 -4Z"/><path className="pipPixel_Bot0" d="M12 7V3h-2"/><path d="M2 12v3"/><path d="M22 12v3"/><path className="pipPixel_Bot1" d="M9 11v2"/><path className="pipPixel_Bot1" d="M15 11v2"/><path className="pipPixel_Bot2" d="M10.5 16.5q1.5 1 3 0"/>
          </g>
        ) : (
          <>
            <path d="M8 7h8q4 0 4 4v5q0 4 -4 4h-8q-4 0 -4 -4v-5q0 -4 4 -4ZM12 7V3h-2M2 12v3M22 12v3M9 11v2M15 11v2M10.5 16.5q1.5 1 3 0"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Bot = BotIcon;
export default BotIcon;
