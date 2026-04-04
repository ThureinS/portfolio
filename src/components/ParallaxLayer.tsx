"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  speed?: number;
  className?: string;
}

export default function ParallaxLayer({
  speed = 0.5,
  className,
}: ParallaxLayerProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 200]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={cn("pointer-events-none absolute", className)}
      aria-hidden="true"
    />
  );
}
