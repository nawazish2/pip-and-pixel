"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const UploadIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function UploadIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Upload0{22%{transform:translateY(1.2px)}52%{transform:translateY(-2.4px)}82%{transform:translateY(.4px)}100%{transform:none}}.pipPixel_Upload0{transform-origin:12px 10px;animation:pipPixel_Upload0 1.2s ease-in-out}}"}</style><path className="pipPixel_Upload0" d="M12 15V3M6.5 9L12 3L17.5 8"/><path d="M3 15.5Q3 21.5 8 21L16.5 20.2Q21 20 21 14.5"/>
          </g>
        ) : (
          <>
            <path d="M12 15V3M6.5 9L12 3L17.5 8M3 15.5Q3 21.5 8 21L16.5 20.2Q21 20 21 14.5"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Upload = UploadIcon;
export default UploadIcon;
