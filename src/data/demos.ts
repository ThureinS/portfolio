/** Text of the small demos inside the project cards. */

export const solidifyDemo = {
  today: "Today",
  // Each review counts from the one before it: 2 days, then 7 more, then 30 more.
  steps: [
    { label: "Learn", daysFromNow: 0 },
    { label: "2 days", daysFromNow: 2 },
    { label: "7 days", daysFromNow: 9 },
    { label: "30 days", daysFromNow: 39 },
  ],
  note: "Learn it today, review it on time, and these are your dates.",
} as const;

export const kalenderDemo = {
  groupLabel: "Ask for one hour starting at",
  times: ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"],
  /** Index of the taken hour in `times`. */
  takenFrom: 2,
  taken: "Taken",
  refused: "Refused",
  booked: "Booked",
  start: "Pick a start time for a one-hour meeting.",
  whenRefused: (time: string) =>
    `${time} runs into the 10:00 meeting, so the database refuses it.`,
  whenBooked: (time: string) =>
    `${time} is free, so it goes into the calendar.`,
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
