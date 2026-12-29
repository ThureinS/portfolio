import type { Metadata } from "next";
import Link from "next/link";
import CvMenu from "@/components/CvMenu";
import ProjectVideo from "@/components/project/ProjectVideo";
import { projectPageText, ycsPage } from "@/data/projectPages";
import { cardText, projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { drawYcsStreet, YCS_VIEW } from "@/lib/city/projectStreet";
import "@/styles/project.css";

const project = projects.find(({ id }) => id === "ycs")!;
const next = projects[projects.indexOf(project) + 1];

const title = `${project.name}, ${siteConfig.name}`;

export const metadata: Metadata = {
  title,
  description: ycsPage.intro,
  alternates: { canonical: project.page },
  openGraph: {
    title,
    description: ycsPage.intro,
    url: project.page,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "article",
    images: "/opengraph-image.png",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: ycsPage.intro,
    images: "/opengraph-image.png",
  },
};

export default function YcsPage() {
  const back = (
    <Link href={`/#${project.id}`}>
      <span aria-hidden="true">← </span>
      {projectPageText.back}
    </Link>
  );

  return (
    <div className="project">
      <header className="header">
        {back}
        <CvMenu />
      </header>
      <main>
        <div className="project-top">
          <div className="project-intro">
            <h1>{project.name}</h1>
            <p>{ycsPage.intro}</p>
            <a
              className="button"
              href={project.live}
              target="_blank"
              rel="noopener"
            >
              {cardText.open} {project.name}
            </a>
          </div>
          <svg
            viewBox={YCS_VIEW}
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: drawYcsStreet() }}
          />
        </div>
        <div className="project-body">
          <ProjectVideo {...ycsPage.video} />
          <ul className="stories">
            {ycsPage.stories.map(({ title, text }) => (
              <li key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className="project-stack">{project.stack}</p>
        </div>
      </main>
      <nav className="project-end">
        {back}
        <Link href={`/#${next.id}`}>
          {projectPageText.next} {next.name}
          <span aria-hidden="true"> →</span>
        </Link>
      </nav>
    </div>
  );
}
