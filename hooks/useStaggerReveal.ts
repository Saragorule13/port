"use client";

import { useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

export function useStaggerReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const inView = useInView(ref, { once: true, amount: threshold });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView, controls]);

  return { ref, controls, inView };
}
