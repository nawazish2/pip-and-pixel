"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "pip-and-pixel";
import {
  styles,
  render,
  defaults,
  serialize,
  type Drawing,
} from "@/app/studio/render";

const palettes = [
  ["Blueberry", "#243c89", "#96bcff", "#e4edff"],
  ["Apricot", "#693029", "#ff9567", "#ffebdb"],
  ["Mint", "#144f43", "#70ddaa", "#d9f4e8"],
] as const;

export function StudioSample({ drawing }: { drawing: Drawing }) {
  const [style, change] = useState<(typeof styles)[number]>("Duotone");
  const [palette, paint] = useState(0);
  const [activePalette, color, accent, paper] = palettes[palette];
  const s = { ...defaults, id: "pocket-cat", size: 32, color, accent, style };
  return (
    <section className="studio-sample" aria-labelledby="studio-title">
      <div>
        <h2 id="studio-title">
          Make it <em>yours.</em>
        </h2>
        <p>
          Pick a finish and a palette. Take your cat into Studio to tune the
          stroke, timing and size.
        </p>
        <div className="finish-options" role="group" aria-label="Cat style">
          {styles.map((v) => (
            <button
              key={v}
              aria-pressed={v === style}
              onClick={() => change(v)}
            >
              {v}
            </button>
          ))}
        </div>
        <Link className="btn-primary" href={"/studio?" + serialize(s)}>
          Continue in Studio <ArrowRight size={16} />
        </Link>
      </div>
      <div className="cat-paper" style={{ backgroundColor: paper, color }}>
        <div
          key={style + palette}
          dangerouslySetInnerHTML={{
            __html: render(drawing, { ...s, size: 132 }),
          }}
        />
        <div className="palette-caption">
          <span>
            Palette · <strong>{activePalette}</strong>
          </span>
          <div className="ink-dots" role="group" aria-label="Cat palette">
            {palettes.map(([name, ink, fill], i) => (
              <button
                aria-label={name}
                title={name}
                key={name}
                style={{
                  background:
                    "linear-gradient(135deg," + ink + " 50%," + fill + " 50%)",
                }}
                aria-pressed={palette === i}
                onClick={() => paint(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
