"use client";

import { useRef } from "react";
import { backToTop } from "@/data/siteConfig";
import { prefersReducedMotion } from "@/lib/motion";

/** The ground under the street. The parked bus reverses out of the picture, then the page starts again. */
export default function BackToTop() {
  const state = useRef<"parked" | "reversing" | "gone">("parked");

  const reverse = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (state.current === "gone") return; // let the browser follow the link
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;

    const link = event.currentTarget;
    const bus = document.querySelector<SVGGElement>("#parked-bus");
    const unit = bus?.getScreenCTM()?.a;
    if (!bus || !unit || prefersReducedMotion()) return;

    event.preventDefault();
    if (state.current === "reversing") return;
    state.current = "reversing";

    const timing = { duration: 900, easing: "ease-in", fill: "forwards" } as const;
    const way = bus.getBoundingClientRect().right / unit;
    const drive = bus.animate({ translate: ["0 0", `${-way}px 0`] }, timing);
    const wheels = [...bus.querySelectorAll(".wheel > *")].map((part) =>
      part.animate({ rotate: ["0deg", "-720deg"] }, timing),
    );

    drive.onfinish = () => {
      state.current = "gone";
      link.click();
      state.current = "parked";
      for (const animation of [drive, ...wheels]) animation.cancel();
    };
  };

  return (
    <a className="to-top" href="#top" onClick={reverse}>
      {backToTop} <span aria-hidden="true">↑</span>
    </a>
  );
}
