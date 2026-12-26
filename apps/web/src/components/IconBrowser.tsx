"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { categories, getIconComponent, type RegistryIcon } from "@/lib/catalog";

export function IconBrowser({ icons }: { icons: RegistryIcon[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return icons.filter((icon) => {
      if (category !== "All" && icon.category !== category) return false;
      if (!q) return true;
      return (
        icon.name.toLowerCase().includes(q) ||
        icon.id.includes(q) ||
        icon.category.toLowerCase().includes(q) ||
        icon.keywords.some((k) => k.includes(q))
      );
    });
  }, [icons, query, category]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <input
          type="search"
          className="search-input"
          placeholder={`Search ${icons.length} icons by name, category, or keyword...`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={category === cat ? "btn-primary" : "btn-outline"}
              style={{ minHeight: 32, padding: "0 12px", fontSize: "0.8rem" }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="icon-grid">
        {filtered.map((icon) => {
          const Icon = getIconComponent(icon.name);
          return (
            <Link key={icon.id} href={`/icons/${icon.id}`} className="icon-card">
              {icon.motion && <span className="motion-dot">motion</span>}
              <Icon size={28} />
              <span>{icon.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
