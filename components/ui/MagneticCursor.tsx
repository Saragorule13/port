"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const easeOut = [0.76, 0, 0.24, 1] as const;

export default function MagneticCursor() {
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const activeRef = useRef(false);

  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const sx = useSpring(cx, { damping: 25, stiffness: 200 });
  const sy = useSpring(cy, { damping: 25, stiffness: 200 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      cx.set(e.clientX);
      cy.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onMouseOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(
        "[data-cursor]"
      );
      if (el && !activeRef.current) {
        activeRef.current = true;
        setActive(true);
        setLabel(el.dataset.cursorText ?? "");
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (related && related.closest("[data-cursor]")) {
        return;
      }
      if (activeRef.current) {
        activeRef.current = false;
        setActive(false);
        setLabel("");
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        initial={{ width: 20, height: 20, borderWidth: 1, opacity: 0.3 }}
        animate={{
          width: active ? 64 : 20,
          height: active ? 64 : 20,
          borderWidth: active ? 1.5 : 1,
          opacity: active ? 1 : 0.3,
        }}
        transition={{ duration: 0.3, ease: easeOut }}
        className="flex items-center justify-center rounded-full border-black"
        style={{
          borderStyle: "solid",
          translate: "-50% -50%",
        }}
      >
        {active && label && (
          <motion.span
            initial={{ opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-[10px] font-bold uppercase tracking-[0.15em] text-black whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
