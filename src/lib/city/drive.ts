const LEAVE_MS = 420;
const ARRIVE_MS = 650;

/** The bus on the screen: the one of the ride, the parked one of the last page, or none. */
const findBus = () =>
  [...document.querySelectorAll<SVGGElement>(".bus")].find((bus) => {
    const { top, bottom } = bus.getBoundingClientRect();
    return bottom > 0 && top < innerHeight;
  });

function drive(
  bus: SVGGElement,
  from: number,
  to: number,
  options: KeyframeAnimationOptions,
) {
  // The bus moves in the units of its drawing
  const unit = bus.getScreenCTM()?.a || 1;
  const turn = ((to - from) / unit / 19) * 57.3;
  return [
    bus.animate(
      { translate: [`${from / unit}px 0`, `${to / unit}px 0`] },
      options,
    ),
    ...[...bus.querySelectorAll(".wheel > *")].map((part) =>
      part.animate({ rotate: ["0deg", `${turn}deg`] }, options),
    ),
  ];
}

/** Drives the bus out to the right. Returns a function that puts it back. */
export async function leave() {
  const bus = findBus();
  if (!bus) return () => {};
  const way = innerWidth - bus.getBoundingClientRect().left;
  const moves = drive(bus, 0, way, {
    duration: LEAVE_MS,
    easing: "ease-in",
    fill: "forwards",
  });
  await moves[0].finished;
  return () => moves.forEach((move) => move.cancel());
}

/** Drives the bus in from the left, to the place where it stands. */
export function arrive() {
  const bus = findBus();
  if (!bus) return;
  drive(bus, -bus.getBoundingClientRect().right, 0, {
    duration: ARRIVE_MS,
    easing: "cubic-bezier(0.2, 0.7, 0.3, 1)",
  });
}
