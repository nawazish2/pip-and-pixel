"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const MailIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MailIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Mail0{25%{transform:translateY(-1.8px) rotate(-3deg)}60%{transform:translateY(.5px) rotate(2deg)}100%{transform:none}}.pipPixel_Mail0{transform-origin:12px 12px;animation:pipPixel_Mail0 1.15s ease-in-out}}"}</style><path className="pipPixel_Mail0" d="M3 8q0-3 3-3h12q3 0 3 3v8q0 3-3 3H6q-3 0-3-3ZM4 6l6.5 6q1.5 1.3 3 0L20 6"/>
          </g>
        ) : (
          <>
            <path d="M3 8q0-3 3-3h12q3 0 3 3v8q0 3-3 3H6q-3 0-3-3ZM4 6l6.5 6q1.5 1.3 3 0L20 6"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Mail = MailIcon;
export default MailIcon;
