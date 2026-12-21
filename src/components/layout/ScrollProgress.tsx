"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[90] h-[2px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, var(--hero-amber), var(--hero-ember))",
        boxShadow: "0 0 14px rgba(255, 138, 61, 0.55)",
      }}
    />
  );
}
