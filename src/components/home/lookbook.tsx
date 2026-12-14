"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { lookbook } from "@/data/content";
import { getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useUI } from "@/store/ui";

const spots = lookbook.hotspots.map((h) => ({ ...h, product: getProduct(h.slug)! })).filter((h) => h.product);

/** Full-bleed shoppable image with pulsing hotspots. */
export function Lookbook() {
  const [active, setActive] = useState<string | null>(spots[0]?.slug ?? null);
  const openQuickView = useUI((s) => s.openQuickView);

  return (
    <section className="py-20 md:py-28" aria-labelledby="lookbook-heading">
      <div className="container-x mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-4">{lookbook.kicker}</p>
          <h2 id="lookbook-heading" className="text-5xl leading-none md:text-7xl">
            {lookbook.title.split(" ").slice(0, -1).join(" ")} <span className="italic">{lookbook.title.split(" ").at(-1)}</span>
          </h2>
        </div>
        <p className="max-w-sm text-muted-foreground">Tap the markers to shop the room. Every piece is made to be lived with — and to last.</p>
      </div>

      <Reveal className="relative mx-auto max-w-[1600px] md:px-6">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted sm:aspect-[16/10] md:rounded-2xl">
          <Image src={lookbook.image.src} alt={lookbook.image.alt} fill sizes="(min-width:1600px) 1600px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/10" aria-hidden />
          {spots.map((s, i) => {
            const isActive = active === s.slug;
            const right = s.x > 60;
            return (
              <div key={s.slug} className="absolute hidden sm:block" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
                <button
                  type="button"
                  onClick={() => setActive(isActive ? null : s.slug)}
                  aria-expanded={isActive}
                  aria-controls={`spot-${s.slug}`}
                  aria-label={`${s.product.name}, ${formatPrice(s.product.price)}`}
                  className="relative -ml-5 -mt-5 grid size-10 place-items-center rounded-full bg-white text-black shadow-lg transition hover:scale-110"
                >
                  <span className="absolute inset-0 rounded-full bg-white/70 motion-safe:animate-ping" style={{ animationDelay: `${i * 0.4}s` }} aria-hidden />
                  <Plus className={cn("relative size-4 transition-transform duration-500", isActive && "rotate-45")} aria-hidden />
                </button>
                <AnimatePresence>
                  {isActive ? (
                    <motion.div
                      id={`spot-${s.slug}`}
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={cn("absolute top-8 z-10 hidden w-64 rounded-xl bg-surface p-3 text-foreground shadow-2xl sm:block", right ? "right-0" : "-left-4")}
                    >
                      <div className="flex gap-3">
                        <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                          <Image src={s.product.images[0]!.src} alt="" fill sizes="64px" className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{s.product.subcategory}</p>
                          <p className="font-display text-lg leading-tight">{s.product.name}</p>
                          <p className="mt-1 text-sm font-semibold tabular-nums">{formatPrice(s.product.price)}</p>
                        </div>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button type="button" onClick={() => openQuickView(s.product.slug)} className="h-9 rounded-full border text-xs font-semibold transition hover:bg-foreground hover:text-background">
                          Quick view
                        </button>
                        <Link href={`/product/${s.product.slug}`} className="grid h-9 place-items-center rounded-full bg-foreground text-xs font-semibold text-background transition hover:bg-accent">
                          Shop
                        </Link>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        {/* mobile list */}
        <ul className="container-x mt-6 grid gap-3 sm:hidden">
          {spots.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/product/${s.product.slug}`} className={cn("flex items-center gap-4 rounded-xl border p-3 transition", active === s.slug && "border-foreground")}>
                <span className="grid size-7 place-items-center rounded-full bg-foreground text-xs font-bold text-background">{i + 1}</span>
                <span className="relative h-14 w-11 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image src={s.product.images[0]!.src} alt="" fill sizes="44px" className="object-cover" />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">{s.product.name}</span>
                  <span className="text-sm text-muted-foreground tabular-nums">{formatPrice(s.product.price)}</span>
                </span>
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
