import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { registry } from "../scripts/catalog.mjs";

test(
  "Local MCP client discovers tools and retrieves the catalog from a separate working directory",
  { timeout: 15000 },
  async (t) => {
    const config = JSON.parse(
      execFileSync(
        process.execPath,
        [fileURLToPath(new URL("./config.mjs", import.meta.url))],
        { cwd: tmpdir() },
      ),
    );
    const transport = new StdioClientTransport({
      ...config.mcpServers["pip-and-pixel"],
      cwd: tmpdir(),
    });
    const client = new Client({ name: "pip-pixel-check", version: "1.0.0" });
    t.after(() => client.close());
    await client.connect(transport);
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map((x) => x.name).sort(), [
      "get_icon",
      "inspect_icon",
      "search_icons",
      "suggest_flow",
    ]);
    assert(tools.every((x) => x.annotations.readOnlyHint));
    const call = (name, args) => client.callTool({ name, arguments: args });
    async function ok(name, args) {
      const result = await call(name, args);
      assert(!result.isError, result.content[0].text);
      assert.deepEqual(
        result.structuredContent,
        JSON.parse(result.content[0].text),
      );
      assert.equal(result.structuredContent.reuseTerms, "MIT");
      return result.structuredContent;
    }
    assert.equal((await ok("search_icons", {})).count, registry.icons.length);
    assert.equal((await ok("search_icons", { query: "nonexistent" })).count, 0);
    const hits = await ok("search_icons", {
      query: "bell",
      category: "social",
      motion: true,
    });
    assert.deepEqual(
      hits.icons.map((i) => i.id),
      ["notification"],
    );
    for (const icon of registry.icons) {
      const { id } = icon;
      assert.deepEqual((await ok("inspect_icon", { id })).icon, icon);
      for (const variant of icon.motion ? ["static", "animated"] : ["static"]) {
        const path = variant === "static" ? icon.svg : icon.motion.svg;
        const result = await ok("get_icon", { id, variant });
        assert.equal(
          result.svg,
          readFileSync(new URL("../" + path, import.meta.url), "utf8"),
        );
      }
    }
    const styled = await ok("get_icon", {
      id: "notification",
      size: 32,
      stroke: 2,
      color: "#315de1",
      variant: "animated",
    });
    for (const token of [
      'width="32" height="32"',
      'stroke="#315de1"',
      'stroke-width="2"',
      "prefers-reduced-motion",
    ])
      assert(styled.svg.includes(token));
    for (const args of [
      { id: "unknown" },
      { id: "add", variant: "animated" },
      { id: "../README.md" },
      { id: "heart", color: "invalid" },
      { id: "heart", size: 0 },
      { id: "heart", stroke: 9 },
      { id: "heart", path: "foo" },
    ])
      assert((await call("get_icon", args)).isError);
    assert.equal((await ok("get_icon", { id: "heart" })).variant, "static");
    for (const [flow, id] of [["AI assistant", "tool-call"], ["design toolbar", "bezier"], ["developer", "deploy"]]) {
      const result = await ok("suggest_flow", { flow });
      assert(result.icons.some(icon => icon.id === id));
    }
    const authFlow = await ok("suggest_flow", { flow: "auth form" });
    assert.equal(authFlow.flow, "auth");
    assert.ok(authFlow.statefulComponents.includes("LockStateIcon"));
    assert.ok(authFlow.icons.some((i) => i.id === "lock"));
  },
);
