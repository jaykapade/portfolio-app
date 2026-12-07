import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import { colorThemeScript, colorThemeVars, DEFAULT_COLOR_THEME } from "@/config/themes";
import { Providers } from "@/components/providers/theme-provider";
import { AnimatedBackground } from "@/components/shared/animated-background";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The default colour theme is rendered here; next-themes (class) and the colour-theme
    // script (style vars + data-color) change <html> before paint, so the markup differs there.
    <html
      lang="en"
      className={dmSans.variable}
      style={colorThemeVars(DEFAULT_COLOR_THEME) as React.CSSProperties}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: colorThemeScript }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla adds cz-shortcut-listen) inject attributes into <body>. */}
      <body suppressHydrationWarning>
        <AnimatedBackground />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
