"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { slideInRight, stagger } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ColorThemePicker } from "@/components/shared/color-theme-picker";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-2 md:hidden">
      <ColorThemePicker />
      <ThemeToggle />
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="rounded-full" aria-label="Open menu">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-72 bg-background/90 backdrop-blur-xl">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription className="sr-only">Jump to a section of the page</SheetDescription>
          </SheetHeader>
          {/* Remounts each time the sheet opens, so the links stagger in every time. */}
          <motion.ul variants={stagger(0.06, 0.15)} initial="hidden" animate="show" className="flex flex-col gap-1 px-4">
            {siteConfig.nav.map((item) => (
              <motion.li key={item.id} variants={slideInRight}>
                <SheetClose asChild>
                  <a
                    href={`#${item.id}`}
                    className="block rounded-md px-3 py-3 text-lg font-semibold uppercase tracking-wide text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                  >
                    {item.label}
                  </a>
                </SheetClose>
              </motion.li>
            ))}
          </motion.ul>
          <SheetFooter className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
