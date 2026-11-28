import type { Metadata } from "next";
import { ProjectIndex } from "@/components/work/ProjectIndex";
import { getPublishedProjects } from "@/lib/projects";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteUrl } from "@/data/site";

const title = "Motion studies and design archive";
const description =
  "Explore Baktash Wahidy’s motion studies, bilingual identities, advertising layouts, pitch decks, and print projects.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    title,
    description,
    url: "/work",
    images: ["/images/projects/phase-shift/poster.webp"],
  },
};
export default function WorkPage() {
  return (
    <section className="page-shell archive-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            {
              "@type": "ListItem",
              position: 2,
              name: "Work",
              item: siteUrl + "/work",
            },
          ],
        }}
      />
      <h1>
        Motion studies &amp;
        <br />
        design archive<span>.</span>
      </h1>
      <ProjectIndex projects={getPublishedProjects()} />
    </section>
  );
}
