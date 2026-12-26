import { arrive, leave } from "@/lib/city/drive";
import { prefersReducedMotion } from "@/lib/motion";

/** Sent after a long jump, so that the city takes its new place at once. */
export const SETTLE = "city-settle";

/** Further than this, in screens, the city does not ride there. Two stops are 1.3 apart. */
export const FAR = 1.5;

const isFar = (hash: string) => {
  const target = document.getElementById(hash.slice(1));
  // "#top" has no element: the browser knows it
  const distance = target ? target.getBoundingClientRect().top : -scrollY;
  return Math.abs(distance) > innerHeight * FAR;
};

let leaving = false;

/** A long way: the bus drives out, the picture changes, the bus comes in (styles/jump.css). */
async function jumpTo(hash: string) {
  if (leaving) return;
  leaving = true;
  const putBack = await leave();
  leaving = false;

  const change = () => {
    location.assign(hash);
    dispatchEvent(new Event(SETTLE));
    putBack();
    arrive();
  };
  if (document.startViewTransition) document.startViewTransition(change);
  else change();
}

/** Takes over the clicks on links that go far inside this page. Returns the clean-up. */
export function watchJumps() {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest?.("a");
    if (!link?.hash || link.target || link.origin !== location.origin) return;
    if (link.pathname !== location.pathname || !isFar(link.hash)) return;
    if (prefersReducedMotion()) return;
    event.preventDefault();
    jumpTo(link.hash);
  };
  addEventListener("click", onClick);
  return () => removeEventListener("click", onClick);
}
