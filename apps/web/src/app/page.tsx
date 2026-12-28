import Link from "next/link";
import { ArrowRight } from "pip-and-pixel";

import { registry } from "@/lib/catalog";
import { HeroArt } from "@/components/HeroArt";
import { HeroInstallBar } from "@/components/HeroInstallBar";
import { LandingPlayground } from "@/components/LandingPlayground";
import { MotionTheater } from "@/components/MotionTheater";
import { StatefulShowcase } from "@/components/StatefulShowcase";
import { RealUiPreview } from "@/components/RealUiPreview";
import { McpFlowStage } from "@/components/McpFlowStage";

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
            <Link href="/icons" className="browse-link">
              Browse icons <ArrowRight size={17} />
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
      </section>

      <div className="shell install-strip">
        <div className="install-title">
          <strong>Quick start</strong>
          <span>MIT licensed · SVG &amp; React</span>
        </div>
        <HeroInstallBar />
        <Link href="/docs">
          View docs <ArrowRight size={15} />
        </Link>
      </div>

      <section className="page-section" style={{ paddingTop: 12 }} data-reveal>
        <div className="shell">
          <div className="section-row">
            <div>
              <h2>Icons in motion</h2>
            </div>
            <Link href="/motion" className="btn-outline">
              Motion gallery →
            </Link>
          </div>
          <MotionTheater />
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 12 }} data-reveal>
        <div className="shell">
          <div className="section-row">
            <div>
              <h2>Icons that change state</h2>
            </div>
            <Link href="/interactions" className="btn-outline">
              Try interactions →
            </Link>
          </div>
          <StatefulShowcase />
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 12 }} data-reveal>
        <div className="shell">
          <div className="section-row">
            <div>
              <h2>At 16px in an app</h2>
            </div>
            <Link href="/design" className="btn-outline">
              Design notes →
            </Link>
          </div>
          <RealUiPreview />
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 12 }} data-reveal>
        <div className="shell">
          <McpFlowStage />
        </div>
      </section>
    </main>
  );
}
