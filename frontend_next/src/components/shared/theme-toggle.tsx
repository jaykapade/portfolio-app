"use client";

import { useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { revealFrom } from "@/lib/view-transition";
import { Button } from "@/components/ui/button";

/**
 * Light/dark switch with a circular reveal from the button.
 * Icons swap via the `.dark` class, so server and client markup match (no hydration mismatch).
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const ref = useRef<HTMLButtonElement>(null);

  function toggle() {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    revealFrom(ref.current, () => {
      // next-themes applies the class in an effect; apply it here so the "new" snapshot is right.
      const root = document.documentElement;
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
      setTheme(next);
    });
  }

  return (
    <Button ref={ref} variant="outline" size="icon" className="rounded-full" onClick={toggle}>
      <Sun className="size-4 rotate-0 scale-100 transition-transform duration-500 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute size-4 rotate-90 scale-0 transition-transform duration-500 dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
