"use client";

import { motion, useReducedMotion } from "motion/react";
import BrandMark from "../brand/BrandMark";

export default function Preloader() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      role="status"
      aria-label="Preparing Second Surface"
      exit={{ opacity: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.38,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-0 z-[100] grid place-items-center bg-canvas-bg text-canvas-text"
    >
      <div className="flex flex-col items-center gap-3">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: [0.68, 1, 0.68],
                  scale: [0.985, 1, 0.985],
                }
          }
          transition={{
            duration: 1.8,
            repeat: shouldReduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <BrandMark className="size-11 sm:size-12" />
        </motion.div>

        <span className="text-[11px] font-medium tracking-[0.14em] opacity-55">
          Second Surface
        </span>

        <span className="sr-only">Loading the interactive canvas.</span>
      </div>
    </motion.div>
  );
}
