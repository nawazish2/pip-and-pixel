"use client";

import { useState, useRef, useEffect } from "react";
import { Menu, Close } from "pip-and-pixel";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  ["/icons", "Icons"],
  ["/studio", "Studio"],
  ["/motion", "Motion"],
  ["/interactions", "Interactions"],
  ["/design", "Design"],
  ["/mcp", "MCP & Agents"],
  ["/docs", "Docs"],
] as const;

export function SiteNav() {
  const pathname = usePathname();
  const [open, set] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => set(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        set(false);
        button.current?.focus();
      }
    }
    function outside(e: Event) {
      if (!(e.target as Element).closest(".site-nav,.menu-btn")) set(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <>
      <button
        className="menu-btn"
        ref={button}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => set(!open)}
      >
        {open ? <Close /> : <Menu />}
      </button>
      <nav
        id="main-menu"
        data-open={open}
        onClick={() => set(false)}
        className="site-nav"
        aria-label="Main navigation"
      >
        {nav.map(([href, label]) => {
          const active =
            pathname === href ||
            (href === "/icons" && pathname.startsWith("/icons/"));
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
    </>
  );
}
