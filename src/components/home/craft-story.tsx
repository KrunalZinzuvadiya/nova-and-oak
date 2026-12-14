"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { craftStory } from "@/data/content";

/** Sticky editorial section: the left column pins while stacked images scroll past. */
export function CraftStory() {
  return (
    <section className="bg-surface py-24 md:py-36" aria-labelledby="craft-heading">
      <div className="container-x grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <p className="eyebrow mb-6">How we make</p>
            <h2 id="craft-heading" className="text-5xl leading-[0.95] md:text-7xl">
              Slow by <span className="italic text-accent">design.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Every piece starts with a material we love and a maker we trust. Then we take our time.
            </p>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t pt-8">
              {[
                ["38", "Partner workshops"],
                ["92%", "Natural fibres"],
                ["1 yr", "Free repairs"],
              ].map(([k, v]) => (
                <div key={v}>
                  <dt className="sr-only">{v}</dt>
                  <dd className="font-display text-4xl">{k}</dd>
                  <dd className="mt-1 text-xs text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <ol className="space-y-20 md:col-span-7 md:space-y-32">
          {craftStory.map((s, i) => (
            <StoryItem key={s.title} index={i} {...s} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function StoryItem({ title, body, image, index }: (typeof craftStory)[number] & { index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <li ref={ref} className={index % 2 ? "md:pl-24" : "md:pr-12"}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
        <motion.div className="absolute inset-[-10%_0]" style={{ y }}>
          <Image src={image.src} alt={image.alt} fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" />
        </motion.div>
      </div>
      <div className="mt-6 flex gap-6">
        <span className="font-display text-xl italic text-accent">0{index + 1}</span>
        <div>
          <h3 className="text-3xl">{title}</h3>
          <p className="mt-2 max-w-md text-muted-foreground">{body}</p>
        </div>
      </div>
    </li>
  );
}
