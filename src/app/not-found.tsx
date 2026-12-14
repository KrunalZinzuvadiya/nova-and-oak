import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OpenSearchButton } from "@/components/layout/open-search-button";
import { StoreChrome } from "@/components/layout/store-chrome";
import { ProductRail } from "@/components/shop/product-rail";
import { Button } from "@/components/ui/button";
import { unsplash } from "@/data/images";
import { getBestsellers } from "@/lib/catalog";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <StoreChrome>
      <section className="container-x flex flex-col items-center pt-32 text-center md:pt-40">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 flex items-center justify-center font-display text-[clamp(7rem,26vw,22rem)] font-light leading-[0.8] tracking-[-0.06em]" aria-label="404">
          <span aria-hidden>4</span>
          <span className="relative mx-[0.04em] inline-block size-[0.72em] overflow-hidden rounded-full motion-safe:animate-[spin_40s_linear_infinite]" aria-hidden>
            <Image src={unsplash("moonVase", 800)} alt="" fill sizes="40vw" className="object-cover" priority />
          </span>
          <span aria-hidden>4</span>
        </h1>
        <h2 className="mt-10 text-4xl md:text-6xl">
          This page wandered <span className="italic text-accent">off.</span>
        </h2>
        <p className="mt-5 max-w-md text-muted-foreground">
          Like a favourite sweater on laundry day, it&apos;s not where you left it. Let&apos;s get you somewhere lovely instead.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              Back to home <ArrowRight aria-hidden />
            </Link>
          </Button>
          <OpenSearchButton />
        </div>
      </section>
      <section className="mt-24 border-t pt-16" aria-labelledby="nf-heading">
        <div className="container-x mb-10">
          <h2 id="nf-heading" className="text-4xl">
            Perhaps one of these?
          </h2>
        </div>
        <ProductRail products={getBestsellers(10)} label="Bestsellers" />
      </section>
    </StoreChrome>
  );
}
