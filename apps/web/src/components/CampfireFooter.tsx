"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp } from "./FooterArrow";
import { CopyButton } from "./CopyButton";

export function CampfireFooter() {
  const [wish, setWish] = useState(0);
  return (
    <footer className="pip-footer">
      <div className="night">
        <div className="shell fireside">
          <div>
            <h2>
              Pip <em>&amp;</em> Pixel
            </h2>
            <p>Drawing little things in public, one icon at a time.</p>
            <button className="wish" onClick={() => setWish((w) => w + 1)}>
              ✧ {wish ? "Wish again" : "Make a wish"}
            </button>
          </div>
          <img src="/art/camp.svg" alt="Pip and Pixel by the campfire" />
          {wish > 0 && (
            <span key={wish} className="meteors" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
        </div>
      </div>
      <div className="shell pip-footer-grid">
        <div className="pip-footer-brand">
          <Link href="/" className="brand">
            <img src="/art/mark.svg" alt="" width={28} height={28} />
            Pip &amp; Pixel
          </Link>
          <p>100 SVG icons, 30 animations and 16 stateful React components.</p>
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
      </div>

      <div className="shell pip-footer-bottom">
        <span>MIT License · Open source</span>
        <button
          type="button"
          className="btn-outline"
          style={{ minHeight: 32, padding: "0 12px", fontSize: "0.8rem" }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
        >
          <ArrowUp />
          Back to top
        </button>
      </div>
    </footer>
  );
}
