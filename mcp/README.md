# Pip & Pixel MCP server

A local, read-only Model Context Protocol server over stdio. It reads the Pip & Pixel catalog and source drawings with zero network ports and no API keys. Licensed under the MIT License.

## Connect a client

### Via npx (recommended once published)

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

### From a local checkout

Requires Node.js 22+ and npm:

```sh
git clone https://github.com/nawazish2/pip-and-pixel.git
cd pip-and-pixel
npm ci
npm run test:mcp
npm run --silent mcp:config
```

Merge the printed `pip-and-pixel` entry into your client's `mcpServers` config (Cursor, Claude Desktop, Antigravity, or Claude Code) and reload.

## Available tools

| Tool | Example arguments | Output |
| :--- | :--- | :--- |
| `search_icons` | `{"query":"bell","category":"Social","motion":true}` | Matching IDs, names, categories, and animation availability |
| `inspect_icon` | `{"id":"notification"}` | ViewBox, keywords, source paths, and motion description |
| `get_icon` | `{"id":"notification","variant":"animated","size":32,"stroke":2,"color":"#2553d4"}` | Static or animated SVG markup and source path |
| `suggest_flow` | `{"flow":"auth"}` | Curated icon list, stateful React components, and ready-to-paste import statement |

All search filters are optional. `get_icon` supports integer `size` (12 to 64), `stroke` (1 to 2.5), and `currentColor` or a six-digit hex `color`. Successful responses return both structured content and JSON text including catalog `version` and `reuseTerms: "MIT"`.

Run `npm run test:mcp` to verify tool discovery, SVG fidelity, `suggest_flow`, and error handling against a real stdio client.
