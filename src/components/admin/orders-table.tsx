"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { mockOrders } from "@/data/orders";
import { formatDate, formatPrice } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusVariant: Record<OrderStatus, "success" | "warning" | "info" | "danger"> = {
  Delivered: "success",
  Shipped: "info",
  "Out for delivery": "info",
  Packed: "warning",
  Processing: "warning",
  Cancelled: "danger",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant={statusVariant[status]} className="normal-case tracking-normal">
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {status}
    </Badge>
  );
}

const filters: ("All" | OrderStatus)[] = ["All", "Processing", "Packed", "Shipped", "Delivered", "Cancelled"];

export function OrdersTable({ limit, controls = false }: { limit?: number; controls?: boolean }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<(typeof filters)[number]>("All");
  const rows = mockOrders
    .filter((o) => status === "All" || o.status === status)
    .filter((o) => !q || `${o.id} ${o.customer} ${o.city}`.toLowerCase().includes(q.toLowerCase()))
    .slice(0, limit);

  return (
    <div className="overflow-hidden rounded-xl border bg-surface">
      {controls ? (
        <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative md:w-72">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <label htmlFor="order-search" className="sr-only">Search orders</label>
            <input id="order-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order, customer, city" className="h-10 w-full rounded-full border bg-background pl-9 pr-4 text-sm outline-none focus:border-foreground" />
          </div>
          <div className="no-scrollbar flex gap-1 overflow-x-auto" role="group" aria-label="Filter by status">
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={status === f} onClick={() => setStatus(f)} className={cn("whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition", status === f ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted")}>
                {f}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <caption className="sr-only">Recent orders</caption>
          <thead className="border-b bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              {["Order", "Customer", "Date", "Items", "Payment", "Status", "Total"].map((h) => (
                <th key={h} scope="col" className={cn("px-4 py-3 font-semibold", h === "Total" && "text-right")}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((o) => (
              <tr key={o.id} className="transition hover:bg-muted/40">
                <td className="px-4 py-3 font-mono text-xs font-semibold">{o.id}</td>
                <td className="px-4 py-3">
                  <span className="block font-medium">{o.customer}</span>
                  <span className="text-xs text-muted-foreground">{o.city}</span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(o.date, { day: "numeric", month: "short" })}</td>
                <td className="px-4 py-3 tabular-nums">{o.items.reduce((n, i) => n + i.quantity, 0)}</td>
                <td className="px-4 py-3 text-muted-foreground">{o.payment}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={o.status} />
                </td>
                <td className="px-4 py-3 text-right font-semibold tabular-nums">{formatPrice(o.total)}</td>
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                  No orders match these filters.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
