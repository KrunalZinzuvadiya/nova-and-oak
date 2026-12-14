"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { useAddToCart } from "@/components/shop/use-add-to-cart";
import { brand } from "@/config/brand";
import { dealProductSlug } from "@/data/content";
import { getProduct } from "@/lib/catalog";
import { discountPercent } from "@/lib/format";
import { Price } from "@/components/ui/price";
import { useCountdown } from "@/lib/hooks";

const product = getProduct(dealProductSlug)!;

function Digit({ value, label }: { value: number | null; label: string }) {
  const text = value === null ? "--" : String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="relative grid h-20 w-[4.5rem] place-items-center overflow-hidden rounded-lg bg-foreground font-display text-4xl text-background tabular-nums md:h-28 md:w-24 md:text-6xl">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={text} initial={{ y: "-100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "100%", opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            {text}
          </motion.span>
        </AnimatePresence>
        <span className="absolute inset-x-0 top-1/2 h-px bg-background/15" aria-hidden />
      </div>
      <span className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
    </div>
  );
}

export function DealCountdown() {
  const imgRef = useRef<HTMLDivElement>(null);
  const addToCart = useAddToCart();
  // Deal resets daily: ends `dealHours` after local midnight.
  const getDeadline = useCallback(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    let end = d.getTime() + brand.commerce.dealHours * 3600_000;
    while (end < Date.now()) end += 24 * 3600_000;
    return end;
  }, []);
  const t = useCountdown(getDeadline);
  const off = discountPercent(product.price, product.compareAtPrice);

  return (
    <section className="container-x py-20 md:py-28" aria-labelledby="deal-heading">
      <div className="grid overflow-hidden rounded-2xl bg-muted md:grid-cols-2">
        <div ref={imgRef} className="relative aspect-square md:aspect-auto md:min-h-[620px]">
          <Image src={product.images[0]!.src} alt={product.images[0]!.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          <div className="absolute left-5 top-5 grid size-24 rotate-[-12deg] place-items-center rounded-full bg-accent text-center text-accent-foreground shadow-xl md:size-28">
            <span className="font-display text-3xl leading-none md:text-4xl">
              −{off}%
              <span className="block font-sans text-[0.6rem] font-bold uppercase tracking-[0.2em]">today only</span>
            </span>
          </div>
        </div>
        <Reveal className="flex flex-col justify-center p-8 md:p-14 lg:p-20">
          <p className="eyebrow mb-4 text-accent">Limited-time deal</p>
          <h2 id="deal-heading" className="text-4xl leading-[0.95] md:text-6xl">
            {product.name}
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground">{product.description}</p>
          <Price price={product.price} compareAt={product.compareAtPrice} showBadge className="mt-6 text-2xl" />
          <div className="mt-10" role="timer" aria-live="off" aria-label="Time remaining on this deal">
            <p className="mb-4 text-sm font-semibold">Ends in</p>
            <div className="flex gap-2 md:gap-3">
              <Digit value={t?.days ?? null} label="Days" />
              <Digit value={t?.hours ?? null} label="Hours" />
              <Digit value={t?.minutes ?? null} label="Mins" />
              <Digit value={t?.seconds ?? null} label="Secs" />
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Button size="lg" variant="accent" onClick={() => addToCart(product, { color: product.colors[0]?.name, size: product.sizes[0] }, imgRef.current)}>
                Claim the deal
              </Button>
            </Magnetic>
            <Link href={`/product/${product.slug}`} className="group inline-flex items-center gap-2 text-sm font-semibold">
              <span className="link-underline">Details</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
