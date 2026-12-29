import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const read = (file) => readFileSync(file, "utf8");
const guides = [
  "README.md",
  "packages/react/README.md",
  "packages/mcp/README.md",
  "mcp/README.md",
  "CONTRIBUTING.md",
];

test("local documentation links resolve", () => {
  for (const file of guides) {
    for (const [, link] of read(file).matchAll(/\]\(([^)#\s]+)[^)]*\)/g)) {
      if (/^\w+:/.test(link)) continue;
      assert.ok(
        existsSync(join(dirname(file), link)),
        file + " links to missing " + link,
      );
    }
  }
});

test("MCP quick starts launch the package binary", () => {
  const { name, bin } = JSON.parse(read("packages/mcp/package.json"));
  assert.ok(bin[name]);
  for (const file of ["README.md", "packages/mcp/README.md"]) {
    const [, config] = read(file).match(/\x60{3}json\n([\s\S]*?)\x60{3}/);
    assert.deepEqual(JSON.parse(config).mcpServers["pip-and-pixel"], {
      command: "npx",
      args: ["-y", name],
    });
  }
});

test("React quick starts type-check and render against the package exports", async (t) => {
  // Keep package resolution identical to an app using the workspace dependency.
  const dir = mkdtempSync(join(process.cwd(), ".readme-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const samples = [];
  for (const file of ["README.md", "packages/react/README.md"]) {
    const blocks = [...read(file).matchAll(/\x60{3}tsx\n([\s\S]*?)\x60{3}/g)];
    assert.ok(blocks.length, "Missing example in " + file);
    for (const [, source] of blocks) {
      const base = "example" + samples.length;
      writeFileSync(join(dir, base + ".tsx"), source);
      samples.push(base);
    }
  }
  writeFileSync(
    join(dir, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "ES2022",
        module: "ESNext",
        moduleResolution: "Bundler",
        jsx: "react-jsx",
        strict: true,
        skipLibCheck: true,
        types: ["react"],
      },
      include: ["*.tsx"],
    }),
  );
  execFileSync("tsc", ["-p", "."], {
    cwd: dir,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  for (const base of samples) {
    const exports = await import(pathToFileURL(join(dir, base + ".js")).href);
    assert.ok(Object.keys(exports).length);
    for (const Component of Object.values(exports)) {
      assert.match(renderToStaticMarkup(createElement(Component)), /<svg\b/);
    }
  }
});
