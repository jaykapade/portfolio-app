"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ease, slideInLeft, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";
import profile from "@/assets/profile.png";

const rolesList = {
  hidden: { opacity: 0, x: -40 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease,
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const role = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease } },
};

const ROLE_INTERVAL = 2200;

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh w-full items-center overflow-hidden px-4 pb-20 pt-20 sm:px-8 sm:pt-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 lg:flex-row lg:justify-between">
        <motion.div
          variants={stagger(0.15, 0.2)}
          initial="hidden"
          animate="show"
          className="flex w-full flex-col items-center gap-4 sm:gap-6 lg:w-auto lg:items-end"
        >
          <motion.div
            variants={slideInLeft}
            className="flex items-center gap-4 rounded-xl border bg-card/80 px-5 py-3 shadow-lg backdrop-blur-md sm:gap-5 sm:px-8 sm:py-4"
          >
            <span
              className="inline-block origin-[70%_70%] animate-wave select-none text-3xl sm:text-4xl motion-reduce:animate-none"
              aria-hidden
            >
              👋
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Hello, I am</p>
              <h1 className="animate-shimmer bg-[linear-gradient(90deg,var(--foreground)_0%,var(--primary)_40%,var(--foreground)_60%,var(--foreground)_100%)] bg-size-[200%_auto] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent motion-reduce:animate-none sm:text-4xl">
                {siteConfig.name}
              </h1>
            </div>
          </motion.div>

          <Roles />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 14,
            delay: 0.3,
          }}
          className="relative order-first flex flex-1 justify-center lg:order-none"
        >
          {/* Portrait with a slowly rotating ring of text around it. */}
          <div className="relative m-7 animate-float rounded-full motion-reduce:animate-none sm:m-10">
            <RotatingText
              text={`${siteConfig.roles.map((r) => r.label).join(" • ")} • `}
              className="absolute -inset-7 sm:-inset-10"
            />
            <div className="relative overflow-hidden rounded-full border bg-background shadow-xl">
              <Image
                src={profile}
                alt={`Portrait of ${siteConfig.name}`}
                preload
                className="size-52 rounded-full object-contain min-[400px]:size-60 sm:size-72 lg:size-100"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.2 },
          y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full p-2 text-muted-foreground transition-colors hover:text-primary"
      >
        <ChevronDown className="size-6" />
      </motion.a>
    </section>
  );
}

/** Text laid out on a circle (SVG textPath) that spins slowly. Decorative; the roles are listed in the card. */
function RotatingText({ text, className }: { text: string; className?: string }) {
  // Circle of radius 90 in a 200×200 box; textLength stretches the text to fill it exactly.
  const r = 90;
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      className={cn(
        "pointer-events-none animate-[spin_30s_linear_infinite] select-none overflow-visible motion-reduce:animate-none",
        className,
      )}
    >
      <defs>
        <path
          id="hero-text-circle"
          d={`M 100,100 m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`}
        />
      </defs>
      <text className="fill-muted-foreground text-[7px] font-semibold uppercase tracking-[0.2em]">
        <textPath
          href="#hero-text-circle"
          textLength={2 * Math.PI * r - 2}
          lengthAdjust="spacing"
        >
          {text}
        </textPath>
      </text>
    </svg>
  );
}

/** Roles card: a highlight pill steps through the roles, the active emoji gives a little wiggle. */
function Roles() {
  const [active, setActive] = useState(0);
  const count = siteConfig.roles.length;

  useEffect(() => {
    const id = setInterval(
      () => setActive((i) => (i + 1) % count),
      ROLE_INTERVAL,
    );
    return () => clearInterval(id);
  }, [count]);

  return (
    <motion.ul
      variants={rolesList}
      className="flex flex-col gap-1 rounded-xl border bg-card/80 items-center px-3 py-3 text-center text-xs font-semibold uppercase leading-relaxed text-muted-foreground shadow-lg backdrop-blur-md sm:px-5 sm:py-4 sm:text-sm lg:items-end lg:text-right"
    >
      {siteConfig.roles.map((r, i) => {
        const isActive = i === active;
        return (
          <motion.li
            key={r.label}
            variants={role}
            className="relative rounded-md px-3 py-0.5"
          >
            {isActive && (
              <motion.span
                layoutId="hero-role-highlight"
                aria-hidden
                className="absolute inset-0 rounded-md bg-primary/10 ring-1 ring-primary/20"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span
              className={cn(
                "relative transition-colors duration-300",
                isActive && "text-primary",
              )}
            >
              {r.label}
            </span>{" "}
            <motion.span
              aria-hidden
              className="relative inline-block"
              animate={
                isActive
                  ? { rotate: [0, -14, 12, -8, 0], scale: [1, 1.25, 1] }
                  : { rotate: 0, scale: 1 }
              }
              transition={{ duration: 0.6 }}
            >
              {r.emoji}
            </motion.span>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
