/** Text of the small demos inside the project cards. */

export const solidifyDemo = {
  topic: "HTTP status codes",
  today: "Today",
  // Each review counts from the one before it: 2 days, then 7 more, then 30 more.
  steps: [
    { label: "Learn", daysFromNow: 0 },
    { label: "Review 1", daysFromNow: 2 },
    { label: "Review 2", daysFromNow: 9 },
    { label: "Review 3", daysFromNow: 39 },
  ],
  learn: "I learned it today",
  review: "I reviewed it",
  again: "Start again",
} as const;

export const kalenderDemo = {
  pick: "Pick a time",
  calendar: "My calendar",
  times: ["09:00", "10:00", "11:00"],
  takenTime: "10:00",
  taken: "Team meeting",
  free: "Free",
  booked: "Meeting with you",
  start: "10:00 is taken, so nobody can pick it.",
  whenBooked: (time: string) => `Booked. ${time} is now in my calendar.`,
} as const;

export const hireDemo = {
  groupLabel: "Role",
  roles: [
    {
      name: "Recruiter",
      can: [
        "Post a job",
        "See who applied",
        "Change the status of an application",
      ],
    },
    {
      name: "Candidate",
      can: [
        "Search the jobs",
        "Apply with a resume",
        "Follow your own applications",
      ],
    },
  ],
} as const;
