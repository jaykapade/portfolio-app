import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/shared/reveal";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background/70 backdrop-blur-md">
      <Reveal
        standalone
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-8 py-8 text-xs font-medium uppercase tracking-wider text-muted-foreground md:flex-row"
      >
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <p>Made with ❤️ in India</p>
      </Reveal>
    </footer>
  );
}
