# Working with Pip & Pixel

This repository contains the React and TypeScript gallery, original SVGs, standalone HTML studies and a static JSON index. The project is a public preview with reuse terms pending. The local stdio MCP server lives in mcp/server.mjs. There is no hosted MCP endpoint or published icon package.

## Retrieve an icon

If the local Pip & Pixel MCP tools are connected, use search_icons to find candidates, inspect_icon to check the metadata and get_icon for SVG markup. See mcp/README.md for inputs and setup. Run npm run test:mcp after changing the server. Keep stdout reserved for MCP messages.

Read registry.json at the repository root. Local search needs only Node.js.

```sh
node scripts/search.mjs bell --category Social --motion
node scripts/search.mjs "pen tool"
```

Each search prints a JSON array. Use an exact id for a known icon. For a descriptive query, match the name, category and keywords. When several results fit, show the matching IDs. If nothing matches, say so.

Resolve svg and motion.svg relative to registry.json, preserving case. When motion is null, explain that the drawing is static. The bell query above returns notification. Its animated file is Motion/notification.svg.

Keep the viewBox, rounded strokes and currentColor unless the design calls for a different color. Preserve prefers-reduced-motion in animated SVGs. Pair decorative drawings with visible text or give icon-only controls an accessible name.

## Make and verify changes

- Install dependencies with npm ci using Node.js 22.12+ or 24+. Start the app with npm run dev.
- Add drawings to Icons and update src/catalog.json. Keep existing IDs stable. Put search synonyms in src/aliases.json. Pair animations in Motion with entries in src/motion.json.
- Run npm run registry after catalog, alias, motion or package version changes. Commit the generated registry.json alongside the source changes.
- Update the collection counts and checks in scripts and the site copy when the inventory changes. Keep llms.txt links aligned with the public origin and actual paths.
- Run npm run build to test the registry and exports, type-check, bundle and create the offline archive. Check the touched pages on desktop and mobile. Verify keyboard access, reduced motion and copied output when changing interactions.
- Edit source files and rebuild to update dist. The release HTML should still work offline.
