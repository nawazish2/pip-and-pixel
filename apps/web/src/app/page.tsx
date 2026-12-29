import Link from "next/link";
import { ArrowRight } from "pip-and-pixel";

import { registry } from "@/lib/catalog";
import { HeroArt } from "@/components/HeroArt";
import { HeroInstallBar } from "@/components/HeroInstallBar";
import { LandingPlayground } from "@/components/LandingPlayground";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { StudioSample } from "@/components/StudioSample";
import { ProductExamples } from "@/components/ProductExamples";
import { MoreExamples } from "@/components/MoreExamples";
export const metadata = { alternates: { canonical: "/" } };

const sampleIds = [
  "coffee",
  "heart",
  "download",
  "camera",
  "bookmark",
  "plant",
  "tiny-rocket",
  "pocket-cat",
  "happy-folder",
  "bot",
];
const sampleIcons = sampleIds
  .map((id) => registry.icons.find((i) => i.id === id)!)
  .filter(Boolean);

const motionCount = registry.icons.filter((i) => i.motion).length;

export default function HomePage() {
  const cat = registry.icons.find((icon) => icon.id === "pocket-cat")!;
  const read = (file: string) =>
    readFileSync(resolve(process.cwd(), "../..", file), "utf8").trim();
  const drawing = {
    still: read(cat.svg),
    motion: cat.motion ? read(cat.motion.svg) : "",
  };
  return (
    <main className="landing">
      <section className="shell opening">
        <div className="opening-copy">
          <h1>
            Little icons.
            <br />
            Big{" "}
            <em>
              personality.
              <svg
                viewBox="0 0 330 16"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M2 12Q117-5 313 6Q349 10 307 10Q164 6 14 16Q-4 17 2 12Z"
                />
              </svg>
            </em>
          </h1>
          <p>
            {registry.icons.length} hand-drawn icons. {motionCount} playful
            animations.
            <br />
            Ready to copy as SVG or React.
          </p>
          <div className="opening-actions">
            <Link href="/icons" className="btn-primary browse-link">
              Browse icons <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link href="/studio" className="studio-link">
              Open Studio
            </Link>
          </div>
        </div>
        <HeroArt />
      </section>

      <section className="shell play-section">
        <LandingPlayground icons={sampleIcons} />
        <MoreExamples type="motion" label="Explore motion and timing" />
      </section>

      <div className="shell">
        <section className="edition" aria-labelledby="examples-title">
          <div className="edition-title">
            <div>
              <h2 id="examples-title">
                Icons at <em>work.</em>
              </h2>
              <p>Spin the record, hide your balance or save a response.</p>
            </div>
            <Link href="/interactions">
              All interactions <ArrowRight size={16} />
            </Link>
          </div>
          <ProductExamples />
          <MoreExamples type="states" label="Try all 16 stateful icons" />
          <MoreExamples type="workspace" label="Preview a workspace at 16px" />
        </section>
        <StudioSample drawing={drawing} />
        <section
          className="edition integrations"
          aria-labelledby="install-title"
        >
          <div className="edition-title">
            <div>
              <h2 id="install-title">
                Ready for your <em>project.</em>
              </h2>
              <p>
                Copy an SVG, install the React library or connect your coding
                assistant.
              </p>
            </div>
            <Link href="/docs">
              View docs <ArrowRight size={16} />
            </Link>
          </div>
          <div className="install-strip">
            <div className="install-title">
              <strong>Quick start</strong>
              <span>MIT licensed</span>
            </div>
            <HeroInstallBar />
            <Link href="/icons">
              SVG library <ArrowRight size={15} />
            </Link>
          </div>
          <MoreExamples type="agents" label="Connect your agent with MCP" />
        </section>
      </div>
    </main>
  );
}
