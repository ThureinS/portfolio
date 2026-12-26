import { FAR, SETTLE } from "@/lib/jump";
import { blend, clamp, ease, mix } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";
import { getCity, STOP_X } from "./buildCity";
import { INK } from "./shapes";
import { HOLD, RIDE_END, STOPS } from "./stops";

const LAYERS = [
  "clouds",
  "skyline",
  "skylineNight",
  "street",
  "bushes",
  "streetNight",
  "harbour",
  "bus",
] as const;
type Layer = (typeof LAYERS)[number];

/** Sky colours from morning to night, by position of the ride in screens. */
const SKIES: [number, string][] = [
  [0, "#5CC4FF"],
  [1.5, "#5CC4FF"],
  [2.8, "#8AD8FF"],
  [3.05, "#FFF0D8"],
  [3.4, "#FFC24A"],
  [4.1, "#FFAE4E"],
  [4.35, "#FF8A7A"],
  [4.6, "#B565D8"],
  [4.9, "#6A4BD0"],
  [5.55, "#3F30B4"],
];

const NARROW = 1000; // px: the card lies across the top up to this width
const START_MS = 1700; // the bus drives in from the left

function skyAt(p: number) {
  const i = Math.max(
    1,
    SKIES.findIndex(([at]) => p <= at),
  );
  const [from, fromColour] = SKIES[i - 1];
  const [to, toColour] = SKIES[i];
  return blend(fromColour, toColour, (p - from) / (to - from));
}

/** The street position in the middle of the picture. It stands still at each stop. */
function streetAt(p: number, narrow: boolean) {
  const points = [
    [0, narrow ? 330 : 620],
    ...STOPS.flatMap((stop, i) => [
      [stop - HOLD, STOP_X[i]],
      [stop + HOLD, STOP_X[i] + 30],
    ]),
  ];
  for (let i = 0; i < points.length - 1; i++) {
    const [from, fromX] = points[i];
    const [to, toX] = points[i + 1];
    if (p <= to) {
      const u = (p - from) / (to - from);
      return mix(fromX, toX, u * u * (3 - 2 * u));
    }
  }
  return points[points.length - 1][1];
}

/** Turns the hands of the clock tower to the time in Pattaya (UTC+7). */
function setClock(stage: HTMLElement) {
  const now = new Date(Date.now() + 7 * 60 * 60 * 1000);
  const minutes = now.getUTCMinutes();
  const turn = (selector: string, angle: number) =>
    stage
      .querySelectorAll<SVGGElement>(selector)
      .forEach((hand) =>
        hand.setAttribute("transform", `rotate(${angle} ${hand.dataset.x} -387)`),
      );
  turn(".hour-hand", now.getUTCHours() * 30 + minutes / 2);
  turn(".minute-hand", minutes * 6);
}

/** Draws the city into the stage and moves it with the scroll. Returns the clean-up. */
export function startRide(stage: HTMLElement) {
  const run = stage.parentElement!;
  const root = document.documentElement;
  const city = getCity();

  const layer = {} as Record<Layer, HTMLElement>;
  for (const name of LAYERS) {
    layer[name] = stage.querySelector<HTMLElement>(`[data-layer="${name}"]`)!;
    layer[name].innerHTML =
      `<svg width="10" height="10" aria-hidden="true">${city[name]}</svg>`;
  }
  setClock(stage);

  const sun = stage.querySelector<HTMLElement>("#sun")!;
  const dark = stage.querySelector<HTMLElement>("#dark")!;
  const hello = stage.querySelector<HTMLElement>("#hello")!;
  const cards = [...stage.querySelectorAll<HTMLElement>(".card")];
  const stops = [...stage.querySelectorAll<HTMLElement>("#route a")];
  const wheels = layer.bus.querySelectorAll(".wheel");
  const riders = layer.bus.querySelectorAll<SVGGElement>(".rider");
  const crate = layer.harbour.querySelector(".crate")!;

  const listeners = new AbortController();
  const { signal } = listeners;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let still = prefersReducedMotion();

  // Sizes, measured again when the window changes
  let vw = 0;
  let vh = 0;
  let scale = 1;
  let narrow = false;
  let cardEdge = 0;
  let sunTop = 0;
  let sunClear = 0;
  let changed = true;

  function measure() {
    vw = root.clientWidth;
    vh = stage.offsetHeight;
    narrow = vw <= NARROW;
    const tallest = Math.max(...cards.map((card) => card.offsetHeight));
    scale = narrow
      ? Math.min(
          vh / 1240,
          vw / 470,
          Math.max(0.38, (vh - Math.max(66, vh * 0.066) - 80 - tallest) / 590),
        )
      : Math.min((vh / 900) * 1.25, vw / 1150);
    cardEdge = cards[0].offsetLeft + cards[0].offsetWidth;
    sunTop = narrow ? hello.offsetHeight + 16 : Math.max(76, vh * 0.11);
    sunClear = narrow ? Math.max(sunTop, 80 + tallest) : sunTop;
    changed = true;
  }

  let pointer = 0;
  let sway = 0;
  let current = -2;

  function draw(y: number, elapsed: number, dt: number) {
    let p = clamp(y / vh, 0, RIDE_END);
    if (still) {
      // No ride: the picture changes from stop to stop
      p = [0, ...STOPS].reduce((a, b) =>
        Math.abs(b - p) < Math.abs(a - p) ? b : a,
      );
    }
    const street = streetAt(p, narrow);
    sway = still ? 0 : mix(sway, pointer, 1 - Math.exp(-dt * 3.7));

    // City layers: the far ones move slower
    const focus = narrow ? vw / 2 : vw * mix(0.5, 0.72, clamp(p * 1.3));
    const ground = Math.max(80 * scale, 66);
    const put = (name: Layer, depth: number, offset: number, extra = 0) => {
      const x =
        focus - (street * depth + offset) * scale - sway * 60 * depth + extra;
      layer[name].style.transform =
        `translate(${x}px,${-ground}px) scale(${scale})`;
    };
    const cloudsAway = (1 - ease(clamp(p / 1.1))) * vw * (narrow ? 0.62 : 1);
    put("clouds", 0.08, narrow ? 230 : 620, cloudsAway);
    put("skyline", 0.42, 420);
    put("skylineNight", 0.42, 420);
    put("street", 1, 0);
    put("streetNight", 1, 0);
    put("harbour", 1, 0);
    put("bushes", 1.3, -120);

    // From day to night
    const isNight = p >= 4.45;
    const nightLight = `${clamp((p - 4.15) / 0.55)}`;
    stage.style.background = skyAt(p);
    dark.style.opacity = `${clamp((p - 4.3) / 0.6) * 0.8}`;
    layer.skylineNight.style.opacity = nightLight;
    layer.streetNight.style.opacity = nightLight;
    root.style.setProperty("--hd", isNight ? "#fff" : INK);
    root.style.setProperty("--dot", isNight ? "var(--night)" : "#fff");
    const isOver = y > run.offsetHeight - vh;
    // Seen only when the page is pulled past its first or last line
    root.style.backgroundColor = isOver ? INK : skyAt(p);
    if (isOver) root.dataset.header = "solid";
    else if (isNight) root.dataset.header = "night";
    else delete root.dataset.header;

    // The sun stays on the right and sinks slowly. It is gone before the night
    const sink =
      (narrow ? 0.12 : 0.5) * Math.pow(p / 4.6, 5) +
      0.6 * Math.pow(clamp((p - 4.1) / 0.7), 2);
    const sunX = vw * 0.975 - sun.offsetWidth;
    const sunY = mix(sunTop, sunClear, ease(clamp(p))) + sink * vh;
    sun.style.transform = `translate(${sunX}px,${sunY}px)`;
    sun.style.background = blend(
      "#FFE23D",
      "#FF4B2E",
      clamp((p - 1.7) / 2.1),
    );

    hello.style.visibility = p > 1 ? "hidden" : "";
    hello.style.transform = `translate(${-p * vw * (narrow ? 1.3 : 0.9)}px,0)`;

    // The bus comes in from the left, then drives to its place beside the card
    const busScale = narrow ? Math.max(scale, 0.52) : scale;
    const comeIn = still
      ? 0
      : (1 - ease(clamp(elapsed / START_MS))) * -vw * 0.5;
    const busX = narrow
      ? vw * 0.05 + p * 6
      : mix(vw * 0.034, cardEdge + 32, ease(clamp(p / 0.62)));
    layer.bus.style.transform = `translate(${comeIn + busX}px,${-ground + 30 * busScale}px) scale(${busScale * 1.05})`;
    const turn = ((street + comeIn / scale) / 19) * 57.3;
    wheels.forEach((wheel, i) =>
      wheel.setAttribute(
        "transform",
        `translate(${i ? 158 : 42} -17) rotate(${turn})`,
      ),
    );
    riders.forEach((rider, i) => {
      const onBoard = clamp((p - STOPS[i] + 0.25) / 0.2);
      rider.style.opacity = onBoard ? "1" : "0";
      rider.setAttribute(
        "transform",
        `translate(0 ${(1 - ease(onBoard)) * 44})`,
      );
    });
    crate.setAttribute(
      "transform",
      `translate(0 ${-150 * clamp((5.2 - p) / 0.7)})`,
    );

    // Cards: each one comes in at its stop. The last one stays until the end
    let near = -1;
    cards.forEach((card, i) => {
      const past = p - STOPS[i];
      const stays = i === cards.length - 1 && past > 0;
      const shown = clamp(((stays ? 9.56 : 0.56) - Math.abs(past)) / 0.18);
      const side = narrow || past > 0 ? -1 : 1;
      const away = still ? 0 : (1 - ease(shown)) * vh * 1.05 * side;
      if (Math.abs(past) < 0.6 || stays) near = i;
      card.style.opacity = shown > 0.01 ? "1" : "0";
      card.style.pointerEvents = shown > 0.5 ? "" : "none";
      card.style.transform = narrow
        ? `translateY(${away}px)`
        : `translateY(calc(-50% + ${away}px))`;
    });
    if (near !== current) {
      current = near;
      stops.forEach((stop, i) => {
        if (i === near) stop.setAttribute("aria-current", "true");
        else stop.removeAttribute("aria-current");
      });
    }
  }

  measure();
  stage.dataset.ready = "";
  addEventListener("resize", measure, { signal });
  document.fonts.ready.then(() => signal.aborted || measure());
  addEventListener(
    "pointermove",
    (event) => {
      pointer = event.clientX / vw - 0.5;
    },
    { signal },
  );
  motion.addEventListener(
    "change",
    () => {
      still = motion.matches;
      changed = true;
    },
    { signal },
  );

  // Hidden cards stay in the Tab order; the city drives to the card that gets focus
  cards.forEach((card, i) => {
    const drive = () => {
      if (Math.abs(scrollY / vh - STOPS[i]) > HOLD) {
        scrollTo({ top: STOPS[i] * vh, behavior: "instant" });
      }
    };
    card.addEventListener(
      "focusin",
      () => {
        drive();
        requestAnimationFrame(drive); // the browser may scroll to the focus itself
      },
      { signal },
    );
  });

  // The picture eases after the scroll by elapsed time, so it moves the same on every screen
  const start = performance.now();
  let last = start;
  let y = scrollY;
  addEventListener(
    SETTLE,
    () => {
      y = scrollY;
      draw(y, performance.now() - start, 0);
    },
    { signal },
  );
  let frame = requestAnimationFrame(function step(now) {
    const dt = clamp((now - last) / 1000, 0, 0.1);
    last = now;
    const before = y;
    y =
      still ||
      Math.abs(scrollY - y) < 0.3 ||
      Math.abs(scrollY - y) > vh * FAR // Back button, Home key: no rush through the city
        ? scrollY
        : mix(y, scrollY, 1 - Math.exp(-dt * 8.4));
    const elapsed = now - start;
    const moving =
      y !== before ||
      elapsed < START_MS + 100 ||
      (!still && Math.abs(pointer - sway) > 0.0005);
    if (moving || changed) {
      changed = false;
      draw(y, elapsed, dt);
    }
    frame = requestAnimationFrame(step);
  });

  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    delete stage.dataset.ready;
    delete root.dataset.header;
    root.style.removeProperty("--hd");
    root.style.removeProperty("--dot");
    root.style.removeProperty("background-color");
  };
}
