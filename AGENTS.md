# Working with Pip & Pixel

This monorepo contains the source `24×24` SVGs (`Icons/`, `Motion/`), icon metadata (`data/`), the React package (`packages/react`), the stdio MCP server (`mcp/` and `packages/mcp`), the shadcn registry (`public/r/`), and the Next.js App Router site (`apps/web`, deployed at https://pip-and-pixel.vercel.app). Licensed under the MIT License.

## Retrieve an icon

When the Pip & Pixel MCP server is connected, use:
- `search_icons` to filter all 250 icons by keyword, category, or motion support.
- `inspect_icon` to read viewBox, keywords, source paths, and motion descriptions.
- `get_icon` to retrieve static or animated SVG markup with custom size, stroke, and color.
- `suggest_flow` to get a curated icon set, recommended stateful React components, and an import snippet for a full UI flow (`auth`, `checkout`, `toolbar`, `social`, `media`, `developer`, `agent`, `design`).

See `mcp/README.md` for full inputs and setup. Run `npm run test:mcp` after changing the server, and keep stdout reserved for MCP protocol messages.

For local CLI search without MCP:

```sh
node scripts/search.mjs bell --category Social --motion
node scripts/search.mjs "pen tool"
```

Keep the `24×24` viewBox, `1.75` default stroke, rounded caps and joins, and `currentColor`. Preserve `@media (prefers-reduced-motion: no-preference)` in animated SVGs. Pair decorative icons with visible text or pass `aria-label` for icon-only controls.

## Make and verify changes

- Install dependencies with `npm install` (Node.js 22+). Start the Next.js site locally with `npm run dev` (`http://localhost:3000`).
- Add static drawings to `Icons/<Category>/<id>.svg` and register them in `data/catalog.json` (with search keywords in `data/aliases.json`).
- Add pure-CSS animated variants to `Motion/<id>.svg` and register them in `data/motion.json`.
- Run `npm run registry` after catalog, alias, or motion changes to update `registry.json`.
- Run `npm run build` to validate all SVGs (`scripts/validate-icons.mjs`), regenerate `packages/react` and all 276 shadcn `/r/*.json` items (`scripts/generate-library.mjs`), compile TypeScript, run all test suites (`npm test`), and build `apps/web`.
- Keep `llms.txt`, `README.md`, and `CHANGELOG.md` counts aligned with `registry.json` whenever icons or stateful components change.
