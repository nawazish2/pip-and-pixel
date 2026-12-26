# Contributing to Pip & Pixel

Thanks for helping grow Pip & Pixel. Every icon, animation, and stateful component is generated from one source of truth so React, shadcn, MCP, and the website never drift.

## Icon design rules

Every source SVG in `Icons/` and `Motion/` is enforced by `scripts/validate-icons.mjs`:

- Exact `viewBox="0 0 24 24"`, `width="24"`, `height="24"`.
- `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`.
- `stroke-linecap="round"`, `stroke-linejoin="round"`.
- No hardcoded hex colors in source SVGs.
- Keep artwork optically balanced inside a `3` to `21` safe area.
- Animated SVGs in `Motion/` must wrap `@keyframes` inside `@media (prefers-reduced-motion: no-preference)`.

## Adding a static icon

1. Draw `Icons/<Category>/<id>.svg` using an existing category (`Navigation`, `Actions`, `Workspace`, `Social`, `Commerce`, `Studio`, `Nature`, `Objects`).
2. Add `[ "<Name>", "<Category>", "Icons/<Category>/<id>.svg" ]` to `data/catalog.json`.
3. Add search keywords to `data/aliases.json`.
4. Run:
   ```sh
   npm run registry
   npm run build
   ```
5. Check your icon at `http://localhost:3000/icons/<id>` (`npm run dev`).

## Adding a pure-CSS animated icon

1. Create `Motion/<lowercase-name>.svg` preserving the exact paths from `Icons/`.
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
