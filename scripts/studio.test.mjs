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

test("studio styles preserve the drawing, accents and motion across exports", async () => {
  const { fillable } = await import("../apps/web/src/app/studio/render.ts");
  assert.equal(new Set(fillable).size, 50);
  for (const id of fillable) {
    const d = drawings[id];
    assert.ok(d, id);
    for (const animated of [false, true]) {
      const settings = { ...defaults, id, animated };
      const outline = render(d, settings);
      for (const style of ["Filled", "Duotone"]) {
        const s = { ...settings, style };
        const svg = render(d, s);
        const color = style === "Filled" ? s.color : s.accent;
        assert.ok(svg.includes('fill="' + color + '"'), id);
        assert.ok(jsx(svg, "Family").includes('fill="' + color + '"'), id);
        assert.ok(decodeURIComponent(css(d, s)).includes(svg), id);
        assert.equal(svg.includes("@keyframes"), !!(d.motion && animated), id);
        assert.equal(svg.includes('stroke="currentColor"'), false, id);
        const paths = (markup) =>
          Array.from(markup.matchAll(/ d="([^"]+)"/g), (m) => m[1]).join("");
        if (id !== "leaf") assert.equal(paths(svg), paths(outline), id);
      }
    }
  }
});

test("duotone protects details and keeps external marks in the original ink", () => {
  for (const color of ["#ffffff", "#111111"]) {
    const s = {
      ...defaults,
      id: "bot",
      color,
      accent: color,
      style: "Duotone",
    };
    const svg = render(drawings.bot, s);
    const detail = color === "#ffffff" ? "#10192b" : "#ffffff";
    assert.ok(svg.includes('d="M9 11v2" stroke="' + detail + '"'));
    assert.ok(svg.includes('d="M12 7V3h-2"/>'));
  }
  assert.equal(
    render(drawings.wind, { ...defaults, id: "wind", style: "Filled" }),
    render(drawings.wind, { ...defaults, id: "wind" }),
  );
});

test("bulk edits only change requested fields and respect style and motion support", async () => {
  const { applySettings, groups } =
    await import("../apps/web/src/app/studio/render.ts");
  const source = {
    ...defaults,
    id: "pocket-cat",
    size: 48,
    color: "#225522",
    style: "Duotone",
    speed: 1.5,
    trigger: "Loop",
  };
  const item = { ...defaults, id: "wind" };
  assert.deepEqual(applySettings(item, source, ["Size"], drawings), {
    ...item,
    size: 48,
  });
  const result = applySettings(item, source, [...groups], drawings);
  assert.equal(result.id, "wind");
  assert.equal(result.style, "Outline");
  assert.equal(result.color, source.color);
  assert.equal(result.speed, 1.5);
  const still = applySettings(
    { ...item, id: "bunny" },
    source,
    ["Style", "Motion"],
    drawings,
  );
  assert.equal(still.style, "Duotone");
  assert.equal(still.trigger, "Once");
  assert.equal(item.size, 24);
});

test("collection ZIP contains the customized SVGs, CSS and React components", async () => {
  const { collectionZip } =
    await import("../apps/web/src/app/studio/collection.ts");
  const { unzipSync, strFromU8 } = await import("fflate");
  const entries = ["heart", "wind"].map((id) => {
    const settings = {
      ...defaults,
      id,
      size: 36,
      style: "Duotone",
      trigger: "Hover",
    };
    const svg = render(drawings[id], settings);
    return { id, svg, react: jsx(svg, id), css: css(drawings[id], settings) };
  });
  const files = unzipSync(collectionZip(entries));
  assert.deepEqual(Object.keys(files).sort(), [
    "icons.css",
    "icons.jsx",
    "svg/heart.svg",
    "svg/wind.svg",
  ]);
  for (const entry of entries) {
    assert.equal(strFromU8(files["svg/" + entry.id + ".svg"]), entry.svg);
    assert.ok(strFromU8(files["icons.jsx"]).includes(entry.react));
    assert.ok(strFromU8(files["icons.css"]).includes(entry.css));
  }
  assert.throws(() => collectionZip([...entries, entries[0]]));
  assert.throws(() => collectionZip([{ ...entries[0], id: "../bad" }]));
});

import {
  collectionHash,
  readCollection,
  copyName,
} from "../apps/web/src/app/studio/render.ts";

test("Studio snapshots preserve names, order and distinct settings for the full catalog", () => {
  const name = "Work / launch #1 & ⭐";
  const items = Object.keys(drawings).map((id, i) => ({
    ...defaults,
    id,
    color: i % 2 ? "#de3344" : "#111111",
    animated: !!(i % 2),
    speed: 1.25,
    delay: 0.3,
    style: "Duotone",
  }));
  const url = new URL(
    "https://example.com/studio" + collectionHash(name, items),
  );
  assert.deepEqual(readCollection(url.hash, drawings), { name, items });
  assert.ok(url.hash.length < 5000);
  assert.equal(
    copyName(name, { [name]: [], [name + " (2)"]: [] }),
    name + " (3)",
  );
  assert.equal(copyName("a".repeat(32), { ["a".repeat(32)]: [] }).length, 32);
});

test("Studio rejects invalid, duplicate or truncated shared icons", () => {
  const hash = collectionHash("Art", [defaults]);
  for (const invalid of [
    hash.slice(0, -1),
    hash.replace("heart", "unknown"),
    hash.replace("heart.0", "heart.0,heart.0"),
    hash.replace("Art", "%"),
    hash.replace("size=24", "size=500"),
    hash.replace("set=1", "set=2"),
  ]) {
    assert.equal(readCollection(invalid, drawings), null);
  }
});

import { starters } from "../apps/web/src/app/studio/starters.ts";
import { fillable } from "../apps/web/src/app/studio/render.ts";
test("Starter sets use supported styles and survive sharing intact", () => {
  assert.equal(new Set(starters.map((s) => s.name)).size, starters.length);
  for (const { name, ids, look } of starters) {
    const items = ids.map((id) => ({ ...defaults, ...look, id }));
    for (const item of items) {
      assert.ok(drawings[item.id], item.id);
      if (item.style !== "Outline")
        assert.ok(fillable.includes(item.id), item.id);
    }
    assert.deepEqual(readCollection(collectionHash(name, items), drawings), {
      name,
      items,
    });
  }
});
