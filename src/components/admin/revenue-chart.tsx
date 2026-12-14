"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { revenueSeries } from "@/data/orders";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const ranges = [
  { id: "3m", label: "3M", n: 3 },
  { id: "6m", label: "6M", n: 6 },
  { id: "12m", label: "12M", n: 12 },
] as const;

type TipProps = { active?: boolean; payload?: { value: number }[]; label?: string; kind: "revenue" | "orders" };

function ChartTooltip({ active, payload, label, kind }: TipProps) {
  if (!active || !payload?.length) return null;
  const v = payload[0]!.value;
  return (
    <div className="rounded-lg border bg-surface px-3 py-2 text-xs shadow-lg">
      <p className="text-muted-foreground">{label} 2026</p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">{kind === "revenue" ? formatPrice(v) : `${v.toLocaleString("en-IN")} orders`}</p>
    </div>
  );
}

const axis = { stroke: "var(--muted-foreground)", fontSize: 11, tickLine: false, axisLine: false } as const;

export default function RevenueCharts() {
  const [range, setRange] = useState<(typeof ranges)[number]["id"]>("12m");
  const data = revenueSeries.slice(-ranges.find((r) => r.id === range)!.n);
  const total = data.reduce((s, d) => s + d.revenue, 0);

  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <section className="rounded-xl border bg-surface p-5 xl:col-span-2" aria-labelledby="rev-title">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 id="rev-title" className="font-sans text-sm font-semibold tracking-normal text-muted-foreground">
              Revenue
            </h2>
            <p className="mt-1 font-display text-3xl tabular-nums">{formatPrice(total)}</p>
          </div>
          <div className="flex rounded-full border p-1" role="group" aria-label="Time range">
            {ranges.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRange(r.id)}
                aria-pressed={range === r.id}
                className={cn("rounded-full px-3 py-1 text-xs font-semibold transition", range === r.id ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 h-72" role="img" aria-label={`Monthly revenue, ${data[0]!.month} to ${data.at(-1)!.month}: ${data.map((d) => `${d.month} ${formatPrice(d.revenue, { compact: true })}`).join(", ")}`}>
          <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height: 288 }}>
            <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="0" />
              <XAxis dataKey="month" {...axis} dy={8} />
              <YAxis {...axis} width={56} tickFormatter={(v: number) => formatPrice(v, { compact: true })} />
              <Tooltip content={<ChartTooltip kind="revenue" />} cursor={{ stroke: "var(--foreground)", strokeOpacity: 0.25, strokeWidth: 1 }} />
              <Area type="monotone" dataKey="revenue" stroke="var(--accent)" strokeWidth={2} fill="url(#revFill)" activeDot={{ r: 5, stroke: "var(--surface)", strokeWidth: 2, fill: "var(--accent)" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-xl border bg-surface p-5" aria-labelledby="ord-title">
        <h2 id="ord-title" className="font-sans text-sm font-semibold tracking-normal text-muted-foreground">
          Orders per month
        </h2>
        <p className="mt-1 font-display text-3xl tabular-nums">{data.reduce((s, d) => s + d.orders, 0).toLocaleString("en-IN")}</p>
        <div className="mt-6 h-72" role="img" aria-label={`Orders per month: ${data.map((d) => `${d.month} ${d.orders}`).join(", ")}`}>
          <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 288 }}>
            <BarChart data={data} margin={{ top: 8, right: 0, left: -12, bottom: 0 }} barCategoryGap={2}>
              <CartesianGrid vertical={false} stroke="var(--border)" />
              <XAxis dataKey="month" {...axis} dy={8} interval="preserveStartEnd" />
              <YAxis {...axis} width={44} />
              <Tooltip content={<ChartTooltip kind="orders" />} cursor={{ fill: "var(--muted)", opacity: 0.6 }} />
              <Bar dataKey="orders" fill="var(--foreground)" radius={[4, 4, 0, 0]} maxBarSize={22} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
