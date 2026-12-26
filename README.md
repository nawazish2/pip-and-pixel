# Pip & Pixel

A design workshop built in public. Browse 50 icons and 13 animations, export custom SVG or JSX and explore three standalone HTML interactions.

**Public preview.** Reuse terms for the project are undecided. The bundled fonts retain their own licenses.

## Local development

Use Node.js 22.12+ or 24+ and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check the source, bundle the React application, validate the exported assets and build the offline archive. Use `npm run preview` to serve the production build.

## Cloudflare Workers Static Assets

Connect this repository to Workers Builds. Use the repository root and production branch `main`. Set the name to `pip-and-pixel`, the build command to `npm run build` and the deploy command to `npx wrangler deploy`. The included `wrangler.jsonc` serves `dist`. The previous Python build has been retired.

## After hours

The meadow at the top of the gallery turns into a campsite in the footer. Link to `#campfire` to jump directly to it. The fire, stars and wish animation respect the operating system’s reduced-motion preference.

## Workshop guide

- Press `/` to search. Bookmark drawings to keep a browser-local collection. Download saved icons as a ZIP with your current stroke, size and color.
- Switch between compact and comfortable grids. Use the left and right arrow keys in a preview to move through the current results. On desktop, hover over an icon to copy its SVG directly.
- Open an icon to switch between static and animated SVG, or copy JSX. Default icons inherit the text color. Give icon-only buttons an accessible name.
- The download in the site header contains the asset library. The release archive also includes the offline site, these notes and the font licenses.
- Source SVGs live in `Icons` and `Motion`. Update `src/catalog.json` or `src/motion.json` alongside the drawings.
- `Interactions` contains standalone HTML studies. Like resets on reload, Save uses browser storage, and Copy SVG confirms success after writing to the clipboard.
- Typography uses DM Sans and Fraunces. License texts are in `src`.

[Suggest an icon or report a problem](https://github.com/nawazish2/pip-and-pixel/issues). Include the size, the action and what you expected to see.
