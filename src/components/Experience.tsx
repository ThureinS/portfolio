import { jobs } from "@/data/experience";
import { headings } from "@/data/siteConfig";

/** The first job is a building of its own, the other two are floors of a second one. */
export default function Experience() {
  return (
    <section id="experience">
      <h2>{headings.experience}</h2>
      <ul className="jobs">
        {jobs.map(({ title, company, dates, before, summary, points }) => (
          <li key={company}>
            <div className="sign">
              <h3>{title}</h3>
              <p className="company">
                {company}, {dates}
              </p>
              {before && (
                <p>
                  {before.title}, {before.dates}
                </p>
              )}
            </div>
            {summary && <p className="summary">{summary}</p>}
            <dl>
              {points.map(({ label, text }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <div className="shop" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </section>
  );
}
