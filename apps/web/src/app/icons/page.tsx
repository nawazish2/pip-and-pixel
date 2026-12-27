import { registry } from "@/lib/catalog";
import { IconBrowser } from "@/components/IconBrowser";
import { ChapterBanner } from "@/components/ChapterBanner";

export const metadata = {
  title: "SVG icon library · Pip & Pixel",
  description: "Search 150 handcrafted icons, preview animations and copy SVG or React code.",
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
