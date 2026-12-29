# pip-and-pixel-mcp

A local, read-only [Model Context Protocol server](https://pip-and-pixel.vercel.app/mcp) for finding hand-drawn icons, retrieving SVGs and choosing React components for a UI flow.

## Connect

Use Node.js 22.18+ with npm. In a client that supports `mcpServers`, add this entry and restart the client. If you already have a server list, keep its existing entries.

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

The first run may download the package from npm. The server then reads bundled files and communicates through stdio. It needs no API key or listening port. To pin a release, use `pip-and-pixel-mcp@0.17.0` as the final argument.

## First request

> Find an animated bell, inspect the matching icon, then give me its SVG at 20px with a blue #3155c5 stroke.

| Tool | Example arguments | Result |
| --- | --- | --- |
| `search_icons` | `{"query":"bell","motion":true}` | Matching names and IDs |
| `inspect_icon` | `{"id":"notification"}` | Keywords, source paths and motion description |
| `get_icon` | `{"id":"notification","variant":"animated","size":20,"color":"#3155c5"}` | SVG markup for the selected variant |
| `suggest_flow` | `{"flow":"auth"}` | Suggested drawings, state components and imports |

Use the ID returned by search, such as `notification`, rather than a React component name. If an animated variant is unavailable, request `"variant":"static"`.

## Troubleshooting

- **The client cannot find npx.** Run `command -v npx` on macOS or Linux, or `where.exe npx` on Windows. Make sure your client can access that installation.
- **Nothing appears in the terminal.** The server waits for an MCP client. Connect it through the client configuration above.
- **You want to use local drawings.** Follow the [checkout guide](https://github.com/nawazish2/pip-and-pixel/blob/main/mcp/README.md).

[Browse the catalog](https://pip-and-pixel.vercel.app/icons) · [MIT license](https://github.com/nawazish2/pip-and-pixel/blob/main/LICENSE)
