import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { unzipSync, strFromU8 } from "fflate";
import { createServer, transformWithOxc } from "vite";

test("Documentation and downloads use the original drawings", async (t) => {
  const server = await createServer({
    configFile: false,
    server: { ws: false, middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    appType: "custom",
  });
  t.after(() => server.close());
  const { example } = await server.ssrLoadModule("/src/Docs.tsx");
  const { moving, buildZip } = await server.ssrLoadModule("/src/library.ts");
  const { icons } = JSON.parse(readFileSync("registry.json", "utf8"));
  for (const { name, id, svg, motion } of icons) {
    for (const mode of motion ? ["HTML", "Motion"] : ["HTML"]) {
      const { code } = example(name, mode);
      const normalized = code
        .replace(' aria-hidden="true"', "")
        .replace(/\n */g, " ")
        .replace(/> </g, "><");
      assert.equal(
        normalized,
        readFileSync(mode === "Motion" ? motion.svg : svg, "utf8"),
        name,
      );
    }
    const component = example(name, "React").code;
    await transformWithOxc(component, id + ".jsx", {
      jsx: { runtime: "classic" },
    });
    assert.ok(example(name, "Registry").code.includes(JSON.stringify(id)));
  }
  for (const animate of [false, true]) {
    const files = unzipSync(
      new Uint8Array(
        buildZip(moving, { size: 36, color: "#112233", stroke: 2 }, animate),
      ),
    );
    for (const item of moving) {
      const svg = strFromU8(files[item.name.toLowerCase() + ".svg"]);
      assert.equal(svg.includes("@keyframes"), animate, item.name);
      assert.match(svg, /width="36"/);
      assert.match(svg, /stroke="#112233"/);
      assert.match(svg, /stroke-width="2"/);
    }
  }
});
