"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const NotificationIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function NotificationIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Notification0{17%{transform:rotate(13deg)}38%{transform:rotate(-12deg)}58%{transform:rotate(7deg)}78%{transform:rotate(-3deg)}}.pipPixel_Notification0{transform-origin:12px 3px;animation:pipPixel_Notification0 1.25s ease-in-out}@keyframes pipPixel_Notification1{24%{transform:rotate(9deg)}46%{transform:rotate(-8deg)}66%{transform:rotate(4deg)}}.pipPixel_Notification1{transform-origin:12px 3px;animation:pipPixel_Notification1 1.25s ease-in-out}}"}</style><path className="pipPixel_Notification0" d="M10.7 4V3Q10.7 2 12 2T13.3 4M4 17C8 12 3 5 11.7 4.2C20 3.5 16.6 11 20 16.1Q12 17.9 4 17Z"/><path className="pipPixel_Notification1" d="M10 20Q12 22.5 14 19.9"/>
          </g>
        ) : (
          <>
            <path d="M10.7 4V3Q10.7 2 12 2T13.3 4M4 17C8 12 3 5 11.7 4.2C20 3.5 16.6 11 20 16.1Q12 17.9 4 17Z"/><path d="M10 20Q12 22.5 14 19.9"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Notification = NotificationIcon;
export default NotificationIcon;
