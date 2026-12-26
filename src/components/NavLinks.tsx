"use client";

import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import { navLinks } from "@/data/siteConfig";
import { watchJumps } from "@/lib/jump";

/** Every part of the page that has a link of its own, from top to bottom. */
const PARTS = [...projects.map(({ id }) => id), "experience", "contact"];

const FIRST_PROJECT = PARTS[0];
const isProject = (id: string) => projects.some((project) => project.id === id);

/** The part the reader is at. A part counts from the moment it passes the middle of the screen. */
const findPart = () =>
  PARTS.findLast((id) => {
    const part = document.getElementById(id);
    return part && part.getBoundingClientRect().top <= innerHeight / 2;
  });

/** The header links. The one the reader is at gets a line under it, and the address follows. */
export default function NavLinks() {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const mark = () => {
      const part = findPart();
      setCurrent(part && isProject(part) ? FIRST_PROJECT : part);
    };

    // The address changes when the scroll rests, without a new step for the Back button
    const writeAddress = () => {
      const part = findPart();
      const hash = part ? `#${part}` : "";
      if (hash === location.hash) return;
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search + hash,
      );
    };

    const onScroll = () => {
      mark();
      clearTimeout(timer);
      timer = setTimeout(writeAddress, 200);
    };

    mark();
    const stopJumps = watchJumps();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", mark);
    return () => {
      clearTimeout(timer);
      stopJumps();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", mark);
    };
  }, []);

  return navLinks.map(({ label, href, wideOnly }) => (
    <a
      key={href}
      href={href}
      className={wideOnly ? "wide-only" : undefined}
      aria-current={href === `/#${current}` ? "true" : undefined}
    >
      {label}
    </a>
  ));
}
