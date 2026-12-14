"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Leaf, RotateCcw, Share2, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity";
import { Rating } from "@/components/ui/rating";
import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useRecent } from "@/store/recent";
import { DeliveryEstimate } from "./delivery-estimate";
import { ProductBadges } from "./product-card";
import { SizeGuide } from "./size-guide";
import { useAddToCart } from "./use-add-to-cart";
import { ColorPicker, SizePicker, StockNote } from "./variant-picker";
import { WishlistButton } from "./wishlist-button";

function ShareButton({ name }: { name: string }) {
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: name, text: `${name} — ${brand.name}`, url });
      } catch {
        /* user dismissed */
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard");
  };
  return (
    <button type="button" onClick={share} className="grid size-14 shrink-0 place-items-center rounded-full border transition hover:border-foreground" aria-label={`Share ${name}`}>
      <Share2 className="size-5" aria-hidden />
    </button>
  );
}

export function ProductInfo({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0]! : null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [guide, setGuide] = useState(false);
  const [stuck, setStuck] = useState(false);
  const atcRef = useRef<HTMLDivElement>(null);
  const addToCart = useAddToCart();
  const addViewed = useRecent((s) => s.addViewed);
  const soldOut = product.stock <= 0;

  useEffect(() => {
    addViewed(product.id);
  }, [product.id, addViewed]);

  useEffect(() => {
    const el = atcRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e!.isIntersecting && e!.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const submit = (source?: Element | null) => {
    if (!size) {
      setSizeError(true);
      atcRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    addToCart(product, { color, size, quantity: qty }, source ?? document.getElementById("pdp-gallery"));
  };

  return (
    <div className="@container">
      <ProductBadges product={product} className="mb-4" />
      <p className="eyebrow">{product.subcategory}</p>
      <h1 className="mt-3 text-4xl leading-[0.98] md:text-6xl">{product.name}</h1>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Price price={product.price} compareAt={product.compareAtPrice} showBadge className="text-2xl" />
        <a href="#reviews" className="inline-flex items-center gap-2 text-sm hover:text-accent">
          <Rating value={product.rating} />
          <span className="underline underline-offset-4">{product.reviewCount} reviews</span>
        </a>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Inclusive of all taxes. Or 3 interest-free payments of {formatPrice(Math.ceil(product.price / 3))}.</p>
      <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">{product.description}</p>

      <div className="mt-8 space-y-7">
        <ColorPicker product={product} value={color} onChange={setColor} />
        <SizePicker
          product={product}
          value={size}
          onChange={(s) => {
            setSize(s);
            setSizeError(false);
          }}
          onSizeGuide={product.category === "apparel" || product.category === "footwear" ? () => setGuide(true) : undefined}
          error={sizeError}
        />
        <StockNote stock={product.stock} />
      </div>

      <div ref={atcRef} className="mt-8 flex flex-wrap items-center gap-3 @md:flex-nowrap">
        {!soldOut ? <QuantityStepper value={qty} onChange={setQty} max={Math.max(1, Math.min(product.stock, 10))} /> : null}
        <Button size="lg" className="order-last h-14 w-full @md:order-none @md:w-auto @md:min-w-0 @md:flex-1" onClick={() => submit()} disabled={soldOut}>
          {soldOut ? "Sold out" : `Add to bag — ${formatPrice(product.price * qty)}`}
        </Button>
        <div className="ml-auto flex gap-3 @md:ml-0">
          <WishlistButton productId={product.id} name={product.name} size="lg" />
          <ShareButton name={product.name} />
        </div>
      </div>

      <div className="mt-6">
        <DeliveryEstimate />
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-3 text-xs @sm:grid-cols-2">
        {[
          { icon: Truck, text: `Free shipping over ${formatPrice(brand.commerce.freeShippingThreshold)}` },
          { icon: RotateCcw, text: `${brand.commerce.returnDays}-day free returns` },
          { icon: Leaf, text: "Traceable natural materials" },
          { icon: ShieldCheck, text: "1-year free repairs" },
        ].map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2.5 rounded-md bg-muted/60 px-3 py-3">
            <Icon className="size-4 shrink-0 text-accent" aria-hidden />
            {text}
          </li>
        ))}
      </ul>

      <Accordion type="single" collapsible defaultValue="description" className="mt-8 border-t">
        <AccordionItem value="description">
          <AccordionTrigger>Description & fit</AccordionTrigger>
          <AccordionContent>
            <p>{product.description}</p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="materials">
          <AccordionTrigger>Materials & care</AccordionTrigger>
          <AccordionContent>
            <p>{product.materials}</p>
            <p className="mt-3">
              <strong className="text-foreground">Care:</strong> {product.care}
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="shipping">
          <AccordionTrigger>Shipping & returns</AccordionTrigger>
          <AccordionContent>
            <p>
              Free standard shipping on orders over {formatPrice(brand.commerce.freeShippingThreshold)}; otherwise {formatPrice(brand.commerce.shippingFee)}. Orders ship within
              1–2 business days in plastic-free packaging.
            </p>
            <p className="mt-3">
              Changed your mind? Return unworn items within {brand.commerce.returnDays} days for a full refund — we&apos;ll even arrange the pickup.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <SizeGuide open={guide} onOpenChange={setGuide} category={product.category} />

      {/* Sticky add-to-cart bar */}
      <AnimatePresence>
        {stuck && !soldOut ? (
          <motion.div
            initial={{ y: "120%" }}
            animate={{ y: 0 }}
            exit={{ y: "120%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t bg-surface/95 backdrop-blur-xl md:bottom-0"
          >
            <div className="container-x flex h-20 items-center gap-4">
              <div className="relative hidden h-14 w-11 shrink-0 overflow-hidden rounded-md bg-muted sm:block">
                <Image src={product.images[0]!.src} alt="" fill sizes="44px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg leading-tight">{product.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {[color, size ?? (product.sizes.length > 1 ? "Select a size" : null)].filter(Boolean).join(" · ")}
                </p>
              </div>
              <Price price={product.price} compareAt={product.compareAtPrice} className="hidden text-sm md:flex" />
              <Button onClick={() => submit()} className="shrink-0">
                {size ? "Add to bag" : "Choose size"}
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
