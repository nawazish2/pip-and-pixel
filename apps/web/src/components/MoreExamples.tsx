"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { ChevronDown } from "pip-and-pixel";

const panels = {
  motion: dynamic(() => import("./MotionTheater").then((m) => m.MotionTheater)),
  states: dynamic(() =>
    import("./StatefulShowcase").then((m) => m.StatefulShowcase),
  ),
  workspace: dynamic(() =>
    import("./RealUiPreview").then((m) => m.RealUiPreview),
  ),
  agents: dynamic(() => import("./McpFlowStage").then((m) => m.McpFlowStage)),
};
export function MoreExamples({
  type,
  label,
}: {
  type: keyof typeof panels;
  label: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const Panel = panels[type];
  return (
    <details
      className="more-examples"
      onToggle={(e) => {
        setLoaded(e.currentTarget.open);
      }}
    >
      <summary>
        {label}
        <ChevronDown size={17} />
      </summary>
      {loaded && (
        <div className="extra-panel">
          <Panel />
        </div>
      )}
    </details>
  );
}
