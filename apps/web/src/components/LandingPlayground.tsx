"use client";

import { useState, type CSSProperties } from "react";
import { getIconComponent, type RegistryIcon } from "@/lib/catalog";
import { IconInspector } from "./IconInspector";

const TINTS: Record<string, string> = {
  heart: "#ffe3e1",
  download: "#dcecff",
  coffee: "#ffe6cf",
  camera: "#dcecff",
  bookmark: "#ffedb8",
  plant: "#ddf2dd",
  notification: "#e7e1ff",
  moon: "#e7e1ff",
  folder: "#ffedb8",
  search: "#ddf2dd",
};

export function LandingPlayground({ icons }: { icons: RegistryIcon[] }) {
  const [selected, setSelected] = useState(icons[0]);

  return (
    <div className="sampler">
      <div className="quick-samples" role="group" aria-label="Choose an icon">
        {icons.map((icon) => {
          const Icon = getIconComponent(icon.name);
          const active = selected.id === icon.id;
          return (
            <button
              key={icon.id}
              type="button"
              title={icon.name}
              aria-label={icon.name}
              aria-pressed={active}
              className="sample-tile"
              style={{ "--tint": TINTS[icon.id] } as CSSProperties}
              onClick={() => setSelected(icon)}
            >
              <Icon size={26} animated={!!icon.motion} trigger="hover" />
              <span>{icon.name}</span>
            </button>
          );
        })}
      </div>
      <IconInspector icon={selected} />
    </div>
  );
}
