"use client";

import { useAnnouncement } from "./useAnnouncement";
import { routeTitles } from "@/lib/routeTitles";
import { useLayoutEffect, useState, useRef, useEffect } from "react";
import { Disclosure } from "./Disclosure";
import {
  ChevronDown,
  MenuStateIcon,
  Download,
  Check,
  Copy,
} from "pip-and-pixel";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  ["/icons", "Icons"],
  ["/studio", "Studio"],
  ["/motion", "Motion"],
  ["/docs", "Docs"],
] as const;
const extras = [
  ["/interactions", "Interactions"],
  ["/design", "Design"],
  ["/mcp", "MCP & Agents"],
] as const;

export function SiteNav() {
  const pathname = usePathname();
  // Sync on route commit, never on a click that may be cancelled or open a new tab.
  useLayoutEffect(() => {
    const title = routeTitles[pathname];
    if (title && document.title !== title) document.title = title;
  }, [pathname]);
  const [open, set] = useState(false);
  const { status, announce } = useAnnouncement();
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
        <Disclosure
          kind="nav"
          label={
            <>
              More <ChevronDown size={14} />
            </>
          }
        >
          {extras.map(([href, label]) => (
            <Link
              className={"nav-link" + (pathname === href ? " is-active" : "")}
              aria-current={pathname === href ? "page" : undefined}
              key={href}
              href={href}
            >
              {label}
            </Link>
          ))}
        </Disclosure>
        <div className="mobile-drawer-footer">
          <button
            type="button"
            className="btn-outline"
            aria-label="Copy npm install command"
            style={{
              minHeight: 34,
              padding: "0 10px",
              fontSize: "0.75rem",
              flex: 1,
              justifyContent: "flex-start",
            }}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(
                  "npm install pip-and-pixel",
                );
              } catch {
                window.prompt(
                  "Select and copy the install command",
                  "npm install pip-and-pixel",
                );
                return;
              }
              announce("Install command copied to clipboard.");
              setCopied(true);
              setTimeout(() => setCopied(false), 1400);
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <code>{copied ? "Copied npm install" : "npm i pip-and-pixel"}</code>
          </button>
          {status}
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
