"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import HireDemo from "@/components/demos/HireDemo";
import KalenderDemo from "@/components/demos/KalenderDemo";
import SolidifyDemo from "@/components/demos/SolidifyDemo";
import type { Project, ProjectId } from "@/data/projects";
import { cardText } from "@/data/projects";

const demos: Partial<Record<ProjectId, React.ComponentType>> = {
  solidify: SolidifyDemo,
  kalender: KalenderDemo,
  hire: HireDemo,
};

export default function ProjectCard({ project }: { project: Project }) {
  const { id, name, what, did, stack, live, page, code, picture } = project;
  const Demo = demos[id];
  const [show, setShow] = useState<"picture" | "demo">(
    picture ? "picture" : "demo",
  );

  return (
    <article className="card" id={`card-${id}`}>
      <div className="media" data-show={show}>
        {picture && (
          <a
            className="picture"
            href={live}
            target="_blank"
            rel="noopener"
            tabIndex={-1}
          >
            <Image
              {...picture}
              alt={picture.alt}
              sizes="(max-width: 720px) 100vw, 500px"
            />
          </a>
        )}
        {Demo && (
          <div className="demo">
            <Demo />
          </div>
        )}
      </div>
      <div className="body">
        <div className="top">
          <h2>{name}</h2>
          {picture && Demo && (
            <div className="switch" role="group" aria-label={cardText.show}>
              <button
                type="button"
                aria-pressed={show === "picture"}
                onClick={() => setShow("picture")}
              >
                {cardText.picture}
              </button>
              <button
                type="button"
                aria-pressed={show === "demo"}
                onClick={() => setShow("demo")}
              >
                {cardText.demo}
              </button>
            </div>
          )}
        </div>
        <p>{what}</p>
        {did && <p className="did">{did}</p>}
        <p className="stack">{stack}</p>
        <p className="links">
          {page && (
            <Link className="page" href={page}>
              {cardText.page}
            </Link>
          )}
          <a href={live} target="_blank" rel="noopener">
            {cardText.open} {name}
          </a>
          {code && (
            <a href={code} target="_blank" rel="noopener">
              {cardText.code}
            </a>
          )}
        </p>
      </div>
    </article>
  );
}
