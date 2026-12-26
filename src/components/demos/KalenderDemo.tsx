"use client";

import { useState } from "react";
import { kalenderDemo as text } from "@/data/demos";

/** Pick a free time on the left and the meeting lands in the calendar. */
export default function KalenderDemo() {
  const [picked, setPicked] = useState<string>();

  return (
    <div className="booking">
      <p>{text.pick}</p>
      <p>{text.calendar}</p>
      <div className="times" role="group" aria-label={text.pick}>
        {text.times.map((time) => (
          <button
            key={time}
            type="button"
            disabled={time === text.takenTime}
            aria-pressed={time === picked}
            onClick={() => setPicked(time)}
          >
            {time}
          </button>
        ))}
      </div>
      <ul className="day" aria-label={text.calendar}>
        {text.times.map((time) => {
          if (time === text.takenTime)
            return (
              <li key={time} className="busy">
                {text.taken}
              </li>
            );
          if (time === picked)
            return (
              <li key={`${time} booked`} className="booked">
                {text.booked}
              </li>
            );
          return <li key={time}>{text.free}</li>;
        })}
      </ul>
      <p className="say" aria-live="polite">
        {picked ? text.whenBooked(picked) : text.start}
      </p>
    </div>
  );
}
