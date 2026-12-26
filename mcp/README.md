# Pip & Pixel MCP server

A local, read-only Model Context Protocol server. Your client starts a Node.js process over stdio. The server reads the checked-out catalog and drawings. It opens no network port and needs no API key. Your client controls which results it sends to its model.

## Connect a client

Use Node.js 22.12+ or 24+ and npm. If you have already cloned the repository, run the last three commands from its root.

```sh
git clone https://github.com/nawazish2/pip-and-pixel.git
cd pip-and-pixel
npm ci
npm run test:mcp
npm run --silent mcp:config
```

The last command prints JSON with absolute paths for this checkout. For clients that use an `mcpServers` object, merge the `pip-and-pixel` entry into the existing object. For other local stdio clients, use the generated command and args in their server settings. Reload the client and check that it lists the three tools below. Regenerate the configuration after moving the repository or changing the Node installation.

For manual configuration, the executable is Node and the sole argument is the absolute path to `mcp/server.mjs`. The client manages the server lifetime. A manually started process waits silently for protocol input. The hosted gallery is a static site. Clients that only accept remote HTTP servers cannot use this transport directly.

## Try it

Ask your connected agent to find an animated bell, inspect the matching icon and retrieve it as a blue 32 px SVG. Keep the reduced-motion styles intact.

| Tool | Example arguments | Output |
| --- | --- | --- |
| `search_icons` | `{"query":"bell","category":"Social","motion":true}` | Matching IDs, names, categories and animation availability |
| `inspect_icon` | `{"id":"notification"}` | ViewBox, keywords, paths and motion description |
| `get_icon` | `{"id":"notification","variant":"animated","size":32,"stroke":2,"color":"#315de1"}` | SVG markup and the source path |

All search filters are optional. Search terms match together and category ignores case. Use an exact returned ID for inspection or retrieval. The default variant is static. Options support integer size 12–64, stroke width 1–2.5, and currentColor or a six-digit hex color. Omitted options preserve the source drawing. Missing variants and invalid inputs return tool errors.

Successful calls include the catalog version and reuse status, both in structured content and JSON text. Reuse terms are pending. Run `npm run test:mcp` to verify tool discovery, file fidelity and errors against a real local client.
