"use client";

import { useRef } from "react";
import { Palette } from "lucide-react";
import { colorThemes, isColorThemeId } from "@/config/themes";
import { revealFrom } from "@/lib/view-transition";
import { useColorTheme } from "@/components/providers/color-theme-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** Palette dropdown next to the light/dark toggle. Switching uses the same circular reveal. */
export function ColorThemePicker() {
  const { colorTheme, setColorTheme } = useColorTheme();
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button ref={ref} variant="outline" size="icon" className="rounded-full" aria-label="Choose colour theme">
          <Palette className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel className="text-xs uppercase tracking-wider text-muted-foreground">
          Colour theme
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={colorTheme}
          onValueChange={(value) => {
            if (isColorThemeId(value) && value !== colorTheme) {
              revealFrom(ref.current, () => setColorTheme(value));
            }
          }}
        >
          {colorThemes.map((t) => (
            <DropdownMenuRadioItem key={t.id} value={t.id}>
              {/* Swatch: a mid-lightness sample of the theme's primary hue. */}
              <span
                aria-hidden
                className="size-4 rounded-full ring-1 ring-black/10 dark:ring-white/15"
                style={{ backgroundColor: `oklch(0.58 ${0.18 * t.chroma} ${t.hue})` }}
              />
              {t.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
