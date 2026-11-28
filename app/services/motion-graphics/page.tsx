import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectIndex } from "@/components/work/ProjectIndex";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublishedProjects } from "@/lib/projects";
import { siteUrl, siteConfig } from "@/data/site";

const title = "Motion graphics for bilingual campaigns";
const description =
  "Explore kinetic typography, brand motion, and bilingual advertising through two silent concept films. Discuss a motion graphics brief with Baktash Wahidy.";
const url = "/services/motion-graphics";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    images: ["/images/projects/signal-radio/poster.webp"],
  },
};
export default function MotionGraphicsPage() {
  return (
    <article className="page-shell service-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            {
              "@type": "ListItem",
              position: 2,
              name: title,
              item: siteUrl + url,
            },
          ],
        }}
      />
      <div className="case-header">
        <div>
          <p className="byline">Motion graphics</p>
          <h1>
            Type, timing &amp;
            <br />
            brand motion.
          </h1>
        </div>
        <p>
          A word can arrive all at once or build across a sequence. I use those
          choices to give product messages, campaign titles, and brand
          identities a rhythm people can follow, even with the sound off.
        </p>
      </div>
      <ProjectIndex
        projects={getPublishedProjects().filter((project) => project.video)}
      />
      <div className="service-notes">
        <section>
          <h2>Two scripts, one edit</h2>
          <p>
            Arabic and English need room to read at different speeds. In{" "}
            <Link href="/work/signal-radio">Signal Radio</Link>, both scripts
            share a pulsing waveform. The station name holds before the
            invitation to tune in appears. The Arabic letters stay connected
            throughout the transition.
          </p>
        </section>
        <section>
          <h2>Building a loop</h2>
          <p>
            In <Link href="/work/phase-shift">Phase Shift</Link>, a single shape
            carries the entire shot. Repeating cross sections create depth, and
            the closing movement meets the opening pose. That approach suits
            short brand signatures and repeating product moments.
          </p>
        </section>
        <section>
          <h2>Starting a brief</h2>
          <p>
            Send the message, the language versions, and where the piece will
            run. A vertical ad and a looping website visual can use the same
            artwork while needing different framing, timing, and end frames.
          </p>
          <a className="quiet-action" href={"mailto:" + siteConfig.email}>
            Discuss a motion project{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </section>
      </div>
    </article>
  );
}
