"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const ArchiveIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function ArchiveIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Archive0{0%{transform:none}12%{transform:scale(1.04,.94)}30%{transform:translateY(-1.5px)}46%{transform:scale(1.03,.96)}60%{transform:none}}.pipPixel_Archive0{transform-origin:12px 8px;animation:pipPixel_Archive0 1.25s ease-in-out}@keyframes pipPixel_Archive1{12%{transform:none}24%{transform:scale(1.04,.94)}42%{transform:translateY(-1px)}58%{transform:scale(1.03,.96)}72%{transform:none}}.pipPixel_Archive1{transform-origin:12px 13px;animation:pipPixel_Archive1 1.25s ease-in-out}}"}</style><path className="pipPixel_Archive0" d="M4.0 3h16.0q1.5 0 1.5 1.5v2.0q0 1.5 -1.5 1.5h-16.0q-1.5 0 -1.5 -1.5v-2.0q0 -1.5 1.5 -1.5Z"/><path d="M4 8l1 11q0 2 2 2h10q2 0 2-2l1-11"/><path className="pipPixel_Archive1" d="M10 13h4"/>
          </g>
        ) : (
          <>
            <path d="M4.0 3h16.0q1.5 0 1.5 1.5v2.0q0 1.5 -1.5 1.5h-16.0q-1.5 0 -1.5 -1.5v-2.0q0 -1.5 1.5 -1.5ZM4 8l1 11q0 2 2 2h10q2 0 2-2l1-11M10 13h4"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Archive = ArchiveIcon;
export default ArchiveIcon;
