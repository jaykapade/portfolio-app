import { flushSync } from "react-dom";

/**
 * Runs `update` inside a View Transition that reveals the new state as a circle
 * growing from the centre of `origin`. Falls back to a plain update when the API is
 * missing, there is no origin, or the user prefers reduced motion.
 * Needs the `::view-transition-*(root)` rules in app/globals.css.
 */
export function revealFrom(origin: HTMLElement | null, update: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced || !origin) {
    update();
    return;
  }

  const { left, top, width, height } = origin.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  // flushSync so React commits inside the callback and the "new" snapshot is up to date.
  const transition = document.startViewTransition(() => flushSync(update));

  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 550, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}
