"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Info } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/ui/rating";
import { formatDate } from "@/lib/format";
import type { Review } from "@/lib/types";
import { cn } from "@/lib/utils";

type Breakdown = { stars: number; count: number; pct: number }[];

export function Reviews({ rating, count, reviews, breakdown }: { rating: number; count: number; reviews: Review[]; breakdown: Breakdown }) {
  const [filter, setFilter] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const list = reviews.filter((r) => !filter || r.rating === filter);
  const shown = showAll ? list : list.slice(0, 3);

  return (
    <section id="reviews" className="scroll-mt-28 border-t py-20 md:py-28" aria-labelledby="reviews-heading">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="reviews-heading" className="text-4xl md:text-5xl">
            Reviews
          </h2>
          <div className="mt-6 flex items-end gap-4">
            <span className="font-display text-7xl leading-none">{rating.toFixed(1)}</span>
            <div className="pb-2">
              <Rating value={rating} size="md" />
              <p className="mt-1 text-sm text-muted-foreground">Based on {count} reviews</p>
            </div>
          </div>
          <ul className="mt-8 space-y-2.5">
            {breakdown.map((b) => (
              <li key={b.stars}>
                <button
                  type="button"
                  onClick={() => setFilter(filter === b.stars ? null : b.stars)}
                  aria-pressed={filter === b.stars}
                  className={cn("group flex w-full items-center gap-3 rounded-md px-1 py-0.5 text-sm transition hover:bg-muted", filter === b.stars && "bg-muted font-semibold")}
                >
                  <span className="w-10 text-left tabular-nums">{b.stars} ★</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-border">
                    <motion.span
                      className="block h-full rounded-full bg-foreground"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.pct * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                  <span className="w-10 text-right tabular-nums text-muted-foreground">{b.count}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-2 text-xs text-muted-foreground">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden /> Sample reviews generated for this demo.
          </p>
        </div>
        <div className="lg:col-span-8">
          {filter ? (
            <p className="mb-4 text-sm">
              Showing {list.length} {filter}-star {list.length === 1 ? "review" : "reviews"}.{" "}
              <button type="button" className="font-semibold underline underline-offset-4" onClick={() => setFilter(null)}>
                Show all
              </button>
            </p>
          ) : null}
          <ul className="divide-y border-y">
            {shown.map((r) => (
              <li key={r.id} className="py-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Rating value={r.rating} />
                  <time className="text-xs text-muted-foreground" dateTime={r.date}>
                    {formatDate(r.date)}
                  </time>
                </div>
                <h3 className="mt-3 font-sans text-lg font-semibold tracking-normal">{r.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{r.body}</p>
                <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="font-semibold">{r.author}</span>
                  {r.verified ? (
                    <span className="inline-flex items-center gap-1 text-xs text-success">
                      <BadgeCheck className="size-3.5" aria-hidden /> Verified buyer
                    </span>
                  ) : null}
                  {r.size ? <span className="text-xs text-muted-foreground">Size bought: {r.size}</span> : null}
                </p>
              </li>
            ))}
            {shown.length === 0 ? <li className="py-10 text-muted-foreground">No reviews with this rating yet.</li> : null}
          </ul>
          {list.length > 3 ? (
            <Button variant="outline" className="mt-8" onClick={() => setShowAll((s) => !s)}>
              {showAll ? "Show fewer" : `Show all ${list.length} reviews`}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
