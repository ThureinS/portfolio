export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const mix = (from: number, to: number, t: number) =>
  from + (to - from) * t;

/** Cubic ease in and out. */
export const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const channels = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Mixes two `#rrggbb` colours. */
export function blend(from: string, to: string, t: number) {
  const target = channels(to);
  const mixed = channels(from).map((value, i) =>
    Math.round(mix(value, target[i], t)),
  );
  return `rgb(${mixed.join()})`;
}
