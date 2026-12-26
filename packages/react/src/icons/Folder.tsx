"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const FolderIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function FolderIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Folder1{0%,100%{d:path(\"M8 11.3V8.8L16 8V10.5\")}34%,53%{d:path(\"M8 11.3V2L16 2.7V10.5\")}77%{d:path(\"M8 11.3V9L16 8.2V10.5\")}}.pipPixel_Folder1{transform-origin:12px 11px;animation:pipPixel_Folder1 1.25s ease-in-out}}"}</style><path d="M3 16V6Q3 3.5 5.5 3.5H9L11.5 6H18Q20 6 20 8V10"/><path className="pipPixel_Folder1" d="M8 11.3V8.8L16 8V10.5"/><path d="M3 12L21.5 10L20.3 17Q20 20.5 16 20.5H7Q3 20.5 3 16Z"/>
          </g>
        ) : (
          <>
            <path d="M3 16V6Q3 3.5 5.5 3.5H9L11.5 6H18Q20 6 20 8V10"/><path d="M8 11.3V8.8L16 8V10.5"/><path d="M3 12L21.5 10L20.3 17Q20 20.5 16 20.5H7Q3 20.5 3 16Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Folder = FolderIcon;
export default FolderIcon;
