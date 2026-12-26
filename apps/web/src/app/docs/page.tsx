import { CopyButton } from "@/components/CopyButton";
import { ChapterBanner } from "@/components/ChapterBanner";

const npmInstall = "npm install pip-and-pixel";
const providerSnippet = `import { PipProvider, Heart, Coffee } from "pip-and-pixel";

export function Toolbar() {
  return (
    <PipProvider size={20} strokeWidth={1.75}>
      <Heart animated />
      <Coffee size={24} />
    </PipProvider>
  );
}`;
const shadcnSnippet =
  "npx shadcn@latest add https://forma-little-icons.knawazish153.chatgpt.site/r/heart.json";

export default function DocsPage() {
  return (
    <main>
      <ChapterBanner page="docs" />
      <section className="page-section">
        <div className="shell" style={{ display: "grid", gap: 20 }}>
          <div className="code-box">
            <div className="code-head">
              <span>1. Install npm package</span>
              <CopyButton value={npmInstall} label="Copy" />
            </div>
            <pre>
              <code>{npmInstall}</code>
            </pre>
          </div>

          <div className="code-box">
            <div className="code-head">
              <span>2. Use with PipProvider defaults</span>
              <CopyButton value={providerSnippet} label="Copy" />
            </div>
            <pre>
              <code>{providerSnippet}</code>
            </pre>
          </div>

          <div className="code-box">
            <div className="code-head">
              <span>Or add individual icons via shadcn registry</span>
              <CopyButton value={shadcnSnippet} label="Copy" />
            </div>
            <pre>
              <code>{shadcnSnippet}</code>
            </pre>
          </div>
        </div>
      </section>
    </main>
  );
}
