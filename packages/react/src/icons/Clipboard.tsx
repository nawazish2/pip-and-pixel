"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const ClipboardIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ClipboardIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Clipboard0{0%{transform:none}12%{transform:scale(1.04,.94)}30%{transform:translateY(-0.8px)}46%{transform:scale(1.03,.96)}60%{transform:none}}.pipPixel_Clipboard0{transform-origin:12px 7px;animation:pipPixel_Clipboard0 1.25s ease-in-out}@keyframes pipPixel_Clipboard1{10%{stroke-dasharray:64;stroke-dashoffset:0}24%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}25%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}69%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_Clipboard1{transform-origin:12px 12px;animation:pipPixel_Clipboard1 1.25s ease-in-out}@keyframes pipPixel_Clipboard2{24%{stroke-dasharray:64;stroke-dashoffset:0}38%{stroke-dasharray:64;stroke-dashoffset:64;opacity:0}39%{stroke-dasharray:64;stroke-dashoffset:64;opacity:1}83%{stroke-dasharray:64;stroke-dashoffset:0}}.pipPixel_Clipboard2{transform-origin:12px 12px;animation:pipPixel_Clipboard2 1.25s ease-in-out}}"}</style><path d="M8 5H6Q4 5 4 7V19Q4 21 6 21H18Q20 21 20 19V7Q20 5 18 5H16"/><path className="pipPixel_Clipboard0" d="M9.5 2h5.0q1.5 0 1.5 1.5v2.0q0 1.5 -1.5 1.5h-5.0q-1.5 0 -1.5 -1.5v-2.0q0 -1.5 1.5 -1.5Z"/><path className="pipPixel_Clipboard1" d="M8 12h8"/><path className="pipPixel_Clipboard2" d="M8 16h5"/>
          </g>
        ) : (
          <>
            <path d="M8 5H6Q4 5 4 7V19Q4 21 6 21H18Q20 21 20 19V7Q20 5 18 5H16M9.5 2h5.0q1.5 0 1.5 1.5v2.0q0 1.5 -1.5 1.5h-5.0q-1.5 0 -1.5 -1.5v-2.0q0 -1.5 1.5 -1.5ZM8 12h8M8 16h5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Clipboard = ClipboardIcon;
export default ClipboardIcon;
