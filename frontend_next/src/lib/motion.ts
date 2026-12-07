import type { Transition, Variants } from "framer-motion";

/**
 * Shared animation presets so every section moves the same way.
 * Use `inView` on a container with `stagger()`, and an item variant on its children.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user"> in Providers.
 */
export const ease = [0.22, 1, 0.36, 1] as const;

const base: Transition = { duration: 0.6, ease };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: base },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: base },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 22 } },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: base },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: base },
};

/** Card entering/leaving a filtered grid. */
export const cardPop: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: base },
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Spread on a container to play its variants once when scrolled into view. */
export const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.15 },
} as const;

/** Lift used by interactive cards. */
export const hoverLift = { y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } } as const;
