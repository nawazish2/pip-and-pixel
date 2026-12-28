"use client";

import { useState, useRef, useEffect } from "react";
import { MenuStateIcon, Download, Check, Copy } from "pip-and-pixel";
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
  const [copied, setCopied] = useState(false);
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
        <MenuStateIcon state={open ? "open" : "closed"} size={22} />
      </button>
      <nav
        id="main-menu"
        data-open={open}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) set(false);
        }}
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
        <div className="mobile-drawer-footer">
          <button
            type="button"
            className="btn-outline"
            style={{ minHeight: 34, padding: "0 10px", fontSize: "0.75rem", flex: 1, justifyContent: "flex-start" }}
            onClick={async () => {
              await navigator.clipboard.writeText("npm install pip-and-pixel");
              setCopied(true);
              setTimeout(() => setCopied(false), 1400);
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <code>{copied ? "Copied npm install" : "npm i pip-and-pixel"}</code>
          </button>
          <Link
            href="/docs"
            className="btn-primary"
            style={{ minHeight: 34, padding: "0 14px", fontSize: "0.8rem" }}
          >
            <Download size={14} />
            Install
          </Link>
        </div>
      </nav>
    </>
  );
}
