"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const DownloadIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function DownloadIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Download0{21%{transform:translateY(-1.5px)}43%{transform:translateY(2px) scale(1.1,.75)}65%{transform:translateY(-.7px)}}.pipPixel_Download0{transform-origin:12px 15px;animation:pipPixel_Download0 1.25s ease-in-out}@keyframes pipPixel_Download1{30%{transform:none}48%{transform:scaleY(1.12)}69%{transform:scaleY(.97)}}.pipPixel_Download1{transform-origin:12px 15px;animation:pipPixel_Download1 1.25s ease-in-out}}"}</style><path className="pipPixel_Download0" d="M12 3V15M6.5 10.5L12 15.5L17.5 9.5"/><path className="pipPixel_Download1" d="M3 15.5Q3 21.5 8 21L16.5 20.2Q21 20 21 14.5"/>
          </g>
        ) : (
          <>
            <path d="M12 3V15M6.5 10.5L12 15.5L17.5 9.5"/><path d="M3 15.5Q3 21.5 8 21L16.5 20.2Q21 20 21 14.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Download = DownloadIcon;
export default DownloadIcon;
