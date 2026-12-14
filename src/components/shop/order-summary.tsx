"use client";

import { motion } from "framer-motion";
import { Tag, Truck, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useCart, type CartTotals } from "@/store/cart";

export function FreeShippingBar({ totals }: { totals: CartTotals }) {
  const done = totals.freeShippingRemaining <= 0;
  return (
    <div className="rounded-lg bg-muted/70 p-4">
      <p className="flex items-center gap-2 text-sm">
        <Truck className="size-4 shrink-0 text-accent" aria-hidden />
        {done ? (
          <span>
            <strong>You&apos;ve unlocked free shipping.</strong>
          </span>
        ) : (
          <span>
            You&apos;re <strong className="tabular-nums">{formatPrice(totals.freeShippingRemaining)}</strong> away from free shipping
          </span>
        )}
      </p>
      <div
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-border"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(totals.freeShippingProgress * 100)}
        aria-label="Progress to free shipping"
      >
        <motion.div
          className="h-full rounded-full bg-accent"
          initial={false}
          animate={{ width: `${totals.freeShippingProgress * 100}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
}

export function CouponForm() {
  const coupon = useCart((s) => s.coupon);
  const apply = useCart((s) => s.applyCoupon);
  const removeCoupon = useCart((s) => s.removeCoupon);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (apply(code)) {
      toast.success(`Code ${code.trim().toUpperCase()} applied`);
      setCode("");
      setError(null);
    } else setError("That code isn't valid. Try SAVE10.");
  };

  if (coupon)
    return (
      <div className="flex items-center justify-between rounded-md border border-dashed border-success/60 bg-success/5 px-4 py-3 text-sm">
        <span className="flex items-center gap-2 font-semibold text-success">
          <Tag className="size-4" aria-hidden /> {coupon} — {Math.round((brand.commerce.coupons[coupon] ?? 0) * 100)}% off
        </span>
        <button type="button" onClick={removeCoupon} className="grid size-7 place-items-center rounded-full hover:bg-muted" aria-label="Remove discount code">
          <X className="size-4" aria-hidden />
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="coupon" className="sr-only">
        Discount code
      </label>
      <div className="flex gap-2">
        <Input
          id="coupon"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Discount code"
          className="h-11 uppercase placeholder:normal-case"
          aria-invalid={!!error}
          aria-describedby={error ? "coupon-error" : "coupon-hint"}
        />
        <Button type="submit" variant="outline" className="h-11" disabled={!code.trim()}>
          Apply
        </Button>
      </div>
      {error ? (
        <p id="coupon-error" role="alert" className="mt-2 text-xs text-danger">
          {error}
        </p>
      ) : (
        <p id="coupon-hint" className="mt-2 text-xs text-muted-foreground">
          Demo tip: use <strong>SAVE10</strong> for 10% off.
        </p>
      )}
    </form>
  );
}

function Row({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={cn("flex justify-between gap-4", className)}>
      <dt>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}

export function SummaryRows({ totals, coupon }: { totals: CartTotals; coupon: string | null }) {
  return (
    <dl className="space-y-3 text-sm">
      <Row label={`Subtotal (${totals.count} ${totals.count === 1 ? "item" : "items"})`} value={formatPrice(totals.subtotal)} />
      {totals.discount ? <Row label={`Discount (${coupon})`} value={`−${formatPrice(totals.discount)}`} className="text-success" /> : null}
      <Row label="Shipping" value={totals.shipping ? formatPrice(totals.shipping) : "Free"} />
      <Row label={brand.commerce.taxLabel} value={formatPrice(totals.tax)} />
      <div className="flex items-baseline justify-between border-t pt-4 text-base font-semibold">
        <dt>Total</dt>
        <dd className="font-display text-3xl tabular-nums">{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  );
}
