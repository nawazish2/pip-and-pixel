import discovery from "../llms.txt?raw";
import registry from "../registry.json?raw";
import catalog from "./catalog.json";
import motion from "./motion.json";
import aliases from "./aliases.json";
import { zipSync, strToU8 } from "fflate";
const tags: Record<string, string> = aliases;
const icons = import.meta.glob<string>("../Icons/**/*.svg", {
  eager: true,
  query: "?raw",
  import: "default",
});
const animations = import.meta.glob<string>("../Motion/*.svg", {
  eager: true,
  query: "?raw",
  import: "default",
});
export const examples = import.meta.glob<string>("../Interactions/*.html", {
  eager: true,
  query: "?raw",
  import: "default",
});
const notes: Record<string, string[]> = motion;
export const list = catalog.map(([name, category, path]) => ({
  name,
  category,
  raw: icons["../" + path],
  motion: animations["../Motion/" + name.toLowerCase() + ".svg"] as
    string | undefined,
  note: notes[name]?.[1],
  tint: notes[name]?.[0],
  terms: [name, category, tags[name] ?? ""].join(" ").toLowerCase(),
}));
export type Item = (typeof list)[number];
export const lookup = (name: string) => list.find((i) => i.name === name)!;
export const moving = Object.keys(motion).map(lookup);
export const categories = [
  "All icons",
  ...new Set(list.map((i) => i.category)),
];
export type Options = { size: number; stroke: number; color: string };
export const defaults: Options = {
  size: 24,
  stroke: 1.75,
  color: "currentColor",
};
export function format(item: Item, opt: Options, animate = false) {
  return ((animate && item.motion) || item.raw)
    .replace(
      'width="24" height="24"',
      'width="' + opt.size + '" height="' + opt.size + '"',
    )
    .replace('stroke-width="1.75"', 'stroke-width="' + opt.stroke + '"')
    .replace("currentColor", opt.color);
}
export function jsx(svg: string) {
  return svg
    .replaceAll("stroke-width", "strokeWidth")
    .replaceAll("stroke-linecap", "strokeLinecap")
    .replaceAll("stroke-linejoin", "strokeLinejoin")
    .replaceAll("stroke-dasharray", "strokeDasharray")
    .replaceAll("class=", "className=")
    .replace(
      /<style>(.*?)<\/style>/gs,
      (_, css) => "<style>{" + JSON.stringify(css) + "}</style>",
    );
}
export function download(
  filename: string,
  data: BlobPart,
  type = "image/svg+xml",
) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export function buildZip(saved?: Item[], opt = defaults, animate = false) {
  const files: Record<string, Uint8Array> = {};
  if (saved) {
    for (const item of saved)
      files[item.name.toLowerCase().replaceAll(" ", "-") + ".svg"] = strToU8(
        format(item, opt, animate),
      );
  } else {
    files["llms.txt"] = strToU8(discovery);
    files["registry.json"] = strToU8(registry);
    for (const [path, source] of Object.entries({
      ...icons,
      ...animations,
      ...examples,
    }))
      files[path.slice(3)] = strToU8(source);
  }
  files["Preview.txt"] = strToU8(
    "Pip & Pixel | Public preview. Reuse terms pending.\nhttps://github.com/nawazish2/pip-and-pixel",
  );
  return new Uint8Array(zipSync(files)).buffer;
}
export function bundle(saved?: Item[], opt = defaults, animate = false) {
  download(
    saved
      ? animate
        ? "Pip-and-Pixel-motion.zip"
        : "Pip-and-Pixel-saved.zip"
      : "Pip-and-Pixel.zip",
    buildZip(saved, opt, animate),
    "application/zip",
  );
}
