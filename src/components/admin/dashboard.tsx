"use client";

import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { categories } from "@/data/categories";
import { mockOrders, revenueSeries } from "@/data/orders";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { KpiCard } from "./kpi";
import { OrdersTable } from "./orders-table";
import { PageTitle } from "./shell";

const RevenueCharts = dynamic(() => import("./revenue-chart"), {
  ssr: false,
  loading: () => (
    <div className="grid gap-4 xl:grid-cols-3">
      <Skeleton className="h-[26rem] xl:col-span-2" />
      <Skeleton className="h-[26rem]" />
    </div>
  ),
});

const last = revenueSeries.at(-1)!;
const prev = revenueSeries.at(-2)!;
const pct = (a: number, b: number) => ((a - b) / b) * 100;

const customers = [5210, 5390, 5620, 5810, 6040, 6280, 6490, 6720, 7010, 7380, 7960, 8412];
const conversion = [2.6, 2.5, 2.8, 2.9, 2.8, 3.0, 2.9, 3.1, 3.2, 3.3, 3.6, 3.9];

/** Aggregate sample orders into top sellers. */
const topProducts = (() => {
  const map = new Map<string, { units: number; revenue: number; image: string }>();
  for (const o of mockOrders)
    for (const it of o.items) {
      const cur = map.get(it.name) ?? { units: 0, revenue: 0, image: it.image };
      cur.units += it.quantity;
      cur.revenue += it.price * it.quantity;
      map.set(it.name, cur);
    }
  return [...map.entries()].sort((a, b) => b[1].revenue - a[1].revenue).slice(0, 5);
})();

const byCategory = categories
  .map((c) => ({
    name: c.name,
    value: mockOrders.reduce((s, o) => s + o.items.filter((it) => products.find((p) => p.name === it.name)?.category === c.slug).reduce((t, it) => t + it.price * it.quantity, 0), 0),
  }))
  .sort((a, b) => b.value - a.value);
const catMax = Math.max(...byCategory.map((c) => c.value));
const catTotal = byCategory.reduce((s, c) => s + c.value, 0);

export function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageTitle title="Good morning" description="Here's how the store is doing this month." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Revenue (Dec)" value={formatPrice(last.revenue, { compact: true })} delta={pct(last.revenue, prev.revenue)} series={revenueSeries.map((r) => r.revenue)} hint="vs Nov" />
        <KpiCard label="Orders (Dec)" value={last.orders.toLocaleString("en-IN")} delta={pct(last.orders, prev.orders)} series={revenueSeries.map((r) => r.orders)} hint="vs Nov" />
        <KpiCard label="Customers" value={customers.at(-1)!.toLocaleString("en-IN")} delta={pct(customers.at(-1)!, customers.at(-2)!)} series={customers} hint="vs Nov" />
        <KpiCard label="Conversion rate" value={`${conversion.at(-1)}%`} delta={pct(conversion.at(-1)!, conversion.at(-2)!)} series={conversion} hint="vs Nov" />
      </div>

      <RevenueCharts />

      <div className="grid gap-4 xl:grid-cols-3">
        <section className="rounded-xl border bg-surface p-5 xl:col-span-2" aria-labelledby="top-title">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="top-title" className="font-sans text-sm font-semibold tracking-normal text-muted-foreground">
              Top products
            </h2>
            <Link href="/admin/products" className="inline-flex items-center gap-1 text-xs font-semibold hover:text-accent">
              All products <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
          <ol className="divide-y">
            {topProducts.map(([name, d], i) => (
              <li key={name} className="flex items-center gap-4 py-3">
                <span className="w-4 text-xs font-semibold text-muted-foreground tabular-nums">{i + 1}</span>
                <span className="relative size-11 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image src={d.image} alt="" fill sizes="44px" className="object-cover" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-3">
                  <span className="truncate text-sm font-medium sm:flex-1">{name}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{d.units} sold</span>
                </span>
                <span className="w-24 text-right text-sm font-semibold tabular-nums">{formatPrice(d.revenue)}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-xl border bg-surface p-5" aria-labelledby="cat-title">
          <h2 id="cat-title" className="mb-5 font-sans text-sm font-semibold tracking-normal text-muted-foreground">
            Sales by category
          </h2>
          <ul className="space-y-5">
            {byCategory.map((c) => (
              <li key={c.name}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-medium">{c.name}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {formatPrice(c.value, { compact: true })} · {Math.round((c.value / catTotal) * 100)}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${(c.value / catMax) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="recent-title">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="recent-title" className="font-sans text-sm font-semibold tracking-normal text-muted-foreground">
            Recent orders
          </h2>
          <Link href="/admin/orders" className="inline-flex items-center gap-1 text-xs font-semibold hover:text-accent">
            View all <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
        <OrdersTable limit={6} />
      </section>
    </div>
  );
}
