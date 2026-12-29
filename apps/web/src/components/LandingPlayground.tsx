"use client";

import { Search } from "pip-and-pixel";
import { useEffect, useState, type CSSProperties } from "react";
import { registry, getIconComponent, type RegistryIcon } from "@/lib/catalog";
import Link from "next/link";
import { ArrowRight, Refresh } from "pip-and-pixel";
import { CopyButton } from "./CopyButton";
import { toPascal } from "@/lib/catalog";

const TINTS: Record<string, string> = {
  heart: "#ffe3e1",
  download: "#dcecff",
  coffee: "#ffe6cf",
  camera: "#dcecff",
  bookmark: "#ffedb8",
  plant: "#ddf2dd",
  "tiny-rocket": "#e7e1ff",
  "pocket-cat": "#ffe1df",
  moon: "#e7e1ff",
  "happy-folder": "#ffedb8",
  bot: "#ddf2dd",
};

export function LandingPlayground({ icons }: { icons: RegistryIcon[] }) {
  const [selected, setSelected] = useState(icons[0]);

  useEffect(() => {
    function pick(event: Event) {
      setSelected((event as CustomEvent<RegistryIcon>).detail);
    }
    window.addEventListener("pip-picked", pick);
    return () => window.removeEventListener("pip-picked", pick);
  }, []);
  const samples = icons.some((i) => i.id === selected.id)
    ? icons
    : [...icons.slice(0, -1), selected];

  function shuffleIcon() {
    const pool = registry.icons.filter((i) => i.id !== selected.id);
    const next = pool[Math.floor(Math.random() * pool.length)];
    if (next) setSelected(next);
  }

  const Preview = getIconComponent(selected.name);
  const [run, replay] = useState(0);
  const snippet =
    "<" +
    toPascal(selected.name) +
    " size={24}" +
    (selected.motion ? " animated" : "") +
    " />";
  return (
    <>
      <div className="section-row">
        <h2>Icon playground</h2>
        <button
          className="find-sample"
          onClick={() => window.dispatchEvent(new Event("pip-pick"))}
        >
          <Search size={16} />
          Find an icon
        </button>
      </div>
      <div className="sampler">
        <div className="quick-samples" role="group" aria-label="Choose an icon">
          {samples.map((icon) => {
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
                style={
                  { "--tint": TINTS[icon.id] ?? "#dcecff" } as CSSProperties
                }
                onClick={() => {
                  setSelected(icon);
                  replay((n) => n + 1);
                }}
              >
                <Icon size={26} animated={!!icon.motion} trigger="hover" />
                <span>{icon.name}</span>
              </button>
            );
          })}
        </div>
        <div
          className="proof-strip"
          style={{ "--tint": TINTS[selected.id] ?? "#dcecff" } as CSSProperties}
        >
          <div className="proof-icon">
            <Preview
              size={64}
              key={selected.id + run}
              animated={!!selected.motion}
            />
          </div>
          <div className="proof-info">
            <h3>{selected.name}</h3>
            <code>{snippet}</code>
          </div>
          <div className="proof-tools">
            {selected.motion && (
              <button
                className="btn-outline"
                title="Replay animation"
                aria-label="Replay animation"
                onClick={() => replay((n) => n + 1)}
              >
                <Refresh size={16} />
              </button>
            )}
            <button className="btn-outline" onClick={shuffleIcon}>
              Shuffle
            </button>
            <CopyButton value={snippet} label="Copy JSX" />
            <Link className="btn-primary" href={"/icons/" + selected.id}>
              Customize <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
