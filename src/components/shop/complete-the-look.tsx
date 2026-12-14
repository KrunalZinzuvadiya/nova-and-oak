"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useUI } from "@/store/ui";
import { useAddToCart } from "./use-add-to-cart";

/** Editorial "complete the look" strip with a one-tap bundle add. */
export function CompleteTheLook({ main, items }: { main: Product; items: Product[] }) {
  const addToCart = useAddToCart();
  const openQuickView = useUI((s) => s.openQuickView);
  if (items.length === 0) return null;
  const total = items.reduce((s, p) => s + p.price, 0);
  const addable = items.filter((p) => p.stock > 0 && p.sizes.length <= 1);

  return (
    <section className="border-t py-20 md:py-28" aria-labelledby="look-heading">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-4">Styled with</p>
          <h2 id="look-heading" className="text-4xl md:text-5xl">
            Complete the <span className="italic">look</span>
          </h2>
          <p className="mt-4 max-w-sm text-muted-foreground">Our stylists paired the {main.name} with these pieces.</p>
          <p className="mt-8 text-sm text-muted-foreground">Together</p>
          <p className="font-display text-4xl tabular-nums">{formatPrice(total)}</p>
          {addable.length ? (
            <Button
              className="mt-6"
              variant="accent"
              onClick={() => addable.forEach((p) => addToCart(p, { color: p.colors[0]?.name, size: p.sizes[0] }, document.getElementById(`look-${p.id}`)))}
            >
              Add {addable.length === items.length ? "all" : addable.length} to bag
            </Button>
          ) : null}
        </div>
        <ul className="grid grid-cols-3 gap-3 md:gap-6 lg:col-span-8">
          {items.map((p, i) => (
            <li key={p.id} className={i === 1 ? "md:translate-y-12" : undefined}>
              <div id={`look-${p.id}`} className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                <Link href={`/product/${p.slug}`} aria-label={p.name}>
                  <Image src={p.images[0]!.src} alt="" fill sizes="(min-width:1024px) 20vw, 33vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                </Link>
                <button
                  type="button"
                  onClick={() => openQuickView(p.slug)}
                  className="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full bg-surface/95 text-foreground shadow transition hover:bg-foreground hover:text-background"
                  aria-label={`Quick view ${p.name}`}
                >
                  <Plus className="size-4" aria-hidden />
                </button>
              </div>
              <Link href={`/product/${p.slug}`} className="mt-3 block text-sm font-medium leading-snug hover:text-accent">
                {p.name}
              </Link>
              <p className="text-sm text-muted-foreground tabular-nums">{formatPrice(p.price)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
