"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const sections = ["work", "about", "contact"] as const;

export function Navigation() {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname.startsWith("/work") ? "work" : "");
      return;
    }
    const targets = sections.map((id) => document.getElementById(id));
    const update = () => {
      let current = "";
      for (const section of targets) {
        if (section && section.getBoundingClientRect().top < innerHeight * 0.48)
          current = section.id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
        current = "contact";
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);
  return (
    <header className="masthead">
      <div className="page-shell masthead-inner">
        <Link href="/" className="wordmark" aria-label="Baktash Wahidy, home">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          Baktash<span className="wordmark-dot">.</span>
        </Link>
        <nav aria-label="Main navigation">
          {sections.map((id) => (
            <Link
              key={id}
              href={"/#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {id}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
