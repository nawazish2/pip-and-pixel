import { findIcons } from "./catalog.mjs";
import { parseArgs } from "node:util";
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { motion: { type: "boolean" }, category: { type: "string" } },
});
console.log(JSON.stringify(findIcons(positionals.join(" "), values), null, 2));
