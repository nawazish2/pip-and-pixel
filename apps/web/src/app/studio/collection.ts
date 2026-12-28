import { strToU8, zipSync } from "fflate";

export function collectionZip(
  entries: { id: string; svg: string; react: string; css: string }[],
) {
  const files: Record<string, Uint8Array> = {};
  for (const { id, svg } of entries) {
    if (!/^[a-z0-9-]+$/.test(id) || files["svg/" + id + ".svg"])
      throw new Error("Invalid or duplicate icon ID");
    files["svg/" + id + ".svg"] = strToU8(svg);
  }
  files["icons.jsx"] = strToU8(entries.map((e) => e.react).join("\n\n"));
  files["icons.css"] = strToU8(entries.map((e) => e.css).join("\n\n"));
  return zipSync(files, { level: 6 });
}
