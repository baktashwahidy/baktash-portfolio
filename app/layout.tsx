import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navigation } from "@/components/layout/Navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig, siteUrl } from "@/data/site";

const title = siteConfig.title + " | " + siteConfig.name;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Baktash Wahidy" },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name, url: siteUrl }],
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    title,
    description: siteConfig.description,
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    url: siteUrl,
    images: [
      {
        url: "/images/portfolio-share.jpg",
        width: 1200,
        height: 630,
        alt: "Baktash Wahidy, video editor and motion graphics designer",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    shortcut: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": siteUrl + "/#person",
                name: siteConfig.name,
                alternateName: ["Baktash", "بکتاش وحیدی"],
                url: siteUrl,
                sameAs: siteConfig.socialLinks
                  .filter((link) =>
                    ["Contra", "Preply", "Freelancer"].includes(link.label),
                  )
                  .map((link) => link.href),
                image: siteUrl + "/images/portrait-900.webp",
                jobTitle: siteConfig.title,
                description: siteConfig.description,
                email: siteConfig.email,
              },
              {
                "@type": "WebSite",
                "@id": siteUrl + "/#website",
                url: siteUrl,
                name: siteConfig.name,
                inLanguage: "en",
                publisher: { "@id": siteUrl + "/#person" },
              },
            ],
          }}
        />
        <Navigation />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
