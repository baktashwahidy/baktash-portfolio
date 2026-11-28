import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { WorkSection } from "@/components/home/WorkSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig, siteUrl } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: siteUrl,
          name: siteConfig.name,
          description: siteConfig.description,
          mainEntity: { "@id": siteUrl + "/#person" },
        }}
      />
      <Hero />
      <WorkSection />
      <AboutSection />
    </>
  );
}
