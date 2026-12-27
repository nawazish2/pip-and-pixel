import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "pip-and-pixel";
import { getIconComponent, registry } from "@/lib/catalog";
import { IconInspector } from "@/components/IconInspector";

export function generateStaticParams() {
  return registry.icons.map((icon) => ({ id: icon.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const icon = registry.icons.find((i) => i.id === id);
  if (!icon) notFound();
  return {
    title: icon.name + " SVG icon · Pip & Pixel",
    description:
      "Customize the " +
      icon.name +
      " icon from the " +
      icon.category +
      " collection. Preview stroke, size" +
      (icon.motion ? ", motion" : "") +
      " and color, then copy SVG or React code.",
    alternates: { canonical: "/icons/" + icon.id },
  };
}

export default async function IconDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const icon = registry.icons.find((i) => i.id === id);
  if (!icon) notFound();

  const related = registry.icons
    .filter((i) => i.category === icon.category && i.id !== icon.id)
    .slice(0, 6);

  return (
    <main>
      <div className="page-header">
        <div className="shell">
          <Link
            href="/icons"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: "0.8125rem",
              fontWeight: 500,
              color: "var(--muted)",
              marginBottom: 14,
            }}
          >
            <ArrowLeft size={15} />
            Back to all icons
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="kicker" style={{ marginBottom: 0 }}>
              {icon.category}
            </span>
            {icon.motion && (
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "0.7rem",
                  color: "var(--blue)",
                  background: "var(--wash)",
                  padding: "2px 8px",
                  borderRadius: 999,
                }}
              >
                animated
              </span>
            )}
          </div>
          <h1 style={{ marginTop: 4 }}>{icon.name}</h1>
          <p>
            ID: <code>{icon.id}</code>
            {icon.motion
              ? ` · ${icon.motion.description}`
              : " · Static 24×24 SVG"}
          </p>
          {icon.keywords.length > 0 && (
            <div
              style={{
                display: "flex",
                gap: 6,
                flexWrap: "wrap",
                marginTop: 12,
              }}
            >
              {icon.keywords.map((kw) => (
                <span
                  key={kw}
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "0.72rem",
                    color: "var(--muted)",
                    background: "var(--soft)",
                    padding: "2px 8px",
                    borderRadius: 6,
                  }}
                >
                  {kw}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <section className="page-section">
        <div className="shell" style={{ display: "grid", gap: 40 }}>
          <IconInspector icon={icon} hideDetailLink />

          {related.length > 0 && (
            <div>
              <div className="section-row">
                <div>
                  <span className="kicker">More in {icon.category}</span>
                  <h2>Related icons</h2>
                </div>
                <Link href="/icons" className="btn-outline">
                  Browse all {registry.icons.length} →
                </Link>
              </div>
              <div className="icon-grid">
                {related.map((rel) => {
                  const RelIcon = getIconComponent(rel.name);
                  return (
                    <Link
                      key={rel.id}
                      href={`/icons/${rel.id}`}
                      className="icon-card"
                    >
                      {rel.motion && <span className="motion-dot">motion</span>}
                      <RelIcon size={28} />
                      <span>{rel.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
