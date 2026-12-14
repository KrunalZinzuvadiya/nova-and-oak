"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Lock, ShieldAlert, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { CouponForm, SummaryRows } from "@/components/shop/order-summary";
import { Logo } from "@/components/layout/logo";
import { formatPrice } from "@/lib/format";
import type { Order } from "@/lib/types";
import { cn } from "@/lib/utils";
import { computeTotals, useCart } from "@/store/cart";
import { useStoreHydrated } from "@/store/hydration";
import { useAccount } from "@/store/orders";
import { EXPRESS_FEE, type ContactValues, type PaymentValues, type ShippingValues } from "./schemas";
import { ContactStep, PaymentStep, ShippingStep } from "./steps";

const STEPS = ["Contact", "Shipping", "Payment", "Review"] as const;

function Stepper({ step, maxStep, onStep }: { step: number; maxStep: number; onStep: (s: number) => void }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Checkout progress">
      {STEPS.map((label, i) => {
        const done = i < step;
        const current = i === step;
        const reachable = i <= maxStep;
        return (
          <li key={label} className="flex flex-1 items-center gap-2">
            <button
              type="button"
              disabled={!reachable || current}
              onClick={() => onStep(i)}
              aria-current={current ? "step" : undefined}
              className="group flex items-center gap-2 disabled:cursor-default"
            >
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border text-xs font-bold transition",
                  done && "border-foreground bg-foreground text-background",
                  current && "border-accent bg-accent text-accent-foreground",
                  !done && !current && "text-muted-foreground",
                )}
              >
                {done ? <Check className="size-4" aria-hidden /> : i + 1}
              </span>
              <span className={cn("hidden text-sm font-semibold sm:inline", !current && "text-muted-foreground", reachable && !current && "group-hover:text-foreground")}>
                {label}
                {done ? <span className="sr-only"> (completed)</span> : null}
              </span>
            </button>
            {i < STEPS.length - 1 ? (
              <span className="relative h-px flex-1 bg-border" aria-hidden>
                <motion.span className="absolute inset-y-0 left-0 bg-foreground" initial={false} animate={{ width: done ? "100%" : "0%" }} transition={{ duration: 0.5 }} />
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b py-5">
      <div>
        <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{title}</h3>
        <div className="mt-2 text-[0.95rem] leading-relaxed">{children}</div>
      </div>
      <button type="button" onClick={onEdit} className="text-sm font-semibold underline underline-offset-4 hover:text-accent">
        Edit<span className="sr-only"> {title.toLowerCase()}</span>
      </button>
    </div>
  );
}

export function CheckoutView() {
  const router = useRouter();
  const hydrated = useStoreHydrated(useCart);
  const lines = useCart((s) => s.lines);
  const coupon = useCart((s) => s.coupon);
  const clear = useCart((s) => s.clear);
  const placeOrder = useAccount((s) => s.placeOrder);

  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [contact, setContact] = useState<ContactValues | null>(null);
  const [shipping, setShipping] = useState<ShippingValues | null>(null);
  const [payment, setPayment] = useState<PaymentValues | null>(null);
  const [placing, setPlacing] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const base = computeTotals(lines, coupon);
  const express = shipping?.method === "express" ? EXPRESS_FEE : 0;
  const totals = { ...base, shipping: base.shipping + express, total: base.total + express };

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    panel.current?.querySelector<HTMLElement>("[data-step-heading]")?.focus({ preventScroll: true });
  }, [step]);

  const goto = (s: number) => {
    setStep(s);
    setMaxStep((m) => Math.max(m, s));
  };

  const submitOrder = async () => {
    if (!contact || !shipping || !payment) return;
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 1400));
    const id = `NO-${String(Date.now()).slice(-6)}`;
    const order: Order = {
      id,
      date: new Date().toISOString(),
      customer: `${shipping.firstName} ${shipping.lastName}`,
      email: contact.email,
      city: shipping.city,
      items: lines.map((l) => ({ name: l.name, quantity: l.quantity, price: l.price, image: l.image })),
      total: totals.total,
      status: "Processing",
      payment: payment.method === "card" ? "Card" : payment.method === "upi" ? "UPI" : "Cash on Delivery",
    };
    placeOrder(order);
    router.push(`/checkout/success?order=${id}`);
    window.setTimeout(clear, 600);
  };

  const summary = (
    <div className="space-y-6">
      <ul className="space-y-4">
        {lines.map((l) => (
          <li key={l.key} className="flex items-center gap-4">
            <span className="relative h-20 w-16 shrink-0 rounded-md bg-muted">
              <Image src={l.image} alt="" fill sizes="64px" className="rounded-md object-cover" />
              <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-foreground text-[10px] font-bold text-background">{l.quantity}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{l.name}</span>
              <span className="text-xs text-muted-foreground">{[l.color, l.size].filter(Boolean).join(" · ")}</span>
            </span>
            <span className="text-sm font-semibold tabular-nums">{formatPrice(l.price * l.quantity)}</span>
          </li>
        ))}
      </ul>
      <CouponForm />
      <SummaryRows totals={totals} coupon={coupon} />
    </div>
  );

  if (!hydrated)
    return (
      <div className="container-x grid gap-12 pt-28 lg:grid-cols-12" aria-busy="true">
        <div className="space-y-5 lg:col-span-7">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-12 w-1/2" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
        <Skeleton className="h-96 lg:col-span-5" />
      </div>
    );

  if (lines.length === 0 && !placing)
    return (
      <div className="pt-24">
        <EmptyState
          icon={ShoppingBag}
          title="Your bag is empty"
          action={
            <Button asChild size="lg">
              <Link href="/shop">Browse the collection</Link>
            </Button>
          }
        >
          Add a few pieces to your bag before heading to checkout.
        </EmptyState>
      </div>
    );

  return (
    <div className="pt-20 md:pt-28">
      <div className="container-x">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl md:text-6xl">Checkout</h1>
          <p className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
            <Lock className="size-4" aria-hidden /> Secure, encrypted (demo)
          </p>
        </div>

        {/* Mobile summary toggle */}
        <div className="mb-8 rounded-xl border bg-surface lg:hidden">
          <button type="button" onClick={() => setSummaryOpen((o) => !o)} aria-expanded={summaryOpen} aria-controls="mobile-summary" className="flex w-full items-center justify-between p-4 text-sm font-semibold">
            <span className="flex items-center gap-2">
              {summaryOpen ? "Hide" : "Show"} order summary
              <ChevronDown className={cn("size-4 transition-transform", summaryOpen && "rotate-180")} aria-hidden />
            </span>
            <span className="font-display text-xl tabular-nums">{formatPrice(totals.total)}</span>
          </button>
          <AnimatePresence initial={false}>
            {summaryOpen ? (
              <motion.div id="mobile-summary" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                <div className="border-t p-4">{summary}</div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Stepper step={step} maxStep={maxStep} onStep={setStep} />
            <div ref={panel} className="relative mt-10 md:mt-12">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                  {step === 0 ? (
                    <ContactStep defaultValues={contact} onNext={(v) => { setContact(v); goto(1); }} />
                  ) : step === 1 ? (
                    <ShippingStep defaultValues={shipping} freeShipping={base.shipping === 0} onBack={() => setStep(0)} onNext={(v) => { setShipping(v); goto(2); }} />
                  ) : step === 2 ? (
                    <PaymentStep defaultValues={payment} onBack={() => setStep(1)} onNext={(v) => { setPayment(v); goto(3); }} />
                  ) : (
                    <div>
                      <h2 className="mb-6 text-3xl md:text-4xl" tabIndex={-1} data-step-heading>
                        Review & place order
                      </h2>
                      {contact ? (
                        <ReviewBlock title="Contact" onEdit={() => setStep(0)}>
                          {contact.email}
                          <br />
                          +91 {contact.phone}
                        </ReviewBlock>
                      ) : null}
                      {shipping ? (
                        <ReviewBlock title="Ship to" onEdit={() => setStep(1)}>
                          {shipping.firstName} {shipping.lastName}
                          <br />
                          {shipping.address}
                          {shipping.apartment ? `, ${shipping.apartment}` : ""}
                          <br />
                          {shipping.city}, {shipping.state} {shipping.pin}
                          <br />
                          <span className="text-muted-foreground">{shipping.method === "express" ? "Express · 1–2 business days" : "Standard · 3–5 business days"}</span>
                        </ReviewBlock>
                      ) : null}
                      {payment ? (
                        <ReviewBlock title="Payment" onEdit={() => setStep(2)}>
                          {payment.method === "card"
                            ? `Card ending ${payment.cardNumber.replace(/\D/g, "").slice(-4)}`
                            : payment.method === "upi"
                              ? `UPI · ${payment.upiId}`
                              : "Cash on delivery"}
                        </ReviewBlock>
                      ) : null}
                      <p className="mt-8 flex items-start gap-3 rounded-lg bg-accent/10 p-4 text-sm">
                        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                        Demo mode – no real payment is processed and no order is shipped.
                      </p>
                      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                        <Button variant="ghost" size="lg" onClick={() => setStep(2)}>
                          Back
                        </Button>
                        <Button size="lg" variant="accent" onClick={submitOrder} disabled={placing} className="min-w-64">
                          {placing ? (
                            <>
                              <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
                              Placing order…
                            </>
                          ) : (
                            `Place order · ${formatPrice(totals.total)}`
                          )}
                        </Button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <aside className="hidden lg:col-span-5 lg:block" aria-label="Order summary">
            <div className="sticky top-28 rounded-xl border bg-surface p-8">
              <h2 className="mb-6 text-2xl">Order summary</h2>
              {summary}
            </div>
          </aside>
        </div>
      </div>
      <AnimatePresence>
        {placing ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-background/85 backdrop-blur" role="status" aria-live="assertive">
            <div className="flex flex-col items-center gap-5">
              <motion.div animate={{ opacity: [0.35, 1, 0.35], scale: [0.98, 1, 0.98] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}>
                <Logo asLink={false} className="text-3xl" />
              </motion.div>
              <p className="text-sm text-muted-foreground">Confirming your order…</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
