import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  defaults,
  fromParams,
  serialize,
  render,
  css,
  jsx,
} from "../apps/web/src/app/studio/render.ts";
const read = (path) =>
  readFileSync(new URL("../" + path, import.meta.url), "utf8");
const drawings = Object.fromEntries(
  JSON.parse(read("registry.json")).icons.map((i) => [
    i.id,
    { still: read(i.svg), motion: i.motion ? read(i.motion.svg) : "" },
  ]),
);
test("Studio preserves custom settings and motion across all exports", () => {
  for (const [id, d] of Object.entries(drawings)) {
    for (const trigger of d.motion ? ["Once", "Loop", "Hover"] : ["Once"]) {
      const s = {
        ...defaults,
        id,
        style: "Duotone",
        size: 38,
        stroke: 2.25,
        speed: 1.25,
        delay: 0.2,
        trigger,
      };
      assert.deepEqual(
        fromParams(new URLSearchParams(serialize(s)), drawings),
        s,
      );
      const svg = render(d, s);
      assert.match(svg, /width="38" height="38"/);
      assert.match(svg, /stroke-width="2.25"/);
      assert.doesNotMatch(jsx(svg, "Example"), /stroke-width=| class="/);
      if (!d.motion) continue;
      assert.match(svg, /prefers-reduced-motion/);
      assert.match(svg, /0\.2s/);
      assert.equal(svg.includes(" infinite"), trigger === "Loop");
      assert.equal(svg.includes("svg:hover"), trigger === "Hover");
      assert.equal(
        css(d, s).includes(".pip-" + id + ":hover"),
        trigger === "Hover",
      );
    }
  }
});
test("Filled icons retain detail strokes on light and dark fills", () => {
  for (const id of [
    "camera",
    "bookmark",
    "message",
    "leaf",
    "droplet",
    "moon",
  ]) {
    for (const animated of [true, false]) {
      for (const [color, detail] of [
        ["#111111", "#ffffff"],
        ["#ffffff", "#10192b"],
      ]) {
        const svg = render(drawings[id], {
          ...defaults,
          id,
          color,
          animated,
          style: "Filled",
        });
        assert.ok(svg.includes('stroke="' + detail + '"'), id);
      }
    }
  }
});
test("Invalid settings cannot introduce markup into inline SVG", () => {
  const s = fromParams(
    new URLSearchParams(
      "icon=__proto__&ink=bad&size=-4&stroke=10&delay=Infinity&trigger=unknown",
    ),
    drawings,
  );
  assert.deepEqual(s, defaults);
});
