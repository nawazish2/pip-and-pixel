import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";

const registry = JSON.parse(readFileSync("registry.json", "utf8"));

let staticCount = 0;
let motionCount = 0;

const rootAttributes = {
  width: "24",
  height: "24",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.75",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
};

function validateDrawing(file) {
  const svg = readFileSync(file, "utf8");
  const root = svg.match(/<svg\b[^>]*>/)?.[0];
  assert.ok(root, file + ": missing svg root");
  const attrs = new Set(
    root
      .slice(0, -1)
      .trim()
      .split(/\s+(?=[\w:-]+=)/),
  );
  for (const [name, value] of Object.entries(rootAttributes)) {
    const attr = name + '="' + value + '"';
    assert.ok(attrs.has(attr), file + ": expected " + attr);
  }
  assert.ok(
    !/#[0-9a-fA-F]{3,6}\b/.test(svg),
    file + ": contains hardcoded hex color",
  );
  return svg;
}

for (const icon of registry.icons) {
  validateDrawing(icon.svg);
  staticCount++;

  if (icon.motion) {
    const motionSvg = validateDrawing(icon.motion.svg);
    assert.match(
      motionSvg,
      /@keyframes/,
      `${icon.motion.svg}: missing @keyframes`,
    );
    assert.match(
      motionSvg,
      /prefers-reduced-motion:\s*(?:reduce|no-preference)/,
      `${icon.motion.svg}: missing prefers-reduced-motion rule`,
    );
    motionCount++;
  }
}

console.log(
  `Validated ${staticCount} static SVGs and ${motionCount} animated SVGs against Pip & Pixel optical and accessibility rules.`,
);
