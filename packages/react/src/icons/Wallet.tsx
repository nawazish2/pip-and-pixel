"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const WalletIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function WalletIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Wallet1{32%{transform:translateX(1px) scaleX(.65)}61%{transform:scaleX(1.08)}}.pipPixel_Wallet1{transform-origin:21px 14px;animation:pipPixel_Wallet1 1.2s ease-in-out}}"}</style><path d="M20 10V8Q20 7 18 7H5Q2 7 4 5L16 2V7M3.5 6V18Q3.5 21 7 21H18Q20 21 20 19V17"/><path className="pipPixel_Wallet1" d="M21 11H16A3 3 0 0 0 16 17H21ZM16.5 14H17"/>
          </g>
        ) : (
          <>
            <path d="M20 10V8Q20 7 18 7H5Q2 7 4 5L16 2V7M3.5 6V18Q3.5 21 7 21H18Q20 21 20 19V17"/><path d="M21 11H16A3 3 0 0 0 16 17H21ZM16.5 14H17"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Wallet = WalletIcon;
export default WalletIcon;
