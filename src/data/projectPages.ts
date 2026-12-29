/** Text of the pages under /projects. */

export const projectPageText = {
  back: "Back to the ride",
  next: "Next stop:",
  play: "Play the video",
} as const;

export const ycsPage = {
  intro:
    "The web platform of a youth programme by Doh Eain, where students take courses and meet with mentors. I joined as a front-end developer and now look after the whole platform, from the features to the servers.",
  video: {
    src: "/videos/ycs.mp4",
    poster: "/images/ycs-home.jpg",
    label: "The public pages of Young City Shapers, without sound",
  },
  stories: [
    {
      title: "Rebuilding the website",
      text: "Text sizes and colours used to change from page to page. I rebuilt the public website from new Figma designs and built a design system behind it, with shared colours, text styles and Vue components. The pages now look consistent and work well on phones, and the forms can be used with a screen reader.",
    },
    {
      title: "An analytics dashboard for staff",
      text: "Staff used to ask the data team for every number they needed. I designed and built a dashboard where they can look it up themselves: students and mentors, sessions, courses, and the visitors of the website from Google Analytics.",
    },
    {
      title: "Improving an older codebase",
      text: "Another developer had started the platform before I joined. I moved the front end to TypeScript, upgraded Laravel from version 10 to 13, and set up automated testing and CI.",
    },
    {
      title: "Moving the servers",
      text: "The platform had to move to a new hosting provider while the site was live. I wrote down how the old server was set up, built the new one and practised on a test site first. After the move, I checked that all the important data had arrived.",
    },
  ],
} as const;
