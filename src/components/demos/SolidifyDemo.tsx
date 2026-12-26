"use client";

import { useState, useSyncExternalStore } from "react";
import { solidifyDemo as text } from "@/data/demos";

const never = () => () => {};
const today = () => new Date().toDateString();

/** Learn a topic, then review it: each click shows the next review date. */
export default function SolidifyDemo() {
  const [done, setDone] = useState(0);
  // The page is built ahead of time, so only the browser knows today's date
  const start = useSyncExternalStore(never, today, () => null);
  const total = text.steps.length;

  const dateAfter = (days: number) => {
    if (days === 0) return text.today;
    if (!start) return "\u00a0";
    const date = new Date(start);
    date.setDate(date.getDate() + days);
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  };

  let action: string = text.review;
  if (done === 0) action = text.learn;
  if (done === total) action = text.again;

  return (
    <>
      <p className="topic">{text.topic}</p>
      <ol className="steps" aria-live="polite">
        {text.steps.map(({ label, daysFromNow }, i) => (
          <li
            key={label}
            className={i < done ? "done" : undefined}
            aria-current={i === done ? "step" : undefined}
          >
            <b>{label}</b>
            <span>{i <= done ? dateAfter(daysFromNow) : "\u00a0"}</span>
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="next"
        onClick={() => setDone((done + 1) % (total + 1))}
      >
        {action}
      </button>
    </>
  );
}
