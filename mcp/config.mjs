import { fileURLToPath } from "node:url";
const entry = fileURLToPath(new URL("./server.mjs", import.meta.url));
console.log(
  JSON.stringify(
    {
      mcpServers: {
        "pip-and-pixel": { command: process.execPath, args: [entry] },
      },
    },
    null,
    2,
  ),
);
