import CityRide from "@/components/CityRide";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { heroLinks, siteConfig } from "@/data/siteConfig";
import { STOPS } from "@/lib/city/stops";
import "@/styles/ride.css";
import "@/styles/cards.css";
import "@/styles/after.css";
import "@/styles/jump.css";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div id="run">
          <CityRide
            hero={
              <div id="hello">
                <div>
                  <h1>{siteConfig.name}</h1>
                  <p>{siteConfig.intro}</p>
                  <div className="hero-links">
                    <a className="main" href={heroLinks.projects.href}>
                      {heroLinks.projects.label}
                    </a>
                    <a href={heroLinks.experience.href}>
                      {heroLinks.experience.label}
                    </a>
                  </div>
                </div>
              </div>
            }
            cards={projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
            stops={
              <nav id="route" aria-label="Projects">
                {projects.map(({ id, name, shortName }) => (
                  <a key={id} href={`#${id}`}>
                    {shortName ? (
                      <>
                        <span className="long">{name}</span>
                        <span className="short">{shortName}</span>
                      </>
                    ) : (
                      name
                    )}
                  </a>
                ))}
              </nav>
            }
          />
          {projects.map(({ id }, i) => (
            <i
              key={id}
              id={id}
              className="anchor"
              style={{ top: `${STOPS[i] * 100}svh` }}
            />
          ))}
        </div>
        <div id="after">
          <Experience />
          <Contact />
        </div>
      </main>
    </>
  );
}
