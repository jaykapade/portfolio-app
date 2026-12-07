"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { urlFor } from "@/lib/sanity";
import { inView, scaleIn, slideInRight, stagger } from "@/lib/motion";
import type { Experience, Skill } from "@/lib/types";
import { useSanityQuery } from "@/hooks/use-sanity-query";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const SKILLS_QUERY = '*[_type == "skills"]';
const EXPERIENCES_QUERY = '*[_type == "experiences"]';

export function Skills() {
  const skillsQuery = useSanityQuery<Skill[]>(SKILLS_QUERY);
  const experiencesQuery = useSanityQuery<Experience[]>(EXPERIENCES_QUERY);

  // Sort copies: never mutate fetched state during render.
  const skills = useMemo(
    () =>
      [...(skillsQuery.data ?? [])].sort(
        (a, b) => (a.priority ?? Infinity) - (b.priority ?? Infinity),
      ),
    [skillsQuery.data],
  );
  const experiences = useMemo(
    () =>
      [...(experiencesQuery.data ?? [])].sort(
        (a, b) => Number(a.year) - Number(b.year),
      ),
    [experiencesQuery.data],
  );

  return (
    <Section id="skills" className="bg-surface/60">
      <SectionHeading>
        Skills <span>&amp;</span> Experience
      </SectionHeading>

      <div className="mt-10 flex w-full flex-col gap-12 sm:mt-12 lg:w-5/6 lg:flex-row lg:gap-20">
        {skillsQuery.loading ? (
          <div className="flex flex-[2] flex-wrap content-start justify-center gap-6 sm:gap-8 lg:justify-start">
            {Array.from({ length: 8 }, (_, i) => (
              <Skeleton key={i} className="size-20 rounded-full" />
            ))}
          </div>
        ) : (
          <motion.ul
            variants={stagger(0.05)}
            {...inView}
            className="flex flex-[2] flex-wrap content-start justify-center gap-6 sm:gap-8 lg:justify-start"
          >
            {skills.map((skill) => (
              <motion.li
                key={skill._id}
                variants={scaleIn}
                whileHover={{ y: -6, scale: 1.06 }}
                className="flex w-20 flex-col items-center gap-2 text-center"
              >
                <div className="relative flex size-20 items-center justify-center overflow-hidden rounded-full border bg-background shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/25">
                  {/* CMS colour as a soft tint so it reads in both themes. */}
                  {skill.bgColor && (
                    <span
                      aria-hidden
                      className="absolute inset-0 opacity-60 dark:opacity-15"
                      style={{ backgroundColor: skill.bgColor }}
                    />
                  )}
                  <Image
                    src={urlFor(skill.icon).width(160).url()}
                    alt=""
                    width={40}
                    height={40}
                    className="relative size-10 object-contain"
                  />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  {skill.name}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        )}

        {experiencesQuery.loading ? (
          <div className="flex flex-1 flex-col gap-6">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : (
          // Timeline: a line on the left, a dot per year.
          <motion.ol
            variants={stagger(0.12)}
            {...inView}
            className="relative mx-4 flex flex-1 flex-col gap-4 border-l-2 border-primary/20 pl-6 sm:m-auto"
          >
            {experiences.map((experience) => (
              <motion.li
                key={experience._id}
                variants={slideInRight}
                className="relative"
              >
                <span
                  aria-hidden
                  className="absolute -left-[33px] top-1 size-4 rounded-full border-4 border-background bg-primary shadow-[0_0_0_3px] shadow-primary/25"
                />
                <p className="font-extrabold text-primary">{experience.year}</p>
                <ul className="mt-2 flex flex-col gap-3">
                  {experience.works?.map((work) => (
                    <li key={work._key}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="w-full rounded-lg border border-transparent p-2 text-left transition-colors outline-none hover:border-border hover:bg-card/60 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                          >
                            <h4 className="font-semibold">{work.name}</h4>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {work.company}
                            </p>
                          </button>
                        </TooltipTrigger>
                        {work.desc && (
                          <TooltipContent
                            side="bottom"
                            className="max-w-sm text-center"
                          >
                            {work.desc}
                          </TooltipContent>
                        )}
                      </Tooltip>
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </motion.ol>
        )}
      </div>
    </Section>
  );
}
