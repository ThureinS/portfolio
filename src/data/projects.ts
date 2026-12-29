export type ProjectId = "ycs" | "solidify" | "kalender" | "hire";

export interface Project {
  id: ProjectId;
  name: string;
  /** Shorter name for the bus stop on a phone. */
  shortName?: string;
  what: string;
  /** Second line, hidden on small screens. */
  did?: string;
  stack: string;
  live: string;
  /** The page that tells what I did, if there is one. */
  page?: string;
  code?: string;
  picture?: { src: string; alt: string; width: number; height: number };
}

export const cardText = {
  show: "Show",
  picture: "Picture",
  demo: "How it works",
  open: "Open",
  page: "What I did",
  code: "Read the code",
} as const;

/** In the order of the bus stops. */
export const projects: Project[] = [
  {
    id: "ycs",
    name: "Young City Shapers",
    shortName: "YCS",
    what: "The platform I work on at Doh Eain, where students take courses and can meet with mentors.",
    did: "I designed and built the mentorship system, from matching and session booking to progress reports.",
    stack: "Laravel, Vue, TypeScript, MySQL, Redis, Docker",
    live: "https://youngcityshapers.com",
    page: "/projects/ycs",
    picture: {
      src: "/images/ycs-home.jpg",
      alt: "Home page of Young City Shapers",
      width: 1440,
      height: 900,
    },
  },
  {
    id: "solidify",
    name: "Solidify",
    what: "A study app that reminds you what to review and when. Each topic comes back after 2, 7 and 30 days.",
    did: "I built the whole app, from the React front end to the API and the database behind it.",
    stack: "React, Node.js, Express, PostgreSQL, Docker",
    live: "https://solidify-with-2-7-30-7dc4.vercel.app",
    code: "https://github.com/ThureinS/solidify-with-2-7-30",
    picture: {
      src: "/images/solidify.jpg",
      alt: "The study app with the reviews that are due today",
      width: 1200,
      height: 750,
    },
  },
  {
    id: "kalender",
    name: "Kalender",
    what: "A booking app I built: you share a link, people pick a free time, and the meeting goes into your Google Calendar.",
    stack: "Next.js, TypeScript, PostgreSQL",
    live: "https://kalender-tau.vercel.app",
    code: "https://github.com/ThureinS/kalender",
  },
  {
    id: "hire",
    name: "HireHarbor",
    what: "A job board I built, where recruiters post jobs and candidates apply with a resume, with separate access for each role.",
    stack: "React, Supabase",
    live: "https://hire-harbor-roan.vercel.app",
    code: "https://github.com/ThureinS/hire-harbor",
  },
];
