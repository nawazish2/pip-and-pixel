[![Pip & Pixel — Little icons. Big personality.](.github/assets/cover.svg)](https://pip-and-pixel.vercel.app/)

<p align="center">
  <a href="https://pip-and-pixel.vercel.app/icons"><strong>Browse icons</strong></a> ·
  <a href="https://pip-and-pixel.vercel.app/studio#starters">Open Studio</a> ·
  <a href="https://pip-and-pixel.vercel.app/motion">Motion gallery</a> ·
  <a href="https://pip-and-pixel.vercel.app/docs">Docs</a> ·
  <a href="https://pip-and-pixel.vercel.app/mcp">MCP</a>
</p>

# Pip & Pixel

**250 hand-drawn SVG icons, 95 CSS animations and 16 stateful React components.** Start with a 24 × 24 drawing, give it a little motion, or let it respond to an action in your app. All drawings share rounded joins and a default stroke of 1.75.

[![CI](https://github.com/nawazish2/pip-and-pixel/actions/workflows/ci.yml/badge.svg)](https://github.com/nawazish2/pip-and-pixel/actions/workflows/ci.yml)
[![React package on npm](https://img.shields.io/npm/v/pip-and-pixel?label=React&color=3155c5)](https://www.npmjs.com/package/pip-and-pixel)
[![MCP package on npm](https://img.shields.io/npm/v/pip-and-pixel-mcp?label=MCP&color=23715a)](https://www.npmjs.com/package/pip-and-pixel-mcp)
[![MIT license](https://img.shields.io/badge/license-MIT-ffe19c)](LICENSE)

## Try an icon

[Make Pocket Cat blink](https://pip-and-pixel.vercel.app/icons/pocket-cat?style=Duotone&size=32), change its colors and copy the SVG. For a whole set, open [Studio starter sets](https://pip-and-pixel.vercel.app/studio#starters), choose **Pocket pals** and select **Save a copy**. Apply one style to the entire set, share a snapshot link or download a ZIP with SVG, React and CSS files.

| Drawing | React import | SVG source |
| --- | --- | --- |
| [Pocket Cat](https://pip-and-pixel.vercel.app/icons/pocket-cat) | `PocketCat` | [Static](Icons/Companions/pocket-cat.svg) · [Animated](Motion/pocket-cat.svg) |
| [Coffee](https://pip-and-pixel.vercel.app/icons/coffee) | `Coffee` | [Static](Icons/Objects/coffee.svg) · [Animated](Motion/coffee.svg) |
| [Tiny Rocket](https://pip-and-pixel.vercel.app/icons/tiny-rocket) | `TinyRocket` | [Static](Icons/Playful/tiny-rocket.svg) · [Animated](Motion/tiny-rocket.svg) |

## React quick start

Install [pip-and-pixel](https://www.npmjs.com/package/pip-and-pixel) in a React 18+ app that supports ES modules.

```sh
npm install pip-and-pixel
```

```tsx
import { Coffee, PocketCat } from "pip-and-pixel";

export function CoffeeBreak() {
  return (
    <span>
      <Coffee size={20} /> Coffee break <PocketCat animated />
    </span>
  );
}
```

Motion is opt-in and respects reduced motion. Add `trigger="hover"` to replay a supported animation when the pointer enters the icon.

### Connect an icon to a real action

Your app owns the state. Here the button toggles a bookmark, and the icon follows it.

```tsx
"use client";

import { useState } from "react";
import { BookmarkStateIcon } from "pip-and-pixel";

export function BookmarkButton() {
  const [saved, setSaved] = useState(false);
  return (
    <button type="button" aria-pressed={saved} onClick={() => setSaved(!saved)}>
      <BookmarkStateIcon state={saved ? "saved" : "idle"} size={20} />
      Bookmark
    </button>
  );
}
```

[React props and all 16 state components](packages/react/README.md) · [Try the interactions](https://pip-and-pixel.vercel.app/interactions)

## Add source files with shadcn

In a project configured for shadcn, add Heart directly to your codebase.

```sh
npx shadcn@latest add https://pip-and-pixel.vercel.app/r/heart.json
```

The [registry](https://pip-and-pixel.vercel.app/r/registry.json) contains 276 items, including 10 interactions. To get a custom size, color or duotone finish, export from Studio.

## Connect a coding assistant

For clients that use `mcpServers`, merge this entry into your configuration and restart the client.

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

Try asking **“Find an animated notification bell and give me its SVG at 20px in #3155c5.”** The local server reads the bundled catalog over stdio. It needs no API key.

[MCP tools and examples](mcp/README.md) · [Machine-readable catalog](registry.json) · [llms.txt](llms.txt)

## Run locally

To work on the library itself, use Node.js 22.18+ and npm.

```sh
git clone https://github.com/nawazish2/pip-and-pixel.git
cd pip-and-pixel
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm test` for the test suite and `npm run build:all` for the production check. Stop the dev server before building in the same checkout.

## Contribute

[Request an icon](https://github.com/nawazish2/pip-and-pixel/issues/new?template=icon-request.md) · [Report a bug](https://github.com/nawazish2/pip-and-pixel/issues/new?template=bug-report.yml) · [Contributor guide](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

Pip & Pixel is built in public and released under the [MIT license](LICENSE).
