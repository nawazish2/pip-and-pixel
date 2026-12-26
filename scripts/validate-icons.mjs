import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";

const registry = JSON.parse(readFileSync("registry.json", "utf8"));

let staticCount = 0;
let motionCount = 0;

for (const icon of registry.icons) {
  const staticSvg = readFileSync(icon.svg, "utf8");
  assert.match(staticSvg, /viewBox="0 0 24 24"/, `${icon.svg}: missing 24x24 viewBox`);
  assert.match(staticSvg, /fill="none"/, `${icon.svg}: missing fill="none"`);
  assert.match(staticSvg, /stroke="currentColor"/, `${icon.svg}: missing stroke="currentColor"`);
  assert.match(staticSvg, /stroke-linecap="round"/, `${icon.svg}: missing round linecap`);
  assert.match(staticSvg, /stroke-linejoin="round"/, `${icon.svg}: missing round linejoin`);
  assert.ok(!/#[0-9a-fA-F]{3,6}\b/.test(staticSvg), `${icon.svg}: contains hardcoded hex color`);
  staticCount++;

  if (icon.motion) {
    const motionSvg = readFileSync(icon.motion.svg, "utf8");
    assert.match(motionSvg, /viewBox="0 0 24 24"/, `${icon.motion.svg}: missing 24x24 viewBox`);
    assert.match(motionSvg, /@keyframes/, `${icon.motion.svg}: missing @keyframes`);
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
