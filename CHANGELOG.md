# Changelog

All notable changes to Pip & Pixel are documented in this file.

## [0.15.0] - 2026-12-27

### Added
- **Unified monorepo (npm workspaces):** single source of truth generating `packages/react` (`pip-and-pixel`), `packages/mcp` (`pip-and-pixel-mcp`), 126 shadcn registry items (`/r/*.json`), and `apps/web` (Next.js 15 App Router).
- **100 handcrafted 24×24 icons:** expanded from 50 to 100 icons across all 8 categories.
- **30 pure-CSS animated icons:** expanded from 13 to 30 animated SVGs with `prefers-reduced-motion` support and `trigger="mount" | "hover" | "always"` in React.
- **16 stateful UI verb components:** `CopyStateIcon`, `DownloadStateIcon`, `LockStateIcon`, `EyeStateIcon`, `PlayStateIcon`, `ThemeStateIcon`, `LikeStateIcon`, `BookmarkStateIcon`, `VolumeStateIcon`, `MenuStateIcon`, `ChevronStateIcon`, `BellStateIcon`, `ExpandStateIcon`, `StarStateIcon`, `SortStateIcon`, and `SyncStateIcon` (all available in `pip-and-pixel` and `/r/*-state-icon.json`).
- **10 shadcn micro-interactions:** `like-button`, `save-button`, `copy-svg-button`, `theme-toggle`, `notification-bell`, `share-pill`, `download-button`, `password-toggle`, `star-rating`, and `copy-code-button`.
- **Flow-aware MCP tool (`suggest_flow`):** recommends curated icons, stateful components, and React imports for full UI flows (`auth`, `checkout`, `toolbar`, `social`, `media`, `developer`).
- **Next.js App Router site deployed to Vercel:** live at https://pip-and-pixel.vercel.app with 110 statically prerendered routes, 2-column `/docs` and `/mcp` guides, live `RealUiPreview`, hover quick-copy, `/` search shortcut, dark preview toggles, and zero-result GitHub icon-request links.
- **MIT License & CI:** added `LICENSE` (MIT), `scripts/validate-icons.mjs`, `scripts/library.test.mjs`, `.github/workflows/ci.yml`, and `.github/ISSUE_TEMPLATE/icon-request.md`.

## [0.14.0] - 2026-12-26

### Added
- Initial 50 SVG icons, 13 pure-CSS animations, 3 HTML interaction studies, `registry.json`, `llms.txt`, and local stdio MCP server (`search_icons`, `inspect_icon`, `get_icon`).
