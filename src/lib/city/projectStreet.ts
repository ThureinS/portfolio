import { addCommunityCentre } from "./buildings";
import { BUS } from "./bus";
import { cloud, palm, rect } from "./shapes";
import { createSketch } from "./sketch";

/** The part of the street that the picture always shows. The rest runs on to both sides. */
export const YCS_VIEW = "-345 -432 640 472";

/** The top of the Young City Shapers page: the bus waits at the community centre. */
export function drawYcsStreet() {
  const s = createSketch();
  addCommunityCentre(s, 0);

  // Far houses, only behind the building and to its right, so the text on the left stays clear
  const houses = [
    [-262, 120, 190, "#FFBB9E"],
    [150, 130, 300, "#FFA988"],
    [279, 120, 230, "#C9BBF5"],
    [398, 150, 280, "#FFBB9E"],
    [547, 120, 200, "#C9BBF5"],
  ] as const;
  const far = houses
    .map(([x, w, h, fill]) => {
      let house = rect(x, 0, w, h, fill);
      for (let y = 30; y < h - 30; y += 38) {
        for (let wx = 16; wx < w - 20; wx += 32) {
          if (s.random() > 0.4) house += rect(x + wx, y, 13, 18, "#FFE0D0");
        }
      }
      return house;
    })
    .join("");

  return (
    cloud(-430, 370, 0.7) +
    far +
    palm(-300, 210) +
    rect(-4000, -400, 8000, 400, "#FFB35C") +
    rect(-4000, -10, 8000, 10, "#FFE9C2") +
    s.day +
    `<g transform="translate(-330 22) scale(1.05)">${BUS}</g>`
  );
}
