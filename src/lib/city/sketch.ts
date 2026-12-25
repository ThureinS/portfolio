import { LIT, rect } from "./shapes";

/** Where the drawing collects its parts while the city is built. */
export interface Sketch {
  day: string;
  /** Lit windows and lamps. They fade in over the day layer. */
  night: string;
  /** The harbour has its own night colours and lies above the night layer. */
  harbour: string;
  random: () => number;
  pick: <T>(list: readonly T[]) => T;
}

/** The seed is fixed, so the city looks the same on every visit. */
export function createSketch(): Sketch {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return {
    day: "",
    night: "",
    harbour: "",
    random,
    pick: (list) => list[Math.floor(random() * list.length)],
  };
}

/** A window that is blue by day and lit at night. */
export function addWindow(s: Sketch, x: number, y: number, w: number, h: number) {
  s.day += rect(x, y, w, h, "#BFE6FF");
  s.night += rect(x, y, w, h, LIT);
}
