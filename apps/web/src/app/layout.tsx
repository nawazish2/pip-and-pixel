import { routeTitles } from "@/lib/routeTitles";
import { iconCount, motionCount } from "@/lib/catalog";
import type { Metadata } from "next";
import Link from "next/link";

import { Analytics } from "@vercel/analytics/next";
import { SiteNav } from "@/components/SiteNav";
import { CampfireFooter } from "@/components/CampfireFooter";
import { Commands } from "@/components/Commands";
import { ScrollReveal } from "@/components/ScrollReveal";
import "./globals.css";
import "./workshop.css";
import "./theme.css";
import "./finish.css";
import "./craft.css";
import "./prints.css";
import "./finder.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pip-and-pixel.vercel.app"),
  title: routeTitles["/"],
  description:
    `${iconCount} handcrafted 24x24 SVG icons, ${motionCount} pure-CSS animations, 16 stateful React icons, shadcn registry, and local MCP server.`,
  icons: { icon: "/art/mark.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("pip-mode")==="dark")document.documentElement.setAttribute("data-dark","")}catch{}`,
          }}
        />
        <link
          rel="preload"
          href="/fonts/dm-sans-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/fraunces-latin-soft-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link href="/" className="brand">
              <img src="/art/mark.svg" alt="" width={32} height={32} />
              Pip &amp; Pixel
            </Link>
            <SiteNav />
            <div className="header-actions">
              <Commands />
              <Link href="/docs" className="btn-primary header-install-pill">
                Install
              </Link>
            </div>
          </div>
        </header>
        <ScrollReveal />
        <div id="content" tabIndex={-1}>
          {children}
        </div>
        <CampfireFooter />
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
