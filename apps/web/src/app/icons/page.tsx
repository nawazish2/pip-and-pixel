import { registry } from "@/lib/catalog";
import { IconBrowser } from "@/components/IconBrowser";
import { ChapterBanner } from "@/components/ChapterBanner";

export default function IconsPage() {
  return (
    <main>
      <ChapterBanner page="library" />
      <section className="page-section">
        <div className="shell">
          <IconBrowser icons={registry.icons} />
        </div>
      </section>
    </main>
  );
}
