"use client";

import { useMemo, useState, useEffect } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useTheme } from "next-themes";

let enginePromise: Promise<void> | null = null;
let engineFailed = false;

export default function ParticleBackground() {
  const { resolvedTheme } = useTheme();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (engineFailed) return;
    if (!enginePromise) {
      enginePromise = initParticlesEngine(async (engine) => {
        await loadSlim(engine);
      }).catch((err) => {
        console.error("[ParticleBackground] engine init failed:", err);
        engineFailed = true;
        enginePromise = null;
      });
    }
    enginePromise?.then(() => setReady(true));
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: false,
      fpsLimit: 60,
      motion: {
        disable: false,
        reduce: {
          value: true,
          factor: 4,
        },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "repulse" as const },
        },
        modes: {
          repulse: { distance: 120, duration: 0.4 },
        },
      },
      particles: {
        color: {
          value: resolvedTheme === "dark" ? "#2dd4bf" : "#1c1917",
        },
        links: {
          color: resolvedTheme === "dark" ? "#a8a29e" : "#78716c",
          distance: 150,
          enable: true,
          opacity: 0.3,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1,
          direction: "none" as const,
          outModes: { default: "bounce" as const },
        },
        number: {
          density: { enable: true },
          value: 60,
        },
        opacity: { value: 0.35 },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 3 } },
      },
    }),
    [resolvedTheme]
  );

  if (!ready) return null;

  return (
    <div aria-hidden="true">
      <Particles
        id="hero-particles"
        options={options}
        className="absolute inset-0 -z-10"
      />
    </div>
  );
}
