import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { motion: { type: "boolean" }, category: { type: "string" } },
});
const registry = JSON.parse(
  readFileSync(new URL("../registry.json", import.meta.url), "utf8"),
);
const terms = positionals.join(" ").toLowerCase().split(/\s+/);
const results = registry.icons.filter((icon) => {
  if (values.motion && !icon.motion) return false;
  if (
    values.category &&
    icon.category.toLowerCase() !== values.category.toLowerCase()
  )
    return false;
  const index = [icon.id, icon.name, icon.category, ...icon.keywords]
    .join(" ")
    .toLowerCase();
  return terms.every((term) => index.includes(term));
});
console.log(JSON.stringify(results, null, 2));
