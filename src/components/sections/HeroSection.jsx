"use client";

import { motion, useReducedMotion } from "motion/react";
import { solidButtonClass } from "../../data/landing";

const somethingContainer = {
  hidden: { y: 0 },
  visible: {
    y: [0, 3, 0],
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.055,
      y: {
        delay: 0.95,
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
};

const somethingCharacter = {
  hidden: (index) => ({
    opacity: 0,
    x: index % 2 === 0 ? -16 : 16,
    y: index % 3 === 0 ? -20 : 18,
    z: -100 - (index % 3) * 45,
    rotateX: index % 2 === 0 ? -55 : 55,
    rotateZ: index % 2 === 0 ? -8 : 8,
    scale: 0.72,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    z: 0,
    rotateX: 0,
    rotateZ: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 380,
      damping: 25,
      mass: 0.7,
    },
  },
};

const headlineCopy = {
  hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.3,
      duration: 0.68,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const closerInitial = {
  opacity: 0,
  z: -1800,
  scale: 1,
  rotateX: 14,
  rotateY: -8,
  filter: "blur(14px)",
};

const closerAnimate = {
  opacity: [0.08, 1, 1],
  z: [-1800, 18, 0],
  scale: [1, 1.015, 1],
  rotateX: [14, -1, 0],
  rotateY: [-8, 1, 0],
  filter: ["blur(14px)", "blur(0px)", "blur(0px)"],
};

const closerTransition = {
  delay: 0.28,
  duration: 3.6,
  times: [0, 0.94, 1],
  ease: ["linear", [0.22, 1, 0.36, 1]],
};

const supportingCopy = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 0.65,
    y: 0,
    transition: {
      delay: 1.12,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const actionReveal = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 1.3,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HeroSection({ introComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const heroState = introComplete ? "visible" : "hidden";

  return (
    <section className="mx-auto flex min-h-[58svh] w-full flex-col justify-center py-12 sm:min-h-[68svh] sm:py-20 md:min-h-[76svh] md:py-28">
      {/* Primary headline */}
      <h1
        className="max-w-[13ch] text-[clamp(2.8rem,9.3vw,7.5rem)] font-light leading-[0.98] tracking-[-0.065em] sm:text-[clamp(3.5rem,8vw,7.5rem)]"
        style={{
          perspective: "900px",
          transformStyle: "preserve-3d",
        }}
      >
        <motion.span
          variants={somethingContainer}
          initial="hidden"
          animate={heroState}
          className="inline-block"
          style={{ transformStyle: "preserve-3d" }}
          aria-label="Something"
        >
          {"Something".split("").map((character, index) => (
            <motion.span
              key={character + index}
              custom={index}
              variants={somethingCharacter}
              aria-hidden="true"
              className="inline-block"
              style={{
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
            >
              {character}
            </motion.span>
          ))}
        </motion.span>
        {" "}
        <motion.span
          variants={headlineCopy}
          initial="hidden"
          animate={heroState}
          className="inline-block"
        >
          behind the canvas.
        </motion.span>
      </h1>

      {/* Secondary headline follows the first line */}
      <motion.h2
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14, filter: "blur(7px)" }}
        animate={
          introComplete
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : shouldReduceMotion
              ? { opacity: 0, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 14, filter: "blur(7px)" }
        }
        transition={{
          duration: shouldReduceMotion ? 0 : 0.7,
          delay: shouldReduceMotion ? 0 : 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-5 max-w-[24ch] text-[clamp(1.65rem,6.3vw,3.25rem)] font-light leading-[1.12] tracking-[-0.045em] sm:mt-9 sm:text-[clamp(1.8rem,4vw,3.25rem)]"
        style={{
          perspective: "900px",
          transformStyle: "preserve-3d",
        }}
      >
        Come{" "}
        <motion.span
          initial={shouldReduceMotion ? false : closerInitial}
          animate={
            introComplete
              ? shouldReduceMotion
                ? { opacity: 1, z: 0, rotateX: 0, rotateY: 0, filter: "blur(0px)" }
                : closerAnimate
              : closerInitial
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : closerTransition
          }
          className="inline-block font-medium"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "center center",
            backfaceVisibility: "hidden",
          }}
        >
          closer
        </motion.span>{" "}
        to the canvas.
      </motion.h2>

      {/* Supporting copy */}
      <motion.p
        variants={supportingCopy}
        initial="hidden"
        animate={heroState}
        className="mt-4 max-w-md text-[14px] leading-7 sm:mt-6 sm:text-[15px] sm:leading-[1.85]"
      >
        A surface that responds to your movement. Discover what
        happens when you press back.
      </motion.p>

      {/* Actions */}
      <motion.div
        variants={actionReveal}
        initial="hidden"
        animate={heroState}
        className="mt-6 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4"
      >
        <a
          href="#visit"
          data-palm="solid"
          className={solidButtonClass}
        >
          Plan a visit
        </a>
      </motion.div>
    </section>
  );
}
