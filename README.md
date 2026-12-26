# Pip & Pixel

[![Pip and Pixel running through a meadow. Little icons. Big personality.](public/pip-and-pixel.png)](https://forma-little-icons.knawazish153.chatgpt.site/)

[Try the playground](https://forma-little-icons.knawazish153.chatgpt.site/#playground) · [Browse 50 icons](https://forma-little-icons.knawazish153.chatgpt.site/#library) · [Explore motion](https://forma-little-icons.knawazish153.chatgpt.site/#motion) · [Read the guide](https://forma-little-icons.knawazish153.chatgpt.site/#docs)

Pip & Pixel is an illustrated SVG library built in public. Start with one of ten drawings in the playground. Switch between still and animated versions, set the size, stroke and color, then copy SVG or JSX. Your settings carry into the full library.

The collection includes 50 icons across eight categories, 13 reduced-motion-aware animations, three interactive HTML studies and a [searchable JSON registry](registry.json).

The site uses Fraunces for display headings, DM Sans for interface text and IBM Plex Mono for code. Shared type sizes, colors and spacing live in `src/style.css`. Buttons, switches and the inspector share styles in `src/experience.css`.

**Public preview.** Reuse terms for the project are undecided. The bundled fonts retain their own licenses.

## Agent discovery

Open [For agents](https://forma-little-icons.knawazish153.chatgpt.site/#agents) to generate a prompt for a static or animated icon. Copying a prompt runs nothing and sends no data to an AI provider. A web-enabled client can read [llms.txt](https://forma-little-icons.knawazish153.chatgpt.site/llms.txt), fetch the [JSON registry](https://forma-little-icons.knawazish153.chatgpt.site/registry.json) and resolve each SVG path relative to the registry URL. For offline work, use the registry and drawings in the full ZIP. Repository contributors can follow [AGENTS.md](AGENTS.md).

## Local MCP server

Connect a coding assistant over stdio to search, inspect and retrieve SVGs from the local checkout. See the [setup guide](mcp/README.md) or [try the prompt builder](https://forma-little-icons.knawazish153.chatgpt.site/#mcp). From an installed checkout, run `npm run test:mcp` and `npm run --silent mcp:config`. The configuration command prints JSON and leaves client settings untouched. The full source checkout is required. The gallery ZIP only contains the assets and discovery files.

## Developer guide

Open [Docs](https://forma-little-icons.knawazish153.chatgpt.site/#docs) or select Docs in the offline site. All 50 drawings have HTML, React and Registry examples. The Motion tab shows the 13 drawings with animated variants.

- **HTML** embeds a static SVG that inherits text color.
- **React** exports a standalone JSX component. Save the Heart example as `HeartIcon.jsx`, import it with `import HeartIcon from "./HeartIcon.jsx"` and render `<button type="button"><HeartIcon /> Favorite</button>` in your component.
- **Motion** embeds a self-contained animated SVG. It plays once and respects reduced motion.
- **Registry** looks up both SVG paths. Extract the full ZIP, save the example as `find.mjs` next to `registry.json` and run `node find.mjs` from that directory.

The snippets treat drawings as decorative. Provide a visible label or accessible name for each control. The icon library also exports static SVG and JSX for all 50 drawings.

## Local development

Use Node.js 22.12+ or 24+ and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check the source, bundle the React application, validate the exported assets and build the offline archive. Use `npm run preview` to serve the production build.

## Cloudflare Workers Static Assets

Connect this repository to Workers Builds. Use the repository root and production branch `main`. Set the name to `pip-and-pixel`, the build command to `npm run build` and the deploy command to `npx wrangler deploy`. The included `wrangler.jsonc` serves `dist`. Set the public URLs in index.html, src/Docs.tsx and llms.txt to your production domain when moving the site.

## After hours

The meadow at the top of the gallery turns into a campsite in the footer. Link to `#campfire` to jump directly to it. The fire, stars and wish animation respect the operating system’s reduced-motion preference.

## Workshop guide

- Press `/` to search. Bookmark drawings to keep a browser-local collection. Download saved icons as a ZIP with your current stroke, size and color. The Motion gallery exports saved animations, and the Icons page exports static drawings.
- Switch between compact and comfortable grids. Use the left and right arrow keys in a preview to move through the current results. On desktop, hover over an icon to copy its SVG directly.
- Open an icon to switch between static and animated SVG, or copy JSX. Default icons inherit the text color. Give icon-only buttons an accessible name.
- The download in the site header contains the asset library. The release archive also includes the offline site, these notes and the font licenses.
- Source SVGs live in `Icons` and `Motion`. Update `src/catalog.json` or `src/motion.json` alongside the drawings.
- `Interactions` contains standalone HTML studies. Like resets on reload, Save uses browser storage, and Copy SVG confirms success after writing to the clipboard.
- Typography uses DM Sans and Fraunces. License texts are in `src`.

[Suggest an icon or report a problem](https://github.com/nawazish2/pip-and-pixel/issues). Include the size, the action and what you expected to see.

## Search the registry

[registry.json](./registry.json) lists every drawing by stable filename ID, display name, category and keywords. Each entry has a static SVG path. The motion field is either null or an object with the animated SVG path and a description. Resolve both paths relative to the registry file. The shared viewBox is 24 × 24. Reuse terms are pending.

Search locally with Node.js, with no installation required. Each command prints a JSON array. All search words must match, case-insensitively. Category names match exactly, ignoring case.

```sh
node scripts/search.mjs bell
node scripts/search.mjs favorite --category Social --motion
node scripts/search.mjs --motion
```

After changing drawings, catalog data, aliases, motion notes or the project version, run `npm run registry` and commit the updated JSON. Run `npm test` to check the index and search behavior. The production build includes the registry and its referenced SVGs in both `dist/` and the offline release ZIP. This is a static file, so clients filter the data locally.
