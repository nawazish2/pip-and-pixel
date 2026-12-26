import { readFileSync } from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { findIcons, registry } from "../scripts/catalog.mjs";

const server = new McpServer({
  name: "pip-and-pixel",
  version: registry.version,
});
const byId = new Map(registry.icons.map((icon) => [icon.id, icon]));
const annotations = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};
const id = z
  .string()
  .max(80)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  .describe("Exact registry ID returned by search_icons");
function reply(data) {
  const structuredContent = {
    version: registry.version,
    reuseTerms: registry.reuseTerms,
    ...data,
  };
  return {
    structuredContent,
    content: [{ type: "text", text: JSON.stringify(structuredContent) }],
  };
}
function failure(text) {
  return { isError: true, content: [{ type: "text", text }] };
}
function register(name, description, fields, handler) {
  server.registerTool(
    name,
    { description, inputSchema: z.strictObject(fields), annotations },
    handler,
  );
}
register(
  "search_icons",
  "Find icons by ID, name, category or keyword. All search words must match. Omit filters to list the collection.",
  {
    query: z.string().max(200).optional(),
    category: z
      .string()
      .max(64)
      .optional()
      .describe("Exact category, ignoring case"),
    motion: z
      .boolean()
      .optional()
      .describe("Set true to require an animated variant"),
  },
  ({ query, ...filters }) => {
    const hits = findIcons(query, filters);
    return reply({
      count: hits.length,
      icons: hits.map(({ id, name, category, motion }) => ({
        id,
        name,
        category,
        animated: !!motion,
      })),
    });
  },
);
register(
  "inspect_icon",
  "Read metadata, keywords, paths and available motion notes for one icon.",
  { id },
  ({ id }) => {
    const icon = byId.get(id);
    return icon
      ? reply({ viewBox: registry.viewBox, icon })
      : failure("Unknown icon ID. Use search_icons to find a valid ID.");
  },
);
register(
  "get_icon",
  "Retrieve the original SVG or customize size, stroke width and color. Default variant is static. Use the returned svg string as markup.",
  {
    id,
    variant: z.enum(["static", "animated"]).default("static"),
    size: z.number().int().min(12).max(64).optional(),
    stroke: z.number().min(1).max(2.5).optional(),
    color: z
      .string()
      .regex(/^(currentColor|#[0-9a-fA-F]{6})$/)
      .optional()
      .describe("currentColor or a six-digit hex color"),
  },
  ({ id, variant, size, stroke, color }) => {
    const icon = byId.get(id);
    if (!icon)
      return failure("Unknown icon ID. Use search_icons to find a valid ID.");
    const path = variant === "animated" ? icon.motion?.svg : icon.svg;
    if (!path)
      return failure(
        "This icon is static only. Use variant static or search_icons with motion true.",
      );
    // Accept IDs only. Resolve files exclusively through the checked-in catalog.
    let svg;
    try {
      svg = readFileSync(new URL("../" + path, import.meta.url), "utf8");
    } catch {
      return failure(
        "Drawing missing. Check the source checkout and run npm test.",
      );
    }
    if (size !== undefined)
      svg = svg.replace(
        'width="24" height="24"',
        `width="${size}" height="${size}"`,
      );
    if (stroke !== undefined)
      svg = svg.replace('stroke-width="1.75"', `stroke-width="${stroke}"`);
    if (color !== undefined) svg = svg.replaceAll("currentColor", color);
    return reply({ id, variant, path, svg });
  },
);
await server.connect(new StdioServerTransport());
