import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { strict as assert } from "node:assert";
const read = (path) => readFileSync(path, "utf8");
const json = (path) => JSON.parse(read(path));
const catalog = json("src/catalog.json"),
  notes = json("src/motion.json"),
  tags = json("src/aliases.json");
const paths = new Set();
function svg(path) {
  assert.match(path, /^(Icons\/[A-Za-z]+|Motion)\/[a-z0-9-]+\.svg$/);
  assert(!paths.has(path), "Duplicate SVG: " + path);
  assert.match(read(path), /viewBox="0 0 24 24"/, path);
  paths.add(path);
  return path;
}
const icons = catalog
  .map(([name, category, path]) => {
    const id = path
      .split("/")
      .pop()
      .replace(/\.svg$/, "");
    assert.equal(path, "Icons/" + category + "/" + id + ".svg");
    const animation = notes[name];
    return {
      id,
      name,
      category,
      keywords: tags[name]?.split(/\s+/) ?? [],
      svg: svg(path),
      motion: animation
        ? {
            svg: svg("Motion/" + name.toLowerCase() + ".svg"),
            description: animation[1],
          }
        : null,
    };
  })
  .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
for (const field of ["name", "id"])
  assert.equal(
    new Set(icons.map((i) => i[field])).size,
    icons.length,
    "Duplicate " + field,
  );
for (const name of [...Object.keys(tags), ...Object.keys(notes)])
  assert(
    icons.some((i) => i.name === name),
    "Unknown icon: " + name,
  );
for (const dir of ["Icons", "Motion"])
  for (const file of readdirSync(dir, { recursive: true }))
    if (file.endsWith(".svg"))
      assert(paths.has(dir + "/" + file), "Unindexed file: " + file);
const registry = {
  schemaVersion: 1,
  version: json("package.json").version,
  reuseTerms: "pending",
  viewBox: [0, 0, 24, 24],
  icons,
};
const output = JSON.stringify(registry, null, 2) + "\n";
if (process.argv.includes("--check")) {
  if (read("registry.json") !== output)
    throw Error(
      "registry.json is stale. Run npm run registry and commit the result.",
    );
} else writeFileSync("registry.json", output);
console.log(
  icons.length +
    " icons and " +
    Object.keys(notes).length +
    " animations indexed.",
);
