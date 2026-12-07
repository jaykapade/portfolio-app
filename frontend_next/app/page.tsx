import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SiteFooter } from "@/components/layout/site-footer";
import { SocialLinks } from "@/components/layout/social-links";
import { Cursor } from "@/components/shared/cursor";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Testimonials } from "@/components/sections/testimonials";
import { Works } from "@/components/sections/works";

export default function Home() {
  return (
    <>
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <SocialLinks />
      <main>
        <Hero />
        <About />
        <Works />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
