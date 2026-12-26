import { ChapterBanner } from "@/components/ChapterBanner";
import { DocsContent } from "@/components/DocsContent";

export default function DocsPage() {
  return (
    <main>
      <ChapterBanner page="docs" />
      <section className="page-section">
        <div className="shell">
          <DocsContent />
        </div>
      </section>
    </main>
  );
}
