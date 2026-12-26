"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  ["/icons", "Icons"],
  ["/motion", "Motion"],
  ["/interactions", "Interactions"],
  ["/design", "Design"],
  ["/mcp", "MCP & Agents"],
  ["/docs", "Docs"],
] as const;

export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav className="site-nav" aria-label="Main navigation">
      {nav.map(([href, label]) => {
        const active =
          pathname === href || (href === "/icons" && pathname.startsWith("/icons/"));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={"nav-link" + (active ? " is-active" : "")}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
