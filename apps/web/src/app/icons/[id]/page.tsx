import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { registry } from "@/lib/catalog";
import { notFound } from "next/navigation";
import { IconDetail } from "./IconDetail";
import "./detail.css";

export function generateStaticParams() {
  return registry.icons.map((icon) => ({ id: icon.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const icon = registry.icons.find((i) => i.id === id);
  if (!icon) notFound();
  return {
    title: icon.name + " SVG icon · Pip & Pixel",
    description:
      "Customize the " +
      icon.name +
      " icon from the " +
      icon.category +
      " collection. Preview stroke, size" +
      (icon.motion ? ", motion" : "") +
      " and color, then copy SVG or React code.",
    alternates: { canonical: "/icons/" + icon.id },
  };
}

export default async function IconDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const icon = registry.icons.find((i) => i.id === id);
  if (!icon) notFound();

  const terms = new Set([...icon.keywords, ...icon.id.split("-")]);
  const related = registry.icons
    .filter((candidate) => candidate.id !== id)
    .map((candidate) => {
      const words = new Set([
        ...candidate.keywords,
        ...candidate.id.split("-"),
      ]);
      const shared = [...words].filter((word) => terms.has(word)).length;
      return {
        candidate,
        score: shared * 3 + Number(candidate.category === icon.category) * 2,
      };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((entry) => entry.candidate);
  const read = (file: string) =>
    readFileSync(resolve(process.cwd(), "../..", file), "utf8").trim();
  const drawing = {
    still: read(icon.svg),
    motion: icon.motion ? read(icon.motion.svg) : "",
  };
  return (
    <IconDetail key={id} icon={icon} drawing={drawing} related={related} />
  );
}
