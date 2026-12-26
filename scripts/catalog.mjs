import { readFileSync } from "node:fs";
export const registry = JSON.parse(
  readFileSync(new URL("../registry.json", import.meta.url), "utf8"),
);
export function findIcons(query = "", { category, motion = false } = {}) {
  const terms = query.toLowerCase().split(/\s+/);
  return registry.icons.filter((icon) => {
    if (motion && !icon.motion) return false;
    if (category && icon.category.toLowerCase() !== category.toLowerCase())
      return false;
    const index = [icon.id, icon.name, icon.category, ...icon.keywords]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => index.includes(term));
  });
}
