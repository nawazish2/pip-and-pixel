"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const MailOpenIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function MailOpenIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_MailOpen0{0%{transform:none}12%{transform:scale(1.04,.94)}30%{transform:translateY(-1.5px)}46%{transform:scale(1.03,.96)}60%{transform:none}}.pipPixel_MailOpen0{transform-origin:12px 21px;animation:pipPixel_MailOpen0 1.25s ease-in-out}}"}</style><path className="pipPixel_MailOpen0" d="M3 9L12 3L21 9V19Q21 21 19 21H5Q3 21 3 19Z"/><path className="pipPixel_MailOpen0" d="M3 10l9 5 9-5"/><path className="pipPixel_MailOpen0" d="M4 20l5-6"/><path className="pipPixel_MailOpen0" d="M20 20l-5-6"/>
          </g>
        ) : (
          <>
            <path d="M3 9L12 3L21 9V19Q21 21 19 21H5Q3 21 3 19ZM3 10l9 5 9-5M4 20l5-6M20 20l-5-6"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const MailOpen = MailOpenIcon;
export default MailOpenIcon;
