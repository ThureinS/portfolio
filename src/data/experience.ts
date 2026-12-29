export interface Job {
  title: string;
  company: string;
  dates: string;
  /** The title before a promotion at the same company. */
  before?: { title: string; dates: string };
  /** What the whole job was about, above the single points. */
  summary?: string;
  points: { label: string; text: string }[];
}

export const jobs: Job[] = [
  {
    title: "Full-Stack Developer",
    company: "Doh Eain",
    dates: "Jul 2026 to now",
    before: { title: "Frontend Developer", dates: "Feb 2025 to Jul 2026" },
    summary:
      "I joined as a front-end developer and now look after the whole web platform of Young City Shapers, a youth programme where students take courses and meet with mentors.",
    points: [
      {
        label: "Admin pages",
        text: "Built the admin pages that staff use to run the website, so they can publish courses, events, news and job openings on their own.",
      },
      {
        label: "Website",
        text: "Rebuilt the public website from new Figma designs and built the design system behind it, so the pages look consistent and work well on phones.",
      },
      {
        label: "Dashboard",
        text: "Created an analytics dashboard where staff can look up the numbers themselves instead of asking the data team each time.",
      },
      {
        label: "Code quality",
        text: "Took over an older codebase, moved its front end to TypeScript, upgraded Laravel from version 10 to 13, and added automated tests and a CI pipeline.",
      },
      {
        label: "Servers",
        text: "Moved three live servers to a new hosting provider and later packaged the platform in Docker, so new versions now deploy automatically.",
      },
      {
        label: "Security",
        text: "Tested the security of the platform in two rounds and fixed the serious problems that came up.",
      },
      {
        label: "Built with",
        text: "Laravel, Vue, TypeScript, MySQL, Redis, Docker",
      },
    ],
  },
  {
    title: "Senior Functional Support",
    company: "A bank, Yangon, Myanmar",
    dates: "Dec 2023 to Feb 2025",
    before: { title: "Functional Support", dates: "Dec 2021 to Dec 2023" },
    points: [
      {
        label: "Reports",
        text: "Wrote SQL reports on an Oracle database that internal teams used in their daily work, and fixed errors in reports that were already live. Later I also taught colleagues how to write a report and put it into use.",
      },
      {
        label: "Support",
        text: "Supported bank staff on the core banking system, from everyday problems to the opening of new branches. I also ran the end-of-day process that closes the accounts each evening.",
      },
    ],
  },
  {
    title: "Frontend Web Developer",
    company: "Sa Map, volunteer",
    dates: "Aug 2024 to Mar 2025",
    points: [
      {
        label: "React",
        text: "Built the first pages of a learning management system in React as part of a team, and made them responsive on desktop and mobile.",
      },
    ],
  },
];
