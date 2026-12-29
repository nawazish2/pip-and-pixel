"use client";

import { useAnnouncement } from "./useAnnouncement";
import { useState } from "react";
import Link from "next/link";
import { Sparkle } from "pip-and-pixel";
import { ArrowUp } from "./FooterArrow";
import { CopyButton } from "./CopyButton";

export function CampfireFooter() {
  const { status, announce } = useAnnouncement();
  const [wish, setWish] = useState(0);
  return (
    <footer className="pip-footer">
      <div className="shell pip-footer-grid">
        <div className="pip-footer-brand">
          <Link href="/" className="footer-signature">
            Pip <em>&amp;</em> Pixel
          </Link>
          <p>
            Drawing little things in public,
            <br />
            one icon at a time.
          </p>
          <div className="pip-footer-install">
            <code>npm install pip-and-pixel</code>
            <CopyButton value="npm install pip-and-pixel" label="Copy" />
          </div>
        </div>

        <div className="pip-footer-col">
          <strong>Explore</strong>
          <Link href="/icons">Icons</Link>
          <Link href="/studio">Icon Studio</Link>
          <Link href="/motion">Motion</Link>
          <Link href="/interactions">Interactions</Link>
          <Link href="/design">Design notes</Link>
        </div>

        <div className="pip-footer-col">
          <strong>Developers</strong>
          <Link href="/docs">Docs</Link>
          <Link href="/mcp">MCP &amp; Agents</Link>
          <a
            href="https://github.com/nawazish2/pip-and-pixel"
            target="_blank"
            rel="noopener"
          >
            GitHub ↗
          </a>
        </div>

        <div className="pip-footer-col">
          <strong>Registry</strong>
          <a href="/registry.json" target="_blank" rel="noopener">
            registry.json
          </a>
          <a href="/r/registry.json" target="_blank" rel="noopener">
            shadcn registry
          </a>
          <a href="/llms.txt" target="_blank" rel="noopener">
            llms.txt
          </a>
        </div>

        <button
          className="wish-print"
          type="button"
          onClick={() => {
            setWish((n) => n + 1);
            announce("Wish stamped. Three stars sparkle above Pip and Pixel.");
          }}
        >
          <span className="stamp" aria-hidden="true">
            <span className="stamp-field">
              <img src="/art/pip.svg" alt="" width="70" height="74" />
              <img src="/art/pixel.svg" alt="" width="70" height="74" />
              <Sparkle size={15} fill="#fff6c9" />
            </span>
          </span>
          <svg
            className="postmark"
            viewBox="0 0 60 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 10q11-10 26-4t27-3M3 20q11-10 26-4t27-3M3 30q11-10 26-4t27-3" />
          </svg>
          {wish > 0 && (
            <span className="wish-stars" key={wish} aria-hidden="true">
              <Sparkle size={19} />
              <Sparkle size={24} />
              <Sparkle size={14} />
            </span>
          )}
          <span className="wish-label">
            {wish ? "Wish again" : "Make a wish"}
          </span>
        </button>
        {status}
      </div>

      <div className="shell pip-footer-bottom">
        <span>MIT License · Open source</span>
        <button
          type="button"
          className="footer-top"
          onClick={() => {
            document
              .querySelector<HTMLElement>(".site-header .brand")
              ?.focus({ preventScroll: true });
            window.scrollTo({
              top: 0,
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            });
          }}
        >
          <ArrowUp />
          Back to top
        </button>
      </div>
    </footer>
  );
}
