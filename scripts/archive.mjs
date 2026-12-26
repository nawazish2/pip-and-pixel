import { dirname } from "node:path";
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { zipSync, unzipSync } from "fflate";
const files = {};
function collect(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = dir + "/" + item.name;
    if (item.isDirectory()) collect(path);
    else if (/\.(svg|html)$/.test(path)) files[path] = readFileSync(path);
  }
}
for (const dir of ["Icons", "Interactions", "Motion"]) collect(dir);
for (const path of ["registry.json", "llms.txt"])
  files[path] = readFileSync(path);
for (const [path, data] of Object.entries(files)) {
  if (path.endsWith(".html")) continue;
  mkdirSync(dirname("dist/" + path), { recursive: true });
  writeFileSync("dist/" + path, data);
}
files["index.html"] = readFileSync("dist/index.html");
files["public/pip-and-pixel.png"] = readFileSync("public/pip-and-pixel.png");
files["licenses/ibm-plex-mono.txt"] = readFileSync(
  "node_modules/@fontsource/ibm-plex-mono/LICENSE",
);
files["mcp/README.md"] = readFileSync("mcp/README.md");
files["README.md"] = readFileSync("README.md");
for (const f of ["dm-sans", "fraunces"])
  files["licenses/" + f + ".txt"] = readFileSync(
    "node_modules/@fontsource-variable/" + f + "/LICENSE",
  );
const zip = zipSync(files);
for (const [name, data] of Object.entries(unzipSync(zip)))
  if (!files[name].equals(data)) throw Error(name);
writeFileSync("dist/Pip-and-Pixel.zip", zip);
const catalog = JSON.parse(readFileSync("src/catalog.json", "utf8"));
const motion = JSON.parse(readFileSync("src/motion.json", "utf8"));
if (
  catalog.length !== 50 ||
  new Set(catalog.map(([name]) => name)).size !== 50 ||
  Object.keys(motion).length !== 13
)
  throw Error("Unexpected catalog size");
for (const path of [
  ...catalog.map((row) => row[2]),
  ...Object.keys(motion).map((n) => "Motion/" + n.toLowerCase() + ".svg"),
]) {
  if (!files[path]?.toString().includes('viewBox="0 0 24 24"'))
    throw Error(path);
}
for (const demo of ["like", "save", "copy"])
  if (!files["Interactions/" + demo + ".html"]) throw Error(demo);
console.log(
  "Verified all 50 icons, 13 animated variants and three interaction studies.",
);
