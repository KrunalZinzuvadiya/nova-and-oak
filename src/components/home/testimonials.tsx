"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { testimonials } from "@/data/content";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index]!;
  const go = (d: number) => setIndex((i) => (i + d + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 7000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      className="bg-foreground py-24 text-background md:py-36"
      aria-roledescription="carousel"
      aria-labelledby="testimonials-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <h2 id="testimonials-heading" className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.25em] text-background/75">
            Kind words
          </h2>
          <p className="inline-flex items-center gap-2 self-start rounded-full border border-background/20 px-3 py-1.5 text-xs text-background/70">
            <Info className="size-3.5" aria-hidden />
            Sample testimonials — illustrative content for this demo
          </p>
        </div>

        <div className="relative mt-12 min-h-[22rem] md:min-h-[20rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${testimonials.length}`}
            >
              <blockquote className="max-w-5xl font-display text-[clamp(1.8rem,4vw,3.6rem)] font-light leading-[1.12] tracking-[-0.02em]">
                <span className="text-accent">“</span>
                {t.quote}
                <span className="text-accent">”</span>
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="relative size-14 overflow-hidden rounded-full">
                  <Image src={t.avatar} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-semibold">
                    {t.name} <span className="font-normal text-background/60">— {t.location}</span>
                  </span>
                  <span className="text-sm text-background/60">on {t.product}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-between gap-6">
          <div className="flex gap-2">
            {testimonials.map((x, i) => (
              <button
                key={x.name}
                type="button"
                onClick={() => setIndex(i)}
                className={cn("h-1 rounded-full bg-background transition-all duration-500", i === index ? "w-12" : "w-4 opacity-30 hover:opacity-60")}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} className="grid size-12 place-items-center rounded-full border border-background/25 transition hover:bg-background hover:text-foreground" aria-label="Previous testimonial">
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} className="grid size-12 place-items-center rounded-full border border-background/25 transition hover:bg-background hover:text-foreground" aria-label="Next testimonial">
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
