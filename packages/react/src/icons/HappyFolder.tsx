"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const HappyFolderIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function HappyFolderIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_HappyFolder0{0%{transform:none}12%{transform:scale(1.04,.94)}30%{transform:translateY(-1.5px)}46%{transform:scale(1.03,.96)}60%{transform:none}}.pipPixel_HappyFolder0{transform-origin:12px 20px;animation:pipPixel_HappyFolder0 1.25s ease-in-out}@keyframes pipPixel_HappyFolder1{12%{transform:none}19%{transform:scaleY(.1)}26%{transform:none}50%{transform:translateX(1px)}72%{transform:translateX(1px)}}.pipPixel_HappyFolder1{transform-origin:12px 12.5px;animation:pipPixel_HappyFolder1 1.25s ease-in-out}@keyframes pipPixel_HappyFolder2{22%{transform:none}42%{transform:scale(1.45,1.5) translateY(-.6px)}74%{transform:scale(1.15)}}.pipPixel_HappyFolder2{transform-origin:12px 15px;animation:pipPixel_HappyFolder2 1.25s ease-in-out}}"}</style><path className="pipPixel_HappyFolder0" d="M3 17L2.5 7Q2.5 4 5 4H9L12 7L19 6.5Q22 6.5 21.5 10L21 17Q21 20 18 20H6Q3 20 3 17Z"/><path className="pipPixel_HappyFolder1" d="M8 12v1"/><path className="pipPixel_HappyFolder1" d="M16 12v1"/><path className="pipPixel_HappyFolder2" d="M10 15q2 2.5 4 0"/>
          </g>
        ) : (
          <>
            <path d="M3 17L2.5 7Q2.5 4 5 4H9L12 7L19 6.5Q22 6.5 21.5 10L21 17Q21 20 18 20H6Q3 20 3 17ZM8 12v1M16 12v1M10 15q2 2.5 4 0"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const HappyFolder = HappyFolderIcon;
export default HappyFolderIcon;
