"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const StickyNoteIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function StickyNoteIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_StickyNote0{40%{transform:translate(-1px,-1px) scale(1.26)}65%{transform:scale(.94)}}.pipPixel_StickyNote0{transform-origin:17px 17px;animation:pipPixel_StickyNote0 1.25s ease-in-out}}"}</style><path d="M4 6Q4 3 7 3H18Q21 3 21 6V14L14 21H7Q4 21 4 18Z"/><path className="pipPixel_StickyNote0" d="M14 21V16Q14 14 16 14H21"/><path d="M8 8h8"/><path d="M8 12h3"/>
          </g>
        ) : (
          <>
            <path d="M4 6Q4 3 7 3H18Q21 3 21 6V14L14 21H7Q4 21 4 18ZM14 21V16Q14 14 16 14H21M8 8h8M8 12h3"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const StickyNote = StickyNoteIcon;
export default StickyNoteIcon;
