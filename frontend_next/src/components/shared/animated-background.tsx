import { cn } from "@/lib/utils";
import { Starfield } from "@/components/shared/starfield";

const blobs = [
  "left-[-10%] top-[-10%] size-[38rem] bg-(--blob-1) animate-blob-1",
  "right-[-15%] top-[20%] size-[34rem] bg-(--blob-2) animate-blob-2",
  "bottom-[-15%] left-[20%] size-[40rem] bg-(--blob-3) animate-blob-3",
];

/**
 * Fixed, decorative page background: slow-drifting aurora blobs, a faint dot grid and a starfield.
 * CSS-only (transform animations on the compositor), colours follow the theme tokens,
 * and animations stop under prefers-reduced-motion.
 */
export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {blobs.map((cls) => (
        <div
          key={cls}
          className={cn(
            "absolute rounded-full opacity-(--blob-opacity) blur-3xl will-change-transform motion-reduce:animate-none",
            cls,
          )}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(var(--grid-dot)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_80%_60%_at_50%_40%,black,transparent)]" />
      {/*
        Stars are a night-sky effect: dark theme only. While hidden (display:none) the
        starfield's IntersectionObserver pauses its animation loop, so light mode costs nothing.
      */}
      <Starfield className="absolute inset-0 hidden dark:block" />
    </div>
  );
}
