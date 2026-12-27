"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const KanbanIcon = forwardRef<SVGSVGElement, PipIconProps>(
  function KanbanIcon({ animated, trigger, onPointerEnter, ...props }, ref) {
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
            <style>{"@media (prefers-reduced-motion:no-preference){@keyframes pipPixel_Kanban0{0%{transform:none}12%{transform:scale(1.04,.94)}30%{transform:translateY(-1.8px)}46%{transform:scale(1.03,.96)}60%{transform:none}}.pipPixel_Kanban0{transform-origin:5px 16px;animation:pipPixel_Kanban0 1.25s ease-in-out}@keyframes pipPixel_Kanban1{12%{transform:none}24%{transform:scale(1.04,.94)}42%{transform:translateY(-1.8px)}58%{transform:scale(1.03,.96)}72%{transform:none}}.pipPixel_Kanban1{transform-origin:12px 16px;animation:pipPixel_Kanban1 1.25s ease-in-out}@keyframes pipPixel_Kanban2{24%{transform:none}36%{transform:scale(1.04,.94)}54%{transform:translateY(-1.8px)}70%{transform:scale(1.03,.96)}84%{transform:none}}.pipPixel_Kanban2{transform-origin:19px 16px;animation:pipPixel_Kanban2 1.25s ease-in-out}}"}</style><path className="pipPixel_Kanban0" d="M3.5 4h2.0q1.5 0 1.5 1.5v10.0q0 1.5 -1.5 1.5h-2.0q-1.5 0 -1.5 -1.5v-10.0q0 -1.5 1.5 -1.5Z"/><path className="pipPixel_Kanban1" d="M11.0 4h2.0q1.5 0 1.5 1.5v5.0q0 1.5 -1.5 1.5h-2.0q-1.5 0 -1.5 -1.5v-5.0q0 -1.5 1.5 -1.5Z"/><path className="pipPixel_Kanban2" d="M18.5 4h2.0q1.5 0 1.5 1.5v13.0q0 1.5 -1.5 1.5h-2.0q-1.5 0 -1.5 -1.5v-13.0q0 -1.5 1.5 -1.5Z"/>
          </g>
        ) : (
          <>
            <path d="M3.5 4h2.0q1.5 0 1.5 1.5v10.0q0 1.5 -1.5 1.5h-2.0q-1.5 0 -1.5 -1.5v-10.0q0 -1.5 1.5 -1.5ZM11.0 4h2.0q1.5 0 1.5 1.5v5.0q0 1.5 -1.5 1.5h-2.0q-1.5 0 -1.5 -1.5v-5.0q0 -1.5 1.5 -1.5ZM18.5 4h2.0q1.5 0 1.5 1.5v13.0q0 1.5 -1.5 1.5h-2.0q-1.5 0 -1.5 -1.5v-13.0q0 -1.5 1.5 -1.5Z"/>
          </>
        )}
      </IconBase>
    );
  },
);

export const Kanban = KanbanIcon;
export default KanbanIcon;
