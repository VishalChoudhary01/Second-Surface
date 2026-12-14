"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useLenis } from "lenis/react";

const THUMB_HEIGHT = 36; // Mirrors --scrollbar-thumb-height for drag calculations.

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function CustomScrollbar() {
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef(null);
  const thumbRef = useRef(null);
  const dragRef = useRef(null);

  const progress = useMotionValue(0);
  const animatedProgress = useSpring(progress, {
    stiffness: shouldReduceMotion ? 1000 : 260,
    damping: 34,
    mass: 0.28,
  });
  const [travel, setTravel] = useState(0);
  const [accessibleProgress, setAccessibleProgress] = useState(0);
  const [hasScroll, setHasScroll] = useState(false);

  const thumbY = useTransform(animatedProgress, (value) => value * travel);

  useEffect(() => {
    if (!lenis) return undefined;

    const updateProgress = (instance) => {
      const nextProgress = instance.limit > 0
        ? clamp(instance.scroll / instance.limit, 0, 1)
        : 0;

      progress.set(nextProgress);
      setAccessibleProgress(Math.round(nextProgress * 100));
      setHasScroll(instance.limit > 1);
    };

    lenis.on("scroll", updateProgress);
    updateProgress(lenis);

    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
      updateProgress(lenis);
    });

    resizeObserver.observe(document.documentElement);
    const handleResize = () => {
      lenis.resize();
      updateProgress(lenis);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      lenis.off("scroll", updateProgress);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [lenis, progress]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const measure = () => {
      setTravel(Math.max(track.clientHeight - THUMB_HEIGHT, 0));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const scrollToPointer = (clientY, offset = THUMB_HEIGHT / 2) => {
    if (!lenis || !trackRef.current || lenis.limit <= 0) return;

    const bounds = trackRef.current.getBoundingClientRect();
    const maxTravel = Math.max(bounds.height - THUMB_HEIGHT, 1);
    const nextProgress = clamp(
      (clientY - bounds.top - offset) / maxTravel,
      0,
      1,
    );

    lenis.scrollTo(nextProgress * lenis.limit, { immediate: true });
  };

  const handlePointerDown = (event) => {
    if (!lenis || lenis.limit <= 0) return;

    event.preventDefault();

    const isThumb = thumbRef.current?.contains(event.target);
    const thumbBounds = thumbRef.current?.getBoundingClientRect();
    const offset = isThumb && thumbBounds
      ? event.clientY - thumbBounds.top
      : THUMB_HEIGHT / 2;

    dragRef.current = { pointerId: event.pointerId, offset };
    event.currentTarget.setPointerCapture(event.pointerId);

    if (!isThumb) scrollToPointer(event.clientY, offset);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    event.preventDefault();
    scrollToPointer(event.clientY, drag.offset);
  };

  const handlePointerUp = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;

    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event) => {
    if (!lenis || lenis.limit <= 0) return;

    let nextProgress = progress.get();
    const step = event.shiftKey ? 0.12 : 0.04;

    switch (event.key) {
      case "ArrowDown":
      case "PageDown":
        nextProgress += step;
        break;
      case "ArrowUp":
      case "PageUp":
        nextProgress -= step;
        break;
      case "Home":
        nextProgress = 0;
        break;
      case "End":
        nextProgress = 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    lenis.scrollTo(clamp(nextProgress, 0, 1) * lenis.limit, {
      immediate: shouldReduceMotion,
      duration: shouldReduceMotion ? 0 : 0.45,
    });
  };

  return (
    <motion.div
      ref={trackRef}
      role="scrollbar"
      aria-label="Page scroll"
      aria-controls="top"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={accessibleProgress}
      aria-valuetext={accessibleProgress + "% scrolled"}
      tabIndex={hasScroll ? 0 : -1}
      initial={false}
      animate={{ opacity: hasScroll ? 0.76 : 0 }}
      whileHover={{ opacity: hasScroll ? 1 : 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="fixed right-0 top-1/2 z-[80] flex h-scrollbar-track min-h-scrollbar-track w-scrollbar-hit-area -translate-y-1/2 touch-none select-none items-start justify-center text-canvas-text outline-none focus-visible:opacity-100 sm:right-1 sm:w-8"
      style={{ pointerEvents: hasScroll ? "auto" : "none" }}
    >
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 rounded-full bg-scroll-track"
      />

      <motion.span
        ref={thumbRef}
        aria-hidden="true"
        style={{ y: thumbY }}
        whileHover={shouldReduceMotion ? undefined : {
          scaleX: 1.8,
          scaleY: 1.12,
          backgroundColor: "#ffffff",
        }}
        whileFocus={shouldReduceMotion ? undefined : {
          scaleX: 1.8,
          scaleY: 1.12,
          backgroundColor: "#ffffff",
        }}
        transition={shouldReduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 520, damping: 27, mass: 0.35 }}
        className="absolute left-1/2 top-0 h-9 w-[3px] -translate-x-1/2 rounded-full bg-scroll-thumb"
      />
    </motion.div>
  );
}
