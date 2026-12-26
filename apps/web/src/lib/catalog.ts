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

export const categories = [
  "All",
  ...Array.from(new Set(registry.icons.map((i) => i.category))),
];
