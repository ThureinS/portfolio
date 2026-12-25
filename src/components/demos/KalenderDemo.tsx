"use client";

import { useEffect, useRef, useState } from "react";
import { kalenderDemo as text } from "@/data/demos";
import { prefersReducedMotion } from "@/lib/motion";

const SLOT_WIDTH = 14.2857; // percent: seven half hours

/** Ask for an hour. A time that runs into the taken hour is refused. */
export default function KalenderDemo() {
  const [request, setRequest] = useState<{ slot: number; count: number }>();
  const ask = useRef<HTMLElement>(null);

  const slot = request?.slot;
  // A meeting is two half hours long, so it also runs into the slot before and after
  const refused =
    slot !== undefined && Math.abs(slot - text.takenFrom) < 2;

  useEffect(() => {
    if (!request || prefersReducedMotion()) return;
    if (refused) {
      ask.current?.animate(
        [
          { translate: "0 -70px" },
          { translate: "0 0", offset: 0.35 },
          { translate: "-9px 0" },
          { translate: "8px 0" },
          { translate: "-4px 0" },
          { translate: "0 0" },
        ],
        { duration: 560, easing: "ease-out" },
      );
    } else {
      ask.current?.animate([{ translate: "0 -70px" }, { translate: "0 0" }], {
        duration: 380,
        easing: "cubic-bezier(.2,1.5,.4,1)",
      });
    }
  }, [request, refused]);

  let message: string = text.start;
  if (slot !== undefined) {
    const time = text.times[slot];
    message = refused ? text.whenRefused(time) : text.whenBooked(time);
  }

  return (
    <>
      <div className="track">
        <i className="taken" style={{ left: `${text.takenFrom * SLOT_WIDTH}%` }}>
          {text.taken}
        </i>
        {slot !== undefined && (
          <i
            ref={ask}
            className={refused ? "ask refused" : "ask"}
            style={{ left: `${slot * SLOT_WIDTH}%` }}
          >
            {refused ? text.refused : text.booked}
          </i>
        )}
      </div>
      <div className="slots" role="group" aria-label={text.groupLabel}>
        {text.times.map((time, i) => (
          <button
            key={time}
            type="button"
            aria-pressed={i === slot}
            onClick={() =>
              setRequest((last) => ({ slot: i, count: (last?.count ?? 0) + 1 }))
            }
          >
            {time}
          </button>
        ))}
      </div>
      <p className="say" aria-live="polite">
        {message}
      </p>
    </>
  );
}
