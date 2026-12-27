"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const BookIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function BookIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Book0{40%{transform:scaleX(.55)}64%{transform:scaleX(1.06)}}.pipPixel_Book0{transform-origin:12px 12px;animation:pipPixel_Book0 1.25s ease-in-out}}"}</style><path className="pipPixel_Book0" d="M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20"/>
          </g>
        ) : (
          <>
            <path d="M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Book = BookIcon;
export default BookIcon;
