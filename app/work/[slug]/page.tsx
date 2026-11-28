import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteUrl } from "@/data/site";
import {
  getNextProject,
  getProjectBySlug,
  getPublishedProjects,
} from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return getPublishedProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  const url = "/work/" + project.slug;
  const title = project.title + " | " + project.category;
  return {
    title,
    description: project.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.shortDescription,
      type: "article",
      url,
      images: [project.coverImage.src],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  const url = siteUrl + "/work/" + project.slug;
  const next = getNextProject(project.slug);
  const film = project.video;
  const uploadDate =
    project.slug === "signal-radio"
      ? process.env.SIGNAL_RADIO_PUBLISHED_AT
      : process.env.PHASE_SHIFT_PUBLISHED_AT;
  const work = {
    "@context": "https://schema.org",
    "@type": film ? "VideoObject" : "CreativeWork",
    url,
    name: project.title,
    description: project.shortDescription,
    image: siteUrl + project.coverImage.src,
    ...(film && {
      contentUrl: siteUrl + film.src,
      thumbnailUrl: siteUrl + project.coverImage.src,
      duration: film.duration,
      ...(uploadDate && { uploadDate }),
    }),
  };
  return (
    <article className="page-shell case-page">
      <JsonLd
        data={[
          work,
          {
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
              {
                "@type": "ListItem",
                position: 3,
                name: project.title,
                item: url,
              },
            ],
          },
        ]}
      />
      <Link href="/work" className="quiet-action">
        <ArrowLeft size={16} aria-hidden="true" />
        Project archive
      </Link>
      <div className="case-header">
        <div>
          <p className="byline">
            {film ? "Independent concept film" : project.category} ·{" "}
            {project.year}
          </p>
          <h1>{project.title}</h1>
        </div>
        <p>{project.shortDescription}</p>
      </div>
      {film ? (
        <video
          className="case-film"
          controls
          playsInline
          muted
          preload="metadata"
          poster={project.coverImage.src}
          src={film.src}
          width="1024"
          height="640"
          aria-label={project.title + ", silent concept film"}
          aria-describedby="film-description"
        />
      ) : (
        <div className="case-cover">
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            fill
            priority
            sizes="(max-width: 1400px) 92vw, 1248px"
          />
        </div>
      )}
      {film && (
        <p id="film-description" className="film-description">
          {film.description}
        </p>
      )}
      <dl className="case-facts">
        {Object.entries({
          ...project.details,
          disciplines: project.services.join(", "),
        }).map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {project.images.map((image) => (
        <div className="case-cover" key={image.src}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 1400px) 92vw, 1248px"
          />
        </div>
      ))}
      <Link href={"/work/" + next.slug} className="next-project">
        <span>Next project</span>
        {next.title}
        <ArrowRight size={24} aria-hidden="true" />
      </Link>
    </article>
  );
}
