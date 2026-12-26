"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/siteConfig";

/** The header links. The one the reader is at gets a line under it. */
export default function NavLinks() {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    // A part counts from the moment it passes the middle of the screen
    const find = () =>
      setCurrent(
        navLinks.findLast(({ href }) => {
          const part = document.getElementById(href.slice(2));
          return part && part.getBoundingClientRect().top <= innerHeight / 2;
        })?.href,
      );
    find();
    addEventListener("scroll", find, { passive: true });
    addEventListener("resize", find);
    return () => {
      removeEventListener("scroll", find);
      removeEventListener("resize", find);
    };
  }, []);

  return navLinks.map(({ label, href, wideOnly }) => (
    <a
      key={href}
      href={href}
      className={wideOnly ? "wide-only" : undefined}
      aria-current={href === current ? "true" : undefined}
    >
      {label}
    </a>
  ));
}
