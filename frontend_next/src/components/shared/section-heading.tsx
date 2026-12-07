"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Section title with an animated colour sweep.
 * Wrap highlighted words in <span> to give them the stronger primary → pink gradient.
 * Must sit inside a variants container (e.g. <Section>) to fade in.
 */
export function SectionHeading({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <motion.h2
      variants={fadeUp}
      className={cn(
        "text-center text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl",
        // Whole heading: foreground with a primary-tinted light sweeping across.
        "animate-shimmer bg-[linear-gradient(90deg,var(--foreground)_0%,var(--foreground)_35%,var(--primary)_50%,var(--foreground)_65%,var(--foreground)_100%)] bg-size-[200%_auto] bg-clip-text text-transparent",
        // Highlighted words: continuous primary → pink → primary flow.
        "[&_span]:animate-shimmer [&_span]:bg-[linear-gradient(90deg,var(--primary),var(--accent-2),var(--primary))] [&_span]:bg-size-[200%_auto] [&_span]:bg-clip-text [&_span]:text-transparent",
        "motion-reduce:animate-none motion-reduce:[&_span]:animate-none",
        className,
      )}
    >
      {children}
    </motion.h2>
  );
}
