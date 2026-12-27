import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { registry } from "@/lib/catalog";
import Studio from "./Studio";
import "./studio.css";
export const metadata = { title: "Icon Studio · Pip & Pixel" };
function read(path: string) {
  return readFileSync(resolve(process.cwd(), "../..", path), "utf8").trim();
}
export default function StudioPage() {
  const drawings = Object.fromEntries(
    registry.icons.map((i) => [
      i.id,
      { still: read(i.svg), motion: i.motion ? read(i.motion.svg) : "" },
    ]),
  );
  return <Studio drawings={drawings} />;
}
