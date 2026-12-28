# Contributing to Pip & Pixel

Thanks for helping grow Pip & Pixel. Every icon, animation, and stateful component is generated from one source of truth so React, shadcn, MCP, and the website never drift.

## Icon design rules

The validator checks the root of every static and animated SVG.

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
3. Add search keywords to `data/aliases.json`.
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
- Commit regenerated `registry.json`, `packages/react/src/`, `public/r/`, and `apps/web/public/`.
