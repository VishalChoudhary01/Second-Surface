
"use client";

import { motion } from "motion/react";
import {
  outlineButtonClass,
  solidButtonClass,
} from "../../data/landing";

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
  duration: 3.6,
  times: [0, 0.94, 1],
  ease: ["linear", [0.22, 1, 0.36, 1]],
};

export default function HeroSection() {
  return (
    <section className="mx-auto flex min-h-[72svh] w-full max-w-7xl flex-col justify-center px-5 py-20 sm:px-8 sm:py-24 md:min-h-[76svh] md:py-28">

      {/* Primary headline */}
      <h1
        className="max-w-[13ch] text-[clamp(3.5rem,8vw,7.5rem)] font-light leading-[0.96] tracking-[-0.065em]"
        style={{
          perspective: "900px",
          transformStyle: "preserve-3d",
        }}
      >
        <motion.span
          variants={somethingContainer}
          initial="hidden"
          animate="visible"
          className="inline-block"
          style={{ transformStyle: "preserve-3d" }}
          aria-label="Something"
        >
          {"Something".split("").map((character, index) => (
            <motion.span
              key={`${character}-${index}`}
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
        {" "}behind the canvas.
      </h1>

      {/* Secondary animated headline */}
      <h2
        className="mt-7 max-w-[24ch] text-[clamp(1.8rem,4vw,3.25rem)] font-light leading-[1.12] tracking-[-0.045em] sm:mt-9"
        style={{
          perspective: "900px",
          transformStyle: "preserve-3d",
        }}
      >
        Come{" "}
        <motion.span
          initial={closerInitial}
          animate={closerAnimate}
          transition={closerTransition}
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
      </h2>

      {/* Supporting copy */}
      <p className="mt-5 max-w-md text-[14px] leading-[1.85] opacity-65 sm:mt-6 sm:text-[15px]">
        A surface that responds to your movement. Discover what
        happens when you press back.
      </p>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
        <a
          href="#visit"
          data-palm="solid"
          className={solidButtonClass}
        >
          Plan a visit
        </a>

      </div>
    </section>
  );
}
