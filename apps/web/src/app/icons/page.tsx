import { routeTitles } from "@/lib/routeTitles";
import { registry, iconCount } from "@/lib/catalog";
import { IconBrowser } from "@/components/IconBrowser";
import { ChapterBanner } from "@/components/ChapterBanner";

export const metadata = {
  title: routeTitles["/icons"],
  description: `Search ${iconCount} handcrafted icons, preview animations and copy SVG or React code.`,
  alternates: { canonical: "/icons" },
};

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
