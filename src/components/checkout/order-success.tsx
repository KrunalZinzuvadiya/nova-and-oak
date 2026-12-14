"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Copy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { OrderTimeline } from "@/components/account/order-timeline";
import { Button } from "@/components/ui/button";
import { formatDate, formatPrice } from "@/lib/format";
import { useStoreHydrated } from "@/store/hydration";
import { useAccount } from "@/store/orders";

const pieces = Array.from({ length: 36 }, (_, i) => ({
  x: ((i * 73) % 100) - 50,
  delay: (i % 9) * 0.06,
  rotate: (i * 137) % 360,
  color: i % 3 === 0 ? "var(--accent)" : i % 3 === 1 ? "var(--secondary)" : "var(--foreground)",
  size: 6 + (i % 4) * 2,
}));

export function OrderSuccess() {
  const id = useSearchParams().get("order");
  const hydrated = useStoreHydrated(useAccount);
  const order = useAccount((s) => s.orders.find((o) => o.id === id));
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden pt-28 md:pt-36">
      {!reduce ? (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]" aria-hidden>
          {pieces.map((p, i) => (
            <motion.span
              key={i}
              className="absolute top-0 rounded-[2px]"
              style={{ left: `${50 + p.x}%`, width: p.size, height: p.size * 1.6, background: p.color }}
              initial={{ y: -40, opacity: 0, rotate: 0 }}
              animate={{ y: "70vh", opacity: [0, 1, 1, 0], rotate: p.rotate + 360 }}
              transition={{ duration: 2.6, delay: 0.3 + p.delay, ease: [0.2, 0.6, 0.4, 1] }}
            />
          ))}
        </div>
      ) : null}
      <div className="container-x relative max-w-3xl text-center">
        <svg viewBox="0 0 52 52" className="mx-auto size-24 text-success" aria-hidden>
          <motion.circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
          <motion.path d="M15 27l7 7 15-16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.7 }} />
        </svg>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="eyebrow mt-8">
          Order confirmed
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="mt-4 text-5xl leading-none md:text-7xl">
          Thank you{order ? `, ${order.customer.split(" ")[0]}` : ""}.
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
          <p className="mx-auto mt-6 max-w-md text-muted-foreground">
            Your order is being lovingly prepared. A confirmation has been sent to {order?.email ?? "your inbox"} (demo — nothing is actually sent).
          </p>
          {id ? (
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard.writeText(id);
                toast.success("Order number copied");
              }}
              className="mt-8 inline-flex items-center gap-3 rounded-full border px-6 py-3 font-mono text-lg tracking-wider transition hover:border-foreground"
              aria-label={`Order number ${id}, copy to clipboard`}
            >
              {id}
              <Copy className="size-4 text-muted-foreground" aria-hidden />
            </button>
          ) : null}
        </motion.div>
      </div>

      {hydrated && order ? (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.8 }} className="container-x mt-16 max-w-4xl">
          <div className="rounded-2xl border bg-surface p-6 md:p-10">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl">Track your order</h2>
              <p className="text-sm text-muted-foreground">Placed {formatDate(order.date)}</p>
            </div>
            <OrderTimeline status={order.status} date={order.date} />
            <ul className="mt-10 divide-y border-t">
              {order.items.map((it) => (
                <li key={it.name} className="flex items-center gap-4 py-4">
                  <span className="relative h-16 w-12 shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image src={it.image} alt="" fill sizes="48px" className="object-cover" />
                  </span>
                  <span className="flex-1 text-sm">
                    {it.name} <span className="text-muted-foreground">× {it.quantity}</span>
                  </span>
                  <span className="text-sm font-semibold tabular-nums">{formatPrice(it.price * it.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-baseline justify-between border-t pt-5">
              <span className="text-sm text-muted-foreground">Paid via {order.payment}</span>
              <span className="font-display text-3xl tabular-nums">{formatPrice(order.total)}</span>
            </div>
          </div>
        </motion.div>
      ) : null}

      <div className="container-x mt-12 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/shop">
            Continue shopping <ArrowRight aria-hidden />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/account?tab=orders">View my orders</Link>
        </Button>
      </div>
    </div>
  );
}
