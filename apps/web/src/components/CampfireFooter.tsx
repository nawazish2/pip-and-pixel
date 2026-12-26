"use client";

import Link from "next/link";
import { ArrowUp } from "./FooterArrow";
import { CopyButton } from "./CopyButton";

export function CampfireFooter() {
  return (
    <footer className="pip-footer">
      <div className="shell pip-footer-grid">
        <div className="pip-footer-brand">
          <Link href="/" className="brand">
            <img src="/art/mark.svg" alt="" width={28} height={28} />
            Pip &amp; Pixel
          </Link>
          <p>
            100 handcrafted 24×24 SVGs, 30 pure-CSS animations, 16 stateful
            icons, and 10 micro-interactions for React, shadcn, and MCP.
          </p>
          <div className="pip-footer-install">
            <code>npm install pip-and-pixel</code>
            <CopyButton value="npm install pip-and-pixel" label="Copy" />
          </div>
        </div>

        <div className="pip-footer-col">
          <strong>Explore</strong>
          <Link href="/icons">Icons</Link>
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
      </div>

      <div className="shell pip-footer-bottom">
        <span>MIT License · Open source</span>
        <button
          type="button"
          className="btn-outline"
          style={{ minHeight: 32, padding: "0 12px", fontSize: "0.8rem" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp />
          Back to top
        </button>
      </div>
    </footer>
  );
}
