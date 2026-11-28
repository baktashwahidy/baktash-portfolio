import Link from "next/link";
import { services } from "@/data/site";
import { ArrowUpRight } from "lucide-react";
import { clientFeedback } from "@/data/feedback";

export function AboutSection() {
  return (
    <section id="about" className="practice">
      <div className="page-shell practice-grid">
        <div className="practice-copy">
          <h2>
            From graphic design
            <br />
            to moving image<span>.</span>
          </h2>
          <p>
            I started with brand identities, packaging, and bilingual layouts.
            Today I bring that eye for type and composition to the edit, shaping
            how a message reads, moves, and lands in Arabic and English.
          </p>
          <figure className="project-quote">
            <blockquote>
              “He delivered a clean, modern, and professional layout that
              perfectly reflects my brand identity.”
            </blockquote>
            <figcaption>
              <a href="/images/feedback/upwork-02.jpg">
                Company profile design · Upwork{" "}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
          <details className="review-records">
            <summary>More client feedback</summary>
            <ul>
              {clientFeedback.map((review) => (
                <li key={review.src}>
                  <a href={review.src}>{review.label}</a>
                </li>
              ))}
            </ul>
          </details>
        </div>
        <div id="services" className="service-list">
          {services.map((service) => (
            <div key={service.title}>
              <h3>
                {service.title === "Motion Graphics" ? (
                  <Link href="/services/motion-graphics">
                    {service.title}{" "}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                ) : (
                  service.title
                )}
              </h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
