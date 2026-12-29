import { routeTitles } from "@/lib/routeTitles";
import { ChapterBanner } from "@/components/ChapterBanner";
import { McpContent } from "@/components/McpContent";

export const metadata = {
  title: routeTitles["/mcp"],
  description: "Connect the local Pip & Pixel MCP server to search and customize icons from your coding assistant.",
  alternates: { canonical: "/mcp" },
};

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
