"use client";

import { useTransform, useScroll, MotionValue } from "framer-motion";
import { useRef } from "react";

export function useParallax(
  speed: number = 0.5
): { ref: React.RefObject<HTMLDivElement | null>; y: MotionValue<number> } {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * 200, speed * -200]);

  return { ref, y };
}
