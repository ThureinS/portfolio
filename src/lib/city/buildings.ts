import { citySigns } from "@/data/citySigns";
import { blend } from "@/lib/math";
import { circle, INK, label, LIT, path, person, rect, tree } from "./shapes";
import { addWindow, type Sketch } from "./sketch";

const PEACH = "#FFE6D2";

/** A shop house. Past the first screen they are calmer and lower, so the project building stands out. */
export function addShop(
  s: Sketch,
  x: number,
  w: number,
  h: number,
  wall: string,
  awning: string,
  floors: number,
) {
  const calm = x > 1050;
  const dimWindow = calm ? "#A9CFEA" : INK;
  const stripe = blend(awning, PEACH, 0.7);
  if (calm) {
    wall = blend(wall, PEACH, 0.55);
    awning = blend(awning, PEACH, 0.4);
    h = Math.min(h, 200);
    floors = 1;
  }
  s.day +=
    rect(x, 0, w, h, wall) +
    rect(x - 5, h, w + 10, 9, calm ? "#5B5590" : INK) +
    rect(x + 14, 0, w - 28, 62, "#BFE6FF") +
    rect(x + w / 2 - 2, 0, 4, 62, wall);
  s.night += rect(x + 14, 0, w - 28, 62, LIT);
  for (let i = 0; i < 6; i++) {
    s.day += path(
      `M${x + (i * w) / 6} -92h${w / 6}v18a${w / 12} 12 0 0 1 ${-w / 6} 0z`,
      i % 2 ? stripe : awning,
    );
  }
  for (let floor = 0; floor < floors; floor++) {
    for (let i = 0; i < 3; i++) {
      const wx = x + 18 + (i * (w - 36 - 30)) / 2;
      const wy = 122 + floor * 62;
      if (s.random() > 0.3) addWindow(s, wx, wy, 30, 38);
      else s.day += rect(wx, wy, 30, 38, dimWindow);
    }
  }
}

/** Young City Shapers: a community centre with mentors and mentees at the windows. */
export function addCommunityCentre(s: Sketch, centre: number) {
  const x = centre - 215;
  s.day +=
    rect(x, 0, 430, 340, "#2438D8") +
    rect(x - 10, 340, 450, 14, INK) +
    rect(x + 36, 354, 358, 66, "#FFF6DF") +
    path(
      `M${x + 128} -404h62a8 8 0 0 1 8 8v18a8 8 0 0 1 -8 8h-38l-14 12v-12h-10a8 8 0 0 1 -8 -8v-18a8 8 0 0 1 8 -8z`,
      INK,
    ) +
    path(
      `M${x + 240} -410h62a8 8 0 0 1 8 8v18a8 8 0 0 1 -8 8h-10v12l-14 -12h-38a8 8 0 0 1 -8 -8v-18a8 8 0 0 1 8 -8z`,
      "#E8321F",
    ) +
    [0, 1, 2]
      .map(
        (i) =>
          circle(x + 143 + i * 16, 387, 3.5, "#fff") +
          circle(x + 255 + i * 16, 393, 3.5, "#fff"),
      )
      .join("");

  const skins = ["#C98A5E", "#E0A877"];
  for (let floor = 0; floor < 2; floor++) {
    for (let i = 0; i < 3; i++) {
      const wx = x + 22 + i * 133;
      const wy = 118 + floor * 112;
      s.day += rect(wx, wy, 120, 88, "#CFEBFF");
      s.night += rect(wx, wy, 120, 88, LIT);
      const pair =
        rect(wx + 38, wy, 44, 30, "#8A4B2A") +
        person(
          wx + 24,
          wy,
          1,
          s.pick(["#FF5A3C", "#12A67A", "#fff"]),
          s.pick(skins),
        ) +
        person(
          wx + 97,
          wy,
          0.86,
          s.pick(["#FF8FB8", "#FFD23D", "#E8321F"]),
          s.pick(skins),
        );
      s.day += pair;
      s.night += pair;
    }
  }

  s.day +=
    rect(x + 165, 0, 100, 92, "#CFEBFF") +
    rect(x + 213, 0, 4, 92, "#2438D8") +
    rect(x + 20, 0, 120, 60, "#1B2BB0") +
    rect(x + 290, 0, 120, 60, "#1B2BB0");
  s.night += rect(x + 165, 0, 100, 92, LIT);
  s.day += person(x + 480, 0, 1.2, "#E8321F", "#E0A877") + tree(x - 130, 1.1);
}

/** Solidify: a library built from books that are opened again after 2, 7 and 30 days. */
export function addLibrary(s: Sketch, centre: number) {
  const { learn, two, seven, thirty } = citySigns.books;
  const books = [
    { w: 400, h: 74, fill: "#2438D8", title: learn, ink: "#fff" },
    { w: 340, h: 60, fill: "#FFD23D", title: two, ink: INK },
    { w: 382, h: 74, fill: "#12A67A", title: seven, ink: "#fff" },
    { w: 318, h: 58, fill: "#fff" },
    { w: 366, h: 80, fill: "#FF8FB8", title: thirty, ink: INK },
    { w: 250, h: 50, fill: "#D92B52" },
  ];
  let y = 0;
  books.forEach(({ w, h, fill, title, ink = INK }, i) => {
    const x = centre - w / 2 + (i % 2 ? 16 : -10);
    s.day +=
      path(
        `M${x} ${-y}h${w - 14}a14 ${h / 2} 0 0 0 0 ${-h}h${14 - w}z`,
        fill,
      ) +
      rect(x + w - 26, y + 7, 22, h - 14, "#FFF6DF") +
      rect(x + 20, y, 8, h, INK);
    if (title) {
      // The first title stands to the right of the door
      s.day += label(x + w / 2 + (i ? 0 : 50), y + h / 2 - 13, 38, title, ink);
      s.night += rect(x + 40, y + 10, 10, h - 20, LIT);
    }
    y += h;
  });
  s.day += rect(centre - 130, 0, 58, 66, INK);
  s.night += rect(centre - 124, 0, 46, 60, LIT);
  s.day +=
    person(centre - 40, y, 1.3, "#FF5A3C", "#C98A5E") +
    rect(centre - 58, y + 14, 36, 22, "#fff") +
    tree(centre + 285, 1.05) +
    person(centre + 225, 0, 1.2, "#2438D8", "#E0A877");
}

/** Kalender: a clock tower that shows the time in Pattaya, with one booked day. */
export function addClockTower(s: Sketch, x: number) {
  s.day +=
    rect(x - 170, 0, 340, 130, "#FF8FB8") +
    rect(x - 178, 130, 356, 12, INK) +
    rect(x - 78, 142, 156, 170, "#E8321F") +
    rect(x - 92, 312, 184, 150, "#fff") +
    rect(x - 100, 462, 200, 12, INK) +
    path(`M${x - 88} -474L${x} -560L${x + 88} -474z`, "#2438D8") +
    circle(x, 387, 62, INK) +
    circle(x, 387, 53, "#FFF6DF");
  s.night += circle(x, 387, 53, LIT);

  const hands =
    `<g class="hour-hand" data-x="${x}"><rect x="${x - 4}" y="-417" width="8" height="32" fill="${INK}"/></g>` +
    `<g class="minute-hand" data-x="${x}"><rect x="${x - 2.5}" y="-431" width="5" height="46" fill="#E8321F"/></g>` +
    circle(x, 387, 6, INK);
  s.day += hands;
  s.night += hands;

  for (const dx of [-140, -84, 50, 106]) addWindow(s, x + dx, 44, 34, 58);
  s.day += rect(x - 26, 0, 52, 84, INK);

  let page =
    rect(x - 62, 152, 124, 138, "#fff") +
    rect(x - 62, 262, 124, 28, INK) +
    rect(x - 38, 280, 8, 22, "#fff") +
    rect(x + 30, 280, 8, 22, "#fff");
  for (let week = 0; week < 3; week++) {
    for (let day = 0; day < 4; day++) {
      const booked = week === 1 && day === 2;
      page += rect(
        x - 52 + day * 27,
        162 + week * 32,
        22,
        25,
        booked ? "#E8321F" : "#CFE3FF",
      );
    }
  }
  s.day +=
    page +
    `<path d="M${x + 7} -206l5 6l9 -12" fill="none" stroke="#fff" stroke-width="4"/>`;
  s.day += person(x + 215, 0, 1.25, "#12A67A", "#C98A5E") + tree(x - 235);
}

/** HireHarbor: a ship at the quay and a crane that brings in a new job. */
export function addHarbour(s: Sketch, x: number) {
  const water = "#1E2FA8";
  const crane = "#FF8A1F";
  const waves = [
    [340, 60],
    [520, 74],
    [700, 52],
    [900, 64],
  ];
  s.harbour +=
    rect(x - 330, -400, 3600, 370, water) +
    waves
      .map(([dx, y]) => rect(x + dx, -y, 90, 5, "#5B78FF", 'rx="2.5"'))
      .join("") +
    path(`M${x - 170} -96h400l-44 130h-300z`, "#14B8A6") +
    rect(x - 150, 50, 330, 10, "#fff") +
    rect(x + 126, 96, 72, 92, "#fff") +
    rect(x + 144, 188, 34, 44, "#FFD23D") +
    rect(x + 138, 140, 18, 18, INK) +
    rect(x + 166, 140, 18, 18, INK);

  const containers = [
    { fill: "#FFD23D", column: 0, row: 0 },
    { fill: "#5CC4FF", column: 1, row: 0 },
    { fill: "#E8321F", column: 2, row: 0 },
    { fill: "#FF8FB8", column: 0, row: 1 },
    { fill: "#FFD23D", column: 1, row: 1 },
  ];
  for (const { fill, column, row } of containers) {
    const cx = x - 146 + column * 86;
    const cy = 97 + row * 46;
    s.harbour += rect(cx, cy, 82, 43, fill);
    for (let i = 1; i < 6; i++) {
      s.harbour += rect(cx + i * 13.6, cy + 6, 3, 31, INK, 'opacity=".28"');
    }
  }

  s.harbour +=
    rect(x - 250, 0, 16, 420, crane) +
    rect(x - 206, 0, 16, 420, crane) +
    [0, 1, 2, 3, 4, 5]
      .map(
        (i) =>
          `<path d="M${x - 242} ${-i * 68 - 10}l44 -62" stroke="${crane}" stroke-width="8"/>`,
      )
      .join("") +
    rect(x - 300, 410, 400, 20, crane) +
    rect(x - 262, 380, 60, 40, "#fff") +
    `<clipPath id="under-crane"><rect x="${x - 300}" y="-411" width="500" height="560"/></clipPath>` +
    `<g clip-path="url(#under-crane)"><g class="crate"><path d="M${x + 26} -700V-272" stroke="#fff" stroke-width="3"/>` +
    rect(x - 20, 226, 92, 46, "#fff") +
    label(x + 26, 240, 24, citySigns.crate, INK) +
    "</g></g>";
}
