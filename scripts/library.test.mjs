import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

test("Generated React package and shadcn registry stay synced with source icons", async () => {
  const registry = JSON.parse(readFileSync("registry.json", "utf8"));

  // 1. Validate source SVGs
  execFileSync(process.execPath, ["scripts/validate-icons.mjs"], {
    stdio: "pipe",
  });

  // 2. Verify compiled React package exports all icons + PipProvider
  const lib = await import("../packages/react/dist/index.js");
  assert.equal(typeof lib.PipProvider, "function");
  assert.ok(lib.IconBase && typeof lib.IconBase === "object");
  assert.equal(lib.iconIds.length, registry.icons.length);
  for (const icon of registry.icons) {
    const pascal = icon.name
      .replace(/[^a-zA-Z0-9]+/g, " ")
      .trim()
      .split(/\s+/)
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join("");
    assert.ok(lib[pascal], `Missing React export: ${pascal}`);
    assert.ok(lib[pascal + "Icon"], `Missing React export: ${pascal}Icon`);
  }

  // 3. Verify shadcn registry index and every item JSON (catalog icons + 10 interactions + 16 stateful)
  const shadcnIndex = JSON.parse(readFileSync("public/r/registry.json", "utf8"));
  assert.equal(shadcnIndex.items.length, registry.icons.length + 26);
  for (const icon of registry.icons) {
    const item = JSON.parse(readFileSync(`public/r/${icon.id}.json`, "utf8"));
    assert.equal(item.name, icon.id);
    for (const path of [icon.svg, icon.motion?.svg].filter(Boolean)) {
      assert.deepEqual(readFileSync("apps/web/public/" + path), readFileSync(path));
    }
    assert.equal(item.files[0].target, `components/icons/${icon.id}.tsx`);
    assert.ok(item.files[0].content.includes('viewBox="0 0 24 24"'));
    if (icon.motion) {
      assert.ok(item.files[0].content.includes("animated = false"));
    }
  }
});
