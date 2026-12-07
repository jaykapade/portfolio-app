"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Eye } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { siteConfig } from "@/config/site";
import { urlFor } from "@/lib/sanity";
import { cardPop, fadeUp, hoverLift, inView, stagger } from "@/lib/motion";
import type { Work } from "@/lib/types";
import { useSanityQuery } from "@/hooks/use-sanity-query";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

// Newest projects first, by when they were created in Sanity (not last edited).
const QUERY = '*[_type == "works"] | order(_createdAt desc)';
const grid = "mt-10 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

type Filter = (typeof siteConfig.workFilters)[number];

export function Works() {
  const { data: works, loading } = useSanityQuery<Work[]>(QUERY);
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? works ?? [] : (works ?? []).filter((w) => w.tags?.includes(filter))),
    [works, filter],
  );

  return (
    <Section id="work">
      <SectionHeading>
        My Creative <span>Portfolio</span> Section
      </SectionHeading>

      <motion.div
        variants={fadeUp}
        role="group"
        aria-label="Filter projects"
        className="mt-8 flex flex-wrap justify-center gap-2"
      >
        {siteConfig.workFilters.map((item) => {
          const active = filter === item;
          return (
            <Button
              key={item}
              size="sm"
              variant="secondary"
              aria-pressed={active}
              onClick={() => setFilter(item)}
              className="relative rounded-full bg-secondary/70 backdrop-blur-sm aria-pressed:text-primary-foreground aria-pressed:hover:bg-transparent"
            >
              {/* Active pill slides between filters */}
              {active && (
                <motion.span
                  layoutId="work-filter-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{item}</span>
            </Button>
          );
        })}
      </motion.div>

      {loading ? (
        <div className={grid}>
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className="h-96 rounded-xl" />
          ))}
        </div>
      ) : (
        <motion.ul layout variants={stagger(0.08)} {...inView} className={grid}>
          <AnimatePresence mode="popLayout">
            {visible.map((work) => (
              <motion.li key={work._id} layout variants={cardPop} exit="exit" whileHover={hoverLift}>
                <WorkCard work={work} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      <AnimatePresence>
        {!loading && visible.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-10 text-sm text-muted-foreground"
          >
            No projects in this category yet.
          </motion.p>
        )}
      </AnimatePresence>
    </Section>
  );
}

function WorkCard({ work }: { work: Work }) {
  return (
    <Card className="group h-full gap-0 overflow-hidden p-3 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10">
      <div className="relative aspect-5/4 overflow-hidden rounded-lg bg-muted">
        {work.imgUrl && (
          <Image
            src={urlFor(work.imgUrl).width(800).url()}
            alt={work.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {(work.projectLink || work.codeLink) && (
          // Visible on hover, on keyboard focus, and always on touch screens (no hover there).
          <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100">
            {work.projectLink && (
              <OverlayLink href={work.projectLink} label={`View ${work.title}`}>
                <Eye />
              </OverlayLink>
            )}
            {work.codeLink && (
              <OverlayLink href={work.codeLink} label={`Source code for ${work.title}`}>
                <SiGithub />
              </OverlayLink>
            )}
          </div>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col items-center gap-2 px-2 pb-2 pt-4 text-center">
        <CardTitle>{work.title}</CardTitle>
        <CardDescription>{work.description}</CardDescription>
        {!!work.tags?.length && (
          <div className="mt-auto flex flex-wrap justify-center gap-1.5 pt-2">
            {work.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function OverlayLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Button
      asChild
      size="icon-lg"
      className="translate-y-2 rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-primary group-hover:translate-y-0 [&_svg]:size-5"
    >
      <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
        {children}
      </a>
    </Button>
  );
}
