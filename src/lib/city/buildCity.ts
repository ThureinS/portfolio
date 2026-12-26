import { citySigns } from "@/data/citySigns";
import {
  addClockTower,
  addCommunityCentre,
  addHarbour,
  addLibrary,
  addShop,
} from "./buildings";
import { BUS } from "./bus";
import {
  circle,
  cloud,
  INK,
  label,
  LIT,
  palm,
  path,
  person,
  rect,
  tree,
} from "./shapes";
import { createSketch, type Sketch } from "./sketch";

/** Where the four project buildings stand along the street. */
export const STOP_X = [1900, 3000, 4100, 5250];

export interface City {
  clouds: string;
  skyline: string;
  skylineNight: string;
  street: string;
  streetNight: string;
  bushes: string;
  harbour: string;
  bus: string;
  /** The last page: the bus parked under a street lamp. */
  parked: string;
}

function addStreet(s: Sketch) {
  const [ycs, solidify, kalender, hire] = STOP_X;

  addShop(s, 60, 170, 236, "#FF5A3C", "#FF5A3C", 2);
  addShop(s, 245, 150, 190, "#FFD23D", "#2438D8", 1);
  s.day += tree(450);
  addShop(s, 520, 190, 235, "#2438D8", "#FF5A3C", 1);
  addShop(s, 720, 150, 200, "#FFD23D", "#2438D8", 1);
  s.day += tree(925, 1.15) + palm(1010, 190);
  addShop(s, 1080, 180, 262, "#12A67A", "#FFD23D", 2);
  addShop(s, 1270, 170, 200, "#FF5A3C", "#14104A", 1);
  s.day += palm(1500, 240) + tree(1585, 0.9);

  addCommunityCentre(s, ycs);
  addShop(s, 2240, 160, 230, "#FFD23D", "#12A67A", 1);
  s.day += palm(2460, 220);
  addShop(s, 2510, 170, 190, "#E8321F", "#FFD23D", 1);
  s.day += tree(2730, 0.9);

  addLibrary(s, solidify);
  addShop(s, 3370, 170, 262, "#2438D8", "#FFD23D", 2);
  s.day += tree(3590) + palm(3680, 230);
  addShop(s, 3730, 150, 190, "#FFD23D", "#E8321F", 1);

  addClockTower(s, kalender);
  addShop(s, 4400, 160, 240, "#12A67A", "#FF5A3C", 1);
  s.day += palm(4620, 230) + palm(4700, 180);

  addHarbour(s, hire);
}

/** The flat row of buildings far away, by day and by night. */
function drawSkyline(s: Sketch) {
  const dayColours = ["#FFA988", "#FFBB9E", "#FF9A7E", "#C9BBF5"];
  const nightColours = ["#A99BFF", "#9687F2", "#BBABFF"];
  let x = -200;
  let day = "";
  let night = "";
  while (x < 3700) {
    const w = 70 + s.random() * 110;
    const h = x < 1000 ? 120 + s.random() * 130 : 150 + s.random() * 250;
    const dayFill = s.pick(dayColours);
    const nightFill = nightColours[Math.abs(Math.floor(x)) % 3];
    let roof: (fill: string) => string = () => "";
    const left = x;
    if (x > 900 && s.random() > 0.6) {
      roof = (fill) => path(`M${left} ${-h}l${w / 2} -46l${w / 2} 46z`, fill);
    } else if (x > 900 && s.random() > 0.5) {
      roof = (fill) => rect(left + w / 2 - 3, h, 6, 50, fill);
    }
    const house = (fill: string) =>
      rect(left, -80, w + 1, h + 80, fill) + roof(fill);
    day += house(dayFill);
    night += house(nightFill);
    for (let wy = 24; wy < h - 30; wy += 38) {
      for (let wx = 14; wx < w - 20; wx += 28) {
        if (s.random() > 0.45) {
          day += rect(x + wx, wy, 13, 18, "#FFE0D0");
          if (s.random() > 0.4) night += rect(x + wx, wy, 13, 18, "#FFF7C0");
        }
      }
    }
    x += w;
  }
  return { day, night };
}

/** Street lamps stand behind the bus, away from the project buildings. */
function addLamps(s: Sketch) {
  const lamps = [1000, 1440, 2390, 3345, 3650, 4560];
  for (const x of lamps) {
    s.day +=
      rect(x, 0, 9, 270, INK) +
      rect(x - 48, 262, 57, 9, INK) +
      path(`M${x - 62} -262h38l-9 -16h-20z`, INK);
    s.night +=
      circle(x - 43, 256, 11, LIT) +
      path(`M${x - 60} -258h34l46 258h-126z`, LIT, 'opacity=".22"');
  }
}

function drawParkedBus(s: Sketch) {
  const stars = [
    [90, 380],
    [250, 350],
    [420, 370],
    [610, 425],
    [760, 360],
    [880, 415],
    [1090, 380],
    [1240, 330],
    [1500, 400],
    [1560, 330],
  ];
  let art =
    circle(1330, 395, 42, "#FFF6DF") +
    stars.map(([x, y]) => circle(x, y, 3, "#fff")).join("");
  let x = -20;
  while (x < 1620) {
    const w = 80 + s.random() * 90;
    const h = 110 + s.random() * 150;
    art += rect(x, 0, w + 1, h, s.pick(["#2B2590", "#332B9E", "#28207F"]));
    for (let wy = 26; wy < h - 28; wy += 36) {
      for (let wx = 14; wx < w - 20; wx += 28) {
        if (s.random() > 0.6) art += rect(x + wx, wy, 12, 17, LIT);
      }
    }
    x += w;
  }
  art +=
    palm(520, 230) +
    palm(1160, 190) +
    tree(300, 1, "#0B7A4D") +
    tree(1380, 0.9, "#0B7A4D") +
    rect(-10, -90, 1620, 90, "#FFB35C") +
    rect(-10, -8, 1620, 8, "#FFE9C2") +
    // The lamp
    rect(985, 0, 9, 270, INK) +
    rect(937, 262, 57, 9, INK) +
    path("M880 0l46 -258h34l46 258z", LIT, 'opacity=".3"') +
    circle(942, 256, 11, LIT) +
    // The last stop, where the reader waits for the bus
    rect(620, 0, 8, 150, INK) +
    circle(624, 172, 30, "#E8321F") +
    circle(624, 172, 21, "#fff") +
    label(624, 163, 30, citySigns.lastStop, INK) +
    person(658, 0, 1.25, "#1FC98F", "#C98A5E");
  return `<g transform="translate(0 470)">${art}<g id="parked-bus"><g transform="translate(690 22) scale(1.15)">${BUS}</g></g></g>`;
}

const road = (top: string, fill: string) => {
  const end = STOP_X[3] - 180;
  return (
    rect(-2600, -10, end + 2600, 10, top) +
    rect(-2600, -400, end + 2600, 390, fill)
  );
};

function drawCity(): City {
  // The order matters: every part takes its numbers from the same random row
  const s = createSketch();
  addStreet(s);
  const skyline = drawSkyline(s);
  addLamps(s);
  const parked = drawParkedBus(s);

  return {
    clouds: [
      [-80, 400, 0.85],
      [330, 440, 1],
      [1010, 450, 0.8],
      [1420, 400, 1],
    ]
      .map(([x, y, size]) => cloud(x, y, size))
      .join(""),
    skyline: skyline.day,
    skylineNight: skyline.night,
    street: road("#FFE9C2", "#FFB35C") + s.day,
    streetNight: road("#7D6BE0", "#4334A6") + s.night,
    bushes: [-60, 1540, 2970, 4400]
      .map((x) =>
        path(
          `M${x} 26q44 -150 124 -100q66 -76 116 8q84 -16 100 92z`,
          "#0B7A4D",
        ),
      )
      .join(""),
    harbour: s.harbour,
    bus: BUS,
    parked,
  };
}

let city: City | undefined;

/** Draws the city once and keeps it. */
export const getCity = () => (city ??= drawCity());
