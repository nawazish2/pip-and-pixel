# Contributing to Pip & Pixel

## First checkout

Use Node.js 22.18+ and npm. Fork the repo on GitHub if you plan to send a pull request, then replace `nawazish2` in the clone URL with your GitHub username.

```sh
git clone https://github.com/nawazish2/pip-and-pixel.git
cd pip-and-pixel
npm ci
git switch -c feature/my-change
npm run dev
```

Open [localhost:3000](http://localhost:3000). If that port is busy, use `npm run dev -- --port 3097` and open [localhost:3097](http://localhost:3097). The dev command compiles the React package before starting Next.js. Run commands from the repository root. Stop the dev server before a production build because both use the same Next.js output directory.

| Goal | Command |
| --- | --- |
| Search the catalog by keyword | `npm run search -- bell --motion` |
| Check SVG geometry and motion rules | `npm run validate:icons` |
| Rebuild the catalog from source metadata | `npm run registry` |
| Regenerate React, shadcn, web assets and the packaged MCP server | `npm run generate:library` |
| Compile React and run the tests, including README examples | `npm test` |
| Check only the local MCP server | `npm run test:mcp` |
| Run the same production build as CI | `npm run build:all` |

## Choose a starting point

- **Search terms.** Try `npm run search -- kitten`. The result comes from the “Pocket cat” entry in [data/aliases.json](data/aliases.json). Add a useful synonym to an existing drawing, then regenerate and check the search result.
- **Website.** Start in [apps/web/src/app](apps/web/src/app) for routes and [apps/web/src/components](apps/web/src/components) for shared controls.
- **React or shadcn.** Change [the generator](scripts/generate-library.mjs). It rewrites the generated package source and registry items.
- **MCP.** Start with [mcp/server.mjs](mcp/server.mjs) and [the local client guide](mcp/README.md).

## Updating the catalog

Run `npm run registry` after changing names, keywords or motion metadata. Then run `npm run build:all`. For a drawing-only edit, run the build directly. If the number of icons or animations changes, update the expected totals in [the catalog tests](scripts/registry.test.mjs), README, llms.txt, AGENTS.md and changelog. Review generated changes with `git status --short`.

## Icon design rules

Use [Pocket Cat](Icons/Companions/pocket-cat.svg) and [its motion file](Motion/pocket-cat.svg) as a working pair.

- Exact `viewBox="0 0 24 24"`, `width="24"`, `height="24"`.
- `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`.
- `stroke-linecap="round"`, `stroke-linejoin="round"`.
- No hardcoded hex colors in source SVGs.
- Animated SVGs in `Motion/` must wrap `@keyframes` inside `@media (prefers-reduced-motion: no-preference)`.

### Optical review

Start with the silhouette inside coordinates 3–21. Allow rounded edges and
diagonals to extend toward 2–22 for optical balance. Keep the outer stroke
inside the viewBox throughout the animation.

| Size | Check |
| --- | --- |
| 16px | The silhouette reads without a label. Counters and gaps stay open. |
| 24px | Compare the drawing with two neighbors. Match their weight and visual center. |
| 48px | Inspect joins, curves, stray points and unintended overlaps. |

Use one defining gesture per animation. Anchor each moving path to its
physical pivot, such as the base of a metronome arm. Use a unique
`pipPixel_ComponentNameN` keyframe name per moving part. Play once, settle
back into the static drawing and test replay. With reduced motion enabled,
the resting drawing should appear immediately.

Give each icon a concrete name and at least three useful search terms.
Check it on light and dark backgrounds, in a toolbar and beside text.

## Adding a static icon

1. Draw `Icons/<Category>/<id>.svg` using the closest category in `data/catalog.json`.
2. Add `[ "<Name>", "<Category>", "Icons/<Category>/<id>.svg" ]` to `data/catalog.json`.
3. Add space-separated keywords under the same display name in `data/aliases.json`, such as `"Pocket cat": "pet kitten feline cute"`.
4. Run:
   ```sh
   npm run registry
   npm run build
   ```
5. Check your icon at `http://localhost:3000/icons/<id>` (`npm run dev`).

## Adding a pure-CSS animated icon

1. Create `Motion/<kebab-case-id>.svg` preserving the exact paths from `Icons/`.
2. Add `"<Name>": [ "<pastel-tint>", "<short motion note>" ]` to `data/motion.json`.
3. Run `npm run registry && npm run build`.

## Adding a stateful UI verb

1. Add the component to `statefulSource` and `statefulRegistrySpecs` in `scripts/generate-library.mjs`.
2. Export it in `indexExports` inside `scripts/generate-library.mjs`.
3. Run `npm run build` to verify TypeScript compilation, `public/r/` generation, and tests.

## Pull request checklist

- `npm run build` passes with zero errors.
- New icons pass `npm run validate:icons` and look balanced at `16px` and `24px`.
- Include changed generated files in `registry.json`, `packages/react/src/`, `public/r/`, and `apps/web/public/`.
