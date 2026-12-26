"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const AlertIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function AlertIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Alert0{18%{transform:rotate(-7deg)}36%{transform:rotate(7deg)}54%{transform:rotate(-4deg)}72%{transform:rotate(3deg)}100%{transform:none}}.pipPixel_Alert0{transform-origin:12px 14px;animation:pipPixel_Alert0 1.1s ease-in-out}}"}</style><path className="pipPixel_Alert0" d="M10.7 4.4L3.2 17.5Q2.5 18.8 4 19.5H20Q21.5 18.8 20.8 17.5L13.3 4.4Q12 2.5 10.7 4.4ZM12 9.5V13.5M12 16.5H12.01"/>
          </g>
        ) : (
          <>
            <path d="M10.7 4.4L3.2 17.5Q2.5 18.8 4 19.5H20Q21.5 18.8 20.8 17.5L13.3 4.4Q12 2.5 10.7 4.4ZM12 9.5V13.5M12 16.5H12.01"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Alert = AlertIcon;
export default AlertIcon;
