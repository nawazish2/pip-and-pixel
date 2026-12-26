import { ChapterBanner } from "@/components/ChapterBanner";
import { McpContent } from "@/components/McpContent";

export default function McpPage() {
  return (
    <main>
      <ChapterBanner page="mcp" />
      <section className="page-section">
        <div className="shell">
          <McpContent />
        </div>
      </section>
    </main>
  );
}
