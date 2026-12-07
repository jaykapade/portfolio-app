"use client";

import { useEffect, useState } from "react";
import { useMotionValue } from "framer-motion";

export type CursorVariant = "default" | "hover" | "text" | "hidden";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const INTERACTIVE = 'a, button, [role="button"], label, select, summary, [data-cursor="hover"]';
const TEXT = 'input, textarea, [contenteditable="true"]';

/**
 * Drives the dot + ring cursor.
 * - Only enabled for a fine, hovering pointer without reduced motion, and re-evaluates
 *   when either media query changes (window resize, device switch, OS setting).
 * - Adds `has-custom-cursor` to <html> only while the follower is visible, so the native
 *   cursor is never hidden when the follower is not running or not being updated.
 * - Position lives in motion values, so mouse movement never re-renders React.
 */
export function useCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("hidden");
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia(FINE_POINTER);
    const reduced = window.matchMedia(REDUCED_MOTION);
    const update = () => setEnabled(fine.matches && !reduced.matches);

    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const variantFor = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return "default";
      if (target.closest(TEXT)) return "text";
      if (target.closest(INTERACTIVE)) return "hover";
      return "default";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      // Covers the first move and re-entry after the pointer left the window.
      setVariant((v) => (v === "hidden" ? variantFor(e.target) : v));
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setVariant(variantFor(e.target));
    };
    const onLeave = () => setVariant("hidden");
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      setVariant("hidden");
      setPressed(false);
    };
  }, [enabled, x, y]);

  // Hide the native cursor only while the follower is actually on screen. When the page
  // stops receiving pointer events (DevTools element picker, window blur, pointer left),
  // variant becomes "hidden" and the native cursor comes back.
  const visible = enabled && variant !== "hidden";
  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    return () => root.classList.remove("has-custom-cursor");
  }, [visible]);

  return { enabled, x, y, variant, pressed };
}
