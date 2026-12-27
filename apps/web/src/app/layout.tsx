import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { Download } from "pip-and-pixel";
import { Analytics } from "@vercel/analytics/next";
import { SiteNav } from "@/components/SiteNav";
import { CampfireFooter } from "@/components/CampfireFooter";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pip-and-pixel.vercel.app"),
  title: "Pip & Pixel — Little icons. Big personality.",
  description:
    "100 handcrafted 24x24 SVG icons, 30 pure-CSS animations, 16 stateful React icons, shadcn registry, and local MCP server.",
  icons: { icon: "/art/mark.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body>
        <header className="site-header">
          <div className="shell header-inner">
            <Link href="/" className="brand">
              <img src="/art/mark.svg" alt="" width={32} height={32} />
              Pip &amp; Pixel
            </Link>
            <SiteNav />
            <div className="header-actions">
              <a
                href="/registry.json"
                className="btn-outline"
                target="_blank"
                rel="noopener"
              >
                registry.json
              </a>
              <Link href="/docs" className="btn-primary">
                <Download size={15} />
                Install
              </Link>
            </div>
          </div>
        </header>
        {children}
        <CampfireFooter />
        <Analytics />
      </body>
    </html>
  );
}
