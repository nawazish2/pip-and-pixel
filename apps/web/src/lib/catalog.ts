import * as PipIcons from "pip-and-pixel";
import type { ComponentType } from "react";
import type { PipIconProps } from "pip-and-pixel";
import registryData from "../../../../registry.json";

export interface RegistryIcon {
  id: string;
  name: string;
  category: string;
  keywords: string[];
  svg: string;
  motion: { svg: string; description: string } | null;
}

export const registry = registryData as {
  version: string;
  icons: RegistryIcon[];
};

export const iconCount = registry.icons.length;
export const motionCount = registry.icons.filter((icon) => icon.motion).length;

export function toPascal(name: string): string {
  return name
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

export function getIconComponent(
  name: string,
): ComponentType<PipIconProps> {
  const key = toPascal(name) + "Icon";
  return (PipIcons as unknown as Record<string, ComponentType<PipIconProps>>)[
    key
  ];
}

export function matchesIcon(icon: RegistryIcon, query: string) {
  const text = [icon.name, icon.id, icon.category, ...icon.keywords].join(" ").toLowerCase();
  return query.trim().toLowerCase().split(/\s+/).every(term => text.includes(term));
}

export const releaseCategories = ["Craft", "Finance", "Weather", "Audio", "Companions"];
export const categories = [
  "All",
  "New",
  ...Array.from(new Set(registry.icons.map((i) => i.category))).sort(),
];
