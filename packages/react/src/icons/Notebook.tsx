"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const NotebookIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function NotebookIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Notebook0{10%{transform:none}22%{transform:scale(1.04,.94)}40%{transform:translateY(-1px)}56%{transform:scale(1.03,.96)}70%{transform:none}}.pipPixel_Notebook0{transform-origin:5px 7px;animation:pipPixel_Notebook0 1.25s ease-in-out}@keyframes pipPixel_Notebook1{20%{transform:none}32%{transform:scale(1.04,.94)}50%{transform:translateY(-1px)}66%{transform:scale(1.03,.96)}80%{transform:none}}.pipPixel_Notebook1{transform-origin:5px 12px;animation:pipPixel_Notebook1 1.25s ease-in-out}@keyframes pipPixel_Notebook2{30%{transform:none}42%{transform:scale(1.04,.94)}60%{transform:translateY(-1px)}76%{transform:scale(1.03,.96)}90%{transform:none}}.pipPixel_Notebook2{transform-origin:5px 17px;animation:pipPixel_Notebook2 1.25s ease-in-out}}"}</style><path d="M7.5 3h10.0q2.5 0 2.5 2.5v13.0q0 2.5 -2.5 2.5h-10.0q-2.5 0 -2.5 -2.5v-13.0q0 -2.5 2.5 -2.5Z"/><path className="pipPixel_Notebook0" d="M3 7h4"/><path className="pipPixel_Notebook1" d="M3 12h4"/><path className="pipPixel_Notebook2" d="M3 17h4"/><path d="M11 8h5"/>
          </g>
        ) : (
          <>
            <path d="M7.5 3h10.0q2.5 0 2.5 2.5v13.0q0 2.5 -2.5 2.5h-10.0q-2.5 0 -2.5 -2.5v-13.0q0 -2.5 2.5 -2.5ZM3 7h4M3 12h4M3 17h4M11 8h5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Notebook = NotebookIcon;
export default NotebookIcon;
