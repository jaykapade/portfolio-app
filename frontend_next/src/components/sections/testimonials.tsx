"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { urlFor } from "@/lib/sanity";
import { ease, fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/lib/types";
import { useSanityQuery } from "@/hooks/use-sanity-query";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const QUERY = '*[_type == "testimonials"]';

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 60 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.4, ease } },
  exit: (dir: number) => ({ opacity: 0, x: dir * -60, transition: { duration: 0.25 } }),
};

export function Testimonials() {
  const { data: testimonials } = useSanityQuery<Testimonial[]>(QUERY);
  const [[index, direction], setPage] = useState<[number, number]>([0, 0]);

  // Nothing to show: render nothing (the old `length && …` rendered a stray "0").
  if (!testimonials || testimonials.length === 0) return null;

  const count = testimonials.length;
  const current = testimonials[index % count];
  const go = (step: number) => setPage(([i]) => [(i + step + count) % count, step]);

  return (
    <Section id="testimonials">
      <SectionHeading>
        My Client <span>Testimonials</span>
      </SectionHeading>

      <motion.div variants={fadeUp} className="mt-12 w-full max-w-3xl overflow-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div key={current._id} custom={direction} variants={slide} initial="enter" animate="center" exit="exit">
            <Card className="relative flex-col items-center gap-6 bg-card/80 p-6 text-center backdrop-blur-md sm:flex-row sm:items-start sm:p-8 sm:text-left">
              <Quote aria-hidden className="absolute right-6 top-6 size-10 text-primary/15" />
              {current.imgurl && (
                <Image
                  src={urlFor(current.imgurl).width(400).url()}
                  alt={current.name}
                  width={112}
                  height={112}
                  className="size-20 shrink-0 rounded-full sm:size-28 object-cover ring-4 ring-primary/20"
                />
              )}
              <figure className="flex flex-col gap-6">
                <blockquote className="text-base leading-relaxed sm:text-lg">{current.feedback}</blockquote>
                <figcaption>
                  <p className="font-bold text-primary">{current.name}</p>
                  <p className="text-sm text-muted-foreground">{current.company}</p>
                </figcaption>
              </figure>
            </Card>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {count > 1 && (
        <motion.div variants={fadeUp} className="mt-6 flex items-center gap-3">
          <Button variant="outline" size="icon" className="rounded-full" aria-label="Previous testimonial" onClick={() => go(-1)}>
            <ChevronLeft />
          </Button>
          <div className="flex gap-1.5" aria-hidden>
            {testimonials.map((t, i) => (
              <span
                key={t._id}
                className={cn(
                  "h-1.5 rounded-full bg-primary transition-all duration-300",
                  i === index % count ? "w-6" : "w-1.5 opacity-30",
                )}
              />
            ))}
          </div>
          <Button variant="outline" size="icon" className="rounded-full" aria-label="Next testimonial" onClick={() => go(1)}>
            <ChevronRight />
          </Button>
        </motion.div>
      )}
    </Section>
  );
}
