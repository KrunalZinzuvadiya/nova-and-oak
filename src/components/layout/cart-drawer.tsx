"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { CartLineItem } from "@/components/shop/cart-line";
import { FreeShippingBar } from "@/components/shop/order-summary";
import { formatPrice } from "@/lib/format";
import { computeTotals, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const setOpen = useUI((s) => s.setCartOpen);
  const lines = useCart((s) => s.lines);
  const coupon = useCart((s) => s.coupon);
  const totals = computeTotals(lines, coupon);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="max-w-[28rem]">
        <SheetHeader title="Your bag" description={totals.count ? `${totals.count} ${totals.count === 1 ? "item" : "items"}` : undefined} />
        {lines.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your bag is empty"
            className="flex-1 justify-center"
            action={
              <Button asChild onClick={close}>
                <Link href="/shop">
                  Start shopping <ArrowRight aria-hidden />
                </Link>
              </Button>
            }
          >
            Good things are waiting. Explore the new season or revisit your wishlist.
          </EmptyState>
        ) : (
          <>
            <div className="px-6 pt-5">
              <FreeShippingBar totals={totals} />
            </div>
            <ul className="flex-1 divide-y overflow-y-auto px-6">
              {lines.map((line, i) => (
                <CartLineItem key={line.key} line={line} index={i} onNavigate={close} compact />
              ))}
            </ul>
            <div className="space-y-4 border-t bg-surface px-6 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="font-display text-2xl tabular-nums">{formatPrice(totals.subtotal - totals.discount)}</span>
              </div>
              <p className="text-xs text-muted-foreground">Taxes and shipping calculated at checkout.</p>
              <div className="grid grid-cols-2 gap-3">
                <Button asChild variant="outline" onClick={close}>
                  <Link href="/cart">View bag</Link>
                </Button>
                <Button asChild variant="accent" onClick={close}>
                  <Link href="/checkout">Checkout</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
