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

const flows = {
  auth: {
    icons: ["mail", "lock", "unlock", "eye", "eye-off", "key", "check", "alert"],
    stateful: ["LockStateIcon", "EyeStateIcon"],
    note: "Sign-in, sign-up, password visibility, and verification feedback.",
  },
  checkout: {
    icons: ["bag", "card", "gift", "package", "receipt", "tag", "lock", "check"],
    stateful: ["LockStateIcon"],
    note: "Cart, payment, promo tags, and order confirmation.",
  },
  toolbar: {
    icons: ["search", "filter", "sort", "copy", "share", "download", "refresh", "sidebar", "sun", "moon"],
    stateful: ["CopyStateIcon", "DownloadStateIcon", "ThemeStateIcon", "MenuStateIcon", "SortStateIcon", "SyncStateIcon"],
    note: "App header and action toolbar with stateful feedback.",
  },
  social: {
    icons: ["heart", "bookmark", "star", "thumbs-up", "message", "share", "notification", "bell-off", "users", "profile"],
    stateful: ["LikeStateIcon", "BookmarkStateIcon", "StarStateIcon", "BellStateIcon"],
    note: "Feeds, reactions, saves, and team collaboration.",
  },
  media: {
    icons: ["play", "pause", "volume", "volume-off", "maximize", "minimize", "camera", "music", "headphones"],
    stateful: ["PlayStateIcon", "VolumeStateIcon", "ExpandStateIcon", "DownloadStateIcon"],
    note: "Audio, video, and studio media players.",
  },
  agent: {
    icons: ["agent", "prompt", "workflow", "tool-call", "memory", "tokens", "voice", "guardrails", "send"],
    stateful: ["CopyStateIcon", "SyncStateIcon", "ChevronStateIcon"],
    note: "Agent conversations, tool calls, memory and token usage.",
  },
  design: {
    icons: ["palette", "bezier", "frame", "eyedropper", "align-left", "component", "brush", "layers"],
    stateful: ["EyeStateIcon", "ExpandStateIcon"],
    note: "Design editors, artboards and vector toolbars.",
  },
  developer: {
    icons: ["terminal", "code", "file-code", "git-branch", "pull-request", "git-merge", "bug", "deploy", "database", "server", "cpu", "copy", "link", "check-circle"],
    stateful: ["CopyStateIcon", "ChevronStateIcon", "SyncStateIcon"],
    note: "Docs, code blocks, CLI panels, and developer dashboards.",
  },
};

register(
  "suggest_flow",
  "Recommend a curated, visually balanced set of Pip & Pixel icons and stateful React components for a UI flow (e.g. auth, checkout, toolbar, social, media, developer, agent, design).",
  {
    flow: z.string().min(1).max(120).describe("UI flow or screen description"),
  },
  ({ flow }) => {
    const q = flow.toLowerCase();
    const matchedKey = /\b(agents?|ai|chatbot|copilot)\b/.test(q)
      ? "agent"
      : /\bdesign(er)?\b/.test(q)
        ? "design"
        : Object.keys(flows).find((k) => q.includes(k));
    const spec = matchedKey ? flows[matchedKey] : null;
    const picked = spec
      ? spec.icons.map((iconId) => byId.get(iconId)).filter(Boolean)
      : findIcons(q).slice(0, 8);
    const iconsOut = picked.map(({ id, name, category, motion }) => ({
      id,
      name,
      category,
      animated: !!motion,
    }));
    const stateful = spec?.stateful ?? [];
    const importList = [
      ...stateful,
      ...iconsOut.slice(0, 5).map((i) =>
        i.name
          .replace(/[^a-zA-Z0-9]+/g, " ")
          .trim()
          .split(/\s+/)
          .map((w) => w[0].toUpperCase() + w.slice(1))
          .join(""),
      ),
    ];
    return reply({
      flow: matchedKey ?? flow,
      note: spec?.note ?? "Matched by keyword search across the Pip & Pixel catalog.",
      statefulComponents: stateful,
      icons: iconsOut,
      reactImport: `import { ${[...new Set(importList)].join(", ")} } from "pip-and-pixel";`,
    });
  },
);
await server.connect(new StdioServerTransport());
