"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const ToastPalIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ToastPalIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_ToastPal0{12%{transform:scale(1.04,.91)}31%{transform:translateY(-1.9px)}52%{transform:scale(1.04,.95)}}.pipPixel_ToastPal0{transform-origin:12px 21px;animation:pipPixel_ToastPal0 1.2s ease-in-out}@keyframes pipPixel_ToastPal1{12%{transform:scale(1.04,.91)}31%{transform:translateY(-1.9px)}52%{transform:scale(1.04,.95)}}.pipPixel_ToastPal1{transform-origin:12px 21px;animation:pipPixel_ToastPal1 1.2s ease-in-out}}"}</style><path className="pipPixel_ToastPal0" d="M5 11C-2 6 6 3 12 3C18 3 26 6 19 11V19Q19 21 17 21H7Q5 21 5 19Z"/><path className="pipPixel_ToastPal1" d="M9 11V12M15 11V12M10 15Q12 17 14 15"/>
          </g>
        ) : (
          <>
            <path d="M5 11C-2 6 6 3 12 3C18 3 26 6 19 11V19Q19 21 17 21H7Q5 21 5 19Z"/><path d="M9 11V12M15 11V12M10 15Q12 17 14 15"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const ToastPal = ToastPalIcon;
export default ToastPalIcon;
