"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const TicketIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function TicketIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Ticket0{10%{opacity:1}25%{opacity:.12}48%{opacity:1}}.pipPixel_Ticket0{transform-origin:12px 12px;animation:pipPixel_Ticket0 1.25s ease-in-out}@keyframes pipPixel_Ticket1{20%{opacity:1}35%{opacity:.12}58%{opacity:1}}.pipPixel_Ticket1{transform-origin:12px 12px;animation:pipPixel_Ticket1 1.25s ease-in-out}@keyframes pipPixel_Ticket2{30%{opacity:1}45%{opacity:.12}68%{opacity:1}}.pipPixel_Ticket2{transform-origin:12px 12px;animation:pipPixel_Ticket2 1.25s ease-in-out}}"}</style><path d="M4 5H20Q22 5 22 7V9A3 3 0 0 0 22 15V17Q22 19 20 19H4Q2 19 2 17V15A3 3 0 0 0 2 9V7Q2 5 4 5Z"/><path className="pipPixel_Ticket0" d="M15 6v2"/><path className="pipPixel_Ticket1" d="M15 11v2"/><path className="pipPixel_Ticket2" d="M15 16v2"/>
          </g>
        ) : (
          <>
            <path d="M4 5H20Q22 5 22 7V9A3 3 0 0 0 22 15V17Q22 19 20 19H4Q2 19 2 17V15A3 3 0 0 0 2 9V7Q2 5 4 5ZM15 6v2M15 11v2M15 16v2"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Ticket = TicketIcon;
export default TicketIcon;
