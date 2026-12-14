"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity";
import { Rating } from "@/components/ui/rating";
import { getProduct } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useUI } from "@/store/ui";
import { useAddToCart } from "./use-add-to-cart";
import { ColorPicker, SizePicker, StockNote } from "./variant-picker";
import { WishlistButton } from "./wishlist-button";

function QuickViewBody({ product, onDone }: { product: Product; onDone: () => void }) {
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0]! : null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [active, setActive] = useState(0);
  const imgRef = useRef<HTMLDivElement>(null);
  const addToCart = useAddToCart();

  const submit = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    addToCart(product, { color, size, quantity: qty }, imgRef.current);
    onDone();
  };

  return (
    <div className="grid md:grid-cols-2">
      <div ref={imgRef} className="relative aspect-[4/5] bg-muted md:aspect-auto md:min-h-[580px]">
        {product.images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={i === active ? img.alt : ""}
            fill
            sizes="(min-width:768px) 450px, 100vw"
            className={cn("object-cover transition-opacity duration-500", i === active ? "opacity-100" : "opacity-0")}
          />
        ))}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {product.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              className={cn("h-1.5 rounded-full bg-white transition-all", i === active ? "w-8" : "w-1.5 opacity-60")}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col p-6 md:p-8">
        <p className="eyebrow">{product.subcategory}</p>
        <DialogTitle className="mt-2 pr-8 text-3xl leading-tight md:text-4xl">{product.name}</DialogTitle>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Price price={product.price} compareAt={product.compareAtPrice} showBadge className="text-lg" />
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <DialogDescription className="mt-4 line-clamp-3 leading-relaxed">{product.description}</DialogDescription>
        <div className="mt-6 space-y-6">
          <ColorPicker product={product} value={color} onChange={setColor} />
          <SizePicker
            product={product}
            value={size}
            onChange={(s) => {
              setSize(s);
              setSizeError(false);
            }}
            error={sizeError}
          />
          <StockNote stock={product.stock} />
        </div>
        <div className="mt-auto flex items-center gap-3 pt-8">
          <QuantityStepper value={qty} onChange={setQty} max={Math.max(1, Math.min(product.stock, 10))} />
          <Button size="lg" className="flex-1" onClick={submit} disabled={product.stock <= 0}>
            {product.stock <= 0 ? "Sold out" : "Add to bag"}
          </Button>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <Link href={`/product/${product.slug}`} onClick={onDone} className="group inline-flex items-center gap-2 text-sm font-semibold">
            <span className="link-underline">View full details</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
          <WishlistButton productId={product.id} name={product.name} className="border" />
        </div>
      </div>
    </div>
  );
}

export function QuickView() {
  const slug = useUI((s) => s.quickViewSlug);
  const openQuickView = useUI((s) => s.openQuickView);
  const product = slug ? getProduct(slug) : undefined;
  return (
    <Dialog open={!!product} onOpenChange={(o) => !o && openQuickView(null)}>
      <DialogContent className="max-w-4xl overflow-hidden p-0">
        {product ? <QuickViewBody key={product.id} product={product} onDone={() => openQuickView(null)} /> : null}
      </DialogContent>
    </Dialog>
  );
}
