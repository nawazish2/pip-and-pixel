"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const BookmarkIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BookmarkIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Bookmark0{20%{transform:translateY(-1.3px)}44%{transform:scaleY(1.09)}62%{transform:scaleY(.95)}}.pipPixel_Bookmark0{transform-origin:12px 4px;animation:pipPixel_Bookmark0 1.25s ease-in-out}}"}</style><path className="pipPixel_Bookmark0" d="M5.5 20.5V6.8Q5.5 4 8 3.8L15.5 3Q18.5 2.8 18.5 6V20L12 15.7ZM9.5 8.5L14.5 8"/>
          </g>
        ) : (
          <>
            <path d="M5.5 20.5V6.8Q5.5 4 8 3.8L15.5 3Q18.5 2.8 18.5 6V20L12 15.7ZM9.5 8.5L14.5 8"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Bookmark = BookmarkIcon;
export default BookmarkIcon;
