"use client";

import { useEffect, useRef } from "react";
import { cvDownload } from "@/data/siteConfig";

/** One button that offers both CV files. It opens without JavaScript too. */
export default function CvMenu() {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const el = menu.current;
      if (el?.open && !el.contains(event.target as Node)) el.open = false;
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const close = () => {
    if (menu.current) menu.current.open = false;
  };

  return (
    <details
      ref={menu}
      className="cv"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !menu.current?.open) return;
        close();
        menu.current.querySelector("summary")?.focus();
      }}
      onBlur={(event) => {
        // Tab moved on to something outside the menu
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) close();
      }}
    >
      <summary aria-label={cvDownload.label}>
        <span className="long">{cvDownload.label}</span>
        <span className="short">{cvDownload.shortLabel}</span>
      </summary>
      <ul>
        {cvDownload.files.map((file) => (
          <li key={file.href}>
            <a href={file.href} download onClick={close}>
              {file.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
