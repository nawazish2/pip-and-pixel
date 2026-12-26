"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SearchIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SearchIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Search0{25%{transform:translate(-1.2px,1px) rotate(-6deg)}58%{transform:translate(1.1px,-.8px) rotate(4deg)}}.pipPixel_Search0{transform-origin:15px 15px;animation:pipPixel_Search0 1.25s ease-in-out}}"}</style><path className="pipPixel_Search0" d="M17.2 10.3A7 7 0 1 1 3.2 10.3A7 7 0 1 1 17.2 10.3ZM15.4 15.1L21 20.5M7.2 10Q7.6 7.8 10 7.3"/>
          </g>
        ) : (
          <>
            <path d="M17.2 10.3A7 7 0 1 1 3.2 10.3A7 7 0 1 1 17.2 10.3ZM15.4 15.1L21 20.5M7.2 10Q7.6 7.8 10 7.3"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Search = SearchIcon;
export default SearchIcon;
