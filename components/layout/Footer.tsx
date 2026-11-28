import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="page-shell closing" id="contact">
      <div className="contact-row">
        <div>
          <p className="byline">
            <span aria-hidden="true" />
            Dubai · Working worldwide
          </p>
          <h2>Have a film in mind?</h2>
        </div>
        <a className="email-action" href={"mailto:" + siteConfig.email}>
          {siteConfig.email}
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      </div>
      <div className="social-row">
        {siteConfig.socialLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        ))}
      </div>
      <div className="colophon">
        <span>© {new Date().getFullYear()} Baktash Wahidy</span>
        <div>
          <Link href="/imkon">IMKON Academy</Link>
          <Link href="/shop">IMKON Shop</Link>
        </div>
      </div>
    </footer>
  );
}
