import CvMenu from "@/components/CvMenu";
import ParkedBus from "@/components/ParkedBus";
import { backToTop, headings, openTo, siteConfig } from "@/data/siteConfig";

export default function Contact() {
  const { email, socials } = siteConfig;
  return (
    <div className="last">
      <section id="contact">
        <h2>{headings.contact}</h2>
        <p className="mail">
          <a href={`mailto:${email}`}>{email}</a>
        </p>
        <p className="open-to">{openTo}</p>
        <div className="links">
          <CvMenu />
          <a href={socials.github} target="_blank" rel="noopener">
            GitHub
          </a>
          <a href={socials.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
        </div>
      </section>
      <ParkedBus />
      <a className="to-top" href="#top">
        {backToTop}{" "}
        <span className="arrow" aria-hidden="true">
          ↑
        </span>
      </a>
    </div>
  );
}
