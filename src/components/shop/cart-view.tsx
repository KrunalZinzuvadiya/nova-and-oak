"use client";

import { ArrowRight, Lock, RotateCcw, ShoppingBag, Truck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { brand } from "@/config/brand";
import { getBestsellers } from "@/lib/catalog";
import { computeTotals, useCart } from "@/store/cart";
import { useStoreHydrated } from "@/store/hydration";
import { CartLineItem } from "./cart-line";
import { CouponForm, FreeShippingBar, SummaryRows } from "./order-summary";
import { ProductRail } from "./product-rail";

export function CartView() {
  const hydrated = useStoreHydrated(useCart);
  const lines = useCart((s) => s.lines);
  const coupon = useCart((s) => s.coupon);
  const totals = computeTotals(lines, coupon);

  return (
    <div className="pt-24 md:pt-32">
      <div className="container-x">
        <h1 className="text-5xl md:text-7xl">
          Your bag {hydrated && totals.count ? <span className="align-top font-sans text-lg text-muted-foreground">({totals.count})</span> : null}
        </h1>

        {!hydrated ? (
          <div className="mt-12 grid gap-12 lg:grid-cols-12" aria-busy="true">
            <div className="space-y-6 lg:col-span-7">
              {[0, 1].map((i) => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="h-44 w-36" />
                  <div className="flex-1 space-y-3">
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                </div>
              ))}
            </div>
            <Skeleton className="h-80 lg:col-span-5" />
          </div>
        ) : lines.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Nothing here yet"
            action={
              <Button asChild size="lg">
                <Link href="/shop">
                  Discover the collection <ArrowRight aria-hidden />
                </Link>
              </Button>
            }
          >
            Your bag is waiting for something beautiful. Start with our bestsellers below.
          </EmptyState>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <section className="lg:col-span-7" aria-label="Items in your bag">
              <FreeShippingBar totals={totals} />
              <ul className="mt-4 divide-y border-b">
                {lines.map((l, i) => (
                  <CartLineItem key={l.key} line={l} index={i} />
                ))}
              </ul>
              <Link href="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                <span className="link-underline">Continue shopping</span>
              </Link>
            </section>
            <aside className="lg:col-span-5" aria-label="Order summary">
              <div className="space-y-6 rounded-xl border bg-surface p-6 lg:sticky lg:top-28 md:p-8">
                <h2 className="text-3xl">Order summary</h2>
                <CouponForm />
                <SummaryRows totals={totals} coupon={coupon} />
                <Button asChild size="lg" variant="accent" className="w-full">
                  <Link href="/checkout">
                    <Lock aria-hidden /> Secure checkout
                  </Link>
                </Button>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Truck className="size-4" aria-hidden /> Dispatched within 1–2 business days
                  </li>
                  <li className="flex items-center gap-2">
                    <RotateCcw className="size-4" aria-hidden /> {brand.commerce.returnDays}-day free returns & exchanges
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
      <section className="mt-24 border-t pt-16 md:pt-24" aria-labelledby="cart-rec">
        <div className="container-x mb-10">
          <h2 id="cart-rec" className="text-4xl md:text-5xl">
            Bestsellers you might <span className="italic">love</span>
          </h2>
        </div>
        <ProductRail products={getBestsellers(10)} label="Bestsellers" />
      </section>
    </div>
  );
}
