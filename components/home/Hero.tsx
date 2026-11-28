import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PortraitSequence } from "./PortraitSequence";
import { HeroPattern } from "./HeroPattern";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section id="top" className="page-shell opening" aria-labelledby="role">
      <HeroPattern />
      <div className="opening-copy">
        <p className="byline">
          <span aria-hidden="true" />
          Baktash Wahidy
        </p>
        <h1 id="role">
          <span>Video Editor &amp;</span> <span>Motion Graphics</span>{" "}
          <span>Designer</span>
        </h1>
        <p className="specialty">Arabic &amp; English Video Ads</p>
        <p className="intro">
          I create motion graphics, video ads, and visual stories for brands
          across Arabic and English-speaking markets.
        </p>
        <div className="hero-actions">
          <a className="primary-action" href="#work">
            Explore My Work <ArrowDownRight size={17} aria-hidden="true" />
          </a>
          <a className="quiet-action" href={"mailto:" + siteConfig.email}>
            Get in touch <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <PortraitSequence />
    </section>
  );
}
