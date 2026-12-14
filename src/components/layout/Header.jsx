
"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RiCloseFill, RiMenu3Fill } from "react-icons/ri";
import BrandLockup from "../brand/BrandLockup";

const navigationItems = [
  { label: "Method", href: "#method" },
  { label: "Interaction", href: "#interaction" },
  { label: "Details", href: "#details" },
];

function NavigationLink({ item, onClick, shouldReduceMotion }) {
  const transition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      };

  return (
    <motion.a
      href={item.href}
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      variants={{
        rest: {
          y: 0,
          transition,
        },
        hover: {
          y: shouldReduceMotion ? 0 : -1,
          transition,
        },
      }}
      className="relative inline-flex items-center py-2 text-[13px] font-medium tracking-[0.01em] text-current/65 transition-colors duration-200 hover:text-current focus-visible:text-current focus-visible:outline-none motion-reduce:transition-none"
    >
      <span>{item.label}</span>

      {/* Minimal underline reveal */}
      <motion.span
        aria-hidden="true"
         data-palm="solid"
        variants={{
          rest: {
            scaleX: 0,
            opacity: 0,
            transition,
          },
          hover: {
            scaleX: 1,
            opacity: 0.7,
            transition,
          },
        }}
        className="absolute bottom-[2px] left-0 h-1 w-full origin-left bg-white will-change-transform"
      />
    </motion.a>
  );
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const closeMenu = () => setIsMenuOpen(false);

  const menuTransition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 0.24,
        ease: [0.22, 1, 0.36, 1],
      };

  return (
    <header className="relative z-50 w-full text-current">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:h-[80px] sm:px-8">
        <BrandLockup />

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {navigationItems.map((item) => (
            <NavigationLink
              key={item.href}
              item={item}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          data-palm="solid"
          aria-label={
            isMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex size-9 items-center justify-center text-current transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current/50 focus-visible:ring-offset-4 md:hidden motion-reduce:transition-none"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isMenuOpen ? "close" : "menu"}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, rotate: -12, scale: 0.9 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, rotate: 12, scale: 0.9 }
              }
              transition={menuTransition}
              className="flex items-center justify-center"
            >
              {isMenuOpen ? (
                <RiCloseFill size={23} />
              ) : (
                <RiMenu3Fill size={22} />
              )}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile navigation — transparent, text-only */}
      <AnimatePresence initial={false}>
        {isMenuOpen && (
          <motion.div
            id="mobile-primary-navigation"
            key="mobile-primary-navigation"
            initial={
              shouldReduceMotion
                ? false
                : { height: 0, opacity: 0 }
            }
            animate={{ height: "auto", opacity: 1 }}
            exit={
              shouldReduceMotion
                ? undefined
                : { height: 0, opacity: 0 }
            }
            transition={menuTransition}
            className="mx-auto max-w-7xl overflow-hidden px-5 pb-5 sm:px-8 md:hidden"
          >
            <nav
              aria-label="Mobile primary navigation"
              className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-2"
            >
              {navigationItems.map((item) => (
                <NavigationLink
                  key={item.href}
                  item={item}
                  onClick={closeMenu}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
