"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TypingIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TypingIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Typing0{10%{transform:none}22%{transform:scale(1.04,.94)}40%{transform:translateY(-2.5px)}56%{transform:scale(1.03,.96)}70%{transform:none}}.pipPixel_Typing0{transform-origin:7px 11px;animation:pipPixel_Typing0 1.25s ease-in-out}@keyframes pipPixel_Typing1{20%{transform:none}32%{transform:scale(1.04,.94)}50%{transform:translateY(-2.5px)}66%{transform:scale(1.03,.96)}80%{transform:none}}.pipPixel_Typing1{transform-origin:12px 11px;animation:pipPixel_Typing1 1.25s ease-in-out}@keyframes pipPixel_Typing2{30%{transform:none}42%{transform:scale(1.04,.94)}60%{transform:translateY(-2.5px)}76%{transform:scale(1.03,.96)}90%{transform:none}}.pipPixel_Typing2{transform-origin:17px 11px;animation:pipPixel_Typing2 1.25s ease-in-out}}"}</style><path d="M8 19L3 22L4 16Q2 14 2 11C2 0 22 0 22 11Q22 20 8 19Z"/><path className="pipPixel_Typing0" d="M7 11h.2"/><path className="pipPixel_Typing1" d="M12 11h.2"/><path className="pipPixel_Typing2" d="M17 11h.2"/>
          </g>
        ) : (
          <>
            <path d="M8 19L3 22L4 16Q2 14 2 11C2 0 22 0 22 11Q22 20 8 19ZM7 11h.2M12 11h.2M17 11h.2"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Typing = TypingIcon;
export default TypingIcon;
