"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const SettingsIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function SettingsIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Settings0{0%,100%{stroke-dasharray:3 5 11 20}38%,56%{stroke-dasharray:10 5 4 20}}.pipPixel_Settings0{transform-origin:0 0;animation:pipPixel_Settings0 1.25s ease-in-out}@keyframes pipPixel_Settings1{0%,100%{stroke-dasharray:10 5 4 20}46%,64%{stroke-dasharray:3 5 11 20}}.pipPixel_Settings1{transform-origin:0 0;animation:pipPixel_Settings1 1.25s ease-in-out}@keyframes pipPixel_Settings2{38%,56%{transform:translate(7px,-.7px)}}.pipPixel_Settings2{transform-origin:8.5px 7.5px;animation:pipPixel_Settings2 1.25s ease-in-out}@keyframes pipPixel_Settings3{46%,64%{transform:translate(-7px,.7px)}}.pipPixel_Settings3{transform-origin:15.5px 16.8px;animation:pipPixel_Settings3 1.25s ease-in-out}}"}</style><path className="pipPixel_Settings0" strokeDasharray="3 5 11 20" d="M3 8L21 6.2"/><path className="pipPixel_Settings1" strokeDasharray="10 5 4 20" d="M3 18L21 16.2"/><path className="pipPixel_Settings2" d="M11 7.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z"/><path className="pipPixel_Settings3" d="M18 16.8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z"/>
          </g>
        ) : (
          <>
            <path d="M3 8L6 7.7M11 7.2L21 6.2"/><path d="M3 18L13 17M18 16.5L21 16.2"/><path d="M11 7.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z"/><path d="M18 16.8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Settings = SettingsIcon;
export default SettingsIcon;
