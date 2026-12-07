"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp } from "@/lib/motion";

/**
 * Child of a variants container (e.g. <Section>) that animates into place.
 * Pass `standalone` to trigger on its own when scrolled into view instead.
 */
export function Reveal({
  className,
  variants = fadeUp,
  standalone = false,
  children,
}: {
  className?: string;
  variants?: Variants;
  standalone?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={variants}
      className={className}
      {...(standalone && {
        initial: "hidden",
        whileInView: "show",
        viewport: { once: true, amount: 0.15 },
      })}
    >
      {children}
    </motion.div>
  );
}
