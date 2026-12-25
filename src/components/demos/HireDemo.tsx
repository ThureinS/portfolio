"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { hireDemo } from "@/data/demos";
import { prefersReducedMotion } from "@/lib/motion";

/** Switch the role to see what each side can do. */
export default function HireDemo() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  const choose = (index: number) => {
    flushSync(() => setActive(index));
    if (prefersReducedMotion()) return;
    list.current?.querySelectorAll("li").forEach((item, i) =>
      item.animate(
        [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        {
          duration: 320,
          delay: i * 70,
          fill: "backwards",
          easing: "ease-out",
        },
      ),
    );
  };

  return (
    <>
      <div className="slots two" role="group" aria-label={hireDemo.groupLabel}>
        {hireDemo.roles.map((role, i) => (
          <button
            key={role.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => choose(i)}
          >
            {role.name}
          </button>
        ))}
      </div>
      <ul className="can" ref={list}>
        {hireDemo.roles[active].can.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </>
  );
}
