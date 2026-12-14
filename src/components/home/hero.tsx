"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { brand } from "@/config/brand";
import { unsplash } from "@/data/images";
import { getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { ease } from "@/lib/motion";

const featured = getProduct("sienna-belted-trench")!;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, reduce ? 1.06 : 1.18]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-40%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lines = ["Crafted for", "the way", "you live."];

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-foreground text-white" aria-label="Introduction">
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <Image
          src={unsplash("livingMirrors", 2400)}
          alt="A warm, sunlit living room styled with Nova & Oak furniture and ceramics"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35" aria-hidden />

      {/* floating editorial card */}
      <motion.div
        style={{ y: cardY }}
        initial={reduce ? false : { opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease, delay: 0.6 }}
        className="absolute right-[4vw] top-[max(18%,6.5rem)] hidden w-[min(19vw,26svh)] max-w-[300px] lg:block"
      >
        <Link href={`/product/${featured.slug}`} className="group block">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-2xl">
            <Image src={featured.images[0]!.src} alt={featured.name} fill sizes="300px" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
          </div>
          <div className="mt-3 flex flex-col gap-0.5 text-sm">
            <span className="font-display text-lg leading-tight">{featured.name}</span>
            <span className="tabular-nums opacity-80">{formatPrice(featured.price)}</span>
          </div>
        </Link>
      </motion.div>

      <motion.div style={{ y: textY, opacity: fade }} className="container-x relative flex h-full flex-col justify-end pb-24 pt-28 md:pb-20">
        <p
          style={{ animationDelay: "0.2s" }}
          className="soft-in mb-6 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-white/80"
        >
          Winter ’26 Collection — Est. {brand.established}
        </p>
        <h1 className="max-w-[14ch] text-[clamp(3.4rem,min(10.5vw,16svh),10rem)] font-light leading-[0.88] tracking-[-0.045em]" aria-label={brand.tagline}>
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]" aria-hidden>
              <span className={`rise-in block ${i === 2 ? "italic" : ""}`} style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <div
          style={{ animationDelay: "0.7s" }}
          className="soft-in mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-base text-white/80 md:text-lg">
            Considered clothing, footwear and objects for the home — made slowly, in small runs, from materials you can trace.
          </p>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <Button asChild size="lg" variant="inverse">
                <Link href="/shop">
                  Shop the collection <ArrowRight aria-hidden />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline" className="border-white/40 text-white hover:border-white hover:bg-white hover:text-black">
                <Link href="/shop?category=home">Explore home</Link>
              </Button>
            </Magnetic>
          </div>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/70 md:flex" aria-hidden>
        Scroll
        <ArrowDown className="size-4 motion-safe:animate-bounce" />
      </div>
    </section>
  );
}
