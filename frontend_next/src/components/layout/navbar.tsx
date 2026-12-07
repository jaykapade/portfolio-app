"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/use-active-section";
import { ColorThemePicker } from "@/components/shared/color-theme-picker";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import logo from "@/assets/logo.gif";

const sectionIds = siteConfig.nav.map((item) => item.id);

export function Navbar() {
  const active = useActiveSection(sectionIds);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease }}
      className="fixed inset-x-0 top-0 z-40 border-b border-white/20 bg-glass backdrop-blur-md dark:border-white/10"
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <a href="#home" aria-label={`${siteConfig.name} — home`}>
          <Image src={logo} alt="" unoptimized preload className="h-12 w-auto" />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {siteConfig.nav.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm font-medium uppercase tracking-wide transition-colors hover:text-primary",
                    isActive ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
          <li className="ml-2 flex items-center gap-2">
            <ColorThemePicker />
            <ThemeToggle />
          </li>
        </ul>

        <MobileNav />
      </nav>
    </motion.header>
  );
}
