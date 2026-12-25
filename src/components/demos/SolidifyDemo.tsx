"use client";

import { useSyncExternalStore } from "react";
import { solidifyDemo } from "@/data/demos";

const never = () => () => {};
const today = () => new Date().toDateString();

/** The review dates of something that is learned today. */
export default function SolidifyDemo() {
  // The page is built ahead of time, so only the browser knows today's date
  const start = useSyncExternalStore(never, today, () => null);

  const dateAfter = (days: number) => {
    if (!start) return "\u00a0";
    const date = new Date(start);
    date.setDate(date.getDate() + days);
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  };

  return (
    <>
      <div className="days">
        {solidifyDemo.steps.map(({ label, daysFromNow }) => (
          <div key={label}>
            <b>{label}</b>
            <span>
              {daysFromNow ? dateAfter(daysFromNow) : solidifyDemo.today}
            </span>
          </div>
        ))}
      </div>
      <p className="say">{solidifyDemo.note}</p>
    </>
  );
}
