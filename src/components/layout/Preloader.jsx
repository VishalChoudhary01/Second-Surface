"use client";

import { motion, useReducedMotion } from "motion/react";
import BrandMark from "../brand/BrandMark";

export default function Preloader() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      role="status"
      aria-label="Preparing Second Surface"
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.01 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.015 }
      }
      transition={{
        duration: shouldReduceMotion ? 0 : 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-0 z-[100] grid place-items-center bg-canvas-bg text-canvas-text"
    >
      <div className="flex flex-col items-center gap-loader-gap">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 7, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: [0.78, 1, 0.78],
                      scale: [0.97, 1.025, 0.97],
                    }
              }
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <BrandMark className="size-loader-mark" />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.span
          initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 0.58, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.42,
            delay: shouldReduceMotion ? 0 : 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-[11px] font-medium tracking-[0.14em]"
        >
          Second Surface
        </motion.span>

        <div
          aria-hidden="true"
          className="mt-loader-progress-top h-px w-loader-progress-width overflow-hidden bg-current/10"
        >
          <motion.span
            initial={shouldReduceMotion ? false : { x: "-120%" }}
            animate={shouldReduceMotion ? { x: 0 } : { x: ["-120%", "280%"] }}
            transition={{
              duration: 1.45,
              repeat: shouldReduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="block h-full w-[38%] bg-current/55"
          />
        </div>

        <span className="sr-only">Loading the interactive canvas.</span>
      </div>
    </motion.div>
  );
}
