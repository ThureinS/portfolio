import { circle, INK, LIT, path, person, rect } from "./shapes";

const PAINT = "#E8321F";
const ROOF = "#fff";
const WALL = "#8E7BEA";

const wheel = (x: number) =>
  `<g class="wheel" transform="translate(${x} -17)"><circle r="19" fill="${INK}"/><circle r="8" fill="#fff"/><rect x="-2" y="-15" width="4" height="30" fill="#fff"/></g>`;

const rider = (
  x: number,
  shirt: string,
  skin: string,
  thing: string,
  size = 0.7,
) =>
  `<g class="rider">${person(x, 66, size, shirt, skin)}${thing}</g>`;

// One user of each project gets on at its stop, in the order of the stops
const student = rider(
  19,
  "#FFD23D",
  "#C98A5E",
  path("M5 -101l14 -5l14 5l-14 5z", INK) + rect(30, 91, 2, 10, INK),
  0.6,
);
const learner = rider(
  45,
  "#5CC4FF",
  "#E0A877",
  path("M34 -83l11 3l11 -3v13l-11 3l-11 -3z", "#fff") +
    rect(44.2, 67, 1.6, 13, INK),
);
const guest = rider(
  80,
  "#12A67A",
  "#C98A5E",
  rect(73, 68, 15, 14, "#fff") +
    rect(73, 78, 15, 5, INK) +
    rect(76, 71, 4, 4, PAINT),
);
const candidate = rider(
  107,
  "#fff",
  "#E0A877",
  path("M105 -84h4l1.500 12l-3.500 4l-3.500 -4z", INK),
);

/** A baht bus from Pattaya. The driver is always there; the riders get on. */
export const BUS =
  `<g class="bus">` +
  // The back wall, so that the riders stand out from the street
  rect(3, 60, 131, 56, WALL) +
  student +
  learner +
  guest +
  candidate +
  rect(0, 20, 200, 44, PAINT, 'rx="6"') +
  rect(0, 60, 128, 8, INK) +
  rect(0, 64, 5, 52, PAINT) +
  rect(60, 64, 5, 52, PAINT) +
  rect(122, 64, 5, 52, PAINT) +
  rect(-8, 110, 146, 18, INK, 'rx="5"') +
  rect(-8, 115, 146, 13, ROOF, 'rx="5"') +
  path("M132 -62v-44h34q8 0 12 8l16 36z", PAINT) +
  path("M144 -64v-32h20q5 0 8 6l11 26z", "#CFEBFF") +
  person(158, 64, 0.55, "#2438D8", "#C98A5E") +
  circle(196, 48, 6, LIT) +
  rect(0, 36, 200, 5, "#fff") +
  wheel(42) +
  wheel(158) +
  "</g>";
