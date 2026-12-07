"use client";

import { motion, useSpring } from "framer-motion";
import { useCursor, type CursorVariant } from "@/hooks/use-cursor";

const ring: Record<CursorVariant, { scale: number; opacity: number }> = {
  default: { scale: 1, opacity: 0.6 },
  hover: { scale: 1.8, opacity: 1 },
  text: { scale: 0.4, opacity: 0 },
  hidden: { scale: 0.4, opacity: 0 },
};

const dot: Record<CursorVariant, { scale: number; opacity: number }> = {
  default: { scale: 1, opacity: 1 },
  hover: { scale: 0.5, opacity: 1 },
  text: { scale: 0, opacity: 0 },
  hidden: { scale: 0, opacity: 0 },
};

const spring = { stiffness: 450, damping: 35, mass: 0.6 };

/** Dot that tracks the pointer exactly, plus a ring that trails it and grows over links. */
export function Cursor() {
  const { enabled, x, y, variant, pressed } = useCursor();
  const ringX = useSpring(x, spring);
  const ringY = useSpring(y, spring);

  if (!enabled) return null;

  const r = ring[variant];

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute left-0 top-0 -ml-4 -mt-4 size-8 rounded-full border-2 border-primary"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: pressed ? r.scale * 0.8 : r.scale,
          opacity: r.opacity,
          backgroundColor:
            variant === "hover"
              ? "color-mix(in oklab, var(--primary) 15%, transparent)"
              : "color-mix(in oklab, var(--primary) 0%, transparent)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
      <motion.div
        className="absolute left-0 top-0 -ml-1 -mt-1 size-2 rounded-full bg-primary"
        style={{ x, y }}
        animate={dot[variant]}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
