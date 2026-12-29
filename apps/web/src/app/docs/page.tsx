import { routeTitles } from "@/lib/routeTitles";
import { ChapterBanner } from "@/components/ChapterBanner";
import { DocsContent } from "@/components/DocsContent";

export const metadata = {
  title: routeTitles["/docs"],
  description: "Install the React library, customize icons and add components with shadcn.",
  alternates: { canonical: "/docs" },
};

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
