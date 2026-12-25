import { jobs } from "@/data/experience";
import { headings } from "@/data/siteConfig";

export default function Experience() {
  return (
    <section id="experience">
      <h2>{headings.experience}</h2>
      <ul className="jobs">
        {jobs.map((job) => (
          <li key={job.company}>
            <h3>{job.company}</h3>
            <dl>
              {job.titles.map(({ title, dates }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{dates}</dd>
                </div>
              ))}
            </dl>
            <p>{job.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
