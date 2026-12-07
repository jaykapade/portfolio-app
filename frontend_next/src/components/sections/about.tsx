"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { urlFor } from "@/lib/sanity";
import { fadeUp, hoverLift, inView, stagger } from "@/lib/motion";
import type { About as AboutDoc } from "@/lib/types";
import { useSanityQuery } from "@/hooks/use-sanity-query";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const QUERY = '*[_type == "abouts"]';
const grid = "mt-12 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4";

export function About() {
  const { data: abouts, loading } = useSanityQuery<AboutDoc[]>(QUERY);

  return (
    <Section id="about" className="bg-surface/60">
      <SectionHeading>
        My <span>Personal Skills</span> and <span>Abilities</span>
      </SectionHeading>

      {loading ? (
        <div className={grid}>
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-80 rounded-xl" />
          ))}
        </div>
      ) : (
        // Mounted once data exists, so the stagger plays over the real cards.
        <motion.ul variants={stagger(0.1)} {...inView} className={grid}>
          {abouts?.map((about) => (
            <motion.li key={about._id} variants={fadeUp} whileHover={hoverLift}>
              <Card className="group h-full gap-0 overflow-hidden py-0 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10">
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image
                    src={urlFor(about.imgUrl).width(800).url()}
                    alt={about.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardHeader className="py-5">
                  <CardTitle className="text-lg">{about.title}</CardTitle>
                  <CardDescription>{about.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </Section>
  );
}
