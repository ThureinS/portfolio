"use client";

import { useSyncExternalStore } from "react";
import { getCity } from "@/lib/city/buildCity";

const NARROW = "(max-width: 1000px)";

const subscribe = (onChange: () => void) => {
  const query = matchMedia(NARROW);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** The end of the line: the bus is parked at night. Narrow screens show the middle of the street. */
export default function ParkedBus() {
  const narrow = useSyncExternalStore(
    subscribe,
    () => matchMedia(NARROW).matches,
    () => false,
  );
  return (
    <svg
      className="parked-bus"
      viewBox={narrow ? "500 0 540 560" : "0 0 1600 560"}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: getCity().parked }}
    />
  );
}
