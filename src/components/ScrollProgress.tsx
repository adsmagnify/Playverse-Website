"use client";

import { useSyncExternalStore } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** Shown on every device (phones included) unless reduced motion is on. */
export function ScrollProgress() {
  const enabled = useSyncExternalStore(
    subscribe,
    () => !window.matchMedia(REDUCED).matches,
    () => false
  );
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  if (!enabled) return null;

  return (
    <motion.div
      className="fixed left-0 top-0 z-[70] h-[3px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #00f0ff, #ff2bd6, #b8ff00)",
      }}
    />
  );
}
