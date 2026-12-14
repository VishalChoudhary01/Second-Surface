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
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

  return (
    <motion.a
      href={item.href}
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      variants={{
        rest: { y: 0, transition },
        hover: { y: shouldReduceMotion ? 0 : -1, transition },
      }}
      className="relative inline-flex w-fit items-center py-navigation-link-y text-navigation font-medium tracking-[0.01em] text-current/65 transition-colors duration-200 hover:text-current focus-visible:text-current focus-visible:outline-none motion-reduce:transition-none"
    >
      <span>{item.label}</span>
      <motion.span
        aria-hidden="true"
        data-palm="solid"
        variants={{
          rest: { scaleX: 0, opacity: 0, transition },
          hover: { scaleX: 1, opacity: 0.7, transition },
        }}
        className="absolute bottom-[2px] left-0 h-1 w-full origin-left bg-current will-change-transform"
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
    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] };

  return (
    <header className="relative z-50 w-full text-current">
      <div className="mx-auto flex h-header max-w-7xl items-center justify-between px-page-x">
        <BrandLockup />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-navigation lg:flex lg:gap-navigation-wide"
        >
          {navigationItems.map((item) => (
            <NavigationLink
              key={item.href}
              item={item}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </nav>

        <button
          type="button"
          data-palm="solid"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex size-10 items-center justify-center text-current transition-opacity duration-200 hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current/50 focus-visible:ring-offset-4 lg:hidden motion-reduce:transition-none"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isMenuOpen ? "close" : "menu"}
              initial={shouldReduceMotion ? false : { opacity: 0, rotate: -12, scale: 0.9 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, rotate: 12, scale: 0.9 }}
              transition={menuTransition}
              className="flex items-center justify-center"
            >
              {isMenuOpen ? <RiCloseFill size={23} /> : <RiMenu3Fill size={22} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isMenuOpen && (
          <motion.div
            id="mobile-primary-navigation"
            key="mobile-primary-navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.985 }}
            transition={menuTransition}
            className="absolute right-5 top-full z-[60] w-60 max-w-[calc(100vw-2.5rem)] origin-top-right rounded-overlay border border-border-subtle bg-canvas-bg px-menu-x py-menu-y text-canvas-text shadow-menu sm:right-8 lg:hidden"
          >
            <nav
              aria-label="Mobile primary navigation"
              className="flex flex-col items-start gap-1"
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
