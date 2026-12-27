"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const VideoIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function VideoIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Video0{34%{transform:scaleX(.35)}55%{transform:scaleX(1.08)}}.pipPixel_Video0{transform-origin:15px 12px;animation:pipPixel_Video0 1.25s ease-in-out}}"}</style><path d="M5 5h7q3 0 3 3v8q0 3 -3 3h-7q-3 0 -3 -3v-8q0 -3 3 -3Z"/><path className="pipPixel_Video0" d="M15 10L22 6V18L15 14"/>
          </g>
        ) : (
          <>
            <path d="M5 5h7q3 0 3 3v8q0 3 -3 3h-7q-3 0 -3 -3v-8q0 -3 3 -3ZM15 10L22 6V18L15 14"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Video = VideoIcon;
export default VideoIcon;
