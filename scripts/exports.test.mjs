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
  const { example, site } = await server.ssrLoadModule("/src/Docs.tsx");
  const { moving, buildZip } = await server.ssrLoadModule("/src/library.ts");
  const { icons } = JSON.parse(readFileSync("registry.json", "utf8"));
  const archive = unzipSync(new Uint8Array(buildZip()));
  const discovery = strFromU8(archive["llms.txt"]);
  assert.equal(discovery, readFileSync("llms.txt", "utf8"));
  assert.ok(discovery.includes(site + "registry.json"));
  for (const [, href] of discovery.matchAll(/\]\((https:[^)]+)\)/g)) {
    if (href.startsWith(site) && !href.includes("#"))
      assert.ok(archive[href.slice(site.length)], href);
  }
  for (const { name, id, svg, motion } of icons) {
    for (const animated of [false, true]) {
      const { code, raw } = example(name, "Agents", animated);
      const path = animated && motion ? motion.svg : svg;
      assert.ok(
        code.includes(site + "registry.json") &&
          code.includes(JSON.stringify(id)) &&
          code.includes(path),
      );
      assert.equal(strFromU8(archive[path]), raw);
      const prompt = example(name, "MCP", animated).code;
      assert.ok(
        prompt.includes("search_icons") &&
          prompt.includes("inspect_icon") &&
          prompt.includes("get_icon"),
      );
      assert.ok(
        prompt.includes(
          JSON.stringify({
            id,
            variant: animated && motion ? "animated" : "static",
            size: 32,
            color: "#315de1",
          }),
        ),
      );
    }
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
