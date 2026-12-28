# Pip & Pixel

Handcrafted React icons with pure-CSS motion and built-in UI states. Zero JS overhead, MIT licensed.

- **250** handcrafted `24×24` SVG icons (`1.75px` stroke, round caps & joins, `currentColor`)
- **95** pure-CSS animated SVGs with `@media (prefers-reduced-motion: no-preference)`
- **16** stateful React icon components (`CopyStateIcon`, `DownloadStateIcon`, `LockStateIcon`, `EyeStateIcon`, `PlayStateIcon`, `ThemeStateIcon`, `LikeStateIcon`, `BookmarkStateIcon`, `VolumeStateIcon`, `MenuStateIcon`, `ChevronStateIcon`, `BellStateIcon`, `ExpandStateIcon`, `StarStateIcon`, `SortStateIcon`, `SyncStateIcon`)
- **10** installable shadcn micro-interaction components (`276` total `/r/*.json` registry items)
- **4** local stdio MCP tools (`search_icons`, `inspect_icon`, `get_icon`, `suggest_flow`) plus `registry.json` and `llms.txt`

## Install

```bash
npm install pip-and-pixel
```

```tsx
import { PipProvider, Heart, DownloadStateIcon } from "pip-and-pixel";

export function Example() {
  return (
    <PipProvider size={20} strokeWidth={1.75}>
      <Heart animated trigger="hover" />
      <DownloadStateIcon state="loading" />
    </PipProvider>
  );
}
```

Or add any icon or micro-interaction directly via shadcn:

```bash
npx shadcn@latest add https://pip-and-pixel.vercel.app/r/heart.json
```

## MCP setup

```json
{
  "mcpServers": {
    "pip-and-pixel": {
      "command": "npx",
      "args": ["-y", "pip-and-pixel-mcp"]
    }
  }
}
```

## Monorepo structure

```text
pip-and-pixel/
├── Icons/                  # 250 source static SVGs
├── Motion/                 # 95 source pure-CSS animated SVGs
├── Interactions/           # Original standalone HTML studies
├── data/                   # catalog.json, motion.json, aliases.json
├── scripts/                # SVG validator, unified generator, tests
├── packages/
│   ├── react/              # npm: pip-and-pixel
│   └── mcp/                # npm: pip-and-pixel-mcp
└── apps/
    └── web/                # Next.js App Router site + /r/* + /llms.txt
```

## Development

```bash
npm install
npm run dev      # starts apps/web on http://localhost:3000
npm run build    # validates SVGs, generates packages/react + /r/*, runs tests, builds Next.js
npm test         # runs registry, library sync, and MCP stdio tests
```

## Documentation

- **Live site & interactive docs:** https://pip-and-pixel.vercel.app/docs
- **React package README:** [packages/react/README.md](packages/react/README.md)
- **MCP server guide:** [mcp/README.md](mcp/README.md) and [packages/mcp/README.md](packages/mcp/README.md)
- **Agent instructions:** [AGENTS.md](AGENTS.md)
- **Contributing guide:** [CONTRIBUTING.md](CONTRIBUTING.md)
- **Changelog:** [CHANGELOG.md](CHANGELOG.md)

## License

MIT
