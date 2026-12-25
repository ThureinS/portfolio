/**
 * Small SVG helpers for the city. Each one returns markup as a string.
 * `y` counts up from the street, so 0 is the ground.
 */

export const INK = "#14104A";
export const LIT = "#FFE27A";

export const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  extra = "",
) =>
  `<rect x="${x}" y="${-y - h}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;

export const circle = (x: number, y: number, radius: number, fill: string) =>
  `<circle cx="${x}" cy="${-y}" r="${radius}" fill="${fill}"/>`;

/** The path data uses plain SVG coordinates: up is negative. */
export const path = (d: string, fill: string, extra = "") =>
  `<path d="${d}" fill="${fill}" ${extra}/>`;

export const label = (
  x: number,
  y: number,
  size: number,
  text: string,
  fill: string,
) =>
  `<text x="${x}" y="${-y}" font-size="${size}" fill="${fill}" font-weight="800" text-anchor="middle" letter-spacing="-.03em">${text}</text>`;

export const person = (
  x: number,
  y: number,
  s: number,
  shirt: string,
  skin: string,
) =>
  path(
    `M${x - 11 * s} ${-y}v${-26 * s}a${11 * s} ${11 * s} 0 0 1 ${22 * s} 0v${26 * s}z`,
    shirt,
  ) +
  circle(x, y + 47 * s, 9.5 * s, skin) +
  path(
    `M${x - 10 * s} ${-y - 47 * s}a${10 * s} ${10 * s} 0 0 1 ${20 * s} 0z`,
    INK,
  );

export const tree = (x: number, s = 1, fill = "#0E9B62") =>
  rect(x - 5 * s, 0, 10 * s, 90 * s, "#6B3B22") +
  circle(x, 120 * s, 46 * s, fill) +
  circle(x - 34 * s, 98 * s, 30 * s, fill) +
  circle(x + 34 * s, 100 * s, 32 * s, fill);

const PALM_LEAVES = [
  [-86, 26],
  [-70, -18],
  [-28, -48],
  [36, -46],
  [78, -14],
  [88, 30],
];

export const palm = (x: number, h: number) =>
  path(
    `M${x - 6} 0Q${x + 14} ${-h / 2} ${x + 4} ${-h}h9Q${x + 26} ${-h / 2} ${x + 8} 0z`,
    "#7A4527",
  ) +
  PALM_LEAVES.map(([dx, dy]) =>
    path(
      `M${x + 8} ${-h}Q${x + dx * 0.55} ${-h - 34 + dy * 0.3} ${x + dx} ${-h + dy}Q${x + dx * 0.5} ${-h + 2 + dy * 0.3} ${x + 8} ${-h}z`,
      "#0E9B62",
    ),
  ).join("");

export const cloud = (x: number, y: number, s: number) =>
  `<g fill="#fff">${rect(x, y, 200 * s, 34 * s, "#fff", `rx="${17 * s}"`)}${rect(x + 40 * s, y + 20 * s, 110 * s, 40 * s, "#fff", `rx="${20 * s}"`)}</g>`;
