"use client";

import { Eye, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import { discountPercent } from "@/lib/format";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useUI } from "@/store/ui";
import { useAddToCart } from "./use-add-to-cart";
import { SwatchDots, WishlistButton } from "./wishlist-button";

export function ProductBadges({ product, className }: { product: Product; className?: string }) {
  const off = discountPercent(product.price, product.compareAtPrice);
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {product.stock <= 0 ? (
        <Badge variant="surface">Sold out</Badge>
      ) : (
        <>
          {product.isNew ? <Badge variant="surface">New</Badge> : null}
          {off ? <Badge variant="accent">−{off}%</Badge> : null}
          {product.stock <= 6 ? <Badge variant="surface">Only {product.stock} left</Badge> : null}
        </>
      )}
    </div>
  );
}

type Props = { product: Product; priority?: boolean; layout?: "grid" | "list"; sizes?: string; className?: string };

export function ProductCard({ product, priority, layout = "grid", sizes = "(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw", className }: Props) {
  const imgRef = useRef<HTMLDivElement>(null);
  const openQuickView = useUI((s) => s.openQuickView);
  const addToCart = useAddToCart();
  const simple = product.sizes.length <= 1 && product.colors.length <= 1;
  const soldOut = product.stock <= 0;
  const [primary, secondary] = product.images;

  const quickAdd = () => {
    if (simple) addToCart(product, { color: product.colors[0]?.name, size: product.sizes[0] }, imgRef.current);
    else openQuickView(product.slug);
  };

  return (
    <article
      className={cn(
        "group relative",
        layout === "list" && "grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-10",
        className,
      )}
    >
      <div ref={imgRef} className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
        <Link href={`/product/${product.slug}`} tabIndex={-1} aria-hidden className="absolute inset-0">
          <Image
            src={primary!.src}
            alt={primary!.alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn(
              "object-cover transition-[opacity,transform] duration-[1100ms] ease-out-expo group-hover:scale-[1.04]",
              secondary && "md:group-hover:opacity-0",
              soldOut && "grayscale-[60%]",
            )}
          />
          {secondary ? (
            <Image
              src={secondary.src}
              alt=""
              fill
              sizes={sizes}
              className="hidden scale-[1.06] object-cover opacity-0 transition-[opacity,transform] duration-[1100ms] ease-out-expo group-hover:scale-100 group-hover:opacity-100 md:block"
            />
          ) : null}
        </Link>
        <ProductBadges product={product} className="pointer-events-none absolute left-3 top-3 pr-12" />
        <WishlistButton productId={product.id} name={product.name} className="absolute right-3 top-3" />

        {!soldOut ? (
          <>
            <div className="absolute inset-x-3 bottom-3 hidden translate-y-3 gap-2 opacity-0 transition duration-500 ease-out-expo group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
              <button
                type="button"
                onClick={quickAdd}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-surface/95 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-foreground backdrop-blur transition hover:bg-foreground hover:text-background"
              >
                <Plus className="size-4" aria-hidden />
                {simple ? "Add to bag" : "Choose options"}
                <span className="sr-only"> for {product.name}</span>
              </button>
              <button
                type="button"
                onClick={() => openQuickView(product.slug)}
                className="grid size-11 place-items-center rounded-full bg-surface/95 text-foreground backdrop-blur transition hover:bg-foreground hover:text-background"
                aria-label={`Quick view ${product.name}`}
              >
                <Eye className="size-4" aria-hidden />
              </button>
            </div>
            <button
              type="button"
              onClick={quickAdd}
              className="absolute bottom-2.5 right-2.5 z-10 grid size-9 place-items-center rounded-full bg-surface/95 text-foreground shadow md:hidden"
              aria-label={simple ? `Add ${product.name} to bag` : `Choose options for ${product.name}`}
            >
              <Plus className="size-4" aria-hidden />
            </button>
          </>
        ) : null}
      </div>

      <div className={cn("mt-4", layout === "list" && "mt-0 flex flex-col justify-center")}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{product.subcategory}</p>
            <h3 className={cn("mt-1 text-[0.95rem] font-medium leading-snug", layout === "list" && "font-display text-2xl md:text-3xl")}>
              <Link href={`/product/${product.slug}`} className="link-underline">
                {product.name}
              </Link>
            </h3>
          </div>
          {layout === "grid" ? <SwatchDots colors={product.colors} className="mt-1 hidden shrink-0 sm:flex" /> : null}
        </div>
        <Price price={product.price} compareAt={product.compareAtPrice} className="mt-1.5 text-sm" />
        {layout === "list" ? (
          <>
            <Rating value={product.rating} count={product.reviewCount} className="mt-3" />
            <p className="mt-4 line-clamp-3 max-w-prose text-sm text-muted-foreground">{product.description}</p>
            <SwatchDots colors={product.colors} className="mt-4" max={6} />
          </>
        ) : null}
      </div>
    </article>
  );
}
