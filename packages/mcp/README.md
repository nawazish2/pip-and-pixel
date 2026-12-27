# pip-and-pixel-mcp

Local stdio MCP server for the Pip & Pixel SVG and animated icon library. Works with Cursor, Claude Desktop, Antigravity, and any MCP client with zero API keys.

## Quick setup

Add to your MCP client configuration:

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

## Available tools

- `search_icons` — filter icons by keyword, category, or animated capability.
- `inspect_icon` — read exact ID, viewBox, source paths, and motion metadata.
- `get_icon` — retrieve static or animated SVG tuned to custom `size`, `stroke`, and `color`.
- `suggest_flow` — suggest icons and stateful React components for a UI flow.

## License

MIT
